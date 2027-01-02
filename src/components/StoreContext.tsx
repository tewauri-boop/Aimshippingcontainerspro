'use client';

import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import { CURATED_YARD_STORE_PRODUCTS, mergeWithCuratedYardCatalog } from '../lib/catalogBridge';
import { trackAddToCart } from '../lib/ads';
import { fetchProducts, getEffectivePrice } from '../lib/storeDb';
import { StoreOrderLineItem, StoreProduct } from '../types/store';

const STORE_CART_KEY = 'aim_store_cart_v2';

export interface StoreCartEntry extends StoreOrderLineItem {
  slug: string;
  max_stock: number;
}

export interface AddToCartOverrides {
  cartItemId?: string;
  title?: string;
  unit_price?: number;
  /** Size of the chosen option, which sets the delivery fee. */
  size?: StoreProduct['size'];
  depot_location?: string;
}

interface StoreContextValue {
  products: StoreProduct[];
  catalogLoading: boolean;
  catalogSource: 'firestore' | 'seed-preview';
  catalogError: string | null;
  refreshProducts: (includeArchived?: boolean) => Promise<void>;
  cart: StoreCartEntry[];
  cartCount: number;
  cartSubtotal: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (
    product: StoreProduct,
    qty?: number,
    openDrawer?: boolean,
    overrides?: AddToCartOverrides
  ) => { ok: boolean; message?: string };
  updateCartQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  lastOrderNumber: string | null;
  setLastOrderNumber: (orderNum: string | null) => void;
}

const PREVIEW_PRODUCTS: StoreProduct[] = CURATED_YARD_STORE_PRODUCTS;

const StoreContext = createContext<StoreContextValue>({
  products: PREVIEW_PRODUCTS,
  catalogLoading: true,
  catalogSource: 'seed-preview',
  catalogError: null,
  refreshProducts: async () => {},
  cart: [],
  cartCount: 0,
  cartSubtotal: 0,
  cartOpen: false,
  setCartOpen: () => {},
  addToCart: () => ({ ok: false }),
  updateCartQty: () => {},
  removeFromCart: () => {},
  clearCart: () => {},
  lastOrderNumber: null,
  setLastOrderNumber: () => {},
});

export function StoreProvider({ children, liveProducts = [] }: { children: ReactNode; liveProducts?: StoreProduct[] }) {
  const [products, setProducts] = useState<StoreProduct[]>(() =>
    liveProducts.length ? mergeWithCuratedYardCatalog(liveProducts) : PREVIEW_PRODUCTS
  );
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [catalogSource, setCatalogSource] = useState<'firestore' | 'seed-preview'>('seed-preview');
  const [catalogError, setCatalogError] = useState<string | null>(null);
  const [cart, setCart] = useState<StoreCartEntry[]>([]);
  const [cartHydrated, setCartHydrated] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [lastOrderNumber, setLastOrderNumber] = useState<string | null>(null);

  const refreshProducts = useCallback(async (includeArchived = false) => {
    setCatalogLoading(true);
    setCatalogError(null);
    try {
      const live = await fetchProducts(includeArchived);
      if (live.length > 0) {
        setProducts(mergeWithCuratedYardCatalog(live));
        setCatalogSource('firestore');
      } else {
        setProducts(PREVIEW_PRODUCTS);
        setCatalogSource('seed-preview');
      }
    } catch (err) {
      setCatalogError(err instanceof Error ? err.message : 'Unable to load catalog.');
      // Keep the products already on screen: the server supplied the saved prices.
    } finally {
      setCatalogLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshProducts(false);
  }, [refreshProducts]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORE_CART_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setCart(parsed);
        }
      }
    } catch {
      // ignore storage errors
    } finally {
      setCartHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!cartHydrated) return;
    try {
      localStorage.setItem(STORE_CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart, cartHydrated]);

  const addToCart = (
    product: StoreProduct,
    qty = 1,
    openDrawer = true,
    overrides?: AddToCartOverrides
  ): { ok: boolean; message?: string } => {
    if (product.stock_quantity <= 0) {
      return { ok: false, message: 'This item is currently out of stock.' };
    }
    const lineId = overrides?.cartItemId || product.id;
    const unitPrice =
      typeof overrides?.unit_price === 'number' && overrides.unit_price >= 0
        ? overrides.unit_price
        : getEffectivePrice(product);
    const lineTitle = overrides?.title || product.title;
    const lineDepot = overrides?.depot_location || product.depot_location;
    let capped = false;

    setCart((prev) => {
      const existing = prev.find((item) => item.product_id === lineId);
      if (existing) {
        const nextQty = Math.min(product.stock_quantity, existing.quantity + qty);
        if (existing.quantity + qty > product.stock_quantity) capped = true;
        return prev.map((item) =>
          item.product_id === lineId
            ? {
                ...item,
                title: lineTitle,
                depot_location: lineDepot,
                quantity: nextQty,
                unit_price: unitPrice,
                size: overrides?.size || product.size,
                max_stock: product.stock_quantity,
              }
            : item
        );
      }
      const initialQty = Math.min(product.stock_quantity, Math.max(1, qty));
      if (qty > product.stock_quantity) capped = true;
      return [
        ...prev,
        {
          product_id: lineId,
          slug: product.slug,
          sku: product.sku,
          title: lineTitle,
          size: overrides?.size || product.size,
          condition: product.condition,
          depot_location: lineDepot,
          image_url:
            product.image_urls[0] || '/src/assets/images/container_20ft_studio_1796595527093.jpg',
          unit_price: unitPrice,
          quantity: initialQty,
          max_stock: product.stock_quantity,
        },
      ];
    });

    trackAddToCart({ product_id: lineId, sku: product.sku, title: lineTitle, unit_price: unitPrice, quantity: qty });
    if (openDrawer) setCartOpen(true);
    return capped
      ? { ok: true, message: `Adjusted to maximum available stock (${product.stock_quantity}).` }
      : { ok: true };
  };

  const updateCartQty = (productId: string, qty: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product_id !== productId) return item;
          const liveProduct = products.find(
            (p) => p.id === productId || p.slug === item.slug
          );
          const maxStock = liveProduct ? liveProduct.stock_quantity : item.max_stock;
          const clamped = Math.min(maxStock, qty);
          return { ...item, quantity: clamped, max_stock: maxStock };
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product_id !== productId));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.unit_price * item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        products,
        catalogLoading,
        catalogSource,
        catalogError,
        refreshProducts,
        cart,
        cartCount,
        cartSubtotal,
        cartOpen,
        setCartOpen,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        lastOrderNumber,
        setLastOrderNumber,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
