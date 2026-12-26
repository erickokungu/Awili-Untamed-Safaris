import { useMemo, useState } from 'react';
import { ArrowRight, Calendar, Compass, Minus, Plus, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { SAFARI_PACKAGES } from '../data/safaris';

export interface TripFinderSelection {
  packageId?: string;
  adults?: number;
  lodgeTier?: 'Budget' | 'Mid-range' | 'Luxury';
  arrivalDate?: string;
}

interface QuickTripFinderProps {
  onStartBooking: (prefill: TripFinderSelection) => void;
}

const DESTINATION_OPTIONS = [
  { label: 'Maasai Mara, Naivasha & Amboseli (6 Days)', packageId: 'awili-001' },
  { label: 'Nairobi National Park Day Safari (1 Day)', packageId: 'awili-nairobi-01' },
  { label: 'Amboseli & Tsavo Red Elephants (3 Days)', packageId: 'awili-004' },
  { label: 'Ol Pejeta Conservancy Rhino Sanctuary (2 Days)', packageId: 'awili-ol-pejeta' },
  { label: 'Watamu & Diani Mombasa Coast Holiday (4 Days)', packageId: 'awili-watamu-diani' },
  { label: 'Kenya Wildlife, Diani & Watamu Escape (13 Days)', packageId: 'awili-007' },
  { label: 'Samburu Wild Frontier & Leopards (4 Days)', packageId: 'awili-009' },
  { label: 'Maasai Mara & Amboseli Honeymoon (5 Days)', packageId: 'awili-honeymoon-01' },
  { label: 'Custom Kenya Safari Itinerary', packageId: 'custom' },
];

export function QuickTripFinder({ onStartBooking }: QuickTripFinderProps) {
  const todayStr = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }, []);

  const [packageId, setPackageId] = useState(SAFARI_PACKAGES[1]?.id || 'awili-001');
  const [arrivalDate, setArrivalDate] = useState('');
  const [adults, setAdults] = useState(1);
  const [lodgeTier, setLodgeTier] = useState<'Budget' | 'Mid-range' | 'Luxury'>('Mid-range');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStartBooking({
      packageId,
      adults,
      lodgeTier,
      arrivalDate: arrivalDate && arrivalDate >= todayStr ? arrivalDate : undefined,
    });
  };

  return (
    <section
      aria-label="Quick Kenya Safari Trip Finder"
      className="bg-white px-4 sm:px-6 py-10 sm:py-14 border-b border-black/8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center sm:text-left mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#9A430D]">
              Quick Safari Planner
            </div>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#2C3B1F] mt-0.5"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Build Your Custom Kenya Safari
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#6B4E2A]">
            Free quote · No deposit today · Nairobi specialist replies within 24 hrs
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          data-aos="fade-up"
          className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-[#2C3B1F]/12 shadow-[0_12px_36px_rgba(44,59,31,0.08)]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end">
            {/* Destination / Safari */}
            <div className="sm:col-span-2 lg:col-span-4 min-w-0">
              <label
                htmlFor="finder-destination"
                className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B4E2A] mb-1.5"
              >
                <Compass className="w-3.5 h-3.5 text-[#B85414] shrink-0" />
                <span>Kenya Safari / Destination</span>
              </label>
              <select
                id="finder-destination"
                value={packageId}
                onChange={(e) => setPackageId(e.target.value)}
                className="w-full px-3.5 py-3 rounded-xl bg-[#FAF7F2] border border-[#8B6F47]/30 text-[#2C3B1F] text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              >
                {DESTINATION_OPTIONS.map((opt) => (
                  <option key={opt.packageId} value={opt.packageId}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Exact Calendar Date Picker (min today) */}
            <div className="lg:col-span-3 min-w-0">
              <label
                htmlFor="finder-date"
                className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B4E2A] mb-1.5"
              >
                <Calendar className="w-3.5 h-3.5 text-[#B85414] shrink-0" />
                <span>Travel Date</span>
              </label>
              <input
                id="finder-date"
                type="date"
                min={todayStr}
                value={arrivalDate}
                onChange={(e) => setArrivalDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#8B6F47]/30 text-[#2C3B1F] text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#D4AF37] min-h-[46px]"
              />
            </div>

            {/* Travelers Quantity Stepper (default 1) */}
            <div className="lg:col-span-2 min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B4E2A] mb-1.5">
                <Users className="w-3.5 h-3.5 text-[#B85414] shrink-0" />
                <span>Travelers</span>
              </div>
              <div className="flex items-center justify-between px-2 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#8B6F47]/30 min-h-[46px]">
                <button
                  type="button"
                  onClick={() => setAdults((v) => Math.max(1, v - 1))}
                  aria-label="Decrease travelers"
                  className="w-8 h-8 rounded-lg bg-white border border-black/10 hover:border-[#2C3B1F] text-[#2C3B1F] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-sm font-bold text-[#2C3B1F] tabular-nums px-2">
                  {adults}
                </span>
                <button
                  type="button"
                  onClick={() => setAdults((v) => Math.min(20, v + 1))}
                  aria-label="Increase travelers"
                  className="w-8 h-8 rounded-lg bg-white border border-black/10 hover:border-[#2C3B1F] text-[#2C3B1F] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Comfort Style */}
            <div className="sm:col-span-1 lg:col-span-1 min-w-0">
              <label
                htmlFor="finder-style"
                className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B4E2A] mb-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#B85414] shrink-0" />
                <span>Style</span>
              </label>
              <select
                id="finder-style"
                value={lodgeTier}
                onChange={(e) => setLodgeTier(e.target.value as 'Budget' | 'Mid-range' | 'Luxury')}
                className="w-full px-2.5 py-3 rounded-xl bg-[#FAF7F2] border border-[#8B6F47]/30 text-[#2C3B1F] text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              >
                <option value="Budget">Budget</option>
                <option value="Mid-range">Mid</option>
                <option value="Luxury">Luxury</option>
              </select>
            </div>

            {/* CTA */}
            <div className="sm:col-span-2 lg:col-span-2">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#B85414] to-[#9A430D] hover:from-[#9A430D] hover:to-[#7F3609] shadow-[0_4px_16px_rgba(184,84,20,0.3)] transition-all whitespace-nowrap cursor-pointer min-h-[46px]"
              >
                <span>Build Safari</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* Friction-reducer micro-row */}
          <div className="mt-4 pt-3 border-t border-black/6 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 text-xs text-[#5C4426]">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-[#15803D]" />
                100% Customizable Itineraries
              </span>
              <span>Private 4x4 Pop-Top Land Cruisers</span>
              <span className="hidden md:inline">Licensed Kenya Safari Operator</span>
            </div>
            <span className="font-semibold text-[#2C3B1F]">
              Instant USD · KES · EUR estimates
            </span>
          </div>
        </form>
      </div>
    </section>
  );
}
