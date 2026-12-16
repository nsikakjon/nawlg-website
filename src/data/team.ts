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

export interface BoardSeat {
  role: string;
  title: string; // the appointment the seat belongs to
  name: string;
}

// Board of directors, as supplied by NAWL/G (Dec 2026). Seats are held by appointment.
export const board: BoardSeat[] = [
  { role: 'Chairman', title: 'Chief of Army Staff (COAS)', name: 'Lt Gen Waidi Shaibu' },
  { role: 'Member', title: 'Chief of Logistics (Army)', name: 'Maj Gen AA Adeyinka' },
  { role: 'Member', title: 'Chief of Administration (Army)', name: 'Maj Gen I Abdullahi' },
  { role: 'Member', title: 'Chief of Accounts and Budget (Army)', name: 'Maj Gen TT Siddick' },
  { role: 'Member', title: 'Director of Legal Services (Army)', name: 'Col SO Okebukola' },
  { role: 'Member', title: 'Group Managing Director, NAWL/G', name: management[0].name },
  { role: 'Member', title: 'Executive Director, Operations, NAWL/G', name: management[1].name },
  { role: 'Member', title: 'Executive Director, Finance, NAWL/G', name: management[2].name },
  { role: 'Secretary', title: 'Group Company Secretary', name: management[3].name },
];

export const marketing: Person[] = [
  { name: 'Theresa Enenuvwedia', role: 'Marketing', short: 'Marketing', photo: '/images/team/marketing-enenuvwedia.jpg' },
  { name: 'Judith Obinwa', role: 'Marketing', short: 'Marketing', photo: '/images/team/marketing-obinwa.jpg' },
];
