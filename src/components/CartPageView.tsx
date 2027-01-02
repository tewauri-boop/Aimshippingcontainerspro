'use client';

import { ArrowRight, Minus, Plus, ShoppingCart, Trash2, Truck } from 'lucide-react';
import { useState } from 'react';
import { estimateDeliveryByPostcode, formatCurrencyAud } from '../lib/storeDb';
import { SafeImage } from './SafeImage';
import { useStore } from './StoreContext';

interface CartPageViewProps {
  onGoToShop: () => void;
  onGoToCheckout: () => void;
  onSelectProduct: (slug: string) => void;
}

export function CartPageView({ onGoToShop, onGoToCheckout, onSelectProduct }: CartPageViewProps) {
  const { cart, cartSubtotal, updateCartQty, removeFromCart, clearCart } = useStore();
  const [postcode, setPostcode] = useState('3000');

  const largestSize = cart.some((i) => i.size.includes('40') || i.size === '45ft')
    ? '40ft'
    : '20ft';
  const est = estimateDeliveryByPostcode(postcode, largestSize);
  const gstIncluded = cartSubtotal - cartSubtotal / 1.1;

  return (
    <div className="bg-slate-50 min-h-screen py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#ea580c]">
              AIM Shipping Containers Pro
            </p>
            <h1 className="text-3xl font-black text-[#0f172a] mt-1">Shopping Cart</h1>
          </div>
          {cart.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs font-bold text-slate-500 hover:text-red-600 underline self-start sm:self-auto"
            >
              Clear cart
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-14 text-center space-y-4">
            <ShoppingCart className="w-14 h-14 text-slate-300 mx-auto" />
            <h2 className="text-xl font-extrabold text-[#0f172a]">Your cart is empty</h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Browse our 10ft, 20ft, 40ft, High Cube, Side-Opening, and Refrigerated shipping containers stocked across Australia.
            </p>
            <button
              type="button"
              onClick={onGoToShop}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] text-white text-sm font-extrabold"
            >
              Shop Containers
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.product_id}
                  className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row gap-5"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item.slug)}
                    className="w-full sm:w-32 h-28 rounded-lg overflow-hidden bg-slate-100 shrink-0"
                  >
                    <SafeImage
                      src={item.image_url}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </button>
                  <div className="flex-1 flex flex-col justify-between gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-mono font-bold text-slate-500">
                          {item.sku} · {item.condition}
                        </p>
                        <button
                          type="button"
                          onClick={() => onSelectProduct(item.slug)}
                          className="text-base font-extrabold text-[#0f172a] hover:text-[#ea580c] text-left"
                        >
                          {item.title}
                        </button>
                        <p className="text-xs font-semibold text-[#334155] mt-0.5">
                          Depot: {item.depot_location} · Live stock limit: {item.max_stock}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product_id)}
                        className="text-slate-400 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50"
                        aria-label={`Remove ${item.title}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <div className="inline-flex items-center border border-slate-300 rounded-lg bg-slate-50">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.product_id, item.quantity - 1)}
                          className="p-2.5 hover:bg-slate-200 rounded-l-lg"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-10 text-center text-sm font-mono font-extrabold text-[#0f172a]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          disabled={item.quantity >= item.max_stock}
                          onClick={() => updateCartQty(item.product_id, item.quantity + 1)}
                          className="p-2.5 hover:bg-slate-200 rounded-r-lg disabled:opacity-40"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-xs font-mono text-slate-500">
                          {formatCurrencyAud(item.unit_price)} each
                        </p>
                        <p className="text-lg font-black font-mono text-[#0f172a]">
                          {formatCurrencyAud(item.unit_price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-5 sticky top-24">
              <h2 className="text-lg font-black text-[#0f172a]">Order Summary</h2>

              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between font-semibold text-[#334155]">
                  <span>Container Subtotal</span>
                  <span className="font-mono font-bold text-[#0f172a]">
                    {formatCurrencyAud(cartSubtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Includes GST (10%)</span>
                  <span className="font-mono">{formatCurrencyAud(gstIncluded)}</span>
                </div>
              </div>

              <div className="rounded-lg bg-slate-50 border border-slate-200 p-4 space-y-2.5">
                <p className="text-xs font-extrabold uppercase text-[#0f172a] flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-[#ea580c]" />
                  Estimate Freight
                </p>
                <input
                  type="text"
                  maxLength={4}
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder="Postcode"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono font-bold"
                />
                <div className="text-xs text-[#334155] space-y-1">
                  <div className="flex justify-between">
                    <span>Tilt-Tray ({est.zoneLabel})</span>
                    <span className="font-mono font-bold">{formatCurrencyAud(est.tiltTrayFee)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Side-Loader</span>
                    <span className="font-mono font-bold">{formatCurrencyAud(est.sideLoaderFee)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Depot Pickup</span>
                    <span className="font-mono font-bold text-emerald-700">$0</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onGoToCheckout}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] text-white text-sm font-extrabold shadow-sm"
              >
                Proceed to Checkout
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onGoToShop}
                className="w-full py-2.5 text-xs font-bold text-[#334155] hover:text-[#0f172a] underline"
              >
                Continue Shopping
              </button>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
