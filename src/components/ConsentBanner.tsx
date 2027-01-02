'use client';

import { useEffect, useState } from 'react';
import { adsConfigured, getConsent, OPEN_CONSENT_EVENT, setConsent, startAds } from '../lib/ads';
import type { PageRoute } from '../types';
import { RouteLink } from './RouteLink';

/** Asks before any Google advertising script loads. Hidden while no Google ID is set in site.js. */
export function ConsentBanner({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!adsConfigured) return;
    if (getConsent() === null) setOpen(true);
    else startAds();
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  if (!open) return null;

  const choose = (value: 'granted' | 'denied') => {
    setConsent(value);
    setOpen(false);
  };

  return (
    <section
      aria-label="Cookie choice"
      className="no-print fixed bottom-0 inset-x-0 z-50 bg-white border-t border-slate-300 shadow-lg p-4 sm:p-5"
    >
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center gap-4">
        <p className="text-sm text-slate-700 flex-1">
          We would like to use Google cookies to measure our ads and see which products people buy. The site works the
          same if you decline.{' '}
          <RouteLink
            route={{ name: 'privacy' }}
            onNavigate={() => onNavigate({ name: 'privacy' })}
            className="font-bold underline"
          >
            Privacy policy
          </RouteLink>
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => choose('denied')}
            className="px-5 py-2.5 rounded-lg border border-slate-400 text-sm font-bold text-[#0f172a]"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => choose('granted')}
            className="px-5 py-2.5 rounded-lg border border-[#0f172a] bg-[#0f172a] text-sm font-bold text-white"
          >
            Accept
          </button>
        </div>
      </div>
    </section>
  );
}
