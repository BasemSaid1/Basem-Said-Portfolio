# Basem Said — Portfolio

A front-end portfolio site. One monochrome look in two themes (near-black dark,
near-white light), built around large type: Space Grotesk for display, Manrope
for body text.

No backend, no API, no database. Everything is static files.

## Stack

- React 18 + Vite 6
- Tailwind CSS 3 with CSS-variable colour tokens (`src/index.css` + `tailwind.config.js`)
- React Router 6: `/`, `/work`, `/about`, `/contact`, plus a 404 page
- Fonts self-hosted through `@fontsource-variable` (no Google Fonts request at runtime)

No animation library, no runtime animation dependency.

## The hero

- Small `HELLO, I'M` eyebrow, then the name set as large as the viewport allows.
  Each letter lifts in on load with a small stagger.
- Under it, a role line that cycles through Full Stack Developer, MERN Stack
  Developer, Backend Developer and Frontend Developer. The words slide
  vertically in brackets instead of typing.
- A technology carousel: React, Next.js, Node.js, Express, NestJS, MongoDB,
  MySQL, Redis and TypeScript as logo marks in their own brand colours, in an
  endless horizontal track drifting slowly. Names appear on hover; on touch
  screens they stay visible. Brands that are near-black (Next.js, Express) fall
  back to the text colour so they stay visible in the dark theme.
- One short intro paragraph, then two buttons: `VIEW MY PROJECTS` and
  `LET'S TALK`. Both are magnetic: they lean toward the cursor.
- A very soft light follows the cursor across the background.

Logo paths and brand colours live in `src/data/tech.js`, so adding a technology
is a one-line edit.

## Navigation

A floating pill at the top: the name on the left, Home / About / Work / Contact
in the middle, the theme toggle on the right. On mobile it collapses to the
name, the toggle and a menu button that opens a full solid screen (no page
showing through).

## Motion

Everything is small and purposeful, and all of it turns off under
`prefers-reduced-motion: reduce`:

- Sections, cards, skill rows and timeline rows fade and lift in the first time
  they come near the viewport (`[data-reveal]` plus a scroll check in
  `src/components/Layout.jsx`; stagger per item via a `--d` delay).
- The hero name letters, the cycling role line, the technology carousel.
- Magnetic buttons (`src/components/Magnetic.jsx`).
- The project slider moves on click, swipe or arrow keys.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build
```

Node 18+ is fine (built on Node 22).

## Themes

Both themes are the same black-and-white palette inverted. Dark is the default:
near-black background, off-white text, white accent. Light is near-white
background, near-black text, black accent.

The toggle sits in the navbar and saves the choice in `localStorage` under
`theme`. On a first visit, with nothing saved, the site follows the visitor's
`prefers-color-scheme`. A small inline script in `index.html` sets the theme
before paint, so there is no flash.

Colour tokens live in `src/index.css` as RGB triples: `--bg`, `--surface`,
`--surface2`, `--text`, `--muted`, `--accent`, `--line`. Change them in `:root`
(light) and `.dark` (dark). `--accent` is deliberately the text colour: the site's
own interface is black and white, and colour comes from the content itself, the
technology logos and the project screenshots.

## Where the content lives

| File | What it holds |
| --- | --- |
| `src/data/site.js` | name, role, contact links, hero paragraph, skills, experience |
| `src/data/projects.js` | the 26 projects: title, category, one line, screenshot, live/code links |
| `src/data/tech.js` | the technology carousel: name, brand colour, logo path |
| `public/images/` | project screenshots (WebP) |

Edit those files and the whole site updates: cards, filters, counts, featured
rail, project modal.

His portrait sits on the About page (`src/assets/basem.jpg`), in a rounded frame with
a caption; swap that file to change it. Under it the three stack layers sit as a
single row of columns, not a stack.

## Skills and experience

Skills are a horizontal slider: one card per group, each with the full list, with
arrows, a `01 / 04` counter and a progress line. It snaps and swipes on touch.
Add a group or an item in `src/data/site.js` and the slider picks it up.

Experience is a timeline: year and type on top, role in display type, place under
it, with a dot on the rail. Entries live in `timeline` in `src/data/site.js`.

## Project slider

Home shows the featured projects as a slider at every screen size, with prev /
next arrows and dot indicators. `/work` (titled "Work") shows the full 26 as
a grid on desktop and as the same slider below `lg`, where the dots become a
progress line with an `04 / 26` counter. Cards snap, and touch, trackpad and
arrow buttons all work. Component: `src/components/ProjectRail.jsx`.

## Footer

Centred and minimal: the email, one row of small social buttons, then a
`2026 Basem Said` line. No page links.

## Contact form

There is no server, so the form composes the message in the browser and opens
either WhatsApp (`wa.me` with the text pre-filled) or the visitor's mail app
(`mailto:`). Nothing is stored anywhere.

## Deploy

**Vercel** — import the repo, framework preset "Vite", build `npm run build`,
output `dist`. `vercel.json` already contains the SPA rewrite.

If the project shows a Vercel login page to visitors, turn off Deployment
Protection: Project → Settings → Deployment Protection → Vercel Authentication
→ Disabled.

**Netlify** — build `npm run build`, publish `dist`. `public/_redirects`
handles the SPA fallback.

**GitHub Pages** — set `base: "/<repo-name>/"` in `vite.config.js` and switch
`BrowserRouter` to `HashRouter` in `src/main.jsx`.
