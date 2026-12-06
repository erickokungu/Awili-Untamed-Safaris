import { useEffect } from 'react';
import { X } from 'lucide-react';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

export function LegalModal({ docType, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docType) return;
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
  }, [docType, onClose]);

  if (!docType) return null;

  const isPrivacy = docType === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={isPrivacy ? 'Privacy Policy' : 'Booking Terms and Conditions'}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] bg-[#FAF7F2] rounded-3xl overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 bg-[#2C3B1F] text-white flex items-center justify-between shrink-0">
          <div>
            <div className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
              Awili Untamed Safaris
            </div>
            <h2 className="text-xl font-bold mt-0.5" style={{ fontFamily: 'var(--font-heading)' }}>
              {isPrivacy ? 'Privacy Policy' : 'Booking Terms & Conditions'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 sm:p-8 space-y-5 text-sm text-[#6B4E2A] leading-relaxed">
          {isPrivacy ? (
            <>
              <p>
                Awili Untamed Safaris respects your privacy and handles all traveler details with
                strict confidentiality. Information submitted through our safari planner or inquiry
                forms—including your name, contact details, preferred travel dates, and dietary or
                accessibility notes—is used solely to prepare your personalized itinerary and
                coordinate lodge, park, and flight reservations.
              </p>
              <div>
                <h3
                  className="text-base font-bold text-[#2C3B1F] mb-1.5"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Information Sharing
                </h3>
                <p>
                  Necessary guest names and passport details are shared exclusively with licensed
                  East African national park authorities, wildlife conservancies (for permit
                  issuance), domestic airlines, and selected partner lodges fulfilling your booked
                  itinerary. We never sell or rent client data to third-party marketers.
                </p>
              </div>
              <div>
                <h3
                  className="text-base font-bold text-[#2C3B1F] mb-1.5"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Direct Contact
                </h3>
                <p>
                  To update or remove your inquiry records at any time, please email{' '}
                  <a
                    href="mailto:info@awiliuntamedsafaris.com"
                    className="text-[#D2691E] font-semibold hover:underline"
                  >
                    info@awiliuntamedsafaris.com
                  </a>{' '}
                  or call our Nairobi office on{' '}
                  <span className="font-semibold tabular-nums">+254 722 792 069</span>.
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <h3
                  className="text-base font-bold text-[#2C3B1F] mb-1.5"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Reservations &amp; Deposits
                </h3>
                <p>
                  A 30% deposit of the total quoted safari cost confirms your reservation and locks
                  in lodge availability and dedicated 4x4 transport. Full settlement of government
                  gorilla trekking permits (Uganda Wildlife Authority / Rwanda Development Board)
                  and domestic bush flights is required upon booking to issue non-transferable
                  permits and tickets. The remaining safari balance is due 30 days prior to
                  departure.
                </p>
              </div>
              <div>
                <h3
                  className="text-base font-bold text-[#2C3B1F] mb-1.5"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Cancellations &amp; Rescheduling
                </h3>
                <p>
                  Notice of cancellation must be provided in writing. Cancellations received more
                  than 60 days before arrival incur only non-refundable permit and flight fees; 30–59
                  days incur 50% of safari land arrangements; less than 30 days incur 100% due to
                  partner lodge commitments. Date postponements are accommodated whenever partner
                  lodges permit.
                </p>
              </div>
              <div>
                <h3
                  className="text-base font-bold text-[#2C3B1F] mb-1.5"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Park Fees, Visas &amp; Travel Insurance
                </h3>
                <p>
                  Comprehensive travel insurance—covering medical evacuation, trip cancellation,
                  and baggage—is strongly recommended for all travelers. Guests are responsible for
                  ensuring passports remain valid for at least 6 months beyond return and securing
                  required eTAs or East Africa visas prior to arrival.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
