# Customize NORTHLINE

Copy this `Source-Code/` folder for each client. Paths below are relative to it. The data files keep the Business Website master's names (`gym`, `facilities`, `gallery` and so on) so content can move between designs. Here, `facilities` means services and `gallery` means projects.

| Edit for each client | What belongs there |
| --- | --- |
| `src/config/gym.js` | Studio ID, name, logo, statement (`slogan`), description, introduction, location, address, timezone, hero photo, contacts, inquiry text, section titles and section visibility |
| `src/config/theme.js` | Colours and fonts |
| `src/data/facilities.js` | Services |
| `src/data/gallery.js` | Projects |
| `src/data/approach.js` | Philosophy statement, photo and working steps |
| `src/data/schedule.js` | Opening hours |
| `src/data/offers.js` | Offers (empty for NORTHLINE) |
| `src/assets/images/` | Local photos, referenced by file name |
| `public/favicon.svg`, `index.html` | Favicon, page title, description, share tags and font imports |

The layout lives in `src/App.jsx`, `src/components/` and `src/index.css`. Routine changes only need the files in the table.

## Languages (English and Arabic)

The site is bilingual, with a right-to-left Arabic layout. Every visible text value is an object with both languages:

```js
title: { en: 'Example title', ar: 'عنوان المثال' },
```

**The examples below show only the English text to keep them short.** Wherever an example shows `'…'` for a text field (names, titles, descriptions, labels, alt text, inquiry messages), write `{ en: '…', ar: '…' }`. IDs, file names, prices, dates, times and colours stay plain values. The tests fail if either language is missing.

- `languages: { default: 'en', switcher: true }` in `src/config/gym.js` sets the first-visit language and shows or hides the EN / AR button.
- The visitor's choice is saved in the browser under `safhatech:northline:preferences`.
- Interface text (menu, buttons, headings, labels) is in `src/locales/en.json` and `src/locales/ar.json`. Both files must have the same keys. Keep placeholders such as `{name}` in both.
- Arabic uses Noto Naskh Arabic (headings) and IBM Plex Sans Arabic (body), set as `display-ar` and `body-ar` in `src/config/theme.js`. Letter spacing is turned off in Arabic because it breaks joined letters.
- Dates and times use Latin digits in both languages. Arabic prices display as `$45`.

## 1. Identity and hero

```js
id: 'northline',
name: 'NORTHLINE',
logo: '',              // or '/logo.svg' placed in public/
slogan: 'Spaces shaped\nby light and\nrestraint.',  // \n starts a new line
description: 'An architecture and interior design studio in Beirut…',
introduction: 'We are a small studio of architects…',   // the Studio section
location: 'Beirut, LB',
address: 'Mar Mikhael, Beirut, Lebanon',
hero: { file: 'hero.webp', alt: 'Describe the photo' },
sectionTitles: { facilities: 'Services', gallery: 'Selected projects' },
sections: { facilities: true, schedule: false, offers: false, gallery: true, approach: true },
```

- A blank `logo` shows the name as a spaced wordmark.
- `membership` keeps the master's shape, `{ monthlyPrice: null, currency: 'USD' }`. A `null` price means no membership price is shown (this design does not display one).
- Setting a section flag to `false` hides that section and its menu link.
- `schedule: true` turns on the master's day-by-day hours section.
- `offers: true` shows any active entries in `offers.js`.

## 2. Colours and fonts

Colours live in `src/config/theme.js`. The key names come from the master, and `red` is the accent slot.

| Key | NORTHLINE value | Used for |
| --- | --- | --- |
| `canvas` | `#F4F1E9` ivory | Page background |
| `carbon` | `#252724` charcoal | Text, dark sections, buttons |
| `red` | `#737B65` olive | Accent: lines, dots |
| `red-dark` | `#5A6150` | Button hover, small accent text |
| `paper-line` | `#D8D2C7` stone | Lines on ivory |
| `ink-muted`, `muted` | | Secondary text on light and dark |
| `green` | | Open-now dot and numbers on dark |

- Keep `red` light enough for decoration only. Body text uses `carbon` or `ink-muted` for contrast.
- Fonts are Instrument Serif (headings) and Manrope (body). Arabic uses Noto Naskh Arabic (headings) and IBM Plex Sans Arabic (body) (`display-ar`, `body-ar`). If you change `display` or `body`, update the Google Fonts link in `index.html` to match.

## 3. Services

Each entry in `facilities.js` needs a unique `id`, `title`, `description`, a `file` in `src/assets/images/` and `alt` text. Four services fill one row on desktop.

```js
{ id: 'landscape', title: 'Landscape Design', description: 'Gardens, terraces and courtyards…', file: 'service-landscape.webp', alt: 'Planted stone terrace' }
```

## 4. Projects

Each entry in `gallery.js` needs `id`, `file` and `alt`. The other fields are optional:

```js
{
  id: 'cedar-slope-house', file: 'project-hillside.webp', alt: 'Timber and stone house lit at night',
  title: 'Cedar Slope House', type: 'Residential', location: 'Broummana', year: 2024,
  description: 'A family house set into a wooded slope…',
}
```

- **Filters:** they are built from the `type` values. Projects with the same `type` share a filter. Filters appear only when there are at least two types.
- **Detail dialog:** clicking a project opens it, and Previous/Next stay inside the current filter. A project without a `title` shows its photo only.
- **Layout:** on desktop the grid alternates wide and narrow images (7/5, then 5/7 columns). Use landscape photos at least 1400 px wide.
- **Honesty:** use only real projects and photos the client owns or has permission to use. Do not add projects, years or locations that did not happen.

## 5. Approach

```js
export const approach = {
  title: 'How we work',
  statement: 'Good architecture is quiet…',
  file: 'approach.webp', alt: 'Describe the photo',   // optional
  steps: [{ id: 'listen', title: 'Listen', description: '…' }],
};
```

Set `sections.approach: false` or empty `steps` to hide the section. A portrait photo suits the desktop layout.

## 6. Opening hours

In `src/data/schedule.js`, index 0 is Sunday and 6 is Saturday. Use `null` for closed days and 24-hour times. `timezone` in `gym.js` (for example `Asia/Beirut`) drives the open/closed status shown on the hero photo and the hours in the Contact section.

```js
const weekday = { opens: '09:00', closes: '18:00', sessions: [] };
export const schedule = [null, weekday, weekday, weekday, weekday, weekday, { opens: '10:00', closes: '14:00', sessions: [] }];
```

`sessions` is the master's list of timed blocks within a day. A studio can leave it empty.

## 7. Contacts and inquiries

Keep `demo: true` for the portfolio copy. All "Start a project" and "Ask about a similar project" buttons then open a preview with a copyable message, and nothing is sent.

For a real client:

1. Set `demo: false`.
2. Enter the verified WhatsApp number with country code, and the other links:

   ```js
   contacts: {
     whatsapp: '',   // e.g. '+961 70 000 000' (the client's verified number)
     phone: '',      // public number with country code
     instagram: '',  // full HTTPS profile URL
     directions: '', // full HTTPS Google Maps link
   },
   inquiry: 'Hello NORTHLINE, I’d like to discuss a new architecture or interior design project.',
   ```

3. The visitor still chooses whether to send the WhatsApp draft. Blank contact fields are hidden.
4. Project inquiries start with `Project reference: <title>` so the studio knows which work prompted the message.

The footer sentence "NORTHLINE is a fictional studio." appears only while `demo` is `true`.

## 8. Photos

- Save photos as WebP in `src/assets/images/`, about 1000 px wide for services and 1400–1700 px for the hero and projects, and keep each under roughly 300 KB.
- Write alt text that describes what is in the photo.
- The demo's Unsplash sources are listed in `README.md`.

## 9. Check before handover

1. Run `npm ci`, `npm test`, `npm run lint` and `npm run build`.
2. Run `npm run preview` and check:
   - phone, tablet and desktop widths
   - the mobile menu and Escape key
   - each project filter and the detail dialog with Previous/Next
   - the inquiry preview, or the WhatsApp draft recipient for a live client
   - the directions link
