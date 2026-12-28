import type { IncomingMessage, ServerResponse } from 'http';
import { getStorageMode, readRemoteStore, writeRemoteStore } from './_storage.js';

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
    const event = await readJsonBody(req);
    const geoCountry = req.headers['x-vercel-ip-country'];
    const geoCity = req.headers['x-vercel-ip-city'];

    const enriched = {
      ...event,
      id: typeof event.id === 'string' ? event.id : `evt-${Date.now().toString(36)}`,
      timestamp: typeof event.timestamp === 'string' ? event.timestamp : new Date().toISOString(),
      country:
        typeof geoCountry === 'string' && geoCountry
          ? geoCountry
          : typeof event.country === 'string'
            ? event.country
            : undefined,
      city:
        typeof geoCity === 'string' && geoCity
          ? decodeURIComponent(geoCity)
          : typeof event.city === 'string'
            ? event.city
            : undefined,
    };

    if (getStorageMode() === 'cloud-redis') {
      const store = await readRemoteStore();
      store.analyticsEvents = [enriched, ...store.analyticsEvents].slice(0, 5000);
      await writeRemoteStore(store);
    }

    return sendJson(res, 200, { ok: true, event: enriched });
  } catch (err) {
    return sendJson(res, 500, {
      error: err instanceof Error ? err.message : 'Failed to record analytics event',
    });
  }
}
