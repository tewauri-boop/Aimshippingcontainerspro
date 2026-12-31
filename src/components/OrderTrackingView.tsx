import { CheckCircle2, FileText, Mail, MessageCircle, PackageCheck, Search, Truck } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { BUSINESS_INFO } from '../data/catalog';
import { OrderRecord } from '../types';
import { buildMailtoUrl, buildWhatsAppUrl, formatAud } from '../utils/orders';

interface OrderTrackingViewProps {
  orders: OrderRecord[];
  initialOrderQuery?: string;
  onOpenInvoice?: (orderNumber: string) => void;
}

const ORDER_STAGES: OrderRecord['status'][] = [
  'Quote Received',
  'Invoice Issued',
  'Depot Inspection',
  'In Transit',
  'Delivered',
];

function normalizeOrderRef(value: string): string {
  return value.trim().toLowerCase().replace(/^inv-/, '');
}

export function OrderTrackingView({
  orders,
  initialOrderQuery = '',
  onOpenInvoice,
}: OrderTrackingViewProps) {
  const [query, setQuery] = useState(initialOrderQuery || orders[0]?.orderNumber || '');
  const [activeOrder, setActiveOrder] = useState<OrderRecord | null>(() => {
    if (initialOrderQuery) {
      const target = normalizeOrderRef(initialOrderQuery);
      return orders.find((o) => normalizeOrderRef(o.orderNumber) === target) || null;
    }
    return orders[0] || null;
  });
  const [searchedNotFound, setSearchedNotFound] = useState(false);

  useEffect(() => {
    if (initialOrderQuery) {
      setQuery(initialOrderQuery);
      const target = normalizeOrderRef(initialOrderQuery);
      const found = orders.find((o) => normalizeOrderRef(o.orderNumber) === target);
      setActiveOrder(found || null);
      setSearchedNotFound(!found);
    } else if (orders[0]) {
      setQuery(orders[0].orderNumber);
      setActiveOrder(orders[0]);
      setSearchedNotFound(false);
    }
  }, [initialOrderQuery, orders]);

  const handleLookup = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = normalizeOrderRef(query);
    if (!cleaned) return;
    const match = orders.find((o) => normalizeOrderRef(o.orderNumber) === cleaned);
    if (match) {
      setActiveOrder(match);
      setSearchedNotFound(false);
    } else {
      setActiveOrder(null);
      setSearchedNotFound(true);
    }
  };

  const quickSelectOrder = (orderNumber: string) => {
    setQuery(orderNumber);
    const match = orders.find((o) => o.orderNumber === orderNumber) || null;
    setActiveOrder(match);
    setSearchedNotFound(false);
  };

  const activeStageIdx = activeOrder ? ORDER_STAGES.indexOf(activeOrder.status) : -1;

  const trackingSummaryText = activeOrder
    ? [
        `Hello ${BUSINESS_INFO.brandName},`,
        ``,
        `I am checking on the following order:`,
        `Order Reference: ${activeOrder.orderNumber}`,
        `Invoice Reference: INV-${activeOrder.orderNumber}`,
        `Customer: ${activeOrder.customerName}`,
        `Destination: ${activeOrder.deliverySuburb} ${activeOrder.deliveryPostcode}`.trim(),
        `Current Stage: ${activeOrder.status}`,
        `Payment Method: ${activeOrder.paymentMethod}`,
        ``,
        `Items:`,
        ...activeOrder.items.map(
          (i) => `- ${i.quantity}x ${i.name} (${i.variantLabel}) | Depot: ${i.depot}`
        ),
        ``,
        `Subtotal (AUD): ${formatAud(activeOrder.subtotalAud)}`,
      ].join('\n')
    : `Hello ${BUSINESS_INFO.brandName}, I am checking on an order${query.trim() ? `: ${query.trim()}` : ''}.`;

  const trackingMailtoUrl = buildMailtoUrl(
    activeOrder
      ? `Order Tracking Inquiry: ${activeOrder.orderNumber} (INV-${activeOrder.orderNumber})`
      : `Order Tracking Inquiry${query.trim() ? `: ${query.trim()}` : ''}`,
    trackingSummaryText
  );

  const trackingWhatsAppUrl = buildWhatsAppUrl(trackingSummaryText);

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="space-y-2 mb-8">
        <p className="text-xs font-semibold tracking-wider text-[#8C6A1D]">
          Dispatch &amp; Logistics
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B0F17]">
          Track Container Order
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Enter your AIMSHIPPINGCONTAINERSPRO order reference to check depot inspection and
          transport dispatch progress.
        </p>
      </div>

      {/* Search Box */}
      <form
        onSubmit={handleLookup}
        className="bg-white border border-slate-200 rounded-lg p-5 space-y-3 mb-8"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter Order Reference (e.g. AIM-2026-1124)"
              aria-label="Order reference number"
              className="w-full h-11 pl-10 pr-4 font-mono text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#C8A24D]"
            />
          </div>
          <button
            type="submit"
            className="btn-gold-shimmer h-11 px-6 text-sm font-bold rounded-md whitespace-nowrap"
          >
            Track Order
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
          <span>Recent orders &amp; invoices:</span>
          {orders.slice(0, 6).map((ord, idx) => (
            <button
              key={ord.orderNumber}
              type="button"
              onClick={() => quickSelectOrder(ord.orderNumber)}
              className={`font-mono px-2.5 py-1 rounded border transition-colors ${
                activeOrder?.orderNumber === ord.orderNumber
                  ? 'bg-[#0B0F17] text-[#F0D78C] border-[#D4AF37]'
                  : 'bg-[#F7F5F0] text-[#0B0F17] border-slate-300 hover:border-[#D4AF37]'
              }`}
            >
              {ord.orderNumber}
              {idx === 0 ? ' (Latest)' : ''}
            </button>
          ))}
        </div>
      </form>

      {searchedNotFound ? (
        <div className="bg-white border border-slate-200 rounded-lg p-8 text-center space-y-2">
          <p className="font-display font-extrabold text-lg text-slate-900">
            No order found matching &ldquo;{query}&rdquo;
          </p>
          <p className="text-sm text-slate-600">
            Check your order reference format (e.g. AIM-2026-1124), email{' '}
            <a
              href={trackingMailtoUrl}
              className="text-[#0B0F17] underline underline-offset-2 hover:text-[#8C6A1D]"
            >
              {BUSINESS_INFO.email}
            </a>
            , or contact our dispatch desk via{' '}
            <a
              href={trackingWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0B0F17] underline underline-offset-2 hover:text-[#8C6A1D]"
            >
              WhatsApp {BUSINESS_INFO.whatsappDisplay}
            </a>{' '}
            (fastest response).
          </p>
        </div>
      ) : (
        activeOrder && (
          <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <p className="text-xs text-slate-500">Order Reference</p>
                <h2 className="font-mono font-bold text-2xl text-[#0B0F17]">
                  {activeOrder.orderNumber}
                </h2>
                <p className="font-mono text-xs text-[#8C6A1D] mt-0.5">
                  Invoice: INV-{activeOrder.orderNumber}
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  {activeOrder.customerName} · Destination: {activeOrder.deliverySuburb}{' '}
                  {activeOrder.deliveryPostcode}
                </p>
              </div>
              <div className="text-left sm:text-right flex flex-col sm:items-end gap-2">
                <div>
                  <p className="text-xs text-slate-500">Current Stage</p>
                  <p className="font-display font-extrabold text-base text-[#8C6A1D] inline-flex items-center gap-1.5 mt-0.5">
                    <Truck className="w-4 h-4" aria-hidden="true" />
                    <span>{activeOrder.status}</span>
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Payment: {activeOrder.paymentMethod}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {onOpenInvoice && (
                    <button
                      type="button"
                      onClick={() => onOpenInvoice(activeOrder.orderNumber)}
                      className="h-9 px-3.5 text-xs font-semibold text-[#F0D78C] bg-[#0B0F17] hover:bg-[#182132] rounded-md inline-flex items-center gap-1.5 transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>View Tax Invoice</span>
                    </button>
                  )}
                  <a
                    href={trackingMailtoUrl}
                    className="h-9 px-3.5 text-xs font-bold text-[#0B0F17] bg-white border-2 border-[#D4AF37]/60 hover:bg-[#FAF7EF] rounded-md inline-flex items-center gap-1.5 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#8C6A1D]" aria-hidden="true" />
                    <span>Email Dispatch</span>
                  </a>
                </div>
              </div>
            </div>

            {/* 5-Stage Dispatch Progress */}
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
              {ORDER_STAGES.map((stage, idx) => {
                const isDone = idx <= activeStageIdx;
                return (
                  <div
                    key={stage}
                    className={`p-3.5 rounded-md border ${
                      isDone
                        ? 'border-[#C8A24D] bg-[#FAF6EA] text-[#0B0F17]'
                        : 'border-slate-200 bg-white text-slate-400'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4 text-[#8C6A1D] shrink-0" />
                      ) : (
                        <PackageCheck className="w-4 h-4 shrink-0" />
                      )}
                      <span>{stage}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Itemized Order Breakdown */}
            <div>
              <h3 className="font-display font-extrabold text-base text-[#0B0F17] mb-3">
                Allocated Units
              </h3>
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-md overflow-hidden">
                {activeOrder.items.map((item, idx) => (
                  <div
                    key={`${item.productId}-${item.variantId}-${item.depot}-${idx}`}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
                  >
                    <div>
                      <p className="font-semibold text-slate-900">
                        {item.quantity}× {item.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {item.variantLabel} · Dispatch Depot: {item.depot}
                      </p>
                    </div>
                    <p className="font-mono font-bold text-slate-900 tabular-nums">
                      {formatAud(item.unitPriceAud * item.quantity)}
                    </p>
                  </div>
                ))}
                <div className="p-4 bg-[#FAF6EA] flex items-center justify-between text-sm font-semibold">
                  <span>Subtotal (AUD)</span>
                  <span className="font-mono text-base text-[#0B0F17] tabular-nums">
                    {formatAud(activeOrder.subtotalAud)}
                  </span>
                </div>
              </div>
            </div>

            {/* Email & WhatsApp Dispatch Footer Links */}
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs font-bold text-slate-700">
              <span>
                Need delivery updates or proof of delivery for {activeOrder.orderNumber}?
              </span>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={trackingWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#0B0F17] underline underline-offset-2 hover:text-[#8C6A1D]"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#8C6A1D]" aria-hidden="true" />
                  <span>WhatsApp {BUSINESS_INFO.whatsappDisplay}</span>
                </a>
                <a
                  href={trackingMailtoUrl}
                  className="inline-flex items-center gap-1.5 text-[#0B0F17] underline underline-offset-2 hover:text-[#8C6A1D]"
                >
                  <Mail className="w-3.5 h-3.5 text-[#8C6A1D]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>
        )
      )}
    </section>
  );
}
