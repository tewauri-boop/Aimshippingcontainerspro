import type { MetadataRoute } from 'next';
import { BLOG_ARTICLES, CATEGORY_SEO_DIRECTORY, CONTAINER_PRODUCTS } from '../data/catalog';
import { STATIC_PATHS } from '../utils/routeMeta';
import { SITE_URL } from '../utils/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...STATIC_PATHS,
    ...CATEGORY_SEO_DIRECTORY.map((c) => c.path),
    ...CONTAINER_PRODUCTS.map((p) => `/product/${p.slug}`),
    ...BLOG_ARTICLES.map((a) => `/blog/${a.slug}`),
  ].map((path) => ({ url: `${SITE_URL}${path === '/' ? '' : path}` }));
}
