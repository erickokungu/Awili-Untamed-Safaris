import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Car,
  Check,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';
import { useSiteData } from '../context/SiteDataContext';
import {
  getPerPersonRateForGuests,
  IMAGES,
  SafariPackage,
} from '../data/safaris';
import { TripFinderSelection } from './QuickTripFinder';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './SocialIcons';

interface BookingPageProps {
  initialPackageId?: string;
  initialPrefill?: TripFinderSelection | null;
}

const BOOKING_STEPS = [
  { id: 1, title: 'Safari & Dates', shortTitle: 'Safari' },
  { id: 2, title: 'Group & Comfort', shortTitle: 'Group' },
  { id: 3, title: 'Your Details', shortTitle: 'Confirm' },
] as const;

export function BookingPage({ initialPackageId, initialPrefill }: BookingPageProps) {
  const { formatPrice, currency } = useCurrency();
  const { packages, settings, submitLead, trackEvent } = useSiteData();
  const [step, setStep] = useState<number>(1);
  const [highestStep, setHighestStep] = useState<number>(1);

  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    initialPrefill?.packageId || initialPackageId || packages[1]?.id || packages[0]?.id || 'custom'
  );
  const todayStr = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }, []);
  const [arrivalDate, setArrivalDate] = useState(initialPrefill?.arrivalDate ?? '');
  const [flexibleDates, setFlexibleDates] = useState(false);

  const [adults, setAdults] = useState(initialPrefill?.adults ?? 2);
  const [children, setChildren] = useState(0);
  const [vehicle, setVehicle] = useState<'4x4 Land Cruiser (Recommended)' | 'Safari Tour Van'>(
    '4x4 Land Cruiser (Recommended)'
  );
  const [lodgeTier, setLodgeTier] = useState<'Budget' | 'Mid-range' | 'Luxury'>(
    initialPrefill?.lodgeTier ?? 'Mid-range'
  );

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [countryOfResidence, setCountryOfResidence] = useState('');
  const [specialNotes, setSpecialNotes] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState<'idle' | 'email' | 'whatsapp'>('idle');
  const [submitted, setSubmitted] = useState(false);
  const [submittedEmailMsg, setSubmittedEmailMsg] = useState('');

  const activePackage: SafariPackage | null = useMemo(
    () => packages.find((p) => p.id === selectedPackageId) ?? null,
    [packages, selectedPackageId]
  );

  const totalGuests = adults + children;

  const estimatedTotal = useMemo(() => {
    if (!activePackage) return null;
    const pp = getPerPersonRateForGuests(activePackage.price, Math.max(1, totalGuests));
    const tierMultiplier = lodgeTier === 'Luxury' ? 1.35 : lodgeTier === 'Budget' ? 0.85 : 1;
    const adjustedPp = Math.round((pp * tierMultiplier) / 5) * 5;
    const childPp = Math.round((adjustedPp * 0.7) / 5) * 5;
    return {
      perAdult: adjustedPp,
      perChild: childPp,
      total: adjustedPp * adults + childPp * children,
    };
  }, [activePackage, totalGuests, adults, children, lodgeTier]);

  const goToStep = (targetStep: number) => {
    setErrorMsg('');
    if (targetStep <= highestStep || targetStep < step) {
      setStep(targetStep);
      window.scrollTo({ top: 180, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    setErrorMsg('');

    if (step === 1 && !arrivalDate && !flexibleDates) {
      setErrorMsg('Please select a preferred start date or tick "My travel dates are flexible".');
      return;
    }
    if (step === 1 && arrivalDate && arrivalDate < todayStr) {
      setErrorMsg('Please select today or a future start date.');
      return;
    }

    const next = Math.min(3, step + 1);
    setStep(next);
    setHighestStep((prev) => Math.max(prev, next));
    window.scrollTo({ top: 180, behavior: 'smooth' });
  };

  const handleBack = () => {
    setErrorMsg('');
    setStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 180, behavior: 'smooth' });
  };

  const buildBookingSummaryText = () => {
    return [
      'Hi Awili Untamed Safaris, I would like to book a Kenya safari:',
      `Package: ${activePackage ? activePackage.title : 'Custom Kenya Safari Itinerary'}`,
      `Arrival Date: ${arrivalDate || 'Flexible'}${flexibleDates ? ' (Flexible dates)' : ''}`,
      `Guests: ${adults} Adult(s)${children > 0 ? `, ${children} Child(ren)` : ''}`,
      `Vehicle Preference: ${vehicle}`,
      `Lodge Tier: ${lodgeTier}`,
      estimatedTotal
        ? `Estimated Budget: ~$${estimatedTotal.total.toLocaleString()} USD ($${estimatedTotal.perAdult.toLocaleString()} per adult)`
        : 'Estimated Budget: Custom Quote Requested',
      `Name: ${fullName.trim()}`,
      `Email: ${email.trim()}`,
      `Phone / WhatsApp: ${phone.trim()}`,
      countryOfResidence.trim() ? `Country: ${countryOfResidence.trim()}` : null,
      specialNotes.trim() ? `Notes: ${specialNotes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleWhatsAppBooking = async () => {
    setErrorMsg('');
    setSubmitted(false);
    setSubmittedEmailMsg('');

    const missing: string[] = [];
    if (!fullName.trim()) missing.push('Full Name');
    if (!email.trim()) missing.push('Email Address');
    if (!phone.trim()) missing.push('Phone / WhatsApp');

    if (missing.length > 0) {
      setErrorMsg(`Please complete the required fields: ${missing.join(', ')}.`);
      return;
    }

    setSubmitting('whatsapp');
    const result = await submitLead({
      type: 'booking',
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      countryOfResidence: countryOfResidence.trim() || undefined,
      packageId: activePackage?.id,
      packageTitle: activePackage ? activePackage.title : 'Custom Kenya Safari Itinerary',
      arrivalDate: arrivalDate || 'Flexible',
      flexibleDates,
      adults,
      children,
      vehicle,
      lodgeTier,
      estimatedTotalUsd: estimatedTotal?.total,
      notes: specialNotes.trim() || undefined,
    });
    setSubmitting('idle');

    trackEvent({
      type: 'booking_submit',
      path: '/book',
      pageName: 'Booking Submitted (WhatsApp)',
      packageId: activePackage?.id,
      packageTitle: activePackage ? activePackage.title : 'Custom Kenya Safari Itinerary',
      region: activePackage?.filterCountry,
      estimatedTotalUsd: estimatedTotal?.total,
    });

    const summaryText = buildBookingSummaryText();
    const waUrl = `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(summaryText)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    setSubmittedEmailMsg(
      result.emailStatus?.guestSent
        ? `Asante! Your booking has been recorded and a confirmation email has been sent to ${email.trim()}. WhatsApp also opened for instant chat.`
        : `Asante! Your booking has been recorded with our Nairobi team and WhatsApp has been opened for instant confirmation.`
    );
    setSubmitted(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitted(false);
    setSubmittedEmailMsg('');

    const missing: string[] = [];
    if (!fullName.trim()) missing.push('Full Name');
    if (!email.trim()) missing.push('Email Address');
    if (!phone.trim()) missing.push('Phone / WhatsApp');

    if (missing.length > 0) {
      setErrorMsg(`Please complete the required fields: ${missing.join(', ')}.`);
      return;
    }

    setSubmitting('email');
    const result = await submitLead({
      type: 'booking',
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      countryOfResidence: countryOfResidence.trim() || undefined,
      packageId: activePackage?.id,
      packageTitle: activePackage ? activePackage.title : 'Custom Kenya Safari Itinerary',
      arrivalDate: arrivalDate || 'Flexible',
      flexibleDates,
      adults,
      children,
      vehicle,
      lodgeTier,
      estimatedTotalUsd: estimatedTotal?.total,
      notes: specialNotes.trim() || undefined,
    });
    setSubmitting('idle');

    if (!result.ok) {
      setErrorMsg(
        result.error ||
          'We could not submit your booking right now. Please try again or use WhatsApp.'
      );
      return;
    }

    trackEvent({
      type: 'booking_submit',
      path: '/book',
      pageName: 'Booking Submitted (Direct)',
      packageId: activePackage?.id,
      packageTitle: activePackage ? activePackage.title : 'Custom Kenya Safari Itinerary',
      region: activePackage?.filterCountry,
      estimatedTotalUsd: estimatedTotal?.total,
    });

    setSubmittedEmailMsg(
      result.emailStatus?.guestSent
        ? `Asante! Your safari booking is confirmed in our system and an automated confirmation email has been sent to ${email.trim()}. Our Nairobi specialists will reply within 24 hours.`
        : `Asante! Your safari booking has been saved directly to our Nairobi reservations desk. Our specialists will reply within 24 hours.`
    );
    setSubmitted(true);
  };

  return (
    <div className="pt-[70px] bg-[#FAF7F2] min-h-screen">
      {/* Hero Banner */}
      <section className="relative min-h-[260px] sm:min-h-[300px] flex items-center justify-center overflow-hidden bg-[#1b2516] px-6 py-12 sm:py-14">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.amboseliCamp}
            sizes="100vw"
            alt="Luxury tented safari camp beneath Mount Kilimanjaro in Amboseli, Kenya"
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(16,22,12,0.58) 0%, rgba(44,59,31,0.92) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div className="text-xs font-semibold tracking-[0.24em] uppercase text-[#F2D49B] mb-2.5">
            Direct Kenya Safari Reservations
          </div>
          <h1
            className="text-3xl sm:text-5xl font-bold text-white mb-3"
            style={{ fontFamily: 'var(--font-serif)', textShadow: '0 3px 16px rgba(0,0,0,0.45)' }}
          >
            Book Your Kenya Safari
          </h1>
          <p className="text-sm sm:text-lg text-white/90 max-w-2xl mx-auto">
            Complete 3 quick steps to reserve your private 4x4 Kenya safari. No immediate payment
            required — our Nairobi specialists confirm availability within 24 hours.
          </p>
        </div>
      </section>

      {/* Main Step-by-Step Booking Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: 3-Step Wizard */}
          <div data-aos="fade-up" className="lg:col-span-8 bg-white rounded-3xl p-5 sm:p-8 md:p-10 border border-black/8 shadow-[0_8px_32px_rgba(44,59,31,0.06)]">
            {/* Stepper Progress Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between text-xs font-semibold text-[#6B4E2A] mb-3">
                <span>
                  Step <strong className="text-[#2C3B1F]">{step}</strong> of {BOOKING_STEPS.length}
                </span>
                <span className="text-[#9A430D]">{BOOKING_STEPS[step - 1].title}</span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-1.5 rounded-full bg-[#F0E6D2] overflow-hidden mb-5">
                <div
                  className="h-full bg-gradient-to-r from-[#2C3B1F] to-[#D2691E] transition-all duration-300"
                  style={{ width: `${(step / BOOKING_STEPS.length) * 100}%` }}
                />
              </div>

              {/* Clickable Step Indicators */}
              <div className="grid grid-cols-3 gap-2.5">
                {BOOKING_STEPS.map((s) => {
                  const isActive = step === s.id;
                  const isCompleted = step > s.id;
                  const canJump = s.id <= highestStep;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      disabled={!canJump}
                      onClick={() => goToStep(s.id)}
                      className={`flex items-center justify-center sm:justify-start gap-2 px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all ${
                        isActive
                          ? 'bg-[#2C3B1F] text-white border-[#2C3B1F] shadow-xs'
                          : isCompleted
                            ? 'bg-[#FAF7F2] text-[#2C3B1F] border-[#2C3B1F]/25 hover:border-[#D4AF37] cursor-pointer'
                            : 'bg-[#FAF7F2]/60 text-[#8B6F47]/70 border-black/6 cursor-not-allowed'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${
                          isActive
                            ? 'bg-[#D4AF37] text-[#182016]'
                            : isCompleted
                              ? 'bg-[#2C3B1F] text-[#D4AF37]'
                              : 'bg-black/8 text-[#6B4E2A]'
                        }`}
                      >
                        {isCompleted ? <Check className="w-3 h-3" /> : s.id}
                      </span>
                      <span className="hidden sm:inline truncate">{s.title}</span>
                      <span className="sm:hidden truncate">{s.shortTitle}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              {/* STEP 1: Safari & Dates */}
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2
                      className="text-2xl font-bold text-[#2C3B1F] mb-1"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      Which Kenya Safari &amp; When?
                    </h2>
                    <p className="text-sm text-[#5C4426]">
                      Pick one of our curated Kenya itineraries or choose a custom tailor-made trip.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-package"
                      className="block text-xs font-semibold text-[#5C4426] mb-2"
                    >
                      Safari Package <span className="text-[#B85414]">*</span>
                    </label>
                    <select
                      id="booking-package"
                      value={selectedPackageId}
                      onChange={(e) => {
                        const nextId = e.target.value;
                        setSelectedPackageId(nextId);
                        const chosen = packages.find((p) => p.id === nextId);
                        trackEvent({
                          type: 'booking_package_select',
                          path: '/book',
                          pageName: 'Booking Package Selected',
                          packageId: chosen?.id ?? nextId,
                          packageTitle: chosen?.title ?? 'Custom Kenya Safari Itinerary',
                          region: chosen?.filterCountry,
                          estimatedTotalUsd: chosen?.price,
                        });
                      }}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#FAF7F2] border border-[#8B6F47]/35 text-[#2C3B1F] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    >
                      {packages.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.title} ({pkg.duration} · From {formatPrice(pkg.price)} pp)
                        </option>
                      ))}
                      <option value="custom">Custom Kenya Safari Itinerary (Tailor-Made)</option>
                    </select>
                  </div>

                  {activePackage && (
                    <div className="flex flex-col sm:flex-row gap-4 p-4 rounded-2xl bg-[#FAF7F2] border border-black/8">
                      <div className="w-full sm:w-32 h-24 rounded-xl overflow-hidden shrink-0">
                        <SafeImage
                          src={activePackage.image}
                          alt={activePackage.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#9A430D]">
                          {activePackage.duration} · {activePackage.category}
                        </div>
                        <div className="font-bold text-[#2C3B1F] text-sm sm:text-base mt-0.5">
                          {activePackage.title}
                        </div>
                        <p className="text-xs text-[#5C4426] mt-1 line-clamp-2">
                          {activePackage.shortDescription}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="pt-2">
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-semibold text-[#5C4426] mb-2"
                    >
                      Preferred Start Date{' '}
                      {!flexibleDates && <span className="text-[#B85414]">*</span>}
                    </label>
                    <div className="relative max-w-sm">
                      <Calendar className="w-4 h-4 text-[#6B4E2A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="booking-date"
                        type="date"
                        min={todayStr}
                        value={arrivalDate}
                        onChange={(e) => setArrivalDate(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#8B6F47]/35 text-[#2C3B1F] text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                      />
                    </div>
                    <label className="mt-3 inline-flex items-center gap-2.5 text-sm text-[#5C4426] cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={flexibleDates}
                        onChange={(e) => setFlexibleDates(e.target.checked)}
                        className="w-4 h-4 rounded accent-[#2C3B1F]"
                      />
                      <span>My travel dates are flexible (or still deciding)</span>
                    </label>
                  </div>
                </div>
              )}

              {/* STEP 2: Group & Comfort */}
              {step === 2 && (
                <div className="space-y-7">
                  <div>
                    <h2
                      className="text-2xl font-bold text-[#2C3B1F] mb-1"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      Who Is Traveling &amp; How Do You Prefer to Safari?
                    </h2>
                    <p className="text-sm text-[#5C4426]">
                      Per-person pricing automatically drops when 4 or more travelers share a 4x4.
                    </p>
                  </div>

                  {/* Guest Steppers */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex items-center justify-between p-4 rounded-2xl bg-[#FAF7F2] border border-black/8">
                      <div>
                        <div className="text-sm font-bold text-[#2C3B1F]">Adults</div>
                        <div className="text-xs text-[#6B4E2A]">Ages 12 and above</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setAdults((v) => Math.max(1, v - 1))}
                          aria-label="Decrease adults"
                          className="w-9 h-9 rounded-full bg-white border border-black/12 flex items-center justify-center text-[#2C3B1F] hover:border-[#2C3B1F] cursor-pointer"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-6 text-center font-bold text-[#2C3B1F] tabular-nums">
                          {adults}
                        </span>
                        <button
                          type="button"
                          onClick={() => setAdults((v) => Math.min(20, v + 1))}
                          aria-label="Increase adults"
                          className="w-9 h-9 rounded-full bg-white border border-black/12 flex items-center justify-center text-[#2C3B1F] hover:border-[#2C3B1F] cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-2xl bg-[#FAF7F2] border border-black/8">
                      <div>
                        <div className="text-sm font-bold text-[#2C3B1F]">Children</div>
                        <div className="text-xs text-[#6B4E2A]">Ages 3–11 (discounted rate)</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setChildren((v) => Math.max(0, v - 1))}
                          aria-label="Decrease children"
                          className="w-9 h-9 rounded-full bg-white border border-black/12 flex items-center justify-center text-[#2C3B1F] hover:border-[#2C3B1F] cursor-pointer"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-6 text-center font-bold text-[#2C3B1F] tabular-nums">
                          {children}
                        </span>
                        <button
                          type="button"
                          onClick={() => setChildren((v) => Math.min(15, v + 1))}
                          aria-label="Increase children"
                          className="w-9 h-9 rounded-full bg-white border border-black/12 flex items-center justify-center text-[#2C3B1F] hover:border-[#2C3B1F] cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Safari Vehicle */}
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#6B4E2A] mb-2.5">
                      Safari Vehicle Preference
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {(
                        [
                          {
                            value: '4x4 Land Cruiser (Recommended)',
                            desc: 'High clearance, rugged bush suspension & elevated pop-up roof.',
                          },
                          {
                            value: 'Safari Tour Van',
                            desc: 'Budget-friendly pop-up roof van for dry-season road routes.',
                          },
                        ] as const
                      ).map((opt) => {
                        const active = vehicle === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => setVehicle(opt.value)}
                            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                              active
                                ? 'bg-[#2C3B1F] text-white border-[#2C3B1F] shadow-sm'
                                : 'bg-[#FAF7F2] text-[#2C3B1F] border-black/8 hover:border-[#D4AF37]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className="inline-flex items-center gap-2 font-bold text-sm">
                                <Car className="w-4 h-4 shrink-0" />
                                <span>{opt.value}</span>
                              </span>
                              {active && <Check className="w-4 h-4 text-[#D4AF37] shrink-0" />}
                            </div>
                            <p
                              className={`text-xs leading-relaxed ${
                                active ? 'text-white/80' : 'text-[#5C4426]'
                              }`}
                            >
                              {opt.desc}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Lodge Tier */}
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#6B4E2A] mb-2.5">
                      Accommodation Tier
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {(
                        [
                          {
                            tier: 'Budget',
                            note: 'Clean en-suite camps near park gates',
                          },
                          {
                            tier: 'Mid-range',
                            note: 'Popular tented camps & safari lodges',
                          },
                          {
                            tier: 'Luxury',
                            note: 'Boutique eco-suites & fine bush dining',
                          },
                        ] as const
                      ).map((item) => {
                        const active = lodgeTier === item.tier;
                        return (
                          <button
                            key={item.tier}
                            type="button"
                            onClick={() => setLodgeTier(item.tier)}
                            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                              active
                                ? 'bg-[#2C3B1F] text-white border-[#2C3B1F] shadow-sm'
                                : 'bg-[#FAF7F2] text-[#2C3B1F] border-black/8 hover:border-[#D4AF37]'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-bold text-sm">{item.tier}</span>
                              {active && <Check className="w-4 h-4 text-[#D4AF37]" />}
                            </div>
                            <p
                              className={`text-xs ${active ? 'text-white/80' : 'text-[#5C4426]'}`}
                            >
                              {item.note}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Traveler Details & Confirm */}
              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h2
                      className="text-2xl font-bold text-[#2C3B1F] mb-1"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      Where Should We Send Your Confirmation?
                    </h2>
                    <p className="text-sm text-[#5C4426]">
                      No payment is taken online. Our Nairobi team verifies lodge availability and
                      replies within 24 hours.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold text-[#5C4426] mb-1.5"
                      >
                        Full Name <span className="text-[#B85414]">*</span>
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Sarah Mitchell"
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#8B6F47]/35 text-[#2C3B1F] text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-semibold text-[#5C4426] mb-1.5"
                      >
                        Email Address <span className="text-[#B85414]">*</span>
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#8B6F47]/35 text-[#2C3B1F] text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold text-[#5C4426] mb-1.5"
                      >
                        Phone / WhatsApp <span className="text-[#B85414]">*</span>
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 / +44 / +254 ..."
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#8B6F47]/35 text-[#2C3B1F] text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-country"
                        className="block text-xs font-semibold text-[#5C4426] mb-1.5"
                      >
                        Country of Residence
                      </label>
                      <input
                        id="booking-country"
                        type="text"
                        value={countryOfResidence}
                        onChange={(e) => setCountryOfResidence(e.target.value)}
                        placeholder="e.g. United States, UK, Kenya"
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#8B6F47]/35 text-[#2C3B1F] text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-semibold text-[#5C4426] mb-1.5"
                    >
                      Special Requests, Add-ons or Honeymoon Notes (Optional)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      value={specialNotes}
                      onChange={(e) => setSpecialNotes(e.target.value)}
                      placeholder="e.g. Sunrise Hot Air Balloon, Diani Beach extension, dietary preferences, or JKIA arrival time..."
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#8B6F47]/35 text-[#2C3B1F] text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    />
                  </div>
                </div>
              )}

              {/* Validation Error */}
              {errorMsg && (
                <div className="mt-6 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm text-center font-medium">
                  {errorMsg}
                </div>
              )}

              {/* Success Confirmation */}
              {submitted && (
                <div className="mt-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold">Booking Request Received!</div>
                    <p className="text-emerald-800 mt-0.5">
                      {submittedEmailMsg ||
                        'Asante! Your Kenya safari reservation has been received by our Nairobi team.'}
                    </p>
                  </div>
                </div>
              )}

              {/* Wizard Navigation Footer */}
              <div className="mt-8 pt-6 border-t border-black/8 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm text-[#2C3B1F] bg-[#FAF7F2] hover:bg-[#F0E6D2] border border-black/10 transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                ) : (
                  <div className="hidden sm:block" />
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#B85414] to-[#9A430D] hover:from-[#9A430D] hover:to-[#7F3609] shadow-[0_4px_16px_rgba(184,84,20,0.28)] transition-all cursor-pointer"
                  >
                    <span>Continue to {BOOKING_STEPS[step].title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <div className="flex flex-col sm:flex-row gap-3 flex-1 sm:justify-end">
                    <button
                      type="submit"
                      disabled={submitting !== 'idle'}
                      className="inline-flex items-center justify-center gap-2 py-3.5 px-7 rounded-xl font-bold text-sm sm:text-base text-white bg-gradient-to-r from-[#B85414] to-[#9A430D] hover:from-[#9A430D] hover:to-[#7F3609] disabled:opacity-60 shadow-[0_6px_20px_rgba(184,84,20,0.3)] transition-all cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{submitting === 'email' ? 'Submitting...' : 'Submit Booking'}</span>
                    </button>
                    <button
                      type="button"
                      disabled={submitting !== 'idle'}
                      onClick={() => void handleWhatsAppBooking()}
                      className="inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl font-bold text-sm sm:text-base text-white bg-[#15803D] hover:bg-[#166534] disabled:opacity-60 shadow-[0_6px_22px_rgba(21,128,61,0.3)] transition-all cursor-pointer"
                    >
                      <WhatsAppIcon className="w-5 h-5" />
                      <span>
                        {submitting === 'whatsapp'
                          ? 'Saving Booking...'
                          : 'Confirm via WhatsApp'}
                      </span>
                    </button>
                  </div>
                )}
              </div>
            </form>
          </div>

          {/* Right Column: Live Reservation Summary Sidebar */}
          <aside data-aos="fade-up" data-aos-delay="100" className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="bg-[#2C3B1F] text-white rounded-3xl overflow-hidden shadow-xl">
              {activePackage && (
                <div className="aspect-[16/10] w-full overflow-hidden relative">
                  <SafeImage
                    src={activePackage.image}
                    alt={activePackage.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2C3B1F] via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/55 backdrop-blur-xs text-[#F2D49B] text-xs font-semibold">
                    {activePackage.duration} · Kenya
                  </span>
                </div>
              )}

              <div className="p-6 sm:p-7 space-y-5">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold mb-1">
                    Live Reservation Summary
                  </div>
                  <h3
                    className="text-xl font-bold text-white leading-snug"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {activePackage ? activePackage.title : 'Custom Kenya Safari Itinerary'}
                  </h3>
                </div>

                <div className="space-y-2.5 text-sm text-white/85 border-y border-white/12 py-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-white/70">
                      <Calendar className="w-4 h-4 text-[#D4AF37]" />
                      Start Date
                    </span>
                    <span className="font-semibold">
                      {arrivalDate || (flexibleDates ? 'Flexible' : 'Not set')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-white/70">
                      <Users className="w-4 h-4 text-[#D4AF37]" />
                      Travelers
                    </span>
                    <span className="font-semibold">
                      {adults} Adult{adults > 1 ? 's' : ''}
                      {children > 0 ? `, ${children} Child${children > 1 ? 'ren' : ''}` : ''}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-white/70">
                      <Car className="w-4 h-4 text-[#D4AF37]" />
                      Vehicle
                    </span>
                    <span className="font-semibold">
                      {vehicle.includes('Land Cruiser') ? '4x4 Land Cruiser' : 'Safari Tour Van'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-white/70">
                      <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                      Lodge Tier
                    </span>
                    <span className="font-semibold">{lodgeTier}</span>
                  </div>
                  {activePackage && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-white/70">
                        <MapPin className="w-4 h-4 text-[#D4AF37]" />
                        Parks
                      </span>
                      <span className="font-semibold text-right">
                        {activePackage.parks.slice(0, 2).join(', ')}
                        {activePackage.parks.length > 2 ? ` +${activePackage.parks.length - 2}` : ''}
                      </span>
                    </div>
                  )}
                </div>

                {estimatedTotal ? (
                  <div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs uppercase tracking-wider text-white/75">
                        Estimated Total
                      </span>
                      <span
                        className="text-3xl font-bold text-[#F2D49B] tabular-nums"
                        style={{ fontFamily: 'var(--font-serif)' }}
                      >
                        {formatPrice(estimatedTotal.total)}
                      </span>
                    </div>
                    <p className="text-xs text-white/70 mt-1 tabular-nums">
                      Approx. {formatPrice(estimatedTotal.perAdult)} {currency} per adult · Group
                      savings applied automatically
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-[#F2D49B]">
                    Custom itemized USD quote sent within 24 hours.
                  </p>
                )}

                <div className="space-y-2 pt-2 text-xs text-white/80">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>Zero hidden park fees — 30% deposit only after confirmation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>Direct Nairobi local support 24/7 on WhatsApp</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
