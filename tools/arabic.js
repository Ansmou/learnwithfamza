/* Arabic: search-friendly names and addresses for its chapters. Same shape as tools/money.js. Only World 1 (6 chapters) is written so far.
   Keep the secret: chapter 6 tells who the caller is. */
module.exports = {
  label: 'Arabic', lab: 'Arabic', labUrl: '/arabic-lab/', icon: '🦊',
  codes: 'IGCSE Arabic as a Foreign Language 0544', olevel: '', igcse: '0544',
  host: 'Moon House, a made-up guest house beside a garden of date palms',
  meet: 'IGCSE Arabic as a Foreign Language (0544)',
  noExam: true,
  start: 'w1-hello',
  worldStarts: true,
  align: ['Cambridge IGCSE Arabic as a Foreign Language (0544)'],
  intro: 'A first look at everyday Arabic for complete beginners: greetings and their answers, letters that change shape, long and short sounds, light and heavy sounds, the word for “the”, and families of words. This is the first world of the story, with six chapters.',
  fits: 'Greetings, letters, sounds and words for home and food come up again in Cambridge IGCSE Arabic as a Foreign Language 0544. This chapter is a first look, written for children aged 8 and up. It is foundation coverage only, not exam coverage.',
  worlds: { w1: 'Moon House' },
  sections: { '1': 'First words, letters and sounds' },
  sectionOf: () => '1',
  chapters: {
    'w1-hello':   { slug: 'arabic-greetings', h: 'Arabic Greetings: Good Morning and Its Answer' },
    'w1-letters': { slug: 'arabic-letter-shapes', h: 'Arabic Letters: One Letter, Four Shapes' },
    'w1-long':    { slug: 'long-and-short-vowels', h: 'Long and Short Vowels in Arabic' },
    'w1-twins':   { slug: 'light-and-heavy-sounds', h: 'Light and Heavy Sounds: Figs or Mud?' },
    'w1-the':     { slug: 'sun-and-moon-letters', h: 'Sun and Moon Letters: How to Say “the”' },
    'w1-root':    { slug: 'three-letter-word-families', h: 'Arabic Word Families: Three Letters' }
  }
};
