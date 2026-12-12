/**
 * PREISLISTE – hier (und nur hier) werden Leistungen und Preise gepflegt.
 * Quelle: kundenmaterial/preisliste-original.jpeg
 *
 * name   Leistungsname, wie auf der Preisliste
 * price  Preis als Text, z. B. '15 €', 'ab 1 €', '2 bis 5 €'
 * note   optional: Zusatzzeile, die zur selben Leistung gehört
 * gap    optional: true = Trennung vor dieser Zeile (wie auf der Originalliste)
 *
 * Abweichungen zwischen Originalbild und Website (bitte mit LiNA nails klären):
 *  1. Das Original schreibt dreimal „Schellack/Shellack“ gemischt:
 *     „Maniküre mit Schellack“, „Pediküre mit Farbe Schellack“, aber „Shellack nur Farbe“.
 *     Website: einheitlich „Shellack“ (laut Briefing).
 *  2. Original: „(ab 10 Stein 0,50 €)“. Website: „Ab 10 Steine: 0,50 € pro Stein“ (laut Briefing).
 *  3. Original: „Hand – Design komplett“. Website: „Hand-Design komplett“.
 *  Alle Preise stimmen mit dem Original überein.
 */
export interface Service { name: string; price: string; note?: string; gap?: boolean }
export interface PriceCategory { id: string; title: string; image: string; services: Service[] }

export const priceList: PriceCategory[] = [
  {
    id: 'nagelpflege',
    title: 'Nagelpflege',
    image: 'serviceCare',
    services: [
      { name: 'Maniküre mit Pflegelack', price: '15 €' },
      { name: 'Shellack nur Farbe', price: '25 €' },
      { name: 'Shellack mit French', price: '30 €' },
      { name: 'Maniküre mit Shellack', price: '33 €' },
      { name: 'Pediküre mit Massagestuhl', price: '25 €', gap: true },
      { name: 'Pediküre mit Nagellack', price: '30 €' },
      { name: 'Pediküre mit Farbe Shellack', price: '45 €' },
      { name: 'Pediküre mit Farbe Acryl', price: '55 €' },
      { name: 'Nur Acryl Füße', price: '35 €' },
    ],
  },
  {
    id: 'nagelmodellage',
    title: 'Nagelmodellage',
    image: 'serviceModel',
    services: [
      { name: 'Natur', price: '35 €' },
      { name: 'Mit Farbe / French / Babyboomer / Klassischer / Glitzer', price: '40 €' },
      { name: 'Trend mit Farbe', price: '42 €', note: 'Babyboomer / Ombre / French / Glitzer' },
    ],
  },
  {
    id: 'auffuellen',
    title: 'Auffüllen',
    image: 'serviceRefill',
    services: [
      { name: 'Natur', price: '30 €' },
      { name: 'Mit Farbe / Babyboomer / French / Klassischer / Glitzer', price: '35 €' },
      { name: 'Trend mit Farbe', price: '37 €', note: 'Babyboomer / Ombre / French / Glitzer' },
    ],
  },
  {
    id: 'nails-art',
    title: 'Nails Art',
    image: 'serviceArt',
    services: [
      { name: 'Chrome', price: '5 €' },
      { name: 'Matt', price: '3 €' },
      { name: 'Strasssteine', price: 'ab 1 €', note: 'Ab 10 Steine: 0,50 € pro Stein' },
      { name: 'Hand-Design komplett', price: 'bitte nachfragen' },
      { name: 'Extra Länge', price: '2 bis 5 €' },
      { name: 'Ablösen', price: '15 €' },
    ],
  },
];
