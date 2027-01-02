import { SITE } from '../config/site';
import { CATEGORY_PAGES } from '../config/pages';
import { BUSINESS_INFO, BLOG_ARTICLES, CATEGORY_SEO_DIRECTORY, CONTAINER_PRODUCTS } from '../data/catalog';
import type { ContainerProduct } from '../types';
import { priceRange, priceText, pricedVariants } from './seoModel';

/** Read-only catalogue access shared by the JSON APIs and the MCP server. */
export const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id, MCP-Protocol-Version',
};
export const apiHeaders = { ...CORS, 'Cache-Control': 'public, max-age=300' };

export function productSummary(p: ContainerProduct) {
  const { low, high } = priceRange(p);
  return {
    slug: p.slug,
    name: p.name,
    sku: p.sku,
    category: p.categorySlugs[0],
    price: low,
    price_max: high,
    currency: SITE.currency,
    gst_included: true,
    price_unit: p.categoryId === 'container-hire' ? 'week' : 'unit',
    price_text: priceText(p),
    summary: p.shortDescription,
    url: `${SITE.url}/product/${p.slug}`,
  };
}

export function findProducts(opts: { q?: string; category?: string; maxPrice?: number; limit?: number }, catalog: ContainerProduct[] = CONTAINER_PRODUCTS) {
  const words = (opts.q || '').toLowerCase().split(/\s+/).filter(Boolean);
  return catalog.filter((p) => {
    if (opts.category && !(p.categorySlugs as string[]).includes(opts.category)) return false;
    if (opts.maxPrice !== undefined && priceRange(p).low > opts.maxPrice) return false;
    const hay = `${p.name} ${p.sku} ${p.categoryLabel} ${p.shortDescription}`.toLowerCase();
    return words.every((w) => hay.includes(w));
  })
    .slice(0, Math.min(Math.max(opts.limit || 50, 1), 100))
    .map(productSummary);
}

export function getProduct(slug: string, catalog: ContainerProduct[] = CONTAINER_PRODUCTS) {
  const p = catalog.find((x) => x.slug === slug);
  if (!p) return null;
  return {
    ...productSummary(p),
    description: p.fullDescription,
    images: (p.gallery?.length ? p.gallery.map((g) => g.src) : [p.image]).map((s) => `${SITE.url}${encodeURI(s)}`),
    in_stock: p.variants.some((v) => v.inStock),
    depots: p.depots,
    variants: pricedVariants(p).map((v) => ({ label: v.label, price: v.priceAud, in_stock: v.inStock })),
    specs: p.specOverrides?.length
      ? Object.fromEntries(p.specOverrides.map((s) => [s.label, s.value]))
      : p.specs,
  };
}

export const listCategories = () =>
  CATEGORY_SEO_DIRECTORY.map((c) => ({
    slug: c.slug,
    name: c.label,
    description: CATEGORY_PAGES[c.slug].description,
    product_count: CONTAINER_PRODUCTS.filter((p) => p.categorySlugs.includes(c.slug)).length,
    url: `${SITE.url}/${c.slug}`,
  }));

export function searchAll(q: string, catalog: ContainerProduct[] = CONTAINER_PRODUCTS) {
  const needle = q.trim().toLowerCase();
  return {
    query: q,
    products: findProducts({ q, limit: 20 }, catalog),
    guides: needle
      ? BLOG_ARTICLES.filter((a) => `${a.title} ${a.excerpt}`.toLowerCase().includes(needle)).map((a) => ({
          title: a.title,
          url: `${SITE.url}/blog/${a.slug}`,
        }))
      : [],
  };
}

const str = (description: string) => ({ type: 'string', description });

export const MCP_TOOLS = [
  {
    name: 'search_products',
    description: 'Search the AIM Shipping Containers Pro catalogue. Prices are in AUD including GST.',
    inputSchema: {
      type: 'object',
      properties: {
        query: str('Words to match, for example "20ft container"'),
        category: str('Category slug from list_categories'),
        max_price: { type: 'number', description: 'Maximum price in AUD' },
      },
    },
  },
  {
    name: 'get_product',
    description: 'Get full details, specifications and variants for one product.',
    inputSchema: { type: 'object', properties: { slug: str('Product slug') }, required: ['slug'] },
  },
  {
    name: 'list_categories',
    description: 'List product categories and how many products each contains.',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'get_policies',
    description: 'Get delivery, returns, payment and contact information.',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'create_order_draft',
    description:
      'Prepare a WhatsApp message with items and an estimated subtotal. Nothing is ordered or paid until a person sends it.',
    inputSchema: {
      type: 'object',
      properties: {
        items: {
          type: 'array',
          items: {
            type: 'object',
            properties: { slug: str('Product slug'), quantity: { type: 'integer', minimum: 1 } },
            required: ['slug'],
          },
        },
        notes: str('Delivery postcode or other notes'),
      },
      required: ['items'],
    },
  },
];

export function callTool(name: string, args: Record<string, unknown>, catalog: ContainerProduct[] = CONTAINER_PRODUCTS): unknown {
  switch (name) {
    case 'search_products':
      return findProducts({
        q: typeof args.query === 'string' ? args.query : undefined,
        category: typeof args.category === 'string' ? args.category : undefined,
        maxPrice: typeof args.max_price === 'number' ? args.max_price : undefined,
      }, catalog);
    case 'get_product': {
      if (typeof args.slug !== 'string') throw new Error('slug is required');
      const product = getProduct(args.slug, catalog);
      if (!product) throw new Error('Unknown product slug');
      return product;
    }
    case 'list_categories':
      return listCategories();
    case 'get_policies':
      return {
        currency: SITE.currency,
        gst: 'Listed prices include GST',
        payment_methods: BUSINESS_INFO.paymentMethods,
        delivery: 'Australia-wide by tilt-tray, side-loader or crane truck. Quoted by postcode.',
        depots: BUSINESS_INFO.depots,
        returns: '7-day return window; see the policy page for conditions',
        policy_url: `${SITE.url}/refund`,
        shipping_policy_url: `${SITE.url}/shipping`,
        privacy_policy_url: `${SITE.url}/privacy`,
        contact_url: `${SITE.url}/contact`,
      };
    case 'create_order_draft': {
      const items = Array.isArray(args.items) ? args.items.slice(0, 20) : [];
      if (!items.length) throw new Error('items must contain at least one product');
      const lines = items.map((raw) => {
        const item = (raw || {}) as { slug?: unknown; quantity?: unknown };
        const p = catalog.find((x) => x.slug === item.slug);
        if (!p) throw new Error('Unknown product slug');
        const quantity = Math.min(Math.max(Math.trunc(Number(item.quantity)) || 1, 1), 100);
        return { name: p.name, quantity, unit_price: priceRange(p).low, price_text: priceText(p) };
      });
      const message = [
        `Hi ${SITE.name}, I would like a quote for:`,
        ...lines.map((l) => `- ${l.quantity} x ${l.name} (${l.price_text})`),
        typeof args.notes === 'string' ? `Notes: ${args.notes.slice(0, 500)}` : '',
      ]
        .filter(Boolean)
        .join('\n');
      return {
        items: lines,
        estimated_subtotal: lines.reduce((sum, l) => sum + l.unit_price * l.quantity, 0),
        currency: SITE.currency,
        note: 'Estimate only. Excludes delivery. Hire prices are per week.',
        whatsapp_url: `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`,
      };
    }
    default:
      return undefined;
  }
}
