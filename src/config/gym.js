// Business settings. The object keeps the Business Website master's field names
// (`gym`, `membership`, `sections`, ...) so content can move between designs.
export const gym = {
  id: 'northline',
  name: 'NORTHLINE',
  logo: '', // Optional local logo URL. Leave empty for the text wordmark.
  slogan: 'Spaces shaped\nby light and\nrestraint.',
  description: 'An architecture and interior design studio in Beirut. We design homes, hospitality spaces and workplaces that feel calm, considered and built to last.',
  introduction: 'We are a small studio of architects and interior designers working across Lebanon. Every project starts with the site, the light and the way people will use the space, then moves carefully through drawings, materials and construction details until the last fitting is in place.',
  location: 'Beirut, LB',
  address: 'Mar Mikhael, Beirut, Lebanon',
  timezone: 'Asia/Beirut',
  demo: true, // Fictional studio: WhatsApp is disabled and inquiries open a copyable preview.
  hero: { file: 'hero.webp', alt: 'Contemporary timber house with glowing windows at dusk beneath a large tree' },
  contacts: { whatsapp: '', phone: '', instagram: '', directions: 'https://www.google.com/maps/search/?api=1&query=Mar+Mikhael%2C+Beirut' },
  inquiry: 'Hello NORTHLINE, I’d like to discuss a new architecture or interior design project.',
  membership: { monthlyPrice: null, currency: 'USD' }, // Master field; a null price keeps it hidden (not shown by this design).
  sectionTitles: { facilities: 'Services', gallery: 'Selected projects' },
  // `approach` is an optional NORTHLINE addition; the other flags come from the master.
  sections: { facilities: true, schedule: false, offers: false, gallery: true, approach: true },
};
