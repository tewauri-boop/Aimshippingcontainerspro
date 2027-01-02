import { CONTAINER_PRODUCTS } from '../data/catalog';
import { ContainerProduct } from '../types';
import { ContainerCondition, ContainerSize, StoreProduct, StoreProductInput } from '../types/store';

function inferStoreSize(product: ContainerProduct): ContainerSize {
  const hay = `${product.id} ${product.slug} ${product.name}`.toLowerCase();
  if (hay.includes('45ft')) return '45ft';
  if (hay.includes('40ft') && (hay.includes('high cube') || hay.includes('hc'))) {
    return '40ft High Cube';
  }
  if (hay.includes('40ft')) return '40ft';
  if (
    hay.includes('20ft') ||
    hay.includes('20-foot') ||
    hay.includes('donga') ||
    hay.includes('container-home') ||
    hay.includes('folding') ||
    hay.includes('glass-pod')
  ) {
    return '20ft';
  }
  return '10ft';
}

function inferStoreCondition(product: ContainerProduct): ContainerCondition {
  const hay = `${product.id} ${product.slug} ${product.name} ${product.shortDescription}`.toLowerCase();
  if (
    hay.includes('reefer') ||
    hay.includes('refrigerated') ||
    hay.includes('pool') ||
    hay.includes('refurb') ||
    hay.includes('observation') ||
    hay.includes('trailer') ||
    hay.includes('office') ||
    hay.includes('toilet') ||
    hay.includes('ablution') ||
    hay.includes('donga') ||
    hay.includes('pod') ||
    hay.includes('home')
  ) {
    return 'Modified / Refrigerated';
  }
  if (product.categoryId === 'container-hire') {
    return 'Wind & Watertight (WWT)';
  }
  return 'New / One-Trip';
}

function uniqueImageUrls(product: ContainerProduct): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  const push = (url?: string) => {
    const clean = (url || '').trim();
    if (clean && !seen.has(clean)) {
      seen.add(clean);
      out.push(clean);
    }
  };
  push(product.image);
  if (product.gallery) {
    for (const item of product.gallery) {
      push(item.src);
    }
  }
  return out.length > 0 ? out : ['/src/assets/images/container_20ft_studio_1796595527093.jpg'];
}

function buildGradingChecklist(product: ContainerProduct): string[] {
  const points: string[] = [];
  if (product.specs.steelGrade) points.push(product.specs.steelGrade.slice(0, 180));
  if (product.specs.flooring) points.push(product.specs.flooring.slice(0, 180));
  if (product.specs.lockBox) points.push(product.specs.lockBox.slice(0, 180));
  points.push('Pre-dispatch inspection verified across Australian depots');
  points.push('Official GST tax invoice issued with every order');
  return points.slice(0, 10);
}

export function containerProductToStoreInput(product: ContainerProduct): StoreProductInput {
  const allImgs = uniqueImageUrls(product);
  const fullDesc = (product.fullDescription || product.shortDescription || product.name).slice(0, 3900);
  return {
    sku: product.sku.trim().toUpperCase().slice(0, 64),
    title: product.name.trim().slice(0, 160),
    slug: product.slug.trim().toLowerCase().slice(0, 180),
    size: inferStoreSize(product),
    condition: inferStoreCondition(product),
    price: Number(product.priceAud),
    sale_price: null,
    stock_quantity: product.variants.some((v) => v.inStock) ? 10 : 0,
    depot_location: product.depots[0] || 'Melbourne (VIC)',
    external_dimensions: (product.specs.externalDimensions || 'See technical specifications').slice(0, 160),
    internal_dimensions: (product.specs.internalDimensions || 'See technical specifications').slice(0, 160),
    door_opening: (product.specs.doorOpening || 'See technical specifications').slice(0, 160),
    tare_weight: (product.specs.tareWeight || 'See specs').slice(0, 80),
    payload_capacity: (product.specs.maxPayload || 'See specs').slice(0, 80),
    max_gross_weight: (product.specs.maxPayload || 'See specs').slice(0, 80),
    cubic_capacity: (product.specs.cubicCapacity || 'See specs').slice(0, 80),
    description: fullDesc,
    image_urls: allImgs.slice(0, 10),
    grading_checklist: buildGradingChecklist(product),
    is_featured: Boolean(product.featured),
    is_archived: false,
  };
}

export const CURATED_YARD_STORE_INPUTS: StoreProductInput[] = CONTAINER_PRODUCTS.map(
  containerProductToStoreInput
);

export const CURATED_YARD_STORE_PRODUCTS: StoreProduct[] = CURATED_YARD_STORE_INPUTS.map(
  (input) => ({
    ...input,
    id: input.sku.toLowerCase().replace(/[^a-z0-9_-]/g, '-'),
  })
);

const CURATED_BY_SLUG = new Map<string, ContainerProduct>();
const CURATED_BY_SKU = new Map<string, ContainerProduct>();

for (const cp of CONTAINER_PRODUCTS) {
  CURATED_BY_SLUG.set(cp.slug.toLowerCase(), cp);
  CURATED_BY_SKU.set(cp.sku.trim().toUpperCase(), cp);
}

export function getCuratedProductMeta(
  product: Pick<StoreProduct, 'slug' | 'sku'>
): ContainerProduct | undefined {
  return (
    CURATED_BY_SLUG.get((product.slug || '').toLowerCase()) ||
    CURATED_BY_SKU.get((product.sku || '').trim().toUpperCase())
  );
}

export function getProductFullGallery(product: StoreProduct): { src: string; alt: string }[] {
  const curated = getCuratedProductMeta(product);
  if (curated) {
    const seen = new Set<string>();
    const out: { src: string; alt: string }[] = [];
    const push = (src: string, alt: string) => {
      const clean = (src || '').trim();
      if (clean && !seen.has(clean)) {
        seen.add(clean);
        out.push({ src: clean, alt });
      }
    };
    push(curated.image, curated.imageAlt);
    if (curated.gallery) {
      for (const g of curated.gallery) {
        push(g.src, g.alt);
      }
    }
    if (out.length > 0) return out;
  }
  return product.image_urls.map((url, idx) => ({
    src: url,
    alt: `${product.title} view ${idx + 1}`,
  }));
}

export function mergeWithCuratedYardCatalog(liveProducts: StoreProduct[]): StoreProduct[] {
  const liveBySku = new Map<string, StoreProduct>();
  const liveBySlug = new Map<string, StoreProduct>();

  for (const lp of liveProducts) {
    liveBySku.set(lp.sku.trim().toUpperCase(), lp);
    liveBySlug.set(lp.slug.trim().toLowerCase(), lp);
  }

  const merged: StoreProduct[] = [];
  const usedLiveIds = new Set<string>();

  for (const curatedStore of CURATED_YARD_STORE_PRODUCTS) {
    const match =
      liveBySku.get(curatedStore.sku.trim().toUpperCase()) ||
      liveBySlug.get(curatedStore.slug.trim().toLowerCase());
    if (match) {
      usedLiveIds.add(match.id);
      merged.push(match);
    } else {
      merged.push(curatedStore);
    }
  }

  // Append any custom or extra products created in Firestore by an admin
  for (const lp of liveProducts) {
    if (!usedLiveIds.has(lp.id)) {
      merged.push(lp);
    }
  }

  return merged;
}
