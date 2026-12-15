import sharp from 'sharp';
import fs from 'node:fs'; import path from 'node:path';
const [SRC, OUT] = process.argv.slice(2);
const E = 'NAWL Enugu phase 1, Nze street, independence layout';
const enC = (t) => `${E}/Construction/WhatsApp Image ${t}.jpeg`;
const phC = (t) => `NAWL PORT HARCOURT GRA/Construction/WhatsApp Image 2026-12-13 at ${t}.jpeg`;
const sets = {
  'agodi-ibadan': [
    ['NAWL AGODI, IBADAN/STREET VIEW.jpg', 'street-view'],
    ['NAWL AGODI, IBADAN/NEW DETACHED/2.1.jpg', 'detached-duplex'],
    ['NAWL AGODI, IBADAN/AREAL SHOT .jpg', 'aerial'],
    ['NAWL AGODI, IBADAN/BLOCK OF FLATS.jpg', 'block-of-flats'],
    ['NAWL AGODI, IBADAN/TERRACE.jpg', 'terrace'],
    ['NAWL AGODI, IBADAN/NEW DETACHED/1.1.jpg', 'detached-front'],
    ['NAWL AGODI, IBADAN/NEW DETACHED/3.1.jpg', 'detached-corner'],
    ['NAWL AGODI, IBADAN/NEW DETACHED/POST 4.jpg', 'detached-aerial'],
  ],
  'enugu-phase-1': [
    [`${E}/Renders/WhatsApp Image 2025-12-29 at 15.26.22 (3).jpeg`, 'apartments'],
    [`${E}/Renders/WhatsApp Image 2025-12-29 at 15.26.22 (4).jpeg`, 'apartment-block'],
    [`${E}/Renders/WhatsApp Image 2025-12-29 at 15.26.22 (7).jpeg`, 'masterplan'],
    [`${E}/Renders/WhatsApp Image 2025-12-29 at 15.26.22 (1).jpeg`, 'duplex'],
    [`${E}/Renders/WhatsApp Image 2025-12-29 at 15.26.22 (5).jpeg`, 'gate'],
    [`${E}/Renders/WhatsApp Image 2025-12-29 at 15.26.22 (6).jpeg`, 'terrace'],
    [`${E}/Renders/WhatsApp Image 2025-12-29 at 15.26.22 (2).jpeg`, 'duplex-side'],
    [`${E}/Renders/WhatsApp Image 2025-12-29 at 15.26.22.jpeg`, 'duplex-front'],
    [enC('2026-12-13 at 11.34.28'), 'site-estate-road'],
    [enC('2026-12-15 at 15.58.03'), 'site-apartment-block'],
    [enC('2026-12-13 at 11.34.36 (1)'), 'site-duplexes'],
    [enC('2026-12-15 at 15.58.02 (2)'), 'site-street'],
    [enC('2026-12-13 at 11.34.31'), 'site-roofing'],
    [enC('2026-12-13 at 11.34.32'), 'site-terraces'],
    [enC('2026-12-13 at 11.34.31 (2)'), 'site-aerial'],
    [enC('2026-12-15 at 15.58.03 (1)'), 'site-progress'],
    [enC('2026-12-13 at 11.34.28 (1)'), 'site-gatehouse'],
    [enC('2026-12-15 at 15.58.05 (2)'), 'site-scaffolding'],
    [`${E}/Ongoing NAPEX in Enugu.jpeg`, 'site-napex'],
    [enC('2026-12-15 at 15.58.02'), 'site-gate-install'],
  ],
  'yaba-lagos': [
    ['NAWL HOUSING ESTATE YABA/Completed/WhatsApp Image 2026-12-14 at 15.21.29.jpeg', 'completed-street'],
    ['NAWL HOUSING ESTATE YABA/Renders/GATE VIEW A.jpg', 'gate'],
    ['NAWL HOUSING ESTATE YABA/Renders/DUPLEX.jpg', 'duplex'],
    ['NAWL HOUSING ESTATE YABA/Completed/WhatsApp Image 2026-12-14 at 15.21.29 (1).jpeg', 'completed-homes'],
    ['NAWL HOUSING ESTATE YABA/Renders/AERIAL.jpg', 'aerial'],
    ['NAWL HOUSING ESTATE YABA/Renders/BLOCK OF FLAT 1.jpg', 'block-of-flats'],
    ['NAWL HOUSING ESTATE YABA/Completed/WhatsApp Image 2026-12-14 at 15.21.30.jpeg', 'completed-duplex'],
    ['NAWL HOUSING ESTATE YABA/Renders/STREET A.jpg', 'street'],
    ['NAWL HOUSING ESTATE YABA/Renders/TERRACE 1.jpg', 'terrace'],
    ['NAWL HOUSING ESTATE YABA/Completed/WhatsApp Image 2026-12-14 at 15.21.29 (2).jpeg', 'completed-front'],
    ['NAWL HOUSING ESTATE YABA/Renders/TERRACE 2.jpg', 'terraces'],
    ['NAWL HOUSING ESTATE YABA/Completed/WhatsApp Image 2026-12-14 at 15.21.29 (3).jpeg', 'commissioning'],
  ],
  'ojo-lagos': [['background_ojo.jpg', 'aerial']],
  'owerri-smartcity': [['NAWL OWERRI/Drainages and building construction in Owerri.jpeg', 'site-drainage']],
  'port-harcourt-gra': [
    ['NAWL PORT HARCOURT GRA/Renders/NAWL GRA BORI CAMP CAM 04.jpg', 'duplexes'],
    ['NAWL PORT HARCOURT GRA/Renders/NAWL GRA BORI CAMP CAM 01.jpg', 'street'],
    ['NAWL PORT HARCOURT GRA/Renders/NAWL GRA BORI CAMP CAM 02.jpg', 'aerial'],
    ['NAWL PORT HARCOURT GRA/Renders/NAWL GRA BORI CAMP CAM 03.jpg', 'facade'],
    ['NAWL PORT HARCOURT GRA/Renders/NAWL GRA BORI CAMP CAM 06.jpg', 'close-road'],
    ['NAWL PORT HARCOURT GRA/Renders/NAWL GRA BORI CAMP CAM 05.jpg', 'facade-detail'],
    ['NAWL PORT HARCOURT GRA/Renders/NAWL GRA BORI CAMP CAM 07.jpg', 'masterplan'],
    ['NAWL PORT HARCOURT GRA/Construction/WhatsApp Image 2026-12-14 at 13.15.53 (2).jpeg', 'site-aerial'],
    [phC('12.05.00 (1)'), 'site-blocks'],
    [phC('12.05.02'), 'site-progress'],
    [phC('12.05.04 (3)'), 'site-structures'],
    [phC('12.05.05 (2)'), 'site-frames'],
    [phC('12.04.59'), 'site-slab'],
    [phC('12.05.01 (1)'), 'site-roof-deck'],
    ['NAWL PORT HARCOURT GRA/Sand filling process in Portharcourt.jpeg', 'site-sand-filling'],
  ],
};
let total = 0;
for (const [slug, list] of Object.entries(sets)) {
  const dir = path.join(OUT, slug); fs.mkdirSync(path.join(dir, 'thumb'), { recursive: true });
  for (let i = 0; i < list.length; i++) {
    const [src, name] = list[i];
    const fn = `${String(i + 1).padStart(2, '0')}-${name}.jpg`;
    const inp = path.join(SRC, src);
    await sharp(inp).rotate().resize({ width: 1800, height: 1800, fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 74, mozjpeg: true, progressive: true }).toFile(path.join(dir, fn));
    await sharp(inp).rotate().resize({ width: 760, height: 760, fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 72, mozjpeg: true, progressive: true }).toFile(path.join(dir, 'thumb', fn));
    total++;
  }
}
console.log('done', total);
