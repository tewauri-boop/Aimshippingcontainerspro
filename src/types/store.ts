export type ContainerSize = '10ft' | '20ft' | '40ft' | '40ft High Cube' | '45ft';

export type ContainerCondition =
  | 'New / One-Trip'
  | 'Cargo Worthy (CW)'
  | 'Wind & Watertight (WWT)'
  | 'Modified / Refrigerated';

export type DeliveryMethod = 'Tilt-Tray Drop' | 'Side-Loader Drop' | 'Depot Pickup';

export type StorePaymentMethod = 'Bank Wire / Invoice';

export type PaymentStatus = 'Pending' | 'Awaiting Wire' | 'Paid' | 'Refunded';

export type OrderStatus =
  | 'Pending Payment'
  | 'Confirmed'
  | 'Scheduled for Dispatch'
  | 'Delivered'
  | 'Cancelled';

export type InquiryStatus = 'New' | 'Quoted' | 'Follow-Up' | 'Closed';

export const CONTAINER_SIZES: ContainerSize[] = [
  '10ft',
  '20ft',
  '40ft',
  '40ft High Cube',
  '45ft',
];

export const CONTAINER_CONDITIONS: ContainerCondition[] = [
  'New / One-Trip',
  'Cargo Worthy (CW)',
  'Wind & Watertight (WWT)',
  'Modified / Refrigerated',
];

export const STORE_DEPOTS: string[] = [
  'Melbourne (VIC)',
  'Brisbane (QLD)',
  'Sydney (NSW)',
  'Adelaide (SA)',
  'Perth (WA)',
];

export const ORDER_STATUS_STEPS: OrderStatus[] = [
  'Pending Payment',
  'Confirmed',
  'Scheduled for Dispatch',
  'Delivered',
];

export interface StoreProduct {
  id: string;
  sku: string;
  title: string;
  slug: string;
  size: ContainerSize;
  condition: ContainerCondition;
  price: number;
  sale_price?: number | null;
  stock_quantity: number;
  depot_location: string;
  external_dimensions: string;
  internal_dimensions: string;
  door_opening: string;
  tare_weight: string;
  payload_capacity: string;
  max_gross_weight: string;
  cubic_capacity: string;
  description: string;
  image_urls: string[];
  grading_checklist: string[];
  is_featured: boolean;
  is_archived: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type StoreProductInput = Omit<StoreProduct, 'id' | 'createdAt' | 'updatedAt'>;

export interface StoreOrderLineItem {
  product_id: string;
  sku: string;
  title: string;
  size: ContainerSize;
  condition: ContainerCondition;
  depot_location: string;
  image_url: string;
  unit_price: number;
  quantity: number;
}

export interface StoreOrder {
  id: string;
  order_number: string;
  tracking_key: string;
  ownerId: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  delivery_address: string;
  delivery_postcode: string;
  site_access_notes: string;
  delivery_method: DeliveryMethod;
  line_items: StoreOrderLineItem[];
  subtotal: number;
  delivery_fee: number;
  tax: number;
  total_amount: number;
  payment_method: StorePaymentMethod;
  payment_status: PaymentStatus;
  order_status: OrderStatus;
  delivery_date: string;
  tracking_notes: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface StoreOrderTracking {
  id: string;
  order_number: string;
  ownerId: string;
  order_status: OrderStatus;
  payment_status: PaymentStatus;
  delivery_method: DeliveryMethod;
  delivery_date: string;
  tracking_notes: string;
  depot_location: string;
  item_summaries: { title: string; sku: string; size: string; quantity: number; unit_price: number }[];
  subtotal: number;
  delivery_fee: number;
  tax: number;
  total_amount: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface StoreCustomer {
  id: string;
  ownerId: string;
  display_name: string;
  email: string;
  phone: string;
  company_name: string;
  default_address: string;
  default_postcode: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface StoreInquiry {
  id: string;
  ownerId: string;
  product_sku: string;
  product_title: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  company_name: string;
  quantity: number;
  delivery_postcode: string;
  modification_notes: string;
  status: InquiryStatus;
  admin_response: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface DeliveryEstimate {
  postcode: string;
  zoneLabel: string;
  nearestDepot: string;
  tiltTrayFee: number;
  sideLoaderFee: number;
  depotPickupFee: number;
  etaDays: string;
}
