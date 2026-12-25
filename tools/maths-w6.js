/* Maths Lab world 6 (The Secret Recipe): data for the hub's topic pages. */
module.exports = {
  chapters: {
    'alg-patterns': { slug: 'number-sequences-term-to-term-rule', h: 'Number Sequences and the Term-to-Term Rule',
      board: { cam: ['Covers C2.7.1-2: continuing a number sequence and finding the term-to-term rule'], ol: 'Algebra: sequences', edx: 'Sequences',
        ks: 'England KS2 Year 6 and KS3: generate and describe linear number sequences, then use term-to-term and position-to-term rules.' } },
    'alg-ratio': { slug: 'ratio-and-proportion', h: 'Ratio and Proportion: Scaling and Sharing',
      board: { cam: ['Covers C1.11: ratio and proportion, here by adapting a recipe and sharing in a ratio'], ol: 'Number: ratio and proportion', edx: 'Ratio and proportion',
        ks: 'England KS2 Year 6 and KS3: relative sizes, scaling and unequal sharing, then the notation a : b.' } },
    'alg-mystery': { slug: 'missing-number-problems', h: 'Missing Number Problems and Finding the Unknown',
      board: { cam: ['Builds toward C2.5.2: solving linear equations'], ol: 'Algebra: equations', edx: 'Linear equations',
        ks: 'England KS1 Year 1 to KS2 Year 6: solve missing number problems such as 7 = □ − 9, and express them algebraically in Year 6.' } },
    'alg-machines': { slug: 'function-machines-inverse-operations', h: 'Function Machines and Inverse Operations',
      board: { cam: ['Builds toward C2.1 and C2.5.2: using inverse operations to undo steps'], ol: 'Algebra: equations', edx: 'Linear equations',
        ks: 'England KS2 Year 3 to KS4: use inverse operations to check answers, with functions as inputs and outputs named in KS4.' } },
    'alg-balance': { slug: 'balancing-equations-same-on-both-sides', h: 'Balancing Equations: Do the Same to Both Sides',
      board: { cam: ['Builds toward C2.5.2: doing the same to both sides when solving an equation'], ol: 'Algebra: equations', edx: 'Linear equations',
        ks: 'England Year 2 (the inverse of addition and subtraction) and KS3 (solving linear equations).' } },
    'alg-letters': { slug: 'using-letters-in-algebra', h: 'Using Letters in Algebra: Writing Expressions',
      board: { cam: ['Covers C2.1.1: letters representing numbers', 'Covers C2.5.1: constructing simple expressions'], ol: 'Algebra: algebraic notation', edx: 'Use of symbols',
        ks: 'England KS2 Year 6 and KS3: express missing number problems algebraically, then use algebraic notation such as 3y and a + b.' } },
    'alg-formula': { slug: 'substitution-and-simple-formulae', h: 'Substitution and Using Simple Formulae',
      board: { cam: ['Covers C2.1.2: substituting numbers into expressions and formulae', 'Covers C2.5.1: simple formulae'], ol: 'Algebra: formulae', edx: 'Expressions and formulae',
        ks: 'England KS2 Year 6 and KS3: use simple formulae in Year 6, then substitute numerical values into expressions and formulae.' } },
    'alg-solve': { slug: 'solving-linear-equations', h: 'Solving Linear Equations (One-Step and Two-Step)',
      board: { cam: ['Covers C2.5.2: solving linear equations, one step and (as a stretch) two steps', 'Builds toward C2.7.3: the nth term of a linear sequence'], ol: 'Algebra: equations', edx: 'Linear equations',
        ks: 'England KS3: solve linear equations and find the nth term of a sequence.' } }
  },

  exam: {
    'alg-patterns': {
      need: ['A sequence is an ordered list of numbers and each number is a term. Continue a sequence by finding the difference between neighbouring terms and checking it is the same all the way along.',
        'Describe the term-to-term rule in words ("add 3", "subtract 4") and use it to write more terms, going up or down.',
        'NEW: Decide whether a number is in a sequence by carrying on the pattern until you reach it or go past it.',
        'NEW: Recognise sequences that do not add the same each time: square numbers (1, 4, 9, 16, 25), cube numbers (1, 8, 27, 64), triangular numbers (1, 3, 6, 10, 15) and doubling (1, 2, 4, 8, 16).',
        'NEW: Find the nth term of a linear sequence. The number multiplying n is the common difference, then adjust to match the first term: for 4, 7, 10, 13 the nth term is 3n + 1.',
        'NEW: Use the nth term to find any term directly: the 20th term of 3n + 1 is 3 × 20 + 1 = 61.'],
      f: [['nth term of a linear sequence', 'common difference × n, then add (first term − common difference)', 'dn + (a − d), where d is the common difference and a the first term', 'same unit as the terms']],
      ex: { q: 'A sequence starts 5, 9, 13, 17. Write down the next two terms, the term-to-term rule and the nth term.',
        steps: ['Differences: 9 − 5 = 4, 13 − 9 = 4, 17 − 13 = 4, so the rule is "add 4".', 'Next terms: 17 + 4 = 21 and 21 + 4 = 25.', 'The nth term starts 4n + c. For n = 1: 4 + c = 5, so c = 1. The nth term is 4n + 1.', 'Check with n = 4: 4 × 4 + 1 = 17, which is the 4th term.'],
        a: 'next terms 21 and 25; add 4; nth term = 4n + 1' }
    },
    'alg-ratio': {
      need: ['Write a ratio in the order asked ("boys to girls" puts boys first), using whole numbers.',
        'NEW: Simplify a ratio by dividing every part by the same number until nothing more divides both: 12 : 18 = 2 : 3.',
        'NEW: Put ratios with different units into the same unit first: 50 cm : 2 m is 50 : 200 = 1 : 4.',
        'Scale a recipe up or down by multiplying or dividing every amount by the same number.',
        'NEW: Use direct proportion and the unitary method: find the amount for 1, then multiply (6 pens cost £4.50, so 1 pen costs 75p and 10 pens cost £7.50).',
        'Share a quantity in a given ratio: add the parts, divide the total by that to find one part, then multiply. Check the shares add back to the total.'],
      f: [['Value of one part when sharing in a ratio', 'one part = total ÷ (sum of the parts)', 'one part = total ÷ (a + b) for the ratio a : b', 'same unit as the total']],
      ex: { q: 'Share £84 in the ratio 3 : 4.',
        steps: ['Number of parts: 3 + 4 = 7.', 'One part: £84 ÷ 7 = £12.', 'Shares: 3 × £12 = £36 and 4 × £12 = £48.', 'Check: £36 + £48 = £84.'],
        a: '£36 and £48' }
    },
    'alg-mystery': {
      need: ['Find a missing number in a statement such as □ + 18 = 45 or 31 = □ − 9 by using the inverse operation, then check it by putting it back.',
        'NEW: Find missing numbers in × and ÷ statements: 6 × □ = 42, □ ÷ 5 = 8 and 48 ÷ □ = 6 (here □ = 48 ÷ 6, not 48 × 6).',
        'NEW: Calculations can be on both sides: □ + 5 = 3 + 9. Work out the side you can first, then find the missing number.',
        'Two boxes that look the same hold the same number: □ + □ = 14 means each box holds 7.',
        'NEW: Turn a short word problem into a missing-number statement first: "a bag and 14 loose marbles make 50" is □ + 14 = 50.'],
      f: [],
      ex: { q: 'Find the missing number in □ + 5 = 3 × 4 + 2.',
        steps: ['Work out the right-hand side: 3 × 4 + 2 = 12 + 2 = 14.', 'So □ + 5 = 14.', 'Undo + 5: □ = 14 − 5 = 9.', 'Check: 9 + 5 = 14, which matches.'],
        a: '9' }
    },
    'alg-machines': {
      need: ['Work out the output of a function machine with one or two steps for a given input.',
        'Work backwards from an output to find the input: undo the LAST step first, using the inverse of each step (+ and −, × and ÷).',
        'NEW: Write a machine as an expression: input x, "multiply by 3 then subtract 2", is 3x − 2.',
        'NEW: Fill in a table of inputs and outputs, and find the rule from the pairs (IN 1, 2, 3 and OUT 5, 8, 11 gives "× 3 then + 2").',
        'NEW: Build the inverse machine by reversing the order of the steps and swapping each for its inverse: "× 3 then + 2" has the inverse "− 2 then ÷ 3".',
        'NEW: The same working solves equations: 3x + 2 = 20 means "× 3 then + 2 gives 20", so x = (20 − 2) ÷ 3 = 6.'],
      f: [],
      ex: { q: 'A machine multiplies the input by 4 and then subtracts 3. The output is 25. Find the input.',
        steps: ['The machine is: IN → × 4 → − 3 → OUT.', 'Run it backwards, last step first. Undo − 3 by adding 3: 25 + 3 = 28.', 'Undo × 4 by dividing by 4: 28 ÷ 4 = 7.', 'Check: 7 × 4 − 3 = 28 − 3 = 25.'],
        a: 'the input is 7' }
    },
    'alg-balance': {
      need: ['An equation is like a balance: do exactly the same to both sides (add, subtract, multiply or divide) and it stays true.',
        'Solve an equation such as x + 6 = 15 by doing the inverse operation to both sides.',
        'NEW: Solve equations with a subtraction or a multiplication in the same way: x − 4 = 9 gives x = 13, and 3x = 21 gives x = 7.',
        'Solve two-step equations such as 2x + 4 = 16: subtract 4 from both sides first, then divide both sides by 2.',
        'NEW: Solve equations where the letter is divided, such as x ÷ 4 = 5: multiply both sides by 4 to get x = 20.',
        'NEW: Write a balance or a word problem as an equation first ("a box and a 15 g weight balance 200 g" is b + 15 = 200), then solve it.',
        'NEW: Set the working out line by line, one step done to both sides per line, and check by putting the answer back into the equation.'],
      f: [],
      ex: { q: 'Solve 3x + 5 = 20.',
        steps: ['Take 5 from both sides: 3x = 15.', 'Divide both sides by 3: x = 5.', 'Check: 3 × 5 + 5 = 15 + 5 = 20.'],
        a: 'x = 5' }
    },
    'alg-letters': {
      need: ['A letter stands for a number we do not know, or one that can change. In one question the same letter is the same number.',
        'Write short expressions: "n and 4 more" is n + 4, and "two lots of b" is 2b.',
        'NEW: Take care with "less than": "5 less than x" is x − 5, not 5 − x.',
        'NEW: Use algebra shorthand: a × b is written ab, n ÷ 4 is n/4, and n × n is n².',
        'NEW: Build expressions for costs and totals: 4 buns at b pence each cost 4b pence, and with 2 drinks at d pence each the total is 4b + 2d pence.',
        'NEW: Tell apart an expression (no equals sign, such as 3n + 1), an equation (has an equals sign and can be solved) and a formula (a rule linking letters, such as C = 3n).'],
      f: [],
      ex: { q: 'A notebook costs n pence and a pen costs 40 pence. Write an expression for the cost, in pence, of 3 notebooks and 1 pen.',
        steps: ['3 notebooks cost 3 × n = 3n pence.', 'Add one pen at 40 pence: 3n + 40.', 'Check with n = 100: 3 × 100 + 40 = 340 pence, which is 300 pence for notebooks plus 40 pence for the pen.'],
        a: '3n + 40 pence' }
    },
    'alg-formula': {
      need: ['Substitute: replace each letter with its number, write the calculation out, then work it out in the right order (multiply before adding): 3x + 2 with x = 4 is 3 × 4 + 2 = 14.',
        'NEW: Substitute into expressions with squares: 2x² with x = 3 means 2 × 3² = 2 × 9 = 18 (square first, then multiply).',
        'NEW: Substitute negative numbers, using brackets: 3 − x when x = −2 is 3 − (−2) = 5.',
        'NEW: Use formulae with more than one letter: v = u + at with u = 3, a = 2 and t = 5 gives v = 3 + 2 × 5 = 13.',
        'NEW: Write a formula from words ("£12 per day plus £30" is C = 12d + 30) and give the answer with its unit.'],
      f: [['Total cost with a fixed charge', 'total = price for each × number + fixed charge', 'C = pn + f', 'money, for example £']],
      ex: { q: 'A plumber charges C pounds, where C = 25h + 40 and h is the number of hours worked. Find C when h = 3.',
        steps: ['Replace h by 3: C = 25 × 3 + 40.', 'Multiply first: 25 × 3 = 75.', 'Then add: 75 + 40 = 115.'],
        a: '£115' }
    },
    'alg-solve': {
      need: ['Solve one-step equations by doing the inverse to both sides: x + 9 = 14, x − 7 = 8 and 5x = 30.',
        'NEW: Solve x ÷ 4 = 6 by multiplying both sides by 4, so x = 24.',
        'Solve two-step equations such as 2x + 3 = 13: undo the + 3 on both sides, then divide both sides by 2.',
        'NEW: Solve two-step equations with a subtraction, or with the letter on the right: 4x − 3 = 21 gives x = 6 and 17 = 4x + 1 gives x = 4.',
        'NEW: Write an equation from a word problem ("I think of a number, multiply by 4 and subtract 3 to get 21" is 4x − 3 = 21), then solve it.',
        'NEW: Use the nth term of a sequence to work backwards: if the nth term is 3n + 1 and a term is 31, solve 3n + 1 = 31 to get n = 10.',
        'NEW: Show each step on its own line and check by putting the answer back into the original equation.'],
      f: [],
      ex: { q: 'Solve 5x − 8 = 27.',
        steps: ['Add 8 to both sides: 5x = 35.', 'Divide both sides by 5: x = 7.', 'Check: 5 × 7 − 8 = 35 − 8 = 27.'],
        a: 'x = 7' }
    }
  },

  practice: {
    'alg-patterns': [
      { t: 'Write down the next two terms of the sequence 47, 40, 33, 26, …', m: 1, ms: ['19, 12'] },
      { t: 'The first four terms of a sequence are 6, 10, 14, 18. Write down the term-to-term rule. Work out the 8th term.', m: 2, ms: ['add 4', '34'] },
      { t: 'A savings jar holds £12 after week 1, £19 after week 2 and £26 after week 3. The same amount is added each week. Work out in which week the jar first holds more than £60.', m: 3,
        ms: ['the same amount is added each week: £7', 'continues the pattern: £33, £40, £47, £54, £61 (or 12 + 7 × 7 = 61)', 'week 8'] }
    ],
    'alg-ratio': [
      { t: 'In a class there are 12 boys and 18 girls. Write the ratio of boys to girls in its simplest form.', m: 1, ms: ['2 : 3'] },
      { t: 'A recipe for 4 people uses 300 g of rice. Work out how much rice is needed for 10 people.', m: 2, ms: ['300 ÷ 4 = 75 (g for one person), or 300 × 2.5', '750 g'] },
      { t: 'Green paint is made by mixing blue paint and yellow paint in the ratio 2 : 3. A decorator needs 20 litres of green paint. Work out how many litres of blue paint and how many litres of yellow paint are needed.', m: 3,
        ms: ['2 + 3 = 5 parts, so one part is 20 ÷ 5 = 4 litres', 'blue paint: 2 × 4 = 8 litres', 'yellow paint: 3 × 4 = 12 litres'] }
    ],
    'alg-mystery': [
      { t: 'Find the missing number in 48 ÷ □ = 6.', m: 1, ms: ['8'] },
      { t: 'Find the missing number in □ + 5 = 3 + 9.', m: 2, ms: ['3 + 9 = 12 (or 12 − 5)', '7'] },
      { t: 'A closed bag holds some marbles. Together with 14 loose marbles there are 50 marbles. Work out how many marbles are in the bag.', m: 2, ms: ['50 − 14', '36'] }
    ],
    'alg-machines': [
      { t: 'A function machine multiplies the input by 3 and then adds 5. Work out the output when the input is 6.', m: 2, ms: ['6 × 3 = 18', '18 + 5 = 23'] },
      { t: 'Write down the operation that undoes "multiply by 7".', m: 1, ms: ['divide by 7'] },
      { t: 'In a game, a player’s points are doubled and then 3 bonus points are added. A player ends with 27 points. Work out how many points the player scored before doubling.', m: 3,
        ms: ['undo the last step first: 27 − 3 = 24', '24 ÷ 2', '12 points'] }
    ],
    'alg-balance': [
      { t: 'Find the value of x when x + 9 = 23.', m: 1, ms: ['x = 14'] },
      { t: 'Find the value of p when 3p + 7 = 31.', m: 2, ms: ['3p = 24 (subtract 7 from both sides)', 'p = 8'] },
      { t: 'Two identical boxes and a 30 g weight exactly balance a 150 g weight on a scale. Work out the mass of one box.', m: 3,
        ms: ['2b + 30 = 150 (or 150 − 30)', '2b = 120 (or 120 seen)', '60 g'] }
    ],
    'alg-letters': [
      { t: 'Write an expression for "5 less than x".', m: 1, ms: ['x − 5'] },
      { t: 'Write down an expression for the total cost, in pence, of 4 buns at b pence each and 2 drinks at d pence each.', m: 2, ms: ['4b or 2d seen', '4b + 2d'] },
      { t: 'A box holds x pencils. A teacher has 3 full boxes and 9 loose pencils. Write down an expression, in terms of x, for the total number of pencils. Work out the total number of pencils when x = 12.', m: 3,
        ms: ['3x + 9', '3 × 12 + 9 (substitution of x = 12)', '45'] }
    ],
    'alg-formula': [
      { t: 'Find the value of 6a − 5 when a = 4.', m: 1, ms: ['19'] },
      { t: 'Work out the value of 2x² when x = 3.', m: 2, ms: ['3² = 9 (square first)', '18'] },
      { t: 'The cost, C pounds, of hiring a bike for d days is given by C = 8d + 15. Work out the cost of hiring a bike for 5 days.', m: 2, ms: ['8 × 5 + 15 (or 40 + 15)', '£55'] }
    ],
    'alg-solve': [
      { t: 'Find the value of x when 6x = 54.', m: 1, ms: ['x = 9'] },
      { t: 'Find the value of x when 4x + 9 = 41.', m: 2, ms: ['4x = 32 (subtract 9 from both sides)', 'x = 8'] },
      { t: 'Tickets for a show cost £9 each plus a £4 booking fee. The total paid was £58. Write down an equation using t for the number of tickets and use it to find t.', m: 3,
        ms: ['9t + 4 = 58', '9t = 54', 't = 6'] }
    ]
  }
};
