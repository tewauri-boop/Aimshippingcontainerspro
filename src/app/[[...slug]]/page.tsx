import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import App from '../../App';
import {
  BLOG_ARTICLES,
  CONTAINER_PRODUCTS,
  getCategoryMetaBySlug,
  isCategorySlug,
} from '../../data/catalog';
import { SEED_PRODUCTS } from '../../data/ecommerceSeed';

interface CatchAllPageProps {
  params: Promise<{ slug?: string[] }>;
  searchParams: Promise<{ q?: string | string[] }>;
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
  'shipping-and-return-policies',
  'shipping-policy',
  'refund-policy',
  'contact',
]);

function isValidAppRoute(parts: string[]): boolean {
  if (parts.length === 0) return true;
  const [head, second, third] = parts;

  // Never allow dot-files / HTML verification probes to fall through as HTTP 200 homepage HTML.
  if (parts.some((segment) => segment.includes('.'))) {
    return false;
  }

  if (parts.length === 1 && (SINGLE_SEGMENT_STATIC_ROUTES.has(head) || isCategorySlug(head))) {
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

const STATIC_ROUTE_META: Record<string, { title: string; description: string }> = {
  shop: {
    title:
      'Shop Shipping Containers, Container Homes, Transportable Buildings & Forklift Gear Australia | AIMSHIPPINGCONTAINERSPRO',
    description:
      'Browse 5ft–40ft shipping containers ($2,200–$7,500), 10ft reefers ($5,000), 20ft container pools ($6,500), container offices ($6,200–$8,000), homes ($19,900+) and forklift attachments inc. GST.',
  },
  wholesale: {
    title: 'Wholesale & Trade Bulk Shipping Containers Australia | AIMSHIPPINGCONTAINERSPRO',
    description:
      'Bulk container supply, commercial site compounds, fleet pricing, and nationwide Australian depot allocation for builders, councils, farms, and civil contractors.',
  },
  finance: {
    title: 'Shipping Container Finance Calculator Australia | AIMSHIPPINGCONTAINERSPRO',
    description:
      'Estimate weekly and monthly finance repayments on new shipping containers, container homes, forklifts, and transportable buildings across Australia.',
  },
  cart: {
    title: 'Shopping Cart | AIM Shipping Containers Pro',
    description: 'Review your selected shipping containers and calculate freight across Australia.',
  },
  checkout: {
    title: 'Checkout | AIM Shipping Containers Pro',
    description: 'Complete your shipping container order with Tilt-Tray, Side-Loader, or Depot Pickup delivery.',
  },
  account: {
    title: 'Customer Account | AIM Shipping Containers Pro',
    description: 'View your container order history, saved profile, and custom quote inquiries.',
  },
  admin: {
    title: 'Admin Dashboard | AIM Shipping Containers Pro',
    description: 'Internal operations dashboard for inventory, orders, and quote management.',
  },
  about: {
    title: 'About AIMSHIPPINGCONTAINERSPRO | Registered Australian Supplier (ABN 52 861 734 813)',
    description:
      'Australian-owned supplier of shipping containers, container homes, transportable buildings, and forklift equipment with depots serving VIC, QLD, NSW, SA, and WA.',
  },
  reviews: {
    title: 'Customer Reviews & Ratings Australia | AIMSHIPPINGCONTAINERSPRO',
    description:
      'Read verified Australian customer reviews and ratings for AIM Shipping Containers Pro deliveries, 10ft–40ft containers, reefers, container homes, and forklift gear.',
  },
  blog: {
    title: 'Shipping Container Guides, Pricing & Delivery News Australia | AIMSHIPPINGCONTAINERSPRO',
    description:
      'Australian buying guides covering container sizes, prices, delivery regions, tilt-tray and Hiab transport, reefers, pools, and site offices.',
  },
  faq: {
    title: 'Frequently Asked Questions | Shipping Containers Australia | AIMSHIPPINGCONTAINERSPRO',
    description:
      'Answers on Australian shipping container prices, grading, weekly hire, site delivery access, crypto & bank transfer payments, and GST tax invoicing.',
  },
  'shipping-and-return-policies': {
    title: 'Shipping, Delivery & Refund Policies Australia | AIMSHIPPINGCONTAINERSPRO',
    description:
      'Nationwide Australian delivery timeframes (3–7 working days), depot pickup, 48-hour transit damage reporting, 7-day return window, 7–14 business day refunds, and Australian Consumer Law rights.',
  },
  contact: {
    title: 'Contact & Request a Quote | AIMSHIPPINGCONTAINERSPRO Australia',
    description:
      'Request fast quotes via WhatsApp, email, or phone for shipping containers, container homes, transportable buildings, and forklift gear across Australia.',
  },
};

export async function generateMetadata({ params }: CatchAllPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const parts = resolvedParams?.slug || [];
  if (parts.length === 0) return {};

  if (!isValidAppRoute(parts)) {
    return {
      title: 'Page Not Found | AIMSHIPPINGCONTAINERSPRO',
      robots: { index: false, follow: false },
    };
  }

  const head = parts[0];
  const rawPath = `/${parts.join('/')}`;

  if (head === 'product' && parts[1]) {
    const product = CONTAINER_PRODUCTS.find((p) => p.slug === parts[1]);
    if (product) {
      const priceLabel = product.isQuoteOnly
        ? 'Request Quote'
        : `A$${product.priceAud.toLocaleString('en-AU')}${product.priceUnitSuffix ? ` ${product.priceUnitSuffix}` : ' inc. GST'}`;
      const title = `${product.name} (${priceLabel}) | AIMSHIPPINGCONTAINERSPRO Australia`;
      return {
        title,
        description: product.shortDescription,
        alternates: {
          canonical: rawPath,
          languages: { 'en-AU': rawPath },
        },
        openGraph: {
          url: rawPath,
          title,
          description: product.shortDescription,
          images: [{ url: product.image, alt: product.imageAlt }],
        },
        twitter: {
          card: 'summary_large_image',
          title,
          description: product.shortDescription,
          images: [product.image],
        },
      };
    }
  }

  const categoryCandidate = isCategorySlug(head)
    ? head
    : head === 'shop' && parts[1] && isCategorySlug(parts[1])
      ? parts[1]
      : undefined;

  if (categoryCandidate) {
    const cat = getCategoryMetaBySlug(categoryCandidate);
    if (cat) {
      const canonicalPath = `/${cat.slug}`;
      return {
        title: cat.seoTitle,
        description: cat.seoDescription,
        keywords: cat.targetKeywords,
        alternates: {
          canonical: canonicalPath,
          languages: { 'en-AU': canonicalPath },
        },
        openGraph: {
          url: canonicalPath,
          title: cat.seoTitle,
          description: cat.seoDescription,
          images: [{ url: cat.image, alt: cat.imageAlt }],
        },
        twitter: {
          card: 'summary_large_image',
          title: cat.seoTitle,
          description: cat.seoDescription,
          images: [cat.image],
        },
      };
    }
  }

  if (head === 'blog' && parts[1]) {
    const article = BLOG_ARTICLES.find((a) => a.slug === parts[1]);
    if (article) {
      const title = `${article.title} | AIMSHIPPINGCONTAINERSPRO`;
      return {
        title,
        description: article.excerpt,
        alternates: {
          canonical: rawPath,
          languages: { 'en-AU': rawPath },
        },
        openGraph: { url: rawPath, title, description: article.excerpt },
      };
    }
  }

  const isPolicyAlias = head === 'shipping-policy' || head === 'refund-policy';
  const staticMeta =
    STATIC_ROUTE_META[head] ||
    (isPolicyAlias ? STATIC_ROUTE_META['shipping-and-return-policies'] : undefined);

  if (staticMeta) {
    const canonicalPath = isPolicyAlias ? '/shipping-and-return-policies' : rawPath;
    const isPrivateUtility =
      head === 'cart' ||
      head === 'checkout' ||
      head === 'account' ||
      head === 'admin';
    return {
      title: staticMeta.title,
      description: staticMeta.description,
      alternates: {
        canonical: canonicalPath,
        languages: { 'en-AU': canonicalPath },
      },
      ...(isPrivateUtility ? { robots: { index: false, follow: false } } : {}),
      openGraph: { url: canonicalPath, title: staticMeta.title, description: staticMeta.description },
    };
  }

  return {};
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

  return <App initialPathname={initialPathname} initialSearchQuery={initialSearchQuery} />;
}
