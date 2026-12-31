import {
  CheckCircle2,
  FilePlus2,
  Mail,
  MessageCircle,
  Minus,
  Plus,
  Printer,
  Trash2,
  Truck,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BUSINESS_INFO, CONTAINER_PRODUCTS } from '../data/catalog';
import { CartItem, ContainerProduct, DepotLocation, OrderRecord, PaymentMethod } from '../types';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  formatAud,
  submitToWeb3Forms,
} from '../utils/orders';

interface TaxInvoiceViewProps {
  orders: OrderRecord[];
  initialOrderNumber?: string;
  onCreateOrder?: (order: OrderRecord) => void;
  onTrackOrder?: (orderNumber: string) => void;
}

const PRODUCT_REF_PREFIX = 'PRODUCT::';

function formatAudExact(amount: number): string {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

function generateInvoiceOrderNumber(): string {
  const now = new Date();
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `AIM-${y}${m}${d}-${rand}`;
}

function buildCartItemFromProduct(
  product: ContainerProduct,
  variantId?: string,
  depot?: DepotLocation,
  quantity = 1,
  unitPriceOverride?: number
): CartItem {
  const variant = product.variants.find((v) => v.id === variantId) || product.variants[0];
  const resolvedPrice =
    typeof unitPriceOverride === 'number' && !Number.isNaN(unitPriceOverride) && unitPriceOverride >= 0
      ? unitPriceOverride
      : variant.priceAud;
  return {
    productId: product.id,
    slug: product.slug,
    name: product.name,
    sku: product.sku,
    image: product.image,
    variantId: variant.id,
    variantLabel: variant.label,
    depot: depot || product.depots[0],
    unitPriceAud: resolvedPrice,
    quantity,
  };
}

function BrandInvoiceLogo() {
  return (
    <div className="flex items-center gap-3.5">
      <img
        src="/src/assets/images/aim_logo_emblem_1798679295947.jpg"
        alt="AIM Shipping Containers logo"
        width={52}
        height={52}
        referrerPolicy="no-referrer"
        className="w-13 h-13 rounded-md object-cover border-2 border-[#D4AF37] shrink-0"
        style={{ printColorAdjust: 'exact', WebkitPrintColorAdjust: 'exact' }}
      />
      <div className="leading-tight">
        <p className="font-display font-black text-xl sm:text-2xl text-[#0B0F17] tracking-tight">
          {BUSINESS_INFO.brandName}
        </p>
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8C6A1D]">
          Australian Yard Direct Sales &amp; Hire
        </p>
      </div>
    </div>
  );
}

export function TaxInvoiceView({
  orders,
  initialOrderNumber,
  onCreateOrder,
  onTrackOrder,
}: TaxInvoiceViewProps) {
  const [selectedReference, setSelectedReference] = useState<string>(() => {
    if (initialOrderNumber && orders.some((o) => o.orderNumber === initialOrderNumber)) {
      return initialOrderNumber;
    }
    return orders[0]?.orderNumber || `${PRODUCT_REF_PREFIX}${CONTAINER_PRODUCTS[0].id}`;
  });
  const [gstIncluded, setGstIncluded] = useState(true);

  // Draft invoice builder state (used when an available product is selected in Order Reference)
  const [draftItems, setDraftItems] = useState<CartItem[]>(() => [
    buildCartItemFromProduct(CONTAINER_PRODUCTS[0]),
  ]);
  const [draftOrderNumber, setDraftOrderNumber] = useState<string>(() =>
    generateInvoiceOrderNumber()
  );
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliverySuburb, setDeliverySuburb] = useState('');
  const [deliveryPostcode, setDeliveryPostcode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Bank Transfer');
  const [notes, setNotes] = useState('');
  const [addProductId, setAddProductId] = useState<string>(CONTAINER_PRODUCTS[0].id);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  useEffect(() => {
    if (initialOrderNumber && orders.some((o) => o.orderNumber === initialOrderNumber)) {
      setSelectedReference(initialOrderNumber);
    }
  }, [initialOrderNumber, orders]);

  const isProductMode = selectedReference.startsWith(PRODUCT_REF_PREFIX);
  const selectedProductId = isProductMode
    ? selectedReference.slice(PRODUCT_REF_PREFIX.length)
    : null;
  const selectedProduct = useMemo(
    () => CONTAINER_PRODUCTS.find((p) => p.id === selectedProductId) || null,
    [selectedProductId]
  );

  const handleReferenceChange = (nextRef: string) => {
    setSelectedReference(nextRef);
    setSavedNotice(null);

    if (nextRef.startsWith(PRODUCT_REF_PREFIX)) {
      const prodId = nextRef.slice(PRODUCT_REF_PREFIX.length);
      const prod = CONTAINER_PRODUCTS.find((p) => p.id === prodId);
      if (prod) {
        setDraftItems([buildCartItemFromProduct(prod)]);
        setAddProductId(prod.id);
        setDraftOrderNumber(generateInvoiceOrderNumber());
      }
    }
  };

  const handleDraftVariantChange = (idx: number, variantId: string) => {
    setDraftItems((prev) =>
      prev.map((item, i) => {
        if (i !== idx) return item;
        const prod = CONTAINER_PRODUCTS.find((p) => p.id === item.productId);
        if (!prod) return item;
        const variant = prod.variants.find((v) => v.id === variantId) || prod.variants[0];
        return {
          ...item,
          variantId: variant.id,
          variantLabel: variant.label,
          unitPriceAud: variant.priceAud,
        };
      })
    );
  };

  const handleDraftDepotChange = (idx: number, depot: DepotLocation) => {
    setDraftItems((prev) => prev.map((item, i) => (i === idx ? { ...item, depot } : item)));
  };

  const handleDraftQtyChange = (idx: number, delta: number) => {
    setDraftItems((prev) =>
      prev.map((item, i) =>
        i === idx ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      )
    );
  };

  const handleDraftPriceChange = (idx: number, value: string) => {
    const parsed = parseFloat(value);
    setDraftItems((prev) =>
      prev.map((item, i) =>
        i === idx
          ? { ...item, unitPriceAud: Number.isNaN(parsed) || parsed < 0 ? 0 : parsed }
          : item
      )
    );
  };

  const handleAddDraftItem = () => {
    const prod = CONTAINER_PRODUCTS.find((p) => p.id === addProductId);
    if (!prod) return;
    setDraftItems((prev) => [...prev, buildCartItemFromProduct(prod)]);
  };

  const handleRemoveDraftItem = (idx: number) => {
    setDraftItems((prev) => (prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev));
  };

  const draftSubtotal = draftItems.reduce(
    (sum, item) => sum + item.unitPriceAud * item.quantity,
    0
  );

  const loggedOrder = !isProductMode
    ? orders.find((o) => o.orderNumber === selectedReference) || orders[0] || null
    : null;

  const activeOrder: OrderRecord | null = isProductMode
    ? {
        orderNumber: draftOrderNumber.trim() || generateInvoiceOrderNumber(),
        createdAt: new Date().toISOString(),
        customerName: customerName.trim() || 'Valued Customer',
        customerEmail: customerEmail.trim() || '—',
        customerPhone: customerPhone.trim() || '—',
        deliverySuburb: deliverySuburb.trim() || 'Australia-Wide',
        deliveryPostcode: deliveryPostcode.trim(),
        paymentMethod,
        channel: 'Order Form',
        status: 'Invoice Issued',
        items: draftItems,
        subtotalAud: draftSubtotal,
        notes: notes.trim() || undefined,
      }
    : loggedOrder;

  const buildOrderFromDraft = (): OrderRecord => {
    const orderNum = draftOrderNumber.trim() || generateInvoiceOrderNumber();
    return {
      orderNumber: orderNum,
      createdAt: new Date().toISOString(),
      customerName: customerName.trim() || 'Valued Customer',
      customerEmail: customerEmail.trim() || BUSINESS_INFO.email,
      customerPhone: customerPhone.trim() || BUSINESS_INFO.whatsappDisplay,
      deliverySuburb: deliverySuburb.trim() || 'Melbourne',
      deliveryPostcode: deliveryPostcode.trim() || '3000',
      paymentMethod,
      channel: 'Order Form',
      status: 'Invoice Issued',
      items: draftItems.map((i) => ({ ...i })),
      subtotalAud: draftSubtotal,
      notes: notes.trim() || undefined,
    };
  };

  const handleSaveInvoiceOrder = (): OrderRecord | null => {
    if (!isProductMode || !onCreateOrder || draftItems.length === 0) return null;
    const newOrder = buildOrderFromDraft();
    onCreateOrder(newOrder);
    void submitToWeb3Forms({
      subject: `Tax Invoice INV-${newOrder.orderNumber} — ${newOrder.customerName} (${formatAudExact(newOrder.subtotalAud)})`,
      name: newOrder.customerName,
      email: newOrder.customerEmail,
      phone: newOrder.customerPhone,
      message: [
        `Invoice Reference: INV-${newOrder.orderNumber}`,
        `Order Reference: ${newOrder.orderNumber}`,
        `Customer: ${newOrder.customerName}`,
        `Delivery: ${newOrder.deliverySuburb} ${newOrder.deliveryPostcode}`,
        `Payment Rail: ${newOrder.paymentMethod}`,
        `Items:`,
        ...newOrder.items.map(
          (i) =>
            `- ${i.quantity}x ${i.name} (${i.variantLabel}, ${i.depot}, SKU ${i.sku}) — ${formatAudExact(i.unitPriceAud * i.quantity)}`
        ),
        `Total AUD: ${formatAudExact(newOrder.subtotalAud)}`,
        newOrder.notes ? `Notes: ${newOrder.notes}` : '',
      ]
        .filter(Boolean)
        .join('\n'),
    });
    setSelectedReference(newOrder.orderNumber);
    setSavedNotice(
      `Invoice INV-${newOrder.orderNumber} saved and synced to Track Order.`
    );
    return newOrder;
  };

  const handleTrackCurrentInvoice = () => {
    if (!onTrackOrder) return;
    if (isProductMode) {
      const saved = handleSaveInvoiceOrder();
      if (saved) {
        onTrackOrder(saved.orderNumber);
      }
      return;
    }
    if (activeOrder) {
      onTrackOrder(activeOrder.orderNumber);
    }
  };

  const rawOrderAmount = activeOrder ? activeOrder.subtotalAud : 0;
  const totalAud = gstIncluded
    ? rawOrderAmount
    : Math.round((rawOrderAmount + rawOrderAmount * 0.1) * 100) / 100;
  const gstAud = gstIncluded
    ? Math.round((rawOrderAmount / 11) * 100) / 100
    : Math.round(rawOrderAmount * 0.1 * 100) / 100;
  const subtotalExGstAud = Math.round((totalAud - gstAud) * 100) / 100;

  const invoiceSummaryText = activeOrder
    ? [
        `Hello ${BUSINESS_INFO.brandName},`,
        ``,
        `Tax Invoice: INV-${activeOrder.orderNumber}`,
        `Order Reference: ${activeOrder.orderNumber}`,
        `Customer: ${activeOrder.customerName}`,
        `Customer Email: ${activeOrder.customerEmail}`,
        `Customer Phone: ${activeOrder.customerPhone}`,
        `Delivery: ${activeOrder.deliverySuburb} ${activeOrder.deliveryPostcode}`.trim(),
        `Payment Rail: ${activeOrder.paymentMethod}`,
        `Status: ${activeOrder.status}`,
        ``,
        `Items:`,
        ...activeOrder.items.map(
          (i) =>
            `- ${i.quantity}x ${i.name} (${i.variantLabel}) | Depot: ${i.depot} | SKU: ${i.sku} | ${formatAudExact(i.unitPriceAud * i.quantity)}`
        ),
        ``,
        `Subtotal (Excl. GST): ${formatAudExact(subtotalExGstAud)}`,
        `GST (10%): ${formatAudExact(gstAud)}`,
        `Total Payable (AUD Inc. GST): ${formatAudExact(totalAud)}`,
        activeOrder.notes ? `\nNotes: ${activeOrder.notes}` : '',
      ]
        .filter((line) => line !== undefined)
        .join('\n')
    : '';

  const invoiceMailtoUrl = activeOrder
    ? buildMailtoUrl(
        `Tax Invoice INV-${activeOrder.orderNumber} — ${activeOrder.customerName}`,
        invoiceSummaryText
      )
    : `mailto:${BUSINESS_INFO.email}`;

  const invoiceWhatsAppUrl = buildWhatsAppUrl(
    invoiceSummaryText ||
      `Hello ${BUSINESS_INFO.brandName}, I have a question regarding my tax invoice.`
  );

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="no-print space-y-2 mb-8">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#8C6A1D]">
          GST Compliance &amp; Billing
        </p>
        <h1 className="font-display font-black text-3xl sm:text-4xl text-[#0B0F17]">
          Australian Tax Invoices
        </h1>
        <p className="text-sm sm:text-base font-bold text-slate-700 max-w-3xl">
          Choose any logged customer order or select from all {CONTAINER_PRODUCTS.length} available
          products under Order Reference to create, preview, save, or print an official Australian
          GST Tax Invoice (ABN {BUSINESS_INFO.abn}).
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Control Column (Hidden when printing) */}
        <div className="no-print lg:col-span-5 xl:col-span-4 space-y-6">
          <div className="bg-white border-2 border-[#D4AF37]/35 rounded-xl p-6 space-y-5 shadow-sm">
            <h2 className="font-display font-extrabold text-lg text-[#0B0F17]">
              Select Order or Product
            </h2>

            <div>
              <label
                htmlFor="inv-order-select"
                className="block text-xs font-bold text-slate-800 mb-1.5"
              >
                Order Reference
              </label>
              <select
                id="inv-order-select"
                value={selectedReference}
                onChange={(e) => handleReferenceChange(e.target.value)}
                className="w-full h-11 px-3 text-sm font-bold bg-white border-2 border-slate-300 rounded-md text-[#0B0F17] focus:outline-none focus:border-[#C8A24D]"
              >
                {orders.length > 0 && (
                  <optgroup label={`Logged Customer Orders (${orders.length})`}>
                    {orders.map((ord) => (
                      <option key={ord.orderNumber} value={ord.orderNumber}>
                        {ord.orderNumber} — {ord.customerName} ({formatAud(ord.subtotalAud)})
                      </option>
                    ))}
                  </optgroup>
                )}

                <optgroup
                  label={`All Available Products — Create Invoice (${CONTAINER_PRODUCTS.length})`}
                >
                  {CONTAINER_PRODUCTS.map((prod) => (
                    <option key={prod.id} value={`${PRODUCT_REF_PREFIX}${prod.id}`}>
                      {prod.sku} — {prod.name} (
                      {prod.isQuoteOnly
                        ? 'Quote-Based'
                        : `${formatAud(prod.priceAud)}${prod.priceUnitSuffix ? ` ${prod.priceUnitSuffix}` : ''}`}
                      )
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            {savedNotice && (
              <div
                role="status"
                className="flex flex-col gap-2 rounded-md bg-emerald-50 border border-emerald-300 text-emerald-900 px-3.5 py-2.5 text-xs font-bold"
              >
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" />
                  <span>{savedNotice}</span>
                </div>
                {onTrackOrder && activeOrder && (
                  <button
                    type="button"
                    onClick={handleTrackCurrentInvoice}
                    className="self-start inline-flex items-center gap-1.5 text-emerald-950 underline underline-offset-2 hover:text-emerald-700"
                  >
                    <Truck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open {activeOrder.orderNumber} in Track Order</span>
                  </button>
                )}
              </div>
            )}

            {/* Create Invoice Controls when a Product is chosen from Order Reference */}
            {isProductMode && selectedProduct && (
              <div className="space-y-4 pt-4 border-t border-slate-200">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display font-extrabold text-base text-[#0B0F17]">
                    Create Invoice Details
                  </h3>
                  <span className="text-[11px] font-mono font-bold text-[#8C6A1D]">
                    {draftItems.length} line{draftItems.length === 1 ? '' : 's'}
                  </span>
                </div>

                {/* Editable Invoice Reference Number */}
                <div>
                  <label
                    htmlFor="inv-ref-input"
                    className="block text-xs font-bold text-slate-800 mb-1"
                  >
                    Invoice / Order Ref #
                  </label>
                  <input
                    id="inv-ref-input"
                    type="text"
                    value={draftOrderNumber}
                    onChange={(e) => setDraftOrderNumber(e.target.value)}
                    className="w-full h-10 px-3 text-xs font-mono font-bold bg-white border border-slate-300 rounded-md text-[#0B0F17] focus:outline-none focus:border-[#C8A24D]"
                  />
                </div>

                {/* Selected Product Line Items */}
                <div className="space-y-3">
                  {draftItems.map((item, idx) => {
                    const prod = CONTAINER_PRODUCTS.find((p) => p.id === item.productId);
                    if (!prod) return null;
                    return (
                      <div
                        key={`${item.productId}-${idx}`}
                        className="rounded-lg bg-[#F7F5F0] border border-[#D4AF37]/30 p-3 space-y-2.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-xs font-extrabold text-[#0B0F17] leading-snug">
                              {item.name}
                            </p>
                            <p className="text-[10px] font-mono font-bold text-slate-600">
                              SKU: {item.sku}
                            </p>
                          </div>
                          {draftItems.length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleRemoveDraftItem(idx)}
                              aria-label={`Remove ${item.name}`}
                              className="text-slate-500 hover:text-red-700 p-1 shrink-0"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>

                        <div className="space-y-2">
                          <select
                            aria-label={`Configuration for ${item.name}`}
                            value={item.variantId}
                            onChange={(e) => handleDraftVariantChange(idx, e.target.value)}
                            className="w-full h-9 px-2.5 text-xs font-bold bg-white border border-slate-300 rounded text-[#0B0F17] focus:outline-none focus:border-[#C8A24D]"
                          >
                            {prod.variants.map((v) => (
                              <option key={v.id} value={v.id}>
                                {v.label} —{' '}
                                {v.isQuoteOnly
                                  ? 'Quote'
                                  : `${formatAud(v.priceAud)}${v.priceSuffix ? ` ${v.priceSuffix}` : ''}`}
                              </option>
                            ))}
                          </select>

                          <div className="grid grid-cols-2 gap-2">
                            <select
                              aria-label={`Dispatch depot for ${item.name}`}
                              value={item.depot}
                              onChange={(e) =>
                                handleDraftDepotChange(idx, e.target.value as DepotLocation)
                              }
                              className="w-full h-9 px-2 text-xs font-bold bg-white border border-slate-300 rounded text-[#0B0F17] focus:outline-none focus:border-[#C8A24D]"
                            >
                              {prod.depots.map((d) => (
                                <option key={d} value={d}>
                                  {d}
                                </option>
                              ))}
                            </select>

                            <div className="inline-flex items-center justify-between border border-slate-300 bg-white rounded h-9 px-1">
                              <button
                                type="button"
                                aria-label="Decrease quantity"
                                onClick={() => handleDraftQtyChange(idx, -1)}
                                className="w-7 h-7 flex items-center justify-center text-slate-700 hover:bg-[#FAF7EF] rounded"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="font-mono font-bold text-xs tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                aria-label="Increase quantity"
                                onClick={() => handleDraftQtyChange(idx, 1)}
                                className="w-7 h-7 flex items-center justify-center text-slate-700 hover:bg-[#FAF7EF] rounded"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold text-slate-600 mb-0.5">
                              Unit Price (AUD)
                            </label>
                            <input
                              type="number"
                              min="0"
                              step="0.01"
                              value={item.unitPriceAud}
                              onChange={(e) => handleDraftPriceChange(idx, e.target.value)}
                              className="w-full h-9 px-2.5 text-xs font-mono font-bold bg-white border border-slate-300 rounded text-[#0B0F17] focus:outline-none focus:border-[#C8A24D]"
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Add Another Available Product Line */}
                <div className="flex gap-2">
                  <select
                    aria-label="Choose another product to add"
                    value={addProductId}
                    onChange={(e) => setAddProductId(e.target.value)}
                    className="flex-1 min-w-0 h-9 px-2 text-xs font-bold bg-white border border-slate-300 rounded-md text-[#0B0F17] focus:outline-none focus:border-[#C8A24D]"
                  >
                    {CONTAINER_PRODUCTS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.sku} — {p.name}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={handleAddDraftItem}
                    className="h-9 px-3 rounded-md bg-[#0B0F17] text-[#F0D78C] text-xs font-bold hover:bg-[#182132] inline-flex items-center gap-1 shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>

                {/* Bill To Customer Fields */}
                <div className="space-y-2.5 pt-2 border-t border-slate-200">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-slate-700">
                    Bill To / Customer
                  </p>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Customer or Company Name"
                    aria-label="Customer or Company Name"
                    className="w-full h-9 px-3 text-xs font-bold bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#C8A24D]"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="Email"
                      aria-label="Customer Email"
                      className="w-full h-9 px-3 text-xs font-bold bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#C8A24D]"
                    />
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="Phone"
                      aria-label="Customer Phone"
                      className="w-full h-9 px-3 text-xs font-bold bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#C8A24D]"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={deliverySuburb}
                      onChange={(e) => setDeliverySuburb(e.target.value)}
                      placeholder="Suburb / City"
                      aria-label="Delivery Suburb"
                      className="col-span-2 w-full h-9 px-3 text-xs font-bold bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#C8A24D]"
                    />
                    <input
                      type="text"
                      value={deliveryPostcode}
                      onChange={(e) => setDeliveryPostcode(e.target.value)}
                      placeholder="Postcode"
                      aria-label="Delivery Postcode"
                      className="w-full h-9 px-3 text-xs font-bold bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#C8A24D]"
                    />
                  </div>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                    aria-label="Payment Method"
                    className="w-full h-9 px-3 text-xs font-bold bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#C8A24D]"
                  >
                    {BUSINESS_INFO.paymentMethods.map((method) => (
                      <option key={method} value={method}>
                        Payment Rail: {method}
                      </option>
                    ))}
                  </select>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Optional delivery or invoice notes..."
                    aria-label="Invoice Notes"
                    className="w-full px-3 py-2 text-xs font-bold bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#C8A24D]"
                  />
                </div>
              </div>
            )}

            <label className="flex items-center gap-2.5 text-sm font-bold text-slate-800 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={gstIncluded}
                onChange={(e) => setGstIncluded(e.target.checked)}
                className="w-4 h-4 accent-[#D4AF37]"
              />
              <span>Listed prices already include 10% Australian GST</span>
            </label>

            <div className="space-y-2.5">
              {isProductMode && onCreateOrder && (
                <button
                  type="button"
                  onClick={handleSaveInvoiceOrder}
                  className="w-full h-11 px-4 text-sm font-bold rounded-md bg-[#0B0F17] text-[#F0D78C] border-2 border-[#D4AF37] hover:bg-[#182132] inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <FilePlus2 className="w-4 h-4" />
                  <span>Save &amp; Create Invoice</span>
                </button>
              )}

              {onTrackOrder && activeOrder && (
                <button
                  type="button"
                  onClick={handleTrackCurrentInvoice}
                  className="w-full h-11 px-4 text-sm font-bold rounded-md bg-white text-[#0B0F17] border-2 border-[#0B0F17]/25 hover:border-[#D4AF37] hover:bg-[#FAF7EF] inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Truck className="w-4 h-4 text-[#8C6A1D]" aria-hidden="true" />
                  <span>
                    {isProductMode ? 'Save & Track Order' : `Track ${activeOrder.orderNumber}`}
                  </span>
                </button>
              )}

              {activeOrder && (
                <>
                  <a
                    href={invoiceMailtoUrl}
                    className="w-full h-11 px-4 text-sm font-bold rounded-md bg-white text-[#0B0F17] border-2 border-[#D4AF37]/60 hover:bg-[#FAF7EF] inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#8C6A1D]" aria-hidden="true" />
                    <span>Send Invoice to Email</span>
                  </a>
                  <a
                    href={invoiceWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-11 px-4 text-sm font-bold rounded-md bg-white text-[#0B0F17] border-2 border-[#0B0F17]/20 hover:border-[#D4AF37] hover:bg-[#FAF7EF] inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#8C6A1D]" aria-hidden="true" />
                    <span>Send Invoice via WhatsApp</span>
                  </a>
                </>
              )}

              <button
                type="button"
                onClick={() => window.print()}
                disabled={!activeOrder}
                className="btn-gold-shimmer w-full h-11 px-4 text-sm font-bold rounded-md inline-flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Save PDF</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Official Printable Australian Tax Invoice Preview */}
        <div className="lg:col-span-7 xl:col-span-8 bg-white border-2 border-[#D4AF37]/35 rounded-xl p-8 sm:p-10 shadow-sm print:border-slate-300 print:shadow-none">
          {activeOrder ? (
            <div className="space-y-8">
              {/* Invoice Header with Brand Logo */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b-2 border-[#D4AF37]/50">
                <div className="space-y-2.5">
                  <BrandInvoiceLogo />
                  <div className="text-xs font-bold text-slate-700 space-y-0.5 pl-0.5">
                    <p>
                      Holder: {BUSINESS_INFO.holderName} · ABN: {BUSINESS_INFO.abn}
                    </p>
                    <p>{BUSINESS_INFO.streetAddress}</p>
                    <p>
                      <a
                        href={invoiceMailtoUrl}
                        className="text-[#0B0F17] underline underline-offset-2 hover:text-[#8C6A1D]"
                      >
                        {BUSINESS_INFO.email}
                      </a>{' '}
                      ·{' '}
                      <a
                        href={invoiceWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0B0F17] underline underline-offset-2 hover:text-[#8C6A1D]"
                      >
                        {BUSINESS_INFO.whatsappDisplay}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="text-left sm:text-right space-y-1 shrink-0">
                  <p className="font-display font-black text-2xl sm:text-3xl text-[#0B0F17]">
                    TAX INVOICE
                  </p>
                  <p className="font-mono font-bold text-sm text-[#0B0F17]">
                    INV-{activeOrder.orderNumber}
                  </p>
                  <p className="text-xs font-bold text-slate-600">
                    Issued:{' '}
                    {new Date(activeOrder.createdAt).toLocaleDateString('en-AU', {
                      year: 'numeric',
                      month: 'short',
                      day: '2-digit',
                    })}
                  </p>
                  {isProductMode && (
                    <span className="no-print inline-block mt-1 px-2 py-0.5 rounded bg-amber-50 border border-amber-300 text-[10px] font-extrabold uppercase tracking-wider text-amber-900">
                      Draft Preview
                    </span>
                  )}
                </div>
              </div>

              {/* Customer & Delivery Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div className="space-y-1">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-[#8C6A1D]">
                    Bill To
                  </p>
                  <p className="font-extrabold text-[#0B0F17]">{activeOrder.customerName}</p>
                  <p className="font-bold text-slate-700">{activeOrder.customerPhone}</p>
                  <p className="font-bold text-slate-700">{activeOrder.customerEmail}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-[#8C6A1D]">
                    Delivery &amp; Settlement
                  </p>
                  <p className="font-extrabold text-[#0B0F17]">
                    {activeOrder.deliverySuburb} {activeOrder.deliveryPostcode}
                  </p>
                  <p className="font-bold text-slate-700">
                    Payment Rail: {activeOrder.paymentMethod}
                  </p>
                  <p className="font-bold text-slate-700">Status: {activeOrder.status}</p>
                </div>
              </div>

              {/* Line Items Table */}
              <div className="border-2 border-slate-200 rounded-md overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#0B0F17] text-[#F0D78C] border-b border-[#D4AF37]/40 text-xs">
                      <th className="py-3 px-4 font-extrabold">Product &amp; Depot</th>
                      <th className="py-3 px-4 font-extrabold text-right">Qty</th>
                      <th className="py-3 px-4 font-extrabold text-right">Unit (AUD)</th>
                      <th className="py-3 px-4 font-extrabold text-right">Line Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {activeOrder.items.map((item, idx) => (
                      <tr key={`${item.productId}-${item.variantId}-${item.depot}-${idx}`}>
                        <td className="py-3.5 px-4">
                          <p className="font-extrabold text-[#0B0F17]">{item.name}</p>
                          <p className="text-xs font-bold text-slate-600">
                            {item.variantLabel} · Depot: {item.depot} · SKU: {item.sku}
                          </p>
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono font-bold tabular-nums">
                          {item.quantity}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono font-bold tabular-nums">
                          {formatAudExact(item.unitPriceAud)}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono font-bold text-[#0B0F17] tabular-nums">
                          {formatAudExact(item.unitPriceAud * item.quantity)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Totals Summary */}
              <div className="flex justify-end">
                <dl className="w-full sm:w-80 space-y-2 text-sm">
                  <div className="flex justify-between font-bold text-slate-700">
                    <dt>Subtotal (Excl. GST)</dt>
                    <dd className="font-mono tabular-nums">{formatAudExact(subtotalExGstAud)}</dd>
                  </div>
                  <div className="flex justify-between font-bold text-slate-700">
                    <dt>GST (10%)</dt>
                    <dd className="font-mono tabular-nums">{formatAudExact(gstAud)}</dd>
                  </div>
                  <div className="flex justify-between pt-2.5 border-t-2 border-[#D4AF37] font-extrabold text-base text-[#0B0F17]">
                    <dt>Total Payable (AUD Inc. GST)</dt>
                    <dd className="font-mono tabular-nums">{formatAudExact(totalAud)}</dd>
                  </div>
                </dl>
              </div>

              {/* Notes & Payment Footer */}
              <div className="pt-6 border-t border-slate-200 text-xs font-bold text-slate-700 space-y-1.5">
                <p>
                  Accepted Settlement: Australian Bank Transfer, PayID, BTC, or USDT. Delivery
                  freight is confirmed separately if applicable.
                </p>
                <p>
                  Remittance &amp; Invoice Inquiries:{' '}
                  <a
                    href={invoiceMailtoUrl}
                    className="text-[#0B0F17] underline underline-offset-2 hover:text-[#8C6A1D]"
                  >
                    {BUSINESS_INFO.email}
                  </a>{' '}
                  ·{' '}
                  <a
                    href={invoiceWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0B0F17] underline underline-offset-2 hover:text-[#8C6A1D]"
                  >
                    WhatsApp {BUSINESS_INFO.whatsappDisplay}
                  </a>
                </p>
                {activeOrder.notes && <p>Order Notes: {activeOrder.notes}</p>}
              </div>
            </div>
          ) : (
            <p className="text-sm font-bold text-slate-700">No orders available to invoice yet.</p>
          )}
        </div>
      </div>
    </section>
  );
}
