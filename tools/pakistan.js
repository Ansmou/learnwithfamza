/* Pakistan Studies Lab: search-friendly names and addresses for its 30 chapters (Stage 1 "First Steps", Worlds 1 to 3, and World 4 of Stage 2).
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
  worlds: { w1: 'Bricks and Gardens', w2: 'Letters on the Long Road', w3: 'Peaks, Rivers and People', w4: 'The Long Table', w11: 'The Quiet Room' },
  /* each world is one theme here (not an official syllabus heading) */
  sections: { '1': 'Long ago: the Indus cities to the Mughals', '2': 'The road to independence', '3': 'The land and its people', '4': 'The road to independence in more depth (ages 10 to 12)', '5': 'Partition: a quiet, sad story (ages 10 to 12)' },
  sectionOf: ep => ({ w1: '1', w2: '2', w3: '3', w4: '4', w11: '5' })[ep.world] || '1',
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
    'w3-mela': { slug: 'folklore-and-melas-of-pakistan', h: 'Folklore and Fairs (Melas) of Pakistan' },
    'w4-reformers': { slug: 'early-reformers-shah-waliullah', h: 'Early Reformers: Shah Waliullah and Others' },
    'w4-causes': { slug: 'causes-of-the-events-of-1857', h: 'Causes of the Events of 1857' },
    'w4-ballot': { slug: 'morley-minto-reforms-1909-separate-electorates', h: 'Morley-Minto Reforms 1909: Separate Electorates' },
    'w4-lucknow': { slug: 'lucknow-pact-1916', h: 'The Lucknow Pact of 1916' },
    'w4-khilafat': { slug: 'khilafat-movement-1919-1924', h: 'The Khilafat Movement (1919 to 1924)' },
    'w4-papers': { slug: 'nehru-report-and-fourteen-points', h: 'The Nehru Report and Jinnah’s Fourteen Points' },
    'w4-london': { slug: 'round-table-conferences-1930-1932', h: 'The Round Table Conferences (1930 to 1932)' },
    'w4-views': { slug: 'congress-rule-1937-1939-day-of-deliverance', h: 'Congress Rule 1937 to 1939 and the Day of Deliverance' },
    'w4-talks': { slug: 'cripps-mission-to-cabinet-mission', h: 'Cripps Mission to Cabinet Mission (1942 to 1946)' },
    'w11-carried': { slug: 'partition-1947-refugees-and-helpers', h: 'Partition in 1947: What Families Lost and Who Helped', note: 'This is a quiet story, and parts of it are sad. It is for ages 10 and up, and best read with a grown-up.' }
  }
};
