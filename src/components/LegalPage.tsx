import { useEffect } from 'react';
import { ArrowLeft, FileText, Mail, Phone, ShieldCheck } from 'lucide-react';
import { WhatsAppIcon } from './SocialIcons';

export type LegalDocType = 'privacy' | 'terms';

interface LegalPageProps {
  docType: LegalDocType;
  onSwitchDoc: (doc: LegalDocType) => void;
  onBack: () => void;
  onContact: () => void;
}

export function LegalPage({ docType, onSwitchDoc, onBack, onContact }: LegalPageProps) {
  const isPrivacy = docType === 'privacy';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [docType]);

  return (
    <div className="pt-[70px] bg-[#FAF7F2] min-h-screen">
      {/* Legal Hero Header */}
      <section className="bg-[#2C3B1F] text-white px-4 sm:px-6 py-14 sm:py-20">
        <div className="max-w-6xl mx-auto">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/12 hover:bg-white/20 text-white text-sm font-semibold mb-6 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>

          <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F2D49B] mb-2.5">
            Awili Untamed Safaris · Legal &amp; Policies
          </div>
          <h1
            className="text-3xl sm:text-5xl font-bold text-white mb-3"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {isPrivacy ? 'Privacy Policy' : 'Booking Terms & Conditions'}
          </h1>
          <p className="text-sm sm:text-base text-white/80 max-w-2xl">
            {isPrivacy
              ? 'How Awili Untamed Safaris collects, safeguards, and uses your travel inquiry and booking information.'
              : 'Clear, transparent policies covering safari deposits, gorilla permits, cancellations, rescheduling, and travel insurance.'}
          </p>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Document Body */}
          <article className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-black/8 shadow-[0_6px_26px_rgba(44,59,31,0.04)] space-y-8 text-[#3D2F1F] leading-[1.8] text-base">
            {isPrivacy ? (
              <>
                <div className="pb-6 border-b border-black/8">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#B85414] mb-2">
                    Effective Date: December 2026
                  </div>
                  <p className="text-[#3D2F1F] text-base sm:text-[17px]">
                    Awili Untamed Safaris respects your privacy and handles all traveler details
                    with strict confidentiality. Information submitted through our safari planner
                    or inquiry forms—including your name, contact details, preferred travel dates,
                    and dietary or accessibility notes—is used solely to prepare your personalized
                    itinerary and coordinate lodge, park, and flight reservations.
                  </p>
                </div>

                <section className="space-y-3">
                  <h2
                    className="text-xl sm:text-2xl font-bold text-[#2C3B1F]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    1. Information We Collect
                  </h2>
                  <p className="text-[#5C4426]">
                    When you request a safari quote, customize a package, or confirm a reservation,
                    we collect only the details necessary to operate your trip smoothly: full name,
                    email address, phone/WhatsApp number, travel dates, group size, accommodation
                    preferences, and—once a booking is confirmed—passport and dietary/medical notes
                    required by national parks and airlines.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2
                    className="text-xl sm:text-2xl font-bold text-[#2C3B1F]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    2. Information Sharing &amp; Partner Fulfillment
                  </h2>
                  <p className="text-[#5C4426]">
                    Necessary guest names and passport details are shared exclusively with licensed
                    East African national park authorities (such as KWS, TANAPA, UWA, and RDB),
                    wildlife conservancies (for permit issuance), domestic bush airlines, and
                    selected partner lodges fulfilling your booked itinerary. We never sell, rent,
                    or trade client data to third-party marketers.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2
                    className="text-xl sm:text-2xl font-bold text-[#2C3B1F]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    3. Data Security &amp; Retention
                  </h2>
                  <p className="text-[#5C4426]">
                    Your travel records are stored securely and accessed only by authorized Awili
                    Untamed Safaris coordinators handling your reservation. We retain booking
                    records only as long as required for legal, accounting, and post-travel support
                    purposes.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2
                    className="text-xl sm:text-2xl font-bold text-[#2C3B1F]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    4. Your Rights &amp; Direct Contact
                  </h2>
                  <p className="text-[#5C4426]">
                    You may request access to, correction of, or deletion of your inquiry and
                    traveler records at any time by emailing{' '}
                    <a
                      href="mailto:awiliuntamedsafaris@gmail.com"
                      className="text-[#D2691E] font-semibold hover:underline"
                    >
                      awiliuntamedsafaris@gmail.com
                    </a>{' '}
                    or calling our Nairobi office on{' '}
                    <a
                      href="tel:+254722792069"
                      className="text-[#2C3B1F] font-semibold tabular-nums hover:underline"
                    >
                      +254 722 792 069
                    </a>
                    .
                  </p>
                </section>
              </>
            ) : (
              <>
                <div className="pb-6 border-b border-black/8">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#B85414] mb-2">
                    Effective Date: December 2026
                  </div>
                  <p className="text-[#3D2F1F] text-base sm:text-[17px]">
                    These Booking Terms &amp; Conditions govern all private and group safari
                    arrangements booked with Awili Untamed Safaris across Kenya, Tanzania, Uganda,
                    and Rwanda.
                  </p>
                </div>

                <section className="space-y-3">
                  <h2
                    className="text-xl sm:text-2xl font-bold text-[#2C3B1F]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    1. Reservations &amp; Deposits
                  </h2>
                  <p className="text-[#5C4426]">
                    A 30% deposit of the total quoted safari cost confirms your reservation and
                    locks in lodge availability and dedicated 4x4 transport. Full settlement of
                    government gorilla trekking permits (Uganda Wildlife Authority / Rwanda
                    Development Board) and domestic bush flights is required upon booking to issue
                    non-transferable permits and tickets. The remaining safari balance is due 30
                    days prior to departure.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2
                    className="text-xl sm:text-2xl font-bold text-[#2C3B1F]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    2. Cancellations &amp; Rescheduling
                  </h2>
                  <p className="text-[#5C4426]">
                    Notice of cancellation must be provided in writing via email to{' '}
                    <a
                      href="mailto:awiliuntamedsafaris@gmail.com"
                      className="text-[#D2691E] font-semibold hover:underline"
                    >
                      awiliuntamedsafaris@gmail.com
                    </a>
                    . Cancellations received more than 60 days before arrival incur only
                    non-refundable government permit and flight fees; cancellations 30–59 days
                    before arrival incur 50% of safari land arrangements; cancellations less than
                    30 days prior to departure incur 100% due to partner lodge commitments. Date
                    postponements are accommodated whenever partner lodges permit.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2
                    className="text-xl sm:text-2xl font-bold text-[#2C3B1F]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    3. Park Fees, Visas &amp; Travel Insurance
                  </h2>
                  <p className="text-[#5C4426]">
                    Comprehensive travel insurance—covering medical evacuation (such as AMREF
                    Flying Doctors), trip cancellation, and baggage—is strongly recommended for all
                    travelers. Guests are responsible for ensuring passports remain valid for at
                    least 6 months beyond return and securing required Kenya eTAs or East Africa
                    visas prior to arrival.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2
                    className="text-xl sm:text-2xl font-bold text-[#2C3B1F]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    4. Itinerary Adjustments &amp; Wildlife Viewing
                  </h2>
                  <p className="text-[#5C4426]">
                    While every effort is made to operate itineraries exactly as confirmed, Awili
                    Untamed Safaris reserves the right to adjust lodge allocations to equivalent
                    or higher-tier properties or modify routes when necessary due to weather, park
                    authority directives, or safety considerations.
                  </p>
                </section>
              </>
            )}
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            {/* Switch between Legal Pages */}
            <div className="bg-white rounded-3xl p-6 border border-black/8 shadow-xs space-y-2.5">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B85414] mb-2">
                Legal Documents
              </div>
              <button
                type="button"
                onClick={() => onSwitchDoc('privacy')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                  isPrivacy
                    ? 'bg-[#2C3B1F] text-white'
                    : 'bg-[#FAF7F2] text-[#2C3B1F] hover:bg-[#F0E6D2]'
                }`}
              >
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Privacy Policy</span>
              </button>
              <button
                type="button"
                onClick={() => onSwitchDoc('terms')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                  !isPrivacy
                    ? 'bg-[#2C3B1F] text-white'
                    : 'bg-[#FAF7F2] text-[#2C3B1F] hover:bg-[#F0E6D2]'
                }`}
              >
                <FileText className="w-4 h-4 shrink-0" />
                <span>Booking Terms &amp; Conditions</span>
              </button>
            </div>

            {/* Direct Questions Card */}
            <div className="bg-[#2C3B1F] text-white rounded-3xl p-6 space-y-4">
              <h2
                className="text-lg font-bold text-white"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Questions About Our Policies?
              </h2>
              <p className="text-sm text-white/80 leading-relaxed">
                Our Nairobi team is happy to clarify deposit schedules, permits, or custom group
                terms before you book.
              </p>
              <div className="space-y-2 text-sm text-white/90">
                <a
                  href="mailto:awiliuntamedsafaris@gmail.com"
                  className="flex items-center gap-2 hover:text-[#F2D49B] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>awiliuntamedsafaris@gmail.com</span>
                </a>
                <a
                  href="tel:+254722792069"
                  className="flex items-center gap-2 hover:text-[#F2D49B] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>+254 722 792 069</span>
                </a>
              </div>
              <div className="pt-2 space-y-2.5">
                <button
                  type="button"
                  onClick={onContact}
                  className="w-full py-3 px-5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#D2691E] to-[#D4AF37] cursor-pointer"
                >
                  Contact Our Team
                </button>
                <a
                  href="https://wa.me/254722792069?text=Hi%20Awili%20Untamed%20Safaris%2C%20I%20have%20a%20question%20about%20booking%20terms."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl font-bold text-sm text-white border border-white/25 hover:bg-white/10 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
