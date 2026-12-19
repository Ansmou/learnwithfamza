/* SEO readiness check for the whole site. Run from the learnwithfamza folder:  node tools/seo-check.js
   Checks every page for: a title and meta description of a sensible length, one H1, a canonical address that matches where the page
   lives, valid JSON-LD, working internal links and #anchors, no duplicate titles or descriptions, and that sitemap.xml lists every page.
   Exits with 1 if anything fails, so it can be run before publishing and again after the domain moves (change SITE and BASE first). */
'use strict';
const fs = require('fs'), path = require('path');
const SITE = 'https://ansmou.github.io', BASE = '/learnwithfamza/';   /* change both when the site moves to its own domain */
const ROOT = path.join(__dirname, '..');
const skip = new Set(['.git', '.preview', '.claude', 'node_modules', 'tools', 'assets']);
const pages = [];
(function walk(dir) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    if (f.isDirectory()) { if (!skip.has(f.name)) walk(path.join(dir, f.name)); }
    else if (f.name === 'index.html') pages.push(path.join(dir, f.name));
  }
})(ROOT);

const problems = [], warnings = [];
const titles = new Map(), descs = new Map(), ids = new Map();
const urlOf = file => BASE + path.relative(ROOT, path.dirname(file)).split(path.sep).filter(Boolean).join('/') + (file === path.join(ROOT, 'index.html') ? '' : '/');
const dec = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;/g, "'");
const external = new Set();

for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8'), url = urlOf(file), where = url;
  const bad = (m) => problems.push(`${where}: ${m}`), warn = (m) => warnings.push(`${where}: ${m}`);
  ids.set(url, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1])));
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
  if (!title) bad('no <title>'); else {
    const t = dec(title);
    if (t.length > 100) bad(`title is ${t.length} characters (search engines cut it short; keep it under about 60-70): ${t}`); else if (t.length > 65) warn(`title is ${t.length} characters (may be cut short in search results)`);
    if (t.length < 20) bad('title is very short');
    (titles.get(t) || titles.set(t, []).get(t)).push(url);
  }
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  if (!desc) bad('no meta description'); else {
    const d = dec(desc);
    if (d.length < 50) bad(`meta description is only ${d.length} characters`); else if (d.length < 70) warn(`meta description is short (${d.length} characters)`);
    if (d.length > 165) bad(`meta description is ${d.length} characters (keep it under about 160)`);
    (descs.get(d) || descs.set(d, []).get(d)).push(url);
  }
  const canon = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1];
  if (canon !== SITE + url) bad(`canonical is ${canon}, expected ${SITE + url}`);
  if (!/<html lang="/.test(html)) bad('no lang on <html>');
  if (!/name="viewport"/.test(html)) bad('no viewport meta');
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) bad(`${h1} <h1> elements (want exactly 1)`);
  if (!/property="og:title"/.test(html) || !/property="og:description"/.test(html) || !/property="og:url"/.test(html)) bad('missing Open Graph tags');
  const lds = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!lds.length) warn('no JSON-LD');
  lds.forEach(m => { try { JSON.parse(m[1]); } catch (e) { bad('JSON-LD does not parse: ' + e.message); } });
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\salt=/.test(m[0])) bad('image with no alt text');
  if (/<a[^>]*>\s*<\/a>/.test(html)) bad('empty link');
}
for (const [t, list] of titles) if (list.length > 1) problems.push(`duplicate title "${t}" on ${list.join(', ')}`);
for (const [d, list] of descs) if (list.length > 1) problems.push(`duplicate description on ${list.join(', ')}`);

/* links and anchors */
for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8'), url = urlOf(file);
  for (const m of html.matchAll(/<a\s[^>]*href="([^"]*)"/g)) {
    const href = dec(m[1]);
    if (!href || href.startsWith('mailto:') || href.startsWith('javascript:')) continue;
    if (/^https?:\/\//.test(href)) { if (!href.startsWith(SITE + BASE)) { external.add(href.split('#')[0].split('?')[0]); continue; } }
    let target;
    if (href.startsWith('#')) target = url + href;
    else if (/^https?:\/\//.test(href)) target = href.slice(SITE.length);
    else if (href.startsWith('/')) { if (!href.startsWith(BASE)) { external.add(SITE + href); continue; } target = href; }   /* another site on the same domain, for example /physics-lab/ */
    else target = new URL(href, SITE + url).pathname + (href.includes('#') ? '#' + href.split('#')[1] : '');
    const [p, frag] = target.split('#');
    const pageKey = p.endsWith('/') ? p : p + '/';
    if (!ids.has(pageKey) && !ids.has(p)) { problems.push(`${url}: link to ${href} goes nowhere (no page ${pageKey})`); continue; }
    if (frag && !(ids.get(pageKey) || ids.get(p)).has(frag)) problems.push(`${url}: link to ${href} has no matching #${frag}`);
  }
}

/* sitemap */
const sm = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
const inMap = new Set([...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]));
for (const file of pages) { const u = SITE + urlOf(file); if (!inMap.has(u)) problems.push(`sitemap.xml is missing ${u}`); }
for (const u of inMap) if (u.startsWith(SITE + BASE) && !pages.some(f => SITE + urlOf(f) === u)) problems.push(`sitemap.xml lists ${u} but no such page exists`);

console.log(`checked ${pages.length} pages; sitemap lists ${inMap.size} addresses`);
console.log('links to other sites/labs (not checked here):', [...external].sort().join('  '));
if (warnings.length) console.log(`\n${warnings.length} warnings:\n  ` + warnings.slice(0, 80).join('\n  ') + (warnings.length > 80 ? `\n  ... and ${warnings.length - 80} more` : ''));
if (problems.length) { console.error(`\n${problems.length} PROBLEMS:\n  ` + problems.slice(0, 60).join('\n  ') + (problems.length > 60 ? `\n  ... and ${problems.length - 60} more` : '')); process.exit(1); }
console.log('\nSEO check passed.');
