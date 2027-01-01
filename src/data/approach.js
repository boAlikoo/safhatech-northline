// Studio philosophy and working steps. Optional NORTHLINE addition: remove the steps
// or set `sections.approach: false` in src/config/gym.js to hide the section.
export const approach = {
  title: { en: 'How we work', ar: 'طريقة عملنا' },
  statement: {
    en: 'Good architecture is quiet. We remove what is unnecessary so light, material and proportion can do the work.',
    ar: 'العمارة الجيدة هادئة. نزيل ما لا حاجة إليه ليؤدّي الضوء والمادة والتناسب دورهم.',
  },
  file: 'approach.webp',
  alt: { en: 'Perforated white facade above vertical timber cladding', ar: 'واجهة بيضاء مثقّبة فوق تكسية خشبية عمودية' },
  steps: [
    {
      id: 'listen', title: { en: 'Listen', ar: 'نصغي' },
      description: { en: 'We visit the site, understand how you live or work, and agree a brief, budget and timeline.', ar: 'نزور الموقع ونفهم طريقة عيشك أو عملك، ونتّفق على المتطلبات والميزانية والجدول الزمني.' },
    },
    {
      id: 'design', title: { en: 'Design', ar: 'نصمّم' },
      description: { en: 'Sketches, models and 3D views explore the options before we develop one clear concept.', ar: 'نستكشف الخيارات عبر الرسومات والمجسّمات والمشاهد الثلاثية الأبعاد قبل أن نطوّر فكرة واحدة واضحة.' },
    },
    {
      id: 'detail', title: { en: 'Detail', ar: 'نفصّل' },
      description: { en: 'Drawings, materials and specifications are completed so contractors can price and build accurately.', ar: 'نُنجز الرسومات والمواد والمواصفات ليتمكّن المقاولون من التسعير والتنفيذ بدقّة.' },
    },
    {
      id: 'build', title: { en: 'Build', ar: 'ننفّذ' },
      description: { en: 'We follow the work on site and resolve questions until the space is complete.', ar: 'نتابع العمل في الموقع ونجيب عن كل سؤال حتى يكتمل المكان.' },
    },
  ],
};
