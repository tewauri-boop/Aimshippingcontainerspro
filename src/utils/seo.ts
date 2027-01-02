import { SITE } from '../config/site';
import { AUSTRALIAN_CUSTOMER_REVIEWS } from '../data/reviews';
import { getSeoModel } from '../lib/seoModel';
import type { ContainerProduct, PageRoute } from '../types';

export const ROUTE_SCHEMA_ID = 'route-schema';

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    document.head.appendChild(el);
  }
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
}

/** Rating values are calculated from the on-page reviews, so the two can never disagree. */
function aggregateRatingNode() {
  const count = AUSTRALIAN_CUSTOMER_REVIEWS.length;
  const total = AUSTRALIAN_CUSTOMER_REVIEWS.reduce((sum, r) => sum + r.stars, 0);
  return {
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    url: `${SITE.url}/`,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: (total / Math.max(1, count)).toFixed(1),
      reviewCount: count,
      bestRating: '5',
      worstRating: '1',
    },
  };
}

/** Keeps the document head in step with in-app navigation. Server responses use the same model. */
export function applyRouteSeo(route: PageRoute, catalog?: ContainerProduct[]): void {
  if (typeof document === 'undefined') return;
  const seo = getSeoModel(route, catalog);
  // Next.js writes the homepage canonical without a slash; matching it avoids a second tag.
  const url = seo.path === '/' ? SITE.url : `${SITE.url}${seo.path}`;
  const image = `${SITE.url}${encodeURI(seo.image)}`;

  document.title = seo.title;
  setLink('link[rel="canonical"]', { rel: 'canonical', href: url });
  setLink('link[rel="alternate"][hreflang="en-AU"]', { rel: 'alternate', hreflang: 'en-AU', href: url });
  setMeta('name', 'description', seo.description);
  setMeta('name', 'robots', seo.noindex ? 'noindex, follow' : 'index, follow');
  setMeta('property', 'og:type', seo.ogType);
  setMeta('property', 'og:url', url);
  setMeta('property', 'og:title', seo.title);
  setMeta('property', 'og:description', seo.description);
  setMeta('property', 'og:image', image);
  setMeta('property', 'og:image:alt', seo.imageAlt);
  setMeta('name', 'twitter:title', seo.title);
  setMeta('name', 'twitter:description', seo.description);
  setMeta('name', 'twitter:image', image);

  let script = document.getElementById(ROUTE_SCHEMA_ID) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = ROUTE_SCHEMA_ID;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  const graph = { ...seo.graph } as { '@graph': unknown[] };
  if (route.name === 'home' || route.name === 'reviews') {
    graph['@graph'] = [...graph['@graph'], aggregateRatingNode()];
  }
  script.textContent = JSON.stringify(graph);
}
