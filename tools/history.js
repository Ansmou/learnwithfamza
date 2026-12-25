/* World History: search-friendly names and addresses for its chapters. Same shape as tools/money.js. Worlds 1 and 2 (12 chapters) are written so far. Second secret: never say that many travellers wrote the old book.
   Keep the secret of the box in the wall: the story tells in chapters 5 and 6 who hid it. Claim no match with any exam topic: only the skills match. */
module.exports = {
  label: 'World History', lab: 'World History', labUrl: '/history-lab/', icon: '🏺',
  codes: 'IGCSE History 0470 · O Level History 2147', olevel: '2147', igcse: '0470',
  host: 'Kahani Sarai, a made-up old travellers’ inn that a small crew is mending',
  meet: 'IGCSE History (0470) and O Level History (2147)',
  noExam: true,
  start: 'w1-clues',
  worldStarts: true,
  align: ['Cambridge IGCSE History (0470)', 'Cambridge O Level History (2147)'],
  intro: 'A first look at how we know about the past: clues and guesses, putting time in order, the first cities, how writing began, early trade, and what to do when two people remember a day differently. The second world follows ideas on the road: paper, zero and our digits, maps, clocks, medicine and arches. Two worlds, twelve chapters.',
  fits: 'Cambridge IGCSE History 0470 and O Level History 2147 are about the last two centuries. This chapter does not cover their topics. It practises skills they use: working with sources, order, and cause and consequence. It is a first look for children aged 8 and up, not exam coverage.',
  worlds: { w1: 'The Old Inn', w2: 'Roads and Ideas' },
  sections: { '1': 'How we know about the past', '2': 'How ideas travelled' },
  sectionOf: ep => ({ w1: '1', w2: '2' })[ep.world] || '1',
  chapters: {
    'w1-clues': { slug: 'evidence-and-clues', h: 'Evidence: How Do We Know About the Past?' },
    'w1-time':  { slug: 'timelines-bce-and-ce', h: 'Timelines, BCE and CE' },
    'w1-city':  { slug: 'farming-and-first-cities', h: 'From Farming to the First Cities' },
    'w1-sign':  { slug: 'how-writing-began', h: 'How Writing Began: Clay Tablets and Cuneiform' },
    'w1-trade': { slug: 'ancient-trade', h: 'Ancient Trade: The Journey of a Blue Stone' },
    'w1-two':   { slug: 'when-accounts-differ', h: 'When Two Accounts Differ: Checking Sources' },
    'w2-paper': { slug: 'history-of-paper', h: 'The History of Paper: From China to Europe' },
    'w2-zero':  { slug: 'history-of-zero-and-our-numbers', h: 'Where Our Numbers and Zero Come From' },
    'w2-map':   { slug: 'history-of-maps', h: 'Old Maps: Why South Was Once at the Top' },
    'w2-clock': { slug: 'history-of-clocks', h: 'Shadow Clocks, Water Clocks and an Elephant' },
    'w2-heal':  { slug: 'history-of-medicine', h: 'How Doctors Learnt to Test What Works' },
    'w2-arch':  { slug: 'history-of-arches', h: 'Arches: Who Invented Them?' }
  }
};
