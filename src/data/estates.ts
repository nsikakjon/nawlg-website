import fs from 'node:fs';
import path from 'node:path';

export type Region = 'Abuja' | 'Lagos' | 'South West' | 'South East' | 'South South' | 'North & Regional';

export interface EstateForm {
  label: string;
  file: string; // path under /public
  audience?: string;
  fee?: string;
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
  amenities: string[];
  forms: EstateForm[];
  /** Lower numbers are pinned to the top of every listing. */
  priority?: number;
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
    name: 'NAWL/G Enugu Phase 1',
    location: 'Nze Street, Independence Layout, Enugu',
    city: 'Enugu',
    state: 'Enugu',
    region: 'South East',
    status: 'Units for sale',
    summary: 'Luxury duplexes and apartments on Nze Street, Independence Layout.',
    description:
      'A modern smart-city development on Nze Street in Enugu’s prestigious Independence Layout, featuring luxury duplexes and apartments with residential blocks under construction.',
    pricing: 'Duplexes ₦170M – ₦200M · Apartments ₦110M',
    units: ['Luxury duplexes', 'Apartments'],
    amenities: ['Roads', 'Power', 'Water', 'Gated security'],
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
    name: 'NAWL/G Housing Estate, Ojo',
    location: 'Ojo, Lagos',
    city: 'Lagos',
    state: 'Lagos',
    region: 'Lagos',
    status: 'Infrastructure works ongoing',
    summary: 'Modern duplexes and flats in an ongoing Lagos development.',
    description:
      'An ongoing residential development in Ojo, Lagos, offering modern duplexes and flats, with active engineering and infrastructure works on site.',
    pricing: 'Duplexes & flats · ₦80M – ₦180M',
    units: ['Duplexes', 'Flats'],
    amenities: ['Roads', 'Power'],
    forms: [
      {
        label: 'Ojo application form',
        file: '/forms/nawlg-form-ojo-armed-forces.pdf',
        audience: 'Members of the Armed Forces',
        fee: '₦70,000',
      },
    ],
    priority: 4,
  },
  {
    slug: 'owerri-smartcity',
    name: 'NAWL/G SmartCity, Owerri',
    location: 'Obinze/Mgbirichi, Owerri',
    city: 'Owerri',
    state: 'Imo',
    region: 'South East',
    status: 'Plot sales open',
    summary: 'Serviced plots along the Owerri–Port Harcourt Road.',
    description:
      'A proposed smart city along the Owerri–Port Harcourt Road at Obinze/Mgbirichi for military and civilian subscribers. Serviced residential plots are now open for allocation.',
    pricing: 'Serviced residential plots',
    amenities: ['Roads', 'Power'],
    forms: [
      {
        label: 'Owerri application form',
        file: '/forms/nawlg-form-owerri-general-public.pdf',
        audience: 'General Public',
        fee: '₦100,000',
      },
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
      'A strategic South-South residential development in the Port Harcourt GRA, offering contemporary duplexes for serving and retired personnel and civilian investors. Structural works and sand filling are ongoing on site.',
    pricing: 'Residential housing · details on request',
    amenities: ['Roads', 'Water'],
    forms: [],
    priority: 6,
  },
  {
    slug: 'regional-estates',
    name: 'NAWL/G Regional Estates',
    location: 'Onitsha · Abakaliki · Kano · Gombe',
    city: 'Kano',
    state: 'Kano',
    region: 'North & Regional',
    status: 'Excavation underway in Kano',
    summary: 'Regional mass housing and serviced plot schemes.',
    description:
      'Regional mass housing and serviced plot schemes across Onitsha, Abakaliki, Kano and Gombe, with excavation works underway in Kano.',
    pricing: 'Gombe plots from ₦3.5M',
    amenities: ['Roads'],
    forms: [
      {
        label: 'Abakaliki application form',
        file: '/forms/nawlg-form-abakaliki-armed-forces.pdf',
        audience: 'Members of the Armed Forces',
        fee: '₦70,000',
      },
      {
        label: 'Gombe application form',
        file: '/forms/nawlg-form-gombe-general-public.pdf',
        audience: 'General Public',
        fee: '₦70,000',
      },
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
      'The pioneer mass housing and residential allocation scheme along the Airport Road corridor, Abuja.',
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
      'A strategically located residential development in Idu, Abuja, featuring modern housing units and infrastructure.',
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

export function formExists(file: string): boolean {
  return fs.existsSync(path.join(process.cwd(), 'public', file));
}

export const regions: Region[] = ['Abuja', 'Lagos', 'South West', 'South East', 'South South', 'North & Regional'];
