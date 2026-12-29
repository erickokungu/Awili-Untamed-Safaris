import type { IncomingMessage, ServerResponse } from 'http';
import {
  clearAnalyticsEvents,
  getStorageMode,
  isValidAdminToken,
  readAuthState,
  readCmsState,
  readRemoteStore,
  replaceLeads,
  stripPrivateAuth,
  writeCmsState,
} from './_storage.js';

async function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf-8');
  return raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
}

function sendJson(res: ServerResponse, status: number, body: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  try {
    const mode = getStorageMode();

    if (req.method === 'GET') {
      const providedToken = String(req.headers['x-admin-token'] || '');
      const auth = await readAuthState();
      const isAuthedAdmin = isValidAdminToken(auth, providedToken);
      const store = await readRemoteStore(isAuthedAdmin);
      const resendConfigured = Boolean((process.env.RESEND_API_KEY || '').trim());
      const safeStore = stripPrivateAuth(store);

      const responseStore = isAuthedAdmin
        ? safeStore
        : {
            ...safeStore,
            leads: [],
            analyticsEvents: [],
          };

      return sendJson(res, 200, {
        mode,
        resendConfigured,
        authenticated: isAuthedAdmin,
        store: responseStore,
      });
    }

    if (req.method === 'PUT') {
      const auth = await readAuthState();
      const providedToken = String(req.headers['x-admin-token'] || '');

      if (!isValidAdminToken(auth, providedToken)) {
        return sendJson(res, 401, {
          error: 'Unauthorized: please sign in to /awili-admin.',
        });
      }

      const incoming = await readJsonBody(req);
      const scope = String(incoming.scope || 'cms');

      // Strictly scope writes so saving packages/settings/analytics NEVER overwrites leads!
      if (scope === 'cms' || scope === 'all') {
        const currentCms = await readCmsState();
        await writeCmsState({
          ...currentCms,
          ...(Array.isArray(incoming.packages) ? { packages: incoming.packages } : {}),
          ...(Array.isArray(incoming.heroSlides) ? { heroSlides: incoming.heroSlides } : {}),
          ...(Array.isArray(incoming.articles) ? { articles: incoming.articles } : {}),
          ...(Array.isArray(incoming.reviews) ? { reviews: incoming.reviews } : {}),
          ...(incoming.settings && typeof incoming.settings === 'object'
            ? { settings: incoming.settings as Record<string, unknown> }
            : {}),
          updatedAt: new Date().toISOString(),
        });
      }

      if ((scope === 'leads' || scope === 'all') && Array.isArray(incoming.leads)) {
        await replaceLeads(incoming.leads as Record<string, unknown>[]);
      }

      if (scope === 'analytics-clear') {
        await clearAnalyticsEvents();
      }

      const updated = await readRemoteStore(true);
      return sendJson(res, 200, { ok: true, mode, store: stripPrivateAuth(updated) });
    }

    return sendJson(res, 405, { error: 'Method not allowed' });
  } catch (err) {
    return sendJson(res, 500, {
      error: err instanceof Error ? err.message : 'Internal server error',
    });
  }
}
