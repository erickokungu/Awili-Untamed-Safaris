import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { getPerPersonRateForGuests, SafariPackage } from '../data/safaris';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './SocialIcons';

export interface CartItem {
  pkg: SafariPackage;
  guests: number;
  travelDate: string;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateGuests: (id: string, guests: number) => void;
  onUpdateDate: (id: string, date: string) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onBrowsePackages: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateGuests,
  onUpdateDate,
  onRemoveItem,
  onClearCart,
  onBrowsePackages,
}: CartDrawerProps) {
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [bookedSuccess, setBookedSuccess] = useState(false);
  const [formError, setFormError] = useState('');

  const minDate = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (items.length > 0 || !open) {
      setBookedSuccess(false);
    }
  }, [items.length, open]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const totalAmount = items.reduce((sum, item) => {
    const rate = getPerPersonRateForGuests(item.pkg.price, item.guests);
    return sum + rate * item.guests;
  }, 0);

  const handleConfirmBooking = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!guestName.trim() || !guestEmail.trim()) {
      setFormError('Please enter your name and email address to request this booking.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setBookedSuccess(true);
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Safari Trip Planner Cart"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#FAF7F2] h-full shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 bg-[#2C3B1F] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
            <div>
              <h2 className="text-lg font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                Your Safari Planner
              </h2>
              <p className="text-xs text-[#F0E6D2]/75 tabular-nums">
                {items.length} {items.length === 1 ? 'itinerary' : 'itineraries'} selected
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close safari planner"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {bookedSuccess ? (
            <div className="bg-white rounded-3xl p-8 text-center border border-black/6 space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3
                className="text-xl font-bold text-[#2C3B1F]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Reservation Request Confirmed
              </h3>
              <p className="text-sm text-[#6B4E2A] leading-relaxed">
                Thank you, <strong>{guestName}</strong>. Our Awili Untamed Safaris specialists in
                Nairobi have received your itinerary request and will confirm lodge availability
                at <strong>{guestEmail}</strong> within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setBookedSuccess(false);
                  onClose();
                }}
                className="px-6 py-3 rounded-full bg-[#2C3B1F] text-white text-sm font-semibold cursor-pointer"
              >
                Return to Website
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="bg-white rounded-3xl p-10 text-center border border-black/6">
              <ShoppingBag className="w-10 h-10 text-[#6B4E2A]/45 mx-auto mb-3" />
              <h3
                className="text-lg font-bold text-[#2C3B1F] mb-2"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Your safari planner is empty
              </h3>
              <p className="text-sm text-[#6B4E2A] mb-6">
                Select any safari package to customize traveler numbers, travel dates, and request
                a formal reservation quote.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowsePackages();
                }}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-[#D2691E] to-[#D4AF37] text-white text-sm font-bold cursor-pointer"
              >
                Browse Safari Packages
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {items.map((item) => {
                  const unitRate = getPerPersonRateForGuests(item.pkg.price, item.guests);
                  const hasGroupDiscount = unitRate < item.pkg.price;
                  return (
                    <div
                      key={item.pkg.id}
                      className="bg-white rounded-2xl p-4 border border-black/6 shadow-xs space-y-3"
                    >
                      <div className="flex gap-3.5">
                        <SafeImage
                          src={item.pkg.image}
                          alt={item.pkg.title}
                          className="w-20 h-20 rounded-xl object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-bold text-sm text-[#2C3B1F] leading-snug line-clamp-2">
                              {item.pkg.title}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.pkg.id)}
                              aria-label={`Remove ${item.pkg.title}`}
                              className="text-[#6B4E2A] hover:text-red-600 p-1 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="text-xs text-[#6B4E2A] mt-1">
                            {item.pkg.country} · {item.pkg.duration}
                          </div>
                          <div className="text-sm font-bold text-[#D4AF37] mt-1 tabular-nums">
                            ${unitRate.toLocaleString()} / person
                            {hasGroupDiscount && (
                              <span className="ml-2 text-[11px] font-semibold text-emerald-700">
                                Group rate applied
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 pt-2 border-t border-black/6">
                        <div>
                          <label className="block text-[11px] font-semibold uppercase text-[#6B4E2A] mb-1">
                            Travelers
                          </label>
                          <div className="inline-flex items-center border border-black/12 rounded-lg bg-[#FAF7F2]">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateGuests(item.pkg.id, Math.max(1, item.guests - 1))
                              }
                              aria-label="Decrease guests"
                              className="p-2 text-[#2C3B1F] hover:bg-black/5 cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 text-sm font-bold text-[#2C3B1F] tabular-nums">
                              {item.guests}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateGuests(item.pkg.id, Math.min(16, item.guests + 1))
                              }
                              aria-label="Increase guests"
                              className="p-2 text-[#2C3B1F] hover:bg-black/5 cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor={`date-${item.pkg.id}`}
                            className="block text-[11px] font-semibold uppercase text-[#6B4E2A] mb-1"
                          >
                            Preferred Start
                          </label>
                          <input
                            id={`date-${item.pkg.id}`}
                            type="date"
                            min={minDate}
                            value={item.travelDate}
                            onChange={(e) => onUpdateDate(item.pkg.id, e.target.value)}
                            className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-black/12 bg-[#FAF7F2] text-[#2C3B1F]"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Booking Request Details */}
              <form
                onSubmit={handleConfirmBooking}
                noValidate
                className="bg-white rounded-2xl p-5 border border-black/6 space-y-3"
              >
                <h3
                  className="text-base font-bold text-[#2C3B1F]"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Traveler Contact Details
                </h3>

                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-black/12 bg-[#FAF7F2] text-[#2C3B1F]"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address *"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-black/12 bg-[#FAF7F2] text-[#2C3B1F]"
                />
                <input
                  type="tel"
                  placeholder="Phone / WhatsApp (Optional)"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-black/12 bg-[#FAF7F2] text-[#2C3B1F]"
                />

                {formError && (
                  <p className="text-xs text-red-600 font-medium">{formError}</p>
                )}

                <div className="pt-3 border-t border-black/8 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#6B4E2A]">Estimated Total</span>
                  <span className="text-2xl font-bold text-[#2C3B1F] tabular-nums">
                    ${totalAmount.toLocaleString()}
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-[#D2691E] to-[#D4AF37] hover:shadow-lg transition-all cursor-pointer"
                >
                  Confirm Safari Booking Request
                </button>

                <a
                  href={`https://wa.me/254722792069?text=${encodeURIComponent(
                    [
                      'Hi Awili Untamed Safaris, here is my Safari Planner request:',
                      ...items.map((item) => {
                        const rate = getPerPersonRateForGuests(item.pkg.price, item.guests);
                        return `• ${item.pkg.title} (${item.guests} travelers at $${rate.toLocaleString()} pp${item.travelDate ? `, start ${item.travelDate}` : ''}) — $${(rate * item.guests).toLocaleString()}`;
                      }),
                      `Estimated Total: $${totalAmount.toLocaleString()}`,
                      guestName ? `Name: ${guestName}` : null,
                      guestEmail ? `Email: ${guestEmail}` : null,
                    ]
                      .filter(Boolean)
                      .join('\n')
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl font-semibold text-sm text-[#2C3B1F] border-2 border-[#2C3B1F]/15 hover:bg-[#2C3B1F] hover:text-white transition-colors inline-flex items-center justify-center gap-2"
                >
                  <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                  <span>Send Plan via WhatsApp</span>
                </a>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

