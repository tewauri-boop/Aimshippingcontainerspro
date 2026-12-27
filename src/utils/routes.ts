import type { MouseEvent } from 'react';
import { isCategorySlug } from '../data/catalog';
import type { CategoryId, PageRoute, SubcategoryId } from '../types';

export function parseRouteFromPath(pathname: string, hash = ''): PageRoute {
  const cleanPath = pathname.replace(/^\/+|\/+$/g, '');
  const hashPath = hash.replace(/^#\/?/, '');
  const active = cleanPath || hashPath;

  if (!active) return { name: 'home' };
  const parts = active.split('/').filter(Boolean);
  const head = parts[0];

  if (isCategorySlug(head)) {
    return { name: 'shop', categorySlug: head };
  }
  if (head === 'shop') {
    const second = parts[1];
    if (second && isCategorySlug(second)) {
      return { name: 'shop', categorySlug: second };
    }
    return {
      name: 'shop',
      category: second as CategoryId | undefined,
      subcategory: parts[2] as SubcategoryId | undefined,
    };
  }
  if (head === 'product' && parts[1]) {
    return { name: 'product', slug: parts[1] };
  }
  if (head === 'wholesale') return { name: 'wholesale' };
  if (head === 'finance') return { name: 'finance' };
  if (head === 'track') return { name: 'track' };
  if (head === 'invoices') return { name: 'invoices', orderNumber: parts[1] };
  if (head === 'about') return { name: 'about' };
  if (head === 'blog') return { name: 'blog', slug: parts[1] };
  if (head === 'faq') return { name: 'faq' };
  if (
    head === 'shipping-and-return-policies' ||
    head === 'shipping-policy' ||
    head === 'refund-policy'
  ) {
    return { name: 'shipping-returns' };
  }
  if (head === 'contact') return { name: 'contact' };
  return { name: 'home' };
}

export function serializeRouteToPath(route: PageRoute): string {
  switch (route.name) {
    case 'home':
      return '/';
    case 'shop':
      if (route.categorySlug) {
        return `/${route.categorySlug}`;
      }
      if (route.category === 'new-containers') return '/new-shipping-containers';
      if (route.category === 'container-homes') return '/container-homes';
      if (route.category === 'container-hire') return '/shipping-container-hire';
      if (route.category === 'forklift-attachments') return '/forklift-attachments-for-sale';
      if (route.category === 'transportable-buildings') return '/transportable-buildings-for-sale';
      if (route.category && route.subcategory) {
        return `/shop/${route.category}/${route.subcategory}`;
      }
      if (route.category) {
        return `/shop/${route.category}`;
      }
      return '/shop';
    case 'product':
      return `/product/${route.slug}`;
    case 'wholesale':
      return '/wholesale';
    case 'finance':
      return '/finance';
    case 'track':
      return '/track';
    case 'invoices':
      return route.orderNumber ? `/invoices/${route.orderNumber}` : '/invoices';
    case 'about':
      return '/about';
    case 'blog':
      return route.slug ? `/blog/${route.slug}` : '/blog';
    case 'faq':
      return '/faq';
    case 'shipping-returns':
      return '/shipping-and-return-policies';
    case 'contact':
      return '/contact';
  }
}

/** Real, crawlable href that still navigates client-side on a normal click. */
export function linkProps(route: PageRoute, go: () => void) {
  return {
    href: serializeRouteToPath(route),
    'data-nav': true,
    onClick: (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      go();
    },
  };
}
