import { isCategorySlug } from '../data/catalog';
import { getLandingPage } from '../config/landing';
import type { CategoryId, CategorySlug, PageRoute, SubcategoryId } from '../types';

export const CATEGORY_ID_TO_SLUG: Record<CategoryId, CategorySlug> = {
  'new-containers': 'new-shipping-containers',
  'container-homes': 'container-homes',
  'container-hire': 'shipping-container-hire',
  'forklift-attachments': 'forklift-attachments-for-sale',
  'transportable-buildings': 'transportable-buildings-for-sale',
};

export function parseRouteFromPath(pathname: string, hash = ''): PageRoute {
  const cleanPath = pathname.replace(/^\/+|\/+$/g, '');
  const hashPath = hash.replace(/^#\/?/, '');
  const active = cleanPath || (hashPath === 'main' ? '' : hashPath);

  if (!active) return { name: 'home' };
  const parts = active.split('/').filter(Boolean);
  const head = parts[0];

  if (isCategorySlug(head)) return { name: 'shop', categorySlug: head };
  if (getLandingPage(head)) return { name: 'landing', slug: head };

  switch (head) {
    case 'cart':
    case 'checkout':
    case 'account':
    case 'admin':
    case 'search':
    case 'wholesale':
    case 'finance':
    case 'about':
    case 'reviews':
    case 'faq':
    case 'contact':
      return { name: head };
    case 'shop': {
      const second = parts[1];
      if (second && isCategorySlug(second)) return { name: 'shop', categorySlug: second };
      return {
        name: 'shop',
        category: second as CategoryId | undefined,
        subcategory: parts[2] as SubcategoryId | undefined,
      };
    }
    case 'product':
      return parts[1] ? { name: 'product', slug: parts[1] } : { name: 'home' };
    case 'blog':
      return { name: 'blog', slug: parts[1] };
    case 'shipping-and-return-policies':
    case 'shipping-policy':
    case 'refund-policy':
      return { name: 'shipping-returns' };
    default:
      return { name: 'home' };
  }
}

export function serializeRouteToPath(route: PageRoute): string {
  switch (route.name) {
    case 'home':
      return '/';
    case 'shop':
      if (route.categorySlug) return `/${route.categorySlug}`;
      if (route.category) return `/${CATEGORY_ID_TO_SLUG[route.category] || 'shop'}`;
      return '/shop';
    case 'product':
      return `/product/${route.slug}`;
    case 'landing':
      return `/${route.slug}`;
    case 'blog':
      return route.slug ? `/blog/${route.slug}` : '/blog';
    case 'shipping-returns':
      return '/shipping-and-return-policies';
    default:
      return `/${route.name}`;
  }
}
