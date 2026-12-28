import type { IncomingMessage, ServerResponse } from 'http';
import {
  createHashedCredentials,
  createSessionRecord,
  getStorageMode,
  isValidAdminToken,
  readRemoteStore,
  verifyAdminCredentials,
  writeRemoteStore,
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
    const store = await readRemoteStore();
    const providedToken = String(req.headers['x-admin-token'] || '');

    if (!isValidAdminToken(store, providedToken)) {
      return sendJson(res, 401, {
        error: 'Session expired. Please sign in again before changing credentials.',
      });
    }

    if (getStorageMode() !== 'cloud-redis') {
      return sendJson(res, 503, {
        error:
          'Connect Upstash Redis / Vercel KV in Vercel Storage to persist live credential changes.',
      });
    }

    const body = await readJsonBody(req);
    const currentUsername = String(body.currentUsername || '').trim();
    const currentPassword = String(body.currentPassword || '');
    const newUsername = String(body.newUsername || '').trim();
    const newPassword = String(body.newPassword || '');

    if (!newUsername || newUsername.length < 3) {
      return sendJson(res, 400, { error: 'New username must be at least 3 characters.' });
    }
    if (!newPassword || newPassword.length < 8) {
      return sendJson(res, 400, { error: 'New password must be at least 8 characters.' });
    }

    const check = verifyAdminCredentials(currentUsername, currentPassword, store);
    if (!check.ok) {
      return sendJson(res, 401, { error: 'Current username or password is incorrect.' });
    }

    const hashed = createHashedCredentials(newUsername, newPassword);
    const freshSession = createSessionRecord(newUsername);

    store._auth = {
      credentials: hashed,
      sessions: [freshSession],
    };
    await writeRemoteStore(store);

    return sendJson(res, 200, {
      ok: true,
      token: freshSession.token,
      username: newUsername,
    });
  } catch (err) {
    return sendJson(res, 500, {
      error: err instanceof Error ? err.message : 'Failed to update admin credentials',
    });
  }
}
