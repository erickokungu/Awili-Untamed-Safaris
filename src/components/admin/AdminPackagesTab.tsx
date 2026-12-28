import { FormEvent, useMemo, useState } from 'react';
import {
  Copy,
  Edit3,
  MapPin,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import {
  IMAGES,
  ItineraryDay,
  KenyaDestinationId,
  SafariPackage,
} from '../../data/safaris';
import { SafeImage } from '../SafeImage';

interface AdminPackagesTabProps {
  onNotify: (msg: string) => void;
}

const REGION_OPTIONS: { value: KenyaDestinationId; label: string }[] = [
  { value: 'maasai-mara', label: 'Maasai Mara' },
  { value: 'amboseli', label: 'Amboseli & Tsavo' },
  { value: 'nairobi-rift', label: 'Nairobi & Rift Valley' },
  { value: 'samburu-coast', label: 'Samburu & Coast' },
];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function createEmptyPackage(): SafariPackage {
  const id = `awili-pkg-${Date.now().toString(36)}`;
  return {
    id,
    slug: '',
    title: '',
    country: 'Kenya',
    filterCountry: 'maasai-mara',
    duration: '3 Days',
    durationDays: 3,
    price: 890,
    category: 'Wildlife Safari',
    type: 'Mid-range',
    safariType: 'Private',
    accommodation: 'Safari Tented Camp / Lodge (Full Board)',
    parks: ['Maasai Mara National Reserve'],
    groupSize: '1 - 6 Guests (Private 4x4)',
    bestTime: 'Year-round (Peak Jul – Oct)',
    rating: 5.0,
    reviewCount: 12,
    shortDescription: '',
    description: '',
    highlights: ['Private 4x4 Land Cruiser with pop-up roof', 'All KWS park entry fees included'],
    includes: [
      'Private 4x4 Safari Land Cruiser',
      'Professional English-speaking naturalist guide',
      'Full-board lodge/camp accommodation',
      'All national park entrance fees',
    ],
    excludes: ['International flights', 'Kenya eTA visa', 'Personal tips & beverages'],
    image: IMAGES.maraCrossing,
    images: [IMAGES.maraCrossing, IMAGES.maraSunset],
    isFeatured: false,
    itinerary: [
      {
        day: 1,
        title: 'Nairobi to Safari Reserve',
        description: 'Morning pickup from your Nairobi hotel or JKIA, scenic drive to the park, and afternoon game drive.',
        meals: 'Lunch & Dinner',
        accommodation: 'Safari Tented Camp',
      },
    ],
  };
}

export function AdminPackagesTab({ onNotify }: AdminPackagesTabProps) {
  const { packages, savePackage, deletePackage, togglePackageFeatured, duplicatePackage } =
    useSiteData();

  const [search, setSearch] = useState('');
  const [regionFilter, setRegionFilter] = useState<'all' | KenyaDestinationId>('all');
  const [editingPkg, setEditingPkg] = useState<SafariPackage | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return packages.filter((pkg) => {
      if (regionFilter !== 'all' && pkg.filterCountry !== regionFilter) return false;
      if (!q) return true;
      return (
        pkg.title.toLowerCase().includes(q) ||
        pkg.category.toLowerCase().includes(q) ||
        pkg.parks.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [packages, search, regionFilter]);

  const openCreate = () => {
    setEditingPkg(createEmptyPackage());
    setIsCreating(true);
  };

  const openEdit = (pkg: SafariPackage) => {
    setEditingPkg(JSON.parse(JSON.stringify(pkg)) as SafariPackage);
    setIsCreating(false);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!editingPkg) return;
    const finalTitle = editingPkg.title.trim();
    if (!finalTitle) return;

    const finalSlug = editingPkg.slug.trim() || slugify(finalTitle);
    const cleanedImages = editingPkg.images.map((u) => u.trim()).filter(Boolean);
    const primaryImage = editingPkg.image.trim() || cleanedImages[0] || IMAGES.maraCrossing;
    const mergedImages = cleanedImages.includes(primaryImage)
      ? cleanedImages
      : [primaryImage, ...cleanedImages];

    savePackage({
      ...editingPkg,
      title: finalTitle,
      slug: finalSlug,
      image: primaryImage,
      images: mergedImages,
      parks: editingPkg.parks.map((p) => p.trim()).filter(Boolean),
      highlights: editingPkg.highlights.map((h) => h.trim()).filter(Boolean),
      includes: editingPkg.includes.map((i) => i.trim()).filter(Boolean),
      excludes: editingPkg.excludes.map((x) => x.trim()).filter(Boolean),
    });

    onNotify(isCreating ? `Created package "${finalTitle}"` : `Updated "${finalTitle}"`);
    setEditingPkg(null);
    setIsCreating(false);
  };

  const handleDelete = (pkg: SafariPackage) => {
    if (!window.confirm(`Delete "${pkg.title}"? This removes it from the storefront.`)) return;
    deletePackage(pkg.id);
    onNotify(`Deleted "${pkg.title}"`);
  };

  const updateItineraryDay = (index: number, patch: Partial<ItineraryDay>) => {
    if (!editingPkg) return;
    const next = editingPkg.itinerary.map((d, idx) => (idx === index ? { ...d, ...patch } : d));
    setEditingPkg({ ...editingPkg, itinerary: next });
  };

  const addItineraryDay = () => {
    if (!editingPkg) return;
    const nextDayNum = editingPkg.itinerary.length + 1;
    setEditingPkg({
      ...editingPkg,
      itinerary: [
        ...editingPkg.itinerary,
        {
          day: nextDayNum,
          title: `Day ${nextDayNum} Game Drives`,
          description: '',
          meals: 'Breakfast, Lunch & Dinner',
          accommodation: editingPkg.accommodation,
        },
      ],
    });
  };

  const removeItineraryDay = (index: number) => {
    if (!editingPkg) return;
    const next = editingPkg.itinerary
      .filter((_, idx) => idx !== index)
      .map((d, idx) => ({ ...d, day: idx + 1 }));
    setEditingPkg({ ...editingPkg, itinerary: next });
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 sm:p-5 rounded-2xl border border-black/8 shadow-xs">
        <div className="flex flex-col sm:flex-row gap-3 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#6B4E2A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search packages, parks, categories..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/10 text-sm text-[#2C3B1F] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            />
          </div>

          <select
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value as 'all' | KenyaDestinationId)}
            className="px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/10 text-sm font-semibold text-[#2C3B1F] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
          >
            <option value="all">All Kenya Regions ({packages.length})</option>
            {REGION_OPTIONS.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#2C3B1F] hover:bg-[#1E2A15] text-white text-sm font-bold shadow-xs transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>New Safari Package</span>
        </button>
      </div>

      {/* Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((pkg) => (
          <div
            key={pkg.id}
            className="bg-white rounded-2xl overflow-hidden border border-black/8 shadow-xs flex flex-col hover:shadow-md transition-shadow"
          >
            <div className="relative h-44 bg-[#182016]">
              <SafeImage
                src={pkg.image}
                alt={pkg.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20" />
              <div className="absolute top-3 left-3 flex items-center gap-1.5">
                <span className="px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-xs text-white text-[11px] font-bold">
                  {pkg.duration}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/90 text-[#2C3B1F] text-[11px] font-bold">
                  {pkg.type}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  togglePackageFeatured(pkg.id);
                  onNotify(
                    pkg.isFeatured
                      ? `Removed "${pkg.title}" from Featured`
                      : `Marked "${pkg.title}" as Featured`
                  );
                }}
                title={pkg.isFeatured ? 'Featured on homepage' : 'Mark as featured'}
                className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer ${
                  pkg.isFeatured
                    ? 'bg-[#D4AF37] text-[#182016]'
                    : 'bg-black/50 text-white/80 hover:bg-black/75'
                }`}
              >
                <Star className={`w-4 h-4 ${pkg.isFeatured ? 'fill-current' : ''}`} />
              </button>
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
                <span className="text-xs font-semibold text-[#F2D49B] inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {REGION_OPTIONS.find((r) => r.value === pkg.filterCountry)?.label ?? pkg.country}
                </span>
                <span className="text-lg font-extrabold tabular-nums">
                  ${pkg.price.toLocaleString()}
                  <span className="text-[11px] font-normal text-white/80"> /pp</span>
                </span>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <h3 className="font-bold text-[#2C3B1F] text-base leading-snug line-clamp-2">
                {pkg.title}
              </h3>
              <p className="text-xs text-[#6B4E2A] mt-1.5 line-clamp-2 flex-1">
                {pkg.shortDescription}
              </p>

              <div className="mt-3 pt-3 border-t border-black/6 flex items-center justify-between text-xs text-[#6B4E2A]">
                <span>{pkg.itinerary.length} itinerary days · {pkg.images.length} photos</span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEdit(pkg)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#2C3B1F] text-[#2C3B1F] hover:text-white font-semibold transition-colors cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      duplicatePackage(pkg.id);
                      onNotify(`Duplicated "${pkg.title}"`);
                    }}
                    title="Duplicate package"
                    className="p-1.5 rounded-lg text-[#6B4E2A] hover:bg-black/5 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(pkg)}
                    title="Delete package"
                    className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="bg-white rounded-2xl p-10 text-center border border-black/8 text-[#6B4E2A]">
          No safari packages match your search.
        </div>
      )}

      {/* Create / Edit Package Modal */}
      {editingPkg && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          onClick={() => setEditingPkg(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden shadow-2xl border border-black/10"
          >
            <div className="px-6 py-4 bg-[#182016] text-white flex items-center justify-between shrink-0">
              <div>
                <h2 className="text-lg font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                  {isCreating ? 'Create New Safari Package' : `Edit Package: ${editingPkg.title}`}
                </h2>
                <p className="text-xs text-white/70">
                  Changes publish immediately to the live storefront & booking engine.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingPkg(null)}
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="overflow-y-auto p-6 space-y-6">
              {/* Core Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#6B4E2A] mb-1">
                    Package Title *
                  </label>
                  <input
                    required
                    type="text"
                    value={editingPkg.title}
                    onChange={(e) =>
                      setEditingPkg({
                        ...editingPkg,
                        title: e.target.value,
                        slug: isCreating ? slugify(e.target.value) : editingPkg.slug,
                      })
                    }
                    placeholder="e.g. 4-Day Maasai Mara Great Migration Safari"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F] font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#6B4E2A] mb-1">
                    URL Slug
                  </label>
                  <input
                    type="text"
                    value={editingPkg.slug}
                    onChange={(e) => setEditingPkg({ ...editingPkg, slug: slugify(e.target.value) })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#6B4E2A] mb-1">
                    Kenya Region
                  </label>
                  <select
                    value={editingPkg.filterCountry}
                    onChange={(e) =>
                      setEditingPkg({
                        ...editingPkg,
                        filterCountry: e.target.value as KenyaDestinationId,
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F] font-semibold"
                  >
                    {REGION_OPTIONS.map((r) => (
                      <option key={r.value} value={r.value}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#6B4E2A] mb-1">
                    Starting Price (USD per person) *
                  </label>
                  <input
                    required
                    type="number"
                    min={50}
                    step={5}
                    value={editingPkg.price}
                    onChange={(e) =>
                      setEditingPkg({ ...editingPkg, price: Math.max(0, Number(e.target.value)) })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F] font-bold tabular-nums"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#6B4E2A] mb-1">
                      Duration Label
                    </label>
                    <input
                      type="text"
                      value={editingPkg.duration}
                      onChange={(e) => setEditingPkg({ ...editingPkg, duration: e.target.value })}
                      placeholder="3 Days"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#6B4E2A] mb-1">
                      Days (#)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={editingPkg.durationDays}
                      onChange={(e) =>
                        setEditingPkg({
                          ...editingPkg,
                          durationDays: Math.max(1, Number(e.target.value)),
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F] tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#6B4E2A] mb-1">
                    Lodge Tier
                  </label>
                  <select
                    value={editingPkg.type}
                    onChange={(e) =>
                      setEditingPkg({
                        ...editingPkg,
                        type: e.target.value as SafariPackage['type'],
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F] font-semibold"
                  >
                    <option value="Budget">Budget</option>
                    <option value="Mid-range">Mid-range</option>
                    <option value="Luxury">Luxury</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#6B4E2A] mb-1">
                    Category
                  </label>
                  <input
                    type="text"
                    value={editingPkg.category}
                    onChange={(e) => setEditingPkg({ ...editingPkg, category: e.target.value })}
                    placeholder="Wildlife Safari, Honeymoon, Bush & Beach..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#6B4E2A] mb-1">
                    Accommodation Summary
                  </label>
                  <input
                    type="text"
                    value={editingPkg.accommodation}
                    onChange={(e) =>
                      setEditingPkg({ ...editingPkg, accommodation: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#6B4E2A] mb-1">
                    Best Time to Visit
                  </label>
                  <input
                    type="text"
                    value={editingPkg.bestTime}
                    onChange={(e) => setEditingPkg({ ...editingPkg, bestTime: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                  />
                </div>

                <div className="sm:col-span-2 flex items-center gap-3 pt-1">
                  <input
                    id="pkg-featured-toggle"
                    type="checkbox"
                    checked={editingPkg.isFeatured}
                    onChange={(e) =>
                      setEditingPkg({ ...editingPkg, isFeatured: e.target.checked })
                    }
                    className="w-4 h-4 accent-[#D2691E]"
                  />
                  <label
                    htmlFor="pkg-featured-toggle"
                    className="text-sm font-semibold text-[#2C3B1F] cursor-pointer"
                  >
                    Feature this package on the Homepage
                  </label>
                </div>
              </div>

              {/* Cover Photo & Gallery */}
              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-black/8 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-[#9A430D]">
                  Photography
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-[1fr_140px] gap-4 items-center">
                  <div>
                    <label className="block text-xs font-semibold text-[#6B4E2A] mb-1">
                      Primary Cover Image URL (Cloudinary or HTTPS)
                    </label>
                    <input
                      type="url"
                      value={editingPkg.image}
                      onChange={(e) => setEditingPkg({ ...editingPkg, image: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-black/12 text-xs text-[#2C3B1F]"
                    />
                  </div>
                  <div className="h-24 rounded-xl overflow-hidden bg-[#182016] border border-black/10">
                    <SafeImage
                      src={editingPkg.image}
                      alt="Cover preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#6B4E2A] mb-1">
                    Gallery Image URLs (one URL per line)
                  </label>
                  <textarea
                    rows={3}
                    value={editingPkg.images.join('\n')}
                    onChange={(e) =>
                      setEditingPkg({ ...editingPkg, images: e.target.value.split('\n') })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-white border border-black/12 text-xs text-[#2C3B1F] font-mono"
                  />
                </div>
              </div>

              {/* Descriptions */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#6B4E2A] mb-1">
                    Short Card Summary *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={editingPkg.shortDescription}
                    onChange={(e) =>
                      setEditingPkg({ ...editingPkg, shortDescription: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#6B4E2A] mb-1">
                    Full Package Description
                  </label>
                  <textarea
                    rows={3}
                    value={editingPkg.description}
                    onChange={(e) => setEditingPkg({ ...editingPkg, description: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                  />
                </div>
              </div>

              {/* Highlights / Includes / Excludes */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#6B4E2A] mb-1">
                    Highlights (one per line)
                  </label>
                  <textarea
                    rows={4}
                    value={editingPkg.highlights.join('\n')}
                    onChange={(e) =>
                      setEditingPkg({ ...editingPkg, highlights: e.target.value.split('\n') })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-xs text-[#2C3B1F]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#6B4E2A] mb-1">
                    Includes (one per line)
                  </label>
                  <textarea
                    rows={4}
                    value={editingPkg.includes.join('\n')}
                    onChange={(e) =>
                      setEditingPkg({ ...editingPkg, includes: e.target.value.split('\n') })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-xs text-[#2C3B1F]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#6B4E2A] mb-1">
                    Excludes (one per line)
                  </label>
                  <textarea
                    rows={4}
                    value={editingPkg.excludes.join('\n')}
                    onChange={(e) =>
                      setEditingPkg({ ...editingPkg, excludes: e.target.value.split('\n') })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-xs text-[#2C3B1F]"
                  />
                </div>
              </div>

              {/* Day-by-Day Itinerary */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#9A430D]">
                    Day-by-Day Itinerary ({editingPkg.itinerary.length} Days)
                  </h3>
                  <button
                    type="button"
                    onClick={addItineraryDay}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#2C3B1F]/10 hover:bg-[#2C3B1F] text-[#2C3B1F] hover:text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Day
                  </button>
                </div>

                <div className="space-y-3">
                  {editingPkg.itinerary.map((day, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-[#FAF7F2] border border-black/8 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#9A430D]">
                          Day {day.day}
                        </span>
                        {editingPkg.itinerary.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeItineraryDay(idx)}
                            className="text-xs text-red-600 hover:underline cursor-pointer"
                          >
                            Remove Day
                          </button>
                        )}
                      </div>
                      <input
                        type="text"
                        value={day.title}
                        onChange={(e) => updateItineraryDay(idx, { title: e.target.value })}
                        placeholder="Day title"
                        className="w-full px-3 py-2 rounded-xl bg-white border border-black/10 text-sm font-semibold text-[#2C3B1F]"
                      />
                      <textarea
                        rows={2}
                        value={day.description}
                        onChange={(e) => updateItineraryDay(idx, { description: e.target.value })}
                        placeholder="Day activities & wildlife highlights..."
                        className="w-full px-3 py-2 rounded-xl bg-white border border-black/10 text-xs text-[#2C3B1F]"
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <input
                          type="text"
                          value={day.meals}
                          onChange={(e) => updateItineraryDay(idx, { meals: e.target.value })}
                          placeholder="Meals (e.g. Breakfast, Lunch & Dinner)"
                          className="px-3 py-1.5 rounded-lg bg-white border border-black/10 text-xs text-[#2C3B1F]"
                        />
                        <input
                          type="text"
                          value={day.accommodation}
                          onChange={(e) =>
                            updateItineraryDay(idx, { accommodation: e.target.value })
                          }
                          placeholder="Lodge / Camp"
                          className="px-3 py-1.5 rounded-lg bg-white border border-black/10 text-xs text-[#2C3B1F]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-black/8">
                <button
                  type="button"
                  onClick={() => setEditingPkg(null)}
                  className="px-5 py-2.5 rounded-xl border border-black/15 text-sm font-semibold text-[#2C3B1F] hover:bg-black/5 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#B85414] to-[#9A430D] hover:from-[#9A430D] hover:to-[#7F3609] text-white text-sm font-bold shadow-sm cursor-pointer"
                >
                  {isCreating ? 'Publish Package' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
