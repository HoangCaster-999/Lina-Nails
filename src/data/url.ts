/** Interne Pfade mit Basisverzeichnis (z. B. /Lina-Nails auf GitHub Pages, sonst leer). */
export const url = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
