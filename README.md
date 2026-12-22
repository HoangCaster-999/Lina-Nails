# LiNA nails – website

Static site built with Astro + GSAP. No tracking, no cookies, no external fonts or CDNs.

```
npm install
npm run dev       # http://localhost:4321
npm run build     # output in dist/ → upload to any web host
npm run images    # regenerate image sizes after swapping photos
```

With the final domain: `SITE_URL=https://… npm run build` (adds canonical and share-image URLs).
Open the site through a server (`npm run preview`), not by double-clicking the HTML file.

## Demo on GitHub Pages
Every push to `main` deploys https://hoangcaster-999.github.io/Lina-Nails/ (`.github/workflows/pages.yml`).
The demo is set to `noindex`; remove `PUBLIC_DEMO` there if Pages ever becomes the real address.

## Where to edit
| What | File |
|---|---|
| Prices and services | `src/data/prices.ts` |
| Phone, hours, address, booking link (Setmore), WhatsApp text | `src/data/site.ts` (the Datenschutz/Impressum pages use it too) |
| Photos, alt texts, crops, gallery categories | `src/data/images.ts` |
| Colours, type, layout | `src/styles/global.css`, `src/styles/mobile.css` |
| Rounded shapes of photos and sections | `src/styles/soft.css` |

## Replacing the temporary photos
The nail photos are temporary inspiration images (`inspo: true` in `images.ts`), not LiNA nails' own work;
the satin background is a Pexels stock photo (`stock`). While any gallery photo has `inspo` or `stock`,
the gallery shows the "Symbolbilder" notice.
1. Put the new JPG/WebP in `bilder-original/<folder>/` using the same filename.
2. Run `npm run images`.
3. In `images.ts`, update `alt`, delete `inspo`/`stock`, adjust `focus` if the crop needs it.

The first `galleryInitial` gallery photos show at once, the rest behind "Mehr Designs zeigen".
Christmas designs (category Weihnachten) sit at the top, and the booking and location photos are Christmas
designs too: after the holidays move them down or swap them.
If the "Big impact" photo changes, adjust `FX`/`FY` in `src/scripts/motion.js` (position of the nail the zoom starts on).

## Before launch
- Fill in the highlighted `<mark>` passages in `src/pages/impressum.astro` and `datenschutz.astro`, then have them checked.
- Confirm the differences to the printed price list noted at the top of `prices.ts`.

Client originals are in `kundenmaterial/`.
