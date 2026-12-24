/* SEO readiness check for the whole site. Run from the learnwithfamza folder:  node tools/seo-check.js
   Checks every page for: a title and meta description of a sensible length, one H1, a canonical address that matches where the page
   lives, valid JSON-LD, no duplicate titles or descriptions, a share image, the footer lines, no outside fonts or scripts, no wording that
   promises a price or a free future, and that sitemap.xml lists every page. Links are checked by tools/link-check.js.
   Exits with 1 if anything fails, so it can be run before publishing and again after the domain moves (the address comes from BASE_URL in build.js). */
'use strict';
const fs = require('fs'), path = require('path');
const { SITE, BASE } = require('./site-url.js');
const ROOT = path.join(__dirname, '..');
const skip = new Set(['.git', '.preview', '.claude', 'node_modules', 'tools', 'assets']);
/* the subject folders (physics, maths, ...) come from topics.js, so a new subject is checked like the others */
const SUBJECT = new RegExp('^(' + Object.keys(require('./topics.js')).join('|') + ')/');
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

for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8'), url = urlOf(file), where = url;
  const bad = (m) => problems.push(`${where}: ${m}`), warn = (m) => warnings.push(`${where}: ${m}`);
  ids.set(url, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1])));
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
  if (!title) bad('no <title>'); else {
    const t = dec(title);
    if (t.length > 60) bad(`title is ${t.length} characters (60 at most): ${t}`);
    if (/\bfree\b|IGCSE|O Level/i.test(t)) bad(`title mentions free, IGCSE or O Level: ${t}`);
    if (t.length < 20) bad('title is very short');
    (titles.get(t) || titles.set(t, []).get(t)).push(url);
  }
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  if (!desc) bad('no meta description'); else {
    const d = dec(desc);
    if (d.length < 50) bad(`meta description is only ${d.length} characters`); else if (d.length < 70) warn(`meta description is short (${d.length} characters)`);
    if (d.length > 165) bad(`meta description is ${d.length} characters (keep it under about 160)`);
    if (!/[.!?]$/.test(d)) bad(`meta description does not end as a sentence: ${d}`);
    if (/\bfree\b/i.test(d)) bad('meta description says free');
    if (SUBJECT.test(url.slice(BASE.length)) && !/ages 8 to 12/.test(d)) bad('meta description does not say "ages 8 to 12"');
    (descs.get(d) || descs.set(d, []).get(d)).push(url);
  }
  const canon = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1];
  if (canon !== SITE + url) bad(`canonical is ${canon}, expected ${SITE + url}`);
  if (!/<html lang="/.test(html)) bad('no lang on <html>');
  if (!/name="viewport"/.test(html)) bad('no viewport meta');
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) bad(`${h1} <h1> elements (want exactly 1)`);
  if (!/property="og:title"/.test(html) || !/property="og:description"/.test(html) || !/property="og:url"/.test(html)) bad('missing Open Graph tags');
  const img = (html.match(/property="og:image" content="([^"]*)"/) || [])[1] || '';
  if (!img.startsWith(SITE + BASE) || !fs.existsSync(path.join(ROOT, img.slice((SITE + BASE).length)))) bad(`share image is missing: ${img}`);
  if (!/property="og:site_name"/.test(html) || !/name="twitter:card"/.test(html)) bad('missing og:site_name or twitter:card');
  const foot = (html.match(/<footer>[\s\S]*<\/footer>/) || [''])[0];
  if (!foot.includes('Not affiliated with or endorsed by Cambridge University Press &amp; Assessment.') || !/© \d{4} Learn with Famza/.test(foot)) bad('footer lines are missing');
  for (const p of ['about', 'homeschool', 'privacy', 'terms', 'contact']) if (!foot.includes(`href="${BASE}${p}/"`)) bad(`footer has no link to ${p}`);
  if (/fonts\.(googleapis|gstatic)/.test(html)) bad('uses Google Fonts');
  for (const m of html.matchAll(/<(?:script|img|iframe|link rel="stylesheet")[^>]*(?:src|href)="((?:https?:)?\/\/[^"]*)"/g)) bad(`loads something from another site: ${m[1]}`);
  /* a price is fine inside a maths question, and a loop that runs forever is fine in a coding lesson, so those two words are only
     checked away from the topic pages. A promise ("free forever", "always free") is checked on every page. */
  const rel = url.slice(BASE.length), lesson = SUBJECT.test(rel);
  const word = html.match(/free forever|forever free|always free|free for every|premium|subscription|subscribe|coming soon/i)
    || (!lesson && html.match(/\bforever\b/i))
    || (!lesson && !/^(plan|tests|progress)\//.test(rel) && html.match(/\bpric(e|es|ing)\b/i));   /* practice tests print the lessons' own questions */
  if (word) bad(`says "${word[0]}"`);
  /* mistakes that were corrected in December 2026 and must not come back */
  for (const [re, why] of [[/some people were hurt/i, 'Partition'], [/\b258\b[^<]{0,40}(years|Hundreds)|had 258/i, 'years of British rule'], [/made of four provinces/i, 'the parts of Pakistan'],
    [/harmless in these|normal and harmless|and it is harmless/i, 'background radiation']]) if (re.test(html)) bad(`old mistake is back: ${why}`);
  const lds = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!lds.length) warn('no JSON-LD');
  lds.forEach(m => { try { JSON.parse(m[1]); } catch (e) { bad('JSON-LD does not parse: ' + e.message); } });
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\salt=/.test(m[0])) bad('image with no alt text');
  if (/<a[^>]*>\s*<\/a>/.test(html)) bad('empty link');
}
for (const [t, list] of titles) if (list.length > 1) problems.push(`duplicate title "${t}" on ${list.join(', ')}`);
for (const [d, list] of descs) if (list.length > 1) problems.push(`duplicate description on ${list.join(', ')}`);

/* sitemap */
const sm = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
const inMap = new Set([...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]));
for (const file of pages) { const u = SITE + urlOf(file); if (/name="robots" content="noindex/.test(fs.readFileSync(file, 'utf8'))) { if (inMap.has(u)) problems.push(`sitemap.xml lists the draft page ${u}`); } else if (!inMap.has(u)) problems.push(`sitemap.xml is missing ${u}`); }
const labs = new Set(Object.values(require('./topics.js')).map(x => SITE + x.labUrl));
for (const u of inMap) if (u.startsWith(SITE + BASE) && !labs.has(u) && !pages.some(f => SITE + urlOf(f) === u)) problems.push(`sitemap.xml lists ${u} but no such page exists`);

console.log(`checked ${pages.length} pages; sitemap lists ${inMap.size} addresses`);
if (warnings.length) console.log(`\n${warnings.length} warnings:\n  ` + warnings.slice(0, 80).join('\n  ') + (warnings.length > 80 ? `\n  ... and ${warnings.length - 80} more` : ''));
if (problems.length) { console.error(`\n${problems.length} PROBLEMS:\n  ` + problems.slice(0, 60).join('\n  ') + (problems.length > 60 ? `\n  ... and ${problems.length - 60} more` : '')); process.exit(1); }
console.log('\nSEO check passed.');
