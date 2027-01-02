import { SITE } from '../config/site';
import { getCuratedProductMeta } from './catalogBridge';
import { feedItemId } from './feedIds';

/**
 * Google Ads and Analytics events. Nothing loads or is sent until an ID is set in src/config/site.js AND the
 * visitor accepts the consent banner. Names, emails, phones and addresses are never sent.
 */
export interface TrackedLine {
  product_id: string;
  sku: string;
  title: string;
  unit_price: number;
  quantity: number;
}

type EventName = keyof typeof SITE.ads.labels;
type Consent = 'granted' | 'denied';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Reopens the consent banner, from the privacy policy page. */
export const OPEN_CONSENT_EVENT = 'aim-open-consent';
const CONSENT_KEY = 'aim_ads_consent';
const { googleAdsId, ga4Id, labels } = SITE.ads;
export const adsConfigured = Boolean(googleAdsId || ga4Id);

export function getConsent(): Consent | null {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
}

const consentState = (value: Consent) => ({
  ad_storage: value,
  ad_user_data: value,
  ad_personalization: value,
  analytics_storage: value,
});

/** Loads gtag.js once, and only after consent. */
export function startAds(): void {
  if (!adsConfigured || getConsent() !== 'granted' || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js reads the arguments object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('consent', 'default', consentState('denied'));
  window.gtag('consent', 'update', consentState('granted'));
  window.gtag('js', new Date());
  for (const id of [googleAdsId, ga4Id]) if (id) window.gtag('config', id);
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(googleAdsId || ga4Id)}`;
  document.head.appendChild(script);
}

export function setConsent(value: Consent): void {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Storage is blocked: the choice cannot be remembered, so nothing is loaded.
  }
  if (value === 'granted') startAds();
  else window.gtag?.('consent', 'update', consentState('denied'));
}

const roundCents = (n: number) => Math.round(n * 100) / 100;

/** Cart lines carry "<product>::<variant>" IDs. Turned into the ID the Merchant feed uses. */
function toItem(line: TrackedLine) {
  const variantId = line.product_id.split('::')[1];
  const multi = (getCuratedProductMeta({ slug: '', sku: line.sku })?.variants.length || 0) > 1;
  return {
    item_id: feedItemId(line.sku, variantId, multi),
    item_name: line.title,
    price: line.unit_price,
    quantity: line.quantity,
  };
}

function send(name: EventName, lines: TrackedLine[], extra: Record<string, unknown> = {}): void {
  // Tracking must never break the cart or checkout.
  try {
    if (getConsent() !== 'granted') return;
    startAds();
    if (!window.gtag) return;
    const value = roundCents(lines.reduce((sum, l) => sum + l.unit_price * l.quantity, 0));
    const base = { value, currency: SITE.currency };
    if (ga4Id) window.gtag('event', name, { send_to: ga4Id, ...base, items: lines.map(toItem), ...extra });
    if (googleAdsId && labels[name]) {
      window.gtag('event', 'conversion', {
        send_to: `${googleAdsId}/${labels[name]}`,
        ...base,
        ...(extra.transaction_id ? { transaction_id: extra.transaction_id } : {}),
      });
    }
  } catch (err) {
    console.error('Ad tracking failed:', err);
  }
}

export const trackAddToCart = (line: TrackedLine) => send('add_to_cart', [line]);
export const trackBeginCheckout = (lines: TrackedLine[]) => send('begin_checkout', lines);

/** `value` is the goods total inc GST. Delivery and GST are sent separately, as Google asks. */
export const trackPurchase = (order: { orderNumber: string; lines: TrackedLine[]; shipping: number; tax: number }) =>
  send('purchase', order.lines, {
    transaction_id: order.orderNumber,
    shipping: roundCents(order.shipping),
    tax: roundCents(order.tax),
  });
