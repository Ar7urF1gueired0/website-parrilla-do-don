// Link preview image (WhatsApp, Instagram, Facebook...): 1200×630, hero photo darkened + logo in the middle.
// Usage: node scripts/make-og-image.mjs   (re-run when the hero photo or the logo changes)
import sharp from 'sharp';

const W = 1200;
const H = 630;
const out = 'public/images/og.jpg';

const photo = await sharp('public/images/hero/hero-desktop.webp').resize(W, H, { fit: 'cover', position: 'centre' }).toBuffer();
const shade = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs><radialGradient id="g" cx="50%" cy="50%" r="70%">
      <stop offset="0%" stop-color="#0e0b08" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#0e0b08" stop-opacity="0.85"/>
    </radialGradient></defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
  </svg>`,
);
const logo = await sharp('public/images/logo.png').resize({ width: 720 }).toBuffer({ resolveWithObject: true });

await sharp(photo)
  .composite([
    { input: shade },
    { input: logo.data, left: Math.round((W - logo.info.width) / 2), top: Math.round((H - logo.info.height) / 2) },
  ])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(out);

console.log('wrote', out);
