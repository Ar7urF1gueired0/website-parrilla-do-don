// "PD" mark (header logo) and favicons, from the logo's own letters.
// Source: criativos/extraido/letter-p.png / letter-d.png (cut out of the printed menu cover by
// criativos/extraido/crop.mjs; gitignored). In the logo the P (first letter of PARRILLA) is taller
// than the D (of DON) but both have the same width and stroke. So the D is NOT scaled up: only its
// straight middle part is stretched to the P's height, keeping width, stroke and the top/bottom curves.
// Run: node scripts/make-pd-mark.mjs
import sharp from 'sharp';

const trimmed = async (file) =>
  sharp(await sharp(file).trim({ threshold: 1 }).png().toBuffer()).raw().toBuffer({ resolveWithObject: true });

const p = await trimmed('criativos/extraido/letter-p.png');
const d = await trimmed('criativos/extraido/letter-d.png');
const H = p.info.height;

// Stretch the D's middle 40% (between its top and bottom curves) so the D gets the P's height.
async function stretchD() {
  const { data, info } = d;
  const top = Math.round(info.height * 0.3);
  const bottom = Math.round(info.height * 0.7);
  const raw = { raw: { width: info.width, height: info.height, channels: info.channels } };
  const part = (y, h) => sharp(data, raw).extract({ left: 0, top: y, width: info.width, height: h }).png().toBuffer();
  const midH = H - top - (info.height - bottom);
  const mid = await sharp(await part(top, bottom - top)).resize({ width: info.width, height: midH, fit: 'fill' }).png().toBuffer();
  return sharp({ create: { width: info.width, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([
      { input: await part(0, top), left: 0, top: 0 },
      { input: mid, left: 0, top },
      { input: await part(bottom, info.height - bottom), left: 0, top: top + midH },
    ])
    .png()
    .toBuffer();
}

const pPng = await sharp(p.data, { raw: { width: p.info.width, height: H, channels: p.info.channels } }).png().toBuffer();
const dPng = await stretchD();
const gap = Math.round(H * 0.06);
const width = p.info.width + gap + d.info.width;
const mark = await sharp({ create: { width, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([
    { input: pPng, left: 0, top: 0 },
    { input: dPng, left: p.info.width + gap, top: 0 },
  ])
  .png()
  .toBuffer();

// Header mark (transparent).
await sharp(mark).webp({ quality: 90, alphaQuality: 100 }).toFile('public/images/logo-pd.webp');
const meta = await sharp(mark).metadata();
console.log('logo-pd', meta.width, meta.height);

// Favicons: the same mark, cream on the dark brand colour, rounded square.
async function favicon(size, out, radius) {
  const pad = Math.round(size * 0.16);
  const m = await sharp(mark).resize({ height: size - pad * 2 }).png().toBuffer({ resolveWithObject: true });
  const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="100%" height="100%" rx="${radius}" fill="#0e0b08"/></svg>`);
  await sharp(bg)
    .composite([{ input: m.data, left: Math.round((size - m.info.width) / 2), top: pad }])
    .png({ compressionLevel: 9 })
    .toFile(out);
}
await favicon(32, 'public/favicon-32.png', 6);
await favicon(192, 'public/icon-192.png', 36);
await favicon(180, 'public/apple-touch-icon.png', 0); // iOS rounds it itself
