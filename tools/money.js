/* Money: search-friendly names and addresses for its chapters. Same shape as tools/chemistry.js.
   noExam = no "Look ahead" level: these chapters are a first look, foundation coverage only.
   Only World 1 (6 chapters) is written so far. Keep the secret of the painted swing: chapter 6 tells what its number is and who changes it. */
module.exports = {
  label: 'Money', lab: 'Money', labUrl: '/money-lab/', icon: '🍊',
  codes: 'IGCSE Economics 0455 · O Level Economics 2281', olevel: '2281', igcse: '0455',
  host: 'Narangi Yard, a made-up orange-packing yard with Sunday stalls all winter',
  meet: 'IGCSE Economics (0455) and O Level Economics (2281)',
  noExam: true,
  start: 'w1-swap',
  worldStarts: true,
  align: ['Cambridge IGCSE Economics (0455)'],
  intro: 'A first look at money: why people use it, how to choose, what is behind a price, how to compare, how to plan, and how small amounts reach a goal. This is the first world of the story, with six chapters.',
  fits: 'These ideas come up again in Cambridge IGCSE Economics 0455. This chapter is a first look at the ideas, written for children aged 8 and up. It is foundation coverage only, not exam coverage.',
  worlds: { w1: 'The Sunday Stalls' },
  sections: { '1': 'Using, choosing and saving money' },
  sectionOf: () => '1',
  chapters: {
    'w1-swap':   { slug: 'swapping-and-money', h: 'Swapping and Money: Why We Use Coins' },
    'w1-choose': { slug: 'needs-and-wants', h: 'Needs and Wants: Making a Choice' },
    'w1-price':  { slug: 'prices-costs-and-profit', h: 'Prices, Costs and Profit' },
    'w1-bags':   { slug: 'comparing-prices-fairly', h: 'Comparing Prices: Is Bigger Better?' },
    'w1-plan':   { slug: 'making-a-money-plan', h: 'Making a Money Plan (a First Budget)' },
    'w1-save':   { slug: 'saving-for-a-goal', h: 'Saving for a Goal, Little by Little' }
  }
};
