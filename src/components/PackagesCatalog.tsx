import { useMemo, useState } from 'react';
import { LayoutGrid, List, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { IMAGES, SafariPackage } from '../data/safaris';
import { CountryFilter } from './Navbar';
import { SafariPackageCard } from './SafariPackageCard';
import { SafeImage } from './SafeImage';

interface PackagesCatalogProps {
  packages: SafariPackage[];
  selectedCountry: CountryFilter;
  onChangeCountry: (country: CountryFilter) => void;
  onSelectPackage: (pkg: SafariPackage) => void;
  onBookPackage?: (pkg: SafariPackage) => void;
}

type SortOption = 'featured' | 'price-low' | 'price-high' | 'duration' | 'rating';
type ExperienceFilter = 'all' | 'balloon' | 'wildlife' | 'honeymoon' | 'beach';

export function PackagesCatalog({
  packages,
  selectedCountry,
  onChangeCountry,
  onSelectPackage,
  onBookPackage,
}: PackagesCatalogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState(6000);
  const [selectedExperience, setSelectedExperience] = useState<ExperienceFilter>('all');
  const [selectedType, setSelectedType] = useState<'all' | 'Luxury' | 'Mid-range' | 'Budget'>('all');
  const [selectedDuration, setSelectedDuration] = useState<'all' | 'short' | 'medium' | 'long'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = packages.filter((pkg) => {
      if (selectedCountry !== 'all' && pkg.filterCountry !== selectedCountry) {
        return false;
      }
      if (pkg.price > maxPrice) return false;
      if (selectedType !== 'all' && pkg.type !== selectedType) return false;
      if (
        selectedExperience === 'balloon' &&
        !pkg.category.includes('Balloon') &&
        !pkg.category.includes('Skyflight')
      )
        return false;
      if (
        selectedExperience === 'wildlife' &&
        !['Wildlife Safari', 'Multi-Park Safari', 'Birding & Wildlife'].includes(pkg.category)
      )
        return false;
      if (selectedExperience === 'honeymoon' && !pkg.category.includes('Honeymoon')) return false;
      if (selectedExperience === 'beach' && !pkg.category.includes('Beach')) return false;
      if (selectedDuration === 'short' && pkg.durationDays > 3) return false;
      if (selectedDuration === 'medium' && (pkg.durationDays < 4 || pkg.durationDays > 7))
        return false;
      if (selectedDuration === 'long' && pkg.durationDays < 8) return false;
      if (q) {
        const haystack = [
          pkg.title,
          pkg.country,
          pkg.category,
          pkg.shortDescription,
          ...pkg.parks,
          ...pkg.highlights,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'duration') return a.durationDays - b.durationDays;
      if (sortBy === 'rating') return b.rating - a.rating;
      return Number(b.isFeatured) - Number(a.isFeatured);
    });
  }, [
    packages,
    searchQuery,
    selectedCountry,
    maxPrice,
    selectedExperience,
    selectedType,
    selectedDuration,
    sortBy,
  ]);

  const countryCounts = useMemo(
    () => ({
      all: packages.length,
      'maasai-mara': packages.filter((p) => p.filterCountry === 'maasai-mara').length,
      amboseli: packages.filter((p) => p.filterCountry === 'amboseli').length,
      'nairobi-rift': packages.filter((p) => p.filterCountry === 'nairobi-rift').length,
      'samburu-coast': packages.filter((p) => p.filterCountry === 'samburu-coast').length,
    }),
    [packages]
  );

  const resetFilters = () => {
    setSearchQuery('');
    onChangeCountry('all');
    setMaxPrice(6000);
    setSelectedExperience('all');
    setSelectedType('all');
    setSelectedDuration('all');
    setSortBy('featured');
  };

  return (
    <div className="pt-[70px] bg-[#FAF7F2]">
      {/* Packages Hero */}
      <section className="relative min-h-[380px] md:min-h-[440px] flex items-center justify-center overflow-hidden bg-[#1b2516] px-6 py-20">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.maraSunset}
            sizes="100vw"
            alt="Safari landscapes across East Africa"
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(20,25,12,0.55) 0%, rgba(44,59,31,0.82) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div className="text-xs font-semibold tracking-[0.24em] uppercase text-[#F2D49B] mb-3">
            Curated Kenya Safari Journeys
          </div>
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4"
            style={{ fontFamily: 'var(--font-serif)', textShadow: '0 3px 16px rgba(0,0,0,0.4)' }}
          >
            Kenya Safari Packages
          </h1>
          <p className="text-base sm:text-xl text-white/85 max-w-2xl mx-auto">
            From Maasai Mara &amp; Amboseli to Nairobi National Park, Lake Nakuru, Samburu, and
            Diani Beach — choose your private Kenyan expedition.
          </p>
        </div>
      </section>

      {/* Kenya Destination Filter Tabs */}
      <section className="px-4 sm:px-6 py-12 bg-gradient-to-br from-[#F0E6D2]/60 to-[#F2EDE3] border-b border-black/6">
        <div data-aos="fade-up" className="max-w-6xl mx-auto text-center">
          <h2
            className="text-2xl sm:text-3xl font-bold text-[#2C3B1F] mb-2"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Choose Your Kenya Destination
          </h2>
          <p className="text-sm sm:text-base text-[#5C4426] mb-7">
            Filter private 4x4 journeys across Kenya&apos;s premier national parks &amp; reserves
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {(
              [
                { id: 'all', label: 'All Kenya Safaris' },
                { id: 'maasai-mara', label: 'Maasai Mara' },
                { id: 'amboseli', label: 'Amboseli & Tsavo' },
                { id: 'nairobi-rift', label: 'Nairobi & Rift Valley' },
                { id: 'samburu-coast', label: 'Samburu & Coast' },
              ] as const
            ).map((tab) => {
              const active = selectedCountry === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onChangeCountry(tab.id)}
                  className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    active
                      ? 'bg-[#2C3B1F] text-white shadow-md'
                      : 'bg-white text-[#5C4426] border border-[#8B6F47]/35 hover:bg-[#F0E6D2]'
                  }`}
                >
                  {tab.label} ({countryCounts[tab.id]})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Results & Sorting Bar */}
      <section className="px-4 sm:px-6 py-5 bg-white border-b border-black/8">
        <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <p className="text-sm text-[#6B4E2A] tabular-nums">
              <strong className="text-[#2C3B1F]">{filtered.length}</strong> safari{' '}
              {filtered.length === 1 ? 'package' : 'packages'} found
            </p>

            <div className="hidden sm:flex overflow-hidden border border-[#8B6F47]/25 rounded-lg">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`p-2 transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#2C3B1F] text-white'
                    : 'bg-white text-[#6B4E2A] hover:bg-[#FAF7F2]'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                className={`p-2 transition-colors cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-[#2C3B1F] text-white'
                    : 'bg-white text-[#6B4E2A] hover:bg-[#FAF7F2]'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#8B6F47]/30 text-sm font-medium text-[#2C3B1F] cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="pkg-sort" className="text-sm text-[#6B4E2A] whitespace-nowrap">
              Sort by:
            </label>
            <select
              id="pkg-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-3.5 py-2 text-sm bg-white border border-[#8B6F47]/30 rounded-lg text-[#2C3B1F] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="duration">Duration: Shortest First</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <section className="px-4 sm:px-6 py-14 md:py-16">
        <div className="max-w-[1360px] mx-auto flex flex-col lg:flex-row gap-8 lg:gap-10">
          {/* Sidebar Filters */}
          <aside
            className={`lg:w-72 xl:w-80 shrink-0 ${mobileFiltersOpen ? 'block' : 'hidden lg:block'}`}
          >
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-black/8 shadow-[0_6px_26px_rgba(44,59,31,0.05)] space-y-6 sticky top-24">
              <div className="flex items-center justify-between pb-3 border-b border-black/6">
                <h3
                  className="text-lg font-bold text-[#2C3B1F]"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Refine Search
                </h3>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#D2691E] hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Keyword Search */}
              <div>
                <label
                  htmlFor="pkg-search"
                  className="block text-sm font-semibold text-[#2C3B1F] mb-2"
                >
                  Search Safaris &amp; Parks
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-[#6B4E2A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="pkg-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="e.g. Mara, Amboseli, Nairobi, Rhino..."
                    className="w-full pl-9 pr-8 py-2.5 text-sm rounded-xl border border-[#8B6F47]/35 bg-[#FAF7F2] text-[#2C3B1F] placeholder-[#6B4E2A]/65 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B4E2A] hover:text-[#2C3B1F] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Experience Category Filter */}
              <div>
                <div className="text-sm font-semibold text-[#2C3B1F] mb-2.5">Experience</div>
                <div className="space-y-1.5">
                  {(
                    [
                      { id: 'all', label: 'All Experiences' },
                      { id: 'wildlife', label: 'Big Five & Wildlife' },
                      { id: 'balloon', label: 'Sunrise Skyflight' },
                      { id: 'honeymoon', label: 'Honeymoon & Luxury' },
                      { id: 'beach', label: 'Safari & Diani Beach' },
                    ] as const
                  ).map((exp) => (
                    <button
                      key={exp.id}
                      type="button"
                      onClick={() => setSelectedExperience(exp.id)}
                      className={`w-full text-left px-3.5 py-2 rounded-xl text-sm transition-colors cursor-pointer ${
                        selectedExperience === exp.id
                          ? 'bg-[#2C3B1F] text-white font-semibold'
                          : 'text-[#6B4E2A] hover:bg-[#FAF7F2]'
                      }`}
                    >
                      {exp.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div>
                <div className="flex items-center justify-between text-sm font-semibold text-[#2C3B1F] mb-2">
                  <span>Max Budget</span>
                  <span className="text-[#D2691E] tabular-nums">
                    ${maxPrice.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min={150}
                  max={6000}
                  step={50}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#D2691E] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-[#6B4E2A] tabular-nums mt-1">
                  <span>$150</span>
                  <span>$6,000+</span>
                </div>
              </div>

              {/* Tier Filter */}
              <div>
                <div className="text-sm font-semibold text-[#2C3B1F] mb-2.5">Safari Tier</div>
                <div className="space-y-1.5">
                  {(['all', 'Luxury', 'Mid-range', 'Budget'] as const).map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setSelectedType(tier)}
                      className={`w-full text-left px-3.5 py-2 rounded-xl text-sm transition-colors cursor-pointer ${
                        selectedType === tier
                          ? 'bg-[#2C3B1F] text-white font-semibold'
                          : 'text-[#6B4E2A] hover:bg-[#FAF7F2]'
                      }`}
                    >
                      {tier === 'all' ? 'All Tiers' : tier}
                    </button>
                  ))}
                </div>
              </div>

              {/* Duration Filter */}
              <div>
                <div className="text-sm font-semibold text-[#2C3B1F] mb-2.5">Duration</div>
                <div className="space-y-1.5">
                  {(
                    [
                      { id: 'all', label: 'Any Duration' },
                      { id: 'short', label: '1 – 3 Days' },
                      { id: 'medium', label: '4 – 7 Days' },
                      { id: 'long', label: '8+ Days' },
                    ] as const
                  ).map((dur) => (
                    <button
                      key={dur.id}
                      type="button"
                      onClick={() => setSelectedDuration(dur.id)}
                      className={`w-full text-left px-3.5 py-2 rounded-xl text-sm transition-colors cursor-pointer ${
                        selectedDuration === dur.id
                          ? 'bg-[#2C3B1F] text-white font-semibold'
                          : 'text-[#6B4E2A] hover:bg-[#FAF7F2]'
                      }`}
                    >
                      {dur.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Packages Grid / List */}
          <div className="flex-1 min-w-0">
            {filtered.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-black/6">
                <h3
                  className="text-xl font-bold text-[#2C3B1F] mb-2"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  No safaris match your current filters
                </h3>
                <p className="text-sm text-[#6B4E2A] mb-6">
                  Try widening your budget range or selecting all Kenya destinations.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-6 py-3 rounded-full bg-[#2C3B1F] text-white text-sm font-semibold hover:bg-[#3A4A2A] transition-colors cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8'
                    : 'space-y-6'
                }
              >
                {filtered.map((pkg, idx) => (
                  <div key={pkg.id} data-aos="fade-up" data-aos-delay={String((idx % 2) * 80)}>
                    <SafariPackageCard
                      pkg={pkg}
                      variant={viewMode}
                      onSelectPackage={onSelectPackage}
                      onBookPackage={onBookPackage}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

