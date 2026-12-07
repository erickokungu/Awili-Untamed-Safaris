import { ArrowRight } from 'lucide-react';
import { SafariPackage } from '../data/safaris';
import { SafariPackageCard } from './SafariPackageCard';

interface StatsAndFeaturedProps {
  packages: SafariPackage[];
  onSelectPackage: (pkg: SafariPackage) => void;
  onBookPackage: (pkg: SafariPackage) => void;
  onViewAllPackages: () => void;
}

export function StatsAndFeatured({
  packages,
  onSelectPackage,
  onBookPackage,
  onViewAllPackages,
}: StatsAndFeaturedProps) {
  const featured = packages.filter((p) => p.isFeatured).slice(0, 6);

  return (
    <>
      {/* Wave: Hero -> Stats */}
      <div className="hidden sm:block bg-[#2C3B1F] -mt-12 relative z-10 pointer-events-none">
        <svg viewBox="0 0 1440 70" fill="none" preserveAspectRatio="none" className="w-full h-14 block">
          <path d="M0,0 C360,70 1080,70 1440,0 L1440,70 L0,70Z" fill="#2C3B1F" />
        </svg>
      </div>

      {/* Stats Social Proof Bar */}
      <section className="bg-[#2C3B1F] px-4 sm:px-6 py-10 md:py-14">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {[
            { value: '500+', label: 'Safaris Done' },
            { value: '4', label: 'Countries' },
            { value: '5.0', label: 'Google Rating' },
            { value: '24/7', label: 'Concierge Support' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#D4AF37] tabular-nums"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {stat.value}
              </div>
              <div className="mt-1.5 text-xs sm:text-sm font-medium tracking-wider uppercase text-[#F0E6D2]/75">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Wave: Stats -> Safaris */}
      <div className="hidden sm:block bg-[#FAF7F2]">
        <svg viewBox="0 0 1440 56" fill="none" preserveAspectRatio="none" className="w-full h-12 block">
          <path d="M0,56 C480,0 960,0 1440,56 L1440,0 L0,0Z" fill="#2C3B1F" />
        </svg>
      </div>

      {/* Featured Safaris */}
      <section id="safaris" className="px-4 sm:px-6 py-16 md:py-24 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[#9A430D] mb-3">
              Curated Experiences
            </div>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2C3B1F] mb-4"
              style={{ fontFamily: 'var(--font-heading)', textWrap: 'balance' }}
            >
              Featured Safari Adventures
            </h2>
            <p className="text-[#5C4426] text-base sm:text-lg leading-relaxed">
              Handpicked journeys designed to immerse you in Africa&apos;s most breathtaking
              landscapes and wildlife encounters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {featured.map((pkg) => (
              <SafariPackageCard
                key={pkg.id}
                pkg={pkg}
                variant="grid"
                onSelectPackage={onSelectPackage}
                onBookPackage={onBookPackage}
              />
            ))}
          </div>

          <div className="text-center mt-14">
            <button
              type="button"
              onClick={onViewAllPackages}
              className="inline-flex items-center gap-2.5 px-9 py-4 rounded-full font-bold text-base bg-[#2C3B1F] text-white hover:bg-[#3A4A2A] shadow-[0_6px_24px_rgba(44,59,31,0.2)] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <span>View All Packages</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

