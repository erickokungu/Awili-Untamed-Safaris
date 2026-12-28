import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, MapPin, Sliders, Star, Users } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';
import { SafariPackage } from '../data/safaris';
import { SafeImage } from './SafeImage';

interface SafariPackageCardProps {
  pkg: SafariPackage;
  variant?: 'grid' | 'list';
  onSelectPackage: (pkg: SafariPackage) => void;
  onBookPackage?: (pkg: SafariPackage) => void;
}

export function SafariPackageCard({
  pkg,
  variant = 'grid',
  onSelectPackage,
  onBookPackage,
}: SafariPackageCardProps) {
  const { formatPrice, currency } = useCurrency();
  const isList = variant === 'list';
  const slides = pkg.images && pkg.images.length > 0 ? pkg.images : [pkg.image];
  const hasMultiple = slides.length > 1;

  const [currentIdx, setCurrentIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setCurrentIdx(0);
  }, [pkg.id]);

  // Gentle auto-slide when card has multiple photos (pauses on hover & respects reduced motion)
  useEffect(() => {
    if (!hasMultiple || isHovered) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % slides.length);
    }, 4800);

    return () => window.clearInterval(timer);
  }, [hasMultiple, isHovered, slides.length]);

  const goPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev + 1) % slides.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!hasMultiple || touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 36) {
      e.stopPropagation();
      if (delta < 0) {
        setCurrentIdx((prev) => (prev + 1) % slides.length);
      } else {
        setCurrentIdx((prev) => (prev - 1 + slides.length) % slides.length);
      }
    }
  };

  const directWhatsappUrl = `https://wa.me/254722792069?text=${encodeURIComponent(
    `Hi Awili Untamed Safaris, I would like to book: ${pkg.title} (${pkg.duration}, ${pkg.country} — from ${formatPrice(pkg.price)} ${currency} pp). Please share availability.`
  )}`;

  return (
    <article
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group bg-white rounded-3xl overflow-hidden border border-black/8 shadow-[0_6px_26px_rgba(44,59,31,0.06)] hover:shadow-[0_18px_44px_rgba(44,59,31,0.12)] hover:-translate-y-1 transition-all duration-300 ${
        isList ? 'flex flex-col md:flex-row' : 'flex flex-col h-full'
      }`}
    >
      {/* Multi-Image Slider Header */}
      <div
        onClick={() => onSelectPackage(pkg)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`relative overflow-hidden cursor-pointer shrink-0 bg-[#1b2516] ${
          isList ? 'md:w-80 lg:w-[340px] aspect-[16/10] md:aspect-auto' : 'aspect-[16/10]'
        }`}
      >
        {slides.map((imgSrc, idx) => {
          const showFullPhoto = imgSrc.includes('mara-balloon-guests');
          return (
            <div
              key={`${pkg.id}-slide-${idx}`}
              className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                idx === currentIdx ? 'opacity-100 z-[1]' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {showFullPhoto ? (
                <>
                  <SafeImage
                    src={imgSrc}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl brightness-95 saturate-110"
                  />
                  <SafeImage
                    src={imgSrc}
                    alt={`${pkg.title} — photo ${idx + 1}`}
                    loading="lazy"
                    className="relative z-[1] w-full h-full object-contain brightness-[1.08] contrast-[1.05] saturate-[1.12] transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </>
              ) : (
                <SafeImage
                  src={imgSrc}
                  alt={`${pkg.title} — photo ${idx + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover brightness-[1.08] contrast-[1.05] saturate-[1.12] transition-transform duration-700 group-hover:scale-105"
                />
              )}
            </div>
          );
        })}

        <div
          className="absolute inset-0 z-[2] pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,22,12,0.32) 0%, rgba(16,22,12,0) 36%, rgba(16,22,12,0) 64%, rgba(16,22,12,0.62) 100%)',
          }}
        />

        {/* Top Image Bar: Duration & Rating */}
        <div className="absolute top-4 left-4 right-4 z-[3] flex items-center justify-between gap-2 text-xs font-semibold text-white pointer-events-none">
          <span className="inline-flex items-center gap-1.5 drop-shadow tabular-nums">
            <Clock className="w-3.5 h-3.5 text-[#F2D49B]" />
            <span className="tracking-wide uppercase">{pkg.duration}</span>
          </span>
          <span className="inline-flex items-center gap-1 drop-shadow tabular-nums">
            <Star className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" />
            <span>{pkg.rating.toFixed(1)}</span>
          </span>
        </div>

        {/* Left / Right Slider Controls */}
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label={`Previous photo of ${pkg.title}`}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 z-[4] w-8 h-8 rounded-full bg-black/45 hover:bg-black/75 text-white flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity backdrop-blur-xs cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={`Next photo of ${pkg.title}`}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 z-[4] w-8 h-8 rounded-full bg-black/45 hover:bg-black/75 text-white flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity backdrop-blur-xs cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        {/* Bottom Image Bar: Country, Dots & Safari Style */}
        <div className="absolute bottom-3.5 left-4 right-4 z-[3] flex items-center justify-between gap-2 text-white">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold drop-shadow pointer-events-none">
            <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span>{pkg.country}</span>
          </span>

          {hasMultiple && (
            <div
              className="flex items-center gap-1.5"
              onClick={(e) => e.stopPropagation()}
              role="group"
              aria-label="Package photos"
            >
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentIdx(idx);
                  }}
                  aria-label={`Show photo ${idx + 1} of ${slides.length}`}
                  aria-current={idx === currentIdx ? 'true' : undefined}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === currentIdx
                      ? 'w-4 bg-[#F2D49B]'
                      : 'w-1.5 bg-white/55 hover:bg-white/90'
                  }`}
                />
              ))}
            </div>
          )}

          <span className="text-xs font-medium text-[#F0E6D2]/95 drop-shadow pointer-events-none">
            {pkg.safariType} · {pkg.type}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className={`flex flex-col flex-1 ${isList ? 'p-6 sm:p-8' : 'p-6 sm:p-7'}`}>
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#9A430D]">
            {pkg.category}
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#2C3B1F]/8 text-[#2C3B1F] text-[10px] font-bold tracking-wide">
            <Sliders className="w-3 h-3 text-[#B85414]" />
            <span>100% Customizable</span>
          </span>
        </div>

        <h3
          className={`font-bold text-[#2C3B1F] leading-snug mb-3 ${
            isList ? 'text-xl sm:text-2xl' : 'text-[19px] sm:text-xl line-clamp-2 min-h-[3.1rem]'
          }`}
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          <button
            type="button"
            onClick={() => onSelectPackage(pkg)}
            className="text-left hover:text-[#D2691E] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF37] rounded"
          >
            {pkg.title}
          </button>
        </h3>

        <p
          className={`text-sm text-[#5C4426] leading-[1.65] mb-5 ${
            isList ? 'line-clamp-3' : 'line-clamp-2'
          }`}
        >
          {pkg.shortDescription}
        </p>

        {/* Key Route & Group Metadata */}
        <div className="pt-4 border-t border-black/6 space-y-2.5 text-xs text-[#5C4426] mb-6 flex-1">
          <div className="flex items-center gap-2 text-[11px] font-semibold text-[#2C3B1F]">
            <span className="w-2 h-2 rounded-full bg-[#2C3B1F] shrink-0" />
            <span className="truncate">{pkg.parks[0] ?? 'Nairobi'}</span>
            <span className="flex-1 border-b border-dashed border-[#8B6F47]/45 min-w-[16px]" />
            <span className="truncate text-[#6B4E2A]">
              {pkg.parks.length > 1 ? pkg.parks[pkg.parks.length - 1] : 'Nairobi'}
            </span>
            <span className="w-2 h-2 rounded-full bg-[#B85414] shrink-0" />
          </div>
          <div className="flex items-center justify-between gap-3 text-[#6B4E2A]">
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Users className="w-3.5 h-3.5 text-[#B85414]" />
              <span>{pkg.groupSize}</span>
            </span>
            <span className="truncate">{pkg.bestTime}</span>
          </div>
        </div>

        {/* Footer: Price & Actions */}
        <div
          className={`pt-4 border-t border-black/8 ${
            isList
              ? 'flex flex-col sm:flex-row sm:items-center justify-between gap-5'
              : 'space-y-4'
          }`}
        >
          <div className="flex items-baseline justify-between gap-3">
            <div>
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#6B4E2A] block mb-0.5">
                Starting from
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl sm:text-[26px] font-bold text-[#2C3B1F] tabular-nums leading-none">
                  {formatPrice(pkg.price)}
                </span>
                <span className="text-xs font-medium text-[#6B4E2A]">/ person</span>
              </div>
            </div>
            {!isList && (
              <span className="text-xs font-medium text-[#6B4E2A] tabular-nums">
                {pkg.reviewCount} reviews
              </span>
            )}
          </div>

          <div className={`flex gap-3 ${isList ? 'sm:w-auto sm:min-w-[260px]' : 'w-full'}`}>
            <button
              type="button"
              onClick={() => onSelectPackage(pkg)}
              className="flex-1 py-2.5 px-4 text-sm font-semibold rounded-xl border border-[#2C3B1F]/25 text-[#2C3B1F] hover:bg-[#2C3B1F] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
            >
              Details
            </button>
            {onBookPackage ? (
              <button
                type="button"
                onClick={() => onBookPackage(pkg)}
                className="flex-1 inline-flex items-center justify-center py-2.5 px-4 text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-[#B85414] to-[#9A430D] hover:from-[#9A430D] hover:to-[#7F3609] shadow-sm hover:shadow-md transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
              >
                Book Now
              </button>
            ) : (
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center py-2.5 px-4 text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-[#B85414] to-[#9A430D] hover:from-[#9A430D] hover:to-[#7F3609] shadow-sm hover:shadow-md transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
              >
                Book Now
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
