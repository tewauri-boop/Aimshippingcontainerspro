import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '../index.css';

const SITE_TITLE =
  'Shipping Containers, Container Homes, Transportable Buildings, Loading Ramps & Forklift Attachments Australia | AIMSHIPPINGCONTAINERSPRO';
const SITE_DESCRIPTION =
  'Shipping containers for sale Australia & Brisbane (10ft $4,300, 20ft $5,500, 40ft $7,500 inc. GST), shipping container homes ($19,900–$29,900 & 3-bed plans), transportable buildings Perth WA & QLD w/ portable building transport, forklift jib attachments ($600+), aluminium loading & dock ramps ($590+), Ute Canopies ($2,000), Skip Bins ($3,450) & 1T Forklifts ($11,500).';
const SITE_KEYWORDS =
  'shipping containers for sale, buy shipping container, buy a shipping container, buying a shipping container, how much does a shipping container cost, cost of shipping container, shipping container sizes australia, 10ft shipping container for sale, buy 10ft shipping containers, 20ft shipping container, 20ft shipping container for sale, 40ft shipping container for sale, buy 40 foot shipping containers, 40ft shipping container price australia, used shipping containers for sale, second hand shipping containers for sale, shipping container is for sale, shipping containers for sale brisbane, buy shipping container brisbane, 10ft refrigerated container australia, 10ft reefer container for sale, thermo king reefer container australia, portable cold room container, cold storage container perth melbourne brisbane sydney adelaide, 20ft container swimming pool australia, shipping container pool for sale australia, container pool price australia, above ground container pool, plunge pool shipping container, 20ft shipping container office australia, 20 foot office in refurbished shipping container, air conditioned container office, 20ft high cube fixed glazing observation container, shipping container gatehouse australia, weighbridge control room container, 20ft mobile office container with trailer australia, towable shipping container office, trailer mounted site office, container homes, containers at home, shipping container homes, container home shipping, container home, container homes for sale, designs for shipping container homes, shipping container home designs and plans, shipping container homes australia, 3 bedroom shipping container homes australia, transportable buildings, transportable building, transportable buildings for sale, transportable buildings perth, transportable buildings perth wa, transportable buildings brisbane, transportable buildings qld, transportable buildings queensland, transportable buildings australia, portable building transport, portable building transport near me, forklift attachments, forklift attachments for sale, attachments for forklifts, forklift jib attachments, forklift jib attachment, jib attachment forklift, forklift lifting jib attachment, forklift tow ball attachment, jib attachment for forklift, forklift jib attachment for sale, loading ramps, aluminium loading ramps, aluminium loading ramp, loading ramps aluminum, loading dock ramps, cattle loading ramp, loading ramps bunnings, bunnings loading ramps, ute canopy black 1500, 9 cubic meter skip bin walk in door, 1 ton electric forklift sideshift, portable site toilet hdpe';

const SITE_BASE_URL = (() => {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, '');
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.replace(/\/+$/, '')}`;
  }
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL.replace(/\/+$/, '')}`;
  if (process.env.APP_URL && /^https?:\/\//.test(process.env.APP_URL)) {
    return process.env.APP_URL.replace(/\/+$/, '');
  }
  return 'http://localhost:3000';
})();

const GOOGLE_SITE_VERIFICATION = (
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
  process.env.GOOGLE_SITE_VERIFICATION ||
  ''
).trim();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_BASE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  alternates: {
    canonical: '/',
    languages: {
      'en-AU': '/',
    },
  },
  ...(GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    url: '/',
    siteName: 'AIMSHIPPINGCONTAINERSPRO',
    title:
      'Shipping Containers, Container Homes, Transportable Buildings & Forklift Attachments Australia | AIMSHIPPINGCONTAINERSPRO',
    description:
      'Shipping containers for sale Brisbane & Australia (10ft $4,300, 20ft $5,500, 40ft $7,500 inc. GST), container homes & 3-bed plans ($19,900+), transportable buildings Perth WA & QLD w/ portable building transport, forklift jib attachments ($600+), aluminium & loading dock ramps ($590+) inc. GST.',
    images: [
      {
        url: '/assets/aistudio/20ft1_933b04b0.jpeg',
        alt: 'New shipping containers, ute canopies, Marrell walk-in skip bins, electric forklifts, loading ramps & container homes for sale across Australia',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Shipping Containers, Container Homes, Transportable Buildings & Forklift Attachments Australia | AIMSHIPPINGCONTAINERSPRO',
    description:
      '10ft–40ft shipping containers ($4,300–$7,500), container homes ($19,900+), transportable buildings Perth/QLD, forklift jib attachments ($600+), aluminium & dock ramps ($590+), Ute Canopies ($2,000) & Skip Bins ($3,450) inc. GST.',
    images: ['/assets/aistudio/20ft1_933b04b0.jpeg'],
  },
  other: {
    'geo.region': 'AU',
    'geo.placename':
      'Melbourne, Geelong, Bendigo, Ballarat, Victoria, Brisbane, Gold Coast, Sunshine Coast, Toowoomba, Townsville, Mackay, Rockhampton, Bundaberg, Cairns, Queensland, Sydney, Newcastle, Wollongong, Central Coast, New South Wales, Perth, Fremantle, Bunbury, Kalgoorlie, Western Australia, Adelaide, South Australia, Darwin, Alice Springs, Northern Territory, Hobart, Launceston, Tasmania, Canberra, ACT, Australia',
  },
};

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_BASE_URL}/#website`,
      url: SITE_BASE_URL,
      name: 'AIMSHIPPINGCONTAINERSPRO',
      inLanguage: 'en-AU',
      keywords:
        'shipping containers for sale, buy shipping container, buy a shipping container, how much does a shipping container cost, shipping container sizes australia, 10ft shipping container for sale, 20ft shipping container for sale, 40ft shipping container for sale, 40ft shipping container price australia, used shipping containers for sale, second hand shipping containers for sale, shipping containers for sale brisbane, buy shipping container brisbane, 10ft refrigerated container australia, 10ft reefer container for sale, thermo king reefer container, portable cold room container, 20ft container swimming pool australia, shipping container pool for sale australia, above ground container pool, 20 foot office in refurbished shipping container, 20ft container office australia, 20ft high cube fixed glazing observation container, shipping container gatehouse, 20ft mobile office container with trailer, towable shipping container office, trailer mounted site office, container homes, containers at home, shipping container homes australia, 3 bedroom shipping container homes australia, shipping container home designs and plans, container home shipping, transportable buildings for sale, transportable buildings perth wa, transportable buildings brisbane qld queensland, portable building transport near me, forklift attachments for sale, forklift jib attachment, forklift lifting jib attachment, forklift tow ball attachment, attachments for forklifts, loading ramps, aluminium loading ramps, loading ramps aluminum, loading dock ramps, cattle loading ramp, loading ramps bunnings, ute canopy black 1500, 9 cubic meter skip bin walk in door, 1 ton electric forklift sideshift, portable site toilet hdpe',
      description:
        'Australian marketplace for shipping containers for sale (5ft–40ft), container homes & 3-bedroom designs ($19,900–$29,900), transportable buildings Perth WA, Brisbane & QLD w/ portable building transport, forklift jib & towball attachments ($600+), aluminium & loading dock ramps ($590+), Ute Canopies ($2,000), 9m³ Skip Bins ($3,450) & 1T Electric Forklifts ($11,500) inc. GST.',
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE_BASE_URL}/shop?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'Store',
      '@id': `${SITE_BASE_URL}/#store`,
      url: SITE_BASE_URL,
      logo: `${SITE_BASE_URL}/src/assets/images/aim_logo_emblem_1798679295947.jpg`,
      name: 'AIM SHIPPING CONTAINERS PRO',
      legalName: 'AIM SHIPPING CONTAINERS PRO',
      taxID: '52 861 734 813',
      identifier: 'ABN 52 861 734 813',
      founder: {
        '@type': 'Person',
        name: 'Louise Spackman',
      },
      description:
        'Australian yard direct sales, hire & portable building transport near me for shipping containers for sale (10ft, 20ft, 40ft), container homes & 3-bedroom plans, transportable buildings Perth WA, Brisbane, Queensland & Australia, forklift jib & tow ball attachments, aluminium loading ramps & loading dock ramps, Ute Canopies, Skip Bins & 1T Electric Forklifts.',
      foundingDate: '2025-01-08',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '8 Neil Ct',
        addressLocality: 'Tootgarook',
        addressRegion: 'VIC',
        postalCode: '3941',
        addressCountry: 'AU',
      },
      areaServed: [
        { '@type': 'Country', name: 'Australia' },
        { '@type': 'State', name: 'Victoria' },
        { '@type': 'State', name: 'Queensland' },
        { '@type': 'State', name: 'New South Wales' },
        { '@type': 'State', name: 'Western Australia' },
        { '@type': 'State', name: 'South Australia' },
        { '@type': 'State', name: 'Tasmania' },
        { '@type': 'State', name: 'Northern Territory' },
        { '@type': 'State', name: 'Australian Capital Territory' },
        { '@type': 'City', name: 'Melbourne' },
        { '@type': 'City', name: 'Geelong' },
        { '@type': 'City', name: 'Bendigo' },
        { '@type': 'City', name: 'Ballarat' },
        { '@type': 'City', name: 'Brisbane' },
        { '@type': 'City', name: 'Gold Coast' },
        { '@type': 'City', name: 'Sunshine Coast' },
        { '@type': 'City', name: 'Toowoomba' },
        { '@type': 'City', name: 'Townsville' },
        { '@type': 'City', name: 'Mackay' },
        { '@type': 'City', name: 'Rockhampton' },
        { '@type': 'City', name: 'Cairns' },
        { '@type': 'City', name: 'Sydney' },
        { '@type': 'City', name: 'Newcastle' },
        { '@type': 'City', name: 'Wollongong' },
        { '@type': 'City', name: 'Perth' },
        { '@type': 'City', name: 'Fremantle' },
        { '@type': 'City', name: 'Bunbury' },
        { '@type': 'City', name: 'Adelaide' },
        { '@type': 'City', name: 'Darwin' },
        { '@type': 'City', name: 'Hobart' },
        { '@type': 'City', name: 'Launceston' },
        { '@type': 'City', name: 'Canberra' },
      ],
      currenciesAccepted: 'AUD',
      priceRange: 'A$24.20/wk - A$29,900 inc. GST',
      paymentAccepted: 'Bank Transfer, PayID, BTC, USDT',
      email: 'sales@aimshippingcontainerspro.com',
      telephone: '+61401667279',
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: 'sales@aimshippingcontainerspro.com',
        telephone: '+61401667279',
        areaServed: 'AU',
        availableLanguage: 'en-AU',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Shipping Containers, Ute Canopies, Skip Bins, Forklifts & Transportable Buildings Australia',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Product',
              name: 'New 20ft One-Trip Shipping Container for Sale ($5,500 inc GST)',
              sku: 'AIM-20GP-NEW',
              image: `${SITE_BASE_URL}/assets/aistudio/20ft1_933b04b0.jpeg`,
              category: 'New Shipping Containers',
            },
            price: '5500',
            priceCurrency: 'AUD',
            itemCondition: 'https://schema.org/NewCondition',
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Product',
              name: '5ft Mini Container – Site Storage / Shed ($2,200 inc GST)',
              sku: 'AIM-5MINI-SHED',
              image: `${SITE_BASE_URL}/assets/aistudio/5ft1_6ef10a8c.jpeg`,
              category: '5ft Mini Containers',
            },
            price: '2200',
            priceCurrency: 'AUD',
            itemCondition: 'https://schema.org/NewCondition',
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Product',
              name: 'New 9ft Mini Container with Door and Window ($3,000 inc GST)',
              sku: 'AIM-9MINI-DW',
              image: `${SITE_BASE_URL}/assets/aistudio/9ft1_e6eb9942.jpeg`,
              category: '9ft Mini Containers',
            },
            price: '3000',
            priceCurrency: 'AUD',
            itemCondition: 'https://schema.org/NewCondition',
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Product',
              name: '10ft New One-Trip Small Storage Shipping Container ($4,300 inc GST)',
              sku: 'AIM-10GP-NEW',
              image: `${SITE_BASE_URL}/src/assets/images/container_10ft_studio_1796595526694.jpg`,
              category: '10ft Containers',
            },
            price: '4300',
            priceCurrency: 'AUD',
            itemCondition: 'https://schema.org/NewCondition',
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Product',
              name: 'New 12ft Mini Container with Roller Door ($5,200 inc GST)',
              sku: 'AIM-12MINI-RD',
              image: `${SITE_BASE_URL}/assets/aistudio/12ft1_f83205ba.jpeg`,
              category: '12ft Mini Containers',
            },
            price: '5200',
            priceCurrency: 'AUD',
            itemCondition: 'https://schema.org/NewCondition',
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Product',
              name: '40ft New High Cube Shipping Container for Sale ($7,500 inc GST)',
              sku: 'AIM-40HC-NEW',
              image: `${SITE_BASE_URL}/assets/aistudio/WhatsApp_Image_2026-12-11_at_03.42.12_70a9018b.jpeg`,
              category: '40ft Containers',
            },
            price: '7500',
            priceCurrency: 'AUD',
            itemCondition: 'https://schema.org/NewCondition',
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Product',
              name: 'Shipping Container Hire & Rental (10ft $24.20/wk, 20ft $29.70/wk, 40ft $46.20/wk inc. GST)',
              sku: 'AIM-HIRE-10FT',
              image: `${SITE_BASE_URL}/assets/aistudio/cont_rentals_6bbce8eb.jpeg`,
              category: 'Container Hire',
            },
            price: '24.20',
            priceCurrency: 'AUD',
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Product',
              name: 'Container Homes, Granny Flats & Cabins (20ft $19,900 · 40ft 1-Bedroom $29,900 inc. GST)',
              sku: 'AIM-HOME-40',
              image: `${SITE_BASE_URL}/assets/aistudio/deluxe_ac1_fbaeaa71.jpeg`,
              category: 'Container Homes',
            },
            price: '19900',
            priceCurrency: 'AUD',
            itemCondition: 'https://schema.org/NewCondition',
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Product',
              name: 'Ute Canopy – Black – 1500 Size (1770W x 1500L x 860mmH · $2,000 inc. GST · 1200–2100mm Sizes)',
              sku: 'AIM-UTE-CANOPY-1500',
              image: `${SITE_BASE_URL}/assets/aistudio/toolbox2_c4fbc702.jpeg`,
              category: 'Forklift Attachments',
            },
            price: '2000',
            priceCurrency: 'AUD',
            itemCondition: 'https://schema.org/NewCondition',
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Product',
              name: '9 Cubic Meter Skip Bin with Walk-In Door (4m³ – 12m³ Marrell Style · $3,450 inc. GST)',
              sku: 'AIM-SKIP-9M3-WLK',
              image: `${SITE_BASE_URL}/assets/aistudio/skip_a2f31b6a.jpeg`,
              category: 'Forklift Attachments',
            },
            price: '3450',
            priceCurrency: 'AUD',
            itemCondition: 'https://schema.org/NewCondition',
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Product',
              name: '1 Ton Electric Forklift with SideShift (60V/120Ah AC Drive · $11,500 inc. GST)',
              sku: 'AIM-FL-1T-ELEC',
              image: `${SITE_BASE_URL}/assets/aistudio/carlift2_6523abb8.jpeg`,
              category: 'Forklift Attachments',
            },
            price: '11500',
            priceCurrency: 'AUD',
            itemCondition: 'https://schema.org/NewCondition',
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Product',
              name: 'Aluminium Loading Ramps (2000kg – 6000kg · $590–$1,690 inc. GST)',
              sku: 'AIM-RAMP-ALU',
              image: `${SITE_BASE_URL}/assets/aistudio/ramps1_cae545b2.jpeg`,
              category: 'Forklift Attachments',
            },
            price: '590',
            priceCurrency: 'AUD',
            itemCondition: 'https://schema.org/NewCondition',
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Product',
              name: 'Forklift Container Loading Ramps ($990+), Tyne Slippers ($385+), Crane ($1,200), Jibs ($600+), Man Cage ($990), Tipping Bin ($1,299) & Sweepers ($249)',
              sku: 'AIM-FL-CRANE',
              image: `${SITE_BASE_URL}/assets/aistudio/forklift2_1ef4a368.jpeg`,
              category: 'Forklift Attachments',
            },
            price: '249',
            priceCurrency: 'AUD',
            itemCondition: 'https://schema.org/NewCondition',
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Product',
              name: 'Portable Site Toilet – HDPE ($2,100 inc. GST), Double Toilet ($5,500), Office Site ($7,500), Glass Pods ($16,500) & Dongas ($13,750+)',
              sku: 'AIM-TB-HDPE-WC',
              image: `${SITE_BASE_URL}/assets/aistudio/toilet_32b84679.jpeg`,
              category: 'Transportable Buildings',
            },
            price: '2100',
            priceCurrency: 'AUD',
            itemCondition: 'https://schema.org/NewCondition',
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Product',
              name: '10ft Refrigerated Containers – Reefers ($5,000 inc. GST)',
              sku: 'AIM-10RF-TK',
              image: `${SITE_BASE_URL}/assets/aistudio/10ft-reefer2_e48f8337.jpg`,
              category: '10ft Containers',
            },
            price: '5000',
            priceCurrency: 'AUD',
            itemCondition: 'https://schema.org/NewCondition',
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Product',
              name: '20Ft Container Swimming Pool ($6,500 inc. GST)',
              sku: 'AIM-20FT-POOL',
              image: `${SITE_BASE_URL}/assets/aistudio/20Ft-Container-Swimming-Pools_ed515fc5.webp`,
              category: '20ft Containers',
            },
            price: '6500',
            priceCurrency: 'AUD',
            itemCondition: 'https://schema.org/NewCondition',
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Product',
              name: '20 Foot Office in Refurbished Shipping Container ($7,000 inc. GST)',
              sku: 'AIM-20FT-OFFICE-RFB',
              image: `${SITE_BASE_URL}/assets/aistudio/20-foot-office-in-refurbished-shipping-container13_cbf32ecc.webp`,
              category: 'Transportable Buildings',
            },
            price: '7000',
            priceCurrency: 'AUD',
            itemCondition: 'https://schema.org/NewCondition',
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Product',
              name: '20ft High Cube Fixed Glazing Observation Container ($6,200 inc. GST)',
              sku: 'AIM-20HC-OBS',
              image: `${SITE_BASE_URL}/assets/aistudio/20ft-High-Cube-Observation-Container4_18adca88.jpg`,
              category: 'Transportable Buildings',
            },
            price: '6200',
            priceCurrency: 'AUD',
            itemCondition: 'https://schema.org/NewCondition',
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Product',
              name: '20ft Mobile Office Container With Trailer ($8,000 inc. GST)',
              sku: 'AIM-20FT-MOB-TRL',
              image: `${SITE_BASE_URL}/assets/aistudio/20ft-Mobile-Office-Container-With-Trailer1_1c26075d.jpg`,
              category: 'Transportable Buildings',
            },
            price: '8000',
            priceCurrency: 'AUD',
            itemCondition: 'https://schema.org/NewCondition',
            availability: 'https://schema.org/InStock',
          },
        ],
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_BASE_URL}/#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How much does a shipping container cost across Australian sizes (10ft, 20ft & 40ft prices)?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Across shipping container sizes Australia-wide, 5ft Mini Site Sheds are A$2,200, 9ft with Door & Window A$3,000, 10ft shipping container for sale A$4,300, 12ft Roller Door A$5,200, 20ft shipping container for sale A$5,500, and the 40ft shipping container price Australia-wide (High Cube w/ PA Door & LEDs) is A$7,500 inc. GST—plus depot enquiries for used & second hand shipping containers for sale in Brisbane, Perth WA, Melbourne, Sydney & Adelaide.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do you sell forklift jib attachments, forklift tow ball attachments, aluminium loading ramps & loading dock ramps?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Our forklift attachments for sale include forklift tow ball attachments w/ lifting jib ($600), short/long forklift jib attachments ($799–$1,399), Forklift Crane ($1,200), Aluminium Loading Ramps 2000kg–6000kg ($590–$1,690 inc. GST) outlasting light retail Bunnings loading ramps, Steel Container & Loading Dock Ramps ($990–$2,750), Black 1500 Ute Canopies ($2,000), 9m³ Walk-In Skip Bins ($3,450) & 1T Electric Forklifts ($11,500) inc. GST.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do you supply transportable buildings Perth WA & Brisbane QLD plus portable building transport near me?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. We stock transportable buildings for sale across Perth WA, Brisbane, Queensland, Melbourne, Sydney & Adelaide (HDPE Toilets $2,100, Double Toilet $5,500, Folding Offices $6,200–$10,500, Glazed Site Office $7,500, Glass Pods $16,500 & Dongas $13,750+) with tilt-tray, side-loader & Hiab crane portable building transport near me.',
          },
        },
        {
          '@type': 'Question',
          name: 'What container homes, designs, plans & 3 bedroom shipping container homes are available in Australia?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Turnkey container homes for sale start at A$19,900 (20ft Cabin) and A$29,900 (40ft 1-Bedroom Timber-Lined Home) inc. GST with nationwide container home shipping. Custom designs for shipping container homes, shipping container home designs and plans, and multi-module 3 bedroom shipping container homes Australia-wide are also quoted on request.',
          },
        },
      ],
    },
  ],
};

const FAVICON_DATA_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%230B0F17'/%3E%3Crect x='5' y='8' width='22' height='16' rx='1.5' fill='none' stroke='%23D4AF37' stroke-width='2'/%3E%3Cpath d='M10 8v16M16 8v16M22 8v16' stroke='%23F3DE9D' stroke-width='1.8'/%3E%3C/svg%3E";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-AU">
      <head>
        <link rel="icon" type="image/svg+xml" href={FAVICON_DATA_URI} />
        <link
          rel="apple-touch-icon"
          href="/src/assets/images/aim_logo_emblem_1798679295947.jpg"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;0,800;0,900;1,600;1,700;1,800&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
      </head>
      <body className="bg-[#F7F5F0] text-[#111827] antialiased selection:bg-[#0B0F17] selection:text-[#E5C158]">
        {children}
      </body>
    </html>
  );
}
