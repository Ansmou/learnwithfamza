/* Suggested age for each Physics chapter, kept here in the hub because the Physics app has no age tags and is not edited.
   Same meaning as the Maths and Pakistan Studies tags:
     8+  = something you can watch or feel, in plain words, with little or no formula
     10+ = a formula, a graph, a tiny invisible model, or several steps of reasoning
   These are suggestions: check them against how the children actually find each chapter, then edit this file and run: node tools/build.js
   The list pages show the tag as a small chip (a chapter with no entry here simply shows none). */
module.exports = {
  /* Move, Push & Power */
  'speed-race': '8+',        /* speed = distance / time, with easy numbers */
  'dt-trail': '10+',         /* reading a distance-time graph, gradient */
  'ramp-roll': '10+',        /* acceleration: a change of speed each second */
  'tug-war': '8+',           /* balanced forces; take the smaller pull from the bigger */
  'mass-weight': '8+',       /* the Moon makes you lighter; weight = mass x 10 */
  'density-float': '10+',    /* density = mass / volume */
  'pressure-mud': '10+',     /* force / area, pascals, water pressure */
  'momentum-crash': '10+',   /* mass x velocity, sharing momentum in a crash */
  'energy-tick': '10+',      /* work = force x distance, joules */
  'power-winch': '10+',      /* power and efficiency, percentages */
  /* Hot & Tiny */
  'hot-particles': '8+',     /* solid, liquid, gas as dancing particles */
  'hot-expand': '8+',
  'hot-conduct': '8+',
  'hot-convect': '8+',
  'hot-radiate': '8+',
  /* Waves, Light & Sound */
  'wave-rope': '10+',        /* amplitude, wavelength, frequency, hertz */
  'light-mirror': '8+',
  'light-bend': '8+',        /* the bent straw: watch it first, the why can wait */
  'light-rainbow': '8+',
  'wave-spectrum': '10+',    /* the whole electromagnetic family */
  'sound-echo': '8+',
  /* Sparks & Magnets, Motors & Dynamos */
  'elec-static': '8+',
  'elec-circuit': '8+',
  'elec-magnet': '8+',
  'elec-electromagnet': '10+',
  'elec-voltage': '10+',
  'elec-series': '10+',
  'elec-motor': '10+',
  'elec-generator': '10+',
  'elec-ac': '10+',
  'elec-transformer': '10+',
  'elec-switches': '10+',
  'elec-safety': '10+',
  /* Inside the Atom */
  'atom-speck': '8+',
  'atom-inside': '10+',
  'atom-twins': '10+',
  'atom-clicks': '10+',
  'atom-rays': '10+',
  'atom-halflife': '10+',
  'atom-safety': '10+',
  /* Space */
  'space-day': '8+',
  'space-season': '8+',
  'space-moon': '8+',
  'space-planets': '8+',
  'space-sun': '10+',        /* nuclear fusion */
  'space-stars': '10+',      /* light-years, life of a star */
  'space-universe': '10+',   /* Big Bang, red-shift */
  /* Scientist Skills */
  'sci-measure': '8+',
  'sci-repeat': '10+',       /* the mean and anomalies */
  'sci-pendulum': '8+',      /* hands-on: time many swings */
  'sci-fair': '8+',
  'sci-graph': '10+',        /* line of best fit, proportional */
  'sci-evidence': '10+'      /* hypothesis, conclusion */
};
