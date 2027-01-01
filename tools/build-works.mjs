/* Generates every page except the home page:
 *
 *   works/<id>/index.html   one case study per project
 *   process/index.html      body from tools/pages/process.html
 *   about/index.html        body from tools/pages/about.html
 *
 * The last two end with the Contact section, copied from index.html, so its
 * wording lives in one place.
 *
 * ---- Case studies ----
 *
 * The content comes from the PROJECTS array in script.js — the same data the
 * cards on the home page render from — so there is one source of truth and no
 * page can drift from its card. Re-run after editing PROJECTS:
 *
 *     npm run build:works
 *
 * Writing a page by hand instead would work right up until someone changes a
 * project's tags or years and forgets the second copy.
 */

import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'works');

/* ---- read PROJECTS out of script.js without running the browser code ---- */

function loadProjects() {
  const src = readFileSync(join(ROOT, 'script.js'), 'utf8');
  const cut = src.indexOf('const WORDS');
  if (cut < 0) throw new Error('script.js: could not find the end of the data block');
  // The data block is plain array literals, so it evaluates on its own.
  return new Function(src.slice(0, cut) + '; return PROJECTS;')();
}

const esc = (s) => String(s)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

/* Strip the typographic characters and markup that must not reach a <meta>. */
const meta = (s) => esc(String(s).replace(/\s+/g, ' ').trim()).slice(0, 320);

/* ---------------------------- shared chrome ----------------------------- */

/* `here` is the nav item to mark as current: work, process or about. */
const current = (id, here) => (id === here ? ' aria-current="true"' : '');

const NAV = (here) => `  <nav class="nav" aria-label="Primary">
    <a class="name" href="/">
      <img src="/assets/logo.jpg" alt="" />
      <span>Hazel Sellote</span>
    </a>
    <p class="role">UX Designer · Cebu City</p>
    <ul>
      <li><a href="/#work"${current('work', here)}>Work</a></li>
      <li><a href="/process/"${current('process', here)}>Process</a></li>
      <li><a href="/about/"${current('about', here)}>About</a></li>
    </ul>
    <ul>
      <li>
        <button class="copy-email" type="button" data-email="soriahazel16@gmail.com">
          <span class="when-idle">Email</span><span class="when-hover">Copy email</span><span class="when-done">Copied</span>
        </button>
      </li>
      <li><a href="https://www.linkedin.com/in/hazel-sellote-7252653bb/" target="_blank" rel="noopener">LinkedIn</a></li>
      <li><a href="/assets/hazel-sellote-resume.pdf" target="_blank" rel="noopener">Resume</a></li>
    </ul>
    <span class="sr-only" id="copy-status" role="status" aria-live="polite"></span>
  </nav>

  <button class="theme-toggle" id="theme-toggle" type="button" aria-label="Switch to dark mode">
    <svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
    <svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
  </button>`;

const HEAD = (title, description, here) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)}</title>
<meta name="description" content="${meta(description)}" />
<script>
  // Set the theme before first paint so the page never flashes the wrong one.
  (function () {
    var t = null;
    try { t = localStorage.getItem('hz-theme'); } catch (e) {}
    if (t !== 'dark' && t !== 'light') {
      t = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    if (t === 'dark') document.documentElement.classList.add('dark');
  })();
</script>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&family=Open+Sans:ital,wght@0,400..700;1,400..700&display=swap" />
<link rel="icon" type="image/png" href="/assets/favicon.png" />
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" />
<link rel="stylesheet" href="/dist/haze.css" />
<link rel="stylesheet" href="/style.css" />
</head>
<body>

<div class="page">

${NAV(here)}`;

const FOOT = `
  <footer class="footer">
    <span>© Hazel Sellote 2026</span>
    <span>Cebu City, Philippines · GMT+8</span>
  </footer>

</div>

<script src="/script.js"></script>
</body>
</html>
`;

const BACK_ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';

/* ------------------------------ a case page ----------------------------- */

function casePage(p) {
  const facts = [
    ['Timeline', p.years],
    ['Scope', (p.tags || []).join(', ')],
    ['Role', p.role],
    ['Engagement', p.mode]   // Team / Solo / Client / Concept — 'Team: Team' read badly
  ].filter(([, v]) => v);

  // Only the sections that this project actually has content for get a slot,
  // so no page carries an empty heading.
  const sections = [];
  if (p.goal && p.goal.length) sections.push(['goal', 'Problem and goal']);
  if (p.did && p.did.length) sections.push(['approach', 'What I did']);
  if (p.stats && p.stats.length) sections.push(['numbers', 'In numbers']);
  if (p.url) sections.push(['live', 'See it live']);
  sections.push(['talk', 'Let’s talk']);

  const toc = `  <nav class="toc" aria-label="On this page">
    <p class="toc-title">On this page</p>
    <ol>
${sections.map(([id, label]) => `      <li><a href="#${id}">${esc(label)}</a></li>`).join('\n')}
    </ol>
  </nav>`;

  const cover = p.shot
    ? `      <figure class="cover"><img src="/${esc(p.shot)}" alt="${esc(p.shotHint || p.name)}" /></figure>\n`
    : '';

  let body = '';

  if (p.goal && p.goal.length) {
    body += `
      <section class="cs" id="goal">
        <p class="cs-label">Problem and goal</p>
        <h2 class="cs-title">${esc(p.goalTitle || 'What it had to solve.')}</h2>
        <div class="prose">
${p.goal.map((g) => `          <p>${esc(g)}</p>`).join('\n')}
        </div>
      </section>
`;
  }

  if (p.did && p.did.length) {
    body += `
      <section class="cs" id="approach">
        <p class="cs-label">What I did</p>
        <h2 class="cs-title">How it came together.</h2>
        <div class="prose">
${p.did.map((d) => `          <p>${esc(d)}</p>`).join('\n')}
        </div>
      </section>
`;
  }

  if (p.stats && p.stats.length) {
    body += `
      <section class="cs" id="numbers">
        <p class="cs-label">In numbers</p>
        <h2 class="cs-title">What it adds up to.</h2>
        <div class="cs-stats">
${p.stats.map(([v, k]) => `          <div><b>${esc(v)}</b><span>${esc(k)}</span></div>`).join('\n')}
        </div>
      </section>
`;
  }

  if (p.url) {
    body += `
      <section class="cs" id="live">
        <p class="cs-label">See it live</p>
        <h2 class="cs-title">The work itself, still running.</h2>
        <div class="prose">
          <p>This one is public, so the quickest way to judge it is to open it.</p>
        </div>
        <div class="cta-actions">
          <a class="cta-btn primary" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.linkLabel || ('Visit ' + (p.host || 'the site') + ' ↗'))}</a>
        </div>
      </section>
`;
  }

  body += `
      <section class="cs cta" id="talk">
        <p class="cs-label">Let’s talk</p>
        <h2 class="cs-title">I’d love to tell you more on a call.</h2>
        <div class="prose">
          <p>There’s more to this project than fits on one page — the decisions, the trade-offs, and what I’d do next. Happy to walk you through it.</p>
        </div>
        <div class="cta-actions">
          <button class="cta-btn primary copy-email" type="button" data-email="soriahazel16@gmail.com"><span class="when-idle">Email me</span><span class="when-hover">Copy email</span><span class="when-done">Copied</span></button>
          <a class="cta-btn" href="/#work">All work</a>
        </div>
      </section>
`;

  return `${HEAD(p.name + ' — Hazel Sellote', p.summary || p.name, 'work')}

${toc}

  <main class="stack">
    <article id="top" class="case">
      <a class="back" href="/#work">${BACK_ARROW}All work</a>
      <h1 class="post-h1">${esc(p.name)}</h1>
${p.summary ? `      <p class="lede">${esc(p.summary)}</p>\n` : ''}${cover}      <dl class="facts case-facts">
${facts.map(([k, v]) => `        <div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('\n')}
      </dl>
${body}    </article>
  </main>
${FOOT}`;
}

/* ------------------------- the Process and About pages ------------------ */

function contactSection() {
  const home = readFileSync(join(ROOT, 'index.html'), 'utf8');
  const m = home.match(/ {4}<section id="contact"[\s\S]*?<\/section>\n/);
  if (!m) throw new Error('index.html: could not find the Contact section');
  // index.html links to its assets relatively; these pages sit one level down.
  return m[0].replace(/(href|src)="assets\//g, '$1="/assets/');
}

const PAGES = [
  ['process', 'Design process', 'How Hazel Sellote works, from discovery through handoff: discover, structure, systemise, design, ship.'],
  ['about', 'About', 'About Hazel Sellote, a Senior UI/UX Designer based in Cebu City, Philippines.']
];

function sitePage([id, title, description]) {
  const body = readFileSync(join(ROOT, 'tools', 'pages', id + '.html'), 'utf8');
  return `${HEAD(title + ' — Hazel Sellote', description, id)}

  <main class="stack">

${body}
${contactSection()}
  </main>
${FOOT}`;
}

/* -------------------------------- write --------------------------------- */

const projects = loadProjects();

// Clear out pages for projects that no longer exist, so a removed project
// does not leave a live URL behind.
if (existsSync(OUT)) {
  const keep = new Set(projects.map((p) => p.id));
  for (const dir of readdirSync(OUT)) {
    if (!keep.has(dir)) rmSync(join(OUT, dir), { recursive: true, force: true });
  }
}

let n = 0;
for (const p of projects) {
  const dir = join(OUT, p.id);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), casePage(p));
  n++;
}

for (const page of PAGES) {
  mkdirSync(join(ROOT, page[0]), { recursive: true });
  writeFileSync(join(ROOT, page[0], 'index.html'), sitePage(page));
}

console.log(`built ${n} case pages into works/, plus ${PAGES.map((p) => p[0] + '/').join(' and ')}`);
