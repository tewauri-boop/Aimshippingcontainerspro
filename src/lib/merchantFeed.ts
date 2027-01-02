import {
  FEED_DESCRIPTIONS,
  FEED_MAIN_IMAGE,
  FEED_PRODUCT_TYPE,
  FEED_TITLES,
  GOOGLE_CATEGORY,
  GOOGLE_CATEGORY_DEFAULT,
  IMAGES_NOT_FOR_FEED,
  VARIANT_OPTION,
  VARIANTS_WITHOUT_PHOTO,
} from '../config/merchant';
import { SITE } from '../config/site';
import { CONTAINER_PRODUCTS } from '../data/catalog';
import type { ContainerProduct, ProductVariant } from '../types';
import { CURATED_YARD_STORE_INPUTS } from './catalogBridge';
import { deliverySizeFor, deliveryZones, sizeForOption } from './delivery';
import { feedItemId } from './feedIds';
import { isHire, isRefurbished, pricedVariants, variantPath } from './seoModel';

export interface FeedItem {
  id: string;
  title: string;
  description: string;
  link: string;
  images: string[];
  price: number;
  availability: 'in_stock' | 'out_of_stock';
  condition: 'new' | 'refurbished';
  googleCategory: number;
  productType: string;
  group?: { id: string; title: string; option: string; value: string };
  shipping: { postalCode: string; price: number }[];
  labels: [string, string, string];
}

const abs = (path: string) => `${SITE.url}${encodeURI(path)}`;
const aud = (n: number) => `${n.toFixed(2)} ${SITE.currency}`;
const clip = (s: string, max: number) => (s.length <= max ? s : `${s.slice(0, max - 1).replace(/\s+\S*$/, '')}…`);

/** Google does not allow prices in titles or descriptions, so price phrases are removed. */
export function withoutPrices(s: string): string {
  return s
    .replace(/\s*\([^()]*\$[^()]*\)/g, '')
    .replace(/\s*[—-]?\s*(priced |for sale )?(at|for) A?\$[\d,.]*\d( AUD)? inc\. GST/gi, '')
    .split(/(?<=[.!?])\s+(?=[A-Z0-9])/)
    .filter((sentence) => !/\$|inc\. GST/.test(sentence))
    .join(' ')
    .trim();
}

function specText(p: ContainerProduct): string {
  const { specs } = p;
  const rows = p.specOverrides?.length
    ? p.specOverrides.map((s) => [s.label, s.value])
    : [
        ['External dimensions', specs.externalDimensions],
        ['Internal dimensions', specs.internalDimensions],
        ['Door opening', specs.doorOpening],
        ['Tare weight', specs.tareWeight],
        ['Payload', specs.maxPayload],
        ['Capacity', specs.cubicCapacity],
        ['Floor', specs.flooring],
        ['Steel', specs.steelGrade],
      ];
  return rows
    .filter(([label, value]) => value && !/\$|price|pricing/i.test(`${label} ${value}`))
    .map(([label, value]) => `${label}: ${value}.`)
    .join(' ');
}

function description(p: ContainerProduct, v: ProductVariant, multi: boolean): string {
  const body = FEED_DESCRIPTIONS[v.id] || FEED_DESCRIPTIONS[p.sku] || [withoutPrices(p.fullDescription), specText(p)].filter(Boolean).join(' ');
  return clip(multi && !FEED_DESCRIPTIONS[v.id] ? `${v.label}. ${body}` : body, 5000);
}

function title(p: ContainerProduct, v: ProductVariant, multi: boolean): string {
  if (!multi) return clip(FEED_TITLES[p.sku] || p.name, 150);
  return clip(p.sku.startsWith('AIM-UTE') ? `Ute Canopy – ${v.label}` : v.label, 150);
}

function images(p: ContainerProduct): string[] {
  const all = [FEED_MAIN_IMAGE[p.sku], p.image, ...(p.gallery || []).map((g) => g.src)].filter(Boolean);
  // One main image plus the ten extra images Google accepts.
  return [...new Set(all)].filter((src) => !IMAGES_NOT_FOR_FEED[src]).slice(0, 11).map(abs);
}

/** Tilt-tray delivery, the method the checkout selects by default. Same function as the checkout. */
function shipping(p: ContainerProduct, v: ProductVariant): FeedItem['shipping'] {
  const size = CURATED_YARD_STORE_INPUTS.find((s) => s.sku === p.sku)?.size || '20ft';
  return deliveryZones(deliverySizeFor([sizeForOption(size, v.label)])).map((z) => ({
    postalCode: z.from === z.to ? `${z.from}*` : `${z.from}*-${z.to}*`,
    price: z.tiltTrayFee,
  }));
}

const priceTier = (n: number) =>
  n < 1000 ? 'Under 1000' : n < 5000 ? '1000 to 4999' : n < 10000 ? '5000 to 9999' : '10000 and over';

export function getFeedItems(catalog: ContainerProduct[] = CONTAINER_PRODUCTS): FeedItem[] {
  // Hire units are rentals, which Shopping ads do not accept as products for sale.
  return catalog.filter((p) => !isHire(p) && !p.isQuoteOnly).flatMap((p) => {
    const variants = pricedVariants(p);
    const multi = variants.length > 1;
    const listed = variants.filter((v) => !VARIANTS_WITHOUT_PHOTO[v.id]);
    const option = VARIANT_OPTION[p.sku];
    const size = p.sizeFt ? `${p.sizeFt}ft` : undefined;
    const grade = isRefurbished(p) ? 'Refurbished' : /one-trip/i.test(p.name) ? 'One-Trip' : 'New';
    return listed.map((v): FeedItem => {
      const value = option?.match.exec(v.label)?.[0];
      return {
        id: feedItemId(p.sku, v.id, multi),
        title: title(p, v, multi),
        description: description(p, v, multi),
        link: abs(variantPath(p, v)),
        images: images(p),
        price: v.priceAud,
        availability: v.inStock ? 'in_stock' : 'out_of_stock',
        condition: isRefurbished(p) ? 'refurbished' : 'new',
        googleCategory: GOOGLE_CATEGORY[p.sku] || GOOGLE_CATEGORY_DEFAULT,
        productType: FEED_PRODUCT_TYPE[p.sku] || [
          p.categoryId === 'new-containers' ? 'Shipping Containers' : p.categoryLabel,
          p.categoryId === 'new-containers' && size ? `${size} Shipping Containers` : withoutPrices(p.subcategoryLabel),
          p.categoryId === 'new-containers' ? (grade === 'One-Trip' ? 'New One-Trip' : grade) : '',
        ]
          .filter(Boolean)
          .join(' > '),
        ...(listed.length > 1 && value
          ? { group: { id: p.sku, title: clip(withoutPrices(p.name), 150), option: option.name, value } }
          : {}),
        shipping: shipping(p, v),
        labels: [size || /\b(20|40)ft\b/.exec(v.label)?.[0] || 'Other', grade, priceTier(v.priceAud)],
      };
    });
  });
}

const xml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export function buildMerchantFeed(catalog?: ContainerProduct[]): string {
  const tag = (name: string, value: string | number) => `      <g:${name}>${xml(String(value))}</g:${name}>`;
  const items = getFeedItems(catalog).map((i) =>
    [
      '    <item>',
      tag('id', i.id),
      tag('title', i.title),
      tag('description', i.description),
      tag('link', i.link),
      tag('image_link', i.images[0]),
      ...i.images.slice(1).map((src) => tag('additional_image_link', src)),
      tag('price', aud(i.price)),
      tag('availability', i.availability),
      tag('condition', i.condition),
      tag('brand', SITE.name),
      // No manufacturer barcodes exist for these items. Never invent a GTIN.
      tag('identifier_exists', 'no'),
      tag('google_product_category', i.googleCategory),
      tag('product_type', i.productType),
      ...(i.group
        ? [
            tag('item_group_id', i.group.id),
            tag('item_group_title', i.group.title),
            tag('variant_option', `${i.group.option}:${i.group.value}`),
            tag('size', i.group.value),
          ]
        : []),
      ...i.shipping.map(
        (s) =>
          `      <g:shipping><g:country>${SITE.country}</g:country><g:postal_code>${s.postalCode}</g:postal_code><g:service>Tilt-tray delivery</g:service><g:price>${aud(s.price)}</g:price></g:shipping>`
      ),
      tag('min_handling_time', 1),
      tag('max_handling_time', 2),
      ...i.labels.map((label, n) => tag(`custom_label_${n}`, label)),
      '    </item>',
    ].join('\n')
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${xml(SITE.name)}</title>
    <link>${SITE.url}</link>
    <description>Shipping containers, transportable buildings and equipment for sale in Australia. Prices in AUD including GST.</description>
${items.join('\n')}
  </channel>
</rss>
`;
}
