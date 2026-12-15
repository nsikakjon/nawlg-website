export const site = {
  name: 'NAWL/G',
  legalName: 'Nigerian Army Welfare Limited by Guarantee',
  tagline: 'Army Cares',
  description:
    'NAWL/G is the commercial welfare arm of the Nigerian Army, delivering housing estates, pharmaceuticals, printing, LPG and hospitality for serving personnel, veterans and the public across Nigeria.',
  address: 'No. 4 Aguata Close/Zaria Street, Garki 2, Abuja, FCT',
  phones: ['+234 803 649 4967', '+234 705 210 2673', '+234 806 648 7100', '+234 903 895 8579'],
  /** Estate sales lines printed on the 2026 estate banners. */
  salesLines: ['+234 701 687 7888', '+234 813 565 6565', '+234 806 803 8429', '+234 706 293 9648'],
  emails: ['info@nawlg.army.mil.ng', 'deskofficernawlg@gmail.com'],
  subscriptionEmail: 'info@nawlg.army.mil.ng',
  instagram: 'https://www.instagram.com/nawl.g',
};

export const tel = (p: string) => 'tel:' + p.replace(/[^+\d]/g, '');
