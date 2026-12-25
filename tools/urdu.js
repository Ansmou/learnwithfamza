/* Urdu: search-friendly names and addresses for its chapters. Same shape as tools/money.js. Only World 1 (6 chapters) is written so far.
   Keep the secret: chapter 6 tells who writes the notes and what the truck is for. */
module.exports = {
  label: 'Urdu', lab: 'Urdu', labUrl: '/urdu-lab/', icon: '🚚',
  codes: 'O Level Second Language Urdu 3248 · IGCSE Urdu as a Second Language 0539', olevel: '3248', igcse: '0539',
  host: 'Rang Adda, a made-up truck-paint yard on a hill road',
  meet: 'O Level Second Language Urdu (3248) and IGCSE Urdu as a Second Language (0539)',
  noExam: true,
  start: 'w1-right',
  worldStarts: true,
  align: ['Cambridge O Level Second Language Urdu (3248)', 'Cambridge IGCSE Urdu as a Second Language (0539)'],
  intro: 'A first look at reading Urdu, for children who hear it at home: which side to start, dots, joined letters, the small marks, he-words and she-words, and where the doing word goes. This is the first world of the story, with six chapters.',
  fits: 'Reading signs and short notes is where the skills in O Level Second Language Urdu 3248 begin. This chapter is a first look, written for children aged 8 and up. It is foundation coverage only, not exam coverage.',
  worlds: { w1: 'The Silent Truck' },
  sections: { '1': 'Starting to read Urdu' },
  sectionOf: () => '1',
  chapters: {
    'w1-right': { slug: 'reading-urdu-right-to-left', h: 'Reading Urdu: Start on the Right' },
    'w1-dots':  { slug: 'urdu-letters-and-dots', h: 'Urdu Letters and Their Dots: Be, Pe, Te' },
    'w1-join':  { slug: 'how-urdu-letters-join', h: 'How Urdu Letters Join and Change Shape' },
    'w1-marks': { slug: 'zabar-zer-pesh', h: 'Zabar, Zer and Pesh: Short Sounds in Urdu' },
    'w1-heshe': { slug: 'mera-or-meri', h: 'Mera or Meri? He-Words and She-Words in Urdu' },
    'w1-last':  { slug: 'urdu-word-order', h: 'Urdu Word Order: The Verb Comes Last' }
  }
};
