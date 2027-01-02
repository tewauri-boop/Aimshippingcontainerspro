export type CategoryId =
  | 'new-containers'
  | 'container-homes'
  | 'container-hire'
  | 'forklift-attachments'
  | 'transportable-buildings';

export type CategorySlug =
  | 'new-shipping-containers'
  | '5ft-mini-containers'
  | '9ft-mini-containers'
  | '10ft-shipping-containers'
  | '12ft-mini-containers'
  | '20ft-shipping-containers'
  | '40ft-shipping-containers'
  | 'container-homes'
  | 'shipping-container-hire'
  | 'forklift-attachments-for-sale'
  | 'transportable-buildings-for-sale';

export type SubcategoryId =
  | '5ft-new'
  | '9ft-new'
  | '10ft-new'
  | '12ft-new'
  | '20ft-new'
  | '40ft-new'
  | 'container-homes-custom'
  | 'hire-units'
  | 'forklift-ramps-slippers'
  | 'forklift-jibs-spreaders'
  | 'forklift-cages-bins'
  | 'forklift-electric-forklifts'
  | 'transportable-offices-pods'
  | 'transportable-ablution-donga';

export type PaymentMethod = 'Bank Transfer' | 'PayID';

export type DepotLocation =
  | 'Melbourne (VIC)'
  | 'Brisbane (QLD)'
  | 'Sydney (NSW)'
  | 'Adelaide (SA)'
  | 'Perth (WA)';

export type PageRoute =
  | { name: 'home' }
  | {
      name: 'shop';
      categorySlug?: CategorySlug;
      category?: CategoryId;
      subcategory?: SubcategoryId;
    }
  | { name: 'product'; slug: string; variant?: string }
  | { name: 'cart' }
  | { name: 'checkout' }
  | { name: 'account' }
  | { name: 'admin' }
  | { name: 'wholesale' }
  | { name: 'finance' }
  | { name: 'about' }
  | { name: 'blog'; slug?: string }
  | { name: 'faq' }
  | { name: 'reviews' }
  | { name: 'shipping' }
  | { name: 'refund' }
  | { name: 'privacy' }
  | { name: 'contact' }
  | { name: 'search' }
  | { name: 'landing'; slug: string };

export interface CategorySeoMeta {
  slug: CategorySlug;
  path: `/${CategorySlug}`;
  label: string;
  priceSummary: string;
  image: string;
  imageAlt: string;
  quoteBased?: boolean;
}

export interface ProductSpecs {
  externalDimensions: string;
  internalDimensions: string;
  doorOpening: string;
  tareWeight: string;
  maxPayload: string;
  cubicCapacity: string;
  flooring: string;
  steelGrade: string;
  lockBox: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  condition:
    | 'New One-Trip'
    | 'Container Home'
    | 'Container Hire'
    | 'Forklift Attachment'
    | 'Transportable Building';
  priceAud: number;
  isQuoteOnly?: boolean;
  priceSuffix?: string;
  inStock: boolean;
}

export interface ProductSpecOverride {
  label: string;
  value: string;
}

export interface ContainerProduct {
  id: string;
  slug: string;
  name: string;
  sku: string;
  categoryId: CategoryId;
  categoryLabel: string;
  categorySlugs: CategorySlug[];
  subcategoryId: SubcategoryId;
  subcategoryLabel: string;
  priceAud: number;
  priceDisplayOverride?: string;
  priceLabelOverride?: string;
  priceUnitSuffix?: string;
  isQuoteOnly?: boolean;
  sizeFt?: 5 | 9 | 10 | 12 | 20 | 40;
  tag?: string;
  featured: boolean;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  gallery?: { src: string; alt: string }[];
  depots: DepotLocation[];
  variants: ProductVariant[];
  specs: ProductSpecs;
  specOverrides?: ProductSpecOverride[];
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  sku: string;
  image: string;
  variantId: string;
  variantLabel: string;
  depot: DepotLocation;
  unitPriceAud: number;
  quantity: number;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliverySuburb: string;
  deliveryPostcode: string;
  paymentMethod: PaymentMethod;
  channel: 'Order Form' | 'WhatsApp Checkout';
  status: 'Quote Received' | 'Invoice Issued' | 'Depot Inspection' | 'In Transit' | 'Delivered';
  items: CartItem[];
  subtotalAud: number;
  notes?: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  publishedDate: string;
  readTime: string;
  excerpt: string;
  sections: { heading: string; body: string }[];
}

export interface FaqItem {
  id: string;
  topic: 'Purchasing & Grading' | 'Delivery & Site Access' | 'Payments & Invoicing' | 'Wholesale & Custom';
  question: string;
  answer: string;
}
