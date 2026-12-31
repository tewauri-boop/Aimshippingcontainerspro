import { ArrowLeft, ArrowRight, CheckCircle2, ChevronDown, Mail, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
  AUSTRALIAN_DELIVERY_REGIONS,
  BLOG_ARTICLES,
  BUSINESS_INFO,
  CATEGORY_SEO_DIRECTORY,
  CONTAINER_PRODUCTS,
  DEPOT_BANNER_IMAGE,
  FAQ_ITEMS,
  SHOP_TAXONOMY,
} from '../data/catalog';
import { CategorySlug, ContainerProduct, DepotLocation, PageRoute } from '../types';
import { buildMailtoUrl, buildWhatsAppUrl, submitToWeb3Forms } from '../utils/orders';
import { LocationMapSection } from './LocationMapSection';
import { ProductCard } from './ProductCard';
import { SafeImage } from './SafeImage';

export function AboutView({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
          <p className="text-xs font-bold text-slate-500">
            {BUSINESS_INFO.streetAddress} · ABN {BUSINESS_INFO.abn}
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F17]">
            About {BUSINESS_INFO.brandName}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Registered in Victoria under business holder {BUSINESS_INFO.holderName} (ABN{' '}
            {BUSINESS_INFO.abn}) and established on {BUSINESS_INFO.foundedDate},{' '}
            {BUSINESS_INFO.brandName} supplies new one-trip and mini shipping containers, rental
            hire units, forklift attachments, transportable buildings, and custom container homes
            across Australia.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            Operating from {BUSINESS_INFO.streetAddress}, we focus on transparent AUD pricing,
            clean structural inspection before dispatch, and flexible payment acceptance including
            Australian Bank Transfer, PayID, Bitcoin (BTC), and Tether (USDT).
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate({ name: 'shop' })}
              className="btn-gold-shimmer h-11 px-5 text-sm font-bold rounded-md"
            >
              Browse Inventory
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'contact' })}
              className="h-11 px-5 text-sm font-semibold text-[#0B0F17] border border-[#0B0F17]/25 hover:border-[#C8A24D] hover:bg-white rounded-md transition-colors"
            >
              Contact Victoria Desk
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 min-h-[280px] rounded-xl overflow-hidden border border-[#D4AF37]/30 bg-[#0B0F17] shadow-lg">
          <SafeImage
            src={DEPOT_BANNER_IMAGE}
            alt="AIMSHIPPINGCONTAINERSPRO coastal Australian container depot at golden hour"
            className="w-full h-full lg:h-full object-cover"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-slate-200 pt-10">
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-2">
          <h2 className="font-display font-extrabold text-base text-[#0B0F17]">
            Australian Depot Coverage
          </h2>
          <p className="text-sm text-slate-600">
            Coordinated pickup and tilt-tray or side-loader delivery from Victoria, Brisbane,
            Sydney, Adelaide, and Perth yards.
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-2">
          <h2 className="font-display font-extrabold text-base text-[#0B0F17]">
            Verified Yard Inspection
          </h2>
          <p className="text-sm text-slate-600">
            Every new one-trip, mini container, hire unit, and transportable building undergoes
            pre-dispatch structural and weather-seal checks before leaving the depot.
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-2">
          <h2 className="font-display font-extrabold text-base text-[#0B0F17]">
            Direct Human Dispatch
          </h2>
          <p className="text-sm text-slate-600">
            Reach our Australian sales desk directly via WhatsApp ({BUSINESS_INFO.whatsappDisplay} —
            fastest response) or email ({BUSINESS_INFO.email}).
          </p>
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
        <button
          type="button"
          onClick={() => onNavigate({ name: 'blog' })}
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-[#0B0F17]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Guides</span>
        </button>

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
          <button
            type="button"
            onClick={() => onNavigate({ name: 'shop' })}
            className="h-11 px-5 text-sm font-semibold text-white bg-[#8C6A1D] hover:bg-[#6E5315] rounded-md whitespace-nowrap"
          >
            View Container Stock
          </button>
        </div>
      </article>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="max-w-2xl space-y-2 mb-10">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F17]">
          Buying & Site Preparation Guides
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

            <button
              type="button"
              onClick={() => onNavigate({ name: 'blog', slug: article.slug })}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8C6A1D] hover:text-[#6E5315] self-start"
            >
              <span>Read Guide</span>
              <ArrowRight className="w-4 h-4" />
            </button>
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
              <button
                type="button"
                onClick={() => onNavigate({ name: 'shop' }, region.dispatchDepot)}
                className="text-xs font-extrabold text-[#0B0F17] hover:text-[#8C6A1D] inline-flex items-center gap-1.5 self-start transition-colors"
              >
                <span>View {region.dispatchDepot} Stock</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C8A24D]" aria-hidden="true" />
              </button>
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
              <button
                type="button"
                onClick={() => onNavigate({ name: 'wholesale' })}
                className="btn-gold-shimmer px-5 py-2.5 text-sm font-bold rounded-md whitespace-nowrap"
              >
                Wholesale Inquiry
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ name: 'finance' })}
                className="px-5 py-2.5 text-sm font-bold text-[#0B0F17] border border-[#0B0F17]/25 hover:border-[#C8A24D] hover:bg-white rounded-md transition-colors whitespace-nowrap"
              >
                Calculate AUD Finance
              </button>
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
                        <button
                          type="button"
                          onClick={() => onNavigate({ name: 'shop', categorySlug: row.slug })}
                          className="font-bold text-[#0B0F17] hover:text-[#8C6A1D] text-left transition-colors"
                        >
                          {row.label}
                        </button>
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
          <button
            type="button"
            onClick={() => onNavigate({ name: 'shop' })}
            className="text-sm font-bold text-[#0B0F17] hover:text-[#8C6A1D] inline-flex items-center gap-1.5 whitespace-nowrap self-start md:self-auto border-b border-[#C8A24D] pb-1 transition-colors"
          >
            <span>Filter by Depot &amp; Sort</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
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
          Frequently Asked Questions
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
              {isOpen && (
                <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-200 rounded-lg p-6">
        <p className="text-sm text-slate-700">
          Have a specific site access or Brisbane / Melbourne delivery question?
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ name: 'contact' })}
          className="h-10 px-5 text-sm font-semibold text-white bg-[#0B0F17] hover:bg-[#182132] rounded-md"
        >
          Ask Our Sales Desk
        </button>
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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    await submitToWeb3Forms({
      subject: `General Container Inquiry — Postcode ${postcode || 'AU'}`,
      name,
      email,
      phone,
      message: `${message}\n\nDelivery Postcode: ${postcode}`,
    });
    setSending(false);
    setSent(true);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F17]">
              Contact Sales & Dispatch
            </h1>
            <p className="text-sm sm:text-base text-slate-600">
              Reach our Australian container team directly for depot availability, delivery quotes,
              or PayID / Bank Transfer / BTC / USDT invoice requests.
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
                href={buildWhatsAppUrl('Hello AIMSHIPPINGCONTAINERSPRO, I have a container inquiry.')}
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
                href={`mailto:${BUSINESS_INFO.email}`}
                className="font-bold text-[#0B0F17] hover:text-[#8C6A1D] inline-flex items-center gap-2 mt-1 break-all"
              >
                <Mail className="w-4 h-4 text-[#8C6A1D] shrink-0" />
                <span>{BUSINESS_INFO.email}</span>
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
                    `Hello AIMSHIPPINGCONTAINERSPRO, my name is ${name} (Email: ${email}, Phone: ${phone}, Postcode ${postcode}). ${message}`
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
                    `Hello AIMSHIPPINGCONTAINERSPRO,\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nPostcode: ${postcode}\n\n${message}`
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

export function ShippingReturnPolicyView({
  onNavigate,
}: {
  onNavigate: (route: PageRoute) => void;
}) {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-8">
      <div className="space-y-3 border-b border-slate-200 pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#8C6A1D] uppercase tracking-wide">
          <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          <span>Returns &amp; Refunds Policy</span>
        </div>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#0B0F17]">
          Shipping and Return Policies
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Thank you for shopping with {BUSINESS_INFO.brandName}. We take pride in the quality of
          our products and strive to provide the best possible service. Please read our returns
          policy carefully before making a purchase.
        </p>
      </div>

      <div className="space-y-6">
        {/* 1. General Returns Policy */}
        <article className="bg-white border border-slate-200 rounded-lg p-6 space-y-3">
          <h2 className="font-display font-bold text-lg text-[#0B0F17]">
            1. General Returns Policy
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed font-semibold">
            All sales are final. We do not accept returns or offer refunds based on &ldquo;change of
            mind.&rdquo;
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            This includes, but is not limited to, cases where a customer decides they no longer want
            the product, have found it elsewhere for a lower price, or have realized they do not
            need the item.
          </p>
        </article>

        {/* 2. Faulty or Not Fit for Purpose */}
        <article className="bg-white border border-slate-200 rounded-lg p-6 space-y-3">
          <h2 className="font-display font-bold text-lg text-[#0B0F17]">
            2. Faulty or Not Fit for Purpose
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            If you receive a product that is faulty, defective, or does not perform the function for
            which it was specifically sold (not fit for purpose), we will work with you to resolve
            the issue.
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
            <li>
              <strong>Reporting:</strong> Please notify us within <strong>5 days</strong> of
              receipt/pickup of any faults.
            </li>
            <li>
              <strong>Resolution:</strong> Depending on the nature of the fault, we will offer a
              replacement, a repair, or a full refund.
            </li>
          </ul>
        </article>

        {/* 3. Discretionary Returns, Exchanges & Restocking Fees */}
        <article className="bg-white border border-slate-200 rounded-lg p-6 space-y-3">
          <h2 className="font-display font-bold text-lg text-[#0B0F17]">
            3. Discretionary Returns, Exchanges &amp; Restocking Fees
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            In exceptional circumstances, {BUSINESS_INFO.brandName} may, at its sole discretion,
            authorize the return or exchange of an item that is <em>not faulty and is fit for purpose</em>.
          </p>
          <p className="text-sm font-bold text-slate-800">
            If a discretionary return or exchange is granted:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
            <li>
              A <strong>20% restocking fee</strong> may be deducted from the final refund amount.
            </li>
            <li>
              The product must be returned in its original, unopened packaging and in &ldquo;as
              new&rdquo; condition. If the item shows signs of use or damage, we reserve the right
              to refuse the return/exchange or increase the restocking fee.
            </li>
          </ul>
        </article>

        {/* 4. Return Methods */}
        <article className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <h2 className="font-display font-bold text-lg text-[#0B0F17]">4. Return Methods</h2>

          <div className="space-y-2">
            <h3 className="font-display font-extrabold text-base text-[#0B0F17]">
              A. Local Pickup Orders
            </h3>
            <p className="text-sm text-slate-600">If you collected your order locally:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
              <li>
                You must return the item in person to our designated pickup location during business
                hours.
              </li>
              <li>Please bring your original receipt or order confirmation.</li>
            </ul>
          </div>

          <div className="space-y-2 pt-3 border-t border-slate-100">
            <h3 className="font-display font-extrabold text-base text-[#0B0F17]">
              B. Shipped Orders
            </h3>
            <p className="text-sm text-slate-600">If your order was delivered via courier/post:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
              <li>
                <strong>Faulty Items:</strong> If the item is confirmed faulty, we will provide a
                prepaid shipping label or reimburse reasonable shipping costs.
              </li>
              <li>
                <strong>Discretionary Returns:</strong> The customer is responsible for all shipping
                costs associated with returning the item to us. We strongly recommend using a tracked
                and insured shipping service, as we cannot be held responsible for items lost or
                damaged in transit.
              </li>
            </ul>
          </div>
        </article>

        {/* 5. Refund Process */}
        <article className="bg-white border border-slate-200 rounded-lg p-6 space-y-3">
          <h2 className="font-display font-bold text-lg text-[#0B0F17]">5. Refund Process</h2>
          <p className="text-sm text-slate-600">Once your return is received and inspected:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
            <li>We will notify you via email regarding the approval or rejection of your refund.</li>
            <li>
              If approved, your refund (minus any applicable restocking fees) will be processed to
              your original method of payment.
            </li>
            <li>
              Please allow <strong>14 business days</strong> for the funds to appear in your
              account.
            </li>
          </ul>
        </article>

        {/* 6. Contact Us */}
        <article className="bg-slate-50 border border-slate-200 rounded-lg p-6 space-y-3">
          <h2 className="font-display font-bold text-lg text-[#0B0F17]">6. Contact Us</h2>
          <p className="text-sm text-slate-600">
            For all return requests or inquiries, please contact our support team at:
          </p>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm pt-1">
            <div>
              <dt className="text-xs text-slate-500">Email</dt>
              <dd>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="font-bold text-[#0B0F17] hover:text-[#8C6A1D] break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Phone / WhatsApp</dt>
              <dd>
                <a
                  href={buildWhatsAppUrl(
                    'Hello AIMSHIPPINGCONTAINERSPRO, I have a question regarding shipping or returns.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono font-semibold text-[#0B0F17] hover:text-[#8C6A1D]"
                >
                  {BUSINESS_INFO.whatsappDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Address</dt>
              <dd className="text-slate-700">{BUSINESS_INFO.streetAddress}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Hours of Operation</dt>
              <dd className="text-slate-700">
                10am to 5pm Mon–Thurs, 10am to 4pm Friday, 10am to 1pm Saturday
              </dd>
            </div>
          </dl>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate({ name: 'contact' })}
              className="h-10 px-4 text-xs sm:text-sm font-semibold text-white bg-[#0B0F17] hover:bg-[#182132] rounded-md"
            >
              Contact Support Desk
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'shop' })}
              className="h-10 px-4 text-xs sm:text-sm font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-md"
            >
              Back to Container Shop
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}

