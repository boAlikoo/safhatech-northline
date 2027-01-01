// Business settings. The object keeps the Business Website master's field names
// (`gym`, `membership`, `sections`, ...) so content can move between designs.
// Every visible text is { en, ar }. Interface labels live in src/locales/en.json and ar.json.
export const gym = {
  id: 'northline',
  name: { en: 'NORTHLINE', ar: 'نورثلاين' },
  logo: '', // Optional local logo URL. Leave empty for the text wordmark.
  slogan: {
    en: 'Spaces shaped\nby light and\nrestraint.',
    ar: 'مساحات\nيصوغها الضوء\nوالاعتدال.',
  },
  description: {
    en: 'An architecture and interior design studio in Beirut. We design homes, hospitality spaces and workplaces that feel calm, considered and built to last.',
    ar: 'استوديو للهندسة المعمارية والتصميم الداخلي في بيروت. نصمّم منازل ومساحات ضيافة وأماكن عمل هادئة ومدروسة ومبنية لتدوم.',
  },
  introduction: {
    en: 'We are a small studio of architects and interior designers working across Lebanon. Every project starts with the site, the light and the way people will use the space, then moves carefully through drawings, materials and construction details until the last fitting is in place.',
    ar: 'نحن استوديو صغير من المهندسين المعماريين ومصمّمي الديكور الداخلي نعمل في مختلف المناطق اللبنانية. يبدأ كل مشروع من الموقع والضوء والطريقة التي سيستخدم بها الناس المكان، ثم ينتقل بعناية عبر الرسومات والمواد وتفاصيل التنفيذ حتى تركيب آخر قطعة.',
  },
  location: { en: 'Beirut, LB', ar: 'بيروت، لبنان' },
  address: { en: 'Mar Mikhael, Beirut, Lebanon', ar: 'مار مخايل، بيروت، لبنان' },
  timezone: 'Asia/Beirut',
  demo: true, // Fictional studio: WhatsApp is disabled and inquiries open a copyable preview.
  hero: {
    file: 'hero.webp',
    alt: { en: 'Contemporary timber house with glowing windows at dusk beneath a large tree', ar: 'منزل خشبي معاصر بنوافذ مضاءة عند الغسق تحت شجرة كبيرة' },
  },
  contacts: { whatsapp: '', phone: '', instagram: '', directions: 'https://www.google.com/maps/search/?api=1&query=Mar+Mikhael%2C+Beirut' },
  inquiry: {
    en: 'Hello NORTHLINE, I’d like to discuss a new architecture or interior design project.',
    ar: 'مرحباً نورثلاين، أودّ مناقشة مشروع جديد في الهندسة المعمارية أو التصميم الداخلي.',
  },
  membership: { monthlyPrice: null, currency: 'USD' }, // Master field; a null price keeps it hidden (not shown by this design).
  sectionTitles: {
    facilities: { en: 'Services', ar: 'الخدمات' },
    gallery: { en: 'Selected projects', ar: 'مشاريع مختارة' },
  },
  // Language shown first, and whether visitors can switch between English and Arabic.
  languages: { default: 'en', switcher: true },
  // `approach` is an optional NORTHLINE addition; the other flags come from the master.
  sections: { facilities: true, schedule: false, offers: false, gallery: true, approach: true },
};
