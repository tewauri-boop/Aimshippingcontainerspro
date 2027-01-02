import firebaseConfig from '../../firebase-applet-config.json';
import type { ContainerProduct } from '../types';
import type { StoreProduct } from '../types/store';
import { applyLiveProducts } from './catalogBridge';

/**
 * Server-side copy of the products saved in the Admin Dashboard, so the HTML, schema, APIs and Merchant feed
 * show the same prices and stock as the browser. Refreshed at most every five minutes.
 */
type FirestoreValue = {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  booleanValue?: boolean;
  arrayValue?: { values?: FirestoreValue[] };
};

const decode = (v: FirestoreValue): unknown => {
  if (v.stringValue !== undefined) return v.stringValue;
  if (v.integerValue !== undefined) return Number(v.integerValue);
  if (v.doubleValue !== undefined) return v.doubleValue;
  if (v.booleanValue !== undefined) return v.booleanValue;
  if (v.arrayValue) return (v.arrayValue.values || []).map(decode);
  return null;
};

/** Throws when the database cannot be read, so the caller can decide what to show. */
export async function fetchLiveProducts(): Promise<StoreProduct[]> {
  const emulator = process.env.FIRESTORE_EMULATOR_HOST;
  const host = emulator ? `http://${emulator}` : 'https://firestore.googleapis.com';
  const res = await fetch(
    `${host}/v1/projects/${firebaseConfig.projectId}/databases/${firebaseConfig.firestoreDatabaseId}/documents:runQuery?key=${firebaseConfig.apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // The same query the browser runs in fetchProducts().
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: 'products' }],
          where: { fieldFilter: { field: { fieldPath: 'is_archived' }, op: 'EQUAL', value: { booleanValue: false } } },
          limit: 100,
        },
      }),
      signal: AbortSignal.timeout(4000),
      next: { revalidate: 300 },
    }
  );
  if (!res.ok) throw new Error(`Product database answered HTTP ${res.status}`);
  const rows = (await res.json()) as { document?: { name: string; fields: Record<string, FirestoreValue> } }[];
  return rows.flatMap(({ document: d }) => {
    if (!d) return [];
    const { createdAt: _created, updatedAt: _updated, ...fields } = d.fields;
    const data = Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, decode(v)]));
    return [{ ...data, id: d.name.split('/').pop() } as StoreProduct];
  });
}

/** For pages and APIs: falls back to the built-in catalogue when the database is unreachable. */
export async function liveProductsOrNone(): Promise<StoreProduct[]> {
  try {
    return await fetchLiveProducts();
  } catch (err) {
    console.error('Live products unavailable, using the built-in catalogue:', err instanceof Error ? err.message : err);
    return [];
  }
}

export const liveCatalog = async (): Promise<ContainerProduct[]> => applyLiveProducts(await liveProductsOrNone());
