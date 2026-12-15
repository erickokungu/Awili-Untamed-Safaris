import { Clock, MapPin, Star, Users } from 'lucide-react';
import { SafariPackage } from '../data/safaris';
import { SafeImage } from './SafeImage';

interface SafariPackageCardProps {
  pkg: SafariPackage;
  variant?: 'grid' | 'list';
  onSelectPackage: (pkg: SafariPackage) => void;
}

export function SafariPackageCard({
  pkg,
  variant = 'grid',
  onSelectPackage,
}: SafariPackageCardProps) {
  const isList = variant === 'list';
  const directWhatsappUrl = `https://wa.me/254722792069?text=${encodeURIComponent(
    `Hi Awili Untamed Safaris, I would like to book: ${pkg.title} (${pkg.duration}, ${pkg.country} — from $${pkg.price.toLocaleString()} pp). Please share availability.`
  )}`;

  return (
    <article
      className={`group bg-white rounded-3xl overflow-hidden border border-black/8 shadow-[0_6px_26px_rgba(44,59,31,0.06)] hover:shadow-[0_18px_44px_rgba(44,59,31,0.12)] hover:-translate-y-1 transition-all duration-300 ${
        isList ? 'flex flex-col md:flex-row' : 'flex flex-col h-full'
      }`}
    >
      {/* Image Header */}
      <div
        onClick={() => onSelectPackage(pkg)}
        className={`relative overflow-hidden cursor-pointer shrink-0 ${
          isList ? 'md:w-80 lg:w-[340px] aspect-[16/10] md:aspect-auto' : 'aspect-[16/10]'
        }`}
      >
        <SafeImage
          src={pkg.image}
          alt={pkg.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,22,12,0.42) 0%, rgba(16,22,12,0.06) 45%, rgba(16,22,12,0.72) 100%)',
          }}
        />

        {/* Top Image Bar: Duration & Rating */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 text-xs font-semibold text-white">
          <span className="inline-flex items-center gap-1.5 drop-shadow tabular-nums">
            <Clock className="w-3.5 h-3.5 text-[#F2D49B]" />
            <span className="tracking-wide uppercase">{pkg.duration}</span>
          </span>
          <span className="inline-flex items-center gap-1 drop-shadow tabular-nums">
            <Star className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" />
            <span>{pkg.rating.toFixed(1)}</span>
          </span>
        </div>

        {/* Bottom Image Bar: Country & Safari Style */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-white">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold drop-shadow">
            <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span>{pkg.country}</span>
          </span>
          <span className="text-xs font-medium text-[#F0E6D2]/95 drop-shadow">
            {pkg.safariType} · {pkg.type}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className={`flex flex-col flex-1 ${isList ? 'p-6 sm:p-8' : 'p-6 sm:p-7'}`}>
        <div className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#9A430D] mb-2">
          {pkg.category}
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
        <div className="pt-4 border-t border-black/6 space-y-2 text-xs text-[#5C4426] mb-6 flex-1">
          <div className="flex items-start gap-2">
            <span className="font-semibold text-[#2C3B1F] shrink-0">Route:</span>
            <span className="line-clamp-1">
              {pkg.parks.slice(0, 2).join(' · ')}
              {pkg.parks.length > 2 ? ` +${pkg.parks.length - 2} more` : ''}
            </span>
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
                  ${pkg.price.toLocaleString()}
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
            <a
              href={directWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center py-2.5 px-4 text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-[#B85414] to-[#9A430D] hover:from-[#9A430D] hover:to-[#7F3609] shadow-sm hover:shadow-md transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
            >
              Book Now
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
