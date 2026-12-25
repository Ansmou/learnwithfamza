/* Search-friendly name and web address for every chapter, keyed by the chapter id in the lab.
   h = the topic as people search for it; slug = the page address. Edit here, then run: node tools/build.js */
module.exports = {
  physics: {
    label: 'Physics', lab: 'Physics', labUrl: '/physics-lab/', icon: '🔬',
    codes: 'O Level Physics 5054 · IGCSE Physics 0625', olevel: '5054', igcse: '0625',
    host: "Khala Zara's rooftop workshop",
    /* the chapter a new learner begins with (shown as "Start here" and on the front page), and the suggested age of every chapter */
    start: 'speed-race', ages: require('./physics-ages.js'),
    worlds: {
      mfe: 'Move, Push & Power', heat: 'Hot & Tiny', wave: 'Waves, Light & Sound', elec: 'Sparks & Magnets',
      atom: 'Inside the Atom', space: 'Space', sci: 'Scientist Skills'
    },
    /* Cambridge IGCSE Physics 0625 section names; the chapter "room" is the section number */
    sections: {
      '1': 'Motion, forces and energy', '1.1': 'Physical quantities and measurement', '1.2': 'Motion', '1.3': 'Mass and weight',
      '1.4': 'Density', '1.5': 'Forces', '1.6': 'Momentum', '1.7': 'Energy, work and power', '1.8': 'Pressure',
      '2': 'Thermal physics', '2.1': 'Kinetic particle model of matter', '2.2': 'Thermal properties and temperature', '2.3': 'Transfer of thermal energy',
      '3': 'Waves', '3.1': 'General properties of waves', '3.2': 'Light', '3.3': 'Electromagnetic spectrum', '3.4': 'Sound',
      '4': 'Electricity and magnetism', '4.1': 'Simple magnetism', '4.2': 'Electrical quantities', '4.3': 'Electric circuits', '4.4': 'Electrical safety', '4.5': 'Electromagnetic effects',
      '5': 'Nuclear physics', '5.1': 'The nuclear model of the atom', '5.2': 'Radioactivity',
      '6': 'Space physics', '6.1': 'Earth and the Solar System', '6.2': 'Stars and the Universe',
      'S': 'Experimental skills', 'S.1': 'Planning a fair test', 'S.2': 'Measuring and repeating', 'S.3': 'Graphs and conclusions'
    },
    chapters: {
      'speed-race': { slug: 'speed-distance-time', h: 'Speed, Distance and Time' },
      'dt-trail': { slug: 'distance-time-graphs', h: 'Distance-Time Graphs' },
      'ramp-roll': { slug: 'acceleration', h: 'Acceleration and Deceleration' },
      'tug-war': { slug: 'balanced-forces-resultant-force', h: 'Balanced Forces and Resultant Force' },
      'mass-weight': { slug: 'mass-and-weight', h: 'Mass and Weight' },
      'density-float': { slug: 'density-float-or-sink', h: 'Density: Why Things Float or Sink' },
      'pressure-mud': { slug: 'pressure', h: 'Pressure (and Pressure in Water)' },
      'momentum-crash': { slug: 'momentum', h: 'Momentum and Collisions' },
      'energy-tick': { slug: 'energy-and-work-done', h: 'Energy and Work Done' },
      'power-winch': { slug: 'power-and-efficiency', h: 'Power and Efficiency' },
      'hot-particles': { slug: 'particle-model-solids-liquids-gases', h: 'The Particle Model: Solids, Liquids and Gases' },
      'hot-expand': { slug: 'thermal-expansion', h: 'Thermal Expansion and Contraction' },
      'hot-conduct': { slug: 'conduction-conductors-insulators', h: 'Conduction: Conductors and Insulators' },
      'hot-convect': { slug: 'convection', h: 'Convection Currents' },
      'hot-radiate': { slug: 'thermal-radiation-infrared', h: 'Thermal Radiation (Infrared)' },
      'wave-rope': { slug: 'waves-amplitude-wavelength-frequency', h: 'Waves: Amplitude, Wavelength and Frequency' },
      'light-mirror': { slug: 'reflection-of-light', h: 'Reflection of Light and Plane Mirrors' },
      'light-bend': { slug: 'refraction-of-light', h: 'Refraction of Light' },
      'light-rainbow': { slug: 'dispersion-prism-spectrum', h: 'Dispersion: How a Prism Makes a Rainbow' },
      'wave-spectrum': { slug: 'electromagnetic-spectrum', h: 'The Electromagnetic Spectrum' },
      'sound-echo': { slug: 'sound-and-echoes', h: 'Sound, Pitch, Loudness and Echoes' },
      'elec-static': { slug: 'static-electricity', h: 'Static Electricity and Charge' },
      'elec-circuit': { slug: 'electric-circuits-and-current', h: 'Electric Circuits and Current' },
      'elec-magnet': { slug: 'magnets-and-magnetic-fields', h: 'Magnets and Magnetic Fields' },
      'elec-electromagnet': { slug: 'electromagnets', h: 'Electromagnets' },
      'elec-voltage': { slug: 'voltage-and-resistance', h: 'Voltage and Resistance' },
      'elec-series': { slug: 'series-and-parallel-circuits', h: 'Series and Parallel Circuits' },
      'elec-motor': { slug: 'electric-motor', h: 'The Electric Motor (the Motor Effect)' },
      'elec-generator': { slug: 'electromagnetic-induction-generators', h: 'Electromagnetic Induction and Generators' },
      'elec-ac': { slug: 'ac-and-dc', h: 'Alternating Current (AC) and Direct Current (DC)' },
      'elec-transformer': { slug: 'transformers', h: 'Transformers: Step-Up and Step-Down' },
      'elec-switches': { slug: 'ldr-thermistor-relay', h: 'Sensors and Relays: LDR and Thermistor' },
      'elec-safety': { slug: 'electrical-safety-fuses-earth-wire', h: 'Electrical Safety: Fuses and the Earth Wire' },
      'atom-speck': { slug: 'atoms-and-elements', h: 'Atoms and Elements' },
      'atom-inside': { slug: 'structure-of-the-atom', h: 'Inside the Atom: Protons, Neutrons and Electrons' },
      'atom-twins': { slug: 'isotopes', h: 'Isotopes and Mass Number' },
      'atom-clicks': { slug: 'background-radiation', h: 'Background Radiation and the Geiger Counter' },
      'atom-rays': { slug: 'alpha-beta-gamma', h: 'Alpha, Beta and Gamma Radiation' },
      'atom-halflife': { slug: 'half-life', h: 'Radioactive Decay and Half-Life' },
      'atom-safety': { slug: 'radiation-safety', h: 'Ionising Radiation: Dangers and Safe Use' },
      'space-day': { slug: 'earth-rotation-day-and-night', h: "Day and Night: the Earth's Rotation" },
      'space-season': { slug: 'orbit-and-seasons', h: "Orbits and Seasons: Why the Earth's Tilt Matters" },
      'space-moon': { slug: 'moon-phases-and-eclipses', h: 'Phases of the Moon and Eclipses' },
      'space-planets': { slug: 'solar-system-planets', h: 'The Solar System and the Planets' },
      'space-sun': { slug: 'the-sun-and-nuclear-fusion', h: 'The Sun: a Star Powered by Fusion' },
      'space-stars': { slug: 'light-years-life-cycle-of-stars', h: 'Light-Years and the Life Cycle of a Star' },
      'space-universe': { slug: 'galaxies-big-bang-red-shift', h: 'Galaxies, the Big Bang and Red-Shift' },
      'sci-measure': { slug: 'units-and-reading-scales', h: 'Units and Reading Scales Accurately' },
      'sci-repeat': { slug: 'mean-and-anomalies', h: 'Repeat Readings, the Mean and Anomalies' },
      'sci-pendulum': { slug: 'pendulum-period', h: 'The Pendulum and Its Period' },
      'sci-fair': { slug: 'fair-test-variables', h: 'Fair Tests and Variables' },
      'sci-graph': { slug: 'graphs-line-of-best-fit', h: 'Graphs and the Line of Best Fit' },
      'sci-evidence': { slug: 'evidence-and-conclusions', h: 'Evidence, Hypotheses and Conclusions' }
    }
  },
  maths: {
    label: 'Maths', lab: 'Maths', labUrl: '/maths-lab/', icon: '🔦',
    codes: 'O Level Mathematics 4024 · IGCSE Mathematics 0580', olevel: '4024', igcse: '0580',
    host: 'Pebblewick Harbour',
    start: 'num-place',
    /* the seven worlds of Maths Lab, in story order (the progress page uses these names) */
    worlds: { number: 'The Lighthouse Locks', market: 'Market Day', measure: 'The Sandcastle Contest', fair: 'The Summer Fair',
      balloon: 'The Runaway Balloon', recipe: 'The Secret Recipe', kites: 'The Kite Festival' },
    /* The Maths Lab rooms are chapter numbers, not syllabus sections, so each world is one theme here (not an official syllabus heading) */
    sections: { '1': 'Number', '2': 'Fractions, decimals, percentages and rounding', '3': 'Measures, shape and volume', '4': 'Data and chance',
      '5': 'Graphs, coordinates and time', '6': 'First algebra, patterns and ratio', '7': 'Transformations, angles and Pythagoras' },
    sectionOf: ep => ({ number: '1', market: '2', measure: '3', fair: '4', balloon: '5', recipe: '6', kites: '7' })[ep.world] || '1',
    inOrder: true,
    /* what the 45 chapters do NOT cover yet, taken from the Maths Lab plan; shown on the "Plan your term" page */
    coverNote: 'The stories cover the foundations of Number, Algebra, Geometry, Mensuration, Statistics and Probability, but not all of Cambridge IGCSE 0580 Core.',
    later: {
      'Number': 'calculating with fractions, indices and standard form, ratio in simplest form, percentage increase and decrease, interest',
      'Algebra': 'collecting like terms, expanding and factorising, two-step and simultaneous equations, inequalities, the nth term, graphs of functions',
      'Coordinate geometry': 'drawing straight-line graphs from equations, gradient and y = mx + c',
      'Geometry': 'angles in parallel lines, regular polygons, circle facts, constructions',
      'Mensuration': 'circles, prisms, cylinders and other solids, compound shapes',
      'Trigonometry': 'sine, cosine and tangent',
      'Probability': 'combined events and tree diagrams',
      'Statistics': 'pie charts, scatter diagrams, comparing data sets'
    },
    chapters: Object.assign({
      'num-place': { slug: 'place-value', h: 'Place Value: Hundreds, Tens and Ones' },
      'num-primes': { slug: 'factors-and-prime-numbers', h: 'Factors and Prime Numbers' },
      'num-squares': { slug: 'square-numbers-square-roots-cubes', h: 'Square Numbers, Square Roots and Cube Numbers' },
      'num-multiples': { slug: 'multiples-and-lcm', h: 'Multiples and the Lowest Common Multiple (LCM)' },
      'num-negatives': { slug: 'negative-numbers', h: 'Negative Numbers and Integers' },
      'num-order': { slug: 'order-of-operations-bodmas', h: 'Order of Operations (BODMAS / BIDMAS)' }
    }, ...[2, 3, 4, 5, 6, 7].map(n => require('./maths-w' + n + '.js').chapters))
  }
};

/* the board-coverage lines of the six World 1 chapters live in their own file (worlds 2 to 7 carry theirs in maths-wN.js) */
const board1 = require('./maths-w1-board.js');
Object.keys(board1).forEach(id => { module.exports.maths.chapters[id].board = board1[id]; });

/* Pakistan Studies Lab: written in its own file */
module.exports.pakistan = require("./pakistan.js");

/* English, Geography, Coding, Biology, Chemistry, Money, World History and Business: each in its own file, in the same shape as Pakistan Studies.
   The order of the subjects here is their order in the menus, on the front page and in the sitemap. */
module.exports.english = require('./english.js');
module.exports.geography = require('./geography.js');
module.exports.coding = require('./coding.js');
module.exports.biology = require('./biology.js');
module.exports.chemistry = require('./chemistry.js');
module.exports.money = require('./money.js');
module.exports.history = require('./history.js');
module.exports.business = require('./business.js');
module.exports.urdu = require('./urdu.js');
module.exports.arabic = require('./arabic.js');
