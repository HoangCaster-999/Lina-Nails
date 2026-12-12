/**
 * BILDER – zentrale Bildverwaltung.
 *
 * !! ALLE FOTOS AUSSER DEM QR-CODE SIND TEMPORÄRE STOCKFOTOS (Pexels-Lizenz) !!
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
  stock?: { id: number; by?: string };   // temporäres Stockfoto: https://www.pexels.com/photo/<id>/
}

export const images = {
  // HERO – hochformatig auf die Nagelform zugeschnitten (Seitenverhältnis ca. 0,53)
  hero: { src: 'hero/nude-manikuere-goldperlen', alt: 'Hand mit nudefarbener Maniküre an einer cremeweißen Blüte mit Goldperlen', focus: '50% 50%', stock: { id: 34941688, by: 'elena_ sher' } },
  satin: { src: 'decorative/schwarzer-satin', alt: '', stock: { id: 7676886, by: 'Mikhail Nilov' } },

  // STUDIO
  brandMain: { src: 'beauty/manikuere-lackieren', alt: 'Klarlack wird mit einem feinen Pinsel auf einen Fingernagel aufgetragen', focus: '45% 60%', stock: { id: 16041437 } },
  brandDetail: { src: 'beauty/goldring-weisse-naegel', alt: 'Hand mit weißen Nägeln hält einen goldenen Ring', focus: '45% 60%', stock: { id: 6262842 } },

  // PREISE
  serviceCare: { src: 'services/pedikuere-fussbad', alt: 'Fußbad mit Blütenblättern in einer Messingschale', focus: '45% 85%', stock: { id: 15949785 } },
  serviceModel: { src: 'services/modellage-french-ring', alt: 'Modellierte Nägel mit French-Spitzen vor dunklem Hintergrund', focus: '48% 62%', stock: { id: 34997566, by: 'Salim Da' } },
  serviceRefill: { src: 'services/auffuellen-feinarbeit', alt: 'Feinarbeit am Nagel mit schwarzen Handschuhen', focus: '45% 60%', stock: { id: 3997391, by: 'cottonbro studio' } },
  serviceArt: { src: 'services/nails-art-gold', alt: 'Nägel mit goldenen Verzierungen', focus: '62% 45%', stock: { id: 36207029, by: 'Shantanu Kumar' } },

  // SMALL DETAILS
  detail: { src: 'beauty/glitzer-licht-schatten', alt: 'Glitzernägel im Spiel von Licht und Schatten', stock: { id: 17280274 } },

  // INSTAGRAM
  instaSilk: { src: 'beauty/hand-auf-seide', alt: 'Hand mit heller Maniküre auf silbrigem Seidenstoff', focus: '60% 50%', stock: { id: 5525056 } },
  instaDark: { src: 'beauty/hand-im-dunkeln', alt: 'Hand mit verzierten Nägeln und Ring vor Schwarz', focus: '55% 56%', stock: { id: 35032005, by: 'Salim Da' } },
  // Original-QR-Code des Kunden: nur beschnitten, nicht bearbeitet.
  qr: { src: 'branding/instagram-qr-linanails', alt: 'Instagram-QR-Code von @LINANAILS_ESCHWEILER', w: 640, h: 640 },

  // TERMIN
  booking: { src: 'beauty/portrait-mandelnaegel', alt: 'Frau mit langen, hellen Mandelnägeln am Kinn', focus: '50% 30%', stock: { id: 15920361 } },

  // ORT & ÖFFNUNGSZEITEN
  location: { src: 'beauty/haende-goldschmuck', alt: 'Hände mit nudefarbener Maniküre und feinem Goldschmuck auf cremefarbenem Stoff', focus: '48% 50%', stock: { id: 18706407, by: 'Önder Ceneviz' } },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;

/** GALERIE – Filter entstehen automatisch aus den verwendeten Kategorien. */
export const galleryCategories = ['French', 'Babyboomer', 'Ombre', 'Glitzer', 'Chrome', 'Klassisch', 'Hand-Design'] as const;
export interface GalleryImage extends SiteImage { category: (typeof galleryCategories)[number]; title: string }

export const gallery: GalleryImage[] = [
  { src: 'gallery/french-dunkel', title: 'French, klar gezogen', category: 'French', alt: 'French-Nägel mit weißen Spitzen und Goldring vor dunklem Hintergrund', focus: '50% 48%', stock: { id: 34997574, by: 'Salim Da' } },
  { src: 'gallery/klassisch-rose', title: 'Rosé auf Mandel', category: 'Klassisch', alt: 'Mandelförmige Nägel in glänzendem Rosé', focus: '45% 55%', stock: { id: 41062012, by: 'Casa Rio Beauty Salon' } },
  { src: 'gallery/klassisch-rot', title: 'Das klassische Rot', category: 'Klassisch', alt: 'Hochglänzend rot lackierte Mandelnägel im Sonnenlicht', focus: '55% 50%', stock: { id: 17010955 } },
  { src: 'gallery/klassisch-milchweiss', title: 'Milchweiß', category: 'Klassisch', alt: 'Milchweiße, kurz modellierte Nägel', focus: '50% 60%', stock: { id: 12653042 } },
  { src: 'gallery/chrome-silber', title: 'Silberner Schimmer', category: 'Chrome', alt: 'Silbern schimmernde Nägel vor hellem Pampasgras', focus: '50% 30%', stock: { id: 41062001, by: 'Casa Rio Beauty Salon' } },
  { src: 'gallery/glitzer-sterne', title: 'Sterne und Steinchen', category: 'Glitzer', alt: 'Roséfarbene Nägel mit kleinen Sternen und Glitzersteinen', focus: '50% 62%', stock: { id: 16363470 } },
  { src: 'gallery/french-lang', title: 'French in Extralänge', category: 'French', alt: 'Lange, eckige French-Nägel auf weißem Grund', focus: '40% 45%', stock: { id: 13038494 } },
  { src: 'gallery/handdesign-bordeaux', title: 'Bordeaux, handgemalt', category: 'Hand-Design', alt: 'Spitze Nägel mit bordeauxroten Mustern und Silberringen', focus: '50% 66%', stock: { id: 39590827 } },
  { src: 'gallery/handdesign-rosenquarz', title: 'Rosenquarz', category: 'Hand-Design', alt: 'Spitze Nägel mit rosafarbenem Steinmuster im Dunkeln', focus: '40% 56%', stock: { id: 35031996, by: 'Salim Da' } },
  { src: 'gallery/glitzer-gold', title: 'Goldstaub', category: 'Glitzer', alt: 'Nägel mit feinem Goldglitzer neben goldener Dekoration', focus: '50% 30%', stock: { id: 10632142 } },
];
