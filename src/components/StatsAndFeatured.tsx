import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SafariPackage } from '../data/safaris';
import { SafariPackageCard } from './SafariPackageCard';

interface StatsAndFeaturedProps {
  packages: SafariPackage[];
  onSelectPackage: (pkg: SafariPackage) => void;
  onViewAllPackages: () => void;
}

interface StatItem {
  finalDisplay: string;
  label: string;
  target?: number;
  suffix?: string;
  decimals?: number;
}

const STATS: StatItem[] = [
  { finalDisplay: '500+', label: 'Kenya Safaris Done', target: 500, suffix: '+' },
  { finalDisplay: '10+', label: 'Kenya Parks & Reserves', target: 10, suffix: '+' },
  { finalDisplay: '5.0', label: 'Google Rating', target: 5.0, decimals: 1 },
  { finalDisplay: '24/7', label: 'Nairobi Concierge' },
];

function formatStatValue(stat: StatItem, current: number): string {
  if (stat.target === undefined) return stat.finalDisplay;
  if (stat.decimals) {
    return `${current.toFixed(stat.decimals)}${stat.suffix ?? ''}`;
  }
  return `${Math.round(current)}${stat.suffix ?? ''}`;
}

export function StatsAndFeatured({
  packages,
  onSelectPackage,
  onViewAllPackages,
}: StatsAndFeaturedProps) {
  const featured = packages.filter((p) => p.isFeatured).slice(0, 6);
  const statsSectionRef = useRef<HTMLElement | null>(null);
  const hasAnimatedRef = useRef(false);

  // Initialize with final values so bots, AI crawlers & non-scrolling snapshots never read 0
  const [displayValues, setDisplayValues] = useState<string[]>(() =>
    STATS.map((s) => s.finalDisplay)
  );

  useEffect(() => {
    const el = statsSectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        const isVisible = entries.some((entry) => entry.isIntersecting);
        if (!isVisible || hasAnimatedRef.current) return;

        hasAnimatedRef.current = true;
        observer.disconnect();

        const durationMs = 1350;
        const startTime = performance.now();

        const tick = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(1, elapsed / durationMs);
          // Smooth cubic ease-out
          const eased = 1 - Math.pow(1 - progress, 3);

          setDisplayValues(
            STATS.map((stat) =>
              stat.target !== undefined
                ? formatStatValue(stat, stat.target * eased)
                : stat.finalDisplay
            )
          );

          if (progress < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            setDisplayValues(STATS.map((s) => s.finalDisplay));
          }
        };

        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.35 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Wave: Hero -> Stats */}
      <div className="hidden sm:block bg-[#2C3B1F] -mt-12 relative z-10 pointer-events-none">
        <svg viewBox="0 0 1440 70" fill="none" preserveAspectRatio="none" className="w-full h-14 block">
          <path d="M0,0 C360,70 1080,70 1440,0 L1440,70 L0,70Z" fill="#2C3B1F" />
        </svg>
      </div>

      {/* Stats Social Proof Bar (SEO & AI-Safe Count-Up) */}
      <section ref={statsSectionRef} className="bg-[#2C3B1F] px-4 sm:px-6 py-10 md:py-14">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {STATS.map((stat, idx) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#D4AF37] tabular-nums"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                <span className="sr-only">{stat.finalDisplay}</span>
                <span aria-hidden="true">{displayValues[idx]}</span>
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
          <div data-aos="fade-up" className="text-center mb-14 max-w-2xl mx-auto">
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
            {featured.map((pkg, idx) => (
              <div key={pkg.id} data-aos="fade-up" data-aos-delay={String((idx % 3) * 80)}>
                <SafariPackageCard
                  pkg={pkg}
                  variant="grid"
                  onSelectPackage={onSelectPackage}
                />
              </div>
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
