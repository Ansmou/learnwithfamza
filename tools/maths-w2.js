/* Maths Lab world 2 (Market Day): data for the hub's topic pages. */
module.exports = {
  chapters: {
    'mkt-shares': { slug: 'introducing-fractions-equal-parts', h: 'Introducing Fractions: Equal Parts and Fair Shares',
      board: { cam: ['Builds toward C1.4.1: the language and notation of proper fractions', 'Builds toward C1.6: finding a fraction of an amount'], ol: 'Number: fractions', edx: 'Fractions', ks: 'England KS1 and KS2, Years 1 to 3: a half and a quarter in Year 1, then 1/3, 1/4, 2/4 and 3/4 of a shape or a set of objects in Year 2, and unit fractions in Year 3.' } },
    'mkt-equivalent': { slug: 'equivalent-fractions-simplifying', h: 'Equivalent Fractions and Simplifying Fractions',
      board: { cam: ['Covers C1.4.2: recognising equivalent fractions', 'Builds toward C1.4.1: improper fractions and mixed numbers'], ol: 'Number: fractions', edx: 'Fractions', ks: 'England KS2 Years 3 to 5: show equivalent fractions with small denominators, build families of equivalent fractions, then meet improper fractions and mixed numbers.' } },
    'mkt-decimals': { slug: 'decimals-tenths-hundredths-money', h: 'Decimals: Tenths, Hundredths and Money',
      board: { cam: ['Covers C1.4.1: the notation of decimals', 'Covers C1.4.2: converting between fractions and decimals (tenths and hundredths)', 'Covers C1.16.1: calculating with money'], ol: 'Number: decimals', edx: 'Decimals and applying number (money)', ks: 'England KS2 Years 3 to 4: count in tenths, then hundredths; add and subtract money and give change; and write the decimal equivalents of tenths and hundredths.' } },
    'mkt-compare': { slug: 'comparing-ordering-fractions-decimals', h: 'Comparing and Ordering Fractions and Decimals',
      board: { cam: ['Covers C1.5: ordering quantities by size and using the symbols =, < and >'], ol: 'Number: ordering', edx: 'Fractions and decimals', ks: 'England KS2 Years 3 to 5: compare and order unit fractions, then numbers with the same number of decimal places, then fractions with related denominators and decimals to three places.' } },
    'mkt-hundred': { slug: 'percentages-meaning-of-per-cent', h: 'Percentages: Meaning of Per Cent and Percentage of an Amount',
      board: { cam: ['Builds toward C1.13.1: calculating a given percentage of a quantity', 'Builds toward C1.4.1 and C1.4.2: percentage language, and percentages as fractions and decimals'], ol: 'Number: percentages', edx: 'Percentages', ks: 'England KS2 Year 5: recognise the per cent symbol, understand that it means parts per hundred, and write percentages as a fraction over 100 and as a decimal.' } },
    'mkt-rounding': { slug: 'rounding-estimating-bounds', h: 'Rounding, Estimating and Limits of Accuracy',
      board: { cam: ['Covers C1.9.1: rounding to a specified degree of accuracy', 'Covers the 0580 Core topic of making estimates by rounding', 'Builds toward C1.10: upper and lower bounds of a rounded measurement'], ol: 'Number: approximation and estimation', edx: 'Degree of accuracy', ks: 'England KS2 Years 3 to 6: estimate answers, round any number to the nearest 10, 100 or 1000, and use rounding to check answers.' } }
  },

  exam: {
    'mkt-shares': {
      need: ['Name a fraction as a number of equal parts out of the whole: the denominator says how many equal parts, the numerator says how many are taken.',
        'Write the fraction of a shape or a set that is eaten, shaded or left over (5 pieces left out of 8 is 5/8).',
        'Find a fraction of an amount: divide by the denominator, then multiply by the numerator (3/4 of 12 = 12 ÷ 4 × 3 = 9).',
        'NEW: Know that all the equal parts make one whole, so a fraction and the fraction left add up to 1 (3/8 + 5/8 = 8/8 = 1).',
        'NEW: Add and subtract fractions with the same denominator by adding or subtracting the numerators only (3/8 + 2/8 = 5/8).',
        'NEW: Solve a two-step problem: find the fraction of the amount, then take it from the whole to find what is left.'],
      f: [['A fraction of an amount', 'fraction of an amount = amount ÷ denominator × numerator', 'a/b of N = N ÷ b × a', 'same unit as the amount']],
      ex: { q: 'A class has 30 pupils. 3/5 of them walk to school. How many pupils do not walk to school?',
        steps: ['Find 1/5 of 30: 30 ÷ 5 = 6.', '3/5 of 30 = 3 × 6 = 18 pupils walk.', 'Pupils who do not walk: 30 − 18 = 12.', 'Check: the other 2/5 of 30 is 2 × 6 = 12.'], a: '12 pupils' }
    },
    'mkt-equivalent': {
      need: ['Make an equivalent fraction by multiplying or dividing the top and the bottom by the same number (2/3 = 4/6 = 6/9).',
        'Write a fraction in its simplest form by dividing the top and the bottom by their highest common factor (18/24 ÷ 6 = 3/4).',
        'Find a missing number in equivalent fractions, such as 3/5 = ?/20 (multiply top and bottom by 4).',
        'Change an improper fraction to a mixed number (5 quarters = 1 and 1/4).',
        'NEW: Change any improper fraction to a mixed number by dividing the top by the bottom (11/4 = 2 and 3/4), and change a mixed number back to an improper fraction.',
        'NEW: Write one quantity as a fraction of another and simplify it (15 minutes out of 1 hour is 15/60 = 1/4).'],
      f: [],
      ex: { q: 'Write 18/30 in its simplest form.',
        steps: ['The highest common factor of 18 and 30 is 6 (18 = 6 × 3 and 30 = 6 × 5).', 'Divide the top and the bottom by 6: 18 ÷ 6 = 3 and 30 ÷ 6 = 5.', 'Check: 3 and 5 have no common factor except 1, so it cannot be simplified further.'], a: '3/5' }
    },
    'mkt-decimals': {
      need: ['Know the place values after the decimal point: tenths (0.1) and hundredths (0.01).',
        'NEW: Extend place value to thousandths (0.001), and read a decimal as a sum (0.305 = 3 tenths + 5 thousandths).',
        'Change tenths and hundredths between fractions and decimals (7/10 = 0.7 and 0.03 = 3/100).',
        'NEW: Change a fraction to a decimal by dividing the top by the bottom (3/8 = 3 ÷ 8 = 0.375), and know 1/2 = 0.5, 1/4 = 0.25, 3/4 = 0.75 and 1/5 = 0.2.',
        'Write money with two decimal places (£3.60, not £3.6) and change between pounds and pence.',
        'NEW: Add, subtract, multiply and divide decimals and money (£7.50 − £2.35 and 3 × £1.45), lining up the decimal points when adding and subtracting.',
        'NEW: Multiply and divide by 10 and 100 by moving the digits (3.4 × 100 = 340 and 56 ÷ 10 = 5.6).'],
      f: [],
      ex: { q: 'Three notebooks cost £1.35 each. Work out the total cost, and the change from a £5 note.',
        steps: ['Total cost: 3 × £1.35 = £4.05 (3 × 135p = 405p).', 'Change: £5.00 − £4.05 = £0.95.'], a: 'Total £4.05; change 95p' }
    },
    'mkt-compare': {
      need: ['Use the signs < and > correctly: the open side faces the bigger number (0.6 > 0.55).',
        'Compare decimals by giving them the same number of places: 0.6 = 0.60, which is bigger than 0.55.',
        'Compare fractions with one half: 3/8 < 1/2 < 5/8.',
        'NEW: Compare fractions with different denominators by writing them with a common denominator (2/3 = 8/12 and 3/4 = 9/12, so 2/3 < 3/4).',
        'NEW: Order a mixed list of fractions, decimals and percentages by changing them all to the same form (usually decimals).',
        'NEW: Use the signs ≤ and ≥ (less than or equal to, greater than or equal to) and ≠ (not equal to).'],
      f: [],
      ex: { q: 'Write these in order of size, smallest first: 7/10, 0.65, 3/4.',
        steps: ['Change the fractions to decimals: 7/10 = 0.70 and 3/4 = 0.75.', 'Write all three with two decimal places: 0.70, 0.65, 0.75.', 'Order them: 0.65 < 0.70 < 0.75.'], a: '0.65, 7/10, 3/4' }
    },
    'mkt-hundred': {
      need: ['Per cent means out of 100: 25% = 25/100 = 1/4 = 0.25.',
        'Know the common equivalents: 50% = 1/2, 25% = 1/4, 75% = 3/4, 10% = 1/10 and 1% = 1/100.',
        'Find 50%, 25% and 10% of an amount by dividing by 2, 4 and 10.',
        'NEW: Build other percentages from 10%, 5% and 1% (15% of 80 = 8 + 4 = 12), and use a calculator for the rest (35% of £60 = 0.35 × 60).',
        'NEW: Write one quantity as a percentage of another by dividing the part by the whole and multiplying by 100 (18 out of 40 = 18 ÷ 40 × 100 = 45%).',
        'NEW: Increase or decrease an amount by a percentage, such as the price after 15% off, by finding the percentage and then adding or subtracting it.'],
      f: [['A percentage of an amount', 'percentage of an amount = percentage ÷ 100 × amount', 'p% of N = p ÷ 100 × N', 'same unit as the amount'], ['One quantity as a percentage of another', 'percentage = part ÷ whole × 100', 'p = (part ÷ whole) × 100', '%']],
      ex: { q: 'A coat costs £60. In a sale its price is reduced by 35%. Work out the sale price.',
        steps: ['10% of £60 = £6, so 30% = £18.', '5% of £60 = £3 (half of 10%).', '35% = £18 + £3 = £21 off.', 'Sale price: £60 − £21 = £39.'], a: '£39' }
    },
    'mkt-rounding': {
      need: ['Round to the nearest 10: find the tens either side and pick the nearer one, and a number exactly halfway rounds up (496 to the nearest 10 is 500).',
        'NEW: Round to the nearest 100 or 1000 in the same way: look at the digit to the right, and round up if it is 5 or more (4 078 to the nearest 100 is 4 100).',
        'NEW: Round to a given number of decimal places (3.746 to 2 d.p. is 3.75) and to a given number of significant figures (6 482 to 2 s.f. is 6 500, and 0.04372 to 2 s.f. is 0.044).',
        'NEW: Estimate a calculation by rounding every number to 1 significant figure (4.9 × 31 ÷ 0.52 is about 5 × 30 ÷ 0.5 = 300).',
        'NEW: Round an answer sensibly for the context: money to the nearest penny, and up when you need enough buses or tins.',
        'NEW: Give the lower and upper bounds of a rounded value: a mass of 500 g to the nearest 10 g satisfies 495 ≤ mass < 505, and the upper bound is not reached.',
        'Check an answer by estimating: if the estimate and the exact answer are far apart, look for a mistake.'],
      f: [['Bounds of a value rounded to a given unit', 'lower bound = value − half the unit; upper bound = value + half the unit', 'value − u/2 ≤ x < value + u/2', 'same unit as the value']],
      ex: { q: 'Work out an estimate for (48.7 × 3.1) ÷ 0.52 by rounding each number to 1 significant figure.',
        steps: ['Round: 48.7 → 50, 3.1 → 3 and 0.52 → 0.5.', 'Multiply: 50 × 3 = 150.', 'Divide: 150 ÷ 0.5 = 300 (dividing by 0.5 doubles).'], a: 'about 300' }
    }
  },

  practice: {
    'mkt-shares': [
      { t: 'A pizza is cut into 12 equal slices. Five slices are eaten. Write down the fraction of the pizza that is left.', m: 1, ms: ['7/12'] },
      { t: 'Work out 2/5 of 35 metres.', m: 2, ms: ['35 ÷ 5 = 7', '7 × 2 = 14 m'] },
      { t: 'A bag holds 24 sweets. One child eats 1/3 of the 24 sweets and a second child eats 1/4 of the 24 sweets. Work out how many sweets are left in the bag.', m: 3,
        ms: ['1/3 of 24 = 8 and 1/4 of 24 = 6', '8 + 6 = 14 sweets eaten', '24 − 14 = 10 sweets left'] }
    ],
    'mkt-equivalent': [
      { t: 'Write down the missing number in 3/5 = ?/20. Then write 17/5 as a mixed number.', m: 2, ms: ['12', '3 and 2/5'] },
      { t: 'Write 24/36 in its simplest form.', m: 2, ms: ['divides the top and the bottom by a common factor (12, or a smaller one such as 6, 4 or 2)', '2/3'], note: 'Give 1 mark for a simpler equivalent fraction that is not fully simplified, such as 12/18 or 4/6.' },
      { t: 'A recipe uses 3/4 of a cup of flour. The only scoop a cook has holds 1/8 of a cup. Work out how many scoops of flour are needed.', m: 2, ms: ['3/4 = 6/8', '6 scoops'] }
    ],
    'mkt-decimals': [
      { t: 'Write 3/10 as a decimal, and write 0.07 as a fraction.', m: 2, ms: ['0.3', '7/100'] },
      { t: 'A bus ticket costs £2.35. Work out the total cost of 4 tickets.', m: 2, ms: ['4 × £2.35 (or 4 × 235p = 940p)', '£9.40'] },
      { t: 'A drink costs £1.85 and a sandwich costs £3.40. Work out the change from a £10 note.', m: 2, ms: ['£1.85 + £3.40 = £5.25', '£10 − £5.25 = £4.75'] }
    ],
    'mkt-compare': [
      { t: 'Write down the larger of 0.39 and 0.4.', m: 1, ms: ['0.4'] },
      { t: 'Write < or > in each gap to make the statement true: (a) 3/8 ... 1/2 and (b) 0.3 ... 0.25', m: 2, ms: ['3/8 < 1/2', '0.3 > 0.25'] },
      { t: 'Three jugs hold 3/4 litre, 0.7 litre and 0.8 litre. Write the three capacities in order of size, smallest first.', m: 2, ms: ['3/4 = 0.75 (all changed to decimals)', '0.7 litre, 3/4 litre, 0.8 litre'] }
    ],
    'mkt-hundred': [
      { t: 'Write 35% as a decimal.', m: 1, ms: ['0.35'] },
      { t: 'A jacket costs £80. In a sale its price is reduced by 15%. Work out the sale price.', m: 3, ms: ['10% of £80 = £8 and 5% of £80 = £4', '15% = £12', '£80 − £12 = £68'] },
      { t: 'In a class of 40 pupils, 18 walk to school. Work out the percentage of the class who walk to school.', m: 2, ms: ['18/40 or 18 ÷ 40 × 100', '45%'] }
    ],
    'mkt-rounding': [
      { t: 'Write 4 078 correct to 2 significant figures.', m: 1, ms: ['4 100'] },
      { t: 'Work out an estimate for 39.8 × 5.2 by rounding each number to 1 s.f.', m: 2, ms: ['40 × 5', '200'] },
      { t: 'The scales in a shop show the mass of a bag of rice as 2.5 kg, correct to the nearest 0.1 kg. Write down the lower bound and the upper bound of the mass of the bag.', m: 2, ms: ['lower bound 2.45 kg', 'upper bound 2.55 kg'] }
    ]
  }
};
