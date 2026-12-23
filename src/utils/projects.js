import { getWhatsAppUrl } from './whatsapp.js';

// Helpers for the optional project fields on gallery entries.

export function projectTypes(projects) {
  return [...new Set(projects.map(({ type }) => type).filter(Boolean))];
}

export function filterProjects(projects, type) {
  return type ? projects.filter((project) => project.type === type) : projects;
}

// "Residential · Broummana · 2024", skipping any field that is not set.
export function projectMeta(project) {
  return [project.type, project.location, project.year].filter(Boolean).join(' · ');
}

export function getProjectInquiry(gym, project) {
  const message = `Project reference: ${project.title}\n${gym.inquiry} I’m interested in something similar.`;
  return { message, url: getWhatsAppUrl(gym, message) };
}
