/* Exam-style practice for the "Exam-ready" level of each topic page, keyed by chapter id (like exam.js).
   Original questions written for this site in the style of Cambridge papers. They are NOT copied from past papers.
   Each question:
     t:    the question, starting with a Cambridge command word (State, Describe, Explain, Calculate; in Maths: Write down, Work out, Find)
     m:    marks
     ms:   the mark scheme, one point per mark; a point worth more than one mark is written [text, marks]
     any:  for "any N from" questions: the number of marks, with ms listing the acceptable points
     note: an extra line for the marker (not counted)
     ext:  true for an Extended-tier question
   The build checks that the marks add up. Core questions come first on the page.
   Every number here was worked out again by hand when it was written: if you change a number, change the answer too.
   Physics follows Cambridge IGCSE Physics 0625; Maths follows IGCSE Mathematics 0580 Core (checked on 25 December 2026: see exam.js). */
module.exports = {
  /* ---------------- Physics: Motion, forces and energy ---------------- */
  'speed-race': [
    { t: 'State the equation that links average speed, total distance and total time.', m: 1, ms: ['average speed = total distance ÷ total time'] },
    { t: 'Calculate the average speed of a runner who runs 400 m in 80 s, rests for 20 s, then jogs another 200 m in 50 s.', m: 3,
      ms: ['total distance = 400 + 200 = 600 m', 'total time = 80 + 20 + 50 = 150 s (the rest counts)', 'average speed = 600 ÷ 150 = 4 m/s'] },
    { t: 'Calculate the distance a bus travels in 2 minutes at a steady 15 m/s.', m: 2, ms: ['time = 2 × 60 = 120 s', 'distance = 15 × 120 = 1800 m'] }
  ],
  'dt-trail': [
    { t: 'Describe the motion of an object whose distance-time graph is a horizontal line.', m: 1, ms: ['it is not moving (stationary)'] },
    { t: 'A distance-time graph is a straight line from 0 m at 0 s to 60 m at 20 s. Calculate the speed.', m: 2, ms: ['speed = gradient = 60 ÷ 20', '= 3 m/s'] },
    { t: 'The same graph then stays at 60 m from 20 s to 30 s. Calculate the average speed for the whole 30 s.', m: 2, ms: ['average speed = total distance ÷ total time = 60 ÷ 30', '= 2 m/s'] }
  ],
  'ramp-roll': [
    { t: 'State the difference between speed and velocity.', m: 1, ms: ['velocity is speed in a given direction (velocity has a direction; speed does not)'] },
    { t: 'A car moves at a constant 12 m/s for 5.0 s. Calculate the distance it travels, using the area under its speed-time graph.', m: 2,
      ms: ['area = speed × time = 12 × 5.0', '= 60 m'] },
    { t: 'Calculate the acceleration of a cyclist who speeds up from 4.0 m/s to 10 m/s in 3.0 s.', m: 2, ext: true, ms: ['change in velocity = 10 − 4.0 = 6.0 m/s', 'a = 6.0 ÷ 3.0 = 2.0 m/s²'] }
  ],
  'tug-war': [
    { t: 'State what is meant by the resultant force on an object.', m: 1, ms: ['the single force that has the same effect as all the forces acting on it together'] },
    { t: 'A box is pushed with 12 N to the right while friction acts with 5 N to the left. Calculate the resultant force and state its direction.', m: 2,
      ms: ['12 − 5 = 7 N', 'to the right'] },
    { t: 'Calculate the acceleration of a 1200 kg car when the resultant force on it is 600 N.', m: 2, ext: true, ms: ['a = F ÷ m = 600 ÷ 1200', '= 0.5 m/s²'] }
  ],
  'mass-weight': [
    { t: 'State two differences between mass and weight.', m: 2, ms: ['mass is the amount of matter, in kg; weight is a force (the pull of gravity), in N', 'mass is the same everywhere; weight changes with the gravitational field strength'] },
    { t: 'Calculate the weight on Earth of a 3.5 kg bag. (g = 9.8 N/kg)', m: 2, ms: ['W = m × g = 3.5 × 9.8', '= 34.3 N (accept 34 N)'] },
    { t: 'An astronaut weighs 120 N on the Moon, where g = 1.6 N/kg. Calculate the astronaut’s mass.', m: 2, ms: ['m = W ÷ g = 120 ÷ 1.6', '= 75 kg'] }
  ],
  'density-float': [
    { t: 'A stone of mass 270 g is lowered into a measuring cylinder. The water level rises from 50 cm³ to 80 cm³. Calculate the density of the stone.', m: 3,
      ms: ['volume = 80 − 50 = 30 cm³', 'density = mass ÷ volume = 270 ÷ 30', '= 9 g/cm³'] },
    { t: 'A block of wood has a density of 0.6 g/cm³. The density of water is 1.0 g/cm³. State whether the wood floats or sinks in water, and explain your answer.', m: 2,
      ms: ['it floats', 'its density (0.6 g/cm³) is less than the density of water (1.0 g/cm³)'] },
    { t: 'Calculate the mass of 2.0 m³ of oil of density 800 kg/m³.', m: 2, ms: ['m = ρ × V = 800 × 2.0', '= 1600 kg'] }
  ],
  'pressure-mud': [
    { t: 'Explain why wearing snowshoes stops a person sinking into soft snow.', m: 2, ms: ['snowshoes have a bigger area in contact with the snow', 'the same weight over a bigger area gives a smaller pressure'] },
    { t: 'A box weighing 300 N rests on a base of area 0.50 m². Calculate the pressure it puts on the floor.', m: 2, ms: ['p = F ÷ A = 300 ÷ 0.50', '= 600 Pa'] },
    { t: 'Calculate the increase in pressure 5.0 m below the surface of water. (density of water = 1000 kg/m³, g = 9.8 N/kg)', m: 2, ext: true,
      ms: ['Δp = ρ × g × Δh = 1000 × 9.8 × 5.0', '= 49 000 Pa'] }
  ],
  'momentum-crash': [
    { t: 'Calculate the momentum of a 0.15 kg ball moving at 20 m/s.', m: 2, ext: true, ms: ['p = m × v = 0.15 × 20', '= 3.0 kg m/s'] },
    { t: 'A 1500 kg car moving at 10 m/s hits a stationary 1000 kg car. They stick together. Calculate their velocity just after the crash.', m: 3, ext: true,
      ms: ['momentum before = 1500 × 10 = 15 000 kg m/s', 'momentum after is the same, carried by 1500 + 1000 = 2500 kg', 'v = 15 000 ÷ 2500 = 6.0 m/s'] },
    { t: 'A force of 50 N acts on a trolley for 0.20 s. Calculate the change in the trolley’s momentum.', m: 2, ext: true, ms: ['change in momentum = impulse = F × Δt = 50 × 0.20', '= 10 kg m/s (or 10 N s)'] }
  ],
  'energy-tick': [
    { t: 'State two different stores of energy.', m: 2, any: 2, ms: ['kinetic', 'gravitational potential', 'chemical', 'elastic (strain)', 'nuclear', 'electrostatic', 'internal (thermal)'] },
    { t: 'Calculate the work done when a 40 N box is lifted through a height of 1.5 m.', m: 2, ms: ['W = F × d = 40 × 1.5', '= 60 J'] },
    { t: 'Calculate the kinetic energy of a 2.0 kg ball moving at 3.0 m/s.', m: 2, ext: true, ms: ['Ek = ½ × m × v² = ½ × 2.0 × 3.0²', '= 9.0 J'] }
  ],
  'power-winch': [
    { t: 'Calculate the power of a motor that does 3000 J of work in 15 s.', m: 2, ms: ['P = W ÷ t = 3000 ÷ 15', '= 200 W'] },
    { t: 'Explain why no machine is 100% efficient.', m: 2, ms: ['some of the energy is always wasted', 'usually as thermal energy spreading into the surroundings (for example because of friction)'] },
    { t: 'Each second, a lamp takes in 60 J of electrical energy and gives out 9 J as light. Calculate its efficiency.', m: 2, ext: true,
      ms: ['efficiency = useful output ÷ total input × 100% = 9 ÷ 60 × 100%', '= 15%'] }
  ],

  /* ---------------- Thermal physics ---------------- */
  'hot-particles': [
    { t: 'Describe the arrangement and the motion of the particles in a solid.', m: 2, ms: ['close together in a regular pattern', 'vibrating about fixed positions'] },
    { t: 'State what happens to the temperature of pure ice while it is melting.', m: 1, ms: ['it stays the same (at 0 °C) until all the ice has melted'] },
    { t: 'Calculate the energy needed to heat 0.50 kg of water from 20 °C to 80 °C. (specific heat capacity of water = 4200 J/(kg °C))', m: 3, ext: true,
      ms: ['temperature rise = 80 − 20 = 60 °C', 'ΔE = m × c × Δθ = 0.50 × 4200 × 60', '= 126 000 J'] }
  ],
  'hot-expand': [
    { t: 'Explain why gaps are left between the sections of a railway track.', m: 2, ms: ['the steel expands in hot weather', 'the gaps give it room, so the track does not buckle (bend)'] },
    { t: 'Describe what happens to the particles of a solid when it is heated and expands.', m: 2, ext: true, ms: ['the particles vibrate more (have more kinetic energy)', 'so they move further apart; the particles themselves do not get bigger'] },
    { t: 'State which expands the most for the same rise in temperature: a solid, a liquid or a gas.', m: 1, ext: true, ms: ['a gas'] }
  ],
  'hot-conduct': [
    { t: 'Explain why a saucepan is made of metal but has a plastic handle.', m: 2, ms: ['metal is a good thermal conductor, so energy passes quickly to the food', 'plastic is a poor conductor (an insulator), so the handle stays cool to hold'] },
    { t: 'Describe an experiment to compare how well rods of different materials conduct thermal energy.', m: 3,
      ms: ['use rods of the same length and thickness, heated equally at one end', 'stick wax (or pins held by wax) at the same distance along each rod', 'the rod where the wax melts first (the pin falls first) is the best conductor'] },
    { t: 'Explain why metals are good thermal conductors.', m: 2, ext: true, ms: ['metals have free (delocalised) electrons', 'which move through the metal and carry energy quickly, as well as the vibrating particles passing it on'] }
  ],
  'hot-convect': [
    { t: 'Explain how a heater near the floor warms the air in the whole room.', m: 3,
      ms: ['air next to the heater is heated, expands and becomes less dense', 'the warm air rises', 'cooler, denser air sinks to take its place, setting up a convection current'] },
    { t: 'State why convection cannot happen in a solid.', m: 1, ms: ['the particles of a solid cannot flow from place to place'] }
  ],
  'hot-radiate': [
    { t: 'State which surface is the best emitter of infrared radiation: dull black, shiny silver or white.', m: 1, ms: ['dull black'] },
    { t: 'Explain why thermal energy from the Sun can reach the Earth only by radiation.', m: 2, ms: ['space between the Sun and the Earth is (almost) a vacuum, so there are no particles for conduction or convection', 'infrared radiation is an electromagnetic wave and needs no medium'] },
    { t: 'Describe how a vacuum flask keeps a hot drink hot.', m: 3, any: 3,
      ms: ['the vacuum stops conduction', 'the vacuum stops convection', 'the silvered (shiny) walls reflect infrared, reducing radiation', 'the stopper stops convection (and evaporation) out of the top'] }
  ],

  /* ---------------- Waves ---------------- */
  'wave-rope': [
    { t: 'State the difference between a transverse wave and a longitudinal wave.', m: 2, ms: ['transverse: the vibrations are at right angles to the direction the wave travels', 'longitudinal: the vibrations are along (parallel to) the direction the wave travels'] },
    { t: 'Calculate the speed of a water wave with a frequency of 4.0 Hz and a wavelength of 0.25 m.', m: 2, ms: ['v = f × λ = 4.0 × 0.25', '= 1.0 m/s'] },
    { t: 'A wave on a rope travels at 6.0 m/s with a wavelength of 1.5 m. Calculate its frequency.', m: 2, ms: ['f = v ÷ λ = 6.0 ÷ 1.5', '= 4.0 Hz'] }
  ],
  'light-mirror': [
    { t: 'State the law of reflection.', m: 1, ms: ['the angle of incidence equals the angle of reflection (both measured from the normal)'] },
    { t: 'A ray of light hits a plane mirror at 50° to the mirror’s surface. Calculate the angle of reflection.', m: 2, ms: ['angle of incidence = 90 − 50 = 40° (measured from the normal)', 'angle of reflection = 40°'] },
    { t: 'Describe the image formed in a plane mirror.', m: 3, any: 3,
      ms: ['the same size as the object', 'upright', 'virtual', 'laterally inverted (left and right swapped)', 'as far behind the mirror as the object is in front'] }
  ],
  'light-bend': [
    { t: 'Describe what happens to a ray of light that passes at an angle from air into glass.', m: 2, ms: ['it slows down', 'it bends towards the normal'] },
    { t: 'State what happens to a ray of light that enters a glass block along the normal.', m: 1, ms: ['it goes straight on without changing direction'] },
    { t: 'Glass has a refractive index of 1.5. Light enters it with an angle of incidence of 30°. Calculate the angle of refraction.', m: 3, ext: true,
      ms: ['n = sin i ÷ sin r, so sin r = sin 30° ÷ 1.5', 'sin r = 0.5 ÷ 1.5 = 0.33', 'r = 19° (19.5°)'] }
  ],
  'light-rainbow': [
    { t: 'Describe what happens when a narrow beam of white light passes through a glass prism.', m: 2, ms: ['the light is refracted (changes direction)', 'each colour is refracted by a different amount, so the white light splits into a spectrum (dispersion)'] },
    { t: 'State which colour of visible light is refracted the most by a prism, and which the least.', m: 2, ms: ['violet the most', 'red the least'] },
    { t: 'State what is meant by monochromatic light.', m: 1, ext: true, ms: ['light of a single frequency (one colour)'] }
  ],
  'wave-spectrum': [
    { t: 'Write these in order of increasing frequency: ultraviolet, radio waves, X-rays, infrared.', m: 1, ms: ['radio waves, infrared, ultraviolet, X-rays'] },
    { t: 'State one use of microwaves and one harmful effect of too much exposure to them.', m: 2, ms: ['use: mobile phones, satellite TV or microwave ovens', 'harm: internal heating of body tissue'] },
    { t: 'Microwaves travel at 3.0 × 10⁸ m/s. Calculate the wavelength of microwaves with a frequency of 1.5 × 10⁹ Hz.', m: 2, ms: ['λ = v ÷ f = (3.0 × 10⁸) ÷ (1.5 × 10⁹)', '= 0.20 m'] }
  ],
  'sound-echo': [
    { t: 'Explain why sound cannot travel through a vacuum.', m: 1, ms: ['sound needs a medium: there are no particles in a vacuum to pass the vibrations on'] },
    { t: 'A student stands 165 m from a wall, claps once and hears the echo 1.0 s later. Calculate the speed of sound.', m: 3,
      ms: ['the sound travels there and back: 2 × 165 = 330 m', 'speed = distance ÷ time = 330 ÷ 1.0', '= 330 m/s'] },
    { t: 'A ship sends a pulse of ultrasound to the seabed and receives the echo 0.40 s later. Sound travels at 1500 m/s in sea water. Calculate the depth of the sea.', m: 3, ext: true,
      ms: ['distance there and back = 1500 × 0.40 = 600 m', 'divide by 2 because the pulse goes down and back up', 'depth = 300 m'] }
  ],

  /* ---------------- Electricity and magnetism ---------------- */
  'elec-static': [
    { t: 'A plastic rod becomes negatively charged when it is rubbed with a cloth. Explain how this happens.', m: 2, ms: ['electrons (negative charges) are transferred by rubbing', 'from the cloth to the rod, so the rod has more electrons than protons'] },
    { t: 'State what happens when two negatively charged rods are brought close together.', m: 1, ms: ['they repel (like charges repel)'] },
    { t: 'State the unit of electric charge.', m: 1, ext: true, ms: ['the coulomb (C)'] }
  ],
  'elec-circuit': [
    { t: 'State the name of the meter that measures current, and how it is connected in a circuit.', m: 2, ms: ['an ammeter', 'connected in series'] },
    { t: 'Explain why a lamp goes out when the switch in its circuit is opened.', m: 1, ms: ['the circuit is no longer complete, so no current flows'] },
    { t: 'Calculate the charge that flows when a current of 0.50 A flows for 2 minutes.', m: 3, ext: true, ms: ['t = 2 × 60 = 120 s', 'Q = I × t = 0.50 × 120', '= 60 C'] }
  ],
  'elec-magnet': [
    { t: 'State what happens when the north pole of one magnet is held near the north pole of another.', m: 1, ms: ['they repel'] },
    { t: 'State two magnetic materials.', m: 2, any: 2, ms: ['iron', 'steel', 'nickel', 'cobalt'] },
    { t: 'Describe how to plot the magnetic field lines around a bar magnet using a small compass.', m: 3,
      ms: ['put the compass next to the magnet and mark where its needle points', 'move the compass to the mark and repeat, then join the marks into a line', 'repeat from other starting points; arrows on the lines point from north to south'] }
  ],
  'elec-electromagnet': [
    { t: 'Explain why the core of an electromagnet is made of soft iron.', m: 2, ms: ['soft iron is easily magnetised, so it makes the field much stronger', 'it loses its magnetism when the current is switched off (it is a temporary magnet)'] },
    { t: 'Describe the shape of the magnetic field around a coil (solenoid) that carries a current.', m: 1, ms: ['the same shape as the field of a bar magnet'] },
    { t: 'State two ways to make an electromagnet stronger without changing its core.', m: 2, ext: true, ms: ['increase the current', 'increase the number of turns on the coil'] }
  ],
  'elec-voltage': [
    { t: 'A resistor has 6.0 V across it and a current of 0.30 A through it. Calculate its resistance.', m: 2, ms: ['R = V ÷ I = 6.0 ÷ 0.30', '= 20 Ω'] },
    { t: 'Calculate the power of a lamp that takes a current of 0.25 A from a 230 V supply.', m: 2, ms: ['P = I × V = 0.25 × 230', '= 57.5 W (accept 58 W)'] },
    { t: 'A 12 V motor takes a current of 2.0 A for 30 s. Calculate the energy it transfers.', m: 2, ms: ['E = I × V × t = 2.0 × 12 × 30', '= 720 J'] }
  ],
  'elec-series': [
    { t: 'A 3.0 Ω resistor and a 9.0 Ω resistor are connected in series to a 6.0 V battery. Calculate the current.', m: 3,
      ms: ['total resistance = 3.0 + 9.0 = 12 Ω', 'I = V ÷ R = 6.0 ÷ 12', '= 0.50 A'] },
    { t: 'State two advantages of connecting the lamps in a house in parallel.', m: 2, any: 2,
      ms: ['each lamp can be switched on and off on its own', 'if one lamp breaks, the others stay on', 'each lamp gets the full supply voltage'] },
    { t: 'Two branches of a parallel circuit carry 0.20 A and 0.30 A. Calculate the current from the supply.', m: 1, ext: true, ms: ['0.20 + 0.30 = 0.50 A'] }
  ],
  'elec-motor': [
    { t: 'State two ways to reverse the direction of the force on a current-carrying wire in a magnetic field.', m: 2, ms: ['reverse the current', 'reverse the magnetic field (swap the poles)'] },
    { t: 'State two ways to make a d.c. motor turn faster.', m: 2, any: 2, ms: ['a bigger current', 'more turns on the coil', 'a stronger magnet'] },
    { t: 'Explain the job of the split-ring commutator in a d.c. motor.', m: 2, ext: true, ms: ['it reverses the current in the coil every half turn', 'so the forces keep turning the coil in the same direction'] }
  ],
  'elec-generator': [
    { t: 'A coil is connected to a sensitive meter. Describe how a magnet can be used to induce a voltage in the coil.', m: 2,
      ms: ['move the magnet into or out of the coil (or move the coil)', 'the changing magnetic field through the coil induces a voltage, and the meter needle moves'] },
    { t: 'State two ways to make the induced voltage bigger.', m: 2, any: 2, ms: ['move the magnet faster', 'use a stronger magnet', 'use more turns on the coil'] },
    { t: 'State the name of the parts that connect the spinning coil of an a.c. generator to the outside circuit.', m: 1, ext: true, ms: ['slip rings (with brushes)'] }
  ],
  'elec-ac': [
    { t: 'State the difference between direct current (d.c.) and alternating current (a.c.).', m: 2, ms: ['d.c. flows in one direction only', 'a.c. keeps changing (reversing) direction'] },
    { t: 'Describe how a voltage-time graph for a.c. is different from one for d.c. from a cell.', m: 2, ext: true, ms: ['a.c.: a wave that goes above and below zero', 'd.c.: a flat (horizontal) line'] }
  ],
  'elec-transformer': [
    { t: 'A transformer has 500 turns on its primary coil and 25 turns on its secondary coil. The input is 230 V a.c. Calculate the output voltage.', m: 2,
      ms: ['Vs = Vp × Ns ÷ Np = 230 × 25 ÷ 500', '= 11.5 V'] },
    { t: 'Explain why electricity is sent across the country at a very high voltage.', m: 2, ext: true, ms: ['for the same power, a high voltage means a small current', 'a small current wastes less energy heating the cables'] },
    { t: 'An ideal transformer has an input of 240 V and 0.50 A. Its output is 12 V. Calculate the output current.', m: 2, ext: true,
      ms: ['Vp × Ip = Vs × Is, so Is = 240 × 0.50 ÷ 12', '= 10 A'] }
  ],
  'elec-switches': [
    { t: 'State what happens to the resistance of a light-dependent resistor (LDR) as the light gets brighter.', m: 1, ms: ['it decreases'] },
    { t: 'State what happens to the resistance of a thermistor as its temperature rises.', m: 1, ms: ['it decreases'] },
    { t: 'Describe how a relay lets a small current switch on a separate circuit with a big current.', m: 2,
      ms: ['the small current flows through a coil and makes an electromagnet', 'the electromagnet pulls the switch contacts of the big circuit together, closing it'] }
  ],
  'elec-safety': [
    { t: 'Explain how a fuse protects an appliance and its cable.', m: 2, ms: ['if the current is too big, the fuse wire heats up and melts', 'this breaks the circuit, so the current stops'] },
    { t: 'A 2300 W kettle runs on a 230 V supply. Fuses come in 3 A, 5 A and 13 A. Calculate the normal current and choose the fuse.', m: 3,
      ms: ['I = P ÷ V = 2300 ÷ 230', '= 10 A', 'the 13 A fuse (the smallest one above 10 A)'] },
    { t: 'Explain why an appliance with a metal case needs an earth wire.', m: 2,
      ms: ['if the live wire touches the case, a big current flows through the earth wire', 'the fuse melts and cuts off the supply, so the case does not stay live and nobody gets a shock'] }
  ],

  /* ---------------- Nuclear physics ---------------- */
  'atom-speck': [
    { t: 'Describe the structure of an atom.', m: 2, ms: ['a tiny positively charged nucleus at the centre', 'negatively charged electrons orbiting the nucleus'] },
    { t: 'In the alpha-particle scattering experiment, alpha particles were fired at thin gold foil. Describe what was seen and what each result shows about the atom.', m: 3, ext: true,
      ms: ['most went straight through: the atom is mostly empty space', 'some were deflected (changed direction): the nucleus is positively charged, so it repels them', 'very few bounced back: the nucleus is very small and holds most of the mass'] }
  ],
  'atom-inside': [
    { t: 'State the charge of a proton, a neutron and an electron.', m: 3, ms: ['proton: positive (+1)', 'neutron: no charge (0)', 'electron: negative (−1)'] },
    { t: 'A sodium nucleus has a nucleon number of 23 and a proton number of 11. State the number of neutrons, and the number of electrons in a neutral atom.', m: 2,
      ms: ['neutrons = 23 − 11 = 12', 'electrons = 11 (the same as the number of protons)'] },
    { t: 'Explain how a neutral atom becomes a positive ion.', m: 1, ms: ['it loses one or more electrons'] }
  ],
  'atom-twins': [
    { t: 'State what is meant by isotopes.', m: 2, ms: ['atoms of the same element (the same proton number)', 'with different numbers of neutrons (different nucleon numbers)'] },
    { t: 'Chlorine-35 and chlorine-37 both have a proton number of 17. Work out the number of neutrons in each.', m: 2, ms: ['chlorine-35: 35 − 17 = 18', 'chlorine-37: 37 − 17 = 20'] }
  ],
  'atom-clicks': [
    { t: 'State two sources of background radiation.', m: 2, any: 2, ms: ['radon gas in the air', 'rocks and buildings', 'cosmic rays from space', 'food and drink', 'medical sources'] },
    { t: 'Explain why a Geiger counter near the same source gives a slightly different count each minute.', m: 1, ms: ['radioactive decay is random'] },
    { t: 'A counter records 340 counts in 5 minutes near a source. The background count rate is 20 counts per minute. Calculate the corrected count rate.', m: 2, ext: true,
      ms: ['measured count rate = 340 ÷ 5 = 68 counts per minute', 'corrected = 68 − 20 = 48 counts per minute'] }
  ],
  'atom-rays': [
    { t: 'State which of alpha, beta and gamma radiation is the most ionising, and which is the most penetrating.', m: 2, ms: ['alpha is the most ionising', 'gamma is the most penetrating'] },
    { t: 'Describe what alpha, beta and gamma radiation are.', m: 3, ms: ['alpha: a helium nucleus (2 protons and 2 neutrons)', 'beta: a fast-moving electron from the nucleus', 'gamma: an electromagnetic wave'] },
    { t: 'Radium-226 (proton number 88) decays by alpha emission. State the nucleon number and the proton number of the new nucleus.', m: 2, ext: true,
      ms: ['nucleon number = 226 − 4 = 222', 'proton number = 88 − 2 = 86'] }
  ],
  'atom-halflife': [
    { t: 'State what is meant by the half-life of a radioactive isotope.', m: 1, ms: ['the time taken for half the unstable nuclei in a sample to decay (or for the count rate to halve)'] },
    { t: 'A source has a count rate of 1200 counts per minute and a half-life of 3 days. Calculate the count rate after 9 days.', m: 2,
      ms: ['9 days = 3 half-lives', '1200 → 600 → 300 → 150 counts per minute'] },
    { t: 'The count rate of a sample falls from 640 to 80 counts per minute in 24 minutes. Calculate the half-life.', m: 2,
      ms: ['640 → 320 → 160 → 80 is 3 half-lives', 'half-life = 24 ÷ 3 = 8 minutes'] }
  ],
  'atom-safety': [
    { t: 'State three ways a scientist can reduce the radiation dose they receive from a source.', m: 3, ext: true, ms: ['spend less time near it', 'stay further away (handle it with tongs)', 'use shielding (store it in a lead box)'] },
    { t: 'Explain why ionising radiation is dangerous to people.', m: 2, ms: ['it damages cells and the DNA inside them', 'this can cause cancer'] },
    { t: 'Explain why an alpha source is used in a smoke alarm.', m: 2, ext: true,
      ms: ['alpha is strongly ionising, so it ionises the air and a small current flows; smoke absorbs the alpha particles, the current falls and the alarm sounds', 'alpha has a very short range, so it cannot get out of the alarm to harm people'] }
  ],

  /* ---------------- Space physics ---------------- */
  'space-day': [
    { t: 'Explain what causes day and night.', m: 2, ms: ['the Earth spins (rotates) on its axis', 'once in about 24 hours, so each place turns to face the Sun and then away from it'] },
    { t: 'Explain why the Sun appears to move across the sky from east to west.', m: 1, ms: ['because the Earth rotates (from west to east); the Sun itself is not moving across the sky'] }
  ],
  'space-season': [
    { t: 'State the time taken for the Earth to orbit the Sun, and for the Moon to orbit the Earth.', m: 2, ms: ['about 365 days (one year)', 'about one month'] },
    { t: 'Explain why it is summer in the northern hemisphere when it is winter in the southern hemisphere.', m: 2,
      ms: ['the Earth’s axis is tilted', 'the northern hemisphere is tilted towards the Sun, so it gets more direct sunlight and longer days'] },
    { t: 'The Moon orbits the Earth at a radius of 3.8 × 10⁸ m. One orbit takes 2.4 × 10⁶ s. Calculate the Moon’s average orbital speed.', m: 2, ext: true,
      ms: ['v = 2πr ÷ T = (2 × π × 3.8 × 10⁸) ÷ (2.4 × 10⁶)', '= 990 m/s (995 m/s; accept 1.0 × 10³ m/s)'] }
  ],
  'space-moon': [
    { t: 'Explain why we can see the Moon.', m: 1, ms: ['it reflects light from the Sun (it does not give out its own light)'] },
    { t: 'Explain why the Moon seems to change shape over a month.', m: 2, ms: ['the Moon orbits the Earth about once a month', 'so we see different amounts of its sunlit half'] }
  ],
  'space-planets': [
    { t: 'State the eight planets in order, starting nearest the Sun.', m: 2, ms: ['Mercury, Venus, Earth, Mars', 'Jupiter, Saturn, Uranus, Neptune'] },
    { t: 'State what keeps the planets in orbit around the Sun.', m: 1, ms: ['the gravitational attraction (pull of gravity) of the Sun'] },
    { t: 'Describe how the speed of a comet changes during its orbit around the Sun.', m: 2, ext: true, ms: ['it speeds up as it comes closer to the Sun', 'it is fastest when nearest the Sun and slowest when furthest away'] }
  ],
  'space-sun': [
    { t: 'State the two elements the Sun is mostly made of.', m: 2, ms: ['hydrogen', 'helium'] },
    { t: 'State the three parts of the electromagnetic spectrum in which the Sun gives out most of its energy.', m: 3, ms: ['infrared', 'visible light', 'ultraviolet'] },
    { t: 'Describe how stars release energy.', m: 2, ext: true, ms: ['by nuclear fusion', 'hydrogen nuclei join to make helium nuclei'] }
  ],
  'space-stars': [
    { t: 'State what is meant by a light-year.', m: 1, ms: ['the distance light travels through space in one year'] },
    { t: 'A star is 12 light-years away. One light-year is 9.5 × 10¹⁵ m. Calculate the distance to the star in metres.', m: 2, ext: true,
      ms: ['distance = 12 × 9.5 × 10¹⁵', '= 1.1 × 10¹⁷ m (1.14 × 10¹⁷ m)'] },
    { t: 'Describe what happens to a star much more massive than the Sun when it runs out of hydrogen in its core.', m: 3, ext: true,
      ms: ['it becomes a red supergiant', 'it explodes as a supernova', 'it leaves behind a neutron star or a black hole'] }
  ],
  'space-universe': [
    { t: 'State the name of the galaxy that contains our Solar System.', m: 1, ms: ['the Milky Way'] },
    { t: 'Describe red-shift and state what it tells us about the Universe.', m: 3,
      ms: ['light from distant galaxies has a longer wavelength than expected (it is shifted towards the red end)', 'this shows the galaxies are moving away from us', 'so the Universe is expanding, which supports the Big Bang theory'] },
    { t: 'State one other piece of evidence for the Big Bang theory.', m: 1, ext: true, ms: ['cosmic microwave background radiation (CMBR)'] }
  ],

  /* ---------------- Experimental skills ---------------- */
  'sci-measure': [
    { t: 'Describe how to find the thickness of one sheet of paper using a ruler.', m: 2, ms: ['measure the thickness of a stack of many sheets (for example 200)', 'divide by the number of sheets'] },
    { t: 'Explain how to read the volume of water in a measuring cylinder accurately.', m: 2, ms: ['put your eye level with the water surface (to avoid parallax)', 'read the scale at the bottom of the meniscus'] },
    { t: 'A stack of 50 identical coins is 9.0 cm tall. Calculate the thickness of one coin in millimetres.', m: 2, ms: ['9.0 ÷ 50 = 0.18 cm', '= 1.8 mm'] }
  ],
  'sci-repeat': [
    { t: 'Calculate the mean of these lengths: 12.1 cm, 12.5 cm, 12.3 cm, 12.7 cm.', m: 2, ms: ['sum = 12.1 + 12.5 + 12.3 + 12.7 = 49.6 cm', 'mean = 49.6 ÷ 4 = 12.4 cm'] },
    { t: 'A student times a trolley four times: 8.2 s, 8.4 s, 11.9 s, 8.3 s. State which reading is anomalous, and calculate the mean of the others.', m: 3,
      ms: ['11.9 s is the anomaly', '8.2 + 8.4 + 8.3 = 24.9 s', 'mean = 24.9 ÷ 3 = 8.3 s'] },
    { t: 'State why scientists repeat their readings.', m: 1, ms: ['to make the results more reliable and to spot anomalies'] }
  ],
  'sci-pendulum': [
    { t: 'Describe how to measure the period of a pendulum accurately with a stopwatch.', m: 3,
      ms: ['time a number of complete swings (for example 20)', 'divide the total time by the number of swings', 'repeat and take the mean'] },
    { t: 'A pendulum makes 10 complete swings in 14.2 s. Calculate its period.', m: 2, ms: ['T = 14.2 ÷ 10', '= 1.42 s'] },
    { t: 'State one change that alters the period of a pendulum and one that does not.', m: 2, ms: ['changing the length of the string changes the period', 'changing the mass of the bob does not'] }
  ],
  'sci-fair': [
    { t: 'A student investigates how the height of a ramp affects the speed of a toy car at the bottom. State the independent variable, the dependent variable and one control variable.', m: 3,
      ms: ['independent: the height of the ramp', 'dependent: the speed of the car at the bottom', 'control (any one): the same car, the same ramp surface, the same starting point, the same length of ramp'] },
    { t: 'Explain why control variables are kept the same.', m: 1, ms: ['so that only the independent variable affects the result (a fair test)'] }
  ],
  'sci-graph': [
    { t: 'State two things that must be written on each axis label of a graph.', m: 2, ms: ['the quantity (what was measured)', 'its unit'] },
    { t: 'State what a straight-line graph through the origin shows about the two quantities.', m: 1, ms: ['they are directly proportional'] },
    { t: 'A straight line on a distance-time graph passes through (0 s, 0 m) and (8.0 s, 40 m). Calculate its gradient.', m: 2, ms: ['gradient = change in y ÷ change in x = 40 ÷ 8.0', '= 5.0 m/s'] }
  ],
  'sci-evidence': [
    { t: 'State what is meant by a hypothesis.', m: 1, ms: ['an idea (an explanation) that can be tested by an experiment'] },
    { t: 'A student drops a heavy ball and a light ball once each and concludes that heavier balls fall faster. Describe two ways to make the evidence stronger.', m: 2, any: 2,
      ms: ['repeat each drop several times and find the mean', 'drop both from the same height (control the variables)', 'test more balls with different masses', 'use a more accurate way of timing (for example light gates)'] }
  ],

  /* ---------------- Maths: Number (IGCSE 0580 Core) ---------------- */
  'num-place': [
    { t: 'Write 40 306 in words.', m: 1, ms: ['forty thousand, three hundred and six'] },
    { t: 'Write these numbers in order, smallest first: 0.7, 0.07, 0.71, 0.17', m: 1, ms: ['0.07, 0.17, 0.7, 0.71'] },
    { t: 'Write 26 451 correct to the nearest thousand.', m: 1, ms: ['26 000'] }
  ],
  'num-primes': [
    { t: 'Write down the prime numbers between 20 and 40.', m: 2, ms: [['23, 29, 31, 37 and no others', 2]], note: 'Give 1 mark for three of them right with no wrong numbers.' },
    { t: 'Write 84 as a product of its prime factors.', m: 2, ms: ['a correct factor tree or division, for example 84 = 2 × 42 = 2 × 2 × 21', '84 = 2² × 3 × 7 (or 2 × 2 × 3 × 7)'] },
    { t: 'Find the highest common factor (HCF) of 36 and 60.', m: 2, ms: ['36 = 2² × 3² and 60 = 2² × 3 × 5 (or both lists of factors)', 'HCF = 2² × 3 = 12'] }
  ],
  'num-squares': [
    { t: 'Write down the value of √81 and the value of 5³.', m: 2, ms: ['√81 = 9', '5³ = 125'] },
    { t: 'Write down the square number between 50 and 70.', m: 1, ms: ['64'] },
    { t: 'Work out 2³ + 3².', m: 2, ms: ['8 + 9', '= 17'] }
  ],
  'num-multiples': [
    { t: 'Write down the first five multiples of 7.', m: 1, ms: ['7, 14, 21, 28, 35'] },
    { t: 'Find the lowest common multiple (LCM) of 12 and 18.', m: 2, ms: ['lists of multiples (12, 24, 36 … and 18, 36 …) or 12 = 2² × 3, 18 = 2 × 3²', 'LCM = 36'] },
    { t: 'Bus A leaves the station every 15 minutes and bus B every 20 minutes. Both leave at 9:00 am. Find the next time they both leave together.', m: 2,
      ms: ['LCM of 15 and 20 = 60 minutes', '10:00 am'] }
  ],
  'num-negatives': [
    { t: 'Write these numbers in order, smallest first: 3, −5, 0, −1, −8', m: 1, ms: ['−8, −5, −1, 0, 3'] },
    { t: 'At midnight the temperature was −6 °C. At noon it was 4 °C. Work out the rise in temperature.', m: 1, ms: ['10 degrees (4 − (−6) = 10)'] },
    { t: 'Work out −3 − 7 and −2 + 9.', m: 2, ms: ['−3 − 7 = −10', '−2 + 9 = 7'] }
  ],
  'num-order': [
    { t: 'Work out 20 − 3 × 4.', m: 1, ms: ['8 (multiply first: 3 × 4 = 12, then 20 − 12)'] },
    { t: 'Work out (5 + 3)² ÷ 4.', m: 2, ms: ['(5 + 3)² = 8² = 64', '64 ÷ 4 = 16'] },
    { t: 'Put one pair of brackets into 2 + 3 × 4 − 1 = 19 to make it correct.', m: 1, ms: ['(2 + 3) × 4 − 1 = 19'] }
  ]
};

[2, 3, 4, 5, 6, 7].forEach(n => Object.assign(module.exports, require('./maths-w' + n + '.js').practice));
