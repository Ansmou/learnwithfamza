/* The printable twelve week plan for parents (plan/twelve-weeks/), built by tools/build.js.
   It takes a little of every subject in topics.js, so it follows the labs as chapters are added. Nothing is saved or sent.
   It sits under plan/ because chapter names such as "Prices, Costs and Profit" are lesson names, and seo-check.js allows those there.

   How chapters are picked (the same every build for the same lab data):
   - each subject has a queue: its story worlds in order, each world from chapter 1. An older track may start at a later world (START).
   - ages 8 to 9 take chapters marked 8+ only. Where chapters open one at a time, a world's queue stops at the first older chapter.
   - 28 places over ten weeks: every subject once, then every subject again, then CORE a third time. */
'use strict';

const CORE = ['maths', 'english'];
/* the order subjects first appear in: gentle ones early. A subject not listed here joins at the end */
const ORDER = ['maths', 'english', 'geography', 'coding', 'physics', 'biology', 'money', 'urdu', 'pakistan', 'chemistry', 'history', 'arabic', 'business'];
const TRACKS = [
  { id: 'ages-8-9', name: 'Ages 8 to 9', max: 8, start: {} },
  /* a later world where world 1 is mostly first steps. Each world's first chapter is always open. A missing id means world 1 */
  { id: 'ages-10-12', name: 'Ages 10 to 12', max: 12, start: { maths: 'balloon', english: 'w3', pakistan: 'w2', geography: 'g4', coding: 'loops', biology: 'w3', chemistry: 'w2' } }
];
const SIZES = [2, 2, 3, 3, 3, 0, 3, 3, 3, 3, 3, 0];   /* new chapters in each week; 0 = rest and look back */
/* Islamiyat is not in topics.js, so it is never picked; the page says why */

module.exports = function ({ SITE, BASE, DATA, PROG, head, foot, crumbs, esc }) {
  const keys = Object.keys(PROG).sort((a, b) => ((ORDER.indexOf(a) + 1) || 99) - ((ORDER.indexOf(b) + 1) || 99));
  const ageOf = e => parseInt(e.age, 10) || 99;   /* no age mark: not offered */

  function queue(key, track) {
    const { sub, eps } = PROG[key];
    const open = key === 'physics';   /* Physics Lab opens every chapter; the others open a world's chapters in order */
    const worlds = Object.keys(sub.worlds), first = track.start[key];
    if (worlds.includes(first)) worlds.unshift(...worlds.splice(worlds.indexOf(first), 1));
    const out = [];
    worlds.forEach(w => {
      const inW = eps.filter(e => e.world === w);
      const stop = inW.findIndex(e => ageOf(e) > track.max);
      out.push(...(open ? inW.filter(e => ageOf(e) <= track.max) : stop < 0 ? inW : inW.slice(0, stop)));
    });
    return out;
  }

  function weeksOf(track) {
    const total = SIZES.reduce((a, b) => a + b, 0);
    const q = Object.fromEntries(keys.map(k => [k, queue(k, track)]));
    const quota = Object.fromEntries(keys.map(k => [k, 0]));
    let left = total;
    const give = list => list.forEach(k => { if (left && quota[k] < q[k].length) { quota[k]++; left--; } });
    give(keys); give(keys); give(keys.filter(k => CORE.includes(k)));
    for (let before = -1; left && left !== before;) { before = left; give(keys); }   /* a short queue: share its places out */
    /* spread each subject evenly over the twelve weeks */
    const tokens = [];
    keys.forEach((k, order) => { for (let i = 0; i < quota[k]; i++) tokens.push({ k, i, at: (i + 0.5) / quota[k], order }); });
    tokens.sort((a, b) => a.at - b.at || a.order - b.order);
    return SIZES.map(size => {
      const week = [];
      while (week.length < size && tokens.length) {
        const j = tokens.findIndex(t => !week.some(x => x.k === t.k));
        const t = tokens.splice(Math.max(j, 0), 1)[0];
        week.push({ k: t.k, ep: q[t.k][t.i] });
      }
      return week;
    });
  }

  /* home activities and dinner questions come from the chapters' own ideas */
  const plain = (t, words) => String(t || '').replace(/\{\{([^}|]+)\|([^}]+)\}\}/g, '$2')
    .replace(/\{\{([^}]+)\}\}/g, (m, id) => (words[id] && words[id].w) || id.replace(/-/g, ' ')).replace(/\s+/g, ' ').trim();
  /* lines that puzzled a parent who had not played the chapter: the next one is taken instead */
  const UNCLEAR = /\bBolt\b|tallest person here|what holds them|keep you on the edge|dots above the line/i;
  const usable = t => t && !/[\u0600-\u06FF]|\bfree\b|\btoy\b/i.test(t) && !UNCLEAR.test(t);   /* script needs its own font, which this page does not load */
  function ideasOf(item, field) {
    const d = DATA[item.k];
    return (item.ep.concepts || []).map(id => d.concepts[id]).filter(Boolean).map(c => plain(c[field], d.words)).filter(usable);
  }
  function qa(t) {   /* "Question? (Answer.)" */
    if (t.endsWith(')')) for (let i = t.length - 1, depth = 0; i >= 0; i--) {
      if (t[i] === ')') depth++;
      else if (t[i] === '(' && --depth === 0) return { q: t.slice(0, i).trim(), a: t.slice(i + 1, -1).trim() };
    }
    return { q: t, a: '' };
  }
  const shortest = list => list.slice().sort((a, b) => a.text.length - b.text.length)[0];
  function pick(week, n) {
    const all = field => week.flatMap(item => ideasOf(item, field).map(text => ({ item, text })));
    const home = shortest(all('home').filter(x => !/^(Say|Pen) Time/.test(x.text))) || shortest(all('home'));
    /* take the question from a different chapter from the hands-on idea where possible. English "dinner" lines that mark a child's work are left out */
    const asks = all('dinner').filter(x => qa(x.text).q.includes('?') && !/^(Ask them|Listen for)/.test(x.text));
    const other = asks.filter(x => !home || x.item !== home.item);
    const list = (other.length ? other : asks).slice().sort((a, b) => a.text.length - b.text.length);
    const dinner = list.find(x => x.text.length >= 60) || list[list.length - 1];
    return { home, dinner };
  }

  const linkOf = item => { const { sub } = PROG[item.k], m = sub.chapters[item.ep.id]; return { sub, m, href: `${BASE}${item.k}/${m.slug}/` }; };
  const box = text => `<label><input type="checkbox"> <span>${text}</span></label>`;

  function weekHtml(week, i) {
    const n = i + 1;
    if (!week.length) {
      const last = n === SIZES.length;
      return `<div class="wk rest"><h3>Week ${n}: rest and look back</h3>
<p>No new chapters this week.</p>
${box(last ? 'Let your child pick a favourite chapter from the twelve weeks and tell you its story.' : 'Let your child pick a favourite chapter from weeks 1 to 5 and tell you its story.')}
${box('Play one story again, or redo one quiz.')}
${box(`<b>Dinner question:</b> ${last ? 'What can you explain now that you could not explain twelve weeks ago?' : 'What surprised you most so far? Why?'}`)}
<p class="catch"><b>Catch-up:</b> ${last ? 'Finish anything you missed, if you like. The rest can wait.' : 'Missed a chapter? Do it now, in the order shown.'}</p></div>\n`;
    }
    const { home, dinner } = pick(week, n);
    const later = n < 6 ? 6 : 12;
    const first = linkOf(week[0]);
    const d = dinner && qa(dinner.text);
    return `<div class="wk"><h3>Week ${n}</h3>
<ul>${week.map(item => { const { sub, m, href } = linkOf(item);
      return `<li>${box(`<b>${esc(sub.label)}:</b> <a href="${href}">${esc(m.h)}</a> <small>World ${PROG[item.k].worldNo[item.ep.world]}, chapter ${item.ep._ch}</small>`)}</li>`; }).join('')}</ul>
${home ? box(`<b>Hands on</b> (${esc(linkOf(home.item).sub.label)}): ${esc(home.text)}`) : ''}
${d ? box(`<b>Dinner question</b> (${esc(linkOf(dinner.item).sub.label)}): ${esc(d.q)}`) : ''}
${d && d.a ? `<p class="ans">Answer: ${esc(d.a)}</p>` : ''}
<p class="catch"><b>Catch-up:</b> Short week? Do only ${esc(first.sub.label)} and the dinner question. Move the rest to week ${later}.</p></div>\n`;
  }

  const url = `${BASE}plan/twelve-weeks/`;
  const cr = crumbs([{ name: 'Home', href: BASE }, { name: 'Plan your term', href: `${BASE}plan/` }, { name: 'Twelve weeks', href: url }]);
  const title = 'A Twelve Week Plan for Parents, Ages 8 to 12';
  const desc = 'A printable twelve week plan using every story subject: a few chapters a week, one hands-on idea and one dinner question. For ages 8 to 9 and 10 to 12.';
  const ld = { '@context': 'https://schema.org', '@type': 'WebPage', name: title, description: desc, url: SITE + url, inLanguage: 'en',
    audience: { '@type': 'Audience', audienceType: 'Parents and homeschoolers' }, isPartOf: { '@type': 'WebSite', name: 'Learn with Famza', url: SITE + BASE } };
  const h = head({ title, desc, url: SITE + url, ld: [ld, cr.ld], type: 'website' })
    + `<style>
.tw .wks{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:14px;margin:0 0 26px}
.tw .wk{border:2px solid #8a8a8a;border-radius:14px;padding:10px 14px;background:#fff;overflow-wrap:anywhere}
.tw .wk h3{margin:0 0 6px}
.tw .wk ul{list-style:none;padding:0;margin:0 0 4px}
.tw .wk li{margin:0}
.tw .wk p{margin:6px 0}
.tw .wk label{display:flex;gap:10px;align-items:flex-start;padding:4px 0}
.tw .wk input{width:20px;height:20px;flex:none;margin:2px 0 0}
.tw .wk small{display:block;color:var(--soft)}
.tw .ans,.tw .catch{font-size:.9rem;color:var(--soft)}
.tw .ans{padding-left:30px}
.tw .paper{display:none}
@media print{
@page{size:A4;margin:12mm}
body{background:#fff;color:#000;font-size:10.5pt;line-height:1.35}
.tw h1{font-size:18pt;margin:0 0 4px}
.tw h2{font-size:14pt;margin:0 0 8px}
.tw .lede,.tw .how{margin:0 0 6px}
.tw .kicker,.tw .jump,.tw .screen{display:none}
.tw .paper{display:block}
.tw .track + .track{break-before:page}
.tw .wks{display:block;margin:0}
.tw .wk{break-inside:avoid;margin:0 0 8px;border:1pt solid #000;border-radius:6px;padding:6px 10px;background:none}
.tw .wk h3{font-size:12pt;margin:0 0 2px}
.tw .wk label{padding:1px 0}
.tw .wk input{appearance:none;-webkit-appearance:none;width:11pt;height:11pt;border:1pt solid #000;border-radius:2px;background:#fff}
.tw .wk input:checked{box-shadow:inset 0 0 0 2.5pt #fff,inset 0 0 0 9pt #000}
.tw .wk small{display:inline;color:#000}
.tw .wk p{margin:2px 0}
.tw .ans,.tw .catch{color:#000;font-size:9.5pt}
.tw a{color:#000;text-decoration:none}
body.only-ages-8-9 #ages-10-12,body.only-ages-10-12 #ages-8-9{display:none}
body.only-ages-8-9 .tw .track,body.only-ages-10-12 .tw .track{break-before:auto}
}
</style>
<main class="parentpage tw" id="main" tabindex="-1">
${cr.html}
<header class="intro">
<p class="kicker">For parents</p>
<h1>Twelve weeks with Famza</h1>
<p class="lede">A little of every subject, week by week. Pick an age, print, and tick as you go.</p>
<div class="pbtns">${TRACKS.map((t, i) => `<button type="button" class="pbtn${i ? ' ghost' : ''}" data-track="${t.id}">🖨️ Print ${t.name.toLowerCase()}</button>`).join('')}</div>
<p class="jump">Jump to: ${TRACKS.map(t => `<a href="#${t.id}">${t.name.toLowerCase()}</a>`).join(' · ')}</p>
<p class="how">Each week has two or three story chapters (allow 15 to 20 minutes each), one thing to do by hand and one question for dinner. Do the chapters first: the other two come from them.</p>
<p class="how">To play a chapter, open its subject’s app and choose the World and chapter shown. Keep the order shown, because most apps open chapters one at a time (Physics opens any). Too hard for now? Leave that subject for later. Weeks 6 and 12 have no new chapters: use them to catch up and look back.</p>
<p class="how screen">Each link opens a page about the chapter, with a button to the subject’s app.</p>
<p class="how paper">The subject apps and links to every chapter: ${SITE.replace('https://', '')}${url}</p>
<p class="how screen">This is a taste of each subject, not a full timetable. For one subject at a time, use the <a href="${BASE}plan/">term checklists</a>. Ticks on screen are not saved.</p>
<p class="how">Islamiyat is left out, because it is an early draft that no scholar has read yet.</p>
</header>
${TRACKS.map(t => `<section class="track" id="${t.id}" aria-labelledby="${t.id}-h">
<h2 id="${t.id}-h">${t.name}: twelve weeks</h2>
<div class="wks">
${weeksOf(t).map(weekHtml).join('')}</div>
</section>`).join('\n')}
</main>
<script>
/* each button prints one age track only */
(function(){
  'use strict';
  var body=document.body,cls=[${TRACKS.map(t => `'only-${t.id}'`).join(',')}];
  [].forEach.call(document.querySelectorAll('[data-track]'),function(b){b.addEventListener('click',function(){
    cls.forEach(function(c){body.classList.remove(c);});body.classList.add('only-'+b.getAttribute('data-track'));window.print();});});
  window.addEventListener('afterprint',function(){cls.forEach(function(c){body.classList.remove(c);});});
})();
</script>
` + foot;
  return [{ dir: 'plan/twelve-weeks', html: h }];
};
