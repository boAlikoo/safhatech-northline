import { pick } from './i18n.js';
import { getWhatsAppUrl } from './whatsapp.js';

// Helpers for the optional project fields on gallery entries.
// Text fields may be plain strings or { en, ar } objects.

// Projects are grouped by the English type, so the active filter survives a language switch.
export const typeKey = (type) => (typeof type === 'string' ? type : type?.en ?? '');

// The distinct project types, as English keys, in the order they first appear.
export function projectTypes(projects) {
  return [...new Set(projects.map(({ type }) => typeKey(type)).filter(Boolean))];
}

// The visible label for a type key in the chosen language.
export function typeLabel(projects, key, lang = 'en') {
  return pick(projects.find((project) => typeKey(project.type) === key)?.type, lang) || key;
}

export function filterProjects(projects, key) {
  return key ? projects.filter((project) => typeKey(project.type) === key) : projects;
}

// "Residential · Broummana · 2024", skipping any field that is not set.
export function projectMeta(project, lang = 'en') {
  return [pick(project.type, lang), pick(project.location, lang), project.year].filter(Boolean).join(' · ');
}

// `reference` and `closing` let a design (and language) word the message for its own items.
export function getProjectInquiry(gym, project, { lang = 'en', reference = 'Project reference', closing = 'I’m interested in something similar.' } = {}) {
  const message = `${reference}: ${pick(project.title, lang)}\n${pick(gym.inquiry, lang)} ${closing}`;
  return { message, url: getWhatsAppUrl(gym, message) };
}
