'use client';

import { useEffect, useState } from 'react';
import { AccountView } from './components/AccountView';
import { AdminDashboardView } from './components/AdminDashboardView';
import { CartPageView } from './components/CartPageView';
import { CheckoutView } from './components/CheckoutView';
import { AboutView, BlogView, ContactView, FaqView, RefundPolicyView, ShippingPolicyView } from './components/EditorialViews';
import { ConsentBanner } from './components/ConsentBanner';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FinanceCalculatorView } from './components/FinanceCalculatorView';
import { FirebaseProvider } from './components/FirebaseProvider';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { PrivacyPolicyView } from './components/PrivacyPolicyView';
import { ProductDetailView } from './components/ProductDetailView';
import { ReviewsView } from './components/ReviewsView';
import { StoreCartDrawer } from './components/StoreCartDrawer';
import { StoreCatalogView } from './components/StoreCatalogView';
import { StoreProvider, useStore } from './components/StoreContext';
import { StoreProductDetailView } from './components/StoreProductDetailView';
import { WholesaleView } from './components/WholesaleView';
import { CONTAINER_PRODUCTS } from './data/catalog';
import { LandingView } from './components/LandingView';
import { applyLiveProducts } from './lib/catalogBridge';
import { parseRouteFromPath, serializeRouteToPath } from './lib/routes';
import { PageRoute } from './types';
import type { StoreProduct } from './types/store';
import { buildWhatsAppUrl } from './utils/orders';
import { applyRouteSeo } from './utils/seo';

declare global {
  interface Window {
    gm_authFailure?: () => void;
  }
}

interface AppProps {
  initialPathname?: string;
  /** Query string that changes what the page shows, currently only ?variant= on product pages. */
  initialSearch?: string;
  initialSearchQuery?: string;
  /** Products saved in the Admin Dashboard, read on the server so the first paint has the right prices. */
  liveProducts?: StoreProduct[];
}

function AppShell({ initialPathname = '/', initialSearch = '', initialSearchQuery = '' }: AppProps) {
  const { products, cartCount, setCartOpen } = useStore();
  const [route, setRoute] = useState<PageRoute>(() =>
    parseRouteFromPath(initialPathname, '', initialSearch)
  );
  const [shopSearchInit, setShopSearchInit] = useState<string>(initialSearchQuery);
  const [shopDepotInit, setShopDepotInit] = useState<string>('all');
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  useEffect(() => {
    if (window.location.hash) {
      setRoute(parseRouteFromPath(window.location.pathname, window.location.hash, window.location.search));
    }
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    if (q) setShopSearchInit(q);

    window.gm_authFailure = () => {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    };
    const onQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
    };
  }, []);

  useEffect(() => {
    const onLocationChange = () => {
      setRoute(parseRouteFromPath(window.location.pathname, window.location.hash, window.location.search));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onLocationChange);
    window.addEventListener('hashchange', onLocationChange);
    return () => {
      window.removeEventListener('popstate', onLocationChange);
      window.removeEventListener('hashchange', onLocationChange);
    };
  }, []);

  // Email links are rendered with %40 to keep the address out of the HTML; restore the @ on use.
  useEffect(() => {
    const restoreEmail = (e: Event) => {
      const link = (e.target as Element | null)?.closest?.('a[href^="mailto:"]');
      const href = link?.getAttribute('href');
      if (link && href) link.setAttribute('href', href.replace('%40', '@'));
    };
    const events = ['click', 'auxclick', 'contextmenu'] as const;
    events.forEach((name) => document.addEventListener(name, restoreEmail, true));
    return () => events.forEach((name) => document.removeEventListener(name, restoreEmail, true));
  }, []);

  useEffect(() => {
    applyRouteSeo(route, applyLiveProducts(products));
  }, [route, products]);

  const navigate = (nextRoute: PageRoute) => {
    const targetPath = serializeRouteToPath(nextRoute);
    if (window.location.pathname !== targetPath || window.location.hash || window.location.search) {
      window.history.pushState(null, '', targetPath);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderMainContent = () => {
    switch (route.name) {
      case 'home':
        return (
          <HomeView
            onNavigate={(nextRoute, depot) => {
              setShopDepotInit(depot || 'all');
              navigate(nextRoute);
            }}
          />
        );
      case 'landing':
        return (
          <LandingView
            slug={route.slug}
            onNavigate={(nextRoute, depot) => {
              setShopDepotInit(depot || 'all');
              navigate(nextRoute);
            }}
          />
        );
      case 'search':
      case 'shop':
        return (
          <StoreCatalogView
            initialCategorySlug={route.name === 'shop' ? route.categorySlug : undefined}
            initialCategory={route.name === 'shop' ? route.category : undefined}
            initialSubcategory={route.name === 'shop' ? route.subcategory : undefined}
            initialSearchQuery={shopSearchInit}
            initialDepot={shopDepotInit}
            onSelectCategorySlug={(slug) =>
              navigate(slug ? { name: 'shop', categorySlug: slug } : { name: 'shop' })
            }
            onSelectProduct={(slugOrId) => {
              setShopSearchInit('');
              navigate({ name: 'product', slug: slugOrId });
            }}
            onGoToContact={() => navigate({ name: 'contact' })}
          />
        );
      case 'product': {
        const storeProd = products.find(
          (p) => p.slug === route.slug || p.id === route.slug || p.sku.toLowerCase() === route.slug.toLowerCase()
        );
        if (storeProd) {
          return (
            <StoreProductDetailView
              product={storeProd}
              initialVariantId={route.variant}
              onBackToShop={() => navigate({ name: 'shop' })}
              onGoToCart={() => navigate({ name: 'cart' })}
            />
          );
        }
        const legacyProduct = CONTAINER_PRODUCTS.find((p) => p.slug === route.slug);
        if (legacyProduct) {
          return (
            <ProductDetailView
              product={legacyProduct}
              onBackToShop={() => navigate({ name: 'shop' })}
              onAddToCart={() => navigate({ name: 'shop' })}
              onGoToFinance={() => navigate({ name: 'finance' })}
              onGoToContact={() => navigate({ name: 'contact' })}
            />
          );
        }
        return (
          <StoreCatalogView
            onSelectProduct={(slugOrId) => navigate({ name: 'product', slug: slugOrId })}
            onGoToContact={() => navigate({ name: 'contact' })}
          />
        );
      }
      case 'cart':
        return (
          <CartPageView
            onGoToShop={() => navigate({ name: 'shop' })}
            onGoToCheckout={() => navigate({ name: 'checkout' })}
            onSelectProduct={(slug) => navigate({ name: 'product', slug })}
          />
        );
      case 'checkout':
        return <CheckoutView onGoToShop={() => navigate({ name: 'shop' })} />;
      case 'account':
        return (
          <AccountView
            onGoToAdmin={() => navigate({ name: 'admin' })}
            onGoToShop={() => navigate({ name: 'shop' })}
          />
        );
      case 'admin':
        return <AdminDashboardView />;
      case 'wholesale':
        return <WholesaleView />;
      case 'finance':
        return <FinanceCalculatorView />;
      case 'about':
        return <AboutView onNavigate={navigate} />;
      case 'reviews':
        return <ReviewsView onNavigate={navigate} />;
      case 'blog':
        return (
          <BlogView
            selectedSlug={route.slug}
            onNavigate={(nextRoute, depot) => {
              setShopDepotInit(depot || 'all');
              navigate(nextRoute);
            }}
            onQuickAdd={() => navigate({ name: 'shop' })}
          />
        );
      case 'faq':
        return <FaqView onNavigate={navigate} />;
      case 'shipping':
        return <ShippingPolicyView onNavigate={navigate} />;
      case 'refund':
        return <RefundPolicyView onNavigate={navigate} />;
      case 'privacy':
        return <PrivacyPolicyView onNavigate={navigate} />;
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
    <div className="min-h-screen flex flex-col bg-slate-50 text-[#0f172a]">
      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2 text-xs text-center">
          Google Maps Platform quota reached.
        </div>
      )}

      <Header
        currentRoute={route}
        onNavigate={navigate}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main id="main" tabIndex={-1} className="flex-1">
        <ErrorBoundary>{renderMainContent()}</ErrorBoundary>
      </main>

      <Footer onNavigate={navigate} />

      <StoreCartDrawer
        onGoToCart={() => navigate({ name: 'cart' })}
        onGoToCheckout={() => navigate({ name: 'checkout' })}
        onGoToShop={() => navigate({ name: 'shop' })}
      />

      <ConsentBanner onNavigate={navigate} />

      {/* Official WhatsApp Button */}
      <div className="no-print fixed bottom-4 right-4 z-30">
        <a
          href={buildWhatsAppUrl(
            'Hello AIM Shipping Containers Pro, I would like a quote on shipping containers.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          title="Chat on WhatsApp"
          aria-label="Chat on WhatsApp +61 401 667 279"
          className="h-11 w-11 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white inline-flex items-center justify-center shadow-lg transition-transform hover:scale-105"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-5 h-5 shrink-0"
            aria-hidden="true"
          >
            <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.95L0 24l6.3-1.65a11.9 11.9 0 0 0 5.75 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.46-8.42Zm-8.46 18.32h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.23-.37a9.86 9.86 0 0 1-1.51-5.25c0-5.45 4.43-9.88 9.89-9.88 2.64 0 5.12 1.03 6.98 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.45-4.44 9.87-9.89 9.87Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
          </svg>
        </a>
      </div>
    </div>
  );
}

export default function App(props: AppProps) {
  return (
    <FirebaseProvider>
      <StoreProvider liveProducts={props.liveProducts}>
        <AppShell {...props} />
      </StoreProvider>
    </FirebaseProvider>
  );
}
