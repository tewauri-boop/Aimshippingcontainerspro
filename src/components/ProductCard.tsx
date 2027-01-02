import { ArrowUpRight, CheckCircle2, MessageCircle, Plus } from 'lucide-react';
import { ContainerProduct } from '../types';
import { formatAud } from '../utils/orders';
import { SafeImage } from './SafeImage';
import { RouteLink } from './RouteLink';

interface ProductCardProps {
  product: ContainerProduct;
  onSelectProduct: (slug: string) => void;
  onQuickAdd: (product: ContainerProduct) => void;
}

export function ProductCard({ product, onSelectProduct, onQuickAdd }: ProductCardProps) {
  const isInStock = product.variants.some((v) => v.inStock);

  return (
    <article className="luxury-card group rounded-lg overflow-hidden flex flex-col">
      {/* 4:3 Uniform Equipment Product Image */}
      <RouteLink
 route={{ name: 'product', slug: product.slug }}
 onNavigate={() => onSelectProduct(product.slug)}
        className="relative aspect-[4/3] w-full bg-[#101723] overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
      >
        <SafeImage
          src={product.image}
          alt={product.imageAlt}
          fallbackLabel={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0B0F17]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      </RouteLink>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          {/* Category & Green In-Stock Status Row */}
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-extrabold text-[#7A5B14] truncate uppercase tracking-wide">
              {product.categoryLabel}
            </span>
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-mono text-[11px] font-extrabold whitespace-nowrap shrink-0 ${
                isInStock
                  ? 'bg-emerald-50 border border-emerald-300 text-emerald-800'
                  : 'bg-slate-100 border border-slate-300 text-slate-700'
              }`}
            >
              {isInStock && <CheckCircle2 className="w-3 h-3 shrink-0" aria-hidden="true" />}
              <span>{isInStock ? 'In Stock' : 'Custom Order'}</span>
            </span>
          </div>

          <RouteLink
 route={{ name: 'product', slug: product.slug }}
 onNavigate={() => onSelectProduct(product.slug)}
            className="text-left block w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] rounded-md"
          >
            <h3 className="product-title-box font-display font-extrabold text-[17px] sm:text-lg leading-snug tracking-tight px-3.5 py-2.5 rounded-md">
              {product.name}
            </h3>
          </RouteLink>

          <p className="text-xs font-mono font-bold text-slate-700 truncate">
            {product.specs.externalDimensions} · {product.specs.cubicCapacity}
          </p>

          <p className="text-sm font-bold text-slate-800 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="pt-3.5 border-t border-slate-200 flex items-center justify-between gap-3">
          <div>
            {product.isQuoteOnly ? (
              <>
                <p className="text-xs font-bold text-slate-700">Custom Quote (AUD)</p>
                <p className="font-mono font-bold text-sm sm:text-base text-[#0B0F17] tabular-nums">
                  {product.priceDisplayOverride || 'From · Get a Quote'}
                </p>
              </>
            ) : (
              <>
                <p className="text-xs font-bold text-slate-700">
                  {product.priceLabelOverride ||
                    (product.priceUnitSuffix
                      ? 'Rental Rate (inc. GST)'
                      : 'From (AUD inc. GST)')}
                </p>
                <p className="font-mono font-bold text-base text-[#0B0F17] tabular-nums">
                  {formatAud(product.priceAud)}
                  {product.priceUnitSuffix ? (
                    <span className="text-xs font-bold text-slate-700">
                      {' '}
                      {product.priceUnitSuffix}
                    </span>
                  ) : null}
                </p>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <RouteLink
 route={{ name: 'product', slug: product.slug }}
 onNavigate={() => onSelectProduct(product.slug)}
              className="px-3 py-2 text-xs font-semibold text-[#0B0F17] border border-[#0B0F17]/20 hover:border-[#C8A24D] hover:bg-[#FAF7EF] rounded-md transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <span>Specs</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </RouteLink>
            <button
              type="button"
              onClick={() => onQuickAdd(product)}
              className="btn-gold-shimmer px-3.5 py-2 text-xs font-bold rounded-md inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 min-h-[40px]"
            >
              {product.isQuoteOnly ? (
                <>
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Quote</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
