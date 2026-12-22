/** GESCHÄFTSDATEN – Kontakt, Zeiten und Links zentral an einer Stelle. */
export const site = {
  name: 'LiNA nails',
  street: 'Englerthstr. 2b',
  zip: '52249',
  city: 'Eschweiler',
  email: 'Vop14004@gmail.com',
  phones: [
    { label: '01556 0429999', tel: '+4915560429999' },
    { label: '0163 1169040', tel: '+491631169040' },
  ],
  // 015560429999 → führende 0 entfällt, Landesvorwahl 49 → 4915560429999
  whatsapp: '4915560429999',
  // Online-Buchung (Setmore) – alle „Termin buchen“-Schaltflächen führen hierher
  booking: 'https://linanails.setmore.com',
  instagram: 'https://www.instagram.com/linanails_eschweiler/',
  instagramName: '@LINANAILS_ESCHWEILER',
  maps: 'https://maps.app.goo.gl/jVwVZbUBRujc3BVs5',
  // day: 0 = Sonntag … 6 = Samstag; Stunden als Zahl für die Zeitleiste
  hours: [
    { label: 'Montag – Freitag', days: [1, 2, 3, 4, 5], open: 9, close: 19, text: '09:00 – 19:00 Uhr' },
    { label: 'Samstag', days: [6], open: 9, close: 17, text: '09:00 – 17:00 Uhr' },
    { label: 'Sonntag', days: [0], open: null, close: null, text: 'Geschlossen' },
  ],
  message: {
    intro: 'Hallo LiNA nails, ich möchte gerne einen Termin vereinbaren.',
    servicesLabel: 'Gewünschte Leistungen:',
    outro: 'Können Sie mir bitte freie Termine mitteilen? Vielen Dank!',
  },
};

export const defaultMessage = `${site.message.intro} ${site.message.outro}`;
export const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(defaultMessage)}`;

export const nav = [
  { id: 'studio', label: 'Studio' },
  { id: 'preise', label: 'Preise' },
  { id: 'nail-art', label: 'Nail Art' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'kontakt', label: 'Kontakt' },
];
