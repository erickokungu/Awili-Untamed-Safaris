import type { IncomingMessage, ServerResponse } from 'http';
import {
  getStorageMode,
  isValidAdminToken,
  readRemoteStore,
  RemoteStorePayload,
  stripPrivateAuth,
  writeRemoteStore,
} from './_storage.js';

async function readJsonBody(req: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf-8');
  return raw ? JSON.parse(raw) : {};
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
      const store = await readRemoteStore();
      const resendConfigured = Boolean((process.env.RESEND_API_KEY || '').trim());
      const providedToken = String(req.headers['x-admin-token'] || '');
      const isAuthedAdmin = isValidAdminToken(store, providedToken);
      const safeStore = stripPrivateAuth(store);

      // Protect customer PII & analytics: public visitors only receive public catalog data;
      // private leads & analyticsEvents are returned ONLY to authenticated /awili-admin sessions.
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
      const current = await readRemoteStore();
      const providedToken = String(req.headers['x-admin-token'] || '');

      if (!isValidAdminToken(current, providedToken)) {
        return sendJson(res, 401, {
          error: 'Unauthorized: please sign in to /awili-admin.',
        });
      }

      const incoming = (await readJsonBody(req)) as Partial<RemoteStorePayload>;
      const next: RemoteStorePayload = {
        ...current,
        ...incoming,
        version: 1,
        updatedAt: new Date().toISOString(),
        leads: Array.isArray(incoming.leads) ? incoming.leads : current.leads,
        analyticsEvents: Array.isArray(incoming.analyticsEvents)
          ? incoming.analyticsEvents
          : current.analyticsEvents,
        _auth: current._auth,
      };

      await writeRemoteStore(next);
      return sendJson(res, 200, { ok: true, mode, store: stripPrivateAuth(next) });
    }

    return sendJson(res, 405, { error: 'Method not allowed' });
  } catch (err) {
    return sendJson(res, 500, {
      error: err instanceof Error ? err.message : 'Internal server error',
    });
  }
}
