import type { IncomingMessage, ServerResponse } from 'http';
import { getStorageMode, pingRemoteStore } from './_storage.js';

function sendJson(res: ServerResponse, status: number, body: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

/**
 * Lightweight 24/7 health check & daily Vercel Cron keep-alive endpoint.
 * Sends a single Redis PING so Upstash Free Tier never goes inactive/archived.
 */
export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return sendJson(res, 405, { error: 'Method not allowed' });
  }

  try {
    const mode = getStorageMode();
    const dbAlive = mode === 'cloud-redis' ? await pingRemoteStore() : false;
    const resendConfigured = Boolean((process.env.RESEND_API_KEY || '').trim());

    return sendJson(res, 200, {
      ok: true,
      mode,
      dbAlive,
      resendConfigured,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    return sendJson(res, 500, {
      ok: false,
      error: err instanceof Error ? err.message : 'Health check failed',
    });
  }
}
