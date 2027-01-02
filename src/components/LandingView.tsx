import { MessageCircle } from 'lucide-react';
import { getLandingPage, LANDING_PAGES } from '../config/landing';
import { AUSTRALIAN_DELIVERY_REGIONS, CONTAINER_PRODUCTS } from '../data/catalog';
import { priceText } from '../lib/seoModel';
import type { ContainerProduct, DepotLocation, PageRoute } from '../types';
import { buildWhatsAppUrl } from '../utils/orders';
import { RouteLink } from './RouteLink';
import { SafeImage } from './SafeImage';

interface LandingViewProps {
  slug: string;
  onNavigate: (route: PageRoute, depot?: DepotLocation) => void;
}

const bySlug = (slug: string) => CONTAINER_PRODUCTS.find((p) => p.slug === slug);

export function LandingView({ slug, onNavigate }: LandingViewProps) {
  const page = getLandingPage(slug);
  if (!page) return null;

  const products = page.productSlugs.map(bySlug).filter((p): p is ContainerProduct => Boolean(p));
  const regions = page.depot
    ? AUSTRALIAN_DELIVERY_REGIONS.filter((r) => r.dispatchDepot === page.depot)
    : [];
  const related = LANDING_PAGES.filter((p) => p.slug !== slug && p.kind === 'guide').slice(0, 4);
  const table = page.priceTable
    ? {
        caption: 'Current container prices in AUD inc GST, excluding delivery',
        head: ['Container', 'External size', 'Price'],
        rows: CONTAINER_PRODUCTS.filter((p) =>
          ['new-containers', 'container-hire', 'container-homes'].includes(p.categoryId)
        ).map((p) => [p.name, p.specs.externalDimensions, priceText(p)]),
      }
    : page.table;

  return (
    <div className="bg-[#F7F5F0]">
      <section className="bg-[#0B0F17] text-white corrugated-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-5">
          <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white max-w-4xl text-balance">
            {page.h1}
          </h1>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl">{page.intro}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={buildWhatsAppUrl(`Hi AIM Shipping Containers Pro, I have a question about: ${page.h1}. My postcode is `)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-shimmer h-12 px-6 text-sm font-bold rounded-md inline-flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Get a delivered price
            </a>
            <RouteLink
              route={{ name: 'shop' }}
              onNavigate={() => onNavigate({ name: 'shop' }, page.depot)}
              className="h-12 px-6 text-sm font-bold rounded-md inline-flex items-center border border-white/30 text-white hover:bg-white/10 transition-colors"
            >
              Browse all stock
            </RouteLink>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-14">
        {table && (
          <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl shadow-sm">
            <table className="w-full text-sm text-left">
              <caption className="text-left px-5 py-4 font-display font-extrabold text-lg text-[#0B0F17]">
                {table.caption}
              </caption>
              <thead className="bg-[#0B0F17] text-[#F0D78C]">
                <tr>
                  {table.head.map((h) => (
                    <th key={h} scope="col" className="px-5 py-3 font-bold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {table.rows.map(([first, ...cells]) => (
                  <tr key={first}>
                    <th scope="row" className="px-5 py-3 font-extrabold text-[#0B0F17]">
                      {first}
                    </th>
                    {cells.map((c, i) => (
                      <td key={i} className="px-5 py-3 text-slate-700">
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {regions.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0B0F17]">
              Delivery areas from the {page.depot} depot
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {regions.map((r) => (
                <div key={r.id} className="bg-white border border-slate-200 rounded-xl p-5 space-y-1.5">
                  <h3 className="font-display font-extrabold text-lg text-[#0B0F17]">{r.regionLabel}</h3>
                  <p className="text-sm text-slate-700">{r.citiesCovered}</p>
                  <p className="text-sm text-slate-700">Usual transport time: {r.transportWindow}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="space-y-5">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0B0F17]">
            {page.kind === 'location' ? 'Popular containers from this depot' : 'Related containers'}
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map((p) => (
              <li key={p.slug}>
                <RouteLink
                  route={{ name: 'product', slug: p.slug }}
                  onNavigate={() => onNavigate({ name: 'product', slug: p.slug })}
                  className="group flex flex-col h-full bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-[#C8A24D] transition-colors"
                >
                  <span className="block aspect-[4/3] bg-slate-100">
                    <SafeImage
                      src={p.image}
                      alt={p.imageAlt}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                      className="w-full h-full object-cover"
                    />
                  </span>
                  <span className="p-4 space-y-1 block">
                    <span className="block font-extrabold text-[#0B0F17]">{p.name}</span>
                    <span className="block text-sm text-slate-700">{priceText(p)}</span>
                  </span>
                </RouteLink>
              </li>
            ))}
          </ul>
        </section>

        <div className="max-w-3xl space-y-9">
          {page.sections.map((s) => (
            <section key={s.heading} className="space-y-3">
              <h2 className="font-display font-extrabold text-2xl text-[#0B0F17]">{s.heading}</h2>
              {s.body.map((text) => (
                <p key={text} className="text-base text-slate-700 leading-relaxed">
                  {text}
                </p>
              ))}
            </section>
          ))}
        </div>

        <nav aria-label="Related guides" className="space-y-3">
          <h2 className="font-display font-extrabold text-xl text-[#0B0F17]">Before you buy</h2>
          <ul className="flex flex-wrap gap-2.5">
            {related.map((p) => (
              <li key={p.slug}>
                <RouteLink
                  route={{ name: 'landing', slug: p.slug }}
                  onNavigate={() => onNavigate({ name: 'landing', slug: p.slug })}
                  className="inline-flex items-center min-h-[44px] px-4 rounded-md border border-[#C8A24D] bg-white text-sm font-bold text-[#0B0F17] hover:bg-[#FAF7EF]"
                >
                  {p.navLabel}
                </RouteLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
