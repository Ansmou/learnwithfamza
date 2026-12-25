/* Maths Lab world 4 (The Summer Fair): data for the hub's topic pages. */
module.exports = {
  chapters: {
    'fair-tally': { slug: 'tally-charts-bar-charts-and-pictograms', h: 'Tally Charts, Bar Charts and Pictograms',
      board: { cam: ['Covers C9.1: classifying and tabulating data, including tally tables', 'Covers C9.4: drawing and reading bar charts and pictograms', 'Covers C9.2.1: reading and interpreting charts'],
        ol: 'Statistics', edx: 'Graphical representation of data',
        ks: 'England KS1 and KS2 Years 2 to 4: tally charts, pictograms and block diagrams in Year 2, bar charts and tables in Year 3, and sum and difference problems from bar charts in Year 4.' } },
    'fair-venn': { slug: 'venn-diagrams-two-sets', h: 'Venn Diagrams: Sorting into Two Overlapping Groups',
      board: { cam: ['Builds toward C1.2: Venn diagrams with two sets, described in words'],
        ol: 'Sets', edx: 'Set language and notation',
        ks: 'England KS3: Venn diagrams are named in the KS3 probability work, and the KS2 curriculum does not mention them.' } },
    'fair-likely': { slug: 'probability-scale-impossible-to-certain', h: 'Probability: Chance Words and the 0 to 1 Scale',
      board: { cam: ['Covers C8.1.1: the probability scale from 0 to 1'],
        ol: 'Probability', edx: 'Probability',
        ks: 'England KS2 has no probability (it starts in KS3), so this topic is a first step into the language of chance and the 0 to 1 scale.' } },
    'fair-prob': { slug: 'probability-of-a-single-event', h: 'Probability of One Event and the Chance of “Not”',
      board: { cam: ['Covers C8.1.2: the probability of a single event', 'Covers the 0580 Core rule for an event not happening: P(not A) = 1 − P(A)'],
        ol: 'Probability', edx: 'Probability',
        ks: 'England KS3: the probability of a single event is first taught in Key Stage 3, because KS2 has no probability.' } },
    'fair-averages': { slug: 'mean-median-mode-and-range', h: 'Averages: Mean, Median, Mode and Range',
      board: { cam: ['Covers C9.3: mean, median, mode and range for individual data', 'Builds toward the 0580 Core work on comparing two sets of data using an average and the range'],
        ol: 'Statistics', edx: 'Statistical measures',
        ks: 'England KS2 Year 6: calculate and interpret the mean as an average; the mode, median and range are taught in KS3.' } },
    'fair-dice': { slug: 'relative-frequency-expected-frequency-and-bias', h: 'Relative Frequency, Expected Frequency and Bias',
      board: { cam: ['Covers C8.2: relative frequency as an estimate of probability, and expected frequencies', 'Covers C9.2.3: the restrictions on conclusions, such as having too few trials'],
        ol: 'Probability', edx: 'Probability',
        ks: 'England KS3: experimental probability and relative frequency are taught in Key Stage 3, because KS2 has no probability.' } }
  },

  exam: {
    'fair-tally': {
      need: ['Make a tally chart from a list of data, drawing marks in gates of five, and turn it into a frequency table by counting each row.',
        'Read a bar chart carefully: check the scale on the up axis (it may go up in 2s, 5s or 10s) and read a bar that ends between two lines.',
        'Use the key of a pictogram to find how many each row shows.',
        'NEW: A pictogram can use part symbols: if one symbol is 4 people, half a symbol is 2 people.',
        'NEW: Draw a bar chart from a frequency table: equal-width bars with gaps between them, a sensible scale, labels on both axes and a title.',
        'NEW: Answer “how many more” (a difference) as well as “how many in all” (a total), and name the most popular and least popular groups.'],
      f: [],
      ex: { q: 'Cars passing a school are tallied: red 2 gates and 2 sticks, blue 1 gate and 4 sticks, white 3 gates. A pictogram uses one symbol for 3 cars. How many symbols show the white cars, and how many more white cars than blue cars were there?',
        steps: ['A gate is 5. Blue: 5 + 4 = 9 cars. White: 3 × 5 = 15 cars. (Red: 5 + 5 + 2 = 12 cars.)', 'White symbols: 15 ÷ 3 = 5.', 'How many more: 15 − 9 = 6.'],
        a: '5 symbols; 6 more white cars than blue cars' }
    },
    'fair-venn': {
      need: ['Fill in a Venn diagram of two overlapping circles inside a rectangle: every item goes in exactly one region (first set only, both, second set only, or neither).',
        'A whole set is its “only” part plus the overlap, and everyone in the rectangle is in exactly one of the four regions.',
        'NEW: Fill in a Venn diagram from totals: start with the number in the overlap, then take it away from each whole set to get the “only” parts.',
        'NEW: Find the number in neither region: total in the rectangle minus everyone inside the circles.',
        'NEW: Understand the phrases “at least one” (anywhere inside the circles) and “exactly one” (the two “only” parts, not the overlap).'],
      f: [],
      ex: { q: 'In a class of 30 students, 18 have a bike, 12 have a scooter and 5 have both. How many students have neither?',
        steps: ['Start with the overlap: 5 have both.', 'Bike only = 18 − 5 = 13. Scooter only = 12 − 5 = 7.', 'Inside the circles: 13 + 5 + 7 = 25.', 'Neither = 30 − 25 = 5.'],
        a: '5 students have neither' }
    },
    'fair-likely': {
      need: ['Use the words impossible, unlikely, even chance, likely and certain, and place events on a probability scale from 0 to 1.',
        'A probability is never less than 0 or more than 1: 0 means impossible and 1 means certain.',
        'NEW: Write a probability as a fraction, a decimal or a percentage: an even chance is 1/2, 0.5 or 50%.',
        'NEW: Decide where a value belongs on the scale: 0.1 is unlikely, 0.5 is an even chance, 0.9 is likely.',
        'Explain that earlier results do not change the chance of the next one: a coin has no memory.'],
      f: [],
      ex: { q: 'The probability of an event is 0.9. Write 0.9 as a fraction and as a percentage, and describe how likely the event is.',
        steps: ['0.9 = 9/10.', '0.9 × 100 = 90%.', '0.9 is more than 0.5 and close to 1, so the event is likely (but not certain).'],
        a: '9/10 or 90%; likely' }
    },
    'fair-prob': {
      need: ['Probability of an event = the number of ways it can happen ÷ the total number of equally likely outcomes.',
        'The probability that an event does not happen is 1 minus the probability that it does.',
        'NEW: Give a probability as a fraction in its simplest form, a decimal or a percentage: 4/10 = 2/5 = 0.4 = 40%.',
        'NEW: The probabilities of all the possible outcomes add up to 1, so a missing probability is 1 minus the others.',
        'NEW: Use everyday sets of equally likely outcomes: a six-sided dice (1 to 6), a bag of counters or a spinner with equal sections.',
        'Say when the rule does not work: it needs the outcomes to be equally likely.'],
      f: [['Probability of an event', 'number of ways the event can happen ÷ total number of equally likely outcomes', 'P(A) = favourable outcomes ÷ all outcomes', 'no unit (a number from 0 to 1)'],
        ['Probability of “not A”', '1 minus the probability of A', 'P(not A) = 1 − P(A)', 'no unit (a number from 0 to 1)']],
      ex: { q: 'A bag holds 3 red, 5 blue and 2 green counters. One counter is taken without looking. Find the probability that it is green, and the probability that it is not green.',
        steps: ['Total counters: 3 + 5 + 2 = 10.', 'P(green) = 2/10 = 1/5.', 'P(not green) = 1 − 1/5 = 4/5 (check: 3 + 5 = 8 counters, and 8/10 = 4/5).'],
        a: 'P(green) = 1/5 and P(not green) = 4/5' }
    },
    'fair-averages': {
      need: ['Find the mode (the most common value), the median (the middle value once the data is in order), the mean (total ÷ number of values) and the range (largest − smallest).',
        'NEW: With an even number of values, the median is halfway between the two middle values, found after putting the data in order.',
        'NEW: Work backwards from a mean: total = mean × number of values, then take away the known values to find a missing one.',
        'NEW: A set of data can have two modes, or no mode if every value appears once; the mode is the only average that can describe non-numbers such as a favourite colour.',
        'NEW: Choose a suitable average: the mean uses every value but is pulled by one very large or very small value, while the median is less affected by it.',
        'NEW: Compare two sets of data with an average and the range: a smaller range means the values are more consistent.'],
      f: [['Mean', 'total of all the values ÷ number of values', 'mean = total ÷ n', 'the same unit as the data'],
        ['Total from a mean', 'mean × number of values', 'total = mean × n', 'the same unit as the data'],
        ['Range', 'largest value − smallest value', 'range = largest − smallest', 'the same unit as the data']],
      ex: { q: 'The marks of six students are 9, 5, 11, 4, 8 and 5. Find the median and the mean.',
        steps: ['In order: 4, 5, 5, 8, 9, 11.', 'Six values, so the median is halfway between the 3rd and 4th: (5 + 8) ÷ 2 = 6.5.', 'Total = 9 + 5 + 11 + 4 + 8 + 5 = 42.', 'Mean = 42 ÷ 6 = 7.'],
        a: 'median 6.5, mean 7' }
    },
    'fair-dice': {
      need: ['Expected frequency = probability × number of trials: a fair dice thrown 120 times is expected to show each number about 20 times.',
        'NEW: Relative frequency = the number of times a result happened ÷ the total number of trials; the more trials, the better it estimates the probability.',
        'NEW: Use a relative frequency to predict: if a spinner gave red 70 times in 200 spins, estimate P(red) = 70/200 = 0.35, then expect 0.35 × 500 = 175 reds in 500 spins.',
        'Expected frequencies are only estimates: real counts vary around them and cannot predict the next single trial.',
        'A fair dice has equal chances; bias means the outcomes are not equally likely, which only shows up over many trials.',
        'Explain why a conclusion is limited: too few trials, so a result such as “no sixes in 5 throws” proves nothing.'],
      f: [['Relative frequency', 'number of times the result happened ÷ total number of trials', 'relative frequency = frequency ÷ number of trials', 'no unit (a number from 0 to 1)'],
        ['Expected frequency', 'probability × number of trials', 'expected number = P × n', 'a number of times']],
      ex: { q: 'A spinner is spun 200 times and lands on red 70 times. Estimate the probability of red, then work out how many reds to expect in 500 spins.',
        steps: ['Relative frequency of red = 70 ÷ 200 = 0.35.', 'This estimates P(red) = 0.35.', 'Expected reds in 500 spins = 0.35 × 500 = 175.'],
        a: '0.35; about 175 reds' }
    }
  },

  practice: {
    'fair-tally': [
      { t: 'Write down the number shown by a tally with 3 complete gates of five and 4 extra single strokes.', m: 1, ms: ['19'] },
      { t: 'In a pictogram, one symbol stands for 4 books. The row for Monday has 5 whole symbols and half a symbol. Work out the number of books it shows.', m: 2,
        ms: ['5 × 4 = 20 and half a symbol = 2 (or 5.5 × 4)', '22 books'] },
      { t: 'Students vote for their favourite sport using a tally: football 3 gates and 2 sticks, netball 2 gates and 4 sticks, swimming 1 gate and 3 sticks. Work out how many more students voted for football than for netball, and the total number of votes.', m: 3,
        ms: ['football 17 and netball 14 (swimming 8)', '17 − 14 = 3 more students', 'total 17 + 14 + 8 = 39 votes'] }
    ],
    'fair-venn': [
      { t: 'State where, on a Venn chart of two overlapping circles drawn inside a rectangle, you write the number of people who like neither of the two things.', m: 1,
        ms: ['outside both circles but inside the rectangle'] },
      { t: 'In a class of 28 students, 12 study French only, 9 study Spanish only and 4 study both. Work out how many study neither language.', m: 2,
        ms: ['12 + 9 + 4 = 25 students study at least one language', '28 − 25 = 3'] },
      { t: 'Of 40 customers in a shop, 22 buy bread, 17 buy milk and 9 buy both. Work out how many buy bread but not milk, and how many buy neither.', m: 3,
        ms: ['bread but not milk: 22 − 9 = 13', ['neither: 40 − (22 + 17 − 9) = 40 − 30 = 10 (inside the circles is 13 + 9 + 8 = 30)', 2]] }
    ],
    'fair-likely': [
      { t: 'State the word that describes the chance of picking a red ball from a bag that holds only green balls.', m: 1, ms: ['impossible'] },
      { t: 'A fair spinner has 8 equal sections: 5 green, 2 red and 1 yellow. State which colour it is most likely to land on, and choose a word from impossible, unlikely, even chance, likely or certain to describe the chance of landing on yellow.', m: 2,
        ms: ['green', 'unlikely'] },
      { t: 'A forecaster says that the probability of rain tomorrow is 1.4. Explain why the forecaster must be wrong.', m: 2,
        ms: ['a probability cannot be more than 1', '1 means certain, and nothing is more likely than certain'] }
    ],
    'fair-prob': [
      { t: 'A fair six-sided dice is rolled once. Write down the probability of getting a number greater than 4. Give your answer as a fraction in its simplest form.', m: 2,
        ms: ['2 favourable outcomes (5 and 6) out of 6', '2/6 = 1/3'] },
      { t: 'A bag holds 4 red, 7 yellow and 9 blue counters. One counter is taken at random. Find the probability that it is not yellow.', m: 2,
        ms: ['total 20 counters, so P(yellow) = 7/20 (or 4 + 9 = 13 not yellow)', '1 − 7/20 = 13/20'] },
      { t: 'The probability that a train is on time is 0.72. The probability that it is early is 0.05. Work out the probability that it is late.', m: 2,
        ms: ['0.72 + 0.05 = 0.77', '1 − 0.77 = 0.23'] }
    ],
    'fair-averages': [
      { t: 'A football team scored these numbers of goals in 7 matches: 2, 0, 3, 2, 5, 2, 1. Write down the mode and work out the range.', m: 2,
        ms: ['mode = 2', 'range = 5 − 0 = 5'] },
      { t: 'Find the median of 14, 9, 21, 11, 16 and 8.', m: 2,
        ms: ['in order: 8, 9, 11, 14, 16, 21', '(11 + 14) ÷ 2 = 12.5'] },
      { t: 'Four plants have a mean height of 9 cm. Three of the plants are 5 cm, 8 cm and 12 cm tall. Work out the height of the fourth plant.', m: 2,
        ms: ['total height = 4 × 9 = 36 cm', '36 − (5 + 8 + 12) = 36 − 25 = 11 cm'] }
    ],
    'fair-dice': [
      { t: 'The probability that a seed grows is 0.8. A gardener plants 150 seeds. Work out how many seeds are expected to grow.', m: 2,
        ms: ['150 × 0.8', '120 seeds'] },
      { t: 'A coin is tossed 80 times and lands on heads 50 times. Work out the relative frequency of heads. Give your answer as a decimal.', m: 2,
        ms: ['50 ÷ 80', '0.625'] },
      { t: 'A student throws a dice 5 times and gets no sixes. The student says the dice is biased. Explain why the student cannot be sure.', m: 2,
        ms: ['5 throws is too few trials to decide', 'a fair dice can easily give no sixes in 5 throws, so many more throws are needed'] }
    ]
  }
};
