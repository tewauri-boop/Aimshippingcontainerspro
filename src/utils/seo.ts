import {
  AUSTRALIAN_DELIVERY_REGIONS,
  AUSTRALIAN_SEO_KEYWORDS,
  BLOG_ARTICLES,
  CATEGORY_SEO_DIRECTORY,
  CONTAINER_PRODUCTS,
  FAQ_ITEMS,
  getCategoryMetaBySlug,
} from '../data/catalog';
import { AUSTRALIAN_CUSTOMER_REVIEWS } from '../data/reviews';
import { PageRoute } from '../types';

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(url: string) {
  let el = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', url);
}

function setHreflangLink(url: string) {
  let el = document.head.querySelector('link[rel="alternate"][hreflang="en-AU"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'alternate');
    el.setAttribute('hreflang', 'en-AU');
    document.head.appendChild(el);
  }
  el.setAttribute('href', url);
}

function setDynamicJsonLd(schemaObj: Record<string, unknown>) {
  const scriptId = 'dynamic-route-schema';
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schemaObj);
}

const AU_AREA_SERVED = [
  'Australia',
  'Perth',
  'Perth WA',
  'Fremantle',
  'Bunbury',
  'Kalgoorlie',
  'Western Australia',
  'Melbourne',
  'Victoria',
  'Geelong',
  'Bendigo',
  'Ballarat',
  'Adelaide',
  'South Australia',
  'Brisbane',
  'Queensland',
  'Gold Coast',
  'Sunshine Coast',
  'Toowoomba',
  'Townsville',
  'Mackay',
  'Rockhampton',
  'Bundaberg',
  'Cairns',
  'Sydney',
  'Newcastle',
  'Wollongong',
  'Central Coast',
  'New South Wales',
  'Darwin',
  'Alice Springs',
  'Northern Territory',
  'Hobart',
  'Launceston',
  'Tasmania',
  'Canberra',
  'Australian Capital Territory',
];

export function applyRouteSeo(route: PageRoute): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const origin = window.location.origin;
  const canonicalUrl = `${origin}${window.location.pathname}`;
  setCanonicalLink(canonicalUrl);
  setHreflangLink(canonicalUrl);
  setMetaTag('property', 'og:url', canonicalUrl);

  const allKeywordsString = AUSTRALIAN_SEO_KEYWORDS.join(', ');
  let title =
    'Shipping Containers, Container Homes, Transportable Buildings, Loading Ramps & Forklift Attachments Australia | AIMSHIPPINGCONTAINERSPRO';
  let description =
    'Shipping containers for sale Australia & Brisbane (5ft $2,200, 9ft $3,000, 10ft $4,300, 10ft Reefer $5,000, 20ft $5,500, 20ft Pool $6,500, 40ft $7,500 inc. GST), container offices, observation & trailer units ($6,200–$8,000), container homes ($19,900+) & transportable buildings.';
  let keywords = allKeywordsString;
  let ogImagePath = '/assets/aistudio/20ft1_933b04b0.jpeg';
  let ogImageAlt =
    'New shipping containers, ute canopies, Marrell walk-in skip bins, electric forklifts, loading ramps & container homes for sale Australia-wide';

  let schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    keywords,
    inLanguage: 'en-AU',
    url: canonicalUrl,
    about: AUSTRALIAN_DELIVERY_REGIONS.map((r) => ({
      '@type': 'Place',
      name: r.citiesCovered,
    })),
  };

  if (route.name === 'shop') {
    const slugMeta = getCategoryMetaBySlug(route.categorySlug);

    if (slugMeta) {
      title = `${slugMeta.seoTitle} | AIMSHIPPINGCONTAINERSPRO`;
      description = slugMeta.seoDescription;
      keywords = `${slugMeta.targetKeywords}, ${allKeywordsString}`;
      ogImagePath = slugMeta.image;
      ogImageAlt = slugMeta.imageAlt;
    } else if (route.category === 'new-containers') {
      title = 'Shipping Containers for Sale Australia & Brisbane | 10ft, 20ft & 40ft Cost & Sizes';
      description =
        'Buy a shipping container Australia-wide: 5ft $2,200, 9ft $3,000, 10ft $4,300, 12ft $5,200, 20ft $5,500 & 40ft $7,500 AUD inc. GST—plus used & second hand depot enquiries.';
    } else if (route.category === 'container-homes') {
      title = 'Shipping Container Homes Australia | Designs, Plans & 1–3 Bed Builds From $19,900';
      description =
        'Container homes for sale in Australia: 20ft Cabin $19,900 inc. GST & 40ft 1-Bed Home $29,900 inc. GST, plus custom designs for shipping container homes, plans & 3 bedroom shipping container homes Australia-wide w/ container home shipping.';
    } else if (route.category === 'container-hire') {
      title = 'Shipping Container Hire & Rental Australia | 10ft $24.20/wk, 20ft $29.70/wk, 40ft $46.20/wk';
      description =
        'Shipping container rental and containers at home storage hire across Australia: 10ft from $24.20/wk, 20ft from $29.70/wk, and 40ft from $46.20/wk inc. GST.';
    } else if (route.category === 'forklift-attachments') {
      title = 'Forklift Attachments, Jibs, Towball Hitch, Loading Ramps & Forklifts Australia';
      description =
        'Heavy-duty forklift attachments for sale: forklift jib attachments ($600–$1,399), forklift tow ball attachment ($600), Forklift Crane ($1,200), aluminium loading ramps 2000kg–6000kg ($590–$1,690), loading dock ramps ($990–$2,750), tyne slippers ($385+), Ute Canopy 1500 ($2,000), 9m³ Skip Bin ($3,450) & 1T Electric Forklift ($11,500) inc. GST.';
    } else if (route.category === 'transportable-buildings') {
      title =
        'Transportable Buildings, Container Offices & Mobile Trailers Australia | Perth WA & QLD';
      description =
        'Transportable buildings for sale Perth WA, Brisbane QLD & Australia: 20ft Observation Container ($6,200), Refurbished 20ft Office ($7,000), Mobile Office w/ Trailer ($8,000), HDPE Toilets ($2,100), Folding Offices ($6,200–$10,500), Glass Pods ($16,500) & Dongas ($13,750+) inc. GST.';
    } else {
      title = 'Shipping Containers, Reefers, Container Pools, Offices & Transportables Australia';
      description =
        'Buy a shipping container (10ft $4,300, 10ft Reefer $5,000, 20ft $5,500, 20ft Pool $6,500, 40ft $7,500 inc. GST), 20ft container offices & mobile trailers ($6,200–$8,000), container homes & transportable buildings Australia-wide.';
    }

    const matchingProducts = slugMeta
      ? CONTAINER_PRODUCTS.filter((p) => p.categorySlugs.includes(slugMeta.slug))
      : CONTAINER_PRODUCTS;

    schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            ...(slugMeta
              ? [
                  { '@type': 'ListItem', position: 2, name: 'Shop', item: `${origin}/shop` },
                  { '@type': 'ListItem', position: 3, name: slugMeta.label, item: canonicalUrl },
                ]
              : [{ '@type': 'ListItem', position: 2, name: 'Shop', item: canonicalUrl }]),
          ],
        },
        {
          '@type': 'CollectionPage',
          name: title,
          description,
          inLanguage: 'en-AU',
          url: canonicalUrl,
          keywords,
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: matchingProducts.map((p, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              item: {
                '@type': 'Product',
                name: p.name,
                sku: p.sku,
                category: p.categoryLabel,
                url: `${origin}/product/${p.slug}`,
                image: `${origin}${p.image}`,
                description: p.shortDescription,
                brand: {
                  '@type': 'Brand',
                  name: 'AIMSHIPPINGCONTAINERSPRO',
                },
                offers: p.isQuoteOnly
                  ? {
                      '@type': 'Offer',
                      priceCurrency: 'AUD',
                      availability: 'https://schema.org/InStock',
                      itemCondition: 'https://schema.org/NewCondition',
                      areaServed: AU_AREA_SERVED,
                    }
                  : {
                      '@type': 'Offer',
                      price: String(p.priceAud),
                      priceCurrency: 'AUD',
                      availability: 'https://schema.org/InStock',
                      itemCondition: 'https://schema.org/NewCondition',
                      areaServed: AU_AREA_SERVED,
                    },
              },
            })),
          },
        },
      ],
    };
  } else if (route.name === 'product') {
    const product =
      CONTAINER_PRODUCTS.find((p) => p.slug === route.slug) || CONTAINER_PRODUCTS[0];
    const primaryCatSlug = product.categorySlugs[0];
    const categoryPath = primaryCatSlug ? `${origin}/${primaryCatSlug}` : `${origin}/shop`;

    title = product.isQuoteOnly
      ? `${product.name} | Get a Quote | AIMSHIPPINGCONTAINERSPRO`
      : `${product.name} | From A$${product.priceAud.toLocaleString('en-AU')}${product.priceUnitSuffix ? ` ${product.priceUnitSuffix}` : ''} Australia | AIMSHIPPINGCONTAINERSPRO`;
    description = `${product.shortDescription} Dispatched across Perth WA, Melbourne VIC, Brisbane QLD, Sydney NSW, Adelaide SA, Darwin NT, Canberra & Tasmania.`;
    ogImagePath = product.image;
    ogImageAlt = product.imageAlt;

    const PRODUCT_AU_KEYWORDS: Record<string, string> = {
      '10ft-refrigerated-containers-reefers':
        '10ft refrigerated container australia, 10ft reefer container for sale, thermo king reefer australia, cold room container, freezer container 10ft, refrigerated sea container perth melbourne brisbane sydney adelaide, mobile cool room qld vic wa nsw sa, r452a reefer, food grade cold storage container',
      '20ft-container-swimming-pool':
        '20ft container swimming pool australia, shipping container pool for sale, container pool price australia, above ground container pool, plunge pool container perth melbourne brisbane sydney adelaide, backyard shipping container pool, turnkey container pool timber deck, sea container swimming pool qld vic wa nsw',
      '20-foot-office-in-refurbished-shipping-container':
        '20 foot office in refurbished shipping container, 20ft container office australia, refurbished shipping container office for sale, air conditioned site office container, insulated 20ft office perth melbourne brisbane sydney adelaide, construction site office container, backyard container office australia, turnkey office container split system ac',
      '20ft-high-cube-fixed-glazing-observation-container':
        '20ft high cube fixed glazing observation container, observation container australia, shipping container gatehouse, security guardhouse container, weighbridge control room container, panoramic glass container office, roller shutter observation booth perth melbourne brisbane sydney adelaide, event vip observation container',
      '20ft-mobile-office-container-with-trailer':
        '20ft mobile office container with trailer, towable shipping container office australia, trailer mounted site office, mobile site office trailer for sale, portable office tandem axle trailer, wheeled container office perth melbourne brisbane sydney adelaide, civil roadworks mobile office trailer, towable crib room container',
    };
    const productExtraKw = PRODUCT_AU_KEYWORDS[product.slug] || '';
    const variantKeywords = product.variants.map((v) => v.label).join(', ');
    keywords = [
      product.name,
      product.subcategoryLabel,
      product.categoryLabel,
      product.sku,
      variantKeywords,
      productExtraKw,
      allKeywordsString,
    ]
      .filter(Boolean)
      .join(', ');
    const pricedVariants = product.variants.filter((v) => !v.isQuoteOnly && v.priceAud > 0);
    const galleryImages = product.gallery?.length
      ? product.gallery.map((g) => `${origin}${g.src}`)
      : [`${origin}${product.image}`];
    const additionalProperty = (
      product.specOverrides && product.specOverrides.length > 0
        ? product.specOverrides.map((s) => ({
            '@type': 'PropertyValue',
            name: s.label,
            value: s.value,
          }))
        : [
            {
              '@type': 'PropertyValue',
              name: 'External Dimensions',
              value: product.specs.externalDimensions,
            },
            {
              '@type': 'PropertyValue',
              name: 'Construction / Steel Grade',
              value: product.specs.steelGrade,
            },
            {
              '@type': 'PropertyValue',
              name: 'Doors / Locking System',
              value: `${product.specs.doorOpening} (${product.specs.lockBox})`,
            },
          ]
    ).concat([
      {
        '@type': 'PropertyValue',
        name: 'Australian Depots',
        value: product.depots.join(', '),
      },
    ]);

    schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: product.categoryLabel, item: categoryPath },
            { '@type': 'ListItem', position: 3, name: product.name, item: canonicalUrl },
          ],
        },
        {
          '@type': 'Product',
          name: product.name,
          sku: product.sku,
          category: product.categoryLabel,
          url: canonicalUrl,
          image: galleryImages,
          description: product.fullDescription,
          keywords,
          additionalProperty,
          brand: {
            '@type': 'Brand',
            name: 'AIMSHIPPINGCONTAINERSPRO',
          },
          offers:
            pricedVariants.length > 0
              ? {
                  '@type': 'AggregateOffer',
                  priceCurrency: 'AUD',
                  lowPrice: String(Math.min(...pricedVariants.map((v) => v.priceAud))),
                  highPrice: String(Math.max(...pricedVariants.map((v) => v.priceAud))),
                  offerCount: String(pricedVariants.length),
                  availability: 'https://schema.org/InStock',
                  itemCondition: 'https://schema.org/NewCondition',
                  areaServed: AU_AREA_SERVED,
                  seller: {
                    '@type': 'Organization',
                    name: 'AIM SHIPPING CONTAINERS PRO',
                  },
                }
              : {
                  '@type': 'Offer',
                  priceCurrency: 'AUD',
                  availability: 'https://schema.org/InStock',
                  itemCondition: 'https://schema.org/NewCondition',
                  areaServed: AU_AREA_SERVED,
                },
        },
      ],
    };
  } else if (route.name === 'wholesale') {
    title = 'Wholesale Shipping Containers Australia | Bulk 10ft, 20ft & 40ft Sales';
    description =
      'Buy shipping containers in bulk for Perth WA, Melbourne, Bendigo, Brisbane, Gold Coast, Townsville, Cairns, Sydney, Newcastle, Adelaide, Darwin & Tasmania.';
  } else if (route.name === 'finance') {
    title = 'Shipping Container Cost & Finance Calculator (AUD) | AIMSHIPPINGCONTAINERSPRO';
    description =
      'Compare shipping container prices and calculate AUD repayments for buying a 10ft, 20ft, 40ft container or custom unit in Australia.';
  } else if (route.name === 'about') {
    title = 'About AIMSHIPPINGCONTAINERSPRO | Australian Container Supplier';
    description =
      'Victoria HQ (ABN 52 861 734 813). Supplying new one-trip & mini containers, container hire, forklift attachments, transportable buildings, and custom container homes Australia-wide.';
  } else if (route.name === 'reviews') {
    const totalReviewsCount = AUSTRALIAN_CUSTOMER_REVIEWS.length;
    const avgRatingValue = (
      AUSTRALIAN_CUSTOMER_REVIEWS.reduce((sum, r) => sum + r.stars, 0) /
      Math.max(1, totalReviewsCount)
    ).toFixed(1);
    title = 'Customer Reviews & Ratings Australia | AIMSHIPPINGCONTAINERSPRO';
    description = `Read ${totalReviewsCount} Australian customer reviews (${avgRatingValue}/5 average) for AIM Shipping Containers Pro deliveries, 10ft–40ft containers, reefers, container homes, and forklift gear.`;
    schema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'AIMSHIPPINGCONTAINERSPRO',
      url: canonicalUrl,
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: avgRatingValue,
        reviewCount: totalReviewsCount,
        bestRating: '5',
        worstRating: '1',
      },
    };
  } else if (route.name === 'blog') {
    const article = route.slug
      ? BLOG_ARTICLES.find((a) => a.slug === selectedSlugSafe(route.slug))
      : undefined;
    if (article) {
      title = `${article.title} | AIMSHIPPINGCONTAINERSPRO`;
      description = article.excerpt;
      schema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.excerpt,
        keywords: allKeywordsString,
        inLanguage: 'en-AU',
        author: {
          '@type': 'Organization',
          name: 'AIMSHIPPINGCONTAINERSPRO',
        },
      };
    } else {
      title = 'Shipping Container Prices, Container Homes, Loading Ramps & Forklift Jib Guides | Australia';
      description =
        'Australian guides covering how much does a shipping container cost, shipping container sizes, 3 bedroom container home plans, portable building transport, forklift jib attachments & loading ramps.';
    }
  } else if (route.name === 'faq') {
    title = 'Shipping Container, Container Homes & Forklift Attachments FAQ Australia';
    description =
      'Answers on shipping container cost (10ft, 20ft & 40ft), used & new stock in Brisbane & Perth WA, container home designs, portable building transport near me, forklift jib attachments & loading ramps.';
    schema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    };
  } else if (route.name === 'shipping-returns') {
    title = 'Shipping, Delivery & Refund Policies Australia | AIMSHIPPINGCONTAINERSPRO';
    description =
      'Read our Shipping & Delivery Policy (3–7 working days nationwide, free depot pickup, 48-hour transit damage reporting) and Refund & Returns Policy (7-day return window, 7–14 business day refunds, ACL rights).';
    schema = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: title,
      description,
      inLanguage: 'en-AU',
      url: canonicalUrl,
      mainEntity: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'AU',
        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 7,
        returnMethod: [
          'https://schema.org/ReturnInStore',
          'https://schema.org/ReturnByMail',
        ],
      },
    };
  } else if (route.name === 'contact') {
    title = 'Buy, Rent or Sell Containers (Wanted to Buy) | AIMSHIPPINGCONTAINERSPRO';
    description =
      'Request shipping container transport, Perth/Australia container home quotes, rental rates, or submit shipping container wanted-to-buy inquiries. WhatsApp +61 401 667 279.';
  } else {
    const totalReviewsCount = AUSTRALIAN_CUSTOMER_REVIEWS.length;
    const avgRatingValue = (
      AUSTRALIAN_CUSTOMER_REVIEWS.reduce((sum, r) => sum + r.stars, 0) /
      Math.max(1, totalReviewsCount)
    ).toFixed(1);

    schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          name: title,
          description,
          keywords,
          inLanguage: 'en-AU',
          url: canonicalUrl,
          significantLink: CATEGORY_SEO_DIRECTORY.map((c) => `${origin}${c.path}`),
        },
        {
          '@type': 'Store',
          name: 'AIM SHIPPING CONTAINERS PRO',
          url: canonicalUrl,
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: avgRatingValue,
            bestRating: '5',
            worstRating: '1',
            reviewCount: String(totalReviewsCount),
          },
        },
        {
          '@type': 'ItemList',
          name: 'AIM SHIPPING CONTAINERS PRO Australian Catalog (Containers, Ute Canopies, Skip Bins, Forklifts & Buildings)',
          itemListElement: CONTAINER_PRODUCTS.map((p, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'Product',
              name: p.name,
              sku: p.sku,
              category: p.categoryLabel,
              url: `${origin}/product/${p.slug}`,
              image: `${origin}${p.image}`,
              description: p.shortDescription,
              offers: p.isQuoteOnly
                ? {
                    '@type': 'Offer',
                    priceCurrency: 'AUD',
                    availability: 'https://schema.org/InStock',
                    itemCondition: 'https://schema.org/NewCondition',
                    areaServed: AU_AREA_SERVED,
                  }
                : {
                    '@type': 'Offer',
                    price: String(p.priceAud),
                    priceCurrency: 'AUD',
                    availability: 'https://schema.org/InStock',
                    itemCondition: 'https://schema.org/NewCondition',
                    areaServed: AU_AREA_SERVED,
                  },
            },
          })),
        },
        {
          '@type': 'FAQPage',
          mainEntity: FAQ_ITEMS.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        },
      ],
    };
  }

  const fullOgImage = ogImagePath.startsWith('http') ? ogImagePath : `${origin}${ogImagePath}`;

  document.title = title;
  setMetaTag('name', 'description', description);
  setMetaTag('name', 'keywords', keywords);
  setMetaTag('property', 'og:title', title);
  setMetaTag('property', 'og:description', description);
  setMetaTag('property', 'og:image', fullOgImage);
  setMetaTag('property', 'og:image:alt', ogImageAlt);
  setMetaTag('name', 'twitter:title', title);
  setMetaTag('name', 'twitter:description', description);
  setMetaTag('name', 'twitter:image', fullOgImage);
  setDynamicJsonLd(schema);
}

function selectedSlugSafe(slug?: string): string {
  return slug || '';
}
