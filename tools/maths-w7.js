/* Maths Lab world 7 (The Kite Festival): data for the hub's topic pages. */
module.exports = {
  chapters: {
    'kite-reflect': { slug: 'reflection-mirror-line', h: 'Reflecting a Shape in a Mirror Line (Reflection)',
      board: { cam: ['Covers C7.1.1: reflecting a shape in a vertical or horizontal mirror line'], ol: 'Transformations and vectors: reflection', edx: 'Transformation geometry: reflections',
        ks: 'England KS2 Years 5 to 6: reflecting a shape and knowing it has not changed (Year 5), then reflecting it in the axes (Year 6), with describing reflections in KS3.' } },
    'kite-move': { slug: 'translation-and-rotation', h: 'Translation and Rotation: Slides and Turns',
      board: { cam: ['Covers C7.1.2: rotating a shape through quarter turns about a centre', 'Covers C7.1.4: translating a shape, including by a column vector'], ol: 'Transformations and vectors: translation and rotation', edx: 'Transformation geometry: translations and rotations',
        ks: 'England KS2 Years 4 to 6: translating a shape left, right, up and down, with clockwise and anticlockwise turns met from Years 2 to 3, while rotating shapes is KS3.' } },
    'kite-angles': { slug: 'angles-in-triangles-and-quadrilaterals', t: 'Angles in Triangles and Quadrilaterals', h: 'Angles on a Line, at a Point, in Triangles and Quadrilaterals',
      board: { cam: ['Covers C4.6.1: angles at a point, on a straight line, in a triangle (180°) and in a quadrilateral (360°)', 'Builds toward C4.1: geometrical vocabulary such as quadrilateral and kite'], ol: 'Geometry: angles', edx: 'Angles, lines and triangles',
        ks: 'England KS2 Years 5 to 6: angles at a point (360°) and on a straight line (180°), then missing angles in triangles and quadrilaterals, with KS3 deriving the triangle angle sum.' } },
    'kite-enlarge': { slug: 'enlargement-and-scale-drawings', h: 'Enlargement, Scale Factor and Scale Drawings',
      board: { cam: ['Covers C7.1.3: enlarging a shape from a centre by a whole-number scale factor', 'Covers C4.3.1: scale drawings and maps', 'Builds toward C4.4: lengths of similar shapes'], ol: 'Transformations and vectors: enlargement and scale drawings', edx: 'Transformation geometry: enlargements, and scale drawings',
        ks: 'England KS2 Year 6: similar shapes where the scale factor is known or can be found, with KS3 covering enlargement, scale factors, scale diagrams and maps.' } },
    'kite-bearings': { slug: 'three-figure-bearings', h: 'Three-Figure Bearings and Compass Points',
      board: { cam: ['Covers C4.3.2: using and interpreting three-figure bearings, and the compass points'], ol: 'Geometry: scale drawings and bearings', edx: 'Bearings',
        ks: 'England KS2 Geography rather than Maths: the eight points of a compass, with bearings themselves coming later, in secondary school.' } },
    'kite-pythagoras': { slug: 'pythagoras-theorem', t: 'Pythagoras’ Theorem: Right-Angled Triangles', h: 'Pythagoras’ Theorem: Finding a Side of a Right-Angled Triangle',
      board: { cam: ['Covers C6.1: Pythagoras’ theorem, first by counting the squares on the sides'], ol: 'Trigonometry: Pythagoras’ theorem', edx: 'Pythagoras’ theorem',
        ks: 'England KS3: Pythagoras’ theorem for right-angled triangles, building on the square numbers of KS2 Year 5.' } }
  },

  exam: {
    'kite-reflect': {
      need: ['Reflect a shape in a vertical or horizontal mirror line: every point lands the same distance on the other side of the line, and a point on the line does not move.',
        'The image is the same size and shape as the original: lengths and angles do not change, but it faces the other way round.',
        'NEW: On a coordinate grid, a vertical mirror line has an equation such as x = 3 and a horizontal one has an equation such as y = 2. To reflect (1, 5) in x = 3, notice it is 2 to the left of the line, so the image is 2 to the right: (5, 5).',
        'NEW: To find the mirror line from a point and its image, go halfway between them. The points (2, 3) and (6, 3) give the line x = 4.',
        'NEW: To describe a reflection fully, say that it is a reflection and give the equation of the mirror line. A word such as “flip” is not enough.'],
      f: [],
      ex: { q: 'The point A is (1, 4). It is reflected in the line x = 3. Write down the coordinates of the image of A.',
        steps: ['A is 3 − 1 = 2 units to the left of the line x = 3.', 'The image is 2 units to the right of the line: 3 + 2 = 5.', 'The height does not change, so the y-coordinate stays 4.'],
        a: '(5, 4)' }
    },
    'kite-move': {
      need: ['A translation moves every point of a shape the same distance in the same direction; the shape does not turn or flip.',
        'A translation is written as a column vector: the top number is the move across (negative means left) and the bottom number is the move up or down (negative means down). The column with 5 on top and −2 underneath means 5 right and 2 down.',
        'A rotation needs a centre, an angle (a quarter turn is 90°, a half turn is 180°) and a direction (clockwise or anticlockwise).',
        'NEW: A three-quarter turn is 270° clockwise, which is the same as 90° anticlockwise. A half turn is the same whichever way you turn.',
        'NEW: To rotate on a grid, use tracing paper: trace the shape, hold the centre with a pencil point and turn the paper. For example, turning the point (3, 1) through 90° clockwise about the origin (0, 0) gives (1, −3).',
        'NEW: To describe a rotation fully, give the centre, the angle and the direction. To describe a translation fully, give the column vector.',
        'NEW: Add two column vectors by adding the top numbers and adding the bottom numbers, and multiply a vector by a number by multiplying both of its numbers (Extended).'],
      f: [],
      ex: { q: 'The point A is (2, 5). It is translated by the column vector with −3 on top and 2 underneath. Find the coordinates of the image of A.',
        steps: ['The top number is −3, so move 3 to the left: 2 − 3 = −1.', 'The bottom number is 2, so move 2 up: 5 + 2 = 7.'],
        a: '(−1, 7)' }
    },
    'kite-angles': {
      need: ['Angles on a straight line add up to 180°, angles round a point add up to 360°, the angles of a triangle add up to 180° and the angles of a quadrilateral add up to 360°.',
        'NEW: Vertically opposite angles, the pairs opposite each other where two straight lines cross, are equal.',
        'NEW: Where a line crosses two parallel lines, corresponding angles are equal, alternate angles are equal and co-interior angles add up to 180°.',
        'NEW: An isosceles triangle has two equal sides and two equal angles, and an equilateral triangle has three equal sides and three angles of 60°.',
        'NEW: When a question says “give a reason”, name the rule in words, for example “angles on a straight line add up to 180°”.'],
      f: [],
      ex: { q: 'Three of the angles of a quadrilateral are 85°, 110° and 72°. Find the fourth angle.',
        steps: ['The angles of a quadrilateral add up to 360°.', '85 + 110 + 72 = 267.', '360 − 267 = 93.'],
        a: '93°' }
    },
    'kite-enlarge': {
      need: ['An enlargement multiplies every length by the scale factor from a fixed centre; angles stay the same, so the shape stays the same and only its size changes. A scale factor smaller than 1, such as 1/2, makes it smaller.',
        'NEW: To describe an enlargement fully, give the scale factor and the centre of enlargement. Find the scale factor by dividing a length on the new shape by the matching length on the original.',
        'NEW: On a coordinate grid, when the centre of enlargement is the origin (0, 0), multiply both coordinates of every corner by the scale factor. With scale factor 3, the point (2, 1) goes to (6, 3).',
        'The real length is the length on the drawing times what one unit on the drawing stands for. Work in the drawing’s units first and change units at the end: 4 squares of 10 m each is 40 m.',
        'NEW: A scale can be written as a ratio such as 1 : 50 000. It means 1 cm on the map is 50 000 cm in real life, which is 500 m.',
        'NEW: To draw something to scale, divide the real length by the scale. A 30 m wall at 1 cm to 10 m is a line 3 cm long.'],
      f: [['Length after an enlargement', 'the original length times the scale factor', 'new length = original length × scale factor', 'same unit as the original length'],
        ['Scale factor', 'the new length divided by the matching original length', 'scale factor = new length ÷ original length', 'no unit'],
        ['Real length from a scale drawing', 'the length on the drawing times what one unit on the drawing stands for', 'real length = drawing length × scale', 'a real-life unit such as m or km']],
      ex: { q: 'A map has a scale of 1 : 50 000. Two towns are 6 cm apart on the map. Work out the real distance between them in kilometres.',
        steps: ['1 cm on the map stands for 50 000 cm in real life.', '6 × 50 000 = 300 000 cm.', '300 000 cm ÷ 100 = 3000 m, and 3000 m ÷ 1000 = 3 km.'],
        a: '3 km' }
    },
    'kite-bearings': {
      need: ['A bearing is an angle measured clockwise from north and always written with three figures: 045°, 090°, 135°, 270°, and 008° rather than 8°.',
        'The eight compass points are 45° apart: north 000°, north-east 045°, east 090°, south-east 135°, south 180°, south-west 225°, west 270°, north-west 315°.',
        'The bearing back the other way differs by 180°: add 180° to a bearing below 180°, and subtract 180° from a bearing of 180° or more.',
        'NEW: “The bearing of B from A” starts at A. Put your pencil on the place that follows the word “from”, draw a north line there and measure clockwise.',
        'NEW: To draw a bearing, put the protractor’s centre on the starting point with its zero on the north line, mark the angle clockwise, then draw the line to the length the scale gives.',
        'NEW: North lines at different places are parallel, so the angle facts for parallel lines (alternate angles are equal, co-interior angles add up to 180°) help in longer bearing problems.'],
      f: [['Bearing back the other way', 'add 180° if the bearing is less than 180°; subtract 180° if it is 180° or more', 'back bearing = bearing ± 180°', '°']],
      ex: { q: 'The bearing of a lighthouse from a boat is 062°. Find the bearing of the boat from the lighthouse.',
        steps: ['The bearing back the other way is 180° different.', '062° is less than 180°, so add 180°: 62 + 180 = 242.', 'Write it with three figures: 242°.'],
        a: '242°' }
    },
    'kite-pythagoras': {
      need: ['The hypotenuse is the side opposite the right angle and is the longest side. In a right-angled triangle, the square on the hypotenuse equals the sum of the squares on the other two sides.',
        'NEW: Write it with letters, c² = a² + b², where c is the hypotenuse. To find the hypotenuse, add the squares of the two shorter sides, then use the square root key on a calculator, rounding as the question says.',
        'NEW: To find a shorter side, subtract: a² = c² − b². Take the square of the other shorter side away from the square of the hypotenuse, then find the square root.',
        'NEW: Test for a right angle: if the squares of the two shorter sides add up to the square of the longest side, the triangle is right-angled. For 5, 12 and 13: 25 + 144 = 169, so it is.',
        'NEW: For a real-life problem (a ladder, a gate, a diagonal path), sketch the right-angled triangle first and mark the hypotenuse before you start.'],
      f: [['The hypotenuse', 'add the squares of the two shorter sides, then take the square root', 'c = √(a² + b²)', 'same unit as the sides'],
        ['A shorter side', 'take the square of the other shorter side away from the square of the hypotenuse, then take the square root', 'a = √(c² − b²)', 'same unit as the sides']],
      ex: { q: 'A ladder 6.5 m long leans against a vertical wall. The foot of the ladder is 2.5 m from the wall on level ground. Work out how high up the wall the ladder reaches.',
        steps: ['The ladder is the hypotenuse, opposite the right angle where the wall meets the ground.', 'height² = 6.5² − 2.5² = 42.25 − 6.25 = 36.', 'height = √36 = 6.'],
        a: '6 m' }
    }
  },

  practice: {
    'kite-reflect': [
      { t: 'State what happens to a point that lies on the mirror line when a shape is reflected.', m: 1, ms: ['It does not move: its image is the point itself'] },
      { t: 'A triangle has corners A (1, 1), B (4, 1) and C (1, 3). The triangle is reflected in the line y = 5. Write down the coordinates of the images of A, B and C.', m: 2,
        ms: ['uses the distance from the line: A and B are 4 below y = 5 and C is 2 below', 'A′ = (1, 9), B′ = (4, 9) and C′ = (1, 7)'], note: 'Give 1 mark for two images right.' },
      { t: 'The point P is (5, 1). After a reflection its image is the point (5, 7). Find the equation of the mirror line.', m: 2,
        ms: ['the mirror line is horizontal and halfway between 1 and 7', 'y = 4'] }
    ],
    'kite-move': [
      { t: 'Write down, as a column vector with the move across on top and the move up underneath, the translation that slides a shape 5 squares to the right and 2 squares down.', m: 1,
        ms: ['5 on top and −2 underneath'] },
      { t: 'The point A is (4, 3). It is translated by the column vector with −5 on top and 2 underneath. Find the coordinates of the image of A.', m: 2,
        ms: ['4 − 5 and 3 + 2', '(−1, 5)'] },
      { t: 'The point P is (3, 1). It is rotated through 90° clockwise about the origin (0, 0). Find the coordinates of the image of P.', m: 2,
        ms: ['a quarter turn clockwise: 3 across and 1 up becomes 1 across and 3 down (or a correct method with tracing paper)', '(1, −3)'] }
    ],
    'kite-angles': [
      { t: 'Two straight lines cross. One of the angles made is 64°. Write down the size of the angle vertically opposite it.', m: 1, ms: ['64°'] },
      { t: 'Calculate the third angle of a triangle whose other two angles are 47° and 85°.', m: 2, ms: ['47 + 85 = 132', '180 − 132 = 48°'] },
      { t: 'A round cake is cut by straight cuts through the centre into pieces. Three pieces have angles of 120°, 90° and 85°. The rest is one piece. Work out the angle of that piece.', m: 2,
        ms: ['120 + 90 + 85 = 295', '360 − 295 = 65°'] }
    ],
    'kite-enlarge': [
      { t: 'A triangle has a side of 6 cm. The triangle is enlarged by scale factor 4. Find the length of the matching side of the enlarged triangle.', m: 1, ms: ['24 cm'] },
      { t: 'A map has a scale of 1 : 25 000. A path is 4 cm long on the map. Work out the real length of the path in metres.', m: 2,
        ms: ['4 × 25 000 = 100 000 cm', '1000 m'] },
      { t: 'A shape is enlarged. A side of 5 cm on the original is 20 cm long on the enlarged shape. Find the scale factor. Then work out the length on the enlarged shape of a side that is 7 cm on the original.', m: 2,
        ms: ['scale factor = 20 ÷ 5 = 4', '7 × 4 = 28 cm'] }
    ],
    'kite-bearings': [
      { t: 'Write the bearing 8° using three digits, the usual way of writing a bearing.', m: 1, ms: ['008°'] },
      { t: 'The bearing of village B from village A is 072°. Find the bearing of village A from village B.', m: 2, ms: ['adds 180° to 072°', '252°'] },
      { t: 'A boat is sailing on a bearing of 300°. It turns clockwise through 120°. Find the new bearing of the boat, using three digits.', m: 2,
        ms: ['300 + 120 = 420', '420 − 360 = 060°'] }
    ],
    'kite-pythagoras': [
      { t: 'Name the longest side of a right-angled triangle.', m: 1, ms: ['the hypotenuse'] },
      { t: 'A right-angled triangle has two shorter sides of 9 cm and 12 cm. Calculate the length of the hypotenuse.', m: 2,
        ms: ['9² + 12² = 81 + 144 = 225', '√225 = 15 cm'] },
      { t: 'A cable 13 m long is fixed from the top of a vertical pole to the level ground 5 m from the foot of the pole. Calculate the height of the pole.', m: 2,
        ms: ['13² − 5² = 169 − 25 = 144', '√144 = 12 m'] }
    ]
  }
};
