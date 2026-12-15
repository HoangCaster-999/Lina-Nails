/**
 * BILDER – zentrale Bildverwaltung.
 *
 * !! DIE NAGELFOTOS SIND VORLÄUFIGE INSPIRATIONSBILDER (`inspo: true`) UND ZEIGEN KEINE ARBEITEN VON LiNA nails !!
 * Solange ein Galeriebild `inspo` oder `stock` trägt, steht in der Galerie der Hinweis „Symbolbilder“.
 *
 * Foto austauschen:
 *  1. Neues JPG/WebP in bilder-original/<ordner>/ legen (gleicher Name = keine weitere Änderung nötig)
 *  2. `npm run images` ausführen (erzeugt die WebP-Größen in public/images/)
 *  3. Unten alt-Text anpassen, `inspo`/`stock` löschen, ggf. `focus` (Bildausschnitt) setzen
 */
export interface SiteImage {
  src: string;      // Pfad unter /images ohne Endung
  alt: string;
  w?: number; h?: number; // sonst automatisch aus image-sizes.json
  focus?: string;   // CSS object-position
  inspo?: boolean;  // vorläufiges Inspirationsbild, keine eigene Arbeit
  stock?: { id: number; by?: string; at?: 'Unsplash' };   // Stockfoto: pexels.com/photo/<id>/ bzw. images.unsplash.com/photo-<id>-…
}

export const images = {
  // Jedes Nagelfoto kommt auf der Seite nur EINMAL vor. Große Flächen brauchen Fotos mit passendem
  // Seitenverhältnis und genug Auflösung (Desktop-Bereich ca. 1300–1500 px breit).
  // HERO – hochformatig, wird auf die Nagelform zugeschnitten (Seitenverhältnis ca. 0,6)
  hero: { src: 'gallery/perlen-milchweiss', alt: 'Milchweiße Mandelnägel mit Perlen und feinen Goldlinien', focus: '50% 45%', inspo: true },
  satin: { src: 'decorative/heller-satin', alt: '', stock: { id: 7717488, by: 'Marina Leonova' } },

  // STUDIO (Hochformat ca. 0,68 · kleine Nagelform)
  brandMain: { src: 'gallery/marmor-gold', alt: 'Mandelnägel in Milchweiß mit goldener Marmor-Optik', focus: '50% 55%', inspo: true },
  brandDetail: { src: 'gallery/nude-perlen', alt: 'Nude-Mandelnägel mit Perlen und goldenen Details', focus: '55% 40%', inspo: true },

  // PREISE (kleine Nagelformen)
  serviceCare: { src: 'gallery/herzen', alt: 'Gepflegte Nägel in Weiß und Rosé mit kleinen Herzen', focus: '50% 55%', stock: { id: 1754799670410, at: 'Unsplash' } },
  serviceModel: { src: 'gallery/babyboomer', alt: 'Modellierte Square-Nägel im Babyboomer-Verlauf von Rosé zu Weiß', focus: '50% 40%', inspo: true },
  serviceRefill: { src: 'gallery/ombre-pink-mint', alt: 'Mandelnägel im Verlauf von Pink zu Mint mit einem Glitzernagel', focus: '45% 50%', stock: { id: 1771441580000, at: 'Unsplash' } },
  serviceArt: { src: 'gallery/french-gold-stiletto', alt: 'Stiletto-Nägel mit weißer French-Spitze und Gold-Akzenten', focus: '50% 45%', inspo: true },

  // SMALL DETAILS – Vollbild; Zoom startet auf dem Nagel mit dem goldenen Seestern (FX/FY in motion.js)
  detail: { src: 'gallery/gold-chrome', alt: 'Lange Stiletto-Nägel mit goldenen Ornamenten, Perlen und Muscheldesign auf hellem Satin', inspo: true },

  // INSTAGRAM (Hochformat ca. 0,8 · kleine Nagelform)
  instaSilk: { src: 'gallery/kirschbluete-french', alt: 'Rosa French-Nägel mit Kirschblüten und Glitzersteinen', focus: '50% 45%', inspo: true },
  instaNail: { src: 'gallery/xmas-rot-swirl', alt: 'Nude-Nägel mit roten Swirls, Schleifen und weißem Glitzer', focus: '45% 62%', inspo: true },
  // Original-QR-Code des Kunden: nur beschnitten, nicht bearbeitet.
  qr: { src: 'branding/instagram-qr-linanails', alt: 'Instagram-QR-Code von @LINANAILS_ESCHWEILER', w: 640, h: 640 },

  // TERMIN – sehr schmales Hochformat (Desktop ca. 0,45), daher ein Foto mit Nägeln über die ganze Höhe
  booking: { src: 'gallery/pastell-blueten', alt: 'Nägel mit pastellfarbenen 3D-Blüten und Strass', focus: '50% 50%', inspo: true },

  // ORT & ÖFFNUNGSZEITEN – fast quadratisch
  location: { src: 'gallery/strass-square', alt: 'Lange Nude-Nägel mit Strass und 3D-Schleifen', focus: '50% 40%', inspo: true },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;

/** GALERIE – Filter entstehen automatisch aus den verwendeten Kategorien. Die ersten `galleryInitial` Bilder sind sofort sichtbar. */
export const galleryInitial = 10;
export const galleryCategories = ['Weihnachten', 'French', 'Babyboomer', 'Ombre', 'Glitzer', 'Chrome', 'Klassisch', 'Hand-Design'] as const;
export interface GalleryImage extends SiteImage { category: (typeof galleryCategories)[number]; title: string }

const g = (src: string, title: string, category: GalleryImage['category'], alt: string, unsplash?: number): GalleryImage =>
  ({ src: `gallery/${src}`, title, category, alt, ...(unsplash ? { stock: { id: unsplash, at: 'Unsplash' as const } } : { inspo: true }) });

// Reihenfolge = Layout: Position 1, 6, 11 … groß (4:5), 5, 10, 15 … Querformat (16:10) – dort nur Querformat-Fotos einsetzen.
export const gallery: GalleryImage[] = [
  g('xmas-candy-cane-stiletto', 'Candy Cane', 'Weihnachten', 'Stiletto-Nägel mit Zuckerstangen-Streifen, Bonbons, Schleife und Schneeflocken'),
  g('xmas-geschenk-schleife', 'Geschenkschleife', 'Weihnachten', 'Square-Nägel in Rot und Nude mit weißer Geschenkschleife und Schneeflocken'),
  g('xmas-rot-chrome', 'Rot-Chrome', 'Chrome', 'Mandelnägel in roter Chrome-Optik mit Schneeflocken und Zuckerstangen-Streifen'),
  g('chrome-steine', 'Chrome & Steine', 'Chrome', 'Mandelnägel mit Chrome-Spitzen, Perlen und farbigen Schmucksteinen'),
  g('marmor-gruen', 'Smaragd-Marmor', 'Hand-Design', 'Lange Mandelnägel in Milchweiß und Smaragdgrün mit Marmor-Optik und Goldlinien auf roten Rosen', 1792776043465),
  g('xmas-gold-schleifen', 'Goldschleifen', 'Weihnachten', 'Lange Square-Nägel in Weiß und Nude mit goldenen 3D-Schleifen und Schneeflocken'),
  g('xmas-weihnachtsmann', 'Santa', 'Weihnachten', 'Mandelnägel in Dunkelrot und Nude mit Weihnachtsmann, Zuckerstange und Schneeflocken'),
  g('xmas-eisblau-french', 'Eisblau French', 'French', 'Lange Square-Nägel mit eisblauer French-Spitze, Schneeflocke und Schleife'),
  g('xmas-bordeaux-tanne', 'Tannenbaum', 'Weihnachten', 'Bordeauxrote Mandelnägel mit Gold-Glitzer, Tannenbaum und Schneeflocke'),
  g('stiletto-bordeaux', 'Bordeaux-Ornament', 'Hand-Design', 'Stiletto-Nägel im Verlauf von Nude zu Bordeaux mit silbernen 3D-Ornamenten', 1777287852750),
  g('xmas-cateye-stripes', 'Cat Eye Rot', 'Weihnachten', 'Rote Cat-Eye-Nägel mit Schneeflocke und rot-weißen Zuckerstangen-Streifen'),
  g('xmas-rot-gold', 'Rot & Gold', 'Glitzer', 'Rote Square-Nägel mit Gold-Glitzer und weißer Schleife'),
  g('xmas-rot-weiss', 'Rot & Weiß', 'Weihnachten', 'Rote Mandelnägel mit Zuckerstangen-Streifen, Schneeflocke und weißem Glitzer'),
  g('xmas-bordeaux-schneeflocke', 'Bordeaux', 'Weihnachten', 'Bordeauxrote Square-Nägel mit Schneeflocke, Streifen und Glitzer'),
  g('xmas-schneeflocken-ombre', 'Schneeflocken', 'Ombre', 'Lange Square-Nägel im Nude-Weiß-Verlauf mit Schneeflocken und Schleife'),
  g('xmas-winter-french', 'Winter French', 'French', 'Lange Square-Nägel mit weißer French-Spitze, 3D-Schleife und Schneeflocken'),
];
