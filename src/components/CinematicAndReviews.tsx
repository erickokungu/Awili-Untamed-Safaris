import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { HOSPITALITY_PARTNERS, IMAGES } from '../data/safaris';
import { GoogleReviewsSection } from './GoogleReviewsSection';
import { SafeImage } from './SafeImage';
import { SOCIAL_HANDLES, SocialPlatformIcon } from './SocialIcons';

interface CinematicAndReviewsProps {
  onBrowsePackages: () => void;
  onPlanConsultation: () => void;
}

export function CinematicAndReviews({
  onBrowsePackages,
  onPlanConsultation,
}: CinematicAndReviewsProps) {
  return (
    <>
      {/* Cinematic Parallax CTA */}
      <section className="relative min-h-[540px] md:min-h-[640px] flex items-center justify-center overflow-hidden bg-[#1b2516] px-4 sm:px-6 py-24">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.luxuryCamp}
            sizes="100vw"
            alt="Luxury tented safari camp beneath Mount Kilimanjaro in Amboseli, Kenya"
            className="w-full h-full object-cover"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(22,31,17,0.88), rgba(30,38,22,0.62) 58%, rgba(25,32,20,0.82))',
          }}
        />

        <div data-aos="fade-up" className="relative z-10 max-w-4xl mx-auto text-center">
          <div
            className="w-px h-14 mx-auto mb-6 bg-gradient-to-b from-transparent to-[#D4AF37]"
            aria-hidden="true"
          />
          <div className="text-xs font-semibold tracking-[0.24em] uppercase text-[#D4AF37] mb-4">
            2027 Maasai Mara &amp; Kenya Safari Season Open
          </div>
          <h2
            className="text-white font-medium tracking-[-0.03em] leading-[0.94] mb-6"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.8rem, 6vw, 5.5rem)',
              textShadow: '0 4px 28px rgba(0,0,0,0.45)',
              textWrap: 'balance',
            }}
          >
            Your Dream Kenya Safari Is One Click Away
          </h2>
          <p className="max-w-xl mx-auto text-base sm:text-xl text-white/82 leading-relaxed mb-10">
            Join hundreds of travelers who have explored Kenya with Awili Untamed Safaris.
            Private 4x4 itineraries, local guides, zero hidden fees.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button
              type="button"
              onClick={onBrowsePackages}
              className="px-9 py-4 rounded-full font-bold text-base text-[#182016] bg-gradient-to-r from-[#D4AF37] to-[#E8C868] hover:from-[#E8C868] hover:to-[#D4AF37] shadow-[0_6px_24px_rgba(212,175,55,0.35)] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              Browse Kenya Packages
            </button>
            <button
              type="button"
              onClick={onPlanConsultation}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-bold text-base text-white border-2 border-white/45 bg-white/8 backdrop-blur-sm hover:bg-white hover:text-[#2C3B1F] transition-all cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Book Your Safari</span>
            </button>
          </div>
        </div>
      </section>

      {/* Verified Google Business Profile Reviews Slider */}
      <GoogleReviewsSection />

      {/* High-Visibility Social & Review Handles */}
      <section className="px-4 sm:px-6 pb-16 md:pb-20 bg-[#FAF7F2]">
        <div className="max-w-6xl mx-auto pt-8 border-t border-black/8">
          <div className="text-center mb-6">
            <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#9A430D] mb-1">
              Follow Our Daily Safaris &amp; Reviews
            </div>
            <p className="text-sm text-[#5C4426]">
              Connect with Awili Untamed Safaris on Instagram, TripAdvisor, Facebook, and TikTok
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SOCIAL_HANDLES.map((item, idx) => (
              <a
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={String(idx * 70)}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 p-4 rounded-2xl bg-white border border-black/8 shadow-[0_4px_18px_rgba(44,59,31,0.05)] hover:border-[#D4AF37] hover:shadow-[0_10px_28px_rgba(44,59,31,0.12)] hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-xs ${item.badgeClass}`}
                  >
                    <SocialPlatformIcon id={item.id} className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#6B4E2A]">
                      {item.name}
                    </div>
                    <div className="text-sm font-bold text-[#2C3B1F] truncate">
                      {item.handle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#6B4E2A] group-hover:text-[#B85414] shrink-0 transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Hospitality Partners */}
      <section className="py-12 md:py-16 bg-[#F2EDE3] overflow-hidden border-y border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 text-center">
          <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[#9A430D] mb-2">
            Trusted Partners
          </div>
          <h2
            className="text-2xl md:text-3xl font-bold text-[#2C3B1F]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Our Hospitality Partners
          </h2>
        </div>

        <div className="relative">
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#F2EDE3] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#F2EDE3] to-transparent z-10 pointer-events-none" />

          <div className="partner-marquee-track gap-10 py-3">
            {[...HOSPITALITY_PARTNERS, ...HOSPITALITY_PARTNERS].map((partner, index) => (
              <div
                key={`${partner.name}-${index}`}
                className="flex flex-col items-center justify-center px-8 py-4 rounded-2xl bg-white/75 border border-black/5 min-w-[220px] shrink-0"
              >
                <span
                  className="text-lg font-semibold text-[#2C3B1F] tracking-tight"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {partner.name}
                </span>
                <span className="text-[11px] uppercase tracking-wider text-[#6B4E2A] mt-0.5">
                  {partner.subtitle}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
