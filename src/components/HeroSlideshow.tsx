import { useState, useEffect, useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';
import { useSiteData } from '../context/SiteDataContext';
import { SafariPackage } from '../data/safaris';
import { SafeImage } from './SafeImage';

interface HeroSlideshowProps {
  onExplorePackages: () => void;
  onPlanConsultation: () => void;
  onSelectPackage?: (pkg: SafariPackage) => void;
}

const HERO_LINE_TWO_WORDS = ['Beyond', 'the', 'Ordinary'];
const HERO_FEATURED_IDS = [
  'awili-001',
  'awili-004',
  'awili-balloon-02',
  'awili-nairobi-01',
  'awili-ol-pejeta',
  'awili-watamu-diani',
];

export function HeroSlideshow({
  onExplorePackages,
  onPlanConsultation,
  onSelectPackage,
}: HeroSlideshowProps) {
  const { formatPrice } = useCurrency();
  const { heroSlides, packages } = useSiteData();
  const [current, setCurrent] = useState(0);
  const safeCurrent = heroSlides.length > 0 ? current % heroSlides.length : 0;
  const featuredList = HERO_FEATURED_IDS.map((id) =>
    packages.find((p) => p.id === id)
  ).filter((p): p is SafariPackage => Boolean(p));
  const fallbackFeatured = packages.filter((p) => p.isFeatured);
  const activeList = featuredList.length > 0 ? featuredList : fallbackFeatured.length > 0 ? fallbackFeatured : packages;
  const activeFeatured = activeList[safeCurrent % Math.max(1, activeList.length)] ?? packages[0];
  const activeFeaturedNumber = String((safeCurrent % Math.max(1, activeList.length)) + 1).padStart(2, '0');
  const [mountedSlides, setMountedSlides] = useState<Set<number>>(() => new Set([0]));
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (heroSlides.length <= 1) return;
    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [heroSlides.length]);

  // Only mount current slide and preload next slide after initial paint so LCP isn't competing with 9 other images
  useEffect(() => {
    if (heroSlides.length === 0) return;
    setMountedSlides((prev) => {
      const nextIdx = (safeCurrent + 1) % heroSlides.length;
      if (prev.has(safeCurrent) && prev.has(nextIdx)) return prev;
      const updated = new Set(prev);
      updated.add(safeCurrent);
      if (safeCurrent > 0) {
        updated.add(nextIdx);
      }
      return updated;
    });
  }, [safeCurrent, heroSlides.length]);

  useEffect(() => {
    const preloadNext = window.setTimeout(() => {
      setMountedSlides((prev) => {
        if (prev.has(1)) return prev;
        const updated = new Set(prev);
        updated.add(1);
        return updated;
      });
    }, 4200);
    return () => window.clearTimeout(preloadNext);
  }, []);

  const goPrev = () => {
    if (heroSlides.length === 0) return;
    setCurrent((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const goNext = () => {
    if (heroSlides.length === 0) return;
    setCurrent((prev) => (prev + 1) % heroSlides.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) goNext();
      else goPrev();
    }
  };

  return (
    <section
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative min-h-[600px] h-[92svh] sm:h-screen max-h-[960px] overflow-hidden bg-[#1b2516] select-none"
      aria-label="Kenya Safari Showcase"
    >
      {/* Ken Burns Slideshow */}
      <div className="absolute inset-0">
        {heroSlides.map((slide, index) => {
          if (!mountedSlides.has(index)) return null;
          const isActive = index === safeCurrent;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out ${
                isActive ? 'opacity-100 z-[1]' : 'opacity-0 z-0'
              }`}
            >
              <SafeImage
                src={slide.image}
                mobileAvifSrc={slide.mobileAvifImage}
                mobileSrc={slide.mobileImage}
                sizes="100vw"
                alt={slide.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : 'low'}
                decoding={index === 0 ? 'sync' : 'async'}
                className={`w-full h-full object-cover brightness-[1.10] contrast-[1.06] saturate-[1.14] ${slide.objectPosition ?? 'object-center'} ${
                  isActive
                    ? index % 2 === 0
                      ? 'hero-ken-burns'
                      : 'hero-ken-burns-alt'
                    : ''
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* Bright Photo Preservation + Directional Left Text Contrast Scrim */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            'linear-gradient(95deg, rgba(12,18,10,0.62) 0%, rgba(12,18,10,0.34) 44%, rgba(12,18,10,0.08) 76%, rgba(12,18,10,0.16) 100%)',
        }}
      />
      <div
        className="absolute inset-0 z-[3] pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.28) 0%, transparent 24%, transparent 72%, rgba(44,59,31,0.88) 100%)',
        }}
      />

      {/* Left/Right Navigation Arrows */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center rounded-full bg-black/30 hover:bg-black/55 text-white/90 border border-white/20 backdrop-blur-sm transition-all cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center rounded-full bg-black/30 hover:bg-black/55 text-white/90 border border-white/20 backdrop-blur-sm transition-all cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Hero Editorial Copy + Right Featured Destination Card */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-5 sm:px-10 flex items-center pb-14 sm:pb-6">
        <div className="w-full pt-24 sm:pt-28 grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-8 lg:gap-10 items-end">
          <div className="max-w-3xl w-full">
            <div
              className="hero-eyebrow relative inline-block pl-12 mb-4 sm:mb-6 text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-white"
              style={{ textShadow: '0 2px 12px rgba(0,0,0,0.85), 0 1px 3px rgba(0,0,0,0.9)' }}
            >
              <span
                className="absolute left-0 top-1/2 w-9 h-px bg-white/90"
                aria-hidden="true"
              />
              Private journeys through Kenya
            </div>

            <h1
              className="text-white font-medium tracking-[-0.04em] leading-[0.9] sm:leading-[0.88] mb-5 sm:mb-7"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.85rem, 9.2vw, 6.75rem)',
                textShadow: '0 4px 22px rgba(0,0,0,0.72), 0 1px 4px rgba(0,0,0,0.85)',
              }}
            >
              <span className="sr-only">Africa, Beyond the Ordinary</span>
              <span aria-hidden="true" className="block pb-1.5">
                <span
                  className="hero-drop inline-block"
                  style={{ animationDelay: '0.08s' }}
                >
                  Africa,
                </span>
              </span>
              <span
                aria-hidden="true"
                className="flex flex-wrap gap-x-[0.26em] italic text-[#F1D39A]"
                style={{ marginLeft: 'clamp(1.25rem, 6vw, 6.5rem)' }}
              >
                {HERO_LINE_TWO_WORDS.map((word, idx) => (
                  <span key={word} className="inline-block pb-2">
                    <span
                      className="hero-drop inline-block"
                      style={{ animationDelay: `${0.18 + idx * 0.08}s` }}
                    >
                      {word}
                    </span>
                  </span>
                ))}
              </span>
            </h1>

            <p
              className="hero-fade-up text-white text-sm sm:text-lg leading-relaxed max-w-xl mb-6 sm:mb-9"
              style={{
                marginLeft: 'clamp(0rem, 6vw, 6.5rem)',
                textShadow: '0 2px 14px rgba(0,0,0,0.85), 0 1px 4px rgba(0,0,0,0.95)',
                animationDelay: '0.35s',
              }}
            >
              Thoughtfully crafted safaris across Kenya — Maasai Mara, Amboseli, Nairobi National
              Park, Lake Nakuru, Samburu and Diani Beach — guided by local knowledge, shaped around
              you.
            </p>

            <div
              className="hero-fade-up flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-7"
              style={{
                marginLeft: 'clamp(0rem, 6vw, 6.5rem)',
                animationDelay: '0.45s',
              }}
            >
              <a
                href="/packages"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onExplorePackages();
                }}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-bold text-base text-[#182016] bg-gradient-to-r from-[#D4AF37] to-[#E8C868] hover:from-[#E8C868] hover:to-[#D4AF37] shadow-[0_6px_25px_rgba(212,175,55,0.38)] hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Begin Your Journey</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href="/contact"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onPlanConsultation();
                }}
                className="inline-flex items-center gap-2 text-white/90 hover:text-[#F1D39A] font-medium text-base border-b border-white/40 hover:border-[#F1D39A] pb-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Get Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Frosted-Glass Featured Destination Card */}
          {activeFeatured && (
            <aside
              aria-live="polite"
              className="hidden lg:block justify-self-end w-full max-w-[350px] bg-[#182217]/42 backdrop-blur-md border border-white/25 rounded-3xl p-6 text-white shadow-[0_20px_50px_rgba(0,0,0,0.32)]"
            >
              <div className="text-[10.5px] font-bold tracking-[0.22em] uppercase text-[#F2D49B] mb-2">
                Featured Destination · {activeFeaturedNumber}
              </div>
              <h2
                className="text-2xl font-semibold text-white leading-snug mb-2 line-clamp-2"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {activeFeatured.title}
              </h2>
              <p className="text-[13px] text-white/82 leading-relaxed mb-5 line-clamp-3">
                {activeFeatured.shortDescription}
              </p>

              <div className="pt-4 border-t border-white/15 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.16em] text-white/65">
                    Starting From
                  </div>
                  <div
                    className="text-2xl font-bold text-[#F2D49B] tabular-nums leading-tight"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {formatPrice(activeFeatured.price)} <span className="text-sm font-medium">pp</span>
                  </div>
                </div>

                <a
                  href={`/packages/${activeFeatured.slug}`}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    if (onSelectPackage) {
                      onSelectPackage(activeFeatured);
                    } else {
                      onExplorePackages();
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-[#D4AF37] text-white hover:text-[#182016] text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>View Safari</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </aside>
          )}
        </div>
      </div>

      {/* Bottom Slide Indicators + Scroll Indicator */}
      <div className="absolute bottom-6 left-0 right-0 z-20 max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between">
        <div className="flex items-center gap-0.5 sm:gap-1" role="group" aria-label="Hero slide navigation">
          {heroSlides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              aria-current={idx === safeCurrent ? 'true' : undefined}
              aria-label={`Slide ${idx + 1}: ${slide.location}`}
              onClick={() => setCurrent(idx)}
              className="py-3 px-1.5 min-w-[24px] min-h-[24px] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF37] rounded"
            >
              <span
                className={`block h-1.5 rounded-full transition-all ${
                  idx === safeCurrent
                    ? 'w-9 bg-[#D4AF37]'
                    : 'w-2.5 bg-white/45 hover:bg-white/75'
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            document.getElementById('safaris')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
          className="hidden md:inline-flex items-center gap-3 text-[11px] tracking-[0.22em] uppercase text-[#F0E6D2]/90 hover:text-[#F2D49B] transition-colors cursor-pointer py-2 px-1"
        >
          <span>{heroSlides[safeCurrent]?.location ?? 'Kenya'}</span>
          <span aria-hidden="true">·</span>
          <span>Explore Safaris</span>
        </button>
      </div>
    </section>
  );
}
