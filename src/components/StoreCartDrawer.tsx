'use client';

import { ArrowRight, Minus, Plus, ShoppingCart, Trash2, X } from 'lucide-react';
import { formatCurrencyAud, gstIn } from '../lib/storeDb';
import { SafeImage } from './SafeImage';
import { useStore } from './StoreContext';

interface StoreCartDrawerProps {
  onGoToCart: () => void;
  onGoToCheckout: () => void;
  onGoToShop: () => void;
}

export function StoreCartDrawer({
  onGoToCart,
  onGoToCheckout,
  onGoToShop,
}: StoreCartDrawerProps) {
  const { cart, cartCount, cartSubtotal, cartOpen, setCartOpen, updateCartQty, removeFromCart } =
    useStore();

  if (!cartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end no-print">
      <div
        className="fixed inset-0 bg-[#0f172a]/60 backdrop-blur-sm"
        onClick={() => setCartOpen(false)}
      />
      <aside
        aria-label="Shopping Cart"
        className="relative w-full max-w-md bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col z-10"
      >
        <div className="px-6 py-4 bg-[#0f172a] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingCart className="w-5 h-5 text-[#ea580c]" />
            <h2 className="text-base font-extrabold">
              Your Cart <span className="font-mono text-slate-300">({cartCount})</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close cart"
            className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <ShoppingCart className="w-12 h-12 text-slate-300 mx-auto" />
              <p className="text-sm font-bold text-[#334155]">Your container cart is empty.</p>
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  onGoToShop();
                }}
                className="px-5 py-2.5 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] text-white text-sm font-extrabold"
              >
                Browse Containers
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.product_id}
                className="flex gap-4 p-3 rounded-xl border border-slate-200 bg-slate-50/70"
              >
                <div className="w-20 h-20 rounded-lg overflow-hidden bg-slate-200 shrink-0">
                  <SafeImage
                    src={item.image_url}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-xs font-extrabold text-[#0f172a] line-clamp-2 leading-snug">
                      {item.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.product_id)}
                      aria-label={`Remove ${item.title}`}
                      className="text-slate-400 hover:text-red-600 p-0.5 shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-[11px] font-mono text-slate-500">
                    {item.sku} · {item.depot_location}
                  </p>
                  <div className="flex items-center justify-between pt-1.5">
                    <div className="inline-flex items-center border border-slate-300 rounded-md bg-white">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.product_id, item.quantity - 1)}
                        className="p-1.5 hover:bg-slate-100"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center text-xs font-mono font-bold text-[#0f172a]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        disabled={item.quantity >= item.max_stock}
                        onClick={() => updateCartQty(item.product_id, item.quantity + 1)}
                        className="p-1.5 hover:bg-slate-100 disabled:opacity-40"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="text-sm font-black font-mono text-[#0f172a]">
                      {formatCurrencyAud(item.unit_price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-slate-200 p-6 bg-white space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-[#334155]">Subtotal (inc. GST)</span>
              <span className="text-xl font-black font-mono text-[#0f172a]">
                {formatCurrencyAud(cartSubtotal)}
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              Includes {formatCurrencyAud(gstIn(cartSubtotal))} GST (10%). Delivery fee calculated at checkout by postcode and unload method.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  onGoToCart();
                }}
                className="py-3 rounded-lg border border-slate-300 text-xs font-extrabold text-[#0f172a] hover:bg-slate-100"
              >
                View Cart
              </button>
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  onGoToCheckout();
                }}
                className="inline-flex items-center justify-center gap-1.5 py-3 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] text-white text-xs font-extrabold"
              >
                Checkout
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
