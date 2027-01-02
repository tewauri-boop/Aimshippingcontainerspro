import type { DepotLocation } from '../types';

export interface LandingPage {
  slug: string;
  kind: 'location' | 'guide';
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  depot?: DepotLocation;
  sections: { heading: string; body: string[] }[];
  table?: { caption: string; head: string[]; rows: string[][] };
  /** Renders a live price table from the catalogue. */
  priceTable?: boolean;
  productSlugs: string[];
}

const CORE = [
  '20ft-new-shipping-container',
  '40ft-new-high-cube-container',
  '10ft-new-shipping-container',
];

export const LANDING_PAGES: LandingPage[] = [
  {
    slug: 'shipping-containers-for-sale-sydney',
    kind: 'location',
    navLabel: 'Sydney & NSW',
    title: 'Shipping Containers for Sale Sydney & NSW | inc GST',
    description:
      'Shipping containers for sale in Sydney and NSW from $2,200 AUD inc GST. Tilt-tray or side-loader delivery to Newcastle, Wollongong, Canberra and beyond.',
    h1: 'Shipping Containers for Sale in Sydney and NSW',
    intro:
      'We deliver new 10ft, 20ft and 40ft containers across Sydney from our NSW depot, usually within one to four business days of dispatch. The same depot serves Newcastle, the Central Coast, Wollongong and Canberra.',
    depot: 'Sydney (NSW)',
    sections: [
      {
        heading: 'Planning a container delivery in Sydney',
        body: [
          'Access is the main issue on many Sydney blocks. Inner-city streets can be narrow, steep or lined with parked cars, and overhead wires often cross the verge. Measure the gate, driveway and turning area, then send us photos before you book.',
          'If a 20ft unit will not fit, a 10ft container or a 5ft or 9ft mini may. For a position behind a house or over a fence, ask about a crane truck instead of a tilt-tray.',
        ],
      },
      {
        heading: 'Do you need council approval in NSW?',
        body: [
          'It depends on your council, your zoning and how long the container will stay. A unit placed on a public road or nature strip normally needs a permit. Call your local council before delivery, because moving a container afterwards means paying for a second truck.',
        ],
      },
      {
        heading: 'Regional NSW and the ACT',
        body: [
          'Farms and regional builders usually have room for a tilt-tray, but soft paddocks are a risk after rain. Choose a firm, all-weather route from the gate to the drop point. Canberra deliveries also leave from the Sydney depot.',
        ],
      },
    ],
    productSlugs: [...CORE, '20-foot-office-in-refurbished-shipping-container'],
  },
  {
    slug: 'shipping-containers-for-sale-melbourne',
    kind: 'location',
    navLabel: 'Melbourne & VIC',
    title: 'Shipping Containers for Sale Melbourne & VIC | inc GST',
    description:
      'Shipping containers for sale in Melbourne and Victoria from $2,200 AUD inc GST. Tilt-tray or side-loader delivery to Geelong, Ballarat, Bendigo and beyond.',
    h1: 'Shipping Containers for Sale in Melbourne and Victoria',
    intro:
      'Victoria is our home state. The business is based in Tootgarook on the Mornington Peninsula, and our Melbourne depot sends containers to the metro area, Geelong, Ballarat and Bendigo, usually within one to three business days of dispatch.',
    depot: 'Melbourne (VIC)',
    sections: [
      {
        heading: 'Choosing a size for a Victorian property',
        body: [
          'A 10ft unit suits most suburban driveways. On larger blocks and farms, a 20ft container gives more than twice the space for $1,200 more. If you need height for racking or a caravan, compare the door opening of the 40ft high cube with your load first.',
        ],
      },
      {
        heading: 'Preparing for a wet winter',
        body: [
          'Clay soils around Melbourne and western Victoria can turn soft in winter. Put the container on concrete blocks, sleepers or compacted crushed rock so air can move underneath, and plan delivery for a dry spell if the truck has to cross grass.',
          'Condensation is common when a cold steel roof meets damp air. Keep vents clear, avoid storing wet items, and consider moisture absorbers for furniture or paper.',
        ],
      },
      {
        heading: 'Pickup or delivery',
        body: [
          'Depot pickup is free if you arrange suitable transport. Message us first so we can confirm the unit, loading time and vehicle requirements. Otherwise we can quote tilt-tray, side-loader or crane-truck delivery to your postcode.',
        ],
      },
    ],
    productSlugs: [...CORE, '9ft-new-mini-container-door-and-window'],
  },
  {
    slug: 'shipping-containers-for-sale-brisbane',
    kind: 'location',
    navLabel: 'Brisbane & QLD',
    title: 'Shipping Containers for Sale Brisbane & QLD | inc GST',
    description:
      'Shipping containers for sale in Brisbane and Queensland from $2,200 AUD inc GST. Tilt-tray or side-loader delivery to the Gold Coast, Cairns and regions.',
    h1: 'Shipping Containers for Sale in Brisbane and Queensland',
    intro:
      'Our Brisbane depot supplies South East Queensland, including the Gold Coast, Sunshine Coast, Ipswich and Toowoomba, usually within one to three business days of dispatch. Allow three to six business days for Rockhampton, Mackay, Townsville and Cairns.',
    depot: 'Brisbane (QLD)',
    sections: [
      {
        heading: 'Containers in Queensland heat and humidity',
        body: [
          'A closed steel box gets hot in a Queensland summer. Place it in shade where you can, and do not store chemicals, electronics or candles without ventilation. For chilled goods, compare the 10ft refrigerated container.',
        ],
      },
      {
        heading: 'Tie-downs in cyclone areas',
        body: [
          'From Bundaberg north, ask your council or an engineer what tie-downs are needed. An empty container is light for its size, and the right anchoring depends on your wind region, soil and footing. We do not sell containers as cyclone-rated structures.',
        ],
      },
      {
        heading: 'Delivery to farms and mine sites',
        body: [
          'Share the site induction rules, road limits and a contact number when you request a quote. Long-distance loads are easier to schedule when the drop point is firm, level and reachable without a second vehicle.',
        ],
      },
    ],
    productSlugs: [...CORE, '10ft-refrigerated-containers-reefers'],
  },
  {
    slug: 'shipping-containers-for-sale-perth',
    kind: 'location',
    navLabel: 'Perth & WA',
    title: 'Shipping Containers for Sale Perth & WA | AUD inc GST',
    description:
      'Shipping containers for sale in Perth and WA from $2,200 AUD inc GST. Tilt-tray or side-loader delivery to Fremantle, Bunbury, Kalgoorlie and Geraldton.',
    h1: 'Shipping Containers for Sale in Perth and WA',
    intro:
      'Containers ordered for Western Australia leave from our Perth depot, so they do not need to cross the Nullarbor first. Delivery usually takes one to four business days from dispatch for Perth, Fremantle, Bunbury, Geraldton and Kalgoorlie.',
    depot: 'Perth (WA)',
    sections: [
      {
        heading: 'Sand, limestone and level ground',
        body: [
          'Much of Perth sits on sand, which drains well but can shift under a loaded corner. Spread the load with wide concrete pads or sleepers, and check the levels again after the first few weeks. A container that is out of level will have doors that bind.',
        ],
      },
      {
        heading: 'Site offices and buildings for WA projects',
        body: [
          'The Perth depot also supplies transportable buildings. If your project needs an office, toilet and storage together, ask for one quote so the deliveries can be planned in the right order.',
        ],
      },
      {
        heading: 'Coastal locations',
        body: [
          'Salt air speeds up corrosion. Corten steel resists rust better than mild steel, but chips in the paint still need attention. Rinse the container and touch up damaged paint each year if it sits close to the ocean.',
        ],
      },
    ],
    productSlugs: [...CORE, 'transportable-office-site'],
  },
  {
    slug: 'shipping-containers-for-sale-adelaide',
    kind: 'location',
    navLabel: 'Adelaide & SA',
    title: 'Shipping Containers for Sale Adelaide & SA | inc GST',
    description:
      'Shipping containers for sale in Adelaide and SA from $2,200 AUD inc GST. Tilt-tray or side-loader delivery across South Australia, the NT and Tasmania.',
    h1: 'Shipping Containers for Sale in Adelaide and SA',
    intro:
      'The Adelaide depot covers metropolitan Adelaide and regional South Australia. It also coordinates orders for Darwin, Alice Springs and Tasmania. Delivery usually takes two to seven business days from dispatch, depending on distance.',
    depot: 'Adelaide (SA)',
    sections: [
      {
        heading: 'Storage for farms, wineries and workshops',
        body: [
          'A 20ft container suits tools, fertiliser pallets or packaging, and the steel lockbox protects the padlock from bolt cutters. For goods that need a steady temperature, such as wine, plain steel storage is not enough. Look at a refrigerated or insulated unit.',
        ],
      },
      {
        heading: 'Deliveries to the NT and Tasmania',
        body: [
          'These orders travel further, and Tasmanian deliveries include a sea crossing. Ask for the full delivered price in writing before you compare suppliers, because transport can be a large part of the total.',
        ],
      },
      {
        heading: 'Hills and sloping blocks',
        body: [
          'Tilt-trays need a fairly straight, level run. Driveways in the Adelaide Hills can be too steep or tight, so send a short video of the approach. A crane truck may be able to lift the container into place from the road.',
        ],
      },
    ],
    productSlugs: [...CORE, '12ft-new-mini-container-roller-door'],
  },
  {
    slug: 'shipping-container-prices-australia',
    kind: 'guide',
    navLabel: 'Container prices',
    title: 'Shipping Container Prices Australia inc GST | 2027 List',
    description:
      'See current shipping container prices in AUD inc GST for 5ft to 40ft units, hire and reefers, plus what affects tilt-tray and side-loader delivery costs.',
    h1: 'Shipping Container Prices in Australia inc GST',
    intro:
      'A new 20ft shipping container costs $5,500 and a new 40ft high cube costs $7,500, in AUD inc GST. The table below lists every container we sell or hire, using the same prices as our product pages.',
    priceTable: true,
    sections: [
      {
        heading: 'What changes the price of a container?',
        body: [
          'Size and condition matter most. One-trip units cost more than used containers because they have carried only one cargo load. Extra doors, windows, insulation, electrical work and refrigeration also add to the price.',
          'Supply changes too. Container prices move with the number of units arriving at Australian ports, so a quote is only good for the period written on it.',
        ],
      },
      {
        heading: 'What delivery adds',
        body: [
          'Delivery is quoted to your postcode. Distance, truck type, tolls, waiting time and difficult access all affect it. To compare quotes fairly, ask each supplier for one delivered total inc GST.',
        ],
      },
      {
        heading: 'Is it cheaper to buy or hire?',
        body: [
          'Divide the purchase price by the weekly hire rate. A 20ft container at $5,500 equals about 185 weeks of hire at $29.70, before delivery and resale value. Hire usually suits short projects, while buying suits storage you will need for years.',
        ],
      },
    ],
    productSlugs: CORE,
  },
  {
    slug: 'shipping-container-grades',
    kind: 'guide',
    navLabel: 'Container grades',
    title: 'Cargo Worthy, WWT & One-Trip Shipping Containers Guide',
    description:
      'Compare one-trip, cargo worthy and wind and watertight shipping containers for sale. Learn which grade suits storage or export, with AUD prices inc GST.',
    h1: 'One-Trip, Cargo Worthy and Wind & Watertight Containers',
    intro:
      'For storage, a wind and watertight container is usually enough. For export, you need one that is cargo worthy with a valid safety plate. Choose one-trip if looks, lifespan or a future conversion matter most.',
    table: {
      caption: 'Shipping container grades compared',
      head: ['Grade', 'Typical condition', 'Best for', 'Availability from us'],
      rows: [
        ['One-trip (new)', 'One cargo load, minor marks', 'Homes, offices, long-term storage', 'Listed for sale'],
        ['Cargo Worthy (CW)', 'Used, structurally fit for freight', 'Export and heavy stacking', 'By enquiry'],
        ['Wind & Watertight (WWT)', 'Used, keeps weather out', 'Storage that stays in Australia', 'For hire, or by enquiry'],
      ],
    },
    sections: [
      {
        heading: 'What one-trip means',
        body: [
          'A one-trip container is built overseas, loaded once and sold after it lands in Australia. Expect small scratches from handling, but the floor, seals and door gear should be in close to new condition.',
        ],
      },
      {
        heading: 'What cargo worthy means',
        body: [
          'A cargo worthy container has been inspected and found fit for sea freight. If you plan to export, ask for the survey details and check that the CSC safety plate is current. Without them, a shipping line may refuse the container.',
        ],
      },
      {
        heading: 'What wind and watertight means',
        body: [
          'WWT describes weather protection, not structural certification. To test one, stand inside with the doors closed and look for pinholes of light. Check the floor for soft spots and the door seals for cracks.',
        ],
      },
      {
        heading: 'Corten steel and storage life',
        body: [
          'Most shipping containers, including our one-trip units, use Corten weathering steel. It forms a tight surface layer that slows further rust. It is not rust-proof, so keep the base off wet ground and repair damaged paint.',
        ],
      },
    ],
    productSlugs: CORE,
  },
  {
    slug: 'refrigerated-shipping-containers',
    kind: 'guide',
    navLabel: 'Refrigerated containers',
    title: 'Refrigerated Shipping Containers for Sale Australia',
    description:
      'Refrigerated shipping containers for sale in Australia. 10ft reefer with Thermo King cooling at $5,000 AUD inc GST and tilt-tray delivery from our depots.',
    h1: 'Refrigerated Shipping Containers for Sale Australia',
    intro:
      'Our listed reefer container is a 10ft unit with Thermo King cooling at $5,000 AUD inc GST. It suits food businesses, farms and events that need portable cold storage without building a cool room.',
    sections: [
      {
        heading: 'Check your power supply first',
        body: [
          'Reefer units often need a different power supply from a household outlet. Before you order, ask us for the electrical details of the exact unit and have a licensed electrician confirm that your site can run it.',
        ],
      },
      {
        heading: 'How the T-bar floor helps',
        body: [
          'The aluminium T-bar floor has channels that let cold air travel under the load. Keep stock away from the walls and below the load line, and use pallets if you need to clean underneath.',
        ],
      },
      {
        heading: 'Questions to ask before buying a reefer',
        body: [
          'Ask for the age and service history of the cooling unit, the temperature range it was tested at, and who services that brand near you. If you store food for sale, check the temperature record requirements with your local council.',
        ],
      },
    ],
    productSlugs: ['10ft-refrigerated-containers-reefers', '10ft-new-shipping-container'],
  },
  {
    slug: 'side-opening-shipping-containers',
    kind: 'guide',
    navLabel: 'Side-opening containers',
    title: 'Side Opening Shipping Containers Australia | Options',
    description:
      'Need side opening shipping containers in Australia? See when they are worth it, in-stock side-access options in AUD inc GST, and how to request a quote.',
    h1: 'Side Opening Shipping Containers in Australia',
    intro:
      'Side-opening containers are not part of our standard listed range, so we source them by enquiry. If you mainly need easier access rather than a full open side, one of the in-stock units below may cost less.',
    sections: [
      {
        heading: 'When a full side opening is worth it',
        body: [
          'Choose one if you load long items, work from the container as a shop or kiosk, or need to reach pallets without unloading the front row. Leave clear space along the whole side, because the doors swing outwards.',
        ],
      },
      {
        heading: 'In-stock units with side or wide access',
        body: [
          'The 9ft mini has a personnel door and window in its side. The 40ft high cube has a side personnel door as well as cargo doors. The 12ft unit uses a roller door, which needs no swing space.',
        ],
      },
      {
        heading: 'How to request a side opener',
        body: [
          'Tell us the length, which side must open, the clear opening you need and your delivery postcode. We will confirm whether we can source one, then send the price inc GST before you commit.',
        ],
      },
    ],
    productSlugs: [
      '9ft-new-mini-container-door-and-window',
      '40ft-new-high-cube-container',
      '12ft-new-mini-container-roller-door',
    ],
  },
  {
    slug: 'shipping-container-delivery',
    kind: 'guide',
    navLabel: 'Container delivery',
    title: 'Tilt Tray & Side Loader Container Delivery Australia',
    description:
      'Compare tilt tray and side loader container delivery in Australia. See clearances, best sizes and site checks before you request a price in AUD inc GST.',
    h1: 'Tilt-Tray and Side-Loader Container Delivery',
    intro:
      'Tilt-trays suit most 10ft and 20ft deliveries with a long, straight approach. Side-loaders suit 20ft and 40ft containers where there is firm, level ground beside the drop zone. Your site decides which truck will work.',
    table: {
      caption: 'Tilt-tray and side-loader compared',
      head: ['Check', 'Tilt-tray', 'Side-loader'],
      rows: [
        ['Best for', '10ft and 20ft', '20ft and 40ft'],
        ['How it unloads', 'Slides the container off the rear', 'Lifts it off sideways'],
        ['Main space needed', '15m straight, 3.2m wide, 4.5m high', 'Firm ground alongside, plus stabiliser legs'],
        ['Watch for', 'Overhead wires and soft ground', 'Slopes, fences and uneven ground'],
      ],
    },
    sections: [
      {
        heading: 'Site checklist before the truck arrives',
        body: [
          'Measure the narrowest gate, the lowest branch or wire, and the full length of the approach. Mark the four corner positions, decide which way the doors will face, and move vehicles out of the turning area.',
          'Never place a container under powerlines. If wires cross the delivery path, tell us when you ask for a quote so the operator can assess the risk.',
        ],
      },
      {
        heading: 'When you need a crane truck',
        body: [
          'A crane truck can lift a container over a fence or into a position that other trucks cannot reach. It costs more and has weight and reach limits, so send photos and distances from the road.',
        ],
      },
      {
        heading: 'On delivery day',
        body: [
          'Have someone on site who can approve the position. Check the container before you sign, and note any damage on the delivery paperwork. Report transit damage to us within 48 hours.',
        ],
      },
    ],
    productSlugs: CORE,
  },
];

export function getLandingPage(slug?: string): LandingPage | undefined {
  return slug ? LANDING_PAGES.find((p) => p.slug === slug) : undefined;
}
