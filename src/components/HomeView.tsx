import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Mail,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  BUSINESS_INFO,
  CATEGORY_SEO_DIRECTORY,
  COAST_TO_COAST_IMAGE,
  CONTAINER_PRODUCTS,
  FAQ_ITEMS,
  HERO_SLIDESHOW_IMAGES,
} from '../data/catalog';
import { CategoryId, DepotLocation, PageRoute } from '../types';
import {
  buildMailtoUrl,
  buildQuickProductWhatsAppMessage,
  buildWhatsAppUrl,
  formatAud,
} from '../utils/orders';
import { CollectionSlideItem, CollectionSlideshow } from './CollectionSlideshow';
import { LocationMapSection } from './LocationMapSection';
import { SafeImage } from './SafeImage';
import { TrustpilotReviewsSection } from './TrustpilotReviewsSection';

const RECENT_FEATURED_PRODUCT_IDS = [
  'prod-20ft-mobile-office-trailer',
  'prod-20ft-hc-observation',
  'prod-20ft-refurb-office',
  'prod-20ft-swimming-pool',
  'prod-10ft-reefer',
];

const FEATURED_SLIDESHOW_ITEMS: CollectionSlideItem[] = [
  ...RECENT_FEATURED_PRODUCT_IDS.map((id) => CONTAINER_PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((prod) => ({
      id: prod.id,
      label: prod.name,
      subtitle: prod.shortDescription,
      priceSummary: `${formatAud(prod.priceAud)} inc. GST`,
      image: prod.image,
      imageAlt: prod.imageAlt,
      route: { name: 'product' as const, slug: prod.slug },
    })),
  ...CATEGORY_SEO_DIRECTORY.map((cat) => ({
    id: cat.slug,
    label: cat.label,
    subtitle: cat.targetKeywords,
    priceSummary: cat.priceSummary,
    image: cat.image,
    imageAlt: cat.imageAlt,
    route: { name: 'shop' as const, categorySlug: cat.slug },
  })),
];

interface HomeViewProps {
  onNavigate: (route: PageRoute, depotFilter?: DepotLocation) => void;
}

export function HomeView({ onNavigate }: HomeViewProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [activeHeroSlide, setActiveHeroSlide] = useState<number>(0);

  useEffect(() => {
    if (HERO_SLIDESHOW_IMAGES.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveHeroSlide((prev) => (prev + 1) % HERO_SLIDESHOW_IMAGES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  // Hero Quick Quote & Stock Finder State
  const [heroCategory, setHeroCategory] = useState<CategoryId>('new-containers');
  const matchingHeroProducts = CONTAINER_PRODUCTS.filter((p) => p.categoryId === heroCategory);
  const [heroProductId, setHeroProductId] = useState<string>(CONTAINER_PRODUCTS[0].id);
  const selectedHeroProduct =
    matchingHeroProducts.find((p) => p.id === heroProductId) || matchingHeroProducts[0];
  const [heroDepot, setHeroDepot] = useState<DepotLocation>('Melbourne (VIC)');

  const handleHeroCategorySwitch = (cat: CategoryId) => {
    setHeroCategory(cat);
    const firstMatch = CONTAINER_PRODUCTS.find((p) => p.categoryId === cat);
    if (firstMatch) setHeroProductId(firstMatch.id);
  };

  const heroInquiryMessage = selectedHeroProduct.isQuoteOnly
    ? `Hello AIMSHIPPINGCONTAINERSPRO, I would like a custom quote for ${selectedHeroProduct.name} from ${heroDepot}.`
    : buildQuickProductWhatsAppMessage({
        productName: selectedHeroProduct.name,
        variantLabel: selectedHeroProduct.variants[0].label,
        depot: heroDepot,
        priceAud: selectedHeroProduct.priceAud,
      });
  const heroWhatsAppUrl = buildWhatsAppUrl(heroInquiryMessage);
  const heroEmailUrl = buildMailtoUrl(
    `Quote Request: ${selectedHeroProduct.name} (${heroDepot})`,
    heroInquiryMessage
  );

  return (
    <div className="bg-[#F7F5F0]">
      {/* Section 1: Obsidian & Champagne Gold Architectural Showcase Hero */}
      <section className="relative bg-[#0B0F17] text-white overflow-hidden">
        {/* Background Port & Ocean Vessel Slideshow + Cinematic Scrim */}
        <div className="absolute inset-0">
          {HERO_SLIDESHOW_IMAGES.map((slide, idx) => {
            const isActive = idx === activeHeroSlide;
            return (
              <div
                key={slide.src}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <SafeImage
                  src={slide.src}
                  alt={slide.alt}
                  className={`w-full h-full object-cover ${slide.objectPosition} brightness-110 contrast-[1.04] saturate-[1.15] transition-transform duration-[6500ms] ease-out ${
                    isActive ? 'scale-105' : 'scale-100'
                  }`}
                />
              </div>
            );
          })}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#080B11]/68 via-[#0B0F17]/36 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#080B11]/45 via-transparent to-[#080B11]/18"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,220,120,0.16),transparent_55%)]"
          />
        </div>

        {/* Sleek Obsidian Registered Australian Business & ABN Verification Strip */}
        <div className="relative bg-[#080B11]/88 backdrop-blur-sm border-b border-[#D4AF37]/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
              <span className="font-bold text-white">Registered Australian Business</span>
              <span aria-hidden="true" className="text-[#D4AF37]/60">
                ·
              </span>
              <span className="font-mono font-semibold text-[#F0D78C] tracking-wide">
                ABN {BUSINESS_INFO.abn}
              </span>
              <span aria-hidden="true" className="text-slate-600 hidden md:inline">
                ·
              </span>
              <span className="hidden md:inline text-slate-400">
                {BUSINESS_INFO.streetAddress}
              </span>
            </div>

            <a
              href={BUSINESS_INFO.abnLookupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F0D78C] hover:text-white underline underline-offset-4 decoration-[#D4AF37]/60 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>Verify ABN on ABR Lookup</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Editorial Headline + Refined Actions */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs sm:text-sm font-bold tracking-wide text-[#F0D78C]">
                Australian Yard Direct Sales &amp; Hire · Perth WA, Melbourne VIC, Brisbane QLD,
                Sydney NSW &amp; Adelaide SA
              </p>

              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.06] tracking-tight text-white text-balance">
                Architectural Steel &amp;{' '}
                <span className="text-gold-gradient italic font-extrabold">Shipping Containers</span>{' '}
                Built for Australia
              </h1>

              <p className="text-base sm:text-lg text-slate-200/95 leading-relaxed max-w-2xl">
                New one-trip &amp; mini containers from A$2,200 (5ft–40ft High Cube), weekly hire
                from A$24.20/wk inc. GST, Black 1500 Ute Canopies (A$2,000), 9m³ Walk-In Skip Bins
                (A$3,450), 1T Electric Forklifts (A$11,500), aluminium loading ramps (A$590+),
                transportable buildings &amp; designer container homes from A$19,900 inc. GST.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'shop' })}
                  className="btn-gold-shimmer h-12 px-7 text-sm font-bold rounded-md inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <span>Explore All Stock</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'shop', categorySlug: 'container-homes' })
                  }
                  className="h-12 px-5 text-sm font-semibold text-[#F0D78C] bg-[#0B0F17]/60 hover:bg-white/10 border border-[#D4AF37]/45 hover:border-[#F0D78C] rounded-md transition-colors whitespace-nowrap backdrop-blur-sm"
                >
                  Container Homes ($19,900+)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'shop', categorySlug: 'new-shipping-containers' })
                  }
                  className="h-12 px-5 text-sm font-bold text-white bg-white/8 hover:bg-white/15 border border-white/20 rounded-md transition-colors whitespace-nowrap backdrop-blur-sm"
                >
                  New Containers ($2,200+)
                </button>
              </div>
            </div>

            {/* Right Column: Frosted Obsidian Glass Quick Yard Stock & Price Finder */}
            <div className="lg:col-span-5 obsidian-glass text-white rounded-xl p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#D4AF37]/25">
                <h2 className="font-display font-extrabold text-xl text-white">
                  Instant Stock &amp; Price Finder
                </h2>
                <span className="font-mono text-xs font-bold text-[#F0D78C]">
                  AUD Inc. GST
                </span>
              </div>

              {/* Category Switcher */}
              <div className="space-y-2">
                <span className="block text-xs font-bold text-slate-300">
                  1. Category / Type
                </span>
                <div className="flex flex-wrap gap-1 bg-white/5 border border-white/10 p-1 rounded-lg">
                  {[
                    { id: 'new-containers' as CategoryId, label: 'New' },
                    { id: 'container-hire' as CategoryId, label: 'Hire' },
                    { id: 'container-homes' as CategoryId, label: 'Homes' },
                    { id: 'forklift-attachments' as CategoryId, label: 'Forklift' },
                    { id: 'transportable-buildings' as CategoryId, label: 'Transportables' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleHeroCategorySwitch(tab.id)}
                      className={`flex-1 min-w-[82px] py-2 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                        heroCategory === tab.id
                          ? 'bg-[#D4AF37] text-[#0B0F17] shadow-sm'
                          : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Unit Size / Type */}
              <div className="space-y-1.5">
                <label
                  htmlFor="hero-unit-select"
                  className="block text-xs font-bold text-slate-300"
                >
                  2. Model / Attachment / Building
                </label>
                <select
                  id="hero-unit-select"
                  value={selectedHeroProduct.id}
                  onChange={(e) => setHeroProductId(e.target.value)}
                  className="w-full h-11 px-3.5 text-sm bg-[#0B0F17] border border-white/20 rounded-md text-white focus:outline-none focus:border-[#D4AF37]"
                >
                  {matchingHeroProducts.map((p) => (
                    <option key={p.id} value={p.id} className="bg-[#0B0F17] text-white">
                      {p.name} —{' '}
                      {p.isQuoteOnly
                        ? 'Quote-Based'
                        : `From ${formatAud(p.priceAud)}${p.priceUnitSuffix ? ` ${p.priceUnitSuffix}` : ''}`}
                    </option>
                  ))}
                </select>
              </div>

              {/* Delivery Depot */}
              <div className="space-y-1.5">
                <label
                  htmlFor="hero-depot-select"
                  className="block text-xs font-bold text-slate-300"
                >
                  3. Nearest Dispatch Yard
                </label>
                <select
                  id="hero-depot-select"
                  value={heroDepot}
                  onChange={(e) => setHeroDepot(e.target.value as DepotLocation)}
                  className="w-full h-11 px-3.5 text-sm bg-[#0B0F17] border border-white/20 rounded-md text-white focus:outline-none focus:border-[#D4AF37]"
                >
                  {BUSINESS_INFO.depots.map((d) => (
                    <option key={d} value={d} className="bg-[#0B0F17] text-white">
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              {/* Live Price Display */}
              <div className="bg-white/5 border border-[#D4AF37]/25 rounded-lg px-4 py-3.5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-slate-300">Entry Price ({heroDepot})</p>
                  {selectedHeroProduct.isQuoteOnly ? (
                    <p className="font-mono font-semibold text-lg text-[#F0D78C]">
                      From · Get a Quote
                    </p>
                  ) : (
                    <p className="font-mono font-bold text-xl text-white tabular-nums">
                      <span className="text-gold-gradient">
                        {formatAud(selectedHeroProduct.priceAud)}
                      </span>{' '}
                      <span className="text-xs font-bold text-slate-200">
                        {selectedHeroProduct.priceLabelOverride?.includes('inc. GST')
                          ? 'inc GST'
                          : selectedHeroProduct.priceUnitSuffix || 'inc. GST'}
                      </span>
                    </p>
                  )}
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-500/20 border border-emerald-400/50 text-xs font-bold text-emerald-300 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>In Stock</span>
                </span>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'product', slug: selectedHeroProduct.slug })}
                  className="h-11 px-4 text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/18 border border-white/25 rounded-md transition-colors whitespace-nowrap"
                >
                  {selectedHeroProduct.isQuoteOnly ? 'Get a Quote' : 'View Unit & Specs'}
                </button>
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-shimmer h-11 px-3.5 text-xs sm:text-sm font-extrabold rounded-md inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp · Fastest</span>
                </a>
              </div>
              <a
                href={heroEmailUrl}
                className="w-full h-9 px-3 text-xs font-semibold text-[#F0D78C] border border-[#D4AF37]/40 hover:bg-white/10 rounded-md inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">Email Quote: {BUSINESS_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Subtle Hero Background Slideshow Controls */}
          {HERO_SLIDESHOW_IMAGES.length > 1 && (
            <div
              className="mt-8 flex items-center justify-end gap-2"
              role="group"
              aria-label="Hero background slideshow"
            >
              {HERO_SLIDESHOW_IMAGES.map((slide, idx) => {
                const isActive = idx === activeHeroSlide;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    aria-label={`Show hero slide ${idx + 1} of ${HERO_SLIDESHOW_IMAGES.length}`}
                    aria-pressed={isActive}
                    onClick={() => setActiveHeroSlide(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-8 bg-[#D4AF37]'
                        : 'w-2.5 bg-white/40 hover:bg-white/75'
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>

        {/* Full-Width Obsidian & Gold Signature Price Strip Directly Below Hero */}
        <div className="relative bg-[#0E1420] border-t border-[#D4AF37]/30 corrugated-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:divide-x lg:divide-[#D4AF37]/20">
            <button
              type="button"
              onClick={() =>
                onNavigate({ name: 'shop', categorySlug: 'new-shipping-containers' })
              }
              className="text-left group lg:pr-4"
            >
              <p className="font-mono font-bold text-lg text-[#F0D78C] group-hover:text-white transition-colors tabular-nums">
                New · From A$2,200
              </p>
              <p className="text-xs text-slate-300 mt-1">
                5ft $2,200 · 9ft $3,000 · 10ft $4,300 · 20ft $5,500
              </p>
            </button>
            <button
              type="button"
              onClick={() =>
                onNavigate({ name: 'shop', categorySlug: 'transportable-buildings-for-sale' })
              }
              className="text-left group lg:px-6"
            >
              <p className="font-mono font-bold text-lg text-[#F0D78C] group-hover:text-white transition-colors tabular-nums">
                Transportables · A$2,100+
              </p>
              <p className="text-xs text-slate-300 mt-1">
                HDPE Toilet $2,100 · Double Toilet $5,500 · Office $7,500
              </p>
            </button>
            <button
              type="button"
              onClick={() =>
                onNavigate({ name: 'shop', categorySlug: 'forklift-attachments-for-sale' })
              }
              className="text-left group lg:px-6"
            >
              <p className="font-mono font-bold text-lg text-[#F0D78C] group-hover:text-white transition-colors tabular-nums">
                Forklift Gear · A$249+
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Sweepers $249 · Slippers $385+ · Ramps $990+ inc. GST
              </p>
            </button>
            <button
              type="button"
              onClick={() =>
                onNavigate({ name: 'shop', categorySlug: 'shipping-container-hire' })
              }
              className="text-left group lg:pl-6"
            >
              <p className="font-mono font-bold text-lg text-[#F0D78C] group-hover:text-white transition-colors tabular-nums">
                Hire · From A$24.20/wk
              </p>
              <p className="text-xs text-slate-300 mt-1">
                10ft $24.20/wk · 20ft $29.70/wk · 40ft $46.20/wk inc. GST
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* Section 2: Luxury Gallery Category Directory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20 pb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#8C6A1D]">
              Curated Australian Yard Collection
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B0F17] text-balance">
              Containers, Forklift Attachments &amp; Transportable Buildings
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
              Select a category below to inspect yard photography, engineering specifications, and
              transparent AUD pricing inclusive of GST.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'shop' })}
            className="text-sm font-semibold text-[#0B0F17] hover:text-[#8C6A1D] inline-flex items-center gap-1.5 whitespace-nowrap self-start md:self-auto border-b border-[#C8A24D] pb-1 transition-colors"
          >
            <span>Open Full Catalog Archive</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <CollectionSlideshow items={FEATURED_SLIDESHOW_ITEMS} onNavigate={onNavigate} />
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="gold-divider" aria-hidden="true" />
      </div>

      {/* Moved Ready for Immediate Dispatch & Transparent GST-Inclusive Rates to the Blog page */}

      {/* Section 5: Bright Sunlit Coastal Ocean & Container Depot Banner + Nationwide Delivery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-10">
        <div className="relative rounded-2xl overflow-hidden bg-[#0369A1] min-h-[320px] sm:min-h-[360px] flex items-end shadow-xl border border-sky-200/80">
          <SafeImage
            src={COAST_TO_COAST_IMAGE}
            alt="Bright sunlit Australian coastal shipping container terminal beside turquoise ocean with colourful stacked containers, gantry cranes, and cargo ships"
            className="absolute inset-0 w-full h-full object-cover object-[50%_45%] brightness-105 contrast-[1.03] saturate-[1.08]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#062E4E]/78 via-[#075985]/28 to-transparent"
          />
          <div className="relative w-full p-8 sm:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2 drop-shadow-[0_2px_10px_rgba(6,46,78,0.55)]">
              <p className="text-xs font-bold tracking-wider text-[#FEF08A]">
                Coast-to-Coast Logistics Network
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white text-balance">
                Australian Container Depots &amp; Delivery Coverage
              </h2>
              <p className="text-sm sm:text-base text-white/95 leading-relaxed">
                Regular port-to-depot restocking aligned with vessel arrivals, with direct
                tilt-tray, Hiab crane, and side-loader transport nationwide.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'contact' })}
              className="btn-gold-shimmer h-11 px-6 text-sm font-bold rounded-md inline-flex items-center gap-2 whitespace-nowrap self-start md:self-auto shrink-0"
            >
              <span>Request Transport Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <LocationMapSection
          mode="depots"
          lazy={true}
          onSelectDepotStock={(depot) => onNavigate({ name: 'shop' }, depot)}
        />
      </section>

      {/* Section 6: Dramatic Obsidian Midnight Reviews Slideshow */}
      <TrustpilotReviewsSection onNavigate={onNavigate} />

      {/* Section 7: Interactive Frequently Asked Questions Accordion */}
      <section aria-labelledby="home-faq-heading" className="bg-[#F7F5F0]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold tracking-wider text-[#8C6A1D]">
                Buyer Guidance &amp; Policies
              </p>
              <h2
                id="home-faq-heading"
                className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B0F17]"
              >
                Frequently Asked Questions
              </h2>
              <p className="text-sm text-slate-600">
                Answers on Australian container pricing, grading, weekly hire, site access, and
                GST tax invoicing.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'faq' })}
              className="text-sm font-semibold text-[#0B0F17] hover:text-[#8C6A1D] inline-flex items-center gap-1.5 whitespace-nowrap self-start sm:self-auto border-b border-[#C8A24D] pb-1 transition-colors"
            >
              <span>View Full FAQ Page</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="divide-y divide-slate-200 border border-[#D4AF37]/25 rounded-xl bg-white shadow-sm overflow-hidden">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#FAF7EF] transition-colors"
                  >
                    <div>
                      <span className="block text-xs font-bold text-[#8C6A1D] mb-0.5">
                        {item.topic}
                      </span>
                      <span className="font-display font-extrabold text-lg text-[#0B0F17]">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#C8A24D] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed bg-[#FAF7EF]/50">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
