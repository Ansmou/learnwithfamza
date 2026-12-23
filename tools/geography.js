/* Geography: search-friendly names and addresses for its 23 chapters. Same shape as tools/pakistan.js.
   Data: geography-notes/HUB-DATA.md. noExam = no "Look ahead" level: these chapters are a first look, foundation coverage only.
   The app is not published yet, and nothing here says the children have tried it.
   Syllabus names and codes are the subject-level ones only (Cambridge IGCSE Geography 0460, O Level Geography 2217, and Paper 2 of
   Pakistan Studies 0448 / 2059). The per-chapter syllabus numbers in HUB-DATA.md are not printed: nobody has checked them. */
module.exports = {
  label: 'Geography', lab: 'Geography', labUrl: '/geography-lab/', icon: '🧭',
  codes: 'IGCSE Geography 0460 · O Level Geography 2217', olevel: '2217', igcse: '0460',
  host: 'Nuqta Junction, a made-up railway junction that is now a survey office and weather station',
  noExam: true,
  start: 'g1-above',    /* the chapter a new learner begins with */
  worldStarts: true,    /* chapters open one by one inside a world, so the list marks each world's first chapter */
  align: ['Cambridge IGCSE Geography (0460)', 'Cambridge O Level Geography (2217)', 'Cambridge IGCSE Pakistan Studies (0448), Paper 2: the environment of Pakistan'],
  intro: 'A first look at maps, weather, people and the whole planet, with many examples from Pakistan.',
  fits: 'These ideas come up again in Cambridge IGCSE Geography 0460 and O Level Geography 2217, and in Paper 2 (the environment of Pakistan) of IGCSE Pakistan Studies 0448 and O Level 2059. This chapter is a first look at the ideas, written for children aged 8 and up. It is foundation coverage only, not exam coverage.',
  worlds: { g1: 'Maps', g2: 'Weather and Water', g3: 'People and Resources', g4: 'Our Whole Planet' },
  /* each world is one theme here (not an official syllabus heading) */
  sections: { '1': 'Map skills', '2': 'Weather, climate and water', '3': 'People, resources and work', '4': 'The whole planet' },
  sectionOf: ep => ({ g1: '1', g2: '2', g3: '3', g4: '4' })[ep.world] || '1',
  chapters: {
    'g1-above': { slug: 'map-symbols-and-keys', h: 'Maps, Symbols and Keys' },
    'g1-compass': { slug: 'compass-points', h: 'The Eight Compass Points' },
    'g1-scale': { slug: 'map-scale-and-distance', h: 'Map Scale and Distance' },
    'g1-grid': { slug: 'grid-references', h: 'Four-Figure Grid References' },
    'g1-latlong': { slug: 'latitude-and-longitude', h: 'Latitude, Longitude and the Equator' },
    'g1-contour': { slug: 'contour-lines', h: 'Contour Lines and Heights on a Map' },
    'g2-weather': { slug: 'weather-and-climate', h: 'Weather and Climate: What Is the Difference?' },
    'g2-cycle': { slug: 'water-cycle', h: 'The Water Cycle' },
    'g2-monsoon': { slug: 'monsoon', h: 'The Monsoon: the Wind That Turns Around' },
    'g2-graph': { slug: 'climate-graphs', h: 'How to Read a Climate Graph' },
    'g2-flood': { slug: 'floods-and-droughts', h: 'Floods and Droughts' },
    'g2-canals': { slug: 'dams-barrages-and-canals', h: 'Dams, Barrages and Canals' },
    'g3-forest': { slug: 'forests-and-deforestation', h: 'Forests and Deforestation' },
    'g3-rocks': { slug: 'rocks-and-minerals', h: 'Rocks and Minerals' },
    'g3-density': { slug: 'population-density', h: 'Population Density: Crowded and Empty Places' },
    'g3-towns': { slug: 'push-and-pull-factors', h: 'Why Towns Grow: Push and Pull Factors' },
    'g3-jobs': { slug: 'jobs-and-farming', h: 'Jobs and Farming: Primary, Secondary, Tertiary' },
    'g4-continents': { slug: 'continents-and-oceans', h: 'The Seven Continents and Five Oceans' },
    'g4-plates': { slug: 'plates-earthquakes-volcanoes', h: 'Tectonic Plates, Earthquakes and Volcanoes' },
    'g4-shape': { slug: 'rivers-and-coasts', h: 'How Rivers and Coasts Shape the Land' },
    'g4-biomes': { slug: 'rainforest-and-antarctica', h: 'Rainforests and Antarctica: Life That Fits Its Place' },
    'g4-warming': { slug: 'climate-change', h: 'Climate Change and the Greenhouse Effect' },
    'g4-energy': { slug: 'renewable-energy', h: 'Renewable and Non-Renewable Energy' }
  }
};
