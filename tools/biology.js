/* Biology: search-friendly names and addresses for its chapters. Same shape as tools/coding.js.
   Data: biology-notes/HUB-DATA.md. noExam = no "Look ahead" level: these chapters are a first look, foundation coverage only.
   Only World 1 (6 chapters) is written so far. When a new world is ready, add its chapters below: the addresses planned for them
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
  intro: 'A first look at living things: what counts as alive, what everything living is built from, and how plants feed and drink. This is the first world of the story, with six chapters.',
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
    'w1-squeeze': { slug: 'diffusion-and-osmosis-for-kids', h: 'Diffusion and Osmosis' }
  }
};
