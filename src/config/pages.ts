import type { CategorySlug } from '../types';

export interface PageMeta {
  title: string;
  description: string;
  noindex?: boolean;
}

/** Titles <= 60 characters, descriptions 120-158. Enforced by scripts/crosscheck.mjs. */
export const PAGE_META: Record<string, PageMeta> = {
  home: {
    title: 'Shipping Containers for Sale Australia | AIM Containers Pro',
    description:
      'New shipping containers for sale Australia-wide from $2,200 AUD inc GST. 10ft, 20ft and 40ft units with tilt-tray or side-loader delivery from five depots.',
  },
  shop: {
    title: 'Buy Shipping Containers Australia | Full Catalogue & Prices',
    description:
      'Buy shipping containers, reefers, site offices, container homes and forklift gear. Prices in AUD inc GST, with tilt-tray or side-loader delivery nationwide.',
  },
  search: {
    title: 'Search the Catalogue | AIM Shipping Containers Pro',
    description:
      'Search containers, hire units, transportable buildings and forklift attachments by size, name or SKU. AUD prices inc GST and Australia-wide depot delivery.',
    noindex: true,
  },
  wholesale: {
    title: 'Wholesale Shipping Containers Australia | Bulk Supply',
    description:
      'Bulk shipping containers for builders, farms, councils and storage operators. AUD pricing inc GST, with tilt-tray or side-loader delivery from five depots.',
  },
  finance: {
    title: 'Shipping Container Finance Calculator Australia (AUD)',
    description:
      'Estimate repayments on shipping containers, container homes and site offices. AUD prices inc GST, with tilt-tray or side-loader delivery across Australia.',
  },
  about: {
    title: 'About AIM Shipping Containers Pro | ABN 52 861 734 813',
    description:
      'Victorian-based supplier of new shipping containers, hire units and site buildings. AUD prices inc GST, with tilt-tray or side-loader delivery Australia-wide.',
  },
  reviews: {
    title: 'Customer Reviews | AIM Shipping Containers Pro Australia',
    description:
      'Customer reviews of AIM Shipping Containers Pro containers, site offices and forklift gear. AUD prices inc GST and depot delivery Australia-wide.',
  },
  blog: {
    title: 'Shipping Container Buying & Delivery Guides Australia',
    description:
      'Plain-English guides to container prices in AUD inc GST, one-trip grades, container homes, site preparation, and tilt-tray or side-loader delivery.',
  },
  faq: {
    title: 'Shipping Container FAQs Australia | Prices, Grades, Delivery',
    description:
      'Direct answers on container prices in AUD inc GST, one-trip, Cargo Worthy and WWT grades, hire rates, and tilt-tray or side-loader access across Australia.',
  },
  shipping: {
    title: 'Container Shipping & Delivery Policy Australia',
    description:
      'Container delivery fees by postcode in AUD inc GST, tilt-tray vs side-loader access, metro and regional timeframes, five depots and free depot pickup.',
  },
  privacy: {
    title: 'Privacy Policy | AIM Shipping Containers Pro',
    description:
      'What personal details we collect when you order, ask for a quote or browse, who we share them with, how cookies work, and how to see or delete your details.',
  },
  refund: {
    title: 'Container Returns & Refund Policy Australia',
    description:
      'How to cancel an order, inspect a container on delivery, report damage and get a refund in AUD. Your Australian Consumer Law rights are also covered here.',
  },
  contact: {
    title: 'Get a Shipping Container Quote | AIM Containers Pro',
    description:
      'Request a container price or delivery quote by WhatsApp, email or form. AUD prices inc GST, with tilt-tray or side-loader delivery from five depots.',
  },
  cart: {
    title: 'Shopping Cart | AIM Shipping Containers Pro',
    description:
      'Review the containers and equipment in your cart. All prices are in AUD inc GST, with delivery quoted to your postcode from our Australian depots.',
    noindex: true,
  },
  checkout: {
    title: 'Checkout | AIM Shipping Containers Pro',
    description:
      'Complete your order in AUD inc GST and choose tilt-tray, side-loader or depot pickup. A tax invoice is issued with every order before you pay.',
    noindex: true,
  },
  account: {
    title: 'Customer Account | AIM Shipping Containers Pro',
    description:
      'Sign in to view your order history, saved details and quote requests with AIM Shipping Containers Pro, your Australian shipping container supplier.',
    noindex: true,
  },
  admin: {
    title: 'Admin Dashboard | AIM Shipping Containers Pro',
    description:
      'Internal dashboard for managing inventory, customer orders and quote requests. Access is limited to authorised AIM Shipping Containers Pro staff only.',
    noindex: true,
  },
};

export interface CategoryPage extends PageMeta {
  h1: string;
  intro: string;
}

export const CATEGORY_PAGES: Record<CategorySlug, CategoryPage> = {
  'new-shipping-containers': {
    title: 'New Shipping Containers for Sale | One-Trip, 5ft to 40ft',
    description:
      'New and one-trip shipping containers from $2,200 to $7,500 AUD inc GST. Compare 5ft to 40ft sizes, with tilt-tray or side-loader delivery Australia-wide.',
    h1: 'New One-Trip Shipping Containers for Sale',
    intro:
      'One-trip containers carry a single cargo load to Australia before they are sold, so they arrive with sound Corten steel, working door gear and a clean plywood floor. Listed prices start at $2,200 for a 5ft unit and reach $7,500 for a 40ft high cube, all in AUD inc GST. Looking for used stock? Send us your postcode and we will check what is available near you.',
  },
  '5ft-mini-containers': {
    title: '5ft Mini Shipping Container for Sale Australia | Site Shed',
    description:
      'A 5ft steel mini container for tools and small sites at $2,200 AUD inc GST. Lockbox and forklift pockets fitted, with tilt-tray delivery Australia-wide.',
    h1: '5ft Mini Shipping Containers',
    intro:
      'The smallest container we sell suits tool storage where a standard unit will not fit: behind a house, beside a workshop or in the corner of a building site. It has twin cargo doors, a welded lockbox and pockets underneath, so a forklift can move it between jobs.',
  },
  '9ft-mini-containers': {
    title: '9ft Mini Container with Door & Window for Sale Australia',
    description:
      'A 9ft container with a side personnel door and barred window at $3,000 AUD inc GST. Use it as a gatehouse or store, with tilt-tray delivery Australia-wide.',
    h1: '9ft Mini Containers with Door and Window',
    intro:
      'This 13 m³ unit works as a small gatehouse, ticket booth or workshop because you can walk in through a side door without opening the cargo end. The sliding window has security bars, the interior is painted white, and the cargo doors still open fully for bulky items.',
  },
  '10ft-shipping-containers': {
    title: '10ft Shipping Container for Sale Australia | From $4,300',
    description:
      'New 10ft shipping containers at $4,300 AUD inc GST, refrigerated units at $5,000, or hire from $24.20 a week. Tilt-tray delivery to sites Australia-wide.',
    h1: '10ft Shipping Containers for Sale and Hire',
    intro:
      'A 10ft container takes up about half the length of a 20ft unit, which makes it a practical choice for driveways, narrow blocks and small yards. Choose a new one-trip unit, a refrigerated model with a Thermo King cooling unit, or weekly hire if you only need it for a renovation.',
  },
  '12ft-mini-containers': {
    title: '12ft Shipping Container with Roller Door for Sale Australia',
    description:
      'A new 12ft container with a lockable roller door at $5,200 AUD inc GST. Front and rear forklift pockets, with tilt-tray delivery to sites Australia-wide.',
    h1: '12ft Mini Containers with Roller Door',
    intro:
      'Swing doors need clear space in front of them. A roller door does not, so this 12ft unit can sit close to a fence, wall or parked vehicle and still open fully. It suits mowers, motorbikes and trade gear that you load and unload often.',
  },
  '20ft-shipping-containers': {
    title: '20ft Shipping Container for Sale Australia | $5,500 inc GST',
    description:
      'New one-trip 20ft shipping containers at $5,500 AUD inc GST, or hire from $29.70 a week. Tilt-tray or side-loader delivery from five Australian depots.',
    h1: '20ft Shipping Containers for Sale and Hire',
    intro:
      'The 20ft container is the standard size for farms, building sites and small businesses. It measures 6.06 metres long, holds about 33 m³ and fits on a tilt-tray truck. This range also covers converted 20ft units, including site offices, an observation room and a swimming pool.',
  },
  '40ft-shipping-containers': {
    title: '40ft High Cube Shipping Container for Sale | Australia',
    description:
      'New 40ft high cube shipping containers at $7,500 AUD inc GST with a side door and LED lighting, or hire from $46.20 a week. Side-loader delivery nationwide.',
    h1: '40ft High Cube Shipping Containers for Sale',
    intro:
      'A 40ft high cube stands 2.90 metres tall, about 30 cm higher than a standard container, so there is room for racking, machinery or a lined ceiling. Ours also has a personnel door and LED lighting. Allow for a side-loader, or a crane on tight sites, when planning delivery.',
  },
  'container-homes': {
    title: 'Shipping Container Homes for Sale Australia | From $19,900',
    description:
      'Container homes and cabins: 20ft from $19,900 and 40ft one-bedroom at $29,900 AUD inc GST. Side-loader or crane-truck delivery from depots Australia-wide.',
    h1: 'Shipping Container Homes and Cabins',
    intro:
      'Choose a 20ft cabin for guests or farm accommodation, or a 40ft one-bedroom home with a kitchen, laundry and bathroom. Larger layouts, including three-bedroom designs, are quoted individually. Council approval rules differ between states, so check with your local council before you order.',
  },
  'shipping-container-hire': {
    title: 'Shipping Container Hire Australia | From $24.20 a Week',
    description:
      'Hire a wind and watertight 10ft, 20ft or 40ft container from $24.20 a week AUD inc GST. Tilt-tray or side-loader delivery and collection Australia-wide.',
    h1: 'Shipping Container Hire Australia',
    intro:
      'Hiring makes sense when you need secure storage for months rather than years, such as during a renovation, a house move or a seasonal stock peak. Hire units are wind and watertight with a steel lockbox. Rates run from $24.20 to $46.20 a week inc GST, depending on size.',
  },
  'forklift-attachments-for-sale': {
    title: 'Forklift Attachments for Sale Australia | Jibs & Ramps',
    description:
      'Forklift jibs, man cages, tipping bins, tyne extensions and loading ramps from $249 AUD inc GST, plus electric forklifts. Depot delivery Australia-wide.',
    h1: 'Forklift Attachments and Loading Ramps for Sale',
    intro:
      'Lift, load and clean up with equipment built for container yards and warehouses. The range covers crane jibs, safety cages, tipping bins, tyne extensions and ramps, along with skip bins, ute canopies and a one-tonne electric forklift. Check each rated capacity against your forklift before ordering.',
  },
  'transportable-buildings-for-sale': {
    title: 'Transportable Buildings for Sale Australia | Site Offices',
    description:
      'Site offices, toilets, sales pods and dongas from $2,100 AUD inc GST. Tilt-tray, side-loader or crane-truck delivery to Perth, Brisbane and Australia-wide.',
    h1: 'Transportable Buildings and Site Offices for Sale',
    intro:
      'These buildings arrive largely finished, so a site can be working soon after delivery. Options run from a single portable toilet to insulated offices, glass-front sales pods and accommodation dongas with a kitchenette. Have a level base and power or plumbing connections ready before the truck arrives.',
  },
};

/** [title, unique lead sentence]. The price and delivery sentence are appended from the live catalogue data. */
export const PRODUCT_META: Record<string, [string, string]> = {
  '20ft-new-shipping-container': ['20ft One-Trip Shipping Container for Sale Australia', 'New 20ft one-trip container in Corten steel with a welded lockbox.'],
  '20ft-container-swimming-pool': ['20ft Shipping Container Pool for Sale Australia', 'Container pool with timber-look decking, entry steps and pump room.'],
  '40ft-new-high-cube-container': ['40ft High Cube Shipping Container for Sale Australia', 'New 2.90m-high 40ft container with a side door and LED lighting.'],
  '10ft-new-shipping-container': ['10ft One-Trip Shipping Container for Sale Australia', 'New 10ft one-trip container for driveways, yards and tight sites.'],
  '10ft-refrigerated-containers-reefers': ['10ft Refrigerated Shipping Container for Sale Australia', '10ft reefer with Thermo King cooling and an aluminium T-bar floor.'],
  '12ft-new-mini-container-roller-door': ['12ft Roller Door Shipping Container for Sale Australia', 'New 12ft container with a lockable roller door and forklift pockets.'],
  '5ft-mini-container-site-storage-shed': ['5ft Mini Shipping Container Shed for Sale Australia', 'Compact 5ft Corten steel shed with cargo doors and a welded lockbox.'],
  '9ft-new-mini-container-door-and-window': ['9ft Shipping Container with Door & Window Australia', 'New 9ft container with a side door and a security-barred window.'],
  'container-homes-granny-flat-cabin-australia': ['Container Home & Granny Flat for Sale Australia', 'Choose a 20ft pine-lined cabin or a 40ft one-bedroom container home.'],
  '10ft-shipping-container-hire': ['10ft Shipping Container Hire Australia | Weekly Rates', 'Hire a 10ft container for renovations, moves or small site storage.'],
  '20ft-shipping-container-hire': ['20ft Shipping Container Hire Australia | Weekly Rates', 'Hire a 20ft container for house moves, stock or building sites.'],
  '40ft-shipping-container-hire': ['40ft Shipping Container Hire Australia | Weekly Rates', 'Hire a 40ft container for bulk stock, machinery or civil projects.'],
  'forklift-container-loading-ramps': ['Forklift Container Loading Ramps 6–8 Tonne Australia', 'Steel checker-plate ramps rated from 6,000kg to 8,000kg for forklift access to containers.'],
  'aluminium-loading-ramps-2000kg-6000kg': ['Aluminium Loading Ramps for Sale Australia | 2–6 Tonne', 'Paired alloy ramps rated from 2,000kg to 6,000kg for excavators, tractors and plant.'],
  'forklift-tyne-extensions-slippers': ['Forklift Tyne Extensions & Slippers for Sale Australia', 'Galvanised forklift slippers from 1,600mm to 2,400mm, with heel pins to lock them on.'],
  'forklift-crane': ['Forklift Crane Attachment for Sale Australia', 'Telescopic, tilting forklift crane with a galvanised boom, safety heel pin and swivel hook.'],
  'forklift-crane-jibs-and-spreader-beams': ['Forklift Jib Attachments & Spreader Beams Australia', 'Short and extendable forklift jibs, a tow ball hitch, crane forks and a 9-tonne spreader beam.'],
  'forklift-man-cage-safety-platform': ['Forklift Man Cage & Safety Platform for Sale Australia', 'Galvanised forklift work platform with a 250kg limit, mesh guard and inward-opening gate.'],
  'forklift-tipping-bin-1000kg': ['1000kg Forklift Tipping Bin for Sale Australia', 'Self-dumping forklift bin for offcuts, rubble and waste, with crane lugs and safety chain.'],
  'forklift-magnetic-sweeper-and-linkage': ['Forklift Magnetic Sweeper & 3-Point Linkage Australia', 'Clear nails and swarf with a magnetic sweeper, or fit farm implements with a 3-point linkage.'],
  '1-ton-electric-forklift-sideshift': ['1 Tonne Electric Forklift for Sale Australia | SideShift', 'Electric forklift with side shift, power steering, replaceable cells and a 240V charger.'],
  '9m3-marrell-skip-bin-walk-in-door': ['Marrell Skip Bins with Walk-In Door for Sale Australia', 'Marrell-style skip bins from 4m³ to 12m³ with a 4mm steel floor and a walk-in door.'],
  'ute-canopy-black-1500': ['Black Ute Canopy 1500mm for Sale Australia', 'Powder-coated ute canopy with gas struts and whale tail locks, in lengths to 2,100mm.'],
  'transportable-office-site': ['Transportable Site Office for Sale Australia', 'Insulated site office with full-height sliding glass doors and LEDs.'],
  '20-foot-office-in-refurbished-shipping-container': ['20ft Shipping Container Office for Sale Australia', 'Refurbished 20ft container office, insulated and air conditioned.'],
  '20ft-high-cube-fixed-glazing-observation-container': ['20ft Observation Container & Gatehouse Australia', 'High cube observation room with fixed glazing and roller shutters.'],
  '20ft-mobile-office-container-with-trailer': ['20ft Mobile Office Container on Trailer Australia', 'Towable 20ft site office with air conditioning and tandem axles.'],
  'folding-transportable-site-office-room': ['Folding Portable Site Office for Sale Australia', 'Insulated folding site offices with barred windows and LED lights.'],
  'glass-front-transportable-sales-office-pod': ['Glass-Front Sales Office Pod for Sale Australia', 'Curved display pod with full-height sliding glass and downlights.'],
  'portable-site-toilet-hdpe': ['Portable Site Toilet for Sale Australia | HDPE', 'Self-contained HDPE toilet with a foot-pump flush and hand basin.'],
  'double-transportable-toilet-unit': ['Double Portable Toilet Block for Sale Australia', 'Two lockable, pre-plumbed cubicles with basins and exhaust fans.'],
  'transportable-accommodation-donga-kitchenette': ['Accommodation Donga with Kitchenette Australia', 'Dongas up to 6m long with a bathroom and optional kitchenette.'],
};

export const BLOG_TITLES: Record<string, [string, string]> = {
  'shipping-container-cost-and-msc-container-ship-schedule-australia': ['How Much Does a Shipping Container Cost in Australia?', 'What drives shipping container prices in Australia: size, grade, port arrivals and delivery distance. Includes AUD prices inc GST and transport options.'],
  'new-one-trip-and-mini-containers-guide-australia': ['One-Trip Shipping Containers Australia: Size Guide', 'What one-trip means, how 5ft to 40ft containers compare, and when hiring beats buying. Current AUD prices inc GST and Australia-wide depot delivery explained.'],
  'site-preparation-tilt-tray-vs-side-loader-delivery': ['Tilt-Tray vs Side-Loader Container Delivery Guide', 'How much room tilt-tray and side-loader trucks need, how to prepare a level base, and which suits a 10ft, 20ft or 40ft container delivery in Australia.'],
  'planning-20ft-40ft-container-home-australia': ['Shipping Container Home Plans & Costs Australia', 'Plan a 20ft cabin, 40ft one-bedroom or larger container home. Covers ceiling height, insulation, AUD prices inc GST, and depot delivery across Australia.'],
  'forklift-jib-attachments-and-loading-ramps-guide-australia': ['Forklift Jib & Loading Ramp Buying Guide Australia', 'How to choose a forklift jib, tow ball hitch, crane or loading ramp by rated capacity. Includes AUD prices inc GST and depot delivery across Australia.'],
  'ute-canopies-skip-bins-electric-forklifts-loading-ramps-australia': ['Ute Canopy, Skip Bin & Electric Forklift Guide Australia', 'Compare ute canopy sizes, Marrell skip bins from 4m³ to 12m³, and a one-tonne electric forklift, with AUD prices inc GST and depot delivery Australia-wide.'],
};
