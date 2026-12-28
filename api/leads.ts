import type { IncomingMessage, ServerResponse } from 'http';
import {
  buildAdminLeadNotificationEmail,
  buildGuestConfirmationEmail,
  LeadEmailPayload,
  ResendSendResult,
  sendResendEmail,
} from './_resend.js';
import { getAdminEmail, getStorageMode, readRemoteStore, writeRemoteStore } from './_storage.js';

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
    const lead = await readJsonBody(req);
    const enriched = {
      ...lead,
      id: typeof lead.id === 'string' ? lead.id : `lead-${Date.now().toString(36)}`,
      createdAt: typeof lead.createdAt === 'string' ? lead.createdAt : new Date().toISOString(),
      status: typeof lead.status === 'string' ? lead.status : 'new',
    };

    const store = await readRemoteStore();
    const adminEmail = getAdminEmail(store);

    if (getStorageMode() === 'cloud-redis') {
      store.leads = [enriched, ...store.leads];
      await writeRemoteStore(store);
    }

    // Fire automated Resend emails (Guest confirmation + Admin alert to erickokungu90@gmail.com)
    const leadPayload = enriched as LeadEmailPayload;
    const guestEmail = typeof leadPayload.email === 'string' ? leadPayload.email.trim() : '';

    const adminMsg = buildAdminLeadNotificationEmail(leadPayload);
    const adminResult = await sendResendEmail({
      to: adminEmail,
      subject: adminMsg.subject,
      html: adminMsg.html,
      text: adminMsg.text,
      replyTo: guestEmail || undefined,
    });

    let guestResult: ResendSendResult = { sent: false, reason: 'No guest email provided' };
    if (guestEmail) {
      const guestMsg = buildGuestConfirmationEmail(leadPayload);
      guestResult = await sendResendEmail({
        to: guestEmail,
        subject: guestMsg.subject,
        html: guestMsg.html,
        text: guestMsg.text,
        replyTo: 'awiliuntamedsafaris@gmail.com',
      });
    }

    return sendJson(res, 200, {
      ok: true,
      lead: enriched,
      emailStatus: {
        adminSent: adminResult.sent,
        guestSent: guestResult.sent,
        adminReason: adminResult.reason,
        guestReason: guestResult.reason,
      },
    });
  } catch (err) {
    return sendJson(res, 500, {
      error: err instanceof Error ? err.message : 'Failed to record lead',
    });
  }
}
