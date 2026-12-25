/* The "Exam-ready" level of each topic page, keyed by chapter id.
   need: what the Cambridge exam expects (a line starting "NEW: " is a syllabus point the story chapter does not teach yet,
         and "(Extended)" marks the harder Extended-tier points).
   f: formulas as [what it works out, in words, in symbols, units].
   ex: a worked example {q, steps, a}.
   Physics follows Cambridge IGCSE Physics 0625 (Core, plus Extended where marked); Maths follows IGCSE Mathematics 0580 Core.
   Checked on 25 December 2026 against 0625 for 2026 to 2028 (version 2), 0580 for 2025 to 2027 (version 3) and 0580 for 2028 to 2030 (version 2). */
module.exports = {
  /* ---------------- Physics: Motion, forces and energy ---------------- */
  'speed-race': {
    need: ['Speed is the distance travelled per unit time.', 'Average speed = total distance ÷ total time, for a whole journey with stops and changes.',
      'Use units correctly: metres (m), seconds (s), metres per second (m/s); km/h is also used.', 'Change minutes or hours into seconds before working out a speed in m/s.'],
    f: [['Speed', 'speed = distance ÷ time', 'v = s ÷ t', 'm/s']],
    ex: { q: 'A cyclist travels 1200 m in 4 minutes. What is her average speed in m/s?', steps: ['Change the time to seconds: 4 × 60 = 240 s.', 'speed = distance ÷ time = 1200 ÷ 240'], a: '5 m/s' }
  },
  'dt-trail': {
    need: ['On a distance-time graph, a horizontal line means the object is stationary (not moving).', 'A straight sloping line means a constant speed; a steeper line means a faster speed.',
      'A curved line means the speed is changing.', 'The gradient (steepness) of a distance-time graph is the speed.'],
    f: [['Speed from a distance-time graph', 'speed = gradient = change in distance ÷ change in time', 'v = Δs ÷ Δt', 'm/s']],
    ex: { q: 'A straight line on a distance-time graph goes from 0 m at 0 s to 50 m at 10 s. What is the speed?', steps: ['Change in distance = 50 − 0 = 50 m.', 'Change in time = 10 − 0 = 10 s.', 'gradient = 50 ÷ 10'], a: '5 m/s' }
  },
  'ramp-roll': {
    need: ['Acceleration is the change in velocity per unit time, measured in m/s² (Extended).', 'A deceleration (slowing down) is a negative acceleration (Extended).',
      'Velocity is speed in a given direction.', 'Speed is a scalar, with size only; velocity is a vector, with size and direction (Extended).',
      'NEW: On a speed-time graph, the area under the line is the distance travelled.',
      'NEW: On a speed-time graph, the gradient is the acceleration (Extended).',
      'NEW: Near the Earth, an object falling freely (with no air resistance) accelerates at about 9.8 m/s².'],
    f: [['Acceleration (Extended)', 'acceleration = change in velocity ÷ time taken', 'a = Δv ÷ Δt', 'm/s²']],
    ex: { q: 'A car speeds up from rest to 20 m/s in 8 s. What is its acceleration? (Extended)', steps: ['Change in velocity = 20 − 0 = 20 m/s.', 'acceleration = 20 ÷ 8'], a: '2.5 m/s²' }
  },
  'tug-war': {
    need: ['Forces are measured in newtons (N). A force can change an object’s speed, direction or shape.',
      'The resultant force is the single force with the same effect as all the forces together: add forces in the same direction, subtract opposite ones.',
      'If the forces are balanced (resultant zero), an object stays still or keeps moving at a constant speed in a straight line.',
      'A resultant force changes the velocity: it speeds the object up, slows it down or changes its direction.',
      'NEW: Friction and air resistance (drag) act against motion.',
      'NEW: A falling object reaches terminal velocity when drag balances its weight (Extended).',
      'NEW: Springs stretch when loaded; sketch, plot and read load-extension graphs.',
      'NEW: A spring obeys Hooke’s law: its load-extension graph is a straight line up to the limit of proportionality (Extended).',
      'NEW: The moment (turning effect) of a force = force × perpendicular distance from the pivot.',
      'Resultant force = mass × acceleration, F = ma (Extended).'],
    f: [['Resultant force (Extended)', 'force = mass × acceleration', 'F = m × a', 'N'], ['Moment of a force', 'moment = force × perpendicular distance from the pivot', 'moment = F × d', 'N m']],
    ex: { q: 'Two teams pull a rope: 50 N to the right and 30 N to the left. What is the resultant force?', steps: ['The forces are in opposite directions, so subtract: 50 − 30 = 20 N.', 'The bigger force is to the right.'], a: '20 N to the right' }
  },
  'mass-weight': {
    need: ['Mass is the amount of matter in an object, measured in kilograms (kg). It is the same everywhere.',
      'Weight is the gravitational force on an object, measured in newtons (N). It changes from planet to planet.',
      'Gravitational field strength g is the force per kilogram: about 9.8 N/kg on Earth (use 9.8 unless the question gives another value).',
      'Weights (and so masses) can be compared using a balance; weight is measured with a newton meter.'],
    f: [['Weight', 'weight = mass × gravitational field strength', 'W = m × g', 'N']],
    ex: { q: 'A bag has a mass of 5 kg. What is its weight on Earth (g = 9.8 N/kg) and on the Moon (g = 1.6 N/kg)?', steps: ['Earth: W = 5 × 9.8 = 49 N.', 'Moon: W = 5 × 1.6 = 8 N.', 'The mass stays 5 kg in both places.'], a: '49 N on Earth, 8 N on the Moon' }
  },
  'density-float': {
    need: ['Density is mass per unit volume, in kg/m³ or g/cm³. Water is 1 g/cm³ (1000 kg/m³).',
      'Find the volume of a regular solid by measuring (length × width × height), and of an irregular solid by displacement in a measuring cylinder.',
      'An object floats in a liquid if it is less dense than the liquid, and sinks if it is more dense.',
      'Liquids that do not mix float on each other in order of density (Extended).'],
    f: [['Density', 'density = mass ÷ volume', 'ρ = m ÷ V', 'kg/m³ or g/cm³']],
    ex: { q: 'A block has a mass of 40 g and a volume of 50 cm³. Will it float in water?', steps: ['density = 40 ÷ 50 = 0.8 g/cm³.', 'Water is 1 g/cm³, and 0.8 is less than 1.'], a: '0.8 g/cm³, so it floats' }
  },
  'pressure-mud': {
    need: ['Pressure is the force per unit area, acting at right angles to a surface. Units: pascals (Pa), where 1 Pa = 1 N/m².',
      'The same force on a smaller area gives a bigger pressure (a pin, a knife); a bigger area gives a smaller pressure (snowshoes, wide tyres).',
      'Pressure in a liquid increases with depth and with the density of the liquid, and acts in all directions.',
      'Change in liquid pressure = density × g × change in depth, Δp = ρgΔh (Extended).'],
    f: [['Pressure', 'pressure = force ÷ area', 'p = F ÷ A', 'Pa (N/m²)'], ['Pressure in a liquid (Extended)', 'change in pressure = density × g × change in depth', 'Δp = ρ × g × Δh', 'Pa']],
    ex: { q: 'A person weighing 600 N stands on shoes with a total area of 0.04 m². What pressure do they put on the floor?', steps: ['pressure = force ÷ area = 600 ÷ 0.04'], a: '15 000 Pa' }
  },
  'momentum-crash': {
    need: ['The whole of this topic is in the Extended tier.', 'Momentum = mass × velocity, measured in kg m/s. It has a direction.',
      'In a collision or explosion with no outside force, the total momentum before equals the total momentum after (conservation of momentum).',
      'Impulse = force × time = change in momentum (Extended).'],
    f: [['Momentum (Extended)', 'momentum = mass × velocity', 'p = m × v', 'kg m/s'], ['Impulse (Extended)', 'impulse = force × time = change in momentum', 'FΔt = Δ(mv)', 'N s']],
    ex: { q: 'A 2 kg trolley moving at 3 m/s hits a still 1 kg trolley and they stick together. How fast do they move off?', steps: ['Momentum before = 2 × 3 + 1 × 0 = 6 kg m/s.', 'Momentum after is the same: 6 kg m/s, carried by 2 + 1 = 3 kg.', 'velocity = 6 ÷ 3'], a: '2 m/s' }
  },
  'energy-tick': {
    need: ['Energy is stored as kinetic, gravitational potential, chemical, elastic (strain), nuclear, electrostatic and internal (thermal) energy.',
      'Energy is transferred mechanically (by forces), electrically, by heating and by waves.',
      'Energy is conserved: it is never made or destroyed, only transferred and stored in different ways.',
      'Work done = force × distance moved in the direction of the force = energy transferred, in joules (J).',
      'Kinetic energy Ek = ½mv² and change in gravitational potential energy ΔEp = mgΔh (Extended).',
      'NEW: Energy resources: fossil fuels, nuclear fuel, biofuels, wind, hydroelectric, tides, waves, geothermal and solar. Know which are renewable, and their advantages and disadvantages.',
      'NEW: The Sun is the source of energy for all our energy resources except nuclear, geothermal and tidal (Extended).'],
    f: [['Work done', 'work done = force × distance moved', 'W = F × d', 'J'], ['Kinetic energy (Extended)', 'kinetic energy = ½ × mass × speed²', 'Ek = ½ m v²', 'J'], ['Gravitational potential energy (Extended)', 'change in GPE = mass × g × change in height', 'ΔEp = m g Δh', 'J']],
    ex: { q: 'A child pushes a box with a force of 20 N for 3 m along the floor. How much work is done?', steps: ['work done = force × distance = 20 × 3'], a: '60 J' }
  },
  'power-winch': {
    need: ['Power is the work done (or energy transferred) per unit time, measured in watts (W). 1 W = 1 J/s.',
      'A more powerful machine does the same work in less time.',
      'Efficiency = useful energy (or power) output ÷ total energy (or power) input × 100% (Extended).',
      'Wasted energy usually spreads into the surroundings as thermal energy. No machine is 100% efficient.'],
    f: [['Power', 'power = work done ÷ time taken = energy transferred ÷ time', 'P = W ÷ t = ΔE ÷ t', 'W'], ['Efficiency (Extended)', 'efficiency = useful output ÷ total input × 100%', '', '% (no unit)']],
    ex: { q: 'A motor lifts a load using 2000 J of energy in 10 s, and 1500 J of that ends up as useful energy. Find its power input and, for Extended, its efficiency.', steps: ['power = 2000 ÷ 10 = 200 W.', 'efficiency = 1500 ÷ 2000 × 100% = 75%.'], a: '200 W, 75% efficient' }
  },
  /* ---------------- Thermal physics ---------------- */
  'hot-particles': {
    need: ['Solids: particles close together in a regular pattern, vibrating on the spot. Liquids: close together, moving past each other. Gases: far apart, moving fast and randomly.',
      'A higher temperature means the particles have more kinetic energy (they move faster) on average.',
      'Melting, boiling, evaporation, condensing and freezing are changes of state; the temperature stays the same while a pure substance melts or boils. Water melts at 0 °C and boils at 100 °C.',
      'NEW: Evaporation happens at the surface at any temperature; the faster particles escape, so the liquid left behind cools.',
      'NEW: A gas exerts pressure because its particles hit the walls; heating a gas in a closed container raises its pressure.',
      'NEW: Specific heat capacity is the energy needed to raise the temperature of 1 kg of a substance by 1 °C, c = ΔE ÷ (mΔθ) (Extended).'],
    f: [['Specific heat capacity (Extended)', 'energy = mass × specific heat capacity × temperature change', 'ΔE = m c Δθ', 'J']],
    ex: { q: 'How much energy heats 2 kg of water by 10 °C? (c for water = 4200 J/(kg °C)) (Extended)', steps: ['ΔE = m × c × Δθ = 2 × 4200 × 10'], a: '84 000 J' }
  },
  'hot-expand': {
    need: ['Solids, liquids and gases expand when heated and contract when cooled.',
      'For the same rise in temperature, gases expand the most and solids the least (Extended).',
      'When heated, the particles move more and take up more space; the particles themselves do not get bigger (Extended).',
      'Expansion matters in everyday life: gaps in railway tracks and bridges, power lines sagging in summer, liquid-in-glass thermometers.'],
    f: [],
    ex: null
  },
  'hot-conduct': {
    need: ['Conduction is the transfer of thermal energy through a material, from hotter to colder, while the material itself stays in place. It matters most in solids.',
      'Vibrating particles pass the energy on from one to the next (Extended).',
      'Metals are good thermal conductors (free electrons also carry energy, Extended). Plastic, wood, glass and air are poor conductors: insulators.',
      'Describe an experiment comparing conductors, for example rods of different materials with wax or pins along them.'],
    f: [],
    ex: null
  },
  'hot-convect': {
    need: ['Convection is the transfer of thermal energy by the movement of a fluid (a liquid or a gas).',
      'Heated fluid expands, becomes less dense and rises; cooler, denser fluid sinks to take its place, making a convection current.',
      'Convection cannot happen in a solid. Examples: sea breezes, heaters near the floor, freezer compartments at the top of a fridge.'],
    f: [],
    ex: null
  },
  'hot-radiate': {
    need: ['Thermal radiation is infrared radiation (an electromagnetic wave). It needs no medium, so it can cross a vacuum, like sunlight crossing space.',
      'Dull black surfaces are the best absorbers and emitters of infrared; shiny white or silver surfaces are the worst (good reflectors).',
      'A hotter surface, or a bigger surface area, gives off radiation faster (Extended).',
      'Use conduction, convection and radiation to explain everyday examples such as a vacuum flask or cooking.'],
    f: [],
    ex: null
  },
  /* ---------------- Waves ---------------- */
  'wave-rope': {
    need: ['Waves transfer energy without transferring matter.',
      'Transverse waves vibrate at right angles to the direction of travel (light, water ripples); longitudinal waves vibrate along it (sound).',
      'Know amplitude, wavelength, frequency (in hertz, Hz), crest, trough and wavefront.',
      'Wave speed = frequency × wavelength.',
      'NEW: Waves can be reflected, refracted and diffracted (spreading out through a gap or past an edge), shown with a ripple tank.'],
    f: [['Wave speed', 'wave speed = frequency × wavelength', 'v = f λ', 'm/s']],
    ex: { q: 'A water wave has a frequency of 2 Hz and a wavelength of 0.5 m. What is its speed?', steps: ['v = f × λ = 2 × 0.5'], a: '1 m/s' }
  },
  'light-mirror': {
    need: ['The angle of incidence equals the angle of reflection, both measured from the normal (a line at 90° to the mirror).',
      'An image in a plane mirror is the same size, upright, as far behind the mirror as the object is in front, virtual, and laterally inverted (left and right swapped).',
      'Draw ray diagrams for reflection in a plane mirror (Extended).'],
    f: [['Law of reflection', 'angle of incidence = angle of reflection', 'i = r', 'degrees']],
    ex: { q: 'A ray hits a mirror at 35° to the normal. What is the angle of reflection, and the angle between the reflected ray and the mirror?', steps: ['Angle of reflection = angle of incidence = 35°.', 'The normal is at 90° to the mirror, so the angle to the mirror = 90 − 35 = 55°.'], a: '35° to the normal, 55° to the mirror' }
  },
  'light-bend': {
    need: ['Refraction is the change of direction when light passes from one medium into another, because its speed changes.',
      'Entering a slower (denser) medium such as glass or water, light bends towards the normal; leaving it, light bends away. Light along the normal does not bend.',
      'NEW: Total internal reflection happens inside glass or water, at the boundary with air, when the angle of incidence is bigger than the critical angle (optical fibres use it to carry signals, Extended).',
      'NEW: A thin converging lens brings parallel rays to a principal focus; know focal length and how to draw ray diagrams.',
      'Refractive index n = sin i ÷ sin r, and n = 1 ÷ sin c (Extended).'],
    f: [['Refractive index (Extended)', 'refractive index = sin(angle of incidence) ÷ sin(angle of refraction)', 'n = sin i ÷ sin r', 'no unit'], ['Critical angle (Extended)', 'refractive index = 1 ÷ sin(critical angle)', 'n = 1 ÷ sin c', 'no unit']],
    ex: { q: 'Light enters glass at an angle of incidence of 45° and refracts at 28°. Find the refractive index. (Extended)', steps: ['sin 45° = 0.707 and sin 28° = 0.469.', 'n = 0.707 ÷ 0.469'], a: 'about 1.5' }
  },
  'light-rainbow': {
    need: ['White light is a mixture of colours. A prism splits (disperses) it into a spectrum.',
      'The order is red, orange, yellow, green, blue, indigo, violet: from lowest to highest frequency (longest to shortest wavelength). Violet is refracted the most and red the least.',
      'Light of a single frequency (one colour) is called monochromatic (Extended).'],
    f: [],
    ex: null
  },
  'wave-spectrum': {
    need: ['In order of increasing frequency (decreasing wavelength): radio waves, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays.',
      'All electromagnetic waves are transverse and travel at the same high speed in a vacuum.',
      'That speed is 3.0 × 10⁸ m/s in a vacuum, and about the same in air (Extended).',
      'Know a use of each: radio (broadcasting), microwaves (phones, satellites, cooking), infrared (remote controls, heaters), visible (seeing, optical fibres), ultraviolet (security marking, sterilising), X-rays (medical images), gamma (sterilising, cancer treatment).',
      'Know the harm: microwaves heat tissue, infrared burns skin, ultraviolet damages eyes and skin, X-rays and gamma rays can cause cancer.'],
    f: [['Wave speed', 'speed of light = frequency × wavelength', 'c = f λ (c = 3.0 × 10⁸ m/s)', 'm/s']],
    ex: { q: 'A radio station broadcasts at 100 MHz (1.0 × 10⁸ Hz). Radio waves travel at 3.0 × 10⁸ m/s. What is the wavelength?', steps: ['λ = c ÷ f = 3.0 × 10⁸ ÷ 1.0 × 10⁸'], a: '3 m' }
  },
  'sound-echo': {
    need: ['Sound is a longitudinal wave made by vibrations. It needs a medium and cannot travel through a vacuum.',
      'Sound travels at about 330–350 m/s in air.',
      'Sound usually travels faster in liquids than in gases, and faster still in solids (Extended).',
      'A higher frequency gives a higher pitch; a bigger amplitude gives a louder sound.',
      'Humans hear from about 20 Hz to 20 000 Hz. Ultrasound is sound above 20 000 Hz.',
      'Ultrasound is used for medical scans, checking materials for cracks, and sonar depth finding (Extended).',
      'An echo is reflected sound. Distance to the wall = speed × time ÷ 2, because the sound goes there and back.'],
    f: [['Echo distance', 'distance = speed of sound × time ÷ 2', 'd = v × t ÷ 2', 'm']],
    ex: { q: 'A girl shouts at a cliff and hears the echo 0.6 s later. Sound travels at 330 m/s. How far away is the cliff?', steps: ['Total distance there and back = 330 × 0.6 = 198 m.', 'The cliff is half of that: 198 ÷ 2.'], a: '99 m' }
  },
  /* ---------------- Electricity and magnetism ---------------- */
  'elec-static': {
    need: ['There are two kinds of charge, positive and negative. Like charges repel; unlike charges attract.',
      'Rubbing two insulators together moves electrons from one to the other: the one that gains electrons becomes negative.',
      'Conductors let charge flow; insulators do not.',
      'Charge is measured in coulombs, C (Extended).',
      'A charged object is surrounded by an electric field (Extended).'],
    f: [],
    ex: null
  },
  'elec-circuit': {
    need: ['A current flows only in a complete circuit. Current is a flow of charge, measured in amperes (A) with an ammeter connected in series.',
      'In a metal, the current is carried by electrons.',
      'Draw and read circuit diagrams with the standard symbols: cell, battery, switch, lamp, resistor, ammeter, voltmeter, fuse.',
      'NEW: A diode lets current flow in one direction only; know its symbol (Extended).',
      'Charge = current × time, Q = It (Extended).'],
    f: [['Charge (Extended)', 'charge = current × time', 'Q = I × t', 'C']],
    ex: { q: 'A current of 2 A flows for 30 s. How much charge passes? (Extended)', steps: ['Q = I × t = 2 × 30'], a: '60 C' }
  },
  'elec-magnet': {
    need: ['A magnet has a north pole and a south pole. Like poles repel; unlike poles attract.',
      'Magnetic materials include iron, steel, nickel and cobalt. A magnet can induce magnetism in them.',
      'Soft iron makes a temporary magnet; steel makes a permanent magnet.',
      'Outside a magnet, the field lines go from north to south. Plot them with a compass (the lines are closest where the field is strongest, Extended).'],
    f: [],
    ex: null
  },
  'elec-electromagnet': {
    need: ['A current in a wire makes a magnetic field around it (reversing the current reverses the field, Extended).',
      'A coil (solenoid) makes a field like a bar magnet. A soft iron core makes it much stronger.',
      'An electromagnet can be switched off (it is stronger with more current or more turns, Extended).',
      'Uses: scrapyard cranes, door locks, relays, loudspeakers.'],
    f: [],
    ex: null
  },
  'elec-voltage': {
    need: ['Potential difference (voltage) is measured in volts (V) with a voltmeter connected in parallel. The e.m.f. of a source drives the current.',
      'Resistance = voltage ÷ current, measured in ohms (Ω). A longer or thinner wire has more resistance.',
      'NEW: Electrical power P = IV and energy transferred E = IVt. Electricity bills use kilowatt-hours (kWh).',
      'NEW: Know the current-voltage graphs of a resistor (straight line), a filament lamp (curve) and a diode (Extended).'],
    f: [['Resistance', 'resistance = voltage ÷ current', 'R = V ÷ I', 'Ω'], ['Electrical power', 'power = current × voltage', 'P = I × V', 'W'], ['Electrical energy', 'energy = current × voltage × time', 'E = I V t', 'J']],
    ex: { q: 'A 12 V battery is connected across a 4 Ω resistor. What current flows, and what power is transferred?', steps: ['I = V ÷ R = 12 ÷ 4 = 3 A.', 'P = I × V = 3 × 12 = 36 W.'], a: '3 A and 36 W' }
  },
  'elec-series': {
    need: ['Series: one loop. The current is the same everywhere. Total resistance R = R₁ + R₂.',
      'Parallel: separate branches. The current from the supply is bigger than the current in any one branch.',
      'In series, the voltages across the parts add up to the supply voltage. In parallel, each branch gets the full supply voltage, and the branch currents add up to the total current (Extended).',
      'Two resistors in parallel have a smaller combined resistance than either one alone.',
      'House lights are wired in parallel, so each can be switched on its own and one broken lamp does not turn off the rest.'],
    f: [['Resistors in series', 'total resistance = sum of the resistances', 'R = R₁ + R₂', 'Ω']],
    ex: { q: 'A 2 Ω and a 4 Ω resistor are in series with a 6 V battery. What current flows?', steps: ['Total resistance = 2 + 4 = 6 Ω.', 'I = V ÷ R = 6 ÷ 6'], a: '1 A' }
  },
  'elec-motor': {
    need: ['A current-carrying wire in a magnetic field feels a force. Reversing the current or the field reverses the force.',
      'A d.c. motor has a coil in a magnetic field, a split-ring commutator and brushes; the commutator reverses the current every half turn so the coil keeps turning (Extended).',
      'The motor turns faster with more current, more turns on the coil, or a stronger magnet.',
      'Fleming’s left-hand rule gives the direction of the force (Extended).'],
    f: [],
    ex: null
  },
  'elec-generator': {
    need: ['A voltage (e.m.f.) is induced when a wire moves across a magnetic field, or when the magnetic field through a coil changes.',
      'The induced voltage is bigger with faster movement, a stronger magnet, or more turns on the coil. Reversing the movement reverses it.',
      'A generator turns kinetic energy into electrical energy (an a.c. generator uses slip rings and brushes, Extended).',
      'The induced current makes a field that opposes the change that caused it (Extended).'],
    f: [],
    ex: null
  },
  'elec-ac': {
    need: ['Direct current (d.c.) flows one way only, like the current from a cell. Alternating current (a.c.) keeps reversing direction.',
      'A voltage-time graph of a.c. is a wave; for a steady d.c. supply it is a flat line (Extended).',
      'Mains electricity is a.c. (Good to know, not in the syllabus: in Pakistan and the UK it is about 230 V at 50 Hz.)',
      'A faster-turning generator gives a bigger voltage (and a higher frequency, Extended).'],
    f: [],
    ex: null
  },
  'elec-transformer': {
    need: ['A transformer has a primary coil and a secondary coil on a soft iron core. It changes the size of an alternating voltage.',
      'More turns on the secondary than the primary gives a step-up transformer; fewer gives step-down.',
      'Transformers only work with a.c. (because they need a changing magnetic field in the core, Extended).',
      'Electricity is sent across the country at a very high voltage so that the current, and the energy wasted heating the cables, is small.',
      'For an ideal transformer, power in = power out: VpIp = VsIs (Extended).'],
    f: [['Transformer turns rule', 'primary voltage ÷ secondary voltage = primary turns ÷ secondary turns', 'Vp ÷ Vs = Np ÷ Ns', 'no unit'], ['Ideal transformer (Extended)', 'power in = power out', 'Vp Ip = Vs Is', 'W']],
    ex: { q: 'A transformer has 1200 turns on the primary and 60 on the secondary. The input is 240 V. What is the output voltage?', steps: ['Vs = Vp × Ns ÷ Np = 240 × 60 ÷ 1200'], a: '12 V (a step-down transformer)' }
  },
  'elec-switches': {
    need: ['A light-dependent resistor (LDR) has a high resistance in the dark and a low resistance in bright light.',
      'A thermistor’s resistance falls as its temperature rises.',
      'A relay uses a small current in an electromagnet to switch a separate, bigger circuit on or off.',
      'NEW: A potential divider shares the supply voltage between two resistors (with an LDR or thermistor it makes a light or temperature sensor, Extended).'],
    f: [],
    ex: null
  },
  'elec-safety': {
    need: ['Hazards: damaged insulation, overheating cables (too much current), and damp conditions.',
      'A fuse in the live wire melts if the current is too big, breaking the circuit. A circuit breaker does the same job and can be reset.',
      'Choose a fuse rating just above the normal working current.',
      'The earth wire connects a metal case to earth, so a fault makes a big current flow and blows the fuse. Double-insulated appliances need no earth wire.'],
    f: [['Current from power', 'current = power ÷ voltage', 'I = P ÷ V', 'A']],
    ex: { q: 'A 920 W toaster runs on 230 V. Fuses come as 3 A, 5 A and 13 A. Which should it have?', steps: ['Normal current I = P ÷ V = 920 ÷ 230 = 4 A.', 'Pick the smallest fuse above 4 A.'], a: 'the 5 A fuse' }
  },
  /* ---------------- Nuclear physics ---------------- */
  'atom-speck': {
    need: ['All matter is made of atoms. (Good to know, not in the syllabus: an atom is about 10⁻¹⁰ m across.)', 'An element is made of only one kind of atom. (Good to know, from chemistry.)',
      'Evidence for the nuclear model came from the alpha-particle scattering experiment (Extended).'],
    f: [],
    ex: null
  },
  'atom-inside': {
    need: ['An atom has a tiny positive nucleus of protons (positive) and neutrons (no charge), with negative electrons around it.',
      'An atom has equal numbers of protons and electrons, so it is neutral overall. An atom that gains or loses electrons becomes an ion.',
      'Proton number Z = number of protons. Nucleon number A = protons + neutrons. Number of neutrons = A − Z.',
      'Write nuclides as the symbol with A on top and Z below, for example carbon-14.'],
    f: [['Neutrons in a nucleus', 'neutrons = nucleon number − proton number', 'N = A − Z', 'no unit']],
    ex: { q: 'Carbon-14 has nucleon number 14 and proton number 6. How many neutrons, protons and electrons does a neutral atom have?', steps: ['Protons = 6, and a neutral atom has 6 electrons.', 'Neutrons = 14 − 6 = 8.'], a: '6 protons, 8 neutrons, 6 electrons' }
  },
  'atom-twins': {
    need: ['Isotopes are atoms of the same element (same proton number) with different numbers of neutrons (different nucleon numbers).',
      'Isotopes of an element behave the same in chemistry, because they have the same electrons. (Good to know, not in the syllabus.)',
      'Some isotopes have unstable nuclei and are radioactive.'],
    f: [],
    ex: { q: 'Uranium-235 and uranium-238 both have 92 protons. How many neutrons does each have?', steps: ['U-235: 235 − 92 = 143 neutrons.', 'U-238: 238 − 92 = 146 neutrons.'], a: '143 and 146' }
  },
  'atom-clicks': {
    need: ['Background radiation is all around us: radon gas, rocks and buildings, cosmic rays, food and drink, and medical sources.',
      'A Geiger-Müller tube and counter detects radiation. The count rate is in counts per second or per minute.',
      'Radioactive decay is random: you cannot say when one nucleus will decay. Average the count over a long time.',
      'Subtract the background count rate to find the corrected count rate from a source (Extended).'],
    f: [['Corrected count rate (Extended)', 'corrected count rate = measured count rate − background count rate', '', 'counts/s or counts/min']],
    ex: { q: 'A counter reads 75 counts per minute near a source. The background is 15 counts per minute. What is the corrected count rate? (Extended)', steps: ['75 − 15'], a: '60 counts per minute' }
  },
  'atom-rays': {
    need: ['Alpha (α): a helium nucleus (2 protons, 2 neutrons). Most ionising, stopped by paper or a few cm of air.',
      'Beta (β): a fast electron from the nucleus. Stopped by a few mm of aluminium.',
      'Gamma (γ): an electromagnetic wave. Least ionising, reduced by thick lead or concrete.',
      'NEW: Write decay equations: in alpha decay A falls by 4 and Z by 2; in beta decay A stays the same and Z rises by 1 (Extended).'],
    f: [],
    ex: null
  },
  'atom-halflife': {
    need: ['The half-life is the time for half the unstable nuclei in a sample to decay, or for the count rate to halve.',
      'Each isotope has its own half-life, from fractions of a second to billions of years; it is not changed by temperature.',
      'Use a decay graph or repeated halving to work out what is left (if the background count has not been taken away, subtract it first, Extended).'],
    f: [],
    ex: { q: 'A sample has a count rate of 80 counts/s and a half-life of 2 hours. What is the count rate after 6 hours?', steps: ['6 hours is 3 half-lives.', '80 → 40 → 20 → 10.'], a: '10 counts/s' }
  },
  'atom-safety': {
    need: ['Ionising radiation can damage cells and DNA and can cause cancer.',
      'Move radioactive sources with tongs, keep them away from people, and store them in lead-lined boxes.',
      'Keep exposure low: spend less time near a source, stay further away, and use shielding (Extended).',
      'Uses: sterilising equipment and food, and medical treatment (gamma). Smoke alarms (alpha) and thickness monitoring (beta), and why each source is chosen, are Extended.'],
    f: [],
    ex: null
  },
  /* ---------------- Space physics ---------------- */
  'space-day': {
    need: ['The Earth spins (rotates) on its axis once in about 24 hours, which gives day and night.',
      'The Sun seems to move across the sky from east to west because the Earth rotates.'],
    f: [],
    ex: null
  },
  'space-season': {
    need: ['The Earth orbits the Sun once in about 365 days.',
      'Seasons are caused by the tilt of the Earth’s axis, not by the distance from the Sun.',
      'The Moon orbits the Earth about once a month.',
      'Average orbital speed = 2π × orbital radius ÷ orbital period (Extended).'],
    f: [['Orbital speed (Extended)', 'speed = 2π × orbit radius ÷ time for one orbit', 'v = 2πr ÷ T', 'm/s']],
    ex: { q: 'The Earth orbits 1.5 × 10¹¹ m from the Sun in one year (3.2 × 10⁷ s). Estimate its orbital speed. (Extended)', steps: ['Distance round the orbit = 2π × 1.5 × 10¹¹ ≈ 9.4 × 10¹¹ m.', 'v = 9.4 × 10¹¹ ÷ 3.2 × 10⁷'], a: 'about 3 × 10⁴ m/s (30 km/s)' }
  },
  'space-moon': {
    need: ['The Moon shines by reflected sunlight. Half of it is always lit.',
      'The phases (new, crescent, half, gibbous, full) come from how much of the lit half we can see as the Moon orbits the Earth.',
      'The Moon orbits the Earth in about one month.'],
    f: [],
    ex: null
  },
  'space-planets': {
    need: ['The Solar System has the Sun, eight planets, dwarf planets, moons, asteroids and comets.',
      'In order: Mercury, Venus, Earth, Mars (small and rocky), Jupiter, Saturn, Uranus, Neptune (gas giants).',
      'The Sun’s gravity keeps the planets in orbit.',
      'Planets further from the Sun take longer to orbit and are generally colder, though Venus is hotter than Mercury (Extended).',
      'Comets have very elongated (elliptical) orbits; they move fastest closest to the Sun (Extended).'],
    f: [],
    ex: null
  },
  'space-sun': {
    need: ['The Sun is a medium-sized star, mostly hydrogen and helium.',
      'It radiates most of its energy as infrared, visible light and ultraviolet.',
      'Stars are powered by nuclear fusion: hydrogen nuclei join to make helium, releasing energy (Extended).'],
    f: [],
    ex: null
  },
  'space-stars': {
    need: ['A light-year is a distance: how far light travels in one year (about 9.5 × 10¹⁵ m, Extended).',
      'Stars form from clouds of gas and dust (nebulae) pulled together by gravity (Extended).',
      'A star like the Sun becomes a red giant, then a white dwarf with a planetary nebula. A much bigger star becomes a red supergiant and explodes as a supernova, leaving a neutron star or a black hole (Extended).',
      'Supernova material can form new stars and planets (Extended).'],
    f: [['Distance in metres from light-years (Extended)', 'distance = light-years × 9.5 × 10¹⁵ m', '', 'm']],
    ex: { q: 'The nearest star (other than the Sun) is about 4.2 light-years away. How far is that in metres? (Extended)', steps: ['4.2 × 9.5 × 10¹⁵ m ≈ 4.0 × 10¹⁶ m.'], a: 'about 4 × 10¹⁶ m' }
  },
  'space-universe': {
    need: ['The Sun is one of many billions of stars in our galaxy, the Milky Way. The Universe has many billions of galaxies.',
      'Light from distant galaxies is red-shifted: its wavelength is stretched. This shows the Universe is expanding (further galaxies have a bigger red-shift, Extended).',
      'This is evidence for the Big Bang, about 13.8 billion years ago (the cosmic microwave background radiation is further evidence, Extended).'],
    f: [],
    ex: null
  },
  /* ---------------- Experimental skills ---------------- */
  'sci-measure': {
    need: ['Use SI units: metre (m), kilogram (kg), second (s), ampere (A), kelvin (K).',
      'Read scales at eye level, straight on, to avoid parallax errors; read a liquid level at the bottom of the meniscus.',
      'Measure a tiny length or time by measuring many and dividing (for example, 100 sheets of paper).'],
    f: [],
    ex: { q: 'A stack of 100 sheets of paper is 1.0 cm thick. How thick is one sheet?', steps: ['1.0 cm ÷ 100 = 0.01 cm.', '0.01 cm = 0.1 mm.'], a: '0.1 mm' }
  },
  'sci-repeat': {
    need: ['Repeat readings and work out the mean (add them up and divide by how many).',
      'An anomaly is a reading that does not fit the pattern. Check it, and leave it out of the mean, saying why.',
      'Repeating makes results more reliable; it does not make one reading more accurate.'],
    f: [['Mean', 'mean = sum of the readings ÷ number of readings', '', 'same unit as the readings']],
    ex: { q: 'Four times are 2.4 s, 2.6 s, 2.5 s and 3.9 s. What is the mean, leaving out the anomaly?', steps: ['3.9 s does not fit, so leave it out.', 'mean = (2.4 + 2.6 + 2.5) ÷ 3 = 7.5 ÷ 3'], a: '2.5 s' }
  },
  'sci-pendulum': {
    need: ['The period is the time for one complete swing (oscillation), there and back.',
      'Time many swings (for example 20) and divide, because reaction time spoils a single timing.',
      'The period depends on the length of the string, not on the mass of the bob (for small swings).'],
    f: [['Period', 'period = total time ÷ number of swings', 'T = t ÷ n', 's']],
    ex: { q: '20 complete swings take 30.0 s. What is the period?', steps: ['T = 30.0 ÷ 20'], a: '1.5 s' }
  },
  'sci-fair': {
    need: ['The independent variable is the one you change; the dependent variable is the one you measure.',
      'Control variables are kept the same to make it a fair test.',
      'Plan an experiment: say what you change, what you measure, what you keep the same, and how you stay safe.'],
    f: [],
    ex: null
  },
  'sci-graph': {
    need: ['Plot the independent variable on the x-axis. Label both axes with quantities and units, and choose scales that use most of the grid.',
      'Draw a smooth line or curve of best fit, not dot-to-dot.',
      'A straight line through the origin means the two quantities are directly proportional.',
      'Work out a gradient from a large triangle on the line.'],
    f: [['Gradient', 'gradient = change in y ÷ change in x', '', 'unit of y ÷ unit of x']],
    ex: null
  },
  'sci-evidence': {
    need: ['A hypothesis is an idea that can be tested. A prediction says what will happen if it is right.',
      'A conclusion must be supported by the evidence, and should say what the data shows (including any pattern).',
      'Evaluate: was the test fair, were there enough repeats, and were there anomalies?'],
    f: [],
    ex: null
  },

  /* ---------------- Maths: Number ---------------- */
  'num-place': {
    need: ['Read, write and order whole numbers and decimals using place value (thousands, hundreds, tens, ones, tenths, hundredths).',
      'Write numbers in words and in figures.',
      'Round to the nearest 10, 100 or 1000.',
      'NEW: Round to a given number of decimal places or significant figures.'],
    f: [],
    ex: { q: 'Round 3847 to the nearest hundred, and write it in words.', steps: ['The tens digit is 4, which is less than 5, so round down.', '3847 → 3800.'], a: '3800, three thousand eight hundred' }
  },
  'num-primes': {
    need: ['A factor divides a number exactly. A prime number has exactly two factors, 1 and itself (so 1 is not prime).',
      'Write a number as a product of its prime factors, using index notation.',
      'Find the highest common factor (HCF) of two numbers.'],
    f: [],
    ex: { q: 'Write 60 as a product of prime factors.', steps: ['60 = 2 × 30 = 2 × 2 × 15 = 2 × 2 × 3 × 5.', 'In index form: 2² × 3 × 5.'], a: '60 = 2² × 3 × 5' }
  },
  'num-squares': {
    need: ['Know the square numbers up to 15² = 225 and their square roots.',
      'Know the cube numbers 1, 8, 27, 64, 125 and 1000, and their cube roots.',
      'Use index notation: 5² means 5 × 5, and 2³ means 2 × 2 × 2.'],
    f: [],
    ex: { q: 'Work out √144 and 4³.', steps: ['12 × 12 = 144, so √144 = 12.', '4³ = 4 × 4 × 4 = 64.'], a: '12 and 64' }
  },
  'num-multiples': {
    need: ['The multiples of a number are its times table.',
      'The lowest common multiple (LCM) is the smallest number that is a multiple of both numbers.',
      'Use the LCM to solve “when will they next happen together?” problems.'],
    f: [],
    ex: { q: 'Two lights flash every 6 seconds and every 8 seconds. They flash together now. When do they next flash together?', steps: ['Multiples of 6: 6, 12, 18, 24 …', 'Multiples of 8: 8, 16, 24 …', 'The lowest common multiple is 24.'], a: 'after 24 seconds' }
  },
  'num-negatives': {
    need: ['Integers are whole numbers, positive, negative or zero.',
      'Order negative numbers on a number line: −7 is less than −2.',
      'Add and subtract with negative numbers, for example in temperature changes.'],
    f: [],
    ex: { q: 'The temperature is −4 °C and rises by 9 degrees. What is the new temperature?', steps: ['Start at −4 and count up 9 on the number line.', '−4 + 9 = 5.'], a: '5 °C' }
  },
  'num-order': {
    need: ['Work in the right order: brackets, then indices (powers), then × and ÷, then + and − (BIDMAS).',
      '× and ÷ have the same rank, so work left to right; the same goes for + and −.',
      'Put brackets in to change the order, and use a calculator correctly with brackets.'],
    f: [],
    ex: { q: 'Work out 3 + 4 × (6 − 2)².', steps: ['Brackets: 6 − 2 = 4.', 'Index: 4² = 16.', 'Multiply: 4 × 16 = 64.', 'Add: 3 + 64 = 67.'], a: '67' }
  }
};

/* Maths worlds 2 to 7: one file per world (tools/maths-wN.js), each with its chapters, exam-ready content and practice questions */
[2, 3, 4, 5, 6, 7].forEach(n => Object.assign(module.exports, require('./maths-w' + n + '.js').exam));
