/**
 * Google Merchant Center feed settings. Prices, stock, descriptions and links come from the catalogue;
 * this file only holds what Google needs and the catalogue does not have.
 */

/** Google product taxonomy IDs (en-AU). 5831 is Business & Industrial > Industrial Storage > Shipping Containers. */
export const GOOGLE_CATEGORY_DEFAULT = 5831;
export const GOOGLE_CATEGORY: Record<string, number> = {
  'AIM-20FT-POOL': 2810, // Swimming Pools
  'AIM-HOME-40': 720, // Sheds, Garages & Carports (the closest match for small buildings)
  'AIM-TB-OFFICE-SITE': 720,
  'AIM-TB-OFFICE': 720,
  'AIM-TB-POD': 720,
  'AIM-TB-DONGA': 720,
  'AIM-TB-HDPE-WC': 503009, // Portable Toilets
  'AIM-TB-DBL-WC': 503009,
  'AIM-FL-RAMP': 503011, // Pallets & Loading Platforms
  'AIM-AL-RAMP': 8147, // Motor Vehicle Loading Ramps
  'AIM-FL-SLIPPER': 503771, // Jacks & Forklift Trucks
  'AIM-FL-E1000SS': 503771,
  'AIM-FL-CRANE': 503768, // Hoists, Cranes & Trolleys
  'AIM-FL-JIB': 503768,
  'AIM-FL-CAGE': 503767, // Personnel Lifts
  'AIM-FL-BIN1000': 6987, // Material Handling
  'AIM-FL-SWEEP3PT': 5873, // Magnetic Sweepers
  'AIM-SKIP-9M3-WLK': 500039, // Skips
  'AIM-UTE-CANOPY-1500': 8378, // Lorry Bed Storage Boxes & Organisers
};

/**
 * Options left out of the feed because the site has no photo of them. Google rejects items whose image
 * shows a different product. Add a real photo to the product gallery, then delete the line.
 */
export const VARIANTS_WITHOUT_PHOTO: Record<string, string> = {
  'home-20ft-cabin': 'photos show the 40ft home',
  'fl-towball-jib': 'no towball hitch photo',
  'fl-jib-short': 'photos show the long extendable jib',
  'fl-crane-forks': 'no crane forks photo',
  'fl-spreader-9000': 'no spreader beam photo',
  'fl-3pt-linkage': 'photos show the magnetic sweeper',
  'fl-e1000-nonmarking-tyres': 'photos show black tyres',
  'tb-donga-std': 'photos show a kitchenette this model does not have',
};

/** Images Google would reject. Checked by eye on 2 January 2027. */
export const IMAGES_NOT_FOR_FEED: Record<string, string> = {
  '/assets/aistudio/IMG_20171025_160402-1_c7409ec7.webp': '853 x 480, under the 500 pixel minimum',
};

/** Main feed image, where the product page's first photo is not the clearest view of the item. */
export const FEED_MAIN_IMAGE: Record<string, string> = {
  'AIM-HOME-40': '/assets/aistudio/conhome1_9a799fb5.jpg', // outside view
  'AIM-FL-JIB': '/assets/aistudio/forklift3_90e9a9d0.jpeg', // long jib extended
};

/** What the options of one product differ by, and how to read it from the option label. */
export const VARIANT_OPTION: Record<string, { name: string; match: RegExp }> = {
  'AIM-FL-RAMP': { name: 'capacity', match: /\d+kg/ },
  'AIM-AL-RAMP': { name: 'capacity', match: /\d+kg/ },
  'AIM-FL-SLIPPER': { name: 'length', match: /\d+mm(–\d+mm)?/ },
  'AIM-SKIP-9M3-WLK': { name: 'capacity', match: /\d+m³/ },
  'AIM-UTE-CANOPY-1500': { name: 'size', match: /^\d+/ },
  'AIM-TB-OFFICE': { name: 'supplied as', match: /Flat-Pack Kit|Assembled/ },
  'AIM-TB-DONGA': { name: 'length', match: /^[\d.]+m/ },
};

/** Clearer search titles. Facts only, and the same product name the page shows. */
export const FEED_TITLES: Record<string, string> = {
  'AIM-20GP-NEW': '20ft New One-Trip Shipping Container – Corten Steel, 33.2 m³',
  'AIM-20FT-POOL': '20ft Container Swimming Pool',
  'AIM-10GP-NEW': '10ft New One-Trip Shipping Container – Corten Steel, 15.9 m³',
  'AIM-40HC-NEW': '40ft New High Cube Shipping Container – Personnel Door & Lighting, 76.4 m³',
};

/** Product types, where the catalogue's menu label does not describe the item. */
export const FEED_PRODUCT_TYPE: Record<string, string> = {
  'AIM-HOME-40': 'Container Homes > 40ft Container Homes',
  'AIM-20FT-POOL': 'Shipping Containers > Container Swimming Pools',
  'AIM-FL-E1000SS': 'Material Handling > Electric Forklifts',
  'AIM-SKIP-9M3-WLK': 'Skip Bins > Walk-In Skip Bins',
  'AIM-UTE-CANOPY-1500': 'Vehicle Accessories > Ute Canopies',
};

/** Descriptions for products or options whose catalogue text covers several different items. */
export const FEED_DESCRIPTIONS: Record<string, string> = {
  'AIM-SKIP-9M3-WLK':
    'Heavy-duty skip bin with a hinged, lockable walk-in door. 4mm steel floor plate, 3mm steel walls, and reinforced lifting points, floor channels and wall gussets. Marrell style lifting points and reinforced bottom rails for truck hook-up and heavy site use.',
  'AIM-UTE-CANOPY-1500':
    'Ute canopy in a semi-gloss black powder-coated finish with a fully open internal space. Fully opening side doors with two whale tail locks on each door, full-length piano hinges, twin gas shocks and weather-sealed framing. Fits standard ute tray sizes.',
  'AIM-HOME-40':
    'White corrugated ISO steel exterior with two black-framed sliding glass patio doors, a central panelled entry door and four wall lights. Interior lined in tongue-and-groove pine with waterproof plank flooring. L-shaped kitchen with butcher-block benchtops, refrigerator, 4-burner electric range and oven, microwave hood and stainless sink. Laundry nook with stacked washer and dryer, ensuite bathroom, dual split-system air conditioning, ceiling fans, LED downlights, and a private bedroom with a bi-fold wardrobe.',
  'fl-jib-long':
    'Long extendable crane jib attachment for forklifts. Slips onto standard forklift tynes and locks with heel pins. Multi-position boom with a swivel hook and bow shackle. A load compliance plate is fitted.',
  'fl-magnetic-sweeper':
    'Magnetic sweeper bar for forklifts that picks up nails and steel swarf from freight yards, loading bays and workshops. Aluminium housing, ferrite magnets, a pull-up handle that releases the collected metal, and fork clamps with eye-bolts.',
};
