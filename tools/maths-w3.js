/* Maths Lab world 3 (The Sandcastle Contest): data for the hub's topic pages. */
module.exports = {
  chapters: {
    'mes-units': { slug: 'metric-units-length-mass-capacity', h: 'Metric Units: Length, Mass, Capacity and Converting',
      board: { cam: ['Covers C5.1: units of mass, length and capacity, and converting between larger and smaller units'], ol: 'Mensuration', edx: 'Units and measures', ks: 'England KS1 and KS2 Years 2 to 5: choose standard units (m, cm, kg, g, l, ml), convert kilometres to metres in Year 4, and convert between metric units in Year 5.' } },
    'mes-perimeter': { slug: 'perimeter-rectangles-compound-shapes', h: 'Perimeter: Rectangles and Shapes Made from Rectangles',
      board: { cam: ['Covers C5.2: the perimeter of a rectangle'], ol: 'Mensuration', edx: 'Perimeter and area', ks: 'England KS2 Years 3 to 4: find the perimeter of simple shapes, then of rectilinear figures in centimetres and metres.' } },
    'mes-area': { slug: 'area-rectangles-triangles-compound-shapes', h: 'Area of Rectangles, Triangles and Compound Shapes',
      board: { cam: ['Covers C5.2: the area of a rectangle, with the area of a triangle as a stretch', 'Builds toward C5.5: compound shapes'], ol: 'Mensuration', edx: 'Perimeter and area', ks: 'England KS2 Years 4 to 6: find area by counting squares, then the area of rectangles in cm² and m², see that the same perimeter can give different areas, and find the area of a triangle.' } },
    'mes-angles': { slug: 'angles-acute-obtuse-reflex-straight-line', h: 'Angles: Right, Acute, Obtuse, Reflex and Angles on a Line',
      board: { cam: ['Covers C4.1: right, acute, obtuse and reflex angles, and parallel and perpendicular lines', 'Builds toward the 0580 Core section on angle facts: angles on a straight line'], ol: 'Geometry', edx: 'Angles', ks: 'England KS2 Years 3 to 5: angles as turns, right angles, half and full turns, parallel and perpendicular lines, acute and obtuse angles, then degrees, reflex angles, angles on a line and angles at a point.' } },
    'mes-symmetry': { slug: 'line-symmetry-rotational-symmetry', h: 'Line Symmetry and Rotational Symmetry (Order)',
      board: { cam: ['Covers C4.5: line symmetry and the order of rotational symmetry of 2D shapes'], ol: 'Geometry', edx: 'Symmetry', ks: 'England KS1 and KS2 Years 2 to 4: find vertical lines of symmetry, then lines of symmetry in shapes in different orientations; rotational symmetry follows in KS3.' } },
    'mes-nets': { slug: 'nets-faces-edges-vertices', h: 'Nets and Solids: Faces, Edges and Vertices',
      board: { cam: ['Covers C4.1: naming simple solids and counting their faces, edges and vertices', 'Covers C4.2: nets of solids'], ol: 'Geometry', edx: 'Three-dimensional shapes', ks: 'England KS1 and KS2 Years 2 to 6: name the faces, edges and vertices of 3D shapes, recognise 3D shapes from 2D drawings in Year 5, then build 3D shapes and make nets in Year 6.' } },
    'mes-volume': { slug: 'volume-of-a-cuboid', h: 'Volume of a Cuboid and Cubic Units',
      board: { cam: ['Covers C5.4: the volume of a cuboid', 'Covers C5.1: cubic units such as cm³'], ol: 'Mensuration', edx: 'Volume of cuboids', ks: 'England KS2 Years 5 to 6: estimate volume using 1 cm³ blocks, then find the volume of cubes and cuboids in cm³ and m³.' } }
  },

  exam: {
    'mes-units': {
      need: ['Know the metric links: 10 mm = 1 cm, 100 cm = 1 m, 1000 m = 1 km, 1000 g = 1 kg and 1000 ml = 1 l.',
        'Change units: multiply to go from a larger unit to a smaller one, and divide to go the other way (3.5 km = 3500 m and 450 ml = 0.45 l).',
        'Choose a sensible unit and make a sensible estimate (a door is about 2 m high, a bag of sugar about 1 kg).',
        'The tonne is 1000 kg. (Good to know, not in the syllabus.)',
        'NEW: Change both quantities to the same unit before adding or comparing them (2.5 km + 400 m = 2500 m + 400 m = 2900 m).',
        'NEW: Link capacity and volume: 1 ml = 1 cm³, so 1 l = 1000 cm³.',
        'NEW: Area units change by the square of the length factor: 1 m² = 100 cm × 100 cm = 10 000 cm².'],
      f: [],
      ex: { q: 'A jug holds 1.5 litres. A glass holds 250 ml. How many full glasses can be filled from the jug?',
        steps: ['Change litres to millilitres: 1.5 × 1000 = 1500 ml.', 'Divide: 1500 ÷ 250 = 6.'], a: '6 glasses' }
    },
    'mes-perimeter': {
      need: ['The perimeter is the total distance round the outside of a 2D shape: add up all the sides.',
        'The perimeter of a rectangle is 2 × (length + width), because opposite sides are equal.',
        'NEW: Work backwards from a perimeter to a missing side (perimeter 30 cm and length 9 cm give width 30 ÷ 2 − 9 = 6 cm).',
        'NEW: Find the perimeter of a compound (L-shaped) shape by working out the missing side lengths from the ones given.',
        'NEW: Use perimeter in a problem, such as the cost of fencing (length of fence × cost per metre), and give the unit.'],
      f: [['Perimeter of a rectangle', 'perimeter = 2 × (length + width)', 'P = 2(l + w)', 'cm or m (any length unit)']],
      ex: { q: 'A rectangular garden is 12 m long and 7 m wide. Fencing costs £9 per metre. Work out the cost of fencing all the way round the garden.',
        steps: ['Perimeter = 2 × (12 + 7) = 2 × 19 = 38 m.', 'Cost = 38 × £9 = £342.'], a: '£342' }
    },
    'mes-area': {
      need: ['Area is the surface a shape covers, measured in square units (cm², m²), not in cm.',
        'The area of a rectangle is length × width, with both sides in the same unit.',
        'NEW: The area of any triangle is ½ × base × perpendicular height (the height meets the base at a right angle, and is not the sloping side).',
        'NEW: The area of a parallelogram is base × perpendicular height, and the area of a trapezium is ½ × (a + b) × h, where a and b are the parallel sides.',
        'Find the area of a compound shape by splitting it into rectangles and adding, or by taking a part away from a bigger rectangle.',
        'NEW: Find a missing side from an area (48 m² and length 8 m give width 6 m), and solve problems such as tins of paint or the cost of turf.'],
      f: [['Area of a rectangle', 'area = length × width', 'A = l × w', 'cm² or m²'], ['Area of a triangle', 'area = ½ × base × perpendicular height', 'A = ½ × b × h', 'cm² or m²'], ['Area of a parallelogram', 'area = base × perpendicular height', 'A = b × h', 'cm² or m²'], ['Area of a trapezium', 'area = ½ × (sum of the parallel sides) × distance between them', 'A = ½ × (a + b) × h', 'cm² or m²']],
      ex: { q: 'A wall is 6 m wide and 2.5 m high. It has a window 1.5 m wide and 1 m high. One tin of paint covers 6 m². How many tins are needed to paint the wall, but not the window?',
        steps: ['Wall: 6 × 2.5 = 15 m².', 'Window: 1.5 × 1 = 1.5 m².', 'Area to paint: 15 − 1.5 = 13.5 m².', 'Tins: 13.5 ÷ 6 = 2.25, so 3 tins are needed (a part tin cannot be bought).'], a: '3 tins' }
    },
    'mes-angles': {
      need: ['Name angles by size: acute (less than 90°), right (90°), obtuse (between 90° and 180°), straight (180°) and reflex (between 180° and 360°).',
        'Parallel lines never meet and stay the same distance apart; perpendicular lines meet at a right angle.',
        'Angles on a straight line add up to 180°, so a missing angle is 180° minus the others.',
        'NEW: Angles at a point add up to 360°, and vertically opposite angles (made where two straight lines cross) are equal.',
        'NEW: The angles in a triangle add up to 180°, and the angles in a quadrilateral add up to 360°.',
        'NEW: Measure an angle with a protractor, starting from 0° on the line and reading the correct scale.',
        'NEW: Give a reason with each angle you work out, such as "angles on a straight line add up to 180°".'],
      f: [['Angles on a straight line', 'sum of the angles = 180°', 'a + b = 180°', 'degrees'], ['Angles at a point', 'sum of the angles = 360°', 'a + b + c + … = 360°', 'degrees']],
      ex: { q: 'Three angles meet at a point. Two of them are 135° and 95°. Work out the third angle, and say whether it is acute, obtuse or reflex.',
        steps: ['Angles at a point add up to 360°.', '135° + 95° = 230°.', '360° − 230° = 130°.', '130° is between 90° and 180°, so it is obtuse.'], a: '130°, obtuse' }
    },
    'mes-symmetry': {
      need: ['A line of symmetry is a mirror line: each half is the mirror image of the other (a rectangle has 2, a square has 4, an isosceles triangle has 1).',
        'The order of rotational symmetry is the number of times a shape looks the same in one full turn (a square has order 4); a shape that matches only once has order 1.',
        'NEW: A regular polygon with n sides has n lines of symmetry and rotational symmetry of order n (an equilateral triangle has 3 and 3; a regular hexagon has 6 and 6).',
        'NEW: Know the symmetry of the common quadrilaterals: rectangle 2 lines and order 2; rhombus 2 and 2; parallelogram 0 and 2; kite 1 and 1; isosceles trapezium 1 and 1.',
        'NEW: Complete a symmetrical shape or pattern by reflecting it in a mirror line, and state the symmetry of a letter or a pattern.'],
      f: [],
      ex: { q: 'Write down the number of lines of symmetry and the order of rotational symmetry of (a) a rectangle that is not a square, (b) a regular pentagon.',
        steps: ['A rectangle folds on its two middle lines only: 2 lines of symmetry.', 'A rectangle fits onto itself after a half turn and after a full turn: order 2.', 'A regular pentagon has 5 equal sides: 5 lines of symmetry and order 5.'], a: '(a) 2 lines, order 2; (b) 5 lines, order 5' }
    },
    'mes-nets': {
      need: ['A net is a flat pattern that folds to make a solid. Decide whether a pattern folds into a closed cube: no two squares may land on the same place.',
        'Count the faces, edges and vertices of a solid: cube or cuboid 6, 12 and 8; square-based pyramid 5, 8 and 5; triangular prism 5, 9 and 6.',
        'NEW: Name the common solids: cylinder, cone and sphere as well as cube, cuboid, prism and pyramid.',
        'NEW: Know the net of each: a triangular prism is 2 triangles and 3 rectangles; a square-based pyramid is 1 square and 4 triangles; a cylinder is 2 circles and 1 rectangle.',
        'NEW: Find the surface area of a cuboid by adding the areas of all the faces of its net (5 cm by 4 cm by 3 cm: 2 × (20 + 15 + 12) = 94 cm²).'],
      f: [['Surface area of a cuboid', 'surface area = 2 × (length × width + length × height + width × height)', 'A = 2(lw + lh + wh)', 'cm² or m²']],
      ex: { q: 'A closed box is a cuboid 6 cm long, 4 cm wide and 3 cm high. Work out the total area of card needed to make the box.',
        steps: ['The net has 6 rectangles in 3 matching pairs.', 'Top and bottom: 6 × 4 = 24 cm² each, so 48 cm².', 'Front and back: 6 × 3 = 18 cm² each, so 36 cm².', 'Two ends: 4 × 3 = 12 cm² each, so 24 cm². Total: 48 + 36 + 24 = 108 cm².'], a: '108 cm²' }
    },
    'mes-volume': {
      need: ['Volume is the space inside a solid, measured in cubic units (mm³, cm³, m³).',
        'The volume of a cuboid is length × width × height (blocks in one layer × number of layers).',
        'NEW: Find a missing edge from a volume (120 cm³ with a 6 cm by 4 cm base gives height 120 ÷ 24 = 5 cm).',
        'NEW: Link volume and capacity: 1 cm³ holds 1 ml, so 1000 cm³ = 1 litre.',
        'NEW: The volume of a prism is the area of its cross-section × its length (end area 12 cm² and length 10 cm give 120 cm³).',
        'NEW: Cubic units change by the cube of the length factor: 1 m³ = 100 × 100 × 100 = 1 000 000 cm³.'],
      f: [['Volume of a cuboid', 'volume = length × width × height', 'V = l × w × h', 'cm³ or m³'], ['Volume of a prism', 'volume = area of cross-section × length', 'V = A × l', 'cm³ or m³']],
      ex: { q: 'A fish tank is a cuboid 60 cm long, 30 cm wide and 40 cm high. How many litres of water does it hold when it is full?',
        steps: ['Volume = 60 × 30 × 40 = 72 000 cm³.', '1000 cm³ = 1 litre, so 72 000 ÷ 1000 = 72.'], a: '72 litres' }
    }
  },

  practice: {
    'mes-units': [
      { t: 'Write 3.5 km in metres, and write 450 ml in litres.', m: 2, ms: ['3500 m', '0.45 l'] },
      { t: 'A parcel has a mass of 2.4 kg. A second parcel has a mass of 650 g. Work out the total mass of the two parcels, in grams.', m: 2, ms: ['2.4 kg = 2400 g', '2400 + 650 = 3050 g'] },
      { t: 'State the most sensible metric unit, mm, cm, m or km, to measure the thickness of a coin.', m: 1, ms: ['mm'] }
    ],
    'mes-perimeter': [
      { t: 'Work out the perimeter of a square with sides of 7.5 cm.', m: 1, ms: ['30 cm'] },
      { t: 'A rectangle has a perimeter of 30 cm. Its length is 9 cm. Work out its width.', m: 2, ms: ['length + width = 30 ÷ 2 = 15 cm (or 30 − 9 − 9 = 12, then ÷ 2)', 'width = 6 cm'] },
      { t: 'A patio is a rectangle 7 m by 5 m with a rectangle 3 m by 2 m cut out of one corner. Work out the length of edging needed to go all the way round the patio.', m: 2,
        ms: ['finds the missing sides (3 m, 4 m) or sees that the cut does not change the distance round', '24 m'], note: 'The sides in order are 7, 3, 3, 2, 4 and 5 metres.' }
    ],
    'mes-area': [
      { t: 'Work out the area of a triangle with base 8 cm and perpendicular height 5 cm.', m: 2, ms: ['½ × 8 × 5', '20 cm²'] },
      { t: 'Work out the area of a rectangular lawn 12 m long and 7.5 m wide.', m: 1, ms: ['90 m²'] },
      { t: 'An L-shaped plot is made from a rectangle 10 m by 6 m with a rectangle 4 m by 3 m cut away from one corner. Work out the area of the plot.', m: 3,
        ms: ['10 × 6 = 60 m²', '4 × 3 = 12 m²', '60 − 12 = 48 m²'] }
    ],
    'mes-angles': [
      { t: 'Write down the name of an angle of 62° and the name of an angle of 250°.', m: 2, ms: ['62° is acute', '250° is reflex'] },
      { t: 'Two angles lie next to each other on a straight line. One of them is 112°. Work out the other angle and give a reason for your answer.', m: 2, ms: ['180° − 112° = 68°', 'angles on a straight line add up to 180°'] },
      { t: 'The minute hand of a clock turns clockwise from the 12 to the 8. Work out the angle it turns through.', m: 2, ms: ['each number on the clock is 360° ÷ 12 = 30° apart', '8 × 30° = 240°'] }
    ],
    'mes-symmetry': [
      { t: 'Write down the number of lines of symmetry of an equilateral triangle.', m: 1, ms: ['3'] },
      { t: 'Write down the order of rotational symmetry of a rectangle that is not a square, and of a regular hexagon.', m: 2, ms: ['rectangle: order 2', 'regular hexagon: order 6'] },
      { t: 'A road sign is in the shape of a regular octagon. Write down the number of lines of symmetry and the order of rotational symmetry of the shape.', m: 2, ms: ['8 lines of symmetry', 'order 8'] }
    ],
    'mes-nets': [
      { t: 'Write down the number of faces and the number of edges of a square-based pyramid.', m: 2, ms: ['5 faces', '8 edges'] },
      { t: 'State whether six squares joined edge to edge in a straight row fold to make a cube. Give a reason for your answer.', m: 2, ms: ['no', 'the squares at the ends fold onto other squares (they overlap), so the cube is not closed'] },
      { t: 'A closed box is a cuboid 5 cm long, 4 cm wide and 3 cm high. Work out the total area of all six faces of the box.', m: 2, ms: ['2 × (5 × 4 + 5 × 3 + 4 × 3) or 20 + 20 + 15 + 15 + 12 + 12', '94 cm²'] }
    ],
    'mes-volume': [
      { t: 'A cube has edges of 4 cm. Work out its volume.', m: 1, ms: ['64 cm³'] },
      { t: 'A cuboid has a volume of 90 cm³. Its base is 6 cm by 5 cm. Work out its height.', m: 2, ms: ['base area = 6 × 5 = 30 cm² and 90 ÷ 30', 'height = 3 cm'] },
      { t: 'A sandpit is a cuboid 2.5 m long, 2 m wide and 0.4 m deep. It is filled to the top with sand. Work out the volume of sand, in cubic metres.', m: 2, ms: ['2.5 × 2 × 0.4', '2 m³'] }
    ]
  }
};
