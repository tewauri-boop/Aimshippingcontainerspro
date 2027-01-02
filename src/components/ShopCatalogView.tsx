import { ArrowRight, CheckCircle2, ExternalLink, Mail, MessageCircle, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  BUSINESS_INFO,
  CATEGORY_SEO_DIRECTORY,
  CONTAINER_PRODUCTS,
  getCategoryMetaBySlug,
} from '../data/catalog';
import {
  CategoryId,
  CategorySlug,
  ContainerProduct,
  DepotLocation,
  SubcategoryId,
} from '../types';
import { buildMailtoUrl, buildWhatsAppUrl } from '../utils/orders';
import { ProductCard } from './ProductCard';
import { SafeImage } from './SafeImage';
import { RouteLink } from './RouteLink';
import { EmailText } from './EmailText';
import { CATEGORY_PAGES } from '../config/pages';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

interface ShopCatalogViewProps {
  initialCategorySlug?: CategorySlug;
  initialCategory?: CategoryId;
  initialSubcategory?: SubcategoryId;
  initialSearchQuery?: string;
  initialDepot?: DepotLocation | 'all';
  onSelectCategorySlug: (slug?: CategorySlug) => void;
  onSelectProduct: (slug: string) => void;
  onQuickAdd: (product: ContainerProduct) => void;
  onGoToContact: () => void;
}

export function ShopCatalogView({
  initialCategorySlug,
  initialCategory,
  initialSubcategory,
  initialSearchQuery = '',
  initialDepot = 'all',
  onSelectCategorySlug,
  onSelectProduct,
  onQuickAdd,
  onGoToContact,
}: ShopCatalogViewProps) {
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<CategorySlug | undefined>(
    initialCategorySlug
  );
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>(
    initialCategory || 'all'
  );
  const [selectedSubcategory, setSelectedSubcategory] = useState<SubcategoryId | 'all'>(
    initialSubcategory || 'all'
  );
  const [selectedDepot, setSelectedDepot] = useState<DepotLocation | 'all'>(initialDepot);
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  useEffect(() => {
    setSelectedCategorySlug(initialCategorySlug);
    setSelectedCategory(initialCategory || 'all');
    setSelectedSubcategory(initialSubcategory || 'all');
    if (initialDepot) setSelectedDepot(initialDepot);
    if (initialSearchQuery) setSearchQuery(initialSearchQuery);
  }, [initialCategorySlug, initialCategory, initialSubcategory, initialDepot, initialSearchQuery]);

  const activeSlugMeta = getCategoryMetaBySlug(selectedCategorySlug);

  const filteredProducts = CONTAINER_PRODUCTS.filter((product) => {
    if (selectedCategorySlug && !product.categorySlugs.includes(selectedCategorySlug)) {
      return false;
    }
    if (!selectedCategorySlug) {
      if (selectedCategory !== 'all' && product.categoryId !== selectedCategory) return false;
      if (selectedSubcategory !== 'all' && product.subcategoryId !== selectedSubcategory) {
        return false;
      }
    }
    if (selectedDepot !== 'all' && !product.depots.includes(selectedDepot)) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const variantText = product.variants.map((v) => v.label).join(' ');
      const specText = product.specOverrides
        ? product.specOverrides.map((s) => `${s.label} ${s.value}`).join(' ')
        : '';
      const haystack =
        `${product.name} ${product.shortDescription} ${product.fullDescription} ${product.subcategoryLabel} ${product.categoryLabel} ${product.categorySlugs.join(' ')} ${product.depots.join(' ')} ${product.sku} ${variantText} ${specText}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') {
      const priceA = a.isQuoteOnly ? Number.MAX_SAFE_INTEGER : a.priceAud;
      const priceB = b.isQuoteOnly ? Number.MAX_SAFE_INTEGER : b.priceAud;
      return priceA - priceB;
    }
    if (sortBy === 'price-desc') {
      const priceA = a.isQuoteOnly ? -1 : a.priceAud;
      const priceB = b.isQuoteOnly ? -1 : b.priceAud;
      return priceB - priceA;
    }
    return Number(b.featured) - Number(a.featured);
  });

  const handlePickCategorySlug = (slug?: CategorySlug) => {
    setSelectedCategorySlug(slug);
    setSelectedCategory('all');
    setSelectedSubcategory('all');
    onSelectCategorySlug(slug);
  };

  return (
    <div className="bg-[#F7F5F0]">
      {/* Obsidian Luxury Archive Banner Header */}
      <div className="bg-[#0B0F17] text-white corrugated-surface border-b border-[#D4AF37]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <p className="font-mono text-xs text-[#F0D78C]">
                Home / Containers &amp; Equipment for Sale
                {activeSlugMeta ? ` / ${activeSlugMeta.label}` : ''}
              </p>
              <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white text-balance">
                {activeSlugMeta
                  ? activeSlugMeta.label
                  : 'Containers, Forklift Attachments & Transportable Buildings'}
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeSlugMeta
                  ? CATEGORY_PAGES[activeSlugMeta.slug].intro
                  : 'Browse inspected 10ft, 20ft & 40ft containers, heavy-duty forklift loading ramps & jibs, plus transportable site offices, glass sales pods, ablution blocks & worker dongas across Perth WA, Melbourne VIC, Brisbane QLD, Sydney NSW & Adelaide SA.'}
              </p>
            </div>

            {activeSlugMeta?.quoteBased ? (
              <button
                type="button"
                onClick={onGoToContact}
                className="btn-gold-shimmer h-11 px-5 text-sm font-bold rounded-md inline-flex items-center gap-2 whitespace-nowrap shrink-0 self-start md:self-auto"
              >
                <span>Get a Custom Build Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <div className="text-left md:text-right shrink-0">
                <p className="text-xs text-slate-400">Australian Yard Direct</p>
                <a
                  href={BUSINESS_INFO.abnLookupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm font-bold text-[#F0D78C] hover:text-white underline underline-offset-4 inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>ABN {BUSINESS_INFO.abn}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main 2-Column Category Sidebar + Container Archive Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sticky Category Sidebar */}
          <aside className="lg:col-span-3 space-y-6 lg:sticky lg:top-24">
            {/* Container Categories List */}
            <div className="bg-white border border-slate-200/90 rounded-lg overflow-hidden shadow-sm">
              <div className="bg-[#0B0F17] px-4 py-3.5 border-b border-[#D4AF37]/30 corrugated-surface">
                <h2 className="font-display font-extrabold text-base text-[#F0D78C]">
                  Equipment Categories
                </h2>
              </div>
              <div className="divide-y divide-slate-100">
                <button
                  type="button"
                  onClick={() => handlePickCategorySlug(undefined)}
                  className={`w-full text-left px-4 py-3 text-sm transition-colors flex items-center justify-between gap-2 ${
                    !selectedCategorySlug && selectedCategory === 'all'
                      ? 'bg-[#D4AF37] text-[#0B0F17] font-bold'
                      : 'text-[#0B0F17] hover:bg-[#FAF7EF] font-bold'
                  }`}
                >
                  <span>All Containers &amp; Equipment</span>
                  <span className="font-mono text-xs tabular-nums">{CONTAINER_PRODUCTS.length}</span>
                </button>

                {CATEGORY_SEO_DIRECTORY.map((catMeta) => {
                  const isActive = selectedCategorySlug === catMeta.slug;
                  const count = CONTAINER_PRODUCTS.filter((p) =>
                    p.categorySlugs.includes(catMeta.slug)
                  ).length;

                  return (
                    <RouteLink
                      key={catMeta.slug}
 route={{ name: 'shop', categorySlug: catMeta.slug }}
 onNavigate={() => handlePickCategorySlug(catMeta.slug)}
                      className={`w-full text-left px-4 py-3 transition-colors space-y-0.5 ${
                        isActive
                          ? 'bg-[#0B0F17] text-white'
                          : 'text-[#0B0F17] hover:bg-[#FAF7EF]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-sm">
                        <span className={isActive ? 'font-bold text-[#F0D78C]' : 'font-semibold'}>
                          {catMeta.label}
                        </span>
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            isActive ? 'text-slate-300' : 'text-slate-400'
                          }`}
                        >
                          {count}
                        </span>
                      </div>
                      <p
                        className={`font-mono text-[11px] truncate ${
                          isActive ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {catMeta.priceSummary}
                      </p>
                    </RouteLink>
                  );
                })}
              </div>
            </div>

            {/* Dispatch Depot Filter */}
            <div className="bg-white border border-slate-200/90 rounded-lg overflow-hidden shadow-sm">
              <div className="bg-[#F0ECE2] px-4 py-3 border-b border-slate-200">
                <h2 className="font-display font-extrabold text-sm text-[#0B0F17]">
                  Filter by Depot Yard
                </h2>
              </div>
              <div className="p-3 space-y-1">
                <button
                  type="button"
                  onClick={() => setSelectedDepot('all')}
                  className={`w-full text-left px-3 py-2 text-xs rounded-md transition-colors ${
                    selectedDepot === 'all'
                      ? 'bg-[#0B0F17] text-[#F0D78C] font-semibold'
                      : 'text-slate-700 hover:bg-[#FAF7EF]'
                  }`}
                >
                  All Australian Depots
                </button>
                {BUSINESS_INFO.depots.map((depot) => (
                  <button
                    key={depot}
                    type="button"
                    onClick={() => setSelectedDepot(depot)}
                    className={`w-full text-left px-3 py-2 text-xs rounded-md transition-colors ${
                      selectedDepot === depot
                        ? 'bg-[#0B0F17] text-[#F0D78C] font-semibold'
                        : 'text-slate-700 hover:bg-[#FAF7EF]'
                    }`}
                  >
                    {depot}
                  </button>
                ))}
              </div>
            </div>

            {/* Yard Direct Enquiry Card */}
            <div className="bg-[#0B0F17] border border-[#D4AF37]/30 rounded-lg p-5 space-y-3 text-white corrugated-surface">
              <h3 className="font-display font-extrabold text-base text-[#F0D78C]">
                Need Bulk Fleet or Delivery Rates?
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Speak directly with our dispatch team for tilt-tray, side-loader, or multi-unit yard
                pricing across Australia.
              </p>
              <a
                href={buildWhatsAppUrl(
                  'Hello AIM Shipping Containers Pro, I would like current stock pricing and transport delivery rates.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-shimmer w-full h-10 px-4 text-xs font-bold rounded-md inline-flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp (Fastest Response)</span>
              </a>
              <a
                href={buildMailtoUrl(
                  'Bulk Fleet & Delivery Rate Inquiry',
                  'Hello AIM Shipping Containers Pro,\n\nI would like current stock pricing and transport delivery rates.'
                )}
                className="w-full h-10 px-4 text-xs font-semibold text-[#F0D78C] border border-[#D4AF37]/50 hover:bg-white/10 rounded-md inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate"><EmailText /></span>
              </a>
            </div>
          </aside>

          {/* Right Main Product & Category Photo Archive */}
          <div className="lg:col-span-9 space-y-8">
            {/* Search & Sort Archive Bar */}
            <div className="bg-white border border-slate-200/90 rounded-lg p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between shadow-sm">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-[#C8A24D] absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search containers, ramps, jibs, dongas, site offices, pods, ablution..."
                  aria-label="Search shipping containers, forklift attachments, and transportable buildings"
                  className="w-full h-10 pl-10 pr-4 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#C8A24D]"
                />
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <label htmlFor="catalog-sort" className="text-xs text-slate-500 whitespace-nowrap">
                  Sort:
                </label>
                <select
                  id="catalog-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="h-10 px-3 text-xs sm:text-sm bg-white border border-slate-300 rounded-md text-[#0B0F17] focus:outline-none focus:border-[#C8A24D]"
                >
                  <option value="featured">Featured Stock</option>
                  <option value="price-asc">Price: Low to High (AUD)</option>
                  <option value="price-desc">Price: High to Low (AUD)</option>
                </select>
                <span className="text-xs font-mono text-[#8C6A1D] font-semibold tabular-nums whitespace-nowrap">
                  {filteredProducts.length} items
                </span>
              </div>
            </div>

            {/* Category Photo Tiles Strip when browsing All Categories without search */}
            {!selectedCategorySlug && !searchQuery.trim() && (
              <div className="space-y-4">
                <h2 className="font-display font-extrabold text-xl text-[#0B0F17]">
                  Browse Categories by Photo &amp; Starting Price
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                  {CATEGORY_SEO_DIRECTORY.map((cat) => (
                    <RouteLink
                      key={cat.slug}
 route={{ name: 'shop', categorySlug: cat.slug }}
 onNavigate={() => handlePickCategorySlug(cat.slug)}
                      className="luxury-card group rounded-lg overflow-hidden text-left flex flex-col"
                    >
                      <div className="aspect-[16/10] w-full bg-[#101723] overflow-hidden">
                        <SafeImage
                          src={cat.image}
                          alt={cat.imageAlt}
                          fallbackLabel={cat.label}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4 space-y-2">
                        <div className="product-title-box px-3 py-2 rounded-md flex items-center justify-between gap-2">
                          <p className="font-display font-extrabold text-sm sm:text-[15px] leading-snug truncate">
                            {cat.label}
                          </p>
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/50 text-[10px] font-extrabold text-emerald-300 shrink-0">
                            <CheckCircle2 className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
                            <span>In Stock</span>
                          </span>
                        </div>
                        <p className="font-mono font-bold text-xs text-slate-800 tabular-nums">
                          {cat.priceSummary}
                        </p>
                      </div>
                    </RouteLink>
                  ))}
                </div>
              </div>
            )}

            {/* Main Container Archive Grid */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-lg p-12 text-center space-y-3 shadow-sm">
                <p className="font-display font-extrabold text-xl text-[#0B0F17]">
                  No matching containers found
                </p>
                <p className="text-sm text-slate-600">
                  Clear your search or switch depot filters to view all 10ft, 20ft, and 40ft units.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategorySlug(undefined);
                    setSelectedCategory('all');
                    setSelectedSubcategory('all');
                    setSelectedDepot('all');
                    setSearchQuery('');
                    onSelectCategorySlug(undefined);
                  }}
                  className="btn-gold-shimmer mt-2 px-5 py-2.5 text-sm font-bold rounded-md"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelectProduct={onSelectProduct}
                    onQuickAdd={onQuickAdd}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
