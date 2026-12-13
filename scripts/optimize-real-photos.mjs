// Turns the restaurant's real photos (criativos/fotos-reais/, gitignored, ~7 MB each) into light .webp files.
//
//   node scripts/optimize-real-photos.mjs
//
// Each entry maps an original to the file the site uses. Add entries as more photos go on the site;
// re-run after replacing any original (outputs are overwritten). Never upscales.
import { mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const input = 'criativos/fotos-reais';
const out = 'public/images';

const photos = [
  // Unit pages + homepage unit cards
  { src: 'leopoldina/foto_fachada.jpg', dest: 'units/leopoldina-fachada.webp', width: 1200 },
  { src: 'leopoldina/foto_inside_1.jpg', dest: 'units/leopoldina-salao-1.webp', width: 1200 },
  { src: 'leopoldina/foto_inside_2.jpg', dest: 'units/leopoldina-salao-2.webp', width: 1200 },
  { src: 'continental/foto_fachada.jpg', dest: 'units/continental-fachada.webp', width: 1200 },
  { src: 'continental/foto_inside_1.jpg', dest: 'units/continental-salao-1.webp', width: 1200 },
  { src: 'continental/foto_inside_2.jpg', dest: 'units/continental-salao-2.webp', width: 1200 },
  // Homepage Eventos (desktop only)
  { src: 'assets/casa_cheia.jpg', dest: 'home/eventos-casa-cheia.webp', width: 1600 },
  // Homepage Menu background texture, black and white (user, 2026-12-13: texture only, without the photo's colours).
  // Test: brasa_2 now, brasa_1 next.
  { src: 'assets/brasa_1.jpg', dest: 'home/textura-brasa-1.webp', width: 1600, grayscale: true },
  { src: 'assets/brasa_2.jpg', dest: 'home/textura-brasa-2.webp', width: 1600, grayscale: true },
];

for (const { src, dest, width, grayscale = false } of photos) {
  const target = join(out, dest);
  await mkdir(dirname(target), { recursive: true });
  const info = await sharp(join(input, src))
    .rotate() // respect camera orientation
    .resize({ width, withoutEnlargement: true })
    .grayscale(grayscale)
    .webp({ quality: 78 })
    .toFile(target);
  console.log(`${target}  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`);
}
