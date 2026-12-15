/* Checks a Maths Lab world data file (tools/maths-wN.js) or the World 1 board file before the full build is run.
   Usage:  node tools/check-maths-data.js 4            (checks tools/maths-w4.js against the chapters of world 4 in ../maths-lab)
           node tools/check-maths-data.js 1            (checks tools/maths-w1-board.js)
   It never writes anything. It prints every problem it finds and exits 1 if there is one. */
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const n = Number(process.argv[2]);
const ORDER = ['number', 'market', 'measure', 'fair', 'balloon', 'recipe', 'kites'];
if (!(n >= 1 && n <= 7)) { console.error('give a world number, 1 to 7'); process.exit(2); }
const ROOT = path.join(__dirname, '..');
const data = JSON.parse(execFileSync(process.execPath, [path.join(__dirname, 'extract.js'), path.join(ROOT, '../maths-lab')], { maxBuffer: 64 << 20 }).toString());
const ids = data.episodes.filter(e => e.world === ORDER[n - 1]).map(e => e.id);
const bad = [];
const say = m => bad.push(m);

/* 0580 codes in the data must be codes that appear in the Maths Lab plan (the plan took them from the Core pages) */
let known = null;
const planFile = path.join(ROOT, '../maths-lab-notes/PLAN.md');
if (fs.existsSync(planFile)) known = new Set((fs.readFileSync(planFile, 'utf8').match(/\bC\d{1,2}(?:\.\d{1,2}){0,2}\b/g) || []));

function checkBoard(id, b) {
  const w = `${id} board`;
  if (!b || typeof b !== 'object') return say(`${w}: missing`);
  const keys = Object.keys(b).sort().join(',');
  if (keys !== 'cam,edx,ks,ol') say(`${w}: needs exactly cam, edx, ks, ol (has ${keys})`);
  if (!Array.isArray(b.cam) || !b.cam.length || b.cam.some(s => typeof s !== 'string' || s.length < 4)) say(`${w}.cam: an array of strings (Cambridge IGCSE 0580 Core, with confirmed codes)`);
  else b.cam.forEach(s => (s.match(/\bC\d{1,2}(?:\.\d{1,2}){0,2}\b/g) || []).forEach(c => { if (known && !known.has(c)) say(`${w}.cam: code ${c} is not in the plan, so it is not confirmed: leave it out`); }));
  ['ol', 'edx'].forEach(k => {
    if (typeof b[k] !== 'string' || b[k].length < 3) say(`${w}.${k}: a topic name as a string`);
    else if (/\d/.test(b[k]) || /\(check\)|letter/i.test(b[k])) say(`${w}.${k}: topic NAME only, no numbers or "check": "${b[k]}"`);
  });
  if (typeof b.ks !== 'string' || b.ks.length < 10) say(`${w}.ks: a sentence about the KS2 / KS3 foundations`);
  else if (/\(check\)/i.test(b.ks)) say(`${w}.ks: remove "(check)"`);
  JSON.stringify(b).replace(/\b(?:0096|0862|0845)\b/g, m => say(`${w}: leave Cambridge Primary / Lower Secondary codes out (${m})`));
}

if (n === 1) {
  const f = require(path.join(__dirname, 'maths-w1-board.js'));
  ids.forEach(id => { if (!f[id]) say(`maths-w1-board.js: missing ${id}`); else checkBoard(id, f[id]); });
  Object.keys(f).filter(id => !ids.includes(id)).forEach(id => say(`maths-w1-board.js: unknown chapter ${id}`));
} else {
  const f = require(path.join(__dirname, `maths-w${n}.js`));
  const slugs = new Set();
  for (const id of ids) {
    const c = (f.chapters || {})[id], e = (f.exam || {})[id], p = (f.practice || {})[id];
    if (!c) { say(`${id}: no entry in chapters`); }
    else {
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.slug || '')) say(`${id}: slug must be lower-case words joined by hyphens`);
      else if (slugs.has(c.slug)) say(`${id}: duplicate slug ${c.slug}`); else slugs.add(c.slug);
      if (!c.h || c.h.length < 8 || c.h.length > 70) say(`${id}: h (the topic name as people search for it) should be 8 to 70 characters`);
      checkBoard(id, c.board);
    }
    if (!e) say(`${id}: no entry in exam`);
    else {
      if (!Array.isArray(e.need) || e.need.length < 3 || e.need.some(s => typeof s !== 'string')) say(`${id}: exam.need needs at least 3 points`);
      if (!Array.isArray(e.f)) say(`${id}: exam.f must be an array (empty when there is no formula)`);
      else e.f.forEach((r, i) => { if (!Array.isArray(r) || r.length !== 4 || r.some(s => typeof s !== 'string')) say(`${id}: exam.f[${i}] must be [name, in words, in symbols, unit]`); });
      if (!e.ex || !e.ex.q || !Array.isArray(e.ex.steps) || !e.ex.steps.length || !e.ex.a) say(`${id}: exam.ex needs q, steps and a`);
    }
    if (!Array.isArray(p) || p.length < 2 || p.length > 3) say(`${id}: practice needs 2 or 3 questions`);
    else {
      const CMD = /(^|[.?)] )(State|Describe|Explain|Calculate|Write down|Write|Work out|Find|Show that|Determine|Name|Identify|Give|Put)\b/;
      p.forEach((q, i) => {
        const w = `${id} practice ${i + 1}`;
        if (!q.t || !CMD.test(q.t)) say(`${w}: needs a command word at the start of a sentence`);
        if (/\b(diagram|figure|shown below|shown above|picture|sketch below|grid below|graph below|table below|number line below)\b/i.test(q.t || '')) say(`${w}: the page has no pictures, so write the question in words and numbers only`);
        if (!(q.m >= 1) || !Array.isArray(q.ms) || !q.ms.length) say(`${w}: needs m and ms`);
        else if (q.any ? q.any !== q.m || q.ms.length < q.any : q.ms.reduce((s, x) => s + (Array.isArray(x) ? x[1] : 1), 0) !== q.m) say(`${w}: the mark scheme does not add up to ${q.m}`);
        if (q.ext !== undefined && q.ext !== true) say(`${w}: ext is only ever true`);
      });
    }
  }
  Object.keys(f.chapters || {}).concat(Object.keys(f.exam || {}), Object.keys(f.practice || {})).filter(id => !ids.includes(id)).forEach(id => say(`unknown chapter id ${id}`));
}
if (bad.length) { console.error(`maths world ${n}: ${bad.length} problem(s)\n  ` + bad.join('\n  ')); process.exit(1); }
console.log(`maths world ${n}: ${ids.length} chapters OK`);
