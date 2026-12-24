/* Internal link check. Run after a build, from the learnwithfamza folder:  node tools/link-check.js
   Fails (exit 1) on any link, picture, style sheet, font or script of this site that does not exist, and on any #anchor that is missing.
   Links to a lab must be to a lab the hub knows (labUrl in topics.js). Other websites are listed, not visited. */
'use strict';
const fs = require('fs'), path = require('path');
const { SITE, BASE } = require('./site-url.js');
const ROOT = path.join(__dirname, '..');
const LABS = new Set([...Object.values(require('./topics.js')).map(s => s.labUrl), '/islamiyat-lab/']);   /* Islamiyat is a draft: an app and one page, no topic pages */
const skip = new Set(['.git', '.preview', '.claude', 'node_modules', 'tools']);
const files = new Map();   /* address -> file */
(function walk(dir) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) { if (!skip.has(f.name)) walk(p); continue; }
    const url = BASE + path.relative(ROOT, p).split(path.sep).join('/');
    files.set(url, p);
    if (f.name === 'index.html') files.set(url.slice(0, -'index.html'.length), p);
  }
})(ROOT);
const dec = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const ids = new Map(), problems = [], outside = new Set();
const idsOf = p => { if (!ids.has(p)) ids.set(p, new Set([...fs.readFileSync(p, 'utf8').matchAll(/\sid="([^"]+)"/g)].map(m => m[1]))); return ids.get(p); };
let count = 0;
function check(from, raw) {
  if (/^(mailto:|data:|javascript:)/.test(raw)) return;
  let u; try { u = new URL(raw, SITE + from); } catch (e) { problems.push(`${from}: "${raw}" is not a valid address`); return; }
  if (u.origin !== SITE) { outside.add(u.origin); return; }
  count++;
  const p = decodeURIComponent(u.pathname);
  if (LABS.has(p)) return;
  const file = files.get(p);
  if (!file) { problems.push(`${from}: ${raw} goes nowhere`); return; }
  if (u.hash && file.endsWith('.html') && !idsOf(file).has(decodeURIComponent(u.hash.slice(1)))) problems.push(`${from}: ${raw} has no matching ${u.hash}`);
}
for (const [url, file] of files) {
  if (url.endsWith('/index.html')) continue;
  if (file.endsWith('.html')) {
    /* scripts are cut out, except their src, and the progress page's list of topic addresses is checked too */
    const html = fs.readFileSync(file, 'utf8');
    for (const m of html.matchAll(/<[a-z][^>]*?\s(?:href|src)="([^"]*)"/g)) check(url, dec(m[1]));
    for (const m of html.matchAll(/<meta property="og:(?:image|url)" content="([^"]*)"/g)) check(url, dec(m[1]));
    for (const m of html.matchAll(new RegExp(`"(${BASE}[a-z0-9/-]+/)"`, 'g'))) check(url, m[1]);
  } else if (file.endsWith('.css')) for (const m of fs.readFileSync(file, 'utf8').matchAll(/url\(['"]?([^'")]+)['"]?\)/g)) check(url, m[1]);
  else if (/(sitemap\.xml|robots\.txt)$/.test(file)) for (const m of fs.readFileSync(file, 'utf8').matchAll(/https?:\/\/[^\s<]+/g)) if (!m[0].includes('sitemaps.org')) check(url, m[0]);
}
console.log(`checked ${count} internal links; other sites linked: ${[...outside].join(' ')}`);
if (problems.length) { console.error(`${problems.length} BROKEN:\n  ` + problems.slice(0, 60).join('\n  ')); process.exit(1); }
console.log('Link check passed.');
