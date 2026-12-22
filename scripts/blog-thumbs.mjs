// Makes the small 3:2 pictures used on the blog page from the full-width
// illustrations in public/img/. Labels and their pointers are removed and the drawing is cropped
// to its subject, so it still reads at thumbnail size.
//
// New post: add a line below (post slug, source drawing, crop as x, y, width;
// height is always two thirds of the width), then run
//   node scripts/blog-thumbs.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const CROPS = {
  'accident-i5-stockton': ['blog/accident-i5-scene', 300, 150, 480],
  'are-tow-yards-open-on-weekends': ['services/tow-yard-transfer', 360, 150, 480],
  'car-overheating-highway-99': ['blog/overheating-99', 330, 150, 480],
  'car-stuck-in-mud-stockton': ['services/winch-out', 200, 90, 540],
  'car-towed-stockton': ['blog/tow-yard', 350, 110, 480],
  'car-wont-start-stockton': ['blog/wont-start-driveway', 360, 150, 480],
  'dually-1-ton-truck-towing': ['services/heavy-duty-towing', 240, 0, 720],
  'flat-tire-stockton-change-or-call': ['blog/flat-tire-shoulder', 480, 130, 480],
  'locked-keys-in-car-stockton': ['services/lockout-service', 240, 0, 720],
  'out-of-gas-stockton-what-to-do': ['services/fuel-delivery', 620, 150, 480],
  'tesla-ev-towing-stockton': ['blog/ev-flatbed', 260, 150, 480],
  'tow-cost-stockton': ['services/flatbed-towing', 255, 150, 480],
  'tule-fog-breakdown': ['blog/tule-fog-shoulder', 680, 160, 480]
};

const IMG = new URL('../public/img/', import.meta.url);
mkdirSync(new URL('blog/thumbs/', IMG), { recursive: true });
for (const [slug, [src, x, y, w]] of Object.entries(CROPS)) {
  const svg = readFileSync(new URL(`${src}.svg`, IMG), 'utf8')
    // Labels go; a lone mark such as the "?" over a dead car stays.
    .replace(/<text\b[^>]*>([\s\S]*?)<\/text>/g, (t, inner) => (inner.trim().length === 1 ? t : ''))
    // Label pointers: a small dot plus a thin straight line.
    .replace(/<circle [^>]*r="5" fill="#ff6b2c"\/>\s*<path d="M[\d.]+ [\d.]+ L[\d.]+ [\d.]+" stroke="#ff6b2c" stroke-width="2" fill="none"\/>/g, '')
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<svg\b[^>]*>/, `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${x} ${y} ${w} ${(w * 2) / 3}" width="720" height="480">`);
  writeFileSync(new URL(`blog/thumbs/${slug}.svg`, IMG), svg);
}
console.log(`Wrote ${Object.keys(CROPS).length} blog thumbnails.`);
