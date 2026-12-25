/* Business: search-friendly names and addresses for its chapters. Same shape as tools/money.js. Worlds 1 and 2 (12 chapters) are written so far.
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
  intro: 'A first look at business for children aged 8 and up. World 1 is about starting something useful and running it well. World 2 is about working together: who does which job, choosing and teaching a helper, passing a message on, leading kindly and agreeing on a plan.',
  fits: 'These ideas come up again in Cambridge IGCSE Business 0264 and O Level Business 7081. This chapter is a first look at the ideas, written for children aged 8 and up. It is foundation coverage only, not exam coverage.',
  worlds: { w1: 'The Boathouse Workshop', w2: 'Working Together' },
  sections: { '1': 'Starting something useful and running it well', '2': 'Working together' },
  sectionOf: ep => ep.world === 'w2' ? '2' : '1',
  chapters: {
    'w1-useful': { slug: 'what-is-a-business-for', h: 'What Is a Business For? Goods and Services' },
    'w1-ask':    { slug: 'finding-out-what-people-need', h: 'Finding Out What People Need: A First Survey' },
    'w1-steps':  { slug: 'steps-jobs-and-bottlenecks', h: 'Steps, Jobs and Bottlenecks: Working as a Team' },
    'w1-check':  { slug: 'quality-and-fixing-mistakes', h: 'Quality: Checking and Fixing Mistakes' },
    'w1-tell':   { slug: 'honest-adverts', h: 'Honest Adverts: Telling People the Truth' },
    'w1-change': { slug: 'when-things-change', h: 'When Things Change: How a Business Adapts' },
    'w2-jobs':    { slug: 'jobs-and-roles-in-a-team', h: 'Jobs and Roles: A Name on Every Job' },
    'w2-choose':  { slug: 'choosing-the-right-person', h: 'Choosing the Right Person for a Job' },
    'w2-show':    { slug: 'training-showing-how', h: 'Training: Showing Someone How' },
    'w2-message': { slug: 'clear-messages', h: 'Clear Messages: Saying It Back' },
    'w2-listen':  { slug: 'what-a-good-leader-does', h: 'What a Good Leader Does: Listening and Saying Why' },
    'w2-plan':    { slug: 'agreeing-on-a-plan', h: 'Agreeing on a Plan and Meeting a Deadline' }
  }
};
