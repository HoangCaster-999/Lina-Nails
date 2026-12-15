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
  // Jedes Nagelfoto kommt auf der Seite nur EINMAL vor (auch nicht zusätzlich in der Galerie).
  // HERO – hochformatig, wird auf die Nagelform zugeschnitten (Seitenverhältnis ca. 0,53)
  hero: { src: 'gallery/perlen-milchweiss', alt: 'Milchweiße Mandelnägel mit Perlen und feinen Goldlinien', focus: '50% 45%', inspo: true },
  satin: { src: 'decorative/heller-satin', alt: '', stock: { id: 7717488, by: 'Marina Leonova' } },

  // STUDIO
  brandMain: { src: 'gallery/marmor-gold', alt: 'Mandelnägel in Milchweiß mit goldener Marmor-Optik', focus: '50% 55%', inspo: true },
  brandDetail: { src: 'gallery/nude-perlen', alt: 'Nude-Mandelnägel mit Perlen und goldenen Details', focus: '55% 40%', inspo: true },

  // PREISE
  serviceCare: { src: 'gallery/pink-french', alt: 'Gepflegte Nägel in Milchweiß mit pinker French-Linie', focus: '50% 50%', stock: { id: 1771441580028, at: 'Unsplash' } },
  serviceModel: { src: 'gallery/babyboomer', alt: 'Modellierte Square-Nägel im Babyboomer-Verlauf von Rosé zu Weiß', focus: '50% 40%', inspo: true },
  serviceRefill: { src: 'gallery/strass-square', alt: 'Lange Nude-Nägel mit Strass und 3D-Schleifen', focus: '50% 35%', inspo: true },
  serviceArt: { src: 'gallery/chrome-steine', alt: 'Mandelnägel mit Chrome-Spitzen, Perlen und farbigen Schmucksteinen', focus: '50% 45%', inspo: true },

  // SMALL DETAILS – Zoom startet auf dem Nagel mit dem goldenen Seestern (FX/FY in motion.js)
  detail: { src: 'gallery/gold-chrome', alt: 'Lange Stiletto-Nägel mit goldenen Ornamenten, Perlen und Muscheldesign auf hellem Satin', inspo: true },

  // INSTAGRAM
  instaSilk: { src: 'gallery/pastell-blueten', alt: 'Nägel mit pastellfarbenen 3D-Blüten und Strass', focus: '50% 45%', inspo: true },
  instaNail: { src: 'gallery/kirschbluete-french', alt: 'Rosa French-Nägel mit Kirschblüten und Glitzersteinen', focus: '50% 40%', inspo: true },
  // Original-QR-Code des Kunden: nur beschnitten, nicht bearbeitet.
  qr: { src: 'branding/instagram-qr-linanails', alt: 'Instagram-QR-Code von @LINANAILS_ESCHWEILER', w: 640, h: 640 },

  // TERMIN (Weihnachtsmotiv – nach der Saison gegen ein anderes, noch nicht verwendetes Foto tauschen)
  booking: { src: 'gallery/xmas-gold-schleifen', alt: 'Lange Nägel in Weiß und Nude mit goldenen 3D-Schleifen und Schneeflocken', focus: '50% 40%', inspo: true },

  // ORT & ÖFFNUNGSZEITEN (Weihnachtsmotiv)
  location: { src: 'gallery/xmas-rot-gold', alt: 'Rote Square-Nägel mit Gold-Glitzer und weißer Schleife', focus: '50% 40%', inspo: true },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;

/** GALERIE – Filter entstehen automatisch aus den verwendeten Kategorien. Die ersten `galleryInitial` Bilder sind sofort sichtbar. */
export const galleryInitial = 10;
export const galleryCategories = ['Weihnachten', 'French', 'Babyboomer', 'Ombre', 'Glitzer', 'Chrome', 'Klassisch', 'Hand-Design'] as const;
export interface GalleryImage extends SiteImage { category: (typeof galleryCategories)[number]; title: string }

const g = (src: string, title: string, category: GalleryImage['category'], alt: string, unsplash?: number): GalleryImage =>
  ({ src: `gallery/${src}`, title, category, alt, ...(unsplash ? { stock: { id: unsplash, at: 'Unsplash' as const } } : { inspo: true }) });

export const gallery: GalleryImage[] = [
  g('xmas-geschenk-schleife', 'Geschenkschleife', 'Weihnachten', 'Square-Nägel in Rot und Nude mit weißer Geschenkschleife und Schneeflocken'),
  g('french-aquarell', 'Aquarell French', 'French', 'Mandelnägel in Milchweiß mit pinker Aquarell-French-Spitze und Goldpunkten', 1772322586693),
  g('xmas-bordeaux-tanne', 'Tannenbaum', 'Weihnachten', 'Bordeauxrote Mandelnägel mit Gold-Glitzer, Tannenbaum und Schneeflocke'),
  g('ombre-pink-mint', 'Pink & Mint', 'Ombre', 'Mandelnägel im Verlauf von Pink zu Mint mit einem Glitzernagel', 1771441580000),
  g('xmas-candy-cane-stiletto', 'Candy Cane', 'Weihnachten', 'Stiletto-Nägel mit Zuckerstangen-Streifen, Bonbons, Schleife und Schneeflocken'),
  g('french-gold-stiletto', 'French Gold', 'French', 'Stiletto-Nägel mit weißer French-Spitze und Gold-Akzenten'),
  g('xmas-weihnachtsmann', 'Santa', 'Weihnachten', 'Mandelnägel in Dunkelrot und Nude mit Weihnachtsmann, Zuckerstange und Schneeflocken'),
  g('chrome-french', 'Chrome French', 'Chrome', 'Mandelnägel mit schillernder Chrome-French-Spitze', 1771441580128),
  g('xmas-winter-french', 'Winter French', 'Weihnachten', 'Lange Square-Nägel mit weißer French-Spitze, 3D-Schleife und Schneeflocken'),
  g('herzen', 'Herzen', 'Hand-Design', 'Weiße und rosa Nägel mit kleinen Herzen', 1754799670410),
  g('xmas-rot-chrome', 'Rot-Chrome', 'Weihnachten', 'Mandelnägel in roter Chrome-Optik mit Schneeflocken und Zuckerstangen-Streifen'),
  g('ornament-rot', 'Ornament', 'Hand-Design', 'Lange Stiletto-Nägel in Nude und Rot mit Ornament-Malerei'),
  g('xmas-schneeflocken-ombre', 'Schneeflocken', 'Ombre', 'Lange Square-Nägel im Nude-Weiß-Verlauf mit Schneeflocken und Schleife'),
  g('french-goldglitter', 'Goldglitter French', 'Glitzer', 'Nahaufnahme eines Square-Nagels mit Goldglitter-French', 1772322586761),
  g('xmas-cateye-stripes', 'Cat Eye Rot', 'Weihnachten', 'Rote Cat-Eye-Nägel mit Schneeflocke und rot-weißen Zuckerstangen-Streifen'),
  g('orange-french', 'Orange French', 'French', 'Nägel mit orangefarbener French-Spitze und 3D-Blüte'),
  g('xmas-eisblau-french', 'Eisblau French', 'French', 'Lange Square-Nägel mit eisblauer French-Spitze, Schneeflocke und Schleife'),
  g('ombre-eisblau', 'Eisblau Ombré', 'Ombre', 'Square-Nägel im Verlauf von Weiß zu Blau mit Chrome-Spitzen', 1772322586702),
  g('xmas-glitzer-stripes', 'Glitzer & Stripes', 'Glitzer', 'Rote Glitzer-Nägel mit Nude-French und Zuckerstangen-Streifen'),
  g('flammen-stiletto', 'Flammen', 'Hand-Design', 'Stiletto-Nägel mit buntem Flammen-Design und Blüten'),
  g('xmas-bordeaux-schneeflocke', 'Bordeaux', 'Weihnachten', 'Bordeauxrote Square-Nägel mit Schneeflocke, Streifen und Glitzer'),
  g('xmas-rot-swirl', 'Rote Swirls', 'Weihnachten', 'Nude-Nägel mit roten Swirls, Schleifen und weißem Glitzer'),
  g('xmas-rot-weiss', 'Rot & Weiß', 'Weihnachten', 'Rote Mandelnägel mit Zuckerstangen-Streifen, Schneeflocke und weißem Glitzer'),
  g('xmas-motive', 'Weihnachtsmotive', 'Weihnachten', 'Nail-Art mit Weihnachtsmann, Rentier, Tannenbaum und Schneeflocken in Rot und Weiß'),
];
