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
  'ojo-lagos': [
    ['NAWL OJO/Renders/NAWL OJO 5 BEDROOM DUPLEX CAM 01 B.jpg', '5-bed-detached-duplex'],
    ['NAWL OJO/Renders/NAWL OJO_1 - Photo.jpg', 'aerial'],
    ['NAWL OJO/Renders/NAWL OJO 4 BD DUPLEX CAM 01 B.jpg', '4-bed-detached-duplex'],
    ['NAWL OJO/Renders/NAWL OJO SEMIDETACHED CAM 001.jpg', '4-bed-semi-detached'],
    ['NAWL OJO/Renders/NAWL OJO TERRACE CAM 001.jpg', '4-bed-terrace'],
    ['NAWL OJO/Renders/NAWL OJO 3 BD BOF CAM 01 B.jpg', '3-bed-block-of-flats'],
    ['NAWL OJO/Renders/NAWL OJO 5 BEDROOM DUPLEX CAM 02 B.jpg', '5-bed-duplex-side'],
    ['NAWL OJO/Renders/NAWL OJO 5 BEDROOM DUPLEX CAM 03 B.jpg', '5-bed-duplex-corner'],
    ['NAWL OJO/Renders/NAWL OJO 4 BD DUPLEX CAM 02 B.jpg', '4-bed-duplex-street'],
    ['NAWL OJO/Renders/NAWL OJO SEMIDETACHED CAM 002.jpg', 'semi-detached-front'],
    ['NAWL OJO/Renders/NAWL OJO TERRACE CAM 002.jpg', 'terrace-street'],
    ['NAWL OJO/Renders/NAWL OJO 3 BD BOF CAM 02 B.jpg', 'block-of-flats-street'],
    ['NAWL OJO/Renders/NAWL OJO 3 BD BOF CAM 03 B.jpg', 'block-of-flats-front'],
    ['background_ojo.jpg', 'aerial-masterplan'],
  ],
  'owerri-smartcity': [
    ['NAWL OWERRI/Renders/5-BED DUPLEX WITH CHALET/CAM 001.jpg', '5-bed-duplex-with-chalet'],
    ['NAWL OWERRI/Renders/2-BED BLOCK OF FLAT/AERIAL VIEW 001.jpg', 'aerial'],
    ['NAWL OWERRI/Renders/5-BED TRIPLEX/CAM 01.jpg', '5-bed-triplex'],
    ['NAWL OWERRI/Renders/5-BED DUPLEX G+1/NAWL OWERRI DUPLEX CAM B.jpg', '5-bed-detached-duplex'],
    ['NAWL OWERRI/Renders/4 BEDROOM SEMIDETACHED/NAWL OWERRI SEMIDETACHED DUPLEX CAM 03.jpg', '4-bed-semi-detached'],
    ['NAWL OWERRI/Renders/4-BED TERRACE/CAM 001.jpg', '4-bed-terrace'],
    ['NAWL OWERRI/Renders/4 BEDROOM G+1/4 BEDROOM G+1 A.jpg', '4-bed-detached-duplex'],
    ['NAWL OWERRI/Renders/3-DED BLOCK OF FLAT/BLOCK OF FLAT A.jpg', '3-bed-block-of-flats'],
    ['NAWL OWERRI/Renders/2-BED BLOCK OF FLAT/CAM 001.jpg', '2-bed-block-of-flats'],
    ['NAWL OWERRI/Renders/5-BED TRIPLEX/AERIAL 01.jpg', 'triplex-aerial'],
    ['NAWL OWERRI/Renders/5-BED DUPLEX G+1/NAWL OWERRI DUPLEX CAM C.jpg', 'duplex-corner'],
    ['NAWL OWERRI/Renders/4 BEDROOM G+1/4 BEDROOM G+2 B.jpg', '4-bed-duplex-evening'],
    ['NAWL OWERRI/Renders/4 BEDROOM SEMIDETACHED/NAWL OWERRI SEMIDETACHED DUPLEX CAM 01.jpg', 'semi-detached-street'],
    ['NAWL OWERRI/Renders/4-BED TERRACE/AERIAL 001.jpg', 'terrace-aerial'],
    ['NAWL OWERRI/Renders/5-BED DUPLEX WITH CHALET/CAM 02.jpg', 'chalet-front'],
    ['NAWL OWERRI/Renders/5-BED TRIPLEX/STR VIEW 01.jpg', 'triplex-street'],
    ['NAWL OWERRI/Renders/3-DED BLOCK OF FLAT/BLOCK OF FLAT C.jpg', 'block-of-flats-street'],
    ['NAWL OWERRI/Renders/2-BED BLOCK OF FLAT/STR VIEW 02.jpg', 'flats-street'],
    ['NAWL OWERRI/Renders/5-BED DUPLEX WITH CHALET/AERIAL VIEW 01.jpg', 'chalet-aerial'],
    ['NAWL OWERRI/Drainages and building construction in Owerri.jpeg', 'site-drainage'],
  ],
  'abakaliki-ebonyi': [
    ['NAWL ABAKAKILI/NAWLG ABAKILIKI DETACHED CAM 008.jpg', '4-bed-detached-duplex'],
    ['NAWL ABAKAKILI/NAWLG ABAKILIKI SEMI DETACHED CAM 001.jpg', '4-bed-semi-detached'],
    ['NAWL ABAKAKILI/NAWLG ABAKILIKI TERRACE CAM 004.jpg', '4-bed-terrace'],
    ['NAWL ABAKAKILI/NAWLG ABAKILIKI BOF CAM 010.jpg', '3-bed-block-of-flats'],
    ['NAWL ABAKAKILI/NAWLG ABAKILIKI DETACHED CAM 009.jpg', 'detached-duplex-street'],
    ['NAWL ABAKAKILI/NAWLG ABAKILIKI SEMI DETACHED CAM 002.jpg', 'semi-detached-front'],
    ['NAWL ABAKAKILI/NAWLG ABAKILIKI SEMI DETACHED CAM  005.jpg', 'semi-detached-corner'],
    ['NAWL ABAKAKILI/NAWLG ABAKILIKI TERRACE CAM 006.jpg', 'terrace-street'],
    ['NAWL ABAKAKILI/NAWLG ABAKILIKI BOF CAM 011.jpg', 'block-of-flats-street'],
    ['NAWL ABAKAKILI/NAWLG ABAKILIKI BOF CAM 012.jpg', 'block-of-flats-front'],
  ],
  'kano-luxury-estate': [
    ['_from-banners/kano/k-002.jpg', '4-bed-detached-duplex'],
    ['_from-banners/kano/k-000.jpg', 'aerial'],
    ['_from-banners/kano/k-001.jpg', 'entrance-gate'],
    ['_from-banners/kano/k-003.jpg', '4-bed-terrace'],
    ['_from-banners/kano/k-004.jpg', '3-bed-block-of-flats'],
  ],
  'kaduna-smart-residence': [
    ['_from-banners/kaduna/k-001.jpg', 'kanta'],
    ['_from-banners/kaduna/k-000.jpg', 'alkali'],
  ],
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
const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null;
for (const [slug, list] of Object.entries(sets)) {
  if (ONLY && !ONLY.includes(slug)) continue;
  fs.rmSync(path.join(OUT, slug), { recursive: true, force: true });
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
