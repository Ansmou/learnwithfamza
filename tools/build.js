/* Builds one search-friendly topic page per lab chapter, a topic list per subject, and the sitemap.
   Run from the learnwithfamza folder:  node tools/build.js
   It reads the labs' chapter files (never changes them) and writes physics/, maths/ and sitemap.xml here. */
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');

const SITE = 'https://ansmou.github.io';   /* change both when the site moves to its own domain */
const BASE = '/learnwithfamza/';
const ROOT = path.join(__dirname, '..');
/* the labs are read from the sibling folders; set LABS_DIR to read a clean copy instead
   (for example the published versions, when the lab folders have unfinished edits) */
const LABS = process.env.LABS_DIR ? { physics: path.relative(ROOT, path.join(process.env.LABS_DIR, 'physics-lab')), maths: path.relative(ROOT, path.join(process.env.LABS_DIR, 'maths-lab')), pakistan: path.relative(ROOT, path.join(process.env.LABS_DIR, 'pakistan-studies-lab')) }
  : { physics: '../physics-lab', maths: '../maths-lab', pakistan: '../pakistan-studies-lab' };
const MAP = require('./topics.js');
const EXAM = require('./exam.js');
const PRACTICE = require('./practice.js');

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

function head({ title, desc, url, ld, quiz, type }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#1f4e5f">
<meta property="og:type" content="${type || 'article'}">
<meta property="og:site_name" content="Learn with Famza">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🦉</text></svg>">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Quicksand:wght@500;600;700&display=swap">
<link rel="stylesheet" href="${BASE}assets/topic.css">${quiz ? `\n<script src="${BASE}assets/quiz.js" defer></script>` : ''}
${ld.map(o => `<script type="application/ld+json">${jsonld(o)}</script>`).join('\n')}
</head>
<body>
<div class="wrap">
<div class="top"><a class="logo" href="${BASE}"><span>🦉</span>Learn with Famza</a>
<nav aria-label="Subjects"><a href="${BASE}physics/">Physics</a><a href="${BASE}maths/">Maths</a><a href="${BASE}pakistan/">Pakistan Studies</a><a href="${BASE}plan/">Plan</a><a href="${BASE}#parents">For parents</a></nav></div>
`;
}
const foot = `<footer><span>🦉 <a href="${BASE}">Learn with Famza</a> · free story-based lessons for curious children, ages 8 to 12</span><span>No accounts, no ads</span></footer>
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

const pages = [];   /* every built page, for the sitemap */
const SUBJ = {};    /* what the plan page needs from each subject */
const PROG = {};    /* what the progress page needs: every subject */
const summary = [];

for (const key of Object.keys(MAP)) {
  const sub = MAP[key];
  const data = JSON.parse(execFileSync(process.execPath, [path.join(__dirname, 'extract.js'), path.join(ROOT, LABS[key])], { maxBuffer: 64 << 20 }).toString());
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
    /* keep titles short enough for search results; add the site name only when it fits */
    let base = `${m.h} | O Level & IGCSE ${sub.label}`;
    if (base.length > 62) base = `${m.h} | IGCSE ${sub.label}`;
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
    const bd = m.board;
    let board = '';
    const alignment = bd ? [
      { '@type': 'AlignmentObject', alignmentType: 'educationalSubject', targetName: `Cambridge IGCSE ${sub.label} (${sub.igcse}) Core: ${bd.cam.join('; ')}` },
      { '@type': 'AlignmentObject', alignmentType: 'educationalSubject', targetName: `Cambridge O Level ${sub.label} (${sub.olevel}): ${bd.ol}` },
      { '@type': 'AlignmentObject', alignmentType: 'educationalSubject', targetName: `Pearson Edexcel International GCSE ${sub.label} (4MA1), Foundation: ${bd.edx}` }] : [
      { '@type': 'AlignmentObject', alignmentType: 'educationalSubject', targetName: `Cambridge O Level ${sub.label} (${sub.olevel})` },
      { '@type': 'AlignmentObject', alignmentType: 'educationalSubject', targetName: `Cambridge IGCSE ${sub.label} (${sub.igcse})${secLab ? ': ' + secLab : ''}` },
      ...(sub.pearson ? [{ '@type': 'AlignmentObject', alignmentType: 'educationalSubject', targetName: `Pearson Edexcel International GCSE ${sub.label} (${sub.pearson})` }] : [])];
    const lr = { '@context': 'https://schema.org', '@type': 'LearningResource', name: m.h, description: desc, url: SITE + url,
      inLanguage: 'en', isAccessibleForFree: true, learningResourceType: 'Lesson', educationalLevel: `O Level / IGCSE ${sub.label}`,
      audience: { '@type': 'EducationalAudience', educationalRole: 'student' },
      teaches: concepts.map(c => c.name),
      keywords: words.map(w => w.w).join(', '),
      educationalAlignment: alignment,
      isPartOf: { '@type': 'Course', name: sub.lab, url: SITE + sub.labUrl },
      publisher: { '@type': 'Organization', name: 'Learn with Famza', url: SITE + BASE } };

    const exam = EXAM[ep.id] || { need: [], f: [], ex: null };
    const quiz = pickQuiz(ep);
    const kidQs = concepts.filter(c => c.dinner), homes = concepts.filter(c => c.home);

    let h = head({ title, desc, url: SITE + url, ld: [lr, cr.ld], quiz: true });
    /* Maths Lab opens a world's chapters in order; Physics Lab opens them all */
    const where = `World ${worldNo[ep.world] || ''}, chapter ${ep._ch}`;
    const tip = sub.inOrder && ep._ch > 1
      ? `${where}. Chapters open one by one, so start at chapter 1 of this world.`
      : `${where}: “${esc(ep.title)}”`;
    const playCard = `<a class="play" href="${sub.labUrl}"><span class="ico">${sub.icon}</span><span><b>Play this as a story</b><small>${tip}</small></span><span class="go">Play →</span></a>`;
    h += `<main>\n${cr.html}\n<header class="intro">
<p class="kicker">${esc(sub.label)}${secLab ? ' · ' + esc(secLab) : ''}</p>
<h1>${esc(m.h)}</h1>
${playCard}
<p class="lede">Or read it here, one level at a time.</p>
<nav class="levels${sub.noExam ? ' two' : ''}" aria-label="Levels">
<a class="lv1" href="#explore"><b>🌱 Explore</b><small>new to this? ages 8+</small></a>
<a class="lv2" href="#understand"><b>🌿 Understand</b><small>ideas, words, practice</small></a>
${sub.noExam ? '' : '<a class="lv3" href="#exam"><b>🌳 Exam-ready</b><small>definitions, formulas, practice</small></a>'}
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
        h += `<div class="word" id="w-${esc(w.id)}"><dt>${esc(cap(w.w))}${w.say ? ` <span class="say">(${esc(w.say)})</span>` : ''}${w.ur ? ` <span class="ur" lang="ur" dir="rtl">${esc(w.ur)}</span>` : ''}</dt>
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

    /* ---- level 3: Exam-ready (left out for a subject whose exam level is not written yet) ---- */
    const formal = words.filter(w => w.formal);
    if (!sub.noExam) {
    h += `<details class="level lv3" id="exam"><summary><h2><span>🌳</span> Exam-ready <small>${bd ? 'What the IGCSE exams expect (Cambridge and Pearson Edexcel).' : 'What the Cambridge IGCSE exam expects.'} For older learners, or anyone ready for more.</small></h2></summary>\n`;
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
    h += `<nav class="pn" aria-label="More topics">${prev ? `<a href="${BASE}${key}/${sub.chapters[prev.id].slug}/">← ${esc(sub.chapters[prev.id].h)}</a>` : '<span></span>'}<a href="${BASE}${key}/">All ${esc(sub.label)} topics</a>${next ? `<a href="${BASE}${key}/${sub.chapters[next.id].slug}/">${esc(sub.chapters[next.id].h)} →</a>` : '<span></span>'}</nav>
<p class="note">For children aged 8 and up, and the grown-ups helping them. Builds the ideas behind IGCSE ${esc(sub.label)} (${sub.igcse}) and O Level (${sub.olevel}). ${sub.noExam ? 'A first look from the basics, not exam coverage.' : '“Extended” marks the harder points.'}</p>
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
  const title = `O Level & IGCSE ${sub.label} Topics Explained for Kids | Learn with Famza`;
  const desc = `${eps.length} ${sub.label.toLowerCase()} topics explained simply, with key words, common mistakes and a story chapter to play for each. For O Level ${sub.olevel} and IGCSE ${sub.igcse}, ages 8 and up.`;
  const list = { '@context': 'https://schema.org', '@type': 'ItemList', name: `${sub.label} topics`,
    itemListElement: eps.map((e, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}${BASE}${key}/${sub.chapters[e.id].slug}/`, name: sub.chapters[e.id].h })) };
  let h = head({ title, desc, url: SITE + url, ld: [list, cr.ld] });
  h += `<main>\n${cr.html}\n<header class="intro">
<p class="kicker">${eps.length} topics</p>
<h1>${esc(sub.label)} topics, explained simply</h1>
<p class="lede">Each topic is also a story chapter. Read it here, then play it.</p>
<a class="play" href="${sub.labUrl}"><span class="ico">${sub.icon}</span><span><b>Play ${esc(sub.lab)} as a story</b><small>Free, no account</small></span><span class="go">Play →</span></a>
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
  h += `<p class="note">${eps.some(e => e.age) ? '8+ and 10+ show the age each chapter suits. ' : ''}Builds the ideas behind IGCSE ${esc(sub.label)} (${sub.igcse}) and O Level (${sub.olevel}).</p>\n</main>\n` + foot;
  fs.writeFileSync(path.join(outDir, 'index.html'), h);
  pages.unshift(url);
  PROG[key] = { sub, eps, worldNo };
  if (!sub.noExam) SUBJ[key] = { sub, eps, worldNo, quizCount: Object.fromEntries(summary.filter(s => s.key === key).map(s => [s.id, s.quiz])) };
}

/* the parents' pages: plan your term, and printable progress */
const parents = require('./parents.js')({ SITE, BASE, SUBJ, PROG, EXAM, PRACTICE, head, foot, crumbs, esc, jsonld, sectionOf });
for (const pg of parents.pages) {
  fs.mkdirSync(path.join(ROOT, pg.dir), { recursive: true });
  fs.writeFileSync(path.join(ROOT, pg.dir, 'index.html'), pg.html);
  pages.push(BASE + pg.dir + '/');
}

/* sitemap: the hub, the subject lists and every topic page, plus the labs themselves */
const all = [BASE, BASE + "story/", ...pages];   /* the story page is written by hand */
const sm = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all.map(u => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}
  <url><loc>${SITE}/physics-lab/</loc></url>
  <url><loc>${SITE}/maths-lab/</loc></url>
  <url><loc>${SITE}/pakistan-studies-lab/</loc></url>
</urlset>
`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sm);

console.log(`built ${summary.length} topic pages + ${Object.keys(MAP).length} subject lists; sitemap has ${all.length + 2} addresses`);
const thin = summary.filter(s => !s.words || !s.ideas || !s.miscs || s.quiz < 3 || !s.need);
console.log('quiz questions:', summary.reduce((n, s) => n + s.quiz, 0), '· pages with a worked example:', Object.values(EXAM).filter(e => e.ex).length);
if (thin.length) console.log('pages missing a section:', thin);
const noPractice = summary.filter(s => !s.practice).map(s => s.id);
console.log('topics with exam-style practice:', summary.length - noPractice.length, 'of', summary.length, noPractice.length ? '· missing: ' + noPractice.join(', ') : '');
console.log(parents.report);
{ /* the hub front page is written by hand: its topic counts must match what was built */
  const idx = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  Object.keys(MAP).forEach(k => { /* the front page names each subject's "Start with" chapter and links to its topic page */
    const st = MAP[k].start, sc = MAP[k].chapters[st];
    if (!sc || !summary.some(s => s.key === k && s.id === st)) { console.error(`${k}: start chapter "${st}" is not a built chapter`); process.exitCode = 1; }
    else if (!idx.includes(`href="${k}/${sc.slug}/"`)) { console.error(`index.html has no "Start with" link to ${k}/${sc.slug}/`); process.exitCode = 1; }
  });
  Object.keys(MAP).forEach(k => { const n = summary.filter(s => s.key === k).length, want = `${n} ${MAP[k].label} topics`;
    if (!idx.includes(want)) { console.error(`index.html does not say "${want}"`); process.exitCode = 1; } });
}
if (practiceProblems.length) { console.error('practice.js problems:\n  ' + practiceProblems.join('\n  ')); process.exitCode = 1; }
