import sharp from 'sharp';
const [srcDir, outDir] = process.argv.slice(2);
// Every portrait is scaled so eye-to-chin distance is identical and the eyes sit on the same line.
const OW=640, OH=800, EYE_CHIN=0.24*OH, EYE_Y=0.38*OH;
const people = [
  { f:'Captain Michael Etako Oko. Company Secretary NAWLG.jpeg', out:'company-secretary.jpg', eye:417, chin:763, cx:648 },
  { f:'GMD.jpeg', out:'gmd-taiwo.jpg', eye:327, chin:517, cx:462, inner:{left:84,top:94,width:752,height:886} },
  { f:'coas-shaibu.jpg', out:'coas-shaibu.jpg', eye:169, chin:256, cx:252, inner:{left:52,top:60,width:412,height:496} },
];
for (const p of people) {
  let base = sharp(`${srcDir}/${p.f}`).rotate();
  let ox = 0, oy = 0;
  if (p.inner) { base = base.extract(p.inner); ox = p.inner.left; oy = p.inner.top; }
  const buf = await base.toBuffer(); const { width, height } = await sharp(buf).metadata();
  const s = EYE_CHIN / (p.chin - p.eye);
  const w = Math.round(width * s), h = Math.round(height * s);
  const left = Math.round((p.cx - ox) * s - OW / 2), top = Math.round((p.eye - oy) * s - EYE_Y);
  const resized = await sharp(buf).resize(w, h, { kernel: 'lanczos3' }).toBuffer();
  const padL = Math.max(0, -left), padT = Math.max(0, -top), padR = Math.max(0, left + OW - w), padB = Math.max(0, top + OH - h);
  const padded = await sharp(resized).extend({ left: padL, top: padT, right: padR, bottom: padB, extendWith: 'copy' }).toBuffer();
  await sharp(padded).extract({ left: left + padL, top: top + padT, width: OW, height: OH })
    .jpeg({ quality: 82, mozjpeg: true }).toFile(`${outDir}/${p.out}`);
  console.log(p.out, { s: s.toFixed(2), padL, padT, padR, padB });
}
