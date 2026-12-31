// Crops and optimises portrait photos, and renders the Open Graph image.
// Run with: npm run images   (source photos live in /assets, outputs go to src/assets/images and public/)
import sharp from 'sharp';
import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const src = (f) => path.join(root, 'assets', f);
const out = (f) => path.join(root, 'src', 'assets', 'images', f);
const pub = (f) => path.join(root, 'public', f);

await mkdir(path.join(root, 'src', 'assets', 'images'), { recursive: true });

// Crop boxes are in original-pixel coordinates (photos are 1920x2560).
// They frame head and shoulders tightly so the advert text in the background is cut out.
const HERO_CROP = { left: 290, top: 600, width: 780, height: 780 };
const ABOUT_CROP = { left: 696, top: 545, width: 766, height: 957 };

async function variants(file, crop, sizes, name) {
  for (const [w, h] of sizes) {
    await sharp(src(file))
      .rotate()
      .extract(crop)
      .resize(w, h, { fit: 'cover' })
      .webp({ quality: 80 })
      .toFile(out(`${name}-${w}.webp`));
  }
}

await variants(
  'alvin-1.jpg',
  HERO_CROP,
  [
    [640, 640],
    [400, 400],
  ],
  'alvin-hero',
);
await variants(
  'alvin-2.jpg',
  ABOUT_CROP,
  [
    [720, 900],
    [400, 500],
  ],
  'alvin-about',
);

// Project screenshots: assets/projects/<slug>/<name>.(png|jpg) -> src/assets/images/projects/<slug>-<name>-<w>.webp
// Screenshots are only resized, never cropped, so nothing on screen is cut off.
const shotsDir = path.join(root, 'assets', 'projects');
const shotsOut = path.join(root, 'src', 'assets', 'images', 'projects');
await mkdir(shotsOut, { recursive: true });
const slugs = await readdir(shotsDir, { withFileTypes: true }).catch(() => []);
for (const dir of slugs.filter((d) => d.isDirectory())) {
  for (const file of await readdir(path.join(shotsDir, dir.name))) {
    if (!/\.(png|jpe?g)$/i.test(file)) continue;
    const base = `${dir.name}-${path.parse(file).name}`;
    for (const w of [480, 960]) {
      const info = await sharp(path.join(shotsDir, dir.name, file))
        .rotate()
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(path.join(shotsOut, `${base}-${w}.webp`));
      if (w === 960) console.log(`${base}: ${info.width}x${info.height}`);
    }
  }
}

// Open Graph image 1200x630: dark card, circular portrait, name and title.
const portrait = await sharp(src('alvin-1.jpg'))
  .rotate()
  .extract(HERO_CROP)
  .resize(380, 380)
  .composite([
    {
      input: Buffer.from(
        '<svg width="380" height="380"><circle cx="190" cy="190" r="190" fill="#fff"/></svg>',
      ),
      blend: 'dest-in',
    },
  ])
  .png()
  .toBuffer();

const ogSvg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#0B0B0C"/>
  <rect x="24" y="24" width="1152" height="582" rx="24" fill="#141416" stroke="#2A2A2E" stroke-width="2"/>
  <rect x="88" y="150" width="40" height="4" rx="2" fill="#F5B301"/>
  <text x="140" y="158" font-family="Consolas, monospace" font-size="20" letter-spacing="4" fill="#9A9AA0">PORTFOLIO</text>
  <text x="88" y="250" font-family="Segoe UI, Arial, sans-serif" font-size="72" font-weight="700" fill="#EDEDED">Ssenyonjo <tspan fill="#F5B301">Alvin</tspan></text>
  <text x="88" y="315" font-family="Segoe UI, Arial, sans-serif" font-size="34" fill="#EDEDED">Java Backend Software Engineer</text>
  <text x="88" y="375" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="#9A9AA0">Enterprise Systems · REST APIs · AI Integration (LLMs, RAG)</text>
  <text x="88" y="520" font-family="Consolas, monospace" font-size="22" fill="#9A9AA0">Wakiso, Uganda</text>
  <circle cx="930" cy="315" r="200" fill="none" stroke="#F5B301" stroke-width="4"/>
</svg>`;

await sharp(Buffer.from(ogSvg))
  .composite([{ input: portrait, left: 930 - 190, top: 315 - 190 }])
  .png({ compressionLevel: 9 })
  .toFile(pub('og-image.png'));

// Apple touch icon from the SVG favicon.
await sharp(pub('favicon.svg')).resize(180, 180).png().toFile(pub('apple-touch-icon.png'));

console.log('Images written.');
