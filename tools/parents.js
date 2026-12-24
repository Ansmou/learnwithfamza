/* The two pages for parents, built by tools/build.js:
     plan/      "Plan your term": a printable checklist per subject (no coverage figures: our lists are our own summary, not the official statements).
                Physics and Maths carry syllabus points. The first-look subjects (noExam in topics.js) get a plain list of chapters to tick.
     progress/  a printable progress report (its script is progress-client.js) that READS the labs' saves on this device (it never writes, renames or deletes them)
   Nothing on either page is sent anywhere. */
'use strict';

const fs = require('fs'), path = require('path');

module.exports = function ({ SITE, BASE, SUBJ, PROG, REPORT, EXAM, PRACTICE, head, foot, crumbs, esc, jsonld, sectionOf }) {
  const out = [];

  /* ---------- the syllabus points of a chapter ----------
     Each chapter's need[] in exam.js is our own summary of the Cambridge syllabus for that topic.
     - "NEW: " at the start = on the topic page, but not taught in the story chapter yet.
     - "(Extended)" at the end = an Extended-tier point. Every point of a chapter whose list says
       "The whole of this topic is in the Extended tier." is Extended.
     - A point that only adds a Core point's Extended detail in brackets, like "(… , Extended)", counts as Core.
     - Lines that are only a note ("The whole of this topic …", "(Good to know, not in the syllabus.)", "(Good to know, from chemistry.)") are not counted. */
  function points(id) {
    const need = (EXAM[id] && EXAM[id].need) || [];
    const allExt = need.some(n => /^The whole of this topic is in the Extended tier/.test(n));
    return need.filter(n => !/^The whole of this topic/.test(n) && !/\(Good to know[^:)]*\)\.?$/.test(n)).map(n => {
      const isNew = /^NEW:\s*/.test(n);
      const text = n.replace(/^NEW:\s*/, '');
      return { text, isNew, ext: allExt || /\(Extended\)\.?$/.test(text) };
    });
  }
  const ideas = eps => new Set(eps.flatMap(e => e.concepts || [])).size;

  const report = [];
  const subjects = Object.keys(SUBJ);
  /* the first-look subjects: every subject the build knows that has no "Look ahead" level */
  const first = Object.keys(PROG || {}).filter(k => !SUBJ[k]);
  const names = list => list.length > 1 ? list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1] : list.join('');

  /* ================= plan/ ================= */
  {
    const url = `${BASE}plan/`;
    const cr = crumbs([{ name: 'Home', href: BASE }, { name: 'Plan your term', href: url }]);
    const title = 'Plan Your Term: A Checklist per Subject, Ages 8 to 12';
    const desc = 'A printable checklist for each subject, for home learners aged 8 to 12, with the story chapter and topic page for every topic and a simple weekly rhythm.';
    const ld = { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Plan your term', description: desc, url: SITE + url, inLanguage: 'en',
      isAccessibleForFree: true, audience: { '@type': 'Audience', audienceType: 'Parents and homeschoolers' },
      isPartOf: { '@type': 'WebSite', name: 'Learn with Famza', url: SITE + BASE } };
    let h = head({ title, desc, url: SITE + url, ld: [ld, cr.ld], type: 'website' });
    h += `<main class="parentpage" id="main" tabindex="-1">\n${cr.html}\n<header class="intro">
<p class="kicker">For parents</p>
<h1>Plan your term</h1>
<p class="lede">A printable checklist for each subject, with a simple weekly rhythm.</p>
<div class="pbtns"><button type="button" class="pbtn" data-print="short">🖨️ Print the checklist</button><button type="button" class="pbtn ghost" data-print="full">🖨️ Print with every syllabus point</button></div>
<p class="hint">Ticks on screen are not saved. To see what your child has finished, use the <a href="${BASE}progress/">progress report</a>.</p>
</header>

<section id="rhythm" aria-labelledby="rhythm-h">
<h2 id="rhythm-h">A simple weekly rhythm</h2>
<p>About 20 to 30 minutes a day, four chapters a week. For a gentler start, see the two-chapter week on the <a href="${BASE}homeschool/">homeschool page</a>.</p>
<div class="days">
<div class="day"><b>Monday to Thursday</b><ol>
<li><b>Riddles first</b> (2 to 3 minutes), if the Riddles box says READY.</li>
<li><b>One story chapter</b> (allow 15 to 20 minutes). Ask “what do you think will happen?” first.</li>
<li><b>The topic page quiz</b> (about 5 minutes): “Understand”, then “Test yourself”.</li></ol></div>
<div class="day"><b>Friday: look back</b><ol>
<li>Do any riddles that are ready.</li>
<li>Redo the quiz that went least well.</li>
<li>Older learners: try the practice questions in “Look ahead” on paper.</li></ol></div>
</div>
<p class="note">At four chapters a week, Physics (${SUBJ.physics ? SUBJ.physics.eps.length : 0} chapters) takes about ${SUBJ.physics ? Math.ceil(SUBJ.physics.eps.length / 4) : 0} weeks and Maths (${SUBJ.maths ? SUBJ.maths.eps.length : 0} chapters) about ${SUBJ.maths ? Math.ceil(SUBJ.maths.eps.length / 4) : 0}. Go slower if a topic is new.${first.length ? ` The other subjects are shorter: ${names(first.map(k => `${PROG[k].sub.label} has ${PROG[k].eps.length} chapters`))}.` : ''}</p>
</section>
`;

    /* ---- what the stories cover: chapters and ideas only, never a share of the syllabus ---- */
    h += `<section id="coverage" aria-labelledby="coverage-h">
<h2 id="coverage-h">What the stories cover</h2>
<p>The stories are a first grounding in each subject. They do not cover the full syllabus.</p>
<div class="cover">\n`;
    subjects.forEach(key => {
      const { sub, eps } = SUBJ[key];
      report.push(`${sub.label}: ${eps.length} chapters, ${ideas(eps)} big ideas`);
      h += `<div class="covcard"><h3>${esc(sub.label)} <small>Leads towards IGCSE ${esc(sub.igcse)}</small></h3>
<p class="big">${eps.length} chapters</p><p>${ideas(eps)} big ideas, in ${Object.keys(sub.worlds).length} story worlds.</p>
${sub.coverNote ? `<p>${esc(sub.coverNote)}</p>` : ''}</div>\n`;
    });
    first.forEach(key => {
      const { sub, eps } = PROG[key];
      report.push(`${sub.label}: ${eps.length} chapters, ${ideas(eps)} big ideas (a first look: a plain checklist)`);
      h += `<div class="covcard"><h3>${esc(sub.label)} <small>A first look at the subject</small></h3>
<p class="big">${eps.length} chapters</p><p>${ideas(eps)} big ideas, in ${Object.keys(sub.worlds).length} story worlds.</p></div>\n`;
    });
    h += `</div>
<p>Under each topic below, “The syllabus points” is our own short summary of what comes up later at IGCSE. It is not the official list. “Not in the story yet” marks a point that is on the topic page only, and “Extended” marks the harder ones. For exams, use the Cambridge syllabus and past papers.</p>
${first.length ? `<p>${esc(names(first.map(k => PROG[k].sub.label)))} ${first.length > 1 ? 'are' : 'is'} a first look at the subject, from the basics. Their checklists have chapters to tick and no syllabus points.</p>\n` : ''}</section>\n`;

    /* ---- the checklist ---- */
    subjects.forEach(key => {
      const { sub, eps, worldNo } = SUBJ[key];
      const secOf = e => sectionOf(sub, e);
      const tops = Object.keys(sub.sections).filter(k => !k.includes('.'));
      h += `<section class="subj" id="${key}" aria-labelledby="${key}-h">
<h2 id="${key}-h">${esc(sub.label)} checklist <small>${esc(sub.codes)}</small></h2>
<p class="hint">Tick the story, the quiz and the practice as you go.</p>\n`;
      tops.forEach(top => {
        const inTop = eps.filter(e => secOf(e).split('.')[0] === top);
        const subs = Object.keys(sub.sections).filter(k => k.startsWith(top + '.'));
        const label = /^\d/.test(top) && key === 'physics' ? `${top} ${sub.sections[top]}` : sub.sections[top];
        h += `<div class="area" id="${key}-${esc(top)}"><h3>${sub.inOrder ? `World ${esc(top)}: ` : ''}${esc(label)}</h3>\n`;
        const groups = subs.length ? subs.map(s => ({ s, eps: inTop.filter(e => secOf(e) === s) })) : [{ s: null, eps: inTop }];
        groups.forEach(g => {
          if (g.s) h += `<h4>${esc(g.s)} ${esc(sub.sections[g.s])}</h4>\n`;
          if (!g.eps.length) { h += `<p class="none">No story chapter for this part yet.</p>\n`; return; }
          h += `<ul class="chk">\n`;
          g.eps.forEach(e => {
            const m = sub.chapters[e.id], pts = points(e.id);
            const hasPr = (PRACTICE[e.id] || []).length > 0;
            h += `<li class="ch"><div class="chhead"><a href="${BASE}${key}/${m.slug}/">${esc(m.h)}</a>
<small>World ${worldNo[e.world] || ''}, chapter ${e._ch}${pts.some(p => p.isNew) ? ' · some points are on the topic page only' : ''}</small></div>
<div class="ticks"><label><input type="checkbox"> Story</label><label><input type="checkbox"> Quiz</label>${hasPr ? '<label><input type="checkbox"> Exam practice</label>' : ''}</div>
${pts.length ? `<details class="pts"><summary>The syllabus points</summary><ul>${pts.map(p => `<li${p.isNew ? ' class="new"' : ''}>${p.isNew ? '<span class="tagnew">Not in the story yet</span> ' : ''}${esc(p.text)}</li>`).join('')}</ul></details>` : ''}</li>\n`;
          });
          h += `</ul>\n`;
        });
        h += `</div>\n`;
      });
      if (sub.later) {
        h += `<div class="area"><h3>Still to come</h3><p>Not covered by the ${eps.length} chapters yet. Use other resources for these:</p><ul class="later">${Object.keys(sub.later).map(k => `<li><b>${esc(k)}:</b> ${esc(sub.later[k])}</li>`).join('')}</ul></div>\n`;
      }
      h += `</section>\n`;
    });

    /* ---- the first-look subjects: the chapters of each world, with a tick for the story and one for the topic page's quiz ---- */
    first.forEach(key => {
      const { sub, eps, worldNo } = PROG[key];
      h += `<section class="subj" id="${key}" aria-labelledby="${key}-h">
<h2 id="${key}-h">${esc(sub.label)} checklist <small>A first look, from the basics. It is not exam coverage.</small></h2>
<p class="hint">Tick the story and the quiz as you go.</p>\n`;
      Object.keys(sub.worlds).forEach(w => {
        const inW = eps.filter(e => e.world === w);
        if (!inW.length) return;
        const theme = sub.sections[sectionOf(sub, inW[0]).split('.')[0]];
        h += `<div class="area" id="${key}-${worldNo[w]}"><h3>World ${worldNo[w]}: ${esc(sub.worlds[w])}${theme ? ` <small>${esc(theme)}</small>` : ''}</h3>\n<ul class="chk">\n`;
        inW.forEach(e => {
          const m = sub.chapters[e.id];
          h += `<li class="ch"><div class="chhead"><a href="${BASE}${key}/${m.slug}/">${esc(m.h)}</a>
<small>Chapter ${e._ch}: “${esc(e.title)}”${e.age ? ` · ages ${esc(e.age)}` : ''}</small></div>
<div class="ticks"><label><input type="checkbox"> Story</label><label><input type="checkbox"> Quiz</label></div></li>\n`;
        });
        h += `</ul>\n</div>\n`;
      });
      h += `</section>\n`;
    });

    h += `<p class="note">Physics follows IGCSE 0625 (close to O Level 5054); Maths follows IGCSE 0580 Core (close to O Level 4024). A planning aid made by a parent, not an official document.</p>
</main>
<script>
/* print buttons: the long version opens every list of syllabus points first, then closes them again */
(function(){
  'use strict';
  var pts=[].slice.call(document.querySelectorAll('details.pts')),was=null;
  function open(full){if(was)return;document.body.classList.toggle('withpts',full);was=pts.map(function(d){return d.open;});if(full)pts.forEach(function(d){d.open=true;});}
  function back(){if(!was)return;pts.forEach(function(d,i){d.open=was[i];});was=null;document.body.classList.remove('withpts');}
  [].forEach.call(document.querySelectorAll('[data-print]'),function(b){b.addEventListener('click',function(){open(b.getAttribute('data-print')==='full');window.print();});});
  window.addEventListener('beforeprint',function(){open(false);});
  window.addEventListener('afterprint',back);
})();
</script>
` + foot;
    out.push({ dir: 'plan', html: h });
  }

  /* ================= progress/ ================= */
  {
    const url = `${BASE}progress/`;
    const cr = crumbs([{ name: 'Home', href: BASE }, { name: 'Progress report', href: url }]);
    const title = 'Progress Report for Parents | Learn with Famza';
    const desc = 'A printable progress report for parents: every subject and every child on this device, on one page each. It only reads the saves. Nothing is sent anywhere.';
    const ld = { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Progress report', description: desc, url: SITE + url, inLanguage: 'en',
      isAccessibleForFree: true, audience: { '@type': 'Audience', audienceType: 'Parents and homeschoolers' },
      isPartOf: { '@type': 'WebSite', name: 'Learn with Famza', url: SITE + BASE } };
    const client = fs.readFileSync(path.join(__dirname, 'progress-client.js'), 'utf8'), mark = '/*SUBJECTS*/[]';
    if (client.split(mark).length !== 2) throw new Error('progress-client.js needs its SUBJECTS marker exactly once');
    let h = head({ title, desc, url: SITE + url, ld: [ld, cr.ld], type: 'website' });
    h += `<main class="parentpage" id="main" tabindex="-1">\n${cr.html}\n<header class="intro">
<p class="kicker">For parents</p>
<h1>Progress report</h1>
<p class="lede">Every subject each child has started on this device, and what to play next.</p>
<div class="pbtns"><button type="button" class="pbtn" id="printBtn">🖨️ Print this report</button></div>
<p class="hint">This page only <b>reads</b> what is saved in this browser. It changes nothing and sends nothing. Each child prints on a separate page.</p>
</header>
<div id="report"><noscript><p class="none">This report needs JavaScript switched on, because it reads the saves in your browser.</p></noscript></div>
<p class="note">Each device and browser keeps its own progress. Clearing browser data or using a private window starts fresh.</p>
</main>
<script>
${client.replace(mark, () => jsonld(REPORT))}</script>
` + foot;
    out.push({ dir: 'progress', html: h });
  }

  /* practice data for chapters that do not exist would never show: say so */
  const allIds = new Set(subjects.flatMap(k => SUBJ[k].eps.map(e => e.id)));
  const orphans = Object.keys(PRACTICE).filter(id => !allIds.has(id));
  if (orphans.length) report.push('practice.js has questions for unknown chapter ids: ' + orphans.join(', '));
  return { pages: out, report: report.join('\n') };
};
