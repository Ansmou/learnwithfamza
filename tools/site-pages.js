/* The front page, the story, and the information pages (homeschool, about, privacy, terms, contact), built by tools/build.js.
   DRAFTS FOR THE OWNER TO READ: the wording of privacy/ and terms/ has not been checked by a lawyer.
   Keep the facts on privacy/ true: if anything is ever added that sends data (visit counts, a form, a sign-up), change that page first. */
'use strict';

module.exports = function ({ SITE, BASE, NAME, CONTACT_EMAIL, PROG, head, foot, crumbs, esc }) {
  const out = [];
  const site = { '@type': 'WebSite', name: NAME, url: SITE + BASE };
  const start = key => { const { sub, eps } = PROG[key], ep = eps.find(e => e.id === sub.start); return { href: `${BASE}${key}/${sub.chapters[sub.start].slug}/`, title: ep.title }; };
  const n = key => PROG[key].eps.length;
  const n8 = key => PROG[key].eps.filter(e => e.age === '8+').length;

  /* one plain page: breadcrumb, heading, body */
  function page({ dir, title, desc, crumb, h1, lede, body, type = 'WebPage', cls = '', noindex = false }) {
    const url = `${BASE}${dir}/`, cr = crumbs([{ name: 'Home', href: BASE }, { name: crumb, href: url }]);
    const ld = { '@context': 'https://schema.org', '@type': type, name: h1, description: desc, url: SITE + url, inLanguage: 'en', isPartOf: site };
    out.push({ dir, noindex, html: head({ title, desc, url: SITE + url, ld: [ld, cr.ld], type: type === 'WebPage' ? 'website' : 'article', noindex })
      + `<main class="prose ${cls}" id="main" tabindex="-1">\n${cr.html}\n<h1>${h1}</h1>\n${lede ? `<p class="lede">${lede}</p>\n` : ''}${body}\n</main>\n` + foot });
  }

  /* ================= front page ================= */
  const SUBJECTS = [
    { key: 'physics', g: 'physics-lab', bg: '#dbe7ff', tag: `${n('physics')} chapters`, p: 'Forces, heat, light, electricity, atoms and space, from a rooftop workshop.' },
    { key: 'maths', g: 'maths-lab', bg: '#e2f0d0', tag: `${n('maths')} chapters`, p: 'From place value to first algebra, in a harbour that needs fixing.' },
    { key: 'pakistan', g: 'pakistan-studies-lab', bg: '#fde4d0', tag: `${n('pakistan')} chapters, history first`, p: 'The Indus cities, the Mughals and 14 August 1947, then the land and its people.' },
    /* the newer subjects: a first look at each, not tried at home yet, so the cards make no claim about that */
    { key: 'english', g: 'english-lab', bg: '#f3e0f5', tag: `New · ${n('english')} chapters`, p: 'Naming words, full stops, reading for clues and writing a paragraph, from a hill-town post office.' },
    { key: 'geography', g: 'geography-lab', bg: '#d3efe9', tag: `New · ${n('geography')} chapters`, p: 'Maps, weather, rivers and the whole planet, from an old railway junction.' },
    { key: 'coding', g: 'coding-lab', bg: '#fff0c2', tag: `New · ${n('coding')} chapters`, p: 'Clear steps, loops, data and staying safe online, with a robot who does exactly what it is told.' },
    { key: 'biology', g: 'biology-lab', bg: '#ddf0e0', tag: `New · ${n('biology')} chapters`, p: 'What is alive, tiny cells, busy bees, how your body works, and four mysteries to solve, from a glasshouse in a hillside garden.' },
    { key: 'chemistry', g: 'chemistry-lab', bg: '#fbdfe9', tag: `New · first ${n('chemistry')} chapters`, p: 'What things are made of, solids, liquids and gases, how to un-mix a mixture, and changes that make new stuff, from a sherbet shop in an old lane.' },
    { key: 'money', g: 'money-lab', bg: '#ffe3c2', tag: `New · first ${n('money')} chapters`, p: 'Swapping, choosing, planning and saving, from winter stalls where a number on a painted swing keeps shrinking.' },
    { key: 'history', g: 'history-lab', bg: '#f3d9cf', tag: `New · first ${n('history')} chapters`, p: 'Clues, first cities and writing, then how paper, zero, maps and clocks travelled the world. Two mysteries in an old inn.' },
    { key: 'business', g: 'business-lab', bg: '#e3e1fa', tag: `New · first ${n('business')} chapters`, p: 'Being useful, asking what people need and working as a team, at a boathouse on a mountain lake with two mysteries to solve.' },
    { key: 'urdu', g: 'urdu-lab', bg: '#cdebe8', tag: `New · first ${n('urdu')} chapters`, p: 'Reading Urdu from the right: dots, joined letters, and notes in wobbly writing that nobody will sign.' },
    { key: 'arabic', g: 'arabic-lab', bg: '#ffe6c4', tag: `New · first ${n('arabic')} chapters`, p: 'Everyday Arabic for complete beginners: greetings, letters and sounds, and a crackly telephone nobody can explain.' }
  ];
  const FAQ = [
    ['What ages is it for?', 'Ages 8 to 12. Each chapter shows the age it suits: 8+ or 10+. Younger children can join in with a grown-up.'],
    ['Do we have to be homeschooling?', 'No. It is planned for learning at home, and that includes evenings and weekends for children who go to school.'],
    ['Will it prepare my child for exams?', 'No. It is not exam preparation. It builds the big ideas children meet later at IGCSE and O Level. Closer to exams, use the official syllabus, a textbook and past papers.'],
    ['Which syllabuses do the ideas lead to?', 'Physics: IGCSE 0625 and O Level 5054. Maths: IGCSE 0580 and O Level 4024. Pakistan Studies: IGCSE 0448 and O Level 2059. English: O Level English Language 1123 and IGCSE 0500. Geography: IGCSE 0460 and O Level 2217. Coding: IGCSE Computer Science 0478 and O Level 2210. Biology: IGCSE 0610 and O Level 5090. Chemistry: IGCSE 0620 and O Level 5070. Money: some ideas from IGCSE Economics 0455. World History: the skills of IGCSE 0470 and O Level 2147, not their topics. Business: IGCSE 0264 and O Level 7081. Urdu: O Level 3248 and IGCSE 0539. Arabic: IGCSE 0544. We also borrow ideas from what children of this age learn in other countries.'],
    ['Do I need an account?', 'No. There are no accounts and no adverts. Progress is saved in the browser your child plays in.'],
    ['Who writes the lessons? Is it AI?', 'One parent, with AI. AI writes a first draft, the parent checks it, and an automatic checker looks for common slips. No outside teacher has reviewed the lessons yet. If you spot a mistake, please tell us.']
  ];
  {
    const title = `${NAME}: Story Lessons for Ages 8 to 12 at Home`;
    const desc = 'Story lessons in science, maths, languages, history, geography, coding, money and business for ages 8 to 12. Guess first, then play. No accounts.';
    const org = SITE + BASE + '#org';
    const ld = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'Organization', '@id': org, name: NAME, url: SITE + BASE, description: 'Story lessons in science, maths, English, history, geography, coding, money and business for ages 8 to 12, for learning at home.' },
      { '@type': 'WebSite', '@id': SITE + BASE + '#site', name: NAME, url: SITE + BASE, inLanguage: 'en', publisher: { '@id': org }, description: desc },
      ...SUBJECTS.map(s => ({ '@type': 'Course', name: `${PROG[s.key].sub.label} for ages 8 to 12`, url: SITE + PROG[s.key].sub.labUrl, description: `${s.p} ${n(s.key)} story chapters.`, provider: { '@id': org }, educationalLevel: 'Ages 8 to 12' })),
      { '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] };
    const home = `<main id="main" tabindex="-1">
<header class="hero">
<div class="say">
<h1>Story lessons for ages 8 to 12, for learning at home</h1>
<p>Every chapter opens with a puzzle. Your child guesses, tests the guess with a toy, and only then learns the name for the idea.</p>
<p><a class="btn" href="#subjects">Pick a subject</a></p>
</div>
<div class="quiz puzzle">
<div class="qz" data-t="pick" data-a="1"><p class="qq">Guess first. The Moon shines at night. Where does its light come from?</p>
<div class="opts"><button type="button" data-i="0">It makes its own light, like a small sun</button><button type="button" data-i="1">It reflects light that comes from the Sun</button><button type="button" data-i="2">It stores up light in the day and glows</button></div>
<div class="why" hidden><p class="res"></p><p>The Moon is a ball of rock. We see it because sunlight bounces off it. <a href="${BASE}physics/moon-phases-and-eclipses/">See why its shape seems to change</a></p></div></div>
<p class="score" hidden></p>
</div>
</header>

<section id="subjects" aria-labelledby="subjects-h">
<h2 id="subjects-h">Pick a subject</h2>
<p class="lead">Each is a story you play one chapter at a time.</p>
<div class="grid">
${SUBJECTS.map(s => { const { sub } = PROG[s.key], st = start(s.key); return `<div class="card lab" data-g="${s.g}">
<div class="ico" style="background:${s.bg}" aria-hidden="true">${sub.icon}</div><h3>${esc(sub.label)}</h3><div class="tag">${s.tag}</div>
<p>${s.p}</p>
<p class="start">Start with <a href="${st.href}">${esc(st.title)}</a></p>
<div class="foot"><span class="badge" hidden></span><a class="go" href="${sub.labUrl}" aria-label="Play ${esc(sub.label)}">Play</a></div>
</div>`; }).join('\n')}
<div class="card lab" data-g="islamiyat-lab">
<div class="ico" style="background:#e3efdd" aria-hidden="true">🌿</div><h3>Islamiyat</h3><div class="tag">Early draft · first 6 chapters</div>
<p>The five pillars, told through a family story in a Pakistani lane. No scholar has read it yet, so a grown-up should read it first.</p>
<p class="start"><a href="${BASE}islamiyat/">Read this first</a></p>
<div class="foot"><span class="badge" hidden></span><a class="go" href="/islamiyat-lab/" aria-label="Play Islamiyat">Play</a></div>
</div>
</div>
<p class="topicsline">Prefer to read first? ${SUBJECTS.map(s => `<a href="${BASE}${s.key}/">${n(s.key)} ${esc(PROG[s.key].sub.label)} topics</a>`).join(', ')}.</p>
<p class="fine">The lessons build the big ideas children meet later at IGCSE and O Level. They are not exam preparation.</p>
</section>

<section class="athome" id="parents" aria-labelledby="parents-h">
<div>
<h2 id="parents-h">Learning at home</h2>
<p>Two chapters a week is a good start. Sit with your child for the first one and ask “what do you think will happen?” before they press anything. A wrong guess is where the learning starts.</p>
<p class="plinks"><a class="pbtn" href="${BASE}homeschool/">See how a week looks</a></p>
</div>
<ul class="tools">
<li><a href="${BASE}homeschool/#record">Weekly record sheet</a><small>One page to print and keep</small></li>
<li><a href="${BASE}plan/twelve-weeks/">Twelve week plan</a><small>The weeks worked out for you, to print</small></li>
<li><a href="${BASE}plan/">Plan your term</a><small>A checklist for every subject</small></li>
<li><a href="${BASE}progress/">Progress report</a><small>What each child has finished on this device</small></li>
</ul>
</section>

<section id="how" aria-labelledby="how-h">
<h2 id="how-h">The same four steps in every chapter</h2>
<ol class="steps">
<li>A puzzle<small>Something odd happens in the story.</small></li>
<li>Guess first<small>Being wrong is part of the fun.</small></li>
<li>Play with it<small>A toy lets you test your guess.</small></li>
<li>Name it<small>Then later chapters bring it back.</small></li>
</ol>
<details class="more"><summary>The research behind it</summary>
<ul>
<li><b>Guess before you’re told.</b> Even a wrong guess helps the answer stick. <span class="src">Kornell, Hays &amp; Bjork (2009)</span></li>
<li><b>Practise remembering.</b> Recalling beats re-reading. <span class="src">Roediger &amp; Karpicke (2006); Dunlosky et al. (2013)</span></li>
<li><b>Little and often.</b> Spaced practice beats cramming. <span class="src">Cepeda et al. (2006)</span></li>
<li><b>Stories stick.</b> A reason to care helps memory. <span class="src">Willingham (2004)</span></li>
<li><b>Show, then step back.</b> Worked examples, then fewer steps. <span class="src">Sweller &amp; Cooper (1985); Renkl et al. (2002)</span></li>
<li><b>“How sure are you?”</b> Confident mistakes teach most. <span class="src">Butterfield &amp; Metcalfe (2001)</span></li>
<li><b>One idea at a time.</b> Working memory is small. <span class="src">Sweller (1988)</span></li>
</ul>
<p>These are established findings that we build into the design. We have not run our own studies, so we make no claims about test results.</p>
</details>
</section>

<section class="tile" id="story" aria-labelledby="story-h">
<div>
<h2 id="story-h">Why I built this</h2>
<p>I’m a dad, and my two children, Fatima and Hamza, learn at home. I wanted them to be curious about the world, and to remember what they learned a week later. The first lesson I made felt like homework, so I started again with a story.</p>
</div>
<a class="pbtn ghost" href="${BASE}story/">Read the full story</a>
</section>

<section class="faq" id="faq" aria-labelledby="faq-h">
<h2 id="faq-h">Questions</h2>
${FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}
</section>
</main>
<script>
(function(){
  'use strict';
  /* Read-only progress badges: this page only LOOKS at what the labs saved on this device. It never writes or removes anything. */
@@BADGES@@
})();
</script>
`;
    /* the badge code reads the same save keys as before */
    const badges = require('fs').readFileSync(require('path').join(__dirname, 'home-badges.js'), 'utf8').replace(/\r/g, '').trimEnd();
    out.push({ dir: '', html: head({ title, desc, url: SITE + BASE, ld: [ld], type: 'website', css: 'home.css', quiz: true }) + home.replace('@@BADGES@@', () => badges) + foot });
  }

  /* ================= story ================= */
  page({ dir: 'story', type: 'AboutPage', crumb: 'Our story', title: 'Why I Built Learn with Famza: A Dad’s Story',
    desc: 'A dad explains why he built story lessons for his two children, how the first lesson failed, and what he learned about how children remember.',
    h1: 'Why I built Learn with Famza', cls: 'tale',
    body: `<p class="first">I’m a dad. My two children, Fatima and Hamza, learn at home, and I wanted them to be curious about the world, and to still remember what they learned a week later, not only the night before a test.</p>

<h2>The first lesson was homework</h2>
<p>So I built them a lesson. It was correct. It was also homework in a nicer font, and we all knew it.</p>
<p>I started again with a story: a rooftop workshop, a teacher everyone calls Khala Zara, and a cat called Biscuit who is not allowed coffee. Every chapter begins with a puzzle. You guess first, then you play with it, and only then does the idea get its proper name.</p>

<h2>Then: where do you start?</h2>
<p>Syllabuses start where an exam expects a child to be, not where the child is. Mine knew their times tables but had never met algebra. So maths starts from the very basics, in a harbour whose lighthouse has gone dark, and climbs from there.</p>

<h2>Then: whose history?</h2>
<p>Our children will sit their exams in Pakistan. I wanted its history to feel like real people, places and mysteries, told fairly where accounts differ. A list of dates to memorise was never going to do that.</p>

<h2>I didn’t want to guess how to teach</h2>
<p>So I read how children really learn, and I looked at what children of this age are taught in different parts of the world. IGCSE is one of those maps. Japan, South Korea and others have good ideas too. From the research I kept the habits that work: guess before you’re told, practise remembering, little and often, one idea at a time, and a story to hang it on.</p>

<h2>Why “Famza”?</h2>
<p>It’s <span class="name">Fa</span>tima + Ha<span class="name">mza</span>. They are the two I write for. AI helps me draft each chapter, then I check it, and an automatic checker looks for common slips. I still get things wrong, so please <a href="${BASE}contact/">tell me</a>.</p>
<p>By twelve, I’d love a child to have met the big ideas of every main subject, and the things school rarely has time for: money, AI, starting something of your own, growing food. If they enjoy it, they come back.</p>

<p class="pbtns"><a class="pbtn" href="${BASE}#subjects">Pick a subject</a></p>` });

  /* ================= Islamiyat: a draft. Its page and its app are kept out of search engines until a scholar has read every line.
     No religious text is quoted here on purpose, there are no topic pages and no printed tests, and nothing may say a scholar has read it unless one really has ================= */
  page({ dir: 'islamiyat', crumb: 'Islamiyat', noindex: true, title: 'Islamiyat for Ages 8 to 12: An Early Draft',
    desc: 'An early draft of a gentle first look at the five pillars for ages 8 to 12, told through a family story. No scholar has read it yet.',
    h1: 'Islamiyat: an early draft', lede: 'A gentle first look at the five pillars for children of about 8 to 12, told through a family story.',
    body: `<h2>Please read this first</h2>
<p><b>No scholar has read it yet.</b> It was written with the help of AI tools and checked only by AI readers. Please read a chapter yourself before your child does, and take any question to a scholar you trust.</p>
<p><a class="pbtn" href="/islamiyat-lab/">Open the draft</a></p>

<h2>The story</h2>
<p>Every evening somebody leaves a covered dish at a neighbour’s gate. Mehreen, Shayan and little Hina want to know who. Their grandmother knows, but she has given her word.</p>
<ol>
<li><b>What Holds It Up?</b> What a pillar is, and what the five pillars are.</li>
<li><b>A Word Is Kept.</b> Keeping a promise, and the declaration of faith.</li>
<li><b>The Shadow in the Courtyard.</b> The parts of the day, and the times of salah.</li>
<li><b>A Portion for Someone.</b> Sharing by need, and zakah.</li>
<li><b>Lanterns in the Lane.</b> Patience, and fasting in Ramadan.</li>
<li><b>One Small Bag.</b> Getting ready for a long journey, and Hajj.</li>
</ol>

<h2>What it does, and what it leaves out</h2>
<ul>
<li>It explains meanings in simple words. The text of the Holy Qur’an is not shown, and neither is a translation.</li>
<li>It says what each pillar is, not how to perform it. It gives no religious rulings.</li>
<li>Muslims of different schools do some things a little differently, and some teach these basics in a different list. Please teach your child the way of your own family.</li>
<li>There are no pictures of any sacred person and no pictures of anyone praying.</li>
<li>The topics follow the outline of the Cambridge O Level Islamiyat syllabus (2058). We are not connected with Cambridge or with any government, textbook or ulama board, and none of them has approved it.</li>
</ul>
<p>There are no printed tests for this subject.</p>` });

  /* ================= homeschool ================= */
  const st = { p: start('physics'), m: start('maths'), k: start('pakistan'), e: start('english'), g: start('geography'), c: start('coding'), b: start('biology'), h: start('chemistry'), y: start('money'), i: start('history'), u: start('business'), r: start('urdu'), a: start('arabic') };
  page({ dir: 'homeschool', crumb: 'Homeschool', cls: 'hs', title: `Homeschool Lessons, Ages 8 to 12 | ${NAME}`,
    desc: 'How to use our story lessons at home with ages 8 to 12: a simple weekly rhythm, where to start, what the grown-up does, and a record sheet to print.',
    h1: 'How a week at home can look',
    lede: 'Two chapters a week, about 20 to 30 minutes a day. Move the days around to suit your family.',
    body: `<ol class="week">
<li><b>Monday</b><strong>New chapter</strong><span>Ask “what do you think will happen?” before they press anything.</span></li>
<li><b>Tuesday</b><strong>Read and quiz</strong><span>Open the chapter’s topic page. Read “Understand”, then try “Test yourself”.</span></li>
<li><b>Wednesday</b><strong>New chapter</strong><span>If the Riddles box in the lab says READY, do those first.</span></li>
<li><b>Thursday</b><strong>Hands on</strong><span>Pick one “Try it at home” idea from either topic page.</span></li>
<li class="back"><b>Friday</b><strong>Look back</strong><span>Your child explains one idea to you. Fill in the record sheet together.</span></li>
</ol>
<p>Some chapters take longer than others, and the first one is slowest. It is fine to stop for the day, even in the middle of a chapter: the lab keeps your place and offers to carry on from the same step next time. For a faster week with four chapters, see <a href="${BASE}plan/">Plan your term</a>.</p>
<p>Want the weeks worked out for you? <a href="${BASE}plan/twelve-weeks/">Print the twelve week plan</a>, for ages 8 to 9 or 10 to 12.</p>

<section aria-labelledby="start-h"><h2 id="start-h">Where to start</h2>
<p>Begin with one subject for the first two weeks. Add a second when the rhythm feels easy.</p>
<table class="ages"><thead><tr><th scope="col">Your child</th><th scope="col">Start here</th><th scope="col">Good to know</th></tr></thead><tbody>
<tr><th scope="row">Age 8 or 9</th><td>Maths: <a href="${st.m.href}">${esc(st.m.title)}</a><br>or Pakistan Studies: <a href="${st.k.href}">${esc(st.k.title)}</a></td><td>Choose chapters marked 8+. That is ${n8('maths')} of ${n('maths')} in Maths, ${n8('pakistan')} of ${n('pakistan')} in Pakistan Studies and ${n8('physics')} of ${n('physics')} in Physics.</td></tr>
<tr><th scope="row">Age 10 to 12</th><td>Physics: <a href="${st.p.href}">${esc(st.p.title)}</a><br>and Maths: <a href="${st.m.href}">${esc(st.m.title)}</a></td><td>Start Maths at the beginning even if it looks easy. Early chapters go quickly, and later ones build on them.</td></tr>
<tr><th scope="row">Reading is hard work</th><td>Any chapter marked 8+, read aloud together</td><td>Take turns being the characters. The puzzles work just as well out loud.</td></tr>
</tbody></table>
<p>English, Geography, Coding, Biology, Chemistry, Money, World History, Business, Urdu and Arabic are the newest subjects. Each begins at its first chapter: English with <a href="${st.e.href}">${esc(st.e.title)}</a>, Geography with <a href="${st.g.href}">${esc(st.g.title)}</a> and Coding with <a href="${st.c.href}">${esc(st.c.title)}</a>. Most of their chapters are marked 8+: ${n8('english')} of ${n('english')} in English, ${n8('geography')} of ${n('geography')} in Geography and ${n8('coding')} of ${n('coding')} in Coding. Biology is complete with ${n('biology')} chapters and starts with <a href="${st.b.href}">${esc(st.b.title)}</a> The rest are still growing. Chemistry has ${n('chemistry')} chapters so far and starts with <a href="${st.h.href}">${esc(st.h.title)}</a> Business and World History have ${n('business')} each. Money, Urdu and Arabic have ${n('money')} each. Money, World History, Business, Urdu and Arabic start with <a href="${st.y.href}">${esc(st.y.title)}</a>, <a href="${st.i.href}">${esc(st.i.title)}</a>, <a href="${st.u.href}">${esc(st.u.title)}</a>, <a href="${st.r.href}">${esc(st.r.title)}</a> and <a href="${st.a.href}">${esc(st.a.title)}</a>. No Urdu or Arabic teacher has read those two yet.</p>
<p>There is also an early draft of <a href="${BASE}islamiyat/">Islamiyat</a>. No scholar has read it yet, so please read its page before your child plays.</p>
<p>In Physics every chapter is open from the first day. In the other subjects the first chapter of every world is open, and the rest of a world opens one by one.</p></section>

<section aria-labelledby="adult-h"><h2 id="adult-h">What the grown-up does</h2>
<p>You do not need to know the subject. Your job is to ask, listen and wait.</p>
<ul>
<li><b>Before:</b> ask for a guess, and ask why. Do not say if it is right.</li>
<li><b>During:</b> let them press things. Wrong guesses are part of the lesson.</li>
<li><b>After:</b> ask them to teach the idea back to you in their own words.</li>
</ul>
<p>Each lab has a <b>“For grown-ups”</b> button on its home screen. It shows how each idea is going, which wrong ideas showed up, a question for dinner time and a five-minute experiment to try. It is a guide, not a test score.</p></section>

<section aria-labelledby="safe-h"><h2 id="safe-h">Keep progress safe</h2>
<ul>
<li>Progress lives in one browser on one device. It does not follow your child to another tablet by itself.</li>
<li>Use the same device and browser each time. Do not use a private window.</li>
<li>Clearing the browser’s data for this site clears the progress too.</li>
<li><b>On an iPhone or iPad, or in Safari:</b> Safari can delete what a site has saved if nobody taps on the site for 7 days of browsing. Before a holiday or a long break, save a backup file.</li>
<li>Look in “For grown-ups” for <b>“Save a backup file”</b>. Save a file once a week. You can load that file on another device.</li>
<li>The <a href="${BASE}progress/">progress report</a> shows every subject each child has started on this device, how strong each idea is, and what they did this week. It prints on one page per child, for your own records.</li>
<li>There are <a href="${BASE}tests/">practice tests</a> for every world of every subject, except Islamiyat and the Partition story: two short paper tests, A and B, each with an answer sheet. Print them or save them as a PDF. Try A before a world and B after it.</li>
</ul></section>

<section aria-labelledby="limits-h"><h2 id="limits-h">What this is not</h2>
<ul>
<li>It is not a full curriculum. There are thirteen subjects so far and an early draft of a fourteenth, and no handwriting practice. In English, writing is done on paper and a grown-up checks it.</li>
<li>It is not exam preparation. It builds the big ideas children meet later at IGCSE and O Level.</li>
<li>No outside teacher has reviewed the lessons, and we have run no studies. See <a href="${BASE}about/">how a lesson is made</a>.</li>
<li>Rules for home education differ from place to place. Check what records your area asks for.</li>
</ul></section>

<section class="sheet" id="record" aria-labelledby="record-h"><h2 id="record-h">Weekly record sheet</h2>
<p class="noprint">Use your browser’s Print command (Ctrl and P, or Share then Print on a tablet). Only this sheet will print.</p>
<div class="paper">
<p class="lines"><span>Name</span><span>Week of</span></p>
<table><thead><tr><th scope="col">Day</th><th scope="col">Subject and chapter</th><th scope="col">What I guessed, and what I found out</th><th scope="col">Done</th></tr></thead><tbody>
${['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(d => `<tr><th scope="row">${d}</th><td></td><td></td><td><i class="box"></i></td></tr>`).join('\n')}
</tbody></table>
<p class="lines one"><span>One idea I can explain to someone else</span></p>
<p class="lines one"><span>Something to come back to</span></p>
<p class="lines one"><span>A question I still have</span></p>
</div></section>` });

  /* ================= about ================= */
  page({ dir: 'about', type: 'AboutPage', crumb: 'About', title: `About: Who Makes the Lessons, and How | ${NAME}`,
    desc: 'Learn with Famza is made by one parent in Pakistan for ages 8 to 12. How a lesson is made, how AI is used, and what has not been checked yet.',
    h1: 'Who makes this, and how',
    lede: `${NAME} is made by one parent in Pakistan whose children learn at home. There is no company and no team.`,
    body: `<p>You can read <a href="${BASE}story/">why it began</a>. This page is about how the lessons are made, so you can decide how far to trust them.</p>
<h2>How a lesson is made</h2>
<ol>
<li><b>A plan.</b> Each chapter starts from one idea, the age it suits, and the mistakes children often make with it.</li>
<li><b>A draft.</b> AI writes a first draft of the story, the toy and the questions.</li>
<li><b>A check.</b> The parent checks the draft and changes what is wrong.</li>
<li><b>An automatic checker.</b> A program looks for slips, such as a question with no right answer, or an option that gives the answer away.</li>
</ol>
<h2>What has not been done</h2>
<ul>
<li>No outside teacher or subject expert has reviewed the lessons.</li>
<li>We have not run any studies, so we cannot say how much children learn from them.</li>
<li>The research we mention is other people’s work. It shaped the design. It does not prove that these lessons work.</li>
</ul>
<h2>Mistakes</h2>
<p>There will be some. If you find one, <a href="${BASE}contact/">tell us</a> which page or chapter it is on.</p>
<h2>Cambridge, IGCSE and O Level</h2>
<p>Topic pages say where an idea comes up later. We wrote those notes ourselves from the published syllabuses. This is an independent project with no link to any exam board.</p>` });

  /* ================= privacy (DRAFT for the owner to read) ================= */
  page({ dir: 'privacy', crumb: 'Privacy', title: `Privacy for Families | ${NAME}`,
    desc: 'Our privacy page in plain English: no accounts, no cookies, no analytics and no adverts. What a child types and does is saved only in your own browser.',
    h1: 'Privacy',
    lede: 'We do not collect information about you or your child. What a child types or does here stays on your device.',
    body: `<h2>What we do not have</h2>
<p>There are no accounts, no cookies, no analytics and no adverts. Nothing you type is sent to us.</p>
<h2>What is saved on your device</h2>
<p>The labs save a few things in the browser you use, so your child can carry on next time:</p>
<ul>
<li>the nickname your child picks, and any name typed in as the grown-up to ask for help</li>
<li>a short list of the nicknames used on this device, shared by the subjects, so a child types a name once and can pick it in the next subject</li>
<li>progress: chapters, answers, stars, words and dates</li>
<li>settings, such as sound on or off</li>
</ul>
<p>This is kept in the browser’s own storage. It is not sent to us, and we cannot see it. The <a href="${BASE}progress/">progress report</a> reads it on your device to show it to you. A nickname is better than a full name, because anyone who uses the same browser can see it.</p>
<p>A browser can clear saved data by itself. Safari can do this if nobody taps on the site for 7 days of browsing. A backup file keeps the progress safe.</p>
<h2>Backup files</h2>
<p>If you save a backup file, it is made on your device and kept where you put it. It is never uploaded to us. It holds your child’s nickname and progress, so look after it.</p>
<h2>Read aloud</h2>
<p>Where a lab can read aloud, it uses a voice built into your device. The words are not sent anywhere.</p>
<h2>What the web host sees</h2>
<p>The site is hosted on GitHub Pages. Like any web host, GitHub’s servers log the IP addresses of visitors. We do not control those logs. See the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">GitHub privacy statement</a>. The fonts come from this site, not from another company.</p>
<h2>Links to other sites</h2>
<p>Topic pages have a “Share on WhatsApp” link. Nothing goes to WhatsApp unless you tap it. After that, WhatsApp’s own privacy rules apply.</p>
<h2>How to delete the data</h2>
<p>Open your browser’s settings, find the saved data for this site (often called “site data” or “cookies and site data”) and clear it. This removes every child’s progress in every lab in that browser, and anything else saved by other pages at the same web address. We cannot bring it back. Save a backup first if you may want it.</p>
<h2>Changes and questions</h2>
<p>If the way the site works changes, this page will change first. For questions, see the <a href="${BASE}contact/">contact page</a>.</p>
<p class="note">Last updated: December 2026.</p>` });

  /* ================= terms (DRAFT for the owner to read) ================= */
  page({ dir: 'terms', crumb: 'Terms', title: `Terms: Our Short House Rules | ${NAME}`,
    desc: 'The house rules for using Learn with Famza at home or in class: what the lessons are for, what they are not, and how you may use the stories and pages.',
    h1: 'House rules',
    lede: 'Short rules for using this site and its labs.',
    body: `<h2>What it is for</h2>
<p>This is learning material for general education, written for ages 8 to 12. It is not exam preparation, and it is not professional advice. A grown-up should be nearby for any “Try it at home” activity.</p>
<h2>Mistakes</h2>
<p>We work to get things right, but mistakes are possible. Check anything important in another source, and please <a href="${BASE}contact/">tell us</a> what you find. The site is offered as it is. We cannot promise that it will always be available or free of errors.</p>
<h2>Using the lessons</h2>
<p>All lessons, stories, pictures and code are © ${NAME}. You are welcome to:</p>
<ul><li>use them at home with your family</li><li>use them in your classroom or learning group</li><li>print pages for those uses, and share links</li></ul>
<p>Please do not copy, republish or resell them without written permission.</p>
<h2>Your child’s progress</h2>
<p>Progress is saved only in your browser. Looking after it is up to you: see <a href="${BASE}homeschool/#safe-h">how to keep it safe</a>.</p>
<h2>Independent of exam boards</h2>
<p>This is an independent project. It is not affiliated with or endorsed by Cambridge University Press &amp; Assessment. Exam names and codes are used only to say where an idea comes up later.</p>
<p class="note">Last updated: December 2026.</p>` });

  /* ================= contact ================= */
  page({ dir: 'contact', type: 'ContactPage', crumb: 'Contact', title: `Contact: Questions and Corrections | ${NAME}`,
    desc: 'How to reach Learn with Famza with a question, or to tell us about a mistake in a lesson, and what to include so that we can find it and fix it.',
    h1: 'Contact',
    body: `${CONTACT_EMAIL ? `<p class="lede">Write to <a href="mailto:${esc(CONTACT_EMAIL)}">${esc(CONTACT_EMAIL)}</a>.</p>` : '<p class="lede">A contact address is being set up. It will appear on this page.</p>'}
<h2>Found a mistake?</h2>
<p>It helps to know:</p>
<ul><li>the subject, and the chapter or topic page</li><li>what it says now</li><li>what you think it should say</li></ul>
<p>Please do not include your child’s full name or photo. Children: ask a grown-up to write for you.</p>` });

  return out;
};
