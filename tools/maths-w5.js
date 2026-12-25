/* Maths Lab world 5 (The Runaway Balloon): data for the hub's topic pages. */
module.exports = {
  chapters: {
    'gr-map': { slug: 'coordinates-plotting-points-first-quadrant', h: 'Coordinates: Plotting Points on a Grid',
      board: { cam: ['Covers C3.1: Cartesian coordinates in two dimensions (the first quadrant, where both numbers are positive)'],
        ol: 'Coordinate geometry', edx: 'Graphs',
        ks: 'England KS2 Year 4: describe positions on a 2-D grid as coordinates in the first quadrant and plot specified points to complete a polygon.' } },
    'gr-quadrants': { slug: 'coordinates-four-quadrants', h: 'Coordinates in All Four Quadrants (Negative Numbers)',
      board: { cam: ['Covers C3.1: Cartesian coordinates in two dimensions, in all four quadrants'],
        ol: 'Coordinate geometry', edx: 'Graphs',
        ks: 'England KS2 Year 6: positions on the full coordinate grid in all four quadrants, which KS3 continues to use.' } },
    'gr-time': { slug: 'twenty-four-hour-clock-and-timetables', h: '24-Hour Clock, Time Calculations and Timetables',
      board: { cam: ['Covers C1.15: 12-hour and 24-hour clock times, calculating with time, and reading clocks and timetables'],
        ol: 'Number: time', edx: 'Time and the twenty-four-hour clock',
        ks: 'England KS2 Years 3 to 5: 12- and 24-hour clocks in Year 3, converting between analogue and digital times in Year 4, and reading timetables in Year 5.' } },
    'gr-height': { slug: 'drawing-and-reading-line-graphs', h: 'Line Graphs: Plotting and Reading Data over Time',
      board: { cam: ['Covers C2.9.2: drawing graphs from given data', 'Builds toward C2.9.1: interpreting graphs in practical situations'],
        ol: 'Graphs in practical situations', edx: 'Graphs',
        ks: 'England KS2 Years 4 to 6: time graphs in Year 4, line graphs in Year 5, and interpreting and constructing line graphs in Year 6.' } },
    'gr-convert': { slug: 'conversion-graphs-and-exchange-rates', h: 'Conversion Graphs and Currency Exchange Rates',
      board: { cam: ['Covers C2.9.1: conversion graphs', 'Builds toward the 0580 Core work on converting from one currency to another'],
        ol: 'Graphs in practical situations', edx: 'Graphs',
        ks: 'England KS2 Year 6: converting between units of measure, with conversion graphs themselves usually met in KS3.' } },
    'gr-journey': { slug: 'distance-time-graphs-and-speed', h: 'Distance-Time Graphs and Speed',
      board: { cam: ['Covers C2.9.1: travel graphs', 'Builds toward C3.3: the gradient of a straight line (steeper means faster)', 'Builds toward the 0580 Core work on average speed'],
        ol: 'Graphs in practical situations', edx: 'Graphs',
        ks: 'England KS3: graphs in real contexts and compound units such as speed are taught in KS3, after line graphs in KS2 Years 5 and 6.' } }
  },

  exam: {
    'gr-map': {
      need: ['Write a point as (x, y): the x-coordinate (across) comes first and the y-coordinate (up) second; the axes cross at the origin (0, 0).',
        'Plot and read points on a grid, including points on an axis such as (4, 0) and (0, 3).',
        'NEW: Find the missing corner of a rectangle or square from three corners: it takes the x-coordinate of one corner and the y-coordinate of another.',
        'NEW: Find the length of a side that runs along a grid line by subtracting the coordinates that change: from (1, 1) to (5, 1) is 5 − 1 = 4 units.',
        'NEW: Use the lengths to find the perimeter or area of a shape drawn on the grid.'],
      f: [],
      ex: { q: 'Three corners of a rectangle are A (1, 2), B (6, 2) and C (6, 5). Write down the coordinates of the fourth corner D and find the length of AB.',
        steps: ['D is level with C (same up number, 5) and directly above A (same across number, 1), so D = (1, 5).', 'AB runs along the line up 2, so only the across numbers change: 6 − 1 = 5.'],
        a: 'D = (1, 5); AB = 5 units' }
    },
    'gr-quadrants': {
      need: ['The axes split the grid into four quadrants: x is negative to the left of the origin and y is negative below it.',
        'Read the signs: (−3, 2) is 3 left and 2 up; (−3, −2) is 3 left and 2 down; always across first, then up.',
        'NEW: Points on a line parallel to the y-axis (up and down) all share the same x-coordinate, and points on a line parallel to the x-axis share the same y-coordinate.',
        'NEW: Find the length of a line along a grid line, even across an axis, by subtracting with negatives: larger − smaller, so from (−3, 2) to (3, 2) is 3 − (−3) = 6.',
        'NEW: Find the missing corner of a rectangle or square, then its perimeter, from coordinates that include negative numbers.'],
      f: [['Length of a line parallel to an axis', 'larger coordinate − smaller coordinate (the other coordinate is the same at both ends)', 'length = larger − smaller', 'units of the grid']],
      ex: { q: 'A rectangle has corners A (−4, 1), B (2, 1) and C (2, −3). Write down the coordinates of D and find the perimeter.',
        steps: ['D is level with C and directly below A, so D = (−4, −3).', 'AB = 2 − (−4) = 6 units.', 'BC = 1 − (−3) = 4 units.', 'Perimeter = 2 × (6 + 4) = 20 units.'],
        a: 'D = (−4, −3); perimeter 20 units' }
    },
    'gr-time': {
      need: ['Change between 12-hour and 24-hour times: from 1 pm onwards add 12 to the hour, so 3:40 pm is 15:40, but 12:30 pm stays 12:30; midnight is 00:00 and midday is 12:00.',
        'Find how long between two times by counting on to the next whole hour and then on to the end time (an hour has 60 minutes).',
        'Read a timetable along its row and choose the first service that leaves after you arrive.',
        'NEW: Add a journey time to a start time with carrying, including across midnight: 21:50 + 2 h 35 min = 00:25.',
        'NEW: Write minutes as part of an hour: 30 min = 0.5 h, 45 min = 0.75 h, 20 min = 1/3 h, so 1 h 30 min = 1.5 h (needed for speed and for hourly pay).',
        'NEW: Convert between units of time: 2 h 15 min = 135 minutes, and 00:25 is 12:25 am.'],
      f: [['Minutes as hours', 'number of minutes ÷ 60', 'hours = minutes ÷ 60', 'hours']],
      ex: { q: 'A bus leaves at 21:50 and the journey takes 2 hours 35 minutes. At what time does it arrive? Give your answer in the 24-hour clock and in the 12-hour clock.',
        steps: ['Add 2 hours: 21:50 → 23:50.', 'Add 35 minutes: 10 minutes to reach midnight (00:00), then 25 more minutes.', 'The time is 00:25 on the next day, which is 12:25 am.'],
        a: '00:25 (12:25 am the next day)' }
    },
    'gr-height': {
      need: ['Draw a line graph from a table: time across, the measurement up, points plotted accurately and joined in time order.',
        'NEW: Choose a scale that fits the data and uses most of the grid (the same size for every step), label both axes with units, and give the graph a title.',
        'Read a value between two plotted points by going across or up to the line and then to the axis; the answer is an estimate.',
        'Find when a graph reaches a given value, remembering a rising-then-falling graph can reach it twice.',
        'NEW: Describe a graph in words: rising, falling, steady, highest and lowest values, and which part is steepest (the fastest change).'],
      f: [],
      ex: { q: 'A plant’s height is 4 cm at week 0, 8 cm at week 2, 16 cm at week 4 and 18 cm at week 6. The points are joined with straight lines. Estimate the height at week 3, and say between which weeks the plant grew fastest.',
        steps: ['Week 3 is halfway between week 2 and week 4, so the height is halfway between 8 cm and 16 cm.', '(8 + 16) ÷ 2 = 12 cm.', 'Rises: weeks 0 to 2: 4 cm; weeks 2 to 4: 8 cm; weeks 4 to 6: 2 cm.', 'The biggest rise in the same time (the steepest part) is weeks 2 to 4.'],
        a: 'about 12 cm; fastest between weeks 2 and 4' }
    },
    'gr-convert': {
      need: ['Read a conversion graph both ways: from one amount up to the line and across, or across to the line and down.',
        'A fixed rate gives a straight line through (0, 0); doubling one amount doubles the other.',
        'NEW: Convert with an exchange rate and no graph: multiply to change into the currency with the rate, divide to change back (if £1 = €1.20, £50 = €60 and €90 = £75).',
        'NEW: Find the rate from two matching amounts: if £5 = €6, then £1 = €6 ÷ 5 = €1.20.',
        'NEW: Compare prices in two currencies by changing one of them, then say which is cheaper.'],
      f: [['Change an amount into the other currency', 'amount × exchange rate (divide by the rate to change back)', 'new amount = old amount × rate', 'the other currency, such as € or £']],
      ex: { q: 'The exchange rate is £1 = €1.20. Change £75 into euros, and change €54 into pounds.',
        steps: ['Pounds to euros: multiply by 1.20. 75 × 1.20 = 90.', 'Euros to pounds: divide by 1.20. 54 ÷ 1.20 = 45.'],
        a: '€90 and £45' }
    },
    'gr-journey': {
      need: ['Read a distance-time graph: a rising line means moving away from the start, a flat line means stopped, and a steeper line means faster.',
        'NEW: A line that goes down means coming back towards the start; a line that returns to 0 means the traveller is back at the start.',
        'NEW: Speed = distance ÷ time, so distance = speed × time and time = distance ÷ speed; use units such as km/h and m/s.',
        'NEW: Find the speed on one part of a graph: the distance gone in that part ÷ the time it took (change minutes to hours for km/h).',
        'NEW: Average speed = total distance ÷ total time, and the time spent stopped counts in the total time.',
        'Find how long a stop lasted from the length of a flat part.'],
      f: [['Speed', 'distance ÷ time', 'speed = distance ÷ time', 'km/h, m/s or m per minute'],
        ['Distance', 'speed × time', 'distance = speed × time', 'km or m'],
        ['Time', 'distance ÷ speed', 'time = distance ÷ speed', 'hours, minutes or seconds'],
        ['Average speed', 'total distance ÷ total time', 'average speed = total distance ÷ total time', 'km/h']],
      ex: { q: 'A cyclist rides 12 km in 45 minutes, stops for 15 minutes, then rides a further 18 km in 1 hour. Find the average speed for the whole journey in km/h.',
        steps: ['Total distance = 12 + 18 = 30 km.', 'Total time = 45 + 15 + 60 = 120 minutes = 2 hours (the stop counts).', 'Average speed = 30 ÷ 2 = 15 km/h.'],
        a: '15 km/h' }
    }
  },

  practice: {
    'gr-map': [
      { t: 'Write down the coordinates of the point that is 4 units across and 7 units up from the origin.', m: 1, ms: ['(4, 7)'] },
      { t: 'The points (2, 1), (7, 1) and (7, 5) are three corners of a rectangle. Write down the coordinates of the fourth corner, and work out the perimeter of the rectangle.', m: 3,
        ms: ['fourth corner (2, 5)', 'sides 7 − 2 = 5 and 5 − 1 = 4', 'perimeter = 2 × (5 + 4) = 18 units'] },
      { t: 'On a town map a café is at (3, 8) and a library is at (8, 3). Explain why these are different places.', m: 2,
        ms: ['the first number is how far across and the second is how far up', 'the café is 3 across and 8 up, the library is 8 across and 3 up'] }
    ],
    'gr-quadrants': [
      { t: 'Write down the coordinates of the point that is 3 units to the left of the origin and 5 units below it.', m: 1, ms: ['(−3, −5)'] },
      { t: 'The point P has coordinates (−5, 4). State whether P is above or below the horizontal axis, and whether it is to the left or right of the vertical axis.', m: 2,
        ms: ['above (the up number, 4, is positive)', 'left (the across number, −5, is negative)'] },
      { t: 'On a map of a park the gate is at (−6, 2) and the café is at (3, 2). Each unit on the map is 10 metres. Work out the distance from the gate to the café in metres.', m: 2,
        ms: ['3 − (−6) = 9 units', '9 × 10 = 90 m'] }
    ],
    'gr-time': [
      { t: 'Write 8:15 pm in the 24-hour clock.', m: 1, ms: ['20:15'] },
      { t: 'A film starts at 18:50 and ends at 20:25. Work out how long the film lasts, in hours and minutes.', m: 2,
        ms: ['10 minutes to 19:00, then 1 hour 25 minutes to 20:25 (or 20:25 − 18:50)', '1 hour 35 minutes'] },
      { t: 'Buses leave a station at 14:05, 14:35, 15:05 and 15:35. A passenger arrives at the station at 14:41. Write down the time of the first bus the passenger can catch, and work out how long the passenger waits.', m: 2,
        ms: ['15:05', '24 minutes (14:41 to 15:00 is 19 minutes, then 5 more)'] }
    ],
    'gr-height': [
      { t: 'A line graph shows height against time. State which of the two quantities is drawn along the horizontal axis.', m: 1, ms: ['time'] },
      { t: 'A balloon’s height is 120 m at 10 minutes and 180 m at 20 minutes. It rises steadily between these times. Find its height at 16 minutes.', m: 2,
        ms: ['rises 60 m in 10 minutes, so 6 m each minute (or 6/10 of 60 = 36 m)', '120 + 6 × 6 = 156 m'] },
      { t: 'The depth of water in a tank is 0 cm at 0 minutes, 10 cm at 5 minutes, 30 cm at 10 minutes and 35 cm at 15 minutes. Write down the five-minute interval in which the depth increased the most, and work out the rate of increase in that interval in cm per minute.', m: 3,
        ms: ['the rises are 10 cm, 20 cm and 5 cm', 'between 5 and 10 minutes', '20 ÷ 5 = 4 cm per minute'] }
    ],
    'gr-convert': [
      { t: 'State the coordinates of the point where a straight-line conversion graph for two currencies starts.', m: 1, ms: ['(0, 0)'] },
      { t: 'The exchange rate is £1 = €1.15. A tourist changes £200 into euros. Work out how many euros the tourist gets.', m: 2,
        ms: ['200 × 1.15', '€230'] },
      { t: 'A tablet costs £120 in the UK and €150 in France. The exchange rate is £1 = €1.15. Work out which price is cheaper, and show your working.', m: 3,
        ms: ['change £120 to euros: 120 × 1.15', '= €138', 'the UK price is cheaper (€138 is less than €150)'] }
    ],
    'gr-journey': [
      { t: 'State what a horizontal (flat) section of a distance-time graph shows about the journey.', m: 1, ms: ['the traveller is stopped (the distance does not change)'] },
      { t: 'A train travels 180 km in 2 hours. Work out its average speed in km/h.', m: 2, ms: ['180 ÷ 2', '90 km/h'] },
      { t: 'A jogger runs 8 km in 40 minutes, rests for 20 minutes, then runs a further 7 km in 30 minutes. Work out the jogger’s average speed for the whole journey in km/h.', m: 3,
        ms: ['total distance = 8 + 7 = 15 km', 'total time = 40 + 20 + 30 = 90 minutes = 1.5 hours', '15 ÷ 1.5 = 10 km/h'] }
    ]
  }
};
