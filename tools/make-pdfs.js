/* Makes the PDF file of every practice test: tests/<subject>/<world>-a.pdf and -b.pdf.
   It opens each built test page in a private headless browser, with the print style sheet, and saves it as A4.

   Run from the learnwithfamza folder, after the pages are built (node tools/tests.js, or the main build):
     node tools/make-pdfs.js           only the tests whose page changed since their PDF was made, or that have no PDF yet
     node tools/make-pdfs.js --all     every PDF again
     node tools/make-pdfs.js maths     only tests whose address contains this text

   It writes only inside tests/: the PDF files and tests/pdfs.json (which version of each page its PDF was made from, and how many
   sheets it has; tools/tests.js reads that to say when a PDF is out of date). A PDF whose test page is gone is deleted.

   The headless browser comes from the Story Lab skill (tools/hb.js). Set STORY_LAB_HB to its full path if it lives somewhere else. */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'tests');
const HB = process.env.STORY_LAB_HB || path.join(os.homedir(), '.claude', 'skills', 'story-lab', 'tools', 'hb.js');
const args = process.argv.slice(2);
const ALL = args.includes('--all');
const only = args.filter(a => !a.startsWith('--'));

let BASE = '/learnwithfamza/';
try { BASE = require('./site-url.js').BASE; } catch (e) { /* the usual address */ }

/* every built test page: tests/<subject>/<world>-a/index.html carries data-v, the version of its sheet */
function findTests() {
  const list = [];
  if (!fs.existsSync(OUT)) return list;
  for (const s of fs.readdirSync(OUT, { withFileTypes: true })) {
    if (!s.isDirectory()) continue;
    for (const t of fs.readdirSync(path.join(OUT, s.name), { withFileTypes: true })) {
      if (!t.isDirectory() || !/-[ab]$/.test(t.name)) continue;
      const file = path.join(OUT, s.name, t.name, 'index.html');
      if (!fs.existsSync(file)) continue;
      const v = (fs.readFileSync(file, 'utf8').match(/<main class="t-page" data-v="([0-9a-f]+)"/) || [])[1];
      if (v) list.push({ rel: `${s.name}/${t.name}`, v, pdf: path.join(OUT, s.name, t.name + '.pdf') });
    }
  }
  return list.sort((a, b) => a.rel < b.rel ? -1 : 1);
}
/* the number of sheets, read back from the finished file */
const countPages = file => (fs.readFileSync(file).toString('latin1').match(/\/Type\s*\/Page(?![a-zA-Z])/g) || []).length;

(async () => {
  const tests = findTests();
  if (!tests.length) { console.error('No test pages found in tests/. Build them first: node tools/tests.js'); process.exit(1); }
  const jsonFile = path.join(OUT, 'pdfs.json');
  let made = {};
  try { made = JSON.parse(fs.readFileSync(jsonFile, 'utf8')); } catch (e) { made = {}; }

  const todo = tests.filter(t => (only.length ? only.some(o => t.rel.includes(o)) : true)
    && (ALL || !made[t.rel] || made[t.rel].v !== t.v || !fs.existsSync(t.pdf)));
  let hb;
  if (todo.length) {
    try { hb = require(HB); }
    catch (e) { console.error(`The headless browser helper was not found at ${HB}\nSet STORY_LAB_HB to the full path of the Story Lab skill's tools/hb.js and run this again.`); process.exit(1); }
  }
  const problems = [];
  if (todo.length) {
    /* the site is served at the same address it has when published, so its style sheets and fonts load */
    const s = await hb.start(BASE === '/' ? { root: ROOT } : { root: path.join(ROOT, '..'), mounts: { [BASE.replace(/\/$/, '')]: ROOT } });
    try {
      for (const t of todo) {
        const before = s.errors.length;
        await s.page.goto(`${s.base}${BASE}tests/${t.rel}/`, { waitUntil: 'load' });
        await s.page.evaluate(() => document.fonts.ready.then(() => true));
        /* the paper size and the margins come from @page in assets/tests.css, the same as when a parent presses Print */
        await s.page.pdf({ path: t.pdf, format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true });
        const pages = countPages(t.pdf), bytes = fs.statSync(t.pdf).size;
        made[t.rel] = { v: t.v, pages, bytes };
        if (pages < 2) problems.push(`${t.rel}: only ${pages} sheet (a test and its answer key need at least 2)`);
        if (s.errors.length > before) problems.push(`${t.rel}: ${s.errors.slice(before).join(' | ')}`);
        console.log(`  ${t.rel}.pdf  ${pages} sheets  ${Math.round(bytes / 1024)} KB`);
      }
      const away = s.outside.filter(u => !/^about:/.test(u));
      if (away.length) problems.push('a page asked another website for something: ' + [...new Set(away)].slice(0, 5).join(' '));
    } finally { await s.close(); }
  }

  /* PDFs and notes for tests that no longer exist */
  let removed = 0;
  const wanted = new Set(tests.map(t => path.normalize(t.pdf)));
  for (const s of fs.readdirSync(OUT, { withFileTypes: true })) {
    if (!s.isDirectory()) continue;
    for (const f of fs.readdirSync(path.join(OUT, s.name))) {
      const p = path.join(OUT, s.name, f);
      if (/-[ab]\.pdf$/.test(f) && !wanted.has(path.normalize(p))) { fs.unlinkSync(p); removed++; }
    }
  }
  for (const k of Object.keys(made)) if (!tests.some(t => t.rel === k)) delete made[k];
  fs.writeFileSync(jsonFile, JSON.stringify(Object.fromEntries(Object.keys(made).sort().map(k => [k, made[k]])), null, 1) + '\n');

  const have = tests.filter(t => fs.existsSync(t.pdf));
  const total = have.reduce((n, t) => n + fs.statSync(t.pdf).size, 0);
  const old = tests.filter(t => !made[t.rel] || made[t.rel].v !== t.v || !fs.existsSync(t.pdf));
  console.log(`PDF files: ${todo.length} made, ${tests.length - todo.length} left as they were` + (removed ? `, ${removed} old ones deleted` : '')
    + `. ${have.length} files, ${(total / 1048576).toFixed(1)} MB, ${have.reduce((n, t) => n + ((made[t.rel] || {}).pages || 0), 0)} sheets in all.`);
  if (old.length) console.log(`${old.length} tests still have no up-to-date PDF: ${old.slice(0, 6).map(t => t.rel).join(', ')}${old.length > 6 ? ' …' : ''}`);
  if (problems.length) { console.error('PROBLEMS:\n  ' + problems.join('\n  ')); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
