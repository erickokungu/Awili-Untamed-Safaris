import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  ShieldCheck,
  Star,
  Users,
  XCircle,
} from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';
import { getGroupPricingTiers, SafariPackage } from '../data/safaris';
import { SafariPackageCard } from './SafariPackageCard';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './SocialIcons';

interface PackageDetailsPageProps {
  pkg: SafariPackage;
  allPackages: SafariPackage[];
  onBack: () => void;
  onSelectPackage: (pkg: SafariPackage) => void;
  onCustomizeAndBook: (pkg: SafariPackage, guests: number) => void;
}

export function PackageDetailsPage({
  pkg,
  allPackages,
  onBack,
  onSelectPackage,
  onCustomizeAndBook,
}: PackageDetailsPageProps) {
  const { formatPrice, currency } = useCurrency();
  const [selectedGuests, setSelectedGuests] = useState(2);
  const [heroImgIdx, setHeroImgIdx] = useState(0);
  const galleryImages = pkg.images && pkg.images.length > 0 ? pkg.images : [pkg.image];

  useEffect(() => {
    setSelectedGuests(2);
    setHeroImgIdx(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pkg.id]);

  const tiers = getGroupPricingTiers(pkg.price);
  const activeTier = tiers.find((t) => t.guests === selectedGuests) ?? tiers[0];

  const relatedPackages = allPackages
    .filter((p) => p.id !== pkg.id)
    .sort((a, b) => {
      const aSameCountry = a.filterCountry === pkg.filterCountry ? 1 : 0;
      const bSameCountry = b.filterCountry === pkg.filterCountry ? 1 : 0;
      return bSameCountry - aSameCountry;
    })
    .slice(0, 3);

  const whatsappUrl = `https://wa.me/254722792069?text=${encodeURIComponent(
    `Hi Awili Untamed Safaris, I would like to book: ${pkg.title}\nGroup Size: ${activeTier.label}\nRate: ${formatPrice(activeTier.pricePerPerson)} ${currency} pp (Est. ${formatPrice(activeTier.pricePerPerson * selectedGuests)} ${currency} total)\nPlease share availability and next steps.`
  )}`;

  return (
    <div className="pt-[70px] bg-[#FAF7F2] min-h-screen">
      {/* Full-Width Hero Banner with Photo Gallery Controls */}
      <section className="relative min-h-[400px] sm:min-h-[480px] flex items-end overflow-hidden bg-[#1b2516]">
        <div className="absolute inset-0">
          <SafeImage
            src={galleryImages[heroImgIdx] ?? pkg.image}
            sizes="100vw"
            alt={`${pkg.title} — photo ${heroImgIdx + 1}`}
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover brightness-[1.08] contrast-[1.05] saturate-[1.12] transition-all duration-500"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(16,22,12,0.22) 0%, rgba(16,22,12,0.08) 42%, rgba(20,28,15,0.82) 100%)',
            }}
          />
        </div>

        {galleryImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={() =>
                setHeroImgIdx((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
              }
              aria-label="Previous package photo"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 text-white border border-white/20 flex items-center justify-center backdrop-blur-xs transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setHeroImgIdx((prev) => (prev + 1) % galleryImages.length)}
              aria-label="Next package photo"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 text-white border border-white/20 flex items-center justify-center backdrop-blur-xs transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <div className="absolute top-6 right-4 sm:right-8 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/45 backdrop-blur-xs">
              {galleryImages.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setHeroImgIdx(idx)}
                  aria-label={`View photo ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === heroImgIdx ? 'w-5 bg-[#F2D49B]' : 'w-1.5 bg-white/55 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          </>
        )}

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 py-10 sm:py-14">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white text-sm font-semibold mb-6 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Safaris</span>
          </button>

          <div className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#F2D49B] mb-2.5">
            {pkg.country} · {pkg.category} · {pkg.type} · {pkg.safariType}
          </div>

          <h1
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight max-w-4xl mb-6"
            style={{ fontFamily: 'var(--font-serif)', textShadow: '0 3px 16px rgba(0,0,0,0.45)' }}
          >
            {pkg.title}
          </h1>

          {/* Hero Quick Facts */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/95">
            <span className="inline-flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#D4AF37]" />
              <span className="font-semibold">{pkg.duration}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <Users className="w-4 h-4 text-[#D4AF37]" />
              <span className="font-semibold">{pkg.groupSize}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <Star className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
              <span className="font-semibold tabular-nums">
                {pkg.rating.toFixed(1)} ({pkg.reviewCount} reviews)
              </span>
            </span>
            <span className="inline-flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#D4AF37]" />
              <span className="font-semibold">{pkg.bestTime}</span>
            </span>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Booking Sidebar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Full Trip Details */}
          <div className="lg:col-span-8 space-y-10">
            {/* Overview */}
            <div data-aos="fade-up" className="bg-white rounded-3xl p-6 sm:p-8 border border-black/8 shadow-[0_6px_26px_rgba(44,59,31,0.04)]">
              <h2
                className="text-2xl sm:text-3xl font-bold text-[#2C3B1F] mb-4"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Journey Overview
              </h2>
              <p className="text-[#3D2F1F] leading-relaxed text-base sm:text-[17px]">
                {pkg.description}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[15px]">
                <div className="bg-[#FAF7F2] rounded-2xl p-4 sm:p-5 border border-black/6 text-[#6B4E2A]">
                  <strong className="text-[#2C3B1F] flex items-center gap-1.5 text-xs uppercase tracking-wider mb-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#D2691E]" />
                    Parks &amp; Reserves
                  </strong>
                  <span>{pkg.parks.join(' · ')}</span>
                </div>
                <div className="bg-[#FAF7F2] rounded-2xl p-4 sm:p-5 border border-black/6 text-[#6B4E2A]">
                  <strong className="text-[#2C3B1F] block text-xs uppercase tracking-wider mb-1.5">
                    Accommodation &amp; Style
                  </strong>
                  <span>
                    {pkg.accommodation} ({pkg.safariType} {pkg.type})
                  </span>
                </div>
              </div>
            </div>

            {/* Safari Highlights */}
            <div data-aos="fade-up" data-aos-delay="80" className="bg-white rounded-3xl p-6 sm:p-8 border border-black/8 shadow-[0_6px_26px_rgba(44,59,31,0.04)]">
              <h2
                className="text-2xl sm:text-3xl font-bold text-[#2C3B1F] mb-5"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Safari Highlights
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {pkg.highlights.map((hl) => (
                  <li
                    key={hl}
                    className="flex items-start gap-2.5 text-[15px] sm:text-base text-[#3D2F1F]"
                  >
                    <Check className="w-5 h-5 text-[#2C3B1F] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Day-by-Day Itinerary */}
            <div>
              <h2
                className="text-2xl sm:text-3xl font-bold text-[#2C3B1F] mb-5"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Complete Day-by-Day Itinerary
              </h2>
              <div className="space-y-4">
                {pkg.itinerary.map((step) => (
                  <div
                    key={step.day}
                    className="bg-white rounded-2xl p-5 sm:p-7 border border-black/8 shadow-[0_4px_20px_rgba(44,59,31,0.03)]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#D2691E]/10 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#D2691E] tabular-nums">
                        Day {step.day}
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-[#6B4E2A]">
                        {step.meals} · {step.accommodation}
                      </span>
                    </div>
                    <h3
                      className="font-bold text-[#2C3B1F] text-lg sm:text-xl mb-2"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-[15px] sm:text-base text-[#5C4426] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Included / Excluded */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-black/8">
                <h3 className="font-bold text-[#2C3B1F] text-base uppercase tracking-wider mb-4">
                  Included in Price
                </h3>
                <ul className="space-y-3 text-[15px] text-[#3D2F1F]">
                  {pkg.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-black/8">
                <h3 className="font-bold text-[#2C3B1F] text-base uppercase tracking-wider mb-4">
                  Excluded
                </h3>
                <ul className="space-y-3 text-[15px] text-[#6B4E2A]">
                  {pkg.excludes.map((exc) => (
                    <li key={exc} className="flex items-start gap-2.5">
                      <XCircle className="w-4 h-4 text-[#8D6E63] shrink-0 mt-1" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Pricing & Booking Panel */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-black/8 shadow-[0_12px_36px_rgba(44,59,31,0.08)] space-y-6">
              <div className="pb-5 border-b border-black/8">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#6B4E2A]">
                  {activeTier.label} Rate
                </span>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-bold text-[#2C3B1F] tabular-nums">
                    {formatPrice(activeTier.pricePerPerson)}
                  </span>
                  <span className="text-sm font-medium text-[#6B4E2A]">/ person</span>
                </div>
                <p className="text-xs text-[#6B4E2A] mt-1 tabular-nums">
                  Est. {formatPrice(activeTier.pricePerPerson * selectedGuests)} {currency} total for{' '}
                  {selectedGuests} {selectedGuests === 1 ? 'guest' : 'guests'}
                </p>
              </div>

              {/* Group Size Pricing Selector */}
              <div>
                <div className="text-sm font-bold text-[#2C3B1F] mb-1">
                  Select Group Size
                </div>
                <p className="text-xs text-[#6B4E2A] mb-3">
                  Larger parties share the private 4x4 vehicle for lower per-person rates.
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {tiers.map((tier) => {
                    const isSelected = tier.guests === selectedGuests;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setSelectedGuests(tier.guests)}
                        className={`rounded-2xl p-3.5 text-left border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#2C3B1F] text-white border-[#2C3B1F] shadow-md'
                            : 'bg-[#FAF7F2] text-[#2C3B1F] border-black/8 hover:border-[#D4AF37]'
                        }`}
                      >
                        <div
                          className={`text-[11px] font-semibold uppercase tracking-wider mb-0.5 ${
                            isSelected ? 'text-[#F2D49B]' : 'text-[#6B4E2A]'
                          }`}
                        >
                          {tier.label}
                        </div>
                        <div
                          className={`text-lg font-bold tabular-nums ${
                            isSelected ? 'text-[#D4AF37]' : 'text-[#2C3B1F]'
                          }`}
                        >
                          {formatPrice(tier.pricePerPerson)}
                        </div>
                        <div
                          className={`text-[11px] mt-0.5 ${
                            isSelected ? 'text-white/75' : 'text-[#6B4E2A]'
                          }`}
                        >
                          {tier.savingsPercent > 0
                            ? `Save ${tier.savingsPercent}% pp`
                            : 'Standard rate'}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Primary Booking Actions */}
              <div className="space-y-3 pt-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-sm text-white bg-[#15803D] hover:bg-[#166534] shadow-[0_6px_20px_rgba(21,128,61,0.3)] transition-all cursor-pointer"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>Book {activeTier.label} via WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => onCustomizeAndBook(pkg, selectedGuests)}
                  className="w-full py-3.5 px-6 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#B85414] to-[#9A430D] hover:from-[#9A430D] hover:to-[#7F3609] shadow-[0_4px_16px_rgba(184,84,20,0.26)] transition-all cursor-pointer"
                >
                  Customize &amp; Book
                </button>
              </div>

              {/* Reassurance Notes */}
              <div className="pt-4 border-t border-black/8 space-y-2.5 text-xs text-[#6B4E2A]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#2C3B1F] shrink-0" />
                  <span>All park conservation fees included—no hidden costs</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#2C3B1F] shrink-0" />
                  <span>100% customizable dates, lodges &amp; airport pickups</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Packages */}
      {relatedPackages.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 pt-6 border-t border-black/8">
          <div className="mb-8">
            <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#B85414] mb-2">
              Explore More
            </div>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#2C3B1F]"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              You May Also Like
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {relatedPackages.map((related) => (
              <SafariPackageCard
                key={related.id}
                pkg={related}
                variant="grid"
                onSelectPackage={onSelectPackage}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
