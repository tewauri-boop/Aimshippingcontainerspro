'use client';

import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Pause,
  Play,
  Star,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AUSTRALIAN_CUSTOMER_REVIEWS, CustomerReview } from '../data/reviews';
import { PageRoute } from '../types';

interface TrustpilotSummary {
  displayName: string;
  trustScore: number | null;
  stars: number | null;
  totalReviews: number;
}

interface TrustpilotApiResponse {
  configured: boolean;
  profileUrl: string | null;
  summary: TrustpilotSummary | null;
  reviews: CustomerReview[];
  error?: string;
}

interface TrustpilotReviewsSectionProps {
  onNavigate: (route: PageRoute) => void;
}

function getResponsiveCardsPerSlide(): number {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 768) return 2;
  return 1;
}

export function TrustpilotReviewsSection({ onNavigate }: TrustpilotReviewsSectionProps) {
  const [data, setData] = useState<TrustpilotApiResponse | null>(null);
  const [cardsPerSlide, setCardsPerSlide] = useState<number>(3);
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isPausedByHover, setIsPausedByHover] = useState<boolean>(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/trustpilot/reviews')
      .then((res) => res.json())
      .then((json: TrustpilotApiResponse) => {
        if (active) setData(json);
      })
      .catch(() => {
        if (active) {
          setData({ configured: false, profileUrl: null, summary: null, reviews: [] });
        }
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    setCardsPerSlide(getResponsiveCardsPerSlide());
    const handleResize = () => {
      setCardsPerSlide(getResponsiveCardsPerSlide());
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const hasLiveTrustpilot = Boolean(data?.configured && (data.reviews || []).length > 0);
  const reviews: CustomerReview[] = hasLiveTrustpilot
    ? data!.reviews
    : AUSTRALIAN_CUSTOMER_REVIEWS;

  const averageScore = hasLiveTrustpilot
    ? data?.summary?.trustScore
    : Number(
        (
          reviews.reduce((sum, item) => sum + item.stars, 0) / Math.max(1, reviews.length)
        ).toFixed(1)
      );

  const totalSlides = Math.max(1, Math.ceil(reviews.length / cardsPerSlide));
  const safeSlide = Math.min(currentSlide, totalSlides - 1);

  useEffect(() => {
    if (currentSlide >= totalSlides) {
      setCurrentSlide(0);
    }
  }, [currentSlide, totalSlides]);

  const goToNext = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (!isPlaying || isPausedByHover || totalSlides <= 1) return;
    const timer = window.setInterval(goToNext, 5500);
    return () => window.clearInterval(timer);
  }, [isPlaying, isPausedByHover, totalSlides, goToNext]);

  const startIndex = safeSlide * cardsPerSlide;
  const slideReviews = reviews.slice(startIndex, startIndex + cardsPerSlide);
  const rangeStart = reviews.length === 0 ? 0 : startIndex + 1;
  const rangeEnd = Math.min(startIndex + cardsPerSlide, reviews.length);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const deltaX = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) > 40) {
      if (deltaX < 0) goToNext();
      else goToPrev();
    }
  };

  const progressPercent = Math.round(((safeSlide + 1) / totalSlides) * 100);

  return (
    <section
      aria-label="Customer Reviews Slideshow"
      className="relative bg-[#0B0F17] text-white corrugated-surface border-y border-[#D4AF37]/30 overflow-hidden"
      onMouseEnter={() => setIsPausedByHover(true)}
      onMouseLeave={() => setIsPausedByHover(false)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,rgba(212,175,55,0.12),transparent_60%)]"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#F0D78C]">
              Verified Buyer Stories
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
              {hasLiveTrustpilot
                ? 'Verified Customer Reviews on Trustpilot'
                : 'Australian Customer Reviews'}
            </h2>
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
              {averageScore !== null && averageScore !== undefined && (
                <span className="font-mono font-semibold text-[#F0D78C]">
                  {hasLiveTrustpilot ? 'TrustScore' : 'Average Rating'} {averageScore.toFixed(1)} / 5
                </span>
              )}
              <span className="text-[#D4AF37]/60">·</span>
              <span>
                Showing {rangeStart}–{rangeEnd} of {reviews.length}{' '}
                {hasLiveTrustpilot ? 'live verified Trustpilot reviews' : 'customer reviews across Australia'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
            <div className="inline-flex items-center gap-1 bg-white/5 border border-[#D4AF37]/30 rounded-md p-1">
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous reviews slide"
                className="w-8 h-8 rounded flex items-center justify-center text-[#F0D78C] hover:bg-white/10 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause reviews slideshow' : 'Play reviews slideshow'}
                className="w-8 h-8 rounded flex items-center justify-center text-[#F0D78C] hover:bg-white/10 transition-colors"
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Next reviews slide"
                className="w-8 h-8 rounded flex items-center justify-center text-[#F0D78C] hover:bg-white/10 transition-colors"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="px-2 font-mono text-xs text-slate-300 tabular-nums">
                {safeSlide + 1} / {totalSlides}
              </span>
            </div>

            {hasLiveTrustpilot && data?.profileUrl && (
              <a
                href={data.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-4 text-xs sm:text-sm font-semibold text-[#F0D78C] border border-[#D4AF37]/40 hover:bg-white/10 rounded-md inline-flex items-center gap-2 whitespace-nowrap transition-colors"
              >
                <span>View Trustpilot Profile</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={() => onNavigate({ name: 'contact' })}
              className="btn-gold-shimmer h-10 px-4 text-xs sm:text-sm font-bold rounded-md whitespace-nowrap"
            >
              Request Delivery Quote
            </button>
          </div>
        </div>

        <div
          className="space-y-6"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {slideReviews.map((review) => (
              <article
                key={review.id}
                className="bg-[#121A26]/90 border border-white/10 hover:border-[#D4AF37]/50 rounded-xl p-6 flex flex-col justify-between gap-4 min-h-[230px] transition-colors shadow-lg"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-1"
                      aria-label={`${review.stars} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <span
                          key={idx}
                          className={`w-5 h-5 rounded-sm flex items-center justify-center ${
                            idx < review.stars
                              ? 'bg-emerald-500 text-[#0B0F17]'
                              : 'bg-white/10 text-slate-500'
                          }`}
                        >
                          <Star className="w-3 h-3 fill-current" aria-hidden="true" />
                        </span>
                      ))}
                    </div>
                    {review.isVerified && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{hasLiveTrustpilot ? 'Verified' : review.location || 'Verified Buyer'}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-extrabold text-base text-white">
                    {review.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{review.text}</p>
                  {review.productTag && (
                    <p className="text-xs font-mono text-[#F0D78C]">{review.productTag}</p>
                  )}
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                  <span className="font-bold text-slate-200">{review.authorName}</span>
                  {review.createdAt && (
                    <time dateTime={review.createdAt}>
                      {new Date(review.createdAt).toLocaleDateString('en-AU', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </time>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Slideshow progress bar & quick slide pagination */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <div className="flex-1 grid grid-cols-12 gap-1.5" role="group" aria-label="Review slideshow progress">
              {Array.from({ length: 12 }).map((_, segIdx) => {
                const segSlide = Math.min(
                  totalSlides - 1,
                  Math.floor((segIdx / 12) * totalSlides)
                );
                const isActiveSegment = (segIdx / 12) * 100 <= progressPercent;
                return (
                  <button
                    key={segIdx}
                    type="button"
                    onClick={() => setCurrentSlide(segSlide)}
                    aria-label={`Jump to review ${segSlide * cardsPerSlide + 1}`}
                    className={`h-1.5 rounded-full transition-colors ${
                      isActiveSegment ? 'bg-[#D4AF37]' : 'bg-white/15 hover:bg-white/30'
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              {[0, Math.floor(totalSlides * 0.25), Math.floor(totalSlides * 0.5), Math.floor(totalSlides * 0.75), totalSlides - 1]
                .filter((idx, pos, arr) => arr.indexOf(idx) === pos)
                .map((jumpIdx) => (
                  <button
                    key={jumpIdx}
                    type="button"
                    onClick={() => setCurrentSlide(jumpIdx)}
                    aria-label={`Jump to review slide ${jumpIdx + 1}`}
                    className={`px-2.5 py-1 text-xs font-mono rounded border transition-colors ${
                      safeSlide === jumpIdx
                        ? 'bg-[#D4AF37] text-[#0B0F17] border-[#D4AF37] font-bold'
                        : 'bg-white/5 text-slate-300 border-white/15 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    #{jumpIdx * cardsPerSlide + 1}
                  </button>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
