import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  PackageCheck,
  RotateCcw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
  AUSTRALIAN_DELIVERY_REGIONS,
  BLOG_ARTICLES,
  BUSINESS_INFO,
  CATEGORY_SEO_DIRECTORY,
  CONTAINER_PRODUCTS,
  FAQ_ITEMS,
  SHOP_TAXONOMY,
} from '../data/catalog';
import { CategorySlug, ContainerProduct, DepotLocation, PageRoute } from '../types';
import { deliveryZones } from '../lib/delivery';
import { formatCurrencyAud } from '../lib/storeDb';
import { buildMailtoUrl, buildWhatsAppUrl, submitEnquiry } from '../utils/orders';
import { LocationMapSection } from './LocationMapSection';
import { ProductCard } from './ProductCard';
import { SafeImage } from './SafeImage';
import { RouteLink } from './RouteLink';
import { EmailText } from './EmailText';

export function AboutView({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#ea580c]">
            {BUSINESS_INFO.streetAddress} · ABN {BUSINESS_INFO.abn}
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F17]">
            About {BUSINESS_INFO.brandName}
          </h1>
          <p className="text-base text-slate-700 leading-relaxed">
            Registered in Victoria under business holder <strong>{BUSINESS_INFO.holderName}</strong>{' '}
            (ABN{' '}
            <a
              href={BUSINESS_INFO.abnLookupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-[#0B0F17] hover:text-[#ea580c]"
            >
              {BUSINESS_INFO.abn}
            </a>
            ) and established on {BUSINESS_INFO.foundedDate}, {BUSINESS_INFO.brandName} supplies
            new one-trip and mini shipping containers, refrigerated reefers, container pools, weekly
            hire units, forklift attachments, loading ramps, ute canopies, skip bins, transportable
            buildings, and custom container homes across Australia.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            Operating directly out of {BUSINESS_INFO.streetAddress} with dispatch yards serving
            Melbourne, Brisbane, Sydney, Adelaide, and Perth, we focus on transparent AUD
            GST-inclusive pricing, thorough pre-dispatch inspection, and secure order handling —
            payment is never collected through third-party card links on the website; every order is
            settled safely via official GST tax invoice or email (<EmailText />).
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <RouteLink
 route={{ name: 'shop' }}
 onNavigate={() => onNavigate({ name: 'shop' })}
              className="btn-gold-shimmer h-11 px-5 text-sm font-bold rounded-md"
            >
              Browse Curated Catalog
            </RouteLink>
            <RouteLink
 route={{ name: 'reviews' }}
 onNavigate={() => onNavigate({ name: 'reviews' })}
              className="h-11 px-5 text-sm font-semibold text-[#0B0F17] border border-[#0B0F17]/25 hover:border-[#C8A24D] hover:bg-white rounded-md transition-colors"
            >
              Read Customer Reviews
            </RouteLink>
            <RouteLink
 route={{ name: 'contact' }}
 onNavigate={() => onNavigate({ name: 'contact' })}
              className="h-11 px-5 text-sm font-semibold text-[#0B0F17] border border-[#0B0F17]/25 hover:border-[#C8A24D] hover:bg-white rounded-md transition-colors"
            >
              Contact Sales Desk
            </RouteLink>
          </div>
        </div>

        <div className="lg:col-span-6 lg:min-h-[300px] aspect-[3/2] lg:aspect-auto rounded-xl overflow-hidden border border-[#D4AF37]/30 bg-[#0B0F17] shadow-lg">
          <SafeImage
            src="/assets/aistudio/pexels-robertkso-14392678_66012764.jpg"
            alt="Container ship carrying shipping containers at sunset"
            className="w-full h-full object-cover object-[center_68%]"
          />
        </div>
      </div>

      {/* Key Trust & Operations Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {[
          { value: String(CONTAINER_PRODUCTS.length), label: 'Products Listed', sub: 'Containers, homes, ramps & buildings' },
          { value: '5 Depots', label: 'Australian Dispatch Yards', sub: 'VIC · QLD · NSW · SA · WA' },
          { value: '1–2 Days', label: 'Order Processing', sub: 'Pre-dispatch inspection verified' },
          { value: 'ABN', label: 'Registered AU Business', sub: `ABN ${BUSINESS_INFO.abn}` },
        ].map((item) => (
          <div
            key={item.label}
            className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-1"
          >
            <p className="text-xl sm:text-2xl font-black font-mono text-[#0B0F17]">{item.value}</p>
            <p className="text-sm font-extrabold text-[#0B0F17]">{item.label}</p>
            <p className="text-xs text-slate-500">{item.sub}</p>
          </div>
        ))}
      </div>

      {/* Core Standards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-slate-200 pt-10">
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-2.5 shadow-sm">
          <h2 className="font-display font-extrabold text-base text-[#0B0F17]">
            Australian Depot Coverage
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Coordinated pickup and tilt-tray, Hiab crane, or side-loader delivery from Melbourne,
            Brisbane, Sydney, Adelaide, and Perth yards covering all Australian states and
            territories.
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-2.5 shadow-sm">
          <h2 className="font-display font-extrabold text-base text-[#0B0F17]">
            Verified Yard Inspection
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Every new one-trip unit, mini container, reefer, hire container, forklift attachment,
            and transportable building completes structural, door-seal, and safety checks before
            leaving our yard.
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-2.5 shadow-sm">
          <h2 className="font-display font-extrabold text-base text-[#0B0F17]">
            Direct Human Dispatch &amp; Billing
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Reach our Australian sales desk via WhatsApp ({BUSINESS_INFO.whatsappDisplay} — fastest
            response) or email (<EmailText />). Official GST tax invoices are issued prior
            to settlement for complete buyer security.
          </p>
        </div>
      </div>

      {/* Business Verification & Registered Details */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="bg-[#0B0F17] px-6 py-4 flex items-center justify-between gap-4">
          <h2 className="font-display font-extrabold text-lg text-[#F0D78C]">
            Registered Australian Business Details
          </h2>
          <a
            href={BUSINESS_INFO.abnLookupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-[#F0D78C] underline underline-offset-4 hover:text-white whitespace-nowrap"
          >
            Verify on ABR Lookup
          </a>
        </div>
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:gap-px bg-slate-200 text-sm">
          {[
            ['Trading Name', BUSINESS_INFO.brandName],
            ['Registered Holder', BUSINESS_INFO.holderName],
            ['Australian Business Number', BUSINESS_INFO.abn],
            ['Established', BUSINESS_INFO.foundedDate],
            ['Registered Address', BUSINESS_INFO.streetAddress],
            ['Primary Email', <EmailText key="email" />],
            ['Phone / WhatsApp', BUSINESS_INFO.whatsappDisplay],
            ['Payment Security', 'Official GST Invoice / Email only (no direct card links)'],
            ['Working Hours', 'Mon–Fri 8:00 AM–5:00 PM · Sat 9:00 AM–2:00 PM'],
          ].map(([label, val]) => (
            <div key={label as string} className="bg-white px-6 py-4 space-y-1">
              <dt className="text-xs font-bold uppercase tracking-wide text-slate-500">{label}</dt>
              <dd className="font-semibold text-[#0B0F17] break-words">{val}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Dispatch Depots */}
      <div className="space-y-4">
        <h2 className="font-display font-extrabold text-2xl text-[#0B0F17]">
          Our Five Australian Dispatch Yards
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {BUSINESS_INFO.depots.map((depot) => (
            <div
              key={depot}
              className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-between gap-3 shadow-sm"
            >
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#ea580c] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-extrabold text-[#0B0F17]">{depot}</p>
                  <p className="text-xs text-slate-500">Tilt-tray, Hiab &amp; pickup</p>
                </div>
              </div>
              <RouteLink
 route={{ name: 'shop' }}
 onNavigate={() => onNavigate({ name: 'shop' })}
                className="text-xs font-bold text-[#ea580c] hover:text-[#c2410c] text-left inline-flex items-center gap-1"
              >
                <span>View stock</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </RouteLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BlogView({
  selectedSlug,
  onNavigate,
  onQuickAdd,
}: {
  selectedSlug?: string;
  onNavigate: (route: PageRoute, depotFilter?: DepotLocation) => void;
  onQuickAdd: (product: ContainerProduct) => void;
}) {
  const [activeCategorySlug, setActiveCategorySlug] = useState<CategorySlug | 'all'>('all');
  const activeArticle = selectedSlug
    ? BLOG_ARTICLES.find((a) => a.slug === selectedSlug)
    : undefined;
  const visibleProducts = CONTAINER_PRODUCTS.filter((p) => {
    if (activeCategorySlug !== 'all' && !p.categorySlugs.includes(activeCategorySlug)) return false;
    return true;
  });

  if (activeArticle) {
    return (
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-8">
        <RouteLink
 route={{ name: 'blog' }}
 onNavigate={() => onNavigate({ name: 'blog' })}
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-[#0B0F17]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Guides</span>
        </RouteLink>

        <header className="space-y-3 border-b border-slate-200 pb-6">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>{activeArticle.category}</span>
            <span aria-hidden="true">·</span>
            <span>{activeArticle.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{activeArticle.readTime}</span>
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F17] text-balance">
            {activeArticle.title}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">{activeArticle.excerpt}</p>
        </header>

        <div className="space-y-8">
          {activeArticle.sections.map((sec) => (
            <section key={sec.heading} className="space-y-2">
              <h2 className="font-display font-extrabold text-xl text-[#0B0F17]">{sec.heading}</h2>
              <p className="text-base text-slate-700 leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </div>

        <div className="bg-slate-100 border border-slate-200 rounded-lg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-display font-extrabold text-base text-[#0B0F17]">
              Ready to select a container size?
            </p>
            <p className="text-sm text-slate-600">
              Compare 10ft, 20ft, and 40ft specifications in our catalog.
            </p>
          </div>
          <RouteLink
 route={{ name: 'shop' }}
 onNavigate={() => onNavigate({ name: 'shop' })}
            className="h-11 px-5 text-sm font-semibold text-white bg-[#8C6A1D] hover:bg-[#6E5315] rounded-md whitespace-nowrap"
          >
            View Container Stock
          </RouteLink>
        </div>
      </article>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="max-w-2xl space-y-2 mb-10">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F17]">
          Shipping Container Buying and Delivery Guides
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Practical technical guides on container grading, tilt-tray access clearances, and
          modular builds in Australia.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {BLOG_ARTICLES.map((article) => (
          <article
            key={article.slug}
            className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span>{article.category}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>
              <h2 className="font-display font-extrabold text-lg text-[#0B0F17] leading-snug">
                {article.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">{article.excerpt}</p>
            </div>

            <RouteLink
 route={{ name: 'blog', slug: article.slug }}
 onNavigate={() => onNavigate({ name: 'blog', slug: article.slug })}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8C6A1D] hover:text-[#6E5315] self-start"
            >
              <span>Read Guide</span>
              <ArrowRight className="w-4 h-4" />
            </RouteLink>
          </article>
        ))}
      </div>

      {/* Moved from Home: Australian Delivery Regions & Depot Coverage */}
      <div className="mt-16 pt-14 border-t border-slate-200/80 space-y-8">
        <div className="max-w-2xl space-y-1.5">
          <p className="text-xs font-extrabold tracking-wider uppercase text-[#8C6A1D]">
            Coast-to-Coast Depot Coverage
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B0F17]">
            Australian Delivery Regions &amp; Dispatch Windows
          </h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            Direct tilt-tray, Hiab crane, and side-loader transport windows from our five
            Australian container parks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {AUSTRALIAN_DELIVERY_REGIONS.map((region) => (
            <div
              key={region.id}
              className="luxury-card rounded-lg p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5 font-extrabold text-[#0B0F17]">
                    <MapPin className="w-3.5 h-3.5 text-[#C8A24D]" aria-hidden="true" />
                    {region.dispatchDepot}
                  </span>
                  <span className="font-mono font-bold text-[#8C6A1D]">
                    {region.transportWindow}
                  </span>
                </div>
                <h3 className="font-display font-extrabold text-lg text-[#0B0F17]">
                  {region.regionLabel}
                </h3>
                <p className="text-xs font-bold text-slate-600">{region.citiesCovered}</p>
                <p className="text-sm font-bold text-slate-700 leading-relaxed">
                  {region.highlightCopy}
                </p>
              </div>
              <RouteLink
 route={{ name: 'shop' }}
 onNavigate={() => onNavigate({ name: 'shop' }, region.dispatchDepot)}
                className="text-xs font-extrabold text-[#0B0F17] hover:text-[#8C6A1D] inline-flex items-center gap-1.5 self-start transition-colors"
              >
                <span>View {region.dispatchDepot} Stock</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C8A24D]" aria-hidden="true" />
              </RouteLink>
            </div>
          ))}
        </div>
      </div>

      {/* Moved from Home: Transparent GST-Inclusive Rates & Price Schedule */}
      <div className="mt-16 pt-14 border-t border-slate-200/80">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-extrabold tracking-wider uppercase text-[#8C6A1D]">
              Transparent GST-Inclusive Rates
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B0F17]">
              Australian Container Price Schedule
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Dispatch direct from Perth WA, Melbourne, Victoria, Brisbane, Sydney &amp; Adelaide
              container parks. Headquartered at {BUSINESS_INFO.streetAddress} since{' '}
              {BUSINESS_INFO.foundedDate}.
            </p>

            <ul className="space-y-3 text-sm text-slate-800 pt-1">
              {SHOP_TAXONOMY.map((cat) => (
                <li key={cat.id} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C8A24D] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#0B0F17]">{cat.label}:</strong> {cat.description}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-3">
              <RouteLink
 route={{ name: 'wholesale' }}
 onNavigate={() => onNavigate({ name: 'wholesale' })}
                className="btn-gold-shimmer px-5 py-2.5 text-sm font-bold rounded-md whitespace-nowrap"
              >
                Wholesale Inquiry
              </RouteLink>
              <RouteLink
 route={{ name: 'finance' }}
 onNavigate={() => onNavigate({ name: 'finance' })}
                className="px-5 py-2.5 text-sm font-bold text-[#0B0F17] border border-[#0B0F17]/25 hover:border-[#C8A24D] hover:bg-white rounded-md transition-colors whitespace-nowrap"
              >
                Calculate AUD Finance
              </RouteLink>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F7F5F0] border border-[#D4AF37]/30 rounded-xl overflow-hidden shadow-sm">
            <div className="px-6 py-4 bg-[#0B0F17] corrugated-surface border-b border-[#D4AF37]/30">
              <h3 className="font-display font-extrabold text-lg text-[#F0D78C]">
                Complete Category &amp; Price List (AUD inc. GST)
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-[#F0ECE2] text-xs text-slate-700">
                    <th className="py-3.5 px-5 font-extrabold">Category</th>
                    <th className="py-3.5 px-5 font-extrabold">Entry Price Guide (AUD)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 bg-white text-xs sm:text-sm">
                  {CATEGORY_SEO_DIRECTORY.map((row) => (
                    <tr key={row.slug} className="hover:bg-[#FAF7EF] transition-colors">
                      <td className="py-3.5 px-5">
                        <RouteLink
 route={{ name: 'shop', categorySlug: row.slug }}
 onNavigate={() => onNavigate({ name: 'shop', categorySlug: row.slug })}
                          className="font-bold text-[#0B0F17] hover:text-[#8C6A1D] text-left transition-colors"
                        >
                          {row.label}
                        </RouteLink>
                      </td>
                      <td className="py-3.5 px-5 font-mono text-[#0B0F17] font-bold tabular-nums">
                        {row.priceSummary}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Moved from Home: Ready for Immediate Dispatch Signature Stock Grid */}
      <div className="mt-16 pt-14 border-t border-slate-200/80">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="space-y-1.5">
            <p className="text-xs font-extrabold tracking-wider uppercase text-[#8C6A1D]">
              Ready for Immediate Dispatch
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B0F17]">
              Signature Stock: Containers, Ramps &amp; Buildings
            </h2>
            <p className="text-sm sm:text-base text-slate-700 max-w-2xl">
              Direct Australian equipment pricing across New One-Trip &amp; Mini Containers
              (5ft–40ft), Container Homes, Weekly Hire, Forklift Attachments &amp; Transportable
              Buildings.
            </p>
          </div>
          <RouteLink
 route={{ name: 'shop' }}
 onNavigate={() => onNavigate({ name: 'shop' })}
            className="text-sm font-bold text-[#0B0F17] hover:text-[#8C6A1D] inline-flex items-center gap-1.5 whitespace-nowrap self-start md:self-auto border-b border-[#C8A24D] pb-1 transition-colors"
          >
            <span>Filter by Depot &amp; Sort</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </RouteLink>
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-9">
          <button
            type="button"
            onClick={() => setActiveCategorySlug('all')}
            className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-md border transition-colors whitespace-nowrap ${
              activeCategorySlug === 'all'
                ? 'bg-[#0B0F17] text-[#F0D78C] border-[#0B0F17] shadow-sm'
                : 'bg-white text-[#111827] border-slate-200 hover:border-[#C8A24D]'
            }`}
          >
            All Units ({CONTAINER_PRODUCTS.length})
          </button>
          {CATEGORY_SEO_DIRECTORY.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setActiveCategorySlug(cat.slug)}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-md border transition-colors whitespace-nowrap ${
                activeCategorySlug === cat.slug
                  ? 'bg-[#0B0F17] text-[#F0D78C] border-[#0B0F17] shadow-sm'
                  : 'bg-white text-[#111827] border-slate-200 hover:border-[#C8A24D]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={(slug) => onNavigate({ name: 'product', slug })}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqView({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="space-y-2 mb-10">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F17]">
          Shipping Container FAQs
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Answers on shipping container grading, Australian delivery access, AUD invoicing, and
          accepted payment methods.
        </p>
      </div>

      <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg bg-white">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
              >
                <div>
                  <span className="block text-xs text-slate-500 mb-0.5">{item.topic}</span>
                  <span className="font-display font-extrabold text-base text-[#0B0F17]">
                    {item.question}
                  </span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div hidden={!isOpen} className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                  {item.answer}
                </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-200 rounded-lg p-6">
        <p className="text-sm text-slate-700">
          Have a specific site access or Brisbane / Melbourne delivery question?
        </p>
        <RouteLink
 route={{ name: 'contact' }}
 onNavigate={() => onNavigate({ name: 'contact' })}
          className="h-10 px-5 text-sm font-semibold text-white bg-[#0B0F17] hover:bg-[#182132] rounded-md"
        >
          Ask Our Sales Desk
        </RouteLink>
      </div>
    </section>
  );
}

export function ContactView({
  onSelectDepotStock,
}: {
  onSelectDepotStock?: (depot: DepotLocation) => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [postcode, setPostcode] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setFailed(false);
    const delivered = await submitEnquiry({
      subject: `General Container Inquiry — Postcode ${postcode || 'AU'}`,
      name,
      email,
      phone,
      message: `${message}\n\nDelivery Postcode: ${postcode}`,
    });
    setSending(false);
    setSent(delivered);
    setFailed(!delivered);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F17]">
              Get a Shipping Container Quote
            </h1>
            <p className="text-sm sm:text-base text-slate-600">
              Reach our Australian container team directly for depot availability, delivery quotes,
              or PayID / Bank Transfer invoice requests.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4 text-sm">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-extrabold text-slate-700">WhatsApp Sales Desk</p>
                <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#0B0F17] text-[#F0D78C] text-[10px] font-extrabold uppercase tracking-wider">
                  Fastest Response
                </span>
              </div>
              <a
                href={buildWhatsAppUrl('Hello AIM Shipping Containers Pro, I have a container inquiry.')}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono font-bold text-base text-[#0B0F17] hover:text-[#8C6A1D] inline-flex items-center gap-2 mt-1.5"
              >
                <MessageCircle className="w-4 h-4 text-[#8C6A1D]" />
                <span>{BUSINESS_INFO.whatsappDisplay}</span>
              </a>
            </div>

            <div className="pt-3 border-t border-slate-100">
              <p className="text-xs text-slate-500">Direct Email</p>
              <a
                href={buildMailtoUrl('')}
                className="font-bold text-[#0B0F17] hover:text-[#8C6A1D] inline-flex items-center gap-2 mt-1 break-all"
              >
                <Mail className="w-4 h-4 text-[#8C6A1D] shrink-0" />
                <span><EmailText /></span>
              </a>
            </div>

            <div className="pt-3 border-t border-slate-100 text-xs text-slate-600 space-y-1.5">
              <p>
                <span className="text-slate-500">Business Name:</span>{' '}
                <strong className="text-[#0B0F17]">{BUSINESS_INFO.brandName}</strong>
              </p>
              <p>
                <span className="text-slate-500">Holder Name:</span> {BUSINESS_INFO.holderName}
              </p>
              <p>
                <span className="text-slate-500">ABN:</span>{' '}
                <a
                  href={BUSINESS_INFO.abnLookupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono font-semibold text-[#0B0F17] underline underline-offset-2 hover:text-[#8C6A1D]"
                >
                  {BUSINESS_INFO.abn} (Verify on ABR Lookup)
                </a>
              </p>
              <p>
                <span className="text-slate-500">Phone:</span>{' '}
                <a href={`tel:+${BUSINESS_INFO.whatsappDigits}`} className="font-semibold text-[#0B0F17] underline">
                  {BUSINESS_INFO.whatsappDisplay}
                </a>
              </p>
              <p>
                <span className="text-slate-500">Address:</span> {BUSINESS_INFO.streetAddress}
              </p>
              <p className="text-slate-500 pt-1 leading-relaxed">
                Australian Delivery &amp; Transport Footprint: Melbourne, Bendigo &amp; Victoria ·
                Brisbane, Gold Coast, Sunshine Coast, Toowoomba, Townsville, Mackay &amp; Cairns QLD
                · Sydney, Newcastle NSW &amp; Canberra · Perth WA · Adelaide SA · Darwin NT · Tasmania
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
          {sent ? (
            <div className="space-y-4 py-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-display font-bold text-xl text-slate-900">
                    Inquiry Received
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Thank you, {name}. You can also open WhatsApp for immediate depot confirmation.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Hello AIM Shipping Containers Pro, my name is ${name} (Email: ${email}, Phone: ${phone}, Postcode ${postcode}). ${message}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-5 text-sm font-semibold text-white bg-[#8C6A1D] hover:bg-[#6E5315] rounded-md inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={buildMailtoUrl(
                    `General Container Inquiry — Postcode ${postcode || 'AU'}`,
                    `Hello AIM Shipping Containers Pro,\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nPostcode: ${postcode}\n\n${message}`
                  )}
                  className="h-11 px-5 text-sm font-semibold text-[#0B0F17] border border-[#0B0F17]/25 hover:border-[#C8A24D] hover:bg-[#FAF7EF] rounded-md inline-flex items-center gap-2 transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#8C6A1D]" />
                  <span>Email Copy</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="h-11 px-4 text-sm font-bold text-slate-700 border border-slate-300 rounded-md hover:bg-slate-50"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-display font-bold text-xl text-[#0B0F17]">
                Send a Quote or Support Message
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ct-name" className="block text-xs font-bold text-slate-700 mb-1">
                    Name *
                  </label>
                  <input
                    id="ct-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full h-11 px-3 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B0F17]"
                  />
                </div>
                <div>
                  <label htmlFor="ct-email" className="block text-xs font-bold text-slate-700 mb-1">
                    Email *
                  </label>
                  <input
                    id="ct-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com.au"
                    className="w-full h-11 px-3 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B0F17]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ct-phone" className="block text-xs font-bold text-slate-700 mb-1">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="ct-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+61 400 000 000"
                    className="w-full h-11 px-3 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B0F17]"
                  />
                </div>
                <div>
                  <label htmlFor="ct-postcode" className="block text-xs font-bold text-slate-700 mb-1">
                    Delivery Suburb / Postcode
                  </label>
                  <input
                    id="ct-postcode"
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    placeholder="e.g. 3000 VIC or 4000 QLD"
                    className="w-full h-11 px-3 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B0F17]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="ct-msg" className="block text-xs font-bold text-slate-700 mb-1">
                  Container Size & Delivery Details *
                </label>
                <textarea
                  id="ct-msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us the container size (5ft, 9ft, 10ft, 12ft, 20ft, 40ft, transportable building or container home) and delivery suburb..."
                  className="w-full p-3 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B0F17]"
                />
              </div>

              {failed && (
                <p role="alert" className="text-sm font-bold text-red-700">
                  We could not send your message. Please contact us on WhatsApp at{' '}
                  {BUSINESS_INFO.whatsappDisplay} instead.
                </p>
              )}
              <button
                type="submit"
                disabled={sending}
                className="h-11 px-6 text-sm font-semibold text-white bg-[#0B0F17] hover:bg-[#182132] rounded-md transition-colors disabled:opacity-60"
              >
                {sending ? 'Sending...' : 'Submit Inquiry'}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Interactive Google Maps Office & Australian Depot Locator */}
      <LocationMapSection mode="hq" onSelectDepotStock={onSelectDepotStock} />
    </section>
  );
}

function PolicyContactBox({
  onNavigate,
  other,
  otherLabel,
}: {
  onNavigate: (route: PageRoute) => void;
  other: PageRoute;
  otherLabel: string;
}) {
  return (
      <article className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="space-y-1.5">
          <h2 className="font-display font-bold text-xl sm:text-2xl">
            Questions About Shipping, Returns or Warranty?
          </h2>
          <p className="text-sm text-slate-300">
            Reach our Australian support and dispatch desk directly for quotes, RAN requests, or
            delivery scheduling.
          </p>
        </div>
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <div>
            <dt className="text-xs text-slate-400">Email</dt>
            <dd className="mt-0.5">
              <a
                href={buildMailtoUrl('')}
                className="font-bold text-white hover:text-[#ea580c] break-all"
              >
                <EmailText />
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">Phone / WhatsApp</dt>
            <dd className="mt-0.5">
              <a
                href={buildWhatsAppUrl(
                  'Hello AIM Shipping Containers Pro, I have a question regarding shipping or returns.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono font-bold text-white hover:text-[#ea580c]"
              >
                {BUSINESS_INFO.whatsappDisplay}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">Head Office</dt>
            <dd className="mt-0.5 text-slate-200">{BUSINESS_INFO.streetAddress}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">Trading Hours</dt>
            <dd className="mt-0.5 text-slate-200">
              Mon–Fri 8am–5pm · Sat 9am–2pm
            </dd>
          </div>
        </dl>
        <div className="flex flex-wrap gap-3 pt-1">
          <RouteLink
 route={{ name: 'contact' }}
 onNavigate={() => onNavigate({ name: 'contact' })}
            className="h-10 px-5 text-xs sm:text-sm font-bold text-white bg-[#ea580c] hover:bg-[#c2410c] rounded-lg transition-colors"
          >
            Contact Support Desk
          </RouteLink>
          <RouteLink
 route={other}
 onNavigate={() => onNavigate(other)}
            className="h-10 px-5 text-xs sm:text-sm font-bold text-slate-200 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
          >
            {otherLabel}
          </RouteLink>
          <RouteLink
 route={{ name: 'faq' }}
 onNavigate={() => onNavigate({ name: 'faq' })}
            className="h-10 px-5 text-xs sm:text-sm font-bold text-slate-200 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
          >
            Read FAQ
          </RouteLink>
          <RouteLink
 route={{ name: 'shop' }}
 onNavigate={() => onNavigate({ name: 'shop' })}
            className="h-10 px-5 text-xs sm:text-sm font-bold text-slate-200 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
          >
            Back to Container Shop
          </RouteLink>
        </div>
      </article>
  );
}

export function ShippingPolicyView({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  const deliveryTimeframes = [
    {
      zone: 'Local Depot / Main Center',
      estimate: '1–3 business days',
      method: 'Door-to-door / Tilt-tray delivery',
    },
    {
      zone: 'Major Cities (NSW, VIC, QLD, WA, SA)',
      estimate: '2–5 business days',
      method: 'Door-to-door delivery',
    },
    {
      zone: 'Nationwide Delivery (All Australian States)',
      estimate: '3–7 business days',
      method: 'Door-to-door / Carrier freight',
    },
    {
      zone: 'Rural / Remote Areas',
      estimate: '5–10 business days',
      method: 'Carrier freight + collection point',
    },
    {
      zone: 'New Zealand',
      estimate: '7–14 business days',
      method: 'International freight',
    },
    {
      zone: 'International (UK, US, EU & more)',
      estimate: '10–21 business days',
      method: 'International freight',
    },
  ];

  const dispatchSteps = [
    {
      step: '1',
      title: 'Order Confirmation',
      desc: `You receive an order confirmation via email once payment is confirmed through your Official GST Tax Invoice.`,
    },
    {
      step: '2',
      title: 'Processing (1–2 Business Days)',
      desc: 'Our depot team verifies your order details, completes a pre-dispatch inspection, and books the appropriate tilt-tray, side-loader, or carrier.',
    },
    {
      step: '3',
      title: 'Dispatch Notification',
      desc: 'Once dispatched, we send your carrier details and dispatch reference number via email and WhatsApp.',
    },
    {
      step: '4',
      title: 'In Transit',
      desc: 'Receive carrier progress updates and an SMS delivery window confirmation on the day of delivery.',
    },
    {
      step: '5',
      title: 'Delivery & Signature',
      desc: 'Inspect the goods upon arrival before signing the waybill. Note any visible damage directly on the delivery paperwork.',
    },
  ];

  // PO box ranges are left out: a truck cannot deliver to them.
  const large = deliveryZones('40ft');
  const areas: Record<string, string> = {
    '08': 'Northern Territory', '20': 'Sydney metro', '23': 'Regional NSW and ACT', '30': 'Melbourne metro',
    '32': 'Regional Victoria', '40': 'Brisbane metro', '42': 'Regional Queensland', '50': 'Adelaide metro',
    '52': 'Regional South Australia', '60': 'Perth metro', '62': 'Regional Western Australia', '70': 'Tasmania',
  };
  const feeRows = deliveryZones('20ft').flatMap((z, i) =>
    areas[z.from]
      ? [{
          area: areas[z.from],
          postcodes: `${z.from}00–${z.to}99`,
          fees: [z.tiltTrayFee, z.sideLoaderFee, large[i].tiltTrayFee, large[i].sideLoaderFee],
        }]
      : []
  );

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
      <div className="space-y-4 border-b border-slate-200 pb-8">
        <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#ea580c] uppercase tracking-[0.16em]">
          <Truck className="w-4 h-4" aria-hidden="true" />
          <span>Shipping &amp; Delivery</span>
        </div>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#0f172a]">Shipping &amp; Delivery Policy</h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
          Where we deliver, which truck you need, how long it takes and what it costs. This policy applies to every order placed with {BUSINESS_INFO.brandName} (ABN {BUSINESS_INFO.abn}).
        </p>
      </div>

      <div id="shipping-policy" className="scroll-mt-24 space-y-6">

        {/* Shipping Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
            <Truck className="w-5 h-5 text-[#ea580c]" aria-hidden="true" />
            <p className="text-sm font-bold text-[#0f172a]">Nationwide Delivery</p>
            <p className="text-xs text-slate-600">All Australian states &amp; territories</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
            <Clock className="w-5 h-5 text-[#ea580c]" aria-hidden="true" />
            <p className="text-sm font-bold text-[#0f172a]">3–7 Working Days</p>
            <p className="text-xs text-slate-600">Standard domestic delivery estimate</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
            <PackageCheck className="w-5 h-5 text-[#ea580c]" aria-hidden="true" />
            <p className="text-sm font-bold text-[#0f172a]">Carrier Updates</p>
            <p className="text-xs text-slate-600">Sent directly via email &amp; WhatsApp</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
            <Globe className="w-5 h-5 text-[#ea580c]" aria-hidden="true" />
            <p className="text-sm font-bold text-[#0f172a]">International Freight</p>
            <p className="text-xs text-slate-600">Available on request (NZ, UK, US, EU)</p>
          </div>
        </div>

        <div className="space-y-5">
          {/* 1. Where We Deliver */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h2 className="font-display font-bold text-lg text-[#0f172a]">
              1. Where We Deliver
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              <strong>Domestic Delivery (Australia):</strong> We deliver across all Australian
              states and territories — <strong>NSW, VIC, QLD, WA, SA, TAS, ACT, and NT</strong> —
              including metro hubs, regional towns, farms, and construction sites.
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">
              <strong>International Shipping:</strong> International orders (including New Zealand,
              the UK, US, EU, and other destinations) are quoted on a case-by-case basis. Email{' '}
              <a
                href={buildMailtoUrl('')}
                className="font-bold text-[#0f172a] underline hover:text-[#ea580c]"
              >
                <EmailText />
              </a>{' '}
              for freight pricing and export documentation.
            </p>
          </article>

          {/* Depots and trucks */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h2 className="font-display font-bold text-lg text-[#0f172a]">
              2. Depots, Tilt-Tray &amp; Side-Loader Delivery
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              <strong>Dispatch depots:</strong> {BUSINESS_INFO.depots.join(', ')}. Your order leaves from the depot
              nearest to your postcode that holds the stock.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
              <li>
                <strong>Tilt-tray:</strong> the tray tilts and the container slides off the back in a straight line.
                Allow at least 15 metres of straight clearance, 3.2 metres of width and 4.5 metres of height.
              </li>
              <li>
                <strong>Side-loader:</strong> lifts the container off sideways. It needs firm, level ground beside the
                drop zone and room for the stabiliser legs.
              </li>
            </ul>
            <p className="text-sm text-slate-700">
              Not sure which truck fits? Send us site photos and we will confirm access.
            </p>
          </article>

          {/* 2. Delivery Timeframes */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="font-display font-bold text-lg text-[#0f172a]">
              3. Delivery Timeframes
            </h2>
            <p className="text-sm text-slate-600">
              Estimated delivery timeframes below apply <strong>after order dispatch</strong>:
            </p>
            <div className="overflow-x-auto border border-slate-200 rounded-lg">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-[#0f172a] text-white text-xs uppercase tracking-wider">
                  <tr>
                    <th className="py-3 px-4 font-bold">Region / Destination</th>
                    <th className="py-3 px-4 font-bold">Estimated Timeframe</th>
                    <th className="py-3 px-4 font-bold">Delivery Method</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {deliveryTimeframes.map((row) => (
                    <tr key={row.zone} className="hover:bg-slate-50">
                      <td className="py-3 px-4 font-semibold text-[#0f172a]">{row.zone}</td>
                      <td className="py-3 px-4 font-mono font-bold text-[#ea580c] whitespace-nowrap">
                        {row.estimate}
                      </td>
                      <td className="py-3 px-4 text-slate-600">{row.method}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              Tasmania usually takes 7–12 business days and the Northern Territory 8–14 business days. The postcode
              estimator on each product page shows the estimate for your address.
            </p>
            <p className="text-xs text-slate-500 leading-relaxed">
              Delivery timeframes are estimates only and may vary due to carrier capacity, public
              holidays, severe weather events, site access constraints, or customs clearance on
              international shipments.
            </p>
          </article>

          {/* 3. Shipping Costs */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h2 className="font-display font-bold text-lg text-[#0f172a]">
              4. Shipping Costs
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Shipping fees are calculated based on your delivery destination, product weight,
              dimensions, and required unloading method (tilt-tray, side-loader, Hiab crane, or
              standard courier), and are clearly confirmed on your official quote or GST tax invoice
              before payment is arranged.
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">
              <strong>How the postcode fee is worked out:</strong> your postcode sets the delivery zone, then the fee
              depends on unit size and truck type. The fee applies to each unit ordered. Units over 20ft use the 40ft
              rate, and if an order mixes sizes, the larger rate applies to every unit. These are the same fees the cart and checkout use, in AUD inc GST.
            </p>
            <div className="overflow-x-auto border border-slate-200 rounded-lg">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-[#0f172a] text-white text-xs uppercase tracking-wider">
                  <tr>
                    <th className="py-3 px-4 font-bold">Postcodes</th>
                    <th className="py-3 px-4 font-bold">Tilt-tray, up to 20ft</th>
                    <th className="py-3 px-4 font-bold">Side-loader, up to 20ft</th>
                    <th className="py-3 px-4 font-bold">Tilt-tray, 40ft</th>
                    <th className="py-3 px-4 font-bold">Side-loader, 40ft</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {feeRows.map((row) => (
                    <tr key={row.postcodes}>
                      <td className="py-3 px-4 font-semibold text-[#0f172a]">
                        {row.area}
                        <span className="block text-xs font-mono text-slate-500">{row.postcodes}</span>
                      </td>
                      {row.fees.map((fee, i) => (
                        <td key={i} className="py-3 px-4 font-mono">
                          {formatCurrencyAud(fee)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-500">
              If your site needs different equipment, such as a crane, we confirm the cost with you before you pay.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
              <li>
                <strong>Standard Domestic Delivery:</strong> Competitive depot-to-site rates across
                Australia.
              </li>
              <li>
                <strong>Express / Priority Dispatch:</strong> Available on request subject to
                carrier availability.
              </li>
              <li>
                <strong>Promotional Offers:</strong> Occasional free-shipping promotions may apply
                to selected accessories and equipment.
              </li>
              <li>
                <strong>International Orders:</strong> Quoted individually. Any customs duties,
                import taxes, or port clearance fees are payable by the customer.
              </li>
            </ul>
          </article>

          {/* 4. Order Processing & Dispatch */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="font-display font-bold text-lg text-[#0f172a]">
              5. Order Processing &amp; Dispatch
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {dispatchSteps.map((item) => (
                <div
                  key={item.step}
                  className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-1.5"
                >
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#0f172a] text-[#ea580c] text-xs font-black font-mono">
                    {item.step}
                  </span>
                  <p className="text-xs font-extrabold text-[#0f172a]">{item.title}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </article>

          {/* 5. Dispatch & Delivery Updates */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-2.5">
            <h2 className="font-display font-bold text-lg text-[#0f172a]">
              6. Dispatch &amp; Delivery Updates
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Your carrier name and dispatch reference number are sent directly via email and
              WhatsApp once your order leaves the yard, followed by an SMS delivery window on the
              day of arrival. If you have not received dispatch details within{' '}
              <strong>2 business days</strong> of confirmed invoice payment, please contact{' '}
              <a
                href={buildMailtoUrl('')}
                className="font-bold text-[#0f172a] underline hover:text-[#ea580c]"
              >
                <EmailText />
              </a>
              .
            </p>
          </article>

          {/* 6. Delivery Address Accuracy */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h2 className="font-display font-bold text-lg text-[#0f172a]">
              7. Delivery Address Accuracy
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              To prevent delays or re-delivery charges, please ensure your order includes:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
              <li>Recipient full name and reachable Australian contact phone number</li>
              <li>Complete street address (including unit, lot, complex name, and suburb)</li>
              <li>City, state, and postcode</li>
              <li>
                Special site instructions (gate codes, overhead powerline/tree clearances,
                truck turning access, and site operating hours)
              </li>
            </ul>
            <p className="text-xs text-slate-500">
              Re-delivery or waiting-time fees apply where incorrect, incomplete, or inaccessible
              delivery details are provided.
            </p>
          </article>

          {/* 7. Failed Delivery Attempts */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-2.5">
            <h2 className="font-display font-bold text-lg text-[#0f172a]">
              8. Failed Delivery Attempts
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              If no one is available to accept delivery, the address or contact number is incorrect,
              site access is unsafe, or delivery is refused, the carrier will attempt one redelivery
              or hold the shipment at the nearest collection depot. Repeated failed attempts result
              in the item being returned to our yard, and re-shipping or storage fees may apply.
            </p>
          </article>

          {/* 8. Damaged or Lost Shipments */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h2 className="font-display font-bold text-lg text-[#0f172a]">
              9. Damaged or Lost Shipments
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              All shipments are insured against loss or damage in transit. Please inspect your goods
              before signing the carrier&apos;s waybill:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
              <li>Note any visible damage directly on the delivery waybill before signing.</li>
              <li>Take clear, dated photographs of the item and any affected packaging.</li>
              <li>
                Report transit damage within <strong>48 hours</strong> of delivery to{' '}
                <a
                  href={buildMailtoUrl('')}
                  className="font-bold text-[#0f172a] underline hover:text-[#ea580c]"
                >
                  <EmailText />
                </a>
                .
              </li>
              <li>
                If a shipment shows no movement for <strong>5 or more business days</strong>,
                contact us immediately so we can launch a formal carrier investigation.
              </li>
            </ul>
          </article>

          {/* 9. Depot Pickup */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-2.5">
            <h2 className="font-display font-bold text-lg text-[#0f172a]">
              10. Depot Pickup (Free of Charge)
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Local collection is available <strong>free of charge ($0)</strong> by prior
              appointment during trading hours. Please bring your order confirmation / paid GST tax
              invoice and valid photo ID. Arrange pickup via WhatsApp at{' '}
              <a
                href={buildWhatsAppUrl(
                  'Hello AIM Shipping Containers Pro, I would like to book a depot pickup.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono font-bold text-[#0f172a] underline hover:text-[#ea580c]"
              >
                {BUSINESS_INFO.whatsappDisplay}
              </a>{' '}
              or email{' '}
              <a
                href={buildMailtoUrl('')}
                className="font-bold text-[#0f172a] underline hover:text-[#ea580c]"
              >
                <EmailText />
              </a>
              .
            </p>
          </article>

          {/* 10. Customs & Import Duties */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-2.5">
            <h2 className="font-display font-bold text-lg text-[#0f172a]">
              11. Customs &amp; Import Duties (International Orders)
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              For international deliveries, the buyer is responsible for all destination customs
              duties, import taxes, quarantine charges, and brokerage fees. We supply full
              commercial invoices and export shipping documentation to assist clearance; customs
              holding times remain outside our control.
            </p>
          </article>

          {/* 11. Public Holidays & Working Hours */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-2.5">
            <h2 className="font-display font-bold text-lg text-[#0f172a]">
              12. Public Holidays &amp; Working Hours
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Orders placed on weekends or public holidays are processed on the next business day.
              Standard deliveries do not operate on Sundays or public holidays.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <p className="font-bold text-[#0f172a]">Monday – Friday</p>
                <p className="font-mono text-slate-700 mt-0.5">8:00 AM – 5:00 PM</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <p className="font-bold text-[#0f172a]">Saturday</p>
                <p className="font-mono text-slate-700 mt-0.5">9:00 AM – 2:00 PM</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <p className="font-bold text-[#0f172a]">Sunday &amp; Public Holidays</p>
                <p className="text-slate-600 mt-0.5">Closed</p>
              </div>
            </div>
          </article>

          {/* 12. Changes to This Policy */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
            <h2 className="font-display font-bold text-lg text-[#0f172a]">
              13. Changes to This Shipping Policy
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              We may update this Shipping &amp; Delivery Policy from time to time to reflect depot
              schedules, carrier requirements, or service improvements. The latest version is always
              published on this page.
            </p>
          </article>
        </div>
      </div>

      <PolicyContactBox onNavigate={onNavigate} other={{ name: 'refund' }} otherLabel="Returns and Refund Policy" />
    </section>
  );
}

export function RefundPolicyView({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  const returnSteps = [
    {
      step: '1',
      title: 'Contact Us Within 7 Days',
      desc: `Email us or message us on WhatsApp at ${BUSINESS_INFO.whatsappDisplay} within 7 days of receiving your order.`,
    },
    {
      step: '2',
      title: 'Share Order Details',
      desc: 'Provide your order or invoice number, the item name, the reason for the return, and clear photos if the item arrived damaged or defective.',
    },
    {
      step: '3',
      title: 'Receive Return Authorisation (RAN)',
      desc: 'Our team issues a Return Authorisation Number (RAN) and step-by-step return instructions within 48 hours.',
    },
    {
      step: '4',
      title: 'Pack & Return Securely',
      desc: 'Keep items in original packaging with your RAN clearly marked and return them to the depot address provided in your authorisation.',
    },
    {
      step: '5',
      title: 'Inspection & Refund',
      desc: 'Once received and inspected, approved refunds are processed within 7–14 business days via EFT/bank transfer.',
    },
  ];

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
      <div className="space-y-4 border-b border-slate-200 pb-8">
        <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#ea580c] uppercase tracking-[0.16em]">
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Returns &amp; Refunds</span>
        </div>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#0f172a]">Returns &amp; Refund Policy</h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
          How to cancel an order, check a delivery, return an item and get a refund. This policy applies to every order placed with {BUSINESS_INFO.brandName} (ABN {BUSINESS_INFO.abn}).
        </p>
      </div>

      <div id="refund-policy" className="scroll-mt-24 space-y-6-2">

        {/* Refund Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
            <Clock className="w-5 h-5 text-[#ea580c]" aria-hidden="true" />
            <p className="text-sm font-bold text-[#0f172a]">7-Day Window</p>
            <p className="text-xs text-slate-600">To request a return on eligible items</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
            <PackageCheck className="w-5 h-5 text-[#ea580c]" aria-hidden="true" />
            <p className="text-sm font-bold text-[#0f172a]">Original Condition</p>
            <p className="text-xs text-slate-600">Unused &amp; in original packaging</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
            <RotateCcw className="w-5 h-5 text-[#ea580c]" aria-hidden="true" />
            <p className="text-sm font-bold text-[#0f172a]">7–14 Business Days</p>
            <p className="text-xs text-slate-600">Refund processing after inspection</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
            <ShieldCheck className="w-5 h-5 text-[#ea580c]" aria-hidden="true" />
            <p className="text-sm font-bold text-[#0f172a]">Warranty Cover</p>
            <p className="text-xs text-slate-600">Backed by Australian Consumer Law</p>
          </div>
        </div>

        <div className="space-y-5">
          {/* 1. Return Eligibility */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h2 className="font-display font-bold text-lg text-[#0f172a]">
              1. Return Eligibility
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              You may request a return or refund if your item:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
              <li>Arrived damaged or defective</li>
              <li>Was the wrong product shipped</li>
              <li>Is eligible for change of mind within <strong>7 days</strong> of receiving delivery</li>
              <li>Does not match the description shown on our website</li>
            </ul>
            <p className="text-sm text-slate-600 leading-relaxed">
              All returned items must be <strong>unused</strong>, in their{' '}
              <strong>original packaging and condition</strong>, and accompanied by valid proof of
              purchase (order number or GST tax invoice).
            </p>
          </article>

          {/* Container inspection */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h2 className="font-display font-bold text-lg text-[#0f172a]">
              2. Inspecting a Container on Delivery
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Before you sign the delivery paperwork, check that the container matches your invoice:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
              <li>Frame, corner castings and floor are sound</li>
              <li>Doors open, close and lock, and the door seals are intact</li>
              <li>No daylight shows through the roof or walls with the doors closed</li>
              <li>The size, colour and fitted extras are what you ordered</li>
            </ul>
            <p className="text-sm text-slate-700 leading-relaxed">
              If a container has a structural fault, or one described as wind and watertight lets in water, it does not
              match its description. Tell us and we will repair it, replace it or refund you, as the Australian Consumer
              Law requires. Please report it within 48 hours where you can. A fault you could not see on delivery is
              still covered by your consumer law rights after that time.
            </p>
          </article>

          {/* 2. Non-Returnable Items */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h2 className="font-display font-bold text-lg text-[#0f172a]">
              3. Non-Returnable Items
            </h2>
            <p className="text-sm text-slate-700">The following items cannot be returned:</p>
            <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
              <li>Items that have been used, modified, customer-damaged, or show normal wear</li>
              <li>Items reported more than <strong>7 days</strong> after delivery (outside a valid warranty claim)</li>
              <li>Items missing original packaging, accessories, keys, or documentation</li>
              <li>Customised, modified-to-order, or special-order units</li>
              <li>Gift cards or promotional vouchers</li>
            </ul>
          </article>

          {/* 3. How to Request a Return */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="font-display font-bold text-lg text-[#0f172a]">
              4. How to Request a Return
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {returnSteps.map((item) => (
                <div
                  key={item.step}
                  className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-1.5"
                >
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#0f172a] text-[#ea580c] text-xs font-black font-mono">
                    {item.step}
                  </span>
                  <p className="text-xs font-extrabold text-[#0f172a]">{item.title}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </article>

          {/* 4. Refund Methods */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h2 className="font-display font-bold text-lg text-[#0f172a]">5. Refund Methods</h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Approved refunds are issued via the original invoice-confirmed payment method —
              typically by <strong>EFT / bank transfer</strong> directly to your nominated
              Australian bank account (PayID or BSB/Account). Please note that your bank may take an
              additional <strong>3–10 business days</strong> to post the funds to your statement.
            </p>
          </article>

          {/* 5. Return Shipping Costs */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h2 className="font-display font-bold text-lg text-[#0f172a]">
              6. Return Shipping Costs
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
              <li>
                <strong>Damaged, Defective, or Wrong Item:</strong> {BUSINESS_INFO.brandName} covers
                the cost of return freight or arranges collection directly.
              </li>
              <li>
                <strong>Change of Mind / No Longer Needed:</strong> The customer is responsible for
                all return shipping and handling costs.
              </li>
            </ul>
            <p className="text-xs text-slate-500">
              We strongly recommend using a tracked and insured freight service for any return, as
              we cannot accept liability for items lost or damaged in return transit.
            </p>
          </article>

          {/* 6. Damaged or Defective Items */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-[#ea580c] shrink-0" aria-hidden="true" />
              <h2 className="font-display font-bold text-lg text-[#0f172a]">
                7. Damaged or Defective Items
              </h2>
            </div>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
              <li>
                Report shipping damage within <strong>48 hours</strong> of receiving your delivery.
              </li>
              <li>Attach clear photos of the defect or damage along with your invoice number.</li>
              <li>
                <strong>Do not attempt repairs yourself</strong>, as unauthorised repairs may void
                your warranty cover.
              </li>
              <li>Keep all original packaging and documentation until the claim is resolved.</li>
              <li>
                Once verified, we arrange a repair, replacement, or refund as appropriate.
              </li>
            </ul>
          </article>

          {/* 7. Exchanges */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-2.5">
            <h2 className="font-display font-bold text-lg text-[#0f172a]">8. Exchanges</h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Exchanges follow the same return authorisation process above. Items must be unused and
              in their original packaging. Any price difference between the original and replacement
              item will be invoiced or refunded, and additional shipping fees may apply.
            </p>
          </article>

          {/* 8. Warranty Claims */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h2 className="font-display font-bold text-lg text-[#0f172a]">9. Warranty Claims</h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Applicable manufacturer warranties cover manufacturing defects, faulty workmanship, and
              components that fail under normal intended use. Warranties do not cover:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
              <li>Misuse, accidents, improper loading, or unauthorised modifications</li>
              <li>Normal wear and tear</li>
              <li>Damage caused by extreme weather, flooding, or improper storage/foundations</li>
            </ul>
          </article>

          {/* 9. Order Cancellations */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-2.5">
            <h2 className="font-display font-bold text-lg text-[#0f172a]">
              10. Order Cancellations
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Orders cancelled <strong>before dispatch</strong> qualify for a full refund. Once an
              order has left our depot, the standard return process applies. Please contact{' '}
              <a
                href={buildMailtoUrl('')}
                className="font-bold text-[#0f172a] underline hover:text-[#ea580c]"
              >
                <EmailText />
              </a>{' '}
              or WhatsApp{' '}
              <a
                href={buildWhatsAppUrl(
                  'Hello AIM Shipping Containers Pro, I need to cancel or amend an order before dispatch.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono font-bold text-[#0f172a] underline hover:text-[#ea580c]"
              >
                {BUSINESS_INFO.whatsappDisplay}
              </a>{' '}
              immediately if you need to change or cancel an order.
            </p>
          </article>

          {/* 10. Late or Missing Refunds */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-2.5">
            <h2 className="font-display font-bold text-lg text-[#0f172a]">
              11. Late or Missing Refunds
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              If you have not received an approved refund after 14 business days: (1) re-check your
              bank account statement, (2) contact your bank as clearing times vary, and (3) email us
              at{' '}
              <a
                href={buildMailtoUrl('')}
                className="font-bold text-[#0f172a] underline hover:text-[#ea580c]"
              >
                <EmailText />
              </a>{' '}
              with your invoice number so we can send your remittance receipt.
            </p>
          </article>

          {/* 11. Australian Consumer Law */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-2.5">
            <h2 className="font-display font-bold text-lg text-[#0f172a]">
              12. Your Rights Under Australian Consumer Law (ACL)
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Our goods come with guarantees that cannot be excluded under the{' '}
              <strong>Australian Consumer Law (ACL)</strong>. Products must be of acceptable quality
              and fit for the purpose for which they are sold. For major failures or defective
              goods, you are entitled to a repair, replacement, or refund in accordance with your
              statutory rights.
            </p>
          </article>

          {/* 12. Changes to This Policy */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
            <h2 className="font-display font-bold text-lg text-[#0f172a]">
              13. Changes to This Refund Policy
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              We reserve the right to update this Refund &amp; Returns Policy at any time. The most
              current version is always published on this page.
            </p>
          </article>
        </div>
      </div>

      <PolicyContactBox onNavigate={onNavigate} other={{ name: 'shipping' }} otherLabel="Shipping and Delivery Policy" />
    </section>
  );
}

