/* Business: search-friendly names and addresses for its chapters. Same shape as tools/money.js. Only World 1 (6 chapters) is written so far.
   Keep the secret of the order box: chapter 6 tells who writes the notes. */
module.exports = {
  label: 'Business', lab: 'Business', labUrl: '/business-lab/', icon: '⛵',
  codes: 'IGCSE Business 0264 · O Level Business 7081', olevel: '7081', igcse: '0264',
  host: 'the Boathouse on Firoza Lake, a made-up mountain lake with a ferry',
  meet: 'IGCSE Business (0264) and O Level Business (7081)',
  noExam: true,
  start: 'w1-useful',
  worldStarts: true,
  align: ['Cambridge IGCSE Business (0264)', 'Cambridge O Level Business (7081)'],
  intro: 'A first look at business: what a business is for, how to find out what people need, how to plan the steps and share the jobs, how to check and put things right, how to tell people honestly, and what to do when things change. This is the first world of the story, with six chapters.',
  fits: 'These ideas come up again in Cambridge IGCSE Business 0264 and O Level Business 7081. This chapter is a first look at the ideas, written for children aged 8 and up. It is foundation coverage only, not exam coverage.',
  worlds: { w1: 'The Boathouse Workshop' },
  sections: { '1': 'Starting something useful and running it well' },
  sectionOf: () => '1',
  chapters: {
    'w1-useful': { slug: 'what-is-a-business-for', h: 'What Is a Business For? Goods and Services' },
    'w1-ask':    { slug: 'finding-out-what-people-need', h: 'Finding Out What People Need: A First Survey' },
    'w1-steps':  { slug: 'steps-jobs-and-bottlenecks', h: 'Steps, Jobs and Bottlenecks: Working as a Team' },
    'w1-check':  { slug: 'quality-and-fixing-mistakes', h: 'Quality: Checking and Fixing Mistakes' },
    'w1-tell':   { slug: 'honest-adverts', h: 'Honest Adverts: Telling People the Truth' },
    'w1-change': { slug: 'when-things-change', h: 'When Things Change: How a Business Adapts' }
  }
};
