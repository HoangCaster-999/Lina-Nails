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
  // HERO – hochformatig, wird auf die Nagelform zugeschnitten (Seitenverhältnis ca. 0,53)
  hero: { src: 'gallery/perlen-milchweiss', alt: 'Milchweiße Mandelnägel mit Perlen und feinen Goldlinien', focus: '50% 45%', inspo: true },
  satin: { src: 'decorative/heller-satin', alt: '', stock: { id: 7717488, by: 'Marina Leonova' } },

  // STUDIO
  brandMain: { src: 'gallery/marmor-gold', alt: 'Mandelnägel in Milchweiß mit goldener Marmor-Optik', focus: '50% 55%', inspo: true },
  brandDetail: { src: 'gallery/kirschbluete-french', alt: 'Rosa French-Nägel mit Kirschblüten und Glitzersteinen', focus: '50% 40%', inspo: true },

  // PREISE
  serviceCare: { src: 'gallery/nude-perlen', alt: 'Gepflegte Nude-Nägel mit Perlen und goldenen Details', focus: '50% 45%', inspo: true },
  serviceModel: { src: 'gallery/babyboomer', alt: 'Modellierte Square-Nägel im Babyboomer-Verlauf von Rosé zu Weiß', focus: '50% 40%', inspo: true },
  serviceRefill: { src: 'gallery/strass-square', alt: 'Lange Nude-Nägel mit Strass und 3D-Schleifen', focus: '50% 35%', inspo: true },
  serviceArt: { src: 'gallery/gold-chrome', alt: 'Stiletto-Nägel mit goldenen Chrome-Ornamenten, Perlen und Muscheldesign', focus: '40% 50%', inspo: true },

  // SMALL DETAILS – Zoom startet auf dem Nagel mit dem goldenen Seestern (FX/FY in motion.js)
  detail: { src: 'gallery/gold-chrome', alt: 'Lange Stiletto-Nägel mit goldenen Ornamenten, Perlen und Muscheldesign auf hellem Satin', inspo: true },

  // INSTAGRAM
  instaSilk: { src: 'gallery/pastell-blueten', alt: 'Nägel mit pastellfarbenen 3D-Blüten und Strass', focus: '50% 45%', inspo: true },
  instaNail: { src: 'gallery/nude-perlen', alt: 'Nahaufnahme von Nude-Nägeln mit Perlen und Goldlinien', focus: '55% 40%', inspo: true },
  // Original-QR-Code des Kunden: nur beschnitten, nicht bearbeitet.
  qr: { src: 'branding/instagram-qr-linanails', alt: 'Instagram-QR-Code von @LINANAILS_ESCHWEILER', w: 640, h: 640 },

  // TERMIN (Weihnachtsmotiv – nach der Saison z. B. gegen gallery/perlen-milchweiss tauschen)
  booking: { src: 'gallery/xmas-gold-schleifen', alt: 'Lange Nägel in Weiß und Nude mit goldenen 3D-Schleifen und Schneeflocken', focus: '50% 40%', inspo: true },

  // ORT & ÖFFNUNGSZEITEN
  location: { src: 'gallery/xmas-rot-gold', alt: 'Rote Square-Nägel mit Gold-Glitzer und weißer Schleife', focus: '50% 40%', inspo: true },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;

/** GALERIE – Filter entstehen automatisch aus den verwendeten Kategorien. Die ersten `galleryInitial` Bilder sind sofort sichtbar. */
export const galleryInitial = 10;
export const galleryCategories = ['Weihnachten', 'French', 'Babyboomer', 'Ombre', 'Glitzer', 'Chrome', 'Klassisch', 'Hand-Design'] as const;
export interface GalleryImage extends SiteImage { category: (typeof galleryCategories)[number]; title: string }

const g = (src: string, title: string, category: GalleryImage['category'], alt: string, focus?: string): GalleryImage => ({ src: `gallery/${src}`, title, category, alt, focus, inspo: true });

export const gallery: GalleryImage[] = [
  // Weihnachten (nach den Feiertagen gern nach unten verschieben)
  g('xmas-geschenk-schleife', 'Geschenkschleife', 'Weihnachten', 'Square-Nägel in Rot und Nude mit weißer Geschenkschleife und Schneeflocken'),
  g('perlen-milchweiss', 'Perlen & Gold', 'Hand-Design', 'Milchweiße Mandelnägel mit Perlen und feinen Goldlinien'),
  g('xmas-gold-schleifen', 'Goldschleifen', 'Weihnachten', 'Lange Square-Nägel in Weiß und Nude mit goldenen 3D-Schleifen und Schneeflocken'),
  g('xmas-bordeaux-tanne', 'Tannenbaum', 'Weihnachten', 'Bordeauxrote Mandelnägel mit Gold-Glitzer, Tannenbaum und Schneeflocke'),
  g('gold-chrome', 'Gold-Chrome', 'Chrome', 'Stiletto-Nägel mit goldenen Chrome-Ornamenten, Perlen und Muscheldesign', '40% 50%'),
  g('xmas-candy-cane-stiletto', 'Candy Cane', 'Weihnachten', 'Stiletto-Nägel mit Zuckerstangen-Streifen, Bonbons, Schleife und Schneeflocken'),
  g('kirschbluete-french', 'Kirschblüte', 'French', 'Rosa French-Nägel mit Kirschblüten-Design und Glitzersteinen'),
  g('xmas-weihnachtsmann', 'Santa', 'Weihnachten', 'Mandelnägel in Dunkelrot und Nude mit Weihnachtsmann, Zuckerstange und Schneeflocken'),
  g('marmor-gold', 'Marmor', 'Hand-Design', 'Mandelnägel in Milchweiß mit goldener Marmor-Optik'),
  g('xmas-winter-french', 'Winter French', 'Weihnachten', 'Lange Square-Nägel mit weißer French-Spitze, 3D-Schleife und Schneeflocken'),
  g('babyboomer', 'Babyboomer', 'Babyboomer', 'Lange Square-Nägel im Babyboomer-Verlauf von Rosé zu Weiß'),
  g('xmas-rot-chrome', 'Rot-Chrome', 'Weihnachten', 'Mandelnägel in roter Chrome-Optik mit Schneeflocken und Zuckerstangen-Streifen'),
  g('nude-perlen', 'Nude & Perlen', 'Hand-Design', 'Nude-Mandelnägel mit Perlen und goldenen Details'),
  g('xmas-schneeflocken-ombre', 'Schneeflocken', 'Ombre', 'Lange Square-Nägel im Nude-Weiß-Verlauf mit Schneeflocken und Schleife'),
  g('strass-square', 'Strass', 'Glitzer', 'Lange Square-Nägel in Nude mit Strass und 3D-Schleifen'),
  g('xmas-cateye-stripes', 'Cat Eye Rot', 'Weihnachten', 'Rote Cat-Eye-Nägel mit Schneeflocke und rot-weißen Zuckerstangen-Streifen'),
  g('french-gold-stiletto', 'French Gold', 'French', 'Stiletto-Nägel mit weißer French-Spitze und Gold-Akzenten'),
  g('xmas-rot-gold', 'Rot & Gold', 'Weihnachten', 'Rote Square-Nägel mit Gold-Glitzer und weißer Schleife'),
  g('chrome-steine', 'Chrome & Steine', 'Chrome', 'Mandelnägel mit Chrome-Spitzen und farbigen Schmucksteinen'),
  g('xmas-eisblau-french', 'Eisblau French', 'French', 'Lange Square-Nägel mit eisblauer French-Spitze, Schneeflocke und Schleife'),
  g('pastell-blueten', 'Pastellblüten', 'Hand-Design', 'Nägel mit pastellfarbenen 3D-Blüten und Strass'),
  g('xmas-glitzer-stripes', 'Glitzer & Stripes', 'Glitzer', 'Rote Glitzer-Nägel mit Nude-French und Zuckerstangen-Streifen'),
  g('ornament-rot', 'Ornament', 'Hand-Design', 'Lange Stiletto-Nägel in Nude und Rot mit Ornament-Malerei'),
  g('xmas-bordeaux-schneeflocke', 'Bordeaux', 'Weihnachten', 'Bordeauxrote Square-Nägel mit Schneeflocke, Streifen und Glitzer'),
  g('orange-french', 'Orange French', 'French', 'Nägel mit orangefarbener French-Spitze und 3D-Blüte'),
  g('xmas-rot-swirl', 'Rote Swirls', 'Weihnachten', 'Nude-Nägel mit roten Swirls, Schleifen und weißem Glitzer'),
  g('flammen-stiletto', 'Flammen', 'Hand-Design', 'Stiletto-Nägel mit buntem Flammen-Design und Blüten'),
  g('xmas-rot-weiss', 'Rot & Weiß', 'Weihnachten', 'Rote Mandelnägel mit Zuckerstangen-Streifen, Schneeflocke und weißem Glitzer'),
  g('xmas-motive', 'Weihnachtsmotive', 'Weihnachten', 'Nail-Art mit Weihnachtsmann, Rentier, Tannenbaum und Schneeflocken in Rot und Weiß'),
];
