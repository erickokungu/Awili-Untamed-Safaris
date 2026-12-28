import { ReactNode, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SafariPackage } from '../data/safaris';
import { SafariPackageCard } from './SafariPackageCard';

interface StatsAndFeaturedProps {
  packages: SafariPackage[];
  onSelectPackage: (pkg: SafariPackage) => void;
  onBookPackage?: (pkg: SafariPackage) => void;
  onViewAllPackages: () => void;
  afterStatsSlot?: ReactNode;
}

type HomeQuickFilter =
  | 'featured'
  | 'all'
  | 'maasai-mara'
  | 'amboseli'
  | 'nairobi-rift'
  | 'samburu-coast'
  | 'honeymoon';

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
  onBookPackage,
  onViewAllPackages,
  afterStatsSlot,
}: StatsAndFeaturedProps) {
  const [quickFilter, setQuickFilter] = useState<HomeQuickFilter>('featured');
  const displayedPackages =
    quickFilter === 'featured'
      ? packages.filter((p) => p.isFeatured).slice(0, 6)
      : quickFilter === 'all'
        ? packages
        : quickFilter === 'honeymoon'
          ? packages.filter((p) => p.category.includes('Honeymoon') || p.category.includes('Beach'))
          : packages.filter((p) => p.filterCountry === quickFilter);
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
      {/* Stats Social Proof Bar (Seamlessly attached to dark green Hero) */}
      <section ref={statsSectionRef} className="bg-[#2C3B1F] px-4 sm:px-6 py-10 md:py-14 border-t border-white/10">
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

      {/* White Quick Safari Planner Section right below the green Stats bar */}
      {afterStatsSlot}

      {/* Featured Safaris */}
      <section id="safaris" className="px-4 sm:px-6 py-16 md:py-24 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto">
          <div data-aos="fade-up" className="text-center mb-8 max-w-2xl mx-auto">
            <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[#9A430D] mb-3">
              Curated Experiences · Starting Points, Not Fixed Routes
            </div>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2C3B1F] mb-4"
              style={{ fontFamily: 'var(--font-heading)', textWrap: 'balance' }}
            >
              Featured Kenya Safari Adventures
            </h2>
            <p className="text-[#5C4426] text-base sm:text-lg leading-relaxed">
              Every private itinerary is 100% customizable around your dates, lodge tier, and pace.
            </p>
          </div>

          {/* Instant Homepage Quick-Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-10">
            {(
              [
                { id: 'featured', label: 'Featured' },
                { id: 'all', label: `All Kenya (${packages.length})` },
                { id: 'maasai-mara', label: 'Maasai Mara' },
                { id: 'amboseli', label: 'Amboseli & Tsavo' },
                { id: 'nairobi-rift', label: 'Nairobi, Nakuru & Ol Pejeta' },
                { id: 'samburu-coast', label: 'Samburu, Watamu & Diani' },
                { id: 'honeymoon', label: 'Honeymoon & Beach' },
              ] as const
            ).map((tab) => {
              const active = quickFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setQuickFilter(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#2C3B1F] text-white shadow-sm'
                      : 'bg-white text-[#5C4426] border border-black/10 hover:border-[#D4AF37] hover:text-[#2C3B1F]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {displayedPackages.map((pkg, idx) => (
              <div key={pkg.id} data-aos="fade-up" data-aos-delay={String((idx % 3) * 80)}>
                <SafariPackageCard
                  pkg={pkg}
                  variant="grid"
                  onSelectPackage={onSelectPackage}
                  onBookPackage={onBookPackage}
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
