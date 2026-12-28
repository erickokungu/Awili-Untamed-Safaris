/**
 * Resend REST API helper + luxury branded email templates for Awili Untamed Safaris.
 * Works identically in Vercel Serverless Functions and Vite local dev server.
 *
 * Default sender: Awili Untamed Safaris <bookings@awiliuntamedsafaris.com> (via Resend DNS)
 * Reply-To & Alerts: awiliuntamedsafaris@gmail.com (override via ADMIN_EMAIL env var)
 */

export const DEFAULT_ADMIN_EMAIL = 'awiliuntamedsafaris@gmail.com';
export const DEFAULT_FROM_EMAIL = 'Awili Untamed Safaris <bookings@awiliuntamedsafaris.com>';
const SITE_ORIGIN = 'https://www.awiliuntamedsafaris.com';
const LOGO_URL = `${SITE_ORIGIN}/assets/awili-logo.png`;

export interface ResendSendOptions {
  to: string | string[];
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

export interface ResendSendResult {
  sent: boolean;
  id?: string;
  reason?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function getResendConfig(env: Record<string, string | undefined> = process.env) {
  const apiKey = (env.RESEND_API_KEY || '').trim();
  const from = (env.RESEND_FROM_EMAIL || '').trim() || DEFAULT_FROM_EMAIL;
  const adminEmail = (env.ADMIN_EMAIL || '').trim() || DEFAULT_ADMIN_EMAIL;
  return { apiKey, from, adminEmail };
}

export async function sendResendEmail(
  options: ResendSendOptions,
  env: Record<string, string | undefined> = process.env
): Promise<ResendSendResult> {
  const { apiKey, from } = getResendConfig(env);
  if (!apiKey) {
    return { sent: false, reason: 'RESEND_API_KEY is not configured' };
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: Array.isArray(options.to) ? options.to : [options.to],
        subject: options.subject,
        html: options.html,
        text: options.text,
        ...(options.replyTo ? { reply_to: options.replyTo } : {}),
      }),
    });

    const data = (await res.json().catch(() => ({}))) as { id?: string; message?: string };
    if (!res.ok) {
      return {
        sent: false,
        reason: data.message || `Resend API error (${res.status})`,
      };
    }

    return { sent: true, id: data.id };
  } catch (err) {
    return {
      sent: false,
      reason: err instanceof Error ? err.message : 'Network error sending email',
    };
  }
}

export interface LeadEmailPayload {
  id?: string;
  type?: string;
  fullName?: string;
  email?: string;
  phone?: string;
  countryOfResidence?: string;
  packageTitle?: string;
  arrivalDate?: string;
  adults?: number;
  children?: number;
  vehicle?: string;
  lodgeTier?: string;
  estimatedTotalUsd?: number;
  notes?: string;
}

export function buildGuestConfirmationEmail(lead: LeadEmailPayload): {
  subject: string;
  html: string;
  text: string;
} {
  const isBooking = lead.type === 'booking';
  const name = lead.fullName || 'Valued Guest';
  const pkg = lead.packageTitle || 'Custom Kenya Safari Itinerary';
  const refCode = (lead.id || 'AWL').slice(-6).toUpperCase();

  const subject = isBooking
    ? `Safari Booking Received (#${refCode}) — ${pkg} | Awili Untamed Safaris`
    : `We Received Your Kenya Safari Inquiry (#${refCode}) | Awili Untamed Safaris`;

  const lines = [
    `Jambo ${name},`,
    '',
    `Thank you for choosing Awili Untamed Safaris! Our Nairobi safari specialists have received your ${
      isBooking ? 'booking request' : 'safari inquiry'
    } (Ref: #${refCode}).`,
    '',
    'YOUR SAFARI SUMMARY',
    `• Safari Experience: ${pkg}`,
    `• Preferred Arrival: ${lead.arrivalDate || 'Flexible'}`,
    `• Travelers: ${lead.adults ?? 2} Adult(s)${lead.children ? `, ${lead.children} Child(ren)` : ''}`,
    lead.lodgeTier ? `• Lodge Tier: ${lead.lodgeTier}` : '',
    lead.vehicle ? `• Safari Vehicle: ${lead.vehicle}` : '',
    typeof lead.estimatedTotalUsd === 'number'
      ? `• Estimated Budget: ~$${lead.estimatedTotalUsd.toLocaleString()} USD`
      : '',
    '',
    'WHAT HAPPENS NEXT',
    '1. Within 24 hours, our Nairobi specialist will confirm lodge & 4x4 availability for your dates.',
    '2. You will receive a custom day-by-day itinerary with transparent, itemized USD pricing.',
    '3. No deposit is required until you approve every detail of your private Kenya safari.',
    '',
    'Need a faster reply? Message us directly on WhatsApp: https://wa.me/254722792069',
    'Phone: +254 722 792 069 · Email: awiliuntamedsafaris@gmail.com',
    'Office: Greenspot Tower, Kamakis Eastern Bypass, 3rd Floor, Nairobi, Kenya',
    '',
    'Warm regards,',
    'Awili Untamed Safaris Team',
  ].filter(Boolean);

  const summaryRows = [
    ['Reference', `#${refCode}`],
    ['Safari Experience', pkg],
    ['Preferred Arrival', lead.arrivalDate || 'Flexible'],
    [
      'Travelers',
      `${lead.adults ?? 2} Adult(s)${lead.children ? `, ${lead.children} Child(ren)` : ''}`,
    ],
    ...(lead.lodgeTier ? [['Accommodation Tier', lead.lodgeTier]] : []),
    ...(lead.vehicle ? [['Safari Vehicle', lead.vehicle]] : []),
    ...(typeof lead.estimatedTotalUsd === 'number'
      ? [['Estimated Budget', `~$${lead.estimatedTotalUsd.toLocaleString()} USD`]]
      : []),
  ]
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 14px; border-bottom:1px solid #EAE1D2; font-size:13px; color:#6B4E2A; width:40%; font-weight:600;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:10px 14px; border-bottom:1px solid #EAE1D2; font-size:14px; color:#182016; font-weight:700;">
            ${escapeHtml(value)}
          </td>
        </tr>`
    )
    .join('');

  const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0; padding:0; background:#F4EFE6; font-family:'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; color:#2C3B1F;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#F4EFE6; padding:32px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px; width:100%; background:#FFFFFF; border-radius:24px; overflow:hidden; border:1px solid #E5DAC8; box-shadow:0 12px 36px rgba(24,32,22,0.08);">
          <!-- Luxury Forest Header -->
          <tr>
            <td style="background:#182016; padding:32px 32px 28px; text-align:center; border-bottom:3px solid #D4AF37;">
              <img src="${LOGO_URL}" alt="Awili Untamed Safaris" width="60" height="60" style="display:block; margin:0 auto 14px; border-radius:50%; border:2px solid #D4AF37;" />
              <div style="color:#D9BA7B; font-size:11px; letter-spacing:2.8px; text-transform:uppercase; font-weight:700;">
                Private 4x4 Kenya Safaris
              </div>
              <h1 style="color:#FFFFFF; font-family:Georgia, 'Times New Roman', serif; font-size:28px; font-weight:600; margin:10px 0 4px; line-height:1.2;">
                Jambo, ${escapeHtml(name)}!
              </h1>
              <p style="color:#E8DFD1; font-size:14px; margin:6px 0 0;">
                Your ${isBooking ? 'Kenya safari booking request' : 'custom safari inquiry'} has been received.
              </p>
            </td>
          </tr>

          <!-- Intro & Summary Card -->
          <tr>
            <td style="padding:30px 32px 24px;">
              <p style="margin:0 0 20px; font-size:15px; line-height:1.7; color:#3D2F1F;">
                Thank you for reaching out to <strong>Awili Untamed Safaris</strong>. Our local safari specialists in Nairobi are reviewing your request and will reply within <strong>24 hours</strong> with confirmed lodge availability and your personalized itinerary.
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#FAF7F2; border-radius:16px; border:1px solid #E8DFD1; overflow:hidden;">
                <tr>
                  <td colspan="2" style="background:#2C3B1F; color:#F2D49B; padding:11px 14px; font-size:11px; font-weight:700; letter-spacing:2px; text-transform:uppercase;">
                    Your Trip Summary
                  </td>
                </tr>
                ${summaryRows}
              </table>

              ${
                lead.notes
                  ? `<div style="margin-top:16px; padding:14px 16px; background:#FAF7F2; border-left:4px solid #D4AF37; border-radius:10px; font-size:13px; color:#3D2F1F; line-height:1.6;">
                      <strong style="color:#2C3B1F;">Your Notes:</strong><br/>${escapeHtml(lead.notes)}
                    </div>`
                  : ''
              }

              <!-- What Happens Next -->
              <div style="margin-top:26px;">
                <div style="font-size:11px; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:#9A430D; margin-bottom:10px;">
                  What Happens Next
                </div>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:13.5px; line-height:1.6; color:#3D2F1F;">
                  <tr>
                    <td style="padding:6px 0; vertical-align:top; width:26px; font-weight:800; color:#D2691E;">1.</td>
                    <td style="padding:6px 0;"><strong>Availability Check (Under 24 hrs):</strong> We verify camp, lodge, and private 4x4 Land Cruiser availability for your dates.</td>
                  </tr>
                  <tr>
                    <td style="padding:6px 0; vertical-align:top; width:26px; font-weight:800; color:#D2691E;">2.</td>
                    <td style="padding:6px 0;"><strong>Tailored Itinerary &amp; Transparent Quote:</strong> Receive a clear day-by-day plan including KWS park fees and transfers.</td>
                  </tr>
                  <tr>
                    <td style="padding:6px 0; vertical-align:top; width:26px; font-weight:800; color:#D2691E;">3.</td>
                    <td style="padding:6px 0;"><strong>Zero Pressure Today:</strong> No deposit is required until you are 100% happy with your itinerary.</td>
                  </tr>
                </table>
              </div>

              <!-- Direct WhatsApp CTA -->
              <div style="margin-top:28px; text-align:center;">
                <a href="https://wa.me/254722792069?text=${encodeURIComponent(
                  `Hi Awili Untamed Safaris! Following up on my request #${refCode} (${pkg}).`
                )}" style="display:inline-block; background:#25D366; color:#FFFFFF; text-decoration:none; font-weight:700; font-size:14px; padding:13px 26px; border-radius:12px;">
                  Chat With Our Nairobi Team on WhatsApp
                </a>
                <div style="margin-top:12px; font-size:12px; color:#6B4E2A;">
                  Or reply directly to this email (<a href="mailto:awiliuntamedsafaris@gmail.com" style="color:#9A430D; text-decoration:none; font-weight:600;">awiliuntamedsafaris@gmail.com</a>)
                </div>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#FAF7F2; padding:20px 32px; border-top:1px solid #EAE1D2; text-align:center; font-size:12px; color:#6B4E2A; line-height:1.6;">
              <strong style="color:#2C3B1F;">Awili Untamed Safaris</strong> · Licensed Kenya Safari Operator<br/>
              Greenspot Tower, Kamakis Eastern Bypass, 3rd Floor, Nairobi, Kenya<br/>
              +254 722 792 069 · <a href="${SITE_ORIGIN}" style="color:#9A430D; text-decoration:none;">www.awiliuntamedsafaris.com</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, html, text: lines.join('\n') };
}

export function buildAdminLeadNotificationEmail(lead: LeadEmailPayload): {
  subject: string;
  html: string;
  text: string;
} {
  const isBooking = lead.type === 'booking';
  const name = lead.fullName || 'Website Visitor';
  const pkg = lead.packageTitle || 'Custom Kenya Safari';
  const cleanPhone = (lead.phone || '').replace(/[^\d]/g, '');
  const refCode = (lead.id || 'AWL').slice(-6).toUpperCase();

  const subject = `New ${isBooking ? 'Safari Booking' : 'Inquiry'} (#${refCode}): ${name} — ${pkg}`;

  const text = [
    `New ${isBooking ? 'Booking Request' : 'Contact Inquiry'} (#${refCode}) on Awili Untamed Safaris`,
    '',
    `Guest: ${name}`,
    `Email: ${lead.email || 'Not provided'}`,
    `Phone / WhatsApp: ${lead.phone || 'Not provided'}`,
    lead.countryOfResidence ? `Country: ${lead.countryOfResidence}` : '',
    `Safari: ${pkg}`,
    `Arrival Date: ${lead.arrivalDate || 'Flexible'}`,
    `Guests: ${lead.adults ?? 2} Adult(s)${lead.children ? `, ${lead.children} Child(ren)` : ''}`,
    lead.lodgeTier ? `Lodge Tier: ${lead.lodgeTier}` : '',
    lead.vehicle ? `Vehicle: ${lead.vehicle}` : '',
    typeof lead.estimatedTotalUsd === 'number'
      ? `Estimated Value: $${lead.estimatedTotalUsd.toLocaleString()} USD`
      : '',
    lead.notes ? `Notes: ${lead.notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const html = `
    <div style="font-family:'DM Sans', Arial, sans-serif; background:#F4EFE6; padding:28px 14px; color:#2C3B1F;">
      <div style="max-width:580px; margin:0 auto; background:#FFFFFF; border-radius:20px; overflow:hidden; border:1px solid #E5DAC8;">
        <div style="background:#182016; padding:22px 26px; border-bottom:3px solid #D4AF37;">
          <div style="color:#F2D49B; font-size:11px; letter-spacing:2px; text-transform:uppercase; font-weight:700;">
            New ${isBooking ? 'Booking Request' : 'Safari Inquiry'} · Ref #${refCode}
          </div>
          <h1 style="color:#FFFFFF; font-size:20px; margin:6px 0 0;">
            ${escapeHtml(name)} — ${escapeHtml(pkg)}
          </h1>
        </div>
        <div style="padding:24px 26px; font-size:14px; line-height:1.7;">
          <div><strong>Guest Name:</strong> ${escapeHtml(name)}</div>
          <div><strong>Phone / WhatsApp:</strong> ${escapeHtml(lead.phone || 'Not provided')}</div>
          <div><strong>Email:</strong> ${escapeHtml(lead.email || 'Not provided')}</div>
          ${
            lead.countryOfResidence
              ? `<div><strong>Country:</strong> ${escapeHtml(lead.countryOfResidence)}</div>`
              : ''
          }
          <hr style="border:none; border-top:1px solid #EEE6D8; margin:14px 0;" />
          <div><strong>Safari:</strong> ${escapeHtml(pkg)}</div>
          <div><strong>Arrival Date:</strong> ${escapeHtml(lead.arrivalDate || 'Flexible')}</div>
          <div><strong>Guests:</strong> ${lead.adults ?? 2} Adult(s)${
            lead.children ? `, ${lead.children} Child(ren)` : ''
          }</div>
          ${lead.lodgeTier ? `<div><strong>Lodge Tier:</strong> ${escapeHtml(lead.lodgeTier)}</div>` : ''}
          ${lead.vehicle ? `<div><strong>Vehicle:</strong> ${escapeHtml(lead.vehicle)}</div>` : ''}
          ${
            typeof lead.estimatedTotalUsd === 'number'
              ? `<div><strong>Estimated Value:</strong> <strong>$${lead.estimatedTotalUsd.toLocaleString()} USD</strong></div>`
              : ''
          }
          ${
            lead.notes
              ? `<div style="margin-top:12px; padding:12px 14px; background:#FAF7F2; border-radius:12px;"><strong>Guest Notes:</strong><br/>${escapeHtml(lead.notes)}</div>`
              : ''
          }
          <div style="margin-top:20px;">
            ${
              cleanPhone
                ? `<a href="https://wa.me/${cleanPhone}" style="display:inline-block; background:#25D366; color:#FFFFFF; text-decoration:none; font-weight:700; padding:10px 18px; border-radius:10px; margin-right:8px;">Reply on WhatsApp</a>`
                : ''
            }
            <a href="${SITE_ORIGIN}/awili-admin" style="display:inline-block; background:#2C3B1F; color:#FFFFFF; text-decoration:none; font-weight:700; padding:10px 18px; border-radius:10px;">Open Admin Portal</a>
          </div>
        </div>
      </div>
    </div>
  `;

  return { subject, html, text };
}

export interface InvoiceLineItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface InvoiceEmailPayload {
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  currency: 'USD' | 'KES' | 'EUR';
  guestName: string;
  guestEmail: string;
  guestPhone?: string;
  packageTitle: string;
  arrivalDate: string;
  travelers: string;
  depositPercent: number;
  items: InvoiceLineItem[];
  paymentInstructions: string;
  notes?: string;
}

function formatMoney(amount: number, currency: 'USD' | 'KES' | 'EUR'): string {
  const rounded = Math.round(amount).toLocaleString();
  if (currency === 'KES') return `KSh ${rounded}`;
  if (currency === 'EUR') return `€${rounded}`;
  return `$${rounded} USD`;
}

export function buildInvoiceEmail(inv: InvoiceEmailPayload): {
  subject: string;
  html: string;
  text: string;
} {
  const total = inv.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const depositPct = Math.min(100, Math.max(0, inv.depositPercent));
  const depositDue = Math.round((total * depositPct) / 100);
  const balanceDue = Math.max(0, total - depositDue);

  const subject = `Invoice ${inv.invoiceNumber} — ${inv.packageTitle} | Awili Untamed Safaris`;

  const textLines = [
    `INVOICE ${inv.invoiceNumber} — AWILI UNTAMED SAFARIS`,
    `Issue Date: ${inv.issueDate} | Due Date: ${inv.dueDate}`,
    '',
    `Billed To: ${inv.guestName} (${inv.guestEmail})`,
    `Safari: ${inv.packageTitle}`,
    `Arrival: ${inv.arrivalDate} | Travelers: ${inv.travelers}`,
    '',
    'LINE ITEMS:',
    ...inv.items.map(
      (it) =>
        `- ${it.description} (x${it.quantity} @ ${formatMoney(it.unitPrice, inv.currency)}) = ${formatMoney(
          it.quantity * it.unitPrice,
          inv.currency
        )}`
    ),
    '',
    `TOTAL: ${formatMoney(total, inv.currency)}`,
    `Deposit Due Now (${depositPct}%): ${formatMoney(depositDue, inv.currency)}`,
    `Balance Due Before Arrival: ${formatMoney(balanceDue, inv.currency)}`,
    '',
    'PAYMENT INSTRUCTIONS:',
    inv.paymentInstructions,
    inv.notes ? `\nNotes:\n${inv.notes}` : '',
    '',
    'Awili Untamed Safaris · Nairobi, Kenya · +254 722 792 069 · awiliuntamedsafaris@gmail.com',
  ].filter(Boolean);

  const rowsHtml = inv.items
    .map(
      (it) => `
      <tr>
        <td style="padding:11px 12px; border-bottom:1px solid #EAE1D2; font-size:13.5px; color:#182016;">${escapeHtml(
          it.description
        )}</td>
        <td style="padding:11px 10px; border-bottom:1px solid #EAE1D2; font-size:13px; color:#5C4426; text-align:center;">${
          it.quantity
        }</td>
        <td style="padding:11px 10px; border-bottom:1px solid #EAE1D2; font-size:13px; color:#5C4426; text-align:right;">${escapeHtml(
          formatMoney(it.unitPrice, inv.currency)
        )}</td>
        <td style="padding:11px 12px; border-bottom:1px solid #EAE1D2; font-size:13.5px; color:#182016; font-weight:700; text-align:right;">${escapeHtml(
          formatMoney(it.quantity * it.unitPrice, inv.currency)
        )}</td>
      </tr>`
    )
    .join('');

  const html = `<!doctype html>
<html>
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /></head>
<body style="margin:0; padding:0; background:#F4EFE6; font-family:'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; color:#2C3B1F;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#F4EFE6; padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="620" cellspacing="0" cellpadding="0" style="max-width:620px; width:100%; background:#FFFFFF; border-radius:24px; overflow:hidden; border:1px solid #E5DAC8;">
          <tr>
            <td style="background:#182016; padding:28px 30px; border-bottom:3px solid #D4AF37;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <img src="${LOGO_URL}" alt="Awili Untamed Safaris" width="52" height="52" style="border-radius:50%; border:2px solid #D4AF37; vertical-align:middle;" />
                    <span style="color:#FFFFFF; font-family:Georgia, serif; font-size:20px; font-weight:700; margin-left:12px; vertical-align:middle;">Awili Untamed Safaris</span>
                  </td>
                  <td align="right" style="color:#F2D49B;">
                    <div style="font-size:11px; letter-spacing:2px; text-transform:uppercase; font-weight:700;">Official Invoice</div>
                    <div style="font-size:18px; font-weight:800; color:#FFFFFF; margin-top:3px;">${escapeHtml(
                      inv.invoiceNumber
                    )}</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:26px 30px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:22px; font-size:13.5px; line-height:1.6;">
                <tr>
                  <td style="vertical-align:top; width:55%;">
                    <div style="font-size:10px; letter-spacing:1.8px; text-transform:uppercase; color:#9A430D; font-weight:700;">Billed To</div>
                    <div style="font-size:15px; font-weight:700; color:#182016; margin-top:2px;">${escapeHtml(
                      inv.guestName
                    )}</div>
                    <div style="color:#5C4426;">${escapeHtml(inv.guestEmail)}</div>
                    ${inv.guestPhone ? `<div style="color:#5C4426;">${escapeHtml(inv.guestPhone)}</div>` : ''}
                  </td>
                  <td style="vertical-align:top; text-align:right; width:45%;">
                    <div style="font-size:10px; letter-spacing:1.8px; text-transform:uppercase; color:#9A430D; font-weight:700;">Invoice Details</div>
                    <div style="margin-top:2px;"><strong>Issued:</strong> ${escapeHtml(inv.issueDate)}</div>
                    <div><strong>Due:</strong> ${escapeHtml(inv.dueDate)}</div>
                    <div><strong>Arrival:</strong> ${escapeHtml(inv.arrivalDate)}</div>
                    <div><strong>Travelers:</strong> ${escapeHtml(inv.travelers)}</div>
                  </td>
                </tr>
              </table>

              <div style="background:#FAF7F2; padding:12px 16px; border-radius:12px; border-left:4px solid #D4AF37; margin-bottom:20px; font-size:14px;">
                <strong>Safari Itinerary:</strong> ${escapeHtml(inv.packageTitle)}
              </div>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #EAE1D2; border-radius:14px; overflow:hidden;">
                <tr style="background:#2C3B1F; color:#F2D49B; font-size:11px; text-transform:uppercase; letter-spacing:1.2px;">
                  <th align="left" style="padding:10px 12px;">Description</th>
                  <th align="center" style="padding:10px 10px;">Qty</th>
                  <th align="right" style="padding:10px 10px;">Unit</th>
                  <th align="right" style="padding:10px 12px;">Amount</th>
                </tr>
                ${rowsHtml}
              </table>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:18px; background:#FAF7F2; border-radius:14px; padding:16px 18px; border:1px solid #EAE1D2;">
                <tr>
                  <td style="font-size:14px; color:#5C4426; padding:4px 0;">Safari Total</td>
                  <td align="right" style="font-size:16px; font-weight:800; color:#182016; padding:4px 0;">${escapeHtml(
                    formatMoney(total, inv.currency)
                  )}</td>
                </tr>
                <tr>
                  <td style="font-size:14px; color:#9A430D; font-weight:700; padding:6px 0;">Deposit Due Now (${depositPct}%)</td>
                  <td align="right" style="font-size:19px; font-weight:800; color:#9A430D; padding:6px 0;">${escapeHtml(
                    formatMoney(depositDue, inv.currency)
                  )}</td>
                </tr>
                <tr>
                  <td style="font-size:13px; color:#6B4E2A; padding:4px 0;">Balance Due Before Arrival</td>
                  <td align="right" style="font-size:14px; font-weight:700; color:#2C3B1F; padding:4px 0;">${escapeHtml(
                    formatMoney(balanceDue, inv.currency)
                  )}</td>
                </tr>
              </table>

              <div style="margin-top:20px; padding:16px 18px; background:#FFFFFF; border:1px dashed #D4AF37; border-radius:14px; font-size:13px; line-height:1.65; color:#3D2F1F;">
                <div style="font-size:11px; font-weight:800; letter-spacing:1.6px; text-transform:uppercase; color:#2C3B1F; margin-bottom:6px;">
                  Payment Instructions
                </div>
                <div style="white-space:pre-line;">${escapeHtml(inv.paymentInstructions)}</div>
              </div>

              ${
                inv.notes
                  ? `<div style="margin-top:14px; font-size:13px; color:#5C4426; line-height:1.6;"><strong>Note:</strong> ${escapeHtml(
                      inv.notes
                    )}</div>`
                  : ''
              }

              <div style="margin-top:24px; text-align:center;">
                <a href="https://wa.me/254722792069?text=${encodeURIComponent(
                  `Hi Awili Untamed Safaris! Regarding Invoice ${inv.invoiceNumber} (${inv.packageTitle}).`
                )}" style="display:inline-block; background:#25D366; color:#FFFFFF; text-decoration:none; font-weight:700; font-size:13.5px; padding:12px 24px; border-radius:12px;">
                  Questions? Chat on WhatsApp
                </a>
              </div>
            </td>
          </tr>
          <tr>
            <td style="background:#FAF7F2; padding:18px 30px; border-top:1px solid #EAE1D2; text-align:center; font-size:12px; color:#6B4E2A; line-height:1.6;">
              <strong style="color:#2C3B1F;">Awili Untamed Safaris</strong> · Greenspot Tower, Kamakis Eastern Bypass, 3rd Floor, Nairobi, Kenya<br/>
              +254 722 792 069 · <a href="mailto:awiliuntamedsafaris@gmail.com" style="color:#9A430D; text-decoration:none;">awiliuntamedsafaris@gmail.com</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, html, text: textLines.join('\n') };
}

export interface ItineraryEmailPayload {
  guestName: string;
  guestEmail: string;
  packageTitle: string;
  duration: string;
  arrivalDate: string;
  travelers: string;
  lodgeTier?: string;
  vehicle?: string;
  overview: string;
  days: { day: number; title: string; description: string; meals: string; accommodation: string }[];
  includes: string[];
  excludes: string[];
  notes?: string;
}

export function buildItineraryEmail(itin: ItineraryEmailPayload): {
  subject: string;
  html: string;
  text: string;
} {
  const subject = `Your Custom Kenya Safari Itinerary — ${itin.packageTitle} | Awili Untamed Safaris`;

  const textLines = [
    `JAMBO ${itin.guestName.toUpperCase()}!`,
    `Your Tailored Kenya Safari Itinerary — ${itin.packageTitle}`,
    `Duration: ${itin.duration} | Arrival: ${itin.arrivalDate} | Travelers: ${itin.travelers}`,
    '',
    itin.overview,
    '',
    'DAY-BY-DAY ITINERARY:',
    ...itin.days.map(
      (d) =>
        `Day ${d.day}: ${d.title}\n${d.description}\nMeals: ${d.meals} | Stay: ${d.accommodation}\n`
    ),
    'INCLUDED:',
    ...itin.includes.map((i) => `- ${i}`),
    '',
    'EXCLUDED:',
    ...itin.excludes.map((e) => `- ${e}`),
    itin.notes ? `\nSpecialist Note:\n${itin.notes}` : '',
    '',
    'Awili Untamed Safaris · Nairobi, Kenya · +254 722 792 069 · awiliuntamedsafaris@gmail.com',
  ].filter(Boolean);

  const daysHtml = itin.days
    .map(
      (d) => `
      <div style="margin-bottom:14px; padding:16px 18px; background:#FAF7F2; border-radius:14px; border:1px solid #EAE1D2;">
        <div style="font-size:11px; font-weight:800; letter-spacing:1.6px; text-transform:uppercase; color:#9A430D;">Day ${
          d.day
        }</div>
        <div style="font-size:15px; font-weight:700; color:#182016; margin-top:3px;">${escapeHtml(
          d.title
        )}</div>
        <p style="margin:8px 0 10px; font-size:13.5px; line-height:1.65; color:#3D2F1F;">${escapeHtml(
          d.description
        )}</p>
        <div style="font-size:12px; color:#6B4E2A;"><strong>Meals:</strong> ${escapeHtml(
          d.meals
        )} &nbsp;·&nbsp; <strong>Stay:</strong> ${escapeHtml(d.accommodation)}</div>
      </div>`
    )
    .join('');

  const html = `<!doctype html>
<html>
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /></head>
<body style="margin:0; padding:0; background:#F4EFE6; font-family:'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; color:#2C3B1F;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#F4EFE6; padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="620" cellspacing="0" cellpadding="0" style="max-width:620px; width:100%; background:#FFFFFF; border-radius:24px; overflow:hidden; border:1px solid #E5DAC8;">
          <tr>
            <td style="background:#182016; padding:30px 30px 26px; text-align:center; border-bottom:3px solid #D4AF37;">
              <img src="${LOGO_URL}" alt="Awili Untamed Safaris" width="56" height="56" style="display:block; margin:0 auto 12px; border-radius:50%; border:2px solid #D4AF37;" />
              <div style="color:#D9BA7B; font-size:11px; letter-spacing:2.4px; text-transform:uppercase; font-weight:700;">Custom Kenya Safari Proposal</div>
              <h1 style="color:#FFFFFF; font-family:Georgia, serif; font-size:24px; margin:8px 0 4px;">${escapeHtml(
                itin.packageTitle
              )}</h1>
              <div style="color:#E8DFD1; font-size:13px;">Prepared exclusively for ${escapeHtml(
                itin.guestName
              )} · ${escapeHtml(itin.duration)} · ${escapeHtml(itin.travelers)}</div>
            </td>
          </tr>
          <tr>
            <td style="padding:26px 30px;">
              <div style="background:#FAF7F2; border-radius:14px; padding:14px 16px; border:1px solid #EAE1D2; font-size:13px; margin-bottom:20px;">
                <strong>Arrival:</strong> ${escapeHtml(itin.arrivalDate)}
                ${itin.lodgeTier ? ` &nbsp;·&nbsp; <strong>Lodge Tier:</strong> ${escapeHtml(itin.lodgeTier)}` : ''}
                ${itin.vehicle ? ` &nbsp;·&nbsp; <strong>Vehicle:</strong> ${escapeHtml(itin.vehicle)}` : ''}
              </div>
              ${
                itin.overview
                  ? `<p style="margin:0 0 20px; font-size:14.5px; line-height:1.7; color:#3D2F1F;">${escapeHtml(
                      itin.overview
                    )}</p>`
                  : ''
              }

              <div style="font-size:11px; font-weight:800; letter-spacing:2px; text-transform:uppercase; color:#2C3B1F; margin-bottom:12px;">
                Day-by-Day Safari Schedule
              </div>
              ${daysHtml}

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:18px;">
                <tr>
                  <td style="vertical-align:top; width:50%; padding-right:10px;">
                    <div style="font-size:11px; font-weight:800; text-transform:uppercase; letter-spacing:1.4px; color:#15803D; margin-bottom:6px;">Included</div>
                    <ul style="margin:0; padding-left:18px; font-size:12.5px; line-height:1.65; color:#3D2F1F;">
                      ${itin.includes.map((i) => `<li>${escapeHtml(i)}</li>`).join('')}
                    </ul>
                  </td>
                  <td style="vertical-align:top; width:50%; padding-left:10px;">
                    <div style="font-size:11px; font-weight:800; text-transform:uppercase; letter-spacing:1.4px; color:#9A430D; margin-bottom:6px;">Excluded</div>
                    <ul style="margin:0; padding-left:18px; font-size:12.5px; line-height:1.65; color:#6B4E2A;">
                      ${itin.excludes.map((e) => `<li>${escapeHtml(e)}</li>`).join('')}
                    </ul>
                  </td>
                </tr>
              </table>

              ${
                itin.notes
                  ? `<div style="margin-top:18px; padding:14px 16px; background:#FAF7F2; border-left:4px solid #D4AF37; border-radius:10px; font-size:13px; color:#3D2F1F;"><strong>Specialist Note:</strong> ${escapeHtml(
                      itin.notes
                    )}</div>`
                  : ''
              }

              <div style="margin-top:24px; text-align:center;">
                <a href="https://wa.me/254722792069?text=${encodeURIComponent(
                  `Hi Awili Untamed Safaris! I received the itinerary for ${itin.packageTitle} and would like to confirm.`
                )}" style="display:inline-block; background:#25D366; color:#FFFFFF; text-decoration:none; font-weight:700; font-size:13.5px; padding:12px 24px; border-radius:12px;">
                  Confirm Itinerary on WhatsApp
                </a>
              </div>
            </td>
          </tr>
          <tr>
            <td style="background:#FAF7F2; padding:18px 30px; border-top:1px solid #EAE1D2; text-align:center; font-size:12px; color:#6B4E2A; line-height:1.6;">
              <strong style="color:#2C3B1F;">Awili Untamed Safaris</strong> · Nairobi, Kenya · +254 722 792 069 · awiliuntamedsafaris@gmail.com
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, html, text: textLines.join('\n') };
}

