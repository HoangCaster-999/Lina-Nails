/**
 * BILDER – zentrale Bildverwaltung.
 *
 * !! ALLE FOTOS AUSSER DEM QR-CODE SIND TEMPORÄRE STOCKFOTOS (Pexels-/Unsplash-Lizenz) !!
 * Sie zeigen KEINE Arbeiten von LiNA nails und werden durch echte Studiofotos ersetzt.
 *
 * Foto austauschen:
 *  1. Neues JPG in bilder-original/<ordner>/ legen (gleicher Name = keine weitere Änderung nötig)
 *  2. `npm run images` ausführen (erzeugt die WebP-Größen in public/images/)
 *  3. Unten alt-Text anpassen, `stock` löschen, ggf. `focus` (Bildausschnitt) setzen
 * Sobald kein Galeriebild mehr `stock` hat, verschwindet der Symbolbild-Hinweis automatisch.
 */
export interface SiteImage {
  src: string;      // Pfad unter /images ohne Endung
  alt: string;
  w?: number; h?: number; // sonst automatisch aus image-sizes.json
  focus?: string;   // CSS object-position
  stock?: { id: number; by?: string; at?: 'Unsplash' };   // temporäres Stockfoto: pexels.com/photo/<id>/ bzw. images.unsplash.com/photo-<id>-…
}

export const images = {
  // HERO – hochformatig, wird auf die Nagelform zugeschnitten (Seitenverhältnis ca. 0,53)
  hero: { src: 'hero/perlmutt-goldperlen', alt: 'Mandelnägel in Rosé-Perlmutt mit kleinen Goldperlen, dazu ein Eukalyptuszweig', focus: '70% 50%', stock: { id: 1769687209448, at: 'Unsplash' } },
  satin: { src: 'decorative/heller-satin', alt: '', stock: { id: 7717488, by: 'Marina Leonova' } },

  // STUDIO
  brandMain: { src: 'beauty/gel-pinsel', alt: 'Gel wird mit einem feinen Pinsel auf den Nagel aufgetragen', focus: '50% 42%', stock: { id: 22668324, by: 'Kerim Eveyik' } },
  brandDetail: { src: 'gallery/french-rose', alt: 'Roséfarbene French-Mandelnägel vor weißem Stoff', focus: '46% 30%', stock: { id: 1612887390768, at: 'Unsplash' } },

  // PREISE
  serviceCare: { src: 'services/pflege-nude', alt: 'Gepflegte Nägel in natürlichem Nude', focus: '50% 70%', stock: { id: 1610992015762, at: 'Unsplash' } },
  serviceModel: { src: 'gallery/ombre-blueten', alt: 'Modellierte Nägel mit Verlauf von Rosé zu Weiß', focus: '50% 78%', stock: { id: 17471377 } },
  serviceRefill: { src: 'gallery/glitzer-flieder', alt: 'Nägel in Flieder, Weiß und Glitzer', focus: '46% 50%', stock: { id: 1607779097040, at: 'Unsplash' } },
  serviceArt: { src: 'beauty/chrome-auf-satin', alt: 'Nägel mit Rosé-Chrome und 3D-Design', focus: '46% 70%', stock: { id: 1777287216954, at: 'Unsplash' } },

  // SMALL DETAILS
  detail: { src: 'beauty/chrome-auf-satin', alt: 'Lange Nägel in Rosé-Chrome und Silber mit 3D-Design auf hellem Satin', stock: { id: 1777287216954, at: 'Unsplash' } },

  // INSTAGRAM
  instaSilk: { src: 'beauty/line-art-satin', alt: 'Hand mit Line-Art-Nägeln auf apricotfarbenem Satin', focus: '50% 40%', stock: { id: 7664093 } },
  instaNail: { src: 'hero/perlmutt-goldperlen', alt: 'Nahaufnahme von Perlmutt-Nägeln mit Goldperlen', focus: '50% 72%', stock: { id: 1769687209448, at: 'Unsplash' } },
  // Original-QR-Code des Kunden: nur beschnitten, nicht bearbeitet.
  qr: { src: 'branding/instagram-qr-linanails', alt: 'Instagram-QR-Code von @LINANAILS_ESCHWEILER', w: 640, h: 640 },

  // TERMIN
  booking: { src: 'beauty/pastell-portrait', alt: 'Junge Frau mit bunten Pastellnägeln und pinkem Lidschatten', focus: '50% 30%', stock: { id: 6774877 } },

  // ORT & ÖFFNUNGSZEITEN
  location: { src: 'beauty/nude-goldperlen', alt: 'Hand mit nudefarbener Maniküre an einer weißen Blüte mit Perlen und Goldverzierung', focus: '50% 28%', stock: { id: 34941688, by: 'elena_ sher' } },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;

/** GALERIE – Filter entstehen automatisch aus den verwendeten Kategorien. */
export const galleryCategories = ['French', 'Babyboomer', 'Ombre', 'Glitzer', 'Chrome', 'Klassisch', 'Hand-Design'] as const;
export interface GalleryImage extends SiteImage { category: (typeof galleryCategories)[number]; title: string }

export const gallery: GalleryImage[] = [
  { src: 'gallery/ombre-blueten', title: 'Ombré mit Blüten', category: 'Ombre', alt: 'Nägel im Verlauf von Rosé zu Weiß mit feinen weißen Blüten', focus: '50% 35%', stock: { id: 17471377 } },
  { src: 'gallery/handdesign-gold', title: 'Goldlinien', category: 'Hand-Design', alt: 'Spitze Nägel mit goldenen Linien und Ornamenten', focus: '30% 40%', stock: { id: 41062009, by: 'Casa Rio Beauty Salon' } },
  { src: 'gallery/french-rot', title: 'Roter French', category: 'French', alt: 'French-Nägel mit roten Spitzen und kleiner Schleife vor Lichtern', focus: '60% 80%', stock: { id: 15655125 } },
  { src: 'gallery/french-rose', title: 'Rosé French', category: 'French', alt: 'Roséfarbene Mandelnägel mit feiner weißer Spitze', focus: '45% 30%', stock: { id: 1612887390768, at: 'Unsplash' } },
  { src: 'gallery/glitzer-flieder', title: 'Flieder und Glitzer', category: 'Glitzer', alt: 'Nägel in Flieder, Weiß und Silberglitzer auf weißem Strick', focus: '45% 55%', stock: { id: 1607779097040, at: 'Unsplash' } },
  { src: 'gallery/klassisch-rot-lang', title: 'Kirschrot', category: 'Klassisch', alt: 'Lange, kirschrote Mandelnägel vor hellem Hintergrund', focus: '50% 20%', stock: { id: 17010956, by: 'Andrea Mosti' } },
  { src: 'gallery/french-gaensebluemchen', title: 'Micro French', category: 'French', alt: 'Nägel mit schmaler French-Linie und einem Gänseblümchen', focus: '50% 85%', stock: { id: 1762373349045, at: 'Unsplash' } },
  { src: 'gallery/klassisch-lavendel', title: 'Lavendel', category: 'Klassisch', alt: 'Lavendelfarbene Nägel zu hellblauem Strick', focus: '50% 38%', stock: { id: 14753641 } },
  { src: 'gallery/klassisch-rot', title: 'Das klassische Rot', category: 'Klassisch', alt: 'Hochglänzend rot lackierte Mandelnägel im Sonnenlicht', focus: '55% 50%', stock: { id: 17010955, by: 'Andrea Mosti' } },
  { src: 'gallery/chrome-silber', title: 'Silberner Schimmer', category: 'Chrome', alt: 'Silbern schimmernde Nägel vor hellem Pampasgras', focus: '50% 30%', stock: { id: 41062001, by: 'Casa Rio Beauty Salon' } },
];
