/* Builds one search-friendly topic page per lab chapter, a topic list per subject, and the sitemap.
   Run from the learnwithfamza folder:  node tools/build.js
   It reads the labs' chapter files (never changes them) and writes physics/, maths/ and sitemap.xml here. */
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');

const SITE = 'https://ansmou.github.io';   /* change both when the site moves to its own domain */
const BASE = '/learnwithfamza/';
const ROOT = path.join(__dirname, '..');
const LABS = { physics: '../physics-lab', maths: '../maths-lab' };
const MAP = require('./topics.js');

const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const jsonld = o => JSON.stringify(o).replace(/</g, '\\u003c');
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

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

function head({ title, desc, url, ld }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#1f4e5f">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Learn with Famza">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🦉</text></svg>">
<link rel="stylesheet" href="${BASE}assets/topic.css">
${ld.map(o => `<script type="application/ld+json">${jsonld(o)}</script>`).join('\n')}
</head>
<body>
<div class="wrap">
<div class="top"><a class="logo" href="${BASE}"><span>🦉</span>Learn with Famza</a>
<nav aria-label="Subjects"><a href="${BASE}physics/">Physics</a><a href="${BASE}maths/">Maths</a><a href="${BASE}#parents">For parents</a></nav></div>
`;
}
const foot = `<footer><span>🦉 <a href="${BASE}">Learn with Famza</a> · free story-first lessons for O Level and IGCSE</span><span>No accounts, no ads</span></footer>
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

function sectionOf(sub, ep) {
  if (sub.sectionOf) return sub.sectionOf(ep);
  return String(ep.room || '');
}
function sectionLabel(sub, sec) {
  const name = sub.sections[sec];
  if (!name) return '';
  return /^\d/.test(sec) && sub.label === 'Physics' ? `${sec} ${name}` : name;
}

const pages = [];   /* every built page, for the sitemap */
const summary = [];

for (const key of Object.keys(MAP)) {
  const sub = MAP[key];
  const data = JSON.parse(execFileSync(process.execPath, [path.join(__dirname, 'extract.js'), path.join(ROOT, LABS[key])], { maxBuffer: 64 << 20 }).toString());
  const outDir = path.join(ROOT, key);
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });

  const eps = data.episodes.filter(e => sub.chapters[e.id]);
  const missing = data.episodes.filter(e => !sub.chapters[e.id]).map(e => e.id);
  if (missing.length) console.warn(`[${key}] chapters with no entry in topics.js (skipped): ${missing.join(', ')}`);
  const worldCount = {}, worldNo = {};
  Object.keys(sub.worlds).forEach((w, i) => { worldNo[w] = i + 1; });
  eps.forEach(e => { worldCount[e.world] = (worldCount[e.world] || 0) + 1; e._ch = worldCount[e.world]; });

  eps.forEach((ep, idx) => {
    const m = sub.chapters[ep.id];
    const url = `${BASE}${key}/${m.slug}/`;
    const concepts = (ep.concepts || []).map(id => data.concepts[id]).filter(Boolean);
    const words = (ep.words || []).map(id => data.words[id]).filter(Boolean);
    const miscs = data.miscs.filter(x => (ep.concepts || []).includes(x.c));
    const sec = sectionOf(sub, ep), top = sec.split('.')[0];
    const secLab = sectionLabel(sub, sec);
    /* keep titles short enough for search results; add the site name only when it fits */
    const base = `${m.h} | O Level & IGCSE ${sub.label}`;
    const title = base.length <= 52 ? base + ' | Learn with Famza' : base;
    const desc = snippet(concepts.map(c => c.sum).join(' '), 155);
    const world = sub.worlds[ep.world] || ep.world;
    const prev = eps[idx - 1], next = eps[idx + 1];
    const cr = crumbs([
      { name: 'Home', href: BASE },
      { name: sub.label, href: `${BASE}${key}/` },
      ...(sub.sections[top] && top !== sec ? [{ name: sub.sections[top], href: `${BASE}${key}/#s-${top}` }] : []),
      { name: m.h, href: url }
    ]);
    const lr = { '@context': 'https://schema.org', '@type': 'LearningResource', name: m.h, description: desc, url: SITE + url,
      inLanguage: 'en', isAccessibleForFree: true, learningResourceType: 'Lesson', educationalLevel: `O Level / IGCSE ${sub.label}`,
      audience: { '@type': 'EducationalAudience', educationalRole: 'student' },
      teaches: concepts.map(c => c.name),
      keywords: words.map(w => w.w).join(', '),
      educationalAlignment: [
        { '@type': 'AlignmentObject', alignmentType: 'educationalSubject', targetName: `Cambridge O Level ${sub.label} (${sub.olevel})` },
        { '@type': 'AlignmentObject', alignmentType: 'educationalSubject', targetName: `Cambridge IGCSE ${sub.label} (${sub.igcse})${secLab ? ': ' + secLab : ''}` }],
      isPartOf: { '@type': 'Course', name: sub.lab, url: SITE + sub.labUrl },
      publisher: { '@type': 'Organization', name: 'Learn with Famza', url: SITE + BASE } };

    let h = head({ title, desc, url: SITE + url, ld: [lr, cr.ld] });
    h += `<main>\n${cr.html}\n<header class="intro">
<p class="kicker">${esc(sub.label)}${secLab ? ' · ' + esc(secLab) : ''}</p>
<h1>${esc(m.h)}</h1>
<p class="lede">${esc(`A simple explanation for O Level and IGCSE ${sub.label}: the big ${concepts.length > 1 ? 'ideas' : 'idea'}, ${words.length} key ${words.length === 1 ? 'word' : 'words'}, the mistakes people often make, and a story chapter to play.`)}</p>
<a class="play" href="${sub.labUrl}"><span class="ico">${sub.icon}</span><span><b>Play this as a story</b><small>${esc(sub.lab)} · World ${worldNo[ep.world] || ''} “${esc(world)}”, chapter ${ep._ch}: “${esc(ep.title)}”</small></span><span class="go">Open ${esc(sub.lab)} →</span></a>
</header>\n`;

    if (concepts.length > 1) {
      h += `<section><h2>The big ideas</h2>\n`;
      concepts.forEach(c => { h += `<div class="idea"><h3>${esc(c.name)}</h3><p>${esc(c.sum)}</p></div>\n`; });
      h += `</section>\n`;
    } else if (concepts.length === 1) {
      h += `<section><h2>${esc(concepts[0].name)}</h2><p>${esc(concepts[0].sum)}</p></section>\n`;
    }

    if (words.length) {
      h += `<section><h2>Key words</h2>\n<dl class="words">\n`;
      words.forEach(w => {
        h += `<div class="word" id="w-${esc(w.id)}"><dt>${esc(cap(w.w))}${w.say ? ` <span class="say">(${esc(w.say)})</span>` : ''}${w.ur ? ` <span class="ur" lang="ur" dir="rtl">${esc(w.ur)}</span>` : ''}</dt>
<dd><p>${esc(w.mean)}</p>${w.ex ? `<p class="ex">Example: ${esc(w.ex)}</p>` : ''}${w.formal ? `<details><summary>The exam-style definition</summary><p>${esc(w.formal)}</p></details>` : ''}${w.root ? `<p class="root">Where the word comes from: ${esc(w.root)}</p>` : ''}</dd></div>\n`;
      });
      h += `</dl>\n</section>\n`;
    }

    if (miscs.length) {
      h += `<section><h2>Common mistakes</h2>\n<ul class="miscs">\n`;
      miscs.forEach(x => { h += `<li><p>${esc(x.kid)}</p>${x.talk ? `<p class="talk"><b>Talk about it:</b> ${esc(x.talk.replace(/^Ask:\s*/, 'Ask: '))}</p>` : ''}</li>\n`; });
      h += `</ul>\n</section>\n`;
    }

    const qs = concepts.filter(c => c.dinner);
    if (qs.length) {
      h += `<section><h2>Questions to think about</h2>\n`;
      qs.forEach(c => {
        const { q, a } = splitQA(c.dinner);
        h += `<div class="q"><p>${esc(q)}</p>${a ? `<details><summary>Show the answer</summary><p>${esc(a)}</p></details>` : ''}</div>\n`;
      });
      h += `</section>\n`;
    }

    const homes = concepts.filter(c => c.home);
    if (homes.length) {
      h += `<section><h2>Try it at home</h2>\n`;
      homes.forEach(c => { h += `<div class="home"><p>${esc(c.home)}</p></div>\n`; });
      h += `</section>\n`;
    }

    h += `<nav class="pn" aria-label="More topics">${prev ? `<a href="${BASE}${key}/${sub.chapters[prev.id].slug}/">← ${esc(sub.chapters[prev.id].h)}</a>` : '<span></span>'}<a href="${BASE}${key}/">All ${esc(sub.label)} topics</a>${next ? `<a href="${BASE}${key}/${sub.chapters[next.id].slug}/">${esc(sub.chapters[next.id].h)} →</a>` : '<span></span>'}</nav>
<p class="note">Written for children aged 8 and up and the grown-ups helping them. It builds the ideas behind Cambridge IGCSE ${esc(sub.label)} (${sub.igcse}), which covers much the same ground as Cambridge O Level ${esc(sub.label)} (${sub.olevel}).</p>
</main>\n` + foot;

    fs.mkdirSync(path.join(outDir, m.slug), { recursive: true });
    fs.writeFileSync(path.join(outDir, m.slug, 'index.html'), h);
    pages.push(url);
    summary.push({ key, slug: m.slug, words: words.length, ideas: concepts.length, miscs: miscs.length });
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
  const title = `O Level & IGCSE ${sub.label} Topics Explained for Kids | Learn with Famza`;
  const desc = `${eps.length} ${sub.label.toLowerCase()} topics explained simply, with key words, common mistakes and a story chapter to play for each. For O Level ${sub.olevel} and IGCSE ${sub.igcse}, ages 8 and up.`;
  const list = { '@context': 'https://schema.org', '@type': 'ItemList', name: `${sub.label} topics`,
    itemListElement: eps.map((e, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}${BASE}${key}/${sub.chapters[e.id].slug}/`, name: sub.chapters[e.id].h })) };
  let h = head({ title, desc, url: SITE + url, ld: [list, cr.ld] });
  h += `<main>\n${cr.html}\n<header class="intro">
<p class="kicker">${esc(sub.codes)}</p>
<h1>${esc(sub.label)} topics, explained simply</h1>
<p class="lede">Every topic here is also a story chapter in ${esc(sub.lab)}, set in ${esc(sub.host)}. Read the explanation, learn the key words, check the common mistakes, then play the chapter.</p>
<a class="play" href="${sub.labUrl}"><span class="ico">${sub.icon}</span><span><b>Play ${esc(sub.lab)}</b><small>Free · no account · progress saved on your device</small></span><span class="go">Open ${esc(sub.lab)} →</span></a>
</header>\n`;
  groups.forEach(g => {
    h += `<section id="s-${esc(g.top)}"><h2>${esc(sub.sections[g.top] || 'Topics')}</h2>\n<ul class="topics">\n`;
    g.eps.forEach(e => {
      const m = sub.chapters[e.id], c = data.concepts[(e.concepts || [])[0]];
      h += `<li><a href="${BASE}${key}/${m.slug}/"><b>${esc(m.h)}</b><small>${esc(c ? snippet(c.sum, 110) : '')}</small></a></li>\n`;
    });
    h += `</ul>\n</section>\n`;
  });
  h += `<p class="note">The topics follow the order of the story. They build the ideas behind Cambridge IGCSE ${esc(sub.label)} (${sub.igcse}), which covers much the same ground as Cambridge O Level ${esc(sub.label)} (${sub.olevel}).</p>\n</main>\n` + foot;
  fs.writeFileSync(path.join(outDir, 'index.html'), h);
  pages.unshift(url);
}

/* sitemap: the hub, the subject lists and every topic page, plus the labs themselves */
const all = [BASE, ...pages];
const sm = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all.map(u => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}
  <url><loc>${SITE}/physics-lab/</loc></url>
  <url><loc>${SITE}/maths-lab/</loc></url>
</urlset>
`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sm);

console.log(`built ${summary.length} topic pages + ${Object.keys(MAP).length} subject lists; sitemap has ${all.length + 2} addresses`);
const thin = summary.filter(s => !s.words || !s.ideas || !s.miscs);
if (thin.length) console.log('pages missing a section:', thin);
