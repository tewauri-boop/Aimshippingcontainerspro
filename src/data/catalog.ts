import {
  CategoryId,
  CategorySeoMeta,
  CategorySlug,
  ContainerProduct,
  DepotLocation,
  OrderRecord,
  PaymentMethod,
  SubcategoryId,
} from '../types';

export const BUSINESS_INFO = {
  brandName: 'AIM Shipping Containers Pro',
  shortMark: 'AIM',
  holderName: 'Louise Spackman',
  abn: '52 861 734 813',
  abnLookupUrl: 'https://abr.business.gov.au/ABN/View?abn=52861734813',
  streetAddress: '8 Neil Ct, Tootgarook VIC 3941',
  tagline:
    'New one-trip & mini shipping containers, rental hire, forklift attachments, transportable buildings, and container homes delivered Australia-wide.',
  email: 'sales@aimshippingcontainerspro.com',
  whatsappDisplay: '+61 401 667 279',
  whatsappDigits: '61401667279',
  hqLocation: '8 Neil Ct, Tootgarook VIC 3941, Australia',
  foundedDate: '8 January 2025',
  country: 'Australia',
  currency: 'AUD',
  paymentMethods: ['Bank Transfer', 'PayID'] as PaymentMethod[],
  depots: [
    'Melbourne (VIC)',
    'Brisbane (QLD)',
    'Sydney (NSW)',
    'Adelaide (SA)',
    'Perth (WA)',
  ] as DepotLocation[],
};

export const HERO_IMAGE = '/src/assets/images/hero_luxury_container_showcase_1797903107596.jpg';
export const DEPOT_BANNER_IMAGE = '/src/assets/images/about_luxury_depot_banner_1797903108791.jpg';
export const COAST_TO_COAST_IMAGE =
  '/src/assets/images/coast_to_coast_ocean_containers_1798034888912.jpg';

export interface HeroSlideImage {
  src: string;
  alt: string;
  objectPosition: string;
}

export const HERO_SLIDESHOW_IMAGES: HeroSlideImage[] = [
  {
    src: '/assets/aistudio/pexels-robertkso-14392678_66012764.jpg',
    alt: 'Ocean-going container ship crossing the horizon at golden sunset',
    objectPosition: 'object-[50%_68%]',
  },
  {
    src: '/assets/aistudio/pexels-kelly-6595786_7444e825.jpg',
    alt: 'Container vessel docked under blue port gantry cranes ready for unloading',
    objectPosition: 'object-[50%_52%]',
  },
];

export interface AustralianDeliveryRegion {
  id: string;
  regionLabel: string;
  citiesCovered: string;
  dispatchDepot: DepotLocation;
  transportWindow: string;
  highlightCopy: string;
}

export const AUSTRALIAN_DELIVERY_REGIONS: AustralianDeliveryRegion[] = [
  {
    id: 'vic-melb',
    regionLabel: 'Victoria (Melbourne, Geelong & Bendigo)',
    citiesCovered: 'Melbourne, Tootgarook, Geelong, Bendigo, Ballarat & Regional Victoria',
    dispatchDepot: 'Melbourne (VIC)',
    transportWindow: '1–3 business days',
    highlightCopy:
      'Containers, transportable buildings and forklift gear for metro Melbourne, the Mornington Peninsula and regional Victoria.',
  },
  {
    id: 'qld-brisbane-se',
    regionLabel: 'South East Queensland (Brisbane & Gold Coast)',
    citiesCovered: 'Brisbane, Gold Coast, Sunshine Coast, Ipswich & Toowoomba (QLD)',
    dispatchDepot: 'Brisbane (QLD)',
    transportWindow: '1–3 business days',
    highlightCopy:
      'Metro and hinterland deliveries by tilt-tray, side-loader or crane truck from the Brisbane depot.',
  },
  {
    id: 'qld-north',
    regionLabel: 'North & Central Queensland',
    citiesCovered: 'Townsville, Mackay, Rockhampton, Bundaberg & Cairns (QLD)',
    dispatchDepot: 'Brisbane (QLD)',
    transportWindow: '3–6 business days',
    highlightCopy:
      'Longer-haul loads to coastal and inland Queensland, scheduled with your site contact before dispatch.',
  },
  {
    id: 'nsw-act',
    regionLabel: 'New South Wales & Canberra (ACT)',
    citiesCovered: 'Sydney, Newcastle, Wollongong, Central Coast & Canberra (ACT)',
    dispatchDepot: 'Sydney (NSW)',
    transportWindow: '1–4 business days',
    highlightCopy:
      'Deliveries to Sydney, the Hunter, the Illawarra and the ACT, with photos checked first for tight access.',
  },
  {
    id: 'wa-perth',
    regionLabel: 'Western Australia (Perth WA & Regional)',
    citiesCovered: 'Perth, Fremantle, Bunbury, Kalgoorlie, Geraldton & Regional WA',
    dispatchDepot: 'Perth (WA)',
    transportWindow: '1–4 business days',
    highlightCopy:
      'Stock dispatched within WA, including site offices and storage for building, farm and mining projects.',
  },
  {
    id: 'sa-nt-tas',
    regionLabel: 'SA, Darwin (NT) & Tasmania',
    citiesCovered: 'Adelaide, South Australia, Darwin, Alice Springs (NT), Hobart & Launceston (TAS)',
    dispatchDepot: 'Adelaide (SA)',
    transportWindow: '2–7 business days',
    highlightCopy:
      'South Australian deliveries, plus coordinated freight to Darwin, Alice Springs and Tasmania.',
  },
];

export const CATEGORY_SEO_DIRECTORY: CategorySeoMeta[] = [
  {
    slug: 'new-shipping-containers',
    path: '/new-shipping-containers',
    label: 'New Shipping Containers',
    priceSummary: '10ft $4,300 · 20ft $5,500 · 40ft HC $7,500 (inc. GST)',
    image: '/assets/aistudio/20ft2_d9bfdd7f.jpeg',
    imageAlt: 'New one-trip 20ft beige steel shipping container CICU 769575 in Australian depot yard',
  },
  {
    slug: '5ft-mini-containers',
    path: '/5ft-mini-containers',
    label: '5ft Mini Containers',
    priceSummary: 'Site Storage / Shed · $2,200 inc. GST',
    image: '/assets/aistudio/5ft1_6ef10a8c.jpeg',
    imageAlt: '5ft Mini Container Site Storage Shed LYP5-10222 with double cargo doors and welded lockbox',
  },
  {
    slug: '9ft-mini-containers',
    path: '/9ft-mini-containers',
    label: '9ft Mini Containers',
    priceSummary: 'Door & Window · $3,000 inc. GST',
    image: '/assets/aistudio/9ft1_e6eb9942.jpeg',
    imageAlt:
      'New 9ft mini container GMPU 906209 with side personnel door, barred sliding window, cargo doors, and forklift pockets',
  },
  {
    slug: '10ft-shipping-containers',
    path: '/10ft-shipping-containers',
    label: '10ft Containers',
    priceSummary: 'New $4,300 inc. GST · Hire from $24.20/wk (inc. GST)',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_03.47.49_857f4d5a.jpeg',
    imageAlt: 'Sand beige 10ft small corrugated steel storage container with double cargo doors and steel lockbox',
  },
  {
    slug: '12ft-mini-containers',
    path: '/12ft-mini-containers',
    label: '12ft Mini Containers',
    priceSummary: 'New 12ft Roller Door $5,200 inc. GST',
    image: '/assets/aistudio/12ft1_f83205ba.jpeg',
    imageAlt: 'New 12ft mini container LYP12-11303 with white roller door and front forklift pockets',
  },
  {
    slug: '20ft-shipping-containers',
    path: '/20ft-shipping-containers',
    label: '20ft Containers',
    priceSummary: 'New $5,500 inc. GST · Hire from $29.70/wk (inc. GST)',
    image: '/assets/aistudio/20ft1_933b04b0.jpeg',
    imageAlt: '20ft General Purpose new one-trip container CICU 769623 with galvanised locking bars and lockbox',
  },
  {
    slug: '40ft-shipping-containers',
    path: '/40ft-shipping-containers',
    label: '40ft Containers',
    priceSummary: 'New 40ft HC $7,500 inc. GST · Hire from $46.20/wk (inc. GST)',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_03.42.12_70a9018b.jpeg',
    imageAlt: 'Beige 40ft New High Cube shipping container with personnel door and forklift pockets in depot yard',
  },
  {
    slug: 'container-homes',
    path: '/container-homes',
    label: 'Container Homes',
    priceSummary: 'From $19,900 inc. GST (20ft Cabin $19,900 · 40ft Home $29,900)',
    image: '/assets/aistudio/conhome6_b1db76f0.jpg',
    imageAlt:
      'Matte-white 40ft corrugated shipping container home exterior featuring two black-framed sliding glass patio doors, central entry door, and carriage wall lights',
  },
  {
    slug: 'shipping-container-hire',
    path: '/shipping-container-hire',
    label: 'Container Hire & Rental',
    priceSummary: '10ft from $24.20/wk · 20ft from $29.70/wk · 40ft from $46.20/wk (inc. GST)',
    image: '/assets/aistudio/cont_rentals_6bbce8eb.jpeg',
    imageAlt: 'Stacked sand-beige 10ft, 20ft and 40ft shipping containers lined in Australian rental depot yard',
  },
  {
    slug: 'forklift-attachments-for-sale',
    path: '/forklift-attachments-for-sale',
    label: 'Forklift Attachments',
    priceSummary:
      'Sweepers $249 · Slippers $385+ · Alloy Ramps $590+ · Jibs $600+ · Ute Canopy $2,000 · 9m³ Skip $3,450 · 1T Forklift $11,500 (inc. GST)',
    image: '/assets/aistudio/forklift2_1ef4a368.jpeg',
    imageAlt: 'Galvanised telescopic forklift crane jib attachment mounted on forklift tynes with red swivel hook',
  },
  {
    slug: 'transportable-buildings-for-sale',
    path: '/transportable-buildings-for-sale',
    label: 'Transportable Buildings',
    priceSummary:
      'HDPE Site Toilet $2,100 · Double Toilet $5,500 · Folding $6,200–$10,500 · Glass Pods $16,500 (inc. GST)',
    image: '/assets/aistudio/office1_04ca21ed.jpeg',
    imageAlt:
      'Charcoal steel framed Transportable Office Site cabin with insulated white panels and full-height sliding glass doors',
  },
];

export function isCategorySlug(value: string): value is CategorySlug {
  return CATEGORY_SEO_DIRECTORY.some((c) => c.slug === value);
}

export interface CategoryTreeItem {
  id: CategoryId;
  label: string;
  description: string;
  startingPriceAud: number;
  subcategories: {
    id: SubcategoryId;
    label: string;
    shortDesc: string;
  }[];
}

export const SHOP_TAXONOMY: CategoryTreeItem[] = [
  {
    id: 'new-containers',
    label: 'New Shipping Containers',
    description:
      'One-trip cargo & mini shipping containers for sale Australia-wide: 5ft Mini ($2,200 inc. GST), 9ft Door & Window ($3,000 inc. GST), 10ft New ($4,300 inc. GST), 12ft Roller Door ($5,200 inc. GST), 20ft New ($5,500 inc. GST), and 40ft High Cube ($7,500 inc. GST).',
    startingPriceAud: 2200,
    subcategories: [
      { id: '5ft-new', label: '5ft Mini Site Storage / Shed ($2,200)', shortDesc: 'Double-door lockup shed inc. GST' },
      { id: '9ft-new', label: '9ft Mini w/ Door & Window ($3,000)', shortDesc: 'PA door + barred window + cargo doors inc. GST' },
      { id: '10ft-new', label: '10ft New ($4,300 inc. GST)', shortDesc: 'Small storage container' },
      { id: '12ft-new', label: '12ft Mini Roller Door ($5,200)', shortDesc: 'New mini container w/ roller door inc. GST' },
      { id: '20ft-new', label: '20ft New ($5,500 inc. GST)', shortDesc: 'One-trip 20ft container inc. GST' },
      { id: '40ft-new', label: '40ft High Cube ($7,500 inc. GST)', shortDesc: 'Extra-height 12.19m High Cube storage' },
    ],
  },
  {
    id: 'container-homes',
    label: 'Container Homes, Granny Flats & Cabins ($19,900+)',
    description:
      'Australia\'s most affordable turnkey shipping container homes, granny flats & cabins: 20ft Cabin $19,900 inc. GST and complete 40ft 1-Bedroom Timber-Lined Home $29,900 inc. GST.',
    startingPriceAud: 19900,
    subcategories: [
      {
        id: 'container-homes-custom',
        label: 'Container Homes & Granny Flats ($19,900–$29,900)',
        shortDesc: '20ft Cabins $19,900 & 40ft 1-Bed Homes $29,900 inc. GST',
      },
    ],
  },
  {
    id: 'container-hire',
    label: 'Container Hire & Rental (Weekly Inc. GST)',
    description:
      'Shipping container rental & hire: 10ft from $24.20/wk, 20ft from $29.70/wk, and 40ft from $46.20/wk inc. GST.',
    startingPriceAud: 24.2,
    subcategories: [
      {
        id: 'hire-units',
        label: '10ft, 20ft & 40ft Weekly Hire / Rental',
        shortDesc: '$24.20/wk, $29.70/wk & $46.20/wk inc. GST',
      },
    ],
  },
  {
    id: 'forklift-attachments',
    label: 'Forklifts, Canopies, Skip Bins & Ramps (Inc. GST)',
    description:
      'Black Ute Canopies (1500 size $2,000 · 1200–2100mm sizes), 1 Ton Electric Forklift w/ SideShift ($11,500), 9m³ Walk-In Marrell Skip Bins ($3,450 · 4m³–12m³ sizes), aluminium loading ramps (2000kg $590 to 6000kg $1,690), container loading ramps ($990–$2,750), tyne slippers ($385–$829), Forklift Crane ($1,200), jibs & beams ($600–$2,200), man cages ($990), tipping bins ($1,299) & sweepers ($249).',
    startingPriceAud: 249,
    subcategories: [
      {
        id: 'forklift-electric-forklifts',
        label: '1 Ton Electric Forklift w/ SideShift ($11,500)',
        shortDesc: '60V/120Ah AC Drive, 240V charger, 5 cells inc. GST',
      },
      {
        id: 'forklift-ramps-slippers',
        label: 'Aluminium & Container Ramps ($590+) · Tyne Slippers ($385+)',
        shortDesc: '2000kg–6000kg alloy ramps, 6t–8t container ramps & fork slippers',
      },
      {
        id: 'forklift-jibs-spreaders',
        label: 'Forklift Crane ($1,200), Jibs ($600+) & Spreader Beams ($2,200)',
        shortDesc: 'Tilting telescopic crane, towball jibs & 9000kg beams',
      },
      {
        id: 'forklift-cages-bins',
        label: 'Safety Man Cages ($990), Tipping Bins ($1,299) & Sweepers ($249)',
        shortDesc: 'AS-compliant work cages, skip bins & linkage hitches',
      },
    ],
  },
  {
    id: 'transportable-buildings',
    label: 'Transportable Buildings, Toilets, Site Offices & Dongas (Inc. GST)',
    description:
      'Portable HDPE site toilet ($2,100), double transportable toilet units ($5,500), folding & insulated site offices ($6,200–$10,500), glazed office site cabins ($7,500), glass-front sales office pods ($16,500) & dongas ($13,750–$18,990) inc. GST.',
    startingPriceAud: 2100,
    subcategories: [
      {
        id: 'transportable-offices-pods',
        label: 'Folding ($6,200–$10,500), Office Site ($7,500) & Glass Pods ($16,500)',
        shortDesc: 'Folding offices, glazed cabins & rounded glass-front pods',
      },
      {
        id: 'transportable-ablution-donga',
        label: 'HDPE Toilet ($2,100), Double Toilet ($5,500) & Dongas ($13,750+)',
        shortDesc: 'Self-contained HDPE site toilets, twin cubicles & cabins',
      },
    ],
  },
];

export const CONTAINER_PRODUCTS: ContainerProduct[] = [
  {
    id: 'prod-20ft-new',
    slug: '20ft-new-shipping-container',
    name: '20ft New One-Trip Container',
    sku: 'AIM-20GP-NEW',
    categoryId: 'new-containers',
    categoryLabel: 'New Shipping Containers',
    categorySlugs: ['new-shipping-containers', '20ft-shipping-containers'],
    subcategoryId: '20ft-new',
    subcategoryLabel: '20ft New ($5,500 inc. GST)',
    priceAud: 5500,
    priceLabelOverride: 'AUD inc. GST',
    sizeFt: 20,
    tag: 'One-Trip · $5,500 inc. GST',
    featured: true,
    shortDescription:
      '20ft New One-Trip shipping container for A$5,500 (inc. GST). New one-trip cargo container across Melbourne, Brisbane QLD, Sydney, Adelaide & Perth WA.',
    fullDescription:
      'New 20ft shipping container for sale at A$5,500 inc. GST. It arrives in Australia after a single cargo trip, with a factory steel lockbox, easy-open doors and a 28mm marine plywood floor.',
    image: '/assets/aistudio/20ft1_933b04b0.jpeg',
    imageAlt: 'New one-trip 20ft beige corrugated steel shipping container CICU 769623 with galvanised door gear and lockbox',
    gallery: [
      {
        src: '/assets/aistudio/20ft1_933b04b0.jpeg',
        alt: 'Front and side exterior view of 20ft new one-trip shipping container with lockbox and weight markings',
      },
      {
        src: '/assets/aistudio/20ft2_d9bfdd7f.jpeg',
        alt: 'Full-length exterior view of 20ft new one-trip shipping container CICU 769575 showing doors and lockbox',
      },
      {
        src: '/assets/aistudio/20ft3_a0a96e4c.jpeg',
        alt: 'Clean bright white painted corrugated steel interior and roof tie-down rings of 20ft new container',
      },
    ],
    depots: ['Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)', 'Perth (WA)'],
    variants: [
      {
        id: '20ft-new-gp',
        label: '20ft New One-Trip Standard (2.59m High)',
        condition: 'New One-Trip',
        priceAud: 5500,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '6,058 × 2,438 × 2,591 mm',
      internalDimensions: '5,898 × 2,352 × 2,393 mm',
      doorOpening: '2,340 × 2,280 mm',
      tareWeight: '2,100 kg',
      maxPayload: '28,380 kg (30,480 kg Max Gross)',
      cubicCapacity: '33.2 m³',
      flooring: '28mm Marine Grade Plywood',
      steelGrade: 'SPA-H Corten Anti-Corrosive Steel',
      lockBox: 'Factory Welded Steel Lockbox',
    },
  },
  {
    id: 'prod-20ft-swimming-pool',
    slug: '20ft-container-swimming-pool',
    name: '20Ft Container Swimming Pool',
    sku: 'AIM-20FT-POOL',
    categoryId: 'new-containers',
    categoryLabel: '20ft Containers',
    categorySlugs: ['20ft-shipping-containers', 'new-shipping-containers'],
    subcategoryId: '20ft-new',
    subcategoryLabel: '20ft Container Pool ($6,500 inc. GST)',
    priceAud: 6500,
    priceLabelOverride: 'AUD inc. GST',
    sizeFt: 20,
    tag: 'Turnkey Pool · $6,500 inc. GST',
    featured: true,
    shortDescription:
      'Architectural 20ft Shipping Container Swimming Pool finished in matte charcoal steel with composite timber decking, recessed entry steps, stainless ladder, manual cover reel, and ventilated pump-room doors — A$6,500 inc. GST.',
    fullDescription:
      'Ready-to-deliver 20ft Shipping Container Swimming Pool priced at A$6,500 AUD inc. GST. Engineered inside a heavy-duty corrugated steel 20ft container shell finished in matte anthracite charcoal, paired with a sky-blue waterproof pool basin, composite timber top coping, integrated deck platform, and recessed side timber entry steps. Complete with a polished stainless steel pool ladder with non-slip treads, wall skimmer box, return jets, exterior weatherproof power outlet, end-mounted stainless manual pool cover roller reel with hand wheel, and lockable original double cargo doors converted into a louvered plant & filtration room with galvanised cam-locking bars. Compact above-ground footprint designed for quick crane/tilt-tray placement in backyards, coastal homes, Airbnbs, and modular developments (buyers should confirm local Australian council pool fencing requirements prior to filling).',
    image: '/assets/aistudio/20Ft-Container-Swimming-Pools_ed515fc5.webp',
    imageAlt:
      'Charcoal 20ft container swimming pool featuring recessed timber steps, deck platform, stainless ladder, and louvered equipment room doors',
    gallery: [
      {
        src: '/assets/aistudio/20Ft-Container-Swimming-Pools_ed515fc5.webp',
        alt: 'Three-quarter view of 20ft container swimming pool showing charcoal corrugated steel walls, recessed composite timber entry steps, deck platform, stainless steel ladder, and ventilated equipment room doors',
      },
      {
        src: '/assets/aistudio/20Ft-Container-Swimming-Pools1_8621443c.webp',
        alt: 'Elevated view of 20ft shipping container swimming pool with sky-blue water liner, composite timber coping, stainless steel entry ladder, and end-mounted cover roller reel',
      },
      {
        src: '/assets/aistudio/20Ft-Container-Swimming-Pools2_1505838a.webp',
        alt: 'Side exterior view of charcoal 20ft container pool highlighting stainless manual pool cover hand wheel, timber rim coping, and weatherproof exterior power outlet',
      },
      {
        src: '/assets/aistudio/20Ft-Container-Swimming-Pools3_564149da.webp',
        alt: 'Close-up of repurposed double steel container doors forming a lockable louvered pump and filtration equipment bay with galvanised locking bars',
      },
      {
        src: '/assets/aistudio/20Ft-Container-Swimming-Pools4_16ed0448.webp',
        alt: 'Overhead view looking into the smooth sky-blue 20ft container swimming pool showing stainless steel ladder treads, wall skimmer, and circulation return jets',
      },
    ],
    depots: ['Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)', 'Perth (WA)'],
    variants: [
      {
        id: '20ft-pool-charcoal',
        label: '20ft Container Swimming Pool — Charcoal / Composite Timber Finish',
        condition: 'New One-Trip',
        priceAud: 6500,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '6,058 × 2,438 × 1,500 mm (approx. pool height)',
      internalDimensions: '5,000 × 2,200 × 1,350 mm (approx. swim zone)',
      doorOpening: 'Lockable Double Plant-Room Doors w/ Louver Vent',
      tareWeight: '2,600 kg (approx. dry weight)',
      maxPayload: 'Self-Supporting Steel Frame (Crane/Tilt-Tray Placement)',
      cubicCapacity: '14,500 L (approx. water volume)',
      flooring: 'Smooth Sky-Blue Waterproof Pool Liner & Shell',
      steelGrade: 'Matte Charcoal Corrugated Steel w/ Composite Timber Trim',
      lockBox: 'Galvanised Cam-Locking Plant Room Bars',
    },
    specOverrides: [
      { label: 'Product Type', value: 'Above-Ground 20ft Shipping Container Swimming Pool' },
      { label: 'Price (AUD Inc. GST)', value: '$6,500 inc. GST (Ex-Depot Dispatch)' },
      { label: 'Exterior Finish', value: 'Matte Anthracite Charcoal Steel & Composite Timber Coping' },
      { label: 'Entry & Decking', value: 'Recessed Timber Steps, Top Deck Platform & Stainless Ladder' },
      { label: 'Interior Basin', value: 'Sky-Blue Waterproof Liner w/ Skimmer & Return Jets' },
      { label: 'Cover System', value: 'End-Mounted Stainless Manual Cover Roller Reel w/ Hand Wheel' },
      { label: 'Equipment Bay', value: 'Lockable Louvered Plant-Room Doors (Original Cargo End)' },
      { label: 'Electrical', value: 'Exterior Weatherproof Power Outlet Fitted' },
      { label: 'Installation Note', value: 'Confirm local AU council pool barrier/fencing requirements' },
    ],
  },
  {
    id: 'prod-40ft-hc-new',
    slug: '40ft-new-high-cube-container',
    name: '40ft New High Cube Container',
    sku: 'AIM-40HC-NEW',
    categoryId: 'new-containers',
    categoryLabel: 'New Shipping Containers',
    categorySlugs: ['new-shipping-containers', '40ft-shipping-containers'],
    subcategoryId: '40ft-new',
    subcategoryLabel: '40ft High Cube ($7,500 inc. GST)',
    priceAud: 7500,
    priceLabelOverride: 'AUD inc. GST',
    sizeFt: 40,
    tag: 'One-Trip · $7,500 inc. GST',
    featured: true,
    shortDescription:
      '40ft New High Cube Container (2.90m high) for A$7,500 (inc. GST) with personnel access door, interior LED ceiling lighting, double cargo doors, and forklift pockets.',
    fullDescription:
      'Flagship 40ft New High Cube Container in Australia at A$7,500 inc. GST with a generous 76.4 m³ capacity. Finished in clean light beige steel inside and out, featuring a keyed steel personnel access (PA) door, exterior electrical box, twin linear ceiling lights down the full length, heavy-duty coated floor, rear double cargo doors, and base forklift pockets.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_03.42.12_70a9018b.jpeg',
    imageAlt:
      'Beige 40ft New High Cube container exterior showing personnel access door, lever handle, exterior switch box, and base forklift pockets',
    gallery: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_03.42.12_70a9018b.jpeg',
        alt: 'Front-left 3/4 exterior view of 40ft New High Cube container showing personnel door, exterior junction box, and base forklift pockets',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_03.42.12__1__883d8e94.jpeg',
        alt: 'Front-right 3/4 exterior view of 40ft New High Cube container in depot yard with personnel door and corner castings',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_03.42.13_8698b481.jpeg',
        alt: 'Interior full-length view of 40ft New High Cube container showing twin ceiling LED batten lights, painted steel walls, floor, and rear double cargo doors',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_03.47.49__1__535aa88c.jpeg',
        alt: '40ft New High Cube container positioned on tilt-tray delivery trailer ready for nationwide Australian dispatch',
      },
    ],
    depots: ['Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)', 'Perth (WA)'],
    variants: [
      {
        id: '40ft-new-hc-std',
        label: '40ft New High Cube Container (PA Door, Lighting & Cargo Doors)',
        condition: 'New One-Trip',
        priceAud: 7500,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '12,192 × 2,438 × 2,896 mm',
      internalDimensions: '12,032 × 2,352 × 2,698 mm',
      doorOpening: 'Keyed PA Entry Door + Rear Double Cargo Doors',
      tareWeight: '3,940 kg',
      maxPayload: '28,560 kg',
      cubicCapacity: '76.4 m³',
      flooring: 'Heavy-Duty Coated Commercial Container Floor',
      steelGrade: 'SPA-H Corrugated Corten Steel',
      lockBox: 'Keyed Lever Lockset + Base Forklift Pockets',
    },
    specOverrides: [
      { label: 'Price (AUD Inc. GST)', value: '$7,500 inc. GST (Ex-Depot Dispatch)' },
      { label: 'Doors & Access', value: 'Keyed Steel Personnel Access Door + Full End Double Cargo Doors' },
      { label: 'Lighting & Finish', value: 'Twin Linear Ceiling Batten Lights + Bright White/Beige Interior' },
      { label: 'Handling & Lift', value: 'ISO Corner Castings + Built-In Base Forklift Pockets' },
    ],
  },
  {
    id: 'prod-10ft-new',
    slug: '10ft-new-shipping-container',
    name: '10ft New One-Trip Container',
    sku: 'AIM-10GP-NEW',
    categoryId: 'new-containers',
    categoryLabel: 'New Shipping Containers',
    categorySlugs: ['new-shipping-containers', '10ft-shipping-containers'],
    subcategoryId: '10ft-new',
    subcategoryLabel: '10ft New ($4,300 inc. GST)',
    priceAud: 4300,
    priceLabelOverride: 'AUD inc. GST',
    sizeFt: 10,
    tag: 'Small Container · $4,300 inc. GST',
    featured: true,
    shortDescription:
      '10ft New One-Trip shipping container for A$4,300 (inc. GST). Small storage shipping container with factory lockbox and forklift pockets.',
    fullDescription:
      'Factory-built 10ft shipping container at A$4,300 inc. GST. Its short footprint suits tight residential driveways, narrow urban blocks and lockable tool storage on building sites.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_03.47.49_857f4d5a.jpeg',
    imageAlt: 'Sand beige 10ft corrugated steel shipping container MWLU 350004 with double cargo doors, locking bars, and steel lockbox',
    depots: ['Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)', 'Perth (WA)'],
    variants: [
      {
        id: '10ft-new-gp',
        label: '10ft New One-Trip Small Storage Container',
        condition: 'New One-Trip',
        priceAud: 4300,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '2,991 × 2,438 × 2,591 mm',
      internalDimensions: '2,831 × 2,350 × 2,390 mm',
      doorOpening: '2,340 × 2,280 mm',
      tareWeight: '1,300 kg',
      maxPayload: '8,860 kg',
      cubicCapacity: '15.9 m³',
      flooring: '28mm Marine Grade Plywood',
      steelGrade: 'SPA-H Corten Steel',
      lockBox: 'Factory Heavy-Duty Steel Lockbox',
    },
  },
  {
    id: 'prod-10ft-reefer',
    slug: '10ft-refrigerated-containers-reefers',
    name: '10ft Refrigerated Containers – Reefers',
    sku: 'AIM-10RF-TK',
    categoryId: 'new-containers',
    categoryLabel: '10ft Containers',
    categorySlugs: ['10ft-shipping-containers', 'new-shipping-containers'],
    subcategoryId: '10ft-new',
    subcategoryLabel: '10ft Reefer ($5,000 inc. GST)',
    priceAud: 5000,
    priceLabelOverride: 'AUD inc. GST',
    sizeFt: 10,
    tag: 'Reefer · Thermo King · $5,000 inc. GST',
    featured: true,
    shortDescription:
      '10ft Refrigerated Container (Reefer) fitted with a Thermo King cooling unit, digital temperature controller, R452A refrigerant, stainless insulated interior, and aluminium T-bar airflow floor — A$5,000 inc. GST.',
    fullDescription:
      'Compact 10ft Refrigerated Shipping Container (ISO Type 12R1, Unit ID ALLU 900634 7) priced at A$5,000 AUD inc. GST. Powered by a front-mounted Thermo King refrigeration plant with digital control panel, coiled shore-power cable, and R452A refrigerant. Built with clean white insulated panels, heavy-duty twin rear doors with four galvanised locking bars and black weather-tight rubber seals, a food-grade stainless steel interior baffle wall, extruded aluminium T-bar floor for even cold-air circulation, ISO corner castings, and integrated base forklift pockets. Offers 12.5 m³ (441 cu.ft) internal capacity with a 10,160 kg max gross rating and 8,100 kg net payload — ideal for hospitality cold rooms, catering, farms, seafood/produce storage, florists, pharmaceuticals, and mobile event refrigeration.',
    image: '/assets/aistudio/10ft-reefer2_e48f8337.jpg',
    imageAlt:
      'White 10ft Refrigerated Container Reefer ALLU 900634 7 with Thermo King cooling unit and base forklift pockets',
    gallery: [
      {
        src: '/assets/aistudio/10ft-reefer2_e48f8337.jpg',
        alt: 'Front three-quarter view of 10ft refrigerated reefer container ALLU 900634 7 showing Thermo King unit, insulated side wall, and forklift pockets',
      },
      {
        src: '/assets/aistudio/10ft-reefer_b8713827.jpg',
        alt: 'Straight-on front view of Thermo King electric refrigeration unit, digital control panel, R452A label, and coiled yellow power cable',
      },
      {
        src: '/assets/aistudio/10ft-reefer12_edf3aec8.jpg',
        alt: 'Rear three-quarter view of 10ft reefer container showing white insulated steel walls and twin rear locking doors',
      },
      {
        src: '/assets/aistudio/10ft-reefer4_9e93f90f.jpg',
        alt: 'Rear cargo doors of 10ft reefer ALLU 900634 7 showing 12R1 code, 10,160 kg max gross, 2,060 kg tare, 8,100 kg net payload, and 12.5 m3 capacity',
      },
      {
        src: '/assets/aistudio/10ft-reefer5_d19a0485.jpg',
        alt: 'Interior view of 10ft refrigerated container showing smooth stainless insulated walls, upper airflow baffle grille, and aluminium T-bar floor',
      },
    ],
    depots: ['Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)', 'Perth (WA)'],
    variants: [
      {
        id: '10ft-reefer-tk',
        label: '10ft Refrigerated Container (Reefer) — Thermo King Unit',
        condition: 'New One-Trip',
        priceAud: 5000,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '2,991 × 2,438 × 2,591 mm',
      internalDimensions: '2,400 × 2,285 × 2,280 mm (approx.)',
      doorOpening: '2,285 × 2,260 mm (twin insulated doors)',
      tareWeight: '2,060 kg',
      maxPayload: '8,100 kg (Max Gross 10,160 kg)',
      cubicCapacity: '12.5 m³ (441 cu.ft)',
      flooring: 'Extruded Aluminium T-Bar Airflow Floor',
      steelGrade: 'Insulated White Panels w/ Stainless Interior Lining',
      lockBox: '4× Galvanised Locking Bars w/ Rubber Weather Seals',
    },
    specOverrides: [
      { label: 'Unit Type / Code', value: '10ft Refrigerated Container – Reefer (ISO 12R1)' },
      { label: 'Unit Reference', value: 'ALLU 900634 7 (Bureau Veritas Certified Frame)' },
      { label: 'Price (AUD Inc. GST)', value: '$5,000 inc. GST (Ex-Depot Dispatch)' },
      { label: 'Refrigeration Machinery', value: 'Thermo King Electric Unit w/ Digital Controller' },
      { label: 'Refrigerant', value: 'R452A (Coiled Power Cable Included)' },
      { label: 'Max Gross / Tare / Net', value: '10,160 kg Gross · 2,060 kg Tare · 8,100 kg Net' },
      { label: 'Internal Capacity', value: '12.5 m³ (441 cu.ft)' },
      { label: 'Interior & Floor', value: 'Stainless Steel Insulated Lining & Aluminium T-Bar Floor' },
      { label: 'Handling', value: 'ISO Corner Castings & Integrated Base Forklift Pockets' },
    ],
  },
  {
    id: 'prod-12ft-roller-door',
    slug: '12ft-new-mini-container-roller-door',
    name: 'New 12ft Mini Container with Roller Door',
    sku: 'AIM-12MINI-RD',
    categoryId: 'new-containers',
    categoryLabel: '12ft Mini Containers',
    categorySlugs: ['12ft-mini-containers', 'new-shipping-containers'],
    subcategoryId: '12ft-new',
    subcategoryLabel: '12ft Mini Roller Door ($5,200)',
    priceAud: 5200,
    priceLabelOverride: 'AUD inc. GST',
    sizeFt: 12,
    tag: 'New · Roller Door · $5,200 inc GST',
    featured: true,
    shortDescription:
      'New 12ft Mini Container with Roller Door for A$5,200 inc. GST. Features front & rear forklift pockets, corner lifting lugs, internal lashing rings, and marine plywood floor.',
    fullDescription:
      'Compact new 12ft mini storage container fitted with a full-width corrugated roller door (Unit stencil LYP12-11303). Built with heavy-duty Corten steel corrugated walls, bright white painted interior, dark marine plywood floor, twin front internal tie-down rings, ventilation louver, and integrated forklift pockets on both front and rear ends for effortless yard positioning.',
    image: '/assets/aistudio/12ft1_f83205ba.jpeg',
    imageAlt:
      'New 12ft mini container LYP12-11303 exterior front-right 3/4 view showing white roller door and forklift pockets',
    gallery: [
      {
        src: '/assets/aistudio/12ft1_f83205ba.jpeg',
        alt: 'Front-right 3/4 view of new 12ft mini container LYP12-11303 with closed white roller door and front forklift pockets',
      },
      {
        src: '/assets/aistudio/12ft2_515f7da8.jpeg',
        alt: 'Front-left 3/4 view of new 12ft mini container LYP12-11303 showing roller door lift handles and side wall',
      },
      {
        src: '/assets/aistudio/12ft3_f424d764.jpeg',
        alt: 'Front view with roller door open showing clean white painted corrugated steel interior, dark marine plywood floor, and tie-down rings',
      },
      {
        src: '/assets/aistudio/12ft4_85f2ce91.jpeg',
        alt: 'Rear-right 3/4 view of new 12ft mini container showing corrugated steel wall, vent louver, and rear forklift pockets',
      },
      {
        src: '/assets/aistudio/12ft5_468a9352.jpeg',
        alt: 'Rear-left 3/4 view of new 12ft mini container showing beige corrugated steel body, corner castings, and rear forklift pockets',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: '12ft-new-roller-door-std',
        label: 'New 12ft Mini Container with Roller Door (Beige / White Interior)',
        condition: 'New One-Trip',
        priceAud: 5200,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '3,658 × 2,438 × 2,591 mm',
      internalDimensions: '3,498 × 2,350 × 2,390 mm',
      doorOpening: 'Full-Width Steel Roller Shutter (Twin Lift Handles)',
      tareWeight: '1,480 kg',
      maxPayload: '10,520 kg',
      cubicCapacity: '19.6 m³',
      flooring: '28mm Dark Marine Plywood + Front Tie-Down Rings',
      steelGrade: 'SPA-H Corten Anti-Corrosive Steel (Sand Beige)',
      lockBox: 'Key-Lockable Roller Shutter + Front & Rear Forklift Pockets',
    },
  },
  {
    id: 'prod-5ft-mini-shed',
    slug: '5ft-mini-container-site-storage-shed',
    name: '5ft Mini Container – Site Storage / Shed',
    sku: 'AIM-5MINI-SHED',
    categoryId: 'new-containers',
    categoryLabel: '5ft Mini Containers',
    categorySlugs: ['5ft-mini-containers', 'new-shipping-containers'],
    subcategoryId: '5ft-new',
    subcategoryLabel: '5ft Mini Site Storage / Shed ($2,200)',
    priceAud: 2200,
    priceLabelOverride: 'AUD inc. GST',
    sizeFt: 5,
    tag: 'Site Storage / Shed · $2,200 inc. GST',
    featured: true,
    shortDescription:
      '5ft Mini Container – Site Storage / Shed (Unit LYP5-10222) at A$2,200 (inc. GST). Weatherproof Corten steel site shed with twin cargo doors, welded lockbox, marine ply floor & forklift pockets.',
    fullDescription:
      'Purpose-built 5ft Mini Container for tight residential driveways, backyard sheds, and mobile jobsite tool security (Unit stencil LYP5-10222). Constructed from heavy-duty light grey corrugated steel with twin lockable cargo doors, welded anti-tamper steel lockbox, rubber weather gaskets, side ventilation louvers, dark marine plywood floor, corner lifting castings, and built-in base forklift pockets.',
    image: '/assets/aistudio/5ft1_6ef10a8c.jpeg',
    imageAlt:
      '5ft Mini Container Site Storage Shed LYP5-10222 front closed double cargo doors with welded steel lockbox and forklift pockets',
    gallery: [
      {
        src: '/assets/aistudio/5ft1_6ef10a8c.jpeg',
        alt: 'Front view of 5ft Mini Container Site Storage Shed LYP5-10222 showing closed double cargo doors, twin locking bars, welded lockbox, and forklift pockets',
      },
      {
        src: '/assets/aistudio/5ft2_2b4b0d72.jpeg',
        alt: 'Rear and side 3/4 exterior view of 5ft Mini Container showing corrugated steel panels, ventilation louver, and corner lifting castings',
      },
      {
        src: '/assets/aistudio/5ft3_d604731b.jpeg',
        alt: 'Front open-door view of 5ft Mini Container revealing light grey corrugated steel interior, dark marine plywood flooring, and base forklift pockets',
      },
      {
        src: '/assets/aistudio/5ft4_f003a82f.jpeg',
        alt: 'Side 3/4 view of 5ft Mini Container LYP5-10222 with door opened showing heavy hinges, lockbox, vent, and side forklift pockets',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: '5ft-mini-site-shed',
        label: '5ft Mini Container – Site Storage / Shed (Double Cargo Doors)',
        condition: 'New One-Trip',
        priceAud: 2200,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: 'Approx. 1,524 × 1,600 × 1,900 mm (5ft Cube)',
      internalDimensions: 'Clean Corrugated Steel Tool & Shed Bay',
      doorOpening: 'Full-Width Twin Steel Cargo Doors + Welded Lockbox',
      tareWeight: 'Approx. 580 kg',
      maxPayload: 'Heavy Site Equipment & Tool Storage Rated',
      cubicCapacity: '4.6 m³',
      flooring: '28mm Heavy-Duty Dark Marine Plywood',
      steelGrade: 'SPA-H Corten Corrugated Steel (Light Grey)',
      lockBox: 'Factory Welded Steel Lockbox + Twin Forklift Pockets',
    },
  },
  {
    id: 'prod-9ft-door-window',
    slug: '9ft-new-mini-container-door-and-window',
    name: 'New 9ft Mini Container with Door and Window',
    sku: 'AIM-9MINI-DW',
    categoryId: 'new-containers',
    categoryLabel: '9ft Mini Containers',
    categorySlugs: ['9ft-mini-containers', 'new-shipping-containers'],
    subcategoryId: '9ft-new',
    subcategoryLabel: '9ft Mini w/ Door & Window ($3,000)',
    priceAud: 3000,
    priceLabelOverride: 'AUD inc. GST',
    sizeFt: 9,
    tag: 'New · Door & Window · $3,000 inc. GST',
    featured: true,
    shortDescription:
      'New 9ft Mini Container with Door and Window (Unit GMPU 906209 2 · 13 m³) at A$3,000 (inc. GST). Includes lockable side PA door, barred sliding glass window, twin cargo end doors & forklift pockets.',
    fullDescription:
      'Versatile brand-new 9ft Mini Container (Unit stencil GMPU 906209 [2]) configured with both a lockable steel personnel access door (supplied with keys) and a security-barred sliding window alongside full double cargo doors at the front end. Finished in sand beige Corten corrugated steel with a clean white interior, dark marine plywood floor, 3,000 kg payload rating (3,900 kg max gross / 900 kg tare), ventilation louver, and integrated forklift pockets on both the side wall and end sill.',
    image: '/assets/aistudio/9ft1_e6eb9942.jpeg',
    imageAlt:
      'New 9ft mini container GMPU 906209 exterior view showing side personnel door, security-grilled sliding window, and cargo doors',
    gallery: [
      {
        src: '/assets/aistudio/9ft1_e6eb9942.jpeg',
        alt: 'Side-front 3/4 view of new 9ft mini container GMPU 906209 highlighting the steel personnel door, security-barred sliding glass window, and cargo end',
      },
      {
        src: '/assets/aistudio/9ft5_67791c02.jpeg',
        alt: 'Front-right 3/4 view of 9ft mini container GMPU 906209 showing closed twin cargo doors, welded lockbox, factory payload markings (13 m³), and side window',
      },
      {
        src: '/assets/aistudio/9ft2_7b7c4183.jpeg',
        alt: 'Front open cargo door interior view showing white corrugated steel walls, dark marine plywood floor, interior personnel door, barred window, and front forklift pockets',
      },
      {
        src: '/assets/aistudio/9ft6_c8cc181b.jpeg',
        alt: 'Interior view through open side personnel access door with lockset and keys revealing clean corrugated bay and dark plywood flooring',
      },
      {
        src: '/assets/aistudio/9ft4_ccacb4d7.jpeg',
        alt: 'Side exterior view of 9ft mini container GMPU 906209 with front cargo door folded open showing vent louver and CSC compliance plate',
      },
      {
        src: '/assets/aistudio/9ft3_1db3274e.jpeg',
        alt: 'Opposite corrugated steel side wall view of 9ft mini container GMPU 906209 showing corner castings and twin side forklift pockets',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: '9ft-new-door-window-std',
        label: 'New 9ft Mini Container with PA Door, Security Window & Cargo Doors',
        condition: 'New One-Trip',
        priceAud: 3000,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: 'Approx. 2,740 × 2,200 × 2,260 mm (9ft Unit)',
      internalDimensions: '2,580 × 2,110 × 2,060 mm',
      doorOpening: 'Side Steel PA Door + Twin End Cargo Doors + Security-Barred Sliding Window',
      tareWeight: '900 kg (1,980 lb)',
      maxPayload: '3,000 kg (3,900 kg Max Gross)',
      cubicCapacity: '13.0 m³ (460 cu.ft)',
      flooring: '28mm Heavy-Duty Dark Marine Plywood',
      steelGrade: 'SPA-H Corten Corrugated Steel (Sand Beige / White Interior)',
      lockBox: 'Keyed PA Door Lockset + Cargo Door Welded Lockbox + Forklift Pockets',
    },
  },
  {
    id: 'prod-container-home',
    slug: 'container-homes-granny-flat-cabin-australia',
    name: 'Container Homes, Granny Flats & Cabins',
    sku: 'AIM-HOME-40',
    categoryId: 'container-homes',
    categoryLabel: 'Container Homes',
    categorySlugs: ['container-homes'],
    subcategoryId: 'container-homes-custom',
    subcategoryLabel: 'Most Affordable AU Price · From $19,900 inc. GST',
    priceAud: 19900,
    priceLabelOverride: 'From (AUD inc. GST)',
    tag: 'From $19,900 inc. GST',
    featured: true,
    shortDescription:
      'Container homes for sale across Australia: 20ft Cabin $19,900 inc. GST & 40ft 1-Bed Home $29,900 inc. GST—plus custom shipping container home designs and plans & 3 bedroom shipping container homes.',
    fullDescription:
      'Complete container homes, granny flats and cabins priced in AUD inc. GST, with delivery arranged Australia-wide. Exterior finished in crisp white corrugated ISO steel with two black-framed sliding glass patio doors, central panelled entry door with frosted window, and four matte-black wall sconces. Interior lined floor-to-ceiling in knotty tongue-and-groove pine with waterproof plank flooring, L-shaped matte-black shaker kitchen (butcher-block benchtops, stainless refrigerator, 4-burner electric range/oven, overhead microwave hood, stainless sink & pull-down mixer), recessed hallway laundry nook with stacked front-load washer & dryer, full ensuite bathroom, dual split-system AC units, ceiling fans, LED downlights, and private bedroom with 4-door bi-fold wardrobe. Custom designs, plans and multi-module three-bedroom homes are quoted on request.',
    image: '/assets/aistudio/conhome6_b1db76f0.jpg',
    imageAlt:
      'Matte-white 40ft shipping container home exterior with dual black sliding glass patio doors, black central entry door, and exterior sconces',
    gallery: [
      {
        src: '/assets/aistudio/conhome6_b1db76f0.jpg',
        alt: 'Front exterior elevation of white 40ft corrugated container home with twin black sliding patio doors, central entry door, and four wall sconces',
      },
      {
        src: '/assets/aistudio/conhome10_465aa2f6.jpg',
        alt: 'Open-plan living room looking toward peninsula kitchen bench, black entry door, ceiling fan, LED downlights, and wide patio slider',
      },
      {
        src: '/assets/aistudio/conhome8_3616ccd7.jpg',
        alt: 'Sunlit living zone with dual sliding glass doors, wall-mounted split-system air conditioner, timber-plank flooring, and knotty-pine lining',
      },
      {
        src: '/assets/aistudio/conhome2_cc0d7c08.jpg',
        alt: 'Wide interior view across living area, matte-black kitchen peninsula, and central hallway corridor lined in pine',
      },
      {
        src: '/assets/aistudio/conhome3_0fe95689.jpg',
        alt: 'Full kitchen elevation with stainless fridge/freezer, matte-black shaker cabinetry, stainless microwave rangehood, 4-burner electric oven, sink, and butcher-block counter',
      },
      {
        src: '/assets/aistudio/conhome1_9a799fb5.jpg',
        alt: 'Kitchen perspective showing solid butcher-block breakfast bar, stainless steel fridge, gooseneck mixer tap, and panelled front entry door',
      },
      {
        src: '/assets/aistudio/conhome4_a1bedd7c.jpg',
        alt: 'Kitchen and hallway perspective highlighting flush LED ceiling lighting, tall stainless refrigerator, and pine tongue-and-groove interior',
      },
      {
        src: '/assets/aistudio/conhome5_d39863ad.jpg',
        alt: 'Kitchen looking toward living room end patio doors, overhead split-system air conditioner, ceiling fan, and large sliding window wall',
      },
      {
        src: '/assets/aistudio/conhome7_26b7419c.jpg',
        alt: 'Close-up of L-shaped butcher-block timber benchtops, 4-burner electric cooktop & oven, stainless sink w/ gooseneck tap, and black shaker cabinets',
      },
      {
        src: '/assets/aistudio/conhome11_7bd6fcb3.jpg',
        alt: 'Central pine-lined hallway showing recessed laundry alcove with stacked front-load washer and dryer',
      },
      {
        src: '/assets/aistudio/conhome16_4a884070.jpg',
        alt: 'Full bathroom featuring curved-glass corner shower enclosure, dual-flush ceramic toilet, compact timber vanity basin, and electric baseboard heater',
      },
      {
        src: '/assets/aistudio/conhome12_43bfdea2.jpg',
        alt: 'Private bedroom suite fitted with split-system air conditioner, ceiling fan, recessed LED lighting, and sliding glass patio door',
      },
      {
        src: '/assets/aistudio/conhome13_74c911e6.jpg',
        alt: 'Private bedroom looking toward built-in 4-panel knotty-pine bi-fold wardrobe closet, hallway doorway, and patio slider',
      },
      {
        src: '/assets/aistudio/conhome9_2ca1605c.jpg',
        alt: '3D architectural floorplan render illustrating Bedroom, Wardrobe, Bathroom, Laundry Hall, L-Shaped Kitchen, and Living Room',
      },
      {
        src: '/assets/aistudio/conhome17_34007508.jpg',
        alt: '2D dimensioned floorplan (Total 272 sq. ft / ~25.3 m²) showing Bedroom 12ft3 x 7ft1, Bath 5ft10 x 4ft4, Hall 9ft1 x 7ft1, Kitchen 8ft3 x 7ft1, Living 8ft5 x 7ft1',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'home-20ft-cabin',
        label: '20ft Container Cabin / Granny Flat (Pine-Lined, Bath & Kitchenette)',
        condition: 'Container Home',
        priceAud: 19900,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'home-40ft-tiny',
        label: '40ft 1-Bedroom Timber-Lined Container Home (Kitchen, Laundry, Bath & Split AC)',
        condition: 'Container Home',
        priceAud: 29900,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '6,058 / 12,192 × 2,438 × 2,896 mm (20ft / 40ft HC)',
      internalDimensions: '272 sq. ft (~25.3 m²) 1-Bed Floorplan (40ft) · 136 sq. ft (20ft)',
      doorOpening: '2 × Sliding Glass Patio Doors + Central Frosted Steel Entry Door',
      tareWeight: '3,400 kg (20ft) – 5,800 kg (40ft Fitout)',
      maxPayload: 'Full Structural ISO Corten Steel Frame w/ Thermal Insulation',
      cubicCapacity: 'Bedroom + Full Bath + Laundry + L-Kitchen + Living Room',
      flooring: 'Waterproof Hybrid Light Oak Plank Flooring',
      steelGrade: 'White Painted Corten Steel + Full Knotty-Pine Tongue & Groove',
      lockBox: 'Keyed Patio Sliders & Deadlocked Architectural Entry Door',
    },
    specOverrides: [
      {
        label: 'Australia\'s Best Price (Inc. GST)',
        value: '20ft Cabin / Granny Flat $19,900 · 40ft 1-Bed Home $29,900 (inc. GST)',
      },
      {
        label: '40ft Room Dimensions (272 sq. ft)',
        value: 'Bedroom 12\'3"×7\'1" · Bath 5\'10"×4\'4" · Hall 9\'1"×7\'1" · Kitchen 8\'3"×7\'1" · Living 8\'5"×7\'1"',
      },
      {
        label: 'Kitchen & Laundry Appliances',
        value: 'Stainless Fridge, 4-Burner Stove/Oven, Microwave Hood, Sink & Stacked Washer/Dryer Nook',
      },
      {
        label: 'Climate, Timber & Bathroom',
        value: 'Full Knotty-Pine Interior, Dual Split-System AC, Ceiling Fans & Curved Glass Shower',
      },
    ],
  },
  {
    id: 'prod-hire-10ft',
    slug: '10ft-shipping-container-hire',
    name: '10ft Storage Container Hire & Rental',
    sku: 'AIM-HIRE-10FT',
    categoryId: 'container-hire',
    categoryLabel: 'Container Hire',
    categorySlugs: ['shipping-container-hire', '10ft-shipping-containers'],
    subcategoryId: 'hire-units',
    subcategoryLabel: 'Weekly Hire · From $24.20/wk inc. GST',
    priceAud: 24.2,
    priceUnitSuffix: '/ week inc. GST',
    sizeFt: 10,
    tag: 'Rental · $24.20/wk inc. GST',
    featured: false,
    shortDescription:
      '10ft shipping container rental & hire from A$24.20 per week (inc. GST) for residential renovations, driveways, and small site tool lockups.',
    fullDescription:
      'Flexible short- and long-term shipping container rental across Australia starting from A$24.20 per week inc. GST. Delivered via tilt-tray with steel security lockbox fitted.',
    image: '/assets/aistudio/cont_rentals_6bbce8eb.jpeg',
    imageAlt: '10ft storage containers lined in Australian rental depot yard ready for hire dispatch',
    depots: ['Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)', 'Perth (WA)'],
    variants: [
      {
        id: 'hire-10ft-std',
        label: '10ft Storage Container Hire (Weekly Rate)',
        condition: 'Container Hire',
        priceAud: 24.2,
        priceSuffix: '/ week inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '2,991 × 2,438 × 2,591 mm',
      internalDimensions: '2,831 × 2,350 × 2,390 mm',
      doorOpening: '2,340 × 2,280 mm',
      tareWeight: '1,300 kg',
      maxPayload: '8,860 kg',
      cubicCapacity: '15.9 m³',
      flooring: '28mm Marine Grade Plywood',
      steelGrade: 'Wind & Watertight Corten Steel',
      lockBox: 'Steel Security Lockbox Fitted',
    },
  },
  {
    id: 'prod-hire-20ft',
    slug: '20ft-shipping-container-hire',
    name: '20ft Site & Storage Container Hire & Rental',
    sku: 'AIM-HIRE-20FT',
    categoryId: 'container-hire',
    categoryLabel: 'Container Hire',
    categorySlugs: ['shipping-container-hire', '20ft-shipping-containers'],
    subcategoryId: 'hire-units',
    subcategoryLabel: 'Weekly Hire · From $29.70/wk inc. GST',
    priceAud: 29.7,
    priceUnitSuffix: '/ week inc. GST',
    sizeFt: 20,
    tag: 'Rental · $29.70/wk inc. GST',
    featured: true,
    shortDescription:
      'Rent a 20ft shipping container from A$29.70 per week (inc. GST) for home moves, retail overflow, or commercial construction sites Australia-wide.',
    fullDescription:
      '20ft shipping container hire for home moves, retail overflow, and commercial sites from A$29.70 per week inc. GST. Flexible minimum terms and fast depot dispatch.',
    image: '/assets/aistudio/cont_rentals_6bbce8eb.jpeg',
    imageAlt: '20ft site storage containers available for weekly rental in Australian depot yard',
    depots: ['Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)', 'Perth (WA)'],
    variants: [
      {
        id: 'hire-20ft-std',
        label: '20ft Site / Storage Container Hire (Weekly Rate)',
        condition: 'Container Hire',
        priceAud: 29.7,
        priceSuffix: '/ week inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '6,058 × 2,438 × 2,591 mm',
      internalDimensions: '5,898 × 2,352 × 2,393 mm',
      doorOpening: '2,340 × 2,280 mm',
      tareWeight: '2,230 kg',
      maxPayload: '28,250 kg',
      cubicCapacity: '33.2 m³',
      flooring: '28mm Marine Grade Plywood',
      steelGrade: 'Wind & Watertight Corten Steel',
      lockBox: 'Steel Security Lockbox Fitted',
    },
  },
  {
    id: 'prod-hire-40ft',
    slug: '40ft-shipping-container-hire',
    name: '40ft Bulk Storage Container Hire & Rental',
    sku: 'AIM-HIRE-40FT',
    categoryId: 'container-hire',
    categoryLabel: 'Container Hire',
    categorySlugs: ['shipping-container-hire', '40ft-shipping-containers'],
    subcategoryId: 'hire-units',
    subcategoryLabel: 'Weekly Hire · From $46.20/wk inc. GST',
    priceAud: 46.2,
    priceUnitSuffix: '/ week inc. GST',
    sizeFt: 40,
    tag: 'Rental · $46.20/wk inc. GST',
    featured: false,
    shortDescription:
      '40ft shipping container rental from A$46.20 per week (inc. GST) for seasonal warehousing, farm machinery, or civil engineering projects.',
    fullDescription:
      'High-capacity 40ft shipping container hire from A$46.20 per week inc. GST with nationwide side-loader transport across Victoria, Queensland, NSW, SA, and WA.',
    image: '/assets/aistudio/cont_rentals_6bbce8eb.jpeg',
    imageAlt: '40ft warehouse storage containers available for weekly rental at Australian depot yard',
    depots: ['Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)', 'Perth (WA)'],
    variants: [
      {
        id: 'hire-40ft-std',
        label: '40ft Storage Container Hire (Weekly Rate)',
        condition: 'Container Hire',
        priceAud: 46.2,
        priceSuffix: '/ week inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '12,192 × 2,438 × 2,591 mm',
      internalDimensions: '12,032 × 2,352 × 2,393 mm',
      doorOpening: '2,340 × 2,280 mm',
      tareWeight: '3,750 kg',
      maxPayload: '26,730 kg',
      cubicCapacity: '67.7 m³',
      flooring: '28mm Marine Grade Plywood',
      steelGrade: 'Wind & Watertight Corten Steel',
      lockBox: 'Steel Security Lockbox Fitted',
    },
  },
  {
    id: 'prod-forklift-ramps',
    slug: 'forklift-container-loading-ramps',
    name: 'Forklift Container Loading Ramps (6000kg – 8000kg)',
    sku: 'AIM-FL-RAMP',
    categoryId: 'forklift-attachments',
    categoryLabel: 'Forklift Attachments',
    categorySlugs: ['forklift-attachments-for-sale'],
    subcategoryId: 'forklift-ramps-slippers',
    subcategoryLabel: 'Container Loading Ramps ($990–$2,750)',
    priceAud: 990,
    priceUnitSuffix: 'inc. GST',
    priceLabelOverride: 'From (AUD inc. GST)',
    tag: 'Container Ramps · $990–$2,750 inc. GST',
    featured: true,
    shortDescription:
      'Heavy-duty forklift container & loading dock ramps from A$990 (6000kg), A$1,350 (6500kg Heavy Duty) & A$2,750 (8000kg Super Duty) inc. GST.',
    fullDescription:
      'Bridge straight from concrete or compacted yard aprons into 20ft and 40ft shipping containers or raised warehouse bays safely with heavy-duty steel container & loading dock ramps featuring anti-slip checker plate decks. Built with integrated fork pockets and locking bars, tapered ground-entry toe, angled container sill lip, and side tie-down anchor lugs.',
    image: '/assets/aistudio/foglift_1bf07fbd.jpeg',
    imageAlt:
      'Heavy-duty safety-red checker plate forklift container loading ramp positioned at shipping container doors with safety straps and integrated fork pockets',
    gallery: [
      {
        src: '/assets/aistudio/foglift_1bf07fbd.jpeg',
        alt: 'Heavy-duty red checker plate forklift container loading ramp positioned at open shipping container doors with dual integrated fork pockets and anchor strap',
      },
      {
        src: '/assets/aistudio/forklit2_f680566b.jpeg',
        alt: 'Forklift placing heavy-duty red checker plate container loading ramp into shipping container doors using captive tine-locking bars',
      },
      {
        src: '/assets/aistudio/forklif3_e4c4bf9a.jpeg',
        alt: 'Top-angle view of forklift tynes locked into integrated pockets on heavy-duty red anti-slip checker plate container loading ramp',
      },
      {
        src: '/assets/aistudio/forklif4_e42f8371.jpeg',
        alt: 'Side profile of red heavy-duty forklift container loading ramp raised on tynes showing tapered approach lip, container entry lip, compliance plate, and anchor loop',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'fl-ramp-6000',
        label: 'Container Loading Ramp — 6000kg Rated',
        condition: 'Forklift Attachment',
        priceAud: 990,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'fl-ramp-6500-hd',
        label: 'Forklift Container Loading Unloading Ramp — 6500kg Heavy Duty',
        condition: 'Forklift Attachment',
        priceAud: 1350,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'fl-ramp-8000-sd',
        label: 'Forklift Container Loading Unloading Ramp — 8000kg Super Duty',
        condition: 'Forklift Attachment',
        priceAud: 2750,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '2,200 × 2,000 × 160 mm',
      internalDimensions: '150–170 mm Container Lip',
      doorOpening: 'Full 2,000 mm Drive Deck',
      tareWeight: '260 – 420 kg',
      maxPayload: '6,000 kg – 8,000 kg SWL',
      cubicCapacity: '6t / 6.5t / 8t Rated',
      flooring: 'Raised Anti-Slip Steel Checker Plate',
      steelGrade: 'Heavy-Duty Safety-Red Checker Plate Steel',
      lockBox: 'Integrated Fork Pockets w/ Locking Bars & Side Anchor Lugs',
    },
    specOverrides: [
      {
        label: 'Pricing (AUD Inc. GST)',
        value: '6000kg $990 inc. GST · 6500kg HD $1,350 inc. GST · 8000kg SD $2,750 inc. GST',
      },
      { label: 'Load Capacity Options', value: '6,000 kg · 6,500 kg Heavy Duty · 8,000 kg Super Duty' },
      { label: 'Ramp Width & Length', value: '2,000 mm Wide × 2,200 mm Span' },
      { label: 'Deck Surface', value: 'Heavy-Duty Anti-Slip Raised Checker Plate' },
      { label: 'Handling', value: 'Integrated Dual Forklift Tine Pockets w/ Locking Bars' },
      { label: 'Safety Restraint', value: 'Side Tie-Down Anchor Lugs & Locking Straps/Chains' },
    ],
  },
  {
    id: 'prod-aluminium-loading-ramps',
    slug: 'aluminium-loading-ramps-2000kg-6000kg',
    name: 'Aluminium Loading Ramps (2000kg – 6000kg)',
    sku: 'AIM-AL-RAMP',
    categoryId: 'forklift-attachments',
    categoryLabel: 'Forklift Attachments',
    categorySlugs: ['forklift-attachments-for-sale'],
    subcategoryId: 'forklift-ramps-slippers',
    subcategoryLabel: 'Aluminium Loading Ramps ($590–$1,690 inc. GST)',
    priceAud: 590,
    priceUnitSuffix: 'inc. GST',
    priceLabelOverride: 'From (AUD inc. GST)',
    tag: 'Alloy Ramps · $590–$1,690 inc. GST',
    featured: true,
    shortDescription:
      'Heavy-duty paired Aluminium Loading Ramps rated 2000kg ($590), 3000kg ($790), 4000kg ($1,090), 5000kg ($1,390) & 6000kg ($1,690) per pair inc. GST.',
    fullDescription:
      'Commercial-grade extruded 6061 structural aluminium loading ramps rated from 2,000 kg up to 6,000 kg per pair—purpose-built for trade and loading dock use. Engineered for safe loading of rubber-tracked excavators, skid-steer loaders, scissor lifts, farm tractors, and plant machinery onto trailers, flatbeds, and containers. Each aluminium loading ramp pair features high-traction serrated cross rungs, tapered ground-entry toes, pin-on bridge plates with lock pins, and hazard side decals.',
    image: '/assets/aistudio/ramps1_cae545b2.jpeg',
    imageAlt:
      'Stacked pairs of heavy-duty structural aluminium loading ramps (2000kg to 6000kg) beside shipping container with serrated rungs and safety hazard strips',
    gallery: [
      {
        src: '/assets/aistudio/ramps1_cae545b2.jpeg',
        alt: 'Yard stock stacks of heavy-duty aluminium loading ramps showing serrated non-slip rungs, pin-on bridge tongues, tapered toes, and yellow/black hazard stripes',
      },
      {
        src: '/assets/aistudio/ramps_6e2076f1.jpeg',
        alt: 'Side elevation of palletised aluminium machinery loading ramps showing extruded box-section beams, safety stripes, and load compliance plates',
      },
      {
        src: '/assets/aistudio/ramps2_1b3b089a.jpeg',
        alt: 'Upright racked pairs of heavy-duty aluminium loading ramps leaning against shipping container showing rung spacing and locking pin hardware',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'al-ramp-2000',
        label: 'Aluminium Loading Ramps — 2000kg Pair (2,500 × 300 mm)',
        condition: 'Forklift Attachment',
        priceAud: 590,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'al-ramp-3000',
        label: 'Aluminium Loading Ramps — 3000kg Pair (3,000 × 350 mm)',
        condition: 'Forklift Attachment',
        priceAud: 790,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'al-ramp-4000',
        label: 'Aluminium Loading Ramps — 4000kg Pair (3,500 × 400 mm)',
        condition: 'Forklift Attachment',
        priceAud: 1090,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'al-ramp-5000',
        label: 'Aluminium Loading Ramps — 5000kg Pair (3,500 × 450 mm)',
        condition: 'Forklift Attachment',
        priceAud: 1390,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'al-ramp-6000',
        label: 'Aluminium Loading Ramps — 6000kg Heavy Pair (4,000 × 450 mm)',
        condition: 'Forklift Attachment',
        priceAud: 1690,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '2,500×300 mm to 4,000×450 mm',
      internalDimensions: '300 / 350 / 400 / 450 mm Track Width',
      doorOpening: 'Pin-On Trailer & Container Lip',
      tareWeight: '42 – 118 kg / pair',
      maxPayload: '2,000 kg – 6,000 kg SWL (Pair)',
      cubicCapacity: '2t / 3t / 4t / 5t / 6t Rated',
      flooring: 'Serrated High-Grip Extruded Alloy Rungs',
      steelGrade: 'Structural 6061 Aluminium Alloy',
      lockBox: 'Twin Drop-In Deck Locking Pins Included',
    },
    specOverrides: [
      {
        label: 'Sizes & Pricing (AUD Inc. GST / Pair)',
        value: '2t (2500×300mm) $590 · 3t (3000×350mm) $790 · 4t (3500×400mm) $1,090 · 5t (3500×450mm) $1,390 · 6t (4000×450mm) $1,690 inc. GST',
      },
      { label: 'Load Capacity Range', value: '2,000 kg · 3,000 kg · 4,000 kg · 5,000 kg · 6,000 kg per pair' },
      { label: 'Ramp Lengths & Widths', value: '2,500 mm × 300 mm up to 4,000 mm × 450 mm' },
      { label: 'Compatible Tracks/Tyres', value: 'Rubber-Tracked Mini Excavators, Skid Steers, Rollers & Tyres' },
      { label: 'Material & Safety', value: 'Robot-Welded 6061 Structural Alloy w/ Drop Pins & Hazard Strips' },
    ],
  },
  {
    id: 'prod-forklift-tyne-slippers',
    slug: 'forklift-tyne-extensions-slippers',
    name: 'Forklift Tyne Extensions / Slippers (1600mm – 2400mm / 1.6m – 2.4m)',
    sku: 'AIM-FL-SLIPPER',
    categoryId: 'forklift-attachments',
    categoryLabel: 'Forklift Attachments',
    categorySlugs: ['forklift-attachments-for-sale'],
    subcategoryId: 'forklift-ramps-slippers',
    subcategoryLabel: 'Tyne Extension Slippers ($385–$829 inc. GST)',
    priceAud: 385,
    priceUnitSuffix: 'inc. GST',
    priceLabelOverride: 'From (AUD inc. GST)',
    tag: 'Fork Slippers · $385–$829 inc. GST',
    featured: false,
    shortDescription:
      'Galvanised pair of forklift tyne extension slippers (1600mm–2400mm / 1.6m–2.4m) from A$385 to A$829 (inc. GST) with heel locking pins.',
    fullDescription:
      'Extend forklift reach safely from 1600mm (1.6m) up to 2400mm (2.4m) when handling long timber packs, palletised freight, and shipping container cargo. Supplied as a matched left & right pair in hot-dip galvanised structural steel with tapered chisel tips, front pull-pin holes, and captive rear heel locking pins.',
    image: '/assets/aistudio/etension1_1db2aa96.jpeg',
    imageAlt:
      'Side view of palletised galvanised steel forklift tyne extension slippers (1600mm to 2400mm) with tapered tips and rear fork locking collars',
    gallery: [
      {
        src: '/assets/aistudio/etension1_1db2aa96.jpeg',
        alt: 'Galvanised heavy-duty forklift tyne extension slippers stacked at yard depot showing tapered chisel ends, front pin holes, and rear heel locking ears',
      },
      {
        src: '/assets/aistudio/extension_34d2aaf0.jpeg',
        alt: 'Overhead close-up of hot-dip galvanised forklift tyne extension slippers showing heavy-wall formed steel channels and rear retaining brackets',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'fl-slipper-1600',
        label: 'Forklift Tyne Extension Slippers — 1600mm (1.6m) Standard (Pair)',
        condition: 'Forklift Attachment',
        priceAud: 385,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'fl-slipper-1800',
        label: 'Forklift Tyne Extension Slippers — 1800mm (1.8m) Heavy Duty (Pair)',
        condition: 'Forklift Attachment',
        priceAud: 560,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'fl-slipper-2100',
        label: 'Forklift Tyne Extension Slippers — 2100mm–2400mm (2.1m–2.4m) Heavy Duty (Pair)',
        condition: 'Forklift Attachment',
        priceAud: 829,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '1,600 – 2,400 mm (1.6m – 2.4m)',
      internalDimensions: 'Fits up to 150 × 60 mm Tynes',
      doorOpening: 'Sold as Matched Pair',
      tareWeight: '54 – 98 kg / pair',
      maxPayload: 'Matches OEM Fork Rating',
      cubicCapacity: '1.6m / 1.8m / 2.1m–2.4m Reach',
      flooring: 'Closed Structural Steel Channel',
      steelGrade: 'Hot-Dip Galvanised Heavy-Wall Steel',
      lockBox: 'Forged Steel Heel Locking Pins + Front Tip Eyes',
    },
    specOverrides: [
      {
        label: 'Pricing (AUD Inc. GST)',
        value: '1600mm (1.6m) $385 inc. GST · 1800mm (1.8m) $560 inc. GST · 2100–2400mm (2.1m–2.4m) $829 inc. GST',
      },
      { label: 'Supplied As', value: 'Matched Left & Right Pair (New Yard Stock)' },
      { label: 'Retention System', value: 'Behind-Heel Captive Locking Pins Included' },
      { label: 'Construction', value: 'Hot-Dip Galvanised Heavy-Wall Structural Steel' },
      { label: 'Tip Profile', value: 'Tapered Chisel Nose w/ Tie/Tow Pin Hole' },
    ],
  },
  {
    id: 'prod-forklift-crane',
    slug: 'forklift-crane',
    name: 'Forklift Crane',
    sku: 'AIM-FL-CRANE',
    categoryId: 'forklift-attachments',
    categoryLabel: 'Forklift Attachments',
    categorySlugs: ['forklift-attachments-for-sale'],
    subcategoryId: 'forklift-jibs-spreaders',
    subcategoryLabel: 'Forklift Crane ($1,200 inc. GST)',
    priceAud: 1200,
    priceLabelOverride: 'AUD inc. GST',
    tag: 'Forklift Crane · $1,200 inc. GST',
    featured: true,
    shortDescription:
      'Heavy-duty galvanised telescopic & tilting Forklift Crane attachment for A$1,200 (inc. GST) with multi-position extending boom, safety heel pin, bow shackle & swivel hook.',
    fullDescription:
      'Heavy-duty galvanised Forklift Crane attachment engineered for safe overhead lifting in freight yards, workshops, and construction sites across Australia. Features a slip-on dual fork-pocket carriage with rear safety locking pin, multi-angle height-adjustable gusset frame, telescopic extending boom with multi-hole lock positions, front grab handle, bow shackle, and bright red safety swivel hook.',
    image: '/assets/aistudio/forklift2_1ef4a368.jpeg',
    imageAlt: 'Galvanised Forklift Crane jib mounted horizontally on forklift tynes with red swivel hook and locking pin',
    gallery: [
      {
        src: '/assets/aistudio/forklift2_1ef4a368.jpeg',
        alt: 'Side view of galvanised Forklift Crane mounted on forklift tynes showing dual fork pockets, retaining pin, grab handle, and red swivel hook',
      },
      {
        src: '/assets/aistudio/forklift1_13d9a360.jpeg',
        alt: 'Galvanised Forklift Crane tilted at raised boom angle using side gusset pin adjustment for extra lift clearance',
      },
      {
        src: '/assets/aistudio/forklift3_90e9a9d0.jpeg',
        alt: 'Galvanised Forklift Crane fully extended horizontally showing multi-position telescopic boom holes and red safety swivel hook',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'fl-crane-std',
        label: 'Forklift Crane — Galvanised Telescopic Tilting Jib w/ Swivel Hook',
        condition: 'Forklift Attachment',
        priceAud: 1200,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: 'Retractable & Telescopic Multi-Position Boom',
      internalDimensions: 'Universal Slip-On Dual Fork Pockets',
      doorOpening: 'Bow Shackle & Safety Swivel Hook Included',
      tareWeight: 'Heavy-Duty Galvanised Steel Carriage',
      maxPayload: 'Rated Overhead Lifting Attachment',
      cubicCapacity: 'Horizontal + Elevated Tilting Boom Positions',
      flooring: 'Multi-Hole Angle Gusset + Boom Lock Pins',
      steelGrade: 'Hot-Dip Galvanised Structural Steel',
      lockBox: 'Behind-Heel Fork Retaining Pin + Front Grab Handle',
    },
    specOverrides: [
      { label: 'Price (AUD Inc. GST)', value: '$1,200 inc. GST (Complete w/ Swivel Hook & Pins)' },
      { label: 'Boom Configuration', value: 'Telescopic Multi-Hole Extension + Multi-Angle Tilt Gusset' },
      { label: 'Lifting Hardware', value: 'Forged Bow Shackle & Heavy-Duty Red Safety Swivel Hook' },
      { label: 'Mounting & Safety', value: 'Dual Enclosed Fork Pockets w/ Captive Rear Locking Pin' },
      { label: 'Finish', value: 'Full Corrosion-Resistant Hot-Dip Galvanised Steel' },
    ],
  },
  {
    id: 'prod-forklift-crane-jibs',
    slug: 'forklift-crane-jibs-and-spreader-beams',
    name: 'Forklift Crane Jibs, Towball Hitch, Pallet Forks & Spreader Beam',
    sku: 'AIM-FL-JIB',
    categoryId: 'forklift-attachments',
    categoryLabel: 'Forklift Attachments',
    categorySlugs: ['forklift-attachments-for-sale'],
    subcategoryId: 'forklift-jibs-spreaders',
    subcategoryLabel: 'Crane Jibs, Forks & Spreader Beams ($600–$2,200 inc. GST)',
    priceAud: 600,
    priceUnitSuffix: 'inc. GST',
    priceLabelOverride: 'From (AUD inc. GST)',
    tag: 'Crane Jibs · $600–$2,200 inc. GST',
    featured: true,
    shortDescription:
      'Forklift jib attachments & lifting gear: forklift tow ball attachment w/ lifting jib ($600), short jib attachment ($799), long forklift lifting jib attachment ($1,399), crane forks ($2,200) & 9t spreader ($2,200) inc. GST.',
    fullDescription:
      'Convert any yard or warehouse forklift with heavy-duty forklift jib attachments for sale Australia-wide. Every jib attachment for forklift use slips securely onto standard tynes with heel locking pins: choose our forklift tow ball attachment with lifting jib ($600 inc. GST), short-boom forklift jib attachment ($799 inc. GST), telescopic forklift lifting jib attachment ($1,399 inc. GST), 2200kg crane pallet forks ($2,200 inc. GST), or 9000kg spreader beam ($2,200 inc. GST).',
    image: '/assets/aistudio/forklift2_1ef4a368.jpeg',
    imageAlt:
      'Galvanised extendable forklift crane jib boom attachment mounted on fork pockets with bow shackle and red safety swivel hook',
    gallery: [
      {
        src: '/assets/aistudio/forklift2_1ef4a368.jpeg',
        alt: 'Side view of galvanised forklift crane jib boom mounted on forklift tynes showing slip-on fork pockets, locking pin, grab handle, and red swivel hook',
      },
      {
        src: '/assets/aistudio/forklift3_90e9a9d0.jpeg',
        alt: 'Galvanised telescopic long-boom forklift crane jib fully extended horizontally showing multi-position lock holes and red safety swivel hook',
      },
      {
        src: '/assets/aistudio/forklift1_13d9a360.jpeg',
        alt: 'Galvanised tilting forklift crane jib raised to upper angle on multi-hole side gusset for extra overhead lifting height',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'fl-towball-jib',
        label: 'Forklift Towball Attachment with Lifting Jib',
        condition: 'Forklift Attachment',
        priceAud: 600,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'fl-jib-short',
        label: 'Forklift Crane Jib Attachment (Short Boom)',
        condition: 'Forklift Attachment',
        priceAud: 799,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'fl-jib-long',
        label: 'Forklift Crane Jib Attachment (Long Extendable Boom)',
        condition: 'Forklift Attachment',
        priceAud: 1399,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'fl-crane-forks',
        label: 'Crane Pallet Forks Attachment (2200kg Rated)',
        condition: 'Forklift Attachment',
        priceAud: 2200,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'fl-spreader-9000',
        label: 'Forklift / Crane Spreader Beam (9000kg Heavy Duty)',
        condition: 'Forklift Attachment',
        priceAud: 2200,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '1.6m – 3.6m Reach / Span',
      internalDimensions: 'Universal Dual Fork Pockets',
      doorOpening: 'Swivel Hook & Rated Shackle Included',
      tareWeight: '95 – 280 kg',
      maxPayload: 'Up to 9,000 kg (Spreader Beam)',
      cubicCapacity: '2.2t Forks · 9t Beam',
      flooring: 'Compliance Plate Riveted',
      steelGrade: 'Hot-Dip Galvanised Crane Lifting Spec',
      lockBox: 'Safety Retaining Chains & Pins',
    },
    specOverrides: [
      {
        label: 'Range & Prices (Inc. GST)',
        value: 'Towball Jib $600 · Short Jib $799 · Long Jib $1,399 · Forks $2,200 · 9t Beam $2,200 (all inc. GST)',
      },
      { label: 'Lifting Hardware', value: 'Rated Swivel Hook, Bow Shackle & Multi-Position Holes' },
      { label: 'Attachment Method', value: 'Slip-On Dual Fork Pockets with Safety Heel Pins' },
      { label: 'Compliance', value: 'Individually Serialised Load Compliance Plate Fitted' },
      { label: 'Pricing Basis', value: 'AUD Including GST' },
    ],
  },
  {
    id: 'prod-forklift-man-cage',
    slug: 'forklift-man-cage-safety-platform',
    name: 'Forklift Man Cage / Safety Work Platform',
    sku: 'AIM-FL-CAGE',
    categoryId: 'forklift-attachments',
    categoryLabel: 'Forklift Attachments',
    categorySlugs: ['forklift-attachments-for-sale'],
    subcategoryId: 'forklift-cages-bins',
    subcategoryLabel: 'Safety Work Cages ($990 inc. GST)',
    priceAud: 990,
    priceUnitSuffix: 'inc. GST',
    priceLabelOverride: 'AUD inc. GST',
    tag: 'Safety Cage · $990 inc. GST',
    featured: true,
    shortDescription:
      'AS-compliant galvanised steel forklift man cage / safety work platform for A$990 (inc. GST) with inward-opening gate, mesh guard & 250kg SWL.',
    fullDescription:
      'Built for safe elevated maintenance, stocktake, warehouse lighting service, and container roof inspection. Features full-height rear mesh screen against the mast with compliance placard, inward-opening self-latching gate with twin harness lanyards, anti-slip checker floor plate, kickboards, and fork-pocket safety pins.',
    image: '/assets/aistudio/cage1_129888eb.jpeg',
    imageAlt:
      'Galvanised steel forklift man cage / safety work platform mounted on forklift with full-height rear mesh guard, compliance sign, checker plate floor, and safety gate',
    gallery: [
      {
        src: '/assets/aistudio/cage1_129888eb.jpeg',
        alt: 'Front-right view of galvanised steel forklift man cage work platform mounted on forklift showing checker-plate deck, safety gate, mesh backrest, and compliance placard',
      },
      {
        src: '/assets/aistudio/cage2_026e4907.jpeg',
        alt: 'Opposite angle of galvanised forklift safety work platform showing side tube guardrails, fork pockets, safety lanyards, and 2-person 250kg SWL sign',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'fl-mancage-std',
        label: 'Forklift Man Cage / Safety Cage Work Platform (AS-Compliant)',
        condition: 'Forklift Attachment',
        priceAud: 990,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '1,150 × 1,200 × 2,000 mm',
      internalDimensions: 'Dual Harness Anchor Rings',
      doorOpening: 'Inward Self-Latching Safety Gate',
      tareWeight: '110 – 135 kg',
      maxPayload: '250 kg Safe Working Load (2 Persons)',
      cubicCapacity: '250 kg SWL',
      flooring: 'Anti-Slip Steel Checker Floor + Toe Boards',
      steelGrade: 'Hot-Dip Galvanised Structural Steel',
      lockBox: 'Dual Fork Pocket Locking Pins',
    },
    specOverrides: [
      { label: 'Safe Working Load', value: '250 kg (Designed for Max 2 Personnel + Tools)' },
      { label: 'Platform Dimensions', value: '1,150 × 1,200 mm Footprint · 2,000 mm Mesh Back' },
      { label: 'Safety Inclusions', value: 'Harness Lanyards, Toe Boards, Mesh Back & Self-Closing Gate' },
      { label: 'Fork Pocket Locks', value: 'Heavy-Duty Captive Heel Locking Pins' },
      { label: 'Price', value: 'A$990.00 Including GST' },
    ],
  },
  {
    id: 'prod-forklift-tipping-bin',
    slug: 'forklift-tipping-bin-1000kg',
    name: 'Forklift Tipping Bin / Self-Dumping Skip (1000kg)',
    sku: 'AIM-FL-BIN1000',
    categoryId: 'forklift-attachments',
    categoryLabel: 'Forklift Attachments',
    categorySlugs: ['forklift-attachments-for-sale'],
    subcategoryId: 'forklift-cages-bins',
    subcategoryLabel: 'Forklift Tipping Bins ($1,299 inc. GST)',
    priceAud: 1299,
    priceUnitSuffix: 'inc. GST',
    priceLabelOverride: 'AUD inc. GST',
    tag: 'Tipping Bin · $1,299 inc. GST',
    featured: false,
    shortDescription:
      'Self-dumping 1000kg forklift tipping skip bin for A$1,299 (inc. GST) with curved tipping rockers, crane lugs, and carriage safety chain.',
    fullDescription:
      'Streamline workshop scrap, aggregate, warehouse cardboard, and site waste disposal. Heavy-duty 1000kg capacity seam-welded red steel hopper rolls smoothly forward on reinforced rocker tracks when released and auto-latches upright upon lowering, complete with top crane lifting lugs and carriage safety chain.',
    image: '/assets/aistudio/bin_c768ba6b.jpeg',
    imageAlt:
      'Heavy-duty red 1000kg forklift self-dumping tipping bin skip mounted on forklift showing curved tipping rockers, fork pockets, and top crane lifting lugs',
    gallery: [
      {
        src: '/assets/aistudio/bin_c768ba6b.jpeg',
        alt: 'Full yard view of red 1000kg forklift tipping bin / self-dumping skip mounted on forklift showing rocker base and crane lugs',
      },
      {
        src: '/assets/aistudio/bin5_34671cde.jpeg',
        alt: 'Action view of 1000kg self-dumping forklift tipping skip tilted forward emptying load into bulk waste skip',
      },
      {
        src: '/assets/aistudio/bin4_bd167b0d.jpeg',
        alt: 'Front three-quarter view showing twin curved rocker tracks, reinforced hopper shell, and twin fork pocket sleeves',
      },
      {
        src: '/assets/aistudio/bin2_0f38770a.jpeg',
        alt: 'Rear-right angle of 1000kg forklift tipping bin showing carriage safety retaining chain, compliance plate, and top crane eyes',
      },
      {
        src: '/assets/aistudio/bin3_a9f147b4.jpeg',
        alt: 'Rear-left angle showing safety retaining chain attached to fork carriage, serialised compliance plate, and reinforced skip rim',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'fl-tipping-bin-1000',
        label: 'Forklift Tipping Bin — 1000kg Heavy Duty Self-Dumping',
        condition: 'Forklift Attachment',
        priceAud: 1299,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '1,480 × 1,100 × 980 mm',
      internalDimensions: 'Reinforced Lip Steel Hopper',
      doorOpening: 'Forward Self-Dumping Rocker Frame',
      tareWeight: '185 kg',
      maxPayload: '1,000 kg SWL',
      cubicCapacity: '1,000 kg / 0.85 m³',
      flooring: '3mm–4mm Continuous Welded Steel Plate',
      steelGrade: 'Heavy-Duty Safety-Red Enamel Steel',
      lockBox: 'Manual Tipping Lever + Carriage Safety Chain + Crane Lugs',
    },
    specOverrides: [
      { label: 'Rated Load Capacity', value: '1,000 kg (0.85 m³ Hopper Volume)' },
      { label: 'External Dimensions', value: '1,480 × 1,100 × 980 mm' },
      { label: 'Dumping Action', value: 'Forward Roll Rocker Frame + Positive Auto Re-Latch' },
      { label: 'Fork Pockets & Lifting', value: 'Channel Fork Sleeves, Safety Chain & Top Crane Lugs' },
      { label: 'Price', value: 'A$1,299.00 Including GST' },
    ],
  },
  {
    id: 'prod-forklift-sweeper-linkage',
    slug: 'forklift-magnetic-sweeper-and-linkage',
    name: 'Forklift Magnetic Sweeper & 3-Point Linkage Attachment',
    sku: 'AIM-FL-SWEEP3PT',
    categoryId: 'forklift-attachments',
    categoryLabel: 'Forklift Attachments',
    categorySlugs: ['forklift-attachments-for-sale'],
    subcategoryId: 'forklift-cages-bins',
    subcategoryLabel: 'Magnetic Sweepers ($249 inc. GST) & Linkage ($1,299 inc. GST)',
    priceAud: 249,
    priceUnitSuffix: 'inc. GST',
    priceLabelOverride: 'From (AUD inc. GST)',
    tag: 'Yard Sweeper · $249 inc. GST',
    featured: false,
    shortDescription:
      'Forklift magnetic yard sweeper bar for A$249 and heavy 3-point linkage forklift hitch attachment for A$1,299 (inc. GST).',
    fullDescription:
      'Keep freight yards, loading bays, and workshops puncture-free with our aluminium-housed quick-release magnetic nail and steel swarf sweeper ($249 inc. GST) featuring top-pull load release handle and fork-clamp eye-bolts, or convert tractor 3-point linkage implements to run directly off standard forklift tynes ($1,299 inc. GST).',
    image: '/assets/aistudio/magnet2_2ddcfacc.jpeg',
    imageAlt:
      'Forklift magnetic yard sweeper bar mounted across dual forklift tynes showing eye-bolt fork clamps and top quick-release handle',
    gallery: [
      {
        src: '/assets/aistudio/magnet2_2ddcfacc.jpeg',
        alt: 'Top-angle yard view of forklift magnetic sweeper bar clamped onto forklift tynes with twin eye-bolts and quick-release bar',
      },
      {
        src: '/assets/aistudio/magnet_cefadd03.jpeg',
        alt: 'Underside wide view of magnetic forklift sweeper holding captured scrap steel bolts, washers, wire offcuts, and yard nails',
      },
      {
        src: '/assets/aistudio/magnet5_57e3cfcf.jpeg',
        alt: 'Operator lifting top quick-release release bar on magnetic sweeper to dump collected scrap metal debris',
      },
      {
        src: '/assets/aistudio/magnet1_ee4b98d1.jpeg',
        alt: 'Close-up of spring-loaded quick-release pull bar, stainless rods, and fork-clamp brackets with eye-bolts',
      },
      {
        src: '/assets/aistudio/magnet3_31949832.jpeg',
        alt: 'Close-up underside magnetic face collecting screws, washers, bolts, and ferrous site debris',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'fl-magnetic-sweeper',
        label: 'Forklift Magnetic Sweeper Attachment (Quick-Release)',
        condition: 'Forklift Attachment',
        priceAud: 249,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'fl-3pt-linkage',
        label: '3 Point Linkage Forklift Attachment (Heavy Structural Frame)',
        condition: 'Forklift Attachment',
        priceAud: 1299,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '1,500–1,800 mm Bar / Cat 1–2 Frame',
      internalDimensions: 'Universal Fork-Clamp Brackets w/ Eye-Bolts',
      doorOpening: 'Pull-Up Quick-Release Dump Bar (Sweeper)',
      tareWeight: '38 – 110 kg',
      maxPayload: 'Heavy Ferrite Magnet / Cat 1–2',
      cubicCapacity: 'Yard Cleanup & Implement Hitch',
      flooring: 'Brushed Aluminium / Structural Steel Housing',
      steelGrade: 'Heavy Structural Alloy & Steel',
      lockBox: 'Clamp Eye-Bolts / Safety Chains Included',
    },
    specOverrides: [
      {
        label: 'Magnetic Sweeper ($249 inc. GST)',
        value: 'High-Pull Ferrite Array with Quick-Dump Pull-Up Release Handle',
      },
      {
        label: '3-Point Linkage ($1,299 inc. GST)',
        value: 'Category 1 & 2 Tractor Implement Pins on Fork Frame',
      },
      { label: 'Dimensions & Span', value: '1,500–1,800 mm Sweeper Bar / Cat 1–2 Frame' },
      { label: 'Mounting', value: 'Universal Fork Clamps w/ Eye-Bolts / Pocket Frame' },
      { label: 'Pricing Basis', value: 'AUD Including GST' },
    ],
  },
  {
    id: 'prod-electric-forklift-1t',
    slug: '1-ton-electric-forklift-sideshift',
    name: '1 Ton Electric Forklift with SideShift',
    sku: 'AIM-FL-E1000SS',
    categoryId: 'forklift-attachments',
    categoryLabel: 'Forklift Attachments',
    categorySlugs: ['forklift-attachments-for-sale'],
    subcategoryId: 'forklift-electric-forklifts',
    subcategoryLabel: 'Electric Forklift w/ SideShift ($11,500 inc. GST)',
    priceAud: 11500,
    priceUnitSuffix: 'inc. GST',
    priceLabelOverride: 'AUD inc. GST',
    tag: '1T Electric Forklift · $11,500 inc. GST',
    featured: true,
    shortDescription:
      'Low-maintenance, user-serviceable 1 Ton Electric Forklift with SideShift for A$11,500 (inc. GST). 60V/120Ah AC Drive (~5h run time), 5 user-replaceable cells & 240V charger.',
    fullDescription:
      'Low maintenance and user serviceable 1 Ton Electric Forklift with hydraulic SideShift engineered for warehouses, factories, and yard container loading. Powered by a 60 Volt / 120 amp hour AC Drive system delivering approx. 5 hours working time with High/Low Speed selectable drive. Features Power Steering, LED Lights, Reverse Buzzer, digital SoC/hour gauge, and 5 user-replaceable individual battery cells with an included 240V Single Phase charger (approx. 8 hours to charge). Also includes toolkit and grease gun, with Solid Tyres available in either standard black or non-marking.',
    image: '/assets/aistudio/carlift2_6523abb8.jpeg',
    imageAlt:
      'New 1 Ton Electric Forklift with SideShift showing red/black body, overhead guard, LED spotlight, amber beacon, power steering cab, and steel forks',
    gallery: [
      {
        src: '/assets/aistudio/carlift2_6523abb8.jpeg',
        alt: 'Side view of 1 Ton Electric Forklift with SideShift showing operator cab, LED work light, amber beacon, hydraulic controls, and forks',
      },
      {
        src: '/assets/aistudio/carlift_d3a1d147.jpeg',
        alt: 'Yard stock lineup of 1 Ton Electric Forklifts with hydraulic SideShift carriages ready for Australia-wide dispatch',
      },
      {
        src: '/assets/aistudio/carlift6_43c5f4c0.jpeg',
        alt: 'Front-left three-quarter view highlighting hydraulic SideShift carriage, duplex mast chains, solid tyres, and safety backrest',
      },
      {
        src: '/assets/aistudio/carlift3_c47958a7.jpeg',
        alt: 'Front-right three-quarter view showing CE compliance plate, hydraulic SideShift cylinder, solid tyres, and operator station',
      },
      {
        src: '/assets/aistudio/carlift4_a8ebce64.jpeg',
        alt: 'Under-bonnet view of 60V/120Ah battery bay showing 5 individual user-replaceable battery cells, 240V charger hardware, Anderson plug, and included toolkit box',
      },
      {
        src: '/assets/aistudio/carlift5_8fa874ff.jpeg',
        alt: 'Digital dashboard display showing battery state-of-charge (SOC 100%, 63V), speed (km/h), and hour meter',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'fl-e1000-std-tyres',
        label: '1 Ton Electric Forklift w/ SideShift — Standard Black Solid Tyres',
        condition: 'Forklift Attachment',
        priceAud: 11500,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'fl-e1000-nonmarking-tyres',
        label: '1 Ton Electric Forklift w/ SideShift — Non-Marking Solid Tyres',
        condition: 'Forklift Attachment',
        priceAud: 11500,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '1,000 kg Lift w/ Hydraulic SideShift',
      internalDimensions: '60V / 120Ah AC Drive (5 Individual Cells)',
      doorOpening: 'Single-Phase 240V Charger Included (~8 hrs)',
      tareWeight: 'Approx. 1,700 kg',
      maxPayload: '1,000 kg (1 Ton) Rated SWL',
      cubicCapacity: 'Approx. 5 Hours Working Time',
      flooring: 'Solid Tyres (Standard or Non-Marking)',
      steelGrade: 'Power Steering · LED Lights · Reverse Buzzer',
      lockBox: 'Includes Toolkit, Grease Gun & High/Low Speed',
    },
    specOverrides: [
      { label: 'Lift Capacity & Carriage', value: '1 Ton (1,000 kg) with Hydraulic SideShift' },
      { label: 'Electrical System', value: '60 Volt / 120Ah AC Drive · Approx. 5 Hours Working Time' },
      { label: 'Battery Configuration', value: 'User-Replaceable Batteries — 5 Individual Cells (Low Maintenance)' },
      { label: 'Charger Included', value: 'Single Phase 240V Charger Included (Approx. 8 Hours Charge)' },
      { label: 'Tyres & Speed', value: 'Solid Tyres (Non-Marking or Standard) · High/Low Speed Selectable' },
      { label: 'Controls & Safety', value: 'Power Steering, LED Lights, Reverse Buzzer + SoC Display' },
      { label: 'Service Kit Included', value: 'Toolkit & Grease Gun Included (User Serviceable)' },
      { label: 'Overall Vehicle Weight', value: 'Approx. 1,700 kg' },
      { label: 'Price', value: 'A$11,500.00 Including GST' },
    ],
  },
  {
    id: 'prod-marrell-skip-bin',
    slug: '9m3-marrell-skip-bin-walk-in-door',
    name: '9 Cubic Metre Skip Bin with Walk-In Door (4m³ – 12m³)',
    sku: 'AIM-SKIP-9M3-WLK',
    categoryId: 'forklift-attachments',
    categoryLabel: 'Forklift Attachments',
    categorySlugs: ['forklift-attachments-for-sale'],
    subcategoryId: 'forklift-cages-bins',
    subcategoryLabel: 'Marrell Walk-In Skip Bins ($2,350–$4,250 inc. GST)',
    priceAud: 3450,
    priceUnitSuffix: 'inc. GST',
    priceLabelOverride: '9m³ Price (AUD inc. GST)',
    tag: '9m³ Walk-In Skip · $3,450 inc. GST',
    featured: true,
    shortDescription:
      '9 Cubic Metre Marrell-style skip bin with walk-in door for A$3,450.00 inc. GST (4m³–12m³ sizes in stock). Made to Australian Standard: 4mm floor, 3mm walls & reinforced lifting points.',
    fullDescription:
      'In stock and ready to go: heavy-duty 9 Cubic Metre skip bin with hinged walk-in door built strictly to Australian Standard. Fabricated with a heavy 4mm steel floor plate, 3mm steel walls, and fully reinforced lifting points, floor channels, and wall gussets. Fitted with Marrell Style Lifting points and reinforced bottom rails for reliable truck hook-up and heavy site use. Available in 4m³, 6m³, 8m³, 9m³ ($3,450.00 inc. GST), 10m³, and 12m³ sizes.',
    image: '/assets/aistudio/skip_a2f31b6a.jpeg',
    imageAlt:
      'In-stock royal-blue Australian Standard Marrell skip bins with walk-in doors, reinforced 4mm bottom rails, welded Marrell lifting lugs, and safety reflective strips',
    gallery: [
      {
        src: '/assets/aistudio/skip_a2f31b6a.jpeg',
        alt: 'Full yard view of blue Australian Standard 9 Cubic Metre Marrell skip bins with walk-in doors, welded Marrell lifting pins, and reinforced base runners',
      },
      {
        src: '/assets/aistudio/skip1_b3abcd5f.jpeg',
        alt: 'End view showing heavy-duty hinged walk-in door, sliding lock bar, reinforced corner gussets, and yellow reflective corner markings',
      },
      {
        src: '/assets/aistudio/skip3_d281fd5a.jpeg',
        alt: 'Close-up side view of reinforced 3mm walls, top channel rail, and heavy welded Marrell style lifting lugs',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'skip-marrell-9m3',
        label: '9 Cubic Metre (9m³) Skip Bin w/ Walk-In Door (4,000 × 1,700 × 1,450 mm)',
        condition: 'Forklift Attachment',
        priceAud: 3450,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'skip-marrell-4m3',
        label: '4 Cubic Metre (4m³) Skip Bin w/ Walk-In Door (2,600 × 1,500 × 1,100 mm)',
        condition: 'Forklift Attachment',
        priceAud: 2350,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'skip-marrell-6m3',
        label: '6 Cubic Metre (6m³) Skip Bin w/ Walk-In Door (3,400 × 1,550 × 1,250 mm)',
        condition: 'Forklift Attachment',
        priceAud: 2790,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'skip-marrell-8m3',
        label: '8 Cubic Metre (8m³) Skip Bin w/ Walk-In Door (3,800 × 1,650 × 1,350 mm)',
        condition: 'Forklift Attachment',
        priceAud: 3190,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'skip-marrell-10m3',
        label: '10 Cubic Metre (10m³) Skip Bin w/ Walk-In Door (4,200 × 1,750 × 1,550 mm)',
        condition: 'Forklift Attachment',
        priceAud: 3790,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'skip-marrell-12m3',
        label: '12 Cubic Metre (12m³) Skip Bin w/ Walk-In Door (4,500 × 1,800 × 1,650 mm)',
        condition: 'Forklift Attachment',
        priceAud: 4250,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '4,000 × 1,700 × 1,450 mm (9m³)',
      internalDimensions: 'Range: 4m³ to 12m³ Capacities',
      doorOpening: 'Heavy-Duty Hinged Walk-In Rear Door',
      tareWeight: '420 – 780 kg (Depending on Size)',
      maxPayload: 'Marrell Style Lifting Points',
      cubicCapacity: '9 m³ (4m³ / 6m³ / 8m³ / 9m³ / 10m³ / 12m³)',
      flooring: '4mm Reinforced Steel Floor + Bottom Rails',
      steelGrade: 'Australian Standard 3mm Reinforced Walls',
      lockBox: 'Welded Marrell Lugs, Heavy Latches & Tipping Bars',
    },
    specOverrides: [
      {
        label: 'Standard & Plate Thickness',
        value: 'Made to Australian Standard — 4mm Reinforced Floor · 3mm Reinforced Walls',
      },
      {
        label: 'Sizes & Pricing (AUD Inc. GST)',
        value: '4m³ $2,350 · 6m³ $2,790 · 8m³ $3,190 · 9m³ $3,450 · 10m³ $3,790 · 12m³ $4,250 inc. GST',
      },
      {
        label: 'Lifting System & Base',
        value: 'Marrell Style Lifting Points, Fully Reinforced Lugs & Bottom',
      },
      {
        label: 'Access & Availability',
        value: 'Hinged Lockable Walk-In Wheelbarrow Door · In Stock & Ready to Go',
      },
      { label: '9m³ Featured Price', value: 'A$3,450.00 Including GST' },
    ],
  },
  {
    id: 'prod-ute-canopy-1500',
    slug: 'ute-canopy-black-1500',
    name: 'Ute Canopy – Black – 1500 Size (1200mm – 2100mm)',
    sku: 'AIM-UTE-CANOPY-1500',
    categoryId: 'forklift-attachments',
    categoryLabel: 'Forklift Attachments',
    categorySlugs: ['forklift-attachments-for-sale'],
    subcategoryId: 'forklift-cages-bins',
    subcategoryLabel: 'Black Powder-Coated Ute Canopies ($1,750–$2,690 inc. GST)',
    priceAud: 2000,
    priceUnitSuffix: 'inc. GST',
    priceLabelOverride: '1500 Size (AUD inc. GST)',
    tag: 'Ute Canopy 1500 · $2,000 inc. GST',
    featured: true,
    shortDescription:
      'Black Semi-Gloss Powder Coated Ute Canopy – 1500 Size (1770W × 1500L × 860mmH) for A$2,000.00 inc. GST. Suits Single or Dual Cab standard tray with modern Whale Tail locks & gas shocks.',
    fullDescription:
      'Heavy-duty Ute Canopy in a Semi Gloss, Tough Powder Coated Black Finish featuring a fully open internal space (1770W × 1500L × 860mmH on the 1500 size for A$2,000.00 inc. GST). Engineered to suit Single or Dual Cab utes (fits standard ute tray sizes). Built with fully opening side doors equipped with 2 modern stainless Whale Tail locks/handles on each door, full-length piano hinges, twin gas shocks for easy opening, and weather-sealed framing. Available across multiple tray lengths (1200mm, 1500mm, 1700mm, 1800mm & 2100mm).',
    image: '/assets/aistudio/toolbox2_c4fbc702.jpeg',
    imageAlt:
      'Black Semi-Gloss Powder Coated Ute Canopy 1500 Size showing twin stainless Whale Tail locks, side door hinge, and tapered roof profile',
    gallery: [
      {
        src: '/assets/aistudio/toolbox2_c4fbc702.jpeg',
        alt: 'Front-left three-quarter view of Black Ute Canopy 1500 Size (1770W x 1500L x 860mmH) with Semi Gloss Tough Powder Coated Finish and dual Whale Tail locks',
      },
      {
        src: '/assets/aistudio/toolbox_f1fe5aa9.jpeg',
        alt: 'Exterior side view of Black Ute Canopy showing full-width gullwing door, twin modern stainless Whale Tail locks/handles, and tough semi-gloss black finish',
      },
      {
        src: '/assets/aistudio/toolbox4_4744c118.jpeg',
        alt: 'Rear three-quarter angle of Black Ute Canopy displaying solid rear wall, clean tapered profile, and dual side-access doors',
      },
      {
        src: '/assets/aistudio/toolbox1_73901630.jpeg',
        alt: 'Open-door interior view showing completely open internal space, twin gas shocks for easy opening, stainless steel piano hinge, weather seal, and dual rear Whale Tail lock latches',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'ute-canopy-black-1500',
        label: '1500 Size – Black (1770W × 1500L × 860mmH · Single or Dual Cab)',
        condition: 'Forklift Attachment',
        priceAud: 2000,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'ute-canopy-black-1200',
        label: '1200 Size – Black (1770W × 1200L × 860mmH · Dual Cab Tray)',
        condition: 'Forklift Attachment',
        priceAud: 1750,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'ute-canopy-black-1700',
        label: '1700 Size – Black (1770W × 1700L × 860mmH · Extra / Dual Cab)',
        condition: 'Forklift Attachment',
        priceAud: 2250,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'ute-canopy-black-1800',
        label: '1800 Size – Black (1770W × 1800L × 860mmH · Dual / Extra Cab)',
        condition: 'Forklift Attachment',
        priceAud: 2390,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'ute-canopy-black-2100',
        label: '2100 Size – Black (1770W × 2100L × 860mmH · Single Cab Full Tray)',
        condition: 'Forklift Attachment',
        priceAud: 2690,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '1770W × 1500L × 860mmH (1500 Size)',
      internalDimensions: 'Fully Open Internal Space (1200L–2100L Sizes)',
      doorOpening: 'Dual Fully Opening Doors w/ Twin Gas Shocks',
      tareWeight: 'Fits Standard Single or Dual Cab Ute Tray',
      maxPayload: 'Open Floor Design for Tools & Gear',
      cubicCapacity: '2.28 m³ Open Internal Volume (1500 Size)',
      flooring: 'Heavy-Duty Reinforced Base Channel & Weather Seals',
      steelGrade: 'Semi Gloss, Tough Black Powder Coated Finish',
      lockBox: '2 Modern Stainless Whale Tail Locks/Handles Each Door',
    },
    specOverrides: [
      { label: '1500 Size Dimensions', value: '1770W × 1500L × 860mmH' },
      {
        label: 'Sizes & Prices (AUD Inc. GST)',
        value: '1200L $1,750 · 1500L $2,000 · 1700L $2,250 · 1800L $2,390 · 2100L $2,690 inc. GST',
      },
      { label: 'Vehicle Fitment', value: 'Suit Single or Dual Cab Ute (Fits Standard Tray Size)' },
      {
        label: 'Interior & Doors',
        value: 'Fully Open Internal Space · Fully Opening Doors w/ Twin Gas Shocks & Piano Hinges',
      },
      {
        label: 'Locks & Finish',
        value: '2 Modern Whale Tail Locks/Handles Each Door · Semi Gloss, Tough Powder Coated Black Finish',
      },
      { label: '1500 Size Price', value: 'A$2,000.00 Including GST' },
    ],
  },
  {
    id: 'prod-transportable-office-site',
    slug: 'transportable-office-site',
    name: 'Transportable Office Site',
    sku: 'AIM-TB-OFFICE-SITE',
    categoryId: 'transportable-buildings',
    categoryLabel: 'Transportable Buildings',
    categorySlugs: ['transportable-buildings-for-sale'],
    subcategoryId: 'transportable-offices-pods',
    subcategoryLabel: 'Transportable Office Site ($7,500 inc. GST)',
    priceAud: 7500,
    priceLabelOverride: 'AUD inc. GST',
    tag: 'Site Office · $7,500 inc. GST',
    featured: true,
    shortDescription:
      'Insulated Transportable Office Site for A$7,500 (inc. GST) with full-height black sliding glass entry, end sliding window, twin ceiling LEDs, wall GPOs & AS/NZS RCD switchboard.',
    fullDescription:
      'Turnkey insulated Transportable Office Site built inside a heavy charcoal structural steel frame with white insulated sandwich panels, overhead crane corner castings, and integrated base forklift pockets. Fitted complete with black-framed sliding glass frontage, double end sliding window, flush round ceiling LED lighting, multiple GPO power outlets, and an AS/NZS compliant distribution board with 32A main switch and three 30mA RCBO safety breakers (20A, 16A, 10A).',
    image: '/assets/aistudio/office1_04ca21ed.jpeg',
    imageAlt:
      'Transportable Office Site exterior front view showing charcoal steel frame, white insulated panels, and black sliding glass doors',
    gallery: [
      {
        src: '/assets/aistudio/office1_04ca21ed.jpeg',
        alt: 'Exterior front view of Transportable Office Site with charcoal steel frame, white sandwich panel walls, and black sliding glass door frontage',
      },
      {
        src: '/assets/aistudio/office5_7956fa9d.jpeg',
        alt: 'Exterior end wall view of Transportable Office Site showing double black-framed sliding window and corner crane lifting castings',
      },
      {
        src: '/assets/aistudio/office2_94fb55a4.jpeg',
        alt: 'Interior view showing flush ceiling LED lights, black sliding glass doors, side window, light switch, and GPO power point',
      },
      {
        src: '/assets/aistudio/office3_8ca11c94.jpeg',
        alt: 'Interior view looking out through full-height double sliding glass doors with left and right wall GPO outlets',
      },
      {
        src: '/assets/aistudio/office4_629324a4.jpeg',
        alt: 'Interior end view showing double sliding window, ceiling LED downlight, mounted switchboard, and power outlets',
      },
      {
        src: '/assets/aistudio/office6_09a5c27d.jpeg',
        alt: 'Close-up of pre-wired AS/NZS compliant switchboard with 32A isolator and 20A/16A/10A 30mA RCD circuit breakers',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'tb-office-site-std',
        label: 'Transportable Office Site — Insulated Cabin w/ Sliding Glass & Switchboard',
        condition: 'Transportable Building',
        priceAud: 7500,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: 'Compact Insulated Transportable Site Office Footprint',
      internalDimensions: 'Insulated EPS Sandwich Wall & Ceiling Lining',
      doorOpening: 'Full-Height Black Aluminium Tinted Sliding Glass Entry',
      tareWeight: 'Structural Steel Frame Chassis',
      maxPayload: 'Commercial Site Office Floor Spec',
      cubicCapacity: 'Open-Plan Desk & Meeting Bay',
      flooring: 'Commercial Flooring (Factory Protective Film Applied)',
      steelGrade: 'Charcoal Structural Steel Frame + Insulated Panels',
      lockBox: 'Keyed Sliding Glass Entry + Corner Crane Lifting Lugs',
    },
    specOverrides: [
      {
        label: 'Price (AUD Inc. GST)',
        value: '$7,500 inc. GST (Ex-Depot Dispatch)',
      },
      {
        label: 'Glazing & Access',
        value: 'Full-Height Keyed Sliding Glass Frontage + Black End Sliding Window',
      },
      {
        label: 'Electrical Board (AS/NZS)',
        value: '32A Main Isolator + 3 × 30mA RCBO Breakers (20A, 16A, 10A)',
      },
      {
        label: 'Lighting & Power',
        value: 'Twin Flush Round Ceiling LED Downlights, Wall Switch & Multiple GPOs',
      },
      {
        label: 'Transport & Lifting',
        value: 'ISO Corner Crane Castings + Structural Forklift Base',
      },
    ],
  },
  {
    id: 'prod-20ft-refurb-office',
    slug: '20-foot-office-in-refurbished-shipping-container',
    name: '20 Foot Office in Refurbished Shipping Container',
    sku: 'AIM-20FT-OFFICE-RFB',
    categoryId: 'transportable-buildings',
    categoryLabel: 'Transportable Buildings',
    categorySlugs: ['transportable-buildings-for-sale', '20ft-shipping-containers'],
    subcategoryId: 'transportable-offices-pods',
    subcategoryLabel: '20ft Refurbished Office ($7,000 inc. GST)',
    priceAud: 7000,
    priceLabelOverride: 'AUD inc. GST',
    sizeFt: 20,
    tag: 'Refurbished Office · A/C · $7,000 inc. GST',
    featured: true,
    shortDescription:
      'Turnkey 20ft refurbished shipping container site office finished in clean white steel with split-system air conditioning, insulated lined interior, LED batten lighting, sliding windows, steel entry door, and timber-look flooring — A$7,000 inc. GST.',
    fullDescription:
      'Plug-and-play 20 Foot Office converted from a refurbished steel shipping container — priced at A$7,000 AUD inc. GST. Exterior features freshly painted white corrugated steel walls, ISO corner castings, integrated base forklift pockets, a heavy-duty keyed personnel steel door with vision window, exterior LED porch light, multiple aluminium-framed sliding glass windows for natural light and cross-ventilation, an external electrical distribution/disconnect box with weatherproof conduit, and a bracket-mounted outdoor split-system air conditioning condenser. Inside, the workspace is fully lined with insulated smooth white walls and ceiling, dark timber-look vinyl plank flooring with charcoal skirting, dual linear LED ceiling batten lights, a wall-mounted split-system reverse-cycle air conditioner, internal vestibule partition door, and multiple power outlets along both walls — ideal for construction sites, sales offices, mining & rural hubs, freight yards, and backyard home offices.',
    image:
      '/assets/aistudio/20-foot-office-in-refurbished-shipping-container13_cbf32ecc.webp',
    imageAlt:
      'White refurbished 20 foot shipping container office exterior with steel entry door, vision window, exterior light, and sliding windows',
    gallery: [
      {
        src: '/assets/aistudio/20-foot-office-in-refurbished-shipping-container13_cbf32ecc.webp',
        alt: 'Front three-quarter view of refurbished 20ft white shipping container office with steel personnel door, vision panel, exterior porch light, sliding windows, and base forklift pockets',
      },
      {
        src: '/assets/aistudio/20-foot-office-in-refurbished-shipping-container14_52852184.webp',
        alt: 'Side and rear three-quarter view showing steel entry door, sliding window, external electrical disconnect box, and wall-bracketed split-system A/C condenser unit',
      },
      {
        src: '/assets/aistudio/20-foot-office-in-refurbished-shipping-container15_fabc7995.webp',
        alt: 'Opposite exterior angle of clean white refurbished 20ft office container with dual aluminium-framed sliding glass windows and forklift pockets',
      },
      {
        src: '/assets/aistudio/20-foot-office-in-refurbished-shipping-container21_81e6a290.webp',
        alt: 'Close exterior view highlighting mounted split-system air conditioning condenser on welded steel bracket, electrical breaker panel, conduit, and rear side entry door',
      },
      {
        src: '/assets/aistudio/20-foot-office-in-refurbished-shipping-container23_b89dc3c6.webp',
        alt: 'Interior view of 20ft refurbished container office showing white lined insulated walls, dark timber-look vinyl plank flooring, LED batten ceiling lights, wall-mounted split-system A/C, and vestibule door',
      },
      {
        src: '/assets/aistudio/20-foot-office-in-refurbished-shipping-container25_7d42c597.webp',
        alt: 'Interior view facing end window showing bright natural daylight from dual sliding windows, linear LED lighting, split-system air conditioner, timber-look flooring, and wall power outlets',
      },
    ],
    depots: ['Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)', 'Perth (WA)'],
    variants: [
      {
        id: '20ft-refurb-office-ac',
        label: '20ft Refurbished Container Office — Insulated w/ Split-System A/C',
        condition: 'Transportable Building',
        priceAud: 7000,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '6,058 × 2,438 × 2,591 mm',
      internalDimensions: '5,800 × 2,250 × 2,320 mm (approx. lined)',
      doorOpening: 'Keyed Steel Personnel Door w/ Vision Window',
      tareWeight: '2,650 kg (approx.)',
      maxPayload: 'Self-Supporting ISO Steel Office Frame',
      cubicCapacity: '13.1 m² Floor Area',
      flooring: 'Dark Timber-Look Vinyl Plank Flooring w/ Skirting',
      steelGrade: 'Refurbished White Corrugated Steel w/ Insulated Lining',
      lockBox: 'Keyed Entry Door & External Electrical Panel',
    },
    specOverrides: [
      { label: 'Unit Type', value: '20 Foot Office in Refurbished Shipping Container' },
      { label: 'Price (AUD Inc. GST)', value: '$7,000 inc. GST (Ex-Depot Dispatch)' },
      { label: 'Climate Control', value: 'Split-System Air Conditioner (Indoor Head + Bracketed Condenser)' },
      { label: 'Interior Lining', value: 'Insulated Smooth White Walls & Ceiling w/ Vestibule Door' },
      { label: 'Flooring', value: 'Dark Timber-Look Vinyl Plank w/ Charcoal Skirting' },
      { label: 'Windows & Entry', value: '3× Aluminium Sliding Glass Windows + Steel PA Door w/ Vision Panel' },
      { label: 'Lighting & Power', value: '2× Linear LED Ceiling Battens, Exterior Light, GPOs & External Breaker Box' },
      { label: 'Transport & Lifting', value: 'ISO Corner Castings & Integrated Base Forklift Pockets' },
    ],
  },
  {
    id: 'prod-20ft-hc-observation',
    slug: '20ft-high-cube-fixed-glazing-observation-container',
    name: '20ft High Cube Fixed Glazing Observation Container',
    sku: 'AIM-20HC-OBS',
    categoryId: 'transportable-buildings',
    categoryLabel: 'Transportable Buildings',
    categorySlugs: ['transportable-buildings-for-sale', '20ft-shipping-containers'],
    subcategoryId: 'transportable-offices-pods',
    subcategoryLabel: '20ft Observation Container ($6,200 inc. GST)',
    priceAud: 6200,
    priceLabelOverride: 'AUD inc. GST',
    sizeFt: 20,
    tag: 'Panoramic Glazing · Shutters · $6,200 inc. GST',
    featured: true,
    shortDescription:
      '20ft High Cube Observation Container with wrap-around fixed glazing, exterior security roller shutters, split-system air conditioning, recessed power inlet, LED lighting, and insulated white interior — A$6,200 inc. GST.',
    fullDescription:
      'Purpose-built 20ft High Cube Fixed Glazing Observation Container (Unit ID HCSU 349952 8, ISO 25G6) priced at A$6,200 AUD inc. GST. Designed for 360-degree site visibility, featuring three wide fixed-glazing panoramic windows along each long side plus full-width observation glass at the rear end and a viewing window beside the keyed steel personnel door. Every window is fitted with integrated manual exterior security roller shutters with internal belt controls for full after-hours lock-up and weather protection. Inside, the insulated white lined cabin includes a wall-mounted split-system air conditioner (with lockable mesh-screened condenser compartment integrated below the front window), linear ceiling LED lighting, wall skirting power trunking with dual GPO outlets, recessed external shore-power inlet socket, and a sealed varnished hardwood/marine-plywood floor. Ideal for port & freight gatehouses, weighbridge control rooms, construction supervision, motorsport/event VIP observation boxes, and remote security posts.',
    image:
      '/assets/aistudio/20ft-High-Cube-Observation-Container4_18adca88.jpg',
    imageAlt:
      'White 20ft High Cube Fixed Glazing Observation Container HCSU 349952 8 with personnel door, lockable A/C vent enclosure, and three wide side observation windows',
    gallery: [
      {
        src: '/assets/aistudio/20ft-High-Cube-Observation-Container4_18adca88.jpg',
        alt: 'Front three-quarter view of 20ft High Cube observation container HCSU 349952 8 showing keyed entry door, front window, lockable mesh A/C condenser bay, and panoramic side glazing',
      },
      {
        src: '/assets/aistudio/20ft-High-Cube-Observation-Container5_d2c4c6ad.jpg',
        alt: 'Rear three-quarter view showing wide end fixed-glazing window, three side observation windows, corner safety markings, and recessed external red shore-power inlet socket',
      },
      {
        src: '/assets/aistudio/20ft-High-Cube-Observation-Container_fb3aede6.jpg',
        alt: 'Opposite side three-quarter view highlighting full wrap-around panoramic fixed glass windows, High Cube height, ISO corner castings, and integrated forklift pockets',
      },
      {
        src: '/assets/aistudio/20ft-High-Cube-Observation-Container3_a61ec548.jpg',
        alt: 'Side elevation showing all three exterior manual security roller shutters closed down over the fixed-glazing observation windows for after-hours protection',
      },
      {
        src: '/assets/aistudio/20ft-High-Cube-Observation-Container1_1adc1b41.jpg',
        alt: 'Interior view showing smooth white insulated wall panels, three wide fixed glass windows with manual roller shutter straps, skirting power outlets, and varnished timber floor',
      },
      {
        src: '/assets/aistudio/20ft-High-Cube-Observation-Container2_dfd36a78.jpg',
        alt: 'Interior view looking toward entry door featuring wall-mounted split-system air conditioner, ceiling LED linear light, wrap-around side observation windows, and glossy sealed floor',
      },
    ],
    depots: ['Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)', 'Perth (WA)'],
    variants: [
      {
        id: '20ft-hc-observation',
        label: '20ft High Cube Fixed Glazing Observation Container (Roller Shutters + A/C)',
        condition: 'Transportable Building',
        priceAud: 6200,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '6,058 × 2,438 × 2,896 mm (High Cube)',
      internalDimensions: '5,800 × 2,260 × 2,580 mm (approx. lined)',
      doorOpening: 'Keyed Steel Personnel Entry Door',
      tareWeight: '2,800 kg (approx.)',
      maxPayload: 'Self-Supporting High Cube ISO Frame',
      cubicCapacity: '13.1 m² Floor Area',
      flooring: 'Sealed Varnished Hardwood / Marine Plywood Floor',
      steelGrade: 'White Corrugated Steel w/ Insulated Panel Lining',
      lockBox: 'Keyed Entry Door & Full Security Roller Shutters',
    },
    specOverrides: [
      { label: 'Unit Type / Code', value: '20ft High Cube Fixed Glazing Observation Container (HCSU 349952 8)' },
      { label: 'Price (AUD Inc. GST)', value: '$6,200 inc. GST (Ex-Depot Dispatch)' },
      { label: 'Glazing Layout', value: 'Wrap-Around Fixed Glazing (3× Each Side + Rear End + Front Window)' },
      { label: 'Security Shutters', value: 'Integrated Exterior Manual Roller Shutters w/ Internal Belt Controls' },
      { label: 'Climate Control', value: 'Wall-Mounted Split-System A/C + Lockable Mesh Condenser Enclosure' },
      { label: 'Electrical & Lighting', value: 'Recessed Shore-Power Inlet, Linear Ceiling LED & Skirting GPO Trunking' },
      { label: 'Interior & Floor', value: 'Smooth White Insulated Lining & Sealed Varnished Timber Floor' },
      { label: 'Transport & Lifting', value: 'High Cube ISO Corner Castings & Integrated Base Forklift Pockets' },
    ],
  },
  {
    id: 'prod-20ft-mobile-office-trailer',
    slug: '20ft-mobile-office-container-with-trailer',
    name: '20ft Mobile Office Container With Trailer',
    sku: 'AIM-20FT-MOB-TRL',
    categoryId: 'transportable-buildings',
    categoryLabel: 'Transportable Buildings',
    categorySlugs: ['transportable-buildings-for-sale', '20ft-shipping-containers'],
    subcategoryId: 'transportable-offices-pods',
    subcategoryLabel: '20ft Mobile Office w/ Trailer ($8,000 inc. GST)',
    priceAud: 8000,
    priceLabelOverride: 'AUD inc. GST',
    sizeFt: 20,
    tag: 'Towable Office · Trailer · $8,000 inc. GST',
    featured: true,
    shortDescription:
      'Tow-ready 20ft Mobile Shipping Container Office mounted on a heavy-duty tandem-axle trailer chassis with 4 stabiliser jacks, fold-out steel stairs with handrail, barred security windows, wall A/C, and insulated lined interior — A$8,000 inc. GST.',
    fullDescription:
      'Fully mobile 20ft Shipping Container Office mounted directly on a heavy-duty tandem-axle steel trailer chassis — priced at A$8,000 AUD inc. GST. Built for crews that move between sites without waiting for crane hire, featuring a rugged sand-beige corrugated steel 20ft container body, towbar drawbar hitch, dual-axle trailer with reflective safety tape, four corner drop-down stabiliser jacks for fast on-site levelling, and fold-out black steel 4-step entry stairs with non-slip aluminium treads and safety handrail. Exterior security includes twin sliding windows fitted with vertical steel security bars, a heavy-duty personnel access door with keyed lock and red security lock-bar, and retained end cargo doors. Inside, the insulated cabin is lined with smooth grey walls and ceiling, dark flooring, overhead linear light, multiple wall power outlets, and a through-the-wall air conditioner for year-round comfort — ideal for civil roadworks, regional construction, agriculture, mobile incident command, and remote event management (confirm state road registration/towing compliance prior to highway transit).',
    image:
      '/assets/aistudio/20ft-Mobile-Office-Container-With-Trailer1_1c26075d.jpg',
    imageAlt:
      'Beige 20ft mobile shipping container office mounted on a tandem-axle trailer with stabiliser jacks, fold-out steel entry stairs, and security-barred windows',
    gallery: [
      {
        src: '/assets/aistudio/20ft-Mobile-Office-Container-With-Trailer1_1c26075d.jpg',
        alt: 'Three-quarter exterior view of 20ft mobile container office on tandem-axle trailer with corner stabiliser jacks, fold-out black steel stairs, personnel door, barred sliding windows, and rear cargo doors',
      },
      {
        src: '/assets/aistudio/IMG_20171025_160402-1_c7409ec7.webp',
        alt: 'Full tow-ready view of 20ft mobile office container hitched to truck showing tandem wheels, reflective trailer tape, red security door lock bar, red corner castings, barred windows, and end wall air conditioner',
      },
      {
        src: '/assets/aistudio/20ft-Mobile-Office-Container-With-Trailer2_041ecefe.jpg',
        alt: 'Interior view of 20ft mobile container office featuring smooth grey insulated walls and ceiling, dark flooring, overhead linear light, wall-mounted air conditioner, GPO power outlets, and barred sliding window',
      },
      {
        src: '/assets/aistudio/20ft-Mobile-Office-Container-With-Trailer3_1993424b.jpg',
        alt: 'Close-up of heavy-duty fold-out black steel 4-step entry staircase with non-slip aluminium treads, integrated safety handrail, trailer chassis frame, and tandem wheels',
      },
    ],
    depots: ['Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)', 'Perth (WA)'],
    variants: [
      {
        id: '20ft-mobile-office-trailer',
        label: '20ft Mobile Office Container w/ Tandem-Axle Trailer, Stairs & A/C',
        condition: 'Transportable Building',
        priceAud: 8000,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '6,058 × 2,438 mm Body (on Tandem-Axle Trailer)',
      internalDimensions: '5,800 × 2,260 × 2,320 mm (approx. lined)',
      doorOpening: 'Keyed Steel PA Door + Fold-Out 4-Step Stairs w/ Handrail',
      tareWeight: '3,400 kg (approx. container + trailer)',
      maxPayload: 'Heavy-Duty Tandem-Axle Chassis w/ 4× Stabilizer Jacks',
      cubicCapacity: '13.1 m² Floor Area',
      flooring: 'Dark Commercial Vinyl / Heavy-Duty Office Floor',
      steelGrade: 'Sand-Beige Corrugated Steel w/ Smooth Grey Insulated Lining',
      lockBox: 'Keyed Entry Door, Red Security Bar & Window Bars',
    },
    specOverrides: [
      { label: 'Unit Type', value: '20ft Mobile Office Container With Tandem-Axle Trailer' },
      { label: 'Price (AUD Inc. GST)', value: '$8,000 inc. GST (Ex-Depot Dispatch)' },
      { label: 'Trailer Chassis', value: 'Tandem-Axle Steel Trailer, Towbar Hitch & Reflective Safety Tape' },
      { label: 'Levelling & Entry', value: '4× Drop-Down Stabilizer Jacks & Fold-Out 4-Step Steel Stairs w/ Handrail' },
      { label: 'Windows & Security', value: '2× Barred Sliding Windows, Keyed PA Door & Red Steel Security Bar' },
      { label: 'Climate Control', value: 'Through-the-Wall Air Conditioner Unit Installed' },
      { label: 'Interior Finish', value: 'Insulated Smooth Grey Walls/Ceiling, Dark Floor, Linear Light & GPOs' },
      { label: 'Compliance Note', value: 'Confirm state road registration & towing rating before highway transit' },
    ],
  },
  {
    id: 'prod-transportable-folding-office',
    slug: 'folding-transportable-site-office-room',
    name: 'Folding & Insulated Transportable Office Site',
    sku: 'AIM-TB-OFFICE',
    categoryId: 'transportable-buildings',
    categoryLabel: 'Transportable Buildings',
    categorySlugs: ['transportable-buildings-for-sale'],
    subcategoryId: 'transportable-offices-pods',
    subcategoryLabel: 'Folding Offices ($6,200–$10,500 inc. GST)',
    priceAud: 6200,
    priceLabelOverride: 'From (AUD inc. GST)',
    tag: 'Folding Office · $6,200–$10,500',
    featured: true,
    shortDescription:
      'Folding & Insulated Transportable Office Site priced from A$6,200 to A$10,500 (inc. GST). Insulated sandwich panels, barred sliding windows, LED battens & non-slip floor.',
    fullDescription:
      'Heavy-duty Folding & Insulated Transportable Office Site engineered for rapid deployment across civil construction sites, mining yards, and rural Australian properties. Built with white insulated EPS wall and ceiling panels, hinged folding wall framing, keyed steel PA door, twin security-barred sliding windows, flush linear LED ceiling lights, durable grey speckled flooring, and roof crane lifting lugs. Priced from A$6,200 (flat-pack kit) to A$10,500 (complete assembled & wired), including GST.',
    image: '/assets/aistudio/fold_office1_7a9d674d.jpeg',
    imageAlt:
      'Folding and insulated transportable office site exterior showing white panels, entry door, barred sliding window, and crane slings',
    gallery: [
      {
        src: '/assets/aistudio/fold_office1_7a9d674d.jpeg',
        alt: 'Front-left 3/4 exterior view of Folding & Insulated Transportable Office Site with PA entry door and security-barred sliding window',
      },
      {
        src: '/assets/aistudio/fold_off2_cf02c62d.jpeg',
        alt: 'Rear-left 3/4 exterior view showing insulated corrugated side wall, security-barred rear window, and roof lifting lugs',
      },
      {
        src: '/assets/aistudio/fold_off4_f32d1feb.jpeg',
        alt: 'Interior view facing open PA door and security-barred front window with ceiling LED batten light and protected floor',
      },
      {
        src: '/assets/aistudio/fold_off5_8e9cc27a.jpeg',
        alt: 'Interior view looking down full bay toward rear barred window showing twin linear LED lights and folding wall hinges',
      },
      {
        src: '/assets/aistudio/fold_off3_2baf1a66.jpeg',
        alt: 'Close-up detail of heavy-duty grey speckled commercial non-slip interior flooring',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'tb-folding-58-kit',
        label: 'Folding & Insulated Transportable Office Site — Flat-Pack Kit (5.8m × 2.45m)',
        condition: 'Transportable Building',
        priceAud: 6200,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'tb-folding-58-asm',
        label: 'Folding & Insulated Transportable Office Site — Assembled & Wired Complete',
        condition: 'Transportable Building',
        priceAud: 10500,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '5,800 × 2,450 × 2,590 mm',
      internalDimensions: 'Insulated EPS Sandwich Wall & Ceiling Panels',
      doorOpening: '870 × 2,040 mm Steel Security Entry Door',
      tareWeight: 'Approx. 1,350 kg',
      maxPayload: 'Commercial Site Office Floor Load',
      cubicCapacity: '14.2 m² Open-Plan Floor Area',
      flooring: 'Commercial Heavy-Duty Speckled Grey Non-Slip Flooring',
      steelGrade: 'White Painted Galvanised RHS Folding Frame',
      lockBox: 'Keyed Steel PA Door + Security-Barred Sliding Windows',
    },
    specOverrides: [
      {
        label: 'Price Range (AUD Inc. GST)',
        value: '$6,200 Flat-Pack Kit to $10,500 Complete Assembled & Wired',
      },
      { label: 'Wall & Roof Insulation', value: 'Insulated EPS Sandwich Panels w/ Folding Hinge Frames' },
      { label: 'Glazing & Security', value: 'Twin Sliding Windows with Heavy Steel Security Bars' },
      { label: 'Electrical & Lighting', value: 'Twin Linear Flush LED Ceiling Battens & Power Ready' },
      { label: 'Handling & Lift', value: 'Roof Corner Crane Lifting Eyes & Forklift Base' },
    ],
  },
  {
    id: 'prod-transportable-glass-pod',
    slug: 'glass-front-transportable-sales-office-pod',
    name: 'Glass-Front Transportable Sales Office Pods',
    sku: 'AIM-TB-POD',
    categoryId: 'transportable-buildings',
    categoryLabel: 'Transportable Buildings',
    categorySlugs: ['transportable-buildings-for-sale'],
    subcategoryId: 'transportable-offices-pods',
    subcategoryLabel: 'Glass-Front Sales Pods ($16,500 inc. GST)',
    priceAud: 16500,
    priceLabelOverride: 'AUD inc. GST',
    tag: 'Glass Sales Pod · $16,500 inc. GST',
    featured: true,
    shortDescription:
      'Architectural Glass-Front Transportable Sales Office Pod for A$16,500 (inc. GST) with rounded white shell, floor-to-ceiling black sliding glass frontage, end window, LED downlights & switchboard.',
    fullDescription:
      'High-presentation Glass-Front Transportable Sales Office Pod built for car yards, land estates, commercial reception hubs, and executive studios across Australia. Features a sleek white rounded outer shell, full-height black-framed tinted sliding glass frontage, black-framed double sliding end window, white insulated wall & ceiling panels, flush round LED ceiling downlights, timber-look vinyl plank flooring, wall switchboard, twin GPO outlets, and integrated base crane/forklift lifting skids.',
    image: '/assets/aistudio/glass_office2_580271dc.jpeg',
    imageAlt:
      'Glass-Front Transportable Sales Office Pod exterior 3/4 view showing white rounded frame, black sliding glass frontage, and double end window',
    gallery: [
      {
        src: '/assets/aistudio/glass_office2_580271dc.jpeg',
        alt: 'Front-left 3/4 exterior view of Glass-Front Transportable Sales Office Pod with rounded white outer body, black double end window, and full glass-front facade',
      },
      {
        src: '/assets/aistudio/glass_office1_4b590dbc.jpeg',
        alt: 'Front exterior elevation of Glass-Front Transportable Sales Office Pod showing floor-to-ceiling black-framed sliding glass door and base lifting skids',
      },
      {
        src: '/assets/aistudio/glass_office3_1310bffe.jpeg',
        alt: 'Interior view of Glass-Front Transportable Sales Office Pod looking toward black sliding end window, full-height glass wall, LED downlights, and timber-look vinyl floor',
      },
      {
        src: '/assets/aistudio/glass_office4_140984df.jpeg',
        alt: 'Full-length interior view showing insulated white wall panels, flush LED ceiling downlights, wall distribution switchboard, twin GPO power points, and timber-look flooring',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'tb-pod-std',
        label: 'Glass-Front Transportable Sales Office Pod — Insulated & Pre-Wired Turnkey Unit',
        condition: 'Transportable Building',
        priceAud: 16500,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: 'Rounded Architectural Capsule Profile',
      internalDimensions: 'Insulated White Wall & Ceiling Interior Studio',
      doorOpening: 'Full-Height Black Aluminium Sliding Glass Frontage',
      tareWeight: 'Structural Steel Base w/ Lifting Skids',
      maxPayload: 'Commercial Showroom Floor Spec',
      cubicCapacity: 'Open-Plan Executive Sales & Studio Bay',
      flooring: 'Commercial Timber-Look Vinyl Plank Flooring',
      steelGrade: 'Rounded Architectural Insulated Composite Shell',
      lockBox: 'Keyed Sliding Glass Entry + End Sliding Window',
    },
    specOverrides: [
      { label: 'Price (AUD Inc. GST)', value: '$16,500 inc. GST (Turnkey Complete Fitout)' },
      { label: 'Frontage & Windows', value: 'Floor-to-Ceiling Black Sliding Glass Frontage + Black End Sliding Window' },
      { label: 'Interior Finish & Floor', value: 'Smooth White Insulated Panels w/ Commercial Timber-Look Plank Flooring' },
      { label: 'Electrical & Lighting', value: 'Flush Round Ceiling LED Downlights, Wall Switchboard & GPOs' },
      { label: 'Transport & Placement', value: 'Integrated Heavy-Duty Base Lifting Lugs / Skids' },
    ],
  },
  {
    id: 'prod-portable-site-toilet-hdpe',
    slug: 'portable-site-toilet-hdpe',
    name: 'Portable Site Toilet – HDPE',
    sku: 'AIM-TB-HDPE-WC',
    categoryId: 'transportable-buildings',
    categoryLabel: 'Transportable Buildings',
    categorySlugs: ['transportable-buildings-for-sale'],
    subcategoryId: 'transportable-ablution-donga',
    subcategoryLabel: 'Portable Site Toilet HDPE ($2,100 inc. GST)',
    priceAud: 2100,
    priceUnitSuffix: 'inc. GST',
    priceLabelOverride: 'AUD inc. GST',
    tag: 'HDPE Site Toilet · $2,100 inc. GST',
    featured: true,
    shortDescription:
      'Fully self-contained Portable Site Toilet made from tough, UV-stabilised lightweight HDPE plastic for A$2,100 (inc. GST). Ideal for renovations, workshops, work sites & farms.',
    fullDescription:
      'Fully self contained Portable Site Toilet – HDPE built from tough, UV-stabilised and lightweight high-density polyethylene plastic. Designed with an integrated waste tank, fresh-water foot-pump toilet flush & hand-wash basin, wall urinal, vent stack pipe, interior mirror, coat hook, spring-assisted self-closing door, OPEN/CLOSE privacy indicator lock, translucent natural-light roof, and galvanised steel fork/tie-down base skid. Great for renovations, workshops, work sites, garages, farms, and events — anywhere you need a durable toilet without the bulk of a full transportable building.',
    image: '/assets/aistudio/toilet_32b84679.jpeg',
    imageAlt:
      'Portable Site Toilet – HDPE exterior view showing UV-stabilised red door, vacant/occupied lock indicator, translucent roof, and galvanised forklift base skid',
    gallery: [
      {
        src: '/assets/aistudio/toilet_32b84679.jpeg',
        alt: 'Front exterior view of self-contained Portable Site Toilet – HDPE with heavy hinges, privacy indicator, vents, and steel fork/tie-down skid',
      },
      {
        src: '/assets/aistudio/toi1_ea9d4845.jpeg',
        alt: 'Interior overview showing self-contained toilet pedestal, rear vent pipe, moulded hand-wash sink console, anti-slip floor, and daylight-translucent HDPE roof',
      },
      {
        src: '/assets/aistudio/toi3_e59c4a76.jpeg',
        alt: 'Close-up of integrated moulded HDPE hand-wash basin, foot-pump spout, drain strainer, and tank filler cap',
      },
      {
        src: '/assets/aistudio/toi2_9ca9c131.jpeg',
        alt: 'Moulded HDPE wall urinal plumbed cleanly into internal holding tank beside textured anti-slip floor',
      },
      {
        src: '/assets/aistudio/toi5_c6f025e7.jpeg',
        alt: 'Interior door showing safety mirror, metal coat hook, spring-assisted door closer rod, heavy-duty hinges, and sliding OPEN/CLOSE latch',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'tb-hdpe-toilet-std',
        label: 'Portable Site Toilet – HDPE (Fully Self Contained w/ Sink & Urinal)',
        condition: 'Transportable Building',
        priceAud: 2100,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '1,100 × 1,100 × 2,350 mm (Compact Footprint)',
      internalDimensions: 'Full Self-Contained Holding & Fresh Water Tanks',
      doorOpening: 'Self-Closing Door w/ OPEN/CLOSE Lock Indicator',
      tareWeight: 'Lightweight ~85 kg (Dual-Person / Ute Movable)',
      maxPayload: 'Steel Base Skid w/ Lifting Eyes',
      cubicCapacity: 'Foot-Pump Flush + Hand Basin + Urinal',
      flooring: 'Moulded Anti-Slip Textured HDPE Deck',
      steelGrade: 'Tough UV-Stabilized HDPE Plastic + Galvanised Base',
      lockBox: 'Privacy Latch + Mirror + Coat Hook + Vent Stack',
    },
    specOverrides: [
      { label: 'Containment', value: 'Fully Self Contained (Foot-Pump Flush Toilet, Urinal & Hand Basin)' },
      { label: 'Construction Material', value: 'Tough HDPE Plastic — UV Stabilized & Lightweight' },
      { label: 'Base & Handling', value: 'Galvanised Steel Base Frame w/ Tie-Down & Lift Points' },
      { label: 'Ideal Applications', value: 'Renovations, Workshops, Work Sites, Garages, Farms & Events' },
      { label: 'Price', value: 'A$2,100.00 Including GST' },
    ],
  },
  {
    id: 'prod-transportable-ablution',
    slug: 'double-transportable-toilet-unit',
    name: 'Double Transportable Toilet Unit',
    sku: 'AIM-TB-DBL-WC',
    categoryId: 'transportable-buildings',
    categoryLabel: 'Transportable Buildings',
    categorySlugs: ['transportable-buildings-for-sale'],
    subcategoryId: 'transportable-ablution-donga',
    subcategoryLabel: 'Double Toilet Units ($5,500 inc. GST)',
    priceAud: 5500,
    priceLabelOverride: 'AUD inc. GST',
    tag: 'Double Toilet Unit · $5,500 inc. GST',
    featured: true,
    shortDescription:
      'Pre-plumbed & wired Double Transportable Toilet Unit for A$5,500 (inc. GST) with twin lockable cubicles, hand basins, exhaust fans & forklift pockets.',
    fullDescription:
      'Plug-and-play Double Transportable Toilet Unit featuring two private unisex toilet cubicles housed inside a heavy-duty charcoal and white insulated steel structure. Each bay includes a flush toilet suite, pedestal hand wash basin with chrome mixer tap, wall-mounted toilet roll dispenser, ceiling exhaust fan, wall light switch, lower aluminium door louver vents, waterproof commercial flooring, rear waste plumbing connection, base forklift pockets, and overhead crane lifting lugs.',
    image: '/assets/aistudio/toilet1_990e43b0.jpeg',
    imageAlt:
      'Double Transportable Toilet Unit exterior front-right 3/4 view showing twin unisex toilet doors, louver vents, and base forklift pockets',
    gallery: [
      {
        src: '/assets/aistudio/toilet1_990e43b0.jpeg',
        alt: 'Front-right 3/4 exterior view of Double Transportable Toilet Unit showing twin unisex cubicle doors, louver vents, and base forklift pockets',
      },
      {
        src: '/assets/aistudio/toilet5_75c81d5b.jpeg',
        alt: 'Close-up front exterior view of Double Transportable Toilet Unit with twin doors, lever handles, door vents, and forklift pockets',
      },
      {
        src: '/assets/aistudio/toilet3_efae9fc6.jpeg',
        alt: 'Side-front 3/4 view of Double Transportable Toilet Unit showing insulated white sandwich panels, charcoal steel frame, and roof lifting lugs',
      },
      {
        src: '/assets/aistudio/toilet4_6846d478.jpeg',
        alt: 'Interior cubicle view of Double Transportable Toilet Unit showing ceramic toilet, pedestal hand basin, roll dispenser, exhaust fan, and light switch',
      },
      {
        src: '/assets/aistudio/toilet2_3ccb22e3.jpeg',
        alt: 'Rear and side exterior view of Double Transportable Toilet Unit showing insulated wall cladding and rear plumbing connection port',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'tb-abl-std',
        label: 'Double Transportable Toilet Unit — Twin Unisex Cubicles (Pre-Plumbed & Wired)',
        condition: 'Transportable Building',
        priceAud: 5500,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '2,200 × 1,250 × 2,400 mm (Twin Bay)',
      internalDimensions: 'Dual Private Unisex Cubicles (Insulated EPS Panels)',
      doorOpening: '2 × Lockable Insulated Doors w/ Aluminium Louver Vents',
      tareWeight: 'Approx. 650 kg',
      maxPayload: 'Structural Steel Base w/ Built-In Forklift Pockets',
      cubicCapacity: '2 Complete Toilet Cubicles',
      flooring: 'Sealed Non-Slip Commercial Vinyl Wet Floor',
      steelGrade: 'Charcoal Structural RHS Frame + Insulated Sandwich Panels',
      lockBox: 'Privacy Keyed Lever Locks + Overhead Crane Lugs',
    },
    specOverrides: [
      { label: 'Price (AUD Inc. GST)', value: '$5,500 inc. GST (Complete Twin-Bay Fitout)' },
      { label: 'Cubicle Fitout (×2 Bays)', value: 'Ceramic Flush Toilet, Pedestal Hand Basin, Dispenser & Brush' },
      { label: 'Ventilation & Electrical', value: 'Ceiling Exhaust Fans, Light Switches & Lower Door Louver Vents' },
      { label: 'Transport & Handling', value: 'Built-In Base Forklift Pockets & 4 Roof Crane Lifting Eyes' },
    ],
  },
  {
    id: 'prod-transportable-accommodation',
    slug: 'transportable-accommodation-donga-kitchenette',
    name: 'Transportable Double-Sliding Accommodation Donga & Kitchen (Up to 6m)',
    sku: 'AIM-TB-DONGA',
    categoryId: 'transportable-buildings',
    categoryLabel: 'Transportable Buildings',
    categorySlugs: ['transportable-buildings-for-sale'],
    subcategoryId: 'transportable-ablution-donga',
    subcategoryLabel: 'Accommodation Dongas ($13,750–$18,990)',
    priceAud: 13750,
    priceLabelOverride: 'From (AUD inc. GST)',
    tag: 'Double Sliding Donga · $13,750+',
    featured: true,
    shortDescription:
      'Self-contained transportable double-sliding accommodation dongas & kitchen cabins (up to 6m): Standard w/ toilet/shower A$13,750, 5.8m w/ kitchenette A$16,990 & 6m Deluxe A$18,990 (inc. GST).',
    fullDescription:
      'Turnkey mining camp dongas, rural farm worker quarters, and relocatable studio accommodation cabins up to 6m across Australia. Features charcoal structural steel frame with corner crane castings, white insulated sandwich panels, double black-framed sliding glass entry doors, twin outdoor bulkhead lights, full kitchenette (marble-look benchtop, double stainless sink, gooseneck tap, white shaker upper & lower cabinetry), enclosed ensuite bathroom (ceramic toilet, vanity cupboard with mirror, frosted sliding glass shower), split-system air conditioner, flush LED ceiling lighting, wall switchboard, and GPO outlets.',
    image: '/assets/aistudio/deluxe_ac1_fbaeaa71.jpeg',
    imageAlt:
      'Transportable Double-Sliding Accommodation Donga exterior showing charcoal frame, white insulated panels, twin exterior wall lights, and double sliding glass doors',
    gallery: [
      {
        src: '/assets/aistudio/deluxe_ac1_fbaeaa71.jpeg',
        alt: 'Front exterior view of Transportable Double-Sliding Accommodation Donga showing double black-framed sliding glass doors and twin outdoor lights',
      },
      {
        src: '/assets/aistudio/deluxe_ac6_a6bee18c.jpeg',
        alt: 'Interior view looking toward white shaker kitchenette, open ensuite bathroom doorway, split-system air conditioner, and black sliding window',
      },
      {
        src: '/assets/aistudio/deluxe_acc4_4cfca8cb.jpeg',
        alt: 'Kitchenette with marble-look benchtop, double stainless steel sink, gooseneck mixer, overhead cupboards, and ensuite vanity & toilet',
      },
      {
        src: '/assets/aistudio/deluxe_ac3_e88166d0.jpeg',
        alt: 'Enclosed ensuite bathroom showing frosted glass sliding shower screen, flush toilet, marble-look wall panels, black awning window, and ceiling LED',
      },
      {
        src: '/assets/aistudio/deluxe_ac5_d512c985.jpeg',
        alt: 'Main room interior view from kitchen bench showing twin black-framed sliding windows, split-system AC, ceiling LED light, GPOs, and switchboard',
      },
      {
        src: '/assets/aistudio/deluxe_ac2_eb567837.jpeg',
        alt: 'Rear and side exterior view showing black-framed windows, rear plumbing waste port, and roof corner crane castings',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'tb-donga-std',
        label: 'Standard Transportable Accommodation Unit (w/ Toilet & Shower)',
        condition: 'Transportable Building',
        priceAud: 13750,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'tb-donga-58-kitch',
        label: '5.8m × 2.2m Transportable Accommodation (Toilet, Shower & Kitchenette)',
        condition: 'Transportable Building',
        priceAud: 16990,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'tb-donga-6m-deluxe',
        label: '6m Deluxe Double-Sliding Accommodation Donga w/ Kitchenette',
        condition: 'Transportable Building',
        priceAud: 18990,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '5,800 – 6,000 × 2,200–2,450 × 2,600 mm',
      internalDimensions: 'Living Suite + Kitchenette + Enclosed Ensuite Bathroom',
      doorOpening: 'Double Black-Framed Sliding Glass Entry Doors',
      tareWeight: '2,300 – 2,850 kg',
      maxPayload: 'Full Structural Steel Chassis w/ Corner Crane Castings',
      cubicCapacity: '13 m² – 15 m² Living Footprint',
      flooring: 'Waterproof Commercial Flooring (Factory Blue Protective Film)',
      steelGrade: 'Charcoal Structural RHS Frame + Insulated Sandwich Panels',
      lockBox: 'Keyed Double Sliding Glass Door + Sliding Windows',
    },
    specOverrides: [
      {
        label: 'Models & Prices (Inc. GST)',
        value: 'Standard Bathroom $13,750 · 5.8m w/ Kitchenette $16,990 · 6m Deluxe $18,990',
      },
      {
        label: 'Ensuite Bathroom',
        value: 'Frosted Sliding Glass Shower, Flush Toilet, Vanity Cabinet & Mirror',
      },
      {
        label: 'Kitchenette (5.8m & 6m)',
        value: 'Shaker Overhead & Lower Cupboards, Marble-Look Top & Double Sink',
      },
      {
        label: 'Climate & Electrical',
        value: 'Split-System Air Conditioner, LED Ceiling Lights, Switchboard & GPOs',
      },
    ],
  },
];

export const INITIAL_TRACKING_ORDERS: OrderRecord[] = [
  {
    orderNumber: 'AIM-2026-1124',
    createdAt: '2026-12-18T10:15:00Z',
    customerName: 'Coastal Civil & Fleet WA',
    customerEmail: 'projects@example.au',
    customerPhone: '+61 400 000 000',
    deliverySuburb: 'Fremantle',
    deliveryPostcode: '6160',
    paymentMethod: 'PayID',
    channel: 'Order Form',
    status: 'Delivered',
    items: [
      {
        productId: 'prod-12ft-roller-door',
        slug: '12ft-new-mini-container-roller-door',
        name: 'New 12ft Mini Container with Roller Door',
        sku: 'AIM-12MINI-RD',
        image: '/assets/aistudio/12ft1_f83205ba.jpeg',
        variantId: '12ft-new-roller-door-std',
        variantLabel: 'New 12ft Mini Container with Roller Door (Beige / White Interior)',
        depot: 'Perth (WA)',
        unitPriceAud: 5200,
        quantity: 1,
      },
    ],
    subtotalAud: 5200,
    notes: 'Delivered to site hardstand via tilt-tray and signed off on arrival.',
  },
  {
    orderNumber: 'AIM-2026-1088',
    createdAt: '2026-12-10T14:10:00Z',
    customerName: 'Northside Logistics Storage',
    customerEmail: 'ops@example.au',
    customerPhone: '+61 400 000 000',
    deliverySuburb: 'Eagle Farm, Brisbane',
    deliveryPostcode: '4009',
    paymentMethod: 'PayID',
    channel: 'WhatsApp Checkout',
    status: 'Delivered',
    items: [
      {
        productId: 'prod-40ft-hc-new',
        slug: '40ft-new-high-cube-container',
        name: '40ft New High Cube Container',
        sku: 'AIM-40HC-NEW',
        image: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_03.42.12_70a9018b.jpeg',
        variantId: '40ft-new-hc-std',
        variantLabel: '40ft New High Cube Container (PA Door, Lighting & Cargo Doors)',
        depot: 'Brisbane (QLD)',
        unitPriceAud: 7500,
        quantity: 1,
      },
    ],
    subtotalAud: 7500,
    notes: 'Side-loader drop completed next to main warehouse bay.',
  },
  {
    orderNumber: 'AIM-2026-1042',
    createdAt: '2026-11-28T09:30:00Z',
    customerName: 'Bayside Civil & Earthworks',
    customerEmail: 'dispatch@example.au',
    customerPhone: '+61 400 000 000',
    deliverySuburb: 'Geelong',
    deliveryPostcode: '3220',
    paymentMethod: 'Bank Transfer',
    channel: 'Order Form',
    status: 'Delivered',
    items: [
      {
        productId: 'prod-20ft-new',
        slug: '20ft-new-shipping-container',
        name: '20ft New One-Trip Container',
        sku: 'AIM-20GP-NEW',
        image: '/assets/aistudio/20ft1_933b04b0.jpeg',
        variantId: '20ft-new-gp',
        variantLabel: '20ft New One-Trip Standard (2.59m High)',
        depot: 'Melbourne (VIC)',
        unitPriceAud: 5500,
        quantity: 2,
      },
    ],
    subtotalAud: 11000,
    notes: 'Tilt-tray delivery completed onto concrete pad.',
  },
];

export { BLOG_ARTICLES } from './articles';

export { FAQ_ITEMS } from './faqs';

export function getCategoryMetaBySlug(slug?: CategorySlug): CategorySeoMeta | undefined {
  if (!slug) return undefined;
  return CATEGORY_SEO_DIRECTORY.find((c) => c.slug === slug);
}
