import assert from 'node:assert/strict';
import { test } from 'node:test';
import { existsSync } from 'node:fs';
import { gym } from '../src/config/gym.js';
import { theme } from '../src/config/theme.js';
import { gallery } from '../src/data/gallery.js';
import { approach } from '../src/data/approach.js';
import { facilities } from '../src/data/facilities.js';
import { filterProjects, getProjectInquiry, projectMeta, projectTypes } from '../src/utils/projects.js';

const photoExists = (file) => existsSync(new URL('../src/assets/images/' + file, import.meta.url));

test('projects use the optional detail fields consistently', () => {
  for (const project of gallery) {
    for (const field of ['title', 'type', 'location', 'description']) {
      if (project[field] != null) assert.ok(typeof project[field] === 'string' && project[field].trim(), project.id + ' ' + field);
    }
    if (project.year != null) assert.ok(Number.isInteger(project.year) && project.year > 1900 && project.year < 2100, project.id);
    // A project shown with a caption needs a title; a description without a title would never be seen.
    if (project.description) assert.ok(project.title, project.id);
  }
  assert.equal(new Set(gallery.map(({ title }) => title)).size, gallery.length);
});

test('project filters and captions work, including photo-only gallery entries from the master', () => {
  const mixed = [
    { id: 'a', type: 'Residential', location: 'Batroun', year: 2023, title: 'A' },
    { id: 'b', type: 'Interiors', title: 'B' },
    { id: 'c', type: 'Residential', title: 'C' },
    { id: 'photo-only', file: 'x.webp', alt: 'Photo' },
  ];
  assert.deepEqual(projectTypes(mixed), ['Residential', 'Interiors']);
  assert.deepEqual(filterProjects(mixed, 'Residential').map(({ id }) => id), ['a', 'c']);
  assert.equal(filterProjects(mixed, '').length, 4);
  assert.equal(projectMeta(mixed[0]), 'Residential · Batroun · 2023');
  assert.equal(projectMeta(mixed[3]), '');
  assert.ok(projectTypes(gallery).length > 1, 'NORTHLINE shows more than one project type');
});

test('project inquiries name the project and stay a preview while the studio is a demo', () => {
  const draft = getProjectInquiry(gym, gallery[0]);
  assert.match(draft.message, new RegExp('^Project reference: ' + gallery[0].title));
  assert.ok(draft.message.includes(gym.inquiry));
  assert.equal(gym.demo, true);
  assert.equal(draft.url, null);
  const live = getProjectInquiry({ ...gym, demo: false, contacts: { whatsapp: '+961 70 000 000' } }, gallery[0]);
  assert.equal(new URL(live.url).pathname, '/96170000000');
});

test('approach section data is complete and its photo exists', () => {
  assert.ok(approach.title.trim() && approach.statement.trim());
  assert.ok(approach.steps.length > 0);
  assert.equal(new Set(approach.steps.map(({ id }) => id)).size, approach.steps.length);
  for (const step of approach.steps) assert.ok(step.title.trim() && step.description.trim(), step.id);
  if (approach.file) {
    assert.ok(approach.alt.trim());
    assert.ok(photoExists(approach.file), approach.file);
  }
});

test('demo contact settings never point at a real phone or WhatsApp number', () => {
  assert.equal(gym.contacts.whatsapp, '');
  assert.equal(gym.contacts.phone, '');
  if (gym.contacts.directions) assert.match(gym.contacts.directions, /^https:\/\//);
  assert.equal(facilities.length, 4);
  for (const key of ['red-dark', 'white', 'muted', 'ink-muted', 'line', 'paper-line', 'green']) assert.match(theme[key], /^#[0-9a-f]{6}$/i, key);
});
