import { BUSINESS_INFO, INITIAL_TRACKING_ORDERS } from '../data/catalog';
import { CartItem, DepotLocation, OrderRecord, PaymentMethod } from '../types';

const CART_STORAGE_KEY = 'aim_containers_cart_v1';
const ORDERS_STORAGE_KEY = 'aim_containers_orders_v2';
const LEGACY_ORDERS_STORAGE_KEY = 'aim_containers_orders_v1';
const LEGACY_SEED_ORDER_NUMBERS = new Set(['AIM-2025-1042', 'AIM-2025-1088']);

export function formatAud(amount: number): string {
  const hasCents = Math.abs(amount % 1) > 0.001;
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0,
  }).format(amount);
}

export function loadCartFromStorage(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCartToStorage(items: CartItem[]): void {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadOrdersFromStorage(): OrderRecord[] {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }

    // One-time migration: keep any user-created orders from v1 while upgrading seed orders to 2026 Delivered records
    const legacyRaw = localStorage.getItem(LEGACY_ORDERS_STORAGE_KEY);
    let customLegacyOrders: OrderRecord[] = [];
    if (legacyRaw) {
      const legacyParsed = JSON.parse(legacyRaw);
      if (Array.isArray(legacyParsed)) {
        customLegacyOrders = legacyParsed.filter(
          (ord): ord is OrderRecord =>
            ord &&
            typeof ord.orderNumber === 'string' &&
            !LEGACY_SEED_ORDER_NUMBERS.has(ord.orderNumber)
        );
      }
    }

    const merged = [...customLegacyOrders, ...INITIAL_TRACKING_ORDERS];
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(merged));
    return merged;
  } catch {
    return INITIAL_TRACKING_ORDERS;
  }
}

export function saveOrderToStorage(order: OrderRecord): OrderRecord[] {
  const existing = loadOrdersFromStorage();
  const updated = [order, ...existing.filter((o) => o.orderNumber !== order.orderNumber)];
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
  return updated;
}

export function generateOrderNumber(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `AIM-2026-${rand}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString().replace(/\+/g, '%20');
  return `mailto:${BUSINESS_INFO.email}${query ? `?${query}` : ''}`;
}

export function buildOrderWhatsAppMessage(params: {
  orderNumber: string;
  items: CartItem[];
  subtotalAud: number;
  customerName: string;
  customerPhone: string;
  deliverySuburb: string;
  deliveryPostcode: string;
  paymentMethod: PaymentMethod;
  notes?: string;
}): string {
  const lines = [
    `Hello AIMSHIPPINGCONTAINERSPRO,`,
    `New Order / Quote Request: ${params.orderNumber}`,
    ``,
    `Items:`,
    ...params.items.map(
      (item) =>
        `- ${item.quantity}x ${item.name} (${item.variantLabel}) | Depot: ${item.depot} | ${formatAud(
          item.unitPriceAud * item.quantity
        )}`
    ),
    ``,
    `Subtotal (AUD, Inc. GST / Excl. Delivery): ${formatAud(params.subtotalAud)}`,
    `Preferred Payment: ${params.paymentMethod}`,
    `Delivery Location: ${params.deliverySuburb} ${params.deliveryPostcode}`,
    `Customer: ${params.customerName} (${params.customerPhone})`,
  ];
  if (params.notes?.trim()) {
    lines.push(`Notes: ${params.notes.trim()}`);
  }
  return lines.join('\n');
}

export function buildQuickProductWhatsAppMessage(params: {
  productName: string;
  variantLabel: string;
  depot: DepotLocation;
  priceAud: number;
}): string {
  return [
    `Hello AIMSHIPPINGCONTAINERSPRO,`,
    `I would like a delivery quote for:`,
    `- Unit: ${params.productName} (${params.variantLabel})`,
    `- Preferred Depot: ${params.depot}`,
    `- Listed Price: ${formatAud(params.priceAud)} AUD`,
    `Please advise delivery cost to my postcode.`,
  ].join('\n');
}

export interface FormSubmitPayload {
  subject: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  metadata?: Record<string, string>;
}

export async function submitToWeb3Forms(
  payload: FormSubmitPayload
): Promise<{ deliveredLive: boolean; mode: 'web3forms' | 'local-recorded' }> {
  const key = BUSINESS_INFO.web3formsKey;
  if (!key || key === 'pending') {
    return { deliveredLive: false, mode: 'local-recorded' };
  }
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: key,
        subject: payload.subject,
        from_name: payload.name,
        email: payload.email,
        phone: payload.phone || '',
        message: payload.message,
        ...payload.metadata,
      }),
    });
    const data = await res.json();
    if (data && data.success) {
      return { deliveredLive: true, mode: 'web3forms' };
    }
    return { deliveredLive: false, mode: 'local-recorded' };
  } catch {
    return { deliveredLive: false, mode: 'local-recorded' };
  }
}
