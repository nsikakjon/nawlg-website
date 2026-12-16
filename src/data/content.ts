import { estates } from './estates';

export const stats = [
  { value: '2010', label: 'Established' },
  { value: String(estates.length), label: 'Estates & schemes nationwide' },
  { value: '5', label: 'Operating businesses' },
  { value: '106', label: 'Army hospitals supplied by NADMACO' },
];

export const pillars = [
  { title: 'Mission', text: 'To support the Chief of Army Staff’s vision by mobilising Army resources to create and sustain an innovation-oriented, profitable enterprise.' },
  { title: 'Vision', text: 'To use Army resources to complement government efforts in providing affordable, quality welfare services for personnel and their families.' },
  { title: 'Guiding principle', text: 'Our clients’ welfare and interest come first, delivered with integrity, dynamism and fidelity.' },
];

export const history = [
  { year: '2008', text: 'Army Welfare Holdings Limited is set up to coordinate the Nigerian Army’s welfare ventures.' },
  { year: '2010', text: 'NAWL/G is established as its successor, taking over the NA Post Exchange, the drugs manufacturing unit, NA Properties, the Welfare Insurance Scheme and the post-service housing and savings companies.' },
  { year: 'Today', text: 'NAWL/G is mandated to run business ventures on behalf of the Nigerian Army to grow its welfare portfolio, in housing, pharmaceuticals, printing, gas and hospitality.' },
];

export const structure = [
  'Group Managing Director, who chairs the boards of all subsidiaries',
  'Executive Director, Operations',
  'Executive Director, Finance & Administration',
  'Executive Director, Project Development & Standards',
  'Executive Director, Corporate Affairs',
  'Group Company Secretary',
];

export interface Business {
  slug: string;
  title: string;
  short: string;
  text: string;
  offers: string[];
  body: string[];
  facts?: { value: string; label: string }[];
  list?: { title: string; items: string[] };
  image?: string;
  href?: string;
}

export const subsidiaries: Business[] = [
  {
    slug: 'real-estate',
    title: 'Real Estate & Housing',
    short: 'Real estate',
    text: 'Secure, well-planned estates nationwide for serving personnel, veterans and the general public, with outright and instalment payment plans.',
    offers: [`Houses and serviced plots in ${estates.length} estates`, 'Separate prices for Armed Forces members', 'Outright and instalment plans'],
    body: [
      'Housing is NAWL/G’s largest venture. Our estates give serving and retired personnel a realistic route to home ownership, and are open to the general public, which helps fund the welfare portfolio.',
      'The pioneer schemes on Airport Road and at Idu in Abuja are complete and allottees have taken their plots. New estates are now selling in Ibadan, Enugu, Lagos, Owerri, Port Harcourt, Abakaliki, Kano and Kaduna, with houses delivered at semi-finished level, including all external finishes and external doors.',
    ],
    facts: [
      { value: String(estates.length), label: 'Estates and schemes' },
      { value: '₦70k', label: 'Form fee for Armed Forces members' },
    ],
    image: '/images/estates/ojo-lagos/01-5-bed-detached-duplex.jpg',
    href: '/estates/',
  },
  {
    slug: 'nadmaco-pharmaceuticals',
    title: 'NADMACO Pharmaceuticals',
    short: 'Pharmaceuticals',
    text: 'The Nigerian Army Drugs Manufacturing Company makes quality-assured tablets, capsules and first aid kits for military and civilian healthcare.',
    offers: ['18 product lines', '106 Army hospitals and facilities supplied', 'Contract manufacturing'],
    body: [
      'NADMACO, formerly the Nigerian Army Small Scale Drugs Manufacturing Unit in Lagos, was established in 1994 and began production in 1998 with four product lines: Nacemol, Naramin, Nabco and Navic. It now makes 18.',
      'Starting capacity was 760 million tablets and 80 million capsules a year, and it has since grown about threefold. NADMACO has supplied 106 Nigerian Army hospitals and medical facilities under the NHIS, as well as SURE-P, the DSS clinic, the Nigeria Immigration Service and the Niger State Government. Since 2016 it has produced first aid kits for troops on Operation LAFIYA DOLE, and it takes on contract manufacturing for other companies.',
      'In July 2023 the Chief of Army Staff laid the foundation of a new NADMACO drug manufacturing plant at the Epe Military Cantonment in Lagos, a partnership between NAWL/G and UZ Carlson Pharmaceutical Limited backed by a €10.7 million investment. The plant is set to expand local production of quality, affordable medicines and help keep counterfeit drugs out of Army medical centres.',
    ],
    facts: [
      { value: '1994', label: 'Established' },
      { value: '18', label: 'Product lines' },
      { value: '3×', label: 'Original output capacity' },
      { value: '106', label: 'Army hospitals supplied' },
    ],
    list: { title: 'Clients include', items: ['Nigerian Army hospitals (NHIS)', 'SURE-P', 'DSS clinic', 'Nigeria Immigration Service', 'Niger State Government'] },
  },
  {
    slug: 'printing-press',
    title: 'NAWL/G Printing Press',
    short: 'Printing',
    text: 'Commercial and secure printing and publishing for military, government and civilian clients.',
    offers: ['Annual reports, books and journals', 'Corporate stationery and branding', 'Banners, billboards and souvenirs'],
    body: [
      'The NAWL/G Printing Press serves military and civilian clients with high-quality printing and publishing, from single business cards to large print runs of textbooks and magazines.',
    ],
    list: {
      title: 'What we print',
      items: ['Pamphlets', 'Letterheads', 'Business cards', 'Annual reports', 'Folders', 'Billboards', 'Invitation cards', 'Calendars', 'Banners', 'Flyers', 'Newsletters', 'Textbooks', 'Magazines', 'Journals', 'Brochures', 'Branded gifts and souvenirs'],
    },
  },
  {
    slug: 'gas-plant',
    title: 'NAWL/G Gas Plant',
    short: 'Cooking gas',
    text: 'Subsidised LPG (cooking gas) for service families and the general public from our Abuja plant.',
    offers: ['Subsidised cooking gas', 'Retail and bulk supply', 'New outlets planned nationwide'],
    body: [
      'The NAWL/G Gas Plant in Abuja supplies cooking gas at subsidised prices to Army families and the general public, promoting safe, clean cooking energy.',
      'More outlets are planned in Kaduna, Jaji, Lagos, Ogun, Enugu and Onitsha.',
    ],
    list: { title: 'Planned outlets', items: ['Kaduna', 'Jaji', 'Lagos', 'Ogun', 'Enugu', 'Onitsha'] },
  },
  {
    slug: 'hospitality',
    title: 'Command Guest Houses & Tarkwa Bay',
    short: 'Hospitality',
    text: 'Secure accommodation at Command Guest Houses in six cities, and the Tarkwa Bay beach resort in Lagos.',
    offers: ['Command Guest Houses in 6 cities', 'Tarkwa Bay beach resort', 'Events and conferences'],
    body: [
      'NAWL/G runs Command Guest Houses in Abuja, Bauchi, Gusau, Lagos, Maiduguri and Yola, offering secure, comfortable rooms for officers, soldiers, families and civilian guests.',
      'In Lagos, the Tarkwa Bay beach resort offers a weekend escape for service families and the public.',
    ],
    list: { title: 'Command Guest Houses', items: ['Abuja', 'Bauchi', 'Gusau', 'Lagos', 'Maiduguri', 'Yola'] },
  },
];

export const steps = [
  { title: 'Choose an estate', text: 'Browse our estates and pick a location, unit type and price that suit you.' },
  { title: 'Schedule an inspection', text: 'Book a site visit with the estates desk to see the property in person.' },
  { title: 'Subscribe', text: 'Submit the online subscription form or the estate’s official PDF application form with the form fee.' },
  { title: 'Agree a payment plan', text: 'Choose outright payment or an instalment plan agreed with the estates desk.' },
  { title: 'Allocation & handover', text: 'Receive your allocation letter, complete payment and take the keys to your new home.' },
];

export const news = [
  {
    tag: 'Commissioning',
    title: 'COAS commissions NAWL/G Housing Estate in Yaba, Lagos',
    text: 'Lieutenant General Waidi Shaibu commissioned the landmark mixed-ownership estate, emphasising home ownership, retirement planning and civil–military integration.',
    image: '/images/estates/yaba-lagos/thumb/12-commissioning.jpg',
    href: '/estates/yaba-lagos/',
  },
  {
    tag: 'Estates',
    title: 'Site works accelerate in Enugu, Port Harcourt and Owerri',
    text: 'Structural works continue at Enugu Phase 1 and Port Harcourt GRA, while drainage and building works progress at the Owerri SmartCity.',
    image: '/images/estates/enugu-phase-1/thumb/15-site-aerial.jpg',
    href: '/estates/enugu-phase-1/',
  },
  {
    tag: 'NAPEX',
    href: '/services/',
    title: 'COAS commissions new NAPEX super store in Ikeja, Lagos',
    text: 'In December 2025 Lt Gen Waidi Shaibu opened the NAWL/G-built NAPEX super store at TA Lagbaja Cantonment, Ikeja, after NAWL/G remodelled the NAPEX supermarket at Ojo Cantonment in June.',
  },
];
