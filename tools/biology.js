/* Biology: search-friendly names and addresses for its chapters. Same shape as tools/coding.js.
   Data: biology-notes/HUB-DATA.md. noExam = no "Look ahead" level: these chapters are a first look, foundation coverage only.
   All four worlds (25 chapters) are written. When a new world is ready, add its chapters below: the addresses planned for them
   are in HUB-DATA.md. All four world names are listed because a world's number on the page is its place in this list.
   Syllabus names and codes are the subject-level ones only (Cambridge IGCSE Biology 0610, O Level Biology 5090).
   The per-chapter topic numbers in HUB-DATA.md are not printed: nobody has checked them against the syllabus. */
module.exports = {
  label: 'Biology', lab: 'Biology', labUrl: '/biology-lab/', icon: '🌱',
  codes: 'IGCSE Biology 0610 · O Level Biology 5090', olevel: '5090', igcse: '0610',
  host: 'Chinar Hill Garden, a made-up garden with an old green glasshouse',
  noExam: true,
  start: 'w1-alive',       /* the chapter a new learner begins with */
  worldStarts: true,       /* chapters open one by one inside a world, so the list marks each world's first chapter */
  align: ['Cambridge IGCSE Biology (0610)', 'Cambridge O Level Biology (5090)'],
  intro: 'A first look at living things: what counts as alive, what everything living is built from, how plants feed and drink, animal groups, life cycles, flowers, seeds and genes, how the body works, food chains, habitats, slow change over time, microbes and looking after nature. The story is complete: four worlds, twenty-five chapters.',
  fits: 'These ideas come up again in Cambridge IGCSE Biology 0610 and O Level Biology 5090. This chapter is a first look at the ideas, written for children aged 8 and up. It is foundation coverage only, not exam coverage.',
  worlds: { w1: 'The Green Glasshouse', w2: 'Wings and Seeds', w3: 'The Amazing Body', w4: 'The Web of Life' },
  /* each world is one theme here (not an official syllabus heading) */
  sections: { '1': 'Living things, cells and plants', '2': 'Animals, flowers and families', '3': 'The human body', '4': 'Food chains, habitats and the planet' },
  sectionOf: ep => ({ w1: '1', w2: '2', w3: '3', w4: '4' })[ep.world] || '1',
  chapters: {
    'w1-alive': { slug: 'signs-of-life-living-things', h: 'Is It Alive? The Seven Signs of Life' },
    'w1-keys': { slug: 'classifying-living-things-kingdoms-keys', h: 'Sorting Living Things: Kingdoms and Keys' },
    'w1-cells': { slug: 'cells-tissues-organs-microscope', h: 'Cells, Tissues and Organs' },
    'w1-leaf': { slug: 'photosynthesis-how-plants-make-food', h: 'Photosynthesis: How Plants Make Food' },
    'w1-roots': { slug: 'water-transport-in-plants-roots-xylem', h: 'How Water Travels Up a Plant' },
    'w1-squeeze': { slug: 'diffusion-and-osmosis-for-kids', h: 'Diffusion and Osmosis' },
    'w2-backbone': { slug: 'vertebrates-and-invertebrates', h: 'Vertebrates and Invertebrates: Animal Groups' },
    'w2-wings': { slug: 'animal-life-cycles-bees-frogs', h: 'Life Cycles of Bees, Butterflies and Frogs' },
    'w2-flowers': { slug: 'pollination-bees-flowers-and-fruit', h: 'Pollination: How Bees and Wind Carry Pollen' },
    'w2-sprouts': { slug: 'germination-seeds-and-cuttings', h: 'Germination: What Seeds Need to Sprout' },
    'w2-family': { slug: 'variation-and-inheritance-first-look', h: 'Variation and Genes: Same Family, Not the Same' },
    'w3-dinner': { slug: 'balanced-diet-food-groups', h: 'A Balanced Diet: Food Groups and Their Jobs' },
    'w3-tunnel': { slug: 'digestion-for-kids-enzymes', h: 'Digestion: The Long Food Tunnel' },
    'w3-pump': { slug: 'heart-and-blood-circulation', h: 'The Heart and Blood Circulation' },
    'w3-breath': { slug: 'lungs-and-breathing-gas-exchange', h: 'The Lungs: Breathing and Gas Exchange' },
    'w3-energy': { slug: 'respiration-energy-from-food', h: 'Respiration: Energy From Food' },
    'w3-messages': { slug: 'nerves-senses-and-reflexes', h: 'Nerves, Senses and Reflexes' },
    'w3-germs': { slug: 'germs-hygiene-and-vaccines', h: 'Germs, Clean Hands and Vaccines' },
    'w3-choices': { slug: 'medicines-antibiotics-and-smoking', h: 'Medicines, Antibiotics and Smoke' },
    'w4-chains': { slug: 'food-chains-and-food-webs', h: 'Food Chains and Food Webs: Who Eats Whom?' },
    'w4-habitat': { slug: 'habitats-and-adaptive-features', h: 'Habitats and Adaptive Features' },
    'w4-change': { slug: 'evolution-natural-selection-for-kids', h: 'Slow Change: Natural Selection and Fossils' },
    'w4-cycle': { slug: 'carbon-cycle-and-decomposers', h: 'The Carbon Cycle and Decomposers' },
    'w4-microbes': { slug: 'microbes-yeast-and-biotechnology', h: 'Microbes, Yeast and Biotechnology' },
    'w4-planet': { slug: 'human-impact-pollution-conservation', h: 'Pollution and Conservation: People and the Planet' }
  }
};
