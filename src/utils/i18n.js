// Two-language helpers.
// Content values in src/config and src/data are { en, ar } objects; interface text lives in src/locales.
export const LANGUAGES = ['en', 'ar'];

// The text of a value in the chosen language. Plain strings are accepted, so older content keeps working.
export function pick(value, lang) {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  return value[lang] ?? value.en ?? '';
}

// Replaces {name} placeholders, for example fill('Join {name}', { name: 'Iron District' }).
export function fill(template, values) {
  return template.replace(/\{(\w+)\}/g, (match, key) => (values[key] ?? match));
}

// Arabic uses Western (Latin) digits, as most Lebanese businesses write prices and times.
export const localeFor = (lang) => (lang === 'ar' ? 'ar-LB-u-nu-latn' : 'en-US');
