'use client';

import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { PageRoute } from '../types';
import { SafeImage } from './SafeImage';
import { linkProps } from '../utils/routes';

export interface CollectionSlideItem {
  id: string;
  label: string;
  subtitle: string;
  priceSummary: string;
  image: string;
  imageAlt: string;
  route: PageRoute;
}

interface CollectionSlideshowProps {
  items: CollectionSlideItem[];
  onNavigate: (route: PageRoute) => void;
}

function getVisibleCards(): number {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

export function CollectionSlideshow({ items, onNavigate }: CollectionSlideshowProps) {
  const total = items.length;
  const [visibleCount, setVisibleCount] = useState<number>(3);
  const [trackIndex, setTrackIndex] = useState<number>(0);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const touchStartX = useRef<number | null>(null);
  const isAnimatingRef = useRef<boolean>(false);
  const safetyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setVisibleCount(getVisibleCards());
    const handleResize = () => {
      const next = getVisibleCards();
      setVisibleCount((prev) => {
        if (prev !== next) {
          setIsTransitioning(false);
          setTrackIndex((idx) => ((idx % total) + total) % total);
          return next;
        }
        return prev;
      });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [total]);

  const clearSafetyTimer = useCallback(() => {
    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  }, []);

  const finalizeWrapIfNeeded = useCallback(
    (idx: number) => {
      clearSafetyTimer();
      isAnimatingRef.current = false;
      if (idx >= total) {
        setIsTransitioning(false);
        setTrackIndex(idx % total);
      }
    },
    [clearSafetyTimer, total]
  );

  // Re-enable smooth transitions on the next paint after an instant wrap reset
  const wrapBackTargetRef = useRef<number | null>(null);
  useEffect(() => {
    if (isTransitioning) return;
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setIsTransitioning(true);
        if (wrapBackTargetRef.current !== null) {
          const target = wrapBackTargetRef.current;
          wrapBackTargetRef.current = null;
          setTrackIndex(target);
          clearSafetyTimer();
          safetyTimerRef.current = window.setTimeout(() => {
            isAnimatingRef.current = false;
          }, 750);
        }
      });
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
    };
  }, [clearSafetyTimer, isTransitioning]);

  const goToNext = useCallback(() => {
    if (total <= 1 || isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setIsTransitioning(true);
    setTrackIndex((prev) => {
      const next = prev + 1;
      clearSafetyTimer();
      safetyTimerRef.current = window.setTimeout(() => {
        finalizeWrapIfNeeded(next);
      }, 750);
      return next;
    });
  }, [clearSafetyTimer, finalizeWrapIfNeeded, total]);

  const goToPrev = useCallback(() => {
    if (total <= 1 || isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    if (trackIndex <= 0) {
      wrapBackTargetRef.current = total - 1;
      setIsTransitioning(false);
      setTrackIndex(total);
    } else {
      setIsTransitioning(true);
      setTrackIndex((prev) => prev - 1);
      clearSafetyTimer();
      safetyTimerRef.current = window.setTimeout(() => {
        isAnimatingRef.current = false;
      }, 750);
    }
  }, [clearSafetyTimer, total, trackIndex]);

  const jumpTo = useCallback(
    (index: number) => {
      if (total <= 1) return;
      clearSafetyTimer();
      isAnimatingRef.current = false;
      setIsTransitioning(true);
      setTrackIndex(Math.max(0, Math.min(total - 1, index)));
    },
    [clearSafetyTimer, total]
  );

  useEffect(() => {
    if (!isPlaying || isPaused || total <= 1) return;
    const timer = window.setInterval(goToNext, 3600);
    return () => window.clearInterval(timer);
  }, [goToNext, isPaused, isPlaying, total]);

  useEffect(() => {
    return () => clearSafetyTimer();
  }, [clearSafetyTimer]);

  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget || e.propertyName !== 'transform') return;
    finalizeWrapIfNeeded(trackIndex);
  };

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

  const activeIndex = ((trackIndex % total) + total) % total;
  const activeItem = items[activeIndex];
  const extendedItems = [...items, ...items.slice(0, visibleCount)];
  const slideWidthPercent = 100 / visibleCount;

  return (
    <div
      className="space-y-6"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label={`Curated Australian Yard Collection — ${total} products`}
    >
      {/* Top Slideshow Control & Spotlight Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#0B0F17] text-white border border-[#D4AF37]/35 rounded-xl px-4 py-3 shadow-md">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-xs font-extrabold px-2.5 py-1 rounded bg-[#D4AF37] text-[#0B0F17] tabular-nums shrink-0">
            {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#F0D78C]">
              Now Featured
            </p>
            <p className="font-display font-extrabold text-sm sm:text-base text-white truncate">
              {activeItem?.label}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Previous product slide"
            className="w-9 h-9 rounded-md bg-white/10 hover:bg-[#D4AF37] hover:text-[#0B0F17] border border-[#D4AF37]/30 flex items-center justify-center text-[#F0D78C] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? 'Pause collection slideshow' : 'Play collection slideshow'}
            className="h-9 px-3 rounded-md bg-white/10 hover:bg-[#D4AF37] hover:text-[#0B0F17] border border-[#D4AF37]/30 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#F0D78C] transition-colors"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Play</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={goToNext}
            aria-label="Next product slide"
            className="w-9 h-9 rounded-md bg-white/10 hover:bg-[#D4AF37] hover:text-[#0B0F17] border border-[#D4AF37]/30 flex items-center justify-center text-[#F0D78C] transition-colors"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Sliding Track Viewport */}
      <div className="relative" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <button
          type="button"
          onClick={goToPrev}
          aria-label="Slide to previous collection item"
          className="hidden xl:flex absolute -left-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-[#0B0F17] text-[#F0D78C] border-2 border-[#D4AF37] shadow-xl hover:bg-[#D4AF37] hover:text-[#0B0F17] items-center justify-center transition-colors"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="overflow-hidden -mx-3 py-1">
          <div
            onTransitionEnd={handleTransitionEnd}
            className={`flex items-stretch ${
              isTransitioning ? 'transition-transform duration-700 ease-in-out' : ''
            }`}
            style={{
              transform: `translate3d(-${trackIndex * slideWidthPercent}%, 0, 0)`,
            }}
          >
            {extendedItems.map((item, idx) => {
              const logicalIndex = idx % total;
              const isSpotlight = logicalIndex === activeIndex;
              return (
                <div
                  key={`${item.id}-${idx}`}
                  className="px-3 flex"
                  style={{ flex: `0 0 ${slideWidthPercent}%` }}
                >
                  <a
                    {...linkProps(item.route, () => onNavigate(item.route))}
                    className={`luxury-card w-full rounded-lg overflow-hidden text-left group flex flex-col transition-all duration-300 ${
                      isSpotlight
                        ? 'ring-2 ring-[#D4AF37] shadow-[0_14px_34px_-14px_rgba(212,175,55,0.45)]'
                        : ''
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full bg-[#101723] overflow-hidden">
                      <SafeImage
                        src={item.image}
                        alt={item.imageAlt}
                        fallbackLabel={item.label}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span
                        className={`absolute top-3 left-3 font-mono text-[11px] font-extrabold px-2.5 py-1 rounded border shadow-md tabular-nums ${
                          isSpotlight
                            ? 'bg-[#D4AF37] text-[#0B0F17] border-[#F0D78C]'
                            : 'bg-[#0B0F17]/90 text-[#F0D78C] border-[#D4AF37]/50'
                        }`}
                      >
                        #{String(logicalIndex + 1).padStart(2, '0')} / {total}
                      </span>
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B0F17]/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2.5">
                        <div className="product-title-box px-3.5 py-2.5 rounded-md flex items-center justify-between gap-2">
                          <h3 className="font-display font-extrabold text-lg sm:text-[19px] leading-snug">
                            {item.label}
                          </h3>
                          <ArrowRight
                            className="w-4 h-4 text-[#F0D78C] group-hover:translate-x-1 transition-transform shrink-0"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="text-xs font-bold text-slate-700 line-clamp-2 leading-relaxed">
                          {item.subtitle}
                        </p>
                      </div>

                      <div className="pt-3.5 border-t border-slate-200 flex items-center justify-between gap-2">
                        <p className="font-mono text-xs font-bold text-[#0B0F17] tabular-nums">
                          {item.priceSummary}
                        </p>
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-emerald-50 border border-emerald-300 text-[11px] font-extrabold text-emerald-800 shrink-0">
                          <CheckCircle2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span>In Stock</span>
                        </span>
                      </div>
                    </div>
                  </a>
                </div>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={goToNext}
          aria-label="Slide to next collection item"
          className="hidden xl:flex absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-[#0B0F17] text-[#F0D78C] border-2 border-[#D4AF37] shadow-xl hover:bg-[#D4AF37] hover:text-[#0B0F17] items-center justify-center transition-colors"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* All Products Direct Jump Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label={`Jump to any of the ${total} featured items`}
        >
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                title={item.label}
                aria-label={`Slide ${idx + 1}: ${item.label}`}
                onClick={() => jumpTo(idx)}
                className={`h-8 min-w-[2rem] px-2.5 rounded-md font-mono text-xs font-extrabold border transition-all tabular-nums ${
                  isActive
                    ? 'bg-[#0B0F17] text-[#F0D78C] border-[#D4AF37] shadow-sm scale-105'
                    : 'bg-white text-slate-700 border-slate-300 hover:border-[#C8A24D] hover:text-[#0B0F17]'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        <p className="text-xs font-bold text-slate-600 shrink-0">
          {isPlaying && !isPaused
            ? `Auto-cycling all ${total} products`
            : isPaused
            ? 'Paused on hover'
            : 'Slideshow paused'}
        </p>
      </div>
    </div>
  );
}
