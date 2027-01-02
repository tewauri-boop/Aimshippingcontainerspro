import {
  CheckCircle2,
  FileText,
  Mail,
  MessageCircle,
  Minus,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { BUSINESS_INFO } from '../data/catalog';
import { CartItem, OrderRecord, PaymentMethod } from '../types';
import {
  buildMailtoUrl,
  buildOrderWhatsAppMessage,
  buildWhatsAppUrl,
  formatAud,
  generateOrderNumber,
  submitEnquiry,
} from '../utils/orders';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, variantId: string, depot: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string, depot: string) => void;
  onClearCart: () => void;
  onOrderCreated: (order: OrderRecord) => void;
  onTrackOrder: (orderNumber: string) => void;
  onOpenInvoice?: (orderNumber: string) => void;
  onOpenShippingPolicy?: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onOrderCreated,
  onTrackOrder,
  onOpenInvoice,
  onOpenShippingPolicy,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliverySuburb, setDeliverySuburb] = useState('');
  const [deliveryPostcode, setDeliveryPostcode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Bank Transfer');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [formError, setFormError] = useState('');

  if (!isOpen) return null;

  const subtotalAud = items.reduce((sum, item) => sum + item.unitPriceAud * item.quantity, 0);

  const validateCustomer = (): boolean => {
    if (!customerName.trim() || !customerPhone.trim() || !deliverySuburb.trim()) {
      setFormError('Please enter your name, phone number, and delivery suburb.');
      return false;
    }
    setFormError('');
    return true;
  };

  const createOrderObject = (channel: 'Order Form' | 'WhatsApp Checkout'): OrderRecord => ({
    orderNumber: generateOrderNumber(),
    createdAt: new Date().toISOString(),
    customerName: customerName.trim(),
    customerEmail: customerEmail.trim() || 'pending-email@client.au',
    customerPhone: customerPhone.trim(),
    deliverySuburb: deliverySuburb.trim(),
    deliveryPostcode: deliveryPostcode.trim() || 'AU',
    paymentMethod,
    channel,
    status: 'Quote Received',
    items: [...items],
    subtotalAud,
    notes: notes.trim() || undefined,
  });

  const handleEmailFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0 || !validateCustomer()) return;
    setSubmitting(true);

    const newOrder = createOrderObject('Order Form');
    const summaryText = buildOrderWhatsAppMessage({
      orderNumber: newOrder.orderNumber,
      items: newOrder.items,
      subtotalAud: newOrder.subtotalAud,
      customerName: newOrder.customerName,
      customerPhone: newOrder.customerPhone,
      deliverySuburb: newOrder.deliverySuburb,
      deliveryPostcode: newOrder.deliveryPostcode,
      paymentMethod: newOrder.paymentMethod,
      notes: newOrder.notes,
    });

    const delivered = await submitEnquiry({
      subject: `Container Order Request ${newOrder.orderNumber}`,
      name: newOrder.customerName,
      email: newOrder.customerEmail,
      phone: newOrder.customerPhone,
      message: summaryText,
      metadata: {
        orderNumber: newOrder.orderNumber,
        paymentMethod: newOrder.paymentMethod,
        subtotalAud: String(newOrder.subtotalAud),
      },
    });
    if (!delivered) {
      setFormError(`We could not send your order. Please message us on WhatsApp at ${BUSINESS_INFO.whatsappDisplay}.`);
      setSubmitting(false);
      return;
    }

    onOrderCreated(newOrder);
    onClearCart();
    setConfirmedOrder(newOrder);
    setSubmitting(false);
  };

  const handleWhatsAppCheckout = () => {
    if (items.length === 0 || !validateCustomer()) return;
    const newOrder = createOrderObject('WhatsApp Checkout');
    const message = buildOrderWhatsAppMessage({
      orderNumber: newOrder.orderNumber,
      items: newOrder.items,
      subtotalAud: newOrder.subtotalAud,
      customerName: newOrder.customerName,
      customerPhone: newOrder.customerPhone,
      deliverySuburb: newOrder.deliverySuburb,
      deliveryPostcode: newOrder.deliveryPostcode,
      paymentMethod: newOrder.paymentMethod,
      notes: newOrder.notes,
    });
    const url = buildWhatsAppUrl(message);
    onOrderCreated(newOrder);
    onClearCart();
    setConfirmedOrder(newOrder);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Quote Bag and Checkout"
    >
      <div className="w-full max-w-lg bg-[#F7F5F0] h-full flex flex-col shadow-2xl border-l border-[#D4AF37]/30">
        {/* Drawer Header */}
        <div className="px-6 py-4 bg-[#0B0F17] text-white border-b border-[#D4AF37]/30 flex items-center justify-between">
          <div>
            <h2 className="font-display font-extrabold text-xl text-[#F0D78C]">
              Quote Bag &amp; Checkout
            </h2>
            <p className="text-xs text-slate-300">
              AUD pricing · Bank Transfer &amp; PayID
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setConfirmedOrder(null);
              onClose();
            }}
            aria-label="Close Quote Bag"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-slate-300 hover:bg-white/10 hover:text-[#F0D78C] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {confirmedOrder ? (
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-900">
                    Order #{confirmedOrder.orderNumber} Confirmed
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Your {confirmedOrder.channel.toLowerCase()} has been logged for{' '}
                    {confirmedOrder.deliverySuburb} ({confirmedOrder.paymentMethod}).
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-4 text-sm space-y-2">
                {confirmedOrder.items.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId}-${item.depot}`}
                    className="flex justify-between text-slate-700"
                  >
                    <span>
                      {item.quantity}× {item.name} ({item.depot})
                    </span>
                    <span className="font-mono tabular-nums">
                      {formatAud(item.unitPriceAud * item.quantity)}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between font-semibold text-slate-900 pt-2 border-t border-slate-200">
                  <span>Subtotal (AUD)</span>
                  <span className="font-mono tabular-nums">
                    {formatAud(confirmedOrder.subtotalAud)}
                  </span>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const num = confirmedOrder.orderNumber;
                    setConfirmedOrder(null);
                    onClose();
                    onTrackOrder(num);
                  }}
                  className="flex-1 h-11 px-4 text-sm font-semibold text-white bg-[#0B0F17] hover:bg-[#182132] rounded-md transition-colors"
                >
                  Track {confirmedOrder.orderNumber}
                </button>
                {onOpenInvoice && (
                  <button
                    type="button"
                    onClick={() => {
                      const num = confirmedOrder.orderNumber;
                      setConfirmedOrder(null);
                      onClose();
                      onOpenInvoice(num);
                    }}
                    className="btn-gold-shimmer h-11 px-4 text-sm font-bold rounded-md inline-flex items-center justify-center gap-2"
                  >
                    <FileText className="w-4 h-4" />
                    <span>View Invoice</span>
                  </button>
                )}
                <a
                  href={buildWhatsAppUrl(
                    buildOrderWhatsAppMessage({
                      orderNumber: confirmedOrder.orderNumber,
                      items: confirmedOrder.items,
                      subtotalAud: confirmedOrder.subtotalAud,
                      customerName: confirmedOrder.customerName,
                      customerPhone: confirmedOrder.customerPhone,
                      deliverySuburb: confirmedOrder.deliverySuburb,
                      deliveryPostcode: confirmedOrder.deliveryPostcode,
                      paymentMethod: confirmedOrder.paymentMethod,
                      notes: confirmedOrder.notes,
                    })
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-4 text-sm font-bold text-[#0B0F17] border border-[#0B0F17]/25 hover:border-[#C8A24D] hover:bg-white rounded-md inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#8C6A1D]" />
                  <span>WhatsApp Copy</span>
                </a>
                <a
                  href={buildMailtoUrl(
                    `Order ${confirmedOrder.orderNumber} — ${confirmedOrder.customerName}`,
                    buildOrderWhatsAppMessage({
                      orderNumber: confirmedOrder.orderNumber,
                      items: confirmedOrder.items,
                      subtotalAud: confirmedOrder.subtotalAud,
                      customerName: confirmedOrder.customerName,
                      customerPhone: confirmedOrder.customerPhone,
                      deliverySuburb: confirmedOrder.deliverySuburb,
                      deliveryPostcode: confirmedOrder.deliveryPostcode,
                      paymentMethod: confirmedOrder.paymentMethod,
                      notes: confirmedOrder.notes,
                    })
                  )}
                  className="h-11 px-4 text-sm font-bold text-slate-700 border border-slate-300 hover:bg-white rounded-md inline-flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Copy</span>
                </a>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="font-display font-extrabold text-base text-slate-900">
                Your Quote Bag is empty
              </p>
              <p className="text-sm text-slate-500 max-w-xs mx-auto">
                Add any 5ft, 9ft, 10ft, 12ft, 20ft, 40ft container, forklift attachment, or
                transportable building to request a firm AUD delivery quote or checkout via WhatsApp.
              </p>
            </div>
          ) : (
            <>
              {/* Itemized List */}
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg bg-white">
                {items.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId}-${item.depot}`}
                    className="p-4 flex gap-4 items-start"
                  >
                    <div className="w-20 h-16 bg-slate-100 rounded border border-slate-200 overflow-hidden shrink-0">
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 space-y-1">
                      <p className="font-semibold text-sm text-slate-900 truncate">{item.name}</p>
                      <p className="text-xs text-slate-500">
                        {item.variantLabel} · {item.depot}
                      </p>
                      <div className="flex items-center justify-between pt-2">
                        <div className="inline-flex items-center border border-slate-200 rounded h-8">
                          <button
                            type="button"
                            aria-label="Decrease item quantity"
                            onClick={() =>
                              onUpdateQty(item.productId, item.variantId, item.depot, -1)
                            }
                            className="w-7 h-full flex items-center justify-center text-slate-600 hover:bg-slate-100"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center font-mono text-xs tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase item quantity"
                            onClick={() =>
                              onUpdateQty(item.productId, item.variantId, item.depot, 1)
                            }
                            className="w-7 h-full flex items-center justify-center text-slate-600 hover:bg-slate-100"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="font-mono font-semibold text-sm text-slate-900 tabular-nums">
                            {formatAud(item.unitPriceAud * item.quantity)}
                          </span>
                          <button
                            type="button"
                            aria-label={`Remove ${item.name}`}
                            onClick={() =>
                              onRemoveItem(item.productId, item.variantId, item.depot)
                            }
                            className="text-slate-400 hover:text-red-600 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Dual Checkout Form */}
              <form id="checkout-form" onSubmit={handleEmailFormSubmit} className="space-y-4">
                <h3 className="font-display font-extrabold text-sm text-slate-900">
                  Delivery & Payment Details
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="chk-name" className="block text-xs font-bold text-slate-700 mb-1">
                      Full Name / Business *
                    </label>
                    <input
                      id="chk-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Jordan Taylor"
                      className="w-full h-10 px-3 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#C8A24D]"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-phone" className="block text-xs font-bold text-slate-700 mb-1">
                      Mobile / Phone *
                    </label>
                    <input
                      id="chk-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+61 400 000 000"
                      className="w-full h-10 px-3 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#C8A24D]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label htmlFor="chk-suburb" className="block text-xs font-bold text-slate-700 mb-1">
                      Delivery Suburb & State *
                    </label>
                    <input
                      id="chk-suburb"
                      type="text"
                      required
                      value={deliverySuburb}
                      onChange={(e) => setDeliverySuburb(e.target.value)}
                      placeholder="e.g. Dandenong VIC or Brisbane QLD"
                      className="w-full h-10 px-3 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#C8A24D]"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-postcode" className="block text-xs font-bold text-slate-700 mb-1">
                      Postcode
                    </label>
                    <input
                      id="chk-postcode"
                      type="text"
                      value={deliveryPostcode}
                      onChange={(e) => setDeliveryPostcode(e.target.value)}
                      placeholder="3175"
                      className="w-full h-10 px-3 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#C8A24D]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="chk-email" className="block text-xs font-bold text-slate-700 mb-1">
                    Email Address (for Tax Invoice)
                  </label>
                  <input
                    id="chk-email"
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="you@example.com.au"
                    className="w-full h-10 px-3 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#C8A24D]"
                  />
                </div>

                {/* Payment Method Selector */}
                <div>
                  <span className="block text-xs font-bold text-slate-700 mb-1.5">
                    Preferred Payment Method
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {BUSINESS_INFO.paymentMethods.map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`h-9 px-2 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap ${
                          paymentMethod === method
                            ? 'bg-[#0B0F17] text-[#F0D78C] border-[#0B0F17]'
                            : 'bg-white text-slate-700 border-slate-300 hover:border-[#C8A24D]'
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="chk-notes" className="block text-xs font-bold text-slate-700 mb-1">
                    Site Access / Delivery Notes
                  </label>
                  <textarea
                    id="chk-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tilt-tray vs side-loader preference, gate width, etc."
                    className="w-full p-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#C8A24D]"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-bold text-red-700">
                    {formError}
                  </p>
                )}
              </form>
            </>
          )}
        </div>

        {/* Drawer Footer Actions */}
        {items.length > 0 && !confirmedOrder && (
          <div className="p-6 border-t border-[#D4AF37]/25 bg-white space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Container Subtotal (AUD)</span>
              <span className="font-mono font-bold text-lg text-[#0B0F17] tabular-nums">
                {formatAud(subtotalAud)}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Delivery confirmed on final depot invoice prior to payment (listed prices inc. GST).{' '}
              {onOpenShippingPolicy && (
                <button
                  type="button"
                  onClick={onOpenShippingPolicy}
                  className="text-[#0B0F17] font-bold underline underline-offset-2 hover:text-[#8C6A1D]"
                >
                  Shipping &amp; Return Policies
                </button>
              )}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="submit"
                form="checkout-form"
                disabled={submitting}
                className="h-11 px-4 text-xs sm:text-sm font-semibold text-white bg-[#0B0F17] hover:bg-[#182132] rounded-md transition-colors disabled:opacity-60 whitespace-nowrap"
              >
                {submitting ? 'Submitting...' : 'Submit Order Form'}
              </button>
              <button
                type="button"
                onClick={handleWhatsAppCheckout}
                className="btn-gold-shimmer h-11 px-3.5 text-xs sm:text-sm font-extrabold rounded-md inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp (Fastest)</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
