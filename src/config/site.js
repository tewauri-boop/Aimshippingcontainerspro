/**
 * Single source of truth for domain, locale and brand facts.
 * robots.txt, llms.txt, sitemaps, .well-known/*, vercel.json, canonicals and JSON-LD all derive from here.
 *
 * `domain` is the registered domain. `host` is the canonical host: Vercel currently redirects the apex to
 * www, so canonicals must use www. If the primary domain is ever switched in Vercel, change `host` only.
 * Never add a www -> apex redirect to vercel.json while Vercel redirects apex -> www: that is an endless loop.
 */
const domain = 'aimshippingcontainerspro.com';
const host = `www.${domain}`;

export const SITE = {
  target: 'vercel',
  domain,
  host,
  url: `https://${host}`,
  name: 'AIM Shipping Containers Pro',
  currency: 'AUD',
  locale: 'en-AU',
  ogLocale: 'en_AU',
  country: 'AU',
  /** Date of the last content change. Drives sitemap <lastmod> and og:updated_time. */
  updated: '2027-01-02',
  logo: '/src/assets/images/aim_logo_emblem_1798679295947.jpg',
  defaultImage: '/assets/aistudio/20ft1_933b04b0.jpeg',
  /**
   * Google Merchant Center / Search Console verification code: the content="..." value only. Leave it
   * empty if the site is already verified another way.
   */
  gmcVerificationCode: '',
  /**
   * Google tracking IDs. They are public, not secrets. While both IDs are empty, no Google script loads and
   * no consent banner shows. Labels come from Google Ads > Goals > Conversions, after the slash in "AW-123/abc".
   */
  ads: {
    googleAdsId: '', // AW-XXXXXXXXXX
    ga4Id: '', // G-XXXXXXXXXX
    labels: { purchase: '', add_to_cart: '', begin_checkout: '' },
  },
  forms: { provider: 'smtp', endpoint: '/api/contact' },
  entityStatement:
    'AIM Shipping Containers Pro is an Australian supplier of new one-trip shipping containers, container hire, container homes, transportable buildings and forklift attachments. Established in January 2025 and based in Tootgarook, Victoria (ABN 52 861 734 813), it sells in AUD inc GST and delivers Australia-wide from depots in Melbourne, Sydney, Brisbane, Adelaide and Perth.',
  knowsAbout: [
    'One-trip shipping containers',
    'Shipping container sizes and prices in Australia',
    'Cargo Worthy and Wind & Watertight container grades',
    'Refrigerated shipping containers',
    'Tilt-tray and side-loader container delivery',
    'Shipping container hire',
    'Container homes and transportable buildings',
    'Forklift attachments and loading ramps',
  ],
};
