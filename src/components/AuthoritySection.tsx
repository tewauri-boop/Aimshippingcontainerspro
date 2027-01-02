import { SITE } from '../config/site';
import { LANDING_PAGES } from '../config/landing';
import { BUSINESS_INFO, CONTAINER_PRODUCTS } from '../data/catalog';
import type { PageRoute } from '../types';
import { RouteLink } from './RouteLink';

const FACTS: [string, string][] = [
  ['Established', BUSINESS_INFO.foundedDate],
  ['Based in', 'Tootgarook, Victoria'],
  ['ABN', BUSINESS_INFO.abn],
  ['Dispatch depots', 'Melbourne, Sydney, Brisbane, Adelaide, Perth'],
  ['Products listed', String(CONTAINER_PRODUCTS.length)],
  ['Pricing', 'AUD inc GST, with a tax invoice'],
];

export function AuthoritySection({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  const group = (kind: 'location' | 'guide', heading: string) => (
    <nav aria-label={heading} className="space-y-3">
      <h3 className="font-display font-extrabold text-lg text-[#0B0F17]">{heading}</h3>
      <ul className="flex flex-wrap gap-2.5">
        {LANDING_PAGES.filter((p) => p.kind === kind).map((p) => (
          <li key={p.slug}>
            <RouteLink
              route={{ name: 'landing', slug: p.slug }}
              onNavigate={() => onNavigate({ name: 'landing', slug: p.slug })}
              className="inline-flex items-center min-h-[44px] px-4 rounded-md border border-[#C8A24D] bg-white text-sm font-bold text-[#0B0F17] hover:bg-[#FAF7EF] transition-colors"
            >
              {p.navLabel}
            </RouteLink>
          </li>
        ))}
      </ul>
    </nav>
  );

  return (
    <section
      aria-labelledby="about-brand-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6 space-y-4">
          <h2
            id="about-brand-heading"
            className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B0F17]"
          >
            About {SITE.name}
          </h2>
          <p className="text-base text-slate-700 leading-relaxed">{SITE.entityStatement}</p>
          <p className="text-base text-slate-700 leading-relaxed">
            The sale containers we list are new or one-trip. We also hire wind and watertight units
            by the week and look for used containers by request. You can check our business details
            on the{' '}
            <a
              href={BUSINESS_INFO.abnLookupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-bold text-[#0B0F17]"
            >
              Australian Business Register
            </a>
            .
          </p>
        </div>
        <dl className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-px bg-slate-200 border border-slate-200 rounded-xl overflow-hidden self-start">
          {FACTS.map(([label, value]) => (
            <div key={label} className="bg-white px-5 py-4 space-y-1">
              <dt className="text-xs font-bold text-slate-600">{label}</dt>
              <dd className="text-sm font-extrabold text-[#0B0F17]">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {group('location', 'Containers for sale by city')}
        {group('guide', 'Prices, grades and delivery')}
      </div>
    </section>
  );
}
