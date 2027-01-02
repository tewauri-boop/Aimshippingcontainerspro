import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import App from '../../App';
import { getLandingPage } from '../../config/landing';
import { SITE } from '../../config/site';
import { applyLiveProducts } from '../../lib/catalogBridge';
import { liveCatalog, liveProductsOrNone } from '../../lib/liveCatalog';
import { parseRouteFromPath } from '../../lib/routes';
import { getSeoModel } from '../../lib/seoModel';
import {
  BLOG_ARTICLES,
  CONTAINER_PRODUCTS,
  isCategorySlug,
} from '../../data/catalog';
import { SEED_PRODUCTS } from '../../data/ecommerceSeed';

interface CatchAllPageProps {
  params: Promise<{ slug?: string[] }>;
  searchParams: Promise<{ q?: string | string[]; variant?: string | string[] }>;
}

const VALID_CATEGORY_IDS = new Set([
  'new-containers',
  'container-homes',
  'container-hire',
  'forklift-attachments',
  'transportable-buildings',
]);

const VALID_SUBCATEGORY_IDS = new Set([
  '5ft-new',
  '9ft-new',
  '10ft-new',
  '12ft-new',
  '20ft-new',
  '40ft-new',
  'container-homes-custom',
  'hire-units',
  'forklift-ramps-slippers',
  'forklift-jibs-spreaders',
  'forklift-cages-bins',
  'forklift-electric-forklifts',
  'transportable-offices-pods',
  'transportable-ablution-donga',
]);

const SINGLE_SEGMENT_STATIC_ROUTES = new Set([
  'cart',
  'checkout',
  'account',
  'admin',
  'wholesale',
  'finance',
  'about',
  'reviews',
  'faq',
  'shipping',
  'refund',
  'privacy',
  'contact',
  'search',
]);

function isValidAppRoute(parts: string[]): boolean {
  if (parts.length === 0) return true;
  const [head, second, third] = parts;

  // Never allow dot-files / HTML verification probes to fall through as HTTP 200 homepage HTML.
  if (parts.some((segment) => segment.includes('.'))) {
    return false;
  }

  if (parts.length === 1 && (SINGLE_SEGMENT_STATIC_ROUTES.has(head) || isCategorySlug(head) || getLandingPage(head))) {
    return true;
  }

  if (head === 'shop') {
    if (parts.length === 1) return true;
    if (parts.length === 2) {
      return isCategorySlug(second) || VALID_CATEGORY_IDS.has(second);
    }
    if (parts.length === 3) {
      return VALID_CATEGORY_IDS.has(second) && VALID_SUBCATEGORY_IDS.has(third);
    }
    return false;
  }

  if (head === 'product' && parts.length === 2) {
    // Allow catalog seed slugs, legacy catalog slugs, or Firestore doc IDs
    return (
      CONTAINER_PRODUCTS.some((p) => p.slug === second) ||
      SEED_PRODUCTS.some(
        (p) =>
          p.slug === second ||
          p.sku.toLowerCase().replace(/[^a-z0-9_-]/g, '-') === second.toLowerCase()
      ) ||
      /^[a-zA-Z0-9_-]{4,64}$/.test(second)
    );
  }

  if (head === 'blog') {
    if (parts.length === 1) return true;
    if (parts.length === 2) {
      return BLOG_ARTICLES.some((a) => a.slug === second);
    }
    return false;
  }

  return false;
}

export async function generateMetadata({ params }: CatchAllPageProps): Promise<Metadata> {
  const parts = (await params)?.slug || [];
  if (!isValidAppRoute(parts)) {
    return {
      title: 'Page Not Found | AIM Shipping Containers Pro',
      robots: { index: false, follow: false },
    };
  }
  const seo = getSeoModel(parseRouteFromPath(`/${parts.join('/')}`), await liveCatalog());
  const images = [{ url: encodeURI(seo.image), alt: seo.imageAlt }];
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: seo.path, languages: { 'en-AU': seo.path } },
    robots: seo.noindex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          'max-image-preview': 'large',
          'max-snippet': -1,
          'max-video-preview': -1,
        },
    openGraph: {
      type: seo.ogType,
      locale: SITE.ogLocale,
      siteName: SITE.name,
      url: seo.path,
      title: seo.title,
      description: seo.description,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images,
    },
  };
}

export default async function CatchAllPage({ params, searchParams }: CatchAllPageProps) {
  const resolvedParams = await params;
  const resolvedSearch = await searchParams;
  const slugParts = resolvedParams?.slug || [];

  if (!isValidAppRoute(slugParts)) {
    notFound();
  }

  const initialPathname = slugParts.length > 0 ? `/${slugParts.join('/')}` : '/';
  const rawQ = resolvedSearch?.q;
  const initialSearchQuery = Array.isArray(rawQ) ? rawQ[0] || '' : rawQ || '';

  const rawVariant = resolvedSearch?.variant;
  const variant = Array.isArray(rawVariant) ? rawVariant[0] : rawVariant;
  const initialSearch = variant ? `?${new URLSearchParams({ variant })}` : '';

  const liveProducts = await liveProductsOrNone();
  const { graph } = getSeoModel(
    parseRouteFromPath(initialPathname, '', initialSearch),
    applyLiveProducts(liveProducts)
  );

  return (
    <>
      <meta property="og:updated_time" content={`${SITE.updated}T00:00:00+11:00`} />
      <script
        id="route-schema"
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }}
      />
      <App
        initialPathname={initialPathname}
        initialSearch={initialSearch}
        initialSearchQuery={initialSearchQuery}
        liveProducts={liveProducts}
      />
    </>
  );
}
