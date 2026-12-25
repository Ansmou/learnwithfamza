/* Builds the whole site: the front page, one topic page per lab chapter, a topic list per subject, the parents' and
   information pages, the sitemap, robots.txt and NOTICE.md. Never edit a built page by hand: change it here and rebuild.
   Run from the learnwithfamza folder:  node tools/build.js   then   node tools/seo-check.js   and   node tools/link-check.js
   It reads the labs' chapter files and never changes them. */
'use strict';
/* ================= SETTINGS: the only lines to change ================= */
const BASE_URL = 'https://ansmou.github.io/learnwithfamza';   /* no slash at the end. New domain: change this line and rebuild. The labs are expected at the root of the same domain (/physics-lab/ ...), because progress badges only work there */
const CONTACT_EMAIL = '';   /* shown on /contact/ when set */
const SHOW_URDU = false;    /* the Urdu helper word beside key words on topic pages: off since 22 Dec 2026 (owner's decision) */
const GOATCOUNTER = '';     /* leave empty = no visit counting. If this is ever set, /privacy/ must be rewritten first */
/* ====================================================================== */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');

const SITE = new URL(BASE_URL).origin;
const BASE = new URL(BASE_URL).pathname.replace(/\/*$/, '/');
const NAME = 'Learn with Famza', YEAR = 2026;
const ROOT = path.join(__dirname, '..');
/* the labs are read from the sibling folders; set LABS_DIR to read a clean copy instead
   (for example the published versions, when the lab folders have unfinished edits) */
const LAB_DIRS = { physics: 'physics-lab', maths: 'maths-lab', pakistan: 'pakistan-studies-lab', english: 'english-lab', geography: 'geography-lab', coding: 'coding-lab', biology: 'biology-lab', chemistry: 'chemistry-lab', money: 'money-lab', history: 'history-lab', business: 'business-lab', urdu: 'urdu-lab', arabic: 'arabic-lab', islamiyat: 'islamiyat-lab' };
const LABS = Object.fromEntries(Object.entries(LAB_DIRS).map(([k, d]) => [k, path.relative(ROOT, path.join(process.env.LABS_DIR || path.join(ROOT, '..'), d))]));
const MAP = require('./topics.js');
const EXAM = require('./exam.js');
const PRACTICE = require('./practice.js');
const fixText = require('./corrections.js');

const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const jsonld = o => JSON.stringify(o).replace(/</g, '\\u003c');
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const aAn = word => (/^[AEIOU]/i.test(word) ? 'an ' : 'a ') + word;   /* "a Physics", "an English" */

/* "Question text? (Answer text.)" -> {q, a}; questions with no answer at the end keep a = '' */
function splitQA(t) {
  t = String(t || '').trim();
  if (!t.endsWith(')')) return { q: t, a: '' };
  let depth = 0;
  for (let i = t.length - 1; i >= 0; i--) {
    if (t[i] === ')') depth++;
    else if (t[i] === '(' && --depth === 0) {
      const q = t.slice(0, i).trim();
      return q.length > 15 ? { q, a: t.slice(i + 1, -1).trim() } : { q: t, a: '' };
    }
  }
  return { q: t, a: '' };
}
/* first sentence, cut to a length that suits a search result snippet */
function snippet(t, max) {
  t = String(t).replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const stop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  return stop > 60 ? cut.slice(0, stop + 1) : cut.slice(0, cut.lastIndexOf(' ')) + '…';
}

/* one link per subject, in the order of topics.js. The top menu has one
   "Subjects" link (to the subject cards on the front page): eleven names no longer fit in one line. The footer of every page lists them all */
const SUBJECT_LINKS = cls => Object.keys(MAP).map(k => `<a${cls ? ` class="${cls}"` : ''} href="${BASE}${k}/">${esc(MAP[k].label)}</a>`).join('');

/* image = a file name in assets/og/ (made by tools/og-cards.js); css = the page's stylesheet in assets/ */
function head({ title, desc, url, ld, quiz, type, image, css, noindex }) {
  const img = `${SITE}${BASE}assets/og/${image || 'site'}.png`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="${noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#1f4e5f">
<meta property="og:type" content="${type || 'article'}">
<meta property="og:site_name" content="${NAME}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="en_GB">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(image && MAP[image] ? `${MAP[image].label}: story lessons for ages 8 to 12, ${NAME}` : `${NAME}: story lessons for ages 8 to 12, for learning at home`)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🦉</text></svg>">
<link rel="stylesheet" href="${BASE}assets/fonts/quicksand.css">
<link rel="stylesheet" href="${BASE}assets/${css || 'topic.css'}">${quiz ? `\n<script src="${BASE}assets/quiz.js" defer></script>` : ''}${GOATCOUNTER ? `\n<script async src="https://gc.zgo.at/count.js" data-goatcounter="https://${GOATCOUNTER}.goatcounter.com/count"></script>` : ''}
${ld.map(o => `<script type="application/ld+json">${jsonld(o)}</script>`).join('\n')}
</head>
<body>
<a class="skip" href="#main">Skip to the main part</a>
<div class="wrap">
<div class="top"><a class="logo" href="${BASE}"><span aria-hidden="true">🦉</span>${NAME}</a>
<nav aria-label="Main"><a class="all" href="${BASE}#subjects">Subjects</a><a href="${BASE}homeschool/">Homeschool</a><a href="${BASE}plan/">Plan</a><a href="${BASE}tests/">Tests</a></nav></div>
`;
}
const foot = `<footer>
<nav aria-label="Subjects">${SUBJECT_LINKS()}</nav>
<nav aria-label="About this site"><a href="${BASE}about/">About</a><a href="${BASE}homeschool/">Homeschool</a><a href="${BASE}tests/">Practice tests</a><a href="${BASE}privacy/">Privacy</a><a href="${BASE}terms/">Terms</a><a href="${BASE}contact/">Contact</a></nav>
<p>© ${YEAR} ${NAME}</p>
<p>An independent project. Not affiliated with or endorsed by Cambridge University Press &amp; Assessment.</p>
</footer>
</div>
</body>
</html>
`;

function crumbs(items) {
  const html = '<nav class="crumbs" aria-label="Breadcrumb">' + items.map((c, i) =>
    i < items.length - 1 ? `<a href="${c.href}">${esc(c.name)}</a>` : `<span aria-current="page">${esc(c.name)}</span>`).join(' › ') + '</nav>';
  const ld = { '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: SITE + c.href })) };
  return { html, ld };
}

/* "IGCSE Physics (0625) and O Level (5054)", or the subject's own wording where the exam has another name */
const meet = sub => sub.meet || `IGCSE ${sub.label} (${sub.igcse}) and O Level (${sub.olevel})`;
function sectionOf(sub, ep) {
  if (sub.sectionOf) return sub.sectionOf(ep);
  return String(ep.room || '');
}
function sectionLabel(sub, sec) {
  const name = sub.sections[sec];
  if (!name) return '';
  return /^\d/.test(sec) && sub.label === 'Physics' ? `${sec} ${name}` : name;
}

/* ---------- "Test yourself": questions taken from the chapter's own review and practice items ---------- */
let WORDS = {};
const clean = t => String(t == null ? '' : t).replace(/\{\{([^}|]+)\|([^}]+)\}\}/g, '$2')
  .replace(/\{\{([^}]+)\}\}/g, (m, id) => (WORDS[id] && WORDS[id].w) || id.replace(/-/g, ' '));
function validQ(q) {
  if (!q || !q.q) return false;
  if (q.type === 'mc' || q.type === 'teach') return Array.isArray(q.opts) && typeof q.a === 'number' && !!q.opts[q.a];
  if (q.type === 'fill') return Array.isArray(q.bank) && q.bank.includes(q.a);
  if (q.type === 'num') return typeof q.a === 'number';
  if (q.type === 'order') return Array.isArray(q.items) && q.items.length > 1;
  return false;
}
/* only questions about THIS chapter's ideas: the chapter's "recall" items review EARLIER chapters, so they are used
   only when their idea belongs to this chapter; practice items that need the toy on screen are left out */
function pickQuiz(ep) {
  const mine = q => (ep.concepts || []).includes(q.c);
  const noToy = q => !/\b(toy|toys)\b/i.test(q.q + ' ' + (q.why || ''));
  const turn = (ep.turn || []).filter(validQ).filter(mine).filter(noToy);
  const recall = (ep.recall || []).filter(validQ).filter(mine);
  let out = [...turn, ...recall];
  /* a chapter built mostly around its toy: top up with toy questions, which still give their numbers in the question */
  if (out.length < 3) out = out.concat((ep.turn || []).filter(validQ).filter(mine).filter(q => !noToy(q)));
  return out.slice(0, 6);
}
/* a fixed shuffle (the same every build) so the order puzzle does not start solved */
function scramble(n) {
  const idx = [...Array(n).keys()];
  const out = [];
  for (let i = 0; i < n; i++) out.push(idx[(i * 2 + 1) % n]);
  return new Set(out).size === n && out.some((v, i) => v !== i) ? out : idx.slice().reverse();
}
function quizHtml(q, i) {
  const star = q.hard ? '<span class="star" title="A harder question">⭐</span> ' : '';
  const why = q.why ? `<p>${esc(clean(q.why))}</p>` : '';
  const head = `<p class="qq"><span class="n">${i + 1}</span>${star}${esc(clean(q.q))}</p>`;
  if (q.type === 'mc' || q.type === 'teach' || q.type === 'fill') {
    const opts = q.type === 'fill' ? q.bank : q.opts;
    const a = q.type === 'fill' ? q.bank.indexOf(q.a) : q.a;
    return `<div class="qz${q.hard ? ' hard' : ''}" data-t="pick" data-a="${a}">${head}<div class="opts">${opts.map((o, k) => `<button type="button" data-i="${k}">${esc(clean(o))}</button>`).join('')}</div><div class="why" hidden><p class="res"></p>${why}</div></div>`;
  }
  if (q.type === 'num') {
    return `<div class="qz${q.hard ? ' hard' : ''}" data-t="num" data-a="${q.a}">${head}<div class="numrow"><input type="number" inputmode="decimal" step="any" aria-label="Your answer"><span class="unit">${esc(q.unit || '')}</span><button type="button" class="check">Check</button></div><div class="why" hidden><p class="res"></p>${why}</div></div>`;
  }
  /* order: tap the steps in the right order */
  const order = scramble(q.items.length);
  return `<div class="qz${q.hard ? ' hard' : ''}" data-t="order" data-n="${q.items.length}">${head}<p class="hint">Tap the steps in order, first to last.</p><div class="opts ord">${order.map(k => `<button type="button" data-k="${k}">${esc(clean(q.items[k]))}</button>`).join('')}</div><div class="why" hidden><p class="res"></p><ol>${q.items.map(t => `<li>${esc(clean(t))}</li>`).join('')}</ol>${why}</div></div>`;
}

/* ---------- "Exam-style practice": original questions from tools/practice.js, Core first, with a mark scheme to reveal ---------- */
/* the command word starts a sentence: the question itself, or the sentence after some set-up ("A car … . Calculate …") */
const CMD = /(^|[.?)] )(State|Describe|Explain|Calculate|Write down|Write|Work out|Find|Suggest|Show that|Determine|Name|Identify|Give|Put)\b/;
const markOf = p => Array.isArray(p) ? p[1] : 1;
const practiceProblems = [];
function checkPractice(id, list) {
  list.forEach((q, i) => {
    const where = `practice.js ${id} question ${i + 1}`;
    if (!q.t || !CMD.test(q.t)) practiceProblems.push(`${where}: needs a command word (State, Describe, Explain, Calculate …) at the start of a sentence`);
    if (!(q.m >= 1) || !Array.isArray(q.ms) || !q.ms.length) practiceProblems.push(`${where}: needs marks and a mark scheme`);
    else if (q.any ? q.any !== q.m || q.ms.length < q.any : q.ms.reduce((n, p) => n + markOf(p), 0) !== q.m) practiceProblems.push(`${where}: the mark scheme does not add up to ${q.m}`);
  });
}
function practiceHtml(id) {
  const list = (PRACTICE[id] || []).slice().sort((a, b) => (a.ext ? 1 : 0) - (b.ext ? 1 : 0));
  if (!list.length) return '';
  checkPractice(id, list);
  const total = list.reduce((n, q) => n + q.m, 0);
  return `<h3 id="practice">📝 Exam-style practice</h3>
<p class="hint">${list.length} questions, ${total} marks. Written for this site in the style of Cambridge papers (not copied from past papers). Try them on paper first, then check with the mark scheme.</p>
<ol class="xqs">
${list.map((q, i) => {
    const mt = q.t.match(CMD) || { index: 0, 1: '', 2: '' }, at = mt.index + mt[1].length, cmd = mt[2];
    const pts = q.ms.map(p => `<li>${esc(Array.isArray(p) ? p[0] : p)} <span class="mk">[${markOf(p)}]</span></li>`).join('');
    return `<li class="xq${q.ext ? ' ext' : ''}"><p class="xt">${q.ext ? '<span class="tagext">Extended</span> ' : ''}${esc(q.t.slice(0, at))}<b>${esc(cmd)}</b>${esc(q.t.slice(at + cmd.length))} <span class="mk">[${q.m}]</span></p>
<details class="msd"><summary>Show the mark scheme</summary><div class="ms">${q.any ? `<p>Any ${q.any} of these, 1 mark each:</p><ul>${q.ms.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : `<ul>${pts}</ul>`}${q.note ? `<p class="mnote">${esc(q.note)}</p>` : ''}</div></details></li>`;
  }).join('\n')}
</ol>
`;
}

/* ---------- titles (60 characters or fewer) and descriptions (whole sentences only) ---------- */
const MAXTITLE = 60, MAXDESC = 160;
const sentences = t => String(t).replace(/\s+/g, ' ').trim().split(/(?<=[.!?])\s+(?=[A-Z“])/);
function topicTitle(m, label) {
  const h = m.t || m.h;   /* t = a shorter title, for a heading that is too long */
  return [`${h}: ${label} for Ages 8 to 12`, `${h} | ${label}, Ages 8 to 12`, `${h} | Ages 8 to 12`, `${h} | ${label}`, h].find(t => t.length <= MAXTITLE) || h;
}
function topicDesc(m, label, sums) {
  let d = `“${m.h}” is ${aAn(label)} story lesson for ages 8 to 12.`;
  let added = false;
  for (const s of sentences(sums)) { if (!/[.!?]$/.test(s) || d.length + 1 + s.length > MAXDESC) break; d += ' ' + s; added = true; }
  if (!added) for (const s of ['It has key words, common mistakes and a quick quiz.', 'With key words and a quiz.']) if (d.length + 1 + s.length <= MAXDESC) { d += ' ' + s; break; }
  return d;
}

/* ---------- read every lab first, so topics can point to related topics in other subjects ---------- */
const extract = key => JSON.parse(execFileSync(process.execPath, [path.join(__dirname, 'extract.js'), path.join(ROOT, LABS[key])], { maxBuffer: 64 << 20 }).toString());
const DATA = {};
for (const key of Object.keys(MAP)) {
  const d = extract(key);
  DATA[key] = fixText(key, d);
}
/* related topics: the topics that share the most unusual words (names, ideas and key words count, common words do not),
   with a nudge towards the same part of the subject. Previous and next are left out: the page links them already. */
const PAIRS = { 'fair-prob': ['fair-averages'], 'num-primes': ['mkt-equivalent'], 'fair-averages': ['sci-repeat', 'fair-tally'], 'sci-repeat': ['fair-averages'], 'num-place': ['mkt-decimals', 'mkt-rounding'],
  'w1-leaf': ['g3-forest'], 'w1-roots': ['g2-cycle'], 'w1-squeeze': ['hot-particles'], 'w1-keys': ['g4-biomes'],
  'w1-states': ['hot-particles'], 'w1-gas': ['w1-squeeze'], 'w1-vapour': ['g2-cycle'], 'w1-props': ['hot-conduct'] };
/* topics that share a word but not an idea ("push and pull factors" and the factors of a number, "linear search" and linear
   equations, a map's scale and a chart's scale, a plant's roots and square roots, a map's key and an animal key, testing a material and test data): never listed as related to each other */
const APART = [['g3-towns', 'num-primes'], ['g3-towns', 'kite-enlarge'], ['cs-search', 'alg-solve'], ['g1-scale', 'fair-tally'],
  ['w1-leaf', 'atom-twins'], ['w1-roots', 'num-squares'], ['w1-keys', 'g1-above'], ['w1-props', 'cs-trace']];
const apart = (a, b) => APART.some(([x, y]) => (a === x && b === y) || (a === y && b === x));
const RELATED = (() => {
  const stop = new Set('the a an and of in on to is are was were it its that this with for from by at as or not be can one two more than so what why how when which each every they you your we our his her their has have had into out up down does do did about same other another called means many most some people long first only also very because between'.split(' '));
  const docs = [];
  for (const key of Object.keys(MAP)) {
    const sub = MAP[key], d = DATA[key], eps = d.episodes.filter(e => sub.chapters[e.id]);
    eps.forEach((e, i) => {
      const cs = (e.concepts || []).map(id => d.concepts[id]).filter(Boolean), ws = (e.words || []).map(id => d.words[id]).filter(Boolean);
      const h = sub.chapters[e.id].h, tf = {};
      const add = (t, w) => (String(t).toLowerCase().match(/[a-z]{3,}/g) || []).filter(x => !stop.has(x)).map(x => x.replace(/s$/, '')).forEach(x => { tf[x] = (tf[x] || 0) + w; });
      add(h, 5); cs.forEach(c => { add(c.name, 2); add(c.sum, 1); }); ws.forEach(w => add(w.w, 2));
      docs.push({ key, id: e.id, h, i, sec: sectionOf(sub, e).split('.')[0], href: `${BASE}${key}/${sub.chapters[e.id].slug}/`, tf });
    });
  }
  const df = {}; docs.forEach(d => Object.keys(d.tf).forEach(t => { df[t] = (df[t] || 0) + 1; }));
  docs.forEach(d => { let n = 0; d.v = {}; for (const t in d.tf) { d.v[t] = (1 + Math.log(d.tf[t])) * Math.log(docs.length / df[t]); n += d.v[t] ** 2; } d.n = Math.sqrt(n) || 1; });
  const out = {};
  docs.forEach(a => {
    out[a.key + '/' + a.id] = docs.filter(b => b !== a && !(b.key === a.key && Math.abs(b.i - a.i) === 1) && !apart(a.id, b.id)).map(b => {
      let dot = 0; for (const t in a.v) if (b.v[t]) dot += a.v[t] * b.v[t];
      return { b, s: dot / a.n / b.n + (a.key === b.key ? (a.sec === b.sec ? 0.2 : 0.06) : -0.04) };
    }).sort((x, y) => y.s - x.s).map(x => x.b);
    /* pairs chosen by hand come first */
    const pick = (PAIRS[a.id] || []).map(id => docs.find(b => b.id === id)).filter(Boolean);
    out[a.key + '/' + a.id] = [...new Set([...pick, ...out[a.key + '/' + a.id]])].slice(0, 4);
  });
  return out;
})();

const pages = [];   /* every built page, for the sitemap */
const SUBJ = {};    /* what the plan page needs from each subject */
const PROG = {};    /* what the progress page needs: every subject */
const summary = [];

for (const key of Object.keys(MAP)) {
  const sub = MAP[key];
  const data = DATA[key];
  WORDS = data.words;
  const outDir = path.join(ROOT, key);
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });

  const eps = data.episodes.filter(e => sub.chapters[e.id]);
  const missing = data.episodes.filter(e => !sub.chapters[e.id]).map(e => e.id);
  if (missing.length) console.warn(`[${key}] chapters with no entry in topics.js (skipped): ${missing.join(', ')}`);
  const worldCount = {}, worldNo = {};
  Object.keys(sub.worlds).forEach((w, i) => { worldNo[w] = i + 1; });
  /* an age the lab itself does not carry (Physics) comes from the hub's own map */
  eps.forEach(e => { if (!e.age && sub.ages) e.age = sub.ages[e.id]; });
  eps.forEach(e => { worldCount[e.world] = (worldCount[e.world] || 0) + 1; e._ch = worldCount[e.world]; });

  eps.forEach((ep, idx) => {
    const m = sub.chapters[ep.id];
    const url = `${BASE}${key}/${m.slug}/`;
    const concepts = (ep.concepts || []).map(id => data.concepts[id]).filter(Boolean);
    const words = (ep.words || []).map(id => data.words[id]).filter(Boolean);
    const miscs = data.miscs.filter(x => (ep.concepts || []).includes(x.c));
    const sec = sectionOf(sub, ep), top = sec.split('.')[0];
    const secLab = sectionLabel(sub, sec);
    const title = topicTitle(m, sub.label);
    const desc = topicDesc(m, sub.label, concepts.map(c => c.sum).join(' '));
    const world = sub.worlds[ep.world] || ep.world;
    const prev = eps[idx - 1], next = eps[idx + 1];
    const cr = crumbs([
      { name: 'Home', href: BASE },
      { name: sub.label, href: `${BASE}${key}/` },
      ...(sub.sections[top] && top !== sec ? [{ name: sub.sections[top], href: `${BASE}${key}/#s-${top}` }] : []),
      { name: m.h, href: url }
    ]);
    const bd = m.board;
    let board = '';
    const alignment = bd ? [
      { '@type': 'AlignmentObject', alignmentType: 'educationalSubject', targetName: `Cambridge IGCSE ${sub.label} (${sub.igcse}) Core: ${bd.cam.join('; ')}` },
      { '@type': 'AlignmentObject', alignmentType: 'educationalSubject', targetName: `Cambridge O Level ${sub.label} (${sub.olevel}): ${bd.ol}` },
      { '@type': 'AlignmentObject', alignmentType: 'educationalSubject', targetName: `Pearson Edexcel International GCSE ${sub.label} (4MA1), Foundation: ${bd.edx}` }]
      /* a subject whose exam has another name (Coding leads to Computer Science) lists its own */
      : sub.align ? sub.align.map(targetName => ({ '@type': 'AlignmentObject', alignmentType: 'educationalSubject', targetName })) : [
      { '@type': 'AlignmentObject', alignmentType: 'educationalSubject', targetName: `Cambridge O Level ${sub.label} (${sub.olevel})` },
      { '@type': 'AlignmentObject', alignmentType: 'educationalSubject', targetName: `Cambridge IGCSE ${sub.label} (${sub.igcse})${secLab ? ': ' + secLab : ''}` },
      ...(sub.pearson ? [{ '@type': 'AlignmentObject', alignmentType: 'educationalSubject', targetName: `Pearson Edexcel International GCSE ${sub.label} (${sub.pearson})` }] : [])];
    const lr = { '@context': 'https://schema.org', '@type': 'LearningResource', name: m.h, description: desc, url: SITE + url,
      inLanguage: 'en', isAccessibleForFree: true, learningResourceType: 'Lesson', educationalLevel: 'Ages 8 to 12',
      audience: { '@type': 'EducationalAudience', educationalRole: 'student' },
      teaches: concepts.map(c => c.name),
      keywords: words.map(w => w.w).join(', '),
      educationalAlignment: alignment,
      isPartOf: { '@type': 'Course', name: sub.lab, url: SITE + sub.labUrl },
      publisher: { '@type': 'Organization', name: 'Learn with Famza', url: SITE + BASE } };

    const exam = EXAM[ep.id] || { need: [], f: [], ex: null };
    const quiz = pickQuiz(ep);
    const kidQs = concepts.filter(c => c.dinner), homes = concepts.filter(c => c.home);

    let h = head({ title, desc, url: SITE + url, ld: [lr, cr.ld], quiz: true, image: key });
    /* Maths Lab opens a world's chapters in order; Physics Lab opens them all */
    const where = `World ${worldNo[ep.world] || ''}, chapter ${ep._ch}`;
    const tip = sub.inOrder && ep._ch > 1
      ? `${where}. Chapters open one by one, so start at chapter 1 of this world.`
      : `${where}: “${esc(ep.title)}”`;
    const playCard = `<a class="play" href="${sub.labUrl}"><span class="ico">${sub.icon}</span><span><b>Play this as a story</b><small>${tip}</small></span><span class="go">Play →</span></a>`;
    h += `<main id="main" tabindex="-1">\n${cr.html}\n<header class="intro">
<p class="kicker">${esc(sub.label)}${secLab ? ' · ' + esc(secLab) : ''}</p>
<h1>${esc(m.h)}</h1>
${m.note ? `<p class="hint"><b>Before you start:</b> ${esc(m.note)}</p>\n` : ''}${m.safe ? `<p class="hint"><b>Stay safe:</b> ${esc(m.safe)}</p>\n` : ''}${playCard}
<p class="lede">Or read it here, one level at a time.</p>
<nav class="levels${sub.noExam ? ' two' : ''}" aria-label="Levels">
<a class="lv1" href="#explore"><b>🌱 Explore</b><small>new to this? ages 8+</small></a>
<a class="lv2" href="#understand"><b>🌿 Understand</b><small>ideas, words, practice</small></a>
${sub.noExam ? '' : '<a class="lv3" href="#exam"><b>🌳 Look ahead</b><small>what comes later, at IGCSE</small></a>'}
</nav>
</header>\n`;
    if (bd) {
      board = `<details class="board" id="fits"><summary>Where this fits in IGCSE and O Level</summary>
<dl><dt>Cambridge IGCSE ${esc(sub.label)} ${sub.igcse} (Core)</dt><dd><ul>${bd.cam.map(c => `<li>${esc(c)}</li>`).join('')}</ul></dd>
<dt>Cambridge O Level ${sub.olevel}</dt><dd>${esc(bd.ol)}</dd>
<dt>Pearson Edexcel 4MA1 (Foundation)</dt><dd>${esc(bd.edx)}</dd>
<dt>Builds on</dt><dd>${esc(bd.ks)}</dd></dl>
<p class="hint">Codes are Cambridge IGCSE ${sub.igcse} Core statements. For O Level and Edexcel we give the topic name only, so check your own board's syllabus for the exact statements.</p></details>\n`;
    }

    if (!bd && sub.fits) board = `<details class="board" id="fits"><summary>Where this fits in IGCSE and O Level</summary><p>${esc(sub.fits)}</p></details>\n`;

    /* ---- level 1: Explore (open; the other two levels start folded so a child sees one short level at a time) ---- */
    h += `<details class="level lv1" id="explore" open><summary><h2><span>🌱</span> Explore <small>Start here if the topic is new. Ages 8 and up.</small></h2></summary>\n`;
    if (sub.pairs) {
      /* English: the task for the child comes first, with the grown-up's part straight under it */
      const tasks = concepts.filter(c => c.home || c.dinner);
      if (tasks.length) h += `<h3>Try it at home</h3>\n`;
      tasks.forEach(c => { h += `<div class="home">${c.home ? `<p>${esc(c.home)}</p>` : ''}${c.dinner ? `<p class="talk"><b>For the grown-up:</b> ${esc(c.dinner)}</p>` : ''}</div>\n`; });
    } else {
    if (kidQs.length) {
      h += `<h3>Questions to think about</h3>\n`;
      kidQs.forEach(c => {
        const { q, a } = splitQA(c.dinner);
        h += `<div class="q"><p>${esc(q)}</p>${a ? `<details><summary>Show the answer</summary><p>${esc(a)}</p></details>` : ''}</div>\n`;
      });
    }
    if (homes.length) {
      h += `<h3>Try it at home</h3>\n`;
      homes.forEach(c => { h += `<div class="home"><p>${esc(c.home)}</p></div>\n`; });
    }
    }
    h += `</details>\n`;

    /* ---- level 2: Understand ---- */
    h += `<details class="level lv2" id="understand"><summary><h2><span>🌿</span> Understand <small>The big ideas, the key words, and a quick check. Ages 10 and up.</small></h2></summary>\n`;
    if (concepts.length) {
      h += `<h3>The big ${concepts.length > 1 ? 'ideas' : 'idea'}</h3>\n`;
      concepts.forEach(c => { h += `<div class="idea"><h4>${esc(c.name)}</h4><p>${esc(c.sum)}</p></div>\n`; });
    }
    if (words.length) {
      h += `<h3>Key words</h3>\n<dl class="words">\n`;
      words.forEach(w => {
        h += `<div class="word" id="w-${esc(w.id)}"><dt>${esc(cap(w.w))}${w.say ? ` <span class="say">(${esc(w.say)})</span>` : ''}${SHOW_URDU && w.ur ? ` <span class="ur" lang="ur" dir="rtl">${esc(w.ur)}</span>` : ''}</dt>
<dd><p>${esc(w.mean)}</p>${w.ex ? `<p class="ex">Example: ${esc(w.ex)}</p>` : ''}${w.root ? `<p class="root">Where the word comes from: ${esc(w.root)}</p>` : ''}</dd></div>\n`;
      });
      h += `</dl>\n`;
    }
    if (miscs.length) {
      h += `<h3>Common mistakes</h3>\n<ul class="miscs">\n`;
      miscs.forEach(x => { h += `<li><p>${esc(x.kid)}</p>${x.talk ? `<p class="talk"><b>Talk about it:</b> ${esc(x.talk.replace(/^Ask:\s*/, 'Ask: '))}</p>` : ''}</li>\n`; });
      h += `</ul>\n`;
    }
    if (quiz.length) {
      h += `<h3 id="test">✏️ Test yourself</h3>
<p class="hint">${quiz.length} questions. Tap an answer to check it. ${quiz.some(q => q.hard) ? '⭐ marks a harder one: have a go, or skip it.' : ''}</p>
<div class="quiz">\n${quiz.map((q, i) => quizHtml(q, i)).join('\n')}\n<p class="score" aria-live="polite"></p>\n</div>\n`;
    }
    h += `</details>\n`;

    /* ---- level 3: Look ahead (left out for a subject whose exam level is not written yet) ---- */
    const formal = words.filter(w => w.formal);
    if (!sub.noExam) {
    h += `<details class="level lv3" id="exam"><summary><h2><span>🌳</span> Look ahead <small>Where this idea goes later, at IGCSE and O Level. For older learners, or anyone ready for more. It is not full exam preparation.</small></h2></summary>\n`;
    if (exam.need.length) {
      h += `<h3>What you need to know</h3>\n<ul class="need">\n${exam.need.map(n => /^NEW:\s*/.test(n)
        ? `<li class="new"><span class="tagnew">Not in the story yet</span> ${esc(n.replace(/^NEW:\s*/, ''))}</li>`
        : `<li>${esc(n)}</li>`).join('\n')}\n</ul>\n`;
    }
    if (exam.f && exam.f.length) {
      h += `<h3>Formulas</h3>\n<div class="formulas">\n${exam.f.map(f => `<div class="formula"><b>${esc(f[0])}</b><p class="fw">${esc(f[1])}</p>${f[2] ? `<p class="fs">${esc(f[2])}</p>` : ''}<p class="fu">Unit: ${esc(f[3])}</p></div>`).join('\n')}\n</div>\n`;
    }
    if (exam.ex) {
      h += `<h3>Worked example</h3>\n<div class="worked"><p class="wq">${esc(exam.ex.q)}</p><ol>${exam.ex.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol><p class="wa"><b>Answer:</b> ${esc(exam.ex.a)}</p></div>\n`;
    }
    h += practiceHtml(ep.id);   /* nothing for a chapter with no practice data yet */
    if (formal.length) {
      h += `<h3>Exam definitions</h3>\n<dl class="defs">\n${formal.map(w => `<div><dt>${esc(cap(w.w))}</dt><dd>${esc(w.formal)}</dd></div>`).join('\n')}\n</dl>\n`;
    }
    h += `</details>\n`;
    }

    h += board;
    const share = `${m.h}: ${aAn(sub.label)} story lesson for ages 8 to 12\n${SITE}${url}`;
    h += `<section class="related" aria-labelledby="related-h"><h2 id="related-h">Related topics</h2>
<ul>${RELATED[key + '/' + ep.id].map(b => `<li><a href="${b.href}">${esc(b.h)}</a>${b.key !== key ? ` <small>${esc(MAP[b.key].label)}</small>` : ''}</li>`).join('')}</ul>
<p><a class="share" href="https://wa.me/?text=${encodeURIComponent(share)}" target="_blank" rel="noopener noreferrer">Share on WhatsApp</a></p></section>\n`;
    h += `<nav class="pn" aria-label="More topics">${prev ? `<a href="${BASE}${key}/${sub.chapters[prev.id].slug}/">← ${esc(sub.chapters[prev.id].h)}</a>` : '<span></span>'}<a href="${BASE}${key}/">All ${esc(sub.label)} topics</a>${next ? `<a href="${BASE}${key}/${sub.chapters[next.id].slug}/">${esc(sub.chapters[next.id].h)} →</a>` : '<span></span>'}</nav>
<p class="note">For ages 8 to 12, and the grown-ups helping them. Children meet these ideas again later at ${esc(meet(sub))}. This page builds understanding; it is not exam preparation.${sub.noExam ? '' : ' “Extended” marks the harder points.'}</p>
</main>\n` + foot;

    fs.mkdirSync(path.join(outDir, m.slug), { recursive: true });
    fs.writeFileSync(path.join(outDir, m.slug, 'index.html'), h);
    pages.push(url);
    summary.push({ key, id: ep.id, slug: m.slug, words: words.length, ideas: concepts.length, miscs: miscs.length, quiz: quiz.length, need: exam.need.length, practice: (PRACTICE[ep.id] || []).length });
  });

  /* the subject's topic list, grouped by syllabus area */
  const groups = [];
  eps.forEach(ep => {
    const top = sectionOf(sub, ep).split('.')[0];
    let g = groups.find(x => x.top === top);
    if (!g) groups.push(g = { top, eps: [] });
    g.eps.push(ep);
  });
  const url = `${BASE}${key}/`;
  const cr = crumbs([{ name: 'Home', href: BASE }, { name: sub.label, href: url }]);
  const title = `${sub.label} Topics for Ages 8 to 12 | ${NAME}`;
  const desc = `${eps.length} ${sub.label} topics explained simply for ages 8 to 12. Each has key words, common mistakes, a quick quiz and a story chapter to play.`;
  const list = { '@context': 'https://schema.org', '@type': 'ItemList', name: `${sub.label} topics`,
    itemListElement: eps.map((e, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}${BASE}${key}/${sub.chapters[e.id].slug}/`, name: sub.chapters[e.id].h })) };
  let h = head({ title, desc, url: SITE + url, ld: [list, cr.ld], image: key });
  h += `<main id="main" tabindex="-1">\n${cr.html}\n<header class="intro">
<p class="kicker">${eps.length} topics</p>
<h1>${esc(sub.label)} topics, explained simply</h1>
<p class="lede">Each topic is also a story chapter. Read it here, then play it.</p>
${sub.intro ? `<p class="hint">${esc(sub.intro)}</p>\n` : ''}<a class="play" href="${sub.labUrl}"><span class="ico">${sub.icon}</span><span><b>Play ${esc(sub.lab)} as a story</b><small>No account needed</small></span><span class="go">Play →</span></a>
</header>\n`;
  groups.forEach(g => {
    const gw = sub.inOrder ? g.eps[0].world : null;
    h += `<section id="s-${esc(g.top)}"><h2>${esc(sub.sections[g.top] || 'Topics')}</h2>\n${gw ? `<p class="hint">World ${worldNo[gw]} “${esc(sub.worlds[gw])}” · ${g.eps.length} chapters, played in this order</p>\n` : ''}<ul class="topics">\n`;
    g.eps.forEach((e, gi) => {
      const m = sub.chapters[e.id], c = data.concepts[(e.concepts || [])[0]];
      /* one "Start here" per subject; where chapters open one by one, each world's first chapter is marked more quietly */
      const chip = e.id === sub.start ? ' <span class="here">Start here</span>' : ((sub.inOrder || sub.worldStarts) && gi === 0 ? ' <span class="here soft">World start</span>' : '');
      h += `<li><a href="${BASE}${key}/${m.slug}/"><b>${esc(m.h)}${e.age ? ` <span class="age">${esc(e.age)}</span>` : ''}${chip}</b><small>${esc(c ? snippet(c.sum, 110) : '')}</small></a></li>\n`;
    });
    h += `</ul>\n</section>\n`;
  });
  h += `<p class="note">${eps.some(e => e.age) ? '8+ and 10+ show the age each chapter suits. ' : ''}Children meet these ideas again later at ${esc(meet(sub))}.${sub.noExam && sub.intro ? ' These chapters are a foundation, not exam preparation.' : ''}</p>\n</main>\n` + foot;
  fs.writeFileSync(path.join(outDir, 'index.html'), h);
  pages.unshift(url);
  PROG[key] = { sub, eps, worldNo };
  if (!sub.noExam) SUBJ[key] = { sub, eps, worldNo, quizCount: Object.fromEntries(summary.filter(s => s.key === key).map(s => [s.id, s.quiz])) };
}

/* the front page, the story and the information pages */
const sitePages = require('./site-pages.js')({ SITE, BASE, NAME, CONTACT_EMAIL, PROG, head, foot, crumbs, esc });
sitePages.push(...require('./twelve-weeks.js')({ SITE, BASE, DATA, PROG, head, foot, crumbs, esc }));   /* plan/twelve-weeks/ */
for (const pg of sitePages) {
  fs.mkdirSync(path.join(ROOT, pg.dir), { recursive: true });
  fs.writeFileSync(path.join(ROOT, pg.dir, 'index.html'), pg.html);
  if (pg.dir && !pg.noindex) pages.push(BASE + pg.dir + '/');   /* a draft page stays out of the sitemap */
}

/* every subject the progress page can show. All of them have topic pages here now, so each chapter links to its page. A subject
   that is not in topics.js would still be listed: its chapters come straight from the lab folder and link nowhere.
   pre = where the lab keeps its saves (never change these). Where the lab has a pack.js, the build checks pre against it. */
const REPORT = [['physics', 'plabNext_'], ['maths', 'mathsLab_'], ['pakistan', 'pkStudies_'], ['english', 'engLab_', 'English'], ['geography', 'geoStory_', 'Geography'], ['coding', 'codingLab_', 'Coding'], ['biology', 'bioLab_', 'Biology'], ['chemistry', 'chemLab_', 'Chemistry'], ['money', 'moneyLab_', 'Money'], ['history', 'historyLab_', 'World History'], ['business', 'businessLab_', 'Business'], ['urdu', 'urduLab_', 'Urdu'], ['arabic', 'arabicLab_', 'Arabic'], ['islamiyat', 'islamiyatLab_', 'Islamiyat']].map(([key, pre, label]) => {
  const hub = PROG[key];
  const packFile = path.join(ROOT, LABS[key], 'js', 'pack.js');
  let eps, worlds, pack = null;
  if (fs.existsSync(packFile)) {
    const box = { window: {} };
    require('vm').runInNewContext(fs.readFileSync(packFile, 'utf8'), box);
    pack = box.window.PACK;
    if (pack.keyPrefix !== pre) throw new Error(`${key}: the lab saves under ${pack.keyPrefix}, not ${pre}`);
  }
  if (hub) { eps = hub.eps; worlds = Object.entries(hub.sub.worlds); }
  else {
    if (!pack) throw new Error(`${key}: no pack.js in the lab folder, and no entry in topics.js`);
    eps = extract(key).episodes; worlds = pack.worlds.map(w => [w.id, w.name]);
  }
  const lost = eps.filter(e => !worlds.some(w => w[0] === e.world));
  if (!eps.length || lost.length) throw new Error(`${key}: ${eps.length} chapters, ${lost.length} in no known world`);
  return { label: label || hub.sub.label, pre,
    worlds: worlds.map(([id, name]) => [name, eps.filter(e => e.world === id).map(e => hub ? [e.id, e.title, hub.sub.chapters[e.id].h, `${BASE}${key}/${hub.sub.chapters[e.id].slug}/`] : [e.id, e.title])]).filter(w => w[1].length),
    ideas: [...new Set(eps.flatMap(e => e.concepts || []))] };
});

/* the parents' pages: plan your term, and printable progress */
const parents = require('./parents.js')({ SITE, BASE, SUBJ, PROG, REPORT, EXAM, PRACTICE, head, foot, crumbs, esc, jsonld, sectionOf });
for (const pg of parents.pages) {
  fs.mkdirSync(path.join(ROOT, pg.dir), { recursive: true });
  fs.writeFileSync(path.join(ROOT, pg.dir, 'index.html'), pg.html);
  pages.push(BASE + pg.dir + '/');
}

/* printable practice tests (tools/tests.js writes its own pages into tests/; PDFs are made afterwards by tools/make-pdfs.js) */
const tests = require('./tests.js')({ SITE, BASE, head, foot, crumbs });
pages.push(...tests.pages);
console.log(tests.report);

require('./script-pages.js')(ROOT);   /* Urdu and Arabic script: right to left, in its own font */

/* sitemap: the hub, the subject lists and every topic page, plus the labs themselves */
const all = [BASE, ...pages];
const sm = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all.map(u => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}
${Object.keys(MAP).map(k => `  <url><loc>${SITE}${MAP[k].labUrl}</loc></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sm);
/* search engines only read robots.txt at the root of a domain, so this one starts to count when the site has its own domain */
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}${BASE}sitemap.xml\n`);
fs.writeFileSync(path.join(ROOT, 'NOTICE.md'), `# Notice

© ${YEAR} ${NAME}. All rights reserved.

The lessons, stories, pictures and code may not be copied, republished or sold without written permission. Personal, family and classroom use of the website is welcome: see the Terms page.

An independent project. Not affiliated with or endorsed by Cambridge University Press & Assessment.

## Font

The Quicksand font in \`assets/fonts/\` is not ours. It is used under the SIL Open Font License 1.1: see \`assets/fonts/OFL.txt\`.
`);

console.log(`built ${summary.length} topic pages + ${Object.keys(MAP).length} subject lists; sitemap has ${all.length + Object.keys(MAP).length} addresses`);
const thin = summary.filter(s => !s.words || !s.ideas || !s.miscs || s.quiz < 3 || (!s.need && !MAP[s.key].noExam));
console.log('quiz questions:', summary.reduce((n, s) => n + s.quiz, 0), '· pages with a worked example:', Object.values(EXAM).filter(e => e.ex).length);
if (thin.length) console.log('pages missing a section:', thin);
const noPractice = summary.filter(s => !s.practice && !MAP[s.key].noExam).map(s => s.id);
console.log('topics with exam-style practice:', summary.length - noPractice.length, 'of', summary.length, noPractice.length ? '· missing: ' + noPractice.join(', ') : '');
console.log(parents.report);
Object.keys(MAP).forEach(k => { const st = MAP[k].start;
  if (!summary.some(x => x.key === k && x.id === st)) { console.error(`${k}: start chapter "${st}" is not a built chapter`); process.exitCode = 1; } });
if (!CONTACT_EMAIL) console.warn('\nWARNING: CONTACT_EMAIL is empty in tools/build.js, so /contact/ says an address is being set up. Set it before promoting the site.');
if (GOATCOUNTER) console.warn('\nWARNING: GOATCOUNTER is on, but /privacy/ says there is no visit counting. Rewrite that page first.');
if (practiceProblems.length) { console.error('practice.js problems:\n  ' + practiceProblems.join('\n  ')); process.exitCode = 1; }
