import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import App from '../../App';
import { FAQ_ITEMS } from '../../data/catalog';
import { getRouteMeta, type RouteMeta } from '../../utils/routeMeta';
import { SITE_URL } from '../../utils/site';

interface CatchAllPageProps {
  params: Promise<{ slug?: string[] }>;
  searchParams: Promise<{ q?: string | string[] }>;
}

export async function generateMetadata({ params }: CatchAllPageProps): Promise<Metadata> {
  const parts = (await params)?.slug || [];
  const meta = getRouteMeta(`/${parts.join('/')}`);
  if (!meta) return { title: 'Page not found', robots: { index: false } };
  const { title, description, path, image } = meta;
  return {
    title,
    description,
    alternates: { canonical: path },
    ...(meta.index ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      type: 'website',
      locale: 'en_AU',
      siteName: 'AIM Shipping Containers',
      url: path,
      title,
      description,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

function buildJsonLd({ product, category, path, title }: RouteMeta) {
  const url = `${SITE_URL}${path}`;
  const graph: object[] = [];
  const name = product?.name ?? category?.label ?? title.split(' | ')[0];

  if (path !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name, item: url },
      ],
    });
  }
  if (product) {
    graph.push({
      '@type': 'Product',
      name: product.name,
      sku: product.sku,
      description: product.shortDescription,
      image: `${SITE_URL}${product.image}`,
      category: product.categoryLabel,
      // Weekly hire rates and quote-only items are not sale prices, so no Offer is declared.
      ...(product.isQuoteOnly || product.priceUnitSuffix
        ? {}
        : {
            offers: {
              '@type': 'Offer',
              url,
              price: product.priceAud,
              priceCurrency: 'AUD',
              availability: `https://schema.org/${product.variants.some((v) => v.inStock) ? 'InStock' : 'PreOrder'}`,
            },
          }),
    });
  }
  if (path === '/faq') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

export default async function CatchAllPage({ params, searchParams }: CatchAllPageProps) {
  const resolvedParams = await params;
  const resolvedSearch = await searchParams;
  const slugParts = resolvedParams?.slug || [];
  const initialPathname = slugParts.length > 0 ? `/${slugParts.join('/')}` : '/';
  const rawQ = resolvedSearch?.q;
  const initialSearchQuery = Array.isArray(rawQ) ? rawQ[0] || '' : rawQ || '';

  const meta = getRouteMeta(initialPathname);
  if (!meta) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(meta)).replace(/</g, '\\u003c') }}
      />
      <App initialPathname={initialPathname} initialSearchQuery={initialSearchQuery} />
    </>
  );
}
