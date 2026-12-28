import type { IncomingMessage, ServerResponse } from 'http';
import {
  buildInvoiceEmail,
  buildItineraryEmail,
  InvoiceEmailPayload,
  ItineraryEmailPayload,
  sendResendEmail,
} from '../_resend.js';
import { getAdminEmail, isValidAdminToken, readRemoteStore } from '../_storage.js';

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
        error: 'Session expired. Please sign in again before sending documents.',
      });
    }

    const body = await readJsonBody(req);
    const kind = String(body.kind || '');
    const adminEmail = getAdminEmail(store);

    if (kind === 'invoice') {
      const payload = body.payload as InvoiceEmailPayload;
      if (!payload?.guestEmail?.trim()) {
        return sendJson(res, 400, { error: 'Guest email address is required to send an invoice.' });
      }
      const msg = buildInvoiceEmail(payload);
      const guestResult = await sendResendEmail({
        to: payload.guestEmail.trim(),
        subject: msg.subject,
        html: msg.html,
        text: msg.text,
        replyTo: adminEmail,
      });

      if (!guestResult.sent) {
        return sendJson(res, 502, {
          error: `Resend failed to send invoice: ${guestResult.reason}`,
        });
      }

      // Send a copy to the admin inbox for accounting records
      void sendResendEmail({
        to: adminEmail,
        subject: `[Copy] ${msg.subject}`,
        html: msg.html,
        text: msg.text,
        replyTo: payload.guestEmail.trim(),
      });

      return sendJson(res, 200, { ok: true, id: guestResult.id, sentTo: payload.guestEmail.trim() });
    }

    if (kind === 'itinerary') {
      const payload = body.payload as ItineraryEmailPayload;
      if (!payload?.guestEmail?.trim()) {
        return sendJson(res, 400, { error: 'Guest email address is required to send an itinerary.' });
      }
      const msg = buildItineraryEmail(payload);
      const guestResult = await sendResendEmail({
        to: payload.guestEmail.trim(),
        subject: msg.subject,
        html: msg.html,
        text: msg.text,
        replyTo: adminEmail,
      });

      if (!guestResult.sent) {
        return sendJson(res, 502, {
          error: `Resend failed to send itinerary: ${guestResult.reason}`,
        });
      }

      void sendResendEmail({
        to: adminEmail,
        subject: `[Copy] ${msg.subject}`,
        html: msg.html,
        text: msg.text,
        replyTo: payload.guestEmail.trim(),
      });

      return sendJson(res, 200, { ok: true, id: guestResult.id, sentTo: payload.guestEmail.trim() });
    }

    return sendJson(res, 400, { error: 'Invalid document kind. Use "invoice" or "itinerary".' });
  } catch (err) {
    return sendJson(res, 500, {
      error: err instanceof Error ? err.message : 'Failed to send document email',
    });
  }
}
