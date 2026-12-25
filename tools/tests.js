/* Builds the printable practice tests: /tests/ (every subject), /tests/<subject>/ and, for each world of each subject,
   /tests/<subject>/<world>-a/ and /tests/<subject>/<world>-b/.

   Where the questions come from: every lab chapter carries a practice list (more:[...]) with two questions for each idea.
   Test A takes the first question of each idea and Test B the second, in chapter order. The labs are only read, never changed.

   Run alone, from the learnwithfamza folder:   node tools/tests.js   then   node tools/make-pdfs.js   (the PDF files)
   Or from the main build:   const tests = require('./tests.js')({ SITE, BASE, head, foot, crumbs });   pages.push(...tests.pages);
   Given head, foot and crumbs the pages wear the site's own menu and footer. Run alone, they borrow the menu and footer of a page
   that is already built (about/index.html), so nothing here depends on how build.js is written.

   This file writes only inside tests/. It never deletes a PDF: tools/make-pdfs.js looks after those. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'tests');
const NAME = 'Learn with Famza';
const LABS_DIR = process.env.LABS_DIR || path.join(ROOT, '..');

/* the subjects, in the order they are listed. dir = the lab's folder beside this one */
const SUBJECTS = [
  { key: 'physics', dir: 'physics-lab', label: 'Physics' },
  { key: 'maths', dir: 'maths-lab', label: 'Maths' },
  { key: 'pakistan', dir: 'pakistan-studies-lab', label: 'Pakistan Studies' },
  { key: 'english', dir: 'english-lab', label: 'English' },
  { key: 'geography', dir: 'geography-lab', label: 'Geography' },
  { key: 'coding', dir: 'coding-lab', label: 'Coding' },
  { key: 'biology', dir: 'biology-lab', label: 'Biology' },
  { key: 'chemistry', dir: 'chemistry-lab', label: 'Chemistry' },
  { key: 'money', dir: 'money-lab', label: 'Money' },
  { key: 'history', dir: 'history-lab', label: 'World History' },
  { key: 'business', dir: 'business-lab', label: 'Business' },
  { key: 'urdu', dir: 'urdu-lab', label: 'Urdu' },
  { key: 'arabic', dir: 'arabic-lab', label: 'Arabic' }
];
/* Physics Lab keeps its world names in js/brain.js (NEXT.WORLDS), not in a pack.js. This copy is used only if that cannot be read */
const PHYSICS_WORLDS = [['mfe', 'Move, Push & Power'], ['heat', 'Hot & Tiny'], ['wave', 'Waves, Light & Sound'], ['elec', 'Sparks & Magnets'],
  ['atom', 'Inside the Atom'], ['space', 'Space'], ['sci', 'Scientist Skills']];

/* Practice questions that do not make sense on paper, away from the chapter. Each entry: chapter id -> { place in the more list:
   [how the question starts, why it is left out] }. The start of the question is checked, so a rewritten question is never dropped by mistake. */
const SKIP = {
  physics: {
    'elec-motor': { 0: ['In the toy, push =', 'it works from the toy on the screen'] },
    'space-universe': { 2: ['The toy cloth doubles', 'it works from the toy on the screen'] },
    'sci-pendulum': { 1: ['Noor lets the pigeon go', 'the pigeon is the pendulum only in the story'] }
  },
  pakistan: {
    'w3-climate': { 0: ['At the foot of a mountain it is 20', 'it asks for “the rounded rule” without giving the rule'] }
  },
  coding: {
    'cs-cpu': { 5: ['The tower’s tiny brain has 100 cards', 'its explanation points back at the story'] }
  }
};
/* lines added under the instructions of a test when one of its questions needs them (the pattern is looked for in the questions):
   a name or a thing from the story that a child may have forgotten */
const NOTES = { coding: [
  [/\bBolt\b/, 'Bolt is a robot. He does exactly what his plan says, one step at a time.'],
  [/\btower[’']s\b/, 'The tower in some questions is a small computer. Each card is one instruction for it.']
] };
/* a question that names the toy is left out even if it is not in the list above */
const NEEDS_TOY = /\bin the toy\b|\bthe toy (cloth|screen)\b/i;

const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const jsonld = o => JSON.stringify(o).replace(/</g, '\\u003c');
const slugify = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/['’]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const plural = (n, one, many) => `${n} ${n === 1 ? one : (many || one + 's')}`;

/* ---------- reading a lab ---------- */
/* anything the chapter files call that is not a chapter, an idea or a word is swallowed. If a swallowed value is ever used
   inside a question's text it leaves this mark, and that question is left out */
const HOLE = '\u27e6?\u27e7';
function sink() {
  const f = function () { return p; };
  const p = new Proxy(f, { get: (t, k) => k === Symbol.toPrimitive ? () => HOLE : k === 'length' ? 0 : p, apply: () => p, construct: () => p });
  return p;
}
function readLab(sub) {
  const dir = path.join(LABS_DIR, sub.dir);
  const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  const files = [...html.matchAll(/src="(js\/ep-[^"?]+\.js)/g)].map(m => m[1]);
  const words = {}, episodes = [], failed = [];
  const PL = new Proxy({ word: w => { if (w && w.id) words[w.id] = w; } }, { get: (t, k) => k in t ? t[k] : sink() });
  const NEXT = new Proxy({ episode: e => { if (e && e.id) episodes.push(e); } }, { get: (t, k) => k in t ? t[k] : sink() });
  for (const f of files) {
    const box = new Proxy({ PL, NEXT, Math, JSON, String, Number, Array, Object, console, parseInt, parseFloat, isNaN },
      { has: () => true, get: (t, k) => k in t ? t[k] : (k === Symbol.unscopables ? undefined : sink()) });
    try { vm.runInNewContext('with(this){' + fs.readFileSync(path.join(dir, f), 'utf8') + '\n}', box, { filename: f }); }
    catch (e) { failed.push(`${sub.dir}/${f}: ${e.message}`); }
  }
  if (failed.length) throw new Error('could not read ' + failed.join('; '));
  /* the Partition chapter is a quiet, sad story: it is never turned into a paper test */
  for (let i = episodes.length - 1; i >= 0; i--) if (episodes[i].id === 'w11-carried') episodes.splice(i, 1);
  if (!episodes.length) throw new Error(`${sub.dir}: no chapters found`);

  /* world names, in story order */
  let worlds = null;
  try {
    const packFile = path.join(dir, 'js', 'pack.js');
    if (fs.existsSync(packFile)) {
      const w = { window: {} };
      vm.runInNewContext(fs.readFileSync(packFile, 'utf8'), w);
      worlds = w.window.PACK.worlds.map(x => [x.id, x.name]);
    } else {
      const m = fs.readFileSync(path.join(dir, 'js', 'brain.js'), 'utf8').match(/NEXT\.WORLDS\s*=\s*(\[[\s\S]*?\]);/);
      if (m) worlds = vm.runInNewContext('(' + m[1] + ')').map(x => [x.id, x.name]);
    }
  } catch (e) { worlds = null; }
  if (!worlds || !worlds.length || worlds.some(w => !w[0] || !w[1])) worlds = sub.key === 'physics' ? PHYSICS_WORLDS : null;
  if (!worlds) throw new Error(`${sub.dir}: no world names found (js/pack.js)`);
  const lost = episodes.filter(e => !worlds.some(w => w[0] === e.world)).map(e => e.id);
  if (lost.length) throw new Error(`${sub.dir}: chapters in no known world: ${lost.join(', ')}`);
  return { words, episodes, worlds };
}

/* ---------- choosing and tidying the questions ---------- */
function makeText(words) {
  return t => String(t == null ? '' : t)
    .replace(/\{\{([^}|]+)\|([^}]+)\}\}/g, '$2')
    .replace(/\{\{([^}]+)\}\}/g, (m, id) => (words[id] && words[id].w) || id.replace(/-/g, ' '))
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\s+/g, ' ').trim();
}
const optText = o => typeof o === 'string' ? o : (o && o.t);
function kind(q) {
  if (!q || typeof q.q !== 'string' || !q.q) return null;
  const t = q.type || 'mc';
  if (t === 'mc' || t === 'teach') return Array.isArray(q.opts) && q.opts.length > 1 && q.opts.length <= 6 && typeof q.a === 'number' && optText(q.opts[q.a]) ? 'mc' : null;
  if (t === 'num') return typeof q.a === 'number' && isFinite(q.a) ? 'num' : null;
  if (t === 'fill') return Array.isArray(q.bank) && q.bank.map(optText).includes(q.a) && /_{3,}/.test(q.q) ? 'fill' : null;
  return null;
}
/* word banks are put in a plain order (numbers by size, words by the alphabet), because the labs list the right word first */
function sortBank(list) {
  const nums = list.every(x => /^-?[\d.,]+$/.test(x));
  return list.slice().sort((a, b) => nums ? parseFloat(a.replace(/,/g, '')) - parseFloat(b.replace(/,/g, '')) : a.localeCompare(b, 'en', { sensitivity: 'base' }) || (a < b ? -1 : 1));
}
/* which = 0 for Test A (an idea's first practice question), 1 for Test B (its second) */
function pickQuestions(sub, lab, ep, which, notes) {
  const text = makeText(lab.words), seen = {}, out = [];
  (Array.isArray(ep.more) ? ep.more : []).forEach((q, i) => {
    const idea = q && q.c;
    const turn = seen[idea] = (seen[idea] || 0) + 1;
    if (turn - 1 !== which) return;
    const where = `${sub.key} ${ep.id} more[${i}]`;
    const k = kind(q);
    if (!k) { notes.skipped.push(`${where}: not a choice, number or fill question that can be printed`); return; }
    const rule = (SKIP[sub.key] || {})[ep.id] && SKIP[sub.key][ep.id][i];
    const qt = text(q.q).replace(/\s+Dial the [a-z ]+\.$/, '');   /* "Dial the number." is for the lab's number dial */
    if (rule && qt.startsWith(rule[0])) { notes.skipped.push(`${where}: ${rule[1]}`); return; }
    if (rule) notes.warn.push(`${where}: the skip list expects a question that starts “${rule[0]}”, but it now starts “${qt.slice(0, 40)}”. It was kept: check it and update SKIP in tools/tests.js`);
    const all = [q.q, q.why].concat((q.opts || q.bank || []).map(optText)).join(' ');
    if (all.includes(HOLE)) { notes.skipped.push(`${where}: part of its text comes from the lab's own code`); return; }
    if (NEEDS_TOY.test(q.q)) { notes.skipped.push(`${where}: it works from the toy on the screen`); return; }
    const item = { kind: k, q: qt, why: text(q.why), chapter: ep };
    if (k === 'mc') { item.opts = q.opts.map(o => text(optText(o))); item.a = q.a; }
    else if (k === 'num') { item.a = q.a; item.unit = text(q.unit || ''); }
    else { item.bank = sortBank(q.bank.map(o => text(optText(o)))); item.a = text(q.a); }
    out.push(item);
  });
  return out;
}

/* ---------- the test sheet ---------- */
const LETTERS = 'ABCDEF';
/* a gap to write in: drawn as a line, and read out as "blank" by a screen reader */
const blanks = html => html.replace(/_{3,}/g, '<span class="t-blank" role="img" aria-label="blank"></span>');
/* 37% and 60°, but 7 °C, 33° N and 12 pebbles */
function withUnit(n, unit) {
  const s = String(n);
  if (!unit) return s;
  if (unit === '%') return s + '%';
  if (/^°(?![CF]\b)/.test(unit)) return s + unit;
  return s + ' ' + unit;
}
function questionHtml(it, n) {
  let body;
  if (it.kind === 'mc') {
    body = `<ul class="t-opts">${it.opts.map((o, k) => `<li><span class="t-box" aria-hidden="true"></span><b>${LETTERS[k]}</b><span>${esc(o)}</span></li>`).join('')}</ul>`;
  } else if (it.kind === 'num') {
    body = `<p class="t-ans">Answer: <span class="t-line" aria-hidden="true"></span>${it.unit ? ` <span class="t-unit">${esc(it.unit)}</span>` : ''}</p>`;
  } else {
    const wordy = it.bank.some(w => /[a-z]/i.test(w));
    body = `<p class="t-bank"><span class="t-lab">${wordy ? 'Word bank' : 'Choose from'}:</span> ${it.bank.map(w => `<span class="t-chip">${esc(w)}</span>`).join(' ')}</p>`;
  }
  return `<li class="t-q"><span class="t-n">${n}</span><div><p class="t-qt">${blanks(esc(it.q))}</p>${body}</div></li>`;
}
function answerHtml(it) {
  if (it.kind === 'mc') return `<b>${LETTERS[it.a]}</b> ${esc(it.opts[it.a])}`;
  if (it.kind === 'num') return `<b>${esc(withUnit(it.a, it.unit))}</b>`;
  return `<b>${esc(it.a)}</b>`;
}
function sheetHtml(t) {
  const hasWrite = t.items.some(it => it.kind !== 'mc'), hasTick = t.items.some(it => it.kind === 'mc');
  const how = hasTick && hasWrite ? 'Tick one box, or write your answer on the line.' : hasTick ? 'Tick one box for each question.' : 'Write your answer on the line.';
  const spare = t.items.some(it => it.kind === 'num') ? ' Use spare paper for working out.' : '';
  const notes = (NOTES[t.sub.key] || []).filter(n => t.items.some(it => n[0].test(it.q))).map(n => n[1]);
  const note = notes.length ? `\n<p class="t-note">${esc(notes.join(' '))}</p>` : '';
  let h = `<article class="t-sheet">
<header>
<p class="t-brand">${NAME} · ${esc(t.sub.label)} · World ${t.world.no} of ${t.worldCount}</p>
<h1>Practice test ${t.letter}: ${esc(t.world.name)}</h1>
<p class="t-fields"><span>Name <i aria-hidden="true"></i></span><span>Date <i aria-hidden="true"></i></span><span class="t-score">Score <i aria-hidden="true"></i> out of ${t.items.length}</span></p>
<p class="t-how">Read each question slowly. ${how}${spare} There is no timer. Do your best, and skip a question if you are stuck.</p>${note}
</header>
<ol class="t-qs">
${t.items.map((it, i) => questionHtml(it, i + 1)).join('\n')}
</ol>
<p class="t-end">That is the end of the test. Well done for finishing it.</p>
</article>
<article class="t-sheet t-key">
<header>
<p class="t-brand">${NAME} · ${esc(t.sub.label)} · ${esc(t.world.name)}</p>
<h2>Answer key for practice test ${t.letter}</h2>
<p class="t-how">For the grown-up. Each answer has a short reason. A wrong answer is useful: it shows which chapter to play again.</p>
</header>
`;
  let n = 0, last = null;
  t.items.forEach(it => {
    n++;
    if (it.chapter !== last) {
      if (last) h += '</ol>\n';
      last = it.chapter;
      h += `<h3>Chapter ${it.chapter._no}: ${esc(it.chapter._title)}</h3>\n<ol class="t-as">\n`;
    }
    h += `<li><span class="t-n">${n}</span><div><p class="t-a">${answerHtml(it)}</p>${it.why ? `<p class="t-why">${blanks(esc(it.why))}</p>` : ''}</div></li>\n`;
  });
  h += '</ol>\n</article>\n';
  return h;
}

/* ---------- the page around a sheet ---------- */
/* used only when this file runs alone and no built page is there to borrow from */
function plainTop(BASE) {
  return `<div class="top"><a class="logo" href="${BASE}"><span aria-hidden="true">🦉</span>${NAME}</a>
<nav aria-label="Main"><a href="${BASE}homeschool/">Homeschool</a><a href="${BASE}tests/">Practice tests</a></nav></div>`;
}
function plainFoot(BASE) {
  return `<footer>
<nav aria-label="About this site"><a href="${BASE}about/">About</a><a href="${BASE}homeschool/">Homeschool</a><a href="${BASE}privacy/">Privacy</a><a href="${BASE}terms/">Terms</a><a href="${BASE}contact/">Contact</a></nav>
<p>© ${new Date().getFullYear()} ${NAME}</p>
<p>An independent project. Not affiliated with or endorsed by Cambridge University Press &amp; Assessment.</p>
</footer>`;
}
function ownShell(SITE, BASE) {
  let top = plainTop(BASE), footer = plainFoot(BASE);
  for (const p of ['about', 'homeschool', 'privacy']) {
    try {
      const html = fs.readFileSync(path.join(ROOT, p, 'index.html'), 'utf8');
      const t = html.match(/<div class="top">[\s\S]*?<\/nav><\/div>/), f = html.match(/<footer>[\s\S]*?<\/footer>/);
      if (t && f) { top = t[0]; footer = f[0]; break; }
    } catch (e) { /* try the next page */ }
  }
  const head = ({ title, desc, url, ld, image }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#1f4e5f">
<meta property="og:type" content="article">
<meta property="og:site_name" content="${NAME}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="en_GB">
<meta property="og:image" content="${SITE}${BASE}assets/og/${image || 'site'}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${NAME}: story lessons for ages 8 to 12, for learning at home">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🦉</text></svg>">
<link rel="stylesheet" href="${BASE}assets/fonts/quicksand.css">
<link rel="stylesheet" href="${BASE}assets/topic.css">
${ld.map(o => `<script type="application/ld+json">${jsonld(o)}</script>`).join('\n')}
</head>
<body>
<div class="wrap">
${top}
`;
  return { head, foot: footer + '\n</div>\n</body>\n</html>\n' };
}
function ownCrumbs(SITE) {
  return items => ({
    html: '<nav class="crumbs" aria-label="Breadcrumb">' + items.map((c, i) =>
      i < items.length - 1 ? `<a href="${c.href}">${esc(c.name)}</a>` : `<span aria-current="page">${esc(c.name)}</span>`).join(' › ') + '</nav>',
    ld: { '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: SITE + c.href })) }
  });
}
const fit = (list, max) => list.find(s => s.length <= max) || list[list.length - 1];

/* ---------- build ---------- */
module.exports = function buildTests(site) {
  site = site || {};
  let SITE = site.SITE, BASE = site.BASE;
  if (!SITE || !BASE) {
    try { ({ SITE, BASE } = require('./site-url.js')); }
    catch (e) { SITE = 'https://ansmou.github.io'; BASE = '/learnwithfamza/'; }
  }
  const own = ownShell(SITE, BASE);
  const crumbs = typeof site.crumbs === 'function' ? site.crumbs : ownCrumbs(SITE);
  const cssFile = path.join(ROOT, 'assets', 'tests.css');
  const cssLink = `<link rel="stylesheet" href="${BASE}assets/tests.css">`;
  /* the page head: the site's own when the main build hands it over, with the tests' style sheet (and anything extra) added before </head> */
  function pageHead(o, extra) {
    let h = null;
    if (typeof site.head === 'function') { try { h = site.head(o); } catch (e) { h = null; } }
    if (typeof h !== 'string' || !h.includes('</head>')) h = own.head(o);
    return h.replace('</head>', () => `${cssLink}\n${extra || ''}</head>`);
  }
  const pageFoot = typeof site.foot === 'string' && site.foot.includes('</html>') ? site.foot : own.foot;
  const ogImage = key => fs.existsSync(path.join(ROOT, 'assets', 'og', key + '.png')) ? key : undefined;
  const hasPage = rel => fs.existsSync(path.join(ROOT, rel, 'index.html'));

  let made = {};
  try { made = JSON.parse(fs.readFileSync(path.join(OUT, 'pdfs.json'), 'utf8')); } catch (e) { made = {}; }
  let css = '';
  try { css = fs.readFileSync(cssFile, 'utf8'); } catch (e) { /* reported below */ }

  const notes = { skipped: [], warn: [] };
  const written = new Set(), pages = [], tests = [], lines = [];
  const write = (rel, html) => {
    const file = path.join(OUT, rel, 'index.html');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
    written.add(path.normalize(file));
    pages.push(BASE + ['tests', rel].filter(Boolean).join('/').replace(/\\/g, '/') + '/');
  };
  /* a page left as it is, because its lab could not be read this time: it stays on disk and in the sitemap */
  const keepPage = file => { written.add(path.normalize(file)); pages.push(BASE + 'tests/' + path.relative(OUT, path.dirname(file)).split(path.sep).filter(Boolean).map(x => x + '/').join('')); };
  let failed = 0;
  const allUrl = `${BASE}tests/`;
  const listing = [];   /* for the page that lists every subject */

  for (const sub of SUBJECTS) {
    let lab;
    try { lab = readLab(sub); }
    catch (e) { notes.warn.push(`${sub.label}: left out this time (${e.message}). Its old test pages were not touched.`); process.exitCode = 1;
      /* keep what is already there, so a half-edited lab never wipes its tests */
      failed++;
      const keep = path.join(OUT, sub.key);
      if (fs.existsSync(keep)) (function walk(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else if (f.name === 'index.html') keepPage(p); } })(keep);
      continue; }
    const subUrl = `${allUrl}${sub.key}/`;
    const worlds = lab.worlds.map(([id, name]) => ({ id, name, eps: lab.episodes.filter(e => e.world === id) })).filter(w => w.eps.length);
    worlds.forEach((w, i) => { w.no = i + 1; w.slug = slugify(w.name) || w.id; w.eps.forEach((e, k) => { e._no = k + 1; e._title = makeText(lab.words)(e.title || e.id); }); });
    const rows = [];
    let count = 0;
    for (const w of worlds) {
      const pair = [0, 1].map(which => {
        const letter = LETTERS[which];
        const items = w.eps.flatMap(ep => pickQuestions(sub, lab, ep, which, notes));
        const rel = `${sub.key}/${w.slug}-${letter.toLowerCase()}`;
        return { sub, world: w, worldCount: worlds.length, letter, items, rel, url: `${allUrl}${rel}/`, pdf: `${allUrl}${rel}.pdf` };
      });
      if (pair.some(t => !t.items.length)) { notes.warn.push(`${sub.label}, ${w.name}: no practice questions yet, so no tests`); continue; }
      pair.forEach((t, which) => {
        const other = pair[1 - which];
        const sheet = sheetHtml(t);
        const footLeft = `${sub.label} · ${w.name} · Practice test ${t.letter}`;
        t.v = crypto.createHash('sha1').update((sheet + '\n' + css + '\n' + footLeft).replace(/\r\n/g, '\n')).digest('hex').slice(0, 12);
        const title = fit([`${sub.label} Practice Test ${t.letter}: ${w.name}`, `${sub.label} Test ${t.letter}: ${w.name}`, `Practice Test ${t.letter}: ${w.name}`.slice(0, 60)], 60);
        const d1 = `Practice test ${t.letter} for “${w.name}”, world ${w.no} of ${sub.label}, for ages 8 to 12.`;
        const desc = fit([`${d1} ${plural(t.items.length, 'question')} and an answer key. Print it or save it as a PDF.`,
          `${d1} ${plural(t.items.length, 'question')} and an answer key, ready to print.`, `${d1} With an answer key, ready to print.`, d1], 160);
        const cr = crumbs([{ name: 'Home', href: BASE }, { name: 'Practice tests', href: allUrl }, { name: sub.label, href: subUrl }, { name: `${w.name}: test ${t.letter}`, href: t.url }]);
        const lr = { '@context': 'https://schema.org', '@type': 'LearningResource', name: `${sub.label} practice test ${t.letter}: ${w.name}`, description: desc,
          url: SITE + t.url, inLanguage: 'en', learningResourceType: 'Practice test', educationalLevel: 'Ages 8 to 12',
          audience: { '@type': 'EducationalAudience', educationalRole: 'student' },
          publisher: { '@type': 'Organization', name: NAME, url: SITE + BASE } };
        /* the line at the foot of every printed sheet */
        const pageStyle = `<style>@page{@bottom-left{content:"${footLeft.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"}}</style>\n`;
        const pdf = made[t.rel] && made[t.rel].v === t.v && fs.existsSync(path.join(OUT, t.rel + '.pdf')) ? made[t.rel] : null;
        t.pdfReady = !!pdf;
        let h = pageHead({ title, desc, url: SITE + t.url, ld: [lr, cr.ld], image: ogImage(sub.key) }, pageStyle);
        h += `<main class="t-page" data-v="${t.v}" id="main" tabindex="-1">
${cr.html}
<div class="t-tools noprint">
<p class="kicker">${esc(sub.label)} · World ${w.no} of ${worlds.length} · ${plural(t.items.length, 'question')}</p>
<div class="pbtns"><button type="button" class="pbtn" onclick="window.print()">Print or save as PDF</button><a class="pbtn ghost" href="${t.pdf}" download>Download the PDF${pdf && pdf.pages ? ` (${plural(pdf.pages, 'page')})` : ''}</a></div>
<p><label class="t-keyopt"><input type="checkbox" checked onchange="document.body.classList.toggle('t-nokey',!this.checked)"> Print the answer key too</label></p>
<p class="hint">For the grown-up: Test A and Test B check the same ideas with different questions. You could use one before your child starts this world, and the other when they finish it. The answer key prints on its own sheet.</p>
<p class="t-more"><a href="${other.url}">Go to test ${other.letter} for this world</a><a href="${subUrl}">All ${esc(sub.label)} practice tests</a></p>
</div>
${sheet}</main>
` + pageFoot;
        write(t.rel, h);
        tests.push(t);
        count++;
      });
      rows.push({ w, pair });
    }
    if (!rows.length) continue;

    /* the subject's own list */
    const rowsHtml = rows.map(({ w, pair }) => `<li><div><b>World ${w.no}: ${esc(w.name)}</b><small>${plural(w.eps.length, 'chapter')} · ${pair[0].items.length === pair[1].items.length ? plural(pair[0].items.length, 'question') + ' in each test' : `${plural(pair[0].items.length, 'question')} in test A, ${pair[1].items.length} in test B`}</small></div>
<div class="t-links">${pair.map(t => `<a href="${t.url}">Test ${t.letter}</a><a class="t-pdf" href="${t.pdf}" aria-label="Test ${t.letter} as a PDF: ${esc(w.name)}">PDF</a>`).join('')}</div></li>`).join('\n');
    {
      const title = fit([`${sub.label} Practice Tests to Print | ${NAME}`, `${sub.label} Practice Tests to Print`], 60);
      const desc = `${sub.label} practice tests to print, for ages 8 to 12. Two tests for each of the ${plural(rows.length, 'world')}, with different questions and an answer key.`;
      const cr = crumbs([{ name: 'Home', href: BASE }, { name: 'Practice tests', href: allUrl }, { name: sub.label, href: subUrl }]);
      let h = pageHead({ title, desc, url: SITE + subUrl, ld: [cr.ld], image: ogImage(sub.key) });
      h += `<main class="t-page" id="main" tabindex="-1">
${cr.html}
<header class="intro">
<p class="kicker">${plural(count, 'practice test')}</p>
<h1>${esc(sub.label)} practice tests to print</h1>
<p class="lede">Two paper tests for every world, each with an answer key. Test A and Test B ask different questions about the same ideas.</p>
</header>
<ul class="t-list">
${rowsHtml}
</ul>
<p class="t-more">${hasPage(sub.key) ? `<a href="${BASE}${sub.key}/">${esc(sub.label)} topics</a>` : ''}<a href="${allUrl}">Practice tests for every subject</a></p>
</main>
` + pageFoot;
      write(sub.key, h);
    }
    listing.push({ sub, rowsHtml, count });
    lines.push(`${sub.label}: ${count} tests (${rows.length} worlds), ${tests.filter(t => t.sub === sub).reduce((n, t) => n + t.items.length, 0)} questions`);
  }

  /* the page that lists every subject */
  if (!listing.length && fs.existsSync(path.join(OUT, 'index.html'))) keepPage(path.join(OUT, 'index.html'));
  if (listing.length) {
    const names = listing.map(x => x.sub.label);
    const nameList = names.length > 1 ? names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1] : names[0];
    const title = `Practice Tests to Print | ${NAME}`;
    const desc = fit([`Practice tests to print for ages 8 to 12: ${nameList}. Two tests for every world, each with an answer key.`,
      `Practice tests to print for ages 8 to 12, in ${plural(names.length, 'subject')}. Two tests for every world, each with an answer key.`], 160);
    const cr = crumbs([{ name: 'Home', href: BASE }, { name: 'Practice tests', href: allUrl }]);
    let h = pageHead({ title, desc, url: SITE + allUrl, ld: [cr.ld] });
    h += `<main class="t-page" id="main" tabindex="-1">
${cr.html}
<header class="intro">
<p class="kicker">${plural(tests.length, 'practice test')} · ${plural(names.length, 'subject')}</p>
<h1>Practice tests to print</h1>
<p class="lede">Paper tests for learning at home. Every world of every subject has two: Test A and Test B.</p>
<nav class="t-jump" aria-label="Subjects">${listing.map(x => `<a href="#${x.sub.key}">${esc(x.sub.label)}</a>`).join('')}</nav>
</header>
<section class="t-about">
<h2>How to use them</h2>
<ul>
<li>Test A and Test B check the same ideas with different questions. You could use one before a world and the other after it.</li>
<li>Each test opens as a page with a print button. There is a PDF of each one as well.</li>
<li>The answer key prints on its own sheet. It gives a short reason for every answer and names the chapter each question comes from.</li>
<li>There is no timer and no grade. A wrong answer shows which chapter to play again.</li>
</ul>
</section>
${listing.map(x => `<section id="${x.sub.key}"><h2>${esc(x.sub.label)}</h2>
<ul class="t-list">
${x.rowsHtml}
</ul>
</section>`).join('\n')}
<p class="note">The questions come from the practice lists of the story chapters. They are practice for home, written for ages 8 to 12.</p>
</main>
` + pageFoot;
    /* with a lab missing, the old list (which still names it) is better than a new one without it */
    if (failed && fs.existsSync(path.join(OUT, 'index.html'))) keepPage(path.join(OUT, 'index.html')); else write('', h);
  }

  /* take away pages of tests that no longer exist (a world that was renamed, say). PDFs are left for make-pdfs.js */
  let removed = 0;
  if (fs.existsSync(OUT)) (function walk(d) {
    for (const f of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, f.name);
      if (f.isDirectory()) { walk(p); if (!fs.readdirSync(p).length) fs.rmdirSync(p); }
      else if (f.name === 'index.html' && !written.has(path.normalize(p))) { fs.unlinkSync(p); removed++; }
    }
  })(OUT);

  const stale = tests.filter(t => !t.pdfReady).length;
  if (!css) notes.warn.push('assets/tests.css is missing');
  const report = [`practice tests: ${tests.length} tests, ${pages.length} pages in tests/` + (removed ? `, ${removed} old pages removed` : ''),
    ...lines.map(l => '  ' + l),
    notes.skipped.length ? `  left out (${notes.skipped.length}):\n` + notes.skipped.map(s => '    ' + s).join('\n') : '  left out: none',
    ...notes.warn.map(w => '  WARNING: ' + w),
    stale ? `  ${stale} of ${tests.length} PDF files are missing or out of date. Run: node tools/make-pdfs.js` : `  all ${tests.length} PDF files are up to date`].join('\n');
  return { pages, tests: tests.map(t => ({ rel: t.rel, url: t.url, pdf: t.pdf, v: t.v, subject: t.sub.key, questions: t.items.length, pdfReady: t.pdfReady })), report, skipped: notes.skipped, warnings: notes.warn };
};

if (require.main === module) console.log(module.exports().report);
