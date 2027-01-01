import { copyFile, cp, mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
import { createHash } from 'node:crypto';
import { unassigned, unassignedCard } from './projects/the-unassigned.mjs';

const source = (await readFile('index.html', 'utf8')).replaceAll('\r\n', '\n');

function between(start, end) {
  const first = source.indexOf(start);
  const last = source.indexOf(end, first + start.length);
  if (first === -1 || last === -1) throw new Error(`Missing portfolio markers: ${start} / ${end}`);
  return source.slice(first, last);
}

const dataSource = between('const MACARTHUR_BOOK_PAGES =', '/* ── MODAL ── */\n\nlet pageScrollY');
const { pdata, MACARTHUR_BOOK_PAGES, yemaCanvaEmbed } = runInNewContext(
  `${dataSource}\n({ pdata, MACARTHUR_BOOK_PAGES, yemaCanvaEmbed })`
);
pdata.theUnassigned = unassigned;
// Retired from the public portfolio; original source remains in index.html.
delete pdata.parislying;
const slugs = {
  theUnassigned: 'the-unassigned',
  yemaMoon: 'yema-moon-boutique',
  alpinerae: 'the-alpine-rae',
  greaterquiirylu: 'the-greater-quiirylu',
  watchdesign: 'watch-design',
  p1: 'macarthur',
  p6: 'bag-packshot',
  p7: 'overgrown',
};
const pages = Object.fromEntries(Object.entries(pdata).map(([id, project]) => [
  id, slugs[id] || project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
]));
if (Object.values(pages).some(slug => !slug) || new Set(Object.values(pages)).size !== Object.keys(pages).length) {
  throw new Error('Project URLs must have unique, nonempty slugs.');
}

const popup = between('<!-- MODAL -->\n<div class="modal-overlay"', '\n<script>');
const book = between('let macBookIndex = 0;', "document.addEventListener('keydown', e => {\n  const overlay");
const render = between('function openModal(id) {', "  const overlay = document.getElementById('modal-overlay');\n  const modalBody")
  .replace('function openModal(id)', 'function renderProject(id)')
  .replace('    if (m.video) {', "    if (m.anchor) div.id = m.anchor;\n    if (m.video) {")
  .replace('<iframe src="${m.video}"', '<iframe loading="lazy" src="${m.video}"')
  .replace('<img src="${m.src}"', '<img loading="lazy" decoding="async" src="${m.src}"')
  .replace("    pdfFrame.src = '';", "    pdfFrame.removeAttribute('src');") + '}';

const serialize = value => JSON.stringify(value).replaceAll('<', '\\u003c');
const escapeHTML = value => value.replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

const chromanoiseCard = "      <a class=\"game-coming-card reveal paris-project-card yema-project-card chromanoise-card\" href=\"/projects/chromanoise/\" aria-label=\"View CHROMANOISE game design document\" style=\"display:block\">\n        <div class=\"game-drive-crop\">\n          <img class=\"yema-cover\" src=\"/projects/chromanoise/assets/iris-hero-2.jpg\" alt=\"\" loading=\"lazy\" style=\"object-position:50% 45%\">\n        </div>\n        <div class=\"paris-video-shade\"></div>\n        <div class=\"paris-project-label\">\n          <span>CHARACTER DESIGN · GAME DESIGN DOCUMENT · GOBELINS 2026</span>\n          <h3>CHROMANOISE</h3>\n          <p>In a monochrome world where music is a crime, three rebels protect the last recorded sounds.</p>\n          <span class=\"paris-open-label\">VIEW GDD ↗</span>\n        </div>\n      </a>\n";

const eoyCard = "      <a class=\"game-coming-card reveal paris-project-card yema-project-card\" href=\"/projects/the-dress-that-contains-everything/\" aria-label=\"View The Dress That Contains Everything coming soon preview\" style=\"display:block\">\n        <div class=\"game-drive-crop\">\n          <img class=\"yema-cover\" src=\"/projects/the-dress-that-contains-everything/assets/atelier-0.jpg\" alt=\"Ornate Art Nouveau couture boutique at night\" loading=\"lazy\" decoding=\"async\">\n        </div>\n        <div class=\"paris-video-shade\"></div>\n        <div class=\"paris-project-label\">\n          <span>UNREAL ENGINE · END-OF-YEAR PROJECT · COMING SOON</span>\n          <h3>THE DRESS THAT CONTAINS EVERYTHING</h3>\n          <p>A couture atelier becomes a gateway to worlds shaped by paper, thread and porcelain.</p>\n          <span class=\"paris-open-label\">EXPLORE THE WORLDS ↗</span>\n        </div>\n      </a>\n";

const output = 'dist';
await mkdir(`${output}/projects`, { recursive: true });
await rm(`${output}/projects/paris-is-lying`, { recursive: true, force: true });
await copyFile('portrait.jpg', `${output}/portrait.jpg`);
await copyFile('projects/filters.js', `${output}/project-filters.js`);
await cp('projects/media', `${output}/assets/unassigned`, { recursive: true });
await cp('projects/chromanoise', `${output}/projects/chromanoise`, { recursive: true });
await cp('projects/the-dress-that-contains-everything', `${output}/projects/the-dress-that-contains-everything`, { recursive: true });
// Reassemble validated binary model chunks into lazy-loaded static GLBs.
const eoyModels = `${output}/projects/the-dress-that-contains-everything/models`;
const modelManifest = JSON.parse(await readFile(`${eoyModels}/manifest.json`, 'utf8'));
for (const model of modelManifest.models) {
  const buffers = [];
  for (const part of model.parts) {
    const bytes = await readFile(`${eoyModels}/${model.id}/${part.name}.bin`);
    if (bytes.length !== part.bytes || createHash('sha256').update(bytes).digest('hex') !== part.sha256) throw new Error('EOY chunk mismatch: ' + model.id + '/' + part.name);
    buffers.push(bytes);
  }
  const bytes = Buffer.concat(buffers);
  if (bytes.length !== model.bytes || bytes.toString('ascii',0,4) !== 'glTF' || createHash('sha256').update(bytes).digest('hex') !== model.sha256) throw new Error('EOY GLB mismatch: ' + model.id);
  await writeFile(`${eoyModels}/${model.id}.glb`, bytes);
  await rm(`${eoyModels}/${model.id}`, {recursive:true,force:true});
}

// 3D game box collection for the Game Design section. The flat cards stay as the fallback when WebGL is missing.
await cp('projects/gamebox/models', `${output}/assets/gamebox`, { recursive: true });
await copyFile('projects/gamebox/gamebox.bundle.js', `${output}/assets/gamebox/gamebox.js`);
await copyFile('projects/gamebox/gamebox.css', `${output}/assets/gamebox/gamebox.css`);
const gameStage = (await readFile('projects/gamebox/stage.html', 'utf8')).replaceAll('\r\n', '\n');
// Artbook editions of the GDDs: one page per project, the same markup prints to the downloadable PDF (see scripts/artbook-pdf.py).
await cp('projects/artbook', `${output}/assets/artbook`, { recursive: true, filter: file => !file.endsWith('.html') });
for (const [slug, title] of [['chromanoise', 'Chromanoise'], ['the-unassigned', 'The Unassigned'], ['yema-moon-boutique', 'YEMA Moon Boutique']]) {
  const sheets = await readFile(`projects/artbook/${slug}.html`, 'utf8');
  await mkdir(`${output}/projects/${slug}/artbook`, { recursive: true });
  await writeFile(`${output}/projects/${slug}/artbook/index.html`, `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}, artbook | Jen Chau</title><meta name="description" content="Interactive artbook and game design document of ${title} by Jen Chau, with a PDF edition.">
<link rel="stylesheet" href="/assets/artbook/artbook.css"><link rel="stylesheet" href="/assets/artbook/${slug}.css"></head><body>
<nav class="bar" aria-label="Artbook"><a class="home" href="/#game-work">‹ Portfolio</a><span class="sp"></span><a class="opt" href="/projects/${slug}/">Full document</a><a class="dl" href="/assets/artbook/pdf/${slug}.pdf" download="${title} - Jen Chau.pdf">Download PDF</a></nav>
<main class="book">
${sheets}</main>
<script type="module" src="/assets/artbook/artbook.js"></script></body></html>
`);
}
await cp('projects/papercut/img', `${output}/assets/papercut`, { recursive: true });
await copyFile('projects/papercut/papercut.js', `${output}/assets/papercut/papercut.js`);
await copyFile('projects/papercut/papercut.css', `${output}/assets/papercut/papercut.css`);
const paperStage = (await readFile('projects/papercut/stage.html', 'utf8')).replaceAll('\r\n', '\n');
function addPaperStage(html) {
  const mark = '    <div class="projects-grid" id="projects-grid-main">';
  if (html.split(mark).length !== 2) throw new Error('Missing Digital Fashion grid');
  return html.replace(mark, () => paperStage + mark);
}
const gameHead = `<link rel="stylesheet" href="/assets/papercut/papercut.css">
<script>document.documentElement.classList.add('pc-on')</script>
<link rel="stylesheet" href="/assets/gamebox/gamebox.css">
<script>try{if(document.createElement('canvas').getContext('webgl2'))document.documentElement.classList.add('gb-on')}catch(e){}</script>
`;
function addGameBoxes(html) {
  const first = html.indexOf(eoyCard);
  const end = html.indexOf('\n    </div>\n\n    <!-- VISUAL MERCHANDISING', first);
  if (first === -1 || end === -1) throw new Error('Missing Game Design cards');
  return html.slice(0, first) + gameStage + '      <div class="gb-cards">\n' + html.slice(first, end) + '\n      </div>' + html.slice(end);
}

await copyFile('projects/design-docs.css', `${output}/projects/design-docs.css`);
await copyFile('projects/responsive.css', `${output}/projects/responsive.css`);
// Visual Merchandising is off the homepage at Jen's request (Jan 2027). Its cards stay in index.html and its project pages
// stay reachable by link: drop this call from the homepage write to bring the section back.
function hideVisualMerchandising(html) {
  const first = html.indexOf('    <!-- VISUAL MERCHANDISING / SPATIAL DESIGN -->'), end = html.indexOf('    <!-- LUXURY PRODUCT PACKSHOT -->');
  const button = '<button class="category-btn" data-cat="vm">VISUAL MERCHANDISING</button>';
  if (first === -1 || end < first || !html.includes(button)) throw new Error('Missing Visual Merchandising section');
  return (html.slice(0, first) + html.slice(end)).replace(button, '')
    .replace(/(work-category-kicker">)0([3-6])( \/)/g, (_, open, n, rest) => `${open}0${n - 1}${rest}`);
}
const handheld = '<link rel="stylesheet" href="/projects/responsive.css">';

const homepageData = Object.fromEntries(Object.entries(pdata).map(([id, project]) => [
  id, {
    projectBook: Boolean(project.projectBook),
    pdfEmbed: Boolean(project.pdfEmbed),
    media: project.media.some(item => item.video) ? [{ video: true }] : [],
  },
]));
const retiredCard = /^      <div class="game-coming-card reveal paris-project-card"[^\n]*openModal\('parislying'\)[^\n]*\n[\s\S]*?^      <\/div>\n/gm;
if ([...source.matchAll(retiredCard)].length !== 1) throw new Error('Expected one retired project card');
const homepage = source
  .replace(retiredCard, '')
  .replace(popup, '')
  .replace(between('  <ul class="nav-links">', '  </ul>'), `  <ul class="nav-links">
    <li><a href="#about">ABOUT</a></li>
    <li><a href="#projects">PROJECTS</a></li>
    <li><a href="#experience">EXPERIENCES</a></li>
    <li><a href="#education">EDU</a></li>
    <li><a href="#recs">REFERENCES</a></li>
    <li><a href="#contact">CONTACT</a></li>
`)
  .replace('<div class="reveal" id="education">', '<div class="reveal">')
  .replace('<div class="subsec-header edu-h">', '<div class="subsec-header edu-h" id="education">')
  .replace(between('/* CATEGORY BUTTONS:', '</script>'), '')
  .replace('<nav class="category-nav"', '<div class="work-browser"><nav class="category-nav"')
  .replace('<!-- SPECIALIZED PORTFOLIOS -->', '</div>\n\n<!-- SPECIALIZED PORTFOLIOS -->')
  .replace('</body>', '<script type="module" src="/project-filters.js"></script>\n</body>')
  .replace('</head>', `<style>
body { overflow-x: clip; }
:is(#about, #experience, #education, #recs, #contact) {
  scroll-margin-top: calc(var(--header-height, 6rem) + 0.5rem);
}
@media (max-width: 680px) {
  body > nav:first-of-type { flex-direction: column; gap: 0.35rem; padding: 0.5rem 0.65rem; }
  .nav-logo br, .nav-logo .l2 { display: none; }
  .nav-logo .l3 { margin-left: 0.6rem; }
  .nav-links { width: 100%; flex-wrap: wrap; justify-content: center; gap: 0 0.65rem; }
  .nav-links a { display: block; padding: 0.65rem 0; }
}
.work-browser .category-nav { top: var(--header-height, 0px); }
.work-browser .work-category[hidden] { display: none !important; }
.work-browser .work-category { scroll-margin-top: calc(var(--header-height, 0px) + var(--filter-height, 0px) + 1rem); }
.work-browser .projects { scroll-margin-top: calc(var(--header-height, 0px) + var(--filter-height, 0px)); }
@media (max-width: 650px) {
  .work-browser .category-btn { flex: 0 0 auto; }
}
</style>
${handheld}</head>`)
  .replace('      <div class="game-coming-card reveal paris-project-card yema-project-card"', match => eoyCard + chromanoiseCard + unassignedCard + match)
  .replace('aria-label="View YEMA Moon Boutique project"', 'aria-label="View YEMA Moon Boutique art direction and experience design document"')
  .replace('<h3>YEMA MOON BOUTIQUE</h3>\n          <p>A playable watch boutique on the Moon, where the watch you wear changes what you can do.</p>\n          <span class="paris-open-label">VIEW PROJECT ↗</span>', '<h3>YEMA MOON BOUTIQUE</h3>\n          <p>A playable watch boutique on the Moon, where the watch you wear changes what you can do.</p>\n          <span class="paris-open-label">VIEW DESIGN DOCUMENT ↗</span>')
  .replace(dataSource, () => `const pdata = ${serialize(homepageData)};\nconst yemaCanvaEmbed = ${serialize(yemaCanvaEmbed)};\n\n`)
  .replace(between('let macBookIndex = 0;', '/* ── PDF MODAL ── */\nconst pdfLinks'), () => `
const projectURLs = ${serialize(pages)};
function openProject(id) {
  if (Object.hasOwn(projectURLs, id)) window.location.assign('/projects/' + projectURLs[id] + '/');
}

`)
  .replaceAll("  if (!document.getElementById('modal-overlay').classList.contains('active')) ", '  ')
  .replace('  else closeModal();\n', '')
  .replaceAll('openModal', 'openProject')
  .replace('    Mobile support is still being improved, and some navigation features may not work as intended.\n', '    Tap a project to open its own page.\n')
  .replace('<strong>For the best experience, please view this portfolio on a desktop or laptop.</strong>', '<strong>Explore the portfolio on any screen.</strong>')
  .replace("    if (!project) return;\n", `    if (!project) return;

    const view = card.querySelector('button.view-btn');
    if (view) {
      const link = document.createElement('a');
      link.className = view.className;
      link.textContent = view.textContent;
      link.href = '/projects/' + projectURLs[projectId] + '/';
      link.style.textDecoration = 'none';
      link.addEventListener('click', event => event.stopPropagation());
      view.replaceWith(link);
    }
`);
await writeFile(`${output}/index.html`, hideVisualMerchandising(addPaperStage(addGameBoxes(homepage)))
  .replace('</head>', () => gameHead + '</head>')
  .replace('</body>', () => `<script type="module">import('/assets/papercut/papercut.js').catch(e=>{console.error(e);document.documentElement.classList.remove('pc-on')});if(document.documentElement.classList.contains('gb-on'))import('/assets/gamebox/gamebox.js').catch(e=>{console.error(e);document.documentElement.classList.remove('gb-on')})</script>\n</body>`));

const head = between('<!DOCTYPE html>', '</head>');
const markup = popup
  .replace('<!-- MODAL -->\n<div class="modal-overlay" id="modal-overlay" onclick="handleOverlayClick(event)">\n  <div class="modal" id="modal">', '<main class="project-page">')
  .replace('<h2 class="modal-title" id="modal-title"></h2>', '<h1 class="modal-title" id="modal-title"></h1>')
  .replace('<button class="modal-close" id="modal-close-btn" onclick="closeModal()">✕ CLOSE</button>', '<a href="/#projects" class="modal-close" id="modal-close-btn">‹ ALL PROJECTS</a>')
  .replace(/  <\/div>\n<\/div>\n*$/, '</main>\n');

for (const [id, project] of Object.entries(pdata)) {
  const slug = pages[id];
  if (["theUnassigned", "yemaMoon"].includes(id)) {
    await cp(`projects/${slug}`, `${output}/projects/${slug}`, { recursive: true });
    continue;
  }
  const projectHead = head.replace(/<title>.*<\/title>/, () => `<title>${escapeHTML(project.title)} | Jen Chau</title>`);
  let projectMarkup = markup.replace(
    '<h1 class="modal-title" id="modal-title"></h1>',
    () => `<h1 class="modal-title" id="modal-title">${escapeHTML(project.title)}</h1>`
  );
  if (project.intro) {
    projectMarkup = projectMarkup.replace(
      '<div class="modal-media-grid"',
      match => `<div class="project-intro">${project.intro}</div>\n      ${match}`
    );
  }
  const page = `${projectHead}
<style>
.project-page {
  position: relative;
  max-width: 1100px;
  margin: 0 auto;
  min-height: 100vh;
  background: var(--bg2);
}
.project-intro { max-width: 72ch; margin-bottom: 2rem; color: var(--grey-2); line-height: 1.65; }
.project-intro p + p { margin-top: 0.55rem; }
.project-intro a { color: var(--grey-1); }
.project-page .modal-header { overflow-wrap: anywhere; }
.project-page .modal-close { text-decoration: none; padding: 1rem 0.75rem; }
.project-page .modal-body { overflow: visible !important; touch-action: auto; }
.project-page .modal-info > * { min-width: 0; }
.project-page .modal-body iframe { max-width: 100%; }
</style>
${handheld}
</head>
<body>
${projectMarkup}
<script>
const pdata = ${serialize({ [id]: project })};
const MACARTHUR_BOOK_PAGES = ${serialize(project.projectBook ? MACARTHUR_BOOK_PAGES : [])};
${book}
${render}
renderProject(${serialize(id)});
if (MACARTHUR_BOOK_PAGES.length) {
  document.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') setMacBookPage(macBookIndex - 1);
    if (event.key === 'ArrowRight') setMacBookPage(macBookIndex + 1);
  });
}
</script>
</body>
</html>
`;
  await mkdir(`${output}/projects/${slug}`, { recursive: true });
  await writeFile(`${output}/projects/${slug}/index.html`, page);
}
console.log(`Built homepage and ${Object.keys(pages).length + 2} project pages.`);

