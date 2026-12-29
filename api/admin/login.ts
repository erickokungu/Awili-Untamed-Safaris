import type { IncomingMessage, ServerResponse } from 'http';
import {
  createSessionRecord,
  getStorageMode,
  readAuthState,
  verifyAdminCredentials,
  writeAuthState,
} from '../_storage.js';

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
  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method not allowed' });
  }

  try {
    const body = await readJsonBody(req);
    const username = String(body.username || '').trim();
    const password = String(body.password || '');

    const auth = await readAuthState();
    const check = verifyAdminCredentials(username, password, auth);
    if (!check.configured) {
      return sendJson(res, 503, {
        error:
          'Admin credentials are not configured on the server. Set ADMIN_USERNAME and ADMIN_PASSWORD in Vercel Environment Variables.',
      });
    }

    if (!check.ok) {
      return sendJson(res, 401, { error: 'Invalid username or password.' });
    }

    const session = createSessionRecord(username);

    // Only touches awili:prod:auth:v1 — can NEVER race with leads or analytics!
    if (getStorageMode() === 'cloud-redis') {
      await writeAuthState({
        sessions: [...(auth.sessions || []), session].slice(-10),
        credentials: auth.credentials ?? null,
      });
    }

    return sendJson(res, 200, {
      ok: true,
      token: session.token,
      expiresAt: session.expiresAt,
      username: session.username,
    });
  } catch (err) {
    return sendJson(res, 500, {
      error: err instanceof Error ? err.message : 'Login failed',
    });
  }
}
