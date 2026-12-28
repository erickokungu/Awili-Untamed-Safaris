import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Calendar, Clock } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { IMAGES, JournalArticle } from '../data/safaris';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './SocialIcons';

interface JournalPageProps {
  selectedArticle: JournalArticle | null;
  onSelectArticle: (article: JournalArticle | null) => void;
  onExplorePackages?: () => void;
  onContact?: () => void;
}

export function JournalPage({
  selectedArticle,
  onSelectArticle,
  onExplorePackages,
  onContact,
}: JournalPageProps) {
  const { articles } = useSiteData();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [selectedArticle]);

  if (selectedArticle) {
    const otherArticles = articles.filter((a) => a.id !== selectedArticle.id);

    return (
      <div className="pt-[70px] bg-[#FAF7F2] min-h-screen">
        {/* Full-Width Article Hero */}
        <section className="relative min-h-[380px] sm:min-h-[450px] flex items-end overflow-hidden bg-[#1b2516]">
          <div className="absolute inset-0">
            <SafeImage
              src={selectedArticle.image}
              sizes="100vw"
              alt={selectedArticle.title}
              loading="eager"
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(16,22,12,0.45) 0%, rgba(16,22,12,0.38) 40%, rgba(20,28,15,0.92) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 py-10 sm:py-14">
            <button
              type="button"
              onClick={() => onSelectArticle(null)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white text-sm font-semibold mb-6 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Safari Journal</span>
            </button>

            <div className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#F2D49B] mb-3">
              {selectedArticle.category}
            </div>

            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight max-w-4xl mb-5"
              style={{ fontFamily: 'var(--font-serif)', textShadow: '0 3px 16px rgba(0,0,0,0.45)' }}
            >
              {selectedArticle.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/90">
              <span className="inline-flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#D4AF37]" />
                <span>{selectedArticle.date}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#D4AF37]" />
                <span>{selectedArticle.readTime}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#D4AF37]" />
                <span>Awili Field Notes</span>
              </span>
            </div>
          </div>
        </section>

        {/* Full Article Content + Desktop Sidebar */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Main Article Body */}
            <article data-aos="fade-up" className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-black/8 shadow-[0_6px_26px_rgba(44,59,31,0.04)]">
              {/* AEO Quick Answer Callout */}
              <div className="mb-8 p-5 sm:p-6 rounded-2xl bg-[#FAF7F2] border-l-4 border-[#D4AF37]">
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A430D] mb-2">
                  Quick Answer
                </div>
                <p className="text-base sm:text-lg text-[#2C3B1F] font-medium leading-relaxed">
                  {selectedArticle.excerpt}
                </p>
              </div>

              <div className="space-y-6 text-[#3D2F1F] leading-[1.85] text-base sm:text-[17px]">
                {selectedArticle.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}

                {selectedArticle.sections.map((section) => (
                  <section key={section.heading} className="pt-4 space-y-4">
                    <h2
                      className="text-xl sm:text-2xl font-bold text-[#2C3B1F] leading-snug"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {section.heading}
                    </h2>
                    {section.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </section>
                ))}
              </div>

              {/* Visible FAQ Block (Matches FAQPage JSON-LD for AEO & Google AI Overviews) */}
              {selectedArticle.faqs.length > 0 && (
                <section
                  aria-label="Frequently Asked Questions"
                  className="mt-10 pt-8 border-t border-black/8"
                >
                  <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A430D] mb-2">
                    Frequently Asked Questions
                  </div>
                  <h2
                    className="text-xl sm:text-2xl font-bold text-[#2C3B1F] mb-5"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Quick Answers Before You Book
                  </h2>
                  <div className="space-y-4">
                    {selectedArticle.faqs.map((faq) => (
                      <div
                        key={faq.question}
                        className="p-5 rounded-2xl bg-[#FAF7F2] border border-black/8"
                      >
                        <h3 className="text-base font-bold text-[#2C3B1F] mb-2">
                          {faq.question}
                        </h3>
                        <p className="text-sm sm:text-[15px] text-[#5C4426] leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* SEO Topic Tags */}
              {selectedArticle.seoKeywords.length > 0 && (
                <div className="mt-9 pt-6 border-t border-black/8">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B4E2A] mb-3">
                    Topics Covered
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedArticle.seoKeywords.map((kw) => (
                      <span
                        key={kw}
                        className="px-3 py-1.5 rounded-full bg-[#FAF7F2] border border-black/8 text-xs font-medium text-[#5C4426]"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-10 pt-7 border-t border-black/8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onSelectArticle(null)}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#2C3B1F] hover:text-[#D2691E] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>All Safari Journal Articles</span>
                </button>

                {onExplorePackages && (
                  <button
                    type="button"
                    onClick={onExplorePackages}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#D2691E] to-[#B85A19] hover:shadow-md transition-all cursor-pointer"
                  >
                    <span>Explore Safari Packages</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </article>

            {/* Desktop Sticky Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              {/* Related / More Articles */}
              <div className="bg-white rounded-3xl p-6 border border-black/8 shadow-[0_6px_26px_rgba(44,59,31,0.04)]">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B85414] mb-1">
                  Continue Reading
                </div>
                <h2
                  className="text-lg font-bold text-[#2C3B1F] mb-4"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  More Field Guides
                </h2>

                <div className="space-y-4">
                  {otherArticles.map((article) => (
                    <button
                      key={article.id}
                      type="button"
                      onClick={() => onSelectArticle(article)}
                      className="group w-full flex items-start gap-3.5 text-left p-2.5 -mx-2.5 rounded-2xl hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                    >
                      <div className="w-20 h-16 rounded-xl overflow-hidden shrink-0">
                        <SafeImage
                          src={article.image}
                          alt={article.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#B85414] mb-0.5">
                          {article.category}
                        </div>
                        <div className="text-sm font-bold text-[#2C3B1F] group-hover:text-[#D2691E] transition-colors line-clamp-2 leading-snug">
                          {article.title}
                        </div>
                        <div className="text-xs text-[#6B4E2A] mt-1">{article.readTime}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Safari Consultation CTA Card */}
              <div className="bg-[#2C3B1F] text-white rounded-3xl p-6 sm:p-7 shadow-lg space-y-4">
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F2D49B]">
                  Tailored Kenya Safaris
                </div>
                <h3
                  className="text-xl font-bold text-white leading-snug"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Ready to experience this in person?
                </h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  Our local specialists in Nairobi design private 4x4 Kenya itineraries around
                  seasonal wildlife movements and your exact travel dates.
                </p>
                <div className="space-y-2.5 pt-1">
                  {onContact && (
                    <button
                      type="button"
                      onClick={onContact}
                      className="w-full py-3 px-5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#D2691E] to-[#D4AF37] hover:shadow-md transition-all cursor-pointer"
                    >
                      Book Your Kenya Safari
                    </button>
                  )}
                  <a
                    href={`https://wa.me/254722792069?text=${encodeURIComponent(
                      `Hi Awili Untamed Safaris, I just read "${selectedArticle.title}" and would love to plan a safari.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl font-bold text-sm text-white border border-white/25 hover:bg-white/10 transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="pt-[70px] bg-[#FAF7F2]">
      {/* Header */}
      <section className="relative min-h-[340px] flex items-center justify-center overflow-hidden bg-[#1b2516] px-6 py-20">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.leopardAcacia}
            sizes="100vw"
            alt="Leopard resting in an acacia tree at dusk"
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(20,25,12,0.58) 0%, rgba(44,59,31,0.86) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div className="text-xs font-semibold tracking-[0.24em] uppercase text-[#F2D49B] mb-3">
            Field Notes &amp; Travel Guides
          </div>
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Safari Journal
          </h1>
          <p className="text-base sm:text-xl text-white/85 max-w-2xl mx-auto">
            2027 Maasai Mara migration calendars, private Kenya safari budgets, 4x4 Land Cruiser
            guides, and honeymoon planning from our Nairobi team.
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="px-4 sm:px-6 py-16 md:py-24 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article, idx) => (
            <article
              key={article.id}
              data-aos="fade-up"
              data-aos-delay={String((idx % 3) * 80)}
              className="group bg-white rounded-3xl overflow-hidden border border-black/6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <button
                type="button"
                onClick={() => onSelectArticle(article)}
                className="flex flex-col flex-1 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <SafeImage
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1 w-full">
                  <div className="text-xs font-medium text-[#6B4E2A] mb-2">
                    {article.category} · {article.date} · {article.readTime}
                  </div>
                  <h2
                    className="text-xl font-bold text-[#2C3B1F] mb-3 leading-snug group-hover:text-[#B85414] transition-colors"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {article.title}
                  </h2>
                  <p className="text-sm text-[#5C4426] leading-relaxed mb-5 flex-1">
                    {article.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B85414]">
                    <span>Read Field Guide</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
