import { ArrowUpRight } from 'lucide-react';
import { openCookieSettingsModal } from '../utils/cookieConsent';
import { BrandMark } from './BrandMark';
import { ActivePage, CountryFilter } from './Navbar';
import { SOCIAL_HANDLES, SocialPlatformIcon, WhatsAppIcon } from './SocialIcons';

interface FooterProps {
  onNavigate: (page: ActivePage, country?: CountryFilter, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (
    page: ActivePage,
    country?: CountryFilter,
    hash?: string
  ) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(page, country, hash);
  };

  return (
    <footer className="bg-[#182016] text-[#F6F1E6] pt-16 pb-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Top Editorial Lead */}
        <div data-aos="fade-up" className="grid grid-cols-1 md:grid-cols-[1.4fr_0.8fr] gap-10 pb-12 border-b border-white/12 items-end">
          <div>
            <div className="text-[11px] uppercase tracking-[0.24em] text-[#D9BA7B] mb-4">
              Your journey starts here
            </div>
            <h2
              className="font-medium tracking-[-0.03em] leading-[0.95] text-white"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.6rem, 5vw, 4.75rem)',
              }}
            >
              Let the wild become part of <em className="text-[#DFC48F]">your story.</em>
            </h2>
          </div>

          <div className="md:justify-self-end">
            <button
              type="button"
              onClick={() => onNavigate('book')}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#F7F2E8] hover:text-[#D9BA7B] pb-3 border-b border-[#D9BA7B] transition-all cursor-pointer"
            >
              <span>Book your Kenya safari</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 py-12">
          <div>
            <div className="flex items-center gap-3.5 mb-4">
              <BrandMark variant="light" className="w-14 h-14" />
              <span
                className="text-xl font-semibold leading-tight text-white"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Awili Untamed
                <br />
                Safaris
              </span>
            </div>
            <p className="text-sm text-white/85 leading-relaxed max-w-xs mb-5">
              Tailor-made private Kenya safaris, created with local knowledge and an enduring
              respect for wildlife and communities.
            </p>
            <div className="space-y-2.5">
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#D9BA7B] font-bold">
                Follow Our Journeys
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                {SOCIAL_HANDLES.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.name}: ${item.handle}`}
                    className="inline-flex items-center gap-3 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/18 border border-white/15 hover:border-[#D9BA7B] transition-all"
                  >
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${item.badgeClass}`}
                    >
                      <SocialPlatformIcon id={item.id} className="w-4 h-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] uppercase tracking-wider text-[#D9BA7B] font-semibold leading-none mb-0.5">
                        {item.name}
                      </span>
                      <span className="block text-xs font-bold text-white truncate">
                        {item.handle}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#D9BA7B] mb-4 font-semibold">
              Explore
            </div>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <a
                  href="/packages"
                  onClick={handleNav('packages', 'all')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Safari Packages
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={handleNav('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Our Story
                </a>
              </li>
              <li>
                <a
                  href="/journal"
                  onClick={handleNav('journal')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Travel Journal
                </a>
              </li>
              <li>
                <a
                  href="/#faq"
                  onClick={handleNav('home', undefined, '#faq')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Safari FAQs
                </a>
              </li>
              <li>
                <a
                  href="/book"
                  onClick={handleNav('book')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Book a Safari
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={handleNav('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#D9BA7B] mb-4 font-semibold">
              Kenya Destinations
            </div>
            <ul className="space-y-2.5 text-sm text-white/85">
              {(
                [
                  { id: 'maasai-mara', label: 'Maasai Mara Safaris' },
                  { id: 'amboseli', label: 'Amboseli & Tsavo' },
                  { id: 'nairobi-rift', label: 'Nairobi & Rift Valley' },
                  { id: 'samburu-coast', label: 'Samburu & Diani Beach' },
                ] as const
              ).map((dest) => (
                <li key={dest.id}>
                  <a
                    href={`/packages/${dest.id}`}
                    onClick={handleNav('packages', dest.id)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {dest.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#D9BA7B] mb-4 font-semibold">
              Talk to Us
            </div>
            <div className="space-y-2 text-sm text-white/85">
              <div>
                <a
                  href="tel:+254722792069"
                  className="hover:text-white transition-colors tabular-nums"
                >
                  +254 722 792 069
                </a>
              </div>
              <div>
                <a
                  href="mailto:awiliuntamedsafaris@gmail.com"
                  className="hover:text-white transition-colors break-all"
                >
                  awiliuntamedsafaris@gmail.com
                </a>
              </div>
              <div>
                <a
                  href="https://wa.me/254722792069?text=Hi%20Awili%20Untamed%20Safaris%2C%20I%27m%20interested%20in%20your%20safari%20packages"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#25D366] hover:text-white font-semibold transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>
              <div className="text-xs text-white/85 pt-1">
                Greenspot Tower, Kamakis Eastern Bypass, 3rd Floor
              </div>
              <div className="text-xs text-white/85 pt-1">
                @awiliuntamedsafaris
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-white/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/85">
          <span>&copy; 2026 Awili Untamed Safaris. All rights reserved.</span>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="/privacy-policy"
              onClick={handleNav('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </a>
            <a
              href="/booking-terms"
              onClick={handleNav('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Booking Terms
            </a>
            <button
              type="button"
              onClick={openCookieSettingsModal}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Cookie Settings
            </button>
            <span>Licensed Kenya Safari Operator</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
