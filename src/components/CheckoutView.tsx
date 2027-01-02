'use client';

import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Lock,
  Mail,
  MessageCircle,
  Printer,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { BUSINESS_INFO } from '../data/catalog';
import {
  createCustomerOrder,
  deliverySizeFor,
  estimateDeliveryByPostcode,
  fetchCustomerProfile,
  formatCurrencyAud,
  generateStoreOrderNumber,
  gstIn,
} from '../lib/storeDb';
import { DeliveryMethod, StorePaymentMethod } from '../types/store';
import { trackBeginCheckout, trackPurchase } from '../lib/ads';
import { buildMailtoUrl, buildWhatsAppUrl, submitEnquiry, withTimeout } from '../utils/orders';
import { AuthErrorMessage, useFirebaseAuth } from './FirebaseProvider';
import { useStore } from './StoreContext';
import { EmailText } from './EmailText';

interface CheckoutViewProps {
  onGoToShop: () => void;
}

interface ConfirmedSummary {
  orderNumber: string;
  /** The full order as plain text, for the email and WhatsApp links. */
  orderText: string;
  /** True when the website emailed the order to the sales inbox. */
  emailed: boolean;
  customerName: string;
  customerEmail: string;
  deliveryAddress: string;
  deliveryPostcode: string;
  deliveryMethod: DeliveryMethod;
  paymentMethod: StorePaymentMethod;
  subtotal: number;
  deliveryFee: number;
  tax: number;
  totalAmount: number;
  items: { title: string; sku: string; quantity: number; unit_price: number }[];
}

export function CheckoutView({ onGoToShop }: CheckoutViewProps) {
  const { cart, cartSubtotal, clearCart } = useStore();
  const { user, signInWithGoogle } = useFirebaseAuth();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryPostcode, setDeliveryPostcode] = useState('3000');
  const [siteAccessNotes, setSiteAccessNotes] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('Tilt-Tray Drop');
  const [paymentPreference, setPaymentPreference] = useState<'invoice' | 'email'>('invoice');
  const paymentMethod: StorePaymentMethod = 'Bank Wire / Invoice';

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  /** Set when the order could not be sent, so the customer can email it themselves. */
  const [failedOrder, setFailedOrder] = useState<{ orderNumber: string; text: string } | null>(null);
  const [confirmed, setConfirmed] = useState<ConfirmedSummary | null>(null);

  useEffect(() => {
    if (!user) return;
    if (!customerName && user.displayName) setCustomerName(user.displayName);
    if (!customerEmail && user.email) setCustomerEmail(user.email);
    void fetchCustomerProfile(user.uid)
      .then((profile) => {
        if (!profile) return;
        if (profile.display_name) setCustomerName(profile.display_name);
        if (profile.email) setCustomerEmail(profile.email);
        if (profile.phone) setCustomerPhone(profile.phone);
        if (profile.default_address) setDeliveryAddress(profile.default_address);
        if (profile.default_postcode) setDeliveryPostcode(profile.default_postcode);
      })
      .catch(() => {});
  }, [user]);

  const largestSize = deliverySizeFor(cart.map((i) => i.size));
  const est = estimateDeliveryByPostcode(deliveryPostcode, largestSize);
  const unitCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const deliveryFee =
    deliveryMethod === 'Depot Pickup'
      ? 0
      : (deliveryMethod === 'Tilt-Tray Drop' ? est.tiltTrayFee : est.sideLoaderFee) *
        Math.max(1, unitCount);

  const totalAmount = cartSubtotal + deliveryFee;
  const tax = gstIn(totalAmount);

  const beganCheckout = useRef(false);
  useEffect(() => {
    if (beganCheckout.current || cart.length === 0) return;
    beganCheckout.current = true;
    trackBeginCheckout(cart);
  }, [cart]);

  const saveOrder = async (ownerId: string, orderNumber: string): Promise<boolean> => {
    try {
      await withTimeout(createCustomerOrder({
        order_number: orderNumber,
        ownerId,
        customer_name: customerName,
        customer_email: customerEmail,
        customer_phone: customerPhone,
        delivery_address: deliveryAddress,
        delivery_postcode: deliveryPostcode,
        site_access_notes: siteAccessNotes,
        delivery_method: deliveryMethod,
        line_items: cart.map((item) => ({
          product_id: item.product_id,
          sku: item.sku,
          title: item.title,
          size: item.size,
          condition: item.condition,
          depot_location: item.depot_location,
          image_url: item.image_url,
          unit_price: item.unit_price,
          quantity: item.quantity,
        })),
        subtotal: cartSubtotal,
        delivery_fee: deliveryFee,
        tax,
        total_amount: totalAmount,
        payment_method: paymentMethod,
      }));
      return true;
    } catch (err) {
      console.error('Order could not be saved to the account:', err);
      return false;
    }
  };

  const handlePlaceOrder = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    setFailedOrder(null);

    if (!customerName.trim() || !customerPhone.trim() || !/^\S+@\S+\.\S+$/.test(customerEmail.trim())) {
      setStep(1);
      setError('Please enter your name, phone number and a valid email address.');
      return;
    }
    if (deliveryMethod !== 'Depot Pickup' && (!deliveryAddress.trim() || !deliveryPostcode.trim())) {
      setStep(2);
      setError('Please enter your delivery address and postcode.');
      return;
    }
    if (cart.length === 0) {
      setError('Your cart is empty.');
      return;
    }

    setSubmitting(true);
    try {
      const orderNumber = generateStoreOrderNumber();
      const orderText = [
        `Order: ${orderNumber}`,
        `Name: ${customerName.trim()}`,
        `Email: ${customerEmail.trim()}`,
        `Phone: ${customerPhone.trim()}`,
        '',
        'Items:',
        ...cart.map(
          (i) => `- ${i.quantity} x ${i.title} (${i.sku}), ${i.depot_location}: ${formatCurrencyAud(i.unit_price * i.quantity)}`
        ),
        '',
        `Subtotal: ${formatCurrencyAud(cartSubtotal)}`,
        `Delivery estimate (${deliveryMethod}): ${formatCurrencyAud(deliveryFee)}`,
        `Total: ${formatCurrencyAud(totalAmount)} AUD inc GST`,
        '',
        `Deliver to: ${deliveryAddress.trim()} ${deliveryPostcode.trim()}`,
        siteAccessNotes.trim() ? `Site access: ${siteAccessNotes.trim()}` : '',
        `Payment: ${paymentPreference === 'email' ? 'Email me the payment details' : 'Send a GST tax invoice'}`,
      ]
        .filter((l, idx, all) => l !== '' || all[idx - 1] !== '')
        .join('\n');

      // Email the sales inbox, and also save to the customer's account when signed in.
      // The order counts as placed when at least one of the two worked.
      const [emailed, saved] = await Promise.all([
        submitEnquiry({
          subject: `New order ${orderNumber}`,
          name: customerName.trim(),
          email: customerEmail.trim(),
          phone: customerPhone.trim(),
          message: orderText,
        }),
        user ? saveOrder(user.uid, orderNumber) : Promise.resolve(false),
      ]);

      if (!emailed && !saved) {
        setFailedOrder({ orderNumber, text: orderText });
        return;
      }

      setConfirmed({
        orderNumber,
        orderText,
        emailed,
        customerName,
        customerEmail,
        deliveryAddress,
        deliveryPostcode,
        deliveryMethod,
        paymentMethod,
        subtotal: cartSubtotal,
        deliveryFee,
        tax,
        totalAmount,
        items: cart.map((i) => ({
          title: i.title,
          sku: i.sku,
          quantity: i.quantity,
          unit_price: i.unit_price,
        })),
      });
      trackPurchase({ orderNumber, lines: cart, shipping: deliveryFee, tax });
      clearCart();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Order could not be placed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmed) {
    const waUrl = buildWhatsAppUrl(
      `Hello AIM Shipping Containers Pro, I just placed order ${confirmed.orderNumber} totaling ${formatCurrencyAud(confirmed.totalAmount)} AUD inc. GST (${confirmed.paymentMethod}).`
    );
    const mailUrl = buildMailtoUrl(
      `New order ${confirmed.orderNumber}`,
      `Hello AIM Shipping Containers Pro, please confirm my order.\n\n${confirmed.orderText}`
    );

    return (
      <div className="bg-slate-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-xl shadow-sm p-6 sm:p-10 space-y-8">
          <div className="text-center space-y-3 border-b border-slate-200 pb-6">
            <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#ea580c]">
              Order Received
            </p>
            <h1 className="text-3xl font-black text-[#0f172a]">
              Thank you, {confirmed.customerName}
            </h1>
            <p className="text-sm text-[#334155]">
              Order Reference:{' '}
              <span className="font-mono font-black text-[#0f172a] bg-slate-100 px-2.5 py-1 rounded">
                {confirmed.orderNumber}
              </span>
            </p>
            <p className="text-sm text-[#334155]">
              {confirmed.emailed
                ? 'Your order has been emailed to our sales team. They will contact you to confirm stock, delivery and payment.'
                : 'Your order is saved to your account, but our email did not go through. Please use the button below to email it to us.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div className="space-y-1">
              <p className="text-xs font-extrabold uppercase text-slate-500">Supplier (Tax Invoice)</p>
              <p className="font-extrabold text-[#0f172a]">{BUSINESS_INFO.brandName}</p>
              <p className="text-slate-600">ABN {BUSINESS_INFO.abn}</p>
              <p className="text-slate-600">{BUSINESS_INFO.streetAddress}</p>
              <p className="text-slate-600"><EmailText /></p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-extrabold uppercase text-slate-500">Delivery &amp; Payment</p>
              <p className="font-bold text-[#0f172a]">{confirmed.deliveryMethod}</p>
              <p className="text-slate-600">
                {confirmed.deliveryAddress}, {confirmed.deliveryPostcode}
              </p>
              <p className="text-slate-600">Payment: {confirmed.paymentMethod}</p>
              <p className="text-xs font-bold text-amber-700 pt-1">Status: Pending Payment</p>
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-[#334155]">
                <tr>
                  <th className="py-2.5 px-4 text-left font-bold">Item</th>
                  <th className="py-2.5 px-4 text-right font-bold">Qty</th>
                  <th className="py-2.5 px-4 text-right font-bold">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {confirmed.items.map((item) => (
                  <tr key={item.sku}>
                    <td className="py-3 px-4 font-bold text-[#0f172a]">
                      {item.title}{' '}
                      <span className="font-mono text-xs text-slate-500">({item.sku})</span>
                    </td>
                    <td className="py-3 px-4 text-right font-mono">{item.quantity}</td>
                    <td className="py-3 px-4 text-right font-mono font-bold">
                      {formatCurrencyAud(item.unit_price * item.quantity)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="bg-slate-50 p-4 space-y-1.5 text-sm border-t border-slate-200">
              <div className="flex justify-between">
                <span className="text-slate-600">Subtotal</span>
                <span className="font-mono font-bold">{formatCurrencyAud(confirmed.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Delivery ({confirmed.deliveryMethod})</span>
                <span className="font-mono font-bold">
                  {confirmed.deliveryFee === 0 ? 'FREE' : formatCurrencyAud(confirmed.deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <span>Includes GST (10%)</span>
                <span className="font-mono">{formatCurrencyAud(confirmed.tax)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-300 text-lg font-black text-[#0f172a]">
                <span>Total (AUD inc GST)</span>
                <span className="font-mono">{formatCurrencyAud(confirmed.totalAmount)}</span>
              </div>
            </div>
          </div>

          <div className="no-print flex flex-wrap gap-3 justify-center">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0f172a] text-white text-sm font-bold"
            >
              <Printer className="w-4 h-4" />
              Print / Save Invoice
            </button>
            <a
              href={mailUrl}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] text-white text-sm font-bold"
            >
              <Mail className="w-4 h-4" />
              {confirmed.emailed ? 'Email Us About This Order' : 'Email This Order to Us'}
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-bold text-[#0f172a]"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="bg-slate-50 min-h-screen py-16 px-4 text-center space-y-4">
        <h1 className="text-2xl font-black text-[#0f172a]">No items to check out</h1>
        <p className="text-sm text-slate-600">Add a container to your cart before proceeding to checkout.</p>
        <button
          type="button"
          onClick={onGoToShop}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#ea580c] text-white text-sm font-extrabold"
        >
          Browse Catalog
        </button>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-10 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#ea580c]">
            Secure Multi-Step Checkout
          </p>
          <h1 className="text-3xl font-black text-[#0f172a] mt-1">Complete Your Order</h1>
        </div>

        {/* Stepper */}
        <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm font-bold">
          {[
            { num: 1, label: 'Contact Info' },
            { num: 2, label: 'Delivery & Access' },
            { num: 3, label: 'Payment & Review' },
          ].map((s) => (
            <button
              key={s.num}
              type="button"
              onClick={() => setStep(s.num as 1 | 2 | 3)}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg border transition-colors ${
                step === s.num
                  ? 'bg-[#0f172a] text-white border-[#0f172a]'
                  : step > s.num
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : 'bg-white text-slate-500 border-slate-200'
              }`}
            >
              <span className="font-mono font-black">{s.num}</span>
              <span className="hidden sm:inline">{s.label}</span>
            </button>
          ))}
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-sm space-y-6">
            {!user && (
              <div className="rounded-xl bg-[#0f172a] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-sm font-extrabold flex items-center gap-2">
                    <Lock className="w-4 h-4 text-[#ea580c]" />
                    Have an account? Sign in (optional)
                  </p>
                  <p className="text-xs text-slate-300">
                    Sign in with Google to keep this order in your account. You can also order without signing in.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void signInWithGoogle()}
                  className="px-5 py-2.5 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] text-white text-xs font-extrabold whitespace-nowrap"
                >
                  Sign In with Google
                </button>
              </div>
            )}

            <AuthErrorMessage />

            {failedOrder && (
              <div role="alert" className="rounded-lg bg-red-50 border border-red-200 text-red-800 px-4 py-4 text-sm space-y-3">
                <p className="font-semibold">
                  We could not send your order from the website. Please email or WhatsApp it to us instead. Your details are already filled in.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={buildMailtoUrl(
                      `New order ${failedOrder.orderNumber}`,
                      `Hello AIM Shipping Containers Pro, please confirm my order.\n\n${failedOrder.text}`
                    )}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#c2410c] text-white font-bold"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    Email This Order
                  </a>
                  <a
                    href={buildWhatsAppUrl(failedOrder.text)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 bg-white text-[#0f172a] font-bold"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    WhatsApp This Order
                  </a>
                </div>
              </div>
            )}

            {error && (
              <div className="flex items-start gap-2.5 rounded-lg bg-red-50 border border-red-200 text-red-800 px-4 py-3 text-sm font-semibold">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-5">
                <h2 className="text-xl font-black text-[#0f172a]">1. Buyer Contact Details</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1.5">Full Name *</label>
                    <input
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0f172a]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1.5">Phone Number *</label>
                    <input
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+61 4XX XXX XXX"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0f172a]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0f172a]"
                  />
                </div>
                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    disabled={!customerName || !customerEmail || !customerPhone}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0f172a] hover:bg-[#1e293b] disabled:bg-slate-300 text-white text-sm font-bold"
                  >
                    Continue to Delivery
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <h2 className="text-xl font-black text-[#0f172a]">2. Delivery Address &amp; Method</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-[#334155] mb-1.5">
                      Street Address &amp; Suburb *
                    </label>
                    <input
                      required
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="12 Industrial Way, Dandenong South VIC"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0f172a]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1.5">Postcode *</label>
                    <input
                      required
                      maxLength={8}
                      value={deliveryPostcode}
                      onChange={(e) => setDeliveryPostcode(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-mono font-bold text-[#0f172a]"
                    />
                  </div>
                </div>

                <div className="space-y-2.5">
                  <label className="block text-xs font-bold uppercase text-[#334155]">
                    Select Delivery Method
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {(
                      [
                        {
                          method: 'Tilt-Tray Drop' as DeliveryMethod,
                          desc: 'Straight-line slide off rear tray',
                          fee: est.tiltTrayFee * Math.max(1, unitCount),
                        },
                        {
                          method: 'Side-Loader Drop' as DeliveryMethod,
                          desc: 'Lifts sideways onto level ground',
                          fee: est.sideLoaderFee * Math.max(1, unitCount),
                        },
                        {
                          method: 'Depot Pickup' as DeliveryMethod,
                          desc: `Collect at ${est.nearestDepot}`,
                          fee: 0,
                        },
                      ]
                    ).map((opt) => (
                      <button
                        key={opt.method}
                        type="button"
                        onClick={() => setDeliveryMethod(opt.method)}
                        className={`text-left p-4 rounded-xl border-2 transition-all ${
                          deliveryMethod === opt.method
                            ? 'border-[#ea580c] bg-orange-50/40'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <Truck className="w-5 h-5 text-[#ea580c] mb-2" />
                        <p className="text-sm font-extrabold text-[#0f172a]">{opt.method}</p>
                        <p className="text-[11px] text-slate-600 mt-0.5">{opt.desc}</p>
                        <p className="text-sm font-black font-mono text-[#0f172a] mt-2">
                          {opt.fee === 0 ? 'FREE' : formatCurrencyAud(opt.fee)}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1.5">
                    Site Access Notes (clear truck clearance, overhead wires, soft ground)
                  </label>
                  <textarea
                    rows={3}
                    value={siteAccessNotes}
                    onChange={(e) => setSiteAccessNotes(e.target.value)}
                    placeholder="e.g. Clear 3.5m gate width, no overhead powerlines, level gravel pad prepared..."
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0f172a]"
                  />
                </div>

                <div className="flex justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-bold text-[#334155]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    disabled={deliveryMethod !== 'Depot Pickup' && (!deliveryAddress || !deliveryPostcode)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0f172a] hover:bg-[#1e293b] disabled:bg-slate-300 text-white text-sm font-bold"
                  >
                    Continue to Payment
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <h2 className="text-xl font-black text-[#0f172a]">3. Payment &amp; Invoice Details</h2>
                <p className="text-sm text-[#334155]">
                  We accept <strong>{BUSINESS_INFO.paymentMethods.join(' and ')}</strong>, paid against your GST tax
                  invoice. Read our{' '}
                  <a href="/shipping" target="_blank" className="font-bold underline">shipping policy</a> and{' '}
                  <a href="/refund" target="_blank" className="font-bold underline">returns and refund policy</a>. Our{' '}
                  <a href="/privacy" target="_blank" className="font-bold underline">privacy policy</a> explains how we use your details.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setPaymentPreference('invoice')}
                    className={`text-left p-5 rounded-xl border-2 transition-all ${
                      paymentPreference === 'invoice'
                        ? 'border-[#ea580c] bg-orange-50/40'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <Building2 className="w-6 h-6 text-[#0f172a] mb-2" />
                    <p className="text-sm font-extrabold text-[#0f172a]">Official GST Tax Invoice</p>
                    <p className="text-xs text-slate-600 mt-1">
                      Order confirmed with a printable tax invoice. Payment instructions are issued directly on your invoice prior to dispatch.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentPreference('email')}
                    className={`text-left p-5 rounded-xl border-2 transition-all ${
                      paymentPreference === 'email'
                        ? 'border-[#ea580c] bg-orange-50/40'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <Mail className="w-6 h-6 text-[#ea580c] mb-2" />
                    <p className="text-sm font-extrabold text-[#0f172a]">Send Payment Details by Email</p>
                    <p className="text-xs text-slate-600 mt-1">
                      Our sales desk will send payment instructions and your formal invoice directly to {customerEmail || 'your email'}.
                    </p>
                  </button>
                </div>

                <div className="rounded-lg bg-slate-50 border border-slate-200 p-4 text-xs text-[#334155] flex items-start gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                  <p>
                    <strong>Secure offline settlement:</strong> No direct online payment or card charge is processed on this website. Your order is emailed to our sales team, and payment details are sent strictly via email or official GST invoice from{' '}
                    <span className="font-bold text-[#0f172a]"><EmailText /></span>.
                  </p>
                </div>

                <div className="flex justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-bold text-[#334155]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] disabled:bg-slate-300 text-white text-sm font-extrabold shadow-sm"
                  >
                    {submitting ? 'Placing Order…' : `Place Order (${formatCurrencyAud(totalAmount)})`}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4 sticky top-24">
            <h2 className="text-base font-black text-[#0f172a]">Order Summary</h2>
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.product_id} className="flex justify-between text-xs gap-2">
                  <span className="font-semibold text-[#334155]">
                    {item.quantity}× {item.title}
                  </span>
                  <span className="font-mono font-bold text-[#0f172a] whitespace-nowrap">
                    {formatCurrencyAud(item.unit_price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-slate-200 pt-3 space-y-1.5 text-sm">
              <div className="flex justify-between text-[#334155]">
                <span>Subtotal</span>
                <span className="font-mono font-bold">{formatCurrencyAud(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-[#334155]">
                <span>Delivery ({deliveryMethod})</span>
                <span className="font-mono font-bold">
                  {deliveryFee === 0 ? 'FREE' : formatCurrencyAud(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <span>Includes GST (10%)</span>
                <span className="font-mono">{formatCurrencyAud(tax)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-300 text-lg font-black text-[#0f172a]">
                <span>Total (AUD inc GST)</span>
                <span className="font-mono">{formatCurrencyAud(totalAmount)}</span>
              </div>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}
