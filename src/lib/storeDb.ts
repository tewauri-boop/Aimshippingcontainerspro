'use client';

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { SEED_PRODUCTS } from '../data/ecommerceSeed';
import {
  DeliveryEstimate,
  DeliveryMethod,
  InquiryStatus,
  OrderStatus,
  PaymentStatus,
  StoreCustomer,
  StoreInquiry,
  StoreOrder,
  StoreOrderLineItem,
  StoreOrderTracking,
  StorePaymentMethod,
  StoreProduct,
  StoreProductInput,
} from '../types/store';
import { db } from './firebase';
import { handleFirestoreError, OperationType } from './firestoreErrors';

const PRODUCTS_COL = 'products';
const ORDERS_COL = 'orders';
const TRACKING_COL = 'orderTracking';
const CUSTOMERS_COL = 'customers';
const INQUIRIES_COL = 'inquiries';
const META_COL = 'meta';

export function formatCurrencyAud(value: number): string {
  const hasCents = Math.abs(value % 1) > 0.001;
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0,
  }).format(value);
}

export function getEffectivePrice(product: Pick<StoreProduct, 'price' | 'sale_price'>): number {
  if (
    typeof product.sale_price === 'number' &&
    product.sale_price > 0 &&
    product.sale_price < product.price
  ) {
    return product.sale_price;
  }
  return product.price;
}

export function estimateDeliveryByPostcode(
  rawPostcode: string,
  containerSize: string = '20ft'
): DeliveryEstimate {
  const pc = rawPostcode.replace(/\D/g, '').slice(0, 4);
  const firstDigit = pc[0] || '';
  const isLarge = containerSize === '40ft' || containerSize === '40ft High Cube' || containerSize === '45ft';
  const sizeMultiplier = isLarge ? 1.35 : containerSize === '10ft' ? 0.85 : 1;

  let zoneLabel = 'Standard Australian Metro';
  let nearestDepot = 'Melbourne (VIC)';
  let baseTilt = 490;
  let baseSide = 650;
  let etaDays = '3–6 business days';

  if (firstDigit === '3' || firstDigit === '8') {
    nearestDepot = 'Melbourne (VIC)';
    zoneLabel = 'Victoria Metro / Regional';
    baseTilt = pc.startsWith('30') || pc.startsWith('31') ? 390 : 580;
    baseSide = pc.startsWith('30') || pc.startsWith('31') ? 540 : 760;
    etaDays = pc.startsWith('30') || pc.startsWith('31') ? '2–4 business days' : '4–7 business days';
  } else if (firstDigit === '4' || firstDigit === '9') {
    nearestDepot = 'Brisbane (QLD)';
    zoneLabel = 'Queensland Metro / Regional';
    baseTilt = pc.startsWith('40') || pc.startsWith('41') ? 410 : 690;
    baseSide = pc.startsWith('40') || pc.startsWith('41') ? 560 : 880;
    etaDays = pc.startsWith('40') || pc.startsWith('41') ? '2–4 business days' : '5–9 business days';
  } else if (firstDigit === '2' || firstDigit === '1') {
    nearestDepot = 'Sydney (NSW)';
    zoneLabel = 'NSW / ACT Metro & Regional';
    baseTilt = pc.startsWith('20') || pc.startsWith('21') || pc.startsWith('22') ? 430 : 660;
    baseSide = pc.startsWith('20') || pc.startsWith('21') || pc.startsWith('22') ? 590 : 850;
    etaDays = pc.startsWith('20') || pc.startsWith('21') ? '2–5 business days' : '4–8 business days';
  } else if (firstDigit === '5') {
    nearestDepot = 'Adelaide (SA)';
    zoneLabel = 'South Australia';
    baseTilt = pc.startsWith('50') || pc.startsWith('51') ? 420 : 710;
    baseSide = pc.startsWith('50') || pc.startsWith('51') ? 570 : 910;
    etaDays = pc.startsWith('50') || pc.startsWith('51') ? '2–5 business days' : '5–9 business days';
  } else if (firstDigit === '6') {
    nearestDepot = 'Perth (WA)';
    zoneLabel = 'Western Australia';
    baseTilt = pc.startsWith('60') || pc.startsWith('61') ? 440 : 820;
    baseSide = pc.startsWith('60') || pc.startsWith('61') ? 610 : 1040;
    etaDays = pc.startsWith('60') || pc.startsWith('61') ? '2–5 business days' : '6–12 business days';
  } else if (firstDigit === '7') {
    nearestDepot = 'Melbourne (VIC)';
    zoneLabel = 'Tasmania (Ferry Freight)';
    baseTilt = 1150;
    baseSide = 1380;
    etaDays = '7–12 business days';
  } else if (firstDigit === '0') {
    nearestDepot = 'Adelaide (SA)';
    zoneLabel = 'Northern Territory Linehaul';
    baseTilt = 1390;
    baseSide = 1650;
    etaDays = '8–14 business days';
  }

  return {
    postcode: pc || '3000',
    zoneLabel,
    nearestDepot,
    tiltTrayFee: Math.round((baseTilt * sizeMultiplier) / 10) * 10,
    sideLoaderFee: Math.round((baseSide * sizeMultiplier) / 10) * 10,
    depotPickupFee: 0,
    etaDays,
  };
}

export async function computeTrackingKey(orderNumber: string, email: string): Promise<string> {
  const normalized = `${orderNumber.trim().toUpperCase()}:${email.trim().toLowerCase()}`;
  const encoder = new TextEncoder();
  const data = encoder.encode(normalized);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function generateStoreOrderNumber(): string {
  const rand = Math.floor(10000 + Math.random() * 89999);
  return `AIM-${new Date().getFullYear()}-${rand}`;
}

export async function fetchProducts(includeArchived = false): Promise<StoreProduct[]> {
  try {
    const q = includeArchived
      ? query(collection(db, PRODUCTS_COL), limit(100))
      : query(collection(db, PRODUCTS_COL), where('is_archived', '==', false), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<StoreProduct, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, PRODUCTS_COL);
  }
}

export async function fetchProductByIdOrSlug(idOrSlug: string): Promise<StoreProduct | null> {
  try {
    const directRef = doc(db, PRODUCTS_COL, idOrSlug);
    const directSnap = await getDoc(directRef);
    if (directSnap.exists()) {
      return { id: directSnap.id, ...(directSnap.data() as Omit<StoreProduct, 'id'>) };
    }
    const slugQuery = query(collection(db, PRODUCTS_COL), where('slug', '==', idOrSlug), limit(1));
    const slugSnap = await getDocs(slugQuery);
    if (!slugSnap.empty) {
      const d = slugSnap.docs[0];
      return { id: d.id, ...(d.data() as Omit<StoreProduct, 'id'>) };
    }
    return null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `${PRODUCTS_COL}/${idOrSlug}`);
  }
}

export async function createProduct(input: StoreProductInput): Promise<string> {
  try {
    const cleanSlug =
      input.slug
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, '-')
        .replace(/^-|-$/g, '') || `container-${Date.now()}`;
    const docRef = await addDoc(collection(db, PRODUCTS_COL), {
      sku: input.sku.trim().toUpperCase().slice(0, 64),
      title: input.title.trim().slice(0, 160),
      slug: cleanSlug.slice(0, 180),
      size: input.size,
      condition: input.condition,
      price: Math.max(0, Number(input.price) || 0),
      sale_price:
        typeof input.sale_price === 'number' && input.sale_price > 0
          ? Number(input.sale_price)
          : null,
      stock_quantity: Math.max(0, Math.round(Number(input.stock_quantity) || 0)),
      depot_location: input.depot_location.trim().slice(0, 120),
      external_dimensions: input.external_dimensions.trim().slice(0, 160),
      internal_dimensions: input.internal_dimensions.trim().slice(0, 160),
      door_opening: input.door_opening.trim().slice(0, 160),
      tare_weight: input.tare_weight.trim().slice(0, 80),
      payload_capacity: input.payload_capacity.trim().slice(0, 80),
      max_gross_weight: input.max_gross_weight.trim().slice(0, 80),
      cubic_capacity: input.cubic_capacity.trim().slice(0, 80),
      description: input.description.trim().slice(0, 4000),
      image_urls: input.image_urls.filter(Boolean).slice(0, 10),
      grading_checklist: input.grading_checklist.filter(Boolean).slice(0, 20),
      is_featured: Boolean(input.is_featured),
      is_archived: Boolean(input.is_archived),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, PRODUCTS_COL);
  }
}

export async function updateProduct(
  productId: string,
  patch: Partial<StoreProductInput>
): Promise<void> {
  try {
    const ref = doc(db, PRODUCTS_COL, productId);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      throw new Error('Product not found');
    }
    const current = snap.data() as Omit<StoreProduct, 'id'>;
    const merged: Record<string, unknown> = {
      sku: (patch.sku ?? current.sku).trim().toUpperCase().slice(0, 64),
      title: (patch.title ?? current.title).trim().slice(0, 160),
      slug: (patch.slug ?? current.slug).trim().toLowerCase().slice(0, 180),
      size: patch.size ?? current.size,
      condition: patch.condition ?? current.condition,
      price: Math.max(0, Number(patch.price ?? current.price) || 0),
      sale_price:
        patch.sale_price === undefined
          ? (current.sale_price ?? null)
          : typeof patch.sale_price === 'number' && patch.sale_price > 0
            ? Number(patch.sale_price)
            : null,
      stock_quantity: Math.max(0, Math.round(Number(patch.stock_quantity ?? current.stock_quantity) || 0)),
      depot_location: (patch.depot_location ?? current.depot_location).trim().slice(0, 120),
      external_dimensions: (patch.external_dimensions ?? current.external_dimensions).trim().slice(0, 160),
      internal_dimensions: (patch.internal_dimensions ?? current.internal_dimensions).trim().slice(0, 160),
      door_opening: (patch.door_opening ?? current.door_opening).trim().slice(0, 160),
      tare_weight: (patch.tare_weight ?? current.tare_weight).trim().slice(0, 80),
      payload_capacity: (patch.payload_capacity ?? current.payload_capacity).trim().slice(0, 80),
      max_gross_weight: (patch.max_gross_weight ?? current.max_gross_weight).trim().slice(0, 80),
      cubic_capacity: (patch.cubic_capacity ?? current.cubic_capacity).trim().slice(0, 80),
      description: (patch.description ?? current.description).trim().slice(0, 4000),
      image_urls: (patch.image_urls ?? current.image_urls).filter(Boolean).slice(0, 10),
      grading_checklist: (patch.grading_checklist ?? current.grading_checklist).filter(Boolean).slice(0, 20),
      is_featured: Boolean(patch.is_featured ?? current.is_featured),
      is_archived: Boolean(patch.is_archived ?? current.is_archived),
      createdAt: current.createdAt,
      updatedAt: serverTimestamp(),
    };
    await updateDoc(ref, merged);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `${PRODUCTS_COL}/${productId}`);
  }
}

export async function deleteProduct(productId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, PRODUCTS_COL, productId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${PRODUCTS_COL}/${productId}`);
  }
}

export async function isCatalogSeeded(): Promise<boolean> {
  try {
    const sentinel = await getDoc(doc(db, META_COL, 'seed'));
    return sentinel.exists() && Boolean(sentinel.data()?.seeded);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `${META_COL}/seed`);
  }
}

export async function seedCatalogOnce(adminUid: string): Promise<{ seededCount: number; alreadySeeded: boolean }> {
  try {
    const sentinelRef = doc(db, META_COL, 'seed');
    const sentinelSnap = await getDoc(sentinelRef);
    if (sentinelSnap.exists() && sentinelSnap.data()?.seeded === true) {
      return { seededCount: 0, alreadySeeded: true };
    }

    const batch = writeBatch(db);
    for (const item of SEED_PRODUCTS) {
      const id = item.sku.toLowerCase().replace(/[^a-z0-9_-]/g, '-');
      const ref = doc(db, PRODUCTS_COL, id);
      batch.set(ref, {
        ...item,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    batch.set(sentinelRef, {
      seeded: true,
      count: SEED_PRODUCTS.length,
      seededAt: serverTimestamp(),
      seededBy: adminUid,
    });
    await batch.commit();
    return { seededCount: SEED_PRODUCTS.length, alreadySeeded: false };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, PRODUCTS_COL);
  }
}

export async function syncCuratedYardCatalog(
  adminUid: string
): Promise<{ addedCount: number; existingCount: number }> {
  try {
    const snap = await getDocs(query(collection(db, PRODUCTS_COL), limit(200)));
    const existingSkus = new Set<string>();
    const existingSlugs = new Set<string>();
    for (const d of snap.docs) {
      const data = d.data() as Partial<StoreProduct>;
      if (data.sku) existingSkus.add(String(data.sku).trim().toUpperCase());
      if (data.slug) existingSlugs.add(String(data.slug).trim().toLowerCase());
    }

    const missing = SEED_PRODUCTS.filter(
      (item) =>
        !existingSkus.has(item.sku.trim().toUpperCase()) &&
        !existingSlugs.has(item.slug.trim().toLowerCase())
    );

    if (missing.length > 0) {
      const batch = writeBatch(db);
      for (const item of missing) {
        const id = item.sku.toLowerCase().replace(/[^a-z0-9_-]/g, '-');
        batch.set(doc(db, PRODUCTS_COL, id), {
          ...item,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      batch.set(doc(db, META_COL, 'seed'), {
        seeded: true,
        count: snap.docs.length + missing.length,
        seededAt: serverTimestamp(),
        seededBy: adminUid,
      });
      await batch.commit();
    }

    return { addedCount: missing.length, existingCount: snap.docs.length };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, PRODUCTS_COL);
  }
}

export async function createCustomerOrder(params: {
  order_number?: string;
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
}): Promise<{ orderId: string; orderNumber: string; trackingKey: string }> {
  const orderNumber = params.order_number || generateStoreOrderNumber();
  const trackingKey = await computeTrackingKey(orderNumber, params.customer_email);
  const paymentStatus: PaymentStatus = 'Awaiting Wire';

  const orderId = `ord-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const primaryDepot = params.line_items[0]?.depot_location || 'Melbourne (VIC)';

  try {
    const batch = writeBatch(db);
    const orderRef = doc(db, ORDERS_COL, orderId);
    const trackingRef = doc(db, TRACKING_COL, trackingKey);

    batch.set(orderRef, {
      order_number: orderNumber,
      tracking_key: trackingKey,
      ownerId: params.ownerId,
      customer_name: params.customer_name.trim().slice(0, 120),
      customer_email: params.customer_email.trim().toLowerCase().slice(0, 160),
      customer_phone: params.customer_phone.trim().slice(0, 40),
      delivery_address: params.delivery_address.trim().slice(0, 300),
      delivery_postcode: params.delivery_postcode.trim().slice(0, 16),
      site_access_notes: params.site_access_notes.trim().slice(0, 1000),
      delivery_method: params.delivery_method,
      line_items: params.line_items.slice(0, 25),
      subtotal: Number(params.subtotal.toFixed(2)),
      delivery_fee: Number(params.delivery_fee.toFixed(2)),
      tax: Number(params.tax.toFixed(2)),
      total_amount: Number(params.total_amount.toFixed(2)),
      payment_method: params.payment_method,
      payment_status: paymentStatus,
      order_status: 'Pending Payment' as OrderStatus,
      delivery_date: '',
      tracking_notes: 'Order received. Our dispatch team is confirming depot allocation and payment instructions.',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    batch.set(trackingRef, {
      order_number: orderNumber,
      ownerId: params.ownerId,
      order_status: 'Pending Payment' as OrderStatus,
      payment_status: paymentStatus,
      delivery_method: params.delivery_method,
      delivery_date: '',
      tracking_notes: 'Order received. Our dispatch team is confirming depot allocation and payment instructions.',
      depot_location: primaryDepot,
      item_summaries: params.line_items.slice(0, 25).map((item) => ({
        title: item.title,
        sku: item.sku,
        size: item.size,
        quantity: item.quantity,
        unit_price: item.unit_price,
      })),
      subtotal: Number(params.subtotal.toFixed(2)),
      delivery_fee: Number(params.delivery_fee.toFixed(2)),
      tax: Number(params.tax.toFixed(2)),
      total_amount: Number(params.total_amount.toFixed(2)),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    // Save/upsert customer profile
    const customerRef = doc(db, CUSTOMERS_COL, params.ownerId);
    const existingCustomer = await getDoc(customerRef);
    if (!existingCustomer.exists()) {
      batch.set(customerRef, {
        ownerId: params.ownerId,
        display_name: params.customer_name.trim().slice(0, 120),
        email: params.customer_email.trim().toLowerCase().slice(0, 160),
        phone: params.customer_phone.trim().slice(0, 40),
        company_name: '',
        default_address: params.delivery_address.trim().slice(0, 300),
        default_postcode: params.delivery_postcode.trim().slice(0, 16),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      const prev = existingCustomer.data();
      batch.update(customerRef, {
        ownerId: prev.ownerId,
        display_name: params.customer_name.trim().slice(0, 120),
        email: params.customer_email.trim().toLowerCase().slice(0, 160),
        phone: params.customer_phone.trim().slice(0, 40),
        company_name: String(prev.company_name || ''),
        default_address: params.delivery_address.trim().slice(0, 300),
        default_postcode: params.delivery_postcode.trim().slice(0, 16),
        createdAt: prev.createdAt,
        updatedAt: serverTimestamp(),
      });
    }

    await batch.commit();
    return { orderId, orderNumber, trackingKey };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, ORDERS_COL);
  }
}

export async function lookupOrderTracking(
  orderNumber: string,
  email: string
): Promise<StoreOrderTracking | null> {
  const key = await computeTrackingKey(orderNumber, email);
  try {
    const snap = await getDoc(doc(db, TRACKING_COL, key));
    if (!snap.exists()) return null;
    return { id: snap.id, ...(snap.data() as Omit<StoreOrderTracking, 'id'>) };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `${TRACKING_COL}/${key}`);
  }
}

export async function fetchCustomerOrders(ownerId: string): Promise<StoreOrder[]> {
  try {
    const q = query(
      collection(db, ORDERS_COL),
      where('ownerId', '==', ownerId),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<StoreOrder, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, ORDERS_COL);
  }
}

export async function fetchAllOrders(): Promise<StoreOrder[]> {
  try {
    const q = query(collection(db, ORDERS_COL), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<StoreOrder, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, ORDERS_COL);
  }
}

export async function adminUpdateOrder(
  order: StoreOrder,
  patch: {
    order_status: OrderStatus;
    payment_status: PaymentStatus;
    delivery_date: string;
    tracking_notes: string;
  }
): Promise<void> {
  try {
    const batch = writeBatch(db);
    const orderRef = doc(db, ORDERS_COL, order.id);
    const trackingRef = doc(db, TRACKING_COL, order.tracking_key);

    batch.update(orderRef, {
      order_number: order.order_number,
      tracking_key: order.tracking_key,
      ownerId: order.ownerId,
      customer_name: order.customer_name,
      customer_email: order.customer_email,
      customer_phone: order.customer_phone,
      delivery_address: order.delivery_address,
      delivery_postcode: order.delivery_postcode,
      site_access_notes: order.site_access_notes,
      delivery_method: order.delivery_method,
      line_items: order.line_items,
      subtotal: order.subtotal,
      delivery_fee: order.delivery_fee,
      tax: order.tax,
      total_amount: order.total_amount,
      payment_method: order.payment_method,
      payment_status: patch.payment_status,
      order_status: patch.order_status,
      delivery_date: patch.delivery_date.trim().slice(0, 40),
      tracking_notes: patch.tracking_notes.trim().slice(0, 1000),
      createdAt: order.createdAt,
      updatedAt: serverTimestamp(),
    });

    const trackingSnap = await getDoc(trackingRef);
    if (trackingSnap.exists()) {
      const prevTrack = trackingSnap.data();
      batch.update(trackingRef, {
        order_number: prevTrack.order_number,
        ownerId: prevTrack.ownerId,
        order_status: patch.order_status,
        payment_status: patch.payment_status,
        delivery_method: prevTrack.delivery_method,
        delivery_date: patch.delivery_date.trim().slice(0, 40),
        tracking_notes: patch.tracking_notes.trim().slice(0, 1000),
        depot_location: prevTrack.depot_location,
        item_summaries: prevTrack.item_summaries,
        subtotal: prevTrack.subtotal,
        delivery_fee: prevTrack.delivery_fee,
        tax: prevTrack.tax,
        total_amount: prevTrack.total_amount,
        createdAt: prevTrack.createdAt,
        updatedAt: serverTimestamp(),
      });
    }

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `${ORDERS_COL}/${order.id}`);
  }
}

export async function fetchAllCustomers(): Promise<StoreCustomer[]> {
  try {
    const q = query(collection(db, CUSTOMERS_COL), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<StoreCustomer, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, CUSTOMERS_COL);
  }
}

export async function fetchCustomerProfile(userId: string): Promise<StoreCustomer | null> {
  try {
    const snap = await getDoc(doc(db, CUSTOMERS_COL, userId));
    if (!snap.exists()) return null;
    return { id: snap.id, ...(snap.data() as Omit<StoreCustomer, 'id'>) };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `${CUSTOMERS_COL}/${userId}`);
  }
}

export async function saveCustomerProfile(
  userId: string,
  profile: Omit<StoreCustomer, 'id' | 'ownerId' | 'createdAt' | 'updatedAt'>
): Promise<void> {
  try {
    const ref = doc(db, CUSTOMERS_COL, userId);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        ownerId: userId,
        display_name: profile.display_name.trim().slice(0, 120),
        email: profile.email.trim().toLowerCase().slice(0, 160),
        phone: profile.phone.trim().slice(0, 40),
        company_name: profile.company_name.trim().slice(0, 140),
        default_address: profile.default_address.trim().slice(0, 300),
        default_postcode: profile.default_postcode.trim().slice(0, 16),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      const prev = snap.data();
      await updateDoc(ref, {
        ownerId: prev.ownerId,
        display_name: profile.display_name.trim().slice(0, 120),
        email: profile.email.trim().toLowerCase().slice(0, 160),
        phone: profile.phone.trim().slice(0, 40),
        company_name: profile.company_name.trim().slice(0, 140),
        default_address: profile.default_address.trim().slice(0, 300),
        default_postcode: profile.default_postcode.trim().slice(0, 16),
        createdAt: prev.createdAt,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${CUSTOMERS_COL}/${userId}`);
  }
}

export async function createInquiry(params: {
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
}): Promise<string> {
  try {
    const docRef = await addDoc(collection(db, INQUIRIES_COL), {
      ownerId: params.ownerId,
      product_sku: params.product_sku.trim().slice(0, 64),
      product_title: params.product_title.trim().slice(0, 160),
      customer_name: params.customer_name.trim().slice(0, 120),
      customer_email: params.customer_email.trim().toLowerCase().slice(0, 160),
      customer_phone: params.customer_phone.trim().slice(0, 40),
      company_name: params.company_name.trim().slice(0, 140),
      quantity: Math.min(500, Math.max(1, Math.round(Number(params.quantity) || 1))),
      delivery_postcode: params.delivery_postcode.trim().slice(0, 16),
      modification_notes: params.modification_notes.trim().slice(0, 2000),
      status: 'New' as InquiryStatus,
      admin_response: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, INQUIRIES_COL);
  }
}

export async function fetchAllInquiries(): Promise<StoreInquiry[]> {
  try {
    const q = query(collection(db, INQUIRIES_COL), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<StoreInquiry, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, INQUIRIES_COL);
  }
}

export async function fetchCustomerInquiries(ownerId: string): Promise<StoreInquiry[]> {
  try {
    const q = query(collection(db, INQUIRIES_COL), where('ownerId', '==', ownerId), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<StoreInquiry, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, INQUIRIES_COL);
  }
}

export async function adminUpdateInquiry(
  inquiry: StoreInquiry,
  status: InquiryStatus,
  adminResponse: string
): Promise<void> {
  try {
    await updateDoc(doc(db, INQUIRIES_COL, inquiry.id), {
      ownerId: inquiry.ownerId,
      product_sku: inquiry.product_sku,
      product_title: inquiry.product_title,
      customer_name: inquiry.customer_name,
      customer_email: inquiry.customer_email,
      customer_phone: inquiry.customer_phone,
      company_name: inquiry.company_name,
      quantity: inquiry.quantity,
      delivery_postcode: inquiry.delivery_postcode,
      modification_notes: inquiry.modification_notes,
      status,
      admin_response: adminResponse.trim().slice(0, 2000),
      createdAt: inquiry.createdAt,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `${INQUIRIES_COL}/${inquiry.id}`);
  }
}

export function exportOrdersToCsv(orders: StoreOrder[]): void {
  const escapeCsv = (val: unknown) => {
    const str = String(val ?? '');
    if (/[",\n]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const headers = [
    'Order Number',
    'Customer Name',
    'Email',
    'Phone',
    'Address',
    'Postcode',
    'Delivery Method',
    'Items',
    'Subtotal AUD',
    'Delivery Fee AUD',
    'GST AUD',
    'Total AUD',
    'Payment Method',
    'Payment Status',
    'Order Status',
    'Delivery Date',
    'Site Access Notes',
    'Tracking Notes',
  ];
  const rows = orders.map((ord) => [
    ord.order_number,
    ord.customer_name,
    ord.customer_email,
    ord.customer_phone,
    ord.delivery_address,
    ord.delivery_postcode,
    ord.delivery_method,
    ord.line_items.map((i) => `${i.quantity}x ${i.sku}`).join(' | '),
    ord.subtotal,
    ord.delivery_fee,
    ord.tax,
    ord.total_amount,
    ord.payment_method,
    ord.payment_status,
    ord.order_status,
    ord.delivery_date,
    ord.site_access_notes,
    ord.tracking_notes,
  ]);
  const csv = [headers, ...rows].map((row) => row.map(escapeCsv).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `aim-orders-${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
