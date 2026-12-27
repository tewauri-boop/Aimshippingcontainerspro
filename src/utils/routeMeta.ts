import { BLOG_ARTICLES, CATEGORY_SEO_DIRECTORY, CONTAINER_PRODUCTS } from '../data/catalog';
import type { ContainerProduct, CategorySeoMeta } from '../types';
import { parseRouteFromPath, serializeRouteToPath } from './routes';

const BRAND = 'AIM Shipping Containers';

export interface RouteMeta {
  title: string;
  description: string;
  path: string;
  index: boolean;
  image: string;
  product?: ContainerProduct;
  category?: CategorySeoMeta;
}

// [title, description] – titles aim for <= 60 characters, descriptions <= 155.
const CATEGORY_META: Record<string, [string, string]> = {
  'new-shipping-containers': ['New Shipping Containers for Sale Australia', 'New one-trip and mini shipping containers from $2,200 inc. GST. Compare 5ft to 40ft sizes and prices, with delivery across Australia.'],
  '5ft-mini-containers': ['5ft Mini Shipping Container for Sale | $2,200', '5ft steel mini container for tool and site storage, $2,200 inc. GST. Lockbox, plywood floor and forklift pockets. Delivery Australia-wide.'],
  '9ft-mini-containers': ['9ft Container with Door and Window | $3,000', 'New 9ft mini container with personnel door and barred window, $3,000 inc. GST. Ideal as a site office or store. Delivery across Australia.'],
  '10ft-shipping-containers': ['10ft Shipping Container for Sale Australia', 'New 10ft shipping containers $4,300 inc. GST, or hire from $24.20 a week. Suits driveways and tight sites. Delivery Australia-wide.'],
  '12ft-mini-containers': ['12ft Container with Roller Door | $5,200', 'New 12ft mini container with full-width roller door, $5,200 inc. GST. Plywood floor and forklift pockets. Delivery across Australia.'],
  '20ft-shipping-containers': ['20ft Shipping Container for Sale Australia', 'New 20ft shipping containers $5,500 inc. GST, or hire from $29.70 a week. Delivery to Melbourne, Brisbane, Sydney, Perth and Adelaide.'],
  '40ft-shipping-containers': ['40ft Shipping Container Price Australia', 'New 40ft High Cube containers $7,500 inc. GST, or hire from $46.20 a week. Personnel door and lighting. Delivery Australia-wide.'],
  'container-homes': ['Shipping Container Homes for Sale Australia', 'Container cabins from $19,900 and 40ft one-bedroom homes $29,900 inc. GST. Custom designs and plans available. Delivery Australia-wide.'],
  'shipping-container-hire': ['Shipping Container Hire Australia', 'Hire 10ft, 20ft and 40ft shipping containers from $24.20 a week inc. GST. Flexible storage for homes, farms and building sites.'],
  'forklift-attachments-for-sale': ['Forklift Attachments and Loading Ramps Australia', 'Forklift jibs, cranes, tipping bins, man cages and aluminium loading ramps, priced inc. GST. Delivery across Australia.'],
  'transportable-buildings-for-sale': ['Transportable Buildings for Sale Australia', 'Site offices, toilets, sales pods and dongas priced inc. GST. Delivery to Perth, Brisbane, Melbourne, Sydney and Adelaide.'],
};

const STATIC_META: Record<string, [string, string, boolean?]> = {
  '/': ['Shipping Containers for Sale and Hire Australia', 'New shipping containers for sale and hire, container homes, transportable buildings and forklift gear. Prices inc. GST, delivery Australia-wide.'],
  '/shop': ['Shop Containers, Buildings and Forklift Gear', 'Browse shipping containers, container homes, transportable buildings and forklift attachments with AUD prices inc. GST.'],
  '/wholesale': ['Wholesale Shipping Containers Australia', 'Bulk and trade shipping container supply for builders, councils, farms and civil contractors across Australia.'],
  '/finance': ['Shipping Container Finance Calculator', 'Estimate weekly and monthly repayments on shipping containers, container homes and transportable buildings.'],
  '/about': ['About Us', 'About AIM Shipping Containers Pro, ABN 52 861 734 813, based in Tootgarook, Victoria.'],
  '/blog': ['Shipping Container Buying Guides Australia', 'Guides to container sizes, prices, delivery, site preparation and transportable buildings for Australian buyers.'],
  '/faq': ['Shipping Container FAQs', 'Answers on container prices, sizes, hire, delivery access, payment and GST invoices.'],
  '/shipping-and-return-policies': ['Shipping, Delivery and Return Policies', 'Delivery methods, site access requirements and return terms for containers and equipment.'],
  '/contact': ['Contact Us for a Container Quote', 'Request a quote for shipping containers, hire, container homes or forklift gear by WhatsApp or email.'],
  '/track': ['Track Your Order', 'Check the status of your order.', false],
  '/invoices': ['Tax Invoices', 'View and print your tax invoices.', false],
};

const DEFAULT_IMAGE = '/assets/aistudio/20ft1_933b04b0.jpeg';

const clip = (text: string, max = 155) =>
  text.length <= max ? text : `${text.slice(0, text.lastIndexOf(' ', max - 1)).replace(/[,;:.\u2014-]+$/, '')}\u2026`;

const branded = (title: string) =>
  title.length + BRAND.length + 3 <= 65 ? `${title} | ${BRAND}` : title;

/** Metadata for a URL path, or null when the page does not exist (404). */
export function getRouteMeta(pathname: string): RouteMeta | null {
  const parts = pathname.split('/').filter(Boolean);
  const route = parseRouteFromPath(pathname);
  if (route.name === 'home' && parts.length) return null;

  if (route.name === 'product') {
    const product = CONTAINER_PRODUCTS.find((p) => p.slug === route.slug);
    if (!product || parts.length !== 2) return null;
    return {
      title: branded(product.name),
      description: clip(product.shortDescription),
      path: `/product/${product.slug}`,
      index: true,
      image: product.image,
      product,
    };
  }

  if (route.name === 'blog' && route.slug) {
    const article = BLOG_ARTICLES.find((a) => a.slug === route.slug);
    if (!article || parts.length !== 2) return null;
    return {
      title: branded(article.title),
      description: clip(article.excerpt),
      path: `/blog/${article.slug}`,
      index: true,
      image: DEFAULT_IMAGE,
    };
  }

  if (route.name === 'shop' && route.categorySlug) {
    const category = CATEGORY_SEO_DIRECTORY.find((c) => c.slug === route.categorySlug);
    const [title, description] = CATEGORY_META[route.categorySlug];
    if (parts.length > (parts[0] === 'shop' ? 2 : 1)) return null;
    return {
      title: branded(title),
      description,
      path: `/${route.categorySlug}`,
      index: true,
      image: category?.image ?? DEFAULT_IMAGE,
      category,
    };
  }

  // Invoices may carry an order number; filtered /shop/* views canonicalise to /shop.
  const path =
    route.name === 'shop' ? '/shop' : route.name === 'invoices' ? '/invoices' : serializeRouteToPath(route);
  if (route.name !== 'shop' && route.name !== 'invoices' && parts.length > 1) return null;
  const [title, description, index = true] = STATIC_META[path];
  return { title: branded(title), description, path, index, image: DEFAULT_IMAGE };
}

export const STATIC_PATHS = Object.keys(STATIC_META).filter((p) => STATIC_META[p][2] !== false);
