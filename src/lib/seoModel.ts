import { SITE } from '../config/site';
import { BLOG_TITLES, CATEGORY_PAGES, PAGE_META, PRODUCT_META } from '../config/pages';
import { getLandingPage, LANDING_PAGES } from '../config/landing';
import {
  BLOG_ARTICLES,
  BUSINESS_INFO,
  CATEGORY_SEO_DIRECTORY,
  CONTAINER_PRODUCTS,
  getCategoryMetaBySlug,
} from '../data/catalog';
import { FAQ_ITEMS } from '../data/faqs';
import type { ContainerProduct, PageRoute, ProductVariant } from '../types';
import { serializeRouteToPath } from './routes';

type Json = Record<string, unknown>;

export interface SeoModel {
  title: string;
  description: string;
  path: string;
  image: string;
  imageAlt: string;
  ogType: 'website' | 'article';
  noindex: boolean;
  graph: Json;
}

const abs = (path: string) => (path.startsWith('http') ? path : `${SITE.url}${encodeURI(path)}`);
const ORG_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;

const money = (n: number) =>
  `$${n.toLocaleString('en-AU', {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;

export const pricedVariants = (p: ContainerProduct): ProductVariant[] =>
  p.variants.filter((v) => !v.isQuoteOnly && v.priceAud > 0);

export const isHire = (p: ContainerProduct) => p.categoryId === 'container-hire';

export function priceRange(p: ContainerProduct): { low: number; high: number } {
  const prices = pricedVariants(p).map((v) => v.priceAud);
  return prices.length
    ? { low: Math.min(...prices), high: Math.max(...prices) }
    : { low: p.priceAud, high: p.priceAud };
}

export function priceText(p: ContainerProduct): string {
  if (p.isQuoteOnly) return 'Price on request';
  const { low, high } = priceRange(p);
  return `${low === high && !isHire(p) ? '' : 'From '}${money(low)}${isHire(p) ? ' a week' : ''} AUD inc GST`;
}

export function productDescription(p: ContainerProduct): string {
  const lead = PRODUCT_META[p.slug]?.[1] || p.shortDescription;
  const delivery =
    p.categoryId === 'forklift-attachments'
      ? 'Depot delivery Australia-wide.'
      : 'Tilt-tray or side-loader delivery Australia-wide.';
  return `${lead} ${priceText(p)}. ${delivery}`;
}

function breadcrumb(items: [string, string][]): Json {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: abs(path),
    })),
  };
}

function faqPage(): Json {
  return {
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

const ORG_REF: Json = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: SITE.name,
  url: `${SITE.url}/`,
};

export function organizationNode(catalog: ContainerProduct[] = CONTAINER_PRODUCTS): Json {
  const sale = catalog.filter((p) => !isHire(p) && !p.isQuoteOnly);
  const lows = sale.map((p) => priceRange(p).low);
  const highs = sale.map((p) => priceRange(p).high);
  return {
    '@type': ['Store', 'Organization'],
    '@id': ORG_ID,
    name: SITE.name,
    url: `${SITE.url}/`,
    logo: abs(SITE.logo),
    image: abs(SITE.defaultImage),
    description: SITE.entityStatement,
    taxID: BUSINESS_INFO.abn,
    foundingDate: '2025-01-08',
    foundingLocation: { '@type': 'Place', name: 'Tootgarook, Victoria, Australia' },
    founder: { '@type': 'Person', name: BUSINESS_INFO.holderName },
    address: {
      '@type': 'PostalAddress',
      streetAddress: '8 Neil Ct',
      addressLocality: 'Tootgarook',
      addressRegion: 'VIC',
      postalCode: '3941',
      addressCountry: 'AU',
    },
    telephone: `+${BUSINESS_INFO.whatsappDigits}`,
    areaServed: 'Australia',
    priceRange: '$$$',
    currenciesAccepted: SITE.currency,
    paymentAccepted: 'Bank Transfer, PayID',
    knowsAbout: SITE.knowsAbout,
    sameAs: [BUSINESS_INFO.abnLookupUrl],
    brand: { '@type': 'Brand', name: SITE.name },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: `+${BUSINESS_INFO.whatsappDigits}`,
      url: abs('/contact'),
      areaServed: 'AU',
      availableLanguage: 'en-AU',
    },
    makesOffer: {
      '@type': 'AggregateOffer',
      priceCurrency: SITE.currency,
      lowPrice: Math.min(...lows),
      highPrice: Math.max(...highs),
      offerCount: sale.length,
      url: abs('/shop'),
    },
  };
}

/** Link that opens the product page with this option selected. Single-option products use the plain page URL. */
export function variantPath(p: ContainerProduct, v: ProductVariant): string {
  const base = `/product/${p.slug}`;
  return pricedVariants(p).length > 1 ? `${base}?variant=${v.id}` : base;
}

export const isRefurbished = (p: ContainerProduct) => /refurb/i.test(p.name);

function itemCondition(p: ContainerProduct): string | undefined {
  if (isHire(p)) return undefined;
  return isRefurbished(p)
    ? 'https://schema.org/RefurbishedCondition'
    : 'https://schema.org/NewCondition';
}

function offer(p: ContainerProduct, v: ProductVariant): Json {
  const condition = itemCondition(p);
  return {
    '@type': 'Offer',
    name: v.label,
    url: abs(variantPath(p, v)),
    priceCurrency: SITE.currency,
    price: v.priceAud,
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: v.priceAud,
      priceCurrency: SITE.currency,
      valueAddedTaxIncluded: true,
      ...(isHire(p) ? { unitCode: 'WEE', unitText: 'week' } : {}),
    },
    ...(condition ? { itemCondition: condition } : {}),
    ...(isHire(p) ? { businessFunction: 'http://purl.org/goodrelations/v1#LeaseOut' } : {}),
    availability: v.inStock ? 'https://schema.org/InStock' : 'https://schema.org/BackOrder',
    seller: { '@id': ORG_ID },
    shippingDetails: {
      '@type': 'OfferShippingDetails',
      shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'AU' },
      deliveryTime: {
        '@type': 'ShippingDeliveryTime',
        handlingTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 2, unitCode: 'DAY' },
        transitTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 10, unitCode: 'DAY' },
      },
    },
  };
}

/** With a variant, only that option's offer is listed, so the schema price equals the price on screen. */
function productNode(p: ContainerProduct, path: string, variantId?: string): Json {
  const url = abs(path);
  const priced = pricedVariants(p);
  const chosen = priced.filter((v) => v.id === variantId);
  const offers = (chosen.length ? chosen : priced).map((v) => offer(p, v));
  const { low, high } = priceRange(p);
  const specs = p.specOverrides?.length
    ? p.specOverrides.map((s) => [s.label, s.value])
    : [
        ['External dimensions', p.specs.externalDimensions],
        ['Internal dimensions', p.specs.internalDimensions],
        ['Cubic capacity', p.specs.cubicCapacity],
        ['Steel grade', p.specs.steelGrade],
        ['Flooring', p.specs.flooring],
      ];
  return {
    '@type': 'Product',
    '@id': `${url}#product`,
    name: p.name,
    sku: p.sku,
    url,
    image: (p.gallery?.length ? p.gallery.map((g) => g.src) : [p.image]).map(abs),
    description: p.fullDescription,
    category: p.categoryLabel,
    brand: { '@type': 'Brand', name: SITE.name },
    additionalProperty: specs
      .filter(([, value]) => value)
      .map(([name, value]) => ({ '@type': 'PropertyValue', name, value })),
    ...(offers.length === 1 ? { offers: offers[0] } : {}),
    ...(offers.length > 1
      ? {
          offers: {
            '@type': 'AggregateOffer',
            priceCurrency: SITE.currency,
            lowPrice: low,
            highPrice: high,
            offerCount: offers.length,
            offers,
          },
        }
      : {}),
  };
}

const itemList = (products: ContainerProduct[]): Json => ({
  '@type': 'ItemList',
  numberOfItems: products.length,
  itemListElement: products.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: p.name,
    url: abs(`/product/${p.slug}`),
  })),
});

/** One SEO model per route, shared by server metadata, browser navigation, sitemaps and the crosscheck. */
export function getSeoModel(route: PageRoute, catalog: ContainerProduct[] = CONTAINER_PRODUCTS): SeoModel {
  let path = serializeRouteToPath(route);
  let title = PAGE_META.home.title;
  let description = PAGE_META.home.description;
  let image = SITE.defaultImage;
  let imageAlt = 'New one-trip 20ft shipping container in an Australian depot yard';
  let ogType: SeoModel['ogType'] = 'website';
  let noindex = false;
  let nodes: Json[] = [];

  const webPage = (type = 'WebPage', extra: Json = {}): Json => ({
    '@type': type,
    '@id': `${abs(path)}#webpage`,
    url: abs(path),
    name: title,
    description,
    inLanguage: SITE.locale,
    dateModified: SITE.updated,
    isPartOf: { '@id': WEBSITE_ID },
    publisher: { '@id': ORG_ID },
    ...extra,
  });

  const useMeta = (key: string) => {
    title = PAGE_META[key].title;
    description = PAGE_META[key].description;
    noindex = Boolean(PAGE_META[key].noindex);
  };

  switch (route.name) {
    case 'home':
      nodes = [
        organizationNode(catalog),
        {
          '@type': 'WebSite',
          '@id': WEBSITE_ID,
          url: `${SITE.url}/`,
          name: SITE.name,
          inLanguage: SITE.locale,
          publisher: { '@id': ORG_ID },
          potentialAction: {
            '@type': 'SearchAction',
            target: {
              '@type': 'EntryPoint',
              urlTemplate: `${SITE.url}/search?q={search_term_string}`,
            },
            'query-input': 'required name=search_term_string',
          },
        },
        webPage('WebPage', { about: { '@id': ORG_ID } }),
        faqPage(),
      ];
      break;
    case 'shop': {
      const slug = path.slice(1);
      const cat = getCategoryMetaBySlug(slug as never);
      if (cat) {
        const page = CATEGORY_PAGES[cat.slug];
        ({ title, description } = page);
        image = cat.image;
        imageAlt = cat.imageAlt;
        nodes = [
          ORG_REF,
          webPage('CollectionPage', {
            mainEntity: itemList(
              CONTAINER_PRODUCTS.filter((p) => p.categorySlugs.includes(cat.slug))
            ),
          }),
          breadcrumb([['Home', '/'], ['Shop', '/shop'], [cat.label, path]]),
        ];
      } else {
        useMeta('shop');
        nodes = [
          ORG_REF,
          webPage('CollectionPage', { mainEntity: itemList(CONTAINER_PRODUCTS) }),
          breadcrumb([['Home', '/'], ['Shop', path]]),
        ];
      }
      break;
    }
    case 'product': {
      const product = catalog.find((p) => p.slug === route.slug);
      if (!product) {
        // Products that exist only in Firestore cannot be verified on the server.
        title = 'Product Details | AIM Shipping Containers Pro';
        description = PAGE_META.shop.description;
        noindex = true;
        break;
      }
      title = PRODUCT_META[product.slug]?.[0] || product.name;
      description = productDescription(product);
      image = product.image;
      imageAlt = product.imageAlt;
      const parent = getCategoryMetaBySlug(product.categorySlugs[0]);
      nodes = [
        ORG_REF,
        productNode(product, path, route.variant),
        breadcrumb([
          ['Home', '/'],
          parent ? [parent.label, parent.path] : ['Shop', '/shop'],
          [product.name, path],
        ]),
      ];
      break;
    }
    case 'landing': {
      const page = getLandingPage(route.slug);
      if (!page) break;
      ({ title, description } = page);
      const products = page.productSlugs
        .map((s) => CONTAINER_PRODUCTS.find((p) => p.slug === s))
        .filter((p): p is ContainerProduct => Boolean(p));
      if (products[0]) {
        image = products[0].image;
        imageAlt = products[0].imageAlt;
      }
      nodes = [
        ORG_REF,
        webPage('WebPage', { mainEntity: itemList(products) }),
        breadcrumb([['Home', '/'], [page.navLabel, path]]),
      ];
      break;
    }
    case 'blog': {
      const article = BLOG_ARTICLES.find((a) => a.slug === route.slug);
      if (!article) {
        path = '/blog';
        useMeta('blog');
        nodes = [ORG_REF, webPage('CollectionPage'), breadcrumb([['Home', '/'], ['Guides', path]])];
        break;
      }
      [title, description] = BLOG_TITLES[article.slug] || [article.title, article.excerpt];
      ogType = 'article';
      const published = new Date(`1 ${article.publishedDate} UTC`).toISOString().slice(0, 7);
      nodes = [
        ORG_REF,
        {
          '@type': 'Article',
          '@id': `${abs(path)}#article`,
          headline: article.title,
          description,
          image: abs(image),
          datePublished: `${published}-01`,
          dateModified: SITE.updated,
          inLanguage: SITE.locale,
          mainEntityOfPage: abs(path),
          author: { '@id': ORG_ID },
          publisher: { '@id': ORG_ID },
        },
        breadcrumb([['Home', '/'], ['Guides', '/blog'], [article.title, path]]),
      ];
      break;
    }
    case 'about':
      useMeta('about');
      nodes = [
        organizationNode(catalog),
        webPage('AboutPage', { mainEntity: { '@id': ORG_ID } }),
        breadcrumb([['Home', '/'], ['About', path]]),
      ];
      break;
    case 'faq':
      useMeta('faq');
      nodes = [ORG_REF, faqPage(), breadcrumb([['Home', '/'], ['FAQ', path]])];
      break;
    default: {
      const key = path.slice(1);
      useMeta(key);
      const label = title.split('|')[0].trim();
      if (!noindex) {
        nodes = [
          ORG_REF,
          webPage(route.name === 'contact' ? 'ContactPage' : 'WebPage'),
          breadcrumb([['Home', '/'], [label, path]]),
        ];
      }
    }
  }

  return {
    title,
    description,
    path,
    image,
    imageAlt,
    ogType,
    noindex,
    graph: { '@context': 'https://schema.org', '@graph': nodes.length ? nodes : [ORG_REF] },
  };
}

/** Every indexable URL, grouped the same way as the child sitemaps. */
export function getIndexableRoutes(): Record<'pages' | 'categories' | 'products' | 'blog', PageRoute[]> {
  return {
    pages: [
      { name: 'home' },
      { name: 'shop' },
      { name: 'wholesale' },
      { name: 'finance' },
      { name: 'about' },
      { name: 'reviews' },
      { name: 'faq' },
      { name: 'shipping' },
      { name: 'refund' },
      { name: 'privacy' },
      { name: 'contact' },
      ...LANDING_PAGES.map((p) => ({ name: 'landing' as const, slug: p.slug })),
    ],
    categories: CATEGORY_SEO_DIRECTORY.map((c) => ({ name: 'shop', categorySlug: c.slug })),
    products: CONTAINER_PRODUCTS.map((p) => ({ name: 'product', slug: p.slug })),
    blog: [{ name: 'blog' }, ...BLOG_ARTICLES.map((a) => ({ name: 'blog' as const, slug: a.slug }))],
  };
}

