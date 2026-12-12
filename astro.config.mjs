import { defineConfig } from 'astro/config';

// Sobald die Domain feststeht: SITE_URL=https://www.example.de npm run build
// (oder hier direkt eintragen). Daraus entstehen canonical- und Open-Graph-URLs.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  build: { inlineStylesheets: 'auto' },
  devToolbar: { enabled: false },
});
