import { ChangeEvent, FormEvent, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Download,
  Edit3,
  Plus,
  RotateCcw,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { ADMIN_TOKEN_SESSION_KEY, useSiteData } from '../../context/SiteDataContext';
import { GoogleReview } from '../../data/googleReviews';
import { HeroSlide, IMAGES, JournalArticle } from '../../data/safaris';
import { SafeImage } from '../SafeImage';

interface NotifyProps {
  onNotify: (msg: string) => void;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/* ============================================================================
   1. HERO SLIDESHOW MANAGER
   ============================================================================ */
export function AdminHeroTab({ onNotify }: NotifyProps) {
  const { heroSlides, saveHeroSlide, deleteHeroSlide, moveHeroSlide } = useSiteData();
  const [editing, setEditing] = useState<HeroSlide | null>(null);
  const [isNew, setIsNew] = useState(false);

  const openNew = () => {
    setEditing({
      id: `slide-${Date.now().toString(36)}`,
      image: IMAGES.maraCrossing,
      alt: '',
      location: 'Maasai Mara, Kenya',
      objectPosition: 'object-center',
    });
    setIsNew(true);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.image.trim()) return;
    saveHeroSlide({
      ...editing,
      image: editing.image.trim(),
      alt: editing.alt.trim() || editing.location,
      location: editing.location.trim() || 'Kenya',
    });
    onNotify(isNew ? 'Added new hero slide' : 'Updated hero slide');
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between bg-white p-4 sm:p-5 rounded-2xl border border-black/8 shadow-xs">
        <div>
          <h3 className="font-bold text-[#2C3B1F]">Homepage Hero Slideshow ({heroSlides.length})</h3>
          <p className="text-xs text-[#6B4E2A]">
            Reorder or replace the full-screen Ken Burns hero photos on the homepage.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2C3B1F] hover:bg-[#1E2A15] text-white text-sm font-bold cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Slide</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {heroSlides.map((slide, idx) => (
          <div
            key={slide.id}
            className="bg-white rounded-2xl overflow-hidden border border-black/8 shadow-xs flex flex-col"
          >
            <div className="relative h-44 bg-[#182016]">
              <SafeImage src={slide.image} alt={slide.alt} className="w-full h-full object-cover" />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/65 text-white text-xs font-bold">
                Slide #{idx + 1}
              </div>
            </div>
            <div className="p-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="font-bold text-sm text-[#2C3B1F] truncate">{slide.location}</div>
                <div className="text-xs text-[#6B4E2A] truncate mt-0.5">{slide.alt}</div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveHeroSlide(slide.id, 'up')}
                  className="p-1.5 rounded-lg border border-black/10 text-[#2C3B1F] disabled:opacity-30 hover:bg-[#FAF7F2] cursor-pointer"
                  title="Move earlier"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={idx === heroSlides.length - 1}
                  onClick={() => moveHeroSlide(slide.id, 'down')}
                  className="p-1.5 rounded-lg border border-black/10 text-[#2C3B1F] disabled:opacity-30 hover:bg-[#FAF7F2] cursor-pointer"
                  title="Move later"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditing({ ...slide });
                    setIsNew(false);
                  }}
                  className="p-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#2C3B1F] text-[#2C3B1F] hover:text-white cursor-pointer"
                  title="Edit slide"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={heroSlides.length <= 1}
                  onClick={() => {
                    if (!window.confirm(`Remove slide "${slide.location}"?`)) return;
                    deleteHeroSlide(slide.id);
                    onNotify('Removed hero slide');
                  }}
                  className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 disabled:opacity-30 cursor-pointer"
                  title="Delete slide"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setEditing(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-black/10"
          >
            <div className="px-6 py-4 bg-[#182016] text-white flex items-center justify-between">
              <h2 className="text-base font-bold">{isNew ? 'Add Hero Slide' : 'Edit Hero Slide'}</h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="h-40 rounded-2xl overflow-hidden bg-[#182016]">
                <SafeImage
                  src={editing.image}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#6B4E2A] mb-1">
                  Desktop Image URL *
                </label>
                <input
                  required
                  type="url"
                  value={editing.image}
                  onChange={(e) => setEditing({ ...editing, image: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-xs text-[#2C3B1F]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#6B4E2A] mb-1">
                  Mobile Image URL (optional)
                </label>
                <input
                  type="text"
                  value={editing.mobileImage ?? ''}
                  onChange={(e) =>
                    setEditing({ ...editing, mobileImage: e.target.value || undefined })
                  }
                  placeholder="Optional portrait crop URL"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-xs text-[#2C3B1F]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#6B4E2A] mb-1">
                  Location Tag *
                </label>
                <input
                  required
                  type="text"
                  value={editing.location}
                  onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#6B4E2A] mb-1">
                  Alt Text (SEO & Accessibility) *
                </label>
                <input
                  required
                  type="text"
                  value={editing.alt}
                  onChange={(e) => setEditing({ ...editing, alt: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="px-4 py-2 rounded-xl border border-black/12 text-sm font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#2C3B1F] text-white text-sm font-bold cursor-pointer"
                >
                  Save Slide
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   2. SAFARI JOURNAL MANAGER
   ============================================================================ */
export function AdminJournalTab({ onNotify }: NotifyProps) {
  const { articles, saveArticle, deleteArticle } = useSiteData();
  const [editing, setEditing] = useState<JournalArticle | null>(null);
  const [isNew, setIsNew] = useState(false);

  const openNew = () => {
    setEditing({
      id: `article-${Date.now().toString(36)}`,
      slug: '',
      title: '',
      category: 'Kenya Safari Guide',
      readTime: '6 min read',
      date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      excerpt: '',
      metaDescription: '',
      seoKeywords: ['Kenya safari'],
      image: IMAGES.maraSunset,
      paragraphs: [''],
      sections: [{ heading: 'Planning Tips', paragraphs: [''] }],
      faqs: [],
    });
    setIsNew(true);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.title.trim()) return;
    const title = editing.title.trim();
    saveArticle({
      ...editing,
      title,
      slug: editing.slug.trim() || slugify(title),
      metaDescription: editing.metaDescription.trim() || editing.excerpt.trim(),
      paragraphs: editing.paragraphs.map((p) => p.trim()).filter(Boolean),
    });
    onNotify(isNew ? `Published "${title}"` : `Updated "${title}"`);
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between bg-white p-4 sm:p-5 rounded-2xl border border-black/8 shadow-xs">
        <div>
          <h3 className="font-bold text-[#2C3B1F]">Safari Journal & Field Guides ({articles.length})</h3>
          <p className="text-xs text-[#6B4E2A]">
            Publish SEO-rich Kenya travel guides and migration calendars.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2C3B1F] hover:bg-[#1E2A15] text-white text-sm font-bold cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New Article</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {articles.map((art) => (
          <div
            key={art.id}
            className="bg-white rounded-2xl overflow-hidden border border-black/8 shadow-xs flex flex-col"
          >
            <div className="h-40 bg-[#182016]">
              <SafeImage src={art.image} alt={art.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-4 flex-1 flex flex-col">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#9A430D]">
                {art.category} · {art.readTime}
              </div>
              <h4 className="font-bold text-[#2C3B1F] text-sm mt-1 line-clamp-2">{art.title}</h4>
              <p className="text-xs text-[#6B4E2A] mt-1.5 line-clamp-2 flex-1">{art.excerpt}</p>
              <div className="mt-3 pt-3 border-t border-black/6 flex items-center justify-between text-xs text-[#6B4E2A]">
                <span>{art.date}</span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(JSON.parse(JSON.stringify(art)) as JournalArticle);
                      setIsNew(false);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#2C3B1F] text-[#2C3B1F] hover:text-white font-semibold cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!window.confirm(`Delete article "${art.title}"?`)) return;
                      deleteArticle(art.id);
                      onNotify(`Deleted "${art.title}"`);
                    }}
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

      {editing && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setEditing(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-black/10"
          >
            <div className="px-6 py-4 bg-[#182016] text-white flex items-center justify-between shrink-0">
              <h2 className="text-base font-bold">
                {isNew ? 'Publish New Journal Guide' : 'Edit Journal Guide'}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Article Title *</label>
                <input
                  required
                  type="text"
                  value={editing.title}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      title: e.target.value,
                      slug: isNew ? slugify(e.target.value) : editing.slug,
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm font-semibold text-[#2C3B1F]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Category</label>
                  <input
                    type="text"
                    value={editing.category}
                    onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Read Time</label>
                  <input
                    type="text"
                    value={editing.readTime}
                    onChange={(e) => setEditing({ ...editing, readTime: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Publish Date</label>
                  <input
                    type="text"
                    value={editing.date}
                    onChange={(e) => setEditing({ ...editing, date: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Cover Image URL</label>
                <input
                  type="url"
                  value={editing.image}
                  onChange={(e) => setEditing({ ...editing, image: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-xs text-[#2C3B1F]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#6B4E2A] mb-1">
                  Quick Answer / Excerpt *
                </label>
                <textarea
                  required
                  rows={2}
                  value={editing.excerpt}
                  onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#6B4E2A] mb-1">
                  Intro Paragraphs (separate paragraphs with a blank line)
                </label>
                <textarea
                  rows={5}
                  value={editing.paragraphs.join('\n\n')}
                  onChange={(e) =>
                    setEditing({ ...editing, paragraphs: e.target.value.split(/\n\s*\n/) })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-black/8">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="px-4 py-2 rounded-xl border border-black/12 text-sm font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-[#2C3B1F] text-white text-sm font-bold cursor-pointer"
                >
                  Save Article
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   3. GOOGLE REVIEWS MANAGER
   ============================================================================ */
const AVATAR_COLORS = ['#2C3B1F', '#D2691E', '#1E88E5', '#2E7D32', '#7E57C2', '#D81B60', '#00695C'];

export function AdminReviewsTab({ onNotify }: NotifyProps) {
  const { reviews, saveReview, deleteReview } = useSiteData();
  const [editing, setEditing] = useState<GoogleReview | null>(null);
  const [isNew, setIsNew] = useState(false);

  const openNew = () => {
    setEditing({
      id: `grev-${Date.now().toString(36)}`,
      name: '',
      subtitle: 'Verified Guest',
      rating: 5,
      publishedAt: new Date().toISOString(),
      text: '',
      avatarInitial: 'G',
      avatarBg: AVATAR_COLORS[reviews.length % AVATAR_COLORS.length],
    });
    setIsNew(true);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.name.trim() || !editing.text.trim()) return;
    const name = editing.name.trim();
    saveReview({
      ...editing,
      name,
      avatarInitial: name.charAt(0).toUpperCase(),
    });
    onNotify(isNew ? `Added review from ${name}` : `Updated review from ${name}`);
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between bg-white p-4 sm:p-5 rounded-2xl border border-black/8 shadow-xs">
        <div>
          <h3 className="font-bold text-[#2C3B1F]">Verified Guest Reviews ({reviews.length})</h3>
          <p className="text-xs text-[#6B4E2A]">
            Manage the Google reviews showcased on your homepage.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2C3B1F] hover:bg-[#1E2A15] text-white text-sm font-bold cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Review</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="bg-white rounded-2xl p-5 border border-black/8 shadow-xs flex flex-col"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className="w-9 h-9 rounded-full text-white font-bold text-sm flex items-center justify-center shrink-0"
                  style={{ backgroundColor: rev.avatarBg }}
                >
                  {rev.avatarInitial}
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-sm text-[#2C3B1F] truncate">{rev.name}</div>
                  <div className="text-[11px] text-[#6B4E2A] truncate">{rev.subtitle}</div>
                </div>
              </div>
              <div className="flex items-center gap-0.5 text-[#FBBC05] shrink-0">
                {Array.from({ length: rev.rating }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
            </div>

            <p className="text-xs text-[#3D2F1F] leading-relaxed line-clamp-4 flex-1 whitespace-pre-line">
              {rev.text}
            </p>

            <div className="mt-4 pt-3 border-t border-black/6 flex items-center justify-between text-xs text-[#6B4E2A]">
              <span>{new Date(rev.publishedAt).toLocaleDateString()}</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setEditing({ ...rev });
                    setIsNew(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#FAF7F2] hover:bg-[#2C3B1F] text-[#2C3B1F] hover:text-white font-semibold cursor-pointer"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!window.confirm(`Delete review by ${rev.name}?`)) return;
                    deleteReview(rev.id);
                    onNotify(`Deleted review by ${rev.name}`);
                  }}
                  className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setEditing(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-black/10"
          >
            <div className="px-6 py-4 bg-[#182016] text-white flex items-center justify-between">
              <h2 className="text-base font-bold">{isNew ? 'Add Guest Review' : 'Edit Review'}</h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Guest Name *</label>
                  <input
                    required
                    type="text"
                    value={editing.name}
                    onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Rating (1-5)</label>
                  <select
                    value={editing.rating}
                    onChange={(e) => setEditing({ ...editing, rating: Number(e.target.value) })}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm font-bold text-[#2C3B1F]"
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Stars
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Subtitle</label>
                <input
                  type="text"
                  value={editing.subtitle}
                  onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })}
                  placeholder="Verified Guest / Local Guide"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#6B4E2A] mb-1">Review Text *</label>
                <textarea
                  required
                  rows={4}
                  value={editing.text}
                  onChange={(e) => setEditing({ ...editing, text: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="px-4 py-2 rounded-xl border border-black/12 text-sm font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#2C3B1F] text-white text-sm font-bold cursor-pointer"
                >
                  Save Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   4. SETTINGS, CURRENCY RATES & JSON BACKUP
   ============================================================================ */
export function AdminSettingsTab({ onNotify }: NotifyProps) {
  const {
    settings,
    resendConfigured,
    updateSettings,
    exportBackupJson,
    importBackupJson,
    resetToDefaults,
  } = useSiteData();

  const [form, setForm] = useState(settings);
  const [currentUsername, setCurrentUsername] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [credBusy, setCredBusy] = useState(false);
  const [credError, setCredError] = useState('');

  const handleUpdateCredentials = async (e: FormEvent) => {
    e.preventDefault();
    setCredError('');
    setCredBusy(true);
    try {
      const token = window.sessionStorage.getItem(ADMIN_TOKEN_SESSION_KEY) || '';
      const res = await fetch('/api/admin/credentials', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-token': token,
        },
        body: JSON.stringify({
          currentUsername: currentUsername.trim(),
          currentPassword,
          newUsername: newUsername.trim(),
          newPassword,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        token?: string;
        error?: string;
      };
      if (!res.ok || !json.ok || !json.token) {
        setCredError(json.error || 'Could not update credentials.');
        return;
      }
      window.sessionStorage.setItem(ADMIN_TOKEN_SESSION_KEY, json.token);
      setCurrentUsername('');
      setCurrentPassword('');
      setNewUsername('');
      setNewPassword('');
      onNotify('Admin username & password updated live');
    } catch {
      setCredError('Network error while updating credentials.');
    } finally {
      setCredBusy(false);
    }
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    updateSettings(form);
    onNotify('Saved site settings & live currency rates');
  };

  const handleExport = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `awili-safaris-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Downloaded full JSON backup');
  };

  const handleImport = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = importBackupJson(String(reader.result ?? ''));
      if (result.ok) {
        onNotify('Restored data from JSON backup');
      } else {
        onNotify(`Import failed: ${result.error}`);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleSave}
        className="lg:col-span-7 bg-white rounded-2xl p-6 border border-black/8 shadow-xs space-y-5"
      >
        <div>
          <h3 className="font-bold text-lg text-[#2C3B1F]">Business & Currency Settings</h3>
          <p className="text-xs text-[#6B4E2A]">
            Updates live WhatsApp routing, currency switcher rates, and admin security email.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#6B4E2A] mb-1">
              WhatsApp Number (digits only)
            </label>
            <input
              type="text"
              value={form.whatsappNumber}
              onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F] tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#6B4E2A] mb-1">
              Contact Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#6B4E2A] mb-1">
              Exchange Rate: 1 USD → KES
            </label>
            <input
              type="number"
              step="0.5"
              min={50}
              value={form.kesRateFromUsd}
              onChange={(e) => setForm({ ...form, kesRateFromUsd: Number(e.target.value) })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm font-bold text-[#2C3B1F] tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#6B4E2A] mb-1">
              Exchange Rate: 1 USD → EUR
            </label>
            <input
              type="number"
              step="0.01"
              min={0.5}
              value={form.eurRateFromUsd}
              onChange={(e) => setForm({ ...form, eurRateFromUsd: Number(e.target.value) })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm font-bold text-[#2C3B1F] tabular-nums"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-[#6B4E2A] mb-1">
              Nairobi Office Address
            </label>
            <input
              type="text"
              value={form.officeAddress}
              onChange={(e) => setForm({ ...form, officeAddress: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm text-[#2C3B1F]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-[#6B4E2A] mb-1">
              Default Invoice Payment Instructions (M-Pesa Paybill / Bank Account)
            </label>
            <textarea
              rows={3}
              value={form.paymentInstructions ?? ''}
              onChange={(e) => setForm({ ...form, paymentInstructions: e.target.value })}
              placeholder="e.g. M-Pesa Paybill: 123456 · Account: AWILI | Equity Bank USD Account: ..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/12 text-xs text-[#2C3B1F]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-[#6B4E2A] mb-1">
              Admin Booking &amp; Inquiry Alert Email
            </label>
            <input
              type="email"
              value={form.adminEmail}
              onChange={(e) => setForm({ ...form, adminEmail: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-black/12 text-sm font-semibold text-[#2C3B1F]"
            />
            <div className="mt-2 text-xs">
              Resend Automated Emails (Reply-To <code>awiliuntamedsafaris@gmail.com</code>):{' '}
              {resendConfigured ? (
                <span className="font-bold text-emerald-700">Connected &amp; Active</span>
              ) : (
                <span className="font-bold text-amber-800">
                  Add RESEND_API_KEY to .env.local (local) or Vercel Env Vars (production)
                </span>
              )}
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#B85414] to-[#9A430D] hover:from-[#9A430D] hover:to-[#7F3609] text-white text-sm font-bold shadow-xs cursor-pointer"
        >
          Save Settings
        </button>
      </form>

      {/* Right Column: Live Credentials + Backup & Sync */}
      <div className="lg:col-span-5 space-y-6">
        <form
          onSubmit={handleUpdateCredentials}
          className="bg-white rounded-2xl p-6 border border-black/8 shadow-xs space-y-3.5"
        >
          <div>
            <h3 className="font-bold text-lg text-[#2C3B1F]">Change Admin Login</h3>
            <p className="text-xs text-[#6B4E2A] mt-0.5">
              Update your `/awili-admin` username &amp; password live. Stored securely hashed in
              your external database.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              required
              value={currentUsername}
              onChange={(e) => setCurrentUsername(e.target.value)}
              placeholder="Current username"
              className="px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-xs text-[#2C3B1F]"
            />
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Current password"
              className="px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-xs text-[#2C3B1F]"
            />
            <input
              type="text"
              required
              minLength={3}
              value={newUsername}
              onChange={(e) => setNewUsername(e.target.value)}
              placeholder="New username"
              className="px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-xs text-[#2C3B1F]"
            />
            <input
              type="password"
              required
              minLength={8}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New password (8+ chars)"
              className="px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/12 text-xs text-[#2C3B1F]"
            />
          </div>
          {credError && <p className="text-xs text-red-600 font-semibold">{credError}</p>}
          <button
            type="submit"
            disabled={credBusy}
            className="w-full py-2.5 rounded-xl bg-[#2C3B1F] hover:bg-[#1E2A15] disabled:opacity-60 text-white text-xs font-bold cursor-pointer"
          >
            {credBusy ? 'Updating...' : 'Update Username & Password'}
          </button>
        </form>

        {/* Backup & Reset Card */}
        <div className="bg-white rounded-2xl p-6 border border-black/8 shadow-xs space-y-4">
        <div>
          <h3 className="font-bold text-lg text-[#2C3B1F]">Backup & Sync</h3>
          <p className="text-xs text-[#6B4E2A] mt-0.5">
            All admin edits save instantly to your browser storage on localhost and sync across open
            tabs. Export a JSON snapshot anytime before going live.
          </p>
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={handleExport}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#2C3B1F] hover:bg-[#1E2A15] text-white text-sm font-bold cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export Full Site JSON Backup</span>
          </button>

          <label className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#FAF7F2] hover:bg-[#F0E6D2] border border-black/12 text-[#2C3B1F] text-sm font-bold cursor-pointer">
            <Upload className="w-4 h-4" />
            <span>Import JSON Backup</span>
            <input type="file" accept="application/json" onChange={handleImport} className="hidden" />
          </label>

          <button
            type="button"
            onClick={() => {
              if (
                !window.confirm(
                  'Reset all packages, hero slides, journal articles, reviews, leads, and settings back to factory defaults?'
                )
              ) {
                return;
              }
              resetToDefaults();
              onNotify('Reset all admin data to factory defaults');
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-red-200 text-red-700 hover:bg-red-50 text-sm font-bold cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset to Factory Defaults</span>
          </button>
        </div>
        </div>
      </div>
    </div>
  );
}
