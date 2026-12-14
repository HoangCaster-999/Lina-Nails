// bilder-original/**/*.jpg|png  →  public/images/**/<name>.webp (max. 1600 px) + -1200.webp + -800.webp
// Der QR-Code wird verlustfrei (pixelgleich) übernommen. Schreibt außerdem die Bildmaße nach src/data/image-sizes.json.
import { readdir, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const IN = 'bilder-original', OUT = 'public/images', sizes = {};
const LARGE = { 'decorative/heller-satin': 2000, 'beauty/chrome-auf-satin': 2200 };
const QUALITY = { 'gallery/handdesign-gold': 60, 'gallery/ombre-blueten': 62, 'hero/perlmutt-goldperlen': 74, 'beauty/pastell-portrait': 72 };
// Leichte Aufhellung, damit alle Fotos zum hellen Auftritt passen: [Helligkeit, Sättigung]
const TONE = { 'beauty/nude-goldperlen': [1.08, 1.05], 'hero/perlmutt-goldperlen': [1.1, 1.08], 'beauty/chrome-auf-satin': [1.32, 1.05], 'gallery/french-rose': [1.1, 1.08], 'services/pflege-nude': [1.06, 1], 'gallery/french-gaensebluemchen': [1.06, 1.1] };

for (const entry of await readdir(IN, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !/\.(jpe?g|png|webp)$/i.test(entry.name)) continue;
  const file = path.join(entry.parentPath, entry.name);
  const key = path.relative(IN, file).replace(/\\/g, '/').replace(/\.\w+$/, '');
  const dest = path.join(OUT, key);
  await mkdir(path.dirname(dest), { recursive: true });
  if (key.startsWith('branding/')) { await sharp(file).webp({ lossless: true }).toFile(dest + '.webp'); continue; }
  const [brightness, saturation] = TONE[key] ?? [1, 1];
  const open = () => sharp(file).rotate().modulate({ brightness, saturation });
  const big = await open().resize({ width: LARGE[key] ?? 1600, withoutEnlargement: true }).webp({ quality: QUALITY[key] ?? 80 }).toFile(dest + '.webp');
  await open().resize({ width: 800, withoutEnlargement: true }).webp({ quality: QUALITY[key] ?? 76 }).toFile(dest + '-800.webp');
  if (big.width > 1200) await open().resize({ width: 1200 }).webp({ quality: QUALITY[key] ?? 76 }).toFile(dest + '-1200.webp');
  sizes[key] = [big.width, big.height];
  console.log(key, big.width + '×' + big.height, Math.round(big.size / 1024) + ' kB');
}
// Kundenlogo: rundes Emblem freigestellt (schwarze Ecken des Originals transparent)
const D = 1053;
const circle = Buffer.from(`<svg width="${D}" height="${D}"><circle cx="${D / 2}" cy="${D / 2}" r="${D / 2 - 1}"/></svg>`);
const emblem = await sharp('kundenmaterial/logo-original.jpg').extract({ left: 6, top: 4, width: D, height: D }).composite([{ input: circle, blend: 'dest-in' }]).png().toBuffer();
for (const w of [180, 800]) await sharp(emblem).resize(w).webp({ quality: 88 }).toFile(`${OUT}/branding/logo-${w}.webp`);
await writeFile('src/data/image-sizes.json', JSON.stringify(sizes, null, 2) + '\n');
