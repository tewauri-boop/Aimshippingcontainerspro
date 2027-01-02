'use client';

import {
  CheckCircle2,
  Mail,
  MessageCircle,
  Search,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { BUSINESS_INFO } from '../data/catalog';
import { AUSTRALIAN_CUSTOMER_REVIEWS } from '../data/reviews';
import { PageRoute } from '../types';
import { buildMailtoUrl, buildWhatsAppUrl } from '../utils/orders';
import { TrustpilotReviewsSection } from './TrustpilotReviewsSection';

interface ReviewsViewProps {
  onNavigate: (route: PageRoute) => void;
}

const REVIEWS_PER_PAGE = 12;

export function ReviewsView({ onNavigate }: ReviewsViewProps) {
  const [starFilter, setStarFilter] = useState<number | 'all'>('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const stats = useMemo(() => {
    const total = AUSTRALIAN_CUSTOMER_REVIEWS.length;
    const sum = AUSTRALIAN_CUSTOMER_REVIEWS.reduce((acc, r) => acc + r.stars, 0);
    const avg = total > 0 ? sum / total : 5;
    const breakdown = [5, 4, 3, 2, 1].map((star) => {
      const count = AUSTRALIAN_CUSTOMER_REVIEWS.filter((r) => r.stars === star).length;
      return {
        star,
        count,
        percent: total > 0 ? Math.round((count / total) * 100) : 0,
      };
    });
    const verifiedCount = AUSTRALIAN_CUSTOMER_REVIEWS.filter((r) => r.isVerified).length;
    return { total, avg, breakdown, verifiedCount };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return AUSTRALIAN_CUSTOMER_REVIEWS.filter((r) => {
      if (starFilter !== 'all' && r.stars !== starFilter) return false;
      if (q) {
        const hay = `${r.title} ${r.text} ${r.authorName} ${r.location || ''} ${r.productTag || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [starFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / REVIEWS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (safePage - 1) * REVIEWS_PER_PAGE,
    safePage * REVIEWS_PER_PAGE
  );

  const handleStarFilter = (next: number | 'all') => {
    setStarFilter(next);
    setPage(1);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header & Rating Summary */}
      <section className="bg-[#0f172a] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#ea580c]">
                Verified Australian Buyer Feedback
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
                Customer Reviews
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Read real delivery and product feedback from builders, farmers, logistics yards, and
                homeowners across Perth, Melbourne, Brisbane, Sydney, Adelaide, Hobart, and Darwin.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'shop' })}
                  className="px-5 py-2.5 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] text-white text-sm font-extrabold transition-colors"
                >
                  Browse Shop Catalog
                </button>
                <a
                  href={buildWhatsAppUrl(
                    'Hello AIM Shipping Containers Pro, I would like a quote or to share a review.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-600 hover:bg-slate-800 text-white text-sm font-bold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>WhatsApp Sales</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-900/80 border border-slate-700 rounded-xl p-6 space-y-4">
              <div className="flex items-end justify-between gap-4 border-b border-slate-700 pb-4">
                <div>
                  <p className="text-4xl font-black font-mono text-white">
                    {stats.avg.toFixed(1)}
                    <span className="text-lg text-slate-400 font-bold"> / 5.0</span>
                  </p>
                  <div className="flex items-center gap-1 mt-1.5" aria-label={`${stats.avg.toFixed(1)} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className="w-5 h-5 rounded-sm bg-emerald-500 text-[#0f172a] inline-flex items-center justify-center"
                      >
                        <Star className="w-3 h-3 fill-current" aria-hidden="true" />
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black font-mono text-white">{stats.total}</p>
                  <p className="text-xs text-slate-400">Published reviews</p>
                  <p className="text-[11px] font-bold text-emerald-400 inline-flex items-center gap-1 mt-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {stats.verifiedCount} verified buyers
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                {stats.breakdown.map((row) => (
                  <button
                    key={row.star}
                    type="button"
                    onClick={() => handleStarFilter(starFilter === row.star ? 'all' : row.star)}
                    className="w-full flex items-center gap-3 text-xs group"
                  >
                    <span className="w-12 text-left font-bold text-slate-300 group-hover:text-white">
                      {row.star} star
                    </span>
                    <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          starFilter === row.star ? 'bg-[#ea580c]' : 'bg-emerald-500'
                        }`}
                        style={{ width: `${row.percent}%` }}
                      />
                    </div>
                    <span className="w-10 text-right font-mono text-slate-400">
                      {row.percent}%
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Interactive Slideshow */}
      <TrustpilotReviewsSection onNavigate={onNavigate} />

      {/* Full Searchable Reviews Directory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search reviews by product, city, state, or buyer name..."
              className="w-full rounded-lg border border-slate-300 pl-10 pr-4 py-2.5 text-sm font-semibold text-[#0f172a] focus:border-[#ea580c] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['all', 5, 4, 3] as const).map((val) => {
              const active = starFilter === val;
              return (
                <button
                  key={String(val)}
                  type="button"
                  onClick={() => handleStarFilter(val)}
                  className={`px-3 py-2 rounded-lg text-xs font-bold border transition-colors ${
                    active
                      ? 'bg-[#0f172a] text-white border-[#0f172a]'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {val === 'all' ? 'All Ratings' : `${val} Stars`}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-xs font-bold text-slate-600">
          Showing <span className="font-mono text-[#0f172a]">{pageItems.length}</span> of{' '}
          <span className="font-mono text-[#0f172a]">{filtered.length}</span> matching reviews
        </p>

        {pageItems.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
            <p className="text-base font-extrabold text-[#0f172a]">No reviews match that filter</p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setStarFilter('all');
                setPage(1);
              }}
              className="px-4 py-2 rounded-lg bg-[#ea580c] text-white text-xs font-extrabold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pageItems.map((review) => (
              <article
                key={review.id}
                className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-1"
                      aria-label={`${review.stars} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className={`w-4 h-4 rounded-sm inline-flex items-center justify-center ${
                            i < review.stars
                              ? 'bg-emerald-500 text-white'
                              : 'bg-slate-200 text-slate-400'
                          }`}
                        >
                          <Star className="w-2.5 h-2.5 fill-current" aria-hidden="true" />
                        </span>
                      ))}
                    </div>
                    {review.isVerified && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {review.location || 'Verified'}
                      </span>
                    )}
                  </div>

                  <h2 className="text-base font-extrabold text-[#0f172a] leading-snug">
                    {review.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{review.text}</p>
                  {review.productTag && (
                    <p className="text-xs font-mono font-bold text-[#ea580c]">
                      {review.productTag}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="font-bold text-[#0f172a]">{review.authorName}</span>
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
        )}

        {totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-[#0f172a] disabled:opacity-40 hover:bg-slate-100"
            >
              Previous
            </button>
            <span className="px-3 text-xs font-mono font-bold text-slate-600">
              Page {safePage} of {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-[#0f172a] disabled:opacity-40 hover:bg-slate-100"
            >
              Next
            </button>
          </div>
        )}

        {/* Share a Review CTA */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
          <div>
            <h2 className="text-lg font-black text-[#0f172a]">
              Recently received a container or equipment delivery?
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Send your feedback directly to our team and help fellow Australian buyers order with confidence.
            </p>
          </div>
          <a
            href={buildMailtoUrl(
              `Customer Review — ${BUSINESS_INFO.brandName}`,
              'Hello AIM Shipping Containers Pro Team,\n\nHere is my review of my recent delivery:\nProduct:\nCity/State:\nRating (1-5):\nComments:\n'
            )}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0f172a] hover:bg-[#1e293b] text-white text-sm font-bold whitespace-nowrap"
          >
            <Mail className="w-4 h-4 text-[#ea580c]" />
            <span>Submit Review by Email</span>
          </a>
        </div>
      </section>
    </div>
  );
}
