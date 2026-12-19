/* Pakistan Studies Lab: search-friendly names and addresses for its 20 chapters (Stage 1 "First Steps").
   Same shape as the Physics and Maths entries in topics.js. noExam = no "Exam-ready" level yet: these are a first look from the
   basics, not exam coverage. The Cambridge codes come from the official 0448 and 2059 pages; Pearson 4PA1 from the Pearson page. */
module.exports = {
  label: 'Pakistan Studies', lab: 'Pakistan Studies', labUrl: '/pakistan-studies-lab/', icon: '🏮',
  codes: 'O Level Pakistan Studies 2059 · IGCSE Pakistan Studies 0448', olevel: '2059', igcse: '0448', pearson: '4PA1',
  host: 'Lantern House, a small museum in the made-up town of Qandeelpur',
  noExam: true,
  start: 'w1-bricks',   /* the chapter a new learner begins with */
  worldStarts: true,    /* chapters open one by one inside a world (as in Maths), so the list marks each world's first chapter */
  fits: 'Cambridge IGCSE Pakistan Studies 0448 and O Level 2059 cover Pakistan’s history and culture (Paper 1) and its environment (Paper 2). Pearson Edexcel International GCSE Pakistan Studies is 4PA1. This chapter is a gentle first look at the ideas, written for children aged 8 and up. It is not exam coverage.',
  worlds: { w1: 'Bricks and Gardens', w2: 'Letters on the Long Road', w3: 'Peaks, Rivers and People' },
  /* each world is one theme here (not an official syllabus heading) */
  sections: { '1': 'Long ago: the Indus cities to the Mughals', '2': 'The road to independence', '3': 'The land and its people' },
  sectionOf: ep => ({ w1: '1', w2: '2', w3: '3' })[ep.world] || '1',
  chapters: {
    'w1-bricks': { slug: 'indus-valley-planned-cities', h: 'Indus Valley Civilisation: Planned Cities' },
    'w1-seals': { slug: 'indus-seals-evidence-from-the-past', h: 'Indus Seals and How We Learn About the Past' },
    'w1-dhow': { slug: 'how-islam-reached-sindh-traders-712', h: 'How Islam Reached Sindh: Traders and 712 CE' },
    'w1-sufi': { slug: 'sufis-and-the-spread-of-islam', h: 'Sufis and the Spread of Islam in Punjab and Sindh' },
    'w1-garden': { slug: 'mughal-empire-emperors-and-gardens', h: 'The Mughal Empire: Emperors and Gardens' },
    'w1-shrink': { slug: 'decline-of-the-mughal-empire', h: 'Decline of the Mughal Empire (1707 to 1857)' },
    'w2-company': { slug: 'east-india-company-trade-to-rule', h: 'The East India Company: From Trade to Rule' },
    'w2-1857': { slug: 'events-of-1857', h: 'The Events of 1857: Different Names, Different Views' },
    'w2-aligarh': { slug: 'sir-syed-ahmad-khan-aligarh', h: 'Sir Syed Ahmad Khan and the Aligarh College' },
    'w2-league': { slug: 'congress-and-muslim-league', h: 'The Indian National Congress and the All-India Muslim League' },
    'w2-name': { slug: 'allama-iqbal-allahabad-address-1930', h: 'Allama Iqbal and the Allahabad Address (1930)' },
    'w2-lahore': { slug: 'lahore-resolution-1940', h: 'The Lahore Resolution of 1940 (Pakistan Day, 23 March)' },
    'w2-freedom': { slug: 'independence-14-august-1947', h: 'The Road to Independence: 14 August 1947' },
    'w3-where': { slug: 'location-of-pakistan', h: 'Where Is Pakistan? Location and Neighbouring Seas' },
    'w3-land': { slug: 'mountains-plateaux-deserts-of-pakistan', h: 'Mountains, Plateaux and Deserts of Pakistan' },
    'w3-river': { slug: 'indus-river-course-and-delta', h: 'The Indus River: Source, Course and Delta' },
    'w3-climate': { slug: 'climate-of-pakistan-altitude', h: 'Climate of Pakistan: Why Mountains Are Cold' },
    'w3-cities': { slug: 'provinces-and-capital-cities', h: 'Provinces and Capital Cities of Pakistan' },
    'w3-tongues': { slug: 'languages-of-pakistan', h: 'Languages of Pakistan' },
    'w3-mela': { slug: 'folklore-and-melas-of-pakistan', h: 'Folklore and Fairs (Melas) of Pakistan' }
  }
};
