# Hazel Sellote — Portfolio

Static portfolio site, built on the Haze Design System.

**Live:** https://hsellote.github.io

## Layout

Work, Process and About are separate pages, plus one case study per project.

- `/` is the home page and the Work page: hero, Selected work, Contact.
- `/process/` and `/about/` each hold their own content, then Contact.
- `/works/<id>/` is a case study. Each work card links to one.

A fixed left rail holds the nav; every section shares one left edge and widens
to `--work-max` so the card grid has room. Old `/#process` and `/#about` links
redirect to the new pages.

```
index.html        home page shell and section markup
process/, about/  generated pages — edit tools/pages/*.html instead
works/<id>/       generated case-study pages — do not edit by hand
script.js         all content (see below) + interactions + cover-motion SVG
style.css         hand-authored styling, tokens in :root, motion keyframes
haze/             Haze Design System source (Tailwind v4)
  input.css       entry point — imports tailwindcss + generated tokens
  *.generated.css colour tokens and @theme mapping, synced from HazeDesignSystem
dist/haze.css     build output — committed, see "Build" below
tools/            build-css.mjs, build-works.mjs, pages/ (Process and About)
assets/           images, favicon, resume PDF
```

## Content lives in `script.js`

The page ships mostly empty containers; `script.js` renders into them from
data arrays at the top of the file:

| Array      | Renders into  | What it is                           |
| ---------- | ------------- | ------------------------------------ |
| `PROJECTS` | `#work-cards` | Case studies — each has a live `url` |
| `WORDS`    | `#rotator`    | Rotating headline words              |

`PERSONAL` and `TALKS` are still in the file but **nothing renders them** — the
Personal Works and Events sections were removed from the page. The data, the
images and the CSS they used are all still here, so either section can come
back by re-adding its `<section>`, its nav link, and a `renderCards()` call in
the boot block at the bottom of `script.js`.

To add or edit a project, edit the `PROJECTS` array — not the HTML. Clicking a
card opens its case sheet, built from `summary`, `stats`, `did`, `tags`, `url`.

## Cover motion

Each project cover runs an animated SVG layer over its real screenshot. There
are nine kinds — `cursor`, `tap`, `scan`, `float`, `type`, `term`, `replay`,
`browse`, `docs` — picked per project by `motionKind()` in `script.js`: an explicit entry in `MOTION_BY_ID`
first, otherwise inferred from the project's `tags`.

`term` is the odd one out: instead of floating over the shot anywhere, its
coordinates are **registered to the terminal in `work-devportal.png`**, so a
highlight steps down that terminal's real lines under a blinking caret, the way
the Dev Portal's own landing page types itself out. It works because the card's
2400 x 1180 box and that 2000 x 983 shot share an aspect ratio, so `object-fit:
cover` crops almost nothing. Replace that screenshot and the overlay will drift
off the lines.

`replay` (NTV360) is registered too, and goes further: it replays the light-mode
half of a screen recording. The cursor stops where it stopped in the video, and
each click swaps in the chart title and axis labels cut from the matching frame.
Those crops, plus three chart tooltips, are packed in `assets/ntv360-states.png`.
All its coordinates are recording pixels (3360 wide), so `work-ntv360.png` and
the sprite have to be replaced together. Its colours ignore the site theme on
purpose, because the dashboard under it is always light.

`browse` (NTV360 Directory) works the same way from its own recording. It opens
the attention panel, then scrolls the whole dashboard, which was stitched from
the video into `assets/ntv360-directory-page.jpg`. Replace that file, the
`-panel.jpg` and `work-ntv360-directory.png` together.

`docs` (Component Pantry) walks through the docs site from a third recording.
Every page state is packed in `assets/component-pantry-pages.jpg`, which goes
with `work-component-pantry.png`. These three covers share one cursor with
Hazel's name on it, `recCursor()` in `script.js`.

Two things are easy to get wrong here:

- **The keyframes live in `style.css`, not in the SVG.** An SVG `<style>`
  inlined into HTML applies to the whole document, so per-card rules would
  collide between cards. `script.js` emits only shapes and class names.
- **Shapes are drawn big.** A card renders the 2400-unit viewBox at roughly
  360px, so anything under ~60 units vanishes. The pointer glyph is drawn at
  natural size inside a `scale(1.3)` group, which keeps the drift distances in
  the outer coordinate system.

Each card gets its own `--d` phase offset so a grid never animates in lockstep,
and every kind freezes under `prefers-reduced-motion`.

## Process and About pages

Edit `tools/pages/process.html` or `tools/pages/about.html`, then run
`npm run build:works`. Contact is copied from `index.html`, so rebuild after
changing it there too.

## Case-study pages

`tools/build-works.mjs` generates one page per project into `works/<id>/`, from
the same `PROJECTS` array the cards render from — one source of truth, so a
page can never drift from its card.

```bash
npm run build:works
```

**Never edit a file under `works/` by hand; the next build overwrites it.**
Edit `PROJECTS` in `script.js` and rebuild. `npm run build` does the CSS and the
pages together, and the generated pages are committed because Pages serves the
repo with no build step. Removing a project also deletes its stale page, so a
dropped project leaves no live URL behind.

Each page carries whatever that project has data for, and nothing it doesn't:
`summary` becomes the lede, `shot` the cover, `years`/`tags`/`role`/`mode` the
facts strip, `goal[]` the "Problem and goal" section (headed by `goalTitle`),
`did[]` the "What I did" section, `stats` the "In numbers" strip,
and `url` the "See it live" button. Projects with no `did[]` simply have no
"What I did" section rather than an empty heading.

## Build

There *is* a build step: `dist/haze.css` is compiled from `haze/input.css`
through Tailwind v4's PostCSS plugin.

```bash
npm install
npm run build      # build dist/haze.css once
npm run dev        # rebuild on change
npm run serve      # http://localhost:8777
```

`dist/haze.css` is committed on purpose. GitHub Pages serves this repo from
`main` at the root with no build step, so the compiled CSS has to be in the
repo. **Re-run `npm run build` and commit the result whenever you change
anything under `haze/`** — otherwise the live site keeps serving the old CSS.

`style.css` is hand-authored and needs no build.

## Design tokens

Colour tokens are generated in the sibling
[HazeDesignSystem](https://github.com/hsellote/HazeDesignSystem) repo. Pull the
latest in with:

```bash
npm run sync:tokens
```

This expects `../HazeDesignSystem` to exist next to this folder. Run
`npm run build` afterwards.

## Typefaces

Poppins, the body face, comes from Haze. **Open Sans does not** — it sets the
hero, card titles, the contact headline, the case-page titles and stat
figures, and every small label (dates, counts, the role line, the cursor's
name). It is exposed as `--display` in `style.css`; swap that one value to
change them all at once. Haze's JetBrains Mono is not used or loaded here. It falls back to the Haze sans rather than to a generic, so a failed
webfont lands on Poppins instead of on the system UI font.

This replaced Newsreader, a serif. Three things had to move with it, and they
are worth knowing if the face ever changes again:

- **Weight.** 500 in a display serif reads like 600 in a sans. Headlines are
  600 now; at 500 they looked underset.
- **Tracking.** A serif takes tighter tracking at display sizes than a sans.
  `-0.03em` went to `-0.02em`.
- **Card titles went 17px → 16px.** The 17px was compensating for Newsreader's
  small x-height. Open Sans has a large one, so 17px read a size too big
  beside the meta line under it.

`font-optical-sizing` was also dropped from those rules: Newsreader has an
optical-size axis and Open Sans does not, so the property was inert.

Site-level values alias onto those roles in the `:root` block at the top of
`style.css` — nothing there holds a literal brand colour, so the light/dark
swap and the contrast floor both come from the design system.

## Deploying

Pushing to `main` publishes. GitHub Pages is configured to serve the repository
root of `main`; a push triggers a rebuild automatically.

Because this repo is named `hsellote.github.io`, it is the account's user site
and is served at the domain root rather than under a project path.
