import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Star, X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import {
  formatGoogleRelativeTime,
  GOOGLE_BUSINESS_PROFILE,
  GoogleReview,
} from '../data/googleReviews';

function GoogleWordmark({ className = 'h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 272 92"
      className={className}
      role="img"
      aria-label="Google"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="#4285F4"
        d="M115.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18C71.25 34.32 81.24 25 93.5 25s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44S80.99 39.2 80.99 47.18c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z"
      />
      <path
        fill="#EA4335"
        d="M163.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18c0-12.85 9.99-22.18 22.25-22.18s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44s-12.51 5.46-12.51 13.44c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z"
      />
      <path
        fill="#FBBC05"
        d="M209.75 26.34v39.82c0 16.38-9.66 23.07-21.08 23.07-10.75 0-17.22-7.19-19.66-13.07l8.48-3.53c1.51 3.61 5.21 7.87 11.17 7.87 7.31 0 11.84-4.51 11.84-13v-3.19h-.34c-2.18 2.69-6.38 5.04-11.68 5.04-11.09 0-21.25-9.66-21.25-22.09 0-12.52 10.16-22.26 21.25-22.26 5.29 0 9.49 2.35 11.68 4.96h.34v-3.61h9.25zm-8.56 20.92c0-7.81-5.21-13.52-11.84-13.52-6.72 0-12.35 5.71-12.35 13.52 0 7.73 5.63 13.36 12.35 13.36 6.63 0 11.84-5.63 11.84-13.36z"
      />
      <path fill="#4285F4" d="M225 3v65h-9.5V3h9.5z" />
      <path
        fill="#34A853"
        d="M262.02 54.48l7.56 5.04c-2.44 3.61-8.32 9.83-18.48 9.83-12.6 0-22.01-9.74-22.01-22.18 0-13.19 9.49-22.18 20.92-22.18 11.51 0 17.14 9.16 18.98 14.11l1.01 2.52-29.65 12.28c2.27 4.45 5.8 6.72 10.75 6.72 4.96 0 8.4-2.44 10.92-6.14zm-23.27-7.98l19.82-8.23c-1.09-2.77-4.37-4.7-8.23-4.7-4.95 0-11.84 4.37-11.59 12.93z"
      />
      <path
        fill="#EA4335"
        d="M35.29 41.41V32H67c.31 1.64.47 3.58.47 5.68 0 7.06-1.93 15.79-8.15 22.01-6.05 6.3-13.78 9.66-24.02 9.66C16.32 69.35.36 53.89.36 34.91.36 15.93 16.32.47 35.3.47c10.5 0 17.98 4.12 23.6 9.49l-6.64 6.64c-4.03-3.78-9.49-6.72-16.97-6.72-13.86 0-24.7 11.17-24.7 25.03 0 13.86 10.84 25.03 24.7 25.03 8.99 0 14.11-3.61 17.39-6.89 2.66-2.66 4.41-6.46 5.1-11.65l-22.49.01z"
      />
    </svg>
  );
}

function GoogleGIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

function VerifiedBadge({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Verified Google review">
      <circle cx="12" cy="12" r="10" fill="#1A73E8" />
      <path
        d="M9.5 12.3l1.7 1.7 3.8-4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ReviewerAvatar({ review }: { review: GoogleReview }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (review.avatarUrl && !imgFailed) {
    return (
      <img
        src={review.avatarUrl}
        alt={review.name}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className="w-10 h-10 rounded-full object-cover shrink-0 border border-black/8"
      />
    );
  }

  return (
    <div
      className="w-10 h-10 rounded-full text-white font-bold text-sm flex items-center justify-center shrink-0 select-none"
      style={{ backgroundColor: review.avatarBg }}
      aria-hidden="true"
    >
      {review.avatarInitial}
    </div>
  );
}

export function GoogleReviewsSection() {
  const { reviews } = useSiteData();
  const [perPage, setPerPage] = useState(4);
  const [pageIndex, setPageIndex] = useState(0);
  const [activeModalReview, setActiveModalReview] = useState<GoogleReview | null>(null);

  useEffect(() => {
    const updatePerPage = () => {
      if (window.innerWidth < 640) setPerPage(1);
      else if (window.innerWidth < 1024) setPerPage(2);
      else if (window.innerWidth < 1280) setPerPage(3);
      else setPerPage(4);
    };
    updatePerPage();
    window.addEventListener('resize', updatePerPage);
    return () => window.removeEventListener('resize', updatePerPage);
  }, []);

  const totalPages = Math.max(1, Math.ceil(reviews.length / perPage));

  useEffect(() => {
    if (pageIndex >= totalPages) {
      setPageIndex(0);
    }
  }, [pageIndex, totalPages]);

  useEffect(() => {
    if (!activeModalReview) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModalReview(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activeModalReview]);

  const goPrev = () => setPageIndex((prev) => (prev - 1 + totalPages) % totalPages);
  const goNext = () => setPageIndex((prev) => (prev + 1) % totalPages);

  const visibleReviews = reviews.slice(
    pageIndex * perPage,
    pageIndex * perPage + perPage
  );

  return (
    <section
      id="reviews"
      aria-label="Verified Google Reviews"
      className="px-4 sm:px-6 py-16 md:py-24 bg-[#FAF7F2]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Centered Google Rating Summary Header (Ephraim Creations style) */}
        <div data-aos="fade-up" className="text-center mb-12">
          <div
            className="text-xl sm:text-2xl font-extrabold tracking-[0.12em] uppercase text-[#182016] mb-2"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            EXCELLENT
          </div>
          <div
            className="flex items-center justify-center gap-1 mb-2"
            aria-label={`${GOOGLE_BUSINESS_PROFILE.rating.toFixed(1)} out of 5 stars`}
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="w-6 h-6 fill-[#F5B82E] text-[#F5B82E]"
              />
            ))}
          </div>
          <p className="text-sm text-[#4B5563] mb-3">
            Based on <strong className="text-[#182016]">{GOOGLE_BUSINESS_PROFILE.totalReviews} reviews</strong>
          </p>
          <div className="flex justify-center">
            <GoogleWordmark className="h-7 sm:h-8" />
          </div>
        </div>

        {/* Carousel Track with Left / Right Arrows */}
        <div data-aos="fade-up" data-aos-delay="100" className="relative px-2 sm:px-6">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous Google reviews"
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-black/10 shadow-[0_4px_16px_rgba(0,0,0,0.12)] hover:bg-[#FAF7F2] text-[#2C3B1F] flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next Google reviews"
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-black/10 shadow-[0_4px_16px_rgba(0,0,0,0.12)] hover:bg-[#FAF7F2] text-[#2C3B1F] flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {visibleReviews.map((review) => {
              const isLong = review.text.length > 135 || review.text.includes('\n');
              const relativeTime = formatGoogleRelativeTime(review.publishedAt);

              return (
                <article
                  key={review.id}
                  onClick={() => setActiveModalReview(review)}
                  className="group bg-white rounded-2xl p-6 border border-black/8 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.09)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between min-h-[250px] cursor-pointer"
                >
                  <div>
                    {/* Reviewer Row */}
                    <div className="flex items-start justify-between gap-3 mb-3.5">
                      <div className="flex items-center gap-3 min-w-0">
                        <ReviewerAvatar review={review} />
                        <div className="min-w-0">
                          <div className="font-bold text-[#182016] text-sm truncate">
                            {review.name}
                          </div>
                          <div className="text-xs text-[#6B7280]">{relativeTime}</div>
                        </div>
                      </div>
                      <GoogleGIcon className="w-5 h-5 shrink-0 mt-0.5" />
                    </div>

                    {/* Stars + Verified Checkmark */}
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center gap-0.5" aria-label={`${review.rating} stars`}>
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="w-4 h-4 fill-[#F5B82E] text-[#F5B82E]"
                          />
                        ))}
                      </div>
                      <VerifiedBadge className="w-4 h-4" />
                    </div>

                    {/* Review Excerpt */}
                    <p className="text-[14px] text-[#374151] leading-relaxed line-clamp-4 whitespace-pre-line">
                      {review.text}
                    </p>
                  </div>

                  {/* Read More / View Full Review */}
                  <div className="mt-4 pt-2 flex items-center justify-between">
                    {isLong ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveModalReview(review);
                        }}
                        className="text-xs font-semibold text-[#6B7280] hover:text-[#2C3B1F] transition-colors cursor-pointer"
                      >
                        Read more
                      </button>
                    ) : (
                      <span className="text-[11px] text-[#9CA3AF]">Verified on Google</span>
                    )}

                    {review.tags && review.tags.length > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-[#FAF7F2] border border-black/6 text-[10px] font-semibold text-[#5C4426]">
                        {review.tags[0]}
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Pagination Dots + View All Button */}
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Review pages">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const active = idx === pageIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show review group ${idx + 1} of ${totalPages}`}
                  onClick={() => setPageIndex(idx)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    active
                      ? 'w-7 bg-[#2C3B1F]'
                      : 'w-2.5 bg-[#D1D5DB] hover:bg-[#9CA3AF]'
                  }`}
                />
              );
            })}
          </div>

          <a
            href={GOOGLE_BUSINESS_PROFILE.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-black/12 text-xs sm:text-sm font-bold text-[#182016] hover:border-[#2C3B1F] hover:bg-[#FAF7F2] shadow-xs transition-all"
          >
            <span>View All {GOOGLE_BUSINESS_PROFILE.totalReviews} Google Reviews</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#6B7280]" />
          </a>
        </div>
      </div>

      {/* Full Review Modal */}
      {activeModalReview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Google review by ${activeModalReview.name}`}
          onClick={() => setActiveModalReview(null)}
          className="fixed inset-0 z-[70] bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-black/8 relative max-h-[88vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={() => setActiveModalReview(null)}
              aria-label="Close review"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#FAF7F2] hover:bg-black/10 text-[#2C3B1F] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3.5 mb-4 pr-10">
              <ReviewerAvatar review={activeModalReview} />
              <div>
                <div className="font-bold text-[#182016] text-base">{activeModalReview.name}</div>
                <div className="text-xs text-[#6B7280]">
                  {activeModalReview.subtitle} ·{' '}
                  {formatGoogleRelativeTime(activeModalReview.publishedAt)}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: activeModalReview.rating }).map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-[#F5B82E] text-[#F5B82E]" />
                ))}
              </div>
              <VerifiedBadge className="w-4 h-4" />
              <span className="text-xs font-medium text-[#6B7280]">Verified Google Review</span>
            </div>

            {activeModalReview.tags && activeModalReview.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {activeModalReview.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-black/8 text-xs font-semibold text-[#5C4426]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <p className="text-[15px] text-[#374151] leading-relaxed whitespace-pre-line mb-6">
              {activeModalReview.text}
            </p>

            <div className="pt-4 border-t border-black/8 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                <GoogleGIcon className="w-4 h-4" />
                <span>Posted on Google Business Profile</span>
              </div>
              <a
                href={GOOGLE_BUSINESS_PROFILE.reviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2C3B1F] hover:text-[#D2691E] transition-colors"
              >
                <span>Open on Google</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
