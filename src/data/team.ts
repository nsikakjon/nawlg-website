export interface Person {
  name: string;
  role: string;
  short: string;
  photo?: string; // path under /public
  // Headshots are pre-cropped by scripts/headshots.mjs so that every face has the same
  // eye line and eye-to-chin height inside a 4:5 frame.
}

export const patron: Person & { quote: string } = {
  name: 'Lieutenant General Waidi Shaibu',
  role: 'Chief of Army Staff, Patron NAWL/G',
  short: 'Patron',
  photo: '/images/team/coas-shaibu.jpg',
  quote:
    'To have a professional Nigerian Army ready to accomplish assigned missions within a joint environment in defence of Nigeria.',
};

export const management: Person[] = [
  {
    name: 'Maj Gen Ahmed Ibrahim Taiwo (Rtd)',
    role: 'Group Managing Director',
    short: 'GMD',
    photo: '/images/team/gmd-taiwo.jpg',
  },
  {
    name: 'Maj Gen Ibrahim Khalil Muazu',
    role: 'Executive Director, Operations',
    short: 'ED Ops',
  },
  {
    name: 'Col Chijioke Whally Uzuegbu',
    role: 'Executive Director, Finance',
    short: 'ED Finance',
  },
  {
    name: 'Capt Michael Etako Oko',
    role: 'Company Secretary',
    short: 'Co. Sec.',
    photo: '/images/team/company-secretary.jpg',
  },
];
