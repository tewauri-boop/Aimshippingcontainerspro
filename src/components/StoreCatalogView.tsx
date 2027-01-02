'use client';

import {
  ArrowRight,
  CheckCircle2,
  Filter,
  MapPin,
  Package,
  Search,
  ShoppingCart,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { CATEGORY_SEO_DIRECTORY, getCategoryMetaBySlug } from '../data/catalog';
import { getCuratedProductMeta } from '../lib/catalogBridge';
import { formatCurrencyAud, getEffectivePrice, sizeForOption } from '../lib/storeDb';
import { CategoryId, CategorySlug, SubcategoryId } from '../types';
import {
  CONTAINER_CONDITIONS,
  CONTAINER_SIZES,
  ContainerCondition,
  ContainerSize,
  STORE_DEPOTS,
  StoreProduct,
} from '../types/store';
import { SafeImage } from './SafeImage';
import { useStore } from './StoreContext';
import { RouteLink } from './RouteLink';
import { CATEGORY_PAGES } from '../config/pages';

interface StoreCatalogViewProps {
  initialCategorySlug?: CategorySlug;
  initialCategory?: CategoryId;
  initialSubcategory?: SubcategoryId;
  initialSearchQuery?: string;
  initialDepot?: string;
  onSelectCategorySlug?: (slug?: CategorySlug) => void;
  onSelectProduct: (slugOrId: string) => void;
  onGoToContact: () => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'size-asc';

const SIZE_ORDER: Record<ContainerSize, number> = {
  '10ft': 1,
  '20ft': 2,
  '40ft': 3,
  '40ft High Cube': 4,
  '45ft': 5,
};

const MAX_PRICE_CEILING = 35000;

export function StoreCatalogView({
  initialCategorySlug,
  initialCategory,
  initialSubcategory,
  initialSearchQuery = '',
  initialDepot = 'all',
  onSelectCategorySlug,
  onSelectProduct,
  onGoToContact,
}: StoreCatalogViewProps) {
  const { products, catalogLoading, addToCart } = useStore();
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<CategorySlug | undefined>(
    initialCategorySlug
  );
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | undefined>(initialCategory);
  const [selectedSubcategory, setSelectedSubcategory] = useState<SubcategoryId | undefined>(
    initialSubcategory
  );
  const [search, setSearch] = useState(initialSearchQuery);
  const [selectedSizes, setSelectedSizes] = useState<ContainerSize[]>([]);
  const [selectedConditions, setSelectedConditions] = useState<ContainerCondition[]>([]);
  const [depotFilter, setDepotFilter] = useState<string>(initialDepot || 'all');
  const [maxPrice, setMaxPrice] = useState<number>(MAX_PRICE_CEILING);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quickAddedId, setQuickAddedId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedCategorySlug(initialCategorySlug);
    setSelectedCategory(initialCategory);
    setSelectedSubcategory(initialSubcategory);
  }, [initialCategorySlug, initialCategory, initialSubcategory]);

  useEffect(() => {
    if (initialSearchQuery) setSearch(initialSearchQuery);
  }, [initialSearchQuery]);

  useEffect(() => {
    if (initialDepot) setDepotFilter(initialDepot);
  }, [initialDepot]);

  const activeProducts = useMemo(
    () => products.filter((p) => !p.is_archived),
    [products]
  );

  const activeSlugMeta = getCategoryMetaBySlug(selectedCategorySlug);

  const handlePickCategorySlug = (slug?: CategorySlug) => {
    setSelectedCategorySlug(slug);
    setSelectedCategory(undefined);
    setSelectedSubcategory(undefined);
    onSelectCategorySlug?.(slug);
  };

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return activeProducts
      .filter((p) => {
        const curated = getCuratedProductMeta(p);

        if (selectedCategorySlug) {
          if (!curated || !curated.categorySlugs.includes(selectedCategorySlug)) {
            return false;
          }
        } else {
          if (selectedCategory && (!curated || curated.categoryId !== selectedCategory)) {
            return false;
          }
          if (selectedSubcategory && (!curated || curated.subcategoryId !== selectedSubcategory)) {
            return false;
          }
        }

        if (q) {
          const variantText = curated ? curated.variants.map((v) => v.label).join(' ') : '';
          const depotText = curated ? curated.depots.join(' ') : p.depot_location;
          const catText = curated
            ? `${curated.categoryLabel} ${curated.subcategoryLabel} ${curated.categorySlugs.join(' ')}`
            : '';
          const hay = `${p.title} ${p.sku} ${p.size} ${p.condition} ${depotText} ${catText} ${variantText} ${p.description}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }

        if (selectedSizes.length > 0 && !selectedSizes.includes(p.size)) return false;
        if (selectedConditions.length > 0 && !selectedConditions.includes(p.condition)) return false;
        if (depotFilter !== 'all') {
          const matchesPrimary = p.depot_location === depotFilter;
          const matchesCuratedDepot = curated ? curated.depots.includes(depotFilter as never) : false;
          if (!matchesPrimary && !matchesCuratedDepot) return false;
        }
        if (getEffectivePrice(p) > maxPrice) return false;
        if (inStockOnly && p.stock_quantity <= 0) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return getEffectivePrice(a) - getEffectivePrice(b);
        if (sortBy === 'price-desc') return getEffectivePrice(b) - getEffectivePrice(a);
        if (sortBy === 'size-asc') return SIZE_ORDER[a.size] - SIZE_ORDER[b.size];
        if (a.is_featured !== b.is_featured) return a.is_featured ? -1 : 1;
        return 0;
      });
  }, [
    activeProducts,
    selectedCategorySlug,
    selectedCategory,
    selectedSubcategory,
    search,
    selectedSizes,
    selectedConditions,
    depotFilter,
    maxPrice,
    inStockOnly,
    sortBy,
  ]);

  const toggleSize = (size: ContainerSize) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const toggleCondition = (cond: ContainerCondition) => {
    setSelectedConditions((prev) =>
      prev.includes(cond) ? prev.filter((c) => c !== cond) : [...prev, cond]
    );
  };

  const clearFilters = () => {
    setSearch('');
    setSelectedCategorySlug(undefined);
    setSelectedCategory(undefined);
    setSelectedSubcategory(undefined);
    setSelectedSizes([]);
    setSelectedConditions([]);
    setDepotFilter('all');
    setMaxPrice(MAX_PRICE_CEILING);
    setInStockOnly(false);
    setSortBy('featured');
    onSelectCategorySlug?.(undefined);
  };

  const handleQuickAdd = (product: StoreProduct) => {
    const curated = getCuratedProductMeta(product);
    const defaultVariant = curated?.variants[0];
    const res = addToCart(
      product,
      1,
      true,
      defaultVariant
        ? {
            cartItemId: `${product.id}::${defaultVariant.id}`,
            title:
              curated.variants.length > 1
                ? `${product.title} — ${defaultVariant.label}`
                : product.title,
            unit_price: defaultVariant.priceAud,
            size: sizeForOption(product.size, defaultVariant.label),
            depot_location: depotFilter !== 'all' ? depotFilter : product.depot_location,
          }
        : undefined
    );
    if (res.ok) {
      setQuickAddedId(product.id);
      window.setTimeout(() => setQuickAddedId(null), 1800);
    }
  };

  const hasActiveFilters =
    Boolean(selectedCategorySlug) ||
    Boolean(selectedCategory) ||
    Boolean(selectedSubcategory) ||
    search.trim() !== '' ||
    selectedSizes.length > 0 ||
    selectedConditions.length > 0 ||
    depotFilter !== 'all' ||
    maxPrice < MAX_PRICE_CEILING ||
    inStockOnly;

  const filterPanelContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#0f172a] flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#ea580c]" />
          Filter Inventory
        </h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs font-bold text-[#ea580c] hover:text-[#c2410c] underline"
          >
            Reset
          </button>
        )}
      </div>

      {/* Curated Australian Yard Categories */}
      <div className="space-y-2 border-t border-slate-200 pt-4">
        <h3 className="text-xs font-extrabold uppercase tracking-wide text-[#334155]">
          Equipment Categories
        </h3>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => handlePickCategorySlug(undefined)}
            className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left text-xs font-bold transition-colors ${
              !selectedCategorySlug && !selectedCategory
                ? 'bg-[#0f172a] text-white'
                : 'text-[#0f172a] hover:bg-slate-100'
            }`}
          >
            <span>All Yard Collection</span>
            <span className="font-mono text-[11px] opacity-80">{activeProducts.length}</span>
          </button>
          {CATEGORY_SEO_DIRECTORY.map((cat) => {
            const count = activeProducts.filter((p) => {
              const curated = getCuratedProductMeta(p);
              return curated?.categorySlugs.includes(cat.slug);
            }).length;
            const isActive = selectedCategorySlug === cat.slug;
            return (
              <RouteLink
                key={cat.slug}
 route={{ name: 'shop', categorySlug: cat.slug }}
 onNavigate={() => handlePickCategorySlug(cat.slug)}
                className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#ea580c] text-white font-bold'
                    : 'text-[#334155] hover:bg-slate-100 hover:text-[#0f172a]'
                }`}
              >
                <span className="truncate">{cat.label}</span>
                <span className="font-mono text-[11px] opacity-80 shrink-0">{count}</span>
              </RouteLink>
            );
          })}
        </div>
      </div>

      {/* Depot Location */}
      <div className="space-y-2.5 border-t border-slate-200 pt-4">
        <label htmlFor="depot-filter" className="block text-xs font-extrabold uppercase tracking-wide text-[#334155]">
          Depot Location
        </label>
        <select
          id="depot-filter"
          value={depotFilter}
          onChange={(e) => setDepotFilter(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-[#0f172a] focus:border-[#ea580c] focus:outline-none focus:ring-2 focus:ring-[#ea580c]/20"
        >
          <option value="all">All Australian Depots</option>
          {STORE_DEPOTS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      {/* Size */}
      <div className="space-y-2.5 border-t border-slate-200 pt-4">
        <h3 className="text-xs font-extrabold uppercase tracking-wide text-[#334155]">
          Nominal Size Group
        </h3>
        <div className="space-y-2">
          {CONTAINER_SIZES.map((size) => {
            const label = size === '40ft High Cube' ? '40ft HC' : size;
            const count = activeProducts.filter((p) => p.size === size).length;
            return (
              <label key={size} className="flex items-center justify-between gap-2 text-sm text-[#0f172a] cursor-pointer">
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={selectedSizes.includes(size)}
                    onChange={() => toggleSize(size)}
                    className="w-4 h-4 rounded border-slate-300 text-[#ea580c] focus:ring-[#ea580c]"
                  />
                  <span className="font-semibold">{label}</span>
                </span>
                <span className="text-xs font-mono text-slate-500">{count}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Condition */}
      <div className="space-y-2.5 border-t border-slate-200 pt-4">
        <h3 className="text-xs font-extrabold uppercase tracking-wide text-[#334155]">
          Condition / Type
        </h3>
        <div className="space-y-2">
          {CONTAINER_CONDITIONS.map((cond) => {
            const shortLabel =
              cond === 'Modified / Refrigerated'
                ? 'Modified / Reefer / Buildings'
                : cond === 'Cargo Worthy (CW)'
                  ? 'Cargo Worthy (CW)'
                  : cond === 'Wind & Watertight (WWT)'
                    ? 'Hire / WWT'
                    : 'New / One-Trip';
            return (
              <label key={cond} className="flex items-center gap-2.5 text-sm text-[#0f172a] cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedConditions.includes(cond)}
                  onChange={() => toggleCondition(cond)}
                  className="w-4 h-4 rounded border-slate-300 text-[#ea580c] focus:ring-[#ea580c]"
                />
                <span className="font-semibold">{shortLabel}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-2.5 border-t border-slate-200 pt-4">
        <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wide text-[#334155]">
          <span>Max Price</span>
          <span className="font-mono text-[#0f172a]">{formatCurrencyAud(maxPrice)}</span>
        </div>
        <input
          type="range"
          min={0}
          max={MAX_PRICE_CEILING}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#ea580c]"
        />
        <div className="flex justify-between text-[11px] font-mono text-slate-500">
          <span>$0</span>
          <span>$35,000</span>
        </div>
      </div>

      {/* In-Stock Toggle */}
      <div className="border-t border-slate-200 pt-4">
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-sm font-bold text-[#0f172a]">In-Stock Only</span>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="w-4 h-4 rounded border-slate-300 text-[#ea580c] focus:ring-[#ea580c]"
          />
        </label>
      </div>
    </div>
  );

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Industrial Storefront Hero Band */}
      <section className="bg-[#0f172a] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#ea580c]">
              Curated Australian Yard Collection
              {activeSlugMeta ? ` · ${activeSlugMeta.label}` : ' · All Products'}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
              {activeSlugMeta
                ? CATEGORY_PAGES[activeSlugMeta.slug].h1
                : 'Buy Shipping Containers, Site Buildings and Forklift Gear'}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed">
              {activeSlugMeta
                ? CATEGORY_PAGES[activeSlugMeta.slug].intro
                : 'Browse our complete Australian yard collection — 5ft to 40ft containers, reefers, container pools, homes, hire units, loading ramps, forklift attachments, ute canopies, skip bins, electric forklifts, site offices, toilets, and dongas. All prices in AUD inc. GST.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onGoToContact}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#334155] hover:bg-slate-600 text-white text-sm font-bold transition-colors"
            >
              Bulk / Fleet Quote
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        {/* Search + Sort Toolbar */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 mb-6 shadow-sm flex flex-col md:flex-row md:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search containers, reefers, pools, ramps, jibs, ute canopy, skip bin, forklift, toilets, dongas..."
              className="w-full rounded-lg border border-slate-300 pl-10 pr-4 py-2.5 text-sm font-semibold text-[#0f172a] placeholder:text-slate-400 focus:border-[#ea580c] focus:outline-none focus:ring-2 focus:ring-[#ea580c]/20"
            />
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-bold text-[#0f172a]"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#ea580c]" />
              Filters
            </button>
            <div className="flex items-center gap-2 min-w-0">
              <label htmlFor="sort-select" className="text-xs font-bold uppercase text-slate-500 whitespace-nowrap">
                Sort:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-bold text-[#0f172a] focus:border-[#ea580c] focus:outline-none"
              >
                <option value="featured">Featured Stock</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="size-asc">Size: Smallest to Largest</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block lg:col-span-3 bg-white border border-slate-200 rounded-xl p-5 shadow-sm sticky top-24">
            {filterPanelContent}
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            <div className="flex items-center justify-between mb-4 text-xs sm:text-sm font-bold text-[#334155]">
              <span>
                Showing <span className="text-[#0f172a] font-mono">{filteredProducts.length}</span> of{' '}
                <span className="text-[#0f172a] font-mono">{activeProducts.length}</span> curated yard products
              </span>
              {catalogLoading && <span className="text-slate-500">Syncing live stock…</span>}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-4">
                <Package className="w-10 h-10 text-slate-300 mx-auto" />
                <h2 className="text-lg font-extrabold text-[#0f172a]">No products match those filters</h2>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Try clearing one or more filters or contact our sales desk for custom yard allocations across Australia.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] text-white text-sm font-bold"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const curated = getCuratedProductMeta(product);
                  const effective = getEffectivePrice(product);
                  const onSale =
                    typeof product.sale_price === 'number' &&
                    product.sale_price > 0 &&
                    product.sale_price < product.price;
                  const outOfStock = product.stock_quantity <= 0;
                  const lowStock = product.stock_quantity > 0 && product.stock_quantity <= 2;
                  const primaryImage = curated?.image || product.image_urls[0];
                  const imageAlt = curated?.imageAlt || product.title;
                  const priceSuffix = curated?.priceUnitSuffix;
                  const priceLabel =
                    curated?.priceLabelOverride ||
                    (priceSuffix ? 'Rental Rate (inc. GST)' : 'AUD inc. GST');

                  return (
                    <article
                      key={product.id}
                      className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:border-[#334155]/40 transition-all flex flex-col group"
                    >
                      <RouteLink
 route={{ name: 'product', slug: product.slug }}
 onNavigate={() => onSelectProduct(product.slug)}
                        className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden text-left"
                      >
                        <SafeImage
                          src={primaryImage}
                          alt={imageAlt}
                          fallbackLabel={product.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                          <span className="px-2.5 py-1 rounded bg-[#0f172a] text-white text-[11px] font-extrabold tracking-wide">
                            {curated
                              ? curated.categoryLabel
                              : product.size === '40ft High Cube'
                                ? '40ft HC'
                                : product.size}
                          </span>
                          {onSale && (
                            <span className="px-2.5 py-1 rounded bg-[#ea580c] text-white text-[11px] font-extrabold tracking-wide">
                              SALE
                            </span>
                          )}
                        </div>
                        <div className="absolute bottom-3 right-3">
                          <span
                            className={`px-2.5 py-1 rounded text-[11px] font-extrabold shadow-sm ${
                              outOfStock
                                ? 'bg-red-600 text-white'
                                : lowStock
                                  ? 'bg-amber-500 text-white'
                                  : 'bg-emerald-600 text-white'
                            }`}
                          >
                            {outOfStock
                              ? 'Out of Stock'
                              : lowStock
                                ? `Only ${product.stock_quantity} left`
                                : 'In Stock'}
                          </span>
                        </div>
                      </RouteLink>

                      <div className="p-5 flex-1 flex flex-col gap-3">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#334155]">
                          <span className="font-mono uppercase truncate">{product.sku}</span>
                          <span className="inline-flex items-center gap-1 shrink-0">
                            <MapPin className="w-3.5 h-3.5 text-[#ea580c]" />
                            {curated && curated.depots.length > 1
                              ? `${curated.depots.length} AU Depots`
                              : product.depot_location}
                          </span>
                        </div>

                        <RouteLink
 route={{ name: 'product', slug: product.slug }}
 onNavigate={() => onSelectProduct(product.slug)}
                          className="text-left"
                        >
                          <h2 className="text-base font-extrabold text-[#0f172a] group-hover:text-[#ea580c] transition-colors leading-snug line-clamp-2">
                            {product.title}
                          </h2>
                        </RouteLink>

                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {curated ? curated.shortDescription : product.description}
                        </p>

                        <div className="text-[11px] text-slate-500 font-mono bg-slate-50 border border-slate-100 rounded-md px-3 py-2 truncate">
                          {product.external_dimensions}
                          {product.cubic_capacity ? ` · ${product.cubic_capacity}` : ''}
                        </div>

                        <div className="mt-auto pt-3 border-t border-slate-100 flex items-end justify-between gap-2">
                          <div>
                            {onSale && (
                              <p className="text-xs text-slate-400 line-through font-mono">
                                {formatCurrencyAud(product.price)}
                              </p>
                            )}
                            <p className="text-xl font-black text-[#0f172a] font-mono">
                              {formatCurrencyAud(effective)}
                              {priceSuffix ? (
                                <span className="text-xs font-bold text-slate-600 ml-1">
                                  {priceSuffix}
                                </span>
                              ) : null}
                            </p>
                            <p className="text-[10px] font-bold text-slate-500 uppercase">
                              {priceLabel}
                            </p>
                          </div>

                          <div className="flex gap-2 shrink-0">
                            <RouteLink
 route={{ name: 'product', slug: product.slug }}
 onNavigate={() => onSelectProduct(product.slug)}
                              className="px-3 py-2 rounded-lg border border-slate-300 text-xs font-bold text-[#0f172a] hover:bg-slate-100 transition-colors"
                            >
                              Specs
                            </RouteLink>
                            <button
                              type="button"
                              disabled={outOfStock}
                              onClick={() => handleQuickAdd(product)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-xs font-extrabold transition-colors"
                            >
                              {quickAddedId === product.id ? (
                                <>
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  Added
                                </>
                              ) : (
                                <>
                                  <ShoppingCart className="w-3.5 h-3.5" />
                                  Add
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0f172a]/60 backdrop-blur-sm"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative w-full max-w-xs bg-white h-full overflow-y-auto p-6 shadow-xl z-10">
            <div className="flex items-center justify-between mb-6">
              <span className="text-base font-black text-[#0f172a]">Filters</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-100"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {filterPanelContent}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full py-3 rounded-lg bg-[#ea580c] text-white text-sm font-extrabold"
            >
              Show {filteredProducts.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
