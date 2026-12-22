/* Coding: search-friendly names and addresses for its 24 chapters. Same shape as tools/pakistan.js.
   Data: coding-notes/HUB-DATA.md. noExam = no "Look ahead" level: these chapters are a first look, foundation coverage only.
   The app is not published yet, and nothing here says the children have tried it.
   Syllabus names and codes are the subject-level ones only (Cambridge IGCSE Computer Science 0478, O Level Computer Science 2210).
   The per-chapter topic numbers in HUB-DATA.md are not printed: nobody has checked them against the syllabus. */
module.exports = {
  label: 'Coding', lab: 'Coding', labUrl: '/coding-lab/', icon: '🤖',
  codes: 'IGCSE Computer Science 0478 · O Level Computer Science 2210', olevel: '2210', igcse: '0478',
  host: 'a workshop on Gearwick Lane, with a robot called Bolt',
  noExam: true,
  start: 'cs-algorithm',   /* the chapter a new learner begins with */
  worldStarts: true,       /* chapters open one by one inside a world, so the list marks each world's first chapter */
  /* where the ideas come up later: the exam subject is called Computer Science, not Coding */
  meet: 'IGCSE Computer Science (0478) and O Level Computer Science (2210)',
  align: ['Cambridge IGCSE Computer Science (0478)', 'Cambridge O Level Computer Science (2210)'],
  intro: 'A first look at how computers follow steps, repeat, decide and store data, and how to stay safe online.',
  fits: 'These ideas come up again in Cambridge IGCSE Computer Science 0478 and O Level Computer Science 2210. This chapter is a first look at the ideas, written for children aged 8 and up. It is foundation coverage only, not exam coverage.',
  worlds: { steps: 'Bolt Wakes Up', loops: 'The Clockwork Garden', data: 'The Library of Boxes', machine: 'Inside the Machine', safe: 'The Tea Café' },
  /* each world is one theme here (not an official syllabus heading) */
  sections: { '1': 'Algorithms: clear steps in order', '2': 'Loops, decisions and logic', '3': 'Variables, lists, searching and sorting', '4': 'Inside the computer', '5': 'Staying safe online' },
  sectionOf: ep => ({ steps: '1', loops: '2', data: '3', machine: '4', safe: '5' })[ep.world] || '1',
  chapters: {
    'cs-algorithm': { slug: 'what-is-an-algorithm', h: 'What Is an Algorithm? Jam Sandwich Steps' },
    'cs-sequence': { slug: 'sequence-robot-commands', h: 'Sequence: Giving a Robot Step-by-Step Commands' },
    'cs-debug': { slug: 'debugging-for-kids', h: 'Debugging: Find and Fix the Bug' },
    'cs-decompose': { slug: 'decomposition', h: 'Decomposition: Break a Big Job into Small Ones' },
    'cs-inout': { slug: 'input-process-output', h: 'Input, Process, Output' },
    'cs-loops': { slug: 'repeat-loops', h: 'Loops: Repeat Without Saying It Twice' },
    'cs-patterns': { slug: 'nested-loops-patterns', h: 'Patterns and Loops Inside Loops' },
    'cs-decisions': { slug: 'if-else-selection', h: 'IF and ELSE: Programs That Decide' },
    'cs-logic': { slug: 'and-or-not-logic', h: 'AND, OR, NOT and Truth Tables' },
    'cs-flowcharts': { slug: 'flowcharts', h: 'Flowcharts: Follow the Arrows' },
    'cs-while': { slug: 'while-loops', h: 'WHILE and REPEAT UNTIL Loops' },
    'cs-variables': { slug: 'variables', h: 'Variables: Boxes with Names' },
    'cs-lists': { slug: 'lists-arrays', h: 'Lists and Arrays' },
    'cs-search': { slug: 'linear-search', h: 'Linear Search: Look One by One' },
    'cs-sort': { slug: 'bubble-sort', h: 'Bubble Sort: Swap the Neighbours' },
    'cs-trace': { slug: 'trace-tables', h: 'Trace Tables and Test Data' },
    'cs-binary': { slug: 'binary-numbers', h: 'Binary Numbers: Lights On, Lights Off' },
    'cs-pixels': { slug: 'pixels-images', h: 'Pixels: Pictures Made of Numbers' },
    'cs-cipher': { slug: 'caesar-cipher', h: 'Secret Codes: the Caesar Shift' },
    'cs-cpu': { slug: 'what-is-a-cpu', h: 'The CPU: Fetch, Decode, Execute' },
    'cs-packets': { slug: 'data-packets-internet', h: 'Packets: How Messages Travel the Internet' },
    'safe-passwords': { slug: 'strong-passwords', h: 'Strong Passwords and Keeping Them Secret' },
    'safe-tricks': { slug: 'spotting-phishing', h: 'Real or Trick? Spotting Phishing' },
    'safe-footprint': { slug: 'digital-footprint', h: 'What Stays Online: Your Digital Footprint' }
  }
};
