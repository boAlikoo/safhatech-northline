# NORTHLINE — Architecture & Interior Design Studio

A one-page Business Website demo for NORTHLINE, a fictional architecture and interior design studio in Beirut, Lebanon. All names, projects, years and descriptions are demonstration content.

It is built on the Safhatech Business Website master (`Products/Gym-Landing-Page`, also used by Iron District). It uses the same files, field names and logic, with a new visual design and two optional additions approved by the founder:

- **Project details on gallery entries:** `title`, `type`, `location`, `year` and `description` (all optional).
- **A studio approach section:** `src/data/approach.js`.

Gallery entries without the new fields still display as plain photos, so content written for the master still works.

## Language

The page is in English and Arabic, like the Business Website master. Arabic uses a right-to-left layout and its own fonts, and the EN / AR button switches language. See the Languages section of the Customization Guide.

## Run locally

From this directory, with Node.js 22 LTS or newer:

```sh
npm ci
npm run dev
```

Before handover, run:

```sh
npm test
npm run lint
npm run build
npm run preview
```

The stack is React, JavaScript, Vite, Tailwind CSS and Lucide React. There is no backend and no environment variables. The static build is written to `dist/`. On Windows, Vite keeps its dependency cache in the system temp folder to avoid a Desktop rename issue.

## What the page includes

- **Header:** a sticky header with the NORTHLINE wordmark, section links, a "Start a project" button and a mobile menu (closes with Escape).
- **Hero:** the brand statement, a short description, and the live studio open/closed status in Beirut time.
- **Studio:** introduction and location.
- **Services:** four services with photos.
- **Selected projects:** an asymmetric grid with type filters (All, Residential, Interiors, Hospitality, Workplace).
  - Each project opens a detail dialog with the photo, type, location, year, description, Previous/Next buttons (arrow keys also work) and "Ask about a similar project".
- **How we work:** a philosophy statement, a photo and four steps.
- **Contact:** address, opening hours from `src/data/schedule.js`, a Google Maps directions link and a "Start a project" panel.
- **Footer:** links, and a note that the studio is fictional.
- **Inquiries:** while `demo: true`, every inquiry opens a preview with a copyable message and nothing is sent. With `demo: false` and a valid WhatsApp number, the same buttons open a WhatsApp draft.

The master's weekly schedule and offers sections are kept in the code but turned off in `src/config/gym.js`, because a design studio does not need them.

## Folder structure

| Path | Contents |
| --- | --- |
| `src/config/gym.js` | Studio name, statement, contacts, inquiry text, section titles and visibility |
| `src/config/theme.js` | Colours and fonts |
| `src/data/` | Services (`facilities.js`), projects (`gallery.js`), approach, opening hours (`schedule.js`), offers (empty) |
| `src/assets/images/` | Local WebP photos |
| `src/components/` | Header, project dialog, inquiry dialog, schedule and photo components |
| `src/utils/` | Opening hours, offers, WhatsApp and project helpers |
| `tests/` | `gym.test.js` from the master plus `northline.test.js` for the new fields |

See the [Customization Guide](./CUSTOMIZATION_GUIDE.md) for editing each file.

## Deployment

The project is a static Vite site that runs on its own.

1. Create a separate Git repository whose root is this `Source-Code` folder.
2. On Vercel (or any static host), use the Vite preset, install command `npm ci`, build command `npm run build` and output directory `dist`. No environment variables are needed.
3. The page has no client-side routes, so no rewrite rules are required.
4. After publishing, add an absolute `og:image` URL in `index.html` if a share image is wanted.
5. Check the live page on a phone.

Publishing and deployment need the founder's approval.

## Photography

All photos come from Unsplash and are used under the [Unsplash License](https://unsplash.com/license), which allows free commercial use without required attribution.

- They were downloaded from Unsplash's image CDN as resized WebP files. The planning photo was cropped to remove a logo printed on a shirt.
- They illustrate fictional NORTHLINE work and are not photos of real NORTHLINE or client projects.
- For a real studio, replace them with the client's own project photography.

Unsplash's website blocked automated page requests during this build, so **photographer names could not be retrieved**. Open each source link in a browser and add the photographer's name before publishing, if credit is wanted.

| File | Unsplash source |
| --- | --- |
| `hero.webp` | https://images.unsplash.com/photo-1600585154340-be6161a56a0c |
| `service-architecture.webp` | https://images.unsplash.com/photo-1523217582562-09d0def993a6 |
| `service-interiors.webp` | https://images.unsplash.com/photo-1600585154084-4e5fe7c39198 |
| `service-renovation.webp` | https://images.unsplash.com/photo-1517581177682-a085bb7ffb15 |
| `service-planning.webp` | https://images.unsplash.com/photo-1503387762-592deb58ef4e (cropped) |
| `project-hillside.webp` | https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b |
| `project-coastal.webp` | https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf |
| `project-apartment.webp` | https://images.unsplash.com/photo-1600607687920-4e2a09cf159d |
| `project-restaurant.webp` | https://images.unsplash.com/photo-1517248135467-4c7edcad34c4 |
| `project-workplace.webp` | https://images.unsplash.com/photo-1497366811353-6870744d04b2 |
| `project-suite.webp` | https://images.unsplash.com/photo-1600607688066-890987f18a86 |
| `approach.webp` | https://images.unsplash.com/photo-1600573472592-401b489a3cdc |

The design brief is in `../Design-References/DESIGN_BRIEF.md` and is not part of the app.

## Design and motion

An architect's drawing. A faint construction grid sits behind the hero copy. The heading rises line by line, and the hero photo opens like a shutter. Section labels draw out like dimension lines with end ticks. Service and project photos unveil upwards inside their frames. On desktop a round "View" chip follows the pointer over each project. The approach steps connect with a drawn line. The header steps out of the way while scrolling down and returns on scroll up or keyboard focus. Everything is static when the visitor prefers reduced motion.
