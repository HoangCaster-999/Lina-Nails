// bilder-original/**/*.jpg|png  →  public/images/**/<name>.webp (max. 1600 px) + -1200.webp + -800.webp
// Der QR-Code wird verlustfrei (pixelgleich) übernommen. Schreibt außerdem die Bildmaße nach src/data/image-sizes.json.
import { readdir, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const IN = 'bilder-original', OUT = 'public/images', sizes = {};
const LARGE = { 'decorative/schwarzer-satin': 2000, 'beauty/glitzer-licht-schatten': 2200, 'hero/nude-manikuere-goldperlen': 1300 };

const QUALITY = { 'hero/nude-manikuere-goldperlen': 72, 'gallery/glitzer-gold': 70, 'gallery/handdesign-bordeaux': 70, 'beauty/portrait-mandelnaegel': 70 };

for (const entry of await readdir(IN, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !/\.(jpe?g|png|webp)$/i.test(entry.name)) continue;
  const file = path.join(entry.parentPath, entry.name);
  const key = path.relative(IN, file).replace(/\\/g, '/').replace(/\.\w+$/, '');
  const dest = path.join(OUT, key);
  await mkdir(path.dirname(dest), { recursive: true });
  if (key.startsWith('branding/')) { await sharp(file).webp({ lossless: true }).toFile(dest + '.webp'); continue; }
  const big = await sharp(file).rotate().resize({ width: LARGE[key] ?? 1600, withoutEnlargement: true }).webp({ quality: QUALITY[key] ?? 80 }).toFile(dest + '.webp');
  await sharp(file).rotate().resize({ width: 800, withoutEnlargement: true }).webp({ quality: QUALITY[key] ?? 76 }).toFile(dest + '-800.webp');
  if (big.width > 1200) await sharp(file).rotate().resize({ width: 1200 }).webp({ quality: QUALITY[key] ?? 76 }).toFile(dest + '-1200.webp');
  sizes[key] = [big.width, big.height];
  console.log(key, big.width + '×' + big.height, Math.round(big.size / 1024) + ' kB');
}
await writeFile('src/data/image-sizes.json', JSON.stringify(sizes, null, 2) + '\n');
