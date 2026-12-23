/* Chemistry: search-friendly names and addresses for its chapters. Same shape as tools/biology.js.
   noExam = no "Look ahead" level: these chapters are a first look, foundation coverage only.
   Only World 1 (6 chapters) is written so far. When a new world is ready, add its chapters below (plan: chemistry-notes/PLAN.md).
   All six world names are listed because a world's number on the page is its place in this list.
   Syllabus names and codes are the subject-level ones only (Cambridge IGCSE Chemistry 0620, O Level Chemistry 5070).
   The per-chapter topic numbers in PLAN.md are not printed: nobody has checked them against the syllabus.
   Do not say here what the vanished bird was made of: the story gives that away in chapter 5. */
module.exports = {
  label: 'Chemistry', lab: 'Chemistry', labUrl: '/chemistry-lab/', icon: '🧪',
  codes: 'IGCSE Chemistry 0620 · O Level Chemistry 5070', olevel: '5070', igcse: '0620',
  host: 'the Sherbet House in Colour Lane, a made-up lane in an old walled city',
  noExam: true,
  start: 'w1-stuff',       /* the chapter a new learner begins with */
  worldStarts: true,       /* chapters open one by one inside a world, so the list marks each world's first chapter */
  align: ['Cambridge IGCSE Chemistry (0620)', 'Cambridge O Level Chemistry (5070)'],
  intro: 'A first look at what things are made of, how materials behave, and how stuff melts, freezes and dries. This is the first world of the story, with six chapters.',
  fits: 'These ideas come up again in Cambridge IGCSE Chemistry 0620 and O Level Chemistry 5070. This chapter is a first look at the ideas, written for children aged 8 and up. It is foundation coverage only, not exam coverage.',
  worlds: { w1: 'What Things Are', w2: 'Mix and Unmix', w3: 'Changes', w4: 'Sour and Soapy', w5: 'The Element Map', w6: 'The Spring Fair' },
  /* each world is one theme here (not an official syllabus heading) */
  sections: { '1': 'Materials, solids, liquids and gases', '2': 'Mixtures and separating', '3': 'Chemical changes', '4': 'Acids and alkalis', '5': 'Atoms and elements', '6': 'Chemistry at work' },
  sectionOf: ep => ({ w1: '1', w2: '2', w3: '3', w4: '4', w5: '5', w6: '6' })[ep.world] || '1',
  chapters: {
    'w1-stuff': { slug: 'objects-and-materials', h: 'Objects and Materials: What Is It Made Of?' },
    'w1-props': { slug: 'properties-of-materials', h: 'Properties of Materials: Test, Then Choose' },
    'w1-states': { slug: 'solids-liquids-and-gases', h: 'Solids, Liquids and Gases' },
    'w1-gas': { slug: 'air-takes-up-space-gases', h: 'Air Takes Up Space: How Gases Behave' },
    'w1-melt': { slug: 'melting-freezing-and-melting-points', h: 'Melting, Freezing and Melting Points' },
    'w1-vapour': { slug: 'evaporation-and-condensation', h: 'Evaporation and Condensation' }
  }
};
