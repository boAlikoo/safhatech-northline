// Selected projects (the master's gallery). `file` and `alt` are the master fields.
// `title`, `type`, `location`, `year` and `description` are optional NORTHLINE additions:
// entries without them still display as plain photos. Text values are { en, ar };
// the project filter groups projects by the English `type`, so keep it identical for the same type.
export const gallery = [
  {
    id: 'cedar-slope-house', file: 'project-hillside.webp',
    alt: { en: 'Timber and stone house lit from within at night', ar: 'منزل من الخشب والحجر مضاء من الداخل ليلاً' },
    title: { en: 'Cedar Slope House', ar: 'منزل منحدر الأرز' },
    type: { en: 'Residential', ar: 'سكني' }, location: { en: 'Broummana', ar: 'برمانا' }, year: 2024,
    description: {
      en: 'A family house set into a wooded slope. Timber screens and a stone base frame long views toward the coast while keeping the bedrooms private from the road.',
      ar: 'منزل عائلي على منحدر حرجي. تؤطّر الحواجز الخشبية والقاعدة الحجرية الإطلالات البعيدة نحو الساحل، وتحافظ على خصوصية غرف النوم عن الطريق.',
    },
  },
  {
    id: 'batroun-shore-house', file: 'project-coastal.webp',
    alt: { en: 'Glass-walled single-storey house opening onto a pool terrace', ar: 'منزل من طابق واحد بجدران زجاجية ينفتح على شرفة مسبح' },
    title: { en: 'Batroun Shore House', ar: 'منزل شاطئ البترون' },
    type: { en: 'Residential', ar: 'سكني' }, location: { en: 'Batroun', ar: 'البترون' }, year: 2023,
    description: {
      en: 'A single-storey summer house arranged around a pool terrace. Deep roof overhangs shade the glazing, and the living spaces open fully to the outdoors.',
      ar: 'منزل صيفي من طابق واحد حول شرفة المسبح. تظلّل بروزات السقف العميقة الواجهات الزجاجية، وتنفتح مساحات المعيشة بالكامل على الخارج.',
    },
  },
  {
    id: 'achrafieh-apartment', file: 'project-apartment.webp',
    alt: { en: 'Dining area with a black table, grey chairs and a concrete staircase', ar: 'منطقة طعام بطاولة سوداء وكراسٍ رمادية ودرج خرساني' },
    title: { en: 'Achrafieh Apartment', ar: 'شقة الأشرفية' },
    type: { en: 'Interiors', ar: 'تصميم داخلي' }, location: { en: 'Achrafieh, Beirut', ar: 'الأشرفية، بيروت' }, year: 2024,
    description: {
      en: 'A complete interior for a duplex apartment. Partition walls were removed to open the dining room to the stair, with oak floors and a restrained grey palette.',
      ar: 'تصميم داخلي متكامل لشقة دوبلكس. أُزيلت الجدران الفاصلة لفتح غرفة الطعام على الدرج، مع أرضيات من خشب السنديان وألوان رمادية هادئة.',
    },
  },
  {
    id: 'sable-dining-room', file: 'project-restaurant.webp',
    alt: { en: 'Restaurant dining room with dark timber screens and warm pendant lights', ar: 'صالة مطعم بحواجز خشبية داكنة وإنارة معلّقة دافئة' },
    title: { en: 'Sable Dining Room', ar: 'مطعم سابل' },
    type: { en: 'Hospitality', ar: 'ضيافة' }, location: { en: 'Mar Mikhael, Beirut', ar: 'مار مخايل، بيروت' }, year: 2023,
    description: {
      en: 'An intimate restaurant interior with timber screens, banquette seating and layered lighting, designed for long evening dinners.',
      ar: 'تصميم داخلي حميم لمطعم بحواجز خشبية ومقاعد ممتدّة وإضاءة متعدّدة الطبقات، صُمّم لعشاءات مسائية طويلة.',
    },
  },
  {
    id: 'port-district-office', file: 'project-workplace.webp',
    alt: { en: 'Open-plan workspace with an exposed concrete ceiling and full-height windows', ar: 'مساحة عمل مفتوحة بسقف خرساني مكشوف ونوافذ بكامل الارتفاع' },
    title: { en: 'Port District Office', ar: 'مكتب منطقة المرفأ' },
    type: { en: 'Workplace', ar: 'مكاتب' }, location: { en: 'Beirut Central District', ar: 'وسط بيروت' }, year: 2022,
    description: {
      en: 'An open office on a former industrial floor. Exposed concrete, full-height glazing and one long shared table give a small team room to work together.',
      ar: 'مكتب مفتوح في طابق صناعي سابق. تمنح الخرسانة المكشوفة والزجاج بكامل الارتفاع وطاولة مشتركة طويلة فريقاً صغيراً مساحة للعمل معاً.',
    },
  },
  {
    id: 'faqra-mountain-suite', file: 'project-suite.webp',
    alt: { en: 'Bathroom with a marble wall, oak vanity and perforated screen', ar: 'حمّام بجدار رخامي وخزانة مغسلة من السنديان وحاجز مثقّب' },
    title: { en: 'Faqra Mountain Suite', ar: 'جناح فقرا الجبلي' },
    type: { en: 'Interiors', ar: 'تصميم داخلي' }, location: { en: 'Faqra', ar: 'فقرا' }, year: 2024,
    description: {
      en: 'A guest bathroom and dressing suite in a mountain retreat, combining veined marble, oak vanities and a perforated screen for privacy.',
      ar: 'حمّام وغرفة ملابس للضيوف في منزل جبلي، يجمعان الرخام المعرّق وخزائن السنديان وحاجزاً مثقّباً للخصوصية.',
    },
  },
];
