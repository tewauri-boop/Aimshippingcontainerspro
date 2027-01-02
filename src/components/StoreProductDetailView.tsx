'use client';

import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  Send,
  ShieldCheck,
  ShoppingCart,
  Truck,
  X,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  BUSINESS_INFO,
} from '../data/catalog';
import { FEED_MAIN_IMAGE } from '../config/merchant';
import { getCuratedProductMeta, getProductFullGallery } from '../lib/catalogBridge';
import {
  createInquiry,
  deliverySizeFor,
  estimateDeliveryByPostcode,
  formatCurrencyAud,
  gstIn,
  sizeForOption,
  getEffectivePrice,
} from '../lib/storeDb';
import { StoreProduct } from '../types/store';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  submitEnquiry,
  withTimeout,
} from '../utils/orders';
import { AuthErrorMessage, useFirebaseAuth } from './FirebaseProvider';
import { SafeImage } from './SafeImage';
import { useStore } from './StoreContext';
import { EmailText } from './EmailText';

interface StoreProductDetailViewProps {
  product: StoreProduct;
  /** Option to preselect, from ?variant= in Google Shopping links. */
  initialVariantId?: string;
  onBackToShop: () => void;
  onGoToCart: () => void;
}

export function StoreProductDetailView({
  product,
  initialVariantId,
  onBackToShop,
  onGoToCart,
}: StoreProductDetailViewProps) {
  const { addToCart } = useStore();
  const { user, signInWithGoogle } = useFirebaseAuth();

  const curated = getCuratedProductMeta(product);
  const fullGallery = getProductFullGallery(product);
  const variants = curated?.variants || [];
  const depotOptions =
    curated && curated.depots.length > 0 ? curated.depots : [product.depot_location];

  const startVariantId = (variants.find((v) => v.id === initialVariantId) || variants[0])?.id || '';
  const startImageIdx = initialVariantId
    ? Math.max(0, fullGallery.findIndex((g) => g.src === FEED_MAIN_IMAGE[product.sku]))
    : 0;

  const [activeImageIdx, setActiveImageIdx] = useState(startImageIdx);
  const [selectedVariantId, setSelectedVariantId] = useState(startVariantId);
  const [selectedDepot, setSelectedDepot] = useState(depotOptions[0] || product.depot_location);
  const [qty, setQty] = useState(1);
  const [postcode, setPostcode] = useState('3000');
  const [cartFeedback, setCartFeedback] = useState<string | null>(null);

  // Bulk / Modification Quote Modal state
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteName, setQuoteName] = useState('');
  const [quoteEmail, setQuoteEmail] = useState('');
  const [quotePhone, setQuotePhone] = useState('');
  const [quoteCompany, setQuoteCompany] = useState('');
  const [quoteQty, setQuoteQty] = useState(2);
  const [quotePostcode, setQuotePostcode] = useState('3000');
  const [quoteNotes, setQuoteNotes] = useState('');
  const [quoteBusy, setQuoteBusy] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [quoteError, setQuoteError] = useState<string | null>(null);

  useEffect(() => {
    setActiveImageIdx(startImageIdx);
    setSelectedVariantId(startVariantId);
    setSelectedDepot(
      curated && curated.depots.length > 0 ? curated.depots[0] : product.depot_location
    );
    setQty(1);
    setCartFeedback(null);
  }, [product.id, product.slug, product.depot_location, curated, startVariantId, startImageIdx]);

  const selectedVariant = variants.find((v) => v.id === selectedVariantId) || variants[0];
  const hasMultipleVariants = variants.length > 1;

  // Use variant price if product has multiple variants or user hasn't set a custom Firestore sale price
  const baseEffectivePrice = getEffectivePrice(product);
  const onSale =
    !hasMultipleVariants &&
    typeof product.sale_price === 'number' &&
    product.sale_price > 0 &&
    product.sale_price < product.price;
  const effectivePrice =
    hasMultipleVariants && selectedVariant ? selectedVariant.priceAud : baseEffectivePrice;
  const priceSuffix = selectedVariant?.priceSuffix || curated?.priceUnitSuffix || '';

  const unitSize = sizeForOption(product.size, selectedVariant?.label);
  const estimate = estimateDeliveryByPostcode(postcode, deliverySizeFor([unitSize]));
  const outOfStock =
    product.stock_quantity <= 0 || (selectedVariant ? !selectedVariant.inStock : false);

  const activePhoto = fullGallery[activeImageIdx] || fullGallery[0];

  const handleAddToCart = () => {
    const res = addToCart(
      product,
      qty,
      true,
      selectedVariant
        ? {
            cartItemId: `${product.id}::${selectedVariant.id}`,
            title: hasMultipleVariants
              ? `${product.title} — ${selectedVariant.label}`
              : product.title,
            unit_price: effectivePrice,
            size: unitSize,
            depot_location: selectedDepot,
          }
        : {
            depot_location: selectedDepot,
          }
    );
    if (res.message) setCartFeedback(res.message);
    else setCartFeedback('Added to your cart.');
    window.setTimeout(() => setCartFeedback(null), 3000);
  };

  const openQuoteModal = () => {
    setQuoteName(user?.displayName || '');
    setQuoteEmail(user?.email || '');
    setQuoteSubmitted(false);
    setQuoteError(null);
    setQuoteOpen(true);
  };

  const saveQuote = async (ownerId: string, titleWithVariant: string): Promise<boolean> => {
    try {
      await withTimeout(
        createInquiry({
          ownerId,
          product_sku: product.sku,
          product_title: titleWithVariant,
          customer_name: quoteName,
          customer_email: quoteEmail,
          customer_phone: quotePhone,
          company_name: quoteCompany,
          quantity: quoteQty,
          delivery_postcode: quotePostcode,
          modification_notes: quoteNotes,
        })
      );
      return true;
    } catch (err) {
      console.error('Quote could not be saved to the account:', err);
      return false;
    }
  };

  const handleSubmitQuote = async (e: FormEvent) => {
    e.preventDefault();
    setQuoteError(null);

    setQuoteBusy(true);
    try {
      const titleWithVariant =
        hasMultipleVariants && selectedVariant
          ? `${product.title} (${selectedVariant.label})`
          : product.title;
      // Email the sales inbox, and also save to the account when signed in.
      const [emailed, saved] = await Promise.all([
        submitEnquiry({
          subject: `Quote request: ${titleWithVariant}`,
          name: quoteName,
          email: quoteEmail,
          phone: quotePhone,
          message: [
            `Product: ${titleWithVariant} (${product.sku})`,
            `Quantity: ${quoteQty}`,
            `Company: ${quoteCompany || 'Not given'}`,
            `Delivery postcode: ${quotePostcode}`,
            `Notes: ${quoteNotes || 'None'}`,
          ].join('\n'),
        }),
        user ? saveQuote(user.uid, titleWithVariant) : Promise.resolve(false),
      ]);
      if (!emailed && !saved) {
        setQuoteError(
          `We could not send your quote request. Please message us on WhatsApp at ${BUSINESS_INFO.whatsappDisplay}.`
        );
        return;
      }
      setQuoteSubmitted(true);
    } catch (err) {
      setQuoteError(err instanceof Error ? err.message : 'Unable to save quote inquiry.');
    } finally {
      setQuoteBusy(false);
    }
  };

  const specRows: [string, string][] =
    curated?.specOverrides && curated.specOverrides.length > 0
      ? curated.specOverrides.map((row) => [row.label, row.value])
      : [
          ['SKU', product.sku],
          ['Nominal Size', product.size],
          ['Condition Grade', product.condition],
          ['External Dimensions (L×W×H)', product.external_dimensions],
          ['Internal Dimensions (L×W×H)', product.internal_dimensions],
          ['Door Opening (W×H)', product.door_opening],
          ['Cubic Capacity', product.cubic_capacity],
          ['Tare Weight', product.tare_weight],
          ['Payload Capacity', product.payload_capacity],
          ['Max Gross Weight', product.max_gross_weight],
          ['Primary Depot', selectedDepot],
        ];

  const inquiryLabel =
    hasMultipleVariants && selectedVariant
      ? `${product.title} — ${selectedVariant.label}`
      : product.title;
  const whatsappUrl = buildWhatsAppUrl(
    `Hello AIM Shipping Containers Pro, I'm interested in ${inquiryLabel} (${product.sku}) at ${formatCurrencyAud(effectivePrice)}${priceSuffix ? ` ${priceSuffix}` : ' inc. GST'} from ${selectedDepot}.`
  );
  const mailtoUrl = buildMailtoUrl(
    `Quote Request: ${inquiryLabel} (${product.sku})`,
    `Hello Sales Team,\n\nI would like a quote for ${inquiryLabel} (SKU: ${product.sku}).\nListed Price: ${formatCurrencyAud(effectivePrice)}${priceSuffix ? ` ${priceSuffix}` : ' AUD inc. GST'}\nDispatch Depot: ${selectedDepot}\nPostcode: ${postcode}\n\nThank you.`
  );

  return (
    <div className="bg-slate-50 min-h-screen py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb / Back */}
        <button
          type="button"
          onClick={onBackToShop}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#334155] hover:text-[#ea580c] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Curated Yard Catalog
        </button>

        {/* Main Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Multi-image Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm aspect-[4/3]">
              <SafeImage
                src={activePhoto?.src || product.image_urls[0]}
                alt={activePhoto?.alt || product.title}
                fallbackLabel={product.title}
                priority
                className="w-full h-full object-cover"
              />
            </div>
            {fullGallery.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
                {fullGallery.map((photo, idx) => (
                  <button
                    key={photo.src + idx}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View photo ${idx + 1} of ${product.title}`}
                    className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all ${
                      activeImageIdx === idx
                        ? 'border-[#ea580c] shadow-sm'
                        : 'border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <SafeImage
                      src={photo.src}
                      alt={photo.alt}
                      fallbackLabel={`${product.title} ${idx + 1}`}
                      sizes="160px"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
            <p className="text-xs text-slate-500 font-medium">
              {fullGallery.length} {fullGallery.length === 1 ? 'photo' : 'exact yard photos'} ·
              Pre-dispatch inspection verified across {depotOptions.length} Australian{' '}
              {depotOptions.length === 1 ? 'depot' : 'depots'}.
            </p>
          </div>

          {/* Buy Box */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-[#0f172a] text-white text-xs font-extrabold">
                {curated ? curated.categoryLabel : product.size}
              </span>
              <span className="px-2.5 py-1 rounded bg-slate-100 text-[#334155] text-xs font-bold">
                {curated ? curated.subcategoryLabel : product.condition}
              </span>
              <span
                className={`px-2.5 py-1 rounded text-xs font-extrabold ${
                  outOfStock
                    ? 'bg-red-100 text-red-700'
                    : product.stock_quantity <= 2
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-emerald-100 text-emerald-800'
                }`}
              >
                {outOfStock
                  ? 'Out of Stock'
                  : product.stock_quantity <= 2
                    ? `Only ${product.stock_quantity} left`
                    : 'In Stock'}
              </span>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-mono font-bold text-slate-500">SKU: {product.sku}</p>
              <h1 className="text-2xl sm:text-3xl font-black text-[#0f172a] leading-tight">
                {product.title}
              </h1>
              <p className="text-sm font-semibold text-[#334155] flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#ea580c]" />
                Stocked at {selectedDepot} · Nationwide Dispatch
              </p>
            </div>

            <div className="flex flex-wrap items-baseline gap-3 pb-4 border-b border-slate-200">
              <span className="text-3xl sm:text-4xl font-black font-mono text-[#0f172a]">
                {formatCurrencyAud(effectivePrice)}
                {priceSuffix ? (
                  <span className="text-lg font-bold text-slate-600 ml-1">{priceSuffix}</span>
                ) : null}
              </span>
              {onSale && (
                <span className="text-lg font-mono text-slate-400 line-through">
                  {formatCurrencyAud(product.price)}
                </span>
              )}
              <span className="text-xs font-bold uppercase text-slate-500">
                {(!hasMultipleVariants && curated?.priceLabelOverride) ||
                  (priceSuffix ? 'Rental Rate (inc. GST)' : 'AUD inc. GST')}
              </span>
              <p className="w-full text-xs font-semibold text-slate-600">
                Price breakdown: {formatCurrencyAud(effectivePrice - gstIn(effectivePrice))} +{' '}
                {formatCurrencyAud(gstIn(effectivePrice))} GST (10%) ={' '}
                {formatCurrencyAud(effectivePrice)} inc GST. Delivery is extra, or collect free from a depot.
              </p>
            </div>

            <p className="text-sm text-slate-700 font-medium leading-relaxed">
              {curated?.fullDescription || product.description}
            </p>

            {/* Variant / Configuration Selector */}
            {variants.length > 0 && (
              <div className="space-y-2">
                <label className="block text-xs font-extrabold uppercase tracking-wide text-[#334155]">
                  {hasMultipleVariants ? 'Select Size / Configuration' : 'Standard Configuration'}
                </label>
                <div className="space-y-2">
                  {variants.map((variant) => {
                    const isSelected = variant.id === selectedVariant?.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm transition-colors flex items-center justify-between gap-3 ${
                          isSelected
                            ? 'border-[#ea580c] bg-orange-50/60 text-[#0f172a] font-bold'
                            : 'border-slate-200 text-slate-700 hover:border-slate-400'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          {isSelected && <Check className="w-4 h-4 text-[#ea580c] shrink-0" />}
                          <span className="truncate">{variant.label}</span>
                        </span>
                        <span className="font-mono text-xs font-bold text-[#0f172a] shrink-0">
                          {formatCurrencyAud(variant.priceAud)}
                          {variant.priceSuffix ? ` ${variant.priceSuffix}` : ''}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Dispatch Depot Selector */}
            <div className="space-y-1.5">
              <label
                htmlFor="pdp-depot-select"
                className="block text-xs font-extrabold uppercase tracking-wide text-[#334155]"
              >
                Dispatch Depot
              </label>
              <select
                id="pdp-depot-select"
                value={selectedDepot}
                onChange={(e) => setSelectedDepot(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-[#0f172a] focus:border-[#ea580c] focus:outline-none"
              >
                {depotOptions.map((depot) => (
                  <option key={depot} value={depot}>
                    {depot} — Ready for dispatch
                  </option>
                ))}
              </select>
            </div>

            {/* Quantity + Primary CTAs */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="inline-flex items-center border border-slate-300 rounded-lg bg-slate-50">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                    className="p-3 hover:bg-slate-200 rounded-l-lg"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-mono font-extrabold text-[#0f172a]">
                    {qty}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() =>
                      setQty((prev) => Math.min(Math.max(1, product.stock_quantity), prev + 1))
                    }
                    className="p-3 hover:bg-slate-200 rounded-r-lg"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={outOfStock}
                  onClick={handleAddToCart}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] disabled:bg-slate-300 text-white text-sm font-extrabold shadow-sm transition-colors"
                >
                  <ShoppingCart className="w-4 h-4" />
                  {outOfStock ? 'Out of Stock' : 'Add to Cart'}
                </button>
              </div>

              {cartFeedback && (
                <div className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 flex items-center justify-between">
                  <span>{cartFeedback}</span>
                  <button type="button" onClick={onGoToCart} className="underline">
                    View Cart
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={openQuoteModal}
                className="w-full py-3 rounded-lg bg-[#0f172a] hover:bg-[#1e293b] text-white text-sm font-bold transition-colors"
              >
                Request Bulk / Custom Modification Quote
              </button>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 text-xs font-bold text-[#0f172a] hover:bg-slate-50"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  WhatsApp Sales
                </a>
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 text-xs font-bold text-[#0f172a] hover:bg-slate-50"
                >
                  <Mail className="w-4 h-4 text-[#ea580c]" />
                  Email Sales
                </a>
              </div>
            </div>

            {/* Postcode Delivery Estimator */}
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#0f172a] flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#ea580c]" />
                  ZIP / Postcode Delivery Estimator
                </h2>
                <span className="text-[11px] font-bold text-slate-500">{estimate.etaDays}</span>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  maxLength={4}
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder="e.g. 3000"
                  className="w-32 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono font-bold text-[#0f172a] focus:border-[#ea580c] focus:outline-none"
                />
                <div className="text-xs text-[#334155] flex flex-col justify-center">
                  <span className="font-bold text-[#0f172a]">{estimate.zoneLabel}</span>
                  <span>Nearest dispatch: {estimate.nearestDepot}</span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1">
                <div className="bg-white border border-slate-200 rounded-lg p-2.5">
                  <p className="text-[10px] font-bold uppercase text-slate-500">Tilt-Tray</p>
                  <p className="text-sm font-black font-mono text-[#0f172a]">
                    {formatCurrencyAud(estimate.tiltTrayFee)}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-lg p-2.5">
                  <p className="text-[10px] font-bold uppercase text-slate-500">Side-Loader</p>
                  <p className="text-sm font-black font-mono text-[#0f172a]">
                    {formatCurrencyAud(estimate.sideLoaderFee)}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-lg p-2.5">
                  <p className="text-[10px] font-bold uppercase text-slate-500">Depot Pickup</p>
                  <p className="text-sm font-black font-mono text-emerald-700">$0</p>
                </div>
              </div>
              <p className="text-[11px] text-slate-600">
                Delivery fees are in AUD inc GST, per unit.{' '}
                <a href="/shipping" className="font-bold underline">
                  Shipping policy
                </a>{' '}
                ·{' '}
                <a href="/refund" className="font-bold underline">
                  Returns and refunds
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Technical Specs + Inspection Checklist */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-sm">
            <h2 className="text-lg font-black text-[#0f172a] mb-5">Technical Specifications</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <tbody className="divide-y divide-slate-200">
                  {specRows.map(([label, val]) => (
                    <tr key={label}>
                      <th className="py-3 pr-4 text-left font-bold text-[#334155] w-1/2">
                        {label}
                      </th>
                      <td className="py-3 font-mono font-bold text-[#0f172a]">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#ea580c]" />
              <h2 className="text-lg font-black text-[#0f172a]">Inspection &amp; Supply Details</h2>
            </div>
            <ul className="space-y-3">
              {product.grading_checklist.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-slate-200 text-xs text-slate-500">
              Official GST tax invoice issued via email by {BUSINESS_INFO.brandName} (ABN{' '}
              {BUSINESS_INFO.abn}). Direct inquiries:{' '}
              <a
                href={buildMailtoUrl('')}
                className="font-bold text-[#0f172a] underline"
              >
                <EmailText />
              </a>
            </div>
          </section>
        </div>
      </div>

      {/* Bulk / Custom Modification Quote Modal */}
      {quoteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#0f172a]/70 backdrop-blur-sm"
            onClick={() => setQuoteOpen(false)}
          />
          <div className="relative bg-white rounded-xl max-w-lg w-full shadow-2xl border border-slate-200 p-6 sm:p-7 max-h-[90vh] overflow-y-auto z-10">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <h2 className="text-xl font-black text-[#0f172a]">
                  Request Bulk / Custom Quote
                </h2>
                <p className="text-xs font-bold text-[#334155] mt-0.5">
                  {inquiryLabel} ({product.sku})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setQuoteOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100"
                aria-label="Close quote modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {quoteSubmitted ? (
              <div className="space-y-4 text-center py-6">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-lg font-extrabold text-[#0f172a]">Quote Request Saved</h3>
                <p className="text-sm text-slate-600">
                  Our Australian dispatch desk has received your inquiry and will reply via email (
                  {quoteEmail}) shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setQuoteOpen(false)}
                  className="px-6 py-2.5 rounded-lg bg-[#0f172a] text-white text-sm font-bold"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitQuote} className="space-y-4">
                {!user && (
                  <div className="rounded-lg bg-slate-50 border border-slate-200 p-3.5 flex items-center justify-between gap-3">
                    <p className="text-xs font-semibold text-[#334155]">
                      Optional: sign in with Google to track this quote in your account.
                    </p>
                    <button
                      type="button"
                      onClick={() => void signInWithGoogle()}
                      className="px-3.5 py-2 rounded-lg bg-[#0f172a] text-white text-xs font-bold whitespace-nowrap"
                    >
                      Sign In
                    </button>
                  </div>
                )}

                <AuthErrorMessage />

                {quoteError && (
                  <p className="text-xs font-bold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    {quoteError}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1">
                      Full Name *
                    </label>
                    <input
                      required
                      value={quoteName}
                      onChange={(e) => setQuoteName(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0f172a]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1">Company</label>
                    <input
                      value={quoteCompany}
                      onChange={(e) => setQuoteCompany(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0f172a]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={quoteEmail}
                      onChange={(e) => setQuoteEmail(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0f172a]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1">Phone</label>
                    <input
                      value={quotePhone}
                      onChange={(e) => setQuotePhone(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0f172a]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1">
                      Quantity *
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={500}
                      required
                      value={quoteQty}
                      onChange={(e) => setQuoteQty(Number(e.target.value))}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono text-[#0f172a]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1">
                      Postcode *
                    </label>
                    <input
                      required
                      maxLength={8}
                      value={quotePostcode}
                      onChange={(e) => setQuotePostcode(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono text-[#0f172a]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">
                    Custom Modification / Delivery Notes *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={quoteNotes}
                    onChange={(e) => setQuoteNotes(e.target.value)}
                    placeholder="e.g. Add PA door, whirlybirds, electrical fit-out, custom paint color, or crane delivery requirements..."
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0f172a]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={quoteBusy}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] disabled:bg-slate-400 text-white text-sm font-extrabold"
                >
                  <Send className="w-4 h-4" />
                  {quoteBusy ? 'Submitting…' : 'Submit Quote Request'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
