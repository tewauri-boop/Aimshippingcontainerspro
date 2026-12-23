'use client';

import { MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { AboutView, BlogView, ContactView, FaqView, ShippingReturnPolicyView } from './components/EditorialViews';
import { FinanceCalculatorView } from './components/FinanceCalculatorView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { OrderTrackingView } from './components/OrderTrackingView';
import { ProductDetailView } from './components/ProductDetailView';
import { ShopCatalogView } from './components/ShopCatalogView';
import { TaxInvoiceView } from './components/TaxInvoiceView';
import { WholesaleView } from './components/WholesaleView';
import { CONTAINER_PRODUCTS, INITIAL_TRACKING_ORDERS, isCategorySlug } from './data/catalog';
import {
  CartItem,
  CategoryId,
  ContainerProduct,
  DepotLocation,
  OrderRecord,
  PageRoute,
  SubcategoryId,
} from './types';
import {
  buildWhatsAppUrl,
  loadCartFromStorage,
  loadOrdersFromStorage,
  saveCartToStorage,
  saveOrderToStorage,
} from './utils/orders';
import { applyRouteSeo } from './utils/seo';

declare global {
  interface Window {
    gm_authFailure?: () => void;
  }
}

function parseRouteFromPath(pathname: string, hash = ''): PageRoute {
  const cleanPath = pathname.replace(/^\/+|\/+$/g, '');
  const hashPath = hash.replace(/^#\/?/, '');
  const active = cleanPath || hashPath;

  if (!active) return { name: 'home' };
  const parts = active.split('/').filter(Boolean);
  const head = parts[0];

  if (isCategorySlug(head)) {
    return { name: 'shop', categorySlug: head };
  }
  if (head === 'shop') {
    const second = parts[1];
    if (second && isCategorySlug(second)) {
      return { name: 'shop', categorySlug: second };
    }
    return {
      name: 'shop',
      category: second as CategoryId | undefined,
      subcategory: parts[2] as SubcategoryId | undefined,
    };
  }
  if (head === 'product' && parts[1]) {
    return { name: 'product', slug: parts[1] };
  }
  if (head === 'wholesale') return { name: 'wholesale' };
  if (head === 'finance') return { name: 'finance' };
  if (head === 'track') return { name: 'track' };
  if (head === 'invoices') return { name: 'invoices', orderNumber: parts[1] };
  if (head === 'about') return { name: 'about' };
  if (head === 'blog') return { name: 'blog', slug: parts[1] };
  if (head === 'faq') return { name: 'faq' };
  if (
    head === 'shipping-and-return-policies' ||
    head === 'shipping-policy' ||
    head === 'refund-policy'
  ) {
    return { name: 'shipping-returns' };
  }
  if (head === 'contact') return { name: 'contact' };
  return { name: 'home' };
}

function serializeRouteToPath(route: PageRoute): string {
  switch (route.name) {
    case 'home':
      return '/';
    case 'shop':
      if (route.categorySlug) {
        return `/${route.categorySlug}`;
      }
      if (route.category === 'new-containers') return '/new-shipping-containers';
      if (route.category === 'container-homes') return '/container-homes';
      if (route.category === 'container-hire') return '/shipping-container-hire';
      if (route.category === 'forklift-attachments') return '/forklift-attachments-for-sale';
      if (route.category === 'transportable-buildings') return '/transportable-buildings-for-sale';
      if (route.category && route.subcategory) {
        return `/shop/${route.category}/${route.subcategory}`;
      }
      if (route.category) {
        return `/shop/${route.category}`;
      }
      return '/shop';
    case 'product':
      return `/product/${route.slug}`;
    case 'wholesale':
      return '/wholesale';
    case 'finance':
      return '/finance';
    case 'track':
      return '/track';
    case 'invoices':
      return route.orderNumber ? `/invoices/${route.orderNumber}` : '/invoices';
    case 'about':
      return '/about';
    case 'blog':
      return route.slug ? `/blog/${route.slug}` : '/blog';
    case 'faq':
      return '/faq';
    case 'shipping-returns':
      return '/shipping-and-return-policies';
    case 'contact':
      return '/contact';
  }
}

interface AppProps {
  initialPathname?: string;
  initialSearchQuery?: string;
}

export default function App({ initialPathname = '/', initialSearchQuery = '' }: AppProps) {
  const [route, setRoute] = useState<PageRoute>(() => parseRouteFromPath(initialPathname));
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_TRACKING_ORDERS);
  const [storageReady, setStorageReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [trackQuery, setTrackQuery] = useState('');
  const [shopSearchInit, setShopSearchInit] = useState<string>(initialSearchQuery);
  const [shopDepotInit, setShopDepotInit] = useState<DepotLocation | 'all'>('all');
  const [addedNotice, setAddedNotice] = useState<string | null>(null);
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  useEffect(() => {
    setCart(loadCartFromStorage());
    setOrders(loadOrdersFromStorage());
    setStorageReady(true);

    if (window.location.hash) {
      setRoute(parseRouteFromPath(window.location.pathname, window.location.hash));
    }
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    if (q) setShopSearchInit(q);

    window.gm_authFailure = () => {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    };

    const origConsoleError = console.error;
    console.error = (...args: unknown[]) => {
      origConsoleError.apply(console, args);
      const msg = args.map((a) => String(a)).join(' ');
      if (msg.includes('OverQuotaMapError') || msg.includes('QuotaExceededError')) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      }
    };

    const onQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
      console.error = origConsoleError;
    };
  }, []);

  useEffect(() => {
    const onLocationChange = () => {
      setRoute(parseRouteFromPath(window.location.pathname, window.location.hash));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onLocationChange);
    window.addEventListener('hashchange', onLocationChange);
    return () => {
      window.removeEventListener('popstate', onLocationChange);
      window.removeEventListener('hashchange', onLocationChange);
    };
  }, []);

  useEffect(() => {
    if (!storageReady) return;
    saveCartToStorage(cart);
  }, [cart, storageReady]);

  useEffect(() => {
    applyRouteSeo(route);
  }, [route]);

  const navigate = (nextRoute: PageRoute) => {
    const targetPath = serializeRouteToPath(nextRoute);
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState(null, '', targetPath);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addItemToCart = (params: {
    product: ContainerProduct;
    variantId: string;
    depot: DepotLocation;
    quantity: number;
    openDrawer?: boolean;
  }) => {
    if (params.product.isQuoteOnly) {
      navigate({ name: 'contact' });
      return;
    }

    const variant =
      params.product.variants.find((v) => v.id === params.variantId) || params.product.variants[0];

    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.productId === params.product.id &&
          item.variantId === variant.id &&
          item.depot === params.depot
      );
      if (existingIdx >= 0) {
        const next = [...prev];
        next[existingIdx] = {
          ...next[existingIdx],
          quantity: next[existingIdx].quantity + params.quantity,
        };
        return next;
      }
      return [
        ...prev,
        {
          productId: params.product.id,
          slug: params.product.slug,
          name: params.product.name,
          sku: params.product.sku,
          image: params.product.image,
          variantId: variant.id,
          variantLabel: variant.label,
          depot: params.depot,
          unitPriceAud: variant.priceAud,
          quantity: params.quantity,
        },
      ];
    });

    if (params.openDrawer) {
      setCartOpen(true);
    } else {
      setAddedNotice(`${params.product.name} added to Quote Bag`);
      window.setTimeout(() => setAddedNotice(null), 3200);
    }
  };

  const handleQuickAdd = (product: ContainerProduct) => {
    if (product.isQuoteOnly) {
      navigate({ name: 'product', slug: product.slug });
      return;
    }
    addItemToCart({
      product,
      variantId: product.variants[0].id,
      depot: product.depots[0],
      quantity: 1,
      openDrawer: false,
    });
  };

  const handleUpdateQty = (
    productId: string,
    variantId: string,
    depot: string,
    delta: number
  ) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (
            item.productId === productId &&
            item.variantId === variantId &&
            item.depot === depot
          ) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variantId: string, depot: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.variantId === variantId &&
            item.depot === depot
          )
      )
    );
  };

  const handleOrderCreated = (order: OrderRecord) => {
    const updated = saveOrderToStorage(order);
    setOrders(updated);
    setTrackQuery(order.orderNumber);
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const renderMainContent = () => {
    switch (route.name) {
      case 'home':
        return (
          <HomeView
            onNavigate={(nextRoute, depot) => {
              if (depot) {
                setShopDepotInit(depot);
              } else if (nextRoute.name === 'shop') {
                setShopDepotInit('all');
              }
              navigate(nextRoute);
            }}
          />
        );
      case 'shop':
        return (
          <ShopCatalogView
            initialCategorySlug={route.categorySlug}
            initialCategory={route.category}
            initialSubcategory={route.subcategory}
            initialSearchQuery={shopSearchInit}
            initialDepot={shopDepotInit}
            onSelectCategorySlug={(slug) =>
              navigate(slug ? { name: 'shop', categorySlug: slug } : { name: 'shop' })
            }
            onSelectProduct={(slug) => {
              setShopSearchInit('');
              navigate({ name: 'product', slug });
            }}
            onQuickAdd={handleQuickAdd}
            onGoToContact={() => navigate({ name: 'contact' })}
          />
        );
      case 'product': {
        const product =
          CONTAINER_PRODUCTS.find((p) => p.slug === route.slug) || CONTAINER_PRODUCTS[0];
        return (
          <ProductDetailView
            product={product}
            onBackToShop={() => navigate({ name: 'shop' })}
            onAddToCart={(p) => addItemToCart({ ...p, openDrawer: true })}
            onGoToFinance={() => navigate({ name: 'finance' })}
            onGoToContact={() => navigate({ name: 'contact' })}
          />
        );
      }
      case 'wholesale':
        return <WholesaleView />;
      case 'finance':
        return <FinanceCalculatorView />;
      case 'track':
        return (
          <OrderTrackingView
            orders={orders}
            initialOrderQuery={trackQuery}
            onOpenInvoice={(orderNum) => navigate({ name: 'invoices', orderNumber: orderNum })}
          />
        );
      case 'invoices':
        return (
          <TaxInvoiceView
            orders={orders}
            initialOrderNumber={route.orderNumber}
            onCreateOrder={handleOrderCreated}
            onTrackOrder={(orderNum) => {
              setTrackQuery(orderNum);
              navigate({ name: 'track' });
            }}
          />
        );
      case 'about':
        return <AboutView onNavigate={navigate} />;
      case 'blog':
        return (
          <BlogView
            selectedSlug={route.slug}
            onNavigate={(nextRoute, depot) => {
              if (depot) {
                setShopDepotInit(depot);
              } else if (nextRoute.name === 'shop') {
                setShopDepotInit('all');
              }
              navigate(nextRoute);
            }}
            onQuickAdd={handleQuickAdd}
          />
        );
      case 'faq':
        return <FaqView onNavigate={navigate} />;
      case 'shipping-returns':
        return <ShippingReturnPolicyView onNavigate={navigate} />;
      case 'contact':
        return (
          <ContactView
            onSelectDepotStock={(depot) => {
              setShopDepotInit(depot);
              navigate({ name: 'shop' });
            }}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#111827]">
      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <Header
        currentRoute={route}
        onNavigate={navigate}
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">{renderMainContent()}</main>

      <Footer onNavigate={navigate} />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
        onOrderCreated={handleOrderCreated}
        onTrackOrder={(orderNum) => {
          setTrackQuery(orderNum);
          navigate({ name: 'track' });
        }}
        onOpenInvoice={(orderNum) => navigate({ name: 'invoices', orderNumber: orderNum })}
        onOpenShippingPolicy={() => {
          setCartOpen(false);
          navigate({ name: 'shipping-returns' });
        }}
      />

      {/* Non-blocking Cart Added Feedback Toast */}
      {addedNotice && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 left-4 sm:left-6 z-40 obsidian-glass text-white px-5 py-3.5 rounded-lg flex items-center gap-4 text-xs sm:text-sm"
        >
          <span>{addedNotice}</span>
          <button
            type="button"
            onClick={() => {
              setAddedNotice(null);
              setCartOpen(true);
            }}
            className="font-semibold text-[#F0D78C] hover:text-white underline underline-offset-4 whitespace-nowrap transition-colors"
          >
            Open Quote Bag
          </button>
        </div>
      )}

      {/* Zero-JS Direct WhatsApp Channel Button */}
      <a
        href={buildWhatsAppUrl(
          'Hello AIMSHIPPINGCONTAINERSPRO, I would like a quote on shipping containers.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (Fastest Response) +61 401 667 279"
        className="no-print fixed bottom-5 right-4 sm:right-6 z-30 h-11 px-4 rounded-lg btn-gold-shimmer inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold whitespace-nowrap shadow-xl"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>WhatsApp</span>
        <span className="hidden sm:inline text-[11px] font-extrabold bg-[#0B0F17] text-[#F0D78C] px-2 py-0.5 rounded">
          Fastest Response
        </span>
      </a>
    </div>
  );
}
