import { FormEvent, useMemo, useState } from 'react';
import { FileText, Map, Plus, Printer, Send, Trash2, X } from 'lucide-react';
import {
  ADMIN_TOKEN_SESSION_KEY,
  SafariLead,
  useSiteData,
} from '../../context/SiteDataContext';
import { ItineraryDay } from '../../data/safaris';
import { WhatsAppIcon } from '../SocialIcons';

export type DocumentModalMode = 'invoice' | 'itinerary';

interface AdminDocumentModalProps {
  lead: SafariLead;
  mode: DocumentModalMode;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

function cleanPhone(phone: string): string {
  return phone.replace(/[^\d]/g, '');
}

function formatMoney(amount: number, currency: 'USD' | 'KES' | 'EUR'): string {
  const rounded = Math.round(amount).toLocaleString();
  if (currency === 'KES') return `KSh ${rounded}`;
  if (currency === 'EUR') return `€${rounded}`;
  return `$${rounded} USD`;
}

export function AdminDocumentModal({
  lead,
  mode,
  onClose,
  onNotify,
}: AdminDocumentModalProps) {
  const { packages, settings, updateLead } = useSiteData();
  const matchedPackage = useMemo(
    () =>
      packages.find((p) => p.id === lead.packageId) ??
      packages.find((p) => p.title.toLowerCase() === lead.packageTitle.toLowerCase()) ??
      null,
    [packages, lead.packageId, lead.packageTitle]
  );

  const today = new Date().toISOString().slice(0, 10);
  const dueDefault = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const defaultInvNo =
    lead.lastInvoiceNumber ||
    `INV-AWL-${today.slice(2, 7).replace('-', '')}-${lead.id.slice(-4).toUpperCase()}`;

  const [guestEmail, setGuestEmail] = useState(lead.email || '');
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Invoice state
  const [invoiceNumber, setInvoiceNumber] = useState(defaultInvNo);
  const [issueDate, setIssueDate] = useState(today);
  const [dueDate, setDueDate] = useState(dueDefault);
  const [currency, setCurrency] = useState<'USD' | 'KES' | 'EUR'>('USD');
  const [depositPercent, setDepositPercent] = useState(30);
  const [paymentInstructions, setPaymentInstructions] = useState(
    settings.paymentInstructions ||
      'M-Pesa / Bank Transfer details will be confirmed upon reply.\nNairobi Desk: +254 722 792 069 · awiliuntamedsafaris@gmail.com'
  );
  const [invoiceNotes, setInvoiceNotes] = useState(
    '30% deposit confirms your private 4x4 safari vehicle and lodge reservations.'
  );
  const [items, setItems] = useState<InvoiceItem[]>(() => {
    const adults = Math.max(1, lead.adults || 2);
    const estTotal = lead.estimatedTotalUsd ?? (matchedPackage ? matchedPackage.price * adults : 1500);
    const adultUnit = Math.round(estTotal / adults);
    const initial: InvoiceItem[] = [
      {
        description: `${lead.packageTitle}${lead.lodgeTier ? ` (${lead.lodgeTier})` : ''}`,
        quantity: adults,
        unitPrice: adultUnit,
      },
    ];
    if (lead.children > 0) {
      initial.push({
        description: 'Child Safari Rate (70% of adult rate)',
        quantity: lead.children,
        unitPrice: Math.round(adultUnit * 0.7),
      });
    }
    return initial;
  });

  // Itinerary state
  const [itinTitle, setItinTitle] = useState(lead.packageTitle);
  const [itinDuration, setItinDuration] = useState(matchedPackage?.duration ?? 'Custom Duration');
  const [itinOverview, setItinOverview] = useState(
    matchedPackage?.description ??
      `Tailor-made private 4x4 Kenya safari prepared for ${lead.fullName}.`
  );
  const [days, setDays] = useState<ItineraryDay[]>(() =>
    matchedPackage?.itinerary?.length
      ? JSON.parse(JSON.stringify(matchedPackage.itinerary))
      : [
          {
            day: 1,
            title: 'Nairobi Arrival & Safari Departure',
            description:
              'Meet your private Awili naturalist guide at JKIA or your Nairobi hotel and depart in your 4x4 Land Cruiser.',
            meals: 'Lunch & Dinner',
            accommodation: lead.lodgeTier ? `${lead.lodgeTier} Safari Camp` : 'Safari Lodge',
          },
        ]
  );
  const [includesText, setIncludesText] = useState(
    (
      matchedPackage?.includes ?? [
        'Private 4x4 Safari Land Cruiser with pop-up roof',
        'Experienced English-speaking local driver-guide',
        'All KWS national park & reserve entry fees',
        'Full-board lodge / tented camp accommodation',
        'Unlimited bottled mineral water on game drives',
        'Nairobi hotel / JKIA airport pickup & drop-off',
      ]
    ).join('\n')
  );
  const [excludesText, setExcludesText] = useState(
    (
      matchedPackage?.excludes ?? [
        'International flights & Kenya eTA visa',
        'Travel & medical evacuation insurance',
        'Personal tips & alcoholic beverages',
      ]
    ).join('\n')
  );
  const [itinNotes, setItinNotes] = useState(
    'Every lodge, flight connection, and daily game drive timing can be adjusted to match your preference.'
  );

  const travelersLabel = `${lead.adults} Adult${lead.adults !== 1 ? 's' : ''}${
    lead.children > 0 ? `, ${lead.children} Child${lead.children !== 1 ? 'ren' : ''}` : ''
  }`;

  const totalAmount = items.reduce((sum, it) => sum + it.quantity * it.unitPrice, 0);
  const depositAmount = Math.round((totalAmount * Math.min(100, Math.max(0, depositPercent))) / 100);
  const balanceAmount = Math.max(0, totalAmount - depositAmount);

  const handleSendEmail = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!guestEmail.trim()) {
      setErrorMsg('Please enter the guest email address.');
      return;
    }

    setSending(true);
    try {
      const token = window.sessionStorage.getItem(ADMIN_TOKEN_SESSION_KEY) || '';
      const payload =
        mode === 'invoice'
          ? {
              invoiceNumber: invoiceNumber.trim(),
              issueDate,
              dueDate,
              currency,
              guestName: lead.fullName,
              guestEmail: guestEmail.trim(),
              guestPhone: lead.phone,
              packageTitle: lead.packageTitle,
              arrivalDate: lead.arrivalDate || 'Flexible',
              travelers: travelersLabel,
              depositPercent,
              items: items.filter((i) => i.description.trim()),
              paymentInstructions,
              notes: invoiceNotes.trim() || undefined,
            }
          : {
              guestName: lead.fullName,
              guestEmail: guestEmail.trim(),
              packageTitle: itinTitle.trim(),
              duration: itinDuration.trim(),
              arrivalDate: lead.arrivalDate || 'Flexible',
              travelers: travelersLabel,
              lodgeTier: lead.lodgeTier,
              vehicle: lead.vehicle,
              overview: itinOverview.trim(),
              days,
              includes: includesText
                .split('\n')
                .map((s) => s.trim())
                .filter(Boolean),
              excludes: excludesText
                .split('\n')
                .map((s) => s.trim())
                .filter(Boolean),
              notes: itinNotes.trim() || undefined,
            };

      const res = await fetch('/api/admin/send-document', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-token': token,
        },
        body: JSON.stringify({ kind: mode, payload }),
      });

      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setErrorMsg(json.error || `Failed to send ${mode} email.`);
        return;
      }

      if (mode === 'invoice') {
        updateLead(lead.id, {
          email: guestEmail.trim(),
          lastInvoiceNumber: invoiceNumber.trim(),
          lastInvoiceSentAt: new Date().toISOString(),
          status: lead.status === 'new' ? 'contacted' : lead.status,
        });
        onNotify(`Invoice ${invoiceNumber.trim()} emailed to ${guestEmail.trim()}`);
      } else {
        updateLead(lead.id, {
          email: guestEmail.trim(),
          lastItinerarySentAt: new Date().toISOString(),
          status: lead.status === 'new' ? 'contacted' : lead.status,
        });
        onNotify(`Custom itinerary emailed to ${guestEmail.trim()}`);
      }
      onClose();
    } catch {
      setErrorMsg('Network error while sending email.');
    } finally {
      setSending(false);
    }
  };

  const handlePrintPdf = () => {
    const win = window.open('', '_blank', 'width=900,height=900');
    if (!win) return;

    const bodyHtml =
      mode === 'invoice'
        ? `
        <div class="header">
          <div>
            <div class="eyebrow">AWILI UNTAMED SAFARIS · NAIROBI, KENYA</div>
            <h1>OFFICIAL INVOICE</h1>
          </div>
          <div style="text-align:right">
            <div class="inv-no">${invoiceNumber}</div>
            <div class="meta">Issued: ${issueDate} · Due: ${dueDate}</div>
          </div>
        </div>
        <div class="grid">
          <div><strong>Billed To:</strong><br/>${lead.fullName}<br/>${guestEmail}<br/>${lead.phone}</div>
          <div style="text-align:right"><strong>Safari:</strong> ${lead.packageTitle}<br/><strong>Arrival:</strong> ${lead.arrivalDate}<br/><strong>Travelers:</strong> ${travelersLabel}</div>
        </div>
        <table>
          <thead><tr><th>Description</th><th style="text-align:center">Qty</th><th style="text-align:right">Unit</th><th style="text-align:right">Amount</th></tr></thead>
          <tbody>
            ${items
              .map(
                (it) =>
                  `<tr><td>${it.description}</td><td style="text-align:center">${it.quantity}</td><td style="text-align:right">${formatMoney(
                    it.unitPrice,
                    currency
                  )}</td><td style="text-align:right"><strong>${formatMoney(
                    it.quantity * it.unitPrice,
                    currency
                  )}</strong></td></tr>`
              )
              .join('')}
          </tbody>
        </table>
        <div class="totals">
          <div><span>Safari Total</span><strong>${formatMoney(totalAmount, currency)}</strong></div>
          <div class="highlight"><span>Deposit Due Now (${depositPercent}%)</span><strong>${formatMoney(
            depositAmount,
            currency
          )}</strong></div>
          <div><span>Balance Before Arrival</span><strong>${formatMoney(balanceAmount, currency)}</strong></div>
        </div>
        <div class="box"><strong>Payment Instructions</strong><br/><pre>${paymentInstructions}</pre></div>
        ${invoiceNotes ? `<p class="note"><strong>Note:</strong> ${invoiceNotes}</p>` : ''}
      `
        : `
        <div class="header">
          <div>
            <div class="eyebrow">AWILI UNTAMED SAFARIS · CUSTOM KENYA ITINERARY</div>
            <h1>${itinTitle}</h1>
          </div>
          <div style="text-align:right">
            <div class="meta">Prepared for <strong>${lead.fullName}</strong></div>
            <div class="meta">${itinDuration} · ${travelersLabel} · Arrival: ${lead.arrivalDate}</div>
          </div>
        </div>
        <p>${itinOverview}</p>
        <h2>Day-by-Day Schedule</h2>
        ${days
          .map(
            (d) =>
              `<div class="day"><div class="eyebrow">DAY ${d.day}</div><h3>${d.title}</h3><p>${d.description}</p><div class="meta"><strong>Meals:</strong> ${d.meals} · <strong>Stay:</strong> ${d.accommodation}</div></div>`
          )
          .join('')}
        <div class="grid">
          <div class="box"><strong>Included</strong><ul>${includesText
            .split('\n')
            .filter(Boolean)
            .map((i) => `<li>${i}</li>`)
            .join('')}</ul></div>
          <div class="box"><strong>Excluded</strong><ul>${excludesText
            .split('\n')
            .filter(Boolean)
            .map((i) => `<li>${i}</li>`)
            .join('')}</ul></div>
        </div>
      `;

    win.document.write(`<!doctype html><html><head><title>${
      mode === 'invoice' ? invoiceNumber : itinTitle
    }</title><style>
      body{font-family:system-ui,-apple-system,sans-serif;color:#182016;padding:36px;max-width:800px;margin:0 auto;line-height:1.55}
      .header{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:3px solid #D4AF37;padding-bottom:16px;margin-bottom:24px}
      .eyebrow{font-size:10px;letter-spacing:2px;font-weight:800;color:#9A430D;text-transform:uppercase}
      h1{margin:4px 0 0;font-size:24px} h2{font-size:16px;margin:24px 0 12px} h3{margin:2px 0 6px;font-size:15px}
      .inv-no{font-size:20px;font-weight:800;color:#2C3B1F} .meta{font-size:12px;color:#6B4E2A}
      .grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin:18px 0;font-size:13px}
      table{width:100%;border-collapse:collapse;margin:16px 0;font-size:13px}
      th{background:#182016;color:#F2D49B;padding:10px;text-align:left;font-size:11px;text-transform:uppercase}
      td{padding:10px;border-bottom:1px solid #E5DAC8}
      .totals{background:#FAF7F2;border:1px solid #E5DAC8;border-radius:12px;padding:14px 18px;margin:16px 0}
      .totals div{display:flex;justify-content:space-between;padding:4px 0;font-size:14px}
      .totals .highlight{color:#9A430D;font-size:17px;border-top:1px solid #E5DAC8;border-bottom:1px solid #E5DAC8;margin:6px 0;padding:8px 0}
      .box,.day{background:#FAF7F2;border:1px solid #E5DAC8;border-radius:12px;padding:14px 16px;margin:12px 0;font-size:13px}
      pre{font-family:inherit;white-space:pre-wrap;margin:6px 0 0}
      .footer{margin-top:30px;padding-top:14px;border-top:1px solid #E5DAC8;text-align:center;font-size:11px;color:#6B4E2A}
      @media print{body{padding:0}}
    </style></head><body>${bodyHtml}<div class="footer">Awili Untamed Safaris · Greenspot Tower, Kamakis Eastern Bypass, Nairobi, Kenya · +254 722 792 069 · awiliuntamedsafaris@gmail.com</div><script>window.onload=function(){window.print();}</script></body></html>`);
    win.document.close();
  };

  const handleShareWhatsApp = () => {
    const phone = cleanPhone(lead.phone);
    const text =
      mode === 'invoice'
        ? [
            `Jambo ${lead.fullName}! Here is your Awili Untamed Safaris Invoice (${invoiceNumber}):`,
            `Safari: ${lead.packageTitle}`,
            `Arrival: ${lead.arrivalDate} · ${travelersLabel}`,
            `Total: ${formatMoney(totalAmount, currency)}`,
            `Deposit Due Now (${depositPercent}%): ${formatMoney(depositAmount, currency)}`,
            `Balance Before Arrival: ${formatMoney(balanceAmount, currency)}`,
            '',
            'Payment Instructions:',
            paymentInstructions,
          ].join('\n')
        : [
            `Jambo ${lead.fullName}! Here is your custom Kenya Safari Itinerary for ${itinTitle} (${itinDuration}):`,
            ...days.map((d) => `• Day ${d.day}: ${d.title} (${d.accommodation})`),
            '',
            'Reply here to confirm or request any adjustments!',
          ].join('\n');

    const url = phone
      ? `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
      : `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden shadow-2xl border border-black/10"
      >
        <div className="px-6 py-4 bg-[#182016] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            {mode === 'invoice' ? (
              <FileText className="w-5 h-5 text-[#D4AF37]" />
            ) : (
              <Map className="w-5 h-5 text-[#D4AF37]" />
            )}
            <div>
              <h2 className="text-base font-bold leading-tight">
                {mode === 'invoice'
                  ? `Generate & Send Invoice — ${lead.fullName}`
                  : `Send Custom Safari Itinerary — ${lead.fullName}`}
              </h2>
              <p className="text-[11px] text-white/70">
                Branded email sent via Resend (from bookings@awiliuntamedsafaris.com) + copy to your inbox
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSendEmail} className="overflow-y-auto p-6 space-y-5">
          {/* Guest Recipient Email */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#6B4E2A] mb-1">
              Guest Recipient Email *
            </label>
            <input
              type="email"
              required
              value={guestEmail}
              onChange={(e) => setGuestEmail(e.target.value)}
              placeholder="guest@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm font-semibold text-[#2C3B1F]"
            />
          </div>

          {mode === 'invoice' ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Invoice #</label>
                  <input
                    type="text"
                    required
                    value={invoiceNumber}
                    onChange={(e) => setInvoiceNumber(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm font-bold text-[#2C3B1F]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Currency</label>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value as 'USD' | 'KES' | 'EUR')}
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm font-bold text-[#2C3B1F]"
                  >
                    <option value="USD">USD ($)</option>
                    <option value="KES">KES (KSh)</option>
                    <option value="EUR">EUR (€)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Deposit %</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={depositPercent}
                    onChange={(e) => setDepositPercent(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm font-bold text-[#2C3B1F] tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Issue Date</label>
                  <input
                    type="date"
                    value={issueDate}
                    onChange={(e) => setIssueDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-xs text-[#2C3B1F]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Due Date</label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-xs text-[#2C3B1F]"
                  />
                </div>
              </div>

              {/* Line Items */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#9A430D]">
                    Line Items
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setItems([...items, { description: 'Optional Extra / Add-on', quantity: 1, unitPrice: 100 }])
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#2C3B1F]/10 hover:bg-[#2C3B1F] text-[#2C3B1F] hover:text-white text-xs font-bold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Item
                  </button>
                </div>

                {items.map((item, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-12 gap-2 items-center bg-[#FAF7F2] p-2.5 rounded-xl border border-black/8"
                  >
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) =>
                        setItems(
                          items.map((it, i) => (i === idx ? { ...it, description: e.target.value } : it))
                        )
                      }
                      placeholder="Description"
                      className="col-span-6 px-2.5 py-1.5 rounded-lg bg-white border border-black/10 text-xs text-[#2C3B1F]"
                    />
                    <input
                      type="number"
                      min={1}
                      value={item.quantity}
                      onChange={(e) =>
                        setItems(
                          items.map((it, i) =>
                            i === idx ? { ...it, quantity: Math.max(1, Number(e.target.value)) } : it
                          )
                        )
                      }
                      className="col-span-2 px-2 py-1.5 rounded-lg bg-white border border-black/10 text-xs text-center font-bold tabular-nums"
                    />
                    <input
                      type="number"
                      value={item.unitPrice}
                      onChange={(e) =>
                        setItems(
                          items.map((it, i) =>
                            i === idx ? { ...it, unitPrice: Number(e.target.value) } : it
                          )
                        )
                      }
                      className="col-span-3 px-2 py-1.5 rounded-lg bg-white border border-black/10 text-xs text-right font-bold tabular-nums"
                    />
                    <button
                      type="button"
                      disabled={items.length <= 1}
                      onClick={() => setItems(items.filter((_, i) => i !== idx))}
                      className="col-span-1 flex justify-center text-red-600 disabled:opacity-30 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}

                <div className="p-4 rounded-2xl bg-[#182016] text-white flex flex-wrap items-center justify-between gap-4 text-xs">
                  <div>
                    <span className="text-white/70">Total:</span>{' '}
                    <strong className="text-base tabular-nums">{formatMoney(totalAmount, currency)}</strong>
                  </div>
                  <div>
                    <span className="text-[#F2D49B]">Deposit ({depositPercent}%):</span>{' '}
                    <strong className="text-base text-[#F2D49B] tabular-nums">
                      {formatMoney(depositAmount, currency)}
                    </strong>
                  </div>
                  <div>
                    <span className="text-white/70">Balance:</span>{' '}
                    <strong className="tabular-nums">{formatMoney(balanceAmount, currency)}</strong>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#6B4E2A] mb-1">
                  Payment Instructions (M-Pesa Paybill / Bank Account)
                </label>
                <textarea
                  rows={3}
                  value={paymentInstructions}
                  onChange={(e) => setPaymentInstructions(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-xs text-[#2C3B1F]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#6B4E2A] mb-1">
                  Additional Note to Guest (Optional)
                </label>
                <input
                  type="text"
                  value={invoiceNotes}
                  onChange={(e) => setInvoiceNotes(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-xs text-[#2C3B1F]"
                />
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Safari Title</label>
                  <input
                    type="text"
                    required
                    value={itinTitle}
                    onChange={(e) => setItinTitle(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm font-semibold text-[#2C3B1F]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Duration</label>
                  <input
                    type="text"
                    value={itinDuration}
                    onChange={(e) => setItinDuration(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Overview</label>
                <textarea
                  rows={2}
                  value={itinOverview}
                  onChange={(e) => setItinOverview(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-xs text-[#2C3B1F]"
                />
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#9A430D]">
                    Day-by-Day Schedule ({days.length} Days)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setDays([
                        ...days,
                        {
                          day: days.length + 1,
                          title: `Day ${days.length + 1} Game Drives`,
                          description: '',
                          meals: 'Breakfast, Lunch & Dinner',
                          accommodation: 'Safari Tented Camp',
                        },
                      ])
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#2C3B1F]/10 hover:bg-[#2C3B1F] text-[#2C3B1F] hover:text-white text-xs font-bold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Day
                  </button>
                </div>

                {days.map((d, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-[#FAF7F2] border border-black/8 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-extrabold text-[#9A430D]">DAY {d.day}</span>
                      {days.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setDays(
                              days.filter((_, i) => i !== idx).map((x, i) => ({ ...x, day: i + 1 }))
                            )
                          }
                          className="text-[11px] text-red-600 hover:underline cursor-pointer"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      value={d.title}
                      onChange={(e) =>
                        setDays(days.map((x, i) => (i === idx ? { ...x, title: e.target.value } : x)))
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-black/10 text-xs font-semibold text-[#2C3B1F]"
                    />
                    <textarea
                      rows={2}
                      value={d.description}
                      onChange={(e) =>
                        setDays(
                          days.map((x, i) => (i === idx ? { ...x, description: e.target.value } : x))
                        )
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-black/10 text-xs text-[#2C3B1F]"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={d.meals}
                        onChange={(e) =>
                          setDays(days.map((x, i) => (i === idx ? { ...x, meals: e.target.value } : x)))
                        }
                        placeholder="Meals"
                        className="px-2.5 py-1 rounded-lg bg-white border border-black/10 text-[11px]"
                      />
                      <input
                        type="text"
                        value={d.accommodation}
                        onChange={(e) =>
                          setDays(
                            days.map((x, i) =>
                              i === idx ? { ...x, accommodation: e.target.value } : x
                            )
                          )
                        }
                        placeholder="Lodge / Camp"
                        className="px-2.5 py-1 rounded-lg bg-white border border-black/10 text-[11px]"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#6B4E2A] mb-1">
                    Included (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={includesText}
                    onChange={(e) => setIncludesText(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6B4E2A] mb-1">
                    Excluded (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={excludesText}
                    onChange={(e) => setExcludesText(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#6B4E2A] mb-1">
                  Specialist Note
                </label>
                <input
                  type="text"
                  value={itinNotes}
                  onChange={(e) => setItinNotes(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-xs"
                />
              </div>
            </>
          )}

          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
              {errorMsg}
            </div>
          )}

          {/* Action Bar */}
          <div className="pt-4 border-t border-black/8 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handlePrintPdf}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] hover:bg-[#F0E6D2] border border-black/12 text-xs font-bold text-[#2C3B1F] cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / PDF</span>
              </button>
              <button
                type="button"
                onClick={handleShareWhatsApp}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-xs font-bold text-white cursor-pointer"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </button>
            </div>

            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#B85414] to-[#9A430D] hover:from-[#9A430D] hover:to-[#7F3609] disabled:opacity-60 text-white text-xs sm:text-sm font-bold shadow-sm cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>
                {sending
                  ? 'Sending via Resend...'
                  : mode === 'invoice'
                    ? 'Send Invoice to Guest Email'
                    : 'Send Itinerary to Guest Email'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
