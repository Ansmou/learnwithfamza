/* The two pages for parents, built by tools/build.js:
     plan/      "Plan your term": a printable syllabus checklist per subject, with honest coverage figures from exam.js
     progress/  a printable progress report that READS the labs' saves on this device (it never writes, renames or deletes them)
   Nothing on either page is sent anywhere. */
'use strict';

module.exports = function ({ SITE, BASE, SUBJ, PROG, EXAM, PRACTICE, head, foot, crumbs, esc, jsonld, sectionOf }) {
  const out = [];

  /* ---------- counting syllabus points ----------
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
  const tally = ids => {
    const t = { core: 0, coreIn: 0, ext: 0, extIn: 0 };
    ids.forEach(id => points(id).forEach(p => {
      if (p.ext) { t.ext++; if (!p.isNew) t.extIn++; } else { t.core++; if (!p.isNew) t.coreIn++; }
    }));
    return t;
  };
  const pct = (a, b) => b ? Math.round(100 * a / b) : 0;

  const report = [];
  const subjects = Object.keys(SUBJ);

  /* ================= plan/ ================= */
  {
    const url = `${BASE}plan/`;
    const cr = crumbs([{ name: 'Home', href: BASE }, { name: 'Plan your term', href: url }]);
    const title = 'Plan Your Term: Physics and Maths Checklist, Ages 8 to 12';
    const desc = 'A printable Physics and Maths checklist for home learners, ages 8 to 12, with the story chapter and topic page for each topic and a weekly rhythm.';
    const ld = { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Plan your term', description: desc, url: SITE + url, inLanguage: 'en',
      isAccessibleForFree: true, audience: { '@type': 'Audience', audienceType: 'Parents and homeschoolers' },
      isPartOf: { '@type': 'WebSite', name: 'Learn with Famza', url: SITE + BASE } };
    let h = head({ title, desc, url: SITE + url, ld: [ld, cr.ld], type: 'website' });
    h += `<main class="parentpage">\n${cr.html}\n<header class="intro">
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
<p class="note">At four chapters a week, Physics (${SUBJ.physics ? SUBJ.physics.eps.length : 0} chapters) takes about ${SUBJ.physics ? Math.ceil(SUBJ.physics.eps.length / 4) : 0} weeks and Maths (${SUBJ.maths ? SUBJ.maths.eps.length : 0} chapters) about ${SUBJ.maths ? Math.ceil(SUBJ.maths.eps.length / 4) : 0}. Go slower if a topic is new.</p>
</section>
`;

    /* ---- coverage ---- */
    h += `<section id="coverage" aria-labelledby="coverage-h">
<h2 id="coverage-h">How much the stories cover</h2>
<p>These figures are counted against this site’s own summary list of the syllabus. They are not an official count.</p>
<div class="cover">\n`;
    subjects.forEach(key => {
      const { sub, eps } = SUBJ[key];
      const t = tally(eps.map(e => e.id));
      report.push(`${sub.label} coverage: Core ${t.coreIn}/${t.core} points in a story chapter (${pct(t.coreIn, t.core)}%), ${t.core - t.coreIn} Core points not in the story yet; Extended ${t.extIn}/${t.ext}`);
      h += `<div class="covcard"><h3>${esc(sub.label)} <small>IGCSE ${esc(sub.igcse)}</small></h3>
<p class="big">${t.coreIn} of ${t.core}</p><p>Core points on our own list are in a story chapter (${pct(t.coreIn, t.core)}%). ${t.core - t.coreIn} more are on the topic pages only. Extended: ${t.extIn} of ${t.ext}.</p>
${sub.coverNote ? `<p><b>${esc(sub.coverNote)}</b></p>` : ''}</div>\n`;
    });
    h += `</div>
<details class="how"><summary>How we counted</summary><div>
<p>Each topic page has a “What you need to know” list in its “Look ahead” level. That list is our own summary of the Cambridge IGCSE syllabus for the topic, not the official syllabus copied out line by line. We counted those points:</p>
<ul><li>A point counts as <b>in the story</b> unless the topic page marks it “Not in the story yet”.</li>
<li>A point is <b>Extended</b> if it ends with “(Extended)”, or if the whole topic is Extended (Momentum). Everything else is <b>Core</b>, including Core points with a small Extended extra in brackets.</li>
<li>Notes marked “Good to know, not in the syllabus” are not counted.</li>
<li>Syllabus areas with no chapter at all (listed below as “No story chapter yet”) are not in these numbers.</li></ul>
<p>So the figures are a fair guide to what the stories teach, not an official measure. For exam preparation, use the Cambridge syllabus and past papers as well.</p>
</div></details>
</section>\n`;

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
        const t = tally(inTop.map(e => e.id));
        const subs = Object.keys(sub.sections).filter(k => k.startsWith(top + '.'));
        const label = /^\d/.test(top) && key === 'physics' ? `${top} ${sub.sections[top]}` : sub.sections[top];
        h += `<div class="area" id="${key}-${esc(top)}"><h3>${sub.inOrder ? `World ${esc(top)}: ` : ''}${esc(label)}${t.core ? ` <small>Core: ${t.coreIn} of ${t.core} points on our list are in the story</small>` : ''}</h3>\n`;
        const groups = subs.length ? subs.map(s => ({ s, eps: inTop.filter(e => secOf(e) === s) })) : [{ s: null, eps: inTop }];
        groups.forEach(g => {
          if (g.s) h += `<h4>${esc(g.s)} ${esc(sub.sections[g.s])}</h4>\n`;
          if (!g.eps.length) { h += `<p class="none">No story chapter for this part yet.</p>\n`; return; }
          h += `<ul class="chk">\n`;
          g.eps.forEach(e => {
            const m = sub.chapters[e.id], pts = points(e.id);
            const core = pts.filter(p => !p.ext), ext = pts.filter(p => p.ext);
            const nNew = core.filter(p => p.isNew).length;
            const hasPr = (PRACTICE[e.id] || []).length > 0;
            h += `<li class="ch"><div class="chhead"><a href="${BASE}${key}/${m.slug}/">${esc(m.h)}</a>
<small>World ${worldNo[e.world] || ''}, chapter ${e._ch} · ${core.length} Core ${core.length === 1 ? 'point' : 'points'}${nNew ? ` (${nNew} not in the story yet)` : ''}${ext.length ? ` · ${ext.length} Extended` : ''}</small></div>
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

    h += `<p class="note">Physics follows IGCSE 0625 (close to O Level 5054); Maths follows IGCSE 0580 Core (close to O Level 4024). A planning aid made by a parent, not an official document.</p>
</main>
<script>
/* print buttons: the long version opens every list of syllabus points first, then closes them again */
(function(){
  'use strict';
  var pts=[].slice.call(document.querySelectorAll('details.pts')),how=document.querySelector('details.how'),was=null,howWas=false;
  function open(full){if(was)return;document.body.classList.toggle('withpts',full);was=pts.map(function(d){return d.open;});if(full)pts.forEach(function(d){d.open=true;});if(how){howWas=how.open;how.open=true;}}
  function back(){if(!was)return;pts.forEach(function(d,i){d.open=was[i];});if(how)how.open=howWas;was=null;document.body.classList.remove('withpts');}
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
    const desc = 'A printable progress report for parents. It reads the Physics, Maths and Pakistan Studies saves on this device only. Nothing is sent anywhere.';
    const ld = { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Progress report', description: desc, url: SITE + url, inLanguage: 'en',
      isAccessibleForFree: true, audience: { '@type': 'Audience', audienceType: 'Parents and homeschoolers' },
      isPartOf: { '@type': 'WebSite', name: 'Learn with Famza', url: SITE + BASE } };
    /* chapter id -> topic title and page, per subject and world, in story order */
    const MAPDATA = {};
    Object.keys(PROG).forEach(key => {
      const { sub, eps } = PROG[key];
      MAPDATA[key] = { lab: sub.lab, labUrl: sub.labUrl, label: sub.label,
        worlds: Object.keys(sub.worlds).map((w, i) => ({ n: i + 1, name: sub.worlds[w],
          ch: eps.filter(e => e.world === w).map(e => [e.id, sub.chapters[e.id].h, `${BASE}${key}/${sub.chapters[e.id].slug}/`]) })).filter(w => w.ch.length) };
    });
    let h = head({ title, desc, url: SITE + url, ld: [ld, cr.ld], type: 'website' });
    h += `<main class="parentpage">\n${cr.html}\n<header class="intro">
<p class="kicker">For parents</p>
<h1>Progress report</h1>
<p class="lede">What each child has finished in Physics, Maths and Pakistan Studies, with a link to each topic page.</p>
<div class="pbtns"><button type="button" class="pbtn" id="printBtn">🖨️ Print this report</button></div>
<p class="hint">This page only <b>reads</b> what is saved in this browser. It changes nothing and sends nothing.</p>
</header>
<div id="report"><noscript><p class="none">This report needs JavaScript switched on, because it reads the saves in your browser.</p></noscript></div>
<p class="note">Each device and browser keeps its own progress. Clearing browser data or using a private window starts fresh.</p>
</main>
<script>
/* Read-only: this script only LOOKS at the labs' saves (localStorage getItem). It never calls setItem, removeItem or clear. */
(function(){
  'use strict';
  var MAP=${jsonld(MAPDATA)};
  var LABS=[{key:'physics',re:/^plabNext_(F|H|p[1-9]\\d?)$/},{key:'maths',re:/^mathsLab_p[1-9]\\d?$/},{key:'pakistan',re:/^pkStudies_p[1-9]\\d?$/}];
  function keys(){try{return Object.keys(localStorage);}catch(e){return [];}}
  function read(k){try{return JSON.parse(localStorage.getItem(k));}catch(e){return null;}}
  function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
  function day(t){return typeof t==='number'&&t>1e12?new Date(t).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'}):'';}
  var ks=keys(),kids=[],byName={};
  LABS.forEach(function(L){
    ks.filter(function(k){return L.re.test(k);}).sort().forEach(function(k){
      var d=read(k);if(!d||typeof d!=='object')return;
      var name=typeof d.name==='string'&&d.name.trim()?d.name.trim().slice(0,30):'';
      var id=name?name.toLowerCase():'?'+k;
      var kid=byName[id];
      if(!kid){kid=byName[id]={name:name||'An explorer with no name',subs:[],made:d.made||0};kids.push(kid);}
      kid.subs.push({key:L.key,done:d.done&&typeof d.done==='object'?d.done:{},words:d.words&&typeof d.words==='object'?Object.keys(d.words).length:0});
    });
  });
  kids.sort(function(a,b){return (a.made||0)-(b.made||0);});
  var box=document.getElementById('report');
  if(!kids.length){
    var c=el('div','kid empty');
    c.appendChild(el('h2',null,'No saved progress found on this device'));
    c.appendChild(el('p',null,'Nobody has played here yet, or they played on another device or browser. Open this page where your child plays and it will appear.'));
    var p=el('p');[['Physics','/physics-lab/'],['Maths','/maths-lab/'],['Pakistan Studies','/pakistan-studies-lab/']].forEach(function(x,i){if(i)p.appendChild(document.createTextNode(' · '));var a=el('a',null,'Open '+x[0]);a.href=x[1];p.appendChild(a);});c.appendChild(p);
    box.appendChild(c);
  }
  kids.forEach(function(kid){
    var c=el('section','kid');
    c.appendChild(el('h2',null,kid.name));
    c.appendChild(el('p','when','Report made on '+new Date().toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'})));
    kid.subs.forEach(function(s){
      var M=MAP[s.key];if(!M)return;
      var total=0,fin=0,known={};
      M.worlds.forEach(function(w){w.ch.forEach(function(x){known[x[0]]=1;total++;if(s.done[x[0]])fin++;});});
      var sec=el('div','labrep');
      sec.appendChild(el('h3',null,M.lab+': '+fin+' of '+total+' chapters finished'+(s.words?' · '+s.words+(s.words===1?' word':' words')+' collected':'')));
      M.worlds.forEach(function(w){
        var got=w.ch.filter(function(x){return s.done[x[0]];});
        var wd=el('div','world');
        wd.appendChild(el('h4',null,'World '+w.n+' “'+w.name+'”: '+got.length+' of '+w.ch.length));
        if(got.length){
          var ul=el('ul','fin');
          got.forEach(function(x){var li=el('li');li.appendChild(el('span','tick','✓'));var a=el('a',null,x[1]);a.href=x[2];li.appendChild(a);var dt=day(s.done[x[0]]);if(dt)li.appendChild(el('small',null,' finished '+dt));ul.appendChild(li);});
          wd.appendChild(ul);
        }
        sec.appendChild(wd);
      });
      var extra=Object.keys(s.done).filter(function(id){return !known[id];}).length;
      if(extra)sec.appendChild(el('p','hint','Plus '+extra+' finished '+(extra===1?'chapter that has':'chapters that have')+' no topic page yet.'));
      c.appendChild(sec);
    });
    box.appendChild(c);
  });
  if(ks.some(function(k){return /^plabV2_/.test(k);}))box.appendChild(el('p','hint','Saves from the older classic Physics version are on this device too. They are not shown here.'));
  document.getElementById('printBtn').addEventListener('click',function(){window.print();});
})();
</script>
` + foot;
    out.push({ dir: 'progress', html: h });
  }

  /* practice data for chapters that do not exist would never show: say so */
  const allIds = new Set(subjects.flatMap(k => SUBJ[k].eps.map(e => e.id)));
  const orphans = Object.keys(PRACTICE).filter(id => !allIds.has(id));
  if (orphans.length) report.push('practice.js has questions for unknown chapter ids: ' + orphans.join(', '));
  return { pages: out, report: report.join('\n') };
};
