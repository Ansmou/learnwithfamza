/* English: search-friendly names and addresses for its 23 chapters. Same shape as tools/pakistan.js.
   Data: english-notes/HUB-DATA.md. noExam = no "Look ahead" level: these chapters are foundation practice, not exam coverage.
   The app is not published yet, and nothing here says the children have tried it.
   Syllabus names and codes are the subject-level ones only (Cambridge O Level English Language 1123, IGCSE First Language English 0500,
   IGCSE English as a Second Language 0510). The assessment-objective codes in HUB-DATA.md are not printed: nobody has checked them. */
module.exports = {
  label: 'English', lab: 'English', labUrl: '/english-lab/', icon: '📮',
  codes: 'O Level English Language 1123 · IGCSE First Language English 0500', olevel: '1123', igcse: '0500',
  host: 'the post office in Lafzabad, a made-up hill town',
  noExam: true,
  start: 'w1-nouns',    /* the chapter a new learner begins with */
  worldStarts: true,    /* chapters open one by one inside a world, so the list marks each world's first chapter */
  pairs: true,          /* each idea's "home" line is a task for the child (Pen Time, Say Time) and its "dinner" line tells the grown-up what to listen for: shown together */
  /* where the ideas come up later: used in the small print and in the page's search data */
  meet: 'O Level English Language (1123) and IGCSE First Language English (0500)',
  align: ['Cambridge O Level English Language (1123)', 'Cambridge IGCSE First Language English (0500)', 'Cambridge IGCSE English as a Second Language (0510)'],
  intro: 'Foundation skills in reading, writing and speaking. Writing and speaking are practised away from the screen, with a grown-up.',
  fits: 'These skills come up again in Cambridge O Level English Language 1123, IGCSE First Language English 0500 and IGCSE English as a Second Language 0510. This chapter is foundation practice, written for children aged 8 and up. It is not exam coverage. The story marks spotting, choosing and ordering. Writing and speaking are done on paper and out loud, with a grown-up.',
  worlds: { w1: 'The Market of Signs', w2: 'Radio Lafzabad', w3: 'The Hill Post', w4: 'The Fair Paper' },
  /* each world is one theme here (not an official syllabus heading) */
  sections: { '1': 'Words and sentences', '2': 'Punctuation, joining words and speaking', '3': 'Reading: facts, clues and word choice', '4': 'Writing: paragraphs, stories and checking' },
  sectionOf: ep => ({ w1: '1', w2: '2', w3: '3', w4: '4' })[ep.world] || '1',
  chapters: {
    'w1-nouns': { slug: 'nouns-and-verbs', h: 'Nouns and Verbs: Naming Words and Doing Words' },
    'w1-adjs': { slug: 'adjectives-describing-words', h: 'Adjectives: Describing Words' },
    'w1-sentence': { slug: 'what-is-a-sentence', h: 'What Makes a Full Sentence?' },
    'w1-caps': { slug: 'capital-letters-for-names', h: 'Capital Letters for Names, Places and Days' },
    'w1-spell': { slug: 'homophones-sound-alike-words', h: 'Homophones: Sound-Alike Words Like There and Their' },
    'w1-past': { slug: 'past-tense-verbs', h: 'Past Tense: -ed Verbs and Verbs That Change' },
    'w2-ends': { slug: 'end-punctuation-marks', h: 'Full Stops, Question Marks and Exclamation Marks' },
    'w2-commas': { slug: 'commas-in-a-list', h: 'Using Commas in a List' },
    'w2-join': { slug: 'joining-words-conjunctions', h: 'Joining Words: And, But, So, Because' },
    'w2-speech': { slug: 'speech-marks', h: 'How to Use Speech Marks' },
    'w2-speak': { slug: 'speaking-clearly', h: 'Speaking Clearly and Taking Turns' },
    'w3-find': { slug: 'finding-facts-in-a-text', h: 'Finding Facts Fast in a Text' },
    'w3-clues': { slug: 'reading-between-the-lines', h: 'Reading Between the Lines: Using Clues' },
    'w3-factop': { slug: 'fact-or-opinion', h: 'Fact or Opinion? How to Tell' },
    'w3-shades': { slug: 'synonyms-word-strength', h: 'Synonyms: Strong Words and Soft Words' },
    'w3-effect': { slug: 'writers-effects-similes', h: 'How Writers Make You Feel: Similes and Word Choice' },
    'w3-main': { slug: 'main-idea-topic-sentence', h: 'Finding the Main Idea and the Topic Sentence' },
    'w4-para': { slug: 'what-is-a-paragraph', h: 'What Is a Paragraph? One Topic Each' },
    'w4-story': { slug: 'story-beginning-middle-end', h: 'Story Structure: Beginning, Middle and End' },
    'w4-senses': { slug: 'descriptive-writing-senses', h: 'Descriptive Writing with the Five Senses' },
    'w4-formal': { slug: 'formal-and-informal-writing', h: 'Formal and Informal Writing' },
    'w4-persuade': { slug: 'persuasive-writing', h: 'Persuasive Writing: Reasons and Facts' },
    'w4-edit': { slug: 'proofreading-checklist', h: 'Proofreading Your Own Writing' }
  }
};
