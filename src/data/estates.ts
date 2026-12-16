import fs from 'node:fs';
import path from 'node:path';

export type Region = 'Abuja' | 'Lagos' | 'South West' | 'South East' | 'South South' | 'North';

export interface EstateForm {
  label: string;
  file: string; // path under /public
  audience?: string;
  fee?: string;
}

export interface PriceList {
  title: string;
  rows: [string, string][];
}

export interface Estate {
  slug: string;
  name: string;
  location: string;
  city: string;
  state: string;
  region: Region;
  status: string;
  summary: string;
  description: string;
  pricing?: string;
  units?: string[];
  /** Price lists as printed on NAWL/G's estate banners. */
  priceLists?: PriceList[];
  /** Application form fees by subscriber group, from the estate banners. */
  formFees?: string;
  amenities: string[];
  forms: EstateForm[];
  /** Lower numbers are pinned to the top of every listing. */
  priority?: number;
  /** Site video (mp4 under /public), shown on the estate page. */
  video?: { src: string; poster: string; title: string };
  featured?: boolean;
}

export const estates: Estate[] = [
  {
    slug: 'agodi-ibadan',
    name: 'NAWL/G Estate, Agodi',
    location: 'Agodi, Ibadan',
    city: 'Ibadan',
    state: 'Oyo',
    region: 'South West',
    status: 'Units for sale',
    summary: 'Fully detached duplexes, terraces and flats in the heart of Ibadan.',
    description:
      'A secure, well-planned residential estate in Agodi, Ibadan, offering fully detached duplexes, terraces and flats with roads, power and water infrastructure. Open to serving and retired personnel and the general public.',
    pricing: '5-bed detached ₦180M · 4-bed terrace ₦140M · 3-bed flat ₦90M',
    units: ['5-bedroom fully detached duplex', '4-bedroom terrace', '3-bedroom flat'],
    amenities: ['Roads', 'Power', 'Water', 'Gated security'],
    forms: [{ label: 'Agodi application form', file: '/forms/nawlg-form-agodi.pdf', fee: '₦150,000' }],
    priority: 1,
  },
  {
    slug: 'enugu-phase-1',
    name: 'NAWL/G Smart Estate, Enugu Phase 1',
    location: 'Nze Street, Independence Layout, Enugu',
    city: 'Enugu',
    state: 'Enugu',
    region: 'South East',
    status: 'Units for sale',
    summary: 'Detached duplexes, terraces and flats on Nze Street, Independence Layout.',
    description:
      'NAWL/G Smart Estate Enugu sits on Nze Street in Enugu’s prestigious Independence Layout. The estate is designed to accommodate 4-bedroom fully detached duplexes, 4-bedroom terrace duplexes and 3-bedroom blocks of flats behind a gated entrance, and residential blocks are already rising on site. Houses are sold at semi-finished level, with all external finishes and external doors in place.',
    pricing: '4-bed detached ₦215M · 4-bed terrace ₦185M · 3-bed flat ₦120M',
    units: ['4-bedroom fully detached duplex', '4-bedroom terrace duplex', '3-bedroom block of flats'],
    priceLists: [
      { title: 'House prices', rows: [['4-bedroom fully detached duplex', '₦215,000,000'], ['4-bedroom terrace duplex', '₦185,000,000'], ['3-bedroom block of flats', '₦120,000,000']] },
    ],
    formFees: 'General public ₦100,000',
    amenities: ['Gated entrance', 'Roads', 'Power', 'Water', 'Security'],
    forms: [{ label: 'Enugu application form', file: '/forms/nawlg-form-enugu.pdf', fee: '₦100,000' }],
    priority: 2,
  },
  {
    slug: 'yaba-lagos',
    name: 'NAWL/G Housing Estate, Yaba',
    location: 'Yaba, Lagos',
    city: 'Lagos',
    state: 'Lagos',
    region: 'Lagos',
    status: 'Commissioned',
    summary: 'A mixed military and civilian luxury community in central Lagos.',
    description:
      'Commissioned by the Chief of Army Staff, the Yaba estate is a mixed-ownership luxury community that promotes home ownership, retirement planning and civil–military integration in the heart of Lagos.',
    pricing: 'Luxury residences · price on request',
    amenities: ['Roads', 'Power', 'Water', 'Gated security'],
    forms: [],
    priority: 3,
  },
  {
    slug: 'ojo-lagos',
    name: 'NAWL/G Estate, Ojo',
    location: 'Ojo, Lagos',
    city: 'Lagos',
    state: 'Lagos',
    region: 'Lagos',
    status: 'Units for sale',
    summary: '5- and 4-bed duplexes, semi-detached homes, terraces and flats in Ojo, Lagos.',
    description:
      'Estate Ojo-Lagos is a large master-planned community designed to accommodate 5- and 4-bedroom fully detached duplexes, 4-bedroom semi-detached duplexes, 4-bedroom terraces and 3-bedroom blocks of flats. Engineering and infrastructure works are ongoing. Members of the Armed Forces and the general public can subscribe, with separate price lists for each. Houses are sold at semi-finished level, with all external finishes and external doors in place.',
    pricing: 'From ₦80M (Armed Forces) · ₦105M (general public)',
    units: ['5-bedroom fully detached duplex', '4-bedroom fully detached duplex', '4-bedroom semi-detached duplex', '4-bedroom terrace', '3-bedroom block of flats'],
    priceLists: [
      { title: 'Prices for Members of the Armed Forces', rows: [['5-bedroom fully detached duplex', '₦170,000,000'], ['4-bedroom fully detached duplex', '₦150,000,000'], ['4-bedroom semi-detached duplex', '₦120,000,000'], ['4-bedroom terrace', '₦100,000,000'], ['3-bedroom block of flats', '₦80,000,000']] },
      { title: 'Prices for the General Public', rows: [['5-bedroom fully detached duplex', '₦200,000,000'], ['4-bedroom fully detached duplex', '₦185,000,000'], ['4-bedroom semi-detached duplex', '₦150,000,000'], ['4-bedroom terrace', '₦130,000,000'], ['3-bedroom block of flats', '₦105,000,000']] },
    ],
    formFees: 'Members of the Armed Forces ₦70,000 · General public ₦100,000',
    amenities: ['Master-planned layout', 'Roads', 'Power', 'Water', 'Security'],
    forms: [
      { label: 'Ojo application form', file: '/forms/nawlg-form-ojo-armed-forces.pdf', audience: 'Members of the Armed Forces', fee: '₦70,000' },
    ],
    priority: 4,
  },
  {
    slug: 'owerri-smartcity',
    name: 'NAWL/G SmartCity Owerri, Phase 2',
    location: 'Obinze/Mgbirichi, Owerri–Port Harcourt Road',
    city: 'Owerri',
    state: 'Imo',
    region: 'South East',
    status: 'Plots and houses for sale',
    summary: 'Serviced plots and 5-bed to 2-bed homes on the Owerri–Port Harcourt Road.',
    description:
      'SmartCity Owerri Phase 2 is a planned community at Obinze/Mgbirichi along the Owerri–Port Harcourt Road. It is designed to accommodate 5-bedroom detached duplexes and triplexes, 4-bedroom semi-detached duplexes and terraces, and 3- and 2-bedroom blocks of flats. Serviced plots of 500, 750 and 1,000 m² are also available, with drainage and building works already under way.',
    pricing: 'Plots from ₦20M (Armed Forces) · ₦25M (general public)',
    units: ['500 m² plot', '750 m² plot', '1,000 m² plot', '5-bedroom detached duplex', '4-bedroom semi-detached duplex', '4-bedroom terrace', '3-bedroom block of flats', '2-bedroom block of flats'],
    priceLists: [
      { title: 'Plot prices for Members of the Armed Forces', rows: [['500 m² plot', '₦20,000,000'], ['750 m² plot', '₦30,000,000'], ['1,000 m² plot', '₦40,000,000']] },
      { title: 'Plot prices for the General Public', rows: [['500 m² plot', '₦25,000,000'], ['750 m² plot', '₦35,000,000'], ['1,000 m² plot', '₦45,000,000']] },
    ],
    formFees: 'Members of the Armed Forces ₦70,000 · General public ₦100,000',
    amenities: ['Drainage', 'Roads', 'Power', 'Security'],
    forms: [
      { label: 'Owerri application form', file: '/forms/nawlg-form-owerri-general-public.pdf', audience: 'General Public', fee: '₦100,000' },
    ],
    priority: 5,
  },
  {
    slug: 'port-harcourt-gra',
    name: 'NAWL/G Estate, Port Harcourt GRA',
    location: 'GRA, Port Harcourt',
    city: 'Port Harcourt',
    state: 'Rivers',
    region: 'South South',
    status: 'Construction ongoing',
    summary: 'Contemporary duplexes in the Port Harcourt GRA.',
    description:
      'A strategic South-South residential development in the Port Harcourt GRA, offering contemporary duplexes for serving and retired personnel and civilian investors. Sand filling is complete and blockwork walls are rising across the site.',
    pricing: 'Residential housing · details on request',
    amenities: ['Roads', 'Water'],
    forms: [],
    video: { src: '/video/port-harcourt-gra-site.mp4', poster: '/images/estates/port-harcourt-gra/20-site-ground-floor.jpg', title: 'Walk-through of construction at Port Harcourt GRA' },
    priority: 6,
  },
  {
    slug: 'abakaliki-ebonyi',
    name: 'NAWL/G Housing Estate, Abakaliki',
    location: 'Abakaliki, Ebonyi',
    city: 'Abakaliki',
    state: 'Ebonyi',
    region: 'South East',
    status: 'Plots and houses for sale',
    summary: 'Detached, semi-detached and terrace duplexes, flats and serviced plots in Abakaliki.',
    description:
      'The NAWL/G Housing Estate in Abakaliki is designed to accommodate 4-bedroom fully detached duplexes, 4-bedroom semi-detached duplexes, 4-bedroom terraces and 3-bedroom blocks of flats, alongside serviced plots of 500, 750 and 1,000 m². Houses are sold at semi-finished level, with all external finishes and external doors in place.',
    pricing: 'Houses from ₦60M · plots from ₦18M (Armed Forces)',
    units: ['4-bedroom fully detached duplex', '4-bedroom semi-detached duplex', '4-bedroom terrace', '3-bedroom block of flats', '500 m² plot', '750 m² plot', '1,000 m² plot'],
    priceLists: [
      { title: 'House prices for Members of the Armed Forces', rows: [['4-bedroom fully detached duplex', '₦150,000,000'], ['4-bedroom semi-detached duplex', '₦130,000,000'], ['4-bedroom terrace', '₦90,000,000'], ['3-bedroom block of flats', '₦60,000,000']] },
      { title: 'House prices for the General Public', rows: [['4-bedroom fully detached duplex', '₦160,000,000'], ['4-bedroom semi-detached duplex', '₦140,000,000'], ['4-bedroom terrace', '₦100,000,000'], ['3-bedroom block of flats', '₦70,000,000']] },
      { title: 'Plot prices for Members of the Armed Forces', rows: [['500 m² plot', '₦18,000,000'], ['750 m² plot', '₦24,000,000'], ['1,000 m² plot', '₦30,000,000']] },
      { title: 'Plot prices for the General Public', rows: [['500 m² plot', '₦23,000,000'], ['750 m² plot', '₦36,500,000'], ['1,000 m² plot', '₦46,000,000']] },
    ],
    formFees: 'Members of the Armed Forces ₦70,000 · General public ₦100,000',
    amenities: ['Roads', 'Power', 'Water', 'Security'],
    forms: [
      { label: 'Abakaliki application form', file: '/forms/nawlg-form-abakaliki-armed-forces.pdf', audience: 'Members of the Armed Forces', fee: '₦70,000' },
    ],
  },
  {
    slug: 'kano-luxury-estate',
    name: 'NAWL/G Luxury Estate, Kano',
    location: 'Kano',
    city: 'Kano',
    state: 'Kano',
    region: 'North',
    status: 'Units for sale',
    summary: 'Detached duplexes, terrace duplexes and flats behind a gated entrance in Kano.',
    description:
      'NAWL/G Luxury Estate Kano is designed to accommodate 4-bedroom fully detached duplexes, 4-bedroom terrace duplexes and 3-bedroom blocks of flats behind a landscaped, gated entrance. Excavation and early works are under way. Houses are sold at semi-finished level, with all external finishes and external doors in place.',
    pricing: 'From ₦90M (Armed Forces) · ₦100M (general public)',
    units: ['4-bedroom fully detached duplex', '4-bedroom terrace duplex', '3-bedroom block of flats'],
    priceLists: [
      { title: 'Prices for Members of the Armed Forces', rows: [['4-bedroom fully detached duplex', '₦160,000,000'], ['4-bedroom terrace duplex', '₦130,000,000'], ['3-bedroom block of flats', '₦90,000,000']] },
      { title: 'Prices for the General Public', rows: [['4-bedroom fully detached duplex', '₦180,000,000'], ['4-bedroom terrace duplex', '₦150,000,000'], ['3-bedroom block of flats', '₦100,000,000']] },
    ],
    formFees: 'Members of the Armed Forces ₦70,000 · General public ₦100,000',
    amenities: ['Gated entrance', 'Roads', 'Power', 'Security'],
    forms: [],
  },
  {
    slug: 'kaduna-alkali',
    name: 'NAWL/G Smart Residence, Alkali',
    location: 'Alkali, Kaduna',
    city: 'Kaduna',
    state: 'Kaduna',
    region: 'North',
    status: 'Units for sale',
    summary: 'Fully detached and terrace duplexes at the Alkali site in Kaduna.',
    description:
      'NAWL/G Smart Residence Alkali is one of two NAWL/G Smart Residence estates in Kaduna (with Kanta). It is designed to accommodate 4-bedroom fully detached duplexes and 4-bedroom terrace duplexes. Houses are sold at semi-finished level, with all external finishes and external doors in place.',
    pricing: '4-bed detached ₦180M · 4-bed terrace ₦150M',
    units: ['4-bedroom fully detached duplex', '4-bedroom terrace duplex'],
    priceLists: [
      { title: 'House prices', rows: [['4-bedroom fully detached duplex', '₦180,000,000'], ['4-bedroom terrace duplex', '₦150,000,000']] },
    ],
    formFees: 'Members of the Armed Forces ₦70,000 · General public ₦100,000',
    amenities: ['Roads', 'Power', 'Security'],
    forms: [],
  },
  {
    slug: 'kaduna-kanta',
    name: 'NAWL/G Smart Residence, Kanta',
    location: 'Kanta, Kaduna',
    city: 'Kaduna',
    state: 'Kaduna',
    region: 'North',
    status: 'Units for sale',
    summary: 'Fully detached and terrace duplexes at the Kanta site in Kaduna.',
    description:
      'NAWL/G Smart Residence Kanta is one of two NAWL/G Smart Residence estates in Kaduna (with Alkali). It is designed to accommodate 4-bedroom fully detached duplexes and 4-bedroom terrace duplexes. Houses are sold at semi-finished level, with all external finishes and external doors in place.',
    pricing: '4-bed detached ₦180M · 4-bed terrace ₦150M',
    units: ['4-bedroom fully detached duplex', '4-bedroom terrace duplex'],
    priceLists: [
      { title: 'House prices', rows: [['4-bedroom fully detached duplex', '₦180,000,000'], ['4-bedroom terrace duplex', '₦150,000,000']] },
    ],
    formFees: 'Members of the Armed Forces ₦70,000 · General public ₦100,000',
    amenities: ['Roads', 'Power', 'Security'],
    forms: [],
  },
  {
    slug: 'onitsha',
    name: 'NAWL/G Smart Estate, Onitsha',
    location: 'Onitsha, Anambra',
    city: 'Onitsha',
    state: 'Anambra',
    region: 'South East',
    status: 'Under construction',
    summary: 'Duplexes rising on a laid-out estate with graded roads in the commercial city of Onitsha.',
    description:
      'The NAWL/G Smart Estate in Onitsha brings home ownership for personnel and the general public to Anambra State. The estate is laid out with graded roads and demarcated plots, and the first blocks of two-storey duplexes are already roofed. Contact the estates desk for available units and prices.',
    pricing: 'Details on request',
    amenities: ['Graded roads', 'Demarcated plots'],
    forms: [],
    video: { src: '/video/onitsha-site.mp4', poster: '/images/estates/onitsha/01-site-aerial-view-of-houses.jpg', title: 'Drone tour of the NAWL/G Smart Estate, Onitsha' },
  },
  {
    slug: 'gombe',
    name: 'NAWL/G Estate, Gombe',
    location: 'Gombe',
    city: 'Gombe',
    state: 'Gombe',
    region: 'North',
    status: 'Plots available',
    summary: 'Serviced residential plots in Gombe.',
    description:
      'A NAWL/G serviced plot scheme in Gombe, giving personnel and the general public an affordable route to building their own home in the North East.',
    pricing: 'Plots from ₦3.5M',
    units: ['Serviced residential plot'],
    amenities: ['Roads'],
    forms: [
      { label: 'Gombe application form', file: '/forms/nawlg-form-gombe-general-public.pdf', audience: 'General Public', fee: '₦70,000' },
    ],
  },
  {
    slug: 'abuja-scheme-1',
    name: 'NAWL/G Estate Scheme I',
    location: 'Airport Road, Abuja',
    city: 'Abuja',
    state: 'FCT',
    region: 'Abuja',
    status: 'Pioneer scheme',
    summary: 'The pioneer mass housing scheme on the Airport Road corridor.',
    description:
      'The pioneer mass housing and residential allocation scheme along the Airport Road corridor, Abuja: a gated, completed estate of detached family homes.',
    pricing: 'Residential allocations',
    amenities: ['Roads', 'Power', 'Water'],
    forms: [],
  },
  {
    slug: 'abuja-scheme-2',
    name: 'NAWL/G Estate Scheme II',
    location: 'Idu, Abuja',
    city: 'Abuja',
    state: 'FCT',
    region: 'Abuja',
    status: 'Residential development',
    summary: 'Modern housing units in Idu, Abuja.',
    description:
      'A strategically located, gated residential development in Idu, Abuja, featuring modern housing units and infrastructure.',
    pricing: 'Modern housing units',
    amenities: ['Roads', 'Power', 'Water'],
    forms: [],
  },
  {
    slug: 'abuja-scheme-3',
    name: 'NAWL/G Housing Estate Scheme III',
    location: 'Karsana North, Gwarinpa, Abuja',
    city: 'Abuja',
    state: 'FCT',
    region: 'Abuja',
    status: 'Plots available',
    summary: 'Prime plots for 4- and 5-bedroom duplexes near Aso Housing Estate.',
    description:
      'Prime plots in Karsana North, Gwarinpa, near Aso Housing Estate, designed for 4- and 5-bedroom duplexes with BQ.',
    pricing: '500 · 750 · 1,000 sqm plots',
    units: ['500 sqm plot', '750 sqm plot', '1,000 sqm plot'],
    amenities: ['Roads', 'Power'],
    forms: [],
  },
];

/** Priority estates first (in the order NAWL/G asked for), then the rest. */
export const sortedEstates = [...estates].sort(
  (a, b) => (a.priority ?? 99) - (b.priority ?? 99),
);

const IMG_EXT = /\.(jpe?g|png|webp|avif)$/i;

/**
 * Photos for an estate are read from public/images/estates/<slug>/ at build time,
 * so adding a photo is just dropping a file into that folder. Files sort by name,
 * so prefix them 01-, 02- … to control the order (the first is the cover).
 */
export interface EstateImage {
  src: string;
  thumb: string;
  /** Site/construction photo (file name contains "site-") rather than a render or completed home. */
  site: boolean;
  caption: string;
}

export function estateImages(slug: string): EstateImage[] {
  const dir = path.join(process.cwd(), 'public', 'images', 'estates', slug);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => IMG_EXT.test(f))
    .sort()
    .map((f) => {
      const hasThumb = fs.existsSync(path.join(dir, 'thumb', f));
      const words = f.replace(IMG_EXT, '').replace(/^\d+-/, '').replace(/^site-/, '').replace(/-/g, ' ');
      return {
        src: `/images/estates/${slug}/${f}`,
        thumb: hasThumb ? `/images/estates/${slug}/thumb/${f}` : `/images/estates/${slug}/${f}`,
        site: /(^|-)site-/.test(f),
        caption: words.charAt(0).toUpperCase() + words.slice(1),
      };
    });
}

export const unitTypes = ['Detached duplex', 'Semi-detached duplex', 'Terrace', 'Flats', 'Plots'] as const;

/** Broad unit types an estate offers, for the listing filter. */
export function estateTypes(e: Estate): string[] {
  const text = [...(e.units ?? []), e.summary, e.pricing ?? ''].join(' ').toLowerCase();
  const out: string[] = [];
  if (/fully detached|detached duplex|triplex/.test(text.replace(/semi-detached/g, ''))) out.push('Detached duplex');
  if (/semi-detached/.test(text)) out.push('Semi-detached duplex');
  if (/terrace/.test(text)) out.push('Terrace');
  if (/flat|apartment/.test(text)) out.push('Flats');
  if (/plot/.test(text)) out.push('Plots');
  return out;
}

/** Bedroom counts an estate offers (from its unit names), for the listing filter. */
export function estateBeds(e: Estate): number[] {
  const text = (e.units ?? []).join(' ') + ' ' + e.summary;
  return [...new Set([...text.matchAll(/(\d)[- ]?(?:bed|bedroom)/gi)].map((m) => +m[1]))].sort();
}

/** Lowest listed price in millions of naira (houses or plots), or null when prices are on request. */
export function estateMinPrice(e: Estate): number | null {
  const nums: number[] = [];
  for (const pl of e.priceLists ?? []) for (const [, v] of pl.rows) nums.push(+v.replace(/[^\d]/g, '') / 1e6);
  for (const m of (e.pricing ?? '').matchAll(/₦([\d.]+)\s?M/g)) nums.push(+m[1]);
  const n = nums.filter((x) => x > 0);
  return n.length ? Math.min(...n) : null;
}

export function formExists(file: string): boolean {
  return fs.existsSync(path.join(process.cwd(), 'public', file));
}

export const regions: Region[] = ['Abuja', 'Lagos', 'South West', 'South East', 'South South', 'North'];
