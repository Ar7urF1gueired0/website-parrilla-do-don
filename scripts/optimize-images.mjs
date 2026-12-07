// Turns the original photos into light .webp files for the site.
//
//   node scripts/optimize-images.mjs [input folder]      (default: criativos/gerados)
//
// The file name decides where each photo goes and how wide it gets:
//   hero-desktop.*, hero-mobile.*  -> public/images/hero/
//   <slug>-fachada.*               -> public/images/units/
//   home-*                         -> public/images/home/ (homepage section photos)
//   anything else (steak ids)      -> public/images/steaks/
// Re-run it whenever a photo is replaced; outputs are overwritten.
import { readdir, mkdir } from 'node:fs/promises';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const input = process.argv[2] ?? 'criativos/gerados';
const out = 'public/images';

// Max width in pixels (about 2x the largest size shown, for sharp phone screens). Never upscales.
const rules = [
  { test: (n) => n === 'hero-desktop', dir: 'hero', width: 2400 },
  { test: (n) => n === 'hero-mobile', dir: 'hero', width: 1200 },
  { test: (n) => n.endsWith('-fachada'), dir: 'units', width: 1200 },
  { test: (n) => n.startsWith('home-'), dir: 'home', width: 1600 },
  { test: () => true, dir: 'steaks', width: 840 },
];

const files = (await readdir(input)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
for (const file of files) {
  const name = parse(file).name;
  const rule = rules.find((r) => r.test(name));
  await mkdir(join(out, rule.dir), { recursive: true });
  const dest = join(out, rule.dir, `${name}.webp`);
  const info = await sharp(join(input, file))
    .rotate() // respect phone photo orientation
    .resize({ width: rule.width, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(dest);
  console.log(`${dest}  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`);
}
