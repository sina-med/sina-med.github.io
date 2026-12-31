/* physics1: 13 lectures, merged for upload. Edit the source files, not this one. */
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["physics1-units"] = {
 "id": "physics1-units",
 "subject": "physics1",
 "group": "General",
 "title": "Quantities, units and measurement uncertainties",
 "sourceFile": "Quantities and Units - Uncertainties (Physics, Pr. Ghfir)",
 "sourceUrl": "https://drive.google.com/file/d/1n231mJQXhCFE7ImsIDNnjJUmqiBI4LYO/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Scope and the SI base quantities",
   "html": "<p>This part of the module studies the <strong>physical and physicochemical phenomena of living organisms</strong> and the action of <strong>external physical agents</strong> (force, pressure, gravity) on them. It starts with how things are measured. A <strong>physical quantity</strong> is a characteristic of an object that can be measured, or calculated from other measurements. The International System (SI) defines <strong>7 fundamental quantities</strong>:</p><table><tr><th>Quantity</th><th>Dimension</th><th>Unit</th><th>Symbol</th></tr><tr><td>Length</td><td>L</td><td>meter</td><td>m</td></tr><tr><td>Mass</td><td>M</td><td>kilogram</td><td>kg</td></tr><tr><td>Time</td><td>T</td><td>second</td><td>s</td></tr><tr><td>Electric current intensity</td><td>I</td><td>ampere</td><td>A</td></tr><tr><td>Temperature (absolute)</td><td>θ</td><td>kelvin</td><td>K</td></tr><tr><td>Amount of substance</td><td>N</td><td>mole</td><td>mol</td></tr><tr><td>Luminous intensity</td><td>J</td><td>candela</td><td>cd</td></tr></table><p><strong>Amount of substance</strong> counts entities (atoms, molecules, ions): one mole contains <strong>Avogadro's number N = 6.022 × 10²³</strong> particles. <strong>Electric charge</strong>: the current is I = dq/dt, so dq = I·dt; its dimension is I·T and <strong>1 C = 1 A × 1 s</strong>. A <strong>force</strong> is a vector (direction and magnitude); Newton's second law gives <strong>F = m·a</strong>, dimension M·L·T⁻², unit <strong>newton, 1 N = 1 kg·m·s⁻²</strong>.</p>"
  },
  {
   "id": "s1",
   "title": "Derived quantities, dimensions and prefixes",
   "html": "<p><strong>Derived quantities</strong> are combinations of the base ones, written as a dimensional equation:</p><table><tr><th>Quantity</th><th>Unit</th><th>Expression</th></tr><tr><td>Surface</td><td>square meter</td><td>m²</td></tr><tr><td>Volume</td><td>cubic meter</td><td>m³</td></tr><tr><td>Density</td><td>kilogram per cubic meter</td><td>kg/m³, dimension M/L³</td></tr><tr><td>Velocity</td><td>meter per second</td><td>m·s⁻¹</td></tr><tr><td>Acceleration</td><td>meter per square second</td><td>m·s⁻²</td></tr><tr><td>Force</td><td>newton N</td><td>kg·m·s⁻²</td></tr><tr><td>Pressure</td><td>pascal Pa</td><td>N·m⁻²</td></tr><tr><td>Energy</td><td>joule J</td><td></td></tr><tr><td>Power</td><td>watt W</td><td>J·s⁻¹</td></tr><tr><td>Absorbed dose</td><td>gray Gy</td><td>J·kg⁻¹</td></tr><tr><td>Activity</td><td>becquerel Bq</td><td></td></tr><tr><td>Electric charge</td><td>coulomb C</td><td>A·s</td></tr><tr><td>Electrical potential</td><td>volt V</td><td>J·C⁻¹</td></tr></table><p><strong>Extensive and intensive quantities</strong>:</p><table><tr><th></th><th>Extensive</th><th>Intensive</th></tr><tr><td>Depends on the amount of matter</td><td>Yes, proportional to size; doubles when the matter doubles</td><td>No</td></tr><tr><td>Additive</td><td>Yes</td><td>No</td></tr><tr><td>Examples</td><td>Mass, volume</td><td>Temperature, density</td></tr></table><p>Mixing 100 mL at 25 °C with 200 mL at 25 °C gives 300 mL at 25 °C: the volume adds, the temperature does not.</p><p><strong>Decimal prefixes</strong>:</p><table><tr><th>Factor</th><th>Prefix</th><th>Symbol</th><th>Factor</th><th>Prefix</th><th>Symbol</th></tr><tr><td>10³</td><td>kilo</td><td>k</td><td>10⁻³</td><td>milli</td><td>m</td></tr><tr><td>10⁶</td><td>mega</td><td>M</td><td>10⁻⁶</td><td>micro</td><td>µ</td></tr><tr><td>10⁹</td><td>giga</td><td>G</td><td>10⁻⁹</td><td>nano</td><td>n</td></tr><tr><td>10¹²</td><td>tera</td><td>T</td><td>10⁻¹²</td><td>pico</td><td>p</td></tr><tr><td>10¹⁵</td><td>peta</td><td>P</td><td>10⁻¹⁵</td><td>femto</td><td>f</td></tr><tr><td>10¹⁸</td><td>exa</td><td>E</td><td>10⁻¹⁸</td><td>atto</td><td>a</td></tr></table><p>Slide note: the slide names 10¹⁵ \"Penta\" and writes kilo as \"K\"; the correct SI forms are peta and k.</p><p>A <strong>dimensional equation</strong> expresses a quantity in the base dimensions M, L, T and checks the <strong>homogeneity</strong> of a formula:</p><table><tr><th>Quantity</th><th>Dimension</th><th>Working</th></tr><tr><td>Velocity</td><td>L·T⁻¹</td><td>distance / time</td></tr><tr><td>Force</td><td>M·L·T⁻²</td><td>mass × acceleration</td></tr><tr><td>Energy, work</td><td>M·L²·T⁻²</td><td>force × distance</td></tr><tr><td>Pressure</td><td>M·L⁻¹·T⁻²</td><td>force / area</td></tr></table><p>A <strong>gradient</strong> is the variation of a parameter in space per unit length: Grad C = dC/dx = (C₂ − C₁)/dx for a concentration gradient; the same applies to volume, velocity, pressure and force.</p><p><strong>Universal entities</strong>: speed of light c ≈ 3 × 10⁸ m·s⁻¹; mass-energy equivalence E = m·c²; Planck's constant h = 6.6256 × 10⁻³⁴ J·s, with photon energy <strong>E = h·ν</strong>, proportional to the frequency. The slide prints Avogadro's number as 6.02252 × 10²³ on one page and 6.022 × 10²³ on another; the current value is 6.022 × 10²³.</p>"
  },
  {
   "id": "s2",
   "title": "Measurement uncertainties",
   "html": "<p>Any measured value, <strong>except a count</strong>, has some imprecision. The <strong>error</strong> is the difference between the measured value and the real value. Two forms exist:</p><table><tr><th></th><th>Systematic error</th><th>Random error</th></tr><tr><td>Behaviour</td><td>Always over-estimates, or always under-estimates; constant or predictable</td><td>Varies unpredictably between repeated measurements; not reproducible</td></tr><tr><td>Sources</td><td>The instrument (bad calibration) or the way it is used, for example a scale that shows grams on an empty tray</td><td>The experimenter, or a poorly defined or unstable phenomenon, for example reaction time on a stopwatch</td></tr><tr><td>Remedy</td><td>Removed by correction or recalibration</td><td>Never eliminated; reduced by repeating measurements and expressed through the uncertainty calculation</td></tr></table><p>Example of a systematic error: a scale reading 2050, 1050, 550 and 300 g for real masses of 2000, 1000, 500 and 250 g always shows <strong>+50 g</strong>, constant and predictable, so the needle must be returned to zero on the empty scale. Example of a random error: four stopwatch timings of a 9.58 s race gave 10.02, 9.32, 9.82 and 9.54 s, with errors scattered both ways.</p><table><tr><th>Systematic error type</th><th>Formula</th></tr><tr><td>Zero error (offset)</td><td>A = A₀ + K, K constant</td></tr><tr><td>Proportional error</td><td>A = A₀ + K′·A₀</td></tr><tr><td>Gain or scale error</td><td>depends on the linearity of the measured quantity</td></tr></table><p>The <strong>absolute uncertainty</strong> ΔA has the unit of the quantity. With a known real value A₀: <strong>ΔA = |A − A₀| max</strong>. Measured values 8.8, 8.5 and 9.1 (× 10⁻² mm) against a real 9.0 give errors 0.2, 0.5 and 0.1, so ΔA = 0.5 × 10⁻² mm. For a <strong>direct measurement</strong>, ΔA is either the <strong>smallest graduation</strong> of the instrument or, from n repetitions, <strong>ΔA = |Aᵢ − Aₘ| max</strong> where Aₘ = ΣAᵢ / n is the mean. Readings 9.2, 8.8 and 9.3 (× 10⁻¹ mm) have mean 9.1 and deviations 0.1, 0.3 and 0.2, so ΔA = 0.3 × 10⁻¹ mm.</p><p>The <strong>relative uncertainty</strong> ΔA/A has no unit and is usually given in percent: 23.40 ± 0.50 cm gives 0.50 / 23.40 ≈ 2%, so 23.40 ± 2%.</p><p>For <strong>indirect measurements</strong> (volume, concentration) the uncertainties propagate by differentiating the formula:</p><table><tr><th>Operation</th><th>Formula</th><th>Uncertainty</th></tr><tr><td>Sum</td><td>S = A + B</td><td>ΔS = ΔA + ΔB</td></tr><tr><td>Difference</td><td>D = A − B</td><td>ΔD = ΔA + ΔB, by convention</td></tr><tr><td>Product</td><td>P = A × B</td><td>ΔP/P = ΔA/A + ΔB/B</td></tr><tr><td>Quotient</td><td>Q = A / B</td><td>ΔQ/Q = ΔA/A + ΔB/B, by convention</td></tr></table><p>In total: <strong>absolute uncertainties add</strong> for addition and subtraction; <strong>relative uncertainties add</strong> for multiplication and division.</p>"
  }
 ],
 "exam": [
  "7 SI base units: m, kg, s, A, K, mol, cd.",
  "N = kg·m·s⁻²; Pa = N·m⁻²; J; W = J·s⁻¹; Gy = J·kg⁻¹; C = A·s; V = J·C⁻¹.",
  "Extensive (additive: mass, volume) vs intensive (temperature, pressure, concentration).",
  "Prefixes: k 10³, M 10⁶, G 10⁹; m 10⁻³, µ 10⁻⁶, n 10⁻⁹, p 10⁻¹².",
  "Dimensional equations check homogeneity: force M·L·T⁻².",
  "Gradient = change per unit distance.",
  "Systematic error: constant bias; random error: scatter, reduced by averaging.",
  "Sums: add absolute uncertainties; products/quotients: add relative ones."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "SI base quantities",
   "caption": "Seven fundamental quantities and their units. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs>",
   "parts": {
    "l": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"20\" y=\"40\" width=\"160\" height=\"55\" rx=\"10\"/>",
     "label": [
      "Length [L]:",
      "metre (m)"
     ],
     "lx": 100,
     "ly": 65.5
    },
    "m": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"195\" y=\"40\" width=\"160\" height=\"55\" rx=\"10\"/>",
     "label": [
      "Mass [M]:",
      "kilogram (kg)"
     ],
     "lx": 275,
     "ly": 65.5
    },
    "t": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"370\" y=\"40\" width=\"160\" height=\"55\" rx=\"10\"/>",
     "label": [
      "Time [T]:",
      "second (s)"
     ],
     "lx": 450,
     "ly": 65.5
    },
    "i": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"545\" y=\"40\" width=\"160\" height=\"55\" rx=\"10\"/>",
     "label": [
      "Current [I]:",
      "ampere (A)"
     ],
     "lx": 625,
     "ly": 65.5
    },
    "th": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"110\" y=\"160\" width=\"160\" height=\"55\" rx=\"10\"/>",
     "label": [
      "Temperature [θ]:",
      "kelvin (K)"
     ],
     "lx": 190,
     "ly": 185.5
    },
    "n": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"290\" y=\"160\" width=\"160\" height=\"55\" rx=\"10\"/>",
     "label": [
      "Amount [N]:",
      "mole (mol)"
     ],
     "lx": 370,
     "ly": 185.5
    },
    "j": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d9ecec\" x=\"470\" y=\"160\" width=\"180\" height=\"55\" rx=\"10\"/>",
     "label": [
      "Luminous intensity [J]:",
      "candela (cd)"
     ],
     "lx": 560,
     "ly": 185.5
    }
   },
   "arrows": {
    "l": [
     {
      "t": [
       20,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "m": [
     {
      "t": [
       195,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "t": [
     {
      "t": [
       370,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "i": [
     {
      "t": [
       545,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "th": [
     {
      "t": [
       110,
       168
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "n": [
     {
      "t": [
       290,
       168
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "j": [
     {
      "t": [
       470,
       168
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ]
   }
  }
 },
 "mcqs": [
  {
   "q": "Which of the following is an example of an intensive physical quantity?",
   "options": [
    "Temperature",
    "Mass",
    "Volume",
    "Energy",
    "Quantity of substance"
   ],
   "answer": 0,
   "why": "An intensive quantity does not depend on the quantity of matter in the system and is not additive. A cup and a pot of water at the same temperature give the same temperature.",
   "notes": [
    "",
    "Mass is extensive: it doubles when the amount of matter doubles.",
    "Volume is extensive and additive.",
    "Energy is extensive: it grows with the size of the system.",
    "The amount of substance in moles is proportional to the amount of matter, so it is extensive."
   ],
   "tags": [
    "extensive vs intensive quantities"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "mass-intensive",
    "volume-intensive",
    "energy-intensive",
    "amount-intensive"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-units/12.webp",
     "lec": "Quantities, units and measurement",
     "n": 12
    },
    {
     "src": "files/slides/physics1-units/13.webp",
     "lec": "Quantities, units and measurement",
     "n": 13
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-mcq-bio-phys",
    "label": "Professor's MCQ tutorial"
   },
   "followUps": {}
  },
  {
   "q": "The SI base unit for the fundamental quantity Amount of substance is the:",
   "options": [
    "Candela, cd",
    "Second, s",
    "Ampere, A",
    "Mole, mol",
    "Kilogram, kg"
   ],
   "answer": 3,
   "why": "The SI has seven base quantities. Amount of substance [N] is counted in moles, symbol mol, one mole being 6.022 × 10²³ entities.",
   "notes": [
    "The candela is the unit of luminous intensity.",
    "The second is the unit of time.",
    "The ampere is the unit of electric current.",
    "",
    "The kilogram is the unit of mass."
   ],
   "tags": [
    "SI base units"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    "base-unit-swap",
    "base-unit-swap",
    "base-unit-swap",
    null,
    "base-unit-swap"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-units/08.webp",
     "lec": "Quantities, units and measurement",
     "n": 8
    },
    {
     "src": "files/slides/physics1-units/22.webp",
     "lec": "Quantities, units and measurement",
     "n": 22
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-mcq-bio-phys",
    "label": "Professor's MCQ tutorial"
   },
   "followUps": {}
  },
  {
   "q": "The main difference between a Systematic Error and a Random Error is that a systematic error:",
   "options": [
    "Is defined by the absolute uncertainty ΔA.",
    "Can be largely eliminated by correction or recalibration.",
    "Varies unpredictably in repeated measurements.",
    "Comes from statistical fluctuations and is not reproducible.",
    "Always results in a larger uncertainty than a random error."
   ],
   "answer": 1,
   "why": "A systematic error always over- or under-estimates by a constant or predictable amount, so an appropriate correction removes it. A random error varies unpredictably and can only be reduced by repetition.",
   "notes": [
    "The absolute uncertainty is a way to express the error of a measurement, and does not define a systematic error.",
    "",
    "This describes a random error.",
    "Non-reproducible fluctuation is the mark of a random error.",
    "Neither type is always larger; the size depends on the instrument and the experimenter."
   ],
   "tags": [
    "systematic vs random error"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "uncertainty-defines-error",
    null,
    "systematic-random-swap",
    "systematic-random-swap",
    "error-size-claim"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-units/27.webp",
     "lec": "Quantities, units and measurement",
     "n": 27
    },
    {
     "src": "files/slides/physics1-units/30.webp",
     "lec": "Quantities, units and measurement",
     "n": 30
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-mcq-bio-phys",
    "label": "Professor's MCQ tutorial"
   },
   "followUps": {}
  },
  {
   "q": "The absolute uncertainty ΔQ for a quantity Q resulting from the product of two independent measurements, Q = A × B, is calculated using the formula for relative uncertainty as:",
   "options": [
    "ΔQ = |A| ΔA + |B| ΔB",
    "ΔQ / Q = ΔA / A − ΔB / B",
    "ΔQ / Q = ΔA / A + ΔB / B",
    "ΔQ = ΔA + ΔB",
    "ΔQ / Q = ΔA × A + ΔB × B"
   ],
   "answer": 2,
   "why": "For a product, taking logarithms gives log P = log A + log B. Differentiating gives dP/P = dA/A + dB/B, so the relative uncertainties add.",
   "notes": [
    "This pairs each uncertainty with its own measurement instead of the other one, and it does not follow from the relative-uncertainty rule.",
    "Relative uncertainties never subtract: for a product, as for a quotient, they add.",
    "",
    "Adding absolute uncertainties is the rule for sums and differences, not products.",
    "Each term must be a relative uncertainty ΔA / A, not the absolute uncertainty multiplied by the value."
   ],
   "tags": [
    "uncertainty propagation - product"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "absolute-form-chosen",
    "relative-uncertainty-subtracted",
    null,
    "sum-rule-for-product",
    "wrong-relative-form"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-units/51.webp",
     "lec": "Quantities, units and measurement",
     "n": 51
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-mcq-bio-phys",
    "label": "Professor's MCQ tutorial"
   },
   "followUps": {}
  },
  {
   "q": "Name the base quantity in the box the arrow marks.",
   "target": "l",
   "options": [
    "Mass",
    "Time",
    "Length",
    "Electric current"
   ],
   "answer": 2,
   "why": "The arrow points to: Length. Base dimension L; derived: area L², volume L³.",
   "notes": [
    "The unit of mass is the kilogram, in another box.",
    "The unit of time is the second, in another box.",
    "",
    "The ampere measures electric current, in another box."
   ],
   "miss": [
    "base-quantity-swap",
    "base-quantity-swap",
    null,
    "base-quantity-swap"
   ],
   "tags": [
    "SI base quantities"
   ],
   "level": "recall",
   "sec": "s0",
   "followUps": {}
  },
  {
   "q": "If A is an Extensive Quantity and B is an Intensive Quantity, which of the following is true?",
   "options": [
    "Both A and B are proportional to the amount of matter.",
    "A is independent of the amount of substance, and B is additive.",
    "A is only relevant in the solid state, and B is only relevant in the gaseous state.",
    "Both A and B can be measured with a calorimeter.",
    "A is additive, for example mass, and B is not, for example temperature."
   ],
   "answer": 4,
   "why": "Extensive quantities such as mass and volume are proportional to the amount of matter and additive. Intensive quantities such as temperature and density do not depend on it and are not additive.",
   "notes": [
    "Only an extensive quantity is proportional to the amount of matter.",
    "The two definitions are swapped: an extensive quantity depends on the amount of matter and is additive.",
    "Both kinds of quantity describe a system in any state of matter.",
    "The ability to measure a quantity with an instrument says nothing about whether it is extensive or intensive.",
    ""
   ],
   "tags": [
    "extensive vs intensive quantities"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "intensive-proportional",
    "extensive-intensive-swap",
    "state-restricted",
    "instrument-irrelevant",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-units/12.webp",
     "lec": "Quantities, units and measurement",
     "n": 12
    },
    {
     "src": "files/slides/physics1-units/13.webp",
     "lec": "Quantities, units and measurement",
     "n": 13
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-mcq-bio-phys",
    "label": "Professor's MCQ tutorial"
   },
   "followUps": {}
  },
  {
   "q": "How many fundamental quantities does the International System of units define?",
   "options": [
    "7",
    "5",
    "6",
    "9"
   ],
   "answer": 0,
   "why": "The SI has 7 fundamental quantities: length, mass, time, electric current, temperature, amount of substance and luminous intensity, with the units m, kg, s, A, K, mol and cd.",
   "notes": [
    "",
    "Five leaves out amount of substance and luminous intensity.",
    "Six drops one of the seven: the list also includes luminous intensity.",
    "The SI has no nine base quantities; area, volume and the like are derived."
   ],
   "tags": [
    "SI base units"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    null,
    "base-count",
    "base-count",
    "base-count"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-units/08.webp",
     "lec": "Quantities, units and measurement",
     "n": 8
    }
   ],
   "followUps": {}
  },
  {
   "q": "One newton is equal to:",
   "options": [
    "kg·m·s⁻¹",
    "kg·m·s⁻²",
    "kg·m²·s⁻²",
    "kg·m⁻¹·s⁻²"
   ],
   "answer": 1,
   "why": "Force is mass times acceleration, F = m·a, so 1 N = 1 kg × 1 m·s⁻² = 1 kg·m·s⁻².",
   "notes": [
    "This has the dimension of momentum, not force.",
    "",
    "This is the joule, the unit of energy.",
    "This is the pascal, the unit of pressure."
   ],
   "tags": [
    "derived units - newton"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "newton-exponent",
    null,
    "newton-joule",
    "newton-pascal"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-units/11.webp",
     "lec": "Quantities, units and measurement",
     "n": 11
    },
    {
     "src": "files/slides/physics1-units/24.webp",
     "lec": "Quantities, units and measurement",
     "n": 24
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which expression defines the pascal?",
   "options": [
    "J·s⁻¹",
    "kg·m⁻³",
    "N·m",
    "N·m⁻²"
   ],
   "answer": 3,
   "why": "Pressure is force per unit area, so 1 Pa = 1 N·m⁻².",
   "notes": [
    "This is the watt, the unit of power.",
    "This is the unit of density.",
    "Newton times metre is a unit of energy, the joule.",
    ""
   ],
   "tags": [
    "derived units - pascal"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "pascal-watt",
    "pascal-density",
    "pascal-joule",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-units/11.webp",
     "lec": "Quantities, units and measurement",
     "n": 11
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which base quantity sits in the box with the arrow?",
   "target": "i",
   "options": [
    "Time",
    "Temperature",
    "Electric current",
    "Amount of substance"
   ],
   "answer": 2,
   "why": "The arrow points to: Electric current. Base dimension I; charge C = A·s.",
   "notes": [
    "The second is the unit of time, in another box.",
    "The kelvin is the unit of temperature, in another box.",
    "",
    "The mole counts entities, in another box."
   ],
   "miss": [
    "base-quantity-swap",
    "base-quantity-swap",
    null,
    "base-quantity-swap"
   ],
   "tags": [
    "SI base quantities"
   ],
   "level": "recall",
   "sec": "s0",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-units/08.webp",
     "lec": "Quantities, units and measurement uncertainties",
     "n": 8
    }
   ]
  },
  {
   "q": "Which dimensional formula corresponds to a force?",
   "options": [
    "L·T⁻²",
    "M·L·T⁻¹",
    "M·L·T⁻²",
    "M·L²·T⁻²"
   ],
   "answer": 2,
   "why": "Force = mass × acceleration, so Dim F = M × L·T⁻¹ × T⁻¹ = M·L·T⁻².",
   "notes": [
    "This is the dimension of an acceleration, with no mass.",
    "One power of time is missing: this is a momentum, not a force.",
    "",
    "This is the dimension of energy or work."
   ],
   "tags": [
    "dimensional equation - force"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "dimension-mass-dropped",
    "dimension-exponent",
    null,
    "force-energy-dimension"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-units/17.webp",
     "lec": "Quantities, units and measurement",
     "n": 17
    },
    {
     "src": "files/slides/physics1-units/24.webp",
     "lec": "Quantities, units and measurement",
     "n": 24
    }
   ],
   "followUps": {}
  },
  {
   "q": "The speed of light C has the dimension L·T⁻¹. What is the dimension of the energy m·C²?",
   "options": [
    "M·L²·T⁻²",
    "M·L·T⁻¹",
    "M·L·T⁻²",
    "M·L²·T⁻¹"
   ],
   "answer": 0,
   "why": "Dim mC² = M × (L·T⁻¹)² = M·L²·T⁻², which is the dimension of energy, so E = mC² is homogeneous.",
   "notes": [
    "",
    "This is a momentum: the speed was not squared.",
    "This is the dimension of a force; the speed is squared, so L is squared too.",
    "Squaring the speed squares T⁻¹ as well, giving T⁻²."
   ],
   "tags": [
    "dimensional equation - energy",
    "mass-energy equivalence"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    null,
    "dimension-exponent",
    "dimension-exponent",
    "dimension-exponent"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-units/17.webp",
     "lec": "Quantities, units and measurement",
     "n": 17
    }
   ],
   "followUps": {}
  },
  {
   "q": "Pressure is a force divided by an area. Which dimensional formula does it have?",
   "options": [
    "M·L·T⁻²",
    "M·L⁻¹·T⁻²",
    "M·L²·T⁻²",
    "M·L³·T⁻²"
   ],
   "answer": 1,
   "why": "Dim P = Dim F / Dim area = M·L·T⁻² / L² = M·L⁻¹·T⁻², in line with 1 Pa = 1 N·m⁻².",
   "notes": [
    "This is the dimension of the force alone: the division by an area was forgotten.",
    "",
    "This is the dimension of energy.",
    "The area was multiplied instead of divided."
   ],
   "tags": [
    "dimensional equation - pressure"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "pressure-force-dimension",
    null,
    "force-energy-dimension",
    "dimension-exponent"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-units/11.webp",
     "lec": "Quantities, units and measurement",
     "n": 11
    },
    {
     "src": "files/slides/physics1-units/17.webp",
     "lec": "Quantities, units and measurement",
     "n": 17
    }
   ],
   "followUps": {}
  },
  {
   "q": "A distance of 3 µm is the same as:",
   "options": [
    "0.003 nm",
    "30 nm",
    "3 × 10⁶ nm",
    "3000 nm"
   ],
   "answer": 3,
   "why": "Micro is 10⁻⁶ and nano is 10⁻⁹, so 1 µm = 10³ nm and 3 µm = 3000 nm.",
   "notes": [
    "This converts in the wrong direction: a nanometre is smaller than a micrometre.",
    "This applies a factor of only 10 instead of 10³.",
    "This multiplies by 10⁶, the factor between a unit and its micro form, instead of the 10³ between micro and nano.",
    ""
   ],
   "tags": [
    "prefixes - conversion"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "prefix-direction",
    "prefix-power",
    "prefix-power",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-units/15.webp",
     "lec": "Quantities, units and measurement",
     "n": 15
    }
   ],
   "followUps": {}
  },
  {
   "q": "Select the base quantity that the arrow points to.",
   "target": "n",
   "options": [
    "Length",
    "Temperature",
    "Amount of substance",
    "Mass"
   ],
   "answer": 2,
   "why": "The arrow points to: Amount of substance. Mole: Avogadro's number of entities.",
   "notes": [
    "The metre is the unit of length, in another box.",
    "The kelvin is the unit of temperature, in another box.",
    "",
    "The kilogram is the unit of mass, in another box."
   ],
   "miss": [
    "base-quantity-swap",
    "base-quantity-swap",
    null,
    "base-quantity-swap"
   ],
   "tags": [
    "SI base quantities"
   ],
   "level": "recall",
   "sec": "s0",
   "followUps": {}
  },
  {
   "q": "A student measures a length four times and gets 12.1, 11.8, 12.2 and 11.9 mm. Using the mean as the reference, what is the absolute uncertainty?",
   "options": [
    "0.2 mm",
    "12.0 mm",
    "0.1 mm",
    "0.4 mm"
   ],
   "answer": 0,
   "why": "The mean is 48.0 / 4 = 12.0 mm. The deviations are 0.1, 0.2, 0.2 and 0.1 mm, and the absolute uncertainty is the largest, ΔA = |Aᵢ − Aₘ| max = 0.2 mm.",
   "notes": [
    "",
    "12.0 mm is the mean value itself, not its uncertainty.",
    "0.1 mm is the smallest deviation from the mean, whereas the uncertainty takes the largest.",
    "0.4 mm is the spread between the largest and smallest readings, not the deviation from the mean."
   ],
   "tags": [
    "absolute uncertainty - repeated measurements"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    null,
    "mean-as-uncertainty",
    "smallest-deviation",
    "range-not-deviation"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-units/43.webp",
     "lec": "Quantities, units and measurement",
     "n": 43
    }
   ],
   "followUps": {}
  },
  {
   "q": "The true mass of an object is 50 g. Three weighings give 52 g, 49 g and 53 g. What is the absolute uncertainty?",
   "options": [
    "2 g",
    "4 g",
    "3 g",
    "1 g"
   ],
   "answer": 2,
   "why": "With a known real value A₀, ΔA = |A − A₀| max. The errors are 2, 1 and 3 g, so the maximum error, 3 g, is the absolute uncertainty.",
   "notes": [
    "2 g is the error of the first weighing, not the largest.",
    "4 g is the spread between the highest and lowest readings, not a deviation from the true value.",
    "",
    "1 g is the smallest error, from the 49 g reading; the uncertainty is the largest."
   ],
   "tags": [
    "absolute uncertainty - known value"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "first-deviation",
    "range-not-deviation",
    null,
    "smallest-deviation"
   ],
   "followUps": {}
  },
  {
   "q": "A length is written 40.0 ± 0.8 cm. What is its relative uncertainty?",
   "options": [
    "50%",
    "2%",
    "0.2%",
    "0.8 cm"
   ],
   "answer": 1,
   "why": "Relative uncertainty is ΔA / A = 0.8 / 40.0 = 0.02, that is 2%. It has no unit, unlike the absolute uncertainty.",
   "notes": [
    "This inverts the ratio: 40 / 0.8 = 50, whereas the relative uncertainty is 0.8 / 40.",
    "",
    "This is ten times too small: 0.8 / 40 = 0.02, which is 2%.",
    "This is the absolute uncertainty, which carries a unit."
   ],
   "tags": [
    "relative uncertainty"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "ratio-inverted",
    null,
    "percentage-slip",
    "absolute-vs-relative"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-units/46.webp",
     "lec": "Quantities, units and measurement",
     "n": 46
    }
   ]
  },
  {
   "q": "A = 20 ± 1 and B = 50 ± 1 are two independent measurements. What is the relative uncertainty of the product A × B?",
   "options": [
    "3%",
    "10%",
    "2%",
    "7%"
   ],
   "answer": 3,
   "why": "For a product the relative uncertainties add: 1/20 + 1/50 = 5% + 2% = 7%. On the product 1000, the absolute uncertainty is 70.",
   "notes": [
    "This subtracts the relative uncertainties, 5% − 2%.",
    "This multiplies the two percentage numbers, 5 × 2, instead of adding the relative uncertainties.",
    "This keeps only the relative uncertainty of B.",
    ""
   ],
   "tags": [
    "uncertainty propagation - product"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "relative-uncertainty-subtracted",
    "relative-uncertainty-multiplied",
    "partial-propagation",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-units/51.webp",
     "lec": "Quantities, units and measurement",
     "n": 51
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which fundamental quantity does the arrowed box show?",
   "target": "th",
   "options": [
    "Temperature",
    "Time",
    "Length",
    "Electric current"
   ],
   "answer": 0,
   "why": "The arrow points to: Temperature. Absolute temperature in kelvin.",
   "notes": [
    "",
    "The second is the unit of time, in another box.",
    "The metre is the unit of length, in another box.",
    "The ampere measures electric current, in another box."
   ],
   "miss": [
    null,
    "base-quantity-swap",
    "base-quantity-swap",
    "base-quantity-swap"
   ],
   "tags": [
    "SI base quantities"
   ],
   "level": "recall",
   "sec": "s0",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-units/08.webp",
     "lec": "Quantities, units and measurement uncertainties",
     "n": 8
    }
   ]
  },
  {
   "q": "A concentration C = n / V is calculated from n = 0.20 ± 0.01 mol and V = 2.0 ± 0.04 L. What is the absolute uncertainty of C?",
   "options": [
    "0.007 mol·L⁻¹",
    "0.05 mol·L⁻¹",
    "0.07 mol·L⁻¹",
    "0.003 mol·L⁻¹"
   ],
   "answer": 0,
   "why": "For a quotient the relative uncertainties add: ΔC / C = 0.01/0.20 + 0.04/2.0 = 5% + 2% = 7%. With C = 0.10 mol·L⁻¹, ΔC = 0.07 × 0.10 = 0.007 mol·L⁻¹.",
   "notes": [
    "",
    "This adds the absolute uncertainties 0.01 and 0.04, which carry different units and cannot be added.",
    "7% is the relative uncertainty; it must be multiplied by C = 0.10 to give the absolute one.",
    "This subtracts the relative uncertainties, 5% − 2% = 3%, of C = 0.10."
   ],
   "tags": [
    "uncertainty propagation - quotient"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    null,
    "absolute-added-for-quotient",
    "absolute-vs-relative",
    "relative-uncertainty-subtracted"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-units/51.webp",
     "lec": "Quantities, units and measurement",
     "n": 51
    }
   ],
   "followUps": {}
  },
  {
   "q": "Two lengths are L₁ = 12.0 ± 0.2 cm and L₂ = 8.0 ± 0.1 cm. How is the difference L₁ − L₂ written?",
   "options": [
    "4.0 ± 0.02 cm",
    "4.0 ± 0.3 cm",
    "4.0 ± 0.2 cm",
    "4.0 ± 0.1 cm"
   ],
   "answer": 1,
   "why": "For sums and differences the absolute uncertainties add, by convention even for a subtraction: ΔD = ΔA + ΔB = 0.2 + 0.1 = 0.3 cm.",
   "notes": [
    "This multiplies the uncertainties, 0.2 × 0.1, which has no meaning here.",
    "",
    "This keeps only the larger uncertainty and ignores that of L₂.",
    "The absolute uncertainties are not subtracted: 0.2 − 0.1."
   ],
   "tags": [
    "uncertainty propagation - difference"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "uncertainty-multiplied",
    null,
    "partial-propagation",
    "uncertainty-subtracted"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-units/51.webp",
     "lec": "Quantities, units and measurement",
     "n": 51
    }
   ],
   "followUps": {}
  },
  {
   "q": "A scale reads 2050 g for a true 2000 g, 1050 g for 1000 g and 550 g for 500 g. Which error does this show?",
   "options": [
    "A random error",
    "An error that vanishes on an empty tray",
    "A proportional error that grows with the load",
    "A constant offset, a zero error"
   ],
   "answer": 3,
   "why": "The reading is always 50 g too high, a constant and predictable shift: a zero error A = A₀ + K. It points to bad calibration and is removed by setting the needle to zero on the empty scale.",
   "notes": [
    "A random error varies unpredictably from one weighing to the next, but here the excess is the same each time.",
    "A zero error shows even on an empty tray, which is how the scale is reset to zero.",
    "The excess stays at 50 g from 500 g to 2000 g, so it does not grow with the load.",
    ""
   ],
   "tags": [
    "systematic error - zero offset"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "systematic-random-swap",
    "wrong-error-type",
    "gain-vs-offset",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-units/30.webp",
     "lec": "Quantities, units and measurement",
     "n": 30
    },
    {
     "src": "files/slides/physics1-units/32.webp",
     "lec": "Quantities, units and measurement",
     "n": 32
    }
   ],
   "followUps": {}
  },
  {
   "q": "A scale that always shows an excess of 50 g reads 780 g for an object. What is the true mass?",
   "options": [
    "830 g",
    "780 g",
    "730 g",
    "680 g"
   ],
   "answer": 2,
   "why": "A systematic zero error is constant and predictable, so it is corrected by subtracting it: 780 − 50 = 730 g.",
   "notes": [
    "This adds the 50 g excess instead of removing it.",
    "This ignores the constant error.",
    "",
    "This removes the 50 g excess twice."
   ],
   "tags": [
    "systematic error - correction"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "correction-sign",
    "no-correction",
    null,
    "correction-twice"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-units/30.webp",
     "lec": "Quantities, units and measurement",
     "n": 30
    }
   ],
   "followUps": {}
  },
  {
   "q": "The arrow marks one of the seven fundamental quantities. Which one?",
   "target": "m",
   "options": [
    "Mass",
    "Length",
    "Temperature",
    "Electric current"
   ],
   "answer": 0,
   "why": "The arrow points to: Mass. Base dimension M; density M·L⁻³.",
   "notes": [
    "",
    "The metre is the unit of length, in another box.",
    "The kelvin is the unit of temperature, in another box.",
    "The ampere measures electric current, in another box."
   ],
   "miss": [
    null,
    "base-quantity-swap",
    "base-quantity-swap",
    "base-quantity-swap"
   ],
   "tags": [
    "SI base quantities"
   ],
   "level": "recall",
   "sec": "s0",
   "followUps": {}
  },
  {
   "q": "Which statements about random error are correct?",
   "options": [
    "It varies unpredictably in repeated measurements.",
    "It can never be eliminated, only reduced by repeating the measurement.",
    "Reaction time when starting and stopping a stopwatch is a typical source.",
    "It stays constant and predictable in repeated measurements.",
    "It disappears once the instrument is recalibrated."
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "Random error comes from the experimenter or an unstable phenomenon, differs at each measurement and is not reproducible. It is reduced by repetition, expressed through uncertainty calculations, and can never be eliminated.",
   "notes": [
    "",
    "",
    "",
    "A constant, predictable error is systematic.",
    "Recalibration corrects a systematic error; random scatter remains."
   ],
   "tags": [
    "random error"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    null,
    null,
    "systematic-random-swap",
    "recalibration-fixes-random"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-units/39.webp",
     "lec": "Quantities, units and measurement",
     "n": 39
    }
   ]
  },
  {
   "q": "Which sources of error are systematic?",
   "options": [
    "The experimenter's reaction time when stopping a stopwatch.",
    "An instrument that was badly calibrated.",
    "A scale that already shows a few grams with an empty tray.",
    "The instability of the phenomenon being measured."
   ],
   "answers": [
    1,
    2
   ],
   "multi": true,
   "why": "Systematic errors come from the instrument or from the way it is used and shift every result the same way. Experimenter reaction time and an unstable phenomenon give random errors.",
   "notes": [
    "This varies from one trial to the next, so it is a random error.",
    "",
    "",
    "A poorly defined or unstable phenomenon scatters the results: a random error."
   ],
   "tags": [
    "systematic error - sources"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "systematic-random-swap",
    null,
    null,
    "systematic-random-swap"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-units/31.webp",
     "lec": "Quantities, units and measurement",
     "n": 31
    }
   ]
  },
  {
   "q": "Which prefix and factor pairs are correct?",
   "options": [
    "Pico, 10⁻¹²",
    "Nano, 10⁻¹²",
    "Micro, 10⁻⁶",
    "Mega, 10³",
    "Giga, 10⁹"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "The decimal multiples are kilo 10³, mega 10⁶ and giga 10⁹, and the submultiples are milli 10⁻³, micro 10⁻⁶, nano 10⁻⁹ and pico 10⁻¹².",
   "notes": [
    "",
    "Nano is 10⁻⁹; the factor 10⁻¹² is pico.",
    "",
    "Mega is 10⁶; the factor 10³ is kilo.",
    ""
   ],
   "tags": [
    "SI prefixes"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "prefix-factor-swap",
    null,
    "prefix-factor-swap",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-units/15.webp",
     "lec": "Quantities, units and measurement uncertainties",
     "n": 15
    }
   ]
  },
  {
   "q": "100 mL of water at 25 °C is mixed with 200 mL of water at 25 °C. What does the mixture have?",
   "options": [
    "A volume of 300 mL at 25 °C",
    "A volume of 150 mL at 50 °C",
    "A volume of 150 mL at 25 °C",
    "A volume of 300 mL at 50 °C"
   ],
   "answer": 0,
   "why": "Extensive quantities are additive, so 100 + 200 = 300 mL. Intensive quantities are not additive: the temperature stays 25 °C.",
   "notes": [
    "",
    "The volumes add up to 300 mL, and the temperature does not add either.",
    "The volumes add up since volume is extensive; they are not averaged.",
    "Temperature is intensive and does not add up."
   ],
   "tags": [
    "extensive vs intensive quantities"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    null,
    "extensive-intensive-swap",
    "extensive-averaged",
    "intensive-additive"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-units/12.webp",
     "lec": "Quantities, units and measurement",
     "n": 12
    },
    {
     "src": "files/slides/physics1-units/13.webp",
     "lec": "Quantities, units and measurement",
     "n": 13
    }
   ],
   "followUps": {}
  },
  {
   "q": "The arrow marks a box of the SI diagram. Which quantity is it?",
   "target": "j",
   "options": [
    "Luminous intensity",
    "Amount of substance",
    "Mass",
    "Electric current"
   ],
   "answer": 0,
   "why": "The arrow points to: Luminous intensity. Candela.",
   "notes": [
    "",
    "The mole counts entities, in another box.",
    "The kilogram is the unit of mass, in another box.",
    "The ampere measures electric current, in another box."
   ],
   "miss": [
    null,
    "base-quantity-swap",
    "base-quantity-swap",
    "base-quantity-swap"
   ],
   "tags": [
    "SI base quantities"
   ],
   "level": "recall",
   "sec": "s0",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-units/08.webp",
     "lec": "Quantities, units and measurement uncertainties",
     "n": 8
    }
   ]
  },
  {
   "q": "The concentration of a solute is 0.5 mol·L⁻¹ on one side of a membrane and 0.1 mol·L⁻¹ on the other, across a thickness of 2 mm. What is the size of the concentration gradient?",
   "options": [
    "0.05 mol·L⁻¹ per mm",
    "0.3 mol·L⁻¹ per mm",
    "0.4 mol·L⁻¹ per mm",
    "0.2 mol·L⁻¹ per mm"
   ],
   "answer": 3,
   "why": "Grad C = dC / dx = (C₂ − C₁) / dx = (0.5 − 0.1) / 2 = 0.2 mol·L⁻¹ per mm. A gradient is the variation of a quantity per unit length.",
   "notes": [
    "This divides the lower concentration, 0.1, by 2 mm.",
    "This adds the two concentrations, 0.6, before dividing by 2 mm.",
    "This is the concentration difference alone: it was not divided by the thickness.",
    ""
   ],
   "tags": [
    "gradient - concentration"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "gradient-wrong-term",
    "gradient-sum",
    "gradient-no-distance",
    null
   ],
   "followUps": {}
  },
  {
   "q": "Using E = h·ν for a photon, the frequency ν is multiplied by two. What happens to the photon energy E?",
   "options": [
    "It is quadrupled",
    "It does not change",
    "It doubles",
    "It is halved"
   ],
   "answer": 2,
   "why": "E = h·ν with h = 6.6256 × 10⁻³⁴ J·s a constant: E is directly proportional to the frequency.",
   "notes": [
    "E is linear in ν, so there is no squaring.",
    "Planck's constant h is fixed, so E follows ν.",
    "",
    "Energy is proportional to frequency, not inversely proportional."
   ],
   "tags": [
    "universal entities - Planck constant"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "planck-squared",
    "planck-constant-energy",
    null,
    "planck-inverse"
   ],
   "followUps": {}
  },
  {
   "q": "A constant current of 2 A flows through a conductor for 30 s. What quantity of electricity has passed?",
   "options": [
    "60 C",
    "60 A",
    "15 C",
    "32 C"
   ],
   "answer": 0,
   "why": "I = dq / dt, so dq = I × dt = 2 A × 30 s = 60 A·s = 60 C, because 1 C = 1 A × 1 s.",
   "notes": [
    "",
    "The number is right but the charge is in coulombs, not amperes.",
    "This divides the time by the current, 30 / 2; the charge is their product.",
    "This adds the current and the time."
   ],
   "tags": [
    "electric charge - coulomb"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    null,
    "charge-unit",
    "charge-quotient",
    "charge-sum"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-units/23.webp",
     "lec": "Quantities, units and measurement",
     "n": 23
    }
   ]
  },
  {
   "q": "Which quantity and unit pairs are correct?",
   "options": [
    "Absorbed dose, J·kg⁻¹",
    "Electric charge, A·s⁻¹",
    "Force, kg·m·s⁻¹",
    "Electrical potential, J·C⁻¹",
    "Power, J·s⁻¹"
   ],
   "answers": [
    0,
    3,
    4
   ],
   "multi": true,
   "why": "The watt is 1 J·s⁻¹, the gray is 1 J·kg⁻¹, the volt is 1 J·C⁻¹, the coulomb is 1 A·s and the newton is 1 kg·m·s⁻².",
   "notes": [
    "",
    "The coulomb is A·s, an ampere multiplied by a second.",
    "The newton is kg·m·s⁻²: acceleration, not velocity.",
    "",
    ""
   ],
   "tags": [
    "derived units"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "charge-unit",
    "newton-exponent",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-units/11.webp",
     "lec": "Quantities, units and measurement",
     "n": 11
    }
   ],
   "followUps": {}
  },
  {
   "q": "Identify the fundamental quantity shown under the arrow.",
   "target": "t",
   "options": [
    "Mass",
    "Luminous intensity",
    "Time",
    "Electric current"
   ],
   "answer": 2,
   "why": "The arrow points to: Time. Base dimension T; velocity L·T⁻¹, acceleration L·T⁻².",
   "notes": [
    "The kilogram is the unit of mass, in another box.",
    "The candela is the unit of luminous intensity, in another box.",
    "",
    "The ampere measures electric current, in another box."
   ],
   "miss": [
    "base-quantity-swap",
    "base-quantity-swap",
    null,
    "base-quantity-swap"
   ],
   "tags": [
    "SI base quantities"
   ],
   "level": "recall",
   "sec": "s0",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-units/08.webp",
     "lec": "Quantities, units and measurement uncertainties",
     "n": 8
    }
   ]
  },
  {
   "q": "Which measurement is NOT affected by measurement imprecision, according to the lecture?",
   "options": [
    "Timing a race with a stopwatch",
    "Counting the tubes in a rack",
    "Measuring a length with a tape",
    "Measuring a mass on a scale"
   ],
   "answer": 1,
   "why": "Any measured value has some imprecision or error, except an element count. Error is the difference between the measured and the real value.",
   "notes": [
    "Timing includes the reaction time of the experimenter.",
    "",
    "A tape has a smallest graduation that limits the precision.",
    "A mass is read on an instrument with finite graduation, so it carries an uncertainty."
   ],
   "tags": [
    "measurement error - definition"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "counts-vs-measures",
    null,
    "counts-vs-measures",
    "counts-vs-measures"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-units/26.webp",
     "lec": "Quantities, units and measurement",
     "n": 26
    }
   ]
  },
  {
   "q": "A length is read directly with a graduated ruler. The absolute uncertainty can be taken as the:",
   "options": [
    "Largest reading made",
    "Mean of all the readings",
    "Relative uncertainty in percent",
    "Smallest graduation of the instrument"
   ],
   "answer": 3,
   "why": "For a direct measurement, ΔA is either the smallest graduation of the instrument or, with repeated readings, the largest deviation from the mean.",
   "notes": [
    "The largest reading is a measured value, not an uncertainty.",
    "The mean is the best estimate of the value, not its uncertainty.",
    "A percentage is the relative uncertainty, which is derived from the absolute one.",
    ""
   ],
   "tags": [
    "absolute uncertainty - graduations"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "measured-as-uncertainty",
    "mean-as-uncertainty",
    "absolute-vs-relative",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-units/43.webp",
     "lec": "Quantities, units and measurement",
     "n": 43
    }
   ],
   "followUps": {}
  },
  {
   "q": "The relative uncertainty of a measurement is:",
   "options": [
    "A quantity in the unit of the measurement",
    "The difference between two readings of a series",
    "A ratio with no unit, often given in percent",
    "The largest measured value of a series"
   ],
   "answer": 2,
   "why": "Relative uncertainty is ΔA / A, the absolute uncertainty divided by the measured value, so units cancel and it is usually written in percent.",
   "notes": [
    "That describes the absolute uncertainty.",
    "A difference between readings has the unit of the measurement and is not a ratio.",
    "",
    "The largest value is a reading, and does not express an uncertainty."
   ],
   "tags": [
    "relative uncertainty"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "absolute-vs-relative",
    "absolute-vs-relative",
    null,
    "measured-as-uncertainty"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-units/46.webp",
     "lec": "Quantities, units and measurement",
     "n": 46
    }
   ]
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>The seven base quantities and their dimensions</strong>: length <strong>L</strong>, mass <strong>M</strong>, time <strong>T</strong>, current <strong>I</strong>, temperature <strong>θ</strong>, amount of substance <strong>N</strong>, luminous intensity <strong>J</strong>. Every derived dimension is built from these — and a <strong>dimensional equation is how you check a formula is homogeneous</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The four dimensions worth knowing cold</strong>: velocity <strong>L·T⁻¹</strong> · force <strong>M·L·T⁻²</strong> · energy and work <strong>M·L²·T⁻²</strong> · pressure <strong>M·L⁻¹·T⁻²</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Extensive against intensive</strong>: <strong>extensive</strong> quantities <strong>depend on the amount of matter and are additive</strong> (mass, volume); <strong>intensive</strong> ones are <strong>neither</strong> (temperature, density). <strong>Mix 100 mL and 200 mL at 25 °C: the volume adds to 300 mL, the temperature stays 25 °C</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Systematic against random error</strong>: <strong>systematic</strong> is <strong>always in the same direction</strong>, comes from the <strong>instrument</strong>, and is <strong>removed by recalibration</strong>; <strong>random</strong> varies unpredictably, comes from the <strong>experimenter</strong>, and is <strong>never eliminated</strong> — only reduced by repeating and expressed as the uncertainty."
  },
  {
   "t": "note",
   "html": "<strong>How uncertainties propagate</strong>: <strong>absolute</strong> uncertainties add for <strong>addition and subtraction</strong> (ΔS = ΔA + ΔB, <strong>even for a difference</strong>); <strong>relative</strong> uncertainties add for <strong>multiplication and division</strong> (ΔP/P = ΔA/A + ΔB/B)."
  },
  {
   "t": "note",
   "html": "<strong>Getting ΔA for a direct measurement</strong>: it is either the <strong>smallest graduation</strong> of the instrument or, from n repeats, <strong>the largest deviation from the mean</strong>. The <strong>relative</strong> uncertainty ΔA/A has <strong>no unit</strong> and is given as a percentage."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Seven SI base quantities and units?",
   "back": "Length m, mass kg, time s, current A, temperature K, amount mol, luminous intensity cd."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Key derived units?",
   "back": "N = kg·m·s⁻², Pa = N·m⁻², J, W = J·s⁻¹, Gy = J·kg⁻¹, Bq, C = A·s, V = J·C⁻¹."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Extensive vs intensive?",
   "back": "Extensive: proportional to amount, additive (mass, volume). Intensive: independent of amount (temperature, pressure, concentration)."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Purpose of a dimensional equation?",
   "back": "Express a quantity in base dimensions and check a formula's homogeneity (force M·L·T⁻²)."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Systematic vs random error?",
   "back": "Systematic: constant bias, not reduced by repetition. Random: scatter, reduced by averaging."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Uncertainty propagation rules?",
   "back": "Sums/differences: add absolute uncertainties. Products/quotients: add relative uncertainties."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Common SI prefixes?",
   "back": "kilo 10³, mega 10⁶, giga 10⁹; milli 10⁻³, micro 10⁻⁶, nano 10⁻⁹, pico 10⁻¹²."
  },
  {
   "id": "img-l",
   "type": "image",
   "target": "l",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Length. Base dimension L; derived: area L², volume L³."
  },
  {
   "id": "img-m",
   "type": "image",
   "target": "m",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Mass. Base dimension M; density M·L⁻³."
  },
  {
   "id": "img-t",
   "type": "image",
   "target": "t",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Time. Base dimension T; velocity L·T⁻¹, acceleration L·T⁻²."
  },
  {
   "id": "img-i",
   "type": "image",
   "target": "i",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Electric current. Base dimension I; charge C = A·s."
  },
  {
   "id": "img-th",
   "type": "image",
   "target": "th",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Temperature. Absolute temperature in kelvin."
  },
  {
   "id": "img-n",
   "type": "image",
   "target": "n",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Amount of substance. Mole: Avogadro's number of entities."
  },
  {
   "id": "img-j",
   "type": "image",
   "target": "j",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Luminous intensity. Candela."
  }
 ],
 "deeper": [
  {
   "title": "Why check the dimensions of a formula",
   "html": "<p>An equation that mixes, say, a length on one side and a pressure on the other cannot be right, whatever the numbers. Writing each term in M, L and T catches such mistakes instantly and is a quick way to recover a forgotten formula in an exam.</p><p class='src'>Source: the lecture's dimensional equation slides.</p>"
  }
 ],
 "resources": [
  {
   "title": "SI base units (NIST)",
   "url": "https://www.nist.gov/pml/owm/metric-si/si-units",
   "kind": "Website",
   "why": "Official definitions of the SI units.",
   "note": ""
  },
  {
   "title": "Uncertainty of measurement (NIST)",
   "url": "https://physics.nist.gov/cuu/Uncertainty/",
   "kind": "Website",
   "why": "Basics of expressing uncertainty.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "SI base units (NIST)",
   "url": "https://www.nist.gov/pml/owm/metric-si/si-units"
  },
  {
   "name": "Uncertainty of measurement (NIST)",
   "url": "https://physics.nist.gov/cuu/Uncertainty/"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 0.1,
  "target": 36,
  "styleNote": "No past paper exists for Physics. Stems are short recall and unit-conversion items, with small uncertainty calculations using clean numbers, and the professor's tutorial items in his wording."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["physics1-states"] = {
 "id": "physics1-states",
 "subject": "physics1",
 "group": "States of matter and energetics",
 "title": "Physical states of matter",
 "sourceFile": "Physical States of matter (Physics, Pr. Ghfir)",
 "sourceUrl": "https://drive.google.com/file/d/19npFfZdUYs1EtfFFsMsTLmjXUP2PHH7h/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "What fixes the state of matter",
   "html": "<p>Depending on temperature and pressure, matter is <strong>solid, liquid or gas</strong>, or in the process of changing state. The molecules are the same in every state; only their interactions differ. A state is the result of a <strong>competition between attractive forces that gather the particles and causes of repulsion that disperse them</strong>.</p><table><tr><th></th><th>Solid</th><th>Liquid</th><th>Gas</th><th>Gel (intermediate)</th></tr><tr><td>Molecules</td><td>Orderly, regular and fixed, strong interactions</td><td>Disordered, close, in thermal agitation</td><td>Disordered, very far apart, in perpetual agitation</td><td>Long cross-linked macromolecular chains, often polymers, linked to each other</td></tr><tr><td>Density</td><td>High</td><td>High</td><td>Very low</td><td>Not stated</td></tr><tr><td>Shape</td><td>Determinate</td><td>Indeterminate: takes the container shape by flow</td><td>Indeterminate: takes the container shape</td><td>Intertwined three-dimensional network</td></tr><tr><td>Volume</td><td>Determinate, not varying with P and very little with T</td><td>Fixed, not varying with P and little with T</td><td>Indeterminate, compressible and expandable, varies with P and T</td><td>The network encloses a liquid phase such as water or oil</td></tr></table>"
  },
  {
   "id": "s1",
   "title": "Intermolecular forces",
   "html": "<table><tr><th>Force</th><th>Acts between</th><th>Rule</th></tr><tr><td>Coulomb</td><td>Ions of opposite sign</td><td>F = k·q·q′ / (ε·d²): inversely proportional to the dielectric constant ε and to the square of the distance d</td></tr><tr><td>Van der Waals</td><td>Neutral molecules</td><td>Uneven charge distribution makes a dipole whose field attracts other dipoles; F = k / r⁷; acts at very short distances, F increases when r decreases</td></tr><tr><td>Ion-dipole, solvation</td><td>Ions and molecular dipoles</td><td>An ion attracts the end of the dipole with the opposite charge and becomes surrounded by solvent molecules; hydration when the solvent is water</td></tr><tr><td>Pauli repulsion</td><td>Molecules very close together</td><td>Two electron clouds cannot interpenetrate; F = k / r¹³</td></tr><tr><td>Thermal agitation</td><td>Every atom, molecule or ion</td><td>Brownian motion, 1827: disordered agitation in all directions, intensity rising with absolute temperature; the main cause of dispersion</td></tr></table><p><strong>Dielectric constant and dissociation</strong>: water has a high ε, 78.5 at 25 °C, so F is low and the ions separate: <strong>electrolytic dissociation</strong>. Ethanol has a low ε, 24.3 at 25 °C, so F is high and the ions stay grouped; the ratio of attraction in ethanol to water is 78.5 / 24.3, about 3.2.</p><p><strong>Solvation</strong> is observed when a compound dissolves: its atoms, ions and molecules disperse in the solution through interaction with solvent molecules. Example: Na⁺ in water is surrounded by the <strong>negative oxygen poles</strong> of the water molecules.</p>"
  },
  {
   "id": "s2",
   "title": "Changes of state and thermal regulation",
   "html": "<p>Reciprocal transformations between solid, liquid and gas are reversible, driven by temperature and pressure, with no change of chemical composition.</p><table><tr><th>Transition</th><th>Key points</th></tr><tr><td>Melting, solid to liquid</td><td>While solid and liquid coexist the temperature stays constant, at a value set by the substance: 0 °C for water at 1 atm. It rises again only when the liquid is alone</td></tr><tr><td>Freezing, liquid to solid</td><td>A liquid cooled below its freezing point can stay liquid: superfusion. The temperature then rises to θ₀ and freezing starts</td></tr><tr><td>Boiling, liquid to gas</td><td>Brutal and fast, vapour bubbles within the whole liquid; the temperature depends on the nature of the liquid and the pressure; water boils at 100 °C under 1 atm</td></tr><tr><td>Evaporation, liquid to gas</td><td>Progressive and slow, at the surface only, no bubbles inside the liquid</td></tr><tr><td>Condensation or liquefaction, gas to liquid</td><td>Applied to oxygen and nitrogen, of major interest in intensive care for cylinders and containers</td></tr><tr><td>Sublimation, solid to gas</td><td>Direct passage without a liquid state, endothermic; snow and frost disappearing, air fresheners fading</td></tr></table><p>Beyond the slides: melting and vaporization also absorb heat, so condensation and freezing release it.</p><table><tr><th>Colligative effect</th><th>Law</th><th>Constant and use</th></tr><tr><td>Cryoscopic depression: a solution freezes below its solvent</td><td>Δθ = θ₀ − θs = K × osmolality (Raoult)</td><td>K = 1.86 for water, plasma taken as water; measures the osmolality of biological fluids; salt spread on roads delays ice</td></tr><tr><td>Ebulliometric elevation: a solution boils above its solvent</td><td>Δθ = Ke × osmolality</td><td>Ke = 0.52 for water</td></tr></table><p>Slide note: the elevation line is garbled; the correct statement is that the boiling point of the solution is higher than that of the pure solvent.</p><p><strong>Thermal regulation</strong>: humans are homeotherms, keeping a core temperature near 37 °C whatever the environment. Evaporation of sweat, and of water exhaled from the alveoli, evacuates excess heat and keeps the core temperature stable. A normal adult at rest loses about <strong>500 to 800 mL per day by perspiration</strong> and <strong>250 to 300 mL per day by breathing</strong>, more in heat or intense exercise, hence the need for rehydration.</p>"
  }
 ],
 "exam": [
  "State = balance between attraction and dispersion.",
  "Coulomb: F = kqq′/(εd²); water ε = 78.5 → ions dissociate.",
  "Van der Waals: dipole forces, very short range.",
  "Solvation (hydration in water): ions surrounded by solvent dipoles.",
  "Repulsion (Pauli) and thermal (Brownian) agitation disperse molecules.",
  "Solid ordered and fixed; liquid fixed volume, flows; gas compressible.",
  "Melting and freezing at constant temperature; supercooling possible.",
  "Cryoscopy: Δθ = 1.86 × osmolality (water).",
  "Water evaporation cools the body (latent heat)."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Forces that shape the states of matter",
   "caption": "Attraction gathers, agitation disperses. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs>",
   "parts": {
    "coul": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"20\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Coulomb (ions):",
      "F = kqq′/εd²"
     ],
     "lx": 105,
     "ly": 68
    },
    "vdw": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"200\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Van der Waals",
      "(dipoles): F ∝ 1/r⁷"
     ],
     "lx": 285,
     "ly": 68
    },
    "solv": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"380\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Ion-dipole:",
      "solvation (hydration)"
     ],
     "lx": 465,
     "ly": 68
    },
    "rep": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"560\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Repulsion: F ∝ 1/r¹³;",
      "thermal agitation"
     ],
     "lx": 645,
     "ly": 68
    },
    "s": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"40\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Solid: ordered,",
      "fixed shape and volume"
     ],
     "lx": 140,
     "ly": 198
    },
    "l": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"280\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Liquid: disordered, fixed",
      "volume, flows"
     ],
     "lx": 380,
     "ly": 198
    },
    "g": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d9ecec\" x=\"520\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Gas: far apart,",
      "compressible"
     ],
     "lx": 620,
     "ly": 198
    }
   },
   "arrows": {
    "coul": [
     {
      "t": [
       20,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "vdw": [
     {
      "t": [
       200,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "solv": [
     {
      "t": [
       380,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "rep": [
     {
      "t": [
       560,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "s": [
     {
      "t": [
       40,
       178
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "l": [
     {
      "t": [
       280,
       178
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "g": [
     {
      "t": [
       520,
       178
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ]
   }
  }
 },
 "mcqs": [
  {
   "q": "Which intermolecular force is primarily responsible for the existence of the liquid state and acts over a very short range between neutral molecules?",
   "options": [
    "Covalent bonds",
    "Coulomb's Law forces",
    "Gravitational forces",
    "Ionic bonds",
    "Van Der Waals forces"
   ],
   "answer": 4,
   "why": "Neutral molecules attract each other through Van der Waals forces, which come from the uneven distribution of charge inside the molecule so that it behaves as a dipole. They act only at very short distances.",
   "notes": [
    "Covalent bonds hold atoms inside a molecule; they are not an intermolecular force.",
    "Coulomb forces act between ions of opposite sign, not between neutral molecules.",
    "Gravity is far too weak between molecules to hold a liquid together.",
    "Ionic bonds link cations and anions, which neutral molecules do not carry.",
    ""
   ],
   "tags": [
    "Van der Waals forces"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "bond-vs-intermolecular",
    "coulomb-for-neutral",
    "gravity-between-molecules",
    "bond-vs-intermolecular",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-states/09.webp",
     "lec": "Physical states of matter",
     "n": 9
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-mcq-bio-phys",
    "label": "Professor's MCQ tutorial"
   },
   "followUps": {}
  },
  {
   "q": "In the solid state of matter, particles exhibit which of the following characteristics?",
   "options": [
    "Disordered distribution and indeterminate volume.",
    "Orderly distribution, determinate form, and determinate volume.",
    "Constant movement with high kinetic energy.",
    "Indeterminate form and very weak interactions.",
    "Disordered distribution but determinate volume."
   ],
   "answer": 1,
   "why": "In a solid the molecules have an orderly, regular and fixed distribution with strong interactions: dense matter with a determinate form and a determinate volume.",
   "notes": [
    "Disorder with no fixed volume describes a gas.",
    "",
    "Perpetual agitation of widely spaced molecules describes a gas.",
    "A solid has a fixed form and strong interactions; very weak interactions belong to a gas.",
    "Disordered molecules with a fixed volume describe a liquid."
   ],
   "tags": [
    "solid state"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    "solid-gas-swap",
    null,
    "solid-gas-swap",
    "solid-gas-swap",
    "solid-liquid-swap"
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-mcq-bio-phys",
    "label": "Professor's MCQ tutorial"
   },
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-states/18.webp",
     "lec": "Physical states of matter",
     "n": 18
    }
   ]
  },
  {
   "q": "Which of the following phase transitions is an exothermic process?",
   "options": [
    "Sublimation",
    "Melting, also called fusion",
    "Condensation, also called liquefaction",
    "Vaporization",
    "None of the above"
   ],
   "answer": 2,
   "why": "Melting, vaporization and sublimation absorb heat. Condensation is the reverse of vaporization, so it gives heat back to the surroundings and is exothermic.",
   "notes": [
    "The lecture calls sublimation an endothermic process.",
    "Melting takes heat in to loosen the ordered solid, so it is endothermic.",
    "",
    "Vaporization absorbs heat: that is why evaporating sweat cools the body.",
    "Condensation is among the transitions listed and it releases heat."
   ],
   "tags": [
    "phase transitions - heat exchange"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "sublimation-exothermic",
    "melting-exothermic",
    null,
    "vaporization-exothermic",
    "none-of-above"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-states/32.webp",
     "lec": "Physical states of matter",
     "n": 32
    },
    {
     "src": "files/slides/physics1-states/33.webp",
     "lec": "Physical states of matter",
     "n": 33
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-mcq-bio-phys",
    "label": "Professor's MCQ tutorial"
   },
   "followUps": {},
   "clip": {
    "url": "https://www.youtube.com/watch?v=vSHqgUHzxKw",
    "start": 0,
    "end": 26,
    "caption": "Animation of the states of matter and the phase transitions between them."
   }
  },
  {
   "q": "The process of sublimation is defined as the direct transition from:",
   "options": [
    "Solid to Gas",
    "Liquid to Gas",
    "Solid to Liquid",
    "Liquid to Solid",
    "Gas to Liquid"
   ],
   "answer": 0,
   "why": "Sublimation is the direct passage of a body from the solid to the gaseous state without passing through the liquid state; it is an endothermic process.",
   "notes": [
    "",
    "Liquid to gas is vaporization, by boiling or evaporation.",
    "Solid to liquid is melting.",
    "Liquid to solid is freezing.",
    "Gas to liquid is condensation, also called liquefaction."
   ],
   "tags": [
    "sublimation"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "sublimation-vaporization",
    "sublimation-melting",
    "sublimation-freezing",
    "sublimation-condensation"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-states/32.webp",
     "lec": "Physical states of matter",
     "n": 32
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-mcq-bio-phys",
    "label": "Professor's MCQ tutorial"
   },
   "followUps": {},
   "clip": {
    "url": "https://www.youtube.com/watch?v=vSHqgUHzxKw",
    "start": 0,
    "end": 26,
    "caption": "Animation of the states of matter and the phase transitions between them."
   }
  },
  {
   "q": "Name the interaction the arrow points to.",
   "target": "vdw",
   "options": [
    "Van der Waals forces",
    "Solid",
    "Coulomb force",
    "Dispersing causes"
   ],
   "answer": 0,
   "why": "The arrow points to: Van der Waals forces. Attraction between neutral molecules behaving as dipoles; very short range.",
   "notes": [
    "",
    "A solid is a state of matter, not an interaction.",
    "Coulomb forces act between ions, not neutral molecules.",
    "Dispersing causes are repulsive, while this force is attractive."
   ],
   "miss": [
    null,
    "state-vs-force",
    "vdw-vs-coulomb",
    "force-vs-dispersion"
   ],
   "tags": [
    "states of matter - diagram"
   ],
   "level": "recall",
   "sec": "s1",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-states/09.webp",
     "lec": "Physical states of matter",
     "n": 9
    }
   ]
  },
  {
   "q": "A major function of water evaporation from the body (via perspiration and breathing) is its role in:",
   "options": [
    "Increasing blood pressure.",
    "Absorbing essential nutrients.",
    "Increasing cellular volume.",
    "Enhancing metabolism.",
    "Maintaining thermal stability, called homeothermy, by evacuating excess heat."
   ],
   "answer": 4,
   "why": "Humans are homeotherms with a core temperature near 37 °C. Evaporation of sweat and of water exhaled from the alveoli carries away excess energy as heat, which keeps the core temperature stable.",
   "notes": [
    "Evaporation removes heat and water, and does not raise blood pressure.",
    "Nutrient absorption is a digestive function that evaporation does not serve.",
    "Evaporation removes water from the body, so it does not enlarge cells.",
    "Evaporation cools the body and does not drive metabolism.",
    ""
   ],
   "tags": [
    "thermoregulation - evaporation"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "evaporation-function",
    "evaporation-function",
    "evaporation-function",
    "evaporation-function",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-states/33.webp",
     "lec": "Physical states of matter",
     "n": 33
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-mcq-bio-phys",
    "label": "Professor's MCQ tutorial"
   },
   "followUps": {}
  },
  {
   "q": "The state of a given matter at a given temperature and pressure results from:",
   "options": [
    "A change in the chemical nature of the molecules",
    "The mass of the molecules alone",
    "The pressure alone, whatever the temperature",
    "Attraction competing with dispersion"
   ],
   "answer": 3,
   "why": "Matter is solid, liquid or gas depending on physical conditions. The molecules stay the same, and the state follows the competition between attractive forces that gather particles and causes of repulsion that disperse them.",
   "notes": [
    "The molecules are the same in the three states; only their interactions differ.",
    "Mass does not set the state; the balance of attraction and dispersion does.",
    "Both temperature and pressure matter, and neither acts alone.",
    ""
   ],
   "tags": [
    "determinants of the state of matter"
   ],
   "level": "understanding",
   "sec": "s0",
   "miss": [
    "states-different-molecules",
    "states-single-factor",
    "states-single-factor",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-states/04.webp",
     "lec": "Physical states of matter",
     "n": 4
    },
    {
     "src": "files/slides/physics1-states/05.webp",
     "lec": "Physical states of matter",
     "n": 5
    }
   ],
   "followUps": {}
  },
  {
   "q": "Two ions of opposite sign are held at the same medium and their distance is doubled. How does the force of attraction between them change?",
   "options": [
    "It is halved",
    "It falls to a quarter",
    "It rises fourfold",
    "It is doubled"
   ],
   "answer": 1,
   "why": "F = k·q·q′ / ε·d². With ε unchanged, doubling d multiplies the denominator by 4, so F is divided by 4.",
   "notes": [
    "Coulomb's law has d², not d, in the denominator.",
    "",
    "Distance appears in the denominator, so a longer distance weakens the force.",
    "The force decreases with distance; it never increases."
   ],
   "tags": [
    "Coulomb's law - distance"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "coulomb-distance-linear",
    null,
    "coulomb-direction",
    "coulomb-direction"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-states/07.webp",
     "lec": "Physical states of matter",
     "n": 7
    }
   ],
   "followUps": {}
  },
  {
   "q": "The same two ions are placed at the same distance, first in water with ε = 78.5 and then in ethanol with ε = 24.3. How does the attraction in ethanol compare with that in water?",
   "options": [
    "About three times stronger",
    "The same",
    "About fifty times stronger",
    "About three times weaker"
   ],
   "answer": 0,
   "why": "F is inversely proportional to ε, so the ratio of forces is 78.5 / 24.3, about 3.2. Water's high ε weakens ion attraction, which allows electrolytic dissociation; ethanol keeps ions grouped.",
   "notes": [
    "",
    "The force is inversely proportional to ε, so a different ε gives a different force.",
    "This subtracts the constants, 78.5 − 24.3; the force depends on their ratio.",
    "A lower dielectric constant gives a stronger force, not a weaker one."
   ],
   "tags": [
    "dielectric constant"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    null,
    "dielectric-ignored",
    "dielectric-difference",
    "dielectric-direction"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-states/07.webp",
     "lec": "Physical states of matter",
     "n": 7
    },
    {
     "src": "files/slides/physics1-states/08.webp",
     "lec": "Physical states of matter",
     "n": 8
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which state of matter does the arrow mark?",
   "target": "s",
   "options": [
    "Solid",
    "Solvation",
    "Dispersing causes",
    "Coulomb force"
   ],
   "answer": 0,
   "why": "The arrow points to: Solid. Strong interactions, dense, definite shape and volume.",
   "notes": [
    "",
    "Solvation is an interaction, not a state.",
    "Dispersing causes are interactions, not a state.",
    "Coulomb attraction is an interaction, not a state."
   ],
   "miss": [
    null,
    "state-vs-force",
    "state-vs-force",
    "state-vs-force"
   ],
   "tags": [
    "states of matter - diagram"
   ],
   "level": "recall",
   "sec": "s0",
   "followUps": {}
  },
  {
   "q": "Which expression gives the attractive force between a cation and an anion?",
   "options": [
    "F = k / r⁷",
    "F = k·q·q′·ε / d²",
    "F = k·q·q′ / ε·d²",
    "F = k·q·q′ / ε·d"
   ],
   "answer": 2,
   "why": "Coulomb's law: the attraction between ions of opposite sign is inversely proportional to the dielectric constant and to the square of the distance between them.",
   "notes": [
    "This is the form given for the Van der Waals force between neutral molecules.",
    "The dielectric constant lowers the force, so it belongs in the denominator.",
    "",
    "The distance is squared in Coulomb's law."
   ],
   "tags": [
    "Coulomb's law"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "coulomb-vdw",
    "coulomb-formula",
    null,
    "coulomb-formula"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-states/07.webp",
     "lec": "Physical states of matter",
     "n": 7
    }
   ],
   "followUps": {}
  },
  {
   "q": "Why do salts dissociate readily in water?",
   "options": [
    "Water boils at a higher temperature than ethanol",
    "Water has a high dielectric constant, which strengthens attraction between ions",
    "Water has a low dielectric constant, which weakens attraction between ions",
    "Water has a high dielectric constant, which weakens attraction between ions"
   ],
   "answer": 3,
   "why": "With a high ε, Coulomb attraction between ions is low, so the ions separate: electrolytic dissociation. In ethanol, with a low ε, the force stays high and the ions remain grouped.",
   "notes": [
    "The boiling point plays no part in dissociation.",
    "A high dielectric constant reduces the force, F being inversely proportional to ε.",
    "Water's dielectric constant is high, 78.5 at 25 °C.",
    ""
   ],
   "tags": [
    "dielectric constant",
    "electrolytic dissociation"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "dielectric-vs-boiling",
    "dielectric-direction",
    "dielectric-direction",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-states/08.webp",
     "lec": "Physical states of matter",
     "n": 8
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which statements about Van der Waals forces are correct?",
   "options": [
    "They arise from an uneven distribution of electric charge inside the molecule.",
    "They act only between ions of opposite sign.",
    "They act only over very short distances.",
    "They get stronger as the molecules move apart."
   ],
   "answers": [
    0,
    2
   ],
   "multi": true,
   "why": "A neutral molecule with uneven charge distribution behaves as an electric dipole, whose field attracts other dipoles. F varies as 1/r⁷, so the force increases when r decreases.",
   "notes": [
    "",
    "Ions of opposite sign attract by Coulomb forces; Van der Waals forces act between neutral molecules.",
    "",
    "The force increases when the distance r decreases."
   ],
   "tags": [
    "Van der Waals forces"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    "coulomb-for-neutral",
    null,
    "vdw-distance"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-states/09.webp",
     "lec": "Physical states of matter",
     "n": 9
    }
   ],
   "followUps": {}
  },
  {
   "q": "A Na⁺ ion dissolved in water is surrounded by which part of the water molecules?",
   "options": [
    "Their covalent bonds",
    "Their negative oxygen poles",
    "Their positive hydrogen poles",
    "Their hydrogen nuclei only"
   ],
   "answer": 1,
   "why": "An ion attracts the part of a dipole that carries the opposite charge. Na⁺ is therefore surrounded by the oxygen poles of water molecules, a hydration shell.",
   "notes": [
    "Bonds are inside the molecule; the ion interacts with its poles.",
    "",
    "A cation attracts the negative pole of a dipole, not the positive one.",
    "Hydrogen carries the positive pole, which a cation repels."
   ],
   "tags": [
    "solvation - Na+ hydration"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "bond-vs-intermolecular",
    null,
    "solvation-pole",
    "solvation-pole"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-states/13.webp",
     "lec": "Physical states of matter",
     "n": 13
    }
   ],
   "followUps": {}
  },
  {
   "q": "Identify the phenomenon at the arrow.",
   "target": "solv",
   "options": [
    "Gas",
    "Van der Waals forces",
    "Solvation",
    "Dispersing causes"
   ],
   "answer": 2,
   "why": "The arrow points to: Solvation. Ions attract the opposite poles of solvent dipoles; in water, hydration (Na⁺ surrounded by water oxygens).",
   "notes": [
    "A gas is a state of matter, not an interaction.",
    "Van der Waals forces act between neutral molecules.",
    "",
    "Dispersing causes are repulsive, while this is an attraction between ion and dipole."
   ],
   "miss": [
    "state-vs-force",
    "vdw-vs-solvation",
    null,
    "force-vs-dispersion"
   ],
   "tags": [
    "states of matter - diagram"
   ],
   "level": "recall",
   "sec": "s1",
   "followUps": {}
  },
  {
   "q": "Solvation, and hydration when the solvent is water, comes from which attractive interaction?",
   "options": [
    "Between two electron clouds",
    "Between two neutral molecules in a liquid",
    "Between ions and molecular dipoles",
    "Between cations and anions of opposite sign"
   ],
   "answer": 2,
   "why": "When ions and polar molecules are together, each ion attracts the oppositely charged end of the dipoles and becomes surrounded by solvent molecules: this is solvation.",
   "notes": [
    "Electron clouds repel each other at contact, by the Pauli principle.",
    "That is the Van der Waals force, with no ion involved.",
    "",
    "That is Coulomb attraction, which hydration actually weakens."
   ],
   "tags": [
    "solvation and hydration"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "attractive-vs-repulsive",
    "solvation-vs-vdw",
    null,
    "solvation-vs-coulomb"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-states/11.webp",
     "lec": "Physical states of matter",
     "n": 11
    }
   ]
  },
  {
   "q": "Intermolecular repulsion at very short distances is due to:",
   "options": [
    "Electron clouds that cannot overlap",
    "The attraction between a cation and an anion",
    "The alignment of two molecular dipoles",
    "The high dielectric constant of the solvent"
   ],
   "answer": 0,
   "why": "Two electron clouds cannot interpenetrate: this is the Pauli exclusion principle. The repulsion acts only when molecules are very close, and varies as 1/r¹³.",
   "notes": [
    "",
    "Attraction between oppositely charged ions is a Coulomb force, not a repulsion.",
    "Aligned dipoles attract each other: that is the Van der Waals force.",
    "The dielectric constant reduces ionic attraction and does not create repulsion."
   ],
   "tags": [
    "repulsive forces - Pauli"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    "attractive-vs-repulsive",
    "attractive-vs-repulsive",
    "dielectric-vs-repulsion"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-states/14.webp",
     "lec": "Physical states of matter",
     "n": 14
    }
   ]
  },
  {
   "q": "The main cause of the dispersion of molecules is:",
   "options": [
    "Thermal agitation, whose intensity falls with absolute temperature",
    "Coulomb attraction between ions",
    "Van der Waals attraction, which grows with distance",
    "Thermal agitation, whose intensity rises with absolute temperature"
   ],
   "answer": 3,
   "why": "Every atom, molecule or ion is spontaneously subject to disordered agitation in all directions, Brownian motion, described in 1827. Its intensity increases with absolute temperature and it is the main dispersing cause.",
   "notes": [
    "Brownian agitation becomes more intense as the temperature rises.",
    "Coulomb attraction gathers particles instead of dispersing them.",
    "Van der Waals forces are attractive and weaken as the distance grows.",
    ""
   ],
   "tags": [
    "thermal agitation - Brownian motion"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "agitation-direction",
    "attractive-vs-repulsive",
    "attractive-vs-repulsive",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-states/15.webp",
     "lec": "Physical states of matter",
     "n": 15
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which properties describe the liquid state?",
   "options": [
    "Molecules close to each other and in thermal agitation",
    "The shape of its container",
    "A volume that varies little with temperature",
    "An orderly and regular distribution of molecules",
    "A volume that varies with pressure and temperature"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "A liquid has disordered molecules that are close and in thermal agitation, a high density, an indeterminate shape set by the container and a fixed volume, independent of P and nearly of T.",
   "notes": [
    "",
    "",
    "",
    "Ordered distribution characterises the solid.",
    "A volume that varies with P and T characterises a gas; a liquid volume does not vary with P."
   ],
   "tags": [
    "liquid state"
   ],
   "level": "understanding",
   "sec": "s0",
   "miss": [
    null,
    null,
    null,
    "liquid-solid-swap",
    "liquid-gas-swap"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-states/19.webp",
     "lec": "Physical states of matter",
     "n": 19
    }
   ],
   "followUps": {}
  },
  {
   "q": "Identify the state of matter shown at the arrow.",
   "target": "g",
   "options": [
    "Gas",
    "Dispersing causes",
    "Van der Waals forces",
    "Liquid"
   ],
   "answer": 0,
   "why": "The arrow points to: Gas. Very low density; shape and volume set by the container; compressible and expandable.",
   "notes": [
    "",
    "Dispersing causes are interactions, not a state.",
    "Van der Waals forces are an interaction, not a state.",
    "A liquid has close molecules and a fixed volume."
   ],
   "miss": [
    null,
    "state-vs-force",
    "state-vs-force",
    "gas-liquid-swap"
   ],
   "tags": [
    "states of matter - diagram"
   ],
   "level": "recall",
   "sec": "s0",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-states/20.webp",
     "lec": "Physical states of matter",
     "n": 20
    }
   ]
  },
  {
   "q": "Which states of matter have a determinate volume?",
   "options": [
    "Liquid and gas",
    "Solid and gas",
    "Solid and liquid",
    "Gas only"
   ],
   "answer": 2,
   "why": "The solid and the liquid have a fixed volume that does not vary with pressure and little with temperature. The gas is compressible and expandable and varies with P and T.",
   "notes": [
    "A gas fills its container, so its volume is not determinate.",
    "A gas has an indeterminate volume, compressible and expandable.",
    "",
    "A gas is the state with an indeterminate volume."
   ],
   "tags": [
    "properties of states - volume"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    "gas-volume",
    "gas-volume",
    null,
    "gas-volume"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-states/19.webp",
     "lec": "Physical states of matter",
     "n": 19
    },
    {
     "src": "files/slides/physics1-states/20.webp",
     "lec": "Physical states of matter",
     "n": 20
    }
   ],
   "followUps": {}
  },
  {
   "q": "A gel is classified as an intermediate state because it consists of:",
   "options": [
    "Macromolecular chains cross-linked around a liquid",
    "Ordered ions packed in a fixed crystal lattice",
    "Widely separated molecules in perpetual agitation",
    "A liquid whose molecules have no organised structure"
   ],
   "answer": 0,
   "why": "A gel is a set of long molecular chains, often polymers, linked together in an intertwined three-dimensional network that encloses a liquid phase such as water or oil.",
   "notes": [
    "",
    "That describes a crystalline solid, with no liquid inside.",
    "That describes a gas.",
    "A gel has an intertwined three-dimensional network, so it is more than a plain liquid."
   ],
   "tags": [
    "gel state"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    null,
    "gel-solid-swap",
    "gel-gas-swap",
    "gel-liquid-swap"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-states/21.webp",
     "lec": "Physical states of matter",
     "n": 21
    }
   ]
  },
  {
   "q": "Pure ice is heated at 1 atm. During melting, while solid and liquid coexist, what does the temperature do?",
   "options": [
    "It stays constant at 100 °C",
    "It stays constant at 0 °C",
    "It falls below 0 °C",
    "It keeps rising slowly"
   ],
   "answer": 1,
   "why": "In the mixture of solid and liquid the temperature stays constant at a value that depends on the substance: 0 °C for water at 1 atm. It rises again only when the liquid is alone.",
   "notes": [
    "100 °C is the boiling point of water at 1 atm, not its melting point.",
    "",
    "The temperature does not fall during melting; supercooling happens on cooling a liquid.",
    "Along the plateau the temperature does not rise until all the solid has melted."
   ],
   "tags": [
    "melting - plateau"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "melting-boiling-swap",
    null,
    "melting-plateau",
    "melting-plateau"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-states/23.webp",
     "lec": "Physical states of matter",
     "n": 23
    }
   ],
   "followUps": {}
  },
  {
   "q": "A pure liquid cooled below its freezing point stays liquid, then its temperature returns to θ₀ as it begins to solidify. What is this phenomenon called?",
   "options": [
    "Sublimation",
    "Ebulliometric elevation",
    "Cryoscopic depression",
    "Superfusion"
   ],
   "answer": 3,
   "why": "In superfusion, also called supercooling, the liquid stays in the liquid phase while its temperature is below the freezing point. The temperature then rises to θ₀, which induces freezing.",
   "notes": [
    "Sublimation is the direct passage from solid to gas.",
    "Ebulliometric elevation is the rise of the boiling point by a solute.",
    "Cryoscopic depression is the lowering of the freezing point by a solute.",
    ""
   ],
   "tags": [
    "freezing - superfusion"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "superfusion-sublimation",
    "superfusion-ebullioscopy",
    "superfusion-cryoscopy",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-states/24.webp",
     "lec": "Physical states of matter",
     "n": 24
    }
   ],
   "followUps": {}
  },
  {
   "q": "The arrow marks one of the attractive or dispersing items of the diagram. Which one?",
   "target": "coul",
   "options": [
    "Dispersing causes",
    "Van der Waals forces",
    "Coulomb force",
    "Solvation"
   ],
   "answer": 2,
   "why": "The arrow points to: Coulomb force. Attraction between ions, inversely proportional to the dielectric constant and distance squared; water's high ε (78.5) separates ions.",
   "notes": [
    "Thermal agitation and electron-cloud repulsion disperse particles; the arrow marks an attractive force between ions.",
    "Van der Waals forces act between neutral molecules, not between ions.",
    "",
    "Solvation involves ions and solvent dipoles."
   ],
   "miss": [
    "force-vs-dispersion",
    "vdw-vs-coulomb",
    null,
    "solvation-vs-coulomb"
   ],
   "tags": [
    "states of matter - diagram"
   ],
   "level": "recall",
   "sec": "s1",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-states/07.webp",
     "lec": "Physical states of matter",
     "n": 7
    }
   ]
  },
  {
   "q": "A plasma-like aqueous solution has an osmolality of 0.5 mol/kg. Taking K = 1.86 for water, by how much does its freezing point fall below that of the pure solvent?",
   "options": [
    "0.26 °C",
    "3.72 °C",
    "0.93 °C",
    "1.86 °C"
   ],
   "answer": 2,
   "why": "Raoult's law: Δθ = K × osmolality = 1.86 × 0.5 = 0.93 °C. The freezing temperature of a solution is lower than that of the solvent.",
   "notes": [
    "This uses 0.52, the ebulliometric constant, instead of 1.86.",
    "This divides K by the osmolality; Raoult's law multiplies them.",
    "",
    "This is K itself, for an osmolality of 1 mol/kg."
   ],
   "tags": [
    "cryoscopic depression - calculation"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "cryo-ebullio-constant",
    "raoult-division",
    null,
    "raoult-constant-only"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-states/25.webp",
     "lec": "Physical states of matter",
     "n": 25
    },
    {
     "src": "files/slides/physics1-states/26.webp",
     "lec": "Physical states of matter",
     "n": 26
    }
   ],
   "followUps": {}
  },
  {
   "q": "An aqueous solution has an osmolality of 1 mol/kg and Ke = 0.52 for water. What is its boiling point at 1 atm?",
   "options": [
    "100.52 °C",
    "99.48 °C",
    "100 °C",
    "101.86 °C"
   ],
   "answer": 0,
   "why": "The ebulliometric elevation is Δθ = Ke × osmolality = 0.52 × 1 = 0.52 °C, added to the 100 °C boiling point of pure water at 1 atm.",
   "notes": [
    "",
    "A solute raises the boiling point; it does not lower it.",
    "The boiling point of the solution is higher than the 100 °C of the pure solvent.",
    "This uses 1.86, the cryoscopic constant, instead of 0.52."
   ],
   "tags": [
    "ebulliometric elevation"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    null,
    "ebullioscopy-direction",
    "ebullioscopy-ignored",
    "cryo-ebullio-constant"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-states/29.webp",
     "lec": "Physical states of matter",
     "n": 29
    }
   ]
  },
  {
   "q": "Why is salt spread on roads in winter?",
   "options": [
    "It makes the ice sublime into the air",
    "It lowers the freezing temperature of water",
    "It raises the boiling temperature of water on the road",
    "It makes the road water evaporate faster"
   ],
   "answer": 1,
   "why": "A solute lowers the freezing point of the solvent, the cryoscopic depression, so salty water stays liquid at temperatures where pure water would freeze. The same property is used to measure osmolality.",
   "notes": [
    "Salt does not make ice change directly into gas.",
    "",
    "Boiling is irrelevant on cold roads; the aim is to keep ice from forming.",
    "Salt acts on the freezing temperature; it does not speed up evaporation."
   ],
   "tags": [
    "cryoscopic depression - applications"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "salt-sublimation",
    null,
    "salt-boiling",
    "salt-superfusion"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-states/25.webp",
     "lec": "Physical states of matter",
     "n": 25
    }
   ]
  },
  {
   "q": "Which statements about evaporation, as opposed to boiling, are correct?",
   "options": [
    "It occurs throughout the liquid, with vapour bubbles.",
    "It occurs at the surface of the liquid, without bubbles inside it.",
    "It is a brutal and fast phenomenon.",
    "It is a progressive and slow phenomenon."
   ],
   "answers": [
    1,
    3
   ],
   "multi": true,
   "why": "Boiling is brutal and fast, with vapour bubbles in the whole liquid at a temperature set by the liquid and the pressure. Evaporation is slow and occurs only at the surface.",
   "notes": [
    "Bubbles within the liquid are the mark of boiling.",
    "",
    "That describes boiling.",
    ""
   ],
   "tags": [
    "boiling vs evaporation"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "boiling-evaporation-swap",
    null,
    "boiling-evaporation-swap",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-states/30.webp",
     "lec": "Physical states of matter",
     "n": 30
    }
   ]
  },
  {
   "q": "Name the state of matter at the arrow.",
   "target": "l",
   "options": [
    "Solid",
    "Van der Waals forces",
    "Liquid",
    "Coulomb force"
   ],
   "answer": 2,
   "why": "The arrow points to: Liquid. Close but disordered molecules; takes the container's shape; nearly incompressible.",
   "notes": [
    "A solid has an ordered distribution and fixed shape.",
    "Van der Waals forces are an interaction, not a state.",
    "",
    "Coulomb attraction is an interaction, not a state."
   ],
   "miss": [
    "liquid-solid-swap",
    "state-vs-force",
    null,
    "state-vs-force"
   ],
   "tags": [
    "states of matter - diagram"
   ],
   "level": "recall",
   "sec": "s0",
   "followUps": {}
  },
  {
   "q": "The boiling temperature of a liquid depends on:",
   "options": [
    "The volume of liquid only",
    "The nature of the liquid alone, never the pressure",
    "The surface area exposed to air only",
    "The nature of the liquid and the pressure"
   ],
   "answer": 3,
   "why": "Boiling happens at a temperature that depends on the nature of the liquid and on the pressure: water boils at 100 °C under 1 atm, by convention.",
   "notes": [
    "Neither a bigger nor a smaller volume changes the boiling point.",
    "Pressure matters too: 100 °C for water is its boiling point under 1 atm.",
    "Surface area affects how fast evaporation goes, not the boiling temperature.",
    ""
   ],
   "tags": [
    "boiling point"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "boiling-volume",
    "boiling-pressure",
    "boiling-evaporation-swap",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-states/28.webp",
     "lec": "Physical states of matter",
     "n": 28
    }
   ]
  },
  {
   "q": "Which medical use of the condensation of gases is mentioned in the lecture?",
   "options": [
    "Storing oxygen and nitrogen for intensive care",
    "Cooling the body in hot weather by sweating",
    "Keeping hospital roads free of ice in winter",
    "Measuring the osmolality of plasma from its freezing point"
   ],
   "answer": 0,
   "why": "Liquefaction of gases such as oxygen or nitrogen is of major interest for medical applications, particularly in intensive care, through cylinders and containers.",
   "notes": [
    "",
    "That is the role of water evaporation, the opposite transition.",
    "That is the road-salt use of cryoscopic depression.",
    "That uses cryoscopic depression of the freezing point."
   ],
   "tags": [
    "condensation of gases"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "condensation-evaporation",
    "condensation-cryoscopy",
    "condensation-cryoscopy"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-states/31.webp",
     "lec": "Physical states of matter",
     "n": 31
    }
   ]
  },
  {
   "q": "Which of the following is an example of sublimation?",
   "options": [
    "A puddle that dries in the sun",
    "An ice cube turning into water",
    "An air freshener that fades over time",
    "Mist forming droplets on a cold mirror"
   ],
   "answer": 2,
   "why": "Sublimation is the passage from solid straight to gas, without a liquid state. The lecture gives the disappearance of snow and frost and air fresheners that fade as examples.",
   "notes": [
    "A liquid becoming vapour is evaporation.",
    "Solid to liquid is melting.",
    "",
    "Gas to liquid is condensation."
   ],
   "tags": [
    "sublimation"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "sublimation-vaporization",
    "sublimation-melting",
    null,
    "sublimation-condensation"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-states/32.webp",
     "lec": "Physical states of matter",
     "n": 32
    }
   ],
   "followUps": {}
  },
  {
   "q": "According to the lecture, how much water does a normal adult at rest lose each day through perspiration and through breathing?",
   "options": [
    "50 to 80 mL by perspiration and 25 to 30 mL by breathing",
    "500 to 800 mL by perspiration and 250 to 300 mL by breathing",
    "5 to 8 L by perspiration and 2.5 to 3 L by breathing",
    "250 to 300 mL by perspiration and 500 to 800 mL by breathing"
   ],
   "answer": 1,
   "why": "At rest an adult loses on average 500 to 800 mL per day through perspiration and 250 to 300 mL through breathing, and more in heat or intense exercise, hence the need for rehydration.",
   "notes": [
    "These values are ten times too low.",
    "",
    "These values are ten times too high for a resting adult.",
    "The two figures are swapped: perspiration is the larger loss."
   ],
   "tags": [
    "water evaporation - daily loss"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "water-loss-magnitude",
    null,
    "water-loss-magnitude",
    "water-loss-swap"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-states/35.webp",
     "lec": "Physical states of matter",
     "n": 35
    }
   ]
  },
  {
   "q": "What does the arrowed box of the diagram stand for?",
   "target": "rep",
   "options": [
    "Liquid",
    "Solvation",
    "Dispersing causes",
    "Solid"
   ],
   "answer": 2,
   "why": "The arrow points to: Dispersing causes. Electron-cloud repulsion at contact (Pauli) and Brownian thermal agitation, rising with temperature.",
   "notes": [
    "A liquid is a state of matter, not a cause of dispersion.",
    "Solvation is an attractive ion-dipole interaction.",
    "",
    "A solid is a state of matter, not a cause of dispersion."
   ],
   "miss": [
    "state-vs-force",
    "attractive-vs-repulsive",
    null,
    "state-vs-force"
   ],
   "tags": [
    "states of matter - diagram"
   ],
   "level": "recall",
   "sec": "s1",
   "followUps": {}
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>A state is a competition</strong>: <strong>attractive forces that gather the particles against thermal agitation that disperses them</strong>. <strong>The molecules are identical in all three states — only their interactions differ</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The four intermolecular forces, by their distance law</strong>: <strong>Coulomb</strong> between ions, <strong>F = kqq′/εd²</strong> · <strong>Van der Waals</strong> between neutral dipoles, <strong>F = k/r⁷</strong>, very short range · <strong>ion-dipole</strong>, which is <strong>solvation</strong> (hydration in water) · <strong>Pauli repulsion</strong>, <strong>F = k/r¹³</strong>, because electron clouds cannot interpenetrate."
  },
  {
   "t": "note",
   "html": "<strong>The dielectric constant decides whether ions separate</strong>: water's <strong>ε = 78.5</strong> makes the attraction weak, so <strong>ions dissociate</strong>; ethanol's <strong>ε = 24.3</strong> leaves them <strong>about 3.2 times more strongly attracted</strong>, so they stay grouped."
  },
  {
   "t": "note",
   "html": "<strong>Boiling against evaporation</strong>: <strong>boiling</strong> is <strong>brutal and fast, with bubbles throughout the liquid</strong>, at a temperature set by the pressure; <strong>evaporation</strong> is <strong>slow, at the surface only, with no bubbles</strong>. And <strong>sublimation</strong> goes solid straight to gas, <strong>endothermic</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The two colligative laws</strong>: <strong>cryoscopic depression Δθ = K × osmolality</strong> with <strong>K = 1.86</strong> for water — this is <strong>how the osmolality of a biological fluid is measured</strong>; <strong>ebulliometric elevation</strong> with <strong>Ke = 0.52</strong>. <strong>A solution freezes below and boils above its pure solvent</strong>."
  },
  {
   "t": "note",
   "html": "<strong>During a change of state the temperature does not move</strong>: while solid and liquid coexist it stays at the substance's own value (<strong>0 °C for water at 1 atm</strong>) and rises again only once the liquid is alone. <strong>Superfusion</strong> is a liquid cooled below its freezing point that has not frozen yet."
  },
  {
   "t": "clinic",
   "html": "<strong>Humans are homeotherms</strong>, and the heat leaves by evaporation: about <strong>500 to 800 mL a day through perspiration</strong> and <strong>250 to 300 mL through breathing</strong> — more in heat or exercise, hence rehydration."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "What determines the state of matter?",
   "back": "Competition between attractive forces (Coulomb, Van der Waals, ion-dipole) and dispersing causes (repulsion, thermal agitation)."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Coulomb's law and water?",
   "back": "F = kqq′/(εd²); water's high ε (78.5) weakens ionic attraction → electrolytic dissociation."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Van der Waals and solvation?",
   "back": "Van der Waals: attraction between dipoles of neutral molecules. Solvation: ions surrounded by solvent dipoles (hydration in water)."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Properties of solid, liquid, gas, gel?",
   "back": "Solid: ordered, fixed shape and volume. Liquid: fixed volume, flows. Gas: compressible. Gel: macromolecular network enclosing a liquid."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Melting and supercooling?",
   "back": "Melting occurs at constant temperature; a liquid can supercool below its freezing point before solidifying."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Cryoscopy?",
   "back": "Δθ = K × osmolality (K = 1.86 for water); used to measure osmolality of plasma."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Role of evaporation in thermoregulation?",
   "back": "Evaporating sweat absorbs latent heat, the main heat loss when ambient temperature is high."
  },
  {
   "id": "img-coul",
   "type": "image",
   "target": "coul",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Coulomb force. Attraction between ions, inversely proportional to the dielectric constant and distance squared; water's high ε (78.5) separates ions."
  },
  {
   "id": "img-vdw",
   "type": "image",
   "target": "vdw",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Van der Waals forces. Attraction between neutral molecules behaving as dipoles; very short range."
  },
  {
   "id": "img-solv",
   "type": "image",
   "target": "solv",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Solvation. Ions attract the opposite poles of solvent dipoles; in water, hydration (Na⁺ surrounded by water oxygens)."
  },
  {
   "id": "img-rep",
   "type": "image",
   "target": "rep",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Dispersing causes. Electron-cloud repulsion at contact (Pauli) and Brownian thermal agitation, rising with temperature."
  },
  {
   "id": "img-s",
   "type": "image",
   "target": "s",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Solid. Strong interactions, dense, definite shape and volume."
  },
  {
   "id": "img-l",
   "type": "image",
   "target": "l",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Liquid. Close but disordered molecules; takes the container's shape; nearly incompressible."
  },
  {
   "id": "img-g",
   "type": "image",
   "target": "g",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Gas. Very low density; shape and volume set by the container; compressible and expandable."
  }
 ],
 "deeper": [
  {
   "title": "Why cryoscopy measures osmolality",
   "html": "<p>Dissolved particles make it harder for solvent molecules to organise into a crystal, lowering the freezing point in proportion to the number of particles per kilogram of solvent, whatever their nature. Measuring how far below 0 °C plasma or urine freezes therefore counts all its dissolved particles, which is how osmometers work in the lab.</p><p class='src'>Source: the lecture's freezing and Raoult's law slides.</p>"
  }
 ],
 "resources": [
  {
   "title": "States of matter (Khan Academy)",
   "url": "https://www.khanacademy.org/science/chemistry/states-of-matter-and-intermolecular-forces",
   "kind": "Website",
   "why": "Intermolecular forces and phase changes.",
   "note": ""
  },
  {
   "title": "Colligative properties (Chemistry LibreTexts)",
   "url": "https://chem.libretexts.org/",
   "kind": "Website",
   "why": "Search 'freezing point depression'.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "States of matter (Khan Academy)",
   "url": "https://www.khanacademy.org/science/chemistry/states-of-matter-and-intermolecular-forces"
  },
  {
   "name": "Colligative properties (Chemistry LibreTexts)",
   "url": "https://chem.libretexts.org/"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 0.1,
  "target": 34,
  "styleNote": "No past paper exists for Physics. Stems are short recall items on the forces and the properties of each state, with small cryoscopy and ebulliometry calculations using clean numbers, plus the professor's tutorial items in his wording."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["physics1-water"] = {
 "id": "physics1-water",
 "subject": "physics1",
 "group": "States of matter and energetics",
 "title": "Biophysics of water and solutions",
 "sourceFile": "Biophysics of water and solutions (Physics, Pr. Ghfir)",
 "sourceUrl": "https://drive.google.com/file/d/1cSF-9zmVXKx6Zmjxk9lZeQox2Bfs6t1o/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Body water",
   "html": "<p>Water is almost two thirds of body weight, the reference fluid in biophysics and the solvent of medications. <strong>Total body water is about 60 to 65% of body weight</strong>, higher in infants (about 75%) and decreasing with age. It transports substances, regulates temperature and supports cell function.</p><table><tr><th>Compartment</th><th>Share of body weight</th></tr><tr><td>Total body water</td><td>60 to 65%</td></tr><tr><td>Intracellular water</td><td>about 40%</td></tr><tr><td>Extracellular water</td><td>about 20%</td></tr><tr><td>Interstitial fluid, part of extracellular</td><td>about 15.5%</td></tr><tr><td>Plasma water, part of extracellular</td><td>about 4.5%</td></tr></table>"
  },
  {
   "id": "s1",
   "title": "Properties of water",
   "html": "<p>H₂O has <strong>polar covalent bonds</strong> because oxygen is more electronegative than hydrogen. Molecules group together through electrostatic <strong>hydrogen bonds</strong>. This polarity lets water dissolve many substances and act as a universal solvent. With water as the solvent, solvation is called <strong>hydration</strong>.</p><table><tr><th>Property</th><th>Value or meaning</th></tr><tr><td>Boiling and freezing</td><td>100 °C under 1 atm; 0 °C</td></tr><tr><td>Density</td><td>About 1 g/cm³ liquid, 0.91 g/cm³ ice, so ice floats</td></tr><tr><td>Specific heat capacity</td><td>Extremely high, 4.184 J/g·°C: energy to raise 1 g by 1 °C</td></tr><tr><td>Surface tension</td><td>High, about 72 mN/m at 25 °C, due to hydrogen bonds</td></tr><tr><td>Dielectric constant</td><td>78.5 at 25 °C, exceptionally high: excellent solvent for ionic and polar substances</td></tr><tr><td>Amphoteric</td><td>Acts as an acid and as a base</td></tr><tr><td>Hydrolysis and redox</td><td>Breaks and forms chemical bonds; acts as oxidizing and reducing agent</td></tr><tr><td>Dissolving power</td><td>Linked to polarity and the ability to mix with the substance</td></tr><tr><td>Dissociating power</td><td>Separates the ions of an ionic crystal</td></tr></table><p>Slide note: the slide says dissociation breaks intramolecular bonds; in an ionic crystal what separates are the ions held by ionic bonds.</p>"
  },
  {
   "id": "s2",
   "title": "Solutions and concentrations",
   "html": "<p>A <strong>solution</strong> is solvent plus one or more solutes in a single liquid phase.</p><table><tr><th>Concentration</th><th>Formula</th><th>Unit</th></tr><tr><td>Mass concentration</td><td>C = mᵢ / V of solution</td><td>g/L or kg/m³</td></tr><tr><td>Molarity</td><td>C = n / V of solution</td><td>mol/L; the sum over solutes is the osmolarity</td></tr><tr><td>Molality</td><td>C = nᵢ / m of solvent</td><td>mol/kg; the sum over solutes is the osmolality</td></tr><tr><td>Equivalent concentration</td><td>C_Eq = molarity × valence</td><td>Eq/L or mEq/L</td></tr><tr><td>Molar fraction</td><td>xᵢ = nᵢ / n, with n = Σ nᵢ</td><td>dimensionless, Σ xᵢ = 1, independent of temperature and pressure</td></tr></table><p>The osmolality of a biological fluid is measured by its cryoscopic depression, Δθ = K × osmolality with K = 1.86 for water (see the states lecture).</p><p><strong>Equivalent</strong>: the fraction of a mole of ions that carries the charge of a mole, the Faraday constant q₀ ≈ 96,500 C. For valence z, 1 mol = z Eq, so 1 eq = 1/z mol: Na⁺ 1 mol = 1 Eq; Ca²⁺ 1 mol = 2 Eq. A cation carries +ze and an anion −ze.</p><p><strong>Electroneutrality</strong>: total anionic Eq = total cationic Eq, which gives an unknown ion. Example: 20 mEq/L Na⁺ and 45 mEq/L Cl⁻ give 45 = 20 + X, so X = 25 mEq/L K⁺. Mole fraction example: 40 mmol Na⁺, 100 mmol Cl⁻ and 60 mmol K⁺ out of 200 mmol give 0.2, 0.5 and 0.3.</p>"
  },
  {
   "id": "s3",
   "title": "Dissolution of liquids, solids and gases",
   "html": "<p><strong>Dissolution</strong> is a solute breaking into elementary particles and dispersing evenly in a solvent to form a homogeneous solution.</p><table><tr><th>Solute</th><th>Rule</th></tr><tr><td>Liquid</td><td>Miscibility: two liquids mix in all proportions, like water and ethanol; the opposite is immiscibility, like oil and water. Miscible liquids have similar polarities and attractive forces between their molecules</td></tr><tr><td>Solid</td><td>Needs attractive forces between solid and solvent particles; polar water exerts strong ones, so it is a very good solvent. Solubility is usually given in grams of solute per 100 g of solvent at a stated temperature. When more solid is added than dissolves, the solution is saturated</td></tr><tr><td>Gas</td><td>Governed by Henry's law: solubility is directly proportional to the partial pressure of the gas above the liquid (see the gases lecture)</td></tr></table><p><strong>Supersaturation</strong>: a solution holds more solute than its solubility limit at that temperature, a metastable state, made by dissolving at a higher temperature then cooling. It is very unstable: a single added crystal makes the excess crystallize rapidly.</p>"
  },
  {
   "id": "s4",
   "title": "Electrolytic dissociation",
   "html": "<p>Electrolytic dissociation is the separation of the ions of dissolved molecules, such as NaCl in water, into cations and anions. It <strong>increases the electrical conductivity</strong> of the solution.</p><table><tr><th></th><th>Strong electrolyte</th><th>Weak electrolyte</th></tr><tr><td>Dissociation</td><td>Complete</td><td>Only partial, most of the compound stays un-ionized</td></tr><tr><td>Free ions and conductivity</td><td>Many ions, high conductivity</td><td>Few ions, low conductivity</td></tr><tr><td>Examples</td><td>HCl, H₂SO₄, NaOH, NaCl</td><td>CH₃COOH, H₂CO₃, NH₃</td></tr></table><p>The <strong>degree of dissociation</strong> α = dissociated molecules / initial molecules; it depends on the solute, the solvent, the temperature and the concentration.</p>"
  },
  {
   "id": "s5",
   "title": "Measuring the volume of a fluid compartment",
   "html": "<p>The <strong>dilution principle</strong>: a quantity n of tracer, in a syringe volume V₁ at concentration C₁ = n / V₁, is injected into a compartment of unknown volume V₂. After homogenization the sample has C₂ = n / V₂, so <strong>C₁ × V₁ = C₂ × V₂ and V₂ = C₁ × V₁ / C₂</strong>.</p><p>A good tracer spreads evenly through the compartment, does not diffuse outside it, is not metabolized during the measurement and does not change the compartment volume.</p><table><tr><th>Compartment</th><th>Tracer</th></tr><tr><td>Total body water</td><td>Deuterium-labeled water, which diffuses freely through the body</td></tr><tr><td>Vascular compartment</td><td>Red blood cells labeled with chromium 51 or iron 59</td></tr></table>"
  }
 ],
 "exam": [
  "Total body water 60-65% (infants ~75%); intracellular 40%, extracellular 20% (interstitial 15.5, plasma 4.5).",
  "Water: polar, hydrogen bonds, universal solvent.",
  "Ice density 0.91 → floats; specific heat 4.184 J/g·°C.",
  "Dielectric constant 78.5; surface tension ~72 mN/m.",
  "Amphoteric; dissolving and dissociating power.",
  "1 mol of ion of valence z = z Eq; Faraday ≈ 96,500 C.",
  "Molarity (mol/L) → osmolarity; molality (mol/kg) → osmolality.",
  "C_Eq = molarity × valence.",
  "Electroneutrality: Σ anion Eq = Σ cation Eq.",
  "Strong electrolytes dissociate completely; α = dissociated / initial.",
  "Dilution: C₁V₁ = C₂V₂; good tracer stays in the compartment."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Body water compartments",
   "caption": "As a percentage of body weight (adult). Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"480\" y1=\"50\" x2=\"120\" y2=\"170\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"480\" y1=\"50\" x2=\"440\" y2=\"170\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"540\" y1=\"200\" x2=\"440\" y2=\"260\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"540\" y1=\"200\" x2=\"620\" y2=\"260\"/>",
   "parts": {
    "tot": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"280\" y=\"20\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Total body water",
      "60-65% (infant ~75%)"
     ],
     "lx": 380,
     "ly": 48
    },
    "ic": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"120\" y=\"140\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Intracellular",
      "~40%"
     ],
     "lx": 220,
     "ly": 168
    },
    "ec": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"440\" y=\"140\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Extracellular",
      "~20%"
     ],
     "lx": 540,
     "ly": 168
    },
    "int": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"360\" y=\"260\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Interstitial",
      "~15.5%"
     ],
     "lx": 440,
     "ly": 288
    },
    "pl": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"540\" y=\"260\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Plasma water",
      "~4.5%"
     ],
     "lx": 620,
     "ly": 288
    }
   },
   "arrows": {
    "tot": [
     {
      "t": [
       280,
       28
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "ic": [
     {
      "t": [
       120,
       148
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "ec": [
     {
      "t": [
       440,
       148
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "int": [
     {
      "t": [
       360,
       268
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "pl": [
     {
      "t": [
       540,
       268
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ]
   }
  }
 },
 "mcqs": [
  {
   "q": "What is the approximate percentage of total body weight that Intracellular Water accounts for in a healthy adult?",
   "options": [
    "≈ 80%",
    "≈ 10%",
    "≈ 60%",
    "≈ 20%",
    "≈ 40%"
   ],
   "answer": 4,
   "why": "Total body water is about 60 to 65% of body weight, split into intracellular water ≈ 40% and extracellular water ≈ 20%, itself interstitial ≈ 15.5% and plasma ≈ 4.5%.",
   "notes": [
    "No compartment of body water reaches 80% of body weight.",
    "Ten percent is well below any compartment of body water; intracellular water is the largest one.",
    "About 60 to 65% is total body water, intracellular and extracellular together.",
    "About 20% is the extracellular water, not the intracellular one.",
    ""
   ],
   "tags": [
    "body water compartments"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    "compartment-percentage",
    "compartment-percentage",
    "ic-total-swap",
    "ic-ec-swap",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-water/04.webp",
     "lec": "Biophysics of water and solutions",
     "n": 4
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-mcq-bio-phys",
    "label": "Professor's MCQ tutorial"
   },
   "followUps": {}
  },
  {
   "q": "The ability of water to act as an excellent solvent, especially for salts and polar molecules, is primarily due to its:",
   "options": [
    "Ability to form Hydrogen bonds due to polarity.",
    "Small molecular size",
    "Ability to keep a neutral pH",
    "High density",
    "Low specific heat capacity"
   ],
   "answer": 0,
   "why": "Water is a polar molecule, since oxygen is more electronegative than hydrogen. Its polarity and hydrogen bonding give strong attractive forces on the particles of a solute, which makes it a very good solvent.",
   "notes": [
    "",
    "Size is not the cause; polarity and hydrogen bonding are.",
    "Keeping a neutral pH does not make water a solvent; polarity and hydrogen bonding do.",
    "The density of liquid water is about 1 g/cm³, and it has no bearing on dissolving power.",
    "Water's specific heat capacity is extremely high, and it is unrelated to dissolving."
   ],
   "tags": [
    "water as solvent",
    "polarity"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    "solvent-size",
    "solvent-ph",
    "solvent-density",
    "specific-heat-direction"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-water/05.webp",
     "lec": "Biophysics of water and solutions",
     "n": 5
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-mcq-bio-phys",
    "label": "Professor's MCQ tutorial"
   },
   "followUps": {}
  },
  {
   "q": "The phenomenon where water molecules surround and interact with solute particles is specifically termed:",
   "options": [
    "Osmosis",
    "Hydration",
    "Ionization",
    "Solvation",
    "Dissociation"
   ],
   "answer": 1,
   "why": "Solvation is the dispersion of a solute among solvent molecules through interaction with them. When the solvent is water, the phenomenon is called hydration.",
   "notes": [
    "Osmosis is the movement of water across a membrane.",
    "",
    "Ionization is the formation of ions from a neutral molecule.",
    "Solvation is the general term for any solvent; with water as the solvent it is called hydration.",
    "Dissociation is the separation of an ionic compound into ions."
   ],
   "tags": [
    "hydration",
    "solvation"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "hydration-osmosis",
    null,
    "hydration-ionization",
    "solvation-hydration",
    "hydration-dissociation"
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-mcq-bio-phys",
    "label": "Professor's MCQ tutorial"
   },
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-water/09.webp",
     "lec": "Biophysics of water and solutions",
     "n": 9
    }
   ]
  },
  {
   "q": "The clinical measurement of a biological fluid's Osmolality, the concentration of osmotically active particles, is commonly achieved using the phenomenon of:",
   "options": [
    "Vaporization.",
    "Boiling point elevation.",
    "Viscosity measurement.",
    "Cryoscopic depression, the decrease of the freezing point.",
    "Diffusion."
   ],
   "answer": 3,
   "why": "The lowering of the freezing point is Δθ = K × osmolality, with K = 1.86 for water, so measuring Δθ gives the osmolality of a biological fluid.",
   "notes": [
    "Vaporization is the passage from liquid to gas, not a measure of osmolality.",
    "The boiling point rises with osmolality too, but the routine measurement uses the freezing point.",
    "Viscosity describes flow resistance, not the number of particles.",
    "",
    "Diffusion moves solutes along a gradient; it does not measure osmolality."
   ],
   "tags": [
    "osmolality - measurement"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "osmolality-method",
    "boiling-for-osmolality",
    "osmolality-method",
    null,
    "osmolality-method"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-water/13.webp",
     "lec": "Biophysics of water and solutions",
     "n": 13
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-mcq-bio-phys",
    "label": "Professor's MCQ tutorial"
   },
   "followUps": {}
  },
  {
   "q": "What is the key difference between Molality (C_m) and Molar Concentration (C)?",
   "options": [
    "C_m is temperature-dependent, while C is temperature-independent.",
    "C_m is calculated using equivalents, while C is calculated using moles.",
    "C_m uses the mass of the solvent in kg, while C uses the volume of the solution in L.",
    "C_m uses the volume of the solution, while C uses the mass of the solute.",
    "C_m only applies to strong electrolytes."
   ],
   "answer": 2,
   "why": "Molarity is n/V in mol/L, moles of solute per volume of solution. Molality is n/m in mol/kg, moles of solute per mass of solvent. Their sums over all solutes are the osmolarity and the osmolality.",
   "notes": [
    "A mass does not change with temperature but a volume does, so the reverse is true.",
    "Both are expressed in moles; equivalents belong to the equivalent concentration.",
    "",
    "The two definitions are mixed up: molality is moles per mass of solvent.",
    "Molality applies to any solute."
   ],
   "tags": [
    "molality vs molarity"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "temperature-dependence-swap",
    "equivalent-vs-molal",
    null,
    "molality-molarity-swap",
    "molality-restricted"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-water/12.webp",
     "lec": "Biophysics of water and solutions",
     "n": 12
    },
    {
     "src": "files/slides/physics1-water/13.webp",
     "lec": "Biophysics of water and solutions",
     "n": 13
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-mcq-bio-phys",
    "label": "Professor's MCQ tutorial"
   },
   "followUps": {}
  },
  {
   "q": "Which statement correctly describes a Strong Electrolyte in solution?",
   "options": [
    "It dissociates completely into ions.",
    "It dissociates only partially into ions.",
    "It has a high pH.",
    "It does not dissociate at all but remains as a neutral molecule.",
    "It must be a large protein molecule."
   ],
   "answer": 0,
   "why": "Strong electrolytes dissociate completely into ions, give many free ions and conduct electricity well. Examples are the strong acids HCl and H₂SO₄, the base NaOH and soluble salts such as NaCl.",
   "notes": [
    "",
    "Partial dissociation describes a weak electrolyte.",
    "Strong acids such as HCl are strong electrolytes with a low pH, so pH does not define the class.",
    "A strong electrolyte yields a large number of free ions.",
    "Examples are HCl, H₂SO₄, NaOH and NaCl, none of which is a protein."
   ],
   "tags": [
    "strong electrolytes"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    null,
    "strong-weak-swap",
    "strong-ph",
    "strong-nondissociating",
    "strong-protein"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-water/31.webp",
     "lec": "Biophysics of water and solutions",
     "n": 31
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-mcq-bio-phys",
    "label": "Professor's MCQ tutorial"
   },
   "followUps": {}
  },
  {
   "q": "Name the water compartment shown at the arrow.",
   "target": "ic",
   "options": [
    "Plasma water",
    "Intracellular water",
    "Total body water",
    "Interstitial fluid"
   ],
   "answer": 1,
   "why": "The arrow points to: Intracellular water. About 40% of body weight.",
   "notes": [
    "Plasma water is only about 4.5% of body weight.",
    "",
    "Total body water is the sum of the compartments, 60 to 65%.",
    "Interstitial fluid is about 15.5%, outside the cells."
   ],
   "miss": [
    "compartment-swap",
    null,
    "compartment-swap",
    "compartment-swap"
   ],
   "tags": [
    "body water compartments - diagram"
   ],
   "level": "recall",
   "sec": "s0",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-water/04.webp",
     "lec": "Biophysics of water and solutions",
     "n": 4
    }
   ]
  },
  {
   "q": "When measuring the volume of a fluid compartment in the body using the dilution principle, a good tracer must possess which property?",
   "options": [
    "It must diffuse freely outside the target compartment.",
    "It must be an ion with a high electrical potential.",
    "It must significantly change the volume of the compartment upon introduction.",
    "It must be highly metabolized during the measurement time.",
    "It must spread evenly throughout the compartment and not diffuse outside."
   ],
   "answer": 4,
   "why": "A good tracer spreads evenly in the compartment, hardly diffuses outside it, is not metabolized during the measurement and does not change the compartment's volume.",
   "notes": [
    "A tracer that leaves the compartment would be diluted in a larger volume.",
    "Electrical potential is not a criterion for a tracer.",
    "Its introduction must not change the volume being measured.",
    "A tracer must not be metabolized during the measurement.",
    ""
   ],
   "tags": [
    "dilution principle - tracer"
   ],
   "level": "understanding",
   "sec": "s5",
   "miss": [
    "tracer-leaks",
    "tracer-ion",
    "tracer-changes-volume",
    "tracer-metabolized",
    null
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-mcq-bio-phys",
    "label": "Professor's MCQ tutorial"
   },
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-water/37.webp",
     "lec": "Biophysics of water and solutions",
     "n": 37
    }
   ]
  },
  {
   "q": "How does total body water, as a fraction of body weight, vary with age?",
   "options": [
    "It is the same at every age, near 60%",
    "It is lower in infants and rises with age",
    "It is higher in adults than in infants, about 90%",
    "It is higher in infants and decreases with age"
   ],
   "answer": 3,
   "why": "Total body water is ≈ 60 to 65% of total body weight in an adult. It is higher in infants, about 75%, and decreases with age.",
   "notes": [
    "The fraction is about 60 to 65% in an adult but changes with age.",
    "The infant fraction is higher, about 75%, not lower.",
    "Water never reaches 90% of body weight; the highest fraction is the infant's 75%.",
    ""
   ],
   "tags": [
    "total body water - age"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    "age-constant",
    "age-direction",
    "age-direction",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-water/04.webp",
     "lec": "Biophysics of water and solutions",
     "n": 4
    }
   ],
   "followUps": {}
  },
  {
   "q": "Plasma water represents about what share of body weight?",
   "options": [
    "40%",
    "4.5%",
    "20%",
    "15.5%"
   ],
   "answer": 1,
   "why": "Extracellular water ≈ 20% of body weight is interstitial fluid ≈ 15.5% plus plasma water ≈ 4.5%.",
   "notes": [
    "About 40% is the intracellular water.",
    "",
    "About 20% is the whole extracellular water, plasma plus interstitial fluid.",
    "About 15.5% is the interstitial fluid."
   ],
   "tags": [
    "body water compartments"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    "plasma-ic-swap",
    null,
    "plasma-ec-swap",
    "plasma-interstitial-swap"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-water/04.webp",
     "lec": "Biophysics of water and solutions",
     "n": 4
    }
   ],
   "followUps": {}
  },
  {
   "q": "An adult weighs 80 kg. Taking 1 kg of body water as 1 L, how much extracellular water does this person have?",
   "options": [
    "About 12 L",
    "About 32 L",
    "About 16 L",
    "About 3.6 L"
   ],
   "answer": 2,
   "why": "Extracellular water is about 20% of body weight: 0.20 × 80 kg = 16 kg, which is about 16 L of water.",
   "notes": [
    "This uses 15.5%, the interstitial share only, rounded.",
    "This uses the intracellular share, 40%, instead of 20%.",
    "",
    "This uses 4.5%, the plasma share only."
   ],
   "tags": [
    "body water compartments - calculation"
   ],
   "level": "application",
   "sec": "s0",
   "miss": [
    "interstitial-ec-swap",
    "ic-ec-swap",
    null,
    "plasma-ec-swap"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-water/04.webp",
     "lec": "Biophysics of water and solutions",
     "n": 4
    }
   ],
   "followUps": {}
  },
  {
   "q": "Water molecules group together thanks to electrostatic bonds called:",
   "options": [
    "Hydrogen bonds",
    "Peptide bonds",
    "Metallic bonds",
    "Ionic bonds"
   ],
   "answer": 0,
   "why": "The O-H bonds inside water are polar covalent, and the molecules are held together by electrostatic hydrogen bonds between them.",
   "notes": [
    "",
    "Peptide bonds link amino acids in proteins.",
    "Metallic bonds occur between metal atoms.",
    "Ionic bonds join cations and anions; water is a neutral molecule."
   ],
   "tags": [
    "hydrogen bonds"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "hydrogen-bond-type",
    "hydrogen-bond-type",
    "hydrogen-bond-type"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-water/05.webp",
     "lec": "Biophysics of water and solutions",
     "n": 5
    }
   ],
   "followUps": {}
  },
  {
   "q": "Why are the O-H bonds of the water molecule polar?",
   "options": [
    "Hydrogen is more electronegative than oxygen",
    "Oxygen and hydrogen share electrons equally",
    "The molecule carries a net electric charge",
    "Oxygen is more electronegative than hydrogen"
   ],
   "answer": 3,
   "why": "In water the covalent bonds are polar because the oxygen atom is more electronegative than the hydrogen atoms. This polarity lets water dissolve many substances.",
   "notes": [
    "The pull on the shared electrons is toward oxygen, not hydrogen.",
    "Equal sharing would give a non-polar bond.",
    "Water is neutral; its charges are partial and separated.",
    ""
   ],
   "tags": [
    "polarity of water"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "electronegativity-swap",
    "polar-vs-nonpolar",
    "polar-vs-ionic",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-water/05.webp",
     "lec": "Biophysics of water and solutions",
     "n": 5
    }
   ],
   "followUps": {}
  },
  {
   "q": "Select the water compartment at the arrow.",
   "target": "pl",
   "options": [
    "Intracellular water",
    "Extracellular water",
    "Interstitial fluid",
    "Plasma water"
   ],
   "answer": 3,
   "why": "The arrow points to: Plasma water. About 4.5% of body weight.",
   "notes": [
    "Intracellular water is inside the cells.",
    "Extracellular water includes the interstitial fluid too.",
    "Interstitial fluid bathes the cells and is outside the vessels.",
    ""
   ],
   "miss": [
    "compartment-swap",
    "compartment-swap",
    "compartment-swap",
    null
   ],
   "tags": [
    "body water compartments - diagram"
   ],
   "level": "recall",
   "sec": "s0",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-water/04.webp",
     "lec": "Biophysics of water and solutions",
     "n": 4
    }
   ]
  },
  {
   "q": "Ice floats on liquid water because the density of ice is:",
   "options": [
    "About 0.1 g/cm³, a tenth of liquid water",
    "About 0.91 g/cm³, lower than the 1 g/cm³ of liquid water",
    "About 1.1 g/cm³, higher than the 1 g/cm³ of liquid water",
    "About 1 g/cm³, the same as liquid water"
   ],
   "answer": 1,
   "why": "Liquid water has a density of about 1 g/cm³ and ice about 0.91 g/cm³. Ice is therefore less dense than liquid water, and floats.",
   "notes": [
    "Ice is only slightly less dense than water, 0.91 g/cm³.",
    "",
    "A denser solid would sink; ice is the less dense phase.",
    "Equal densities would not make ice float."
   ],
   "tags": [
    "density of water and ice"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "ice-density-magnitude",
    null,
    "ice-density-direction",
    "ice-density-direction"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-water/06.webp",
     "lec": "Biophysics of water and solutions",
     "n": 6
    }
   ],
   "followUps": {}
  },
  {
   "q": "How much energy is needed to raise 100 g of water by 10 °C, taking the specific heat of water as 4.184 J/g·°C?",
   "options": [
    "4184 J",
    "418.4 J",
    "4.184 J",
    "41,840 J"
   ],
   "answer": 0,
   "why": "Energy = mass × specific heat × temperature rise = 100 g × 4.184 J/g·°C × 10 °C = 4184 J.",
   "notes": [
    "",
    "This forgets the temperature rise of 10 °C.",
    "This is the energy for 1 g and 1 °C only.",
    "This multiplies by 100 once too many."
   ],
   "tags": [
    "specific heat of water"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    null,
    "specific-heat-calc",
    "specific-heat-calc",
    "specific-heat-calc"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-water/07.webp",
     "lec": "Biophysics of water and solutions",
     "n": 7
    }
   ],
   "followUps": {}
  },
  {
   "q": "Water can act as both an acid and a base in reactions. This property is called:",
   "options": [
    "Dissociating power",
    "Redox activity",
    "Amphoterism",
    "Hydrolysis"
   ],
   "answer": 2,
   "why": "Water is amphoteric: it acts as an acid or as a base depending on the reaction. It also takes part in hydrolysis and acts as an oxidant and a reductant.",
   "notes": [
    "Dissociating power is the separation of ions from an ionic crystal.",
    "Redox activity is acting as an oxidizing and as a reducing agent.",
    "",
    "Hydrolysis is the breaking and forming of chemical bonds by water."
   ],
   "tags": [
    "amphoteric nature of water"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "amphoteric-dissociation",
    "amphoteric-redox",
    null,
    "amphoteric-hydrolysis"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-water/08.webp",
     "lec": "Biophysics of water and solutions",
     "n": 8
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which property of water, due to hydrogen bonding, supports small organisms at its surface?",
   "options": [
    "A high dielectric constant, 78.5 at 25 °C",
    "A low density when frozen, 0.91 g/cm³",
    "A high specific heat, 4.184 J/g·°C",
    "A high surface tension of about 72 mN/m"
   ],
   "answer": 3,
   "why": "Hydrogen bonding gives water a high surface tension, approximately 72 mN/m at 25 °C, which supports small organisms at the surface.",
   "notes": [
    "The dielectric constant makes water a solvent for ions and does not hold organisms up.",
    "That makes ice float; it is not the surface property.",
    "Specific heat buffers temperature changes.",
    ""
   ],
   "tags": [
    "surface tension"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "surface-tension-dielectric",
    "surface-tension-density",
    "surface-tension-specific-heat",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-water/07.webp",
     "lec": "Biophysics of water and solutions",
     "n": 7
    }
   ],
   "followUps": {}
  },
  {
   "q": "A solution contains 2 mmol/L of Ca²⁺ and 3 mmol/L of Na⁺. What are their equivalent concentrations?",
   "options": [
    "Ca²⁺ 4 mEq/L and Na⁺ 3 mEq/L",
    "Ca²⁺ 1 mEq/L and Na⁺ 3 mEq/L",
    "Ca²⁺ 2 mEq/L and Na⁺ 3 mEq/L",
    "Ca²⁺ 4 mEq/L and Na⁺ 6 mEq/L"
   ],
   "answer": 0,
   "why": "CEq = molar concentration × valence. For Ca²⁺ with z = 2: 2 × 2 = 4 mEq/L. For Na⁺ with z = 1: 3 mEq/L.",
   "notes": [
    "",
    "The molarity is divided by the valence instead of multiplied.",
    "This forgets that each Ca²⁺ carries two charges.",
    "Na⁺ is monovalent, so its mEq/L equals its mmol/L."
   ],
   "tags": [
    "equivalent concentration"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    null,
    "valence-divided",
    "valence-ignored",
    "valence-misapplied"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-water/10.webp",
     "lec": "Biophysics of water and solutions",
     "n": 10
    },
    {
     "src": "files/slides/physics1-water/14.webp",
     "lec": "Biophysics of water and solutions",
     "n": 14
    }
   ],
   "followUps": {}
  },
  {
   "q": "0.6 mol of solute is dissolved in 1.5 kg of water, giving a final volume of 2 L. What is the molality?",
   "options": [
    "1.2 mol/kg",
    "0.4 mol/kg",
    "0.9 mol/kg",
    "0.3 mol/kg"
   ],
   "answer": 1,
   "why": "Molality = n / mass of solvent = 0.6 mol / 1.5 kg = 0.4 mol/kg. Dividing by the volume of solution instead would give the molarity, 0.3 mol/L.",
   "notes": [
    "This multiplies the moles by the volume instead of dividing by the mass of solvent.",
    "",
    "This multiplies the moles by the mass of solvent instead of dividing.",
    "This divides by the volume of solution, 2 L, which gives the molarity."
   ],
   "tags": [
    "molality - calculation"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "molality-formula",
    null,
    "molality-formula",
    "molality-molarity-swap"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-water/12.webp",
     "lec": "Biophysics of water and solutions",
     "n": 12
    },
    {
     "src": "files/slides/physics1-water/13.webp",
     "lec": "Biophysics of water and solutions",
     "n": 13
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which compartment of body water does the arrow indicate?",
   "target": "tot",
   "options": [
    "Interstitial fluid",
    "Total body water",
    "Intracellular water",
    "Extracellular water"
   ],
   "answer": 1,
   "why": "The arrow points to: Total body water. 60-65% of body weight, higher in infants (~75%), falling with age.",
   "notes": [
    "Interstitial fluid is only about 15.5% of body weight.",
    "",
    "Intracellular water is about 40%, one part of the whole.",
    "Extracellular water is about 20%, one part of the whole."
   ],
   "miss": [
    "compartment-swap",
    null,
    "compartment-swap",
    "compartment-swap"
   ],
   "tags": [
    "body water compartments - diagram"
   ],
   "level": "recall",
   "sec": "s0",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-water/04.webp",
     "lec": "Biophysics of water and solutions",
     "n": 4
    }
   ]
  },
  {
   "q": "A biological solution contains 100 mmol/L of Na⁺, 100 mmol/L of Cl⁻ and 50 mmol/L of glucose. What is its osmolarity?",
   "options": [
    "200 mmol/L",
    "150 mmol/L",
    "100 mmol/L",
    "250 mmol/L"
   ],
   "answer": 3,
   "why": "The osmolarity is the sum of the molar concentrations of the different solutes: 100 + 100 + 50 = 250 mmol/L. Using molalities in mol/kg would give the osmolality instead.",
   "notes": [
    "This counts the ions and leaves out the glucose, which also adds to the sum.",
    "This counts one ion and the glucose but skips the other ion.",
    "This counts only one ion species.",
    ""
   ],
   "tags": [
    "osmolarity"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "osmolarity-partial",
    "osmolarity-partial",
    "osmolarity-partial",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-water/12.webp",
     "lec": "Biophysics of water and solutions",
     "n": 12
    }
   ],
   "followUps": {}
  },
  {
   "q": "A neutral solution contains 30 mEq/L of Na⁺, 10 mEq/L of K⁺ and 25 mEq/L of Cl⁻, plus an unknown anion. What is the unknown anionic charge?",
   "options": [
    "15 mEq/L",
    "65 mEq/L",
    "55 mEq/L",
    "5 mEq/L"
   ],
   "answer": 0,
   "why": "Electroneutrality: total anionic Eq = total cationic Eq. Cations 30 + 10 = 40 mEq/L, so the unknown anion is 40 − 25 = 15 mEq/L.",
   "notes": [
    "",
    "This adds all three given charges together.",
    "This adds the sodium and chloride charges and ignores the potassium.",
    "This ignores the potassium: 30 − 25 = 5, but the cations total 40."
   ],
   "tags": [
    "electroneutrality"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    null,
    "electroneutrality-sum",
    "electroneutrality-sum",
    "electroneutrality-partial"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-water/18.webp",
     "lec": "Biophysics of water and solutions",
     "n": 18
    }
   ],
   "followUps": {}
  },
  {
   "q": "A neutral solution contains 2 mmol/L of Ca²⁺ and 6 mmol/L of Na⁺, with chloride as the only anion. What is the Cl⁻ concentration?",
   "options": [
    "16 mmol/L",
    "8 mmol/L",
    "10 mmol/L",
    "14 mmol/L"
   ],
   "answer": 2,
   "why": "Cationic charge = 2 × 2 + 6 × 1 = 10 mEq/L. Electroneutrality requires 10 mEq/L of anions, and Cl⁻ is monovalent, so 10 mmol/L.",
   "notes": [
    "This applies the valence 2 to both ions; Na⁺ is monovalent.",
    "This adds the molarities and forgets the two charges of Ca²⁺.",
    "",
    "This applies the valence 2 to Na⁺ instead of Ca²⁺."
   ],
   "tags": [
    "electroneutrality",
    "equivalent concentration"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "valence-misapplied",
    "valence-ignored",
    null,
    "valence-misapplied"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-water/14.webp",
     "lec": "Biophysics of water and solutions",
     "n": 14
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which statements about the molar fraction xᵢ are correct?",
   "options": [
    "It is a dimensionless quantity.",
    "The sum of the xᵢ of all constituents is 1.",
    "It is independent of temperature and pressure.",
    "It is expressed in mol/L.",
    "It is the number of moles of i divided by the volume."
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "xᵢ = nᵢ / n, with n = Σ nᵢ: a ratio of moles, so dimensionless, summing to 1 and independent of temperature and pressure. In 20, 30 and 50 mmol of three constituents the fractions are 0.2, 0.3 and 0.5.",
   "notes": [
    "",
    "",
    "",
    "That is a molar concentration; a mole fraction is a ratio of moles and has no unit.",
    "It is divided by the total number of moles of all the constituents, not by a volume."
   ],
   "tags": [
    "molar fraction"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    null,
    null,
    "molar-fraction-unit",
    "molar-fraction-formula"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-water/19.webp",
     "lec": "Biophysics of water and solutions",
     "n": 19
    }
   ]
  },
  {
   "q": "In what units are solubilities usually expressed?",
   "options": [
    "Grams of solute per litre of solution at any temperature",
    "Grams of solute per 100 grams of solvent",
    "Equivalents of solute per kilogram of solution",
    "Moles of solute per 100 mL of solvent at a given pressure"
   ],
   "answer": 1,
   "why": "Solubilities are usually expressed in grams of solute per 100 g of solvent at a specified temperature.",
   "notes": [
    "The unit refers to the mass of solvent, and the temperature must be stated.",
    "",
    "Equivalents belong to ions, not to solubility.",
    "Pressure is not the specified condition; the temperature is."
   ],
   "tags": [
    "solubility"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "solubility-units",
    null,
    "solubility-units",
    "solubility-units"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-water/26.webp",
     "lec": "Biophysics of water and solutions",
     "n": 26
    }
   ]
  },
  {
   "q": "A large amount of sugar is added to a small volume of water, and some sugar stays undissolved. How is the solution described?",
   "options": [
    "Immiscible",
    "Weakly dissociated",
    "Supersaturated",
    "Saturated"
   ],
   "answer": 3,
   "why": "When more solid is added than the water can dissolve, the excess stays undissolved and the solution is saturated.",
   "notes": [
    "Immiscibility describes two liquids that separate into layers.",
    "Dissociation concerns electrolytes splitting into ions; sugar does not dissociate.",
    "A supersaturated solution holds more solute than the solubility limit, and it has no undissolved excess at equilibrium.",
    ""
   ],
   "tags": [
    "saturated solution"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "saturated-miscible",
    "saturated-dissociation",
    "saturated-supersaturated",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-water/24.webp",
     "lec": "Biophysics of water and solutions",
     "n": 24
    }
   ]
  },
  {
   "q": "What does the arrowed block of the body water diagram represent?",
   "target": "int",
   "options": [
    "Intracellular water",
    "Total body water",
    "Interstitial fluid",
    "Extracellular water"
   ],
   "answer": 2,
   "why": "The arrow points to: Interstitial fluid. About 15.5% of body weight, bathing the cells.",
   "notes": [
    "Intracellular water is inside the cells.",
    "Total body water includes every compartment.",
    "",
    "Extracellular water includes plasma as well as interstitial fluid."
   ],
   "miss": [
    "compartment-swap",
    "compartment-swap",
    null,
    "compartment-swap"
   ],
   "tags": [
    "body water compartments - diagram"
   ],
   "level": "recall",
   "sec": "s0",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-water/04.webp",
     "lec": "Biophysics of water and solutions",
     "n": 4
    }
   ]
  },
  {
   "q": "Which statements about a supersaturated solution are correct?",
   "options": [
    "It is very stable and stays unchanged when a crystal is added.",
    "It holds more dissolved solute than the equilibrium solubility limit at that temperature.",
    "It is typically prepared by dissolving at a higher temperature, then cooling.",
    "It holds less solute than a saturated solution.",
    "A single crystal added to it makes the excess solute crystallize rapidly."
   ],
   "answers": [
    1,
    2,
    4
   ],
   "multi": true,
   "why": "A supersaturated solution is a metastable state: prepared hot, then cooled so the excess stays dissolved. It is very unstable, and one crystal triggers rapid crystallization.",
   "notes": [
    "Supersaturated solutions are very unstable.",
    "",
    "",
    "It holds more than the saturated limit.",
    ""
   ],
   "tags": [
    "supersaturation"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "supersaturation-stability",
    null,
    null,
    "supersaturation-direction",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-water/27.webp",
     "lec": "Biophysics of water and solutions",
     "n": 27
    }
   ]
  },
  {
   "q": "Two liquids are miscible when they have:",
   "options": [
    "Similar densities and no attraction between their molecules",
    "Different boiling points and weak polarity",
    "Similar polarities and attraction between molecules",
    "Very different polarities and repulsion between their molecules"
   ],
   "answer": 2,
   "why": "Miscibility, the ability of two liquids to mix in all proportions, occurs with similar polarities and attractive forces between the molecules, as with water and ethanol. Oil and water are immiscible.",
   "notes": [
    "Attractive forces between the molecules are needed, whatever the densities.",
    "Boiling points do not decide miscibility.",
    "",
    "Opposite polarities lead to immiscibility, as with oil and water."
   ],
   "tags": [
    "miscibility"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "miscibility-density",
    "miscibility-boiling",
    null,
    "miscibility-polarity"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-water/23.webp",
     "lec": "Biophysics of water and solutions",
     "n": 23
    }
   ]
  },
  {
   "q": "Which substances are weak electrolytes?",
   "options": [
    "Acetic acid, CH₃COOH",
    "Sodium chloride, NaCl",
    "Carbonic acid, H₂CO₃",
    "Sodium hydroxide, NaOH",
    "Ammonia, NH₃"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "Weak electrolytes dissociate only partially, leaving most of the compound un-ionized, with low conductivity. Examples are weak acids such as CH₃COOH and H₂CO₃ and the weak base NH₃.",
   "notes": [
    "",
    "NaCl is a soluble salt and dissociates completely.",
    "",
    "NaOH is a strong base that dissociates completely.",
    ""
   ],
   "tags": [
    "weak electrolytes"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    null,
    "strong-weak-swap",
    null,
    "strong-weak-swap",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-water/32.webp",
     "lec": "Biophysics of water and solutions",
     "n": 32
    }
   ]
  },
  {
   "q": "Out of 100 initial molecules of an electrolyte, 20 are dissociated. What is the degree of dissociation α?",
   "options": [
    "0.2",
    "5",
    "0.25",
    "0.8"
   ],
   "answer": 0,
   "why": "α = number of dissociated molecules / initial number of molecules = 20 / 100 = 0.2. It depends on the nature of solute and solvent, the temperature and the concentration.",
   "notes": [
    "",
    "This inverts the ratio, 100 / 20.",
    "This divides the dissociated molecules by the 80 left undissociated.",
    "This is the fraction that remains undissociated."
   ],
   "tags": [
    "degree of dissociation"
   ],
   "level": "application",
   "sec": "s4",
   "miss": [
    null,
    "alpha-inverted",
    "alpha-denominator",
    "alpha-complement"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-water/33.webp",
     "lec": "Biophysics of water and solutions",
     "n": 33
    }
   ]
  },
  {
   "q": "A tracer of 100 mg is injected in 5 mL, so C₁ = 20 mg/mL. After mixing, a sample of the compartment shows C₂ = 0.04 mg/mL. What is the volume of the compartment?",
   "options": [
    "0.25 L",
    "2.5 L",
    "0.1 L",
    "25 L"
   ],
   "answer": 1,
   "why": "By dilution, C₁ × V₁ = C₂ × V₂, so V₂ = 20 × 5 / 0.04 = 2500 mL = 2.5 L.",
   "notes": [
    "This is a decimal slip of ten in the other direction.",
    "",
    "This reads the 100 mg injected as a volume of 100 mL.",
    "This is a decimal slip of ten: 100 mg / 0.04 mg/mL is 2500 mL."
   ],
   "tags": [
    "dilution principle - calculation"
   ],
   "level": "application",
   "sec": "s5",
   "miss": [
    "dilution-decimal",
    null,
    "dilution-units",
    "dilution-decimal"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-water/34.webp",
     "lec": "Biophysics of water and solutions",
     "n": 34
    }
   ]
  },
  {
   "q": "Which tracer is described in the lecture to measure the vascular compartment?",
   "options": [
    "A dye that crosses the vessel wall",
    "Labeled glucose",
    "Deuterium-labeled water",
    "Radiolabeled red blood cells"
   ],
   "answer": 3,
   "why": "Red blood cells labeled with Cr-51 or Fe-59 stay inside the vessels, so they measure the vascular volume. Deuterium-labeled water spreads through the entire body and measures total body water.",
   "notes": [
    "A tracer that diffuses out of the compartment gives too large a volume.",
    "Glucose is metabolized during the measurement time, which a good tracer must not be.",
    "It diffuses freely through the whole body, so it measures total body water.",
    ""
   ],
   "tags": [
    "dilution principle - tracers"
   ],
   "level": "recall",
   "sec": "s5",
   "miss": [
    "tracer-leaks",
    "tracer-metabolized",
    "tracer-compartment",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-water/38.webp",
     "lec": "Biophysics of water and solutions",
     "n": 38
    }
   ]
  },
  {
   "q": "Identify the part of body water the arrow marks.",
   "target": "ec",
   "options": [
    "Plasma water",
    "Intracellular water",
    "Extracellular water",
    "Total body water"
   ],
   "answer": 2,
   "why": "The arrow points to: Extracellular water. About 20% of body weight.",
   "notes": [
    "Plasma water is only a small part of the extracellular water.",
    "Intracellular water is inside the cells, about 40%.",
    "",
    "Total body water includes the intracellular water too."
   ],
   "miss": [
    "compartment-swap",
    "compartment-swap",
    null,
    "compartment-swap"
   ],
   "tags": [
    "body water compartments - diagram"
   ],
   "level": "recall",
   "sec": "s0",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-water/04.webp",
     "lec": "Biophysics of water and solutions",
     "n": 4
    }
   ]
  },
  {
   "q": "What effect does electrolytic dissociation of a salt such as NaCl have on water?",
   "options": [
    "It increases electrical conductivity",
    "It makes the solution non-polar",
    "It turns the salt into neutral atoms",
    "It lowers electrical conductivity"
   ],
   "answer": 0,
   "why": "Electrolytic dissociation separates a salt into positive cations and negative anions, and this increases the solution's electrical conductivity.",
   "notes": [
    "",
    "Ions are charged and the solution stays polar.",
    "Dissociation yields charged cations and anions, not neutral atoms.",
    "Free positive and negative ions carry current, so conductivity rises."
   ],
   "tags": [
    "electrolytic dissociation"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    null,
    "dissociation-polarity",
    "dissociation-neutral",
    "conductivity-direction"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-water/31.webp",
     "lec": "Biophysics of water and solutions",
     "n": 31
    }
   ]
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>The water compartments, as shares of body weight</strong>: <strong>total 60 to 65%</strong> (about <strong>75% in infants</strong>) · <strong>intracellular about 40%</strong> · <strong>extracellular about 20%</strong>, of which <strong>interstitial 15.5%</strong> and <strong>plasma 4.5%</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Why water does what it does</strong>: <strong>polar covalent bonds</strong> and <strong>hydrogen bonds</strong> give it an <strong>exceptionally high dielectric constant (78.5)</strong> — hence a universal solvent — a <strong>very high specific heat (4.184 J/g·°C)</strong>, a <strong>high surface tension (72 mN/m)</strong>, and <strong>ice less dense than liquid (0.91 against 1 g/cm³), so it floats</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Molarity against molality</strong>: <strong>molarity</strong> is moles per litre <strong>of solution</strong> — summed over solutes it gives <strong>osmolarity</strong>; <strong>molality</strong> is moles per kg <strong>of solvent</strong> — summed it gives <strong>osmolality</strong>, which is what the cryoscopic method measures."
  },
  {
   "t": "note",
   "html": "<strong>Equivalents</strong>: <strong>C_Eq = molarity × valence</strong>, so <strong>1 mol of Na⁺ = 1 Eq but 1 mol of Ca²⁺ = 2 Eq</strong>. <strong>Electroneutrality</strong> — total anionic Eq = total cationic Eq — is how an unknown ion is found."
  },
  {
   "t": "note",
   "html": "<strong>Strong against weak electrolyte</strong>: <strong>strong</strong> dissociates <strong>completely</strong> (HCl, NaOH, NaCl), giving many ions and high conductivity; <strong>weak</strong> only <strong>partially</strong> (acetic acid, H₂CO₃, NH₃). The <strong>degree of dissociation α</strong> depends on solute, solvent, temperature and concentration."
  },
  {
   "t": "note",
   "html": "<strong>Supersaturation is metastable</strong>: made by dissolving hot then cooling, it holds more than the solubility limit — and <strong>a single added crystal makes the excess crystallise at once</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The dilution principle measures a compartment</strong>: <strong>C₁V₁ = C₂V₂, so V₂ = C₁V₁/C₂</strong>. A good tracer <strong>spreads evenly, does not leave the compartment, is not metabolised, and does not change the volume</strong> — <strong>deuterated water</strong> for total body water, <strong>⁵¹Cr- or ⁵⁹Fe-labelled red cells</strong> for the vascular compartment."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Body water distribution?",
   "back": "Total 60-65% (infant ~75%); intracellular ~40%; extracellular ~20% (interstitial ~15.5%, plasma ~4.5%)."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Key physical properties of water?",
   "back": "Polar, hydrogen bonds; ice 0.91 g/cm³; specific heat 4.184 J/g·°C; surface tension ~72 mN/m; dielectric constant 78.5; amphoteric."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Define an equivalent.",
   "back": "The fraction of a mole of ions carrying one mole of charge (96,500 C); 1 mol of ion of valence z = z Eq."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Molarity vs molality; osmolarity vs osmolality?",
   "back": "Molarity: mol/L solution (sum = osmolarity). Molality: mol/kg solvent (sum = osmolality)."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Equivalent concentration?",
   "back": "C_Eq = molarity × valence (Eq/L, mEq/L)."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Principle of electroneutrality?",
   "back": "Σ anionic Eq = Σ cationic Eq in a solution; allows computing an unknown ion concentration."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Strong vs weak electrolytes?",
   "back": "Strong: complete dissociation, many ions, high conductivity (HCl, NaOH, NaCl). Weak: partial, low conductivity (CH₃COOH, H₂CO₃, NH₃). α = dissociated / initial molecules."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Dilution principle for a compartment volume?",
   "back": "C₁·V₁ = C₂·V₂, so V₂ = C₁·V₁ / C₂; the tracer must stay in the compartment and not be metabolized."
  },
  {
   "id": "x8",
   "type": "text",
   "front": "Supersaturated solution?",
   "back": "Holds more solute than its solubility limit, made hot then cooled; very unstable, one crystal makes the excess crystallize."
  },
  {
   "id": "img-tot",
   "type": "image",
   "target": "tot",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Total body water. 60-65% of body weight, higher in infants (~75%), falling with age."
  },
  {
   "id": "img-ic",
   "type": "image",
   "target": "ic",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Intracellular water. About 40% of body weight."
  },
  {
   "id": "img-ec",
   "type": "image",
   "target": "ec",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Extracellular water. About 20% of body weight."
  },
  {
   "id": "img-int",
   "type": "image",
   "target": "int",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Interstitial fluid. About 15.5% of body weight, bathing the cells."
  },
  {
   "id": "img-pl",
   "type": "image",
   "target": "pl",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Plasma water. About 4.5% of body weight."
  }
 ],
 "deeper": [
  {
   "title": "Why water's high specific heat protects us",
   "html": "<p>Because water needs a lot of energy to warm up, a body made of 60% water changes temperature slowly even when heat production or the environment changes. Combined with the cooling from evaporating sweat, this lets the body keep a stable core temperature.</p><p class='src'>Source: the lecture's properties of water slide.</p>"
  }
 ],
 "resources": [
  {
   "title": "Water in the body (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/water-acids-and-bases",
   "kind": "Website",
   "why": "Hydrogen bonding and properties of water.",
   "note": ""
  },
  {
   "title": "Body fluid compartments (NCBI StatPearls)",
   "url": "https://www.ncbi.nlm.nih.gov/books/NBK557855/",
   "kind": "Book",
   "why": "Distribution of body water.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Water in the body (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/water-acids-and-bases"
  },
  {
   "name": "Body fluid compartments (NCBI StatPearls)",
   "url": "https://www.ncbi.nlm.nih.gov/books/NBK557855/"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 0.1,
  "target": 36,
  "styleNote": "No past paper exists for Physics. Stems are short recall items on body water, properties of water and concentration units, with calculations on equivalents, electroneutrality and dilution using clean numbers, plus the professor's tutorial items in his wording."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["physics1-gases"] = {
 "id": "physics1-gases",
 "subject": "physics1",
 "group": "States of matter and energetics",
 "title": "Biophysics of the gaseous state",
 "sourceFile": "Biophysics of gaseous state (Physics, Pr. Ghfir)",
 "sourceUrl": "https://drive.google.com/file/d/1tOKapVc2kBMLULi-hyOIiibMKflopS1v/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "The gaseous state and its variables",
   "html": "<p>The gaseous state is the <strong>most dispersed state of matter</strong>: virtually no interactions between molecules, particles moving in disorder, no proper shape, an indeterminate volume, and compressibility. The state of a gas depends on <strong>four variables</strong>: pressure P, volume V, temperature T and the amount of gas n in moles.</p>"
  },
  {
   "id": "s1",
   "title": "Pressure and hydrostatics",
   "html": "<p><strong>P = F/S</strong>, dimension M·L⁻¹·T⁻², SI unit the pascal, N/m².</p><table><tr><th>Unit</th><th>Equivalence</th></tr><tr><td>1 mmHg</td><td>133.3 Pa</td></tr><tr><td>1 atm</td><td>760 mmHg, about 101 kPa, about 10 m of water, about 1 kg/cm², about 1 bar</td></tr></table><p><strong>Fundamental law of fluid statics (Pascal)</strong>: a fluid at rest, liquid or gas, undergoes a hydrostatic pressure due to its weight. At a point, the pressure is the same in all directions; on a horizontal plane, it has the same value; and it increases linearly with depth, ΔP = ρ·g·Δh. Under water the pressure rises by about 1 atm every 10 m.</p><p>Slide note: the slide writes ΔP = −ρ·g·Δh with h an altitude, which is why pressure falls going up; going down by a depth h, the pressure increases by ρ·g·h.</p><p><strong>Consequences</strong>: at higher altitude the atmospheric pressure and the oxygen content decrease. The <strong>transmural pressure</strong> PTM = inside pressure − outside pressure of a vessel or alveolus: positive, it causes expansion or distension; negative or zero, it can lead to collapse.</p>"
  },
  {
   "id": "s2",
   "title": "Gas laws and the perfect gas",
   "html": "<table><tr><th>Law</th><th>Constant</th><th>Relation</th></tr><tr><td>Boyle-Mariotte</td><td>n and T</td><td>PV = constant; V falls when P rises</td></tr><tr><td>Charles</td><td>n and P</td><td>V varies linearly with T; V increases when T increases</td></tr><tr><td>Gay-Lussac</td><td>n and V</td><td>P / T = constant; P is proportional to the absolute T</td></tr><tr><td>Amount of gas</td><td>P and T</td><td>V is proportional to n; 1 mol of perfect gas occupies 22.4 L at 1 atm and 0 °C</td></tr></table><p>Temperature is taken in kelvin, 0 °C = 273 K (the slide writes °K). A gas is <strong>perfect</strong> when its molecules are very far apart, so at <strong>low pressure or high temperature</strong>. Its equation of state is <strong>PV = nRT</strong> with P in Pa, V in m³ and <strong>R = 8.314 J·mol⁻¹·K⁻¹</strong>; since R = PV / nT, its dimension is M·L²·T⁻²·N⁻¹·θ⁻¹.</p><table><tr><th>Condition</th><th>Temperature</th><th>Pressure</th><th>Water vapour</th></tr><tr><td>STPD</td><td>0 °C, 273 K</td><td>1 atm</td><td>Dry</td></tr><tr><td>BTPS</td><td>37 °C, 310 K</td><td>Ambient</td><td>Saturated</td></tr><tr><td>ATPS</td><td>Ambient</td><td>Ambient</td><td>Saturated</td></tr></table>"
  },
  {
   "id": "s3",
   "title": "Gas mixtures",
   "html": "<p>The <strong>molar fraction</strong> xᵢ = nᵢ / n is dimensionless, Σ xᵢ = 1, and independent of T and P. The <strong>composition by volume</strong> Vᵢ / V equals nᵢ / n because Vᵢ = nᵢRT/P and V = nRT/P, so it is the molar fraction. The <strong>partial pressure</strong> of gas i is Pᵢ = nᵢRT / V, the pressure it would have if it alone occupied the whole volume, and Pᵢ = xᵢ × P = (Vᵢ / V) × P.</p>"
  },
  {
   "id": "s4",
   "title": "Dissolution of gases",
   "html": "<p>A gas in contact with a liquid partly dissolves; at equilibrium the dissolved concentration is proportional to the partial pressure of the gas (<strong>Henry's law</strong>).</p><table><tr><th>Form</th><th>Law</th><th>Notes</th></tr><tr><td>Molar concentration</td><td>Cᵢ = aᵢ × Pᵢ, Cᵢ in mol/L</td><td>aᵢ is the solubility coefficient; it depends on the nature of the liquid and the gas and on the temperature: when T rises, solubility falls</td></tr><tr><td>Volume of gas (STPD) per volume of solution</td><td>Vᵢ / V = sᵢ × Pᵢ</td><td>sᵢ in atm⁻¹ (L per L per atm) or Pa⁻¹</td></tr><tr><td>Link between the two</td><td>22.4 × Cᵢ = sᵢ × Pᵢ</td><td>One mole of perfect gas occupies 22.4 L in STPD</td></tr></table><p>Dissolution is relatively slow and goes on until the partial pressure of the dissolved gas equals that of the same gas in the gas phase. When Pᵢ rises, an excess of gas dissolves: oversaturation. When Pᵢ falls slowly, the gas returns to the gas state without bubbles; when it falls rapidly, the oversaturated gas forms numerous bubbles, as in a soda bottle opened abruptly.</p><p><strong>Scuba diving accidents</strong>: on descent the pressure rises 1 atm every 10 m, so the partial pressures of the breathed gases rise and more gas dissolves in the plasma without physical problem. On a slow ascent the excess gas returns to the gas state in the lung without bubbles. On a too fast ascent it forms bubbles in the blood, a life-threatening <strong>gas embolism</strong>. Divers therefore ascend with <strong>decompression stops</strong>, and a hyperbaric chamber is needed near the accident site.</p>"
  }
 ],
 "exam": [
  "Gas state depends on P, V, T, n.",
  "1 atm = 760 mmHg ≈ 101 kPa ≈ 10 m water; 1 mmHg = 133.3 Pa.",
  "Fluid statics: ΔP = ρgh; pressure equal in all directions.",
  "Transmural pressure = inside − outside; negative → collapse.",
  "Boyle: PV = const; Charles: V ∝ T; Gay-Lussac: P ∝ T.",
  "1 mol = 22.4 L at 0 °C, 1 atm.",
  "PV = nRT; R = 8.314 J/mol·K.",
  "STPD, BTPS (lung volumes), ATPS.",
  "Henry: Cᵢ = aᵢ·Pᵢ; solubility falls as T rises; fast ascent gives bubbles and gas embolism, hence decompression stops."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Gas laws",
   "caption": "Relationships between P, V, T and n. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"130\" y1=\"100\" x2=\"250\" y2=\"170\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"370\" y1=\"100\" x2=\"250\" y2=\"170\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"720\" y1=\"70\" x2=\"140\" y2=\"200\"/>",
   "parts": {
    "boyle": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"20\" y=\"40\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Boyle-Mariotte: PV = const",
      "(n, T fixed)"
     ],
     "lx": 130,
     "ly": 68
    },
    "charles": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"260\" y=\"40\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Charles: V ∝ T",
      "(n, P fixed)"
     ],
     "lx": 370,
     "ly": 68
    },
    "gl": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"500\" y=\"40\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Gay-Lussac: P ∝ T",
      "(n, V fixed)"
     ],
     "lx": 610,
     "ly": 68
    },
    "ideal": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"140\" y=\"170\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "PV = nRT",
      "R = 8.314 J/mol·K"
     ],
     "lx": 250,
     "ly": 198
    },
    "dalton": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"420\" y=\"170\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Dalton: P = Σ Pᵢ;",
      "Pᵢ = xᵢ·P"
     ],
     "lx": 530,
     "ly": 198
    }
   },
   "arrows": {
    "boyle": [
     {
      "t": [
       20,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "charles": [
     {
      "t": [
       260,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "gl": [
     {
      "t": [
       500,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "ideal": [
     {
      "t": [
       140,
       178
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "dalton": [
     {
      "t": [
       420,
       178
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ]
   }
  }
 },
 "mcqs": [
  {
   "q": "A gas is characterized by having:",
   "options": [
    "Indeterminate volume and indeterminate form.",
    "Indeterminate volume and determinate form.",
    "Determinate volume and indeterminate form.",
    "Determinate volume and determinate form.",
    "Strong intermolecular interactions."
   ],
   "answer": 0,
   "why": "The gaseous state is the most dispersed state of matter: virtually no interactions between molecules, disorderly motion, no proper shape, and an indeterminate, compressible volume.",
   "notes": [
    "",
    "A gas has no proper shape either.",
    "A fixed volume with a variable shape describes a liquid.",
    "A fixed volume and form describe a solid.",
    "There are virtually no interactions between the molecules of a gas."
   ],
   "tags": [
    "properties of a gas"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    null,
    "gas-form",
    "gas-liquid-swap",
    "gas-solid-swap",
    "gas-interactions"
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-mcq-bio-phys",
    "label": "Professor's MCQ tutorial"
   },
   "followUps": {}
  },
  {
   "q": "Which statements about the volume of a perfect gas are correct?",
   "options": [
    "At constant n and T, the volume rises when the pressure rises.",
    "At constant n and P, the volume does not depend on the temperature.",
    "At constant P and T, the volume is proportional to the number of moles.",
    "At constant n and P, the volume rises when the temperature rises.",
    "At constant n and T, the volume falls when the pressure rises."
   ],
   "answers": [
    2,
    3,
    4
   ],
   "multi": true,
   "why": "Boyle-Mariotte: PV is constant at constant n and T. Charles: at constant n and P the volume varies linearly with the temperature. At constant P and T the volume is proportional to n, 22.4 L per mole at 0 °C and 1 atm.",
   "notes": [
    "Pressure and volume change in opposite directions at constant n and T.",
    "The volume varies linearly with the temperature at constant n and P.",
    "",
    "",
    ""
   ],
   "tags": [
    "gas laws",
    "volume relations"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "boyle-direction",
    "charles-independence",
    null,
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-gases/11.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 11
    }
   ]
  },
  {
   "q": "Which four variables describe the state of a gas?",
   "options": [
    "Pressure, temperature, viscosity and amount in moles",
    "Pressure, volume, temperature and amount in moles",
    "Pressure, volume, density and mass",
    "Volume, temperature, charge and amount in moles"
   ],
   "answer": 1,
   "why": "The state of a gas depends on P, V, T and the number of moles n. These are related by the laws of Boyle-Mariotte, Charles, Gay-Lussac and by PV = nRT.",
   "notes": [
    "Viscosity does not describe the state of a gas; volume does.",
    "",
    "Density and mass are not among the four state variables of the lecture.",
    "Charge is not a state variable of a gas; pressure is."
   ],
   "tags": [
    "gas state variables"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    "gas-variables",
    null,
    "gas-variables",
    "gas-variables"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-gases/05.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 5
    }
   ]
  },
  {
   "q": "A blood pressure of 120 mmHg corresponds to about:",
   "options": [
    "1.6 kPa",
    "101 kPa",
    "160 kPa",
    "16 kPa"
   ],
   "answer": 3,
   "why": "1 mmHg = 133.3 Pa, so 120 mmHg = 120 × 133.3 ≈ 16,000 Pa = 16 kPa.",
   "notes": [
    "This is ten times too small: 120 × 133.3 Pa is about 16,000 Pa.",
    "That is 760 mmHg, one atmosphere.",
    "This is ten times too large: 120 × 133.3 Pa is about 16,000 Pa.",
    ""
   ],
   "tags": [
    "pressure units - mmHg"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "unit-decimal",
    "mmhg-atm-swap",
    "unit-decimal",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-gases/06.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 6
    },
    {
     "src": "files/slides/physics1-gases/07.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 7
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which values are about equal to one atmosphere?",
   "options": [
    "760 mmHg",
    "101 kPa",
    "1 bar",
    "133.3 kPa",
    "10 cm of water"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "1 atm = 760 mmHg ≈ 101 kPa ≈ 10 m of water ≈ 1 kg/cm² ≈ 1 bar, the atmospheric pressure at sea level.",
   "notes": [
    "",
    "",
    "",
    "133.3 Pa is the value of 1 mmHg, and the kilo prefix is not on it.",
    "One atmosphere is about 10 m of water."
   ],
   "tags": [
    "pressure units - atmosphere"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    null,
    null,
    "mmhg-atm-swap",
    "water-column-unit"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-gases/07.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 7
    }
   ],
   "followUps": {}
  },
  {
   "q": "Identify the equation at the arrow.",
   "target": "ideal",
   "options": [
    "Charles's law",
    "Gay-Lussac's law",
    "Ideal gas equation",
    "Boyle-Mariotte's law"
   ],
   "answer": 2,
   "why": "The arrow points to: Ideal gas equation. PV = nRT (SI units); 1 mol occupies 22.4 L at 0 °C and 1 atm.",
   "notes": [
    "Charles's law holds P and n constant and links only V and T.",
    "Gay-Lussac's law holds V and n constant and links only P and T.",
    "",
    "Boyle-Mariotte's law holds T and n constant and links only P and V."
   ],
   "miss": [
    "gas-law-swap",
    "gas-law-swap",
    null,
    "gas-law-swap"
   ],
   "tags": [
    "gas laws - diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "followUps": {}
  },
  {
   "q": "A diver goes down 30 m in water. Counting 1 atm more every 10 m, what total pressure does the diver experience, surface atmosphere included?",
   "options": [
    "30 atm",
    "1 atm",
    "4 atm",
    "3 atm"
   ],
   "answer": 2,
   "why": "The pressure increases by 1 atm every 10 m, so 30 m adds 3 atm to the 1 atm of the atmosphere: 4 atm in total.",
   "notes": [
    "This takes 1 atm for each metre instead of each 10 m.",
    "Pressure rises with depth, so it cannot stay at the surface value.",
    "",
    "This counts only the added water pressure and forgets the atmosphere above the surface."
   ],
   "tags": [
    "pressure and depth"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "diving-unit-slip",
    "diving-no-change",
    null,
    "diving-gauge-pressure"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-gases/07.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 7
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which statements describe the fundamental law of fluid statics?",
   "options": [
    "The pressure is higher at the sides of a container than at its centre.",
    "On the same horizontal plane the pressure has the same value.",
    "The pressure decreases as the depth increases.",
    "The pressure increases linearly with depth.",
    "At a given point, the pressure is the same in all directions."
   ],
   "answers": [
    1,
    3,
    4
   ],
   "multi": true,
   "why": "Pascal's law: in a fluid at rest, pressure due to its weight is the same in all directions at a point, the same on a horizontal plane, and increases linearly with depth, ΔP = ρ·g·Δh.",
   "notes": [
    "On the same horizontal plane the pressure is identical.",
    "",
    "Hydrostatic pressure increases with depth, because of the weight of the fluid above.",
    "",
    ""
   ],
   "tags": [
    "fluid statics - Pascal's law"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "hydrostatic-plane",
    null,
    "hydrostatic-direction",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-gases/08.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 8
    }
   ],
   "followUps": {}
  },
  {
   "q": "Water has a density ρ = 1000 kg/m³. Taking g = 10 m/s², what is the pressure added by a water column of 2 m?",
   "options": [
    "20 kPa",
    "0.2 kPa",
    "2 kPa",
    "200 kPa"
   ],
   "answer": 0,
   "why": "ΔP = ρ·g·h = 1000 kg/m³ × 10 m/s² × 2 m = 20,000 Pa = 20 kPa.",
   "notes": [
    "",
    "This is a slip of two places on the decimal point.",
    "This leaves out a factor of 10: 1000 × 10 × 2 is 20,000 Pa, not 2000 Pa.",
    "This has one factor of 10 too many."
   ],
   "tags": [
    "fluid statics - calculation"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    null,
    "hydrostatic-calc",
    "hydrostatic-calc",
    "hydrostatic-calc"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-gases/07.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 7
    }
   ]
  },
  {
   "q": "A blood vessel has an inside pressure of 8 mmHg and an outside pressure of 12 mmHg. What is its transmural pressure and the consequence?",
   "options": [
    "+20 mmHg, a tendency to distend",
    "−4 mmHg, a tendency to collapse",
    "+4 mmHg, a tendency to distend",
    "−4 mmHg, a tendency to distend"
   ],
   "answer": 1,
   "why": "PTM = inside pressure − outside pressure = 8 − 12 = −4 mmHg. A positive PTM causes expansion, whereas a negative or zero PTM can lead to collapse.",
   "notes": [
    "The two pressures are subtracted, not added.",
    "",
    "The transmural pressure is inside minus outside, not outside minus inside.",
    "A negative transmural pressure collapses the vessel; only a positive one distends it."
   ],
   "tags": [
    "transmural pressure"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "transmural-sum",
    null,
    "transmural-sign",
    "transmural-effect"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-gases/10.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 10
    }
   ],
   "followUps": {}
  },
  {
   "q": "When going up to a higher altitude, atmospheric pressure and oxygen content:",
   "options": [
    "Both increase",
    "Pressure falls while oxygen content rises",
    "Pressure stays the same while oxygen falls",
    "Both decrease"
   ],
   "answer": 3,
   "why": "According to the fundamental law of fluid statics, at higher altitudes atmospheric pressure and oxygen content decrease, with significant physiological consequences.",
   "notes": [
    "Atmospheric pressure falls with altitude, since less air lies above.",
    "The oxygen content falls along with the pressure.",
    "Pressure falls with altitude, and the oxygen content falls with it.",
    ""
   ],
   "tags": [
    "altitude"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "altitude-direction",
    "altitude-oxygen",
    "altitude-pressure",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-gases/10.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 10
    }
   ],
   "followUps": {}
  },
  {
   "q": "A gas of 6 L at 1 atm is compressed to 3 atm at constant temperature and constant amount. What is its new volume?",
   "options": [
    "2 L",
    "18 L",
    "3 L",
    "9 L"
   ],
   "answer": 0,
   "why": "Boyle-Mariotte: PV = constant. 1 atm × 6 L = 3 atm × V, so V = 2 L.",
   "notes": [
    "",
    "This multiplies by the pressure instead of dividing: the volume falls when pressure rises.",
    "This subtracts 3 from 6, but PV is constant and the volume is divided by 3.",
    "This adds the pressures to the volume, which has no basis in the law."
   ],
   "tags": [
    "Boyle-Mariotte law"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    null,
    "boyle-direction",
    "boyle-subtraction",
    "boyle-subtraction"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-gases/11.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 11
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which law does the arrow point to?",
   "target": "boyle",
   "options": [
    "Ideal gas equation",
    "Boyle-Mariotte's law",
    "Gay-Lussac's law",
    "Charles's law"
   ],
   "answer": 1,
   "why": "The arrow points to: Boyle-Mariotte's law. At constant n and T, volume falls as pressure rises: PV is constant.",
   "notes": [
    "The ideal gas equation links all four variables, whereas this one holds n and T constant.",
    "",
    "Gay-Lussac's law relates P and T at constant volume.",
    "Charles's law relates V and T at constant pressure."
   ],
   "miss": [
    "gas-law-swap",
    null,
    "gas-law-swap",
    "gas-law-swap"
   ],
   "tags": [
    "gas laws - diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-gases/11.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 11
    }
   ]
  },
  {
   "q": "A gas of 3 L at 27 °C is heated at constant pressure to 177 °C. Taking 0 °C as 273 K, what is its new volume?",
   "options": [
    "2 L",
    "9 L",
    "4.5 L",
    "19.7 L"
   ],
   "answer": 2,
   "why": "Charles's law at constant pressure: V/T = constant with T in kelvin. 300 K to 450 K is a ratio of 1.5, so V = 3 × 1.5 = 4.5 L.",
   "notes": [
    "This inverts the ratio: the volume rises when the temperature rises.",
    "This triples the volume as if the temperature had been multiplied by three.",
    "",
    "This takes the ratio of the Celsius temperatures, 177 / 27; the law uses kelvin."
   ],
   "tags": [
    "Charles's law"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "charles-direction",
    "charles-ratio",
    null,
    "charles-celsius"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-gases/13.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 13
    }
   ]
  },
  {
   "q": "A rigid closed container holds a gas at 2 atm and 300 K. It is heated to 600 K. What is the new pressure?",
   "options": [
    "1 atm",
    "4 atm",
    "2 atm",
    "8 atm"
   ],
   "answer": 1,
   "why": "Gay-Lussac's law at constant n and V: P/T = constant. T doubles from 300 to 600 K, so P doubles from 2 to 4 atm.",
   "notes": [
    "This halves the pressure, but heating raises it.",
    "",
    "Pressure at constant volume is proportional to the absolute temperature, so it does change.",
    "This squares the temperature ratio; the law is linear."
   ],
   "tags": [
    "Gay-Lussac's law"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "gaylussac-direction",
    null,
    "gaylussac-no-change",
    "gaylussac-square"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-gases/14.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 14
    }
   ],
   "followUps": {}
  },
  {
   "q": "Two moles of a perfect gas are at 273 K and 101 kPa. Taking R = 8.314 J·mol⁻¹·K⁻¹, what volume do they occupy?",
   "options": [
    "About 22 L",
    "About 450 L",
    "About 0.045 L",
    "About 45 L"
   ],
   "answer": 3,
   "why": "V = nRT/P = 2 × 8.314 × 273 / 101,000 ≈ 0.045 m³ = 45 L, which is twice the 22.4 L of one mole at 0 °C and 1 atm.",
   "notes": [
    "This is the volume of a single mole.",
    "This has the decimal point one place too far.",
    "The result of 0.045 is in m³; converting to litres multiplies by 1000.",
    ""
   ],
   "tags": [
    "perfect gas equation - calculation"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "molar-volume-moles",
    "pv-nrt-units",
    "pv-nrt-units",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-gases/15.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 15
    },
    {
     "src": "files/slides/physics1-gases/16.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 16
    }
   ],
   "followUps": {}
  },
  {
   "q": "What is the dimension of the perfect gas constant R?",
   "options": [
    "M·L²·T⁻²·N⁻¹·θ⁻¹",
    "M·L⁻¹·T⁻²·N⁻¹·θ⁻¹",
    "M·L²·T⁻²·N·θ",
    "M·L²·T⁻¹·N⁻¹·θ⁻¹"
   ],
   "answer": 0,
   "why": "R = PV/nT. Dim P = M·L⁻¹·T⁻² and Dim V = L³, so Dim R = M·L²·T⁻²·N⁻¹·θ⁻¹: an energy per mole and per kelvin, J·mol⁻¹·K⁻¹.",
   "notes": [
    "",
    "This is the dimension of a pressure per mole and per kelvin, without the L³ of the volume.",
    "The amount of substance and the temperature stand in the denominator.",
    "Energy has T⁻², so this exponent of time is wrong."
   ],
   "tags": [
    "perfect gas constant - dimension"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    "r-dimension",
    "r-dimension",
    "r-dimension"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-gases/16.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 16
    }
   ],
   "followUps": {}
  },
  {
   "q": "Under which conditions does a gas behave as a perfect gas?",
   "options": [
    "High pressure or low temperature, with molecules close together",
    "Low pressure or high temperature, with molecules far apart",
    "At any pressure and temperature",
    "Only at absolute zero"
   ],
   "answer": 1,
   "why": "A gas is considered perfect when its molecules are very far apart in a large volume, so under low pressure or at high temperature. It then obeys PV = nRT.",
   "notes": [
    "Close molecules interact, which is the opposite of the perfect state.",
    "",
    "Real gases depart from the equation when they are compressed or cooled.",
    "A perfect gas is defined by molecules far apart, not by absolute zero."
   ],
   "tags": [
    "perfect gas - definition"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "perfect-gas-direction",
    null,
    "perfect-gas-any",
    "perfect-gas-zero"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-gases/16.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 16
    }
   ],
   "followUps": {}
  },
  {
   "q": "What does the abbreviation STPD stand for, and which conditions does it fix?",
   "options": [
    "Standard Temperature Pressure Dry: ambient temperature and pressure, dry",
    "Standard Temperature Pressure Dry: 37 °C, 1 atm, no water vapour",
    "Standard Temperature Pressure Dry: 0 °C, ambient pressure, saturated",
    "Standard Temperature Pressure Dry: 0 °C, 1 atm, no water vapour"
   ],
   "answer": 3,
   "why": "STPD is Standard Temperature Pressure Dry: T = 0 °C (273 K), P = 1 atm, and the gas is dry, not mixed with water vapour.",
   "notes": [
    "Ambient values belong to ATPS and BTPS.",
    "37 °C is body temperature, used in BTPS.",
    "STPD fixes the pressure at 1 atm and the gas is dry.",
    ""
   ],
   "tags": [
    "gas volume conditions - STPD"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "conditions-swap",
    "conditions-swap",
    "conditions-swap",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-gases/19.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 19
    }
   ],
   "followUps": {}
  },
  {
   "q": "What does the arrowed box of the diagram represent?",
   "target": "dalton",
   "options": [
    "Ideal gas equation",
    "Charles's law",
    "Gay-Lussac's law",
    "Partial pressures"
   ],
   "answer": 3,
   "why": "The arrow points to: Partial pressures. Each gas's partial pressure equals its mole fraction times total pressure; the total is their sum.",
   "notes": [
    "The ideal gas equation relates P, V, n and T for one gas.",
    "Charles's law relates volume and temperature.",
    "Gay-Lussac's law relates pressure and temperature.",
    ""
   ],
   "miss": [
    "gas-law-swap",
    "gas-law-swap",
    "gas-law-swap",
    null
   ],
   "tags": [
    "gas laws - diagram"
   ],
   "level": "recall",
   "sec": "s3",
   "followUps": {}
  },
  {
   "q": "How do BTPS and ATPS differ?",
   "options": [
    "BTPS uses 1 atm, whereas ATPS uses the ambient pressure",
    "BTPS uses a dry gas, whereas ATPS uses a saturated gas",
    "BTPS uses 37 °C, whereas ATPS uses the ambient temperature",
    "BTPS uses 0 °C, whereas ATPS uses 37 °C"
   ],
   "answer": 2,
   "why": "BTPS is Body Temperature Pressure Saturated: 37 °C, ambient pressure, saturated with water vapour. ATPS is Ambient Temperature Pressure Saturated: ambient temperature and pressure, saturated.",
   "notes": [
    "Both use the ambient pressure.",
    "Both are saturated with water vapour; dry belongs to STPD.",
    "",
    "Neither uses 0 °C, and 37 °C belongs to BTPS."
   ],
   "tags": [
    "gas volume conditions - BTPS and ATPS"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "conditions-swap",
    "conditions-swap",
    null,
    "conditions-swap"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-gases/19.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 19
    }
   ],
   "followUps": {}
  },
  {
   "q": "A mixture contains 2 mol of gas A and 6 mol of gas B. What is the molar fraction of A, and the composition by volume of A?",
   "options": [
    "0.25, that is 25% by volume",
    "0.33, that is 33% by volume",
    "0.75, that is 75% by volume",
    "0.25, but 33% by volume"
   ],
   "answer": 0,
   "why": "xA = nA / n = 2 / 8 = 0.25. For perfect gases Vi/V = ni/n, so the composition by volume is the molar fraction: 25%.",
   "notes": [
    "",
    "This divides by the moles of B, 2/6, instead of the total 8 mol.",
    "This is the fraction of gas B.",
    "The composition by volume equals the molar fraction."
   ],
   "tags": [
    "molar fraction",
    "composition by volume"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    null,
    "molar-fraction-denominator",
    "molar-fraction-complement",
    "volume-composition-mismatch"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-gases/21.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 21
    }
   ],
   "followUps": {}
  },
  {
   "q": "In a gas mixture, the partial pressure of gas i is the pressure that:",
   "options": [
    "Gas i would have at 1 atm and 0 °C",
    "Gas i exerts on the surface of the liquid only",
    "The mixture would have if gas i were removed",
    "Gas i would have if it alone occupied the whole volume"
   ],
   "answer": 3,
   "why": "Pᵢ = nᵢRT/V is the pressure gas i would exert if it occupied the volume V alone. Pᵢ/P = nᵢ/n, so Pᵢ = xᵢ × P.",
   "notes": [
    "These are the STPD conditions, unrelated to the partial pressure.",
    "A partial pressure exists in the gas phase whether or not a liquid is present.",
    "That is the pressure of the other gases together, which is the total minus Pᵢ.",
    ""
   ],
   "tags": [
    "partial pressure"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "partial-pressure-definition",
    "partial-pressure-definition",
    "partial-pressure-definition",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-gases/22.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 22
    }
   ],
   "followUps": {}
  },
  {
   "q": "A gas mixture at a total pressure of 1.5 atm contains 20% oxygen by volume. What is the partial pressure of oxygen?",
   "options": [
    "7.5 atm",
    "0.3 atm",
    "1.3 atm",
    "0.2 atm"
   ],
   "answer": 1,
   "why": "Pᵢ = xᵢ × P. The composition by volume equals the molar fraction, 0.20, so P(O₂) = 0.20 × 1.5 = 0.3 atm.",
   "notes": [
    "This divides the total pressure by the fraction instead of multiplying.",
    "",
    "This subtracts 0.2 from 1.5 as if they were pressures.",
    "This is the molar fraction itself, not multiplied by the total pressure."
   ],
   "tags": [
    "partial pressure - calculation"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "partial-pressure-division",
    null,
    "partial-pressure-subtraction",
    "partial-pressure-fraction"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-gases/21.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 21
    }
   ]
  },
  {
   "q": "The concentration of a gas dissolved in a liquid at equilibrium is proportional to:",
   "options": [
    "The volume of the liquid alone",
    "The total pressure of all the gases above the liquid",
    "The partial pressure of that gas above the liquid",
    "The molar mass of the gas"
   ],
   "answer": 2,
   "why": "Henry's law: Cᵢ = aᵢ × Pᵢ at equilibrium, with aᵢ the solubility coefficient. In practice, Vᵢ/V = sᵢ × Pᵢ.",
   "notes": [
    "The concentration is per unit volume and set by Pᵢ, not by the amount of liquid.",
    "It is the partial pressure of the gas concerned, not the total pressure.",
    "",
    "Molar mass does not enter the proportionality."
   ],
   "tags": [
    "Henry's law"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "henry-variable",
    "partial-total-swap",
    null,
    "henry-variable"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-gases/24.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 24
    }
   ]
  },
  {
   "q": "A diver breathing air descends from the surface to 40 m, counting 1 atm more every 10 m. Once equilibrium is reached, by what factor has the dissolved nitrogen changed?",
   "options": [
    "It is multiplied by 5",
    "It is multiplied by 4",
    "It is multiplied by 40",
    "It does not change"
   ],
   "answer": 0,
   "why": "At 40 m the total pressure is 1 + 4 = 5 atm, so the partial pressure of nitrogen, a constant fraction of it, is 5 times higher. By Henry's law, Cᵢ is proportional to Pᵢ, so the dissolved nitrogen rises 5-fold.",
   "notes": [
    "",
    "This counts the 4 atm added by the water and forgets the 1 atm of the surface.",
    "This treats the depth in metres as the pressure in atmospheres.",
    "Dissolved gas follows the partial pressure, which rises with depth."
   ],
   "tags": [
    "Henry's law - diving"
   ],
   "level": "application",
   "sec": "s4",
   "miss": [
    null,
    "diving-gauge-pressure",
    "diving-unit-slip",
    "diving-no-change"
   ],
   "followUps": {}
  },
  {
   "q": "Which relation is marked by the arrow?",
   "target": "gl",
   "options": [
    "Charles's law",
    "Partial pressures",
    "Gay-Lussac's law",
    "Boyle-Mariotte's law"
   ],
   "answer": 2,
   "why": "The arrow points to: Gay-Lussac's law. At constant n and V, pressure is proportional to absolute temperature.",
   "notes": [
    "Charles's law keeps the pressure constant, while here the volume is constant.",
    "Partial pressures concern gas mixtures.",
    "",
    "Boyle-Mariotte's law relates P and V at constant temperature."
   ],
   "miss": [
    "gas-law-swap",
    "gas-law-swap",
    null,
    "gas-law-swap"
   ],
   "tags": [
    "gas laws - diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-gases/14.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 14
    }
   ]
  },
  {
   "q": "If the temperature of a liquid increases, the solubility coefficient of a gas in it:",
   "options": [
    "Doubles for each 10 °C",
    "Increases",
    "Is unchanged",
    "Decreases"
   ],
   "answer": 3,
   "why": "The solubility coefficient aᵢ depends on the nature of the liquid and gas and on the temperature: if T rises, the solubility falls.",
   "notes": [
    "The lecture gives no doubling rule; the direction is a decrease.",
    "A warmer liquid holds less dissolved gas.",
    "The solubility coefficient depends on the temperature.",
    ""
   ],
   "tags": [
    "solubility - temperature"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "solubility-temperature-direction",
    "solubility-temperature-direction",
    "solubility-temperature-ignored",
    null
   ],
   "followUps": {}
  },
  {
   "q": "Which factors determine the solubility coefficient of a gas in a liquid?",
   "options": [
    "The nature of the gas",
    "The partial pressure of the gas",
    "The nature of the liquid",
    "The volume of the container",
    "The temperature"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "In Cᵢ = aᵢ × Pᵢ, the coefficient aᵢ depends on the nature of the liquid and the gas and on the temperature, while Pᵢ is a separate variable.",
   "notes": [
    "",
    "The partial pressure appears as the separate variable in Cᵢ = aᵢ × Pᵢ.",
    "",
    "The container's volume does not enter the coefficient.",
    ""
   ],
   "tags": [
    "solubility coefficient"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    null,
    "coefficient-vs-pressure",
    null,
    "coefficient-vs-volume",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-gases/24.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 24
    }
   ]
  },
  {
   "q": "The dissolution of a gas in a liquid continues until:",
   "options": [
    "All the gas above the liquid has dissolved",
    "The liquid is heated to its boiling point",
    "The partial pressure of the dissolved gas equals its partial pressure in the gas phase",
    "The total pressure above the liquid reaches zero"
   ],
   "answer": 2,
   "why": "Dissolution of gases is relatively slow and goes on progressively until the partial pressure of the dissolved gas equals that of the same gas in the gaseous atmosphere.",
   "notes": [
    "The process stops at equilibrium, not when the gas has gone.",
    "Dissolution is governed by partial pressure and not by boiling.",
    "",
    "Dissolution continues until the partial pressures balance."
   ],
   "tags": [
    "dissolution of gases - equilibrium"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    "dissolution-equilibrium",
    "dissolution-equilibrium",
    null,
    "dissolution-equilibrium"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-gases/27.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 27
    }
   ]
  },
  {
   "q": "A bottle of soda is opened abruptly and bubbles form throughout the liquid. What explains this?",
   "options": [
    "The partial pressure of CO₂ above the liquid drops fast, so the oversaturated gas escapes as many bubbles",
    "The partial pressure of CO₂ above the liquid rises, forcing the gas out",
    "The partial pressure of CO₂ falls slowly, so the gas leaves without bubbles",
    "The liquid becomes undersaturated and absorbs more gas"
   ],
   "answer": 0,
   "why": "When Pᵢ increases, extra gas dissolves, giving oversaturation. If Pᵢ then falls rapidly, the oversaturated gas turns into gas in numerous bubbles, as in an abruptly opened soda bottle. A slow fall gives no bubbles.",
   "notes": [
    "",
    "A rise in partial pressure makes more gas dissolve, not less.",
    "Slow decreases give no bubbles; here the fall is abrupt.",
    "After opening, the liquid holds more gas than its new equilibrium."
   ],
   "tags": [
    "oversaturation",
    "bubble formation"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    null,
    "soda-direction",
    "soda-speed",
    "soda-direction"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-gases/28.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 28
    }
   ]
  },
  {
   "q": "Why must a diver ascend in decompression stops and not in one go?",
   "options": [
    "So more nitrogen dissolves in the plasma before surfacing",
    "So the excess dissolved gases return gradually to the gaseous state in the lung",
    "So the partial pressures of the gases breathed can rise",
    "So the solubility coefficient of the gases is raised"
   ],
   "answer": 1,
   "why": "On ascent, pressure and the partial pressures of gases fall. A slow ascent lets the excess gas return to the gaseous state in the lung without bubbles; a too rapid ascent forms bubbles in the blood, a life-threatening gas embolism.",
   "notes": [
    "Dissolved gas must leave the plasma, and more dissolving would worsen it.",
    "",
    "On ascent the pressure falls, and stops give time for the gas to leave.",
    "The coefficient depends on the liquid, the gas and the temperature, not on the stops."
   ],
   "tags": [
    "diving - decompression"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    "diving-direction",
    null,
    "diving-direction",
    "diving-coefficient"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-gases/31.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 31
    }
   ]
  },
  {
   "q": "A gas has a solubility coefficient of 0.0224 L per L per atm. Using 22.4 Ci = sᵢ·Pᵢ, what dissolved concentration does it reach at Pᵢ = 1 atm?",
   "options": [
    "0.5 mol/L",
    "0.1 mmol/L",
    "22.4 mmol/L",
    "1 mmol/L"
   ],
   "answer": 3,
   "why": "Ci = sᵢ·Pᵢ / 22.4 = 0.0224 × 1 / 22.4 = 0.001 mol/L = 1 mmol/L, because one mole of perfect gas occupies 22.4 L in STPD.",
   "notes": [
    "This multiplies by 22.4 instead of dividing.",
    "This is a slip of the decimal point.",
    "This forgets to divide by the 22.4 L of one mole.",
    ""
   ],
   "tags": [
    "Henry's law - calculation"
   ],
   "level": "application",
   "sec": "s4",
   "miss": [
    "henry-molar-volume",
    "henry-molar-volume",
    "henry-molar-volume",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-gases/26.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 26
    }
   ],
   "followUps": {}
  },
  {
   "q": "Name the gas law at the arrow.",
   "target": "charles",
   "options": [
    "Ideal gas equation",
    "Charles's law",
    "Boyle-Mariotte's law",
    "Partial pressures"
   ],
   "answer": 1,
   "why": "The arrow points to: Charles's law. At constant n and P, volume varies linearly with absolute temperature.",
   "notes": [
    "The ideal gas equation links all four variables at once.",
    "",
    "Boyle-Mariotte's law relates P and V at constant temperature.",
    "Partial pressures concern gas mixtures."
   ],
   "miss": [
    "gas-law-swap",
    null,
    "gas-law-swap",
    "gas-law-swap"
   ],
   "tags": [
    "gas laws - diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "followUps": {}
  },
  {
   "q": "A patient is transferred with a 10 L oxygen cylinder filled to 150 atm. He receives 5 L of oxygen per minute at 1 atm. Treating oxygen as a perfect gas at constant temperature, and ignoring what stays in the cylinder, how long will it last?",
   "options": [
    "50 hours, since the gas occupies 15000 L at atmospheric pressure",
    "30 minutes, from the filling pressure divided by the flow",
    "2 minutes, from the cylinder volume divided by the flow",
    "5 hours, since the gas occupies 1500 L at atmospheric pressure"
   ],
   "answer": 3,
   "why": "At constant temperature and amount, P x V is constant: 150 atm x 10 L = 1 atm x V, so V = 1500 L. At 5 L per minute that is 300 minutes, or 5 hours.",
   "notes": [
    "150 x 10 is 1500 L, not 15000 L.",
    "Atmospheres divided by litres per minute is not a time; the cylinder volume is missing.",
    "10 L is the volume under 150 atm; at 1 atm the same gas occupies far more.",
    ""
   ],
   "miss": [
    "factor-ten-slip",
    "pressure-over-flow",
    "forgets-compression",
    null
   ],
   "tags": [
    "clinical-case",
    "Boyle's law - oxygen cylinder"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "2": [
     {
      "q": "A gas is compressed at constant temperature to ten times its pressure. What happens to its volume?",
      "options": [
       "It is divided by one hundred",
       "It stays the same",
       "It is multiplied by ten",
       "It is divided by ten"
      ],
      "answer": 3,
      "why": "Boyle-Mariotte: PV is constant.",
      "notes": [
       "The relation is inverse, not inverse square.",
       "Gases are compressible.",
       "Pressure and volume vary in opposite directions.",
       ""
      ],
      "tags": [
       "Boyle-Mariotte law"
      ],
      "level": "application"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/physics1-gases/26.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 26
    }
   ]
  },
  {
   "q": "A healthy trekker becomes breathless at an altitude where atmospheric pressure is 380 mmHg. Her friend says the cause cannot be oxygen, since air there still contains 21 percent of it. What is the right answer to him?",
   "options": [
    "He is wrong: the fraction of oxygen in the air falls to about 10 percent",
    "He is wrong: the oxygen partial pressure has fallen from about 160 to 80 mmHg",
    "He is right: the molar fraction sets how much oxygen dissolves in the blood",
    "He is wrong: oxygen becomes less soluble in blood at low atmospheric pressure"
   ],
   "answer": 1,
   "why": "Partial pressure equals molar fraction times total pressure: 0.21 x 760 is about 160 mmHg at sea level and 0.21 x 380 about 80 mmHg up there. By Henry's law the dissolved amount follows partial pressure, so an unchanged percentage does not mean unchanged oxygen supply.",
   "notes": [
    "The molar fraction does not depend on pressure; what falls is the total pressure.",
    "",
    "Dissolution follows partial pressure, which is the fraction times the total pressure.",
    "The solubility coefficient depends on the gas, the liquid and temperature; less dissolves because the partial pressure is lower."
   ],
   "miss": [
    "fraction-changes-with-altitude",
    null,
    "fraction-drives-dissolution",
    "coefficient-depends-on-pressure"
   ],
   "tags": [
    "clinical-case",
    "Partial pressure at altitude"
   ],
   "level": "application",
   "sec": "s3",
   "followUps": {
    "2": [
     {
      "q": "Which quantity decides how much of a gas dissolves in a liquid at a given temperature?",
      "options": [
       "Its percentage in the mixture alone",
       "The pressure of the other gases",
       "The total volume of gas above the liquid",
       "Its partial pressure above the liquid"
      ],
      "answer": 3,
      "why": "Henry's law: concentration = solubility coefficient x partial pressure.",
      "notes": [
       "The same percentage at half the pressure dissolves half as much.",
       "Each gas dissolves according to its own partial pressure.",
       "Volume above the liquid is not in Henry's law.",
       ""
      ],
      "tags": [
       "Henry's law"
      ],
      "level": "understanding"
     }
    ]
   }
  },
  {
   "q": "A diver surfaces too fast after a long dive and develops joint pain and weakness from gas bubbles. He is placed in a hyperbaric chamber at 3 atm, then brought back slowly to 1 atm. Which statements explain the treatment?",
   "options": [
    "Raising the pressure lowers the solubility coefficient of nitrogen",
    "A slow return lets the excess gas leave through the lungs",
    "The chamber works at once, so the return to 1 atm may be rapid",
    "Before any redissolving, each bubble shrinks to a third",
    "Raising the pressure makes bubble gas dissolve again"
   ],
   "answers": [
    1,
    3,
    4
   ],
   "multi": true,
   "why": "Tripling the pressure shrinks a bubble to a third by Boyle's law and raises the gas partial pressure, so more gas goes back into solution, as Henry's law predicts. The pressure is then lowered slowly, so the excess leaves through the lungs without bubbling.",
   "notes": [
    "The coefficient depends on gas, liquid and temperature; more dissolves because the partial pressure rises.",
    "",
    "A fast fall in pressure is what made the bubbles; it would make them again.",
    "",
    ""
   ],
   "miss": [
    "pressure-changes-coefficient",
    null,
    "rapid-return-allowed",
    null,
    null
   ],
   "tags": [
    "clinical-case",
    "Decompression accident - hyperbaric chamber"
   ],
   "level": "application",
   "sec": "s4",
   "followUps": {
    "0": [
     {
      "q": "What happens to a dissolved gas when its partial pressure falls very quickly?",
      "options": [
       "It dissolves still further",
       "It reacts chemically with the liquid around it",
       "It stays dissolved indefinitely",
       "It forms numerous bubbles in the liquid"
      ],
      "answer": 3,
      "why": "As when a soda bottle is opened abruptly, the oversaturated gas comes out as bubbles.",
      "notes": [
       "Less pressure means less can stay dissolved.",
       "This is physical dissolution, not a reaction.",
       "The liquid is oversaturated and cannot hold it.",
       ""
      ],
      "tags": [
       "Oversaturation"
      ],
      "level": "understanding"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/physics1-gases/31.webp",
     "lec": "Biophysics of the gaseous state",
     "n": 31
    }
   ]
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>The pressure conversions</strong>: <strong>1 mmHg = 133.3 Pa</strong> and <strong>1 atm = 760 mmHg ≈ 101 kPa ≈ 10 m of water ≈ 1 bar</strong>. Under water the pressure <strong>rises by about 1 atm every 10 m</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Pascal's law has three parts</strong>: at a point the pressure is <strong>the same in all directions</strong>; on a <strong>horizontal plane</strong> it has the same value; and it <strong>increases linearly with depth, ΔP = ρgΔh</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>Transmural pressure</strong> = inside minus outside. <strong>Positive distends</strong> a vessel or alveolus; <strong>negative or zero can let it collapse</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The gas laws by what is held constant</strong>: <strong>Boyle-Mariotte</strong> (n, T) — <strong>PV constant</strong> · <strong>Charles</strong> (n, P) — V linear in T · <strong>Gay-Lussac</strong> (n, V) — <strong>P/T constant</strong>. The state equation is <strong>PV = nRT with R = 8.314 J·mol⁻¹·K⁻¹</strong>, and <strong>1 mol occupies 22.4 L at 1 atm and 0 °C</strong>. A gas is <strong>perfect at low pressure or high temperature</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Partial pressure</strong>: <strong>Pᵢ = xᵢ × P</strong> — the pressure the gas would have if it alone filled the volume. And the <strong>composition by volume equals the molar fraction</strong>, since both reduce to nᵢ/n."
  },
  {
   "t": "note",
   "html": "<strong>Henry's law</strong>: the dissolved amount is <strong>proportional to the partial pressure above the liquid</strong>, <strong>Cᵢ = aᵢPᵢ</strong> — and <strong>the solubility coefficient falls as temperature rises</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>Why divers decompress in stages</strong>: descending raises the partial pressures and more gas dissolves. <strong>A slow ascent lets it leave through the lung with no bubbles; a fast one makes bubbles in the blood — gas embolism</strong>. Hence stops, and a hyperbaric chamber near the site."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Units of pressure?",
   "back": "Pa = N/m²; 1 mmHg = 133.3 Pa; 1 atm = 760 mmHg ≈ 101 kPa ≈ 10 m water ≈ 1 bar."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Fundamental law of fluid statics?",
   "back": "In a fluid at rest, pressure is equal in all directions, equal on a horizontal plane, and increases linearly with depth (ΔP = ρgh)."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Transmural pressure?",
   "back": "Inside − outside pressure of a vessel or alveolus: positive distends, zero/negative allows collapse."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Boyle, Charles, Gay-Lussac laws?",
   "back": "Boyle: PV constant (n, T). Charles: V ∝ T (n, P). Gay-Lussac: P ∝ T (n, V)."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Ideal gas equation?",
   "back": "PV = nRT; R = 8.314 J/mol·K; 1 mol = 22.4 L at 0 °C, 1 atm."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "STPD, BTPS, ATPS?",
   "back": "STPD: 0 °C, 1 atm, dry. BTPS: 37 °C, ambient P, saturated. ATPS: ambient T and P, saturated."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Mole fraction and partial pressure?",
   "back": "xᵢ = nᵢ/n; Pᵢ = xᵢ·P."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Henry's law?",
   "back": "At equilibrium Cᵢ = aᵢ·Pᵢ; Vᵢ/V = sᵢ·Pᵢ; 22.4·Cᵢ = sᵢ·Pᵢ. Solubility falls when temperature rises."
  },
  {
   "id": "x8",
   "type": "text",
   "front": "Why do divers ascend in decompression stops?",
   "back": "A fast fall in partial pressure makes dissolved gas form bubbles in the blood (gas embolism); a slow ascent lets it return to the lung as gas."
  },
  {
   "id": "img-boyle",
   "type": "image",
   "target": "boyle",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Boyle-Mariotte's law. At constant n and T, volume falls as pressure rises: PV is constant."
  },
  {
   "id": "img-charles",
   "type": "image",
   "target": "charles",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Charles's law. At constant n and P, volume varies linearly with absolute temperature."
  },
  {
   "id": "img-gl",
   "type": "image",
   "target": "gl",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Gay-Lussac's law. At constant n and V, pressure is proportional to absolute temperature."
  },
  {
   "id": "img-ideal",
   "type": "image",
   "target": "ideal",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Ideal gas equation. PV = nRT (SI units); 1 mol occupies 22.4 L at 0 °C and 1 atm."
  },
  {
   "id": "img-dalton",
   "type": "image",
   "target": "dalton",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Partial pressures. Each gas's partial pressure equals its mole fraction times total pressure; the total is their sum."
  }
 ],
 "deeper": [
  {
   "title": "Why oxygen falls at altitude",
   "html": "<p>Air stays about 21% oxygen at any altitude, but total atmospheric pressure drops as you climb. Because the partial pressure of oxygen is its fraction times total pressure, less oxygen pressure pushes O₂ into the blood, causing hypoxia in mountaineers and requiring cabin pressurisation in aircraft.</p><p class='src'>Source: the lecture's fluid statics and partial pressure slides.</p>"
  }
 ],
 "resources": [
  {
   "title": "Gas laws (Khan Academy)",
   "url": "https://www.khanacademy.org/science/chemistry/gases-and-kinetic-molecular-theory",
   "kind": "Website",
   "why": "Ideal gas law and partial pressures.",
   "note": ""
  },
  {
   "title": "Pulmonary function test conditions (NCBI StatPearls)",
   "url": "https://www.ncbi.nlm.nih.gov/books/NBK482339/",
   "kind": "Book",
   "why": "BTPS and spirometry basics.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Gas laws (Khan Academy)",
   "url": "https://www.khanacademy.org/science/chemistry/gases-and-kinetic-molecular-theory"
  },
  {
   "name": "Pulmonary function test conditions (NCBI StatPearls)",
   "url": "https://www.ncbi.nlm.nih.gov/books/NBK482339/"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 0.1,
  "target": 34,
  "styleNote": "No past paper exists for Physics. Stems are short recall items on the gas laws, pressure units and gas mixtures, with calculations on the laws, partial pressure and Henry's law using clean numbers, plus the professor's tutorial item in his wording."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["physics1-energetics"] = {
 "id": "physics1-energetics",
 "subject": "physics1",
 "group": "States of matter and energetics",
 "title": "Energetics: work, potentials and chemical potential",
 "sourceFile": "Energetics (Physics, Pr. Ghfir)",
 "sourceUrl": "https://drive.google.com/file/d/1HUf_ucWS8TiE0uuK0KmDPpTGCkQM5GPe/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Force field and work of a force",
   "html": "<p>A quantity of matter X moving under a force obeys <strong>F = X·Z</strong>, where <strong>Z is the force field</strong> (g for a mass). The effect of F depends on the value of F, the angle α between F and the displacement dl, and the length dl. The work of a constant force in a rectilinear displacement is the scalar product <strong>dW = F·dl = F·dl·cos α</strong>; it measures the energy transferred. Dimension M·L²·T⁻²; unit the <strong>joule</strong> (kg·m²·s⁻²).</p><table><tr><th>Angle α</th><th>cos α</th><th>Work</th></tr><tr><td>0° ≤ α < 90°</td><td>positive</td><td>Positive work</td></tr><tr><td>α = 90°</td><td>0</td><td>No work</td></tr><tr><td>90° < α ≤ 180°</td><td>negative</td><td>Negative or resistive work</td></tr></table><p>Work is an <strong>algebraic</strong> quantity. Examples: 10 N at 60° over 3 m gives 10 × 3 × 0.5 = 15 J; a 40 N braking force over 5 m (α = 180°) gives −200 J.</p>"
  },
  {
   "id": "s1",
   "title": "Work of a fluid and the work-energy convention",
   "html": "<p>For a fluid in a pipe of section S, the force on the surface is F = P·S and α = 0, so dW = P·S·dl and, since S·dl = dV, <strong>dW = P·dV</strong> (2000 Pa × 0.003 m³ = 6 J).</p><table><tr><th>Work</th><th>Process</th><th>Energy of the system</th></tr><tr><td>Positive</td><td>Spontaneous, produced by the system</td><td>Loss</td></tr><tr><td>Negative</td><td>Not spontaneous, system receives energy</td><td>Gain</td></tr></table><p>Convention: <strong>W = −ΔE</strong>, differentially dW = −dE, so for a fluid <strong>dE = −dW = −P·dV</strong>.</p>"
  },
  {
   "id": "s2",
   "title": "Potential energy, potential, gravitational and electrical potentials",
   "html": "<p>The <strong>potential energy difference</strong> between A and B is the opposite of the work moving X from A to B: <strong>ΔE = −W = −∫F·dl = −∫X·Z·dl</strong>; it depends on X and on the positions A and B. The <strong>potential difference ΔY = ΔE/X = −∫Z·dl</strong> is the energy difference per unit of X and does not depend on the amount moved.</p><p><strong>Fundamental property</strong>: any spontaneous displacement lowers potential energy (transformed into another form, not lost); a movement that raises it is not spontaneous and needs external energy.</p><table><tr><th>Potential</th><th>X and Z</th><th>Expression</th><th>Unit</th></tr><tr><td>Gravitational</td><td>mass, g, height h</td><td>Y = g·h; Ep = m·g·h</td><td>J/kg (2 kg at 5 m, g = 10: 50 J/kg, 100 J)</td></tr><tr><td>Electrical</td><td>charge q</td><td>ΔE = q(V<sub>A</sub> − V<sub>B</sub>)</td><td>J/C = volt (2 C, 5 V: 10 J)</td></tr></table>"
  },
  {
   "id": "s3",
   "title": "Chemical potentials",
   "html": "<p>For a perfect gas dE = −P·dV with PV = nRT gives dE = nRT·dP/P, so <strong>ΔE = nRT ln(P2/P1)</strong> (positive for compression at constant T) and E = nRT ln P + E₀. The <strong>chemical potential</strong> is the energy per mole, in J/mol:</p><table><tr><th>System</th><th>Chemical potential</th></tr><tr><td>Perfect gas</td><td>µ = µ0 + RT ln P; µ0 constant, temperature fixed, so P is the variable</td></tr><tr><td>Gas i in a mixture</td><td>µi = µ0i + RT ln Pi, with Pi = Xi·P (gas 0.20 at 100 kPa: 20 kPa); at constant total P, µi = µ + RT ln Xi, so it depends on the molar fraction (doubling Xi adds RT ln 2)</td></tr><tr><td>Solute in solution</td><td>µi = µ'0i + RT ln Xi, with Xi = ni/(n0 + Σni)</td></tr><tr><td>Dilute solute</td><td>Σni ≈ 0 and V ≈ n0·V0, so Ci = Xi/V0 and Xi = Ci·V0; µi = µ''0i + RT ln Ci (tenfold rise in Ci adds RT ln 10)</td></tr></table><p>µ''0i is constant and depends on temperature, pressure and the nature of the solvent; each component has its own chemical potential.</p>"
  },
  {
   "id": "s4",
   "title": "Electrochemical potential",
   "html": "<p>An ion has a chemical potential (J/mol) and an electrical potential (J/C). Their units differ, so the common quantity is <strong>energy</strong>. For ni moles of ion with valence zi and elementary charge q0: chemical energy Ech = µi·ni and electrical energy Eel = V·Q with Q = zi·q0·ni; dET = µi·dni + V·zi·q0·dni.</p><table><tr><th>Per unit of</th><th>Electrochemical potential</th><th>Unit</th></tr><tr><td>Charge Q</td><td>V + µi/(zi·q0)</td><td>J/C, volt</td></tr><tr><td>Matter (mole)</td><td>µi + V·zi·q0</td><td>J/mol</td></tr></table><table><tr><th>Recapitulation</th><th>Relation</th></tr><tr><td>Gravitational</td><td>Ep = mgh, Y = gh</td></tr><tr><td>Electrical</td><td>ΔE = q(VA − VB), VA − VB = ΔE/q</td></tr><tr><td>Pressure energy of a perfect gas</td><td>E = nRT ln P + E₀</td></tr><tr><td>Chemical potential of a perfect gas</td><td>µ = µ0 + RT ln P, in J/mol</td></tr><tr><td>Gas in a mixture</td><td>µi = µ0i + RT ln Xi at constant P</td></tr><tr><td>Solute in solution</td><td>µi = µ''0i + RT ln Ci</td></tr><tr><td>Ion, per coulomb or per mole</td><td>V + µi/(zi·q0) or µi + V·zi·q0</td></tr></table><p>In every case a spontaneous change lowers the potential energy; the work of a force and the energy change are linked by W = −ΔE.</p>"
  }
 ],
 "exam": [
  "Work dW = F·dl·cos α; joule (M·L²·T⁻²).",
  "Positive (α < 90°), negative (α > 90°), zero (α = 90°).",
  "Fluid: dW = P·dV.",
  "W = −ΔE: spontaneous processes lose potential energy.",
  "Potential = potential energy per unit quantity.",
  "Gravitational Y = gh; electrical V (J/C); chemical µ = µ⁰ + RT ln C.",
  "Gas: energy nRT ln(P₂/P₁).",
  "Electrochemical potential µ̃ = µ + zFV governs ion movement."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Potentials drive spontaneous movement",
   "caption": "Each quantity moves down its own potential. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs>",
   "parts": {
    "grav": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"20\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Gravitational:",
      "Y = gh (J/kg)"
     ],
     "lx": 105,
     "ly": 68
    },
    "elec": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"200\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Electrical:",
      "V (J/C = volt)"
     ],
     "lx": 285,
     "ly": 68
    },
    "chem": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"380\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Chemical (gas/solute):",
      "µ = µ⁰ + RT ln C"
     ],
     "lx": 465,
     "ly": 68
    },
    "ec": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"560\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Electrochemical:",
      "µ̃ = µ + zFV"
     ],
     "lx": 645,
     "ly": 68
    },
    "rule": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"160\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Spontaneous: from high",
      "to low potential"
     ],
     "lx": 260,
     "ly": 198
    },
    "work": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"420\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Work W = −ΔE;",
      "fluid dW = P·dV"
     ],
     "lx": 520,
     "ly": 198
    }
   },
   "arrows": {
    "grav": [
     {
      "t": [
       20,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "elec": [
     {
      "t": [
       200,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "chem": [
     {
      "t": [
       380,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "ec": [
     {
      "t": [
       560,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "rule": [
     {
      "t": [
       160,
       178
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "work": [
     {
      "t": [
       420,
       178
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ]
   }
  }
 },
 "mcqs": [
  {
   "q": "In F = X·Z for a quantity of matter X moving under a force F, the factor Z is the:",
   "options": [
    "Displacement",
    "Force field",
    "Potential energy",
    "Work of the force"
   ],
   "answer": 1,
   "why": "A quantity X moves under a force F = X·Z, where Z is the force field, for instance g for a mass.",
   "notes": [
    "The displacement is dl, the path from A to B.",
    "",
    "Potential energy is derived from the work of the force, not given by Z.",
    "Work is the scalar product F·dl; Z is the field acting per unit of X."
   ],
   "tags": [
    "work - force field"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    "field-confusion",
    null,
    "field-confusion",
    "field-confusion"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-energetics/04.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 4
    }
   ]
  },
  {
   "q": "The work of a force depends on which of these?",
   "options": [
    "The length of the displacement",
    "The time taken by the displacement",
    "The value of the force",
    "The temperature of the medium"
   ],
   "answers": [
    0,
    2
   ],
   "multi": true,
   "why": "dW = F·dl·cos α depends on F, on the angle α between F and dl, and on the displacement dl.",
   "slides": [
    {
     "src": "files/slides/physics1-energetics/06.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 6
    }
   ],
   "notes": [
    "",
    "The scalar product F·dl·cos α contains no time.",
    "",
    "Temperature does not appear in the work of a constant force."
   ],
   "tags": [
    "work - determinants"
   ],
   "level": "understanding",
   "sec": "s0",
   "miss": [
    null,
    "work-factors",
    null,
    "work-factors"
   ]
  },
  {
   "q": "The work of a constant force in a rectilinear displacement is dW = F·dl·cos α. The angle α is the angle between:",
   "options": [
    "The force and the surface of application",
    "The displacement and the horizontal",
    "The force and the displacement",
    "The force and the vertical"
   ],
   "answer": 2,
   "why": "dW = F·dl = F·dl·cos α, with α the angle between F and dl; the SI unit is the joule.",
   "slides": [
    {
     "src": "files/slides/physics1-energetics/06.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 6
    }
   ],
   "notes": [
    "The angle in the formula is between force and displacement.",
    "The reference is the force.",
    "",
    "The reference is the displacement, not the vertical."
   ],
   "tags": [
    "work - scalar product"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    "work-angle",
    "work-angle",
    null,
    "work-angle"
   ]
  },
  {
   "q": "The dimension of work is:",
   "options": [
    "M·L²·T⁻²",
    "M·L·T⁻²",
    "M·L²·T⁻³",
    "M·L⁻¹·T⁻²"
   ],
   "answer": 0,
   "why": "Dim W = F·L = M·L·T⁻² × L = M·L²·T⁻², the dimension of the joule, kg·m²·s⁻².",
   "slides": [
    {
     "src": "files/slides/physics1-energetics/06.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 6
    }
   ],
   "notes": [
    "",
    "This is the dimension of a force.",
    "This is the dimension of power.",
    "This is the dimension of a pressure."
   ],
   "tags": [
    "work - dimension and unit"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    null,
    "dimension",
    "dimension",
    "dimension"
   ]
  },
  {
   "q": "Which statements about the sign of work are right?",
   "options": [
    "A force perpendicular to the displacement does maximal work",
    "For 90° < α ≤ 180° the force does negative or resistive work",
    "For 0 ≤ α < 90° the work is positive",
    "Work is always a positive scalar quantity"
   ],
   "answers": [
    1,
    2
   ],
   "multi": true,
   "why": "Work is algebraic: positive for acute angles, negative for obtuse angles and zero at 90°.",
   "slides": [
    {
     "src": "files/slides/physics1-energetics/07.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 7
    },
    {
     "src": "files/slides/physics1-energetics/08.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 8
    }
   ],
   "notes": [
    "At α = 90° cos α = 0, so the force does no work.",
    "",
    "",
    "Work is algebraic: positive, negative or null."
   ],
   "tags": [
    "work - sign"
   ],
   "level": "understanding",
   "sec": "s0",
   "miss": [
    "work-sign",
    null,
    null,
    "work-sign"
   ]
  },
  {
   "q": "A constant force of 10 N acts at 60° to a displacement of 3 m. The work is:",
   "options": [
    "26 J",
    "30 J",
    "0 J",
    "15 J"
   ],
   "answer": 3,
   "why": "W = F·dl·cos α = 10 × 3 × 0.5 = 15 J.",
   "slides": [
    {
     "src": "files/slides/physics1-energetics/06.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 6
    },
    {
     "src": "files/slides/physics1-energetics/07.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 7
    }
   ],
   "notes": [
    "This uses the sine instead of the cosine of the angle.",
    "This omits cos 60°, which equals 0.5.",
    "The work is zero only for a force at 90° to the displacement.",
    ""
   ],
   "tags": [
    "work - calculation"
   ],
   "level": "application",
   "sec": "s0",
   "miss": [
    "work-calc",
    "work-calc",
    "work-calc",
    null
   ]
  },
  {
   "q": "A braking force of 40 N acts opposite to a displacement of 5 m. The work of the force is:",
   "options": [
    "−8 J",
    "−200 J",
    "0 J",
    "+200 J"
   ],
   "answer": 1,
   "why": "The force and displacement are at α = 180°, so W = F·dl·cos 180° = 40 × 5 × (−1) = −200 J: negative or resistive work.",
   "slides": [
    {
     "src": "files/slides/physics1-energetics/07.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 7
    }
   ],
   "notes": [
    "This divides the displacement by the force instead of multiplying them.",
    "",
    "Zero work needs a force at 90° to the displacement, not opposite to it.",
    "This ignores cos 180° = −1, which makes the work negative."
   ],
   "tags": [
    "negative work",
    "cos 180°"
   ],
   "level": "application",
   "sec": "s0",
   "miss": [
    "operation error",
    null,
    "zero work confusion",
    "sign ignored"
   ]
  },
  {
   "q": "A fluid at a pressure of 2000 Pa displaces a volume of 3 L, that is 0.003 m³. Using dW = P·dV, the work is:",
   "options": [
    "6000 J",
    "0.0015 J",
    "6 J",
    "0.6 J"
   ],
   "answer": 2,
   "why": "F = P·S and S·dl = dV, so dW = P·dV = 2000 × 0.003 = 6 J.",
   "notes": [
    "This keeps the volume in litres as if it were m³.",
    "This divides the volume in litres by the pressure, 3/2000, instead of multiplying P by dV.",
    "",
    "This slips a power of ten in 2000 × 0.003."
   ],
   "tags": [
    "fluid work - dW = P dV"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "unit-conversion",
    "work-fluid-formula",
    null,
    "unit-conversion"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-energetics/11.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 11
    }
   ]
  },
  {
   "q": "By the convention W = −ΔE, positive work means that the system:",
   "options": [
    "Acts spontaneously and loses energy",
    "Keeps its energy constant",
    "Receives energy from outside and gains energy",
    "Acts spontaneously and gains energy"
   ],
   "answer": 0,
   "why": "Positive W is produced by the system itself and is spontaneous, so ΔE < 0; negative W is not spontaneous and the system gains energy.",
   "slides": [
    {
     "src": "files/slides/physics1-energetics/11.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 11
    }
   ],
   "notes": [
    "",
    "Positive work corresponds to a loss of energy.",
    "This is negative work.",
    "A spontaneous process lowers the system's energy."
   ],
   "tags": [
    "work and energy - sign convention"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    "work-energy-sign",
    "work-energy-sign",
    "work-energy-sign"
   ]
  },
  {
   "q": "A fluid at 1000 Pa expands by dV = 0.002 m³, so dW = P·dV = 2 J. The energy variation of the fluid is:",
   "options": [
    "dE = +2 J",
    "dE = −2 J",
    "dE = 0",
    "dE = −2000 J"
   ],
   "answer": 1,
   "why": "By the convention dE = −dW, the work done by the fluid is a loss of energy: dE = −P·dV = −2 J.",
   "slides": [
    {
     "src": "files/slides/physics1-energetics/11.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 11
    }
   ],
   "notes": [
    "dE = −dW, so a positive work means a loss of energy.",
    "",
    "Work done by the system is energy it loses.",
    "dE = −P·dV = −2 J; no factor 1000 is involved."
   ],
   "tags": [
    "fluid - dE = -P dV"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "work-energy-sign",
    null,
    "work-energy-sign",
    "unit-conversion"
   ]
  },
  {
   "q": "The potential energy difference ΔE between points A and B equals:",
   "options": [
    "The work of the force moving X from A to B",
    "The force F multiplied by the quantity X",
    "The work divided by the quantity X",
    "Minus the work of the force moving X from A to B"
   ],
   "answer": 3,
   "why": "ΔE = −W = −∫ F·dl; it depends on the quantity X and on the positions of A and B.",
   "notes": [
    "The convention is ΔE = −W, with a minus sign.",
    "This is not an energy difference; F = X·Z is a force.",
    "Work divided by X is the potential difference, up to sign.",
    ""
   ],
   "tags": [
    "potential energy difference"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "potential-energy-sign",
    "potential-energy-sign",
    "potential-energy-sign",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-energetics/12.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 12
    }
   ]
  },
  {
   "q": "Which of these is independent of the quantity X that is moved?",
   "options": [
    "The potential energy difference ΔE",
    "The force F",
    "The potential difference ΔY",
    "The work of the force"
   ],
   "answer": 2,
   "why": "ΔY = ΔE/X is the potential energy difference per unit quantity, so it does not depend on the amount moved.",
   "slides": [
    {
     "src": "files/slides/physics1-energetics/13.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 13
    }
   ],
   "notes": [
    "ΔE depends on X, since ΔE = X·ΔY.",
    "F = X·Z is proportional to X.",
    "",
    "The work is proportional to X."
   ],
   "tags": [
    "potential difference - definition"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "potential-vs-energy",
    "potential-vs-energy",
    null,
    "potential-vs-energy"
   ]
  },
  {
   "q": "Which statements are right about spontaneous movements?",
   "options": [
    "Raising potential energy occurs spontaneously",
    "A spontaneous displacement lowers potential energy",
    "Spontaneous displacement destroys the energy that is lost",
    "A movement that raises potential energy needs external energy"
   ],
   "answers": [
    1,
    3
   ],
   "multi": true,
   "why": "Any spontaneous displacement decreases potential energy, by transformation into another form; any movement that increases it needs external energy.",
   "slides": [
    {
     "src": "files/slides/physics1-energetics/14.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 14
    }
   ],
   "notes": [
    "It is not spontaneous and requires an external source of energy.",
    "",
    "The energy is transformed into another form, not lost.",
    ""
   ],
   "tags": [
    "fundamental property of potentials"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "spontaneity",
    null,
    "spontaneity",
    null
   ]
  },
  {
   "q": "The gravitational potential Y = g·h is expressed in:",
   "options": [
    "Joules per kilogram",
    "Joules",
    "Joules per coulomb",
    "Joules per mole"
   ],
   "answer": 0,
   "why": "Y = Ep/m = g·h, the energy carried by a unit mass, in J/kg.",
   "slides": [
    {
     "src": "files/slides/physics1-energetics/15.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 15
    }
   ],
   "notes": [
    "",
    "Joules measure the energy mgh, not the potential per unit mass.",
    "This is the unit of electrical potential, the volt.",
    "This is the unit of chemical potential."
   ],
   "tags": [
    "gravitational potential - unit"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "unit-confusion",
    "unit-confusion",
    "unit-confusion"
   ]
  },
  {
   "q": "A mass of 2 kg is at a height of 5 m. Taking g = 10 m/s², its gravitational potential and potential energy are:",
   "options": [
    "50 J/kg and 50 J",
    "50 J/kg and 100 J",
    "100 J/kg and 50 J",
    "10 J/kg and 100 J"
   ],
   "answer": 1,
   "why": "Y = g·h = 10 × 5 = 50 J/kg and Ep = m·Y = 2 × 50 = 100 J.",
   "slides": [
    {
     "src": "files/slides/physics1-energetics/15.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 15
    }
   ],
   "notes": [
    "The potential energy is m times the potential, here 2 × 50 J.",
    "",
    "These are swapped: the potential is g·h and the energy is m·g·h.",
    "This uses g as the potential and omits the height."
   ],
   "tags": [
    "gravitational potential - calculation"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "gravity-calc",
    null,
    "gravity-calc",
    "gravity-calc"
   ]
  },
  {
   "q": "One volt is equal to one:",
   "options": [
    "Coulomb per joule",
    "Joule per kilogram",
    "Newton per square metre",
    "Joule per coulomb"
   ],
   "answer": 3,
   "why": "The electrical potential is the energy per unit charge: V = J/C.",
   "slides": [
    {
     "src": "files/slides/physics1-energetics/16.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 16
    }
   ],
   "notes": [
    "The ratio is inverted.",
    "This is the unit of gravitational potential.",
    "This is the pascal, a unit of pressure.",
    ""
   ],
   "tags": [
    "electrical potential - unit"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "unit-confusion",
    "unit-confusion",
    "unit-confusion",
    null
   ]
  },
  {
   "q": "A charge of 2 C moves between two points where VA − VB = 5 V. The potential energy difference is:",
   "options": [
    "10 J",
    "2.5 J",
    "7 J",
    "10 V"
   ],
   "answer": 0,
   "why": "ΔE = q·(VA − VB) = 2 × 5 = 10 J.",
   "slides": [
    {
     "src": "files/slides/physics1-energetics/16.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 16
    }
   ],
   "notes": [
    "",
    "This divides the voltage by the charge instead of multiplying them.",
    "This adds the values instead of multiplying them.",
    "The result is an energy in joules, not a potential in volts."
   ],
   "tags": [
    "electrical potential energy - calculation"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    null,
    "electrical-calc",
    "electrical-calc",
    "unit-confusion"
   ]
  },
  {
   "q": "When a perfect gas goes from P1 to a higher pressure P2 at constant temperature, ΔE = nRT ln(P2/P1) is:",
   "options": [
    "Zero because the temperature is constant",
    "Zero because the amount of gas is constant",
    "Positive: the energy of the gas rises",
    "Negative: the energy of the gas falls"
   ],
   "answer": 2,
   "why": "dE = −P·dV with PV = nRT gives dE = nRT dP/P and, integrated, ΔE = nRT ln(P2/P1), positive for compression.",
   "notes": [
    "The energy changes with pressure through the ln term.",
    "The ln term is not zero unless P2 equals P1.",
    "",
    "ln of a ratio above 1 is positive."
   ],
   "tags": [
    "perfect gas - energy and pressure"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "gas-energy-sign",
    "gas-energy-sign",
    null,
    "gas-energy-sign"
   ]
  },
  {
   "q": "The chemical potential of a perfect gas is energy per unit of:",
   "options": [
    "Volume in litres",
    "Quantity of matter in moles",
    "Charge in coulombs",
    "Mass in kilograms"
   ],
   "answer": 1,
   "why": "µ = E/n = µ0 + RT ln P, in J/mol.",
   "slides": [
    {
     "src": "files/slides/physics1-energetics/19.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 19
    }
   ],
   "notes": [
    "The chemical potential is per mole, J/mol.",
    "",
    "Energy per coulomb is the electrical potential.",
    "Energy per kilogram is the gravitational potential."
   ],
   "tags": [
    "chemical potential - unit"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "unit-confusion",
    null,
    "unit-confusion",
    "unit-confusion"
   ]
  },
  {
   "q": "According to the perfect gas chemical potential equation, μ = μ0 + RT Ln P, the chemical potential of a perfect gas increases when which parameter increases?",
   "options": [
    "Temperature T",
    "Gas constant R",
    "μ0",
    "Pressure P",
    "All of the above"
   ],
   "answer": 3,
   "why": "µ = µ0 + RT ln P, in J/mol. µ0 and R are constants. T also appears in the product RT ln P, but the equation is written at a fixed temperature and µ0 itself depends on T, so the variable the equation singles out is the pressure P.",
   "slides": [
    {
     "src": "files/slides/physics1-energetics/19.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 19
    }
   ],
   "notes": [
    "T multiplies ln P, but it is the fixed condition of the equation and µ0 depends on it; and below the reference pressure ln P is negative, so a higher T would not always raise µ. The variable that raises µ is P.",
    "R is a constant.",
    "It is a constant of the equation.",
    "",
    "µ0 and R are constants and T is a fixed condition, so they cannot all raise the potential; only P does."
   ],
   "tags": [
    "chemical potential - perfect gas"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "cp-gas-variable",
    "cp-gas-variable",
    "cp-gas-variable",
    null,
    "cp-gas-variable"
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-mcq-bio-phys",
    "label": "Professor's MCQ tutorial"
   }
  },
  {
   "q": "A gas i makes up a fraction 0.20 of a mixture at a total pressure of 100 kPa. Its partial pressure Pi = Xi·P is:",
   "options": [
    "20 kPa",
    "0.2 kPa",
    "80 kPa",
    "500 kPa"
   ],
   "answer": 0,
   "why": "Pi = Xi·P = 0.20 × 100 = 20 kPa; the chemical potential of gas i uses Pi, and at a constant P it varies with RT ln Xi.",
   "notes": [
    "",
    "This slips a factor of 100 in Xi × P.",
    "This uses the fraction of the other gases, 0.80.",
    "This divides the total pressure by the fraction."
   ],
   "tags": [
    "gas mixture - partial pressure"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    null,
    "partial-pressure",
    "partial-pressure",
    "partial-pressure"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-energetics/20.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 20
    }
   ]
  },
  {
   "q": "In the context of a gas mixture, the chemical potential μi of an individual gas i primarily depends on its:",
   "options": [
    "Gravitational potential.",
    "Electrical charge.",
    "Temperature T and total pressure of the mixture.",
    "Molar concentration and density.",
    "Molar fraction Xi in the mixture."
   ],
   "answer": 4,
   "why": "µi = µ0i + RT ln P + RT ln Xi: at constant total pressure and temperature, the term that distinguishes gas i is RT ln Xi, so its chemical potential depends on its molar fraction.",
   "notes": [
    "The chemical potential does not depend on the gravitational potential.",
    "Electrical charge enters only the electrochemical potential of an ion.",
    "Temperature and total pressure are shared by every gas of the mixture, so they cannot distinguish gas i; they only set the constant µ0i + RT ln P.",
    "The equation uses the molar fraction Xi, not concentration or density.",
    ""
   ],
   "tags": [
    "chemical potential - gas mixture"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "cp-mixture",
    "cp-mixture",
    "cp-mixture",
    "cp-mixture",
    null
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-mcq-bio-phys",
    "label": "Professor's MCQ tutorial"
   },
   "slides": [
    {
     "src": "files/slides/physics1-energetics/20.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 20
    }
   ]
  },
  {
   "q": "In a gas mixture at constant total pressure and temperature, the molar fraction of gas i doubles. Its chemical potential:",
   "options": [
    "Decreases by RT ln 2",
    "Is unchanged",
    "Increases by RT ln 2",
    "Doubles"
   ],
   "answer": 2,
   "why": "μi = μ + RT ln Xi, so doubling Xi adds RT ln 2.",
   "notes": [
    "A larger fraction raises the potential.",
    "μi contains the term RT ln Xi, which changes with Xi.",
    "",
    "The potential depends on ln Xi, so it grows by an additive term, not by a factor."
   ],
   "tags": [
    "chemical potential - molar fraction"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "cp-direction",
    "cp-direction",
    null,
    "cp-log"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-energetics/20.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 20
    }
   ]
  },
  {
   "q": "In a very dilute solution, the mole fraction Xi of a solute is proportional to its concentration Ci because:",
   "options": [
    "The sum of the solute moles is much greater than the solvent moles",
    "The volume of the solution is almost that of the solute",
    "The solute moles are much larger than the solvent moles",
    "The solution volume is almost that of the solvent, so Xi = Ci·V0"
   ],
   "answer": 3,
   "why": "With Σni ≈ 0, V ≈ n0·V0 and Ci = ni/V = Xi/V0, so Xi = Ci·V0.",
   "notes": [
    "The sum of the solute moles is close to zero compared with n0.",
    "The volume is nearly entirely due to the solvent of molar volume V0.",
    "In a dilute solution the solute moles are much lower than the solvent moles.",
    ""
   ],
   "tags": [
    "chemical potential in solution - dilute"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "dilute-solution",
    "dilute-solution",
    "dilute-solution",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-energetics/22.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 22
    }
   ]
  },
  {
   "q": "For a dilute solute, μi = μ0'' + RT ln Ci. When Ci rises tenfold at constant temperature, μi increases by:",
   "options": [
    "10 RT",
    "RT ln 10",
    "RT/10",
    "A factor of 10"
   ],
   "answer": 1,
   "why": "μi = μ0'' + RT ln Ci: multiplying Ci by 10 adds RT ln 10, about 2.3 RT.",
   "notes": [
    "The concentration enters through a logarithm, so the rise is additive.",
    "",
    "A higher concentration gives a greater increase, not a tenth of RT.",
    "The potential is not multiplied by 10; it increases by RT ln 10."
   ],
   "tags": [
    "chemical potential in solution - concentration"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "cp-log",
    null,
    "cp-log",
    "cp-log"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-energetics/22.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 22
    }
   ]
  },
  {
   "q": "Chemical potential is expressed in J/mol and electrical potential in J/C. To combine them, the electrochemical potential uses as common quantity:",
   "options": [
    "Energy",
    "Pressure",
    "Force",
    "Mass"
   ],
   "answer": 0,
   "why": "The units differ, so the only common quantity is energy: the chemical energy Ech = µi·ni and the electrical energy Eel = V·Q.",
   "slides": [
    {
     "src": "files/slides/physics1-energetics/24.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 24
    }
   ],
   "notes": [
    "",
    "Pressure is not used to combine the chemical and electrical terms.",
    "Force is not the common quantity; both terms are converted to energy.",
    "Mass is not shared by the two potentials."
   ],
   "tags": [
    "electrochemical potential - principle"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    null,
    "ecp-basis",
    "ecp-basis",
    "ecp-basis"
   ]
  },
  {
   "q": "For an ion with valence zi and elementary charge q0, which expressions of the electrochemical potential are right?",
   "options": [
    "Per coulomb: μi plus V·zi·q0",
    "Per mole: V plus μi divided by zi·q0",
    "Per mole: μi plus V·zi·q0",
    "Per coulomb: V plus μi divided by zi·q0"
   ],
   "answers": [
    2,
    3
   ],
   "multi": true,
   "why": "dET = μi·dni + V·zi·q0·dni; divided by dQ = zi·q0·dni it gives V + μi/(zi·q0) in volts, and divided by dni it gives μi + V·zi·q0 in J/mol.",
   "slides": [
    {
     "src": "files/slides/physics1-energetics/28.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 28
    }
   ],
   "notes": [
    "This is the expression per mole, in J/mol.",
    "This is the expression per coulomb, in volts.",
    "",
    ""
   ],
   "tags": [
    "electrochemical potential - expressions"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    "ecp-units",
    "ecp-units",
    null,
    null
   ]
  },
  {
   "q": "Which potential does the arrow mark?",
   "target": "grav",
   "options": [
    "Electrochemical potential",
    "Electrical potential",
    "Chemical potential",
    "Gravitational potential"
   ],
   "answer": 3,
   "why": "The arrow points to: Gravitational potential. Potential energy mgh per unit mass: g·h, in J/kg.",
   "notes": [
    "The electrochemical potential combines the chemical and electrical terms of an ion, per mole or per coulomb. The arrow marks another item.",
    "The electrical potential is energy per unit charge, in J/C or volts. The arrow marks another item.",
    "The chemical potential is energy per mole, in J/mol, linked to pressure or concentration. The arrow marks another item.",
    ""
   ],
   "tags": [
    "gravitational potential"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/physics1-energetics/15.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 15
    }
   ]
  },
  {
   "q": "The arrow points to which quantity?",
   "target": "elec",
   "options": [
    "Fundamental property",
    "Electrical potential",
    "Electrochemical potential",
    "Gravitational potential"
   ],
   "answer": 1,
   "why": "The arrow points to: Electrical potential. Energy per unit charge: ΔE = q(V_A − V_B), in volts.",
   "notes": [
    "The fundamental property states that spontaneous displacements lower potential energy and uphill movement needs external energy. The arrow marks another item.",
    "",
    "The electrochemical potential combines the chemical and electrical terms of an ion, per mole or per coulomb. The arrow marks another item.",
    "The gravitational potential is energy per unit mass, g·h in J/kg. The arrow marks another item."
   ],
   "tags": [
    "electrical potential"
   ],
   "level": "recall",
   "sec": "s2"
  },
  {
   "q": "What is identified by the arrow on the summary slide?",
   "target": "chem",
   "options": [
    "Electrochemical potential",
    "Fundamental property",
    "Electrical potential",
    "Chemical potential"
   ],
   "answer": 3,
   "why": "The arrow points to: Chemical potential. Energy per mole related to concentration (or partial pressure): µ = µ⁰ + RT ln C.",
   "notes": [
    "The electrochemical potential combines the chemical and electrical terms of an ion, per mole or per coulomb. The arrow marks another item.",
    "The fundamental property states that spontaneous displacements lower potential energy and uphill movement needs external energy. The arrow marks another item.",
    "The electrical potential is energy per unit charge, in J/C or volts. The arrow marks another item.",
    ""
   ],
   "tags": [
    "chemical potential"
   ],
   "level": "recall",
   "sec": "s3"
  },
  {
   "q": "Name the potential indicated by the arrow.",
   "target": "ec",
   "options": [
    "Electrical potential",
    "Fundamental property",
    "Electrochemical potential",
    "Chemical potential"
   ],
   "answer": 2,
   "why": "The arrow points to: Electrochemical potential. Chemical plus electrical terms for ions: governs ion movement across membranes.",
   "notes": [
    "The electrical potential is energy per unit charge, in J/C or volts. The arrow marks another item.",
    "The fundamental property states that spontaneous displacements lower potential energy and uphill movement needs external energy. The arrow marks another item.",
    "",
    "The chemical potential is energy per mole, in J/mol, linked to pressure or concentration. The arrow marks another item."
   ],
   "tags": [
    "electrochemical potential"
   ],
   "level": "recall",
   "sec": "s4"
  },
  {
   "q": "Which principle does the arrow mark?",
   "target": "rule",
   "options": [
    "Fundamental property",
    "Electrochemical potential",
    "Chemical potential",
    "Work and energy"
   ],
   "answer": 0,
   "why": "The arrow points to: Fundamental property. A spontaneous displacement lowers potential energy; moving uphill needs external energy.",
   "notes": [
    "",
    "The electrochemical potential combines the chemical and electrical terms of an ion, per mole or per coulomb. The arrow marks another item.",
    "The chemical potential is energy per mole, in J/mol, linked to pressure or concentration. The arrow marks another item.",
    "Work and energy are linked by W = −ΔE, with dW = P·dV for a fluid. The arrow marks another item."
   ],
   "tags": [
    "fundamental property of potentials"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/physics1-energetics/14.webp",
     "lec": "Energetics: work, potentials and chemical potential",
     "n": 14
    }
   ]
  },
  {
   "q": "The arrow marks which relation?",
   "target": "work",
   "options": [
    "Electrochemical potential",
    "Gravitational potential",
    "Work and energy",
    "Chemical potential"
   ],
   "answer": 2,
   "why": "The arrow points to: Work and energy. W = −ΔE; for a fluid, dW = P·dV.",
   "notes": [
    "The electrochemical potential combines the chemical and electrical terms of an ion, per mole or per coulomb. The arrow marks another item.",
    "The gravitational potential is energy per unit mass, g·h in J/kg. The arrow marks another item.",
    "",
    "The chemical potential is energy per mole, in J/mol, linked to pressure or concentration. The arrow marks another item."
   ],
   "tags": [
    "work and energy"
   ],
   "level": "recall",
   "sec": "s1"
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>Work is algebraic</strong>: <strong>dW = F·dl·cos α</strong>, so it is <strong>positive below 90°, zero at 90°, and negative (resistive) above</strong>. A 40 N braking force over 5 m is <strong>−200 J</strong>."
  },
  {
   "t": "note",
   "html": "<strong>For a fluid the work is PdV</strong>: the force on a surface is <strong>F = PS</strong> and S·dl = dV. With the convention <strong>W = −ΔE</strong>, a <strong>spontaneous</strong> process does <strong>positive</strong> work and the system <strong>loses</strong> energy."
  },
  {
   "t": "note",
   "html": "<strong>The one rule that governs every potential</strong>: <strong>any spontaneous displacement lowers the potential energy</strong>; a movement that raises it <strong>needs external energy</strong>. And <strong>the potential difference ΔY = ΔE/X does not depend on how much matter is moved</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The chemical potential, case by case</strong>: perfect gas <strong>µ = µ₀ + RT ln P</strong> · gas in a mixture at constant P, <strong>µᵢ = µ + RT ln Xᵢ</strong> · solute, <strong>µᵢ = µ₀ᵢ + RT ln Xᵢ</strong> · <strong>dilute</strong> solute, <strong>µᵢ = µ₀ᵢ + RT ln Cᵢ</strong>. So <strong>doubling the fraction adds RT ln 2, and a tenfold rise in concentration adds RT ln 10</strong>."
  },
  {
   "t": "note",
   "html": "<strong>An ion needs an electrochemical potential</strong>, because its chemical potential is in <strong>J/mol</strong> and its electrical one in <strong>J/C</strong> — <strong>the common quantity is energy</strong>. Per mole it is <strong>µᵢ + V·zᵢq₀</strong>; per coulomb, <strong>V + µᵢ/(zᵢq₀)</strong>."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Define work and its sign.",
   "back": "dW = F·dl·cos α (J); positive for α < 90°, negative for α > 90°, zero at 90°."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Work for a fluid?",
   "back": "dW = P·dV."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Relationship between work and energy?",
   "back": "W = −ΔE: positive work is spontaneous (energy lost); negative work requires external energy."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Potential energy vs potential?",
   "back": "Potential energy difference ΔE = −W depends on the amount; potential difference ΔY = ΔE/X is per unit quantity."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Fundamental property of potentials?",
   "back": "Spontaneous movement goes from high to low potential (energy decreases); going up requires external energy."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Main potentials?",
   "back": "Gravitational gh (J/kg), electrical V (J/C), chemical µ = µ⁰ + RT ln C, electrochemical µ̃ = µ + zFV."
  },
  {
   "id": "img-grav",
   "type": "image",
   "target": "grav",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Gravitational potential. Potential energy mgh per unit mass: g·h, in J/kg."
  },
  {
   "id": "img-elec",
   "type": "image",
   "target": "elec",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Electrical potential. Energy per unit charge: ΔE = q(V_A − V_B), in volts."
  },
  {
   "id": "img-chem",
   "type": "image",
   "target": "chem",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Chemical potential. Energy per mole related to concentration (or partial pressure): µ = µ⁰ + RT ln C."
  },
  {
   "id": "img-ec",
   "type": "image",
   "target": "ec",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Electrochemical potential. Chemical plus electrical terms for ions: governs ion movement across membranes."
  },
  {
   "id": "img-rule",
   "type": "image",
   "target": "rule",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Fundamental property. A spontaneous displacement lowers potential energy; moving uphill needs external energy."
  },
  {
   "id": "img-work",
   "type": "image",
   "target": "work",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Work and energy. W = −ΔE; for a fluid, dW = P·dV."
  }
 ],
 "deeper": [
  {
   "title": "Why potentials explain transport",
   "html": "<p>Water, solutes and ions all move spontaneously from a region of high potential to one of low potential, like a ball rolling downhill. Diffusion follows the chemical potential, current follows the electrical potential, and ions follow the combined electrochemical potential. Moving anything uphill, as the Na⁺/K⁺ pump does, needs energy from ATP.</p><p class='src'>Source: the lecture's fundamental property of potentials.</p>"
  }
 ],
 "resources": [
  {
   "title": "Work and energy (Khan Academy)",
   "url": "https://www.khanacademy.org/science/physics/work-and-energy",
   "kind": "Website",
   "why": "Work, energy and potential energy.",
   "note": ""
  },
  {
   "title": "Chemical potential (Chemistry LibreTexts)",
   "url": "https://chem.libretexts.org/",
   "kind": "Website",
   "why": "Search 'chemical potential'.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Work and energy (Khan Academy)",
   "url": "https://www.khanacademy.org/science/physics/work-and-energy"
  },
  {
   "name": "Chemical potential (Chemistry LibreTexts)",
   "url": "https://chem.libretexts.org/"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 0.08,
  "target": 36,
  "styleNote": "Short stems with four options, single-answer and choose-all mixed. Wrong lines are near-true: a sign error in W = -dE, a unit swapped between J/kg, J/C and J/mol, an angle at which work is zero, a ln term treated as linear. Short calculations with clean numbers. Two tutorial items on chemical potential kept as printed. No past papers exist for Physics."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["physics1-viscosity"] = {
 "id": "physics1-viscosity",
 "subject": "physics1",
 "group": "Free displacements of matter",
 "title": "Viscosity applied to biological fluids",
 "sourceFile": "Viscosity applied to biological fluids (Physics, Pr. Ghfir)",
 "sourceUrl": "https://drive.google.com/file/d/1irBxo68Zddn_2nhLodZkti0PtzC2p3VZ/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Viscosity: definition",
   "html": "<p>An oily or honeyed solution flows more slowly than an aqueous one of equal volume, under the same pressure and at the same temperature. The slowness comes from friction between the fluid's molecules. <strong>Viscosity</strong> is a fluid's <strong>resistance to flow</strong>: the mechanical frictional forces within the fluid plus the intermolecular bonds that must be broken for molecules to slide past each other.</p>"
  },
  {
   "id": "s1",
   "title": "Newton's law, units and relative viscosity",
   "html": "<p>A fluid behaves like a stack of parallel layers. Moving one layer of area S relative to a neighbour a distance dx away, with velocity difference dv, needs the friction force <strong>F = η·S·dv/dx</strong>: proportional to S, dv and η, inversely proportional to dx. dv/dx is the <strong>velocity gradient</strong>.</p>\n<table><thead><tr><th>Item</th><th>Value</th></tr></thead><tbody>\n<tr><td>Dimension of η = F·dx/(S·dv)</td><td>M·L⁻¹·T⁻¹</td></tr>\n<tr><td>SI unit</td><td>kg/(m·s) = pascal-second (Pa·s), replacing the poiseuille</td></tr>\n<tr><td>cgs unit</td><td>g/(cm·s) = poise</td></tr>\n<tr><td>Conversion</td><td>1 Pa·s = 1 poiseuille = 10 poise</td></tr>\n<tr><td>Relative viscosity</td><td>ηr = η(solution)/η(water): no unit, easy to measure</td></tr></tbody></table>\n<p>Worked checks: S = 0.5 m², dx = 0.01 m, dv = 0.1 m/s and η = 2 × 10⁻³ Pa·s give F = 0.01 N. Doubling dx halves F. Honey at 10 Pa·s is 100 poise.</p>"
  },
  {
   "id": "s2",
   "title": "What changes viscosity",
   "html": "<table><thead><tr><th>Fluid</th><th>Viscosity depends on</th></tr></thead><tbody>\n<tr><td>Pure gas or liquid</td><td>Nature of the fluid and temperature: a rise in temperature lowers viscosity. At 20 °C water ≈ 10⁻³ Pa·s, honey ≈ 10 Pa·s, so honey is about 10⁴ times more viscous</td></tr>\n<tr><td>Micromolecular solution, size below 10⁻⁹ m</td><td>Solvent, nature and concentration of the solutes, temperature</td></tr>\n<tr><td>Macromolecular solution, size below 10⁻⁸ m, invisible in the optical microscope (albumin, α and β globulins, fibrinogen)</td><td>Solvent viscosity, particle shape, relative volume</td></tr>\n<tr><td>Suspension, particles above 10⁻⁷ m, visible in the optical microscope (red and white cells)</td><td>Solvent viscosity, particle shape, relative volume</td></tr></tbody></table>\n<p><strong>Relative volume φ</strong> = volume of macromolecules (or suspended particles) / volume of the solution (or suspension).</p>\n<p><strong>Einstein's law: η = η₀(1 + k·φ)</strong>, η₀ the solvent viscosity. k depends on shape and rises with asymmetry: k = 2.6 for a sphere, k &gt; 1000 for linear macromolecules. Example: k = 2.6, φ = 0.50 and η₀ = 2 × 10⁻³ Pa·s give η = 4.6 × 10⁻³ Pa·s. (The slides use 2.6; the classical Einstein value for spheres is 2.5.)</p>"
  },
  {
   "id": "s3",
   "title": "Blood and plasma viscosity",
   "html": "<p>Blood is a suspension of red cells in plasma. Red cells are roughly symmetrical, k = 2.6, and φ = RBC volume / blood volume = <strong>haematocrit Ht</strong>:</p>\n<p><strong>η_blood = η_plasma·(1 + 2.6·Ht)</strong></p>\n<table><thead><tr><th>Change</th><th>Blood viscosity</th></tr></thead><tbody>\n<tr><td>Higher plasma viscosity</td><td>Rises</td></tr>\n<tr><td>Higher Ht (polycythaemia)</td><td>Rises</td></tr>\n<tr><td>Lower Ht (anaemia)</td><td>Falls</td></tr>\n<tr><td>Fall in temperature</td><td>Rises: poor circulation in the extremities, chilblains</td></tr></tbody></table>\n<p><strong>Plasma</strong> is a solution of protein macromolecules (albumin, α₁, α₂, β₁, β₂ globulins, fibrinogen): η_plasma = η_water(1 + k·φ). Its viscosity rises in inflammatory syndromes, with more linear macromolecules (fibrinogen, α₂-globulin), and after infusion of dextrans. The slide calls dextrans linear macromolecules; they are branched polymers of dextrose.</p>"
  },
  {
   "id": "s4",
   "title": "Newtonian and non-Newtonian fluids",
   "html": "<p>A fluid is <strong>Newtonian</strong> when its viscosity η does not depend on velocity. If velocity changes η, because the fluid structure changes with flow, it is <strong>non-Newtonian</strong>.</p>\n<p><strong>Blood</strong> is non-Newtonian. At low or almost null flow, red cells agglomerate reversibly into rolls, which raises k because it increases with asymmetry. At higher velocity the movement destroys these agglomerates, so velocity alters the structure of the blood and therefore its viscosity.</p>"
  }
 ],
 "exam": [
  "Viscosity = resistance to flow (internal friction).",
  "F = η·S·dv/dx; η in Pa·s (1 Pa·s = 10 poise).",
  "Water ≈ 10⁻³ Pa·s at 20 °C; η_r = η/η_water.",
  "Viscosity falls as temperature rises.",
  "Einstein: η = η°(1 + kφ); k = 2.6 spheres, > 1000 linear molecules.",
  "Blood: η = η_plasma(1 + 2.6 Ht); ↑ polycythaemia, ↓ anaemia, ↑ cold.",
  "Plasma η ↑ in inflammation (fibrinogen, α2-globulin) and with dextrans.",
  "Newtonian: η independent of velocity; blood is non-Newtonian."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Viscosity of blood",
   "caption": "Einstein's law applied to red cells in plasma. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"720\" y1=\"70\" x2=\"120\" y2=\"200\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"620\" y1=\"100\" x2=\"530\" y2=\"170\"/>",
   "parts": {
    "layers": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"40\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Fluid = sliding layers:",
      "F = η·S·dv/dx"
     ],
     "lx": 140,
     "ly": 68
    },
    "unit": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"280\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "η in Pa·s",
      "(1 Pa·s = 10 poise)"
     ],
     "lx": 380,
     "ly": 68
    },
    "ein": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"520\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Einstein: η = η°(1 + kφ)",
      "sphere k = 2.6"
     ],
     "lx": 620,
     "ly": 68
    },
    "blood": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"120\" y=\"170\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "η_blood = η_plasma",
      "(1 + 2.6 Ht)"
     ],
     "lx": 230,
     "ly": 198
    },
    "plasma": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"420\" y=\"170\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Plasma η ↑ in inflammation",
      "(fibrinogen, α2)"
     ],
     "lx": 530,
     "ly": 198
    }
   },
   "arrows": {
    "layers": [
     {
      "t": [
       40,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "unit": [
     {
      "t": [
       280,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "ein": [
     {
      "t": [
       520,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "blood": [
     {
      "t": [
       120,
       178
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "plasma": [
     {
      "t": [
       420,
       178
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ]
   }
  }
 },
 "mcqs": [
  {
   "q": "Name the item at the arrow.",
   "target": "layers",
   "options": [
    "Einstein's law",
    "Units",
    "Blood",
    "Newton's law of viscosity"
   ],
   "answer": 3,
   "why": "Newton's law: the friction force between two layers is F = η·S·dv/dx, proportional to the area and the velocity gradient.",
   "tags": [
    "Newton's law - layers"
   ],
   "level": "recall",
   "sec": "s1",
   "notes": [
    "Einstein's law relates viscosity to relative volume, not to sliding layers.",
    "The box gives the friction force between layers, not units.",
    "The box concerns an ideal stack of fluid layers, not blood.",
    ""
   ],
   "miss": [
    "newton-vs-einstein",
    "newton-vs-einstein",
    "newton-vs-einstein",
    null
   ],
   "followUps": {}
  },
  {
   "q": "What does the arrow point to in the figure?",
   "target": "unit",
   "options": [
    "Newton's law of viscosity",
    "Plasma",
    "Units",
    "Einstein's law"
   ],
   "answer": 2,
   "why": "The SI unit of viscosity is the pascal-second; 1 Pa·s equals 10 poise, the cgs unit.",
   "tags": [
    "viscosity - units"
   ],
   "level": "recall",
   "sec": "s1",
   "notes": [
    "The box lists the unit conversion, not the force formula.",
    "The box gives units, not plasma values.",
    "",
    "The box gives a unit conversion, not a law linking η to φ."
   ],
   "miss": [
    "newton-vs-units",
    "newton-vs-units",
    null,
    "newton-vs-units"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-viscosity/08.webp",
     "lec": "Viscosity applied to biological fluids",
     "n": 8
    }
   ]
  },
  {
   "q": "Which law is at the arrow?",
   "target": "ein",
   "options": [
    "Einstein's law",
    "Units",
    "Newton's law of viscosity",
    "Plasma"
   ],
   "answer": 0,
   "why": "Einstein's law η = η°(1 + kφ) gives the viscosity of a solution or suspension from the solvent viscosity, the relative volume and the shape factor k.",
   "tags": [
    "Einstein's law - relative volume"
   ],
   "level": "recall",
   "sec": "s2",
   "notes": [
    "",
    "The box has a formula with φ and k, not a list of units.",
    "The box contains a relative volume φ, so it is not the sliding-layers law.",
    "The box is a general law for suspensions rather than a fluid."
   ],
   "miss": [
    null,
    "newton-vs-einstein",
    "newton-vs-einstein",
    "newton-vs-einstein"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-viscosity/15.webp",
     "lec": "Viscosity applied to biological fluids",
     "n": 15
    }
   ]
  },
  {
   "q": "The arrow in the figure marks which fluid?",
   "target": "blood",
   "options": [
    "Plasma",
    "Blood",
    "Newton's law of viscosity",
    "Units"
   ],
   "answer": 1,
   "why": "In blood the red cells act as spheres with k = 2.6 and φ is the haematocrit: η_blood = η_plasma(1 + 2.6 Ht).",
   "tags": [
    "blood - haematocrit formula"
   ],
   "level": "recall",
   "sec": "s3",
   "notes": [
    "Plasma is the protein solution, whose viscosity is raised by fibrinogen and α2-globulin.",
    "",
    "The box refers to a fluid with φ equal to the haematocrit, not to a law of layers.",
    "The box has no unit, only an expression with Ht."
   ],
   "miss": [
    "blood-vs-plasma",
    null,
    "blood-vs-plasma",
    "blood-vs-plasma"
   ],
   "followUps": {}
  },
  {
   "q": "Which label belongs to the arrow?",
   "target": "plasma",
   "options": [
    "Blood",
    "Einstein's law",
    "Newton's law of viscosity",
    "Plasma"
   ],
   "answer": 3,
   "why": "Plasma viscosity rises in inflammation because of linear macromolecules such as fibrinogen and α2-globulin.",
   "tags": [
    "plasma - inflammation"
   ],
   "level": "recall",
   "sec": "s3",
   "notes": [
    "Blood viscosity depends on the haematocrit, while this box concerns proteins.",
    "The box states an effect in inflammation rather than the general law.",
    "The box mentions fibrinogen and α2-globulin, not a force between layers.",
    ""
   ],
   "miss": [
    "blood-vs-plasma",
    "blood-vs-plasma",
    "blood-vs-plasma",
    null
   ],
   "followUps": {}
  },
  {
   "q": "In F = η·S·dv/dx, the friction force between two fluid layers is proportional to which of these? Choose all that apply.",
   "options": [
    "The layer area S",
    "The velocity difference dv",
    "The viscosity coefficient η",
    "The distance dx between the layers",
    "The density of the fluid"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "F = η·S·dv/dx: proportional to S, dv and η, and inversely proportional to the layer separation dx.",
   "tags": [
    "Newton's law - proportionalities"
   ],
   "level": "understanding",
   "sec": "s1",
   "notes": [
    "",
    "",
    "",
    "F is inversely proportional to dx, since dv/dx is a gradient.",
    "Density does not appear in the formula."
   ],
   "miss": [
    null,
    null,
    null,
    "newton-formula",
    "newton-formula"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-viscosity/07.webp",
     "lec": "Viscosity applied to biological fluids",
     "n": 7
    }
   ]
  },
  {
   "q": "Two layers of area 0.5 m² are 0.01 m apart and differ in velocity by 0.1 m/s. If η = 2 × 10⁻³ Pa·s, the friction force is:",
   "options": [
    "0.01 N",
    "5 N",
    "0.04 N",
    "1 × 10⁻⁶ N"
   ],
   "answer": 0,
   "why": "F = η·S·dv/dx = 2 × 10⁻³ × 0.5 × 0.1/0.01 = 0.01 N.",
   "tags": [
    "Newton's law - calculation"
   ],
   "level": "application",
   "sec": "s1",
   "notes": [
    "",
    "This leaves out the viscosity coefficient.",
    "This divides by the area instead of multiplying by it.",
    "This multiplies by dx instead of dividing by it."
   ],
   "miss": [
    null,
    "newton-calculation",
    "newton-calculation",
    "newton-calculation"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-viscosity/07.webp",
     "lec": "Viscosity applied to biological fluids",
     "n": 7
    }
   ]
  },
  {
   "q": "If the distance dx between two layers is doubled, with S, dv and η unchanged, the friction force:",
   "options": [
    "Rises to twice its value",
    "Falls to a quarter of its value",
    "Stays the same",
    "Falls to half its value"
   ],
   "answer": 3,
   "why": "F = η·S·dv/dx depends on the velocity gradient, so doubling dx halves F.",
   "tags": [
    "Newton's law - velocity gradient"
   ],
   "level": "application",
   "sec": "s1",
   "notes": [
    "F is inversely proportional to dx.",
    "F varies as 1/dx, not as 1/dx².",
    "dx appears in the velocity gradient dv/dx.",
    ""
   ],
   "miss": [
    "newton-formula",
    "newton-formula",
    "newton-formula",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-viscosity/07.webp",
     "lec": "Viscosity applied to biological fluids",
     "n": 7
    }
   ]
  },
  {
   "q": "The pascal-second is equivalent to which combination of base units?",
   "options": [
    "kg·m⁻¹·s⁻²",
    "kg·m⁻¹·s⁻¹",
    "kg·m⁻²·s⁻¹",
    "kg·m·s⁻²"
   ],
   "answer": 1,
   "why": "η = F·dx/(S·dv) has dimension M·L⁻¹·T⁻¹, so the SI unit is kg/(m·s), the pascal-second.",
   "tags": [
    "viscosity - dimension"
   ],
   "level": "understanding",
   "sec": "s1",
   "notes": [
    "This is the pascal, the unit of pressure.",
    "",
    "The length exponent of viscosity is −1, not −2.",
    "This is the newton, the unit of force."
   ],
   "miss": [
    "unit-dimensions",
    null,
    "unit-dimensions",
    "unit-dimensions"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-viscosity/08.webp",
     "lec": "Viscosity applied to biological fluids",
     "n": 8
    }
   ]
  },
  {
   "q": "The pascal-second replaced which earlier SI name for the unit of viscosity?",
   "options": [
    "Stokes",
    "Poise",
    "Poiseuille",
    "Newton"
   ],
   "answer": 2,
   "why": "The pascal-second replaced the poiseuille in SI; the cgs unit is the poise, with 1 Pa·s = 10 poise.",
   "tags": [
    "viscosity - unit names"
   ],
   "level": "recall",
   "sec": "s1",
   "notes": [
    "The stokes is a unit of kinematic viscosity, not the earlier SI name.",
    "The poise is the cgs unit, still worth 0.1 Pa·s.",
    "",
    "The newton is the unit of force."
   ],
   "miss": [
    "unit-names",
    "unit-names",
    null,
    "unit-names"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-viscosity/08.webp",
     "lec": "Viscosity applied to biological fluids",
     "n": 8
    }
   ]
  },
  {
   "q": "Honey has a viscosity of about 10 Pa·s at 20 °C. In poise this is about:",
   "options": [
    "100 poise",
    "1000 poise",
    "1 poise",
    "10 poise"
   ],
   "answer": 0,
   "why": "1 Pa·s = 10 poise, so 10 Pa·s = 100 poise.",
   "tags": [
    "viscosity - unit conversion"
   ],
   "level": "application",
   "sec": "s1",
   "notes": [
    "",
    "The factor between the two units is 10, not 100.",
    "This divides by 10 instead of multiplying.",
    "This leaves the number unchanged, ignoring the factor between the units."
   ],
   "miss": [
    null,
    "unit-conversion",
    "unit-conversion",
    "unit-conversion"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-viscosity/08.webp",
     "lec": "Viscosity applied to biological fluids",
     "n": 8
    }
   ]
  },
  {
   "q": "Honey has η ≈ 10 Pa·s and water η ≈ 10⁻³ Pa·s at 20 °C. Honey is about how many times more viscous?",
   "options": [
    "10²",
    "10⁵",
    "10³",
    "10⁴"
   ],
   "answer": 3,
   "why": "Dividing 10 by 10⁻³ gives 10⁴.",
   "tags": [
    "viscosity - honey vs water"
   ],
   "level": "application",
   "sec": "s2",
   "notes": [
    "This is two powers of ten too small.",
    "This overstates the ratio by one power of ten.",
    "The ratio of 10 to 10⁻³ is 10⁴, not 10³.",
    ""
   ],
   "miss": [
    "calculation-error",
    "calculation-error",
    "calculation-error",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-viscosity/10.webp",
     "lec": "Viscosity applied to biological fluids",
     "n": 10
    }
   ]
  },
  {
   "q": "The relative viscosity coefficient of a fluid:",
   "options": [
    "Is the product of η and the temperature",
    "Compares it with blood and is in poise",
    "Compares it with water and has no unit",
    "Is the viscosity itself, in Pa·s"
   ],
   "answer": 2,
   "why": "The relative viscosity ηr compares the viscosity of a fluid with that of a reference fluid, water: ηr = η(solution)/η(water). It has no unit and is easy to measure.",
   "tags": [
    "relative viscosity - definition"
   ],
   "level": "recall",
   "sec": "s1",
   "notes": [
    "It is a ratio, not a product.",
    "The reference fluid is water.",
    "",
    "It is a ratio, so it is dimensionless."
   ],
   "miss": [
    "relative-viscosity",
    "relative-viscosity",
    null,
    "relative-viscosity"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-viscosity/09.webp",
     "lec": "Viscosity applied to biological fluids",
     "n": 9
    }
   ]
  },
  {
   "q": "Which statement about particle sizes is correct?",
   "options": [
    "Micromolecules below 10⁻⁹ m, macromolecules below 10⁻⁸ m, suspended particles above 10⁻⁷ m",
    "Micromolecules below 10⁻⁷ m, macromolecules below 10⁻⁸ m, suspended particles above 10⁻⁹ m",
    "Micromolecules below 10⁻⁹ m, macromolecules below 10⁻⁷ m, suspended particles above 10⁻⁸ m",
    "Micromolecules below 10⁻⁸ m, macromolecules below 10⁻⁹ m, suspended particles above 10⁻⁷ m"
   ],
   "answer": 0,
   "why": "Micromolecular solutes are below 10⁻⁹ m; macromolecules, invisible in the optical microscope, are below 10⁻⁸ m; suspended particles, visible in it, are above 10⁻⁷ m.",
   "tags": [
    "particle sizes - macromolecules and suspensions"
   ],
   "level": "recall",
   "sec": "s2",
   "notes": [
    "",
    "The order of the three limits is reversed.",
    "The macromolecule and suspension limits are swapped.",
    "The size limits of micromolecules and macromolecules are exchanged."
   ],
   "miss": [
    null,
    "particle-sizes",
    "particle-sizes",
    "particle-sizes"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-viscosity/13.webp",
     "lec": "Viscosity applied to biological fluids",
     "n": 13
    }
   ]
  },
  {
   "q": "Which of these are macromolecules rather than suspended particles? Choose all that apply.",
   "options": [
    "White blood cells",
    "Fibrinogen",
    "Beta globulins",
    "Albumin",
    "Red blood cells"
   ],
   "answers": [
    1,
    2,
    3
   ],
   "multi": true,
   "why": "Plasma proteins such as albumin, globulins and fibrinogen are macromolecules; red and white blood cells are suspended particles.",
   "tags": [
    "macromolecules vs suspended particles"
   ],
   "level": "recall",
   "sec": "s2",
   "notes": [
    "White cells are also suspended particles.",
    "",
    "",
    "",
    "Red cells are suspended particles, visible in the optical microscope."
   ],
   "miss": [
    "macromolecule-vs-suspension",
    null,
    null,
    null,
    "macromolecule-vs-suspension"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-viscosity/19.webp",
     "lec": "Viscosity applied to biological fluids",
     "n": 19
    }
   ]
  },
  {
   "q": "A suspension of spheres with k = 2.6 has relative volume φ = 0.50 in a solvent of viscosity 2 × 10⁻³ Pa·s. Its viscosity by Einstein's law is:",
   "options": [
    "3.0 × 10⁻³ Pa·s",
    "4.6 × 10⁻³ Pa·s",
    "5.2 × 10⁻³ Pa·s",
    "2.6 × 10⁻³ Pa·s"
   ],
   "answer": 1,
   "why": "η = η°(1 + kφ) = 2 × 10⁻³ × (1 + 2.6 × 0.50) = 2 × 10⁻³ × 2.3 = 4.6 × 10⁻³ Pa·s.",
   "tags": [
    "Einstein's law - calculation"
   ],
   "level": "application",
   "sec": "s2",
   "notes": [
    "This puts φ rather than kφ in the bracket.",
    "",
    "This multiplies the solvent viscosity by k alone.",
    "This leaves out the 1 inside the bracket, using η° × kφ."
   ],
   "miss": [
    "einstein-calculation",
    null,
    "einstein-calculation",
    "einstein-calculation"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-viscosity/15.webp",
     "lec": "Viscosity applied to biological fluids",
     "n": 15
    }
   ]
  },
  {
   "q": "In Einstein's law, the shape coefficient k increases with the particle's:",
   "options": [
    "Temperature",
    "Electric charge",
    "Mass density",
    "Asymmetry"
   ],
   "answer": 3,
   "why": "k grows with asymmetry: about 2.6 for a sphere and above 1000 for linear macromolecules.",
   "tags": [
    "Einstein's law - shape factor"
   ],
   "level": "recall",
   "sec": "s2",
   "notes": [
    "Temperature changes viscosity separately and is not in k.",
    "k reflects shape, not charge.",
    "Density does not enter k.",
    ""
   ],
   "miss": [
    "einstein-k",
    "einstein-k",
    "einstein-k",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-viscosity/15.webp",
     "lec": "Viscosity applied to biological fluids",
     "n": 15
    }
   ]
  },
  {
   "q": "Which of these raise blood viscosity? Choose all that apply.",
   "options": [
    "A fall in temperature",
    "A higher plasma viscosity",
    "Anaemia",
    "A higher haematocrit",
    "A rise in temperature"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "η_blood = η_plasma(1 + 2.6·Ht) rises with Ht and plasma viscosity, and viscosity increases as temperature drops.",
   "tags": [
    "blood viscosity - determinants"
   ],
   "level": "understanding",
   "sec": "s3",
   "notes": [
    "",
    "",
    "A lower haematocrit lowers viscosity.",
    "",
    "Warmth lowers the viscosity of a liquid."
   ],
   "miss": [
    null,
    null,
    "blood-viscosity-direction",
    null,
    "blood-viscosity-direction"
   ],
   "followUps": {}
  },
  {
   "q": "Blood viscosity rises when the temperature drops. A consequence in the body is:",
   "options": [
    "A rise in haematocrit by itself",
    "A fall in the plasma protein level",
    "Poor circulation in the extremities, with chilblains",
    "Better flow to the extremities"
   ],
   "answer": 2,
   "why": "Viscosity increases as temperature falls; colder blood flows poorly in the extremities, giving chilblains.",
   "tags": [
    "blood viscosity - cold"
   ],
   "level": "understanding",
   "sec": "s3",
   "notes": [
    "Cooling raises viscosity without changing the cell count.",
    "Cooling changes viscosity, not protein concentration.",
    "",
    "A more viscous blood flows less easily."
   ],
   "miss": [
    "temperature-viscosity",
    "temperature-viscosity",
    null,
    "temperature-viscosity"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-viscosity/18.webp",
     "lec": "Viscosity applied to biological fluids",
     "n": 18
    }
   ]
  },
  {
   "q": "In η_plasma = η_water·(1 + kφ), the relative volume φ is that of the:",
   "options": [
    "Plasma proteins in the plasma",
    "Red cells in the blood",
    "White cells in the plasma",
    "Water in the plasma"
   ],
   "answer": 0,
   "why": "Plasma is a solution of protein macromolecules, so φ is the volume of macromolecules per volume of solution; for whole blood φ is the haematocrit.",
   "tags": [
    "plasma viscosity - relative volume"
   ],
   "level": "understanding",
   "sec": "s3",
   "notes": [
    "",
    "That is the haematocrit, used for whole blood.",
    "Plasma is a protein solution and contains no cells.",
    "φ is the volume of the dissolved macromolecules, not the solvent."
   ],
   "miss": [
    null,
    "blood-vs-plasma",
    "blood-vs-plasma",
    "blood-vs-plasma"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-viscosity/19.webp",
     "lec": "Viscosity applied to biological fluids",
     "n": 19
    }
   ]
  },
  {
   "q": "Why does an infusion of dextrans raise plasma viscosity?",
   "options": [
    "They are small ions that raise the solvent viscosity",
    "They are large macromolecules that raise the relative volume",
    "They warm the blood",
    "They raise the haematocrit directly"
   ],
   "answer": 1,
   "why": "Dextrans are macromolecules, so infusing them raises plasma viscosity in the same way as fibrinogen and α2-globulin in inflammation: dissolved macromolecules add relative volume and viscosity. The slide calls dextrans linear macromolecules; they are branched polymers of dextrose.",
   "tags": [
    "plasma viscosity - dextrans"
   ],
   "level": "understanding",
   "sec": "s3",
   "notes": [
    "Dextrans are macromolecules, not small ions.",
    "",
    "Warmth would lower viscosity.",
    "Dextrans are dissolved macromolecules, not red cells."
   ],
   "miss": [
    "plasma-viscosity-cause",
    null,
    "plasma-viscosity-cause",
    "plasma-viscosity-cause"
   ],
   "followUps": {}
  },
  {
   "q": "At very low blood flow velocity, the red cells:",
   "options": [
    "Dissolve into the plasma",
    "Form permanent clots",
    "Separate and travel as single spheres",
    "Aggregate reversibly into rolls"
   ],
   "answer": 3,
   "why": "At low flow, red cells agglomerate into rolls, which are asymmetric and raise k; higher flow breaks them up. So blood viscosity depends on velocity and blood is non-Newtonian.",
   "tags": [
    "blood - non-Newtonian behaviour"
   ],
   "level": "understanding",
   "sec": "s4",
   "notes": [
    "Red cells remain cells; they only cluster.",
    "The agglomeration is reversible and breaks at higher velocity.",
    "Aggregation occurs at low flow, while separation occurs at higher flow.",
    ""
   ],
   "miss": [
    "non-newtonian-blood",
    "non-newtonian-blood",
    "non-newtonian-blood",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-viscosity/21.webp",
     "lec": "Viscosity applied to biological fluids",
     "n": 21
    }
   ]
  },
  {
   "q": "Why does honey flow more slowly than water under the same pressure and temperature?",
   "options": [
    "Greater friction between its molecules",
    "A higher density alone",
    "A lower friction between its layers",
    "A higher temperature"
   ],
   "answer": 0,
   "why": "Viscosity expresses the friction between molecules and the intermolecular bonds that must be broken for layers to slide, so honey resists flow more.",
   "tags": [
    "viscosity - cause of resistance to flow"
   ],
   "level": "understanding",
   "sec": "s1",
   "notes": [
    "",
    "Density is not the property that sets flow resistance.",
    "Slower flow comes from more friction, not less.",
    "The temperature is the same in the comparison."
   ],
   "miss": [
    null,
    "viscosity-cause",
    "viscosity-cause",
    "viscosity-cause"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-viscosity/04.webp",
     "lec": "Viscosity applied to biological fluids",
     "n": 4
    }
   ]
  },
  {
   "q": "Patient A has polycythaemia: haematocrit 0.60, plasma viscosity 1.2 mPa·s. Patient B has an inflammatory disease: haematocrit 0.30, plasma viscosity 2.0 mPa·s. Using blood viscosity = plasma viscosity x (1 + 2.6 Ht), whose blood is more viscous?",
   "options": [
    "A's, at about 3.6 against 3.1 mPa·s, since red cells outweigh plasma",
    "B's, at about 3.6 against 3.1 mPa·s, despite having half the red cells",
    "Neither, since plasma proteins act on plasma but not on whole blood",
    "A's, because a haematocrit twice as high doubles the viscosity of blood"
   ],
   "answer": 1,
   "why": "A: 1.2 x (1 + 2.6 x 0.60) = 1.2 x 2.56, about 3.1 mPa·s. B: 2.0 x (1 + 2.6 x 0.30) = 2.0 x 1.78, about 3.6 mPa·s. Inflammation adds long proteins such as fibrinogen, which raise plasma viscosity enough to outweigh the lower haematocrit.",
   "notes": [
    "The figures are the other way round: A reaches about 3.1 and B about 3.6.",
    "",
    "Plasma is the solvent of the suspension, so its viscosity multiplies directly into that of blood.",
    "Viscosity follows 1 + 2.6 Ht, not Ht itself, and plasma viscosity multiplies it."
   ],
   "miss": [
    "values-swapped",
    null,
    "plasma-ignored",
    "viscosity-proportional-to-ht"
   ],
   "tags": [
    "clinical-case",
    "Einstein's law - haematocrit against plasma proteins"
   ],
   "level": "application",
   "sec": "s3",
   "followUps": {
    "3": [
     {
      "q": "Which change raises plasma viscosity?",
      "options": [
       "A rise in temperature",
       "More red cells beside the plasma",
       "A fall in protein level",
       "More fibrinogen in plasma"
      ],
      "answer": 3,
      "why": "Plasma viscosity depends on its macromolecules, above all the linear ones.",
      "notes": [
       "Warming lowers viscosity.",
       "Red cells are not part of plasma.",
       "Fewer macromolecules lower viscosity.",
       ""
      ],
      "tags": [
       "Plasma viscosity"
      ],
      "level": "understanding"
     }
    ]
   }
  },
  {
   "q": "On a very cold day a man's fingers become pale and numb. Blood there is cold and moving very slowly. Which factors raise its viscosity in this situation?",
   "options": [
    "A higher shape coefficient of the cell aggregates",
    "Red cells stacking into reversible rolls",
    "The fall in temperature itself",
    "A constant viscosity, since blood is a Newtonian fluid",
    "Red cells becoming spheres that lower the shape coefficient"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "Viscosity rises as temperature falls. At low velocity red cells agglomerate into rolls, whose asymmetry raises the coefficient k in Einstein's law. Faster flow breaks the rolls apart, which is why blood is non-Newtonian.",
   "notes": [
    "",
    "",
    "",
    "Blood is non-Newtonian: its viscosity depends on how fast it flows.",
    "Rolls are more asymmetrical than single cells, which raises the shape coefficient."
   ],
   "miss": [
    null,
    null,
    null,
    "blood-newtonian",
    "rolls-lower-k"
   ],
   "tags": [
    "clinical-case",
    "Cold hands - slow flow"
   ],
   "level": "application",
   "sec": "s4",
   "followUps": {
    "3": [
     {
      "q": "What makes a fluid non-Newtonian?",
      "options": [
       "It contains water",
       "Its viscosity changes with temperature",
       "Its viscosity is far higher than that of water at any speed",
       "Its viscosity changes with the velocity of flow"
      ],
      "answer": 3,
      "why": "A change of velocity alters the structure of the fluid and so its viscosity.",
      "notes": [
       "Water itself is Newtonian.",
       "That is true of Newtonian fluids too.",
       "Honey-like thickness does not define it.",
       ""
      ],
      "tags": [
       "Non-Newtonian fluid"
      ],
      "level": "recall"
     }
    ]
   }
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>Newton's law of viscosity</strong>: <strong>F = η·S·dv/dx</strong> — proportional to the area and the <strong>velocity gradient</strong>, inversely to the separation. The dimension of η is <strong>M·L⁻¹·T⁻¹</strong>, the unit the <strong>pascal-second</strong>, and <strong>1 Pa·s = 10 poise</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Temperature always lowers viscosity</strong> in a pure gas or liquid. At 20 °C water is about <strong>10⁻³ Pa·s</strong> and honey about <strong>10 Pa·s</strong> — <strong>ten thousand times more viscous</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Einstein's law</strong>: <strong>η = η₀(1 + kφ)</strong>, where <strong>φ</strong> is the relative volume of the particles and <strong>k rises with asymmetry</strong> — <strong>2.6 for a sphere, over 1000 for a linear macromolecule</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>Blood viscosity is written from Einstein's law</strong>: since red cells are near-spherical (k = 2.6) and <strong>φ is the haematocrit</strong>, <strong>η_blood = η_plasma(1 + 2.6·Ht)</strong>. So it <strong>rises in polycythaemia and falls in anaemia</strong> — and <strong>rises when the temperature falls</strong>, which is why circulation is poor in cold extremities."
  },
  {
   "t": "clinic",
   "html": "<strong>Plasma viscosity rises in inflammation</strong>, because the <strong>linear macromolecules (fibrinogen, α₂-globulin)</strong> increase — and <strong>k rises steeply with asymmetry</strong>, so a little linear protein does a lot."
  },
  {
   "t": "note",
   "html": "<strong>Blood is non-Newtonian</strong>: <strong>at low flow the red cells agglomerate reversibly into rouleaux</strong>, which <strong>raises k by raising asymmetry</strong>; faster flow breaks them up. So <strong>the velocity itself changes the viscosity</strong>."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Define viscosity.",
   "back": "A fluid's resistance to flow, from friction between layers and intermolecular bonds."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Newton's law of viscosity and units?",
   "back": "F = η·S·dv/dx; η in Pa·s (1 Pa·s = 10 poise); dimension M·L⁻¹·T⁻¹."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Relative viscosity?",
   "back": "η_r = η/η_water; unitless; water ≈ 10⁻³ Pa·s at 20 °C."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Factors affecting viscosity?",
   "back": "Fluid nature, temperature (↑T ↓η), solute concentration, particle shape and relative volume."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Einstein's law?",
   "back": "η = η°(1 + kφ); k = 2.6 for spheres, > 1000 for linear macromolecules."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Blood viscosity formula and variations?",
   "back": "η_blood = η_plasma(1 + 2.6 Ht); ↑ polycythaemia, cold, inflammation; ↓ anaemia."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Newtonian vs non-Newtonian?",
   "back": "Newtonian: η independent of velocity (water, plasma). Non-Newtonian: η changes with velocity (blood)."
  },
  {
   "id": "img-layers",
   "type": "image",
   "target": "layers",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Newton's law of viscosity. Friction force between layers is proportional to area and velocity gradient."
  },
  {
   "id": "img-unit",
   "type": "image",
   "target": "unit",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Units. SI pascal-second (formerly poiseuille); cgs poise; water ≈ 10⁻³ Pa·s at 20 °C."
  },
  {
   "id": "img-ein",
   "type": "image",
   "target": "ein",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Einstein's law. Viscosity of a suspension rises with relative volume φ; k grows with particle asymmetry (> 1000 for linear molecules)."
  },
  {
   "id": "img-blood",
   "type": "image",
   "target": "blood",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Blood. Red cells behave as spheres (k = 2.6) and φ is the haematocrit: polycythaemia raises viscosity, anaemia lowers it."
  },
  {
   "id": "img-plasma",
   "type": "image",
   "target": "plasma",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Plasma. Protein solution; linear macromolecules (fibrinogen, α2-globulin, dextrans) raise its viscosity."
  }
 ],
 "deeper": [
  {
   "title": "Why cold fingers turn white",
   "html": "<p>Viscosity rises as temperature falls, so blood in cold fingers and toes flows less easily through narrow vessels, while cold also constricts those vessels. Slower flow reduces oxygen delivery, explaining pale, numb extremities and chilblains.</p><p class='src'>Source: the lecture's blood viscosity slide.</p>"
  }
 ],
 "resources": [
  {
   "title": "Viscosity (Khan Academy)",
   "url": "https://www.khanacademy.org/science/physics/fluids",
   "kind": "Website",
   "why": "Fluid flow and viscosity.",
   "note": ""
  },
  {
   "title": "Blood viscosity (NCBI StatPearls)",
   "url": "https://www.ncbi.nlm.nih.gov/books/NBK562314/",
   "kind": "Book",
   "why": "Clinical relevance of blood viscosity.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Viscosity (Khan Academy)",
   "url": "https://www.khanacademy.org/science/physics/fluids"
  },
  {
   "name": "Blood viscosity (NCBI StatPearls)",
   "url": "https://www.ncbi.nlm.nih.gov/books/NBK562314/"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": "low",
  "target": 24,
  "styleNote": "Original questions from the lecture slides only: short stems, 4 options, some choose-all; wrong options swap a unit, a power of ten, the direction of a temperature effect or Newtonian and non-Newtonian behaviour. Calculations: Newton friction force, unit conversion and Einstein suspension viscosity."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["physics1-migration"] = {
 "id": "physics1-migration",
 "subject": "physics1",
 "group": "Free displacements of matter",
 "title": "Migration movements: sedimentation, centrifugation, electrophoresis",
 "sourceFile": "Migration movements (Physics, Pr. Ghfir)",
 "sourceUrl": "https://drive.google.com/file/d/1v-Aut5gkutaG5OG0gubl23Bo0MDz-AJU/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Migration and its causes",
   "html": "<p>A <strong>migration</strong> is the movement of some particles while others (such as the solvent) remain stationary. Causes: <strong>external</strong> (gravity, centrifugal acceleration, electric field) or <strong>internal</strong> (diffusion, from a concentration or partial pressure difference).</p>"
  },
  {
   "id": "s1",
   "title": "Drag, sedimentation and the ESR",
   "html": "<p>A solid released in a liquid descends under a driving force F and meets a viscous <strong>drag force R</strong> of the same intensity and opposite direction once its velocity is constant. <strong>Stokes' law</strong>: R = −k·η·v, proportional to viscosity and velocity, with k a shape factor; for a sphere of radius r, <strong>R = −6π·r·η·v</strong>.</p><p><strong>Sedimentation</strong> (migration under gravity): the driving force is the apparent weight, the weight minus Archimedes' thrust: <strong>F = V·g·(ρS − ρ0) = 4/3 π r³ g (ρS − ρ0)</strong>, with ρS the density of the sphere and ρ0 that of the liquid (2×10⁻⁶ m³, 1100 and 1000 kg/m³, g = 10: 2×10⁻³ N). Drag grows with velocity until it equals F, so the speed becomes constant. Balancing 6πrηv = 4/3 π r³ g (ρS − ρ0) shows the limit velocity rises with r² and with ρS − ρ0 and falls with η.</p><p><strong>Erythrocyte sedimentation rate</strong>: anticoagulated blood stands in a vertical tube; red cells sediment and the ESR is the <strong>height of plasma freed of red cells after one hour</strong>, with a control at two hours. Normally below 10 mm at the first hour; elevated in infection or inflammation.</p>"
  },
  {
   "id": "s2",
   "title": "Centrifugation, electric field and electrophoresis",
   "html": "<p><strong>Centrifugation</strong>: when gravity is too weak to sediment cells quickly, rotation gives an acceleration <strong>γ = ω²R</strong> greater than g (ω angular velocity, R distance from the axis; ω = 100 rad/s at 0.1 m gives 1000 m/s²). Centrifugation and ultracentrifugation separate bacteria, cells and macromolecules from urine, blood or other solutions.</p><p><strong>Charged particle in a field E</strong>: driving force <strong>F = E·q</strong> opposed by the viscous resistance R = −k·η·v; the velocity soon becomes constant. The flux through a surface S is <strong>Φi = Ci·S·vi</strong>.</p><table><tr><th>Particle</th><th>Velocity</th><th>Flux</th></tr><tr><td>Positive</td><td>vi = +ui·E (along the field)</td><td>Φi = Ci·S·ui·E</td></tr><tr><td>Negative</td><td>vi = −ui·E (against the field)</td><td>Φi = −Ci·S·ui·E</td></tr></table><p><strong>Electrophoresis</strong>: macro-ions such as proteins move at different velocities in a field; when the field stops, the distances travelled differ and the mixture is separated.</p>"
  },
  {
   "id": "s3",
   "title": "Diffusion and Fick's laws",
   "html": "<p><strong>Diffusion</strong> is migration from a compartment of high concentration or partial pressure to one of lower.</p><table><tr><th>Law</th><th>Expression</th></tr><tr><td>Solutes</td><td>Φi = −Di·S·dCi/dx (minus sign: flow goes down the gradient)</td></tr><tr><td>Gases</td><td>Φi = −Di·S·dPi/dx</td></tr><tr><td>Dissolved gases</td><td>Henry: Ci = si·Pi/22.4, so Φi = −Di·S·si·dPi/(22.4·dx)</td></tr></table><p><strong>Di</strong> depends on the nature of the ion and the viscosity of the medium, hence on temperature; unit <strong>m²·s⁻¹</strong> (dissolved O₂ in water about 10⁻⁹ m²·s⁻¹). Example: 10⁻⁹ m²/s, S = 10⁻⁴ m² and 10 mol/m³ over 10⁻³ m give 10⁻⁹ mol/s. STPD means standard temperature 0 °C, pressure 1 atm, dry gas (22.4 L per mole).</p><p><strong>Alveolar-capillary diffusion</strong> is simple passive transfer; it depends on the partial pressure difference, the exchange surface and above all the solubility coefficient. CO₂ is about 20 times more soluble than O₂, so diffusion disorders affect blood CO₂ later than O₂.</p>"
  },
  {
   "id": "s4",
   "title": "Ions in an electrochemical gradient",
   "html": "<p>An ion is subject to an electric potential gradient and a chemical potential gradient together: an <strong>electrochemical potential gradient</strong>. With valence zi, mobility ui, chemical potential µi, electric potential V and elementary charge q0, the velocity is <strong>vi = −ui·d(V + µi/(zi·q0))/dx</strong> for a positive ion and the opposite sign for a negative ion, and Φi = Ci·S·vi. Slides 31 and 32 are garbled in the source; these forms follow the sign pattern of slide 19.</p>"
  }
 ],
 "exam": [
  "Migration: some particles move, the solvent stays.",
  "Stokes: R = −6πrηv for a sphere; velocity becomes constant.",
  "Sedimentation force = V·g(ρ_s − ρ₀) (weight − Archimedes).",
  "ESR: plasma height after 1 h; normal < 10 mm; ↑ inflammation.",
  "Centrifugal acceleration γ = ω²R ≫ g.",
  "Electric field: F = qE; v = uE; flux Φ = C·S·v.",
  "Electrophoresis separates proteins by charge, size, shape."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Migration movements",
   "caption": "Driving force balanced by viscous drag. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"480\" y1=\"50\" x2=\"20\" y2=\"170\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"380\" y1=\"80\" x2=\"285\" y2=\"140\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"380\" y1=\"80\" x2=\"465\" y2=\"140\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"480\" y1=\"50\" x2=\"560\" y2=\"170\"/>",
   "parts": {
    "drag": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"280\" y=\"20\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Drag (Stokes):",
      "R = −6πrηv"
     ],
     "lx": 380,
     "ly": 48
    },
    "sed": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"20\" y=\"140\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Gravity → sedimentation",
      "(ESR)"
     ],
     "lx": 105,
     "ly": 168
    },
    "cent": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"200\" y=\"140\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Centrifugal γ = ω²R",
      "→ centrifugation"
     ],
     "lx": 285,
     "ly": 168
    },
    "el": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"380\" y=\"140\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Electric field F = qE",
      "→ electrophoresis"
     ],
     "lx": 465,
     "ly": 168
    },
    "diff": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"560\" y=\"140\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Concentration gradient",
      "→ diffusion"
     ],
     "lx": 645,
     "ly": 168
    }
   },
   "arrows": {
    "drag": [
     {
      "t": [
       280,
       28
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "sed": [
     {
      "t": [
       20,
       148
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "cent": [
     {
      "t": [
       200,
       148
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "el": [
     {
      "t": [
       380,
       148
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "diff": [
     {
      "t": [
       560,
       148
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ]
   }
  }
 },
 "mcqs": [
  {
   "q": "A migration movement is best described as:",
   "options": [
    "A movement of some particles while others remain stationary",
    "A movement of all particles at the same velocity",
    "A movement caused only by external forces",
    "A bulk movement of fluid and particles together"
   ],
   "answer": 0,
   "why": "Migration is the movement of some particles while others, such as the solvent, stay still; it can be driven by external or internal causes.",
   "notes": [
    "",
    "Only some particles move; the others, such as the solvent, stay still.",
    "Internal causes such as a concentration gradient also drive migration, as in diffusion.",
    "In a migration the solvent stays still while particles move, unlike convection."
   ],
   "tags": [
    "migration - definition"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    null,
    "migration-definition",
    "migration-causes",
    "migration-definition"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-migration/04.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 4
    }
   ]
  },
  {
   "q": "Which are external causes of migration?",
   "options": [
    "A concentration gradient",
    "An electric field",
    "Gravity",
    "A partial pressure difference"
   ],
   "answers": [
    1,
    2
   ],
   "multi": true,
   "why": "External causes: gravity, centrifugal acceleration and electric field. Internal cause: diffusion, driven by concentration or partial pressure differences.",
   "slides": [
    {
     "src": "files/slides/physics1-migration/03.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 3
    },
    {
     "src": "files/slides/physics1-migration/13.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 13
    },
    {
     "src": "files/slides/physics1-migration/16.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 16
    }
   ],
   "notes": [
    "This is the internal cause, diffusion.",
    "",
    "",
    "This is an internal cause, as in gas diffusion."
   ],
   "tags": [
    "migration - external and internal causes"
   ],
   "level": "understanding",
   "sec": "s0",
   "miss": [
    "external-internal",
    null,
    null,
    "external-internal"
   ]
  },
  {
   "q": "A solid descending in a liquid at constant velocity meets a drag force that is, compared with the driving force:",
   "options": [
    "Zero, because the liquid is at rest",
    "Smaller and in the opposite direction",
    "Larger and in the same direction",
    "Of the same intensity and of opposite direction"
   ],
   "answer": 3,
   "why": "The frictional, viscous force R has the same intensity as the driving force and the opposite direction once the velocity is constant.",
   "slides": [
    {
     "src": "files/slides/physics1-migration/05.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 5
    }
   ],
   "notes": [
    "The liquid exerts a viscous force on a moving object.",
    "At constant velocity the two forces are equal in intensity.",
    "Drag opposes the movement, so it points the other way.",
    ""
   ],
   "tags": [
    "drag force - balance"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "drag-balance",
    "drag-balance",
    "drag-direction",
    null
   ]
  },
  {
   "q": "In Stokes' law, R = −k·η·v, the drag force is proportional to the:",
   "options": [
    "Density of the fluid and the square of the velocity",
    "Viscosity of the fluid and the velocity of the particle",
    "Viscosity of the fluid and the acceleration of the particle",
    "Temperature of the fluid and the mass of the particle"
   ],
   "answer": 1,
   "why": "Stokes' law: R = −k·η·v, with k a factor depending on the shape of the particle.",
   "slides": [
    {
     "src": "files/slides/physics1-migration/06.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 6
    }
   ],
   "notes": [
    "This is not Stokes' law, which is linear in the velocity.",
    "",
    "The law contains the velocity, not the acceleration.",
    "The law has viscosity and velocity."
   ],
   "tags": [
    "Stokes' law - factors"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "stokes-factors",
    null,
    "stokes-factors",
    "stokes-factors"
   ]
  },
  {
   "q": "For a sphere of radius r, Stokes' law gives a drag force of:",
   "options": [
    "R = −6π·r²·η·v",
    "R = −6π·r·η·v²",
    "R = −6π·r·η·v",
    "R = −4/3 π·r³·η·v"
   ],
   "answer": 2,
   "why": "R = −6πrηv for a sphere: linear in r, η and v.",
   "slides": [
    {
     "src": "files/slides/physics1-migration/06.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 6
    }
   ],
   "notes": [
    "The drag is proportional to the radius, not its square.",
    "The velocity appears to the first power.",
    "",
    "This would mix in the sphere volume, 4/3 π r³, which belongs to the driving force."
   ],
   "tags": [
    "Stokes' law - sphere"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "stokes-exponent",
    "stokes-exponent",
    null,
    "stokes-exponent"
   ]
  },
  {
   "q": "A sphere's radius doubles and its velocity triples in the same liquid. Its drag force is multiplied by:",
   "options": [
    "6",
    "9",
    "5",
    "12"
   ],
   "answer": 0,
   "why": "R = −6πrηv is proportional to r and v, so the factor is 2 × 3 = 6.",
   "slides": [
    {
     "src": "files/slides/physics1-migration/06.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 6
    }
   ],
   "notes": [
    "",
    "This treats the drag as proportional to the square of the velocity.",
    "This adds the factors instead of multiplying them.",
    "This squares the radius factor, but R is proportional to r."
   ],
   "tags": [
    "Stokes' law - scaling"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    null,
    "stokes-exponent",
    "stokes-calc",
    "stokes-exponent"
   ]
  },
  {
   "q": "In the drag law R = −k·η·v, the factor k depends on:",
   "options": [
    "The density of the fluid",
    "The temperature of the laboratory",
    "The electric charge of the particle",
    "The shape of the moving particle"
   ],
   "answer": 3,
   "why": "k is a shape factor: for a sphere of radius r, k = 6πr.",
   "slides": [
    {
     "src": "files/slides/physics1-migration/06.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 6
    },
    {
     "src": "files/slides/physics1-migration/16.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 16
    }
   ],
   "notes": [
    "The viscosity η appears separately; k relates to the particle shape.",
    "Temperature acts through the viscosity, not through k.",
    "Charge enters the driving force in an electric field, not k.",
    ""
   ],
   "tags": [
    "Stokes' law - shape factor"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "k-factor",
    "k-factor",
    "k-factor",
    null
   ]
  },
  {
   "q": "The driving force on a sphere sedimenting in a liquid is:",
   "options": [
    "The thrust V·ρ0·g minus its weight V·ρS·g",
    "Its weight V·ρS·g alone",
    "Its weight V·ρS·g minus the thrust V·ρ0·g",
    "Its weight V·ρS·g plus the thrust V·ρ0·g"
   ],
   "answer": 2,
   "why": "F = V·ρS·g − V·ρ0·g = V·g·(ρS − ρ0), with V = 4/3 π r³; ρS is the density of the sphere, ρ0 that of the liquid.",
   "slides": [
    {
     "src": "files/slides/physics1-migration/08.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 8
    }
   ],
   "notes": [
    "This reverses the sign; a denser sphere is driven downward.",
    "This is the real weight, without subtracting the thrust.",
    "",
    "Archimedes thrust opposes the weight, so it is subtracted."
   ],
   "tags": [
    "sedimentation - driving force"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "sedimentation-force",
    "sedimentation-force",
    null,
    "sedimentation-force"
   ]
  },
  {
   "q": "A sphere of volume 2×10⁻⁶ m³ and density 1100 kg/m³ sediments in a liquid of density 1000 kg/m³. Taking g = 10 m/s², the driving force is:",
   "options": [
    "2×10⁻³ N",
    "4.2×10⁻² N",
    "2×10⁻⁴ N",
    "2.2×10⁻² N"
   ],
   "answer": 0,
   "why": "F = V·g·(ρS − ρ0) = 2×10⁻⁶ × 10 × 100 = 2×10⁻³ N.",
   "slides": [
    {
     "src": "files/slides/physics1-migration/08.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 8
    }
   ],
   "notes": [
    "",
    "This adds the two densities instead of subtracting them.",
    "This slips a power of ten: 2×10⁻⁶ × 10 × 100 = 2×10⁻³.",
    "This is the real weight V·ρS·g, without the thrust."
   ],
   "tags": [
    "sedimentation - force calculation"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    null,
    "sedimentation-calc",
    "sedimentation-calc",
    "sedimentation-calc"
   ]
  },
  {
   "q": "A sedimenting sphere reaches a constant speed of descent because:",
   "options": [
    "Archimedes' thrust grows until it exceeds the weight",
    "The drag grows with velocity until it equals the driving force",
    "The driving force falls to zero as the sphere descends",
    "The viscosity of the liquid decreases with depth"
   ],
   "answer": 1,
   "why": "The drag R = −6πrηv increases with v; at the limit velocity it balances the apparent weight and the velocity stays constant.",
   "slides": [
    {
     "src": "files/slides/physics1-migration/05.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 5
    },
    {
     "src": "files/slides/physics1-migration/06.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 6
    },
    {
     "src": "files/slides/physics1-migration/08.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 8
    }
   ],
   "notes": [
    "The thrust is constant; it was already subtracted from the weight.",
    "",
    "The apparent weight stays constant; the drag is what increases.",
    "Viscosity is a property of the liquid and does not vary with depth here."
   ],
   "tags": [
    "limit velocity - force balance"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "limit-velocity",
    null,
    "limit-velocity",
    "limit-velocity"
   ]
  },
  {
   "q": "With the drag from Stokes' law, the limit velocity of a sedimenting sphere rises with:",
   "options": [
    "A smaller density difference",
    "A larger density difference between sphere and liquid",
    "A higher viscosity of the liquid",
    "A larger particle radius"
   ],
   "answers": [
    1,
    3
   ],
   "multi": true,
   "why": "At balance, 6πrηv = 4/3 π r³ g (ρS − ρ0): v rises with r² and with ρS − ρ0, and falls with η. This follows from balancing the two forces; the slide's own velocity formula is not legible.",
   "slides": [
    {
     "src": "files/slides/physics1-migration/06.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 6
    },
    {
     "src": "files/slides/physics1-migration/08.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 8
    }
   ],
   "notes": [
    "The driving force is V·g·(ρS − ρ0), so a smaller difference lowers it.",
    "",
    "The drag is proportional to η, so a higher η lowers the limit velocity.",
    ""
   ],
   "tags": [
    "sedimentation - limit velocity"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "sedimentation-direction",
    null,
    "sedimentation-direction",
    null
   ]
  },
  {
   "q": "The erythrocyte sedimentation rate is the height of:",
   "options": [
    "Plasma freed from red cells after 24 hours, with a control at 48 hours",
    "Clot formed in the tube after one hour, with a control at two hours",
    "Sedimented red cells after one hour, with a control at two hours",
    "Plasma freed from red cells after one hour, with a control at two hours"
   ],
   "answer": 3,
   "why": "In anticoagulated blood left in a vertical tube, red cells sediment and the ESR is the height of cell-free plasma after 1 h, with a control after 2 h.",
   "slides": [
    {
     "src": "files/slides/physics1-migration/10.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 10
    },
    {
     "src": "files/slides/physics1-migration/11.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 11
    },
    {
     "src": "files/slides/physics1-migration/12.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 12
    }
   ],
   "notes": [
    "The measure is taken after one hour, with a control at two hours.",
    "The blood is made incoagulable, so no clot forms.",
    "The measured height is the clear plasma above the cells.",
    ""
   ],
   "tags": [
    "ESR - definition"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "esr-definition",
    "esr-definition",
    "esr-definition",
    null
   ]
  },
  {
   "q": "Which description of the ESR is right?",
   "options": [
    "Normally above 30 mm after the first hour, and normal in infection or inflammation",
    "Normally above 30 mm after the first hour, and raised in infection or inflammation",
    "Normally below 10 mm after the first hour, and raised in infection or inflammation",
    "Normally below 10 mm after the first hour, and lowered in infection or inflammation"
   ],
   "answer": 2,
   "why": "ESR is normally below 10 mm at the first hour; it can be elevated in cases of infection or inflammation.",
   "slides": [
    {
     "src": "files/slides/physics1-migration/12.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 12
    }
   ],
   "notes": [
    "The normal value is below 10 mm and it rises in infection or inflammation.",
    "The normal value in the lecture is below 10 mm at one hour.",
    "",
    "In infection or inflammation the ESR is elevated."
   ],
   "tags": [
    "ESR - normal value"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "esr-values",
    "esr-values",
    null,
    "esr-values"
   ]
  },
  {
   "q": "In centrifugation, γ = ω²R. The angular velocity doubles and the distance R from the axis is halved. The acceleration is multiplied by:",
   "options": [
    "2",
    "4",
    "1",
    "8"
   ],
   "answer": 0,
   "why": "γ = ω²R: doubling ω multiplies it by 4 and halving R by 1/2, so the factor is 4 × 1/2 = 2.",
   "slides": [
    {
     "src": "files/slides/physics1-migration/13.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 13
    }
   ],
   "notes": [
    "",
    "This ignores the halving of the distance R.",
    "This cancels the doubling and the halving, but ω is squared.",
    "This also doubles R instead of halving it."
   ],
   "tags": [
    "centrifugal acceleration - scaling"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    null,
    "centrifuge-calc",
    "centrifuge-calc",
    "centrifuge-calc"
   ]
  },
  {
   "q": "A rotor spins at ω = 100 rad/s and a particle is 0.1 m from the axis. The centrifugal acceleration is:",
   "options": [
    "10 m/s²",
    "1000 m/s²",
    "10 000 m/s²",
    "100 m/s²"
   ],
   "answer": 1,
   "why": "γ = ω²R = 100² × 0.1 = 1000 m/s², about 100 times g.",
   "slides": [
    {
     "src": "files/slides/physics1-migration/13.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 13
    }
   ],
   "notes": [
    "This uses ω·R and does not square ω.",
    "",
    "This is ω² alone, without multiplying by R.",
    "This takes R as 0.01 m instead of 0.1 m, a tenfold slip."
   ],
   "tags": [
    "centrifugal acceleration - calculation"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "centrifuge-calc",
    null,
    "centrifuge-calc",
    "centrifuge-calc"
   ]
  },
  {
   "q": "Centrifugation is used when:",
   "options": [
    "The particles are charged",
    "The solute must move down a concentration gradient",
    "The particles are denser than the liquid",
    "Gravity is too weak to sediment particles quickly"
   ],
   "answer": 3,
   "why": "When gravity is insufficient, rotation gives an acceleration γ = ω²R greater than g, so cells, bacteria and macromolecules can be separated from urine, blood and other solutions.",
   "slides": [
    {
     "src": "files/slides/physics1-migration/13.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 13
    }
   ],
   "notes": [
    "Charged particles are separated by electrophoresis.",
    "That is diffusion, which needs no rotation.",
    "Sedimentation by gravity needs that already; the problem is speed.",
    ""
   ],
   "tags": [
    "centrifugation - principle"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "centrifuge-use",
    "centrifuge-use",
    "centrifuge-use",
    null
   ]
  },
  {
   "q": "A charged particle in an electric field is subject to:",
   "options": [
    "A driving force qE opposed by a viscous resistance −kηv",
    "A driving force mg opposed by a resistance −qE",
    "A driving force qηv opposed by a resistance −kE",
    "A driving force 6πrηv opposed by a resistance −qE"
   ],
   "answer": 0,
   "why": "F = E·q drives the particle; the resistance R = −k·η·v is due to the viscosity of the medium, and the velocity quickly becomes constant.",
   "slides": [
    {
     "src": "files/slides/physics1-migration/16.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 16
    }
   ],
   "notes": [
    "",
    "The electric force is the driving force, and the resistance is viscous.",
    "The driving force is qE, and the resistance comes from the viscosity.",
    "The viscous drag opposes the electric force, not the reverse."
   ],
   "tags": [
    "electric field - forces on a particle"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    "electric-forces",
    "electric-forces",
    "electric-forces"
   ]
  },
  {
   "q": "A particle carries a charge of 2×10⁻⁹ C in a field of 5×10³ V/m. The driving force F = E·q is:",
   "options": [
    "2.5×10¹² N",
    "1×10⁻⁶ N",
    "1×10⁻⁵ N",
    "4×10⁻¹³ N"
   ],
   "answer": 2,
   "why": "F = E·q = 5×10³ × 2×10⁻⁹ = 1×10⁻⁵ N.",
   "slides": [
    {
     "src": "files/slides/physics1-migration/16.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 16
    }
   ],
   "notes": [
    "This divides the field by the charge.",
    "This slips a power of ten: 5×10³ × 2×10⁻⁹ = 1×10⁻⁵.",
    "",
    "This divides the charge by the field instead of multiplying."
   ],
   "tags": [
    "electric field - force calculation"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "electric-calc",
    "electric-calc",
    null,
    "electric-calc"
   ]
  },
  {
   "q": "The flux of particles crossing a surface S at velocity v with concentration C is Φ = C·S·v. With C = 20 mol/m³, S = 2×10⁻⁴ m² and v = 5×10⁻⁶ m/s, the flux is:",
   "options": [
    "2×10⁻⁷ mol/s",
    "2×10⁻⁸ mol/s",
    "8×10⁻⁹ mol/s",
    "2×10⁻⁹ mol/s"
   ],
   "answer": 1,
   "why": "Φ = C·S·v = 20 × 2×10⁻⁴ × 5×10⁻⁶ = 2×10⁻⁸ mol/s.",
   "slides": [
    {
     "src": "files/slides/physics1-migration/18.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 18
    }
   ],
   "notes": [
    "This slips a power of ten.",
    "",
    "This does not match the product C·S·v of the given values.",
    "This is ten times too small."
   ],
   "tags": [
    "particle flux - C S v"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "flux-calc",
    null,
    "flux-calc",
    "flux-calc"
   ]
  },
  {
   "q": "In an electric field, positive particles move and negative particles move:",
   "options": [
    "Along the field, and along the field",
    "Against the field, and against the field",
    "Against the field, and along the field",
    "Along the field, and against the field"
   ],
   "answer": 3,
   "why": "Positive particles: vi = ui·E and Φi = Ci·S·ui·E. Negative particles: vi = −ui·E and Φi = −Ci·S·ui·E.",
   "notes": [
    "Negative particles have a velocity vi = −ui·E, opposite to the positive ones.",
    "Positive particles have a velocity vi = +ui·E, along the field.",
    "The signs are reversed: vi = ui·E for positive and −ui·E for negative particles.",
    ""
   ],
   "tags": [
    "electric field - direction of migration"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "electric-direction",
    "electric-direction",
    "electric-direction",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-migration/19.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 19
    }
   ]
  },
  {
   "q": "Electrophoresis separates the macro-ions of a mixture, such as proteins, because they:",
   "options": [
    "Move at different velocities in the electric field",
    "Sediment at different rates under gravity",
    "Diffuse at different rates down a concentration gradient",
    "Move at the same velocity but start from different points"
   ],
   "answer": 0,
   "why": "In an electric field, macro-ions move at different velocities; when the field is stopped the distances travelled differ, which separates them.",
   "slides": [
    {
     "src": "files/slides/physics1-migration/20.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 20
    }
   ],
   "notes": [
    "",
    "Sedimentation is the effect of gravity; electrophoresis uses an electric field.",
    "Diffusion is an internal cause; electrophoresis applies an external field.",
    "They separate because their velocities differ."
   ],
   "tags": [
    "electrophoresis - principle"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    "electrophoresis",
    "electrophoresis",
    "electrophoresis"
   ]
  },
  {
   "q": "In Fick's law for solutes, Φi = −Di·S·dCi/dx, the minus sign means that the flow goes:",
   "options": [
    "From the larger to the smaller surface",
    "From the higher to the lower concentration",
    "From the lower to the higher concentration",
    "Against the diffusion coefficient"
   ],
   "answer": 1,
   "why": "Diffusion is migration from a compartment of high concentration or pressure to one of lower concentration or pressure.",
   "notes": [
    "The surface S is a constant factor, not a direction.",
    "",
    "The negative sign indicates that the flow goes down the gradient.",
    "The coefficient Di is positive; the sign relates to the gradient."
   ],
   "tags": [
    "Fick's law - sign"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "fick-sign",
    null,
    "fick-sign",
    "fick-sign"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-migration/23.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 23
    }
   ]
  },
  {
   "q": "The diffusion coefficient Di is expressed in:",
   "options": [
    "m²·s",
    "mol·m⁻²·s⁻¹",
    "m·s⁻¹",
    "m²·s⁻¹"
   ],
   "answer": 3,
   "why": "Di is in m²·s⁻¹; for dissolved O₂ in water Di is about 1×10⁻⁹ m²·s⁻¹.",
   "notes": [
    "The unit is per second, not multiplied by seconds.",
    "This is the unit of a flux density.",
    "This is the unit of velocity, not of a diffusion coefficient.",
    ""
   ],
   "tags": [
    "diffusion coefficient - unit"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "di-unit",
    "di-unit",
    "di-unit",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-migration/27.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 27
    }
   ]
  },
  {
   "q": "The diffusion coefficient of an ion depends on:",
   "options": [
    "The concentration gradient",
    "The surface S crossed by the flux",
    "The viscosity of the medium, hence the temperature",
    "The nature of the ion"
   ],
   "answers": [
    2,
    3
   ],
   "multi": true,
   "why": "Di depends on the nature of the ion and on the viscosity of the medium, and so on temperature.",
   "notes": [
    "The gradient is a separate factor in Fick's law.",
    "S is a separate factor of the flux.",
    "",
    ""
   ],
   "tags": [
    "diffusion coefficient - determinants"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "di-factors",
    "di-factors",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-migration/24.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 24
    }
   ]
  },
  {
   "q": "D = 1×10⁻⁹ m²/s, S = 1×10⁻⁴ m², and the concentration rises by 10 mol/m³ over 1×10⁻³ m. The magnitude of the flux Di·S·dC/dx is:",
   "options": [
    "1×10⁻⁶ mol/s",
    "1×10⁻¹³ mol/s",
    "1×10⁻⁹ mol/s",
    "1×10⁻¹² mol/s"
   ],
   "answer": 2,
   "why": "Gradient = 10/1×10⁻³ = 1×10⁴ mol/m⁴; Φ = 1×10⁻⁹ × 1×10⁻⁴ × 1×10⁴ = 1×10⁻⁹ mol/s.",
   "notes": [
    "This is 1000 times too large.",
    "This uses a gradient of 1 mol/m⁴ instead of 10 mol/m³ over 10⁻³ m, which is 10⁴ mol/m⁴.",
    "",
    "This uses a gradient 1000 times too small."
   ],
   "tags": [
    "Fick's law - calculation"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "fick-calc",
    "fick-calc",
    null,
    "fick-calc"
   ]
  },
  {
   "level": "application",
   "q": "The radius of a sedimenting sphere is doubled, with the densities and the viscosity unchanged. Its limit velocity is multiplied by:",
   "options": [
    "4",
    "8",
    "16",
    "2"
   ],
   "answer": 0,
   "why": "At the limit velocity 6πrηv = 4/3 π r³ g (ρS − ρ0), so v is proportional to r². Doubling r multiplies v by 2² = 4.",
   "notes": [
    "",
    "This treats v as proportional to r³, forgetting that the drag also grows with r.",
    "This uses r to the fourth power, which belongs to Poiseuille flow.",
    "This treats v as proportional to r; the driving force grows as r³ while the drag grows only as r."
   ],
   "miss": [
    null,
    "cubic in r",
    "fourth power",
    "linear in r"
   ],
   "tags": [
    "limit velocity",
    "sedimentation - radius"
   ],
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/physics1-migration/06.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 6
    }
   ]
  },
  {
   "level": "application",
   "q": "In Fick's law for solutes, the concentration difference between the two points stays the same and the distance dx between them is tripled. The magnitude of the flux becomes:",
   "options": [
    "Three times",
    "One ninth",
    "Nine times",
    "One third"
   ],
   "answer": 3,
   "why": "Φi = −Di·S·dCi/dx: the flux is inversely proportional to dx for a given concentration difference, so tripling dx divides it by 3.",
   "notes": [
    "This puts dx in the numerator, but the gradient dC/dx falls as dx grows.",
    "This squares dx; the law has dx to the first power.",
    "This squares the factor and also reverses the direction of the change.",
    ""
   ],
   "miss": [
    "inverse relation",
    "squared",
    "squared and inverted",
    null
   ],
   "tags": [
    "Fick - distance"
   ],
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/physics1-migration/24.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 24
    }
   ]
  },
  {
   "level": "application",
   "q": "In the same electrochemical potential gradient, an ion of negative valence and one of positive valence with equal mobilities have velocities that are:",
   "options": [
    "Opposite in sign and twice as large",
    "Equal in size and opposite in sign",
    "Zero for the negative ion",
    "Equal in size and in sign"
   ],
   "answer": 1,
   "why": "For a positive ion vi = −ui·d(V + µi/zi·q0)/dx and for a negative ion the sign is reversed, vi = +ui·d(V + µi/zi·q0)/dx: the same size, the opposite direction.",
   "notes": [
    "The size depends on the mobility, which is equal here; only the sign changes.",
    "",
    "A charged ion of either sign migrates in a gradient; only the direction differs.",
    "The sign of the valence reverses the direction of the movement."
   ],
   "miss": [
    "size doubled",
    null,
    "negative ion immobile",
    "same direction"
   ],
   "tags": [
    "electrochemical gradient",
    "ion velocity sign"
   ],
   "sec": "s4",
   "slides": [
    {
     "src": "files/slides/physics1-migration/05.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 5
    }
   ]
  },
  {
   "q": "The movement of an ion subject to a concentration gradient and an electric potential gradient follows the gradient of its:",
   "options": [
    "Electrochemical potential",
    "Gravitational potential",
    "Kinetic energy",
    "Osmotic pressure alone"
   ],
   "answer": 0,
   "why": "The ion feels a chemical potential gradient and an electric potential gradient together: an electrochemical potential gradient, with velocity set by the mobility ui.",
   "notes": [
    "",
    "Gravity is not the combination of the two gradients.",
    "Kinetic energy is not the potential driving ion movement.",
    "Pressure does not combine the chemical and electrical terms."
   ],
   "tags": [
    "ion migration - electrochemical gradient"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    null,
    "ecp-migration",
    "ecp-migration",
    "ecp-migration"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-migration/31.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 31
    }
   ]
  },
  {
   "q": "Which law does the arrow mark?",
   "target": "drag",
   "options": [
    "Electrophoresis",
    "Stokes' law",
    "Centrifugation",
    "Sedimentation"
   ],
   "answer": 1,
   "why": "The arrow points to: Stokes' law. Viscous drag opposes motion, proportional to viscosity and velocity; for a sphere R = −6πrηv; velocity quickly becomes constant.",
   "notes": [
    "Electrophoresis separates charged macro-ions by their different velocities in an electric field. The arrow marks another item.",
    "",
    "Centrifugation uses a rotation acceleration ω²R greater than g. The arrow marks another item.",
    "Sedimentation is the migration of particles under gravity, driven by the apparent weight. The arrow marks another item."
   ],
   "tags": [
    "Stokes' law"
   ],
   "level": "recall",
   "sec": "s1"
  },
  {
   "q": "The arrow identifies which migration?",
   "target": "sed",
   "options": [
    "Electrophoresis",
    "Sedimentation",
    "Stokes' law",
    "Diffusion"
   ],
   "answer": 1,
   "why": "The arrow points to: Sedimentation. Apparent weight (weight − Archimedes' thrust) drives particles down: red cells settle in anticoagulated blood (ESR).",
   "notes": [
    "Electrophoresis separates charged macro-ions by their different velocities in an electric field. The arrow marks another item.",
    "",
    "Stokes' law is the viscous drag proportional to viscosity and velocity, which opposes the movement. The arrow marks another item.",
    "Diffusion is the internal-cause migration down a concentration or partial pressure gradient. The arrow marks another item."
   ],
   "tags": [
    "sedimentation"
   ],
   "level": "recall",
   "sec": "s1"
  },
  {
   "q": "Name the process pointed out by the arrow.",
   "target": "cent",
   "options": [
    "Stokes' law",
    "Sedimentation",
    "Centrifugation",
    "Diffusion"
   ],
   "answer": 2,
   "why": "The arrow points to: Centrifugation. Rotation creates an acceleration ω²R much larger than g, separating cells, bacteria, macromolecules.",
   "notes": [
    "Stokes' law is the viscous drag proportional to viscosity and velocity, which opposes the movement. The arrow marks another item.",
    "Sedimentation is the migration of particles under gravity, driven by the apparent weight. The arrow marks another item.",
    "",
    "Diffusion is the internal-cause migration down a concentration or partial pressure gradient. The arrow marks another item."
   ],
   "tags": [
    "centrifugation"
   ],
   "level": "recall",
   "sec": "s2"
  },
  {
   "q": "Which technique does the arrow indicate?",
   "target": "el",
   "options": [
    "Sedimentation",
    "Stokes' law",
    "Centrifugation",
    "Electrophoresis"
   ],
   "answer": 3,
   "why": "The arrow points to: Electrophoresis. Charged macro-ions move at speeds set by charge, size and shape, separating proteins.",
   "notes": [
    "Sedimentation is the migration of particles under gravity, driven by the apparent weight. The arrow marks another item.",
    "Stokes' law is the viscous drag proportional to viscosity and velocity, which opposes the movement. The arrow marks another item.",
    "Centrifugation uses a rotation acceleration ω²R greater than g. The arrow marks another item.",
    ""
   ],
   "tags": [
    "electrophoresis"
   ],
   "level": "recall",
   "sec": "s2"
  },
  {
   "q": "What does the arrow label?",
   "target": "diff",
   "options": [
    "Diffusion",
    "Centrifugation",
    "Sedimentation",
    "Electrophoresis"
   ],
   "answer": 0,
   "why": "The arrow points to: Diffusion. Internal cause: particles move down their concentration gradient.",
   "notes": [
    "",
    "Centrifugation uses a rotation acceleration ω²R greater than g. The arrow marks another item.",
    "Sedimentation is the migration of particles under gravity, driven by the apparent weight. The arrow marks another item.",
    "Electrophoresis separates charged macro-ions by their different velocities in an electric field. The arrow marks another item."
   ],
   "tags": [
    "diffusion"
   ],
   "level": "recall",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/physics1-migration/03.webp",
     "lec": "Migration movements: sedimentation, centrifugation, electrophoresis",
     "n": 3
    }
   ]
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>Stokes' law</strong>: the drag is <strong>R = −kηv</strong>, and for a sphere <strong>R = −6πrηv</strong> — <strong>proportional to viscosity and velocity</strong>. It grows with velocity until it balances the driving force, after which <strong>the speed is constant</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The sedimentation driving force is the apparent weight</strong> — weight minus Archimedes' thrust: <strong>F = ⁴⁄₃πr³g(ρₛ − ρ₀)</strong>. Balancing it against the drag shows the limit velocity <strong>rises with r² and with the density difference, and falls with viscosity</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>The ESR</strong> is the <strong>height of plasma freed of red cells after one hour</strong>, with a two-hour control. <strong>Normally below 10 mm at the first hour</strong>, raised in infection and inflammation."
  },
  {
   "t": "note",
   "html": "<strong>Centrifugation replaces g with γ = ω²R</strong>, which can be far larger — 100 rad/s at 0.1 m already gives <strong>1000 m/s²</strong>, about 100 g."
  },
  {
   "t": "note",
   "html": "<strong>Fick's laws</strong>: <strong>Φ = −D·S·dC/dx</strong> for solutes and <strong>−D·S·dP/dx</strong> for gases — <strong>the minus sign because flow runs down the gradient</strong>. D depends on the particle and the viscosity, hence on temperature; its unit is <strong>m²·s⁻¹</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>CO₂ is about 20 times more soluble than O₂</strong>, so in a diffusion disorder <strong>the blood CO₂ is affected later than the oxygen</strong> — oxygen fails first."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Define migration movement.",
   "back": "Movement of some particles while others (the solvent) remain stationary."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Stokes' law?",
   "back": "Drag R = −kηv; for a sphere R = −6πrηv; velocity becomes constant when drag balances the driving force."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Driving force in sedimentation?",
   "back": "Apparent weight: V·g(ρ_s − ρ₀)."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "What is the ESR?",
   "back": "Height of red-cell-free plasma after 1 hour in anticoagulated blood; normal < 10 mm; raised in infection or inflammation."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Centrifugation principle?",
   "back": "Rotation gives γ = ω²R ≫ g to separate cells, bacteria, macromolecules."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Migration in an electric field?",
   "back": "F = qE; v = uE (u = mobility); flux Φ = C·S·v."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Principle of electrophoresis?",
   "back": "Macro-ions move at different speeds in a field and separate (e.g. serum proteins)."
  },
  {
   "id": "img-drag",
   "type": "image",
   "target": "drag",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Stokes' law. Viscous drag opposes motion, proportional to viscosity and velocity; for a sphere R = −6πrηv; velocity quickly becomes constant."
  },
  {
   "id": "img-sed",
   "type": "image",
   "target": "sed",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Sedimentation. Apparent weight (weight − Archimedes' thrust) drives particles down: red cells settle in anticoagulated blood (ESR)."
  },
  {
   "id": "img-cent",
   "type": "image",
   "target": "cent",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Centrifugation. Rotation creates an acceleration ω²R much larger than g, separating cells, bacteria, macromolecules."
  },
  {
   "id": "img-el",
   "type": "image",
   "target": "el",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Electrophoresis. Charged macro-ions move at speeds set by charge, size and shape, separating proteins."
  },
  {
   "id": "img-diff",
   "type": "image",
   "target": "diff",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Diffusion. Internal cause: particles move down their concentration gradient."
  }
 ],
 "deeper": [
  {
   "title": "Why the ESR rises in inflammation",
   "html": "<p>Inflammation raises plasma fibrinogen and globulins, which reduce the negative repulsion between red cells so they stack into rouleaux. A stack is a much bigger particle, and by Stokes' law larger particles settle faster, so the plasma column clears more quickly: a high ESR.</p><p class='src'>Source: the lecture's sedimentation and ESR slides, and the viscosity lecture.</p>"
  }
 ],
 "resources": [
  {
   "title": "Erythrocyte sedimentation rate (MedlinePlus)",
   "url": "https://medlineplus.gov/lab-tests/erythrocyte-sedimentation-rate-esr/",
   "kind": "Website",
   "why": "What the ESR test shows.",
   "note": ""
  },
  {
   "title": "Electrophoresis (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/biotech-dna-technology/dna-sequencing-pcr-electrophoresis/a/gel-electrophoresis",
   "kind": "Article",
   "why": "How electrophoresis separates molecules.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Erythrocyte sedimentation rate (MedlinePlus)",
   "url": "https://medlineplus.gov/lab-tests/erythrocyte-sedimentation-rate-esr/"
  },
  {
   "name": "Electrophoresis (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/biotech-dna-technology/dna-sequencing-pcr-electrophoresis/a/gel-electrophoresis"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 0.08,
  "target": 34,
  "styleNote": "Short stems with four options, single-answer and choose-all mixed. Wrong lines are near-true: a wrong exponent in Stokes' law, weight without Archimedes' thrust, a doubled or squared factor, positive and negative particles swapped, a sign or unit swapped, external and internal causes swapped. Calculations with clean powers of ten. No past papers exist for Physics."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["physics1-diffusion"] = {
 "id": "physics1-diffusion",
 "subject": "physics1",
 "group": "Free displacements of matter",
 "title": "Membranes and simple elementary phenomena",
 "sourceFile": "Simple elementary phenomena (Physics, Pr. Ghfir)",
 "sourceUrl": "https://drive.google.com/file/d/1fF8mcNATdyoQS1VLFqfTnZlug4HFUCL0/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Membranes: definition, constants and types",
   "html": "<p>A <strong>membrane</strong> is an interface separating two compartments. Each membrane is characterised by its thickness <strong>d</strong> and by the <strong>mobility uᵢ</strong> of the particles crossing it.</p>\n<table><thead><tr><th>Quantity</th><th>Formula</th><th>Behaviour</th></tr></thead><tbody>\n<tr><td>Diffusion coefficient</td><td>Dᵢ = R·T·uᵢ</td><td>Proportional to mobility at constant T</td></tr>\n<tr><td>Permeability</td><td>Pᵢ = Dᵢ/d</td><td>Falls when the membrane is thicker; unit m/s</td></tr></tbody></table>\n<p>Worked check: D = 2 × 10⁻⁹ m²/s and d = 10⁻⁸ m give P = 0.2 m/s.</p>\n<table><thead><tr><th>Membrane type</th><th>Lets through</th><th>Holds back</th></tr></thead><tbody>\n<tr><td>Hemipermeable (semipermeable)</td><td>Solvent only</td><td>Every dissolved substance</td></tr>\n<tr><td>Dialysis</td><td>Solvent, small molecules, small ions</td><td>Macromolecules</td></tr>\n<tr><td>Selective</td><td>Certain ions or molecules, each with its own mobility</td><td>The others</td></tr></tbody></table>\n<p><strong>Passive transfers</strong> (simple diffusion, facilitated diffusion, osmosis) need no energy and follow a gradient. <strong>Active transfers</strong> use proteins and energy such as ATP to move substances against their gradient.</p>"
  },
  {
   "id": "s1",
   "title": "Elementary passive phenomena",
   "html": "<table><thead><tr><th>Phenomenon</th><th>Driving force</th><th>Flux or key point</th></tr></thead><tbody>\n<tr><td>Simple diffusion</td><td>Concentration or partial pressure difference, from high to low</td><td>Fick's law</td></tr>\n<tr><td>Simple convection</td><td>Hydrostatic pressure difference; solvent and solutes move together from high to low pressure</td><td>Φ₁→₂ = K·S·(P₁ − P₂), K permeability coefficient, S membrane area</td></tr>\n<tr><td>Electrical migration</td><td>Electric potential difference</td><td>Cation Φ = −C·S·u·dV/dx; anion Φ = +C·S·u·dV/dx, so opposite charges move in opposite directions</td></tr>\n<tr><td>Electrochemical migration</td><td>Gradient of the electrochemical potential: electric plus chemical</td><td>Φ = ∓C·S·u·d(V + μ/zq₀)/dx, minus sign for cations</td></tr></tbody></table>\n<p>Worked check: K·S = 2, P₁ = 30 and P₂ = 10 mmHg give Φ = 2 × 20 = 40, from compartment 1 to 2.</p>\n<p>At equilibrium the electrochemical potential of the ion is the same on both sides: μ° + RT·ln C₁ + z·F·V₁ = μ° + RT·ln C₂ + z·F·V₂. Concentrations and electric potentials stay unequal; their effects cancel.</p>"
  },
  {
   "id": "s2",
   "title": "Membrane potentials",
   "html": "<p><strong>Equilibrium potential, one permeant ion.</strong> Two solutions of different H⁺ concentration lie either side of a thin membrane that passes only H⁺. If [H⁺]₁ > [H⁺]₂, H⁺ diffuses from 1 to 2 but its anions cannot follow: face 1 becomes negative and face 2 positive, an electrical double layer. The resulting potential balances the concentration gradient, so net flow stops while concentrations stay unequal. No ATP is involved.</p>\n<p><strong>Nernst equation</strong> (slide 18 convention): V₁ − V₂ = (R·T/z·F)·ln(C₂/C₁), with F = 96485 C/mol. It is proportional to absolute temperature and inversely proportional to the valence z, so a divalent ion has half the potential of a monovalent ion at the same concentration ratio. A sign check: the same potential written as V₂ − V₁ is (RT/zF)·ln(C₁/C₂). The slide gives C₂/C₁ for V₁ − V₂; other texts write C₁/C₂ for the opposite difference.</p>\n<p><strong>Donnan equilibrium.</strong> Compartment 1 holds non-diffusible macro-anions (Na-proteinates); both compartments hold diffusible Na⁺ and Cl⁻. At equilibrium the distribution is unequal: [Na⁺]₁ > [Na⁺]₂ and [Cl⁻]₁ < [Cl⁻]₂. Applying Nernst to each ion:</p>\n<table><thead><tr><th>Ion</th><th>V₁ − V₂</th></tr></thead><tbody>\n<tr><td>Na⁺, z = +1</td><td>(RT/F)·ln([Na⁺]₂/[Na⁺]₁)</td></tr>\n<tr><td>Cl⁻, z = −1</td><td>(RT/F)·ln([Cl⁻]₁/[Cl⁻]₂)</td></tr></tbody></table>\n<p>Equating them gives [Na⁺]₂/[Na⁺]₁ = [Cl⁻]₁/[Cl⁻]₂, so [Na⁺]₁·[Cl⁻]₁ = [Na⁺]₂·[Cl⁻]₂. Example: [Na⁺]₂ = [Cl⁻]₂ = 100 and [Na⁺]₁ = 125 mmol/L give [Cl⁻]₁ = 80 mmol/L. Since [Na⁺]₂ < [Na⁺]₁, V₁ − V₂ is negative: the macro-anion side is negative (the Donnan potential). The unequal diffusible ions also create a <strong>Donnan pressure</strong> that adds to the osmotic pressure of the macro-ions.</p>\n<p><strong>Diffusion potentials</strong> arise when ions of different mobility cross: NaCl at C₁ > C₂ with u(Cl⁻) > u(Na⁺). Both ions diffuse from 1 to 2, but compartment 1 loses more Cl⁻ than Na⁺ and turns positive, while 2 turns negative. This potential slows Cl⁻ and speeds Na⁺ so both move at the same velocity, keeping electroneutrality. It lasts while the concentration difference persists and disappears when C₁ = C₂.</p>\n<p><strong>Two cations</strong> (K⁺ and Na⁺, u(K⁺) > u(Na⁺)): the Goldman relation weights each concentration by its mobility, V₁ − V₂ = (RT/q₀)·ln[(u_K[K⁺]₂ + u_Na[Na⁺]₂)/(u_K[K⁺]₁ + u_Na[Na⁺]₁)]. After a long time both cations equalise and the potential is zero.</p>"
  }
 ],
 "exam": [
  "Membrane: thickness d, mobility u, D = RTu, permeability P = D/d.",
  "Semipermeable (solvent), dialysis (not macromolecules), selective.",
  "Passive: down gradients, no energy; active: ATP, against gradients.",
  "Diffusion: concentration or partial pressure gradient (Fick).",
  "Convection: Φ = K·S·(P₁ − P₂).",
  "Electrical migration: potential gradient; electrochemical: both.",
  "Equilibrium potential (Nernst): V₁ − V₂ = (RT/zF)·ln(C₂/C₁).",
  "Donnan: impermeant macro-ions unbalance small ions.",
  "Diffusion potential: ions with different mobilities."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Passive transmembrane phenomena",
   "caption": "Each driven by its own gradient. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs>",
   "parts": {
    "diff": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"20\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Simple diffusion:",
      "concentration gradient (Fick)"
     ],
     "lx": 105,
     "ly": 68
    },
    "conv": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"200\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Convection: pressure",
      "gradient Φ = K·S·(P₁−P₂)"
     ],
     "lx": 285,
     "ly": 68
    },
    "elec": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"380\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Electrical migration:",
      "potential gradient"
     ],
     "lx": 465,
     "ly": 68
    },
    "ecp": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"560\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Electrochemical",
      "potential gradient"
     ],
     "lx": 645,
     "ly": 68
    },
    "eq": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"160\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Equilibrium potential:",
      "Nernst (one permeant ion)"
     ],
     "lx": 260,
     "ly": 198
    },
    "don": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"420\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Donnan: impermeant",
      "macro-ions"
     ],
     "lx": 520,
     "ly": 198
    }
   },
   "arrows": {
    "diff": [
     {
      "t": [
       20,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "conv": [
     {
      "t": [
       200,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "elec": [
     {
      "t": [
       380,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "ecp": [
     {
      "t": [
       560,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "eq": [
     {
      "t": [
       160,
       178
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "don": [
     {
      "t": [
       420,
       178
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ]
   }
  }
 },
 "mcqs": [
  {
   "q": "Name the phenomenon at the arrow.",
   "target": "diff",
   "options": [
    "Electrical migration",
    "Simple convection",
    "Electrochemical migration",
    "Simple diffusion"
   ],
   "answer": 3,
   "why": "Simple diffusion is the movement of molecules or ions from high to low concentration or partial pressure, described by Fick's law.",
   "tags": [
    "simple diffusion - driving force"
   ],
   "level": "recall",
   "sec": "s1",
   "notes": [
    "Electrical migration is driven by a potential gradient, not a concentration gradient.",
    "Convection is driven by a hydrostatic pressure difference.",
    "Electrochemical migration needs both chemical and electrical gradients.",
    ""
   ],
   "miss": [
    "diffusion-vs-migration",
    "convection-vs-diffusion",
    "diffusion-vs-migration",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-diffusion/08.webp",
     "lec": "Membranes and simple elementary phenomena",
     "n": 8
    }
   ]
  },
  {
   "q": "Identify the box the arrow points to.",
   "target": "conv",
   "options": [
    "Simple diffusion",
    "Simple convection",
    "Electrochemical migration",
    "Equilibrium potential"
   ],
   "answer": 1,
   "why": "Simple convection moves solvent and solutes together under a hydrostatic pressure difference: Φ = K·S·(P1 − P2).",
   "tags": [
    "simple convection - formula"
   ],
   "level": "recall",
   "sec": "s1",
   "notes": [
    "Diffusion follows a concentration gradient, with no pressure term K·S·ΔP.",
    "",
    "This box is driven by a hydrostatic pressure difference, not by ion gradients.",
    "An equilibrium potential is an electrical result of one permeant ion, not a flux driven by pressure."
   ],
   "miss": [
    "convection-vs-diffusion",
    null,
    "diffusion-vs-migration",
    "potential-vs-flux"
   ],
   "followUps": {}
  },
  {
   "q": "What does the arrow indicate in the schematic?",
   "target": "elec",
   "options": [
    "Electrical migration",
    "Simple convection",
    "Equilibrium potential",
    "Electrochemical migration"
   ],
   "answer": 0,
   "why": "Electrical migration is the flux of charged particles under a potential difference: cations and anions move in opposite directions.",
   "tags": [
    "electrical migration - driving force"
   ],
   "level": "recall",
   "sec": "s1",
   "notes": [
    "",
    "Convection is pushed by hydrostatic pressure rather than by an electric field.",
    "An equilibrium potential is the result of charge separation, not a migration driven by an applied field.",
    "Electrochemical migration combines a concentration term with the electrical term."
   ],
   "miss": [
    null,
    "convection-vs-diffusion",
    "potential-vs-flux",
    "diffusion-vs-migration"
   ],
   "followUps": {}
  },
  {
   "q": "The arrow in the schematic points to which mechanism?",
   "target": "ecp",
   "options": [
    "Donnan equilibrium potential",
    "Equilibrium potential",
    "Electrochemical migration",
    "Electrical migration"
   ],
   "answer": 2,
   "why": "Electrochemical migration is the flux of ions under the gradient of their electrochemical potential: chemical plus electrical gradients.",
   "tags": [
    "electrochemical migration - definition"
   ],
   "level": "recall",
   "sec": "s1",
   "notes": [
    "A Donnan potential comes from impermeant macro-ions, not from a combined chemical and electrical flux.",
    "An equilibrium potential is a state where net flow has stopped, not a driven flux.",
    "",
    "Electrical migration has an electrical term only; this box has both chemical and electrical gradients."
   ],
   "miss": [
    "nernst-vs-donnan",
    "potential-vs-flux",
    null,
    "diffusion-vs-migration"
   ],
   "followUps": {}
  },
  {
   "q": "Which box does the arrow single out?",
   "target": "eq",
   "options": [
    "Electrical migration",
    "Donnan equilibrium",
    "Equilibrium potential",
    "Electrochemical migration"
   ],
   "answer": 2,
   "why": "When a membrane passes only one ion, charge separation builds an equilibrium potential given by the Nernst equation, and net flow stops.",
   "tags": [
    "equilibrium potential - one permeant ion"
   ],
   "level": "recall",
   "sec": "s2",
   "notes": [
    "Migration is a flux under an imposed field, while this box is the state when one ion has stopped flowing.",
    "Donnan equilibrium arises with impermeant macro-ions, not with a single permeant ion.",
    "",
    "Electrochemical migration is a net flux; at the equilibrium potential net flux is zero."
   ],
   "miss": [
    "potential-vs-flux",
    "nernst-vs-donnan",
    null,
    "potential-vs-flux"
   ],
   "followUps": {}
  },
  {
   "q": "Select the label that belongs to the arrow.",
   "target": "don",
   "options": [
    "Simple diffusion",
    "Electrical migration",
    "Electrochemical migration",
    "Donnan equilibrium"
   ],
   "answer": 3,
   "why": "With non-diffusible macro-ions on one side, small ions distribute unequally at equilibrium and a Donnan potential appears.",
   "tags": [
    "Donnan equilibrium - macro-ions"
   ],
   "level": "recall",
   "sec": "s2",
   "notes": [
    "Diffusion is a flux, not a membrane potential with impermeant macro-ions.",
    "Migration is a flux under a field, whereas this box has trapped macro-ions.",
    "This box is about an equilibrium distribution of small ions, not a driven flux.",
    ""
   ],
   "miss": [
    "diffusion-vs-migration",
    "diffusion-vs-migration",
    "potential-vs-flux",
    null
   ],
   "followUps": {}
  },
  {
   "q": "A membrane keeps the same diffusion coefficient D for an ion, but its thickness d is doubled. The permeability of the membrane for that ion:",
   "options": [
    "Is halved",
    "Is doubled",
    "Stays the same",
    "Is divided by four"
   ],
   "answer": 0,
   "why": "Permeability Pi = Di/d, so doubling d at constant D halves P.",
   "tags": [
    "permeability - P = D/d"
   ],
   "level": "application",
   "sec": "s0",
   "notes": [
    "",
    "Permeability P = D/d, so a thicker membrane lowers it.",
    "P depends on d through D/d; a change in d changes P.",
    "P is inversely proportional to d, not to d squared."
   ],
   "miss": [
    null,
    "permeability-formula",
    "permeability-formula",
    "permeability-formula"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-diffusion/04.webp",
     "lec": "Membranes and simple elementary phenomena",
     "n": 4
    }
   ]
  },
  {
   "q": "At constant temperature, the mobility of an ion in the membrane triples. Its diffusion coefficient D:",
   "options": [
    "Is multiplied by nine",
    "Is unchanged",
    "Falls to a third",
    "Is multiplied by three"
   ],
   "answer": 3,
   "why": "The diffusion coefficient Di = RT·ui is proportional to mobility at constant T.",
   "tags": [
    "diffusion coefficient - D = RTu"
   ],
   "level": "application",
   "sec": "s0",
   "notes": [
    "D is linear in u, not quadratic.",
    "D is directly set by the mobility u at a given T.",
    "D = RT·u is proportional to mobility, so it rises with u.",
    ""
   ],
   "miss": [
    "diffusion-coefficient",
    "diffusion-coefficient",
    "diffusion-coefficient",
    null
   ],
   "followUps": {}
  },
  {
   "q": "An ion has D = 2 × 10⁻⁹ m²/s in a membrane of thickness d = 10⁻⁸ m. Its permeability P = D/d is:",
   "options": [
    "5 m/s",
    "2 × 10⁻² m/s",
    "0.2 m/s",
    "2 × 10⁻¹⁷ m/s"
   ],
   "answer": 2,
   "why": "P = D/d = 2 × 10⁻⁹ / 10⁻⁸ = 0.2 m/s: units m²/s divided by m give m/s.",
   "tags": [
    "permeability - calculation"
   ],
   "level": "application",
   "sec": "s0",
   "notes": [
    "This is d/D inverted: 10⁻⁸ divided by 2 × 10⁻⁹ gives 5, not P.",
    "The powers of ten were mishandled: 10⁻⁹ over 10⁻⁸ is 10⁻¹.",
    "",
    "This multiplies D by d instead of dividing."
   ],
   "miss": [
    "permeability-formula",
    "calculation-error",
    null,
    "permeability-formula"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-diffusion/04.webp",
     "lec": "Membranes and simple elementary phenomena",
     "n": 4
    }
   ]
  },
  {
   "q": "A dialysis membrane lets which of the following cross? Choose all that apply.",
   "options": [
    "The solvent",
    "Macromolecules such as proteins",
    "Small molecules",
    "Small ions",
    "Suspended cells"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "A dialysis membrane is permeable to solvent, small molecules and small ions, and impermeable to macromolecules.",
   "tags": [
    "dialysis membrane - permeability"
   ],
   "level": "recall",
   "sec": "s0",
   "notes": [
    "",
    "Dialysis membranes retain macromolecules; that is their defining property.",
    "",
    "",
    "Beyond the slides: cells are far larger than macromolecules and are retained."
   ],
   "miss": [
    null,
    "membrane-types",
    null,
    null,
    "membrane-types"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-diffusion/05.webp",
     "lec": "Membranes and simple elementary phenomena",
     "n": 5
    }
   ]
  },
  {
   "q": "A membrane lets water through and holds back every dissolved substance, ions included. It is a:",
   "options": [
    "Semipermeable membrane",
    "Selective membrane for small ions",
    "Dialysis membrane",
    "Convection membrane"
   ],
   "answer": 0,
   "why": "A hemipermeable or semipermeable membrane is permeable to the solvent and impermeable to dissolved substances.",
   "tags": [
    "semipermeable membrane - definition"
   ],
   "level": "recall",
   "sec": "s0",
   "notes": [
    "",
    "A selective membrane passes certain ions or molecules at different mobilities, not only the solvent.",
    "A dialysis membrane also lets small molecules and ions through.",
    "There is no membrane type called this; convection is a pressure-driven phenomenon."
   ],
   "miss": [
    null,
    "membrane-types",
    "membrane-types",
    "membrane-types"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-diffusion/05.webp",
     "lec": "Membranes and simple elementary phenomena",
     "n": 5
    }
   ]
  },
  {
   "q": "Which of these transfers across a cell membrane are passive? Choose all that apply.",
   "options": [
    "Simple diffusion",
    "Facilitated diffusion",
    "A protein moving a solute uphill with ATP",
    "Osmosis"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "Passive transport needs no energy and follows a gradient: simple diffusion, facilitated diffusion and osmosis. Active transport uses protein pumps and ATP against the gradient.",
   "tags": [
    "passive vs active transport"
   ],
   "level": "recall",
   "sec": "s0",
   "notes": [
    "",
    "",
    "Moving a solute against its gradient with ATP is active transport.",
    ""
   ],
   "miss": [
    null,
    null,
    "passive-vs-active",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-diffusion/06.webp",
     "lec": "Membranes and simple elementary phenomena",
     "n": 6
    }
   ]
  },
  {
   "q": "Two compartments hold the same solution. With K·S = 2 in arbitrary units, the hydrostatic pressures are P1 = 30 mmHg and P2 = 10 mmHg. The convective flow from 1 to 2 is:",
   "options": [
    "40, from 2 to 1",
    "40, from 1 to 2",
    "20, from 1 to 2",
    "80, from 1 to 2"
   ],
   "answer": 1,
   "why": "Φ1→2 = K·S·(P1 − P2) = 2 × (30 − 10) = 40, positive, so from compartment 1 to 2.",
   "tags": [
    "convection - calculation"
   ],
   "level": "application",
   "sec": "s1",
   "notes": [
    "Flow runs from the higher pressure P1 to the lower pressure P2.",
    "",
    "This leaves out the factor K·S.",
    "This adds the pressures instead of subtracting them."
   ],
   "miss": [
    "flow-direction",
    null,
    "calculation-error",
    "convection-formula"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-diffusion/09.webp",
     "lec": "Membranes and simple elementary phenomena",
     "n": 9
    }
   ]
  },
  {
   "q": "In a constant electric field, a cation and an anion of the same compartment move:",
   "options": [
    "Only the cation moves, the anion stays",
    "In the same direction, the anion lagging behind",
    "Randomly, whatever the field",
    "In opposite directions, with flux signs opposed"
   ],
   "answer": 3,
   "why": "Electrical migration: cation flux is −C·S·u·dV/dx and anion flux is +C·S·u·dV/dx, so opposite charges travel opposite ways.",
   "tags": [
    "electrical migration - direction"
   ],
   "level": "understanding",
   "sec": "s1",
   "notes": [
    "Both charged species move in a field, but in opposite directions.",
    "The flux equations have opposite signs for cations and anions.",
    "Under a field the flux is directed: opposite for opposite charges.",
    ""
   ],
   "miss": [
    "migration-direction",
    "migration-direction",
    "migration-direction",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-diffusion/11.webp",
     "lec": "Membranes and simple elementary phenomena",
     "n": 11
    }
   ]
  },
  {
   "q": "An ion is at equilibrium across a membrane through which it passes freely. At this point, on both sides:",
   "options": [
    "Its mobility is zero",
    "The electric potential is equal",
    "Its electrochemical potential is equal",
    "Its concentration is the same in each compartment"
   ],
   "answer": 2,
   "why": "At equilibrium μ0 + RT ln C1 + z·F·V1 = μ0 + RT ln C2 + z·F·V2: the electrochemical potentials are equal, with unequal concentrations and potentials.",
   "tags": [
    "electrochemical equilibrium - condition"
   ],
   "level": "understanding",
   "sec": "s1",
   "notes": [
    "Mobility is a property of the membrane, not what stops the net flux.",
    "The equilibrium potential is non-zero; that is what balances the concentration gradient.",
    "",
    "With a potential present, concentrations differ at equilibrium."
   ],
   "miss": [
    "equilibrium-condition",
    "equilibrium-condition",
    null,
    "equilibrium-condition"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-diffusion/17.webp",
     "lec": "Membranes and simple elementary phenomena",
     "n": 17
    }
   ]
  },
  {
   "q": "A membrane passes only H⁺, and [H⁺]1 > [H⁺]2. Once a few H⁺ ions have crossed, which face of the membrane carries an excess of negative charge?",
   "options": [
    "Face 1, which has lost H⁺ while its anions stay",
    "Both faces become equally negative",
    "Face 2, which has just received all of the extra H⁺ ions",
    "Neither, because H⁺ is neutralised on crossing"
   ],
   "answer": 0,
   "why": "H⁺ diffuses from 1 to 2 but its anions cannot cross, so face 1 becomes negative and face 2 positive: an electrical double layer.",
   "tags": [
    "equilibrium potential - charge separation"
   ],
   "level": "understanding",
   "sec": "s2",
   "notes": [
    "",
    "Opposite charges accumulate on the two faces, forming a double layer.",
    "Face 2 gains H⁺ so it becomes positive.",
    "Ions keep their charge on crossing; the separation creates the potential."
   ],
   "miss": [
    null,
    "charge-separation",
    "charge-separation",
    "charge-separation"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-diffusion/15.webp",
     "lec": "Membranes and simple elementary phenomena",
     "n": 15
    }
   ]
  },
  {
   "q": "In the one-permeant-ion membrane, why does net H⁺ flow stop?",
   "options": [
    "The concentrations on the two sides have finally become equal",
    "The cell has run out of ATP",
    "The membrane becomes impermeable to H⁺",
    "The electric potential balances the concentration gradient"
   ],
   "answer": 3,
   "why": "The charge separation creates a potential difference whose electrical force balances the chemical gradient, so the net flux is zero while concentrations stay unequal.",
   "tags": [
    "equilibrium potential - why flow stops"
   ],
   "level": "understanding",
   "sec": "s2",
   "notes": [
    "At equilibrium the concentrations remain unequal; only the net flux is zero.",
    "Passive diffusion uses no ATP.",
    "Permeability is unchanged; the new electric force opposes diffusion.",
    ""
   ],
   "miss": [
    "equilibrium-condition",
    "passive-vs-active",
    "equilibrium-condition",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-diffusion/12.webp",
     "lec": "Membranes and simple elementary phenomena",
     "n": 12
    }
   ]
  },
  {
   "q": "The same concentration ratio is set across a membrane for a monovalent cation and a divalent cation. Compared with the monovalent ion, the equilibrium potential of the divalent ion is:",
   "options": [
    "The same",
    "Half as large",
    "Four times as large",
    "Twice as large"
   ],
   "answer": 1,
   "why": "Nernst: V1 − V2 = (RT/zF)·ln(C2/C1), so doubling z halves the potential at the same concentration ratio.",
   "tags": [
    "Nernst - valence dependence"
   ],
   "level": "application",
   "sec": "s2",
   "notes": [
    "The Nernst potential depends on z through RT/zF.",
    "",
    "The dependence on z is inverse and linear.",
    "The valence z is in the denominator of RT/zF."
   ],
   "miss": [
    "nernst-formula",
    null,
    "nernst-formula",
    "nernst-formula"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-diffusion/26.webp",
     "lec": "Membranes and simple elementary phenomena",
     "n": 26
    }
   ]
  },
  {
   "q": "The concentrations on both sides are unchanged and the temperature rises from 280 K to 310 K. The Nernst equilibrium potential of an ion:",
   "options": [
    "Is independent of T",
    "Falls as T rises",
    "Rises in proportion to T",
    "Rises in proportion to the square of T"
   ],
   "answer": 2,
   "why": "V1 − V2 = (RT/zF)·ln(C2/C1) is proportional to absolute temperature at a fixed concentration ratio.",
   "tags": [
    "Nernst - temperature"
   ],
   "level": "application",
   "sec": "s2",
   "notes": [
    "T appears in RT/zF, so the potential depends on it.",
    "The prefactor RT/zF increases with T.",
    "",
    "The potential is linear in T, not quadratic."
   ],
   "miss": [
    "nernst-formula",
    "nernst-formula",
    null,
    "nernst-formula"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-diffusion/17.webp",
     "lec": "Membranes and simple elementary phenomena",
     "n": 17
    }
   ]
  },
  {
   "q": "Compartment 1 holds non-diffusible protein anions and NaCl; compartment 2 holds NaCl only. At Donnan equilibrium:",
   "options": [
    "[Na⁺]1 is higher and [Cl⁻]1 is lower than in 2",
    "Both ions are more concentrated in 1",
    "[Na⁺]1 is lower and [Cl⁻]1 is higher than in 2",
    "Both ions are equal on the two sides"
   ],
   "answer": 0,
   "why": "Non-diffusible macro-anions in 1 leave Na⁺ in excess and Cl⁻ in deficit there: [Na⁺]1 > [Na⁺]2 and [Cl⁻]1 < [Cl⁻]2.",
   "tags": [
    "Donnan equilibrium - ion distribution"
   ],
   "level": "understanding",
   "sec": "s2",
   "notes": [
    "",
    "Cl⁻ is pushed out of compartment 1, not drawn in.",
    "The trapped anions attract Na⁺ and repel Cl⁻, the reverse of this.",
    "Equal distribution is lost when macro-ions cannot cross."
   ],
   "miss": [
    null,
    "donnan-distribution",
    "donnan-distribution",
    "donnan-distribution"
   ],
   "followUps": {}
  },
  {
   "q": "At Donnan equilibrium, compartment 2 has [Na⁺] = [Cl⁻] = 100 mmol/L and compartment 1 has [Na⁺] = 125 mmol/L. Then [Cl⁻] in compartment 1 is:",
   "options": [
    "156 mmol/L",
    "75 mmol/L",
    "100 mmol/L",
    "80 mmol/L"
   ],
   "answer": 3,
   "why": "From the Nernst relations of both ions, [Na⁺]2/[Na⁺]1 = [Cl⁻]1/[Cl⁻]2, so [Cl⁻]1 = 100 × 100/125 = 80 mmol/L; the product [Na⁺][Cl⁻] is equal on both sides.",
   "tags": [
    "Donnan relation - calculation"
   ],
   "level": "application",
   "sec": "s2",
   "notes": [
    "This multiplies in the wrong direction, giving Cl⁻ higher in the compartment with macro-anions.",
    "This subtracts 125 from the total of 200 rather than using the ratio.",
    "Cl⁻ is not equal on the two sides; it is displaced by the macro-ions.",
    ""
   ],
   "miss": [
    "donnan-distribution",
    "calculation-error",
    "donnan-distribution",
    null
   ],
   "followUps": {}
  },
  {
   "q": "At Donnan equilibrium, relative to the compartment that has only diffusible ions, the compartment containing the protein anions is electrically:",
   "options": [
    "Positive",
    "Negative",
    "Neutral with no potential difference",
    "Positive for Na⁺ only"
   ],
   "answer": 1,
   "why": "With [Na⁺]1 > [Na⁺]2, V1 − V2 = (RT/F)·ln([Na⁺]2/[Na⁺]1) is negative: the compartment holding the macro-anions is negative. This is the Donnan potential.",
   "tags": [
    "Donnan potential - sign"
   ],
   "level": "understanding",
   "sec": "s2",
   "notes": [
    "Since [Na⁺]2 is below [Na⁺]1, V1 − V2 = (RT/F)·ln([Na⁺]2/[Na⁺]1) is negative, so the macro-anion side is negative.",
    "",
    "A Donnan potential exists between the compartments.",
    "The potential difference applies to the compartment as a whole."
   ],
   "miss": [
    "donnan-distribution",
    null,
    "donnan-distribution",
    "donnan-distribution"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-diffusion/15.webp",
     "lec": "Membranes and simple elementary phenomena",
     "n": 15
    }
   ]
  },
  {
   "q": "The diffusible ions in a Donnan equilibrium contribute a Donnan pressure that is:",
   "options": [
    "Added to the macro-ion osmotic pressure",
    "A replacement for the macro-ion osmotic pressure",
    "Equal to zero because small ions can cross",
    "Subtracted from the osmotic pressure of the macro-ions"
   ],
   "answer": 0,
   "why": "The unequal distribution of diffusible ions produces the Donnan pressure, which adds to the osmotic pressure due to the macro-ions.",
   "tags": [
    "Donnan pressure"
   ],
   "level": "understanding",
   "sec": "s2",
   "notes": [
    "",
    "The two pressures add; one does not replace the other.",
    "Small ions are unevenly distributed, which gives the extra pressure.",
    "Donnan pressure raises, not lowers, the measured osmotic pressure."
   ],
   "miss": [
    null,
    "donnan-pressure",
    "donnan-pressure",
    "donnan-pressure"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-diffusion/20.webp",
     "lec": "Membranes and simple elementary phenomena",
     "n": 20
    }
   ]
  },
  {
   "q": "NaCl solutions at C1 > C2 are separated by a membrane, and Cl⁻ is more mobile than Na⁺. Early on, which compartment becomes positive?",
   "options": [
    "Neither, because NaCl is neutral overall",
    "Compartment 2, which receives the faster Cl⁻ ions first",
    "Compartment 1, which loses Cl⁻ faster than Na⁺",
    "Both, since each loses ions"
   ],
   "answer": 2,
   "why": "Both ions diffuse from 1 to 2, but Cl⁻ is faster, so 1 loses more Cl⁻ than Na⁺ and turns positive while 2 turns negative: a diffusion potential.",
   "tags": [
    "diffusion potential - NaCl"
   ],
   "level": "understanding",
   "sec": "s2",
   "notes": [
    "The faster Cl⁻ separates charge before the Na⁺ catches up.",
    "Compartment 2 gains more Cl⁻ than Na⁺, so it becomes negative.",
    "",
    "Opposite charges collect on opposite sides."
   ],
   "miss": [
    "diffusion-potential",
    "diffusion-potential",
    null,
    "diffusion-potential"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-diffusion/25.webp",
     "lec": "Membranes and simple elementary phenomena",
     "n": 25
    }
   ]
  },
  {
   "q": "In a diffusion potential across NaCl solutions with a faster anion, the electric potential that appears:",
   "options": [
    "Speeds both ions equally",
    "Speeds Cl⁻ and slows Na⁺ so that the faster ion runs even further ahead",
    "Stops both ions at once",
    "Slows Cl⁻ and speeds Na⁺ until both move at the same velocity"
   ],
   "answer": 3,
   "why": "The potential retards the fast ion and accelerates the slow one so both travel together, preserving electroneutrality.",
   "tags": [
    "diffusion potential - effect on velocities"
   ],
   "level": "understanding",
   "sec": "s2",
   "notes": [
    "Equal speed-up would keep the charge imbalance, but electroneutrality needs equal velocities.",
    "The field acts to pull the fast ion back and push the slow ion on.",
    "The potential evens out the speeds, so flux continues while concentrations differ.",
    ""
   ],
   "miss": [
    "diffusion-potential",
    "diffusion-potential",
    "diffusion-potential",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-diffusion/26.webp",
     "lec": "Membranes and simple elementary phenomena",
     "n": 26
    }
   ]
  },
  {
   "q": "In the Goldman relation, the concentration of each permeant cation is weighted by its:",
   "options": [
    "Hydrostatic gradient",
    "Mobility in the membrane",
    "Contribution to osmotic pressure",
    "Relative atomic mass"
   ],
   "answer": 1,
   "why": "The Goldman relation weights each cation by its membrane mobility: (uK[K⁺] + uNa[Na⁺]) on the two sides, inside a logarithm.",
   "tags": [
    "Goldman relation - mobility"
   ],
   "level": "recall",
   "sec": "s2",
   "notes": [
    "Goldman concerns diffusion with unequal mobilities, with no pressure term.",
    "",
    "The weighting is mechanical mobility, not osmotic pressure.",
    "Mass does not appear in the Goldman expression."
   ],
   "miss": [
    "goldman-formula",
    null,
    "goldman-formula",
    "goldman-formula"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-diffusion/27.webp",
     "lec": "Membranes and simple elementary phenomena",
     "n": 27
    }
   ]
  },
  {
   "q": "Two solutions each contain K⁺ and Na⁺ with uK > uNa. After a long time the diffusion potential between them is:",
   "options": [
    "Zero, because both cations have equalised",
    "Maximal, because K⁺ is faster than Na⁺ in the membrane",
    "Equal to the Nernst potential of K⁺",
    "Fixed at its early value"
   ],
   "answer": 0,
   "why": "Once [Na⁺]1 = [Na⁺]2 and [K⁺]1 = [K⁺]2, nothing drives a flux and the diffusion potential is cancelled.",
   "tags": [
    "diffusion potential - Goldman end state"
   ],
   "level": "understanding",
   "sec": "s2",
   "notes": [
    "",
    "It disappears once the concentrations equalise.",
    "A Nernst potential needs a membrane permeable to one ion only.",
    "The potential decays as the concentration difference vanishes."
   ],
   "miss": [
    null,
    "diffusion-potential",
    "nernst-vs-diffusion",
    "diffusion-potential"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-diffusion/29.webp",
     "lec": "Membranes and simple elementary phenomena",
     "n": 29
    }
   ]
  },
  {
   "q": "In a model cell membrane permeable only to K+, the inside holds 140 mmol/L. As in a patient with kidney failure, the outside rises from 4 to 8 mmol/L. At 37 °C, RT/F is 26.7 mV. What happens to the equilibrium potential?",
   "options": [
    "The inside stays negative and the potential halves, from 95 to about 47 mV",
    "The inside stays negative and the potential grows, from 95 to about 114 mV or so",
    "The inside turns positive, since the outside concentration has doubled",
    "The inside stays negative and the potential shrinks, from 95 to about 76 mV"
   ],
   "answer": 3,
   "why": "The size is 26.7 x ln of the inside over outside ratio. At 4 mmol/L, ln 35 gives about 95 mV; at 8 mmol/L, ln 17.5 gives about 76 mV. K+ still tends to leave, so the inside remains negative, but a smaller gradient needs a smaller potential to balance it.",
   "notes": [
    "The potential follows the logarithm of the ratio, so halving the ratio does not halve it.",
    "A smaller concentration ratio can only reduce the potential.",
    "The sign flips only if the outside concentration exceeded the inside one.",
    ""
   ],
   "miss": [
    "linear-in-concentration",
    "direction-reversed",
    "sign-flips-on-any-change",
    null
   ],
   "tags": [
    "clinical-case",
    "Nernst potential - raised plasma potassium"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "0": [
     {
      "q": "Why does a net flow of the only permeant ion stop although concentrations stay unequal?",
      "options": [
       "The pores close once a few ions have crossed",
       "The electric potential built up balances the concentration gradient",
       "The anions follow and cancel the charge",
       "ATP-driven pumps send back every single ion as soon as it has crossed"
      ],
      "answer": 1,
      "why": "At equilibrium the electrochemical potential is the same on both sides.",
      "notes": [
       "No closing is needed to reach equilibrium.",
       "",
       "The anions cannot cross, which is why a potential appears.",
       "This equilibrium is passive and uses no ATP."
      ],
      "tags": [
       "Electrochemical equilibrium"
      ],
      "level": "understanding"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/physics1-diffusion/15.webp",
     "lec": "Membranes and simple elementary phenomena",
     "n": 15
    }
   ]
  },
  {
   "q": "To model plasma, a sac holding sodium proteinate and NaCl is placed in a large NaCl bath. The membrane stops only the protein. At equilibrium the bath has Na+ and Cl- at 144 mmol/L each, and Na+ inside is 180 mmol/L. Which statements are correct?",
   "options": [
    "The uneven spread of small ions adds to the osmotic pressure of the protein",
    "Cl- inside the sac is 144 mmol/L, since Cl- crosses freely",
    "Cl- inside the sac is about 115 mmol/L",
    "Na+ will keep leaving until it reaches 144 mmol/L inside",
    "Counted together, Na+ and Cl- are more concentrated inside than outside"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "The products of the diffusible ions are equal on both sides: 180 x Cl inside = 144 x 144, so Cl inside is 115 mmol/L. The sac then holds 295 mmol/L of diffusible ions against 288 outside. That surplus is the Donnan pressure, added to the pressure of the protein itself.",
   "notes": [
    "",
    "A diffusible ion need not be equal on both sides when a non-diffusible ion is held on one.",
    "",
    "180 inside is already the equilibrium value, kept by the Donnan potential.",
    ""
   ],
   "miss": [
    null,
    "diffusible-means-equal",
    null,
    "equalisation-expected",
    null
   ],
   "tags": [
    "clinical-case",
    "Donnan equilibrium - protein compartment"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "1": [
     {
      "q": "Which equality holds at Donnan equilibrium with Na+ and Cl-?",
      "options": [
       "Na+ is the same on both sides",
       "The sum of the Na+ and Cl- concentrations is the same on both sides",
       "The product of Na+ and Cl- is the same on both sides",
       "Cl- is the same on both sides"
      ],
      "answer": 2,
      "why": "Each ion has the same membrane potential at equilibrium, which gives equal products.",
      "notes": [
       "Na+ is higher on the protein side.",
       "The sum is higher on the protein side.",
       "",
       "Cl- is lower on the protein side."
      ],
      "tags": [
       "Donnan relation"
      ],
      "level": "recall"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/physics1-diffusion/20.webp",
     "lec": "Membranes and simple elementary phenomena",
     "n": 20
    }
   ]
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>The two membrane constants</strong>: <strong>Dᵢ = RT·uᵢ</strong>, proportional to mobility, and <strong>permeability Pᵢ = Dᵢ/d</strong>, which <strong>falls as the membrane thickens</strong>, in m/s."
  },
  {
   "t": "note",
   "html": "<strong>The three membrane types, by what they let through</strong>: <strong>hemipermeable (semipermeable)</strong> — <strong>solvent only</strong> · <strong>dialysis</strong> — solvent, <strong>small molecules and ions</strong>, holding back macromolecules · <strong>selective</strong> — certain ions or molecules, each with its own mobility."
  },
  {
   "t": "note",
   "html": "<strong>The passive phenomena, by their driving force</strong>: <strong>simple diffusion</strong> — a <strong>concentration</strong> difference · <strong>simple convection</strong> — a <strong>hydrostatic pressure</strong> difference, solvent and solutes moving <strong>together</strong> · <strong>electrical migration</strong> — a <strong>potential</strong> difference · <strong>electrochemical migration</strong> — both at once."
  },
  {
   "t": "note",
   "html": "<strong>The equilibrium potential, and what it does not need</strong>: when only H⁺ can cross, it diffuses, <strong>its anions cannot follow</strong>, and an <strong>electrical double layer</strong> builds until the potential balances the gradient. <strong>Net flow stops while the concentrations stay unequal, and no ATP is involved</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Nernst</strong>: <strong>V₁ − V₂ = (RT/zF)·ln(C₂/C₁)</strong>, with <strong>F = 96,485 C/mol</strong>. It is <strong>proportional to absolute temperature and inversely proportional to the valence</strong>, so <strong>a divalent ion gives half the potential of a monovalent one at the same ratio</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Donnan equilibrium</strong>: with non-diffusible macro-anions in compartment 1, the diffusible ions distribute <strong>unequally</strong> — <strong>[Na⁺]₁ > [Na⁺]₂ but [Cl⁻]₁ < [Cl⁻]₂</strong> — and the products are equal: <strong>[Na⁺]₁[Cl⁻]₁ = [Na⁺]₂[Cl⁻]₂</strong>. The extra particles give a <strong>Donnan pressure on top of the macro-ions' own osmotic pressure</strong>."
  },
  {
   "t": "note",
   "html": "<strong>A diffusion potential needs unequal mobilities</strong>: when <strong>Cl⁻ moves faster than Na⁺</strong>, compartment 1 loses more Cl⁻ and <strong>turns positive</strong>; the potential then <strong>slows the fast ion and speeds the slow one</strong> so electroneutrality holds. It <strong>disappears once the concentrations equalise</strong>."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Membrane characteristics?",
   "back": "Thickness d, particle mobility u, diffusion coefficient D = RTu, permeability P = D/d."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Types of membranes?",
   "back": "Semipermeable (solvent only), dialysis (not macromolecules), selective (some ions/molecules)."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Passive vs active transport?",
   "back": "Passive: no energy, down a gradient (diffusion, facilitated diffusion, osmosis). Active: ATP, against a gradient."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Four elementary passive phenomena?",
   "back": "Simple diffusion (concentration), convection (pressure), electrical migration (potential), electrochemical migration."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Equilibrium (Nernst) potential?",
   "back": "One permeant ion diffuses, charge separates until the potential balances the gradient: V₁ − V₂ = (RT/zF)·ln(C₂/C₁)."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Donnan equilibrium vs diffusion potential?",
   "back": "Donnan: impermeant macro-ions cause unequal small-ion distribution. Diffusion potential: ions crossing at different speeds."
  },
  {
   "id": "x-nernst",
   "type": "cloze",
   "k": 1,
   "front": "Nernst, one permeant ion: V₁ − V₂ = (RT/zF)·ln({{c1::C₂/C₁}})",
   "extra": [
    [
     "Opposite difference",
     "V₂ − V₁ = (RT/zF)·ln(C₁/C₂): flip the difference, ==flip the ratio=="
    ],
    [
     "Sign check",
     "cation with C₁ > C₂: ln(C₂/C₁) < 0, so side 1 ends up negative"
    ]
   ],
   "img": "files/slides/physics1-diffusion/18.webp"
  },
  {
   "id": "img-conv",
   "type": "image",
   "target": "conv",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Simple convection. Solvent and solutes pushed together by a hydrostatic pressure difference."
  },
  {
   "id": "img-elec",
   "type": "image",
   "target": "elec",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Electrical migration. Ions move under an electric potential difference; cations and anions in opposite directions."
  },
  {
   "id": "img-ecp",
   "type": "image",
   "target": "ecp",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Electrochemical migration. Ions respond to combined chemical and electrical gradients."
  },
  {
   "id": "img-eq",
   "type": "image",
   "target": "eq",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Equilibrium potential. When only one ion can cross, charge separation builds a potential that stops net flow: E = (RT/zF) ln(C₁/C₂)."
  },
  {
   "id": "img-don",
   "type": "image",
   "target": "don",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Donnan equilibrium. Non-diffusible macro-ions (proteins) cause an unequal distribution of small ions and a membrane potential."
  }
 ],
 "deeper": [
  {
   "title": "Why a membrane can have a voltage without any pump",
   "html": "<p>If only K⁺ can cross, K⁺ leaks out down its gradient but its negative partners stay behind. Very few ions need to move before the inside becomes negative enough to pull K⁺ back as hard as the gradient pushes it out. That balance point is the Nernst potential, and it is the basis of the resting membrane potential of nerve and muscle cells.</p><p class='src'>Source: the lecture's equilibrium potential slides.</p>"
  }
 ],
 "resources": [
  {
   "title": "Membrane potential (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/human-biology/neuron-nervous-system/a/the-membrane-potential",
   "kind": "Article",
   "why": "Equilibrium potentials and the Nernst equation.",
   "note": ""
  },
  {
   "title": "Diffusion and osmosis (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/membranes-and-transport/diffusion-and-osmosis",
   "kind": "Website",
   "why": "Passive transport basics.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Membrane potential (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/human-biology/neuron-nervous-system/a/the-membrane-potential"
  },
  {
   "name": "Diffusion and osmosis (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/membranes-and-transport/diffusion-and-osmosis"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": "low",
  "target": 26,
  "styleNote": "Original questions from the lecture slides only: short stems, 4 options, some choose-all; wrong options swap a driving force (concentration, pressure, potential), a membrane type or the sign of a potential. Calculations: permeability P = D/d, convective flow K·S·ΔP and a Donnan concentration."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["physics1-osmosis"] = {
 "id": "physics1-osmosis",
 "subject": "physics1",
 "group": "Membranes and major functions",
 "title": "Osmotic phenomena and oncotic pressure",
 "sourceFile": "Osmotic phenomena (Physics, Pr. Ghfir)",
 "sourceUrl": "https://drive.google.com/file/d/1DBfh7N35qLQ_BHxHAfyy1iNn3b6SDAkq/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Osmosis",
   "html": "<p><strong>Osmosis</strong> is the movement of solvent (water) through a <strong>semipermeable membrane</strong> from the compartment of lower solute concentration to the compartment of higher solute concentration. Example: compartment 1 holds a solution of osmolarity C and compartment 2 pure water; water migrates toward compartment 1.</p>\n<ul><li>The flow follows the <strong>chemical potential gradient of the solvent</strong>, which is higher in the dilute or pure-water compartment.</li><li>It tends to equalise the concentrations on the two sides; only the solvent crosses, never the solute.</li></ul>"
  },
  {
   "id": "s1",
   "title": "Osmotic pressure",
   "html": "<p><strong>Osmotic pressure ω</strong> is the <strong>minimum pressure</strong> that must be applied to prevent solvent passing from the less concentrated solution (2) to the more concentrated one (1) through a semipermeable membrane.</p>\n<table><thead><tr><th>Solution</th><th>Osmotic pressure</th><th>Remark</th></tr></thead><tbody>\n<tr><td>Dilute, small particles</td><td>Van't Hoff: ω = R·T·C</td><td>C = osmolarity of <strong>non-diffusible</strong> particles; T in kelvin; R = 8.31 J/mol/K; linear in C; same value everywhere; measured with a membrane osmometer</td></tr>\n<tr><td>Neutral macromolecules</td><td>ω = aC + bC² (+ dC³), so ω = RTC + RTv·C²</td><td>C² term from the <strong>excluded volume v</strong>; measured ω slightly above Van't Hoff</td></tr>\n<tr><td>Macro-ions, e.g. Na-proteinates with diffusible Na⁺ and Cl⁻</td><td>Macro-ion pressure plus <strong>Donnan pressure</strong></td><td>Unequal diffusible ions: [Cl⁻]₁ &lt; [Cl⁻]₂ and [Na⁺]₁ &gt; [Na⁺]₂; a Donnan potential cancels the diffusive flow; ω slightly above that of neutral macromolecules</td></tr></tbody></table>\n<p>Worked check: C = 300 mol/m³, T = 310 K gives ω = 8.31 × 310 × 300 ≈ 7.7 × 10⁵ Pa. Doubling C or T doubles ω. Only non-diffusible particles count: with 0.1 mol/L impermeant and 0.2 mol/L freely crossing solute, C = 100 mmol/L.</p>"
  },
  {
   "id": "s2",
   "title": "Oncotic pressure",
   "html": "<p>The <strong>oncotic (Starling) pressure</strong> is the osmotic pressure due to macromolecules such as proteins in a biological fluid. It depends on the <strong>number</strong> of particles and on their <strong>size and shape</strong>.</p>\n<ul><li><strong>Plasma oncotic pressure ≈ 28 mmHg at 37 °C</strong>, about 3.7 kPa. The slide gives 3.2 kPa, but 28 mmHg × 0.1333 kPa/mmHg ≈ 3.7 kPa.</li><li>Mainly due to proteins: about 85% albumin, plus globulins.</li><li>Its role is to keep blood volume constant: it pulls water into the capillaries, balancing the hydrostatic pressure that pushes water out.</li></ul>"
  },
  {
   "id": "s3",
   "title": "Osmotic work and red cell resistance",
   "html": "<p><strong>Osmotic work</strong> is the energy associated with moving solvent across a semipermeable membrane: <strong>ΔE = n·R·T·ln(C₂/C₁)</strong>.</p>\n<table><thead><tr><th>Case</th><th>ΔE</th><th>Meaning</th></tr></thead><tbody>\n<tr><td>C₂ &lt; C₁, dilution</td><td>Negative</td><td>Solution loses energy; spontaneous, passive</td></tr>\n<tr><td>C₂ &gt; C₁, concentration</td><td>Positive</td><td>Needs energy; not spontaneous, active</td></tr></tbody></table>\n<p>Kidney example: plasma C₁ = 300 mmol/L, urine C₂ = 600 mmol/L, n = 0.600 mol, T = 310 K: ΔE = 0.600 × 8.31 × 310 × ln 2 ≈ 1071 J, positive, so an active concentration.</p>\n<p><strong>Red blood cells in NaCl solutions</strong> (the membrane passes water, not NaCl):</p>\n<table><thead><tr><th>Osmolarity of solution</th><th>Name</th><th>Effect on cells</th></tr></thead><tbody>\n<tr><td>310 mmol/L</td><td>Isotonic</td><td>Shape unchanged, no net flow</td></tr>\n<tr><td>Above 310</td><td>Hypertonic</td><td>Water leaves; cells shrink (plasmolysis)</td></tr>\n<tr><td>Below 310</td><td>Hypotonic</td><td>Water enters; cells swell (turgor)</td></tr>\n<tr><td>Below 160</td><td>Hypotonic shock</td><td>Membrane bursts and releases haemoglobin: haemolysis</td></tr></tbody></table>"
  },
  {
   "id": "s4",
   "title": "Fluid flows across capillaries",
   "html": "<p>Blood flows from arterioles to venules through capillaries, whose walls are dialysing membranes between blood and interstitium. Oncotic pressure pulls water and small molecules into the vessel; hydrostatic pressure pushes them out. Pa, Pv: hydrostatic pressure at arterial and venous ends; Pi: interstitial hydrostatic pressure; πc, πi: oncotic pressure in capillary and interstitium.</p>\n<table><thead><tr><th>Quantity</th><th>Value</th></tr></thead><tbody>\n<tr><td>ΔPa = Pa − Pi</td><td>40 mmHg</td></tr><tr><td>ΔPv = Pv − Pi</td><td>10 mmHg</td></tr>\n<tr><td>πc, πi, Δπ = πc − πi</td><td>28, 3, 25 mmHg</td></tr></tbody></table>\n<table><thead><tr><th>End</th><th>Net force</th><th>Direction</th></tr></thead><tbody>\n<tr><td>Arterial</td><td>ΔPa − Δπ = 40 − 25 = 15 mmHg</td><td>Out: nutrients and water leave</td></tr>\n<tr><td>Venous</td><td>Δπ − ΔPv = 25 − 10 = 15 mmHg</td><td>In: waste and water enter</td></tr></tbody></table>\n<p>Flows: out Φ = K·S·([Pa − Pi] − [πc − πi]); in Φ = K·S·([Pv − Pi] − [πc − πi]), with K the permeability coefficient and S the exchange surface. Normally inflow equals outflow. If outflow exceeds inflow, water accumulates in the interstitium: <strong>oedema</strong> (pitting sign), for example in hypoproteinaemia, where a fall of πc to 20 mmHg raises the arterial force to 40 − 17 = 23 mmHg. If outflow is below inflow, <strong>dehydration</strong> can occur: a skin fold persists after pinching.</p>"
  }
 ],
 "exam": [
  "Osmosis: solvent flows through a semipermeable membrane toward the more concentrated side.",
  "Osmotic pressure: minimum pressure to stop the flow.",
  "Van't Hoff: ω = RTC (C = osmolarity of non-diffusible particles).",
  "Macromolecules: ω = RTC + RTvC² (excluded volume).",
  "Macro-ions: Donnan effect adds pressure and a potential.",
  "Oncotic pressure ≈ 28 mmHg (3.7 kPa), ~85% from albumin.",
  "Oncotic pressure keeps water in capillaries; low albumin → oedema."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Osmosis and osmotic pressure",
   "caption": "Water moves toward the more concentrated side. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"240\" y1=\"70\" x2=\"280\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"480\" y1=\"70\" x2=\"520\" y2=\"70\"/>",
   "parts": {
    "dil": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"40\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Dilute side",
      "(high water potential)"
     ],
     "lx": 140,
     "ly": 68
    },
    "mem": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"280\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Semipermeable",
      "membrane"
     ],
     "lx": 380,
     "ly": 68
    },
    "conc": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"520\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Concentrated side",
      "(solute)"
     ],
     "lx": 620,
     "ly": 68
    },
    "vh": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"120\" y=\"170\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Van't Hoff: ω = RTC",
      "(small solutes)"
     ],
     "lx": 230,
     "ly": 198
    },
    "onc": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"420\" y=\"170\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Oncotic pressure ≈ 28 mmHg",
      "(85% albumin)"
     ],
     "lx": 530,
     "ly": 198
    }
   },
   "arrows": {
    "dil": [
     {
      "t": [
       40,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "mem": [
     {
      "t": [
       280,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "conc": [
     {
      "t": [
       520,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "vh": [
     {
      "t": [
       120,
       178
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "onc": [
     {
      "t": [
       420,
       178
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ]
   }
  }
 },
 "mcqs": [
  {
   "q": "Name the part of the osmosis set-up at the arrow.",
   "target": "dil",
   "options": [
    "Concentrated compartment",
    "Dilute compartment",
    "Semipermeable membrane",
    "Van't Hoff's law"
   ],
   "answer": 1,
   "why": "The dilute compartment has the higher chemical potential of the solvent, so water leaves it for the concentrated compartment.",
   "tags": [
    "osmosis - dilute compartment"
   ],
   "level": "recall",
   "sec": "s1",
   "notes": [
    "The concentrated side is the one that water flows into.",
    "",
    "The membrane is the barrier between the two compartments, not a compartment.",
    "Van't Hoff's law is a relation ω = RTC, not a compartment."
   ],
   "miss": [
    "osmosis-compartments",
    null,
    "osmosis-compartments",
    "vanthoff-vs-structure"
   ],
   "followUps": {}
  },
  {
   "q": "Which part of the device does the arrow single out?",
   "target": "mem",
   "options": [
    "Oncotic pressure",
    "Dilute compartment",
    "Semipermeable membrane",
    "Van't Hoff's law"
   ],
   "answer": 2,
   "why": "The semipermeable membrane passes the solvent and blocks the solute, so only water moves in osmosis.",
   "tags": [
    "osmosis - semipermeable membrane"
   ],
   "level": "recall",
   "sec": "s1",
   "notes": [
    "Oncotic pressure is a pressure produced by proteins, not a physical barrier.",
    "The arrow points to the barrier between compartments, not to one of them.",
    "",
    "Van't Hoff's law is an equation, not a part of the device."
   ],
   "miss": [
    "oncotic-vs-structure",
    "osmosis-compartments",
    null,
    "vanthoff-vs-structure"
   ],
   "followUps": {}
  },
  {
   "q": "The arrow in the figure marks which compartment?",
   "target": "conc",
   "options": [
    "Concentrated compartment",
    "Semipermeable membrane",
    "Oncotic pressure",
    "Dilute compartment"
   ],
   "answer": 0,
   "why": "The concentrated compartment holds more solute: water enters it, which tends to equalise the concentrations.",
   "tags": [
    "osmosis - concentrated compartment"
   ],
   "level": "recall",
   "sec": "s1",
   "notes": [
    "",
    "The membrane separates the compartments and is not one of them.",
    "Oncotic pressure is a pressure term for macromolecules.",
    "Water leaves the dilute side; the arrow marks the side that receives it."
   ],
   "miss": [
    null,
    "osmosis-compartments",
    "oncotic-vs-structure",
    "osmosis-compartments"
   ],
   "followUps": {}
  },
  {
   "q": "Match the arrow to its label.",
   "target": "vh",
   "options": [
    "Concentrated compartment",
    "Semipermeable membrane",
    "Dilute compartment",
    "Van't Hoff's law"
   ],
   "answer": 3,
   "why": "Van't Hoff's law gives the osmotic pressure of dilute solutions of small particles: ω = RTC.",
   "tags": [
    "Van't Hoff's law - ω = RTC"
   ],
   "level": "recall",
   "sec": "s1",
   "notes": [
    "The label ω = RTC is an equation, not a compartment.",
    "The label is a law for osmotic pressure, not the membrane.",
    "The label is a law for osmotic pressure, not the dilute side.",
    ""
   ],
   "miss": [
    "vanthoff-vs-structure",
    "vanthoff-vs-structure",
    "vanthoff-vs-structure",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-osmosis/08.webp",
     "lec": "Osmotic phenomena and oncotic pressure",
     "n": 8
    }
   ]
  },
  {
   "q": "Which concept does the arrow indicate?",
   "target": "onc",
   "options": [
    "Concentrated compartment",
    "Oncotic pressure",
    "Semipermeable membrane",
    "Van't Hoff's law"
   ],
   "answer": 1,
   "why": "Plasma oncotic pressure is the osmotic pressure of plasma proteins, about 28 mmHg at 37 °C, mostly albumin.",
   "tags": [
    "oncotic pressure - plasma value"
   ],
   "level": "recall",
   "sec": "s2",
   "notes": [
    "The label is a pressure of about 28 mmHg, not a compartment.",
    "",
    "The label is a pressure value, not a barrier.",
    "Van't Hoff's law covers small solutes; the 28 mmHg figure is the protein pressure of plasma."
   ],
   "miss": [
    "oncotic-vs-structure",
    null,
    "oncotic-vs-structure",
    "vanthoff-vs-oncotic"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-osmosis/16.webp",
     "lec": "Osmotic phenomena and oncotic pressure",
     "n": 16
    }
   ]
  },
  {
   "q": "Compartment 1 holds an aqueous solution of osmolarity C and compartment 2 holds pure water, separated by a semipermeable membrane. The solvent flows toward compartment 1 because its chemical potential is:",
   "options": [
    "Higher in compartment 2 than in compartment 1",
    "Higher in compartment 1 than in compartment 2",
    "Equal in the two compartments",
    "Zero in compartment 2 because there is no solute"
   ],
   "answer": 0,
   "why": "Osmosis follows the gradient of solvent chemical potential, which is higher in the dilute or pure-water compartment, so water moves toward the more concentrated solution.",
   "tags": [
    "osmosis - chemical potential of solvent"
   ],
   "level": "understanding",
   "sec": "s1",
   "notes": [
    "",
    "The solvent flows from higher to lower chemical potential; solute lowers it in compartment 1.",
    "With equal potentials there would be no net flow.",
    "Pure water has the highest solvent potential, not zero."
   ],
   "miss": [
    null,
    "chemical-potential-direction",
    "chemical-potential-direction",
    "chemical-potential-direction"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-osmosis/05.webp",
     "lec": "Osmotic phenomena and oncotic pressure",
     "n": 5
    }
   ]
  },
  {
   "q": "Compartments of 300 mmol/L and 600 mmol/L of impermeant solute are separated by a semipermeable membrane. The net movement is of:",
   "options": [
    "Solute, toward the 300 mmol/L compartment",
    "Water, toward the 600 mmol/L compartment",
    "Water, toward the 300 mmol/L compartment",
    "Nothing, as both contain solutes"
   ],
   "answer": 1,
   "why": "The membrane passes only solvent, so water flows from the dilute to the concentrated side, tending to equalise the concentrations.",
   "tags": [
    "osmosis - direction of water flow"
   ],
   "level": "application",
   "sec": "s1",
   "notes": [
    "The solute is impermeant and cannot cross.",
    "",
    "Water moves toward the higher solute concentration.",
    "The unequal osmolarities drive a net water flow."
   ],
   "miss": [
    "osmosis-direction",
    null,
    "osmosis-direction",
    "osmosis-direction"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-osmosis/05.webp",
     "lec": "Osmotic phenomena and oncotic pressure",
     "n": 5
    }
   ]
  },
  {
   "q": "Osmotic pressure is best defined as the:",
   "options": [
    "Atmospheric pressure acting on the free surface",
    "Hydrostatic pressure that pushes solutes across the membrane",
    "Pressure the solute exerts on the walls of its container",
    "Smallest pressure on the concentrated side that stops solvent entering it"
   ],
   "answer": 3,
   "why": "Osmotic pressure is the minimum pressure that must be applied to stop the solvent passing from the less to the more concentrated solution through a semipermeable membrane.",
   "tags": [
    "osmotic pressure - definition"
   ],
   "level": "recall",
   "sec": "s1",
   "notes": [
    "Osmotic pressure is set by solute concentration, not by the atmosphere.",
    "It opposes the movement of solvent, not solutes.",
    "It is not a solute impact pressure; it is the pressure that blocks net solvent flow.",
    ""
   ],
   "miss": [
    "osmotic-pressure-definition",
    "osmotic-pressure-definition",
    "osmotic-pressure-definition",
    null
   ],
   "followUps": {}
  },
  {
   "q": "A solution has an impermeant solute at C = 300 mol/m³ at T = 310 K, with R = 8.31 J/mol/K. Its osmotic pressure by Van't Hoff's law is about:",
   "options": [
    "7.7 × 10² Pa",
    "2.6 × 10³ Pa",
    "7.7 × 10⁵ Pa",
    "9.2 × 10⁴ Pa"
   ],
   "answer": 2,
   "why": "ω = RTC = 8.31 × 310 × 300 ≈ 7.7 × 10⁵ Pa, with T in kelvin and C in mol/m³.",
   "tags": [
    "Van't Hoff - calculation"
   ],
   "level": "application",
   "sec": "s1",
   "notes": [
    "This uses C in mol/L, 0.3, rather than in mol/m³.",
    "This leaves out the concentration, giving only RT.",
    "",
    "This puts the temperature in °C, 37, instead of in kelvin."
   ],
   "miss": [
    "vanthoff-calculation",
    "vanthoff-calculation",
    null,
    "vanthoff-calculation"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-osmosis/08.webp",
     "lec": "Osmotic phenomena and oncotic pressure",
     "n": 8
    }
   ]
  },
  {
   "q": "The osmolarity of an impermeant solute is doubled at constant temperature. According to Van't Hoff's law, the osmotic pressure:",
   "options": [
    "Rises to twice its value",
    "Falls to half its value",
    "Stays at the same value",
    "Rises to four times its value"
   ],
   "answer": 0,
   "why": "For dilute solutions of small particles ω = RTC is linear in osmolarity and in absolute temperature.",
   "tags": [
    "Van't Hoff - proportionality"
   ],
   "level": "application",
   "sec": "s1",
   "notes": [
    "",
    "ω = RTC is directly proportional to C.",
    "C appears in the law, so ω follows it.",
    "The law is linear in C for small particles."
   ],
   "miss": [
    null,
    "vanthoff-calculation",
    "vanthoff-calculation",
    "vanthoff-calculation"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-osmosis/08.webp",
     "lec": "Osmotic phenomena and oncotic pressure",
     "n": 8
    }
   ]
  },
  {
   "q": "A solution contains 0.1 mol/L of impermeant solute and 0.2 mol/L of a solute that crosses the membrane freely. The C to use in Van't Hoff's law is:",
   "options": [
    "200 mmol/L",
    "100 mmol/L",
    "150 mmol/L",
    "300 mmol/L"
   ],
   "answer": 1,
   "why": "In ω = RTC, C is the osmolarity of non-diffusible particles; diffusible solutes equilibrate and do not sustain an osmotic pressure.",
   "tags": [
    "Van't Hoff - non-diffusible particles"
   ],
   "level": "application",
   "sec": "s1",
   "notes": [
    "This counts the diffusible solute and drops the impermeant one.",
    "",
    "There is no averaging of permeant and impermeant solutes.",
    "Only the non-diffusible particles are counted."
   ],
   "miss": [
    "vanthoff-calculation",
    null,
    "vanthoff-calculation",
    "vanthoff-calculation"
   ],
   "followUps": {}
  },
  {
   "q": "In the relation ω = RTC + RTv·C² for neutral macromolecules, the second term arises from:",
   "options": [
    "The thickness of the membrane",
    "The Donnan distribution of small ions",
    "The rise in temperature of the solution",
    "The excluded volume of the particles"
   ],
   "answer": 3,
   "why": "The C² term, with a positive excluded volume v, makes the measured osmotic pressure slightly higher than Van't Hoff predicts for undissociated macromolecules.",
   "tags": [
    "macromolecules - excluded volume"
   ],
   "level": "understanding",
   "sec": "s2",
   "notes": [
    "Membrane thickness does not enter osmotic pressure.",
    "Neutral macromolecules carry no charge, so no Donnan term arises.",
    "T is already in the first term and gives no C² dependence.",
    ""
   ],
   "miss": [
    "excluded-volume-vs-donnan",
    "excluded-volume-vs-donnan",
    "excluded-volume-vs-donnan",
    null
   ],
   "followUps": {}
  },
  {
   "q": "On what does the oncotic pressure of a protein solution depend? Choose all that apply.",
   "options": [
    "The hydrostatic pressure of the compartment",
    "The number of solute particles",
    "The size and shape of the particles",
    "The viscosity of the solvent"
   ],
   "answers": [
    1,
    2
   ],
   "multi": true,
   "why": "Osmotic pressure due to macromolecules, the oncotic pressure, depends on particle number and on particle size and shape.",
   "tags": [
    "oncotic pressure - determinants"
   ],
   "level": "recall",
   "sec": "s2",
   "notes": [
    "Hydrostatic pressure acts on the fluid; oncotic pressure comes from macromolecules.",
    "",
    "",
    "Viscosity governs flow, not the osmotic effect of the particles."
   ],
   "miss": [
    "oncotic-determinants",
    null,
    null,
    "oncotic-determinants"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-osmosis/13.webp",
     "lec": "Osmotic phenomena and oncotic pressure",
     "n": 13
    }
   ]
  },
  {
   "q": "At the same macromolecule concentration, which is the correct order of osmotic pressure from lowest to highest?",
   "options": [
    "Van't Hoff value, neutral macromolecules, charged macromolecules",
    "Charged macromolecules, neutral macromolecules, Van't Hoff value",
    "Neutral macromolecules, Van't Hoff value, charged macromolecules",
    "Van't Hoff value, charged macromolecules, neutral macromolecules"
   ],
   "answer": 0,
   "why": "Neutral macromolecules give a pressure slightly above Van't Hoff because of excluded volume; charged ones add a Donnan pressure and are slightly higher still.",
   "tags": [
    "osmotic pressure - macromolecules compared"
   ],
   "level": "understanding",
   "sec": "s2",
   "notes": [
    "",
    "The excluded volume and Donnan terms raise the pressure above the ideal value.",
    "Neutral macromolecules exceed the ideal value, not fall below it.",
    "Charged macromolecules add a Donnan pressure on top of the excluded volume effect."
   ],
   "miss": [
    null,
    "osmotic-pressure-order",
    "osmotic-pressure-order",
    "osmotic-pressure-order"
   ],
   "followUps": {}
  },
  {
   "q": "What is the role of plasma oncotic pressure in the capillaries?",
   "options": [
    "It drives water into red blood cells",
    "It drives proteins out of the plasma",
    "It draws water inward, balancing the outward hydrostatic push",
    "It pushes water out into the interstitium"
   ],
   "answer": 2,
   "why": "Oncotic pressure keeps blood volume constant by drawing water into the capillaries, balancing the hydrostatic pressure that pushes water out.",
   "tags": [
    "oncotic pressure - role"
   ],
   "level": "understanding",
   "sec": "s2",
   "notes": [
    "Oncotic pressure acts across the capillary wall, not across cell membranes.",
    "Proteins stay in plasma; they are what generate the pressure.",
    "",
    "Hydrostatic pressure pushes water out; oncotic pressure pulls it in."
   ],
   "miss": [
    "oncotic-direction",
    "oncotic-direction",
    null,
    "oncotic-direction"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-osmosis/16.webp",
     "lec": "Osmotic phenomena and oncotic pressure",
     "n": 16
    }
   ]
  },
  {
   "q": "Which alternative name is used for the oncotic pressure?",
   "options": [
    "Hydrostatic pressure",
    "Starling pressure",
    "Donnan pressure",
    "Van't Hoff pressure"
   ],
   "answer": 1,
   "why": "Oncotic or Starling pressure is the osmotic pressure due to macromolecules such as proteins in a biological fluid.",
   "tags": [
    "oncotic pressure - synonym"
   ],
   "level": "recall",
   "sec": "s2",
   "notes": [
    "Hydrostatic pressure is a mechanical pressure and opposes the oncotic one.",
    "",
    "Donnan pressure is the extra term from diffusible ions, not a name for the whole oncotic pressure.",
    "Van't Hoff's law concerns small particles, not the protein pressure."
   ],
   "miss": [
    "oncotic-vs-hydrostatic",
    null,
    "oncotic-vs-donnan",
    "vanthoff-vs-oncotic"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-osmosis/16.webp",
     "lec": "Osmotic phenomena and oncotic pressure",
     "n": 16
    }
   ]
  },
  {
   "q": "The kidney makes urine of 600 mmol/L from plasma of 300 mmol/L. For n = 0.600 mol of solute at 310 K and R = 8.31 J/mol/K, the work ΔE = nRT·ln(C2/C1) is about:",
   "options": [
    "465 J",
    "−1071 J",
    "1546 J",
    "1071 J"
   ],
   "answer": 3,
   "why": "ΔE = 0.600 × 8.31 × 310 × ln 2 ≈ 1546 × 0.693 ≈ 1071 J, positive: concentration is an active phenomenon.",
   "tags": [
    "osmotic work - kidney calculation"
   ],
   "level": "application",
   "sec": "s3",
   "notes": [
    "This uses log base 10 instead of the natural logarithm.",
    "The sign is positive: concentrating needs energy, so ΔE > 0.",
    "This leaves out the logarithm of the concentration ratio.",
    ""
   ],
   "miss": [
    "osmotic-work-calculation",
    "osmotic-work-sign",
    "osmotic-work-calculation",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-osmosis/20.webp",
     "lec": "Osmotic phenomena and oncotic pressure",
     "n": 20
    }
   ]
  },
  {
   "q": "In ΔE = nRT·ln(C2/C1), the transfer goes from C1 to C2 with C2 < C1. This is:",
   "options": [
    "A dilution that occurs spontaneously",
    "A dilution that requires energy input",
    "A concentration that must be driven actively",
    "A concentration that occurs spontaneously"
   ],
   "answer": 0,
   "why": "For C2 < C1, ΔE is negative: the solution loses energy and the dilution is passive. For C2 > C1, ΔE is positive and concentration is active.",
   "tags": [
    "osmotic work - sign"
   ],
   "level": "understanding",
   "sec": "s3",
   "notes": [
    "",
    "Dilution has ΔE < 0 and releases energy.",
    "Concentration, with C2 > C1, gives ΔE > 0 and needs energy.",
    "Concentrating is not spontaneous."
   ],
   "miss": [
    null,
    "osmotic-work-sign",
    "osmotic-work-sign",
    "osmotic-work-sign"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-osmosis/18.webp",
     "lec": "Osmotic phenomena and oncotic pressure",
     "n": 18
    }
   ]
  },
  {
   "q": "Red blood cells are placed in a solution of osmolarity 400 mmol/L. They:",
   "options": [
    "Burst and release haemoglobin",
    "Lose water and shrink",
    "Gain water and swell",
    "Keep their shape unchanged"
   ],
   "answer": 1,
   "why": "Above 310 mmol/L the solution is hypertonic: water leaves the cells and their volume decreases.",
   "tags": [
    "red cells - hypertonic solution"
   ],
   "level": "application",
   "sec": "s3",
   "notes": [
    "Haemolysis happens in strongly hypotonic solutions.",
    "",
    "Water moves toward the more concentrated outside, so cells shrink.",
    "Only an isotonic solution of about 310 mmol/L leaves them unchanged."
   ],
   "miss": [
    "tonicity-direction",
    null,
    "tonicity-direction",
    "tonicity-direction"
   ],
   "followUps": {}
  },
  {
   "q": "Which of these solution osmolarities are hypotonic to red blood cells? Choose all that apply.",
   "options": [
    "310 mmol/L",
    "400 mmol/L",
    "150 mmol/L",
    "250 mmol/L"
   ],
   "answers": [
    2,
    3
   ],
   "multi": true,
   "why": "Red cells see solutions below about 310 mmol/L as hypotonic: water enters and the cells swell.",
   "tags": [
    "tonicity - classification"
   ],
   "level": "application",
   "sec": "s3",
   "notes": [
    "310 mmol/L is isotonic, with no net water movement.",
    "400 mmol/L is above 310 mmol/L, hence hypertonic.",
    "",
    ""
   ],
   "miss": [
    "tonicity-classification",
    "tonicity-classification",
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-osmosis/22.webp",
     "lec": "Osmotic phenomena and oncotic pressure",
     "n": 22
    }
   ]
  },
  {
   "q": "In a solution of osmolarity 150 mmol/L, below the 160 mmol/L threshold, red blood cells:",
   "options": [
    "Swell but stay intact",
    "Shrink with loss of water",
    "Are unchanged",
    "Burst and release haemoglobin"
   ],
   "answer": 3,
   "why": "When the osmolarity is below 160 mmol/L the red cell membrane bursts, releasing haemoglobin: haemolysis, or hypotonic shock.",
   "tags": [
    "red cells - haemolysis"
   ],
   "level": "application",
   "sec": "s3",
   "notes": [
    "Below about 160 mmol/L the membrane can no longer stand the swelling.",
    "Shrinkage occurs in hypertonic solutions.",
    "Unchanged shape belongs to isotonic solutions.",
    ""
   ],
   "miss": [
    "hemolysis-threshold",
    "tonicity-direction",
    "tonicity-direction",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-osmosis/22.webp",
     "lec": "Osmotic phenomena and oncotic pressure",
     "n": 22
    }
   ]
  },
  {
   "q": "In the capillary, ΔPa = 40 mmHg, πc = 28 mmHg and πi = 3 mmHg. The net force on water at the arterial end is:",
   "options": [
    "15 mmHg, inward",
    "12 mmHg, outward",
    "15 mmHg, outward",
    "37 mmHg, outward"
   ],
   "answer": 2,
   "why": "Δπ = 28 − 3 = 25 mmHg and the force is ΔPa − Δπ = 40 − 25 = 15 mmHg, pushing water and nutrients out of the capillary.",
   "tags": [
    "capillary exchange - arterial end"
   ],
   "level": "application",
   "sec": "s4",
   "notes": [
    "At the arterial end hydrostatic pressure exceeds the oncotic difference, so flow is outward.",
    "This subtracts only the capillary oncotic pressure and omits the interstitial one.",
    "",
    "This subtracts only the interstitial oncotic pressure of 3 mmHg."
   ],
   "miss": [
    "flow-direction",
    "starling-calculation",
    null,
    "starling-calculation"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-osmosis/16.webp",
     "lec": "Osmotic phenomena and oncotic pressure",
     "n": 16
    }
   ]
  },
  {
   "q": "At the venous end, with ΔPv = 10 mmHg and Δπ = 25 mmHg, water and waste:",
   "options": [
    "Enter the capillary under 15 mmHg",
    "Leave the capillary under 15 mmHg",
    "Enter the capillary under 35 mmHg",
    "Stay in place because the pressures cancel"
   ],
   "answer": 0,
   "why": "At the venous end Δπ − ΔPv = 25 − 10 = 15 mmHg, pulling water and metabolic waste into the capillary.",
   "tags": [
    "capillary exchange - venous end"
   ],
   "level": "application",
   "sec": "s4",
   "notes": [
    "",
    "Oncotic pull exceeds hydrostatic push, so water returns to the blood.",
    "This adds the two pressures instead of subtracting.",
    "25 − 10 = 15 is not zero, so a net flow exists."
   ],
   "miss": [
    null,
    "flow-direction",
    "starling-calculation",
    "starling-calculation"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-osmosis/27.webp",
     "lec": "Osmotic phenomena and oncotic pressure",
     "n": 27
    }
   ]
  },
  {
   "q": "In hypoproteinaemia the capillary oncotic pressure falls to 20 mmHg, with ΔPa = 40 and πi = 3 mmHg. The arterial net force outward becomes:",
   "options": [
    "15 mmHg",
    "8 mmHg",
    "20 mmHg",
    "23 mmHg"
   ],
   "answer": 3,
   "why": "Δπ = 20 − 3 = 17 mmHg and ΔPa − Δπ = 40 − 17 = 23 mmHg, more fluid leaves than before, favouring oedema.",
   "tags": [
    "oedema - hypoproteinaemia calculation"
   ],
   "level": "application",
   "sec": "s4",
   "notes": [
    "This is the normal value; the lower oncotic pressure must raise the outward force.",
    "This subtracts the new oncotic pressure from the normal 28 mmHg.",
    "This leaves out the interstitial oncotic pressure of 3 mmHg.",
    ""
   ],
   "miss": [
    "edema-calculation",
    "edema-calculation",
    "starling-calculation",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-osmosis/16.webp",
     "lec": "Osmotic phenomena and oncotic pressure",
     "n": 16
    }
   ]
  },
  {
   "q": "When more fluid leaves the capillaries than returns, water accumulates in the:",
   "options": [
    "Urine, causing polyuria",
    "Interstitial compartment, causing oedema",
    "Cells, causing dehydration",
    "Capillary lumen, causing haemoconcentration"
   ],
   "answer": 1,
   "why": "If outflow exceeds inflow, water collects in the interstitial sector as oedema, as in hypoproteinaemia.",
   "tags": [
    "oedema - mechanism"
   ],
   "level": "understanding",
   "sec": "s4",
   "notes": [
    "The fluid goes into the interstitial sector, not to the urine.",
    "",
    "Dehydration is the opposite situation, with less fluid left in the interstitium.",
    "The excess outflow leaves the lumen, so it cannot accumulate there."
   ],
   "miss": [
    "edema-mechanism",
    null,
    "edema-mechanism",
    "edema-mechanism"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-osmosis/30.webp",
     "lec": "Osmotic phenomena and oncotic pressure",
     "n": 30
    }
   ]
  },
  {
   "q": "A skin fold that stays raised after pinching the skin suggests:",
   "options": [
    "Excess plasma albumin",
    "Raised oncotic pressure of the interstitium",
    "Dehydration, as outflow is below inflow",
    "Oedema, as outflow exceeds inflow"
   ],
   "answer": 2,
   "why": "When the liquid leaving the capillary is less than the liquid returning, dehydration can occur; a skin fold that persists after pinching is its sign.",
   "tags": [
    "dehydration - skin fold"
   ],
   "level": "understanding",
   "sec": "s4",
   "notes": [
    "Albumin excess does not leave a lasting fold.",
    "The slides link the persistent fold to lower fluid content, not to interstitial oncotic pressure.",
    "",
    "Oedema is shown by a pitting sign after pressure, not by a lasting fold."
   ],
   "miss": [
    "edema-vs-dehydration",
    "edema-vs-dehydration",
    null,
    "edema-vs-dehydration"
   ],
   "followUps": {}
  },
  {
   "q": "A technician rinses red cells in a solution of total osmolarity 320 mmol/L: 100 mmol/L from NaCl and 220 mmol/L from a small solute that crosses the red cell membrane freely. What will she see?",
   "options": [
    "Normal cells, because the total osmolarity is close to the isotonic value",
    "Swollen but intact cells, because water enters only up to a safe cell volume",
    "Burst cells releasing haemoglobin, because only 100 mmol/L holds water back",
    "Shrunken cells, because the total osmolarity is above the isotonic value"
   ],
   "answer": 2,
   "why": "The solute that crosses the membrane equalises on both sides and exerts no lasting osmotic pressure. The cells therefore face an effective 100 mmol/L, far below 310 and even below 160. Water rushes in and the cells haemolyse.",
   "notes": [
    "Only particles that cannot cross the membrane hold water; the freely crossing solute does not.",
    "Below about 160 mmol/L the membrane cannot stand the swelling and bursts.",
    "",
    "A total above 310 does not make a solution hypertonic if much of it enters the cells."
   ],
   "miss": [
    "total-osmolarity-counted",
    "no-haemolysis-threshold",
    null,
    "hypertonic-from-total"
   ],
   "tags": [
    "clinical-case",
    "Effective osmolarity - red cells"
   ],
   "level": "application",
   "sec": "s3",
   "followUps": {
    "0": [
     {
      "q": "Which particles count in the C of Van't Hoff's law?",
      "options": [
       "Only the particles that cannot cross the membrane",
       "Only the particles that carry an electric charge",
       "Only the macromolecules",
       "All dissolved particles"
      ],
      "answer": 0,
      "why": "C is the osmolarity of the non-diffusible particles.",
      "notes": [
       "",
       "Neutral particles count too if they are held back.",
       "Small ions count when the membrane stops them.",
       "Those crossing freely exert no lasting pressure."
      ],
      "tags": [
       "Van't Hoff law"
      ],
      "level": "recall"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/physics1-osmosis/22.webp",
     "lec": "Osmotic phenomena and oncotic pressure",
     "n": 22
    }
   ]
  },
  {
   "q": "A malnourished child has swollen legs. Capillary oncotic pressure is 18 mmHg and interstitial oncotic pressure 3 mmHg. The hydrostatic differences are unchanged: 40 mmHg at the arterial end and 10 mmHg at the venous end. Which statements are correct?",
   "options": [
    "The inward force at the venous end is still 15 mmHg",
    "Outflow now exceeds inflow, so water gathers between cells",
    "The inward force at the venous end falls to 5 mmHg",
    "The extra filtered water is drawn into the cells by their proteins",
    "The outward force at the arterial end is 25 mmHg"
   ],
   "answers": [
    1,
    2,
    4
   ],
   "multi": true,
   "why": "The oncotic difference is 18 - 3 = 15 mmHg instead of 25. Outward force at the arterial end is 40 - 15 = 25, and inward force at the venous end is 15 - 10 = 5. More leaves than returns, which gives oedema.",
   "notes": [
    "The oncotic difference fell to 15 mmHg, so the venous inward force is only 15 - 10 = 5.",
    "",
    "",
    "Oedema is water accumulating in the interstitial compartment.",
    ""
   ],
   "miss": [
    "venous-end-unchanged",
    null,
    null,
    "wrong-compartment",
    null
   ],
   "tags": [
    "clinical-case",
    "Starling forces - hypoproteinaemia"
   ],
   "level": "application",
   "sec": "s4",
   "followUps": {
    "0": [
     {
      "q": "Which plasma component mostly creates the oncotic pressure?",
      "options": [
       "Albumin",
       "Glucose",
       "Red cells",
       "Sodium"
      ],
      "answer": 0,
      "why": "About 85 percent of plasma oncotic pressure is due to albumin.",
      "notes": [
       "",
       "Glucose crosses the capillary wall.",
       "Oncotic pressure is due to macromolecules in solution.",
       "Small ions cross the capillary wall."
      ],
      "tags": [
       "Oncotic pressure - albumin"
      ],
      "level": "recall"
     }
    ]
   }
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>Which way osmosis goes, and what moves</strong>: <strong>the solvent</strong> crosses from the <strong>less</strong> concentrated to the <strong>more</strong> concentrated compartment — down the <strong>chemical potential gradient of the solvent</strong>, which is <strong>higher where the solution is dilute</strong>. <strong>The solute never crosses</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Van't Hoff</strong>: <strong>ω = RTC</strong>, linear in the <strong>osmolarity of the non-diffusible particles only</strong>. A freely crossing solute <strong>does not count</strong>: 0.1 mol/L impermeant plus 0.2 mol/L permeant gives <strong>C = 100 mmol/L</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Three corrections above Van't Hoff</strong>: <strong>neutral macromolecules</strong> add a <strong>C² term from the excluded volume</strong>; <strong>macro-ions</strong> add the <strong>Donnan pressure</strong> on top of that. So the measured ω is always a little <strong>above</strong> the ideal value."
  },
  {
   "t": "clinic",
   "html": "<strong>Oncotic (Starling) pressure</strong> is the osmotic pressure of the <strong>plasma proteins</strong> — about <strong>28 mmHg at 37 °C</strong>, <strong>some 85% of it albumin</strong>. It <strong>pulls water into the capillary</strong>, balancing the hydrostatic pressure that pushes it out."
  },
  {
   "t": "note",
   "html": "<strong>Osmotic work</strong>: <strong>ΔE = nRT·ln(C₂/C₁)</strong>. <strong>Dilution is negative and spontaneous; concentration is positive and needs energy</strong> — which is why <strong>the kidney concentrating urine from 300 to 600 mmol/L is an active process</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>Red cells in NaCl, by osmolarity</strong>: <strong>310 mmol/L isotonic</strong>, unchanged · <strong>above</strong> — hypertonic, water leaves, cells <strong>shrink (plasmolysis)</strong> · <strong>below</strong> — hypotonic, cells <strong>swell (turgor)</strong> · <strong>below 160</strong> — the <strong>membrane bursts: haemolysis</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>The two ends of the capillary, in numbers</strong>: arterial <strong>ΔP 40 − Δπ 25 = +15 mmHg out</strong>; venous <strong>Δπ 25 − ΔP 10 = +15 mmHg in</strong>. <strong>Normally the two balance</strong> — and when outflow wins, water collects in the interstitium: <strong>oedema</strong>."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Define osmosis.",
   "back": "Flow of solvent through a semipermeable membrane from dilute to concentrated solution, driven by the solvent's chemical potential."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Define osmotic pressure.",
   "back": "The minimum pressure applied to the concentrated side to prevent solvent passage."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Van't Hoff's law?",
   "back": "ω = RTC, with C = osmolarity of non-diffusible particles, T in kelvin, R = 8.31 J/mol·K."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Macromolecules and osmotic pressure?",
   "back": "ω = RTC + RTvC²: excluded volume makes it slightly higher than Van't Hoff."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Donnan effect?",
   "back": "Non-diffusible macro-ions cause unequal diffusible-ion concentrations, a Donnan potential and extra Donnan pressure."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Plasma oncotic pressure?",
   "back": "≈ 28 mmHg (3.7 kPa) at 37 °C, ~85% from albumin; keeps water in capillaries."
  },
  {
   "id": "img-dil",
   "type": "image",
   "target": "dil",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Dilute compartment. Water has the higher chemical potential here and flows out."
  },
  {
   "id": "img-mem",
   "type": "image",
   "target": "mem",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Semipermeable membrane. Passes water but not the solute."
  },
  {
   "id": "img-conc",
   "type": "image",
   "target": "conc",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Concentrated compartment. Water enters, tending to equalise concentrations."
  },
  {
   "id": "img-vh",
   "type": "image",
   "target": "vh",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Van't Hoff's law. Osmotic pressure proportional to osmolarity of non-diffusible particles and absolute temperature."
  },
  {
   "id": "img-onc",
   "type": "image",
   "target": "onc",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Oncotic pressure. Osmotic pressure of plasma proteins, pulling water into capillaries and keeping blood volume stable."
  }
 ],
 "deeper": [
  {
   "title": "Why only non-diffusible particles count",
   "html": "<p>A solute that crosses the membrane freely equalises on both sides and creates no lasting water pull. Only particles held back by the membrane, such as proteins at the capillary wall, sustain an osmotic gradient. That is why small solutes like glucose and sodium, which cross capillaries easily, contribute little to the oncotic pressure that holds water in the blood.</p><p class='src'>Source: the lecture's Van't Hoff law and oncotic pressure slides.</p>"
  }
 ],
 "resources": [
  {
   "title": "Osmosis (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/membranes-and-transport/diffusion-and-osmosis/a/osmosis",
   "kind": "Article",
   "why": "Tonicity and osmosis.",
   "note": ""
  },
  {
   "title": "Oncotic pressure (NCBI StatPearls)",
   "url": "https://www.ncbi.nlm.nih.gov/books/NBK544373/",
   "kind": "Book",
   "why": "Physiology and clinical relevance.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Osmosis (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/membranes-and-transport/diffusion-and-osmosis/a/osmosis"
  },
  {
   "name": "Oncotic pressure (NCBI StatPearls)",
   "url": "https://www.ncbi.nlm.nih.gov/books/NBK544373/"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": "low",
  "target": 26,
  "styleNote": "Original questions from the lecture slides only: short stems, 4 options, some choose-all; wrong options swap the direction of water flow, hypo and hypertonic, the sign of osmotic work, or a Van't Hoff variable. Calculations: Van't Hoff pressure, kidney osmotic work and capillary net force."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["physics1-fluid-transfers"] = {
 "id": "physics1-fluid-transfers",
 "subject": "physics1",
 "group": "Membranes and major functions",
 "title": "Fluid transfers in the organism",
 "sourceFile": "Fluid transfers (Physics, Pr. Ghfir)",
 "sourceUrl": "https://drive.google.com/file/d/181KKZmFlrNv9CTGj454lnGJ_rFyG5Frm/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Body water and transfers",
   "html": "<p>Total body water is about 60-65% of body weight, higher in infants (about 75%) and falling with age.</p>\n<table><thead><tr><th>Compartment</th><th>Share of body weight</th><th>Volume, 70 kg adult</th></tr></thead><tbody>\n<tr><td>Intracellular</td><td>about 40%</td><td>about 28 L</td></tr>\n<tr><td>Extracellular</td><td>20-21%</td><td></td></tr>\n<tr><td>of which interstitial</td><td>about 15%</td><td>10-11 L</td></tr>\n<tr><td>of which plasma</td><td>about 4%</td><td>3 L</td></tr>\n<tr><td>of which lymph</td><td>1-2%</td><td></td></tr></tbody></table>\n<p>Example: 15% of 60 kg is 9 L of interstitial fluid. Water moves through <strong>dialysis membranes</strong> (capillary wall, intestinal villi) according to osmotic and hydrostatic pressures, and through <strong>semipermeable membranes</strong> such as red cell membranes. Transfers occur between the outside and plasma, between plasma and interstitium, and between plasma and the outside through urine.</p>"
  },
  {
   "id": "s1",
   "title": "Starling equation and plasma oncotic pressure",
   "html": "<p>Across a dialysis membrane the acting osmotic pressure is the <strong>oncotic pressure π</strong>, and flow results from competition with the <strong>hydrostatic pressure P</strong>:</p>\n<p><strong>Φ₁→₂ = K·S·(P₁ − P₂ − π₁ + π₂)</strong>, K the permeability coefficient, S the exchange surface, subscripts for compartments 1 and 2. Positive means flow from 1 to 2. Example: P₁ = 30, P₂ = 10, π₁ = 5, π₂ = 20 mmHg, K·S = 1 gives 35.</p>\n<p><strong>Plasma oncotic pressure ≈ 28 mmHg at 37 °C</strong>, about 3.7 kPa (the slide writes 3.2 kPa, but 28 mmHg × 0.1333 kPa/mmHg ≈ 3.7 kPa). It is due to proteins, the macro-ions, acting by their <strong>molar concentration</strong> (albumin above all), their <strong>excluded volume</strong> (globular) and their <strong>Donnan pressure</strong>. In some pathological situations it can be raised by IV injection of linear macromolecules.</p>"
  },
  {
   "id": "s2",
   "title": "Intestinal water absorption",
   "html": "<p>The villi act as a dialysis membrane between lumen (1) and plasma (2). Lumen: P₁ = 2 mmHg, π₁ = 0 (macromolecules digested). Capillary: P₂ = 20, π₂ = 28 mmHg.</p>\n<table><thead><tr><th>Situation</th><th>Calculation</th><th>Result</th></tr></thead><tbody>\n<tr><td>Between meals</td><td>2 − 20 − 0 + 28</td><td>+10: absorption</td></tr>\n<tr><td>Digestion, P₁ ≈ 100 mmHg</td><td>100 − 20 − 0 + 28</td><td>+108: optimal absorption</td></tr>\n<tr><td>Congestion, vasodilation, P₂ above 20</td><td>flow falls</td><td>Poor absorption</td></tr>\n<tr><td>P₂ above 30 mmHg</td><td>2 − P₂ + 28 &lt; 0</td><td>Flow negative: no absorption, water exudes: diarrhoea</td></tr></tbody></table>"
  },
  {
   "id": "s3",
   "title": "Blood-interstitium exchange and oedema",
   "html": "<p>The capillary wall is a dialysis membrane. Blood: P arterial 35, P venous 20, π = 28 mmHg. Interstitium: P = 6, π = 6 mmHg (little protein).</p>\n<table><thead><tr><th>Segment</th><th>Calculation</th><th>Result</th></tr></thead><tbody>\n<tr><td>Arterial</td><td>35 − 6 + 6 − 28</td><td>+7: blood to interstitium, nutritive effect</td></tr>\n<tr><td>Venous</td><td>20 − 6 + 6 − 28</td><td>−8: interstitium to blood, removal of cell waste</td></tr></tbody></table>\n<p><strong>Oedema</strong> is accumulation of water in the interstitium, notably in the lower limbs (pitting sign). Causes:</p>\n<ul><li>Kidney failure: Na⁺ is not eliminated, so water is retained.</li><li>Lower plasma oncotic pressure from hypoproteinaemia: malnutrition, liver failure, nephrotic syndrome.</li><li>Higher capillary hydrostatic pressure: venous congestion and stasis in heart failure, or downstream venous compression.</li><li>Higher capillary permeability: proteins leak into the interstitium and raise its oncotic pressure.</li></ul>\n<p>Raised portal venous pressure sends water into the abdominal cavity: ascites, for example in decompensated cirrhosis.</p>"
  },
  {
   "id": "s4",
   "title": "Renal water elimination and haemodialysis",
   "html": "<p><strong>Glomeruli</strong> are the site of passive glomerular filtration: ultrafiltration of plasma gives an initial filtrate free of macromolecules, about 180 L per day. Renal capillary: P₁ = 65, π₁ = 28 mmHg; glomerular urine: P₂ = 10, π₂ = 0. <strong>Filtration pressure Pf = P₁ − P₂ − π₁ + π₂</strong> = 65 − 10 − 28 + 0 = +27 mmHg. If Pf &gt; 0, ultrafiltration occurs. With low blood pressure, P₁ below 38 mmHg gives Pf &lt; 0: no filtration and no urine, <strong>anuria</strong>.</p>\n<p><strong>Tubules</strong> (proximal and distal convoluted tubule, collecting duct) reabsorb the contents of the primary urine under hormonal control: water, small ions and all the glucose. The slide calls this active; strictly, ions and glucose are reabsorbed actively and water follows osmotically.</p>\n<p><strong>Haemodialysis</strong> purifies blood through an artificial kidney. Side 1 holds the patient's blood, side 2 the dialysis bath. The membrane retains blood cells and macromolecules and lets small molecules such as urea and creatinine out; the bath contains Na⁺ and K⁺ so these ions are not lost.</p>"
  }
 ],
 "exam": [
  "Intracellular ≈ 40% (28 L); interstitial ≈ 15%; plasma ≈ 4% (3 L); lymph 1-2%.",
  "Dialysis membranes: flow driven by hydrostatic vs oncotic pressures.",
  "Starling: Φ = K·S(P₁ − P₂ − π₁ + π₂).",
  "Plasma oncotic pressure ≈ 28 mmHg.",
  "Gut between meals: +10 (absorption); digestion: +108.",
  "Capillary P > 30 mmHg in gut → exudation, diarrhoea.",
  "Capillary arterial end +7 (filtration, nutritive); venous end −8 (reabsorption).",
  "Oedema: ↑ capillary pressure or ↓ oncotic pressure."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Starling forces along a capillary",
   "caption": "Filtration at the arterial end, reabsorption at the venous end. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"260\" y1=\"70\" x2=\"270\" y2=\"200\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"490\" y1=\"200\" x2=\"500\" y2=\"70\"/>",
   "parts": {
    "art": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"40\" y=\"40\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Arterial end: P = 35,",
      "π = 28 → +7 (filtration)"
     ],
     "lx": 150,
     "ly": 68
    },
    "ven": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"500\" y=\"40\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Venous end: P = 20,",
      "π = 28 → −8 (reabsorption)"
     ],
     "lx": 610,
     "ly": 68
    },
    "int": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"270\" y=\"170\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Interstitium:",
      "P = 6, π = 6 mmHg"
     ],
     "lx": 380,
     "ly": 198
    },
    "law": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"270\" y=\"40\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Φ = K·S (P₁ − P₂ − π₁ + π₂)"
     ],
     "lx": 380,
     "ly": 76
    }
   },
   "arrows": {
    "art": [
     {
      "t": [
       40,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "ven": [
     {
      "t": [
       500,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "int": [
     {
      "t": [
       270,
       178
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "law": [
     {
      "t": [
       270,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ]
   }
  }
 },
 "mcqs": [
  {
   "q": "Which segment of the capillary does the arrow mark?",
   "target": "art",
   "options": [
    "Venous segment",
    "Arterial segment",
    "Interstitial compartment",
    "Starling equation"
   ],
   "answer": 1,
   "why": "At the arterial end 35 − 6 + 6 − 28 = +7: water and small solutes leave the blood, the nutritive effect.",
   "tags": [
    "capillary - arterial end"
   ],
   "level": "recall",
   "sec": "s3",
   "notes": [
    "At the venous end net flow is reabsorption, with a negative sign.",
    "",
    "The arrow marks part of the capillary, not the tissue space around it.",
    "The arrow marks a place on the vessel, not a formula."
   ],
   "miss": [
    "capillary-ends",
    null,
    "capillary-ends",
    "capillary-ends"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-fluid-transfers/12.webp",
     "lec": "Fluid transfers in the organism",
     "n": 12
    }
   ]
  },
  {
   "q": "Name the part of the capillary exchange the arrow shows.",
   "target": "ven",
   "options": [
    "Venous segment",
    "Arterial segment",
    "Starling equation",
    "Interstitial compartment"
   ],
   "answer": 0,
   "why": "At the venous end 20 − 6 + 6 − 28 = −8: water returns to the blood and carries away metabolic waste.",
   "tags": [
    "capillary - venous end"
   ],
   "level": "recall",
   "sec": "s3",
   "notes": [
    "",
    "At the arterial end the flow is a positive filtration of +7.",
    "The arrow marks a place on the vessel, not a formula.",
    "The arrow marks the end of the vessel and not the tissue space."
   ],
   "miss": [
    null,
    "capillary-ends",
    "capillary-ends",
    "capillary-ends"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-fluid-transfers/13.webp",
     "lec": "Fluid transfers in the organism",
     "n": 13
    }
   ]
  },
  {
   "q": "The arrow in the figure indicates which compartment?",
   "target": "int",
   "options": [
    "Interstitial compartment",
    "Venous segment",
    "Arterial segment",
    "Starling equation"
   ],
   "answer": 0,
   "why": "The interstitial compartment has a hydrostatic pressure of about 6 mmHg and a low oncotic pressure of about 6 mmHg because it holds little protein.",
   "tags": [
    "interstitium - pressures"
   ],
   "level": "recall",
   "sec": "s3",
   "notes": [
    "",
    "The venous segment is part of the capillary.",
    "The arterial segment is part of the capillary.",
    "The box lists pressures of 6 mmHg, not a formula."
   ],
   "miss": [
    null,
    "capillary-ends",
    "capillary-ends",
    "capillary-ends"
   ],
   "followUps": {}
  },
  {
   "q": "Which item does the arrow single out?",
   "target": "law",
   "options": [
    "Venous segment",
    "Interstitial compartment",
    "Starling equation",
    "Arterial segment"
   ],
   "answer": 2,
   "why": "The Starling equation is Φ = K·S·(P1 − P2 − π1 + π2): hydrostatic against oncotic pressure differences.",
   "tags": [
    "Starling equation"
   ],
   "level": "recall",
   "sec": "s1",
   "notes": [
    "The box holds a formula, not one end of the vessel.",
    "The box does not describe the tissue space.",
    "",
    "The box does not describe one end of the vessel."
   ],
   "miss": [
    "capillary-ends",
    "capillary-ends",
    null,
    "capillary-ends"
   ],
   "followUps": {}
  },
  {
   "q": "In a 60 kg adult, interstitial fluid is about 15% of body weight, which is about:",
   "options": [
    "12 L",
    "9 L",
    "24 L",
    "2.4 L"
   ],
   "answer": 1,
   "why": "Interstitial fluid is about 15% of body weight: 0.15 × 60 kg = 9 L. Intracellular is about 40%, plasma about 4%.",
   "tags": [
    "body water - interstitial volume"
   ],
   "level": "application",
   "sec": "s0",
   "notes": [
    "This takes 20%, the total extracellular water.",
    "",
    "This is the intracellular water at 40% of body weight.",
    "This takes 4%, the plasma water."
   ],
   "miss": [
    "body-water-volumes",
    null,
    "body-water-volumes",
    "body-water-volumes"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-fluid-transfers/04.webp",
     "lec": "Fluid transfers in the organism",
     "n": 4
    }
   ]
  },
  {
   "q": "Compared with an adult, total body water as a share of body weight is, in an infant:",
   "options": [
    "Lower, about 40%",
    "Higher, about 90%",
    "The same, about 60 to 65%",
    "Higher, about 75%"
   ],
   "answer": 3,
   "why": "Total body water is about 60 to 65% of weight in adults and about 75% in infants, decreasing with age.",
   "tags": [
    "body water - infants"
   ],
   "level": "recall",
   "sec": "s0",
   "notes": [
    "Total body water is highest in infants and decreases with age.",
    "Infants have about 75%, not 90%.",
    "This is the adult range; infants have more.",
    ""
   ],
   "miss": [
    "body-water-age",
    "body-water-age",
    "body-water-age",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-fluid-transfers/04.webp",
     "lec": "Fluid transfers in the organism",
     "n": 4
    }
   ]
  },
  {
   "q": "Between two compartments separated by a dialysis-like membrane, P1 = 30, P2 = 10, π1 = 5 and π2 = 20 mmHg, with K·S = 1. The flow from 1 to 2 is:",
   "options": [
    "15, from 1 to 2",
    "65, from 1 to 2",
    "35, from 1 to 2",
    "5, from 1 to 2"
   ],
   "answer": 2,
   "why": "Φ1→2 = K·S·(P1 − P2 − π1 + π2) = 30 − 10 − 5 + 20 = 35, positive, so from 1 to 2.",
   "tags": [
    "Starling equation - calculation"
   ],
   "level": "application",
   "sec": "s1",
   "notes": [
    "This leaves out π2 and so drops the pull from compartment 2.",
    "This adds all four pressures instead of using the signs.",
    "",
    "This gives the oncotic terms the wrong signs."
   ],
   "miss": [
    "starling-calculation",
    "starling-calculation",
    null,
    "starling-calculation"
   ],
   "followUps": {}
  },
  {
   "q": "Which factors give plasma its oncotic pressure of about 28 mmHg? Choose all that apply.",
   "options": [
    "The excluded volume of the globular proteins",
    "Their Donnan pressure",
    "The sodium concentration of the plasma",
    "The hydrostatic pressure of the capillary",
    "The molar concentration of the proteins, mainly albumin"
   ],
   "answers": [
    0,
    1,
    4
   ],
   "multi": true,
   "why": "Plasma oncotic pressure is due to macro-ions, the proteins, which act by their molar concentration, their excluded volume and their Donnan pressure.",
   "tags": [
    "plasma oncotic pressure - origin"
   ],
   "level": "understanding",
   "sec": "s1",
   "notes": [
    "",
    "",
    "Small ions cross the capillary wall, so they do not make an oncotic pressure.",
    "Hydrostatic pressure opposes oncotic pressure and is not part of it.",
    ""
   ],
   "miss": [
    null,
    null,
    "oncotic-determinants",
    "oncotic-determinants",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-fluid-transfers/07.webp",
     "lec": "Fluid transfers in the organism",
     "n": 7
    }
   ]
  },
  {
   "q": "In some pathological situations, plasma oncotic pressure can be raised by an intravenous injection of:",
   "options": [
    "Linear macromolecules",
    "Pure water",
    "Small diffusible ions",
    "A hypotonic saline"
   ],
   "answer": 0,
   "why": "Linear macromolecules stay in the plasma and have a large effect, so an IV injection can raise plasma oncotic pressure.",
   "tags": [
    "oncotic pressure - linear macromolecules"
   ],
   "level": "recall",
   "sec": "s1",
   "notes": [
    "",
    "Water would dilute the proteins and lower oncotic pressure.",
    "Small ions cross the capillary wall freely and do not raise oncotic pressure.",
    "This dilutes the plasma, so it cannot raise oncotic pressure."
   ],
   "miss": [
    null,
    "oncotic-raising",
    "oncotic-raising",
    "oncotic-raising"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-fluid-transfers/07.webp",
     "lec": "Fluid transfers in the organism",
     "n": 7
    }
   ]
  },
  {
   "q": "Between meals, the intestinal lumen has P1 = 2 and π1 = 0, and the capillary has P2 = 20 and π2 = 28 mmHg. Φ1→2 divided by K·S is:",
   "options": [
    "−10",
    "+10",
    "+50",
    "+30"
   ],
   "answer": 1,
   "why": "2 − 20 − 0 + 28 = 10, which is positive: water is absorbed from the lumen into the blood.",
   "tags": [
    "intestinal absorption - between meals"
   ],
   "level": "application",
   "sec": "s2",
   "notes": [
    "This reverses the sign of the whole expression.",
    "",
    "This adds P2 to the other terms instead of subtracting it.",
    "This leaves out P2."
   ],
   "miss": [
    "starling-calculation",
    null,
    "starling-calculation",
    "starling-calculation"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-fluid-transfers/09.webp",
     "lec": "Fluid transfers in the organism",
     "n": 9
    }
   ]
  },
  {
   "q": "During digestion the lumen pressure reaches 100 mmHg, with P2 = 20, π1 = 0 and π2 = 28 mmHg. Φ1→2 divided by K·S is:",
   "options": [
    "+148",
    "+72",
    "+52",
    "+108"
   ],
   "answer": 3,
   "why": "100 − 20 − 0 + 28 = 108: the full intestine drives optimal absorption.",
   "tags": [
    "intestinal absorption - digestion"
   ],
   "level": "application",
   "sec": "s2",
   "notes": [
    "This adds P2 instead of subtracting it.",
    "This ignores P2 and gives π2 the wrong sign.",
    "This gives π2 the wrong sign.",
    ""
   ],
   "miss": [
    "starling-calculation",
    "starling-calculation",
    "starling-calculation",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-fluid-transfers/10.webp",
     "lec": "Fluid transfers in the organism",
     "n": 10
    }
   ]
  },
  {
   "q": "The lumen has P1 = 2 and π1 = 0 mmHg, and plasma has π2 = 28 mmHg. Absorption stops when the capillary pressure P2 exceeds:",
   "options": [
    "30 mmHg",
    "20 mmHg",
    "26 mmHg",
    "28 mmHg"
   ],
   "answer": 0,
   "why": "Flow is zero when 2 − P2 − 0 + 28 = 0, so P2 = 30 mmHg; above it the flow turns negative.",
   "tags": [
    "intestinal congestion - threshold"
   ],
   "level": "application",
   "sec": "s2",
   "notes": [
    "",
    "This is the normal capillary pressure, at which absorption still works.",
    "This subtracts P1 from π2, a sign error.",
    "This equals the oncotic pressure alone and ignores the lumen pressure of 2."
   ],
   "miss": [
    null,
    "threshold-calculation",
    "threshold-calculation",
    "threshold-calculation"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-fluid-transfers/11.webp",
     "lec": "Fluid transfers in the organism",
     "n": 11
    }
   ]
  },
  {
   "q": "In intestinal congestion, diarrhoea can occur because:",
   "options": [
    "Plasma oncotic pressure rises so water is pulled into the lumen",
    "Proteins enter the lumen and raise its oncotic pressure",
    "Vasodilation raises capillary pressure until flow reverses into the lumen",
    "The lumen pressure rises sharply during digestion"
   ],
   "answer": 2,
   "why": "Vasodilation raises capillary hydrostatic pressure. Above about 30 mmHg the flow becomes negative: no absorption and exudation of water, giving diarrhoea.",
   "tags": [
    "intestinal congestion - diarrhoea"
   ],
   "level": "understanding",
   "sec": "s2",
   "notes": [
    "A higher plasma oncotic pressure would favour absorption, not secretion.",
    "Congestion acts through capillary hydrostatic pressure here.",
    "",
    "High lumen pressure favours absorption."
   ],
   "miss": [
    "congestion-mechanism",
    "congestion-mechanism",
    null,
    "congestion-mechanism"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-fluid-transfers/11.webp",
     "lec": "Fluid transfers in the organism",
     "n": 11
    }
   ]
  },
  {
   "q": "In a capillary with venous P = 20, interstitial P = 6 and π = 6 mmHg, plasma oncotic pressure falls to 20 mmHg. Φ at the venous end, divided by K·S, becomes:",
   "options": [
    "+12",
    "0",
    "+8",
    "−8"
   ],
   "answer": 1,
   "why": "20 − 6 + 6 − 20 = 0: the normal reabsorption of −8 is lost, so fluid is no longer drawn back into the blood at the venous end, favouring oedema.",
   "tags": [
    "capillary - hypoproteinaemia venous end"
   ],
   "level": "application",
   "sec": "s3",
   "notes": [
    "This gives the interstitial pressure and oncotic pressure the wrong signs.",
    "",
    "This reverses the sign of the whole expression.",
    "This is the normal value, with plasma oncotic pressure at 28 mmHg."
   ],
   "miss": [
    "starling-calculation",
    null,
    "starling-calculation",
    "edema-calculation"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-fluid-transfers/15.webp",
     "lec": "Fluid transfers in the organism",
     "n": 15
    }
   ]
  },
  {
   "q": "Which statements about water exchange across the capillary wall are correct? Choose all that apply.",
   "options": [
    "Interstitial oncotic pressure is higher than plasma oncotic pressure",
    "At the arterial end, water and small particles pass from blood to interstitium",
    "At the venous end, filtration continues and nutrients are delivered",
    "At the venous end, interstitial fluid returns to blood carrying metabolic waste"
   ],
   "answers": [
    1,
    3
   ],
   "multi": true,
   "why": "The arterial segment has Φ > 0, a nutritive effect; the venous segment has Φ < 0 and eliminates cell waste. Interstitial protein is low.",
   "tags": [
    "capillary exchange - both ends"
   ],
   "level": "understanding",
   "sec": "s3",
   "notes": [
    "Interstitial oncotic pressure is about 6 mmHg against 28 mmHg in plasma.",
    "",
    "The venous end has a negative flow, which brings fluid back to the blood.",
    ""
   ],
   "miss": [
    "capillary-ends",
    null,
    "capillary-ends",
    null
   ],
   "followUps": {}
  },
  {
   "q": "A patient with nephrotic syndrome loses protein in the urine and develops leg oedema. The capillary mechanism is:",
   "options": [
    "A rise in capillary hydrostatic pressure",
    "A fall in interstitial hydrostatic pressure to zero",
    "A rise in plasma oncotic pressure",
    "A fall in plasma oncotic pressure"
   ],
   "answer": 3,
   "why": "Hypoproteinaemia, as in nephrotic syndrome, malnutrition or liver failure, lowers plasma oncotic pressure, so fluid returns poorly at the venous end.",
   "tags": [
    "oedema - nephrotic syndrome"
   ],
   "level": "vignette",
   "sec": "s3",
   "notes": [
    "This mechanism is found in venous congestion and heart failure.",
    "Nephrotic syndrome loses plasma protein, so the change is in plasma oncotic pressure, not in interstitial hydrostatic pressure.",
    "Protein loss lowers oncotic pressure.",
    ""
   ],
   "miss": [
    "edema-causes",
    "edema-causes",
    "edema-causes",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-fluid-transfers/15.webp",
     "lec": "Fluid transfers in the organism",
     "n": 15
    }
   ]
  },
  {
   "q": "Which of these favour oedema? Choose all that apply.",
   "options": [
    "A fall in capillary hydrostatic pressure",
    "A raised plasma albumin level",
    "Venous congestion in heart failure",
    "Hypoproteinaemia",
    "Leakage of proteins through a more permeable capillary"
   ],
   "answers": [
    2,
    3,
    4
   ],
   "multi": true,
   "why": "Oedema follows low plasma oncotic pressure, raised capillary hydrostatic pressure, or protein leakage that raises interstitial oncotic pressure.",
   "tags": [
    "oedema - causes"
   ],
   "level": "understanding",
   "sec": "s3",
   "notes": [
    "Lower hydrostatic pressure reduces filtration out of the capillary.",
    "Higher albumin raises plasma oncotic pressure and holds water in.",
    "",
    "",
    ""
   ],
   "miss": [
    "edema-causes",
    "edema-causes",
    null,
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-fluid-transfers/15.webp",
     "lec": "Fluid transfers in the organism",
     "n": 15
    }
   ]
  },
  {
   "q": "Why can a more permeable capillary wall promote oedema?",
   "options": [
    "Proteins leak out and raise the interstitial oncotic pressure",
    "Capillary hydrostatic pressure falls to zero",
    "Water is drawn into the capillary from the tissue",
    "Plasma oncotic pressure rises as the wall is opened"
   ],
   "answer": 0,
   "why": "Increased capillary permeability lets proteins into the interstitial space, which raises interstitial oncotic pressure and holds water there.",
   "tags": [
    "oedema - capillary permeability"
   ],
   "level": "understanding",
   "sec": "s3",
   "notes": [
    "",
    "The mechanism is oncotic, with no hydrostatic fall.",
    "Higher interstitial oncotic pressure holds water in the tissue.",
    "Leaking proteins leave the plasma, so its oncotic pressure falls."
   ],
   "miss": [
    null,
    "edema-causes",
    "edema-causes",
    "edema-causes"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-fluid-transfers/16.webp",
     "lec": "Fluid transfers in the organism",
     "n": 16
    }
   ]
  },
  {
   "q": "In the renal capillary, P1 = 65 and π1 = 28 mmHg, and in the glomerular urine P2 = 10 and π2 = 0 mmHg. Pf = P1 − P2 − π1 + π2 is:",
   "options": [
    "+83 mmHg",
    "+27 mmHg",
    "+55 mmHg",
    "−27 mmHg"
   ],
   "answer": 1,
   "why": "65 − 10 − 28 + 0 = 27 mmHg, positive: ultrafiltration of plasma takes place.",
   "tags": [
    "glomerular filtration - pressure"
   ],
   "level": "application",
   "sec": "s4",
   "notes": [
    "This adds π1 to P1 instead of subtracting it.",
    "",
    "This leaves out the oncotic pressure of 28.",
    "This reverses the sign of the filtration pressure."
   ],
   "miss": [
    "starling-calculation",
    null,
    "starling-calculation",
    "starling-calculation"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-fluid-transfers/17.webp",
     "lec": "Fluid transfers in the organism",
     "n": 17
    }
   ]
  },
  {
   "q": "With P2 = 10, π1 = 28 and π2 = 0 mmHg, glomerular filtration stops if the capillary pressure P1 falls below:",
   "options": [
    "18 mmHg",
    "28 mmHg",
    "55 mmHg",
    "38 mmHg"
   ],
   "answer": 3,
   "why": "Pf = P1 − 10 − 28 = 0 gives P1 = 38 mmHg; below it Pf < 0, there is no filtration, no urine: anuria.",
   "tags": [
    "glomerular filtration - anuria threshold"
   ],
   "level": "application",
   "sec": "s4",
   "notes": [
    "This subtracts the urine pressure from the oncotic pressure.",
    "This equals the oncotic pressure alone and forgets the urine pressure.",
    "This subtracts P2 from the normal 65 mmHg.",
    ""
   ],
   "miss": [
    "threshold-calculation",
    "threshold-calculation",
    "threshold-calculation",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-fluid-transfers/19.webp",
     "lec": "Fluid transfers in the organism",
     "n": 19
    }
   ]
  },
  {
   "q": "Normal glomerular filtration produces about how much initial filtrate per day?",
   "options": [
    "18 L",
    "1800 L",
    "180 L",
    "1.8 L"
   ],
   "answer": 2,
   "why": "The glomeruli ultrafilter plasma into an initial filtrate free of macromolecules, about 180 L per day, most of which is reabsorbed by the tubules.",
   "tags": [
    "glomerular filtration - volume"
   ],
   "level": "recall",
   "sec": "s4",
   "notes": [
    "This is ten times too low for the volume filtered each day.",
    "This is ten times too high.",
    "",
    "This is nearer to the final urine volume than to the filtrate."
   ],
   "miss": [
    "renal-values",
    "renal-values",
    null,
    "renal-values"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-fluid-transfers/17.webp",
     "lec": "Fluid transfers in the organism",
     "n": 17
    }
   ]
  },
  {
   "q": "Which statements about the kidney are correct? Choose all that apply.",
   "options": [
    "The initial filtrate has an oncotic pressure of 28 mmHg",
    "The initial filtrate is free of macromolecules",
    "Tubules reabsorb small ions and glucose actively under hormonal control",
    "Filtration continues when blood pressure is very low",
    "Glomerular filtration is a passive diffusion phenomenon"
   ],
   "answers": [
    1,
    2,
    4
   ],
   "multi": true,
   "why": "Glomeruli passively ultrafilter plasma into a protein-free filtrate with π2 = 0; the tubules then reabsorb small ions and glucose actively under hormonal control.",
   "tags": [
    "kidney - glomeruli and tubules"
   ],
   "level": "understanding",
   "sec": "s4",
   "notes": [
    "The filtrate has no macromolecules, so its oncotic pressure is 0.",
    "",
    "",
    "Low blood pressure, with P1 below 38 mmHg, stops filtration.",
    ""
   ],
   "miss": [
    "renal-values",
    null,
    null,
    "renal-values",
    null
   ],
   "followUps": {}
  },
  {
   "q": "In haemodialysis, the dialysis membrane does which of the following? Choose all that apply.",
   "options": [
    "Retains macromolecules",
    "Lets blood cells pass into the bath",
    "Retains urea in the blood",
    "Lets urea and creatinine leave the blood",
    "Retains blood cells"
   ],
   "answers": [
    0,
    3,
    4
   ],
   "multi": true,
   "why": "The dialysis membrane keeps blood cells and macromolecules in the blood and lets small molecules such as urea and creatinine out.",
   "tags": [
    "haemodialysis - membrane"
   ],
   "level": "recall",
   "sec": "s4",
   "notes": [
    "",
    "Blood cells are retained on the blood side.",
    "Urea and creatinine are small molecules and pass through.",
    "",
    ""
   ],
   "miss": [
    null,
    "dialysis-membrane",
    "dialysis-membrane",
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-fluid-transfers/20.webp",
     "lec": "Fluid transfers in the organism",
     "n": 20
    }
   ]
  },
  {
   "q": "The dialysis bath contains Na⁺ and K⁺ in order to:",
   "options": [
    "Prevent the patient's blood from losing these ions",
    "Remove sodium and potassium from the blood",
    "Raise the oncotic pressure of the bath",
    "Retain urea in the blood"
   ],
   "answer": 0,
   "why": "The bath has the usual Na⁺ and K⁺ so these small ions are not lost through the membrane, while urea and creatinine diffuse out.",
   "tags": [
    "haemodialysis - bath composition"
   ],
   "level": "understanding",
   "sec": "s4",
   "notes": [
    "",
    "The bath is meant to spare these ions, not to remove them.",
    "Ions do not generate an oncotic pressure.",
    "Urea is meant to leave the blood across the membrane."
   ],
   "miss": [
    null,
    "dialysis-bath",
    "dialysis-bath",
    "dialysis-bath"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-fluid-transfers/20.webp",
     "lec": "Fluid transfers in the organism",
     "n": 20
    }
   ]
  },
  {
   "q": "Which body structure behaves as a semipermeable barrier rather than as a dialysis one?",
   "options": [
    "The intestinal villi",
    "The capillary wall",
    "The glomerular barrier",
    "The red blood cell membrane"
   ],
   "answer": 3,
   "why": "Dialysis membranes, such as the capillary wall and intestinal villi, follow osmotic and hydrostatic pressures; red cell membranes behave as semipermeable.",
   "tags": [
    "membranes - semipermeable vs dialysis"
   ],
   "level": "recall",
   "sec": "s0",
   "notes": [
    "The intestinal villi act as a dialysis membrane.",
    "The capillary wall acts as a dialysis membrane.",
    "The glomerular barrier acts as a dialysis-like membrane, passing small molecules.",
    ""
   ],
   "miss": [
    "membrane-types",
    "membrane-types",
    "membrane-types",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/physics1-fluid-transfers/05.webp",
     "lec": "Fluid transfers in the organism",
     "n": 5
    }
   ]
  },
  {
   "q": "A stone blocks the urine outflow and the pressure in the glomerular urine rises from 10 to 40 mmHg. Capillary pressure stays 65 mmHg, plasma oncotic pressure 28 mmHg, and the filtrate has no protein. What happens to filtration?",
   "options": [
    "It increases, since the higher pressure drives water through faster",
    "It stops, since the net filtration pressure falls to about -3 mmHg",
    "It continues at 25 mmHg, from capillary pressure minus urine pressure",
    "Filtration continues at 27 mmHg, as arterial pressure is unchanged"
   ],
   "answer": 1,
   "why": "Filtration pressure is P1 - P2 - oncotic 1 + oncotic 2 = 65 - 40 - 28 + 0 = -3 mmHg. With no positive pressure there is no ultrafiltration. The kidney can stop filtering with a normal blood pressure when the back pressure is high enough.",
   "notes": [
    "The rise is on the receiving side, so it pushes back.",
    "",
    "Plasma oncotic pressure of 28 mmHg also holds water back.",
    "The pressure on the urine side opposes filtration and must be subtracted."
   ],
   "miss": [
    "pressure-side-confused",
    null,
    "forgets-oncotic",
    "ignores-p2"
   ],
   "tags": [
    "clinical-case",
    "Filtration pressure - urinary obstruction"
   ],
   "level": "application",
   "sec": "s4",
   "followUps": {
    "3": [
     {
      "q": "Which pressures oppose glomerular filtration?",
      "options": [
       "Urine-side hydrostatic pressure and plasma oncotic pressure",
       "Filtrate oncotic pressure only",
       "Capillary hydrostatic pressure only",
       "Capillary hydrostatic pressure together with filtrate oncotic pressure"
      ],
      "answer": 0,
      "why": "Water is pushed out by capillary pressure and held back by plasma proteins and the back pressure.",
      "notes": [
       "",
       "It would favour filtration, and it is zero.",
       "That is the driving force.",
       "The capillary pressure favours filtration."
      ],
      "tags": [
       "Glomerular filtration forces"
      ],
      "level": "understanding"
     }
    ]
   }
  },
  {
   "q": "In a patient with liver failure, plasma oncotic pressure has fallen to 15 mmHg. In the villi, capillary pressure is 20 mmHg, lumen oncotic pressure is zero, and lumen pressure is 2 mmHg between meals and 100 mmHg during digestion. Which statements are correct?",
   "options": [
    "During digestion, water is still absorbed",
    "Absorption is unaffected, since the capillary pressure is normal",
    "Between meals, water is still absorbed under a smaller force",
    "Between meals, water now moves out into the lumen",
    "The low protein level can favour diarrhoea"
   ],
   "answers": [
    0,
    3,
    4
   ],
   "multi": true,
   "why": "The flow from lumen to blood follows P1 - P2 - oncotic 1 + oncotic 2. Between meals this is 2 - 20 + 15 = -3, so water leaks into the lumen. During digestion it is 100 - 20 + 15 = 95, still absorbing.",
   "notes": [
    "",
    "Plasma oncotic pressure is the force that pulls water in; its fall matters.",
    "2 - 20 + 15 is -3, which is negative: the direction has reversed.",
    "",
    ""
   ],
   "miss": [
    null,
    "ignores-oncotic",
    "sign-not-computed",
    null,
    null
   ],
   "tags": [
    "clinical-case",
    "Intestinal absorption - low albumin"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "2": [
     {
      "q": "With a normal plasma oncotic pressure, which change alone reverses intestinal water flow between meals?",
      "options": [
       "A fall in the villus capillary pressure to 10 mmHg",
       "A rise in capillary pressure above 30 mmHg",
       "A rise in plasma oncotic pressure",
       "A rise in lumen pressure"
      ],
      "answer": 1,
      "why": "With a normal oncotic pressure of 28, flow becomes negative once capillary pressure exceeds 30 mmHg.",
      "notes": [
       "That increases absorption.",
       "",
       "That increases absorption.",
       "That favours absorption."
      ],
      "tags": [
       "Intestinal flow - congestion"
      ],
      "level": "application"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/physics1-fluid-transfers/09.webp",
     "lec": "Fluid transfers in the organism",
     "n": 9
    }
   ]
  },
  {
   "q": "A dialysis bath is wrongly prepared: it contains sodium at the plasma level but no potassium, and some urea has been added at the patient's plasma level. Which consequences are expected?",
   "options": [
    "Urea will still leave, since the membrane is permeable to it",
    "The patient's blood will lose potassium into the bath",
    "Urea will not be removed on balance",
    "Potassium will stay in the blood, since the bath holds sodium",
    "Albumin will cross into the bath as the potassium leaves"
   ],
   "answers": [
    1,
    2
   ],
   "multi": true,
   "why": "Small solutes cross the dialysis membrane from high to low concentration. With no potassium outside, potassium leaves the blood. With urea at the same level on both sides there is no net urea transfer, so the main purpose of the session is lost. Proteins and cells are retained.",
   "notes": [
    "Permeability lets urea cross both ways; removal needs a higher level in blood than in the bath.",
    "",
    "",
    "Each solute follows its own gradient; sodium in the bath does not hold potassium back.",
    "The dialysis membrane holds back macromolecules whatever the ions do."
   ],
   "miss": [
    "permeable-means-removed",
    null,
    null,
    "ions-interchangeable",
    "dialysis-passes-protein"
   ],
   "tags": [
    "clinical-case",
    "Haemodialysis bath composition"
   ],
   "level": "application",
   "sec": "s4",
   "followUps": {
    "0": [
     {
      "q": "What must the bath contain to remove urea well?",
      "options": [
       "Albumin to attract urea",
       "Urea at a higher level than plasma",
       "Urea at the plasma level",
       "No urea at all"
      ],
      "answer": 3,
      "why": "A solute is removed when the bath holds less of it than the blood.",
      "notes": [
       "The gradient of urea itself drives removal.",
       "Urea would then enter the blood.",
       "There would be no net transfer.",
       ""
      ],
      "tags": [
       "Dialysis gradient"
      ],
      "level": "understanding"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/physics1-fluid-transfers/20.webp",
     "lec": "Fluid transfers in the organism",
     "n": 20
    }
   ]
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>The Starling equation across a dialysing membrane</strong>: <strong>Φ₁→₂ = K·S·(P₁ − P₂ − π₁ + π₂)</strong> — a <strong>positive</strong> value means flow from 1 to 2. Across a dialysing membrane the acting osmotic pressure is <strong>the oncotic pressure only</strong>, since the small solutes cross freely."
  },
  {
   "t": "note",
   "html": "<strong>The compartments in a 70 kg adult</strong>: <strong>intracellular about 28 L (40%)</strong>, <strong>interstitial 10 to 11 L (15%)</strong>, <strong>plasma about 3 L (4%)</strong>, lymph 1 to 2%."
  },
  {
   "t": "note",
   "html": "<strong>Plasma oncotic pressure is built from three things</strong>: the proteins' <strong>molar concentration</strong> (albumin above all), their <strong>excluded volume</strong>, and their <strong>Donnan pressure</strong> — about <strong>28 mmHg at 37 °C</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>Intestinal absorption is Starling again</strong>: between meals <strong>2 − 20 − 0 + 28 = +10</strong>, absorption; during digestion the luminal pressure rises and it becomes <strong>+108</strong>, optimal. But if the <strong>capillary pressure passes about 30 mmHg</strong> the sum turns negative: <strong>no absorption, water exudes — diarrhoea</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>The four mechanisms of oedema</strong>: <strong>sodium retention</strong> in kidney failure · <strong>low plasma oncotic pressure</strong> — malnutrition, liver failure, nephrotic syndrome · <strong>high capillary hydrostatic pressure</strong> — venous congestion in heart failure or compression · <strong>raised permeability</strong>, proteins leaking out and raising the interstitial oncotic pressure."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Distribution of body water?",
   "back": "Intracellular ≈ 40% (28 L); extracellular ≈ 20-21%: interstitial ≈ 15% (10-11 L), plasma ≈ 4% (3 L), lymph 1-2%."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Starling equation?",
   "back": "Φ₁→₂ = K·S·(P₁ − P₂ − π₁ + π₂): hydrostatic minus oncotic pressure differences."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Intestinal absorption of water?",
   "back": "Between meals: 2 − 20 − 0 + 28 = +10 (absorption); digestion: +108; congestion (capillary P > 30): reversal, diarrhoea."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Capillary exchange values?",
   "back": "Arterial end: 35 − 6 + 6 − 28 = +7 (filtration). Venous end: 20 − 6 + 6 − 28 = −8 (reabsorption)."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Causes of oedema by Starling forces?",
   "back": "Raised capillary hydrostatic pressure (heart failure, venous congestion) or lowered plasma oncotic pressure (hypoalbuminaemia)."
  },
  {
   "id": "img-art",
   "type": "image",
   "target": "art",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Arterial segment. 35 − 6 + 6 − 28 = +7 mmHg: water and small solutes leave the blood (nutritive effect)."
  },
  {
   "id": "img-ven",
   "type": "image",
   "target": "ven",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Venous segment. 20 − 6 + 6 − 28 = −8 mmHg: water returns to the blood, carrying metabolic waste."
  },
  {
   "id": "img-int",
   "type": "image",
   "target": "int",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Interstitial compartment. Low hydrostatic (≈ 6 mmHg) and oncotic (≈ 6 mmHg) pressures."
  },
  {
   "id": "img-law",
   "type": "image",
   "target": "law",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Starling equation. Net flow set by hydrostatic minus oncotic pressure differences across a dialysis-like membrane."
  }
 ],
 "deeper": [
  {
   "title": "Why capillaries both feed and drain tissues",
   "html": "<p>Blood pressure falls along the capillary from about 35 to 20 mmHg while the oncotic pressure of plasma proteins stays near 28 mmHg. At the arterial end pressure wins and fluid carrying nutrients leaves; at the venous end oncotic pull wins and fluid carrying waste returns. The small excess left behind is collected by lymphatics.</p><p class='src'>Source: the lecture's capillary exchange calculation.</p>"
  }
 ],
 "resources": [
  {
   "title": "Capillary exchange (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/human-biology/circulatory-pulmonary/v/capillary-fluid-exchange",
   "kind": "Video",
   "why": "Starling forces explained.",
   "note": ""
  },
  {
   "title": "Edema (NCBI StatPearls)",
   "url": "https://www.ncbi.nlm.nih.gov/books/NBK537065/",
   "kind": "Book",
   "why": "Mechanisms of oedema.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Capillary exchange (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/human-biology/circulatory-pulmonary/v/capillary-fluid-exchange"
  },
  {
   "name": "Edema (NCBI StatPearls)",
   "url": "https://www.ncbi.nlm.nih.gov/books/NBK537065/"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": "low",
  "target": 26,
  "styleNote": "Original questions from the lecture slides only: short stems, 4 options, some choose-all; wrong options swap the sign of a flow, a hydrostatic and an oncotic term, or the cause of oedema. Calculations: Starling flow in the intestine, capillary and glomerulus, with their thresholds."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["physics1-circulation"] = {
 "id": "physics1-circulation",
 "subject": "physics1",
 "group": "Membranes and major functions",
 "title": "Biophysics of the blood circulation",
 "sourceFile": "Biophysics of the blood circulation (Physics, Pr. Ghfir)",
 "sourceUrl": "https://drive.google.com/file/d/1C-iyVxMURGC5K78OfaXdHoyCeO2ytkMy/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Pump, fluid and conduits",
   "html": "<p>The circulation is a closed circuit with three actors: the <strong>heart</strong> (pump), the <strong>blood</strong> (fluid) and the <strong>vessels</strong> (closed conduits). It is a convection movement of blood and the heart supplies the energy. Its aims are to bring oxygen and nutrients and to remove metabolic waste, both adjusted to the needs and activity level of the organs.</p><p>The heart is a <strong>double pump</strong> separated by the interatrial and interventricular <strong>septa</strong>; atria, ventricles and vessels communicate through <strong>valves</strong> (tricuspid and mitral between atrium and ventricle; aortic and pulmonary sigmoid valves at the outflow).</p><table><tr><th>Pump</th><th>Circulation</th><th>Route</th></tr><tr><td>Right heart</td><td>Pulmonary</td><td>Venae cavae → right atrium → right ventricle → pulmonary artery → lungs (oxygenation)</td></tr><tr><td>Left heart</td><td>Systemic</td><td>Pulmonary veins → left atrium → left ventricle → aorta → organs</td></tr></table>"
  },
  {
   "id": "s1",
   "title": "Blood and flow laws",
   "html": "<p>Blood is a real fluid: a <strong>suspension of cells in plasma</strong> and a <strong>non-Newtonian</strong> fluid. Its viscosity increases in small vessels because red cells <strong>agglomerate reversibly</strong>. Vessels are elastic and turn <strong>pulsatile</strong> (discontinuous) flow into <strong>continuous</strong> flow. From the heart to the periphery the pressure <strong>falls progressively</strong>.</p><p><strong>Poiseuille</strong> (laminar flow): <strong>Q = ΔP·π·r⁴ / (8·η·l)</strong>, so resistance = 8ηl/πr⁴. Flow is proportional to ΔP and r⁴, inversely to η and l. Halving r divides flow by 16; doubling η at constant flow needs double ΔP. A sustained rise in viscosity (<strong>polycythaemia</strong>) tends to lower cardiac output; to keep the flow the circulation raises the pressure, which can lead to <strong>hypertension</strong>.</p><table><tr><th>Vessels</th><th>Flow behaviour</th></tr><tr><td>Large (aorta)</td><td>Turbulent because of high velocity; R<sub>aorta</sub> ≈ 4,500</td></tr><tr><td>Medium</td><td>Laminar at low velocity; plasma layer at the periphery, cells central</td></tr><tr><td>Capillaries</td><td>Red cells forced into a single file</td></tr></table><p><strong>Reynolds number R = ρvr/η</strong>: turbulence is favoured by higher density, velocity and radius, and by lower viscosity.</p><p><strong>Bernoulli</strong> is energy conservation: <strong>ρgh + ½ρv² + P = constant</strong>, with ρgh the potential energy, ½ρv² the kinetic energy and P the pressure energy (per unit volume).</p><table><tr><th>Situation</th><th>Velocity</th><th>Pressure</th><th>Sign</th></tr><tr><td>Stenosis (narrowing)</td><td>↑</td><td>↓</td><td>Turbulence: murmur (audible) and thrill (palpable vibration)</td></tr><tr><td>Aneurysm (dilation)</td><td>↓</td><td>↑</td><td>Pressure rise in the dilated segment</td></tr></table>"
  },
  {
   "id": "s2",
   "title": "Velocity, section, Laplace and venous obstruction",
   "html": "<p>Vessels branch into ever smaller and far more numerous vessels. Each caliber falls, but the <strong>number</strong> rises so much that the <strong>total cross-section S</strong> increases from the aorta to the <strong>capillaries</strong> (maximum) and then falls toward the venae cavae. By continuity <strong>Q = S·v</strong>: at constant flow, a tenfold larger section gives a tenfold lower velocity. Velocity therefore <strong>falls from the aorta to the capillaries</strong>, favouring exchanges, and rises again toward the venae cavae.</p><p><strong>Laplace</strong> (cylindrical vessel): <strong>P = T/r</strong>, so T = P·r. At equal pressure a wider vessel carries more wall tension; vessels expand when pressure rises.</p><p><strong>Blood pressure</strong> oscillates between a maximum in systole and a minimum in diastole. The WHO considers it normal while systolic is <strong>below 140 mmHg</strong> and diastolic <strong>below 90 mmHg</strong>; a persistently higher pressure is <strong>hypertension</strong>.</p><p><strong>Venous obstruction</strong> (clot, or external compression, reducing the lumen): pressure rises upstream, the vein dilates and fluid leaves the vascular sector into the interstitium: <strong>oedema</strong>.</p>"
  },
  {
   "id": "s3",
   "title": "Cardiac work",
   "html": "<p>Cardiac work is the energy the heart uses to pump blood at the pressure and flow the body needs: <strong>Wc = P·V</strong>. It is chiefly the work of the <strong>left ventricle</strong> ejecting blood into the aorta. The energy supplied splits into <strong>mechanical energy</strong> that propels the blood and <strong>heat</strong> from blood friction. Overall work = mechanical work WM + work of myocardial tension WT (formulas not readable in the source). Example: 12 kPa × 75 mL = 12 000 Pa × 75×10⁻⁶ m³ = 0.9 J.</p><table><tr><th>Quantity</th><th>Value</th></tr><tr><td>Mechanical efficiency</td><td>about 3% at rest, about 15% in exercise</td></tr><tr><td>Total power at rest</td><td>1.3 W: 1.1 W left ventricle, 0.2 W right ventricle</td></tr><tr><td>Power in exertion</td><td>sextupled, 6 × 1.3 = 7.8 W</td></tr></table><p>The <strong>pressure-volume diagram</strong> plots ventricular volume and pressure over a cardiac cycle and models the mechanical work of the heart.</p><table><tr><th>Segment</th><th>Phase</th><th>Event</th></tr><tr><td>AB</td><td>Filling</td><td>Volume rises at constant pressure</td></tr><tr><td>BC</td><td>Isovolumetric contraction</td><td>Pressure rises, volume constant</td></tr><tr><td>CD</td><td>Ejection</td><td>Blood leaves into the aorta</td></tr><tr><td>DA</td><td>Isovolumetric relaxation</td><td>Muscle relaxes, pressure drops abruptly</td></tr></table>"
  },
  {
   "id": "s4",
   "title": "Cardiac output, ejection fraction and Starling",
   "html": "<table><tr><th>Quantity</th><th>Definition and value</th></tr><tr><td>Cardiac output</td><td>HR × SV; about 5 L/min in a resting adult (for example 100 beats × 50 mL = 5000 mL/min)</td></tr><tr><td>Stroke volume SV</td><td>EDV − ESV (end-diastolic minus end-systolic volume)</td></tr><tr><td>LVEF</td><td>(EDV − ESV)/EDV; normal 55 to 70%, for example (120 − 48)/120 = 60%</td></tr></table><p>LVEF is measured by ultrasound or isotopic ventriculography. A fall signals damage to the heart muscle with lower output and possible <strong>heart failure</strong>.</p><p><strong>Starling curve</strong>: SV is related to EDV. <strong>Below the critical volume CV</strong> any rise in EDV raises SV, up to a maximum at CV. <strong>Beyond CV</strong> more filling no longer increases ejection: <strong>decompensation</strong>, with SV falling as EDV rises.</p><p><strong>Aortic insufficiency</strong>: blood flows back from the aorta into the left ventricle <strong>during diastole</strong>, raising EDV; the muscle responds along the Starling curve. Laplace for the ventricle: P = T·(1/R₁ + 1/R₂), so T = P/(1/R₁ + 1/R₂). If the ventricle dilates the radii increase, so to keep the same P the tension must be higher: the wall thickens (<strong>ventricular hypertrophy</strong>). If dilation continues, hypertrophy no longer suffices and <strong>heart failure</strong> follows.</p>"
  },
  {
   "id": "s5",
   "title": "Pascal's law and measuring blood pressure",
   "html": "<p>Pressure varies with height: <strong>Δp = ρg·Δh</strong>, with blood ρ = 1060 kg/m³ and g = 9.8 m/s². Standing, arterial pressure depends on level; lying down all points are at nearly the same height.</p><table><tr><th>Site (standing)</th><th>Height</th><th>Pressure</th></tr><tr><td>Brain</td><td>0.5 m above the heart</td><td>13.5 − 1060×9.8×0.5 ≈ 13.5 − 5.2 = 8.3 kPa</td></tr><tr><td>Heart</td><td>1.3 m above the ground</td><td>13.5 kPa</td></tr><tr><td>Feet</td><td>1.3 m below the heart</td><td>13.5 + 13.5 = 27 kPa</td></tr></table><p>Lying down, head-to-feet variation is only about <strong>0.1 kPa</strong>. Blood pressure should be measured <strong>at heart level or lying down, at rest</strong>.</p>"
  }
 ],
 "exam": [
  "Circulation: heart (pump), blood (fluid), vessels (closed conduits).",
  "Right heart: pulmonary circulation; left heart: systemic.",
  "Blood is non-Newtonian.",
  "Poiseuille: Q = πr⁴ΔP/(8ηL); ↑ viscosity → ↑ pressure (hypertension).",
  "Reynolds R = ρvr/η: aorta ≈ 4,500 (turbulent); medium vessels laminar.",
  "Bernoulli: P + ρgh + ½ρv² = const.",
  "Stenosis: v ↑, P ↓ → murmur, thrill. Aneurysm: v ↓, P ↑.",
  "Total section maximal in capillaries → lowest velocity.",
  "Laplace: T = P·r; larger radius, more tension."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Physical laws of the circulation",
   "caption": "From heart to capillaries and back. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs>",
   "parts": {
    "pois": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"20\" y=\"40\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Poiseuille: Q = πr⁴ΔP/8ηL",
      "(resistance ∝ η/r⁴)"
     ],
     "lx": 130,
     "ly": 68
    },
    "bern": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"260\" y=\"40\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Bernoulli: P + ρgh + ½ρv²",
      "= constant"
     ],
     "lx": 370,
     "ly": 68
    },
    "rey": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"500\" y=\"40\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Reynolds R = ρvr/η:",
      "laminar vs turbulent"
     ],
     "lx": 610,
     "ly": 68
    },
    "cont": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"120\" y=\"170\" width=\"240\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Total section ↑ to capillaries",
      "→ velocity ↓ (exchanges)"
     ],
     "lx": 240,
     "ly": 198
    },
    "lap": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"420\" y=\"170\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Laplace: T = P·r",
      "(wall tension)"
     ],
     "lx": 530,
     "ly": 198
    }
   },
   "arrows": {
    "pois": [
     {
      "t": [
       20,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "bern": [
     {
      "t": [
       260,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "rey": [
     {
      "t": [
       500,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "cont": [
     {
      "t": [
       120,
       178
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "lap": [
     {
      "t": [
       420,
       178
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ]
   }
  }
 },
 "mcqs": [
  {
   "q": "The right and left heart pumps are kept apart by the:",
   "options": [
    "Interatrial and interventricular septa",
    "Mitral and tricuspid valves",
    "Aortic and sigmoid valves",
    "Superior and inferior venae cavae"
   ],
   "answer": 0,
   "why": "The heart is a double pump: the septa separate the right pump from the left, and valves let atria, ventricles and vessels communicate.",
   "slides": [
    {
     "src": "files/slides/physics1-circulation/06.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 6
    },
    {
     "src": "files/slides/physics1-circulation/08.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 8
    }
   ],
   "notes": [
    "",
    "The atrioventricular valves connect each atrium to its ventricle; they do not separate the two pumps.",
    "These valves guard the outflow of the ventricles; they are not the partition between the pumps.",
    "The venae cavae bring blood back to the right atrium and are not a partition."
   ],
   "tags": [
    "heart - double pump"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    null,
    "valves-as-septum",
    "valves-as-septum",
    "vessels-as-septum"
   ]
  },
  {
   "q": "Parts of the route taken once blood has come back from the lungs:",
   "options": [
    "Right ventricle to pulmonary artery",
    "Venae cavae to right atrium",
    "Left atrium to left ventricle",
    "Left ventricle to aorta"
   ],
   "answers": [
    2,
    3
   ],
   "multi": true,
   "why": "Oxygenated blood returns by the pulmonary veins to the left atrium, passes to the left ventricle and leaves by the aorta to the organs: the systemic circulation.",
   "slides": [
    {
     "src": "files/slides/physics1-circulation/08.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 8
    }
   ],
   "notes": [
    "This step sends blood to the lungs, before it is oxygenated.",
    "This is venous return to the right heart, which comes before the lungs.",
    "",
    ""
   ],
   "tags": [
    "heart - systemic circulation"
   ],
   "level": "understanding",
   "sec": "s0",
   "miss": [
    "pulmonary-vs-systemic",
    "pulmonary-vs-systemic",
    null,
    null
   ]
  },
  {
   "q": "The viscosity of blood increases in small vessels because of:",
   "options": [
    "A higher concentration of plasma proteins",
    "Loss of water through the vessel wall",
    "Irreversible clotting of fibrinogen",
    "Reversible agglomeration of red cells"
   ],
   "answer": 3,
   "why": "Blood is a suspension of cells in plasma and a non-Newtonian fluid: its viscosity depends on flow conditions and rises in small vessels as red cells agglomerate reversibly.",
   "slides": [
    {
     "src": "files/slides/physics1-circulation/09.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 9
    }
   ],
   "notes": [
    "Plasma composition does not change along the vessel; red cells aggregate.",
    "Blood does not lose water in this way; the rise is due to cell agglomeration.",
    "The agglomeration of red cells in small vessels is reversible, not clotting.",
    ""
   ],
   "tags": [
    "blood - non-Newtonian"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "viscosity-cause",
    "viscosity-cause",
    "viscosity-cause",
    null
   ]
  },
  {
   "q": "Radius of a vessel is halved, with pressure difference, viscosity and length unchanged. Laminar flow becomes:",
   "options": [
    "One half of its value",
    "One quarter of its value",
    "One sixteenth of its value",
    "One eighth of its value"
   ],
   "answer": 2,
   "why": "Poiseuille: Q = ΔP·π·r⁴/8ηl. Halving r multiplies flow by (1/2)⁴ = 1/16.",
   "slides": [
    {
     "src": "files/slides/physics1-circulation/10.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 10
    }
   ],
   "notes": [
    "Halving the flow is the effect of doubling the viscosity; halving the radius has a far larger effect because radius enters to the fourth power.",
    "This uses r squared; Poiseuille's law has r to the fourth power.",
    "",
    "This uses r cubed; the exponent in Poiseuille's law is 4."
   ],
   "tags": [
    "Poiseuille - radius exponent"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "poiseuille-exponent",
    "poiseuille-exponent",
    null,
    "poiseuille-exponent"
   ]
  },
  {
   "q": "Blood viscosity doubles while the radius and length of a vessel are unchanged. To keep the same flow the pressure difference must:",
   "options": [
    "Double",
    "Stay unchanged",
    "Increase fourfold",
    "Be halved"
   ],
   "answer": 0,
   "why": "Q = ΔP·π·r⁴/8ηl: at constant Q, ΔP is proportional to η. This is why polycythaemia raises blood pressure.",
   "slides": [
    {
     "src": "files/slides/physics1-circulation/10.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 10
    }
   ],
   "notes": [
    "",
    "With higher viscosity the same ΔP gives half the flow.",
    "Flow depends on ΔP/η directly, so doubling η needs a doubled ΔP, not a fourfold one.",
    "Flow varies inversely with viscosity, so more pressure is needed, not less."
   ],
   "tags": [
    "Poiseuille - viscosity and pressure"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    null,
    "poiseuille-direction",
    "poiseuille-exponent",
    "poiseuille-direction"
   ]
  },
  {
   "q": "A vessel has both its length and its radius doubled, with viscosity unchanged. Its resistance to laminar flow becomes:",
   "options": [
    "Double its value",
    "One eighth of its value",
    "One half of its value",
    "One sixteenth of its value"
   ],
   "answer": 1,
   "why": "Poiseuille: resistance = 8ηl/πr⁴. Doubling l doubles it and doubling r divides it by 2⁴ = 16, so the net effect is 2/16 = 1/8.",
   "slides": [
    {
     "src": "files/slides/physics1-circulation/10.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 10
    }
   ],
   "notes": [
    "This counts the length effect alone and ignores the radius, which enters to the fourth power.",
    "",
    "This uses r squared instead of r to the fourth power.",
    "This counts the radius effect alone and ignores the doubled length."
   ],
   "tags": [
    "Poiseuille - resistance",
    "length and radius"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "radius omitted",
    null,
    "wrong exponent",
    "length omitted"
   ]
  },
  {
   "q": "From the heart toward the periphery the blood pressure:",
   "options": [
    "Falls, then rises again at the capillaries",
    "Stays equal along the whole circuit",
    "Rises progressively",
    "Falls progressively"
   ],
   "answer": 3,
   "why": "As blood flows from the heart to the periphery, pressure decreases because of resistance to flow.",
   "notes": [
    "There is no rise at the capillaries; pressure keeps falling to the veins.",
    "Resistance to flow makes pressure fall with distance from the heart.",
    "Energy is lost along the vessels, so pressure falls.",
    ""
   ],
   "tags": [
    "circulation - pressure gradient"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "pressure-direction",
    "pressure-direction",
    "pressure-direction",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-circulation/11.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 11
    }
   ]
  },
  {
   "q": "Vessels are elastic conduits. Their elasticity changes the pulsatile flow leaving the heart into:",
   "options": [
    "Flow at higher peak velocity",
    "Retrograde flow in the arteries",
    "Continuous steady flow",
    "Turbulent flow of constant velocity"
   ],
   "answer": 2,
   "why": "Vessels allow the transition from pulsatile (discontinuous) flow to steady (continuous) flow.",
   "notes": [
    "The pulses are damped, so peaks are smoothed rather than raised.",
    "Blood does not flow backward; the elastic wall stores and returns energy.",
    "",
    "Elasticity smooths the pulses; it does not create turbulence."
   ],
   "tags": [
    "vessels - elasticity"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "elasticity-effect",
    "elasticity-effect",
    null,
    "elasticity-effect"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-circulation/11.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 11
    }
   ]
  },
  {
   "q": "Which pairings of vessel size and flow behaviour are right?",
   "options": [
    "Large vessels: turbulent flow at high velocity",
    "Capillaries: red cells tumbling freely in every direction",
    "Capillaries: red cells in single file",
    "Medium vessels: cells at the periphery and plasma centrally"
   ],
   "answers": [
    0,
    2
   ],
   "multi": true,
   "why": "Large vessels: turbulence from high velocity. Medium vessels: laminar flow, plasma peripheral, cells central. Capillaries: red cells in single file.",
   "slides": [
    {
     "src": "files/slides/physics1-circulation/12.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 12
    }
   ],
   "notes": [
    "",
    "Capillaries are so narrow that red cells are forced into a single file.",
    "",
    "In medium vessels the plasma layer is peripheral and the cells are central."
   ],
   "tags": [
    "flow regimes by vessel size"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    "flow-profile",
    null,
    "flow-profile"
   ]
  },
  {
   "q": "With R = ρvr/η, which changes make turbulence more likely?",
   "options": [
    "Lower blood density",
    "Larger vessel radius",
    "Higher blood velocity",
    "Higher blood viscosity"
   ],
   "answers": [
    1,
    2
   ],
   "multi": true,
   "why": "R = ρvr/η rises with density, velocity and radius and falls with viscosity; the aorta, with high velocity and wide radius, has R of about 4500.",
   "slides": [
    {
     "src": "files/slides/physics1-circulation/12.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 12
    },
    {
     "src": "files/slides/physics1-circulation/14.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 14
    }
   ],
   "notes": [
    "Density is in the numerator, so a lower ρ lowers the Reynolds number.",
    "",
    "",
    "Viscosity is in the denominator, so a higher η lowers the Reynolds number."
   ],
   "tags": [
    "Reynolds number - factors"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "reynolds-direction",
    null,
    null,
    "reynolds-direction"
   ]
  },
  {
   "q": "In Bernoulli's equation ρgh + ½ρv² + P = constant, the term ½ρv² is the:",
   "options": [
    "Kinetic energy per unit volume",
    "Potential energy per unit volume",
    "Pressure energy per unit volume",
    "Energy lost as heat by friction"
   ],
   "answer": 0,
   "why": "Bernoulli expresses conservation of energy: potential energy ρgh, kinetic energy ½ρv² and pressure energy P add up to a constant.",
   "slides": [
    {
     "src": "files/slides/physics1-circulation/13.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 13
    }
   ],
   "notes": [
    "",
    "Potential energy is the ρgh term, which depends on height.",
    "Pressure energy is the P term itself.",
    "Bernoulli's equation expresses energy conservation without a friction term."
   ],
   "tags": [
    "Bernoulli - terms"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "bernoulli-terms",
    "bernoulli-terms",
    "bernoulli-terms"
   ]
  },
  {
   "q": "At a stenosis, compared with the vessel upstream:",
   "options": [
    "Velocity falls and pressure rises",
    "Velocity and pressure both rise",
    "Velocity and pressure both fall",
    "Velocity rises and pressure falls"
   ],
   "answer": 3,
   "why": "Narrowing forces the same flow through a smaller section: velocity rises, and by Bernoulli pressure falls.",
   "slides": [
    {
     "src": "files/slides/physics1-circulation/14.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 14
    }
   ],
   "notes": [
    "This is the situation in an aneurysm, a dilation.",
    "With constant total energy, a rise in velocity must lower pressure.",
    "Kinetic energy rises in the narrow part, so velocity cannot fall.",
    ""
   ],
   "tags": [
    "stenosis - Bernoulli"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "stenosis-aneurysm-swap",
    "bernoulli-direction",
    "bernoulli-direction",
    null
   ]
  },
  {
   "q": "Which of these are true of an aneurysm, a vascular dilation?",
   "options": [
    "Flow velocity decreases there",
    "Flow velocity increases through the dilation",
    "Murmur and thrill are its typical signs",
    "Pressure increases in the dilated segment"
   ],
   "answers": [
    0,
    3
   ],
   "multi": true,
   "why": "By Bernoulli, a wider segment has lower velocity and so higher pressure; the reverse occurs in a stenosis.",
   "slides": [
    {
     "src": "files/slides/physics1-circulation/13.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 13
    }
   ],
   "notes": [
    "",
    "A wider section lowers velocity; velocity rises in a stenosis.",
    "Murmur and thrill are described for a stenosis, where velocity rises.",
    ""
   ],
   "tags": [
    "aneurysm - Bernoulli"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    "stenosis-aneurysm-swap",
    "stenosis-aneurysm-swap",
    null
   ]
  },
  {
   "q": "A stenosis creates turbulence with two signs. Which statement is right?",
   "options": [
    "Both are palpable and neither is audible",
    "The murmur is heard and the thrill is felt as a vibration",
    "The thrill is heard and the murmur is felt as a vibration",
    "Both are audible with a stethoscope only"
   ],
   "answer": 1,
   "why": "In a stenosis, pressure falls and velocity rises; this produces a murmur (audible) and a thrill (palpable vibrations).",
   "slides": [
    {
     "src": "files/slides/physics1-circulation/14.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 14
    }
   ],
   "notes": [
    "The murmur is audible.",
    "",
    "The two are swapped: the murmur is the audible sign.",
    "The thrill is a palpable vibration."
   ],
   "tags": [
    "stenosis - murmur and thrill"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "murmur-thrill",
    null,
    "murmur-thrill",
    "murmur-thrill"
   ]
  },
  {
   "q": "The total cross-section of the vascular bed increases from the aorta to the capillaries although each branch is narrower. This is because:",
   "options": [
    "The wall of each branch becomes thinner",
    "Each branch is wider than its parent vessel",
    "Their number increases very markedly",
    "Blood volume increases at each branching"
   ],
   "answer": 2,
   "why": "Caliber falls, but the number of vessels rises so much that the overall section area is largest at the capillaries and falls again toward the vena cava.",
   "slides": [
    {
     "src": "files/slides/physics1-circulation/17.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 17
    }
   ],
   "notes": [
    "Wall thickness does not set the total lumen area.",
    "Caliber falls along the branches; the number increases.",
    "",
    "Volume flow stays the same; only the cross-section changes."
   ],
   "tags": [
    "vascular tree - section area"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "section-cause",
    "section-cause",
    null,
    "section-cause"
   ]
  },
  {
   "q": "With a constant flow, the total cross-section of the vascular bed increases tenfold from the aorta to the capillaries. The mean velocity becomes:",
   "options": [
    "One tenth of the aortic velocity",
    "Ten times the aortic velocity",
    "One hundredth of the aortic velocity",
    "The same as the aortic velocity"
   ],
   "answer": 0,
   "why": "Continuity: Q = S·v. At constant Q a tenfold larger S gives a tenfold lower v, which favours exchanges in the capillaries.",
   "slides": [
    {
     "src": "files/slides/physics1-circulation/17.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 17
    }
   ],
   "notes": [
    "",
    "This inverts the relation: Q = S·v means v falls when S rises.",
    "Velocity changes in the inverse ratio of the section, here by 10 and not 100.",
    "Velocity must change when the section changes at constant flow."
   ],
   "tags": [
    "continuity - velocity and section"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    null,
    "continuity-direction",
    "continuity-exponent",
    "continuity-direction"
   ]
  },
  {
   "q": "The pressure inside a cylindrical vessel is P = T/r, T being the wall tension. At the same pressure, doubling the radius makes the wall tension:",
   "options": [
    "Halve",
    "Quadruple",
    "Stay unchanged",
    "Double"
   ],
   "answer": 3,
   "why": "Laplace's law for a cylinder: P = T/r, so T = P·r. Wide vessels carry more tension at the same pressure.",
   "slides": [
    {
     "src": "files/slides/physics1-circulation/18.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 18
    }
   ],
   "notes": [
    "T = P·r, so tension grows with radius.",
    "Tension is proportional to r, not r squared.",
    "Tension depends on the radius at a given pressure.",
    ""
   ],
   "tags": [
    "Laplace - vessel tension"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "laplace-direction",
    "laplace-exponent",
    "laplace-direction",
    null
   ]
  },
  {
   "q": "A clot narrows a vein. Upstream of the obstruction:",
   "options": [
    "Pressure is unchanged and the vein dilates",
    "Pressure rises, the vein dilates and fluid leaves into the interstitium",
    "Pressure falls and the vein collapses",
    "Pressure rises and fluid passes from tissues into the vein"
   ],
   "answer": 1,
   "why": "Reducing the lumen of a vein raises the pressure upstream, dilating the vein and pushing fluid out into the interstitial sector: oedema.",
   "notes": [
    "Dilation results from the higher pressure.",
    "",
    "Obstruction raises pressure upstream because blood accumulates.",
    "The raised pressure pushes fluid out of the vessel, causing oedema."
   ],
   "tags": [
    "venous obstruction - oedema"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "venous-obstruction",
    null,
    "venous-obstruction",
    "venous-obstruction"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-circulation/21.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 21
    }
   ]
  },
  {
   "q": "According to the WHO, blood pressure is normal while the systolic and diastolic values stay below:",
   "options": [
    "140 mmHg and 90 mmHg",
    "160 mmHg and 100 mmHg",
    "120 mmHg and 80 mmHg",
    "130 mmHg and 85 mmHg"
   ],
   "answer": 0,
   "why": "WHO: systolic below 140 mmHg and diastolic below 90 mmHg is normal; a persistently higher pressure is hypertension.",
   "notes": [
    "",
    "These are above the thresholds that define hypertension.",
    "These are lower than the WHO limits quoted in the lecture.",
    "Not the limits given: they are 140 mmHg systolic and 90 mmHg diastolic."
   ],
   "tags": [
    "blood pressure - normal values"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "bp-values",
    "bp-values",
    "bp-values"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-circulation/19.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 19
    }
   ]
  },
  {
   "q": "A ventricle ejects 75 mL against a mean pressure of 12 kPa. Using Wc = P·V, the work is:",
   "options": [
    "900 J",
    "9 J",
    "0.9 J",
    "0.09 J"
   ],
   "answer": 2,
   "why": "Wc = P·V = 12 000 Pa × 75×10⁻⁶ m³ = 0.9 J.",
   "notes": [
    "This keeps kPa and mL without converting to pascals and cubic metres, so it is a thousandfold error.",
    "This slips a factor of ten: 12 000 Pa × 75×10⁻⁶ m³ gives 0.9 J.",
    "",
    "This is ten times too small."
   ],
   "tags": [
    "cardiac work - Wc = P V"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "unit-conversion",
    "unit-conversion",
    null,
    "unit-conversion"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-circulation/23.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 23
    }
   ]
  },
  {
   "q": "The cardiac work discussed in the lecture is chiefly the work of the:",
   "options": [
    "Right atrium filling the right ventricle",
    "Left atrium filling the left ventricle",
    "Right ventricle ejecting blood into the pulmonary artery",
    "Left ventricle ejecting blood into the aorta"
   ],
   "answer": 3,
   "why": "Cardiac work is the energy used to pump blood and is mainly that of the left ventricle against the aortic pressure.",
   "notes": [
    "Atrial filling adds little work compared with ejection into the aorta.",
    "Atrial filling adds little work compared with ventricular ejection.",
    "The right ventricle contributes only a small share of the power, 0.2 W.",
    ""
   ],
   "tags": [
    "cardiac work - left ventricle"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "work-side",
    "work-side",
    "work-side",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-circulation/23.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 23
    }
   ]
  },
  {
   "q": "At rest the total power of the heart is 1.3 W. If the power required is sextupled during exertion, it reaches:",
   "options": [
    "13 W",
    "7.8 W",
    "6.0 W",
    "2.6 W"
   ],
   "answer": 1,
   "why": "6 × 1.3 W = 7.8 W; at rest the 1.3 W is made of 1.1 W for the left ventricle and 0.2 W for the right.",
   "notes": [
    "This is a tenfold rise, not a sextupling.",
    "",
    "This is the factor six used as watts; the resting 1.3 W has to be multiplied by six.",
    "This is only a doubling of the resting value."
   ],
   "tags": [
    "cardiac power - exertion"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "power-arithmetic",
    null,
    "power-arithmetic",
    "power-arithmetic"
   ]
  },
  {
   "q": "The mechanical efficiency of the heart is estimated at:",
   "options": [
    "3% at rest, rising to about 15% in exercise",
    "15% at rest, falling to about 3% in exercise",
    "30% at rest, rising to about 50% in exercise",
    "3% both at rest and in exercise"
   ],
   "answer": 0,
   "why": "Most of the energy supplied is lost as heat from blood friction; mechanical efficiency is about 3% at rest and 15% during exercise.",
   "notes": [
    "",
    "The values are swapped: efficiency rises with exercise.",
    "These values are far too high; most energy is lost as heat.",
    "Efficiency rises in exercise, to about 15%."
   ],
   "tags": [
    "cardiac work - efficiency"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "efficiency-swap",
    "efficiency-values",
    "efficiency-swap"
   ]
  },
  {
   "q": "Which descriptions of the pressure-volume diagram are right?",
   "options": [
    "DA: ejection of blood into the aorta",
    "AB: volume increases at constant pressure",
    "CD: isovolumetric relaxation with abrupt fall in pressure",
    "BC: pressure rises with no change in volume"
   ],
   "answers": [
    1,
    3
   ],
   "multi": true,
   "why": "AB is filling, BC isovolumetric contraction, CD ejection and DA isovolumetric relaxation, when pressure drops abruptly.",
   "notes": [
    "DA is isovolumetric relaxation.",
    "",
    "CD is the ejection phase; the abrupt fall is DA.",
    ""
   ],
   "tags": [
    "pressure-volume diagram - phases"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "pv-phase",
    null,
    "pv-phase",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-circulation/25.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 25
    }
   ]
  },
  {
   "q": "A heart beats 100 times a minute with a stroke volume of 50 mL. The cardiac output is:",
   "options": [
    "0.5 L/min",
    "150 L/min",
    "50 L/min",
    "5 L/min"
   ],
   "answer": 3,
   "why": "Cardiac output = HR × SV = 100 × 50 mL = 5000 mL/min = 5 L/min, the usual resting value.",
   "notes": [
    "This misplaces the decimal: 100 × 50 mL is 5000 mL.",
    "This adds heart rate and stroke volume instead of multiplying.",
    "This is ten times too large.",
    ""
   ],
   "tags": [
    "cardiac output = HR x SV"
   ],
   "level": "application",
   "sec": "s4",
   "miss": [
    "unit-conversion",
    "formula-sum",
    "unit-conversion",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-circulation/28.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 28
    }
   ]
  },
  {
   "q": "End-diastolic volume is 120 mL and end-systolic volume 48 mL. The ejection fraction is:",
   "options": [
    "40%",
    "72%",
    "60%",
    "48%"
   ],
   "answer": 2,
   "why": "SV = EDV − ESV = 72 mL; LVEF = SV/EDV = 72/120 = 60%, inside the normal 55-70%.",
   "notes": [
    "This is ESV/EDV, the fraction left in the ventricle.",
    "This is the stroke volume in mL, not a fraction.",
    "",
    "This is the end-systolic volume in mL, not a fraction."
   ],
   "tags": [
    "LVEF calculation"
   ],
   "level": "application",
   "sec": "s4",
   "miss": [
    "ef-formula",
    "ef-formula",
    null,
    "ef-formula"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-circulation/29.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 29
    }
   ]
  },
  {
   "q": "In a normal adult the left ventricular ejection fraction is:",
   "options": [
    "55% to 70%",
    "30% to 45%",
    "75% to 90%",
    "40% to 55%"
   ],
   "answer": 0,
   "why": "Normal LVEF is 55-70%; a decrease signals myocardial damage with lower cardiac output, possibly heart failure.",
   "notes": [
    "",
    "This range suggests a damaged heart muscle.",
    "This is above the normal range.",
    "This is below the normal range."
   ],
   "tags": [
    "LVEF - normal range"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    null,
    "lvef-range",
    "lvef-range",
    "lvef-range"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-circulation/29.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 29
    }
   ]
  },
  {
   "q": "According to the Starling curve:",
   "options": [
    "Stroke volume keeps rising without limit as end-diastolic volume rises",
    "Stroke volume is independent of end-diastolic volume",
    "Below the critical volume, stroke volume rises as end-diastolic volume rises",
    "Above the critical volume, stroke volume falls as end-diastolic volume rises"
   ],
   "answers": [
    2,
    3
   ],
   "multi": true,
   "why": "SV increases with EDV up to the critical volume CV, the maximum; past CV further filling produces decompensation and a fall in SV.",
   "notes": [
    "Beyond the critical volume the curve falls: decompensation.",
    "Starling showed that SV is related to EDV.",
    "",
    ""
   ],
   "tags": [
    "Starling curve"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    "starling-relation",
    "starling-relation",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-circulation/31.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 31
    }
   ]
  },
  {
   "q": "In aortic insufficiency, blood flows back from the aorta into the left ventricle:",
   "options": [
    "During systole",
    "During diastole",
    "Only during the ejection phase",
    "Only during isovolumetric contraction"
   ],
   "answer": 1,
   "why": "A leaking aortic valve lets blood regurgitate into the left ventricle in diastole, raising its end-diastolic volume.",
   "notes": [
    "In systole the ventricle ejects into the aorta; the reflux happens when the valve should be closed in diastole.",
    "",
    "Ejection is forward flow from ventricle to aorta.",
    "Backflow is a diastolic event; it is not confined to isovolumetric contraction."
   ],
   "tags": [
    "aortic insufficiency - mechanism"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "aortic-insufficiency",
    null,
    "aortic-insufficiency",
    "aortic-insufficiency"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-circulation/32.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 32
    }
   ]
  },
  {
   "q": "The left ventricle dilates so that its radii of curvature increase. To keep the same pressure by Laplace's law, wall tension must increase, and the chronic response is:",
   "options": [
    "Immediate fall in end-diastolic volume",
    "Thinning of the ventricular wall",
    "Narrowing of the aortic valve",
    "Ventricular hypertrophy with a thicker wall"
   ],
   "answer": 3,
   "why": "T = P/(1/R1 + 1/R2): larger radii need more tension for the same P, so the wall thickens. If dilation continues, hypertrophy no longer suffices and heart failure follows.",
   "notes": [
    "The leak keeps end-diastolic volume high.",
    "A thinner wall could not carry the higher tension.",
    "Valve narrowing is not an adaptation; the problem is in the wall.",
    ""
   ],
   "tags": [
    "Laplace - ventricular wall tension"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    "laplace-heart",
    "laplace-heart",
    "laplace-heart",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-circulation/34.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 34
    }
   ]
  },
  {
   "q": "A standing person has a pressure of 13.5 kPa at the heart. With ρ = 1060 kg/m³ and g = 9.8 m/s², the pressure at the brain, 0.5 m higher, is about:",
   "options": [
    "8.3 kPa",
    "5.2 kPa",
    "18.7 kPa",
    "13.5 kPa"
   ],
   "answer": 0,
   "why": "Δp = ρgh = 1060 × 9.8 × 0.5 ≈ 5.2 kPa, so brain pressure = 13.5 − 5.2 = 8.3 kPa.",
   "notes": [
    "",
    "This is the ρgh term alone; it must be subtracted from 13.5 kPa.",
    "This adds ρgh instead of subtracting it; the brain is above the heart.",
    "Pressure changes with height in a standing person."
   ],
   "tags": [
    "Pascal - pressure at the brain"
   ],
   "level": "application",
   "sec": "s5",
   "miss": [
    null,
    "pascal-sign",
    "pascal-sign",
    "pascal-sign"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-circulation/35.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 35
    }
   ]
  },
  {
   "q": "The same standing person has the feet 1.3 m below the heart. With ρ = 1060 kg/m³ and g = 9.8 m/s², the arterial pressure at the feet is about:",
   "options": [
    "0.1 kPa",
    "13.5 kPa",
    "27 kPa",
    "40.5 kPa"
   ],
   "answer": 2,
   "why": "ρgh = 1060 × 9.8 × 1.3 ≈ 13.5 kPa; pressure at the feet = 13.5 + 13.5 = 27 kPa.",
   "notes": [
    "This is the head-to-feet variation when lying down, not the standing value.",
    "This is the pressure at the heart; the feet are lower and add ρgh.",
    "",
    "This adds the ρgh term twice to the heart value instead of once."
   ],
   "tags": [
    "Pascal - pressure at the feet"
   ],
   "level": "application",
   "sec": "s5",
   "miss": [
    "pascal-posture",
    "pascal-sign",
    null,
    "pascal-calc"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-circulation/35.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 35
    }
   ]
  },
  {
   "q": "Which are valid ways of reading blood pressure?",
   "options": [
    "Cuff at foot level in a standing patient",
    "Cuff at heart level in a patient at rest",
    "Patient lying down and at rest",
    "Arm raised above the head in a standing patient"
   ],
   "answers": [
    1,
    2
   ],
   "multi": true,
   "why": "Pressure varies with height when standing; lying down, it varies only about 0.1 kPa between head and feet. Measure at heart level or lying down, at rest.",
   "notes": [
    "At the feet the pressure is about 27 kPa, twice the value at the heart.",
    "",
    "",
    "Height changes the reading by ρgh, so the arm must be at heart level."
   ],
   "tags": [
    "blood pressure - measurement"
   ],
   "level": "understanding",
   "sec": "s5",
   "miss": [
    "bp-measurement",
    null,
    null,
    "bp-measurement"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-circulation/37.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 37
    }
   ]
  },
  {
   "q": "Which law does the arrow mark?",
   "target": "pois",
   "options": [
    "Continuity",
    "Poiseuille's law",
    "Reynolds number",
    "Bernoulli's theorem"
   ],
   "answer": 1,
   "why": "The arrow points to: Poiseuille's law. Laminar flow is proportional to r⁴ and ΔP, inversely to viscosity and length; high viscosity raises resistance.",
   "notes": [
    "Continuity gives Q = S·v and explains velocity along the tree, not laminar flow versus r⁴.",
    "",
    "Reynolds number predicts laminar versus turbulent flow.",
    "Bernoulli concerns energy conservation, pressure and velocity."
   ],
   "tags": [
    "Poiseuille's law"
   ],
   "level": "recall",
   "sec": "s1"
  },
  {
   "q": "Name the principle the arrow points to.",
   "target": "bern",
   "options": [
    "Laplace's law",
    "Bernoulli's theorem",
    "Poiseuille's law",
    "Continuity"
   ],
   "answer": 1,
   "why": "The arrow points to: Bernoulli's theorem. Energy conservation: in a stenosis velocity rises and pressure falls; in an aneurysm the reverse.",
   "notes": [
    "Laplace's law links wall tension, pressure and radius.",
    "",
    "Poiseuille's law concerns laminar flow and resistance.",
    "Continuity gives Q = S·v."
   ],
   "tags": [
    "Bernoulli's theorem"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/physics1-circulation/13.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 13
    }
   ]
  },
  {
   "q": "The arrow marks which quantity?",
   "target": "rey",
   "options": [
    "Laplace's law",
    "Bernoulli's theorem",
    "Reynolds number",
    "Poiseuille's law"
   ],
   "answer": 2,
   "why": "The arrow points to: Reynolds number. High in the aorta (≈ 4,500): turbulent flow; low in medium vessels: laminar.",
   "notes": [
    "Laplace's law links wall tension, pressure and radius.",
    "Bernoulli concerns energy conservation, pressure and velocity.",
    "",
    "Poiseuille's law concerns laminar flow and resistance."
   ],
   "tags": [
    "Reynolds number"
   ],
   "level": "recall",
   "sec": "s1"
  },
  {
   "q": "Which relation does the arrow indicate?",
   "target": "cont",
   "options": [
    "Bernoulli's theorem",
    "Reynolds number",
    "Poiseuille's law",
    "Continuity"
   ],
   "answer": 3,
   "why": "The arrow points to: Continuity. Q = S·v: total cross-section is maximal in capillaries, so velocity is lowest there.",
   "notes": [
    "Bernoulli concerns energy conservation, pressure and velocity.",
    "Reynolds number predicts laminar versus turbulent flow.",
    "Poiseuille's law concerns laminar flow and resistance.",
    ""
   ],
   "tags": [
    "continuity"
   ],
   "level": "recall",
   "sec": "s2"
  },
  {
   "q": "The arrow identifies which law?",
   "target": "lap",
   "options": [
    "Laplace's law",
    "Bernoulli's theorem",
    "Reynolds number",
    "Continuity"
   ],
   "answer": 0,
   "why": "The arrow points to: Laplace's law. Wall tension rises with pressure and radius: dilated vessels and aneurysms are under more tension.",
   "notes": [
    "",
    "Bernoulli concerns energy conservation, pressure and velocity.",
    "Reynolds number predicts laminar versus turbulent flow.",
    "Continuity gives Q = S·v."
   ],
   "tags": [
    "Laplace's law"
   ],
   "level": "recall",
   "sec": "s2"
  },
  {
   "q": "A scan shows a segment of the aorta whose radius has doubled. Flow through it is the same as in the normal aorta above. Which statements are correct?",
   "options": [
    "Pressure in the segment is higher than just above it",
    "Mean velocity in the segment falls to a quarter",
    "Pressure in the segment drops, which protects the thinned wall",
    "Mean velocity in the segment falls to a half",
    "Wall tension is at least doubled, favouring more dilation"
   ],
   "answers": [
    0,
    1,
    4
   ],
   "multi": true,
   "why": "Flow is section times velocity, and doubling the radius gives four times the section, so velocity is a quarter. By Bernoulli the lost kinetic energy appears as pressure, which rises slightly. By Laplace, tension is pressure times radius, so it at least doubles, and the wall tends to stretch further.",
   "notes": [
    "",
    "",
    "Pressure drops at a narrowing, where velocity rises; here the reverse happens.",
    "The cross-section varies with the square of the radius, so it is four times larger.",
    ""
   ],
   "miss": [
    null,
    null,
    "stenosis-confused",
    "section-linear-in-radius",
    null
   ],
   "tags": [
    "clinical-case",
    "Aneurysm - Bernoulli and Laplace"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "2": [
     {
      "q": "What happens to velocity and pressure at a stenosis?",
      "options": [
       "Velocity rises and pressure falls",
       "Both rise",
       "Velocity falls and pressure rises",
       "Both fall"
      ],
      "answer": 0,
      "why": "Continuity speeds the blood up, and Bernoulli then lowers the pressure.",
      "notes": [
       "",
       "Energy is conserved, so one rises as the other falls.",
       "That is an aneurysm.",
       "The same flow through a smaller section must go faster."
      ],
      "tags": [
       "Bernoulli - stenosis"
      ],
      "level": "application"
     }
    ]
   }
  },
  {
   "q": "A breathless patient has a heart rate of 72 per minute. Ultrasound of the left ventricle shows an end-diastolic volume of 200 mL and an end-systolic volume of 130 mL. What is the best interpretation?",
   "options": [
    "Normal heart function, since the ejection fraction is about 65 percent",
    "Damaged muscle: output is halved and the ejection fraction is only 35 percent",
    "Normal heart function, since the cardiac output is about 5 L per minute",
    "Damaged muscle: output is kept, but the ejection fraction is only 35 percent"
   ],
   "answer": 3,
   "why": "Stroke volume is 200 - 130 = 70 mL and output 70 x 72, about 5 L per minute. The ejection fraction is 70 / 200 = 35 percent, below the normal 55 to 70. A dilated ventricle can keep the output while its muscle is failing.",
   "notes": [
    "65 percent is what stays in the ventricle, 130 of 200.",
    "72 beats of 70 mL give about 5 L per minute, a normal resting output.",
    "The output is kept by a very large filling volume; the fraction ejected is far below normal.",
    ""
   ],
   "miss": [
    "fraction-inverted",
    "output-miscalculated",
    "output-hides-failure",
    null
   ],
   "tags": [
    "clinical-case",
    "Ejection fraction with normal output"
   ],
   "level": "application",
   "sec": "s4",
   "followUps": {
    "2": [
     {
      "q": "How is the left ventricular ejection fraction calculated?",
      "options": [
       "Stroke volume times heart rate",
       "End-systolic volume divided by end-diastolic volume",
       "Stroke volume divided by end-diastolic volume",
       "Stroke volume divided by end-systolic volume"
      ],
      "answer": 2,
      "why": "LVEF = (EDV - ESV) / EDV.",
      "notes": [
       "That is cardiac output.",
       "That is the fraction left behind.",
       "",
       "The reference is the volume at the end of filling."
      ],
      "tags": [
       "Ejection fraction"
      ],
      "level": "recall"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/physics1-circulation/29.webp",
     "lec": "Biophysics of the blood circulation",
     "n": 29
    }
   ]
  },
  {
   "q": "A cuff reads 160/100 mmHg on a man whose arm hangs so that the cuff is 0.4 m below his heart. Take blood density 1060 kg/m3, g = 9.8 m/s2 and 1 mmHg = 133 Pa. What should you conclude?",
   "options": [
    "His pressure at heart level is about 190/130, so he is hypertensive",
    "His pressure at heart level is about 129/69, within the normal range",
    "His pressure at heart level is about 156/96, a negligible correction",
    "His pressure at heart level is 160/100, since arteries are one circuit"
   ],
   "answer": 1,
   "why": "The extra pressure is 1060 x 9.8 x 0.4, about 4.2 kPa or 31 mmHg. Subtracting it from both figures gives about 129/69, under 140/90. The reading should be repeated with the cuff at heart level before any label of hypertension.",
   "notes": [
    "Below the heart the column of blood adds pressure, so it must be subtracted.",
    "",
    "The column adds about 4 kPa, which is about 31 mmHg, not 4.",
    "Pressure in a standing column changes with height even within one circuit."
   ],
   "miss": [
    "correction-sign-reversed",
    null,
    "units-slip",
    "ignores-hydrostatics"
   ],
   "tags": [
    "clinical-case",
    "Blood pressure and arm position"
   ],
   "level": "application",
   "sec": "s5",
   "followUps": {
    "0": [
     {
      "q": "A cuff is held above heart level. How does the reading compare with the true value?",
      "options": [
       "Falsely high",
       "Falsely low",
       "High systolic, low diastolic",
       "Unchanged"
      ],
      "answer": 1,
      "why": "Pressure falls with height above the heart.",
      "notes": [
       "That happens below the heart.",
       "",
       "Both are shifted by the same amount.",
       "Height changes hydrostatic pressure."
      ],
      "tags": [
       "Hydrostatic correction"
      ],
      "level": "application"
     }
    ]
   }
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>Poiseuille</strong>: <strong>Q = ΔP·πr⁴/(8ηl)</strong>, so resistance is <strong>8ηl/πr⁴</strong>. The <strong>fourth power</strong> is the point: <strong>halving the radius divides the flow by 16</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>Why polycythaemia raises blood pressure</strong>: a sustained rise in viscosity lowers the output, and <strong>to keep the flow the circulation raises the pressure</strong> — which can end in hypertension."
  },
  {
   "t": "note",
   "html": "<strong>Bernoulli</strong>: <strong>ρgh + ½ρv² + P = constant</strong>. So in a <strong>stenosis</strong> the velocity <strong>rises</strong> and the pressure <strong>falls</strong> — giving turbulence, a <strong>murmur</strong> and a palpable <strong>thrill</strong>; in an <strong>aneurysm</strong> the velocity falls and the pressure rises."
  },
  {
   "t": "note",
   "html": "<strong>Velocity falls where the total section is greatest</strong>: by <strong>Q = Sv</strong>, and the <strong>total cross-section is maximal at the capillaries</strong> — so velocity is <strong>lowest</strong> there, <strong>which is what makes exchange possible</strong>, then rises again toward the venae cavae."
  },
  {
   "t": "note",
   "html": "<strong>Laplace for a vessel</strong>: <strong>P = T/r, so T = Pr</strong> — at equal pressure <strong>a wider vessel bears more wall tension</strong>. For the ventricle, <strong>T = P/(1/R₁ + 1/R₂)</strong>: a dilated ventricle needs <strong>more</strong> tension for the same pressure, so <strong>the wall thickens — hypertrophy</strong>, and when that no longer suffices, failure."
  },
  {
   "t": "note",
   "html": "<strong>The output numbers</strong>: <strong>cardiac output = HR × SV</strong>, about <strong>5 L/min</strong> at rest · <strong>SV = EDV − ESV</strong> · <strong>LVEF = (EDV − ESV)/EDV, normally 55 to 70%</strong>. Mechanical efficiency is only about <strong>3% at rest and 15% in exercise</strong>, total power <strong>1.3 W</strong> at rest."
  },
  {
   "t": "note",
   "html": "<strong>The Starling curve has a turning point</strong>: below the <strong>critical volume</strong> more filling means more ejection; <strong>beyond it, more filling lowers the stroke volume — decompensation</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>Why blood pressure is measured at heart level</strong>: <strong>Δp = ρgΔh</strong> with blood at 1060 kg/m³, so standing the pressure is about <strong>8.3 kPa at the brain, 13.5 at the heart and 27 at the feet</strong>; <strong>lying down the head-to-foot variation is only about 0.1 kPa</strong>."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Components and aims of the circulation?",
   "back": "Pump (heart), fluid (blood), closed conduits (vessels); deliver O₂ and nutrients, remove waste, adapted to needs."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Pulmonary vs systemic circuits?",
   "back": "Right heart → pulmonary artery → lungs; left heart → aorta → organs."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Poiseuille's law and its consequence?",
   "back": "Q = πr⁴ΔP/(8ηL); raised viscosity lowers flow, so pressure rises (hypertension)."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Flow regimes in vessels?",
   "back": "Large vessels turbulent (aorta R ≈ 4,500); medium laminar; capillaries single-file red cells."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Bernoulli in stenosis and aneurysm?",
   "back": "Stenosis: v ↑, P ↓, murmur and thrill. Aneurysm: v ↓, P ↑."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Velocity along the vascular tree?",
   "back": "Falls from aorta to capillaries (max total section), rises again in veins."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Laplace's law?",
   "back": "T = P·r: wall tension increases with pressure and radius."
  },
  {
   "id": "img-pois",
   "type": "image",
   "target": "pois",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Poiseuille's law. Laminar flow is proportional to r⁴ and ΔP, inversely to viscosity and length; high viscosity raises resistance."
  },
  {
   "id": "img-bern",
   "type": "image",
   "target": "bern",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Bernoulli's theorem. Energy conservation: in a stenosis velocity rises and pressure falls; in an aneurysm the reverse."
  },
  {
   "id": "img-rey",
   "type": "image",
   "target": "rey",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Reynolds number. High in the aorta (≈ 4,500): turbulent flow; low in medium vessels: laminar."
  },
  {
   "id": "img-cont",
   "type": "image",
   "target": "cont",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Continuity. Q = S·v: total cross-section is maximal in capillaries, so velocity is lowest there."
  },
  {
   "id": "img-lap",
   "type": "image",
   "target": "lap",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Laplace's law. Wall tension rises with pressure and radius: dilated vessels and aneurysms are under more tension."
  }
 ],
 "deeper": [
  {
   "title": "Why a narrowed artery makes a noise",
   "html": "<p>Blood must speed up to pass a stenosis, and by Bernoulli its pressure drops. The fast jet raises the Reynolds number above the laminar limit, so flow becomes turbulent downstream. Turbulence vibrates the vessel wall, which a stethoscope hears as a murmur or bruit and a hand feels as a thrill.</p><p class='src'>Source: the lecture's Bernoulli and Reynolds slides.</p>"
  }
 ],
 "resources": [
  {
   "title": "Blood flow and pressure (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/human-biology/circulatory-pulmonary",
   "kind": "Website",
   "why": "Circulation and hemodynamics.",
   "note": ""
  },
  {
   "title": "Poiseuille's law (Physiopedia)",
   "url": "https://www.physio-pedia.com/Cardiovascular_System",
   "kind": "Website",
   "why": "Cardiovascular physiology overview.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Blood flow and pressure (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/human-biology/circulatory-pulmonary"
  },
  {
   "name": "Poiseuille's law (Physiopedia)",
   "url": "https://www.physio-pedia.com/Cardiovascular_System"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 0.08,
  "target": 36,
  "styleNote": "Short stems, four options, a mix of single-answer and choose-all; wrong lines are near-true: a swapped direction (up for down), a wrong exponent in Poiseuille's law, stenosis and aneurysm swapped, murmur and thrill swapped, a wrong WHO limit. Includes short calculations with clean numbers. No past papers exist for Physics."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["physics1-respiration"] = {
 "id": "physics1-respiration",
 "subject": "physics1",
 "group": "Membranes and major functions",
 "title": "Biophysics of respiration and gas transport",
 "sourceFile": "Biophysics of respiration (Physics, Pr. Ghfir)",
 "sourceUrl": "https://drive.google.com/file/d/1oHJYUbJ5h9apo2-FbdosUO_XSS2PtMT0/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Respiratory system: functions and organisation",
   "html": "<p>The respiratory system supplies <strong>O₂</strong> and removes <strong>CO₂</strong>. Five processes are involved: <strong>pulmonary ventilation</strong>, <strong>gas exchange in the lungs</strong>, <strong>gas transport in the blood</strong>, <strong>gas exchange in the tissues</strong> and <strong>mitochondrial oxidation</strong>.</p><table><tr><th>Zone</th><th>Extent</th><th>Role</th></tr><tr><td>Air conduction zone</td><td>Upper aerodigestive tract to the terminal bronchioles</td><td>Warms, removes dust from and humidifies the air</td></tr><tr><td>Respiratory zone</td><td>The two lungs, made of pulmonary lobules</td><td>Gas exchange</td></tr></table><p>The <strong>pulmonary lobule</strong> is the structural and functional unit: a respiratory bronchiole with several alveolar ducts opening into several alveoli. Alveoli are the site of exchange and are highly vascularised; their floor is lined with a film of <strong>surfactant</strong> made by <strong>type II pneumocytes</strong>.</p><p>A respiratory cycle changes the volume of the thoracic cage: <strong>inspiration is active</strong> (contraction of the respiratory muscles) and <strong>expiration is passive</strong> and slightly slower.</p>"
  },
  {
   "id": "s1",
   "title": "Gas exchange: ventilation and alveolar-capillary diffusion",
   "html": "<p>Gases move in the <strong>gaseous state</strong> between atmosphere and lungs (pulmonary ventilation, which renews alveolar air) and in the <strong>dissolved state</strong> by diffusion between alveolus and blood and between blood and cells. Diffusion always goes from the higher to the lower partial pressure.</p><table><tr><th>Site</th><th>PO₂ (mmHg)</th><th>PCO₂ (mmHg)</th></tr><tr><td>Atmospheric air (sea level)</td><td>152</td><td>0.2</td></tr><tr><td>Alveolar air</td><td>100 (slide 9 gives 103)</td><td>40</td></tr><tr><td>Capillary blood entering</td><td>40</td><td>47</td></tr></table><p>So O₂ goes alveolus → blood (ΔP = 60 mmHg) and CO₂ blood → alveolus (ΔP = 7 mmHg). Per 100 L of air: inspired O₂ 21 L, exhaled 16.5 L (4.5 L taken up); CO₂ traces inspired, 4.5 L exhaled; N₂ 79 L both ways.</p><p><strong>Flux across the membrane</strong>: Φ = D·s·S·ΔP / (22.4·e), with D the diffusion coefficient, s the solubility coefficient, S the diffusion surface and e the membrane thickness. Flux rises with ΔP, s and S, and falls as e rises (doubling e halves it). The <strong>solubility coefficient of CO₂ is about 20 times that of O₂</strong>, so CO₂ diffuses more easily despite its smaller gradient; a thickened membrane therefore affects O₂ first (hypoxia, with hyperventilation lowering PaCO₂).</p><p>In tissues the gradients are reversed: O₂ diffuses to the cells and CO₂ to the blood.</p>"
  },
  {
   "id": "s2",
   "title": "Mechanics of ventilation: ΔP, elasticity, compliance, surfactant",
   "html": "<p><strong>ΔP = Palv − Patm</strong> drives airflow (Poiseuille): on inspiration alveolar pressure is <strong>below</strong> atmospheric, on expiration <strong>above</strong>. ΔP results from muscle contraction, which raises lung volume, against lung elasticity, which lowers it.</p><table><tr><th>Isolated lung, pressure injected</th><th>Volume response</th></tr><tr><td>Below 11 cmH₂O</td><td>Negligible increase (air-entry threshold not reached)</td></tr><tr><td>11 to 23 cmH₂O</td><td>Increase proportional to pressure</td></tr><tr><td>Above 23 cmH₂O</td><td>Smaller and smaller changes; none above 30 cmH₂O, the maximum volume</td></tr></table><p><strong>Compliance C = dV/dP</strong> (ease of distension); <strong>elastance E = dP/dV = 1/C</strong>. Example: 0.5 L for 5 cmH₂O gives C = 0.1 L per cmH₂O and E = 10 cmH₂O per L.</p><p><strong>Surfactant</strong> is a surface-active liquid film that lowers the air/liquid surface tension. It stabilises alveolar volumes, prevents collapse at the end of expiration and keeps alveoli open, reduces inspiratory work and stabilises pressure between airway and vascular compartments. Its absence in premature newborns causes <strong>hyaline membrane disease</strong>: the alveoli cannot open, ventilation fails and death follows without treatment.</p>"
  },
  {
   "id": "s3",
   "title": "Oxygen transport",
   "html": "<p>Gases travel <strong>dissolved</strong> (diffusible) or <strong>combined</strong> with haemoglobin (non-diffusible). Henry's law: dissolved amount <strong>Vi = si·Pi</strong>, proportional to partial pressure.</p><table><tr><th>Form of O₂</th><th>Share</th><th>Notes</th></tr><tr><td>Dissolved</td><td>2%</td><td>Tiny but the form exchanged by diffusion. Arterial PaO₂ 100 mmHg: 0.13 mmol/L; venous PvO₂ 40 mmHg: 0.05 mmol/L</td></tr><tr><td>Combined with Hb</td><td>98%</td><td>Oxyhaemoglobin</td></tr></table><p>Slide 21 gives 0.89 mmol/L at PaO₂ 520 mmHg (pure O₂) and 1.9 mmol/L at 1100 mmHg (hyperbaric); these are not proportional to PO₂ (Henry's law from 0.13 at 100 would give about 0.68 and 1.4). High PO₂ is toxic through reactive oxygen species damaging enzymes, lipids and DNA.</p><p><strong>Haemoglobin</strong> Hb₄ is a tetramer of 2 alpha and 2 beta chains; each heme iron fixes one O₂ reversibly: Hb₄ + 4 O₂ ⇌ Hb₄(O₂)₄. <strong>Oxyphoric power</strong> 1.39 mL O₂ per g Hb: 15 g/100 mL gives 20.85 mL O₂/100 mL; 10 g/100 mL gives 13.9 mL. <strong>SO₂</strong> = oxyHb/(oxyHb + deoxyHb) × 100, normally 95 to 100% in arterial blood.</p><p>The <strong>dissociation (Barcroft) curve</strong> at pH 7.4, PCO₂ 40 mmHg, 37 °C is <strong>sigmoid</strong>: each bound O₂ raises the affinity for those not yet bound. Deoxygenated Hb is the <strong>T (tense) form, low affinity</strong>; binding of one then two O₂ promotes the <strong>R (relaxed) form, high affinity</strong>; the last segment is the plateau of saturated sites. <strong>P50</strong> is the PO₂ at SO₂ 50%; a higher P50 means lower affinity.</p><table><tr><th>Change</th><th>Affinity and P50</th></tr><tr><td>Fall in pH (Bohr effect), rise in PCO₂, rise in temperature, rise in 2,3-DPG</td><td>Favour T form: affinity falls, P50 rises, which favours tissue oxygenation</td></tr></table><p><strong>Carbon monoxide</strong> binds Hb far more avidly and faster than O₂: carboxyhaemoglobinaemia. <strong>Methaemoglobinaemia</strong> is different: ferrous iron oxidised to ferric cannot carry O₂.</p>"
  },
  {
   "id": "s4",
   "title": "Carbon dioxide transport and O₂-CO₂ interactions",
   "html": "<table><tr><th>Form of CO₂</th><th>Mechanism</th><th>Share</th></tr><tr><td>Dissolved</td><td>sCO₂ = 0.51 per atm; diffuses into red cells</td><td>about 5% of venous CO₂</td></tr><tr><td>Bicarbonate</td><td>CO₂ + H₂O ⇌ H₂CO₃ ⇌ HCO₃⁻ + H⁺, fast in red cells thanks to <strong>carbonic anhydrase</strong>, slow in plasma. Two thirds of HCO₃⁻ leaves the cell in exchange for Cl⁻ (Hamburger effect); reduced Hb buffers the H⁺</td><td>largest share; slide says 60% (usually about 70%)</td></tr><tr><td>Carbamino compounds</td><td>CO₂ + Hb·NH₂ ⇌ HbNCOO⁻ + H⁺ on terminal NH₂ groups, favoured by deoxygenation of oxyHb in tissues</td><td>slide says 30% (usually about 23%)</td></tr></table><p><strong>Interactions</strong>: in tissues a lower pH helps O₂ release, and desaturation of oxyHb favours CO₂ binding (Haldane effect). In the lung, O₂ fixation on Hb releases H⁺, which shifts HCO₃⁻ + H⁺ → H₂CO₃ → CO₂ + H₂O to the right and CO₂ is eliminated.</p>"
  },
  {
   "id": "s5",
   "title": "Gas transport disorders",
   "html": "<table><tr><th>Disorder</th><th>PaO₂</th><th>PaCO₂</th></tr><tr><td>Hypoventilation</td><td>Falls (hypoxia)</td><td>Rises (hypercapnia)</td></tr><tr><td>Hyperventilation</td><td>Little modified</td><td>Falls (hypocapnia)</td></tr></table><p>An alveolar-capillary diffusion disorder (thickened or reduced membrane) affects O₂ first because CO₂ diffuses so much more easily. The body responds by hyperventilating, which lowers PaCO₂ (hypocapnia), but PaO₂ stays relatively low (hypoxia).</p>"
  }
 ],
 "exam": [
  "Five processes: ventilation, lung exchange, blood transport, tissue exchange, mitochondrial oxidation.",
  "Conduction zone vs respiratory zone.",
  "Inspiration active; expiration passive.",
  "Gases diffuse down partial pressure gradients.",
  "Atmosphere PO₂ 152; alveolus PO₂ ≈ 100, PCO₂ 40; venous PO₂ 40, PCO₂ 47 mmHg.",
  "Fick: flux ∝ D·s·S·ΔP / e.",
  "CO₂ ~20× more soluble than O₂.",
  "Surfactant (type II pneumocytes) prevents collapse; absent → hyaline membrane disease.",
  "O₂ ≈ 98% on haemoglobin; CO₂ mainly as bicarbonate."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Partial pressure gradients for O₂ and CO₂",
   "caption": "Gases always diffuse down their partial pressure gradient. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"190\" y1=\"70\" x2=\"200\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"370\" y1=\"70\" x2=\"380\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"550\" y1=\"70\" x2=\"560\" y2=\"70\"/>",
   "parts": {
    "atm": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"20\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Atmosphere: PO₂ 152,",
      "PCO₂ 0.2 mmHg"
     ],
     "lx": 105,
     "ly": 68
    },
    "alv": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"200\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Alveolus: PO₂ 100-103,",
      "PCO₂ 40"
     ],
     "lx": 285,
     "ly": 68
    },
    "cap": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"380\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Venous capillary blood:",
      "PO₂ 40, PCO₂ 47"
     ],
     "lx": 465,
     "ly": 68
    },
    "tis": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"560\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Tissues: O₂ used,",
      "CO₂ produced"
     ],
     "lx": 645,
     "ly": 68
    },
    "fick": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"260\" y=\"170\" width=\"240\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Fick: Φ = D·s·S·ΔP / e",
      "(CO₂ ~20× more soluble)"
     ],
     "lx": 380,
     "ly": 198
    }
   },
   "arrows": {
    "atm": [
     {
      "t": [
       20,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "alv": [
     {
      "t": [
       200,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "cap": [
     {
      "t": [
       380,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "tis": [
     {
      "t": [
       560,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "fick": [
     {
      "t": [
       260,
       178
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ]
   }
  }
 },
 "mcqs": [
  {
   "q": "Which are among the five processes of respiration?",
   "options": [
    "Mitochondrial oxidation",
    "Gas synthesis by type II pneumocytes",
    "Gas storage in the pleural cavity",
    "Gas transport in the blood"
   ],
   "answers": [
    0,
    3
   ],
   "multi": true,
   "why": "The five processes are pulmonary ventilation, gas exchange in the lungs, gas transport in the blood, gas exchange in the tissues and mitochondrial oxidation.",
   "notes": [
    "",
    "Type II pneumocytes make surfactant, not gases.",
    "The five processes are ventilation, exchange in the lungs, transport in blood, exchange in tissues and mitochondrial oxidation; the pleura stores nothing.",
    ""
   ],
   "tags": [
    "respiration - five processes"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    null,
    "process-list",
    "process-list",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-respiration/04.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 4
    }
   ]
  },
  {
   "q": "Which are roles of the air conduction zone?",
   "options": [
    "Removing dust",
    "Secretion of surfactant",
    "Warming the air",
    "Gas exchange with the blood"
   ],
   "answers": [
    0,
    2
   ],
   "multi": true,
   "why": "The conduction zone, from the upper aerodigestive tract to the terminal bronchioles, warms, dusts and humidifies the air; gas exchange is in the respiratory zone.",
   "slides": [
    {
     "src": "files/slides/physics1-respiration/05.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 5
    }
   ],
   "notes": [
    "",
    "Surfactant is made by type II pneumocytes of the alveoli, in the respiratory zone.",
    "",
    "Exchange takes place in the respiratory zone, the lungs and alveoli."
   ],
   "tags": [
    "airways - conduction zone"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    null,
    "zone-function",
    null,
    "zone-function"
   ]
  },
  {
   "q": "The structural and functional unit of the lung is the:",
   "options": [
    "Pulmonary lobule",
    "Primary bronchus",
    "Pleural cavity",
    "Terminal bronchiole"
   ],
   "answer": 0,
   "why": "A lobule is a respiratory bronchiole with several alveolar ducts opening into several alveoli.",
   "slides": [
    {
     "src": "files/slides/physics1-respiration/05.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 5
    }
   ],
   "notes": [
    "",
    "It is part of the conduction pathway, not the functional unit.",
    "It is the space between pleural layers and holds no exchange tissue.",
    "It ends the conduction zone; the lobule starts with a respiratory bronchiole."
   ],
   "tags": [
    "lung - lobule"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    null,
    "unit-confusion",
    "unit-confusion",
    "unit-confusion"
   ]
  },
  {
   "q": "Which description of a respiratory cycle is right?",
   "options": [
    "Inspiration is passive; expiration is an active muscle contraction",
    "Both phases are passive movements driven by lung elasticity alone",
    "Both phases are active contractions of the same duration",
    "Inspiration is active muscle contraction; expiration is passive and slightly slower"
   ],
   "answer": 3,
   "why": "Inspiration requires respiratory muscle contraction; expiration is passive and slightly slower.",
   "slides": [
    {
     "src": "files/slides/physics1-respiration/07.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 7
    }
   ],
   "notes": [
    "The roles are swapped: inspiration is the active step.",
    "Inspiration needs contraction of the respiratory muscles.",
    "Expiration is passive and slightly slower than inspiration.",
    ""
   ],
   "tags": [
    "respiratory cycle - active and passive"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    "cycle-swap",
    "cycle-swap",
    "cycle-swap",
    null
   ]
  },
  {
   "q": "Gas exchange between atmosphere and lungs, then between alveolus and blood, takes place in which states?",
   "options": [
    "Dissolved state, then gaseous state",
    "Gaseous state in both steps",
    "Gaseous state, then dissolved state",
    "Dissolved state in both steps"
   ],
   "answer": 2,
   "why": "Pulmonary ventilation moves gas in the gaseous state; alveolar-capillary diffusion occurs in the dissolved state.",
   "notes": [
    "Ventilation moves gas as gas; the alveolus-to-blood step is by diffusion in solution.",
    "Between alveolus and blood the gases move dissolved.",
    "",
    "Ventilation moves air, a gas, between atmosphere and lungs."
   ],
   "tags": [
    "gas exchange - states"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "gas-state",
    "gas-state",
    null,
    "gas-state"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-respiration/08.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 8
    }
   ]
  },
  {
   "q": "Alveolar PO₂ and PCO₂ are 100 and 40 mmHg; capillary blood has PO₂ 40 and PCO₂ 47 mmHg. Net movement is:",
   "options": [
    "O₂ into the blood and CO₂ into the alveolus",
    "O₂ into the alveolus and CO₂ into the blood",
    "Both gases into the blood",
    "Both gases into the alveolus"
   ],
   "answer": 0,
   "why": "A gas always diffuses from the compartment with the higher partial pressure to the lower one: O₂ enters the blood and CO₂ leaves it.",
   "slides": [
    {
     "src": "files/slides/physics1-respiration/10.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 10
    },
    {
     "src": "files/slides/physics1-respiration/18.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 18
    }
   ],
   "notes": [
    "",
    "Both directions are reversed; gases go from higher to lower partial pressure.",
    "CO₂ has the higher pressure in the blood, 47 against 40 mmHg.",
    "O₂ is higher in the alveolus, 100 against 40 mmHg."
   ],
   "tags": [
    "alveolar-capillary diffusion - direction"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    null,
    "gradient-direction",
    "gradient-direction",
    "gradient-direction"
   ]
  },
  {
   "q": "The partial pressure difference driving O₂ from the alveolus into the capillary blood is:",
   "options": [
    "7 mmHg",
    "60 mmHg",
    "140 mmHg",
    "52 mmHg"
   ],
   "answer": 1,
   "why": "ΔPO₂ = 100 − 40 = 60 mmHg; for CO₂, 47 − 40 = 7 mmHg.",
   "slides": [
    {
     "src": "files/slides/physics1-respiration/10.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 10
    },
    {
     "src": "files/slides/physics1-respiration/18.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 18
    }
   ],
   "notes": [
    "This is the gradient for CO₂, 47 against 40 mmHg.",
    "",
    "This adds the two pressures instead of subtracting them.",
    "This subtracts the alveolar PO₂ of 100 mmHg from the atmospheric 152 mmHg, which is not the alveolus-to-blood gradient."
   ],
   "tags": [
    "partial pressure gradient - O2"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "gradient-values",
    null,
    "gradient-values",
    "gradient-values"
   ]
  },
  {
   "q": "In the flux across the alveolar-capillary membrane, which changes raise the flux?",
   "options": [
    "A thicker membrane",
    "A larger partial pressure difference",
    "A lower solubility coefficient",
    "A larger diffusion surface"
   ],
   "answers": [
    1,
    3
   ],
   "multi": true,
   "why": "Φ is proportional to D·s·S·ΔP and inversely proportional to the membrane thickness e.",
   "slides": [
    {
     "src": "files/slides/physics1-respiration/10.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 10
    },
    {
     "src": "files/slides/physics1-respiration/11.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 11
    }
   ],
   "notes": [
    "Flux is inversely related to the thickness e.",
    "",
    "Flux grows with the solubility coefficient.",
    ""
   ],
   "tags": [
    "Fick - determinants of flux"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "fick-factors",
    null,
    "fick-factors",
    null
   ]
  },
  {
   "q": "The alveolar-capillary membrane thickens to twice its thickness with all other factors unchanged. The flux of a gas:",
   "options": [
    "Doubles",
    "Is unchanged",
    "Falls to a quarter",
    "Falls to half"
   ],
   "answer": 3,
   "why": "Φ is proportional to 1/e, so doubling e halves the flux.",
   "slides": [
    {
     "src": "files/slides/physics1-respiration/10.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 10
    }
   ],
   "notes": [
    "Flux is inversely proportional to thickness.",
    "Thickness appears in the denominator of the flux relation.",
    "Thickness is not squared in the flux relation.",
    ""
   ],
   "tags": [
    "Fick - membrane thickness"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "fick-direction",
    "fick-direction",
    "fick-exponent",
    null
   ]
  },
  {
   "q": "CO₂ diffuses more easily than O₂ across the membrane, despite a smaller gradient, because its:",
   "options": [
    "Transport is bound to haemoglobin across the membrane",
    "Gradient is about 20 times larger",
    "Solubility coefficient is about 20 times higher",
    "Diffusion surface is about 20 times larger"
   ],
   "answer": 2,
   "why": "Both gases cross as dissolved gas; the solubility coefficient of CO₂ is about 20 times that of O₂, so CO₂ diffuses more easily.",
   "slides": [
    {
     "src": "files/slides/physics1-respiration/11.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 11
    }
   ],
   "notes": [
    "Only dissolved gas diffuses; bound gas does not.",
    "The CO₂ gradient is about 7 mmHg, smaller than the 60 mmHg for O₂.",
    "",
    "Both gases cross the same alveolar surface."
   ],
   "tags": [
    "CO2 and O2 solubility"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "co2-diffusion",
    "co2-diffusion",
    null,
    "co2-diffusion"
   ]
  },
  {
   "q": "When the alveolar-capillary membrane is diseased and too thick, the gas affected first is:",
   "options": [
    "O₂, which is far less soluble",
    "CO₂, which is far less soluble",
    "CO₂, which has the larger gradient",
    "Both gases equally"
   ],
   "answer": 0,
   "why": "Because CO₂ diffuses much more easily, a diffusion disorder shows first as hypoxia, with hyperventilation lowering PaCO₂.",
   "slides": [
    {
     "src": "files/slides/physics1-respiration/11.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 11
    }
   ],
   "notes": [
    "",
    "CO₂ is about 20 times more soluble than O₂, so it keeps diffusing.",
    "The CO₂ gradient, 7 mmHg, is smaller than the O₂ gradient.",
    "Their solubility coefficients differ about 20-fold."
   ],
   "tags": [
    "diffusion disorders - hypoxia first"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    "diffusion-disorder",
    "diffusion-disorder",
    "diffusion-disorder"
   ]
  },
  {
   "q": "For air to enter the alveoli during inspiration, the alveolar pressure must be:",
   "options": [
    "Equal to atmospheric pressure",
    "Equal to the pressure in the capillaries",
    "Higher than atmospheric pressure",
    "Lower than atmospheric pressure"
   ],
   "answer": 3,
   "why": "ΔP = Palv − Patm drives flow: negative on inspiration, positive on expiration.",
   "notes": [
    "With no pressure difference there is no convective flow.",
    "Airflow depends on the difference between the alveolus and the atmosphere.",
    "Higher alveolar pressure sends air out of the lungs.",
    ""
   ],
   "tags": [
    "ventilation - pressure difference"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "pressure-direction",
    "pressure-direction",
    "pressure-direction",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-respiration/12.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 12
    }
   ]
  },
  {
   "q": "On the isolated lung volume-pressure curve, which are right?",
   "options": [
    "Above 30 cmH₂O volume keeps rising steeply",
    "Above 23 cmH₂O volume keeps rising in proportion to pressure",
    "Below 11 cmH₂O the increase in volume is negligible",
    "Between 11 and 23 cmH₂O volume increases in proportion to pressure"
   ],
   "answers": [
    2,
    3
   ],
   "multi": true,
   "why": "Three parts: negligible increase below 11 cmH₂O, proportional increase from 11 to 23, then smaller changes up to the maximum volume at 30 cmH₂O.",
   "notes": [
    "At 30 cmH₂O the lung reaches its maximum volume.",
    "Above 23 cmH₂O the changes become smaller and smaller.",
    "",
    ""
   ],
   "tags": [
    "lung elasticity - curve"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "lung-curve",
    "lung-curve",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-respiration/14.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 14
    }
   ]
  },
  {
   "q": "A lung expands by 0.5 L when the pressure rises by 5 cmH₂O. Its compliance is:",
   "options": [
    "2.5 L per cmH₂O",
    "0.1 L per cmH₂O",
    "0.5 L per cmH₂O",
    "10 L per cmH₂O"
   ],
   "answer": 1,
   "why": "C = dV/dP = 0.5/5 = 0.1 L per cmH₂O; elastance E = 1/C = 10 cmH₂O per L.",
   "notes": [
    "This multiplies the two numbers instead of dividing.",
    "",
    "This is the volume change alone.",
    "This is the elastance value, 10, with the wrong unit; it is the inverse of the compliance."
   ],
   "tags": [
    "compliance - calculation"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "compliance-formula",
    null,
    "compliance-formula",
    "compliance-formula"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-respiration/15.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 15
    }
   ]
  },
  {
   "q": "Which are roles of pulmonary surfactant?",
   "options": [
    "Raising the air-liquid surface tension",
    "Preventing alveolar collapse at the end of expiration",
    "Reducing inspiratory work",
    "Speeding diffusion of CO₂ through the membrane"
   ],
   "answers": [
    1,
    2
   ],
   "multi": true,
   "why": "Surfactant lowers the air-liquid surface tension, stabilizes alveolar volumes, keeps alveoli open at low volume and reduces inspiratory work.",
   "slides": [
    {
     "src": "files/slides/physics1-respiration/06.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 6
    }
   ],
   "notes": [
    "It lowers the surface tension created by the thin liquid layer.",
    "",
    "",
    "Its roles concern alveolar stability, not diffusion of gases."
   ],
   "tags": [
    "surfactant - roles"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "surfactant-role",
    null,
    null,
    "surfactant-role"
   ]
  },
  {
   "q": "Surfactant is produced by:",
   "options": [
    "Capillary endothelial cells",
    "Type I pneumocytes",
    "Type II pneumocytes",
    "Alveolar macrophages"
   ],
   "answer": 2,
   "why": "The alveolar floor is lined with a film produced by type II pneumocytes.",
   "slides": [
    {
     "src": "files/slides/physics1-respiration/06.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 6
    },
    {
     "src": "files/slides/physics1-respiration/17.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 17
    }
   ],
   "notes": [
    "The endothelium lines the capillary on the other side of the barrier.",
    "Type I cells form the thin alveolar lining that exchanges gases.",
    "",
    "They are not the secretors of surfactant."
   ],
   "tags": [
    "surfactant - source"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "surfactant-source",
    "surfactant-source",
    null,
    "surfactant-source"
   ]
  },
  {
   "q": "A premature newborn develops hyaline membrane disease because:",
   "options": [
    "Surfactant is absent, so the alveoli cannot open",
    "Haemoglobin cannot bind oxygen",
    "The respiratory muscles do not contract",
    "The airways cannot warm the inspired air"
   ],
   "answer": 0,
   "why": "Without surfactant newborn alveoli cannot open and the infant cannot ventilate, leading to death if untreated.",
   "slides": [
    {
     "src": "files/slides/physics1-respiration/06.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 6
    }
   ],
   "notes": [
    "",
    "Oxygen binding is intact; ventilation fails.",
    "The muscles contract; the alveoli fail to open.",
    "Warming is not the problem; the alveolar surface tension is too high."
   ],
   "tags": [
    "surfactant - hyaline membrane disease"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    "hyaline-cause",
    "hyaline-cause",
    "hyaline-cause"
   ]
  },
  {
   "q": "Per 100 L, inspired air has 21 L of O₂ and exhaled air 16.5 L. The O₂ taken up per 100 L is:",
   "options": [
    "16.5 L",
    "37.5 L",
    "21 L",
    "4.5 L"
   ],
   "answer": 3,
   "why": "21 − 16.5 = 4.5 L of O₂ taken up; the exhaled air carries 4.5 L of CO₂, and nitrogen stays at 79 L.",
   "slides": [
    {
     "src": "files/slides/physics1-respiration/18.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 18
    }
   ],
   "notes": [
    "This is the O₂ left in the exhaled air.",
    "This adds the two values instead of subtracting them.",
    "This is all the O₂ in the inspired air.",
    ""
   ],
   "tags": [
    "air composition - O2 uptake"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "air-composition",
    "air-composition",
    "air-composition",
    null
   ]
  },
  {
   "q": "Dissolved O₂ is a very small fraction of the O₂ carried by blood, yet it is essential because it:",
   "options": [
    "Is the main form carried to the tissues",
    "Is the diffusible form exchanged with the cells",
    "Is the only form bound to haemoglobin",
    "Prevents the oxidation of the heme iron"
   ],
   "answer": 1,
   "why": "Dissolved O₂ is about 2% of the total but is the form that diffuses; the amount follows Henry's law and the partial pressure.",
   "notes": [
    "About 98% travels combined with haemoglobin.",
    "",
    "Bound O₂ is the combined form, which does not diffuse.",
    "The role of dissolved O₂ is diffusion, not protecting the iron."
   ],
   "tags": [
    "O2 transport - dissolved form"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "dissolved-role",
    null,
    "dissolved-role",
    "dissolved-role"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-respiration/19.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 19
    }
   ]
  },
  {
   "q": "Dissolved O₂ is 0.13 mmol/L at a PaO₂ of 100 mmHg. At a venous PO₂ of 40 mmHg it is about:",
   "options": [
    "0.05 mmol/L",
    "0.01 mmol/L",
    "0.33 mmol/L",
    "0.13 mmol/L"
   ],
   "answer": 0,
   "why": "Henry's law: Vi = si·Pi, so the dissolved amount is proportional to the pressure; 0.13 × 40/100 ≈ 0.05 mmol/L.",
   "notes": [
    "",
    "This is too low: 40% of 0.13 is about 0.05.",
    "This would be a higher value, whereas the venous PO₂ is lower.",
    "Dissolved O₂ follows the partial pressure, so it is lower in venous blood."
   ],
   "tags": [
    "Henry's law - dissolved O2"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    null,
    "henry-law",
    "henry-law",
    "henry-law"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-respiration/20.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 20
    }
   ]
  },
  {
   "q": "Breathing pure oxygen at normal pressure brings PaO₂ to about:",
   "options": [
    "100 mmHg",
    "152 mmHg",
    "520 mmHg",
    "1100 mmHg"
   ],
   "answer": 2,
   "why": "Pure O₂ gives PaO₂ = 520 mmHg and hyperbaric breathing 1100 mmHg; at high pressures O₂ becomes toxic through excess reactive oxygen species.",
   "notes": [
    "This is the normal arterial value when breathing air.",
    "This is the PO₂ of atmospheric air.",
    "",
    "This is the value in hyperbaric breathing."
   ],
   "tags": [
    "oxygen - high pressure"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "pressure-values",
    "pressure-values",
    null,
    "pressure-values"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-respiration/21.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 21
    }
   ]
  },
  {
   "q": "A haemoglobin molecule is:",
   "options": [
    "A dimer with one heme and one iron, fixing four O₂",
    "A tetramer of 4 alpha chains, each heme iron fixing two O₂",
    "A tetramer in which one iron atom fixes all four O₂",
    "A tetramer of 2 alpha and 2 beta chains, each heme iron fixing one O₂"
   ],
   "answer": 3,
   "why": "Hb4 has 2 alpha and 2 beta chains; each iron of a heme group fixes one O₂ in a reversible bond, so Hb4 + 4 O₂ gives Hb4(O₂)4.",
   "notes": [
    "Haemoglobin has four subunits and four irons.",
    "The chains are 2 alpha and 2 beta; each iron fixes one O₂.",
    "Each of the four heme irons fixes a single O₂.",
    ""
   ],
   "tags": [
    "haemoglobin - structure"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "hb-structure",
    "hb-structure",
    "hb-structure",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-respiration/22.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 22
    }
   ]
  },
  {
   "q": "With an oxyphoric power of 1.39 mL per g, how much O₂ can the haemoglobin of 100 mL of blood bind at an Hb level of 10 g per 100 mL?",
   "options": [
    "1.39 mL",
    "13.9 mL",
    "139 mL",
    "20.85 mL"
   ],
   "answer": 1,
   "why": "1.39 mL/g × 10 g = 13.9 mL of O₂ per 100 mL of blood, the maximum combined O₂.",
   "slides": [
    {
     "src": "files/slides/physics1-respiration/24.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 24
    }
   ],
   "notes": [
    "This is the amount bound by one gram only.",
    "",
    "This slips a decimal place.",
    "This is the amount for 15 g of Hb per 100 mL."
   ],
   "tags": [
    "oxyphoric power of Hb"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "calc-decimal",
    null,
    "calc-decimal",
    "calc-value"
   ]
  },
  {
   "q": "Arterial oxygen saturation of a normal resting subject is typically between:",
   "options": [
    "95% and 100%",
    "75% and 80%",
    "60% and 70%",
    "85% and 90%"
   ],
   "answer": 0,
   "why": "SO₂ = oxyHb/(oxyHb + deoxyHb) × 100; it is 95-100% in normal arterial blood.",
   "slides": [
    {
     "src": "files/slides/physics1-respiration/25.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 25
    }
   ],
   "notes": [
    "",
    "This is nearer to venous saturation.",
    "This is far below the normal arterial range.",
    "This is below the normal arterial range."
   ],
   "tags": [
    "O2 saturation - normal"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "so2-range",
    "so2-range",
    "so2-range"
   ]
  },
  {
   "q": "The sigmoid shape of the oxyhaemoglobin dissociation curve shows that each O₂ bound to Hb:",
   "options": [
    "Converts Hb to the T form",
    "Lowers the affinity for the O₂ molecules not yet bound",
    "Leaves the affinity for further O₂ unchanged",
    "Raises the affinity for the O₂ molecules not yet bound"
   ],
   "answer": 3,
   "why": "Each bound O₂ changes the structure of Hb toward the R form, with stronger affinity for the O₂ not yet bound.",
   "notes": [
    "Binding favours the R form, not the T form.",
    "The sigmoid shape reflects increasing affinity as O₂ binds.",
    "Unchanged affinity would give a hyperbolic curve.",
    ""
   ],
   "tags": [
    "oxyhaemoglobin curve - sigmoid"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "odc-cooperativity",
    "odc-cooperativity",
    "odc-cooperativity",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-respiration/26.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 26
    }
   ]
  },
  {
   "q": "Hb in its deoxygenated state is in the:",
   "options": [
    "T form, with high affinity for O₂",
    "R form, with high affinity for O₂",
    "T form, with low affinity for O₂",
    "R form, with low affinity for O₂"
   ],
   "answer": 2,
   "why": "Deoxygenated Hb is T (tense, low affinity), which explains the first segment of the curve; successive O₂ binding promotes the R (relaxed, high affinity) form.",
   "notes": [
    "The T form is tense and has low affinity.",
    "Deoxygenated Hb is the T form.",
    "",
    "The R form is relaxed, with high affinity."
   ],
   "tags": [
    "Hb - T and R forms"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "t-r-forms",
    "t-r-forms",
    null,
    "t-r-forms"
   ]
  },
  {
   "q": "Which changes lower the affinity of Hb for O₂, that is raise the P50?",
   "options": [
    "A fall in pH",
    "A fall in PCO₂",
    "A rise in temperature",
    "A fall in 2,3-DPG"
   ],
   "answers": [
    0,
    2
   ],
   "multi": true,
   "why": "Lower pH (Bohr effect), higher PCO₂, higher temperature and more 2,3-DPG favour the T form, raising P50; this favours tissue oxygenation.",
   "notes": [
    "",
    "A rise in PCO₂, not a fall, lowers the affinity.",
    "",
    "A rise in 2,3-DPG favours the T form and lowers affinity."
   ],
   "tags": [
    "oxyhaemoglobin curve - shifts"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    "p50-factors",
    null,
    "p50-factors"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-respiration/30.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 30
    }
   ]
  },
  {
   "q": "In carbon monoxide poisoning:",
   "options": [
    "CO binds Hb far more avidly than O₂, causing carboxyhaemoglobinaemia",
    "CO binds Hb more weakly than O₂ and leaves it at once",
    "CO oxidises the ferrous iron of heme to the ferric form",
    "CO displaces O₂ only when PO₂ is above normal"
   ],
   "answer": 0,
   "why": "CO has a very strong affinity for Hb and binds faster than O₂ to heme iron; methaemoglobinaemia is a different problem: ferrous iron oxidised to ferric.",
   "notes": [
    "",
    "CO has a very strong affinity for Hb, much more than O₂.",
    "This describes methaemoglobinaemia, not CO poisoning.",
    "CO binds readily at normal PO₂ and faster than O₂."
   ],
   "tags": [
    "carboxyhaemoglobin"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    "co-poisoning",
    "co-methb",
    "co-poisoning"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-respiration/29.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 29
    }
   ]
  },
  {
   "q": "Which form carries the largest share of the CO₂ eliminated by the lungs?",
   "options": [
    "Carbonic acid",
    "Bicarbonates",
    "Dissolved CO₂",
    "Carbamino compounds"
   ],
   "answer": 1,
   "why": "Most CO₂ is carried as bicarbonate, formed by hydration of CO₂ to H₂CO₃; the rest is carbamino compounds and dissolved CO₂.",
   "notes": [
    "Carbonic acid dissociates almost at once into bicarbonate and H⁺; it is not itself a transport form.",
    "",
    "Dissolved CO₂ is a small portion, about 5% of venous CO₂.",
    "Carbamino compounds come second, as CO₂ bound to NH₂ groups."
   ],
   "tags": [
    "CO2 transport - forms"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "co2-forms",
    null,
    "co2-forms",
    "co2-forms"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-respiration/31.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 31
    }
   ]
  },
  {
   "q": "The hydration of CO₂ into H₂CO₃ is slow in plasma and fast in red cells thanks to:",
   "options": [
    "Haemoglobin",
    "Surfactant",
    "2,3-DPG",
    "Carbonic anhydrase"
   ],
   "answer": 3,
   "why": "Carbonic anhydrase in red cells catalyses CO₂ + H₂O into H₂CO₃, which dissociates into HCO₃⁻ and H⁺.",
   "notes": [
    "Hb buffers H⁺ ions but does not catalyse the hydration.",
    "Surfactant acts in the alveoli on surface tension.",
    "2,3-DPG modifies Hb affinity for O₂.",
    ""
   ],
   "tags": [
    "bicarbonate - carbonic anhydrase"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "enzyme-confusion",
    "enzyme-confusion",
    "enzyme-confusion",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-respiration/32.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 32
    }
   ]
  },
  {
   "q": "About two thirds of the bicarbonate formed in red cells leaves them in exchange for:",
   "options": [
    "Cl⁻",
    "Na⁺",
    "K⁺",
    "H⁺"
   ],
   "answer": 0,
   "why": "HCO₃⁻ leaves in exchange for Cl⁻ (Hamburger effect), while reduced Hb buffers the H⁺ left inside.",
   "notes": [
    "",
    "The exchange is with an anion: chloride.",
    "The exchange is with chloride, not potassium.",
    "H⁺ is buffered by reduced Hb inside the cell."
   ],
   "tags": [
    "Hamburger effect"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    null,
    "hamburger",
    "hamburger",
    "hamburger"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-respiration/32.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 32
    }
   ]
  },
  {
   "q": "Carbamino compounds form when CO₂ binds to:",
   "options": [
    "Phospholipids of the surfactant film",
    "The iron atom of the heme group",
    "Terminal NH₂ groups of proteins such as haemoglobin",
    "Bicarbonate ions in the plasma"
   ],
   "answer": 2,
   "why": "CO₂ + Hb·NH₂ gives HbNCOO⁻ + H⁺; the reaction is promoted by the deoxygenation of oxyHb in the tissues.",
   "notes": [
    "Surfactant lines the alveoli and does not carry CO₂.",
    "The iron binds O₂ or CO; CO₂ binds the amine groups.",
    "",
    "Bicarbonate is itself a form of CO₂ transport, not a carrier."
   ],
   "tags": [
    "carbamino compounds"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    "carbamino",
    "carbamino",
    null,
    "carbamino"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-respiration/33.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 33
    }
   ]
  },
  {
   "q": "In the lung, fixation of O₂ on Hb releases H⁺ ions. This shifts HCO₃⁻ + H⁺ toward:",
   "options": [
    "More carbamino compounds on Hb",
    "CO₂ and water, so that CO₂ is eliminated",
    "Carboxyhaemoglobin and water",
    "Bicarbonate retained inside the red cell"
   ],
   "answer": 1,
   "why": "HCO₃⁻ + H⁺ → H₂CO₃ → CO₂ + H₂O releases CO₂ for pulmonary elimination.",
   "notes": [
    "Oxygenation of Hb reduces CO₂ binding as carbamino compounds.",
    "",
    "Carboxyhaemoglobin forms only with carbon monoxide.",
    "The extra H⁺ drives the reaction toward CO₂ release."
   ],
   "tags": [
    "lung - CO2 release"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    "lung-co2",
    null,
    "lung-co2",
    "lung-co2"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-respiration/32.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 32
    }
   ]
  },
  {
   "q": "Hypoventilation causes:",
   "options": [
    "Raised PaO₂ and hypercapnia",
    "Hypoxia and hypocapnia",
    "Raised PaO₂ and hypocapnia",
    "Hypoxia and hypercapnia"
   ],
   "answer": 3,
   "why": "Hypoventilation lowers PaO₂ (hypoxia) and raises PaCO₂ (hypercapnia); hyperventilation lowers PaCO₂ (hypocapnia) with PaO₂ little modified.",
   "notes": [
    "Hypoventilation lowers PaO₂.",
    "With hypoventilation CO₂ is retained, so PaCO₂ rises.",
    "These are not the results of poor ventilation: PaO₂ falls and PaCO₂ rises.",
    ""
   ],
   "tags": [
    "ventilation disorders"
   ],
   "level": "understanding",
   "sec": "s5",
   "miss": [
    "ventilation-disorder",
    "ventilation-disorder",
    "ventilation-disorder",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-respiration/35.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 35
    }
   ]
  },
  {
   "q": "Which compartment does the arrow mark?",
   "target": "atm",
   "options": [
    "Pulmonary capillary",
    "Tissue exchange",
    "Alveolar air",
    "Atmospheric air"
   ],
   "answer": 3,
   "why": "The arrow points to: Atmospheric air. PO₂ ≈ 152 mmHg, PCO₂ ≈ 0.2 mmHg at sea level.",
   "notes": [
    "Blood entering the pulmonary capillary has PO₂ 40 and PCO₂ 47 mmHg. The arrow marks another site.",
    "Tissue exchange is the blood-to-cell diffusion, with the gradients reversed compared with the lung. The arrow marks another site.",
    "Alveolar air has PO₂ about 100 and PCO₂ 40 mmHg. The arrow marks another site.",
    ""
   ],
   "tags": [
    "partial pressures - atmosphere"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/physics1-respiration/09.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 9
    }
   ]
  },
  {
   "q": "The arrow points to which part of the gas path?",
   "target": "alv",
   "options": [
    "Alveolar-capillary diffusion",
    "Alveolar air",
    "Atmospheric air",
    "Tissue exchange"
   ],
   "answer": 1,
   "why": "The arrow points to: Alveolar air. PO₂ ≈ 100-103, PCO₂ ≈ 40 mmHg.",
   "notes": [
    "Alveolar-capillary diffusion is the simple diffusion of the dissolved gases across the membrane. The arrow marks another site.",
    "",
    "Atmospheric air has PO₂ 152 and PCO₂ 0.2 mmHg at sea level. The arrow marks another site.",
    "Tissue exchange is the blood-to-cell diffusion, with the gradients reversed compared with the lung. The arrow marks another site."
   ],
   "tags": [
    "partial pressures - alveolus"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/physics1-respiration/09.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 9
    }
   ]
  },
  {
   "q": "Which site does the arrow indicate on the diagram?",
   "target": "cap",
   "options": [
    "Atmospheric air",
    "Alveolar-capillary diffusion",
    "Alveolar air",
    "Pulmonary capillary"
   ],
   "answer": 3,
   "why": "The arrow points to: Pulmonary capillary (entering). Venous blood PO₂ ≈ 40, PCO₂ ≈ 47 mmHg: O₂ enters the blood, CO₂ leaves.",
   "notes": [
    "Atmospheric air has PO₂ 152 and PCO₂ 0.2 mmHg at sea level. The arrow marks another site.",
    "Alveolar-capillary diffusion is the simple diffusion of the dissolved gases across the membrane. The arrow marks another site.",
    "Alveolar air has PO₂ about 100 and PCO₂ 40 mmHg. The arrow marks another site.",
    ""
   ],
   "tags": [
    "partial pressures - capillary"
   ],
   "level": "recall",
   "sec": "s1"
  },
  {
   "q": "Identify the step marked by the arrow.",
   "target": "tis",
   "options": [
    "Pulmonary capillary",
    "Tissue exchange",
    "Atmospheric air",
    "Alveolar air"
   ],
   "answer": 1,
   "why": "The arrow points to: Tissue exchange. In tissues the gradients reverse: O₂ diffuses to cells, CO₂ to blood.",
   "notes": [
    "Blood entering the pulmonary capillary has PO₂ 40 and PCO₂ 47 mmHg. The arrow marks another site.",
    "",
    "Atmospheric air has PO₂ 152 and PCO₂ 0.2 mmHg at sea level. The arrow marks another site.",
    "Alveolar air has PO₂ about 100 and PCO₂ 40 mmHg. The arrow marks another site."
   ],
   "tags": [
    "tissue gas exchange"
   ],
   "level": "recall",
   "sec": "s1"
  },
  {
   "q": "What process is shown by the arrow?",
   "target": "fick",
   "options": [
    "Pulmonary capillary",
    "Alveolar air",
    "Alveolar-capillary diffusion",
    "Tissue exchange"
   ],
   "answer": 2,
   "why": "The arrow points to: Alveolar-capillary diffusion. Flux proportional to diffusion coefficient, solubility, surface and pressure difference, inversely to membrane thickness.",
   "notes": [
    "Blood entering the pulmonary capillary has PO₂ 40 and PCO₂ 47 mmHg. The arrow marks another site.",
    "Alveolar air has PO₂ about 100 and PCO₂ 40 mmHg. The arrow marks another site.",
    "",
    "Tissue exchange is the blood-to-cell diffusion, with the gradients reversed compared with the lung. The arrow marks another site."
   ],
   "tags": [
    "Fick - alveolar-capillary diffusion"
   ],
   "level": "recall",
   "sec": "s1"
  },
  {
   "q": "A patient with a thickened alveolar-capillary membrane breathes fast. Arterial PO2 is 60 mmHg and PCO2 32 mmHg. Why is the oxygen low while the carbon dioxide is not raised?",
   "options": [
    "The CO2 pressure gradient is much larger than the oxygen gradient",
    "The thickened membrane slows oxygen but has no effect on the flux of CO2",
    "Faster breathing removes CO2 from the alveoli but lowers their oxygen just as much",
    "CO2 is far more soluble, so it still crosses, and faster breathing washes it out"
   ],
   "answer": 3,
   "why": "Flux depends on the solubility coefficient, which is about 20 times higher for CO2, so a thick membrane limits oxygen first. The low oxygen drives faster breathing, which clears more CO2 and gives hypocapnia, while the diffusion barrier keeps arterial oxygen low.",
   "notes": [
    "The CO2 gradient is the smaller one, about 7 against 60 mmHg.",
    "Thickness divides the flux of both gases; CO2 simply keeps enough reserve.",
    "Hyperventilation renews alveolar air; it does not take oxygen away from it.",
    ""
   ],
   "miss": [
    "co2-gradient-larger",
    "membrane-spares-co2",
    "hyperventilation-lowers-o2",
    null
   ],
   "tags": [
    "clinical-case",
    "Thickened alveolar membrane - blood gases"
   ],
   "level": "application",
   "sec": "s5",
   "followUps": {
    "2": [
     {
      "q": "What does pure hypoventilation do to arterial gases?",
      "options": [
       "Normal PO2 with low PCO2",
       "High PO2 with high PCO2",
       "Low PO2 with high PCO2",
       "Low PO2 with low PCO2"
      ],
      "answer": 2,
      "why": "When alveolar air is renewed poorly, oxygen falls and CO2 builds up.",
      "notes": [
       "That fits hyperventilation.",
       "Less ventilation cannot raise oxygen.",
       "",
       "CO2 cannot be washed out when ventilation falls."
      ],
      "tags": [
       "Hypoventilation"
      ],
      "level": "recall"
     }
    ]
   }
  },
  {
   "q": "A pale woman has 8 g of haemoglobin per 100 mL of blood. Her arterial PO2 is 100 mmHg and saturation 98 percent. Haemoglobin binds 1.39 mL of oxygen per gram. Which statements are correct?",
   "options": [
    "Her dissolved oxygen is about the same as in a healthy person",
    "Her bound oxygen is about 11 mL per 100 mL of blood",
    "Her arterial PO2 should be low, since haemoglobin is low",
    "Her blood content is much reduced despite normal gas exchange",
    "Her normal saturation shows a normal oxygen content"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "Bound oxygen is 1.39 x 8 x 0.98, about 10.9 mL per 100 mL, against about 20 with 15 g. Dissolved oxygen follows PO2 by Henry's law and is unchanged, but it is only a tiny share. So content is much reduced although PO2 and saturation look normal.",
   "notes": [
    "",
    "",
    "PO2 reflects the gas dissolved in plasma, set by the lungs, not by the amount of haemoglobin.",
    "",
    "Saturation is the share of the haemoglobin present that is occupied, not how much haemoglobin there is."
   ],
   "miss": [
    null,
    null,
    "po2-depends-on-hb",
    null,
    "saturation-equals-content"
   ],
   "tags": [
    "clinical-case",
    "Anaemia - oxygen content"
   ],
   "level": "application",
   "sec": "s3",
   "followUps": {
    "4": [
     {
      "q": "What determines the amount of dissolved oxygen in plasma?",
      "options": [
       "The number of red cells",
       "The partial pressure of the gas",
       "The haemoglobin concentration",
       "The percentage saturation of haemoglobin"
      ],
      "answer": 1,
      "why": "Henry's law: the dissolved amount is proportional to partial pressure.",
      "notes": [
       "Dissolved gas does not need cells.",
       "",
       "It sets the bound oxygen.",
       "Saturation concerns bound oxygen."
      ],
      "tags": [
       "Dissolved oxygen"
      ],
      "level": "recall"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/physics1-respiration/25.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 25
    }
   ]
  },
  {
   "q": "A premature newborn on a ventilator receives 10 mL per breath for a pressure change of 20 cmH2O. After surfactant is given into the airways, the same 10 mL needs only 10 cmH2O. What has happened?",
   "options": [
    "Compliance has halved, because less pressure now acts on the alveoli",
    "Compliance has doubled, because surface tension in the alveoli has fallen",
    "Compliance is unchanged, because the delivered volume is the same",
    "Elastance has doubled, because the alveoli have now become easier to distend"
   ],
   "answer": 1,
   "why": "Compliance is dV/dP: 10/20 = 0.5 mL per cmH2O before and 10/10 = 1 after. Surfactant lowers the tension at the air-liquid surface, so alveoli open and stay open at end expiration and inspiration needs less work.",
   "notes": [
    "Compliance is volume per unit pressure: the same volume for less pressure means more of it.",
    "",
    "Compliance compares the volume with the pressure needed to obtain it.",
    "Elastance is the opposite of ease of distension; it is pressure per unit volume."
   ],
   "miss": [
    "compliance-inverted",
    null,
    "volume-only",
    "elastance-as-ease"
   ],
   "tags": [
    "clinical-case",
    "Surfactant and compliance"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "3": [
     {
      "q": "How are elastance and compliance related?",
      "options": [
       "Elastance is the inverse of compliance",
       "Elastance equals compliance times volume",
       "They are unrelated",
       "Both rise together"
      ],
      "answer": 0,
      "why": "Compliance is dV/dP, the ease of distension, and elastance is dP/dV, so E = 1/C.",
      "notes": [
       "",
       "They are reciprocal quantities.",
       "Both come from the same volume and pressure changes.",
       "A lung that is easy to distend has a low elastance."
      ],
      "tags": [
       "Elastance"
      ],
      "level": "recall"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/physics1-respiration/16.webp",
     "lec": "Biophysics of respiration and gas transport",
     "n": 16
    }
   ]
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>The partial pressures that drive exchange</strong>: alveolar air <strong>PO₂ 100, PCO₂ 40 mmHg</strong>; blood arriving <strong>PO₂ 40, PCO₂ 47</strong>. So <strong>O₂ crosses down a 60 mmHg gradient and CO₂ down only 7</strong> — and CO₂ still keeps up, <strong>because it is about 20 times more soluble</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The diffusion flux</strong>: <strong>Φ = D·s·S·ΔP/(22.4·e)</strong> — it <strong>rises with the gradient, the solubility and the surface</strong>, and <strong>falls as the membrane thickens</strong>. Hence a thickened membrane <strong>affects oxygen first</strong>: <strong>hypoxia with hypocapnia</strong>, because the compensating hyperventilation blows off CO₂."
  },
  {
   "t": "note",
   "html": "<strong>Compliance against elastance</strong>: <strong>C = dV/dP</strong> is the ease of distension, <strong>E = dP/dV = 1/C</strong> its inverse. Airflow is driven by <strong>ΔP = Palv − Patm</strong> — <strong>alveolar pressure below atmospheric on inspiration, above it on expiration</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>Surfactant</strong>, from <strong>type II pneumocytes</strong>, lowers surface tension: it <strong>stabilises alveolar volumes, prevents collapse at end-expiration and reduces inspiratory work</strong>. Its absence in the premature newborn gives <strong>hyaline membrane disease</strong>."
  },
  {
   "t": "note",
   "html": "<strong>How the oxygen travels</strong>: <strong>only 2% dissolved, 98% on haemoglobin</strong> — <strong>yet the dissolved fraction is the one that diffuses</strong>. The oxyphoric power is <strong>1.39 mL O₂ per g Hb</strong>, so 15 g/100 mL carries about <strong>20.85 mL/100 mL</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Why the dissociation curve is sigmoid</strong>: <strong>each bound O₂ raises the affinity for the next</strong> — deoxygenated Hb is the <strong>T (tense), low-affinity</strong> form and binding shifts it to the <strong>R (relaxed), high-affinity</strong> form. <strong>P50 is the PO₂ at 50% saturation, and a higher P50 means lower affinity</strong>."
  },
  {
   "t": "note",
   "html": "<strong>What shifts the curve right</strong> — lower affinity, <strong>better tissue delivery</strong>: <strong>a fall in pH (Bohr effect)</strong>, <strong>a rise in PCO₂</strong>, <strong>a rise in temperature</strong>, <strong>a rise in 2,3-DPG</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The three forms of CO₂</strong>: <strong>bicarbonate the largest share</strong> — made fast in the red cell by <strong>carbonic anhydrase</strong>, with <strong>HCO₃⁻ leaving in exchange for Cl⁻ (the Hamburger or chloride shift)</strong> · <strong>carbamino</strong> compounds on terminal NH₂ groups, <strong>favoured by deoxygenation (Haldane effect)</strong> · <strong>about 5% dissolved</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>Carbon monoxide against methaemoglobin</strong>: <strong>CO binds haemoglobin far more avidly than oxygen</strong>; <strong>methaemoglobinaemia</strong> is different — the <strong>iron is oxidised from ferrous to ferric and cannot carry oxygen at all</strong>."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Five processes of respiration?",
   "back": "Pulmonary ventilation, gas exchange in lungs, gas transport in blood, gas exchange in tissues, mitochondrial oxidation."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Zones of the respiratory system?",
   "back": "Conduction zone (to terminal bronchioles: warm, filter, humidify) and respiratory zone (lobules, alveoli: exchange)."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Partial pressures along the path?",
   "back": "Atmosphere PO₂ 152, PCO₂ 0.2; alveolus PO₂ ~100, PCO₂ 40; venous blood PO₂ 40, PCO₂ 47 mmHg."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Fick's law for alveolar diffusion?",
   "back": "Flux ∝ diffusion coefficient × solubility × surface × ΔP / membrane thickness; CO₂ ~20× more soluble than O₂."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Role of surfactant?",
   "back": "Made by type II pneumocytes; lowers surface tension, prevents end-expiratory collapse (Laplace), opens newborn lungs; absence → hyaline membrane disease."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Transport of O₂ and CO₂?",
   "back": "O₂: ~98% on haemoglobin, rest dissolved. CO₂: ~70% bicarbonate, ~20% carbamino, ~7-10% dissolved."
  },
  {
   "id": "img-atm",
   "type": "image",
   "target": "atm",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Atmospheric air. PO₂ ≈ 152 mmHg, PCO₂ ≈ 0.2 mmHg at sea level."
  },
  {
   "id": "img-alv",
   "type": "image",
   "target": "alv",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Alveolar air. PO₂ ≈ 100-103, PCO₂ ≈ 40 mmHg."
  },
  {
   "id": "img-cap",
   "type": "image",
   "target": "cap",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Pulmonary capillary (entering). Venous blood PO₂ ≈ 40, PCO₂ ≈ 47 mmHg: O₂ enters the blood, CO₂ leaves."
  },
  {
   "id": "img-tis",
   "type": "image",
   "target": "tis",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Tissue exchange. In tissues the gradients reverse: O₂ diffuses to cells, CO₂ to blood."
  },
  {
   "id": "img-fick",
   "type": "image",
   "target": "fick",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Alveolar-capillary diffusion. Flux proportional to diffusion coefficient, solubility, surface and pressure difference, inversely to membrane thickness."
  }
 ],
 "deeper": [
  {
   "title": "Why small alveoli need surfactant",
   "html": "<p>By Laplace's law, the pressure needed to keep a bubble open is proportional to surface tension and inversely to radius. Without surfactant, small alveoli would have higher internal pressure than large ones, empty into them and collapse. Surfactant lowers surface tension more as alveoli shrink, stabilising them; premature babies lacking it cannot keep their alveoli open.</p><p class='src'>Source: the lecture's surfactant and alveolar-capillary barrier slides.</p>"
  }
 ],
 "resources": [
  {
   "title": "Gas exchange (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/human-biology/circulatory-pulmonary",
   "kind": "Website",
   "why": "Lungs, partial pressures and gas transport.",
   "note": ""
  },
  {
   "title": "Respiratory distress syndrome (NHLBI)",
   "url": "https://www.nhlbi.nih.gov/health/respiratory-distress-syndrome",
   "kind": "Website",
   "why": "Surfactant deficiency in premature babies.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Gas exchange (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/human-biology/circulatory-pulmonary"
  },
  {
   "name": "Respiratory distress syndrome (NHLBI)",
   "url": "https://www.nhlbi.nih.gov/health/respiratory-distress-syndrome"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 0.08,
  "target": 40,
  "styleNote": "Short stems with four options, single-answer and choose-all mixed. Wrong lines are near-true: alveolar values given for atmospheric ones, O2 and CO2 swapped, a doubled or halved flux, T and R forms swapped, the direction of a P50 shift reversed. Short calculations with clean numbers. No past papers exist for Physics."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["physics1-acid-base"] = {
 "id": "physics1-acid-base",
 "subject": "physics1",
 "group": "Membranes and major functions",
 "title": "Acid-base balance",
 "sourceFile": "Acid-base balance (Physics, Pr. Ghfir)",
 "sourceUrl": "https://drive.google.com/file/d/1clVlTBEEQtQitP6gskQ5gF42RXuDLLu8/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "pH, acids and bases",
   "html": "<p>Acid-base balance is the set of mechanisms that keep the concentration of H⁺ in the internal environment constant; deviations can be incompatible with life. <strong>pH = −log [H⁺] = log 1/[H⁺]</strong> (decimal logarithm), so <strong>[H⁺] = 10 to the power −pH mol/L</strong>: one pH unit is a tenfold change in [H⁺] (pH 7.4 to 6.4 means ten times more H⁺).</p><table><tr><th>pH</th><th>Solution</th></tr><tr><td>7.00</td><td>Neutral</td></tr><tr><td>Below 7.00</td><td>Acidic</td></tr><tr><td>Above 7.00</td><td>Basic</td></tr></table><table><tr><th>Normal pH</th><th>Value</th></tr><tr><td>Arterial blood</td><td>7.38 to 7.42</td></tr><tr><td>Venous blood</td><td>7.36 to 7.41</td></tr><tr><td>Range compatible with life</td><td>7.00 to 7.80</td></tr></table><p>An <strong>acid</strong> releases H⁺; a <strong>base</strong> captures H⁺. A conjugate pair is linked by A ⇌ B + H⁺. A <strong>strong acid</strong> dissociates easily: <strong>high Ka, low pKa</strong> (pKa = −log Ka). A <strong>weak acid</strong> is little dissociated: low Ka, high pKa.</p>"
  },
  {
   "id": "s1",
   "title": "Buffer systems",
   "html": "<p>A <strong>buffer</strong> is a mixture of a weak acid and its conjugate base that dampens pH changes from adding or removing H⁺; its action is <strong>very fast</strong>.</p><table><tr><th>Type</th><th>Meaning</th><th>Examples</th></tr><tr><td>Open</td><td>Total acid plus base varies through exchange with the outside</td><td>H₂CO₃/HCO₃⁻ (lungs remove CO₂, kidney regenerates HCO₃⁻)</td></tr><tr><td>Closed</td><td>[A] + [B] stays constant</td><td>Phosphate, proteins, haemoglobin</td></tr></table><table><tr><th>Buffer</th><th>Key facts</th></tr><tr><td>Bicarbonate</td><td>pKa 6.1 at 37 °C. [HCO₃⁻] 24 to 28 mmol/L; PCO₂ 40 ± 3 mmHg; [H₂CO₃] = a·PCO₂ with a = 0.03 mmol/L per mmHg, so about 1.2 mmol/L at 40 mmHg (the slide prints 12). Dissolved CO₂ and H₂CO₃ are in equilibrium</td></tr><tr><td>Phosphate</td><td>Intracellular and kidney. pH = 6.82 + log [HPO₄²⁻]/[H₂PO₄⁻]; ratio 1 gives 6.82, ratio 4 gives about 7.4</td></tr><tr><td>Proteins</td><td>Intracellular and plasma, behave as weak acids</td></tr><tr><td>Haemoglobin</td><td>Most important erythrocyte buffer, HbH ⇌ Hb⁻ + H⁺; why blood buffers more than plasma</td></tr></table><p><strong>Henderson-Hasselbalch</strong>: pH = 6.1 + log [HCO₃⁻]/(a·PCO₂), equivalent to [HCO₃⁻] = a·PCO₂·10^(pH − 6.1). Worked values: 24 mmol/L and PCO₂ 40 give 6.1 + log 20 = 7.40; PCO₂ 80 gives 6.1 + log 10 = 7.10; at pH 7.10 and PCO₂ 40, [HCO₃⁻] = 0.03 × 40 × 10 = 12 mmol/L.</p><p>Other intracellular buffers (phosphates, proteinates, bicarbonates) take up excess H⁺ in exchange for K⁺ and act before the kidney.</p>"
  },
  {
   "id": "s2",
   "title": "H⁺ balance and regulation",
   "html": "<p><strong>Inputs of H⁺</strong>: food, through catabolism of proteins (sulfuric and phosphoric acids), and metabolism, through CO₂ from carbohydrate catabolism: CO₂ + H₂O ⇌ H₂CO₃ ⇌ HCO₃⁻ + H⁺. Pathological inputs or losses: vomiting or gastric aspiration (acid loss), some secretory diarrhoeas (base loss), organic acids (diabetic ketoacidosis, lactic acid), hypo or hypercapnia, renal bicarbonate leak.</p><table><tr><th>Line of defence</th><th>Speed</th><th>Action</th></tr><tr><td>Buffers</td><td>Immediate: first and fastest</td><td>Damp the fall in pH</td></tr><tr><td>Lungs</td><td>A few minutes</td><td>Chemoreceptors read PaCO₂: rise gives hyperventilation, fall gives hypoventilation; CO₂ eliminated through the open bicarbonate system</td></tr><tr><td>Kidney</td><td>Hours to days; finalises the regulation</td><td>Excretes H⁺ as titratable acidity and NH₄⁺; reabsorbs HCO₃⁻ along the nephron; secretes HCO₃⁻ in metabolic alkalosis</td></tr></table>"
  },
  {
   "id": "s3",
   "title": "Acid-base disorders and the Davenport diagram",
   "html": "<p>Normal state: PCO₂ 40 ± 3 mmHg, arterial pH 7.40 ± 0.02, [HCO₃⁻] 24 to 28 mmol/L. PCO₂ above 43 mmHg is <strong>hypercapnia</strong>; below 37 mmHg <strong>hypocapnia</strong>. Disorders are abnormalities of <strong>volatile acid</strong> (dissolved CO₂: respiratory) or of <strong>fixed acid</strong> (metabolic). A disorder is <strong>pure</strong> if one class is affected, <strong>mixed</strong> if more than one primary disorder coexist, and <strong>compensated</strong> when the other class varies in the opposite direction (lungs compensate metabolic disorders, kidneys respiratory ones); compensation is <strong>total</strong> if pH returns to normal, otherwise <strong>partial</strong>.</p><table><tr><th>Disorder</th><th>pH</th><th>Key value</th><th>Cause</th><th>Compensation</th></tr><tr><td>Respiratory acidosis</td><td>below 7.38</td><td>PCO₂ above 43</td><td>Hypoventilation from neurological or respiratory disease</td><td>Kidney reabsorbs HCO₃⁻ and eliminates H⁺</td></tr><tr><td>Respiratory alkalosis</td><td>above 7.42</td><td>PCO₂ below 37</td><td>Hyperventilation, often from hypoxia</td><td>Kidney eliminates HCO₃⁻</td></tr><tr><td>Metabolic acidosis</td><td>below 7.38</td><td>HCO₃⁻ below 24</td><td>Excess H⁺ (ketoacidosis), HCO₃⁻ loss (diarrhoea), poor H⁺ elimination (renal failure)</td><td>Hyperventilation, hypocapnia, short term</td></tr><tr><td>Metabolic alkalosis</td><td>above 7.42</td><td>HCO₃⁻ above 28</td><td>Excess alkali, often iatrogenic; loss of fixed acid (repeated vomiting)</td><td>Hypoventilation, usually partial because of the risk of hypoxia</td></tr></table><p>Clinical assessment centres on the open H₂CO₃/HCO₃⁻ system through the Henderson-Hasselbalch equation.</p><p><strong>Davenport diagram</strong>: [HCO₃⁻] as a function of pH. For a given PCO₂ the curve is a <strong>PCO₂ isobar</strong>. An isolated change of volatile acid moves along the linear buffer zone of the titration curve, giving the straight <strong>CO₂ equilibrium line</strong> whose slope is equal and opposite to the buffering capacity of the closed buffers; the one through pH 7.40 and [HCO₃⁻] 24 mmol/L is the <strong>normal equilibrium line (NEL)</strong>. The NEL separates the metabolic acidosis zone (below and left, low pH) from the metabolic alkalosis zone (above and right). <strong>Above the normal isobar</strong> there is excess volatile acid (respiratory acidosis); <strong>below it</strong>, a deficit (respiratory alkalosis).</p>"
  }
 ],
 "exam": [
  "Arterial pH 7.38-7.42; life-compatible ~7.00-7.80.",
  "pH = −log[H⁺].",
  "Strong acid: high Ka, low pKa; weak acid: low Ka, high pKa.",
  "Buffer = weak acid + conjugate base.",
  "Open buffer: H₂CO₃/HCO₃⁻, pKa 6.1; HCO₃⁻ 24-28 mmol/L; PCO₂ 40 mmHg.",
  "pH = 6.1 + log[HCO₃⁻]/(0.03·PCO₂) ≈ 6.1 + log 20 = 7.40.",
  "Closed buffers: phosphate (pKa 6.82), proteins, haemoglobin.",
  "Acidosis: H⁺ enters cells in exchange for K⁺.",
  "Respiratory disorders: PCO₂; metabolic disorders: HCO₃⁻.",
  "Lungs compensate in minutes; kidneys in hours-days."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Henderson-Hasselbalch and the four disorders",
   "caption": "pH = 6.1 + log [HCO₃⁻] / (0.03 × PCO₂). Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs>",
   "parts": {
    "ra": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"20\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Respiratory acidosis:",
      "PCO₂ ↑ (hypoventilation)"
     ],
     "lx": 105,
     "ly": 68
    },
    "ma": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"200\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Metabolic acidosis:",
      "HCO₃⁻ ↓"
     ],
     "lx": 285,
     "ly": 68
    },
    "ralk": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"380\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Respiratory alkalosis:",
      "PCO₂ ↓ (hyperventilation)"
     ],
     "lx": 465,
     "ly": 68
    },
    "malk": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"560\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Metabolic alkalosis:",
      "HCO₃⁻ ↑"
     ],
     "lx": 645,
     "ly": 68
    },
    "lung": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"160\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Lungs adjust PCO₂",
      "(minutes)"
     ],
     "lx": 260,
     "ly": 198
    },
    "kid": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"420\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Kidneys adjust HCO₃⁻, H⁺",
      "(hours-days)"
     ],
     "lx": 520,
     "ly": 198
    }
   },
   "arrows": {
    "ra": [
     {
      "t": [
       20,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "ma": [
     {
      "t": [
       200,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "ralk": [
     {
      "t": [
       380,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "malk": [
     {
      "t": [
       560,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "lung": [
     {
      "t": [
       160,
       178
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "kid": [
     {
      "t": [
       420,
       178
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ]
   }
  },
  "mindmap": {
   "root": "Acid-base balance",
   "branches": [
    [
     "pH",
     [
      "−log[H⁺]",
      "Arterial 7.38-7.42"
     ]
    ],
    [
     "Buffers",
     [
      "Open: HCO₃⁻/CO₂ (pKa 6.1)",
      "Phosphate (6.82)",
      "Proteins, haemoglobin"
     ]
    ],
    [
     "Henderson-Hasselbalch",
     [
      "6.1 + log HCO₃⁻/(0.03 PCO₂)",
      "Ratio 20 → 7.40"
     ]
    ],
    [
     "Disorders",
     [
      "Resp. acidosis / alkalosis: PCO₂",
      "Metab. acidosis / alkalosis: HCO₃⁻"
     ]
    ],
    [
     "Compensation",
     [
      "Lungs: minutes",
      "Kidneys: hours-days"
     ]
    ]
   ]
  }
 },
 "mcqs": [
  {
   "q": "pH is defined as:",
   "options": [
    "The negative decimal logarithm of the H⁺ concentration",
    "The decimal logarithm of the H⁺ concentration",
    "The negative natural logarithm of the OH⁻ concentration",
    "The H⁺ concentration multiplied by ten"
   ],
   "answer": 0,
   "why": "pH = −log [H⁺] = log 1/[H⁺], so [H⁺] = 10 to the power −pH mol/L.",
   "notes": [
    "",
    "The sign is wrong: pH = −log [H⁺], so a higher [H⁺] gives a lower pH.",
    "pH is defined with the decimal logarithm and with [H⁺].",
    "pH is a logarithm, not a multiple of the concentration."
   ],
   "tags": [
    "pH - definition"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    null,
    "ph-definition",
    "ph-definition",
    "ph-definition"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/04.webp",
     "lec": "Acid-base balance",
     "n": 4
    }
   ]
  },
  {
   "q": "When the pH of a solution falls from 7.4 to 6.4, its H⁺ concentration:",
   "options": [
    "Decreases tenfold",
    "Increases by 10 percent",
    "Increases by 1 mol/L",
    "Increases tenfold"
   ],
   "answer": 3,
   "why": "[H⁺] = 10 to the power −pH; one pH unit down means ten times more H⁺.",
   "notes": [
    "A lower pH means a higher [H⁺].",
    "A fall of one pH unit is a tenfold change.",
    "[H⁺] = 10 to the power −pH, so a unit of pH is a factor of ten, not an addition.",
    ""
   ],
   "tags": [
    "pH - logarithmic scale"
   ],
   "level": "application",
   "sec": "s0",
   "miss": [
    "ph-direction",
    "ph-log-scale",
    "ph-log-scale",
    null
   ]
  },
  {
   "q": "A solution is acidic when its pH is:",
   "options": [
    "Below 7.40",
    "Above 7.00",
    "Below 7.00",
    "Exactly 7.00"
   ],
   "answer": 2,
   "why": "Neutral pH = 7.00; acidic below, basic above.",
   "notes": [
    "7.40 is the blood value; the neutral point is 7.00.",
    "pH above 7.00 is basic.",
    "",
    "pH 7.00 is neutral."
   ],
   "tags": [
    "pH - neutral point"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    "ph-neutral",
    "ph-neutral",
    null,
    "ph-neutral"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/05.webp",
     "lec": "Acid-base balance",
     "n": 5
    }
   ]
  },
  {
   "q": "Normal arterial blood pH is:",
   "options": [
    "7.38 to 7.42",
    "7.36 to 7.41",
    "7.00 to 7.80",
    "7.45 to 7.55"
   ],
   "answer": 0,
   "why": "Arterial pH 7.38-7.42, venous 7.36-7.41, and the range compatible with life 7.00-7.80.",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/16.webp",
     "lec": "Acid-base balance",
     "n": 16
    }
   ],
   "notes": [
    "",
    "This is the venous range.",
    "This is the whole range compatible with life, not the normal range.",
    "This is above the normal arterial range."
   ],
   "tags": [
    "blood pH - normal ranges"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    null,
    "ph-ranges",
    "ph-ranges",
    "ph-ranges"
   ]
  },
  {
   "q": "Which are sources of H⁺ for the body?",
   "options": [
    "Dissolution of oxygen in plasma",
    "CO₂ released by carbohydrate metabolism",
    "Catabolism of food proteins",
    "Renal secretion of bicarbonate"
   ],
   "answers": [
    1,
    2
   ],
   "multi": true,
   "why": "Proteins give sulfuric and phosphoric acids; CO₂ forms H₂CO₃ and so H⁺ and HCO₃⁻.",
   "notes": [
    "Oxygen dissolved in plasma does not produce H⁺.",
    "",
    "",
    "Bicarbonate secretion removes base rather than adding acid."
   ],
   "tags": [
    "H+ inputs"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "h-sources",
    null,
    null,
    "h-sources"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/17.webp",
     "lec": "Acid-base balance",
     "n": 17
    }
   ]
  },
  {
   "q": "A strong acid is characterised by:",
   "options": [
    "A high Ka and a high pKa",
    "A high Ka and a low pKa",
    "A low Ka and a low pKa",
    "A low Ka and a high pKa"
   ],
   "answer": 1,
   "why": "A strong acid dissociates easily: high Ka, low pKa = −log Ka. A weak acid has low Ka and high pKa.",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/07.webp",
     "lec": "Acid-base balance",
     "n": 7
    }
   ],
   "notes": [
    "pKa = −log Ka, so a high Ka gives a low pKa.",
    "",
    "pKa = −log Ka, so a low Ka gives a high pKa.",
    "This describes a weak acid."
   ],
   "tags": [
    "strong and weak acids - Ka and pKa"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "pka-direction",
    null,
    "pka-direction",
    "strong-weak-swap"
   ]
  },
  {
   "q": "Which description fits a buffer system?",
   "options": [
    "A strong acid with its salt, damping pH changes slowly",
    "A solution whose acid and base are always removed by the lungs",
    "A strong base alone, correcting pH over days",
    "A weak acid with its conjugate base, damping pH changes very fast"
   ],
   "answer": 3,
   "why": "A buffer is a mixture of an acid and its conjugate base that dampens pH variations; its action is very fast.",
   "notes": [
    "A buffer is a weak acid with its conjugate base, and it acts very fast.",
    "A buffer is a chemical pair that acts at once; lung removal of CO₂ is a regulation mechanism, not the definition of a buffer.",
    "A buffer needs both members of a conjugate pair and acts at once.",
    ""
   ],
   "tags": [
    "buffer - definition"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "buffer-definition",
    "buffer-definition",
    "buffer-definition",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/09.webp",
     "lec": "Acid-base balance",
     "n": 9
    }
   ]
  },
  {
   "q": "Which are right about open and closed buffer systems?",
   "options": [
    "In an open system the total acid and base concentration varies, by exchange with the outside",
    "Bicarbonate is a closed system because CO₂ stays in the plasma",
    "In a closed system the total acid and base concentration stays constant",
    "Phosphate is the open system of the blood"
   ],
   "answers": [
    0,
    2
   ],
   "multi": true,
   "why": "Open: H₂CO₃/HCO₃⁻, whose components change through ventilation and renal regeneration. Closed: phosphate, proteins and haemoglobin, with [A] + [B] constant.",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/13.webp",
     "lec": "Acid-base balance",
     "n": 13
    }
   ],
   "notes": [
    "",
    "Bicarbonate is open: CO₂ is eliminated by the lungs.",
    "",
    "Phosphate is a closed system; the bicarbonate system is the open one."
   ],
   "tags": [
    "open and closed buffers"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    "open-closed",
    null,
    "open-closed"
   ]
  },
  {
   "q": "The pKa of the carbonic acid-bicarbonate buffer at 37 °C is:",
   "options": [
    "6.82",
    "7.0",
    "6.1",
    "7.4"
   ],
   "answer": 2,
   "why": "H₂CO₃/HCO₃⁻ has pKa 6.1 at 37 °C; the phosphate pair has 6.82.",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/11.webp",
     "lec": "Acid-base balance",
     "n": 11
    },
    {
     "src": "files/slides/physics1-acid-base/13.webp",
     "lec": "Acid-base balance",
     "n": 13
    }
   ],
   "notes": [
    "This is the pKa of the phosphate buffer.",
    "This is the neutral pH, not the pKa of the pair.",
    "",
    "This is the pH of blood, not the pKa."
   ],
   "tags": [
    "bicarbonate buffer - pKa"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "pka-values",
    "pka-values",
    null,
    "pka-values"
   ]
  },
  {
   "q": "Normal values of the bicarbonate buffer are:",
   "options": [
    "HCO₃⁻ 24 to 28 mmol/L and PCO₂ 40 ± 3 mmHg",
    "HCO₃⁻ 24 to 28 mmol/L and PCO₂ 80 ± 3 mmHg",
    "HCO₃⁻ 2.4 to 2.8 mmol/L and PCO₂ 40 ± 3 mmHg",
    "HCO₃⁻ 40 mmol/L and PCO₂ 24 to 28 mmHg"
   ],
   "answer": 0,
   "why": "Plasma bicarbonate is 24-28 mmol/L and arterial PCO₂ 40 ± 3 mmHg.",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/11.webp",
     "lec": "Acid-base balance",
     "n": 11
    },
    {
     "src": "files/slides/physics1-acid-base/12.webp",
     "lec": "Acid-base balance",
     "n": 12
    }
   ],
   "notes": [
    "",
    "Normal arterial PCO₂ is 40 mmHg.",
    "Bicarbonate is 24-28 mmol/L, ten times higher.",
    "The two values are swapped."
   ],
   "tags": [
    "bicarbonate buffer - normal values"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "bicarb-values",
    "bicarb-values",
    "bicarb-values"
   ]
  },
  {
   "q": "With a = 0.03 mmol/L per mmHg, HCO₃⁻ = 24 mmol/L and PCO₂ = 40 mmHg, the Henderson-Hasselbalch equation gives a pH of about:",
   "options": [
    "7.10",
    "7.70",
    "6.10",
    "7.40"
   ],
   "answer": 3,
   "why": "pH = 6.1 + log [24/(0.03 × 40)] = 6.1 + log 20 = 6.1 + 1.30 ≈ 7.40.",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/12.webp",
     "lec": "Acid-base balance",
     "n": 12
    }
   ],
   "notes": [
    "This would need a PCO₂ of 80 mmHg.",
    "This would need a PCO₂ of 20 mmHg, half the given value.",
    "This is the pKa alone, with log of 1 instead of log of 20.",
    ""
   ],
   "tags": [
    "Henderson-Hasselbalch - calculation"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "hh-calc",
    "hh-calc",
    "hh-calc",
    null
   ]
  },
  {
   "q": "HCO₃⁻ is 24 mmol/L and PCO₂ rises to 80 mmHg. With a = 0.03 mmol/L per mmHg, the pH becomes:",
   "options": [
    "7.70",
    "7.10",
    "7.40",
    "7.25"
   ],
   "answer": 1,
   "why": "pH = 6.1 + log [24/(0.03 × 80)] = 6.1 + log 10 = 7.10: acidosis from CO₂ retention.",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/12.webp",
     "lec": "Acid-base balance",
     "n": 12
    }
   ],
   "notes": [
    "A rise in PCO₂ lowers the pH, it does not raise it.",
    "",
    "This is the pH at PCO₂ 40 mmHg; doubling PCO₂ changes the ratio.",
    "The ratio 24/2.4 = 10 gives log 1, so pH = 7.10 exactly."
   ],
   "tags": [
    "Henderson-Hasselbalch - hypercapnia"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "hh-direction",
    null,
    "hh-calc",
    "hh-calc"
   ]
  },
  {
   "q": "PCO₂ is 40 mmHg and the pH is 7.10. Using [HCO₃⁻] = a·PCO₂·10^(pH − 6.1) with a = 0.03 mmol/L per mmHg, the bicarbonate is:",
   "options": [
    "24 mmol/L",
    "1.2 mmol/L",
    "12 mmol/L",
    "120 mmol/L"
   ],
   "answer": 2,
   "why": "[HCO₃⁻] = 0.03 × 40 × 10^(7.10 − 6.1) = 1.2 × 10 = 12 mmol/L.",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/26.webp",
     "lec": "Acid-base balance",
     "n": 26
    },
    {
     "src": "files/slides/physics1-acid-base/11.webp",
     "lec": "Acid-base balance",
     "n": 11
    }
   ],
   "notes": [
    "This is the normal value, which corresponds to pH 7.40.",
    "This is a·PCO₂, without the factor 10^(pH − 6.1) = 10.",
    "",
    "This applies a factor 100, not 10."
   ],
   "tags": [
    "Henderson-Hasselbalch - bicarbonate"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "hh-calc",
    "hh-calc",
    null,
    "hh-calc"
   ]
  },
  {
   "q": "In the phosphate buffer pH = 6.82 + log [HPO₄²⁻]/[H₂PO₄⁻]. When the two forms are in equal concentration the pH is:",
   "options": [
    "6.82",
    "7.00",
    "6.10",
    "7.40"
   ],
   "answer": 0,
   "why": "With a ratio of 1, log 1 = 0 and pH = pKa = 6.82; the physiological ratio of 4 gives about 7.4.",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/13.webp",
     "lec": "Acid-base balance",
     "n": 13
    }
   ],
   "notes": [
    "",
    "The pH equals the pKa, 6.82, when the ratio is 1.",
    "This is the pKa of the bicarbonate pair.",
    "The pH is 7.4 only when the ratio HPO₄²⁻ to H₂PO₄⁻ is 4."
   ],
   "tags": [
    "phosphate buffer"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    null,
    "phosphate",
    "phosphate",
    "phosphate"
   ]
  },
  {
   "q": "Which are closed buffer systems of the body?",
   "options": [
    "Haemoglobin",
    "Dissolved CO₂ and the alveolar air",
    "Carbonic acid and bicarbonate",
    "Phosphate"
   ],
   "answers": [
    0,
    3
   ],
   "multi": true,
   "why": "Closed buffers: phosphate, proteins and haemoglobin, where the total [A] + [B] stays constant.",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/13.webp",
     "lec": "Acid-base balance",
     "n": 13
    },
    {
     "src": "files/slides/physics1-acid-base/14.webp",
     "lec": "Acid-base balance",
     "n": 14
    }
   ],
   "notes": [
    "",
    "This is not a buffer pair; it is the gas exchange step of the open system.",
    "This is the open system, linked to ventilation.",
    ""
   ],
   "tags": [
    "closed buffers"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "open-closed",
    "open-closed",
    null
   ]
  },
  {
   "q": "The buffering capacity of blood is higher than that of plasma because:",
   "options": [
    "Red cells contain carbonic anhydrase only",
    "Blood has a higher bicarbonate level than plasma",
    "Plasma contains no proteins",
    "Red cells contain haemoglobin"
   ],
   "answer": 3,
   "why": "Haemoglobin is the most important erythrocyte buffer: HbH ⇌ Hb⁻ + H⁺, which is why blood buffers more than plasma.",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/14.webp",
     "lec": "Acid-base balance",
     "n": 14
    }
   ],
   "notes": [
    "Carbonic anhydrase speeds the hydration of CO₂ but is an enzyme, not the extra buffer of blood.",
    "Bicarbonate is measured in plasma; the difference comes from the cells.",
    "Plasma proteins are buffers too; blood has an added haemoglobin buffer.",
    ""
   ],
   "tags": [
    "haemoglobin buffer"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "blood-vs-plasma",
    "blood-vs-plasma",
    "blood-vs-plasma",
    null
   ]
  },
  {
   "q": "Ranking the defences against a fall in pH from the fastest to the slowest:",
   "options": [
    "Kidneys, then lungs, then buffer systems",
    "Buffer systems, then lungs, then kidneys",
    "Buffer systems, then kidneys, then lungs",
    "Lungs, then buffer systems, then kidneys"
   ],
   "answer": 1,
   "why": "Buffers act immediately, ventilation within a few minutes, and the kidney slowly, in hours to days, finalising the regulation.",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/18.webp",
     "lec": "Acid-base balance",
     "n": 18
    },
    {
     "src": "files/slides/physics1-acid-base/21.webp",
     "lec": "Acid-base balance",
     "n": 21
    }
   ],
   "notes": [
    "The order is reversed: buffers act first and the kidney last.",
    "",
    "The lungs act within minutes; the kidney takes hours to days.",
    "Buffers are the first and fastest line of defence."
   ],
   "tags": [
    "regulation - chronology"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "defence-order",
    null,
    "defence-order",
    "defence-order"
   ]
  },
  {
   "q": "A rise in arterial PCO₂ is detected by chemoreceptors and causes:",
   "options": [
    "Hyperventilation",
    "Hypoventilation",
    "Bicarbonate retention within minutes",
    "Apnoea until PaCO₂ is normal"
   ],
   "answer": 0,
   "why": "Central and peripheral chemoreceptors raise ventilation when PaCO₂ rises and reduce it when PaCO₂ falls.",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/18.webp",
     "lec": "Acid-base balance",
     "n": 18
    }
   ],
   "notes": [
    "",
    "A rising PaCO₂ stimulates ventilation to eliminate more CO₂.",
    "Renal changes take hours to days; the lung responds in minutes.",
    "Higher PaCO₂ drives breathing, it does not stop it."
   ],
   "tags": [
    "lung - CO2 regulation"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    "lung-regulation",
    "lung-regulation",
    "lung-regulation"
   ]
  },
  {
   "q": "Which are mechanisms by which the kidney handles H⁺ and bicarbonate?",
   "options": [
    "Retention of H⁺ in metabolic acidosis",
    "Excretion of CO₂ through the urine",
    "Excretion of H⁺ as titratable acidity and ammonium",
    "Reabsorption of HCO₃⁻ along the nephron"
   ],
   "answers": [
    2,
    3
   ],
   "multi": true,
   "why": "Kidney: H⁺ excreted as titratable acidity and NH₄⁺, HCO₃⁻ reabsorbed to conserve the buffer, and HCO₃⁻ secreted in metabolic alkalosis.",
   "notes": [
    "The kidney eliminates H⁺ in acidosis.",
    "CO₂ is eliminated by the lungs, not the kidney.",
    "",
    ""
   ],
   "tags": [
    "kidney - acid-base role"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "renal-role",
    "renal-role",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/19.webp",
     "lec": "Acid-base balance",
     "n": 19
    }
   ]
  },
  {
   "q": "The arterial PCO₂ above which a patient is hypercapnic is:",
   "options": [
    "50 mmHg",
    "37 mmHg",
    "43 mmHg",
    "40 mmHg"
   ],
   "answer": 2,
   "why": "Normal PCO₂ is 40 ± 3 mmHg; above 43 is hypercapnia, below 37 hypocapnia.",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/22.webp",
     "lec": "Acid-base balance",
     "n": 22
    }
   ],
   "notes": [
    "The lecture sets the limit at 43 mmHg.",
    "This is the lower limit, below which a patient is hypocapnic.",
    "",
    "This is the mean normal value; the limit of normal is 43 mmHg."
   ],
   "tags": [
    "PCO2 - limits"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "pco2-limits",
    "pco2-limits",
    null,
    "pco2-limits"
   ]
  },
  {
   "q": "Metabolic acid-base disorders are abnormalities of the concentration of:",
   "options": [
    "Volatile acids, that is dissolved CO₂",
    "Carbonic anhydrase in the red cells",
    "Haemoglobin buffer in the plasma",
    "Fixed acids"
   ],
   "answer": 3,
   "why": "Respiratory disorders are abnormalities of volatile acid, dissolved CO₂; metabolic disorders are abnormalities of fixed acids.",
   "notes": [
    "This defines the respiratory disorders.",
    "An enzyme is not an acid; the classes of acid are fixed and volatile.",
    "A buffer is not the class of acid that defines the disorder.",
    ""
   ],
   "tags": [
    "volatile and fixed acids"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "volatile-fixed",
    "volatile-fixed",
    "volatile-fixed",
    null
   ],
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/23.webp",
     "lec": "Acid-base balance",
     "n": 23
    }
   ]
  },
  {
   "q": "A disorder is compensated when:",
   "options": [
    "The pH is restored by buffers alone, in seconds",
    "The other class of acid varies in the opposite direction",
    "Two primary disorders exist at the same time",
    "The disorder is corrected at its original cause"
   ],
   "answer": 1,
   "why": "Compensation changes the other class of acid in the opposite direction: lungs compensate metabolic disorders, kidneys compensate respiratory ones. It is total if pH becomes normal, otherwise partial.",
   "notes": [
    "Compensation involves the lungs or kidneys, not the buffers alone.",
    "",
    "That describes a mixed disorder.",
    "Correction treats the cause; compensation acts through the other system."
   ],
   "tags": [
    "compensation - definition"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "compensation-correction",
    null,
    "pure-mixed",
    "compensation-correction"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/24.webp",
     "lec": "Acid-base balance",
     "n": 24
    }
   ]
  },
  {
   "q": "pH is 7.30, PCO₂ 55 mmHg and HCO₃⁻ 26 mmol/L. This is:",
   "options": [
    "Respiratory acidosis",
    "Respiratory alkalosis",
    "Metabolic acidosis",
    "Metabolic alkalosis"
   ],
   "answer": 0,
   "why": "Low pH with PCO₂ above 43 mmHg and normal HCO₃⁻: an excess of volatile acid.",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/22.webp",
     "lec": "Acid-base balance",
     "n": 22
    },
    {
     "src": "files/slides/physics1-acid-base/32.webp",
     "lec": "Acid-base balance",
     "n": 32
    }
   ],
   "notes": [
    "",
    "Alkalosis would have a pH above 7.42 and PCO₂ below 37 mmHg.",
    "In metabolic acidosis HCO₃⁻ is below 24 mmol/L.",
    "In metabolic alkalosis the pH is above 7.42 and HCO₃⁻ above 28 mmol/L."
   ],
   "tags": [
    "respiratory acidosis - interpretation"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    null,
    "disorder-classification",
    "disorder-classification",
    "disorder-classification"
   ]
  },
  {
   "q": "pH is 7.30, HCO₃⁻ 15 mmol/L and PCO₂ 30 mmHg. This is:",
   "options": [
    "Respiratory acidosis with renal compensation",
    "Respiratory alkalosis with renal compensation",
    "Metabolic alkalosis with respiratory compensation",
    "Metabolic acidosis with respiratory compensation"
   ],
   "answer": 3,
   "why": "Low pH with HCO₃⁻ below 24 mmol/L is metabolic acidosis; the low PCO₂ is hyperventilation, the short-term respiratory compensation.",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/34.webp",
     "lec": "Acid-base balance",
     "n": 34
    }
   ],
   "notes": [
    "PCO₂ is low, not high, and HCO₃⁻ is the primary change.",
    "The pH is acidic, so alkalosis is excluded.",
    "The pH is low and HCO₃⁻ below 24 mmol/L.",
    ""
   ],
   "tags": [
    "metabolic acidosis - interpretation"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "disorder-classification",
    "disorder-classification",
    "disorder-classification",
    null
   ]
  },
  {
   "q": "pH is 7.50, PCO₂ 30 mmHg and HCO₃⁻ 24 mmol/L. This is:",
   "options": [
    "Metabolic alkalosis",
    "Respiratory acidosis",
    "Respiratory alkalosis",
    "Metabolic acidosis"
   ],
   "answer": 2,
   "why": "High pH with PCO₂ below 37 mmHg: a deficiency of volatile acid, usually from hyperventilation.",
   "notes": [
    "HCO₃⁻ is normal and PCO₂ is low, so the primary problem is respiratory.",
    "The pH is above 7.42, which is alkaline.",
    "",
    "The pH is not acidic."
   ],
   "tags": [
    "respiratory alkalosis - interpretation"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "disorder-classification",
    "disorder-classification",
    null,
    "disorder-classification"
   ]
  },
  {
   "q": "pH is 7.50, HCO₃⁻ 34 mmol/L and PCO₂ 48 mmHg. This is:",
   "options": [
    "Metabolic alkalosis with partial respiratory compensation",
    "Respiratory acidosis with renal compensation",
    "Metabolic acidosis with total respiratory compensation",
    "Respiratory alkalosis with renal compensation"
   ],
   "answer": 0,
   "why": "High pH with HCO₃⁻ above 28 mmol/L is metabolic alkalosis; the raised PCO₂ is hypoventilation, which stays partial because it could cause hypoxia.",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/36.webp",
     "lec": "Acid-base balance",
     "n": 36
    }
   ],
   "notes": [
    "",
    "The pH is alkaline, so this is not acidosis.",
    "The pH is high and HCO₃⁻ above 28 mmol/L.",
    "PCO₂ is raised here, which would acidify, not alkalise."
   ],
   "tags": [
    "metabolic alkalosis - interpretation"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    null,
    "disorder-classification",
    "disorder-classification",
    "disorder-classification"
   ]
  },
  {
   "q": "The cause of respiratory acidosis is:",
   "options": [
    "Repeated vomiting with loss of fixed acids",
    "Poor CO₂ elimination from hypoventilation",
    "Excess CO₂ elimination from hyperventilation",
    "Loss of bicarbonate in diarrhoea"
   ],
   "answer": 1,
   "why": "Hypoventilation, secondary to neurological or respiratory disorders, retains CO₂ and raises volatile acid.",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/32.webp",
     "lec": "Acid-base balance",
     "n": 32
    }
   ],
   "notes": [
    "This causes metabolic alkalosis.",
    "",
    "This causes respiratory alkalosis.",
    "This causes metabolic acidosis."
   ],
   "tags": [
    "respiratory acidosis - cause"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "resp-cause",
    null,
    "resp-cause",
    "resp-cause"
   ]
  },
  {
   "q": "Which are causes of metabolic acidosis?",
   "options": [
    "Repeated vomiting",
    "Diabetic ketoacidosis",
    "Hyperventilation in hypoxia",
    "Loss of bicarbonate in diarrhoea"
   ],
   "answers": [
    1,
    3
   ],
   "multi": true,
   "why": "Metabolic acidosis: excess H⁺ input, excess HCO₃⁻ elimination such as diarrhoea, or poor H⁺ elimination such as renal failure.",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/34.webp",
     "lec": "Acid-base balance",
     "n": 34
    }
   ],
   "notes": [
    "Vomiting loses fixed acids and causes metabolic alkalosis.",
    "",
    "This is a cause of respiratory alkalosis.",
    ""
   ],
   "tags": [
    "metabolic acidosis - causes"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "metabolic-causes",
    null,
    "metabolic-causes",
    null
   ]
  },
  {
   "q": "The renal response to respiratory acidosis is:",
   "options": [
    "Hyperventilation to lower PCO₂",
    "Elimination of HCO₃⁻ in the urine",
    "Retention of H⁺ with elimination of K⁺",
    "Reabsorption of HCO₃⁻ and elimination of H⁺"
   ],
   "answer": 3,
   "why": "The kidney reabsorbs bicarbonate and eliminates H⁺, progressively raising HCO₃⁻.",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/32.webp",
     "lec": "Acid-base balance",
     "n": 32
    }
   ],
   "notes": [
    "Hyperventilation is the lungs' compensation, not the kidney's.",
    "This is the response to respiratory alkalosis.",
    "The kidney eliminates H⁺ in acidosis.",
    ""
   ],
   "tags": [
    "respiratory acidosis - renal compensation"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "renal-compensation",
    "renal-compensation",
    "renal-compensation",
    null
   ]
  },
  {
   "q": "Compensation of metabolic alkalosis is most often only partial because:",
   "options": [
    "Hypoventilation could induce hypoxia",
    "The kidney cannot secrete bicarbonate",
    "Hyperventilation would cause hypercapnia",
    "Buffers are saturated at once"
   ],
   "answer": 0,
   "why": "The lungs compensate alkalosis by hypoventilating, but this lowers PaO₂, which limits it.",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/36.webp",
     "lec": "Acid-base balance",
     "n": 36
    }
   ],
   "notes": [
    "",
    "The kidney does increase HCO₃⁻ secretion in metabolic alkalosis.",
    "Hyperventilation lowers PCO₂, so it would not cause hypercapnia.",
    "This is not the reason given: lowering ventilation limits oxygenation."
   ],
   "tags": [
    "metabolic alkalosis - compensation"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    "partial-compensation",
    "partial-compensation",
    "partial-compensation"
   ]
  },
  {
   "q": "On the Davenport diagram the axes are:",
   "options": [
    "pH as a function of [H₂CO₃]",
    "PCO₂ as a function of [HCO₃⁻]",
    "[HCO₃⁻] as a function of pH",
    "[HCO₃⁻] as a function of PCO₂"
   ],
   "answer": 2,
   "why": "The Davenport diagram plots [HCO₃⁻] against pH; each PCO₂ value gives an isobaric curve.",
   "notes": [
    "The diagram plots bicarbonate against pH.",
    "PCO₂ appears as isobars, not as an axis.",
    "",
    "The abscissa is pH, and PCO₂ gives the isobar curves."
   ],
   "tags": [
    "Davenport diagram"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "davenport",
    "davenport",
    null,
    "davenport"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/27.webp",
     "lec": "Acid-base balance",
     "n": 27
    }
   ]
  },
  {
   "q": "On the Davenport diagram, a point above the normal PCO₂ isobar indicates:",
   "options": [
    "A deficiency of volatile acid, so respiratory alkalosis",
    "An excess of volatile acid, so respiratory acidosis",
    "A deficiency of fixed acid, so metabolic alkalosis",
    "An excess of fixed acid, so metabolic acidosis"
   ],
   "answer": 1,
   "why": "Above the normal isobar volatile acid is in excess: respiratory acidosis; below it, respiratory alkalosis. The normal equilibrium line passes through pH 7.40 and HCO₃⁻ 24 mmol/L.",
   "notes": [
    "This is the zone below the normal isobar.",
    "",
    "Metabolic zones are separated by the normal equilibrium line.",
    "Metabolic zones are separated by the normal equilibrium line."
   ],
   "tags": [
    "Davenport diagram - zones"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "davenport-zones",
    null,
    "davenport-zones",
    "davenport-zones"
   ],
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/31.webp",
     "lec": "Acid-base balance",
     "n": 31
    }
   ]
  },
  {
   "q": "Which disorder does the arrow mark?",
   "target": "ra",
   "options": [
    "Respiratory acidosis",
    "Respiratory alkalosis",
    "Metabolic acidosis",
    "Metabolic alkalosis"
   ],
   "answer": 0,
   "why": "The arrow points to: Respiratory acidosis. CO₂ retention lowers pH; kidneys compensate by retaining bicarbonate.",
   "notes": [
    "",
    "Respiratory alkalosis is a deficit of volatile acid from hyperventilation, with a high pH, compensated by the kidneys excreting bicarbonate. The arrow marks another item.",
    "Metabolic acidosis is an excess of fixed acid or a bicarbonate deficit, with a low pH, compensated by hyperventilation. The arrow marks another item.",
    "Metabolic alkalosis is a deficit of fixed acid or a bicarbonate excess, with a high pH, compensated by hypoventilation. The arrow marks another item."
   ],
   "tags": [
    "respiratory acidosis"
   ],
   "level": "recall",
   "sec": "s3"
  },
  {
   "q": "The arrow points to which acid-base state?",
   "target": "ma",
   "options": [
    "Respiratory acidosis",
    "Respiratory regulation",
    "Metabolic alkalosis",
    "Metabolic acidosis"
   ],
   "answer": 3,
   "why": "The arrow points to: Metabolic acidosis. Loss of bicarbonate or gain of acid; lungs compensate by hyperventilating (lower PCO₂).",
   "notes": [
    "Respiratory acidosis is an excess of volatile acid with CO₂ retention and a low pH, compensated by the kidneys retaining bicarbonate. The arrow marks another item.",
    "Respiratory regulation is the lung response that changes PCO₂ within minutes through ventilation. The arrow marks another item.",
    "Metabolic alkalosis is a deficit of fixed acid or a bicarbonate excess, with a high pH, compensated by hypoventilation. The arrow marks another item.",
    ""
   ],
   "tags": [
    "metabolic acidosis"
   ],
   "level": "recall",
   "sec": "s3"
  },
  {
   "q": "Name the disturbance shown by the arrow.",
   "target": "ralk",
   "options": [
    "Metabolic acidosis",
    "Respiratory regulation",
    "Respiratory alkalosis",
    "Metabolic alkalosis"
   ],
   "answer": 2,
   "why": "The arrow points to: Respiratory alkalosis. Excess CO₂ elimination raises pH; kidneys excrete bicarbonate.",
   "notes": [
    "Metabolic acidosis is an excess of fixed acid or a bicarbonate deficit, with a low pH, compensated by hyperventilation. The arrow marks another item.",
    "Respiratory regulation is the lung response that changes PCO₂ within minutes through ventilation. The arrow marks another item.",
    "",
    "Metabolic alkalosis is a deficit of fixed acid or a bicarbonate excess, with a high pH, compensated by hypoventilation. The arrow marks another item."
   ],
   "tags": [
    "respiratory alkalosis"
   ],
   "level": "recall",
   "sec": "s3"
  },
  {
   "q": "What does the arrow identify on the diagram?",
   "target": "malk",
   "options": [
    "Respiratory alkalosis",
    "Metabolic alkalosis",
    "Metabolic acidosis",
    "Respiratory regulation"
   ],
   "answer": 1,
   "why": "The arrow points to: Metabolic alkalosis. Excess bicarbonate or loss of acid (vomiting); lungs hypoventilate.",
   "notes": [
    "Respiratory alkalosis is a deficit of volatile acid from hyperventilation, with a high pH, compensated by the kidneys excreting bicarbonate. The arrow marks another item.",
    "",
    "Metabolic acidosis is an excess of fixed acid or a bicarbonate deficit, with a low pH, compensated by hyperventilation. The arrow marks another item.",
    "Respiratory regulation is the lung response that changes PCO₂ within minutes through ventilation. The arrow marks another item."
   ],
   "tags": [
    "metabolic alkalosis"
   ],
   "level": "recall",
   "sec": "s3"
  },
  {
   "q": "Which regulatory arm is indicated by the arrow?",
   "target": "lung",
   "options": [
    "Respiratory regulation",
    "Renal regulation",
    "Respiratory alkalosis",
    "Metabolic alkalosis"
   ],
   "answer": 0,
   "why": "The arrow points to: Respiratory regulation. The open bicarbonate buffer lets the lungs change PCO₂ quickly.",
   "notes": [
    "",
    "Renal regulation is the slow response, over hours to days, that excretes H⁺ and handles bicarbonate. The arrow marks another item.",
    "Respiratory alkalosis is a deficit of volatile acid from hyperventilation, with a high pH, compensated by the kidneys excreting bicarbonate. The arrow marks another item.",
    "Metabolic alkalosis is a deficit of fixed acid or a bicarbonate excess, with a high pH, compensated by hypoventilation. The arrow marks another item."
   ],
   "tags": [
    "lung - acid-base regulation"
   ],
   "level": "recall",
   "sec": "s2"
  },
  {
   "q": "The arrow marks which element of regulation?",
   "target": "kid",
   "options": [
    "Respiratory alkalosis",
    "Respiratory acidosis",
    "Renal regulation",
    "Metabolic alkalosis"
   ],
   "answer": 2,
   "why": "The arrow points to: Renal regulation. Kidneys excrete H⁺ (phosphate, ammonium) and reabsorb or regenerate HCO₃⁻.",
   "notes": [
    "Respiratory alkalosis is a deficit of volatile acid from hyperventilation, with a high pH, compensated by the kidneys excreting bicarbonate. The arrow marks another item.",
    "Respiratory acidosis is an excess of volatile acid with CO₂ retention and a low pH, compensated by the kidneys retaining bicarbonate. The arrow marks another item.",
    "",
    "Metabolic alkalosis is a deficit of fixed acid or a bicarbonate excess, with a high pH, compensated by hypoventilation. The arrow marks another item."
   ],
   "tags": [
    "kidney - acid-base regulation"
   ],
   "level": "recall",
   "sec": "s2"
  },
  {
   "q": "A man with long-standing respiratory disease has PCO2 60 mmHg and HCO3- 33 mmol/L. Use pKa 6.1 and a = 0.03 mmol/L per mmHg, with a normal pH of 7.38 to 7.42. Which description fits?",
   "options": [
    "Normal acid-base state, since the kidney has fully corrected the pH",
    "Mixed respiratory and metabolic acidosis, at a pH near 7.10",
    "Respiratory acidosis with partial renal compensation, at a pH near 7.36",
    "Metabolic alkalosis with respiratory compensation, from the high bicarbonate"
   ],
   "answer": 2,
   "why": "pH = 6.1 + log 33 / (0.03 x 60) = 6.1 + log 18.3, about 7.36. The pH is acid and PCO2 is high, so the primary disorder is respiratory. The kidney has kept and produced bicarbonate, which brings the pH close to, but not into, the normal range.",
   "notes": [
    "The pH is about 7.36, still under 7.38, and PCO2 and bicarbonate are both abnormal.",
    "7.10 is what PCO2 80 with bicarbonate 24 would give; here bicarbonate is raised, not low.",
    "",
    "The pH is on the acid side, so the high bicarbonate is the answer to the problem, not the problem."
   ],
   "miss": [
    "near-normal-called-normal",
    "forgets-bicarbonate-rise",
    null,
    "compensation-read-as-primary"
   ],
   "tags": [
    "clinical-case",
    "Chronic hypoventilation - compensation"
   ],
   "level": "application",
   "sec": "s3",
   "followUps": {
    "3": [
     {
      "q": "Which organ compensates a respiratory acidosis?",
      "options": [
       "The liver",
       "The kidneys",
       "The lungs",
       "The red cells alone"
      ],
      "answer": 1,
      "why": "The kidney excretes H+ and reabsorbs bicarbonate over hours to days.",
      "notes": [
       "The lecture's compensating organs are lungs and kidneys.",
       "",
       "They are the cause of the disorder.",
       "They buffer but do not provide compensation."
      ],
      "tags": [
       "Renal compensation"
      ],
      "level": "recall"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/32.webp",
     "lec": "Acid-base balance",
     "n": 32
    }
   ]
  },
  {
   "q": "A patient with profuse diarrhoea is then heavily sedated and breathes slowly. Results: pH 7.12, HCO3- 16 mmol/L, PCO2 51 mmHg. Which statements are correct?",
   "options": [
    "There is a metabolic acidosis from loss of bicarbonate",
    "The raised PCO2 is the compensation for the low bicarbonate",
    "The two disorders push the pH in the same direction",
    "There is also a respiratory acidosis from retained CO2",
    "The kidney is compensating, since bicarbonate has fallen"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "Diarrhoea loses base, which lowers bicarbonate. Slow breathing retains CO2, the volatile acid. Normal compensation would make the two move so that pH is protected, with a low PCO2; instead both abnormalities acidify, which defines a mixed disorder.",
   "notes": [
    "",
    "Compensation for a metabolic acidosis is a fall in PCO2, by faster breathing.",
    "",
    "",
    "A fall in bicarbonate acidifies further; here it is a primary loss."
   ],
   "miss": [
    null,
    "any-change-is-compensation",
    null,
    null,
    "falling-hco3-as-compensation"
   ],
   "tags": [
    "clinical-case",
    "Mixed disorder - diarrhoea and sedation"
   ],
   "level": "application",
   "sec": "s3",
   "followUps": {
    "1": [
     {
      "q": "A pure metabolic acidosis is being compensated. What is expected?",
      "options": [
       "Slow breathing",
       "Bicarbonate above 28 mmol/L",
       "PCO2 above 43 mmHg",
       "PCO2 below 37 mmHg"
      ],
      "answer": 3,
      "why": "The lungs compensate a metabolic disorder by moving PCO2 the same way as bicarbonate: they blow off CO2.",
      "notes": [
       "Compensation is by hyperventilation.",
       "Bicarbonate is the value that is low.",
       "That would add acid.",
       ""
      ],
      "tags": [
       "Respiratory compensation"
      ],
      "level": "application"
     }
    ]
   }
  },
  {
   "q": "A young man in diabetic ketoacidosis breathes deeply and fast. His HCO3- is 12 mmol/L and PCO2 25 mmHg. Use pKa 6.1 and a = 0.03 mmol/L per mmHg. Which statements are correct?",
   "options": [
    "His breathing has fully corrected the disorder",
    "His kidneys acted first, before his buffers and lungs",
    "His kidneys can later remove H+ as ammonium",
    "At a PCO2 of 40 mmHg his pH would be about 7.10",
    "His pH is about 7.30"
   ],
   "answers": [
    2,
    3,
    4
   ],
   "multi": true,
   "why": "With PCO2 25, a x PCO2 is 0.75 and 12 / 0.75 = 16, giving 6.1 + 1.2 = 7.30. Without the extra ventilation the ratio would be 10 and the pH 7.10. The lungs limit the fall quickly, and the kidney finishes the job by excreting H+.",
   "notes": [
    "A pH of 7.30 is still below 7.38, so compensation is partial.",
    "Buffers act at once, the lungs within minutes and the kidneys over hours to days.",
    "",
    "",
    ""
   ],
   "miss": [
    "partial-called-total",
    "defence-order",
    null,
    null,
    null
   ],
   "tags": [
    "clinical-case",
    "Ketoacidosis - what the lungs achieve"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "0": [
     {
      "q": "Which line of defence acts first when acid is added to blood?",
      "options": [
       "The lungs and ventilation",
       "The liver",
       "The buffer systems",
       "The kidneys"
      ],
      "answer": 2,
      "why": "Buffers act immediately, the lungs follow within minutes and the kidneys over hours to days.",
      "notes": [
       "They need a few minutes.",
       "It is not one of the three lines described.",
       "",
       "They are the slowest."
      ],
      "tags": [
       "Defence order"
      ],
      "level": "recall"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/physics1-acid-base/19.webp",
     "lec": "Acid-base balance",
     "n": 19
    }
   ]
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>One pH unit is a tenfold change in [H⁺]</strong>: pH = −log[H⁺], so <strong>[H⁺] = 10 to the power −pH</strong> — going from 7.4 to 6.4 means <strong>ten times more H⁺</strong>. Arterial blood is <strong>7.38 to 7.42</strong>, and the range <strong>compatible with life is 7.00 to 7.80</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Strong against weak acid, in constants</strong>: <strong>strong</strong> means <strong>high Ka, low pKa</strong>; <strong>weak</strong> means <strong>low Ka, high pKa</strong>. A buffer is a <strong>weak acid with its conjugate base</strong>, and its action is <strong>the fastest of all the defences</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Open against closed buffer</strong>: in an <strong>open</strong> system the total acid plus base <strong>varies through exchange with the outside</strong> — that is <strong>H₂CO₃/HCO₃⁻</strong>, with the lungs removing CO₂ and the kidney regenerating bicarbonate; <strong>closed</strong> systems keep [A] + [B] constant — <strong>phosphate, proteins, haemoglobin</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Henderson-Hasselbalch</strong>: <strong>pH = 6.1 + log [HCO₃⁻]/(0.03 × PCO₂)</strong>. The normal case is <strong>24 mmol/L over 1.2 mmol/L — a ratio of 20 — giving 6.1 + log 20 = 7.40</strong>. <strong>Haemoglobin is the most important erythrocyte buffer</strong>, which is why whole blood buffers better than plasma."
  },
  {
   "t": "note",
   "html": "<strong>The three lines of defence, by speed</strong>: <strong>buffers</strong> immediately · <strong>the lungs</strong> in <strong>a few minutes</strong>, chemoreceptors reading PaCO₂ · <strong>the kidney</strong> over <strong>hours to days</strong>, excreting H⁺ as <strong>titratable acidity and NH₄⁺</strong> and reabsorbing bicarbonate."
  },
  {
   "t": "clinic",
   "html": "<strong>The four disorders, by which number moved</strong>: <strong>respiratory acidosis</strong> — <strong>PCO₂ above 43</strong>, from hypoventilation · <strong>respiratory alkalosis</strong> — <strong>PCO₂ below 37</strong>, from hyperventilation · <strong>metabolic acidosis</strong> — <strong>HCO₃⁻ below 24</strong> · <strong>metabolic alkalosis</strong> — <strong>HCO₃⁻ above 28</strong>. <strong>The lungs compensate metabolic disorders and the kidneys respiratory ones</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>Why metabolic alkalosis is only partly compensated</strong>: the compensation would be <strong>hypoventilation</strong>, and that <strong>risks hypoxia</strong> — so the body does not go the whole way."
  },
  {
   "t": "note",
   "html": "<strong>Reading the Davenport diagram</strong>: [HCO₃⁻] against pH, with a <strong>PCO₂ isobar</strong> for each value. The <strong>normal equilibrium line</strong> through pH 7.40 and 24 mmol/L separates <strong>metabolic acidosis (below and left) from metabolic alkalosis (above and right)</strong>; <strong>above the normal isobar is respiratory acidosis, below it respiratory alkalosis</strong>."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Normal pH values?",
   "back": "Arterial 7.38-7.42; venous 7.36-7.41; compatible with life ~7.00-7.80."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Acid, base, strong vs weak?",
   "back": "Acid releases H⁺, base captures H⁺; strong acid: high Ka, low pKa; weak acid: low Ka, high pKa."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Bicarbonate buffer values?",
   "back": "pKa 6.1; HCO₃⁻ 24-28 mmol/L; PCO₂ 40 ± 3 mmHg; CO₂ solubility 0.03 mmol/L/mmHg."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Henderson-Hasselbalch for blood?",
   "back": "pH = 6.1 + log [HCO₃⁻]/(0.03 × PCO₂); normal ratio 20:1 → pH 7.40."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Closed buffers?",
   "back": "Phosphate (pKa 6.82; intracellular and renal), proteins, haemoglobin (main red-cell buffer)."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Four acid-base disorders?",
   "back": "Respiratory acidosis (PCO₂ ↑), respiratory alkalosis (PCO₂ ↓), metabolic acidosis (HCO₃⁻ ↓), metabolic alkalosis (HCO₃⁻ ↑)."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Compensation?",
   "back": "Lungs change PCO₂ in minutes; kidneys adjust H⁺ excretion and HCO₃⁻ over hours to days."
  },
  {
   "id": "img-ra",
   "type": "image",
   "target": "ra",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Respiratory acidosis. CO₂ retention lowers pH; kidneys compensate by retaining bicarbonate."
  },
  {
   "id": "img-ma",
   "type": "image",
   "target": "ma",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Metabolic acidosis. Loss of bicarbonate or gain of acid; lungs compensate by hyperventilating (lower PCO₂)."
  },
  {
   "id": "img-ralk",
   "type": "image",
   "target": "ralk",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Respiratory alkalosis. Excess CO₂ elimination raises pH; kidneys excrete bicarbonate."
  },
  {
   "id": "img-malk",
   "type": "image",
   "target": "malk",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Metabolic alkalosis. Excess bicarbonate or loss of acid (vomiting); lungs hypoventilate."
  },
  {
   "id": "img-lung",
   "type": "image",
   "target": "lung",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Respiratory regulation. The open bicarbonate buffer lets the lungs change PCO₂ quickly."
  },
  {
   "id": "img-kid",
   "type": "image",
   "target": "kid",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Renal regulation. Kidneys excrete H⁺ (phosphate, ammonium) and reabsorb or regenerate HCO₃⁻."
  }
 ],
 "deeper": [
  {
   "title": "Why bicarbonate is the body's most powerful buffer",
   "html": "<p>Its pKa (6.1) is far from blood pH, which would make it a weak closed buffer. What makes it powerful is that it is open: the acid side leaves as CO₂ through the lungs, and the kidneys regenerate bicarbonate. Both terms of the Henderson-Hasselbalch ratio can therefore be adjusted independently, which is how acid-base disorders are compensated.</p><p class='src'>Source: the lecture's open buffer system slides.</p>"
  }
 ],
 "resources": [
  {
   "title": "Acid-base balance (MedlinePlus)",
   "url": "https://medlineplus.gov/ency/article/001187.htm",
   "kind": "Article",
   "why": "Acidosis and alkalosis overview.",
   "note": ""
  },
  {
   "title": "Physiology, acid base balance (NCBI StatPearls)",
   "url": "https://www.ncbi.nlm.nih.gov/books/NBK507807/",
   "kind": "Book",
   "why": "Buffers and compensation.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Acid-base balance (MedlinePlus)",
   "url": "https://medlineplus.gov/ency/article/001187.htm"
  },
  {
   "name": "Physiology, acid base balance (NCBI StatPearls)",
   "url": "https://www.ncbi.nlm.nih.gov/books/NBK507807/"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 0.08,
  "target": 36,
  "styleNote": "Short stems with four options, single-answer and choose-all mixed. Wrong lines are near-true: pH direction reversed, acidosis and alkalosis swapped, respiratory and metabolic swapped, compensation and correction swapped, open and closed buffers swapped, a wrong limit. Case items give pH, PCO2 and HCO3 with clean values and Henderson-Hasselbalch calculations. No past papers exist for Physics."
 }
};
SINA.lectures["physics1-convection"] = {
 "id": "physics1-convection",
 "subject": "physics1",
 "group": "Free displacements of matter",
 "title": "Convection: movement of fluids, Bernoulli and Poiseuille",
 "sourceFile": "Free movement of matter: Convection movements of fluids (Physics, Pr. I. Ghfir, 2025-26)",
 "sourceUrl": "https://drive.google.com/file/d/1GG3OZp3s0HA9urodPGDohsN6YxFPxViH/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> In the first exercise the slide rounds the velocity to 0.06 m/s and finds 103.36 N/m². With the unrounded 0.067 m/s the pressure is about 102.9 N/m². If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Fluids",
   "html": "<ul><li>A fluid flows under external pressure because its molecules attract each other weakly. It takes the shape of its container.</li><li><strong>Perfect fluid</strong>: theoretical, no viscosity, no friction. <strong>Real fluid</strong>: internal friction (viscosity) opposes movement and loses energy as heat.</li><li><strong>Convection</strong>: movement of the whole mass of a fluid.</li></ul>"
  },
  {
   "id": "s1",
   "title": "Flow, pressure and velocity",
   "html": "<ul><li><strong>Flow rate Q = dV/dt</strong>, in m³/s (L³T⁻¹). For a perfect fluid Q is the same whatever the section.</li><li><strong>Pressure P = F/S</strong>, in pascals (1 Pa = 1 N/m², ML⁻¹T⁻²). In a still fluid, <strong>P + ρgh = constant</strong>, so <strong>ΔP = −ρgΔh</strong> (Pascal's law).</li><li><strong>Q = S × v</strong>. In a single pipe Q is constant, so <strong>velocity rises in a narrowing and falls in a widening</strong>.</li><li>In a branched pipe, <strong>Q = Q₁ + Q₂ + Q₃ ...</strong></li></ul>"
  },
  {
   "id": "s2",
   "title": "Bernoulli",
   "html": "<ul><li>For a fluid of negligible viscosity: total energy = potential (mgh) + kinetic (½mv²) + pressure (PV), and stays constant.</li><li>Divided by volume: <strong>ρgh + ½ρv² + P = constant</strong> (Bernoulli's theorem).</li><li>In a horizontal pipe: a <strong>widening</strong> lowers velocity and <strong>raises pressure</strong>. A <strong>narrowing</strong> raises velocity and <strong>lowers pressure</strong>.</li><li>Worked example: horizontal cerebral artery, 20 mm² then a 30 mm² dilation, v = 0.1 m/s, P = 100 N/m², ρ = 1050 kg/m³. In the dilation v = 20 × 0.1 / 30 ≈ 0.067 m/s and P = ½ρ(v₁² − v₂²) + P₁ ≈ 103 N/m².</li></ul>"
  },
  {
   "id": "s3",
   "title": "Flow regimes",
   "html": "<ul><li>Perfect fluid: velocity vectors parallel, same velocity everywhere: <strong>laminar</strong>.</li><li>Real fluid: at low velocity, concentric layers slide on each other (laminar). At high velocity, for example in a narrowing, eddies appear: <strong>turbulent</strong>.</li><li><strong>Reynolds number R = ρvr/η</strong>. <strong>R ≤ 2000 laminar</strong>, <strong>R > 4000 turbulent</strong>, between them transitional.</li><li><strong>Anaemia</strong>: lower haematocrit and viscosity, faster flow, turbulence: <strong>anaemic murmurs</strong>. A <strong>stenosis</strong> (renal artery) also speeds flow and gives a murmur.</li><li>Example: water pipe, diameter 0.01 m, v = 0.4 m/s, η = 10⁻³ Pa·s: R = 1000 × 0.4 × 0.005 / 10⁻³ = 2000, laminar. Halving the diameter makes v four times higher: 1.6 m/s.</li></ul>"
  },
  {
   "id": "s4",
   "title": "Poiseuille",
   "html": "<ul><li>In a viscous fluid flowing in a horizontal pipe, pressure falls along the pipe: P<sub>A</sub> > P<sub>B</sub> > P<sub>C</sub>.</li><li>For laminar flow, <strong>P<sub>A</sub> − P<sub>B</sub> = 8ηlQ / πr⁴</strong>: proportional to length, flow and viscosity, inversely to r⁴.</li><li>So <strong>Q = ΔP·πr⁴ / 8ηl</strong> and the resistance <strong>R = 8ηl / πr⁴</strong>, with Q = ΔP/R.</li><li>Narrowing a vessel sharply raises resistance and lowers flow: halving the radius multiplies resistance by 16.</li></ul>"
  }
 ],
 "exam": [
  "Q = dV/dt = S·v.",
  "P + ρgh = constant.",
  "Narrowing: faster, lower pressure.",
  "Bernoulli: ρgh + ½ρv² + P = constant.",
  "Reynolds R = ρvr/η: ≤ 2000 laminar, > 4000 turbulent.",
  "Anaemia and stenosis: murmurs.",
  "Poiseuille: ΔP = 8ηlQ/πr⁴."
 ],
 "mcqs": [
  {
   "q": "A perfect fluid is:",
   "options": [
    "A theoretical fluid without viscosity",
    "A fluid with high viscosity",
    "Blood",
    "A fluid that loses heat by friction"
   ],
   "why": "Real fluids have viscosity.",
   "tags": [
    "fluids"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/physics1-convection/04.webp",
     "lec": "Convection",
     "n": 4
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Real.",
    "Real fluid.",
    "Real fluid."
   ]
  },
  {
   "q": "Flow rate is:",
   "options": [
    "Volume per unit time",
    "Force per unit area",
    "Distance per unit time",
    "Mass per volume"
   ],
   "why": "Q = dV/dt, m³/s.",
   "tags": [
    "flow"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/physics1-convection/05.webp",
     "lec": "Convection",
     "n": 5
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Pressure.",
    "Velocity.",
    "Density."
   ]
  },
  {
   "q": "In a still fluid, Pascal's law gives:",
   "options": [
    "ΔP = −ρgΔh",
    "ΔP = ½ρv²",
    "ΔP = 8ηlQ/πr⁴",
    "ΔP = Q/S"
   ],
   "why": "P + ρgh is constant.",
   "tags": [
    "Pascal"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/physics1-convection/06.webp",
     "lec": "Convection",
     "n": 6
    },
    {
     "src": "files/slides/physics1-convection/07.webp",
     "lec": "Convection",
     "n": 7
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Kinetic term.",
    "Poiseuille.",
    "No."
   ]
  },
  {
   "q": "Blood passes from a 4 cm² section at 0.2 m/s into a 2 cm² narrowing. Its velocity becomes:",
   "options": [
    "0.4 m/s",
    "0.1 m/s",
    "0.2 m/s",
    "0.8 m/s"
   ],
   "why": "Q = S·v is constant.",
   "tags": [
    "continuity"
   ],
   "level": "application",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/physics1-convection/08.webp",
     "lec": "Convection",
     "n": 8
    },
    {
     "src": "files/slides/physics1-convection/09.webp",
     "lec": "Convection",
     "n": 9
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Halved section doubles velocity.",
    "No.",
    "No."
   ]
  },
  {
   "q": "In a branched pipe, the flow of the main pipe equals:",
   "options": [
    "The sum of the branch flows",
    "The flow of the largest branch",
    "The average branch flow",
    "Zero"
   ],
   "why": "Q = Q₁ + Q₂ + ...",
   "tags": [
    "branching"
   ],
   "level": "understanding",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/physics1-convection/10.webp",
     "lec": "Convection",
     "n": 10
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "No.",
    "No.",
    "No."
   ]
  },
  {
   "q": "Bernoulli's theorem states that, for a non-viscous fluid:",
   "options": [
    "ρgh + ½ρv² + P is constant",
    "P × V is constant",
    "Q × R is constant",
    "v is constant"
   ],
   "why": "No energy is lost as heat.",
   "tags": [
    "Bernoulli"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/physics1-convection/12.webp",
     "lec": "Convection",
     "n": 12
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Boyle.",
    "No.",
    "No."
   ]
  },
  {
   "q": "In a narrowing of a horizontal pipe:",
   "options": [
    "Velocity rises and pressure falls",
    "Velocity falls and pressure rises",
    "Both rise",
    "Both fall"
   ],
   "why": "In a widening, the reverse.",
   "tags": [
    "Bernoulli"
   ],
   "level": "understanding",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/physics1-convection/13.webp",
     "lec": "Convection",
     "n": 13
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Widening.",
    "No.",
    "No."
   ]
  },
  {
   "q": "A horizontal artery widens from 20 to 30 mm². Entry velocity 0.1 m/s. Velocity in the widening:",
   "options": [
    "About 0.067 m/s",
    "0.15 m/s",
    "0.1 m/s",
    "0.3 m/s"
   ],
   "why": "v₂ = S₁v₁/S₂. The slide rounds to 0.06 m/s.",
   "tags": [
    "exercise"
   ],
   "level": "application",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/physics1-convection/14.webp",
     "lec": "Convection",
     "n": 14
    },
    {
     "src": "files/slides/physics1-convection/18.webp",
     "lec": "Convection",
     "n": 18
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Inverted.",
    "No change only if section is constant.",
    "No."
   ]
  },
  {
   "q": "In that same widening, the pressure compared with the entry pressure is:",
   "options": [
    "Slightly higher",
    "Lower",
    "Equal",
    "Zero"
   ],
   "why": "Lower velocity, higher pressure: about 103 N/m² instead of 100.",
   "tags": [
    "exercise"
   ],
   "level": "application",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/physics1-convection/17.webp",
     "lec": "Convection",
     "n": 17
    },
    {
     "src": "files/slides/physics1-convection/18.webp",
     "lec": "Convection",
     "n": 18
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Narrowing.",
    "No.",
    "No."
   ]
  },
  {
   "q": "Reynolds number is:",
   "options": [
    "ρvr/η",
    "η/ρvr",
    "8ηl/πr⁴",
    "ρgh"
   ],
   "why": "Laminar at or below 2000.",
   "tags": [
    "Reynolds"
   ],
   "level": "recall",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/physics1-convection/21.webp",
     "lec": "Convection",
     "n": 21
    },
    {
     "src": "files/slides/physics1-convection/22.webp",
     "lec": "Convection",
     "n": 22
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Inverted.",
    "Poiseuille resistance.",
    "Pressure."
   ]
  },
  {
   "q": "Flow is turbulent when Reynolds number is:",
   "options": [
    "Above 4000",
    "At or below 2000",
    "Exactly 1",
    "Negative"
   ],
   "why": "Between 2000 and 4000 it is transitional.",
   "tags": [
    "Reynolds"
   ],
   "level": "recall",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/physics1-convection/22.webp",
     "lec": "Convection",
     "n": 22
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Laminar.",
    "No.",
    "No."
   ]
  },
  {
   "q": "Water, ρ 1000 kg/m³, η 10⁻³ Pa·s, v 0.4 m/s, pipe radius 0.005 m. Reynolds number:",
   "options": [
    "2000, laminar",
    "4000, turbulent",
    "200, laminar",
    "20,000, turbulent"
   ],
   "why": "1000 × 0.4 × 0.005 / 0.001.",
   "tags": [
    "Reynolds"
   ],
   "level": "application",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/physics1-convection/24.webp",
     "lec": "Convection",
     "n": 24
    },
    {
     "src": "files/slides/physics1-convection/25.webp",
     "lec": "Convection",
     "n": 25
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Uses the diameter twice.",
    "No.",
    "No."
   ]
  },
  {
   "q": "Why can anaemia cause a heart murmur?",
   "options": [
    "Lower viscosity speeds flow and creates turbulence",
    "Higher viscosity slows flow",
    "More red cells block vessels",
    "Pressure becomes zero"
   ],
   "why": "Reynolds number rises.",
   "tags": [
    "clinic"
   ],
   "level": "understanding",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/physics1-convection/23.webp",
     "lec": "Convection",
     "n": 23
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Reversed.",
    "No.",
    "No."
   ]
  },
  {
   "q": "Halving a pipe's diameter at constant flow multiplies velocity by:",
   "options": [
    "4",
    "2",
    "8",
    "16"
   ],
   "why": "Section depends on r².",
   "tags": [
    "narrowing"
   ],
   "level": "application",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/physics1-convection/25.webp",
     "lec": "Convection",
     "n": 25
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "No.",
    "No.",
    "That is resistance."
   ]
  },
  {
   "q": "By Poiseuille's law, pressure drop is inversely proportional to:",
   "options": [
    "r⁴",
    "r",
    "Length",
    "Viscosity"
   ],
   "why": "ΔP = 8ηlQ/πr⁴.",
   "tags": [
    "Poiseuille"
   ],
   "level": "understanding",
   "sec": "s4",
   "slides": [
    {
     "src": "files/slides/physics1-convection/28.webp",
     "lec": "Convection",
     "n": 28
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "No.",
    "Proportional.",
    "Proportional."
   ]
  },
  {
   "q": "Halving a vessel's radius multiplies its resistance by:",
   "options": [
    "16",
    "2",
    "4",
    "8"
   ],
   "why": "R = 8ηl/πr⁴.",
   "tags": [
    "Poiseuille"
   ],
   "level": "application",
   "sec": "s4",
   "slides": [
    {
     "src": "files/slides/physics1-convection/29.webp",
     "lec": "Convection",
     "n": 29
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "No.",
    "No.",
    "No."
   ]
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Flow rate?",
   "back": "Q = dV/dt = S·v."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Pascal's law?",
   "back": "ΔP = −ρgΔh."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Bernoulli?",
   "back": "ρgh + ½ρv² + P = constant."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Narrowing in a horizontal pipe?",
   "back": "Velocity up, pressure down."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Reynolds?",
   "back": "R = ρvr/η. ≤ 2000 laminar, > 4000 turbulent."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Anaemic murmur?",
   "back": "Low viscosity, fast flow, turbulence."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Poiseuille?",
   "back": "ΔP = 8ηlQ/πr⁴, R = 8ηl/πr⁴."
  }
 ],
 "deeper": [],
 "resources": [],
 "checks": [],
 "sources": [],
 "verified": "15 Dec 2026",
 "examProfile": {
  "weight": 0,
  "target": 16,
  "styleNote": "Single-answer and choose-all questions on the slide content."
 }
};
SINA.lectures["physics1-bioelectric"] = {
 "id": "physics1-bioelectric",
 "subject": "physics1",
 "group": "Membranes and major functions",
 "title": "Bioelectric potentials: resting and action potentials",
 "sourceFile": "Physical phenomena of membranes: Bioelectric Potentials (Physics, Pr. I. Ghfir, 2025-26)",
 "sourceUrl": "https://drive.google.com/file/d/1ekOiQp3tUq2bruR75k4C9b-VoTEDDOgs/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Membrane potential",
   "html": "<ul><li>Every living cell keeps an electrical potential difference across its membrane: the <strong>membrane (transmembrane) potential</strong>, from an unequal distribution of ions.</li><li>Passive transport: Na⁺ and K⁺ move through channels down their gradients. Active transport: the <strong>Na⁺/K⁺-ATPase</strong> moves <strong>3 Na⁺ out and 2 K⁺ in</strong> per ATP.</li><li><strong>Vm = V<sub>int</sub> − V<sub>ext</sub></strong>. At rest: resting potential. After a stimulus: action potential.</li><li>Recording: an intracellular <strong>microelectrode</strong> with a micrometre tip and an extracellular <strong>reference electrode</strong>, connected to a voltmeter.</li></ul>"
  },
  {
   "id": "s1",
   "title": "Resting potential",
   "html": "<ul><li>Always <strong>negative</strong>: the inside is negative relative to the outside.</li><li>Due to the unequal distribution of K⁺ and Na⁺, from different membrane mobilities (<strong>U<sub>K⁺</sub> 50 to 100 times U<sub>Na⁺</sub></strong>) and the active Na⁺/K⁺ pump.</li><li>Concentrations: <strong>K⁺ 150 mmol/L inside, 5 outside</strong>. <strong>Na⁺ 15 inside, 150 outside</strong>. Protein anions about 65 inside.</li><li><strong>Goldman equation</strong>: Vi − Ve = (RT/q₀) ln[(U<sub>K</sub>[K]e + U<sub>Na</sub>[Na]e) / (U<sub>K</sub>[K]i + U<sub>Na</sub>[Na]i)].</li><li>At rest U<sub>Na</sub> is negligible, so Vi − Ve ≈ (RT/q₀) ln([K]e/[K]i) = ln(5/150): <strong>about −70 mV</strong>.</li></ul>"
  },
  {
   "id": "s2",
   "title": "Action potential",
   "html": "<ul><li>On excitation, <strong>U<sub>Na⁺</sub> rises sharply</strong> and U<sub>K⁺</sub> becomes negligible: Vi − Ve ≈ (RT/q₀) ln([Na]e/[Na]i), positive.</li><li><strong>Depolarisation</strong> (AB): Na⁺ channels open, potential goes from −70 to about <strong>+30 mV</strong>.</li><li><strong>Repolarisation</strong> (BC): Na⁺ channels close, K⁺ channels open, K⁺ leaves.</li><li><strong>Hyperpolarisation</strong> (CD): prolonged K⁺ opening takes the potential to about <strong>−80 mV</strong>. The Na⁺/K⁺ pump then restores −70 mV.</li><li><strong>Refractory period</strong>: while Na⁺ channels are open the membrane cannot respond to a new stimulus.</li></ul>"
  },
  {
   "id": "s3",
   "title": "Propagation",
   "html": "<ul><li><strong>Unmyelinated axon</strong>: step by step, by charge transfer between excited and resting parts.</li><li><strong>Myelinated axon</strong>: faster <strong>saltatory conduction</strong>, jumping from one <strong>node of Ranvier</strong> to the next. Myelin acts as an electrical insulator.</li><li>Propagation is generally <strong>one-way</strong> along the axon.</li></ul>"
  }
 ],
 "exam": [
  "Vm = Vint − Vext, negative at rest.",
  "Na⁺/K⁺-ATPase: 3 Na⁺ out, 2 K⁺ in.",
  "K⁺ 150 in / 5 out. Na⁺ 15 in / 150 out.",
  "UK 50-100 × UNa at rest. RP ≈ −70 mV.",
  "AP: Na⁺ in to +30 mV, K⁺ out, hyperpolarisation −80 mV.",
  "Saltatory conduction at nodes of Ranvier."
 ],
 "mcqs": [
  {
   "q": "Each cycle of the Na⁺/K⁺-ATPase moves:",
   "options": [
    "3 Na⁺ out and 2 K⁺ in",
    "2 Na⁺ out and 3 K⁺ in",
    "3 K⁺ out and 2 Na⁺ in",
    "1 Na⁺ and 1 K⁺"
   ],
   "why": "Using ATP hydrolysis.",
   "tags": [
    "pump"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/physics1-bioelectric/05.webp",
     "lec": "Bioelectric potentials",
     "n": 5
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Reversed.",
    "Reversed.",
    "No."
   ]
  },
  {
   "q": "The membrane potential is defined as:",
   "options": [
    "V internal minus V external",
    "V external minus V internal",
    "The sum of both potentials",
    "The Na⁺ concentration"
   ],
   "why": "Vm = Vint − Vext.",
   "tags": [
    "definition"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/physics1-bioelectric/06.webp",
     "lec": "Bioelectric potentials",
     "n": 6
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Inverted.",
    "No.",
    "No."
   ]
  },
  {
   "q": "To record the resting potential you need:",
   "options": [
    "An intracellular microelectrode and an extracellular reference electrode",
    "Two extracellular electrodes only",
    "A light microscope",
    "A Geiger counter"
   ],
   "why": "Connected to a voltmeter.",
   "tags": [
    "recording"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/physics1-bioelectric/07.webp",
     "lec": "Bioelectric potentials",
     "n": 7
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Would not see the inside.",
    "No.",
    "No."
   ]
  },
  {
   "q": "The resting potential is:",
   "options": [
    "Negative, about −70 mV",
    "Positive, about +30 mV",
    "Zero",
    "About −150 mV"
   ],
   "why": "Inside negative.",
   "tags": [
    "resting"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/physics1-bioelectric/10.webp",
     "lec": "Bioelectric potentials",
     "n": 10
    },
    {
     "src": "files/slides/physics1-bioelectric/13.webp",
     "lec": "Bioelectric potentials",
     "n": 13
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Peak of AP.",
    "No.",
    "Too negative."
   ]
  },
  {
   "q": "Intracellular K⁺ concentration is about:",
   "options": [
    "150 mmol/L",
    "5 mmol/L",
    "15 mmol/L",
    "1 mmol/L"
   ],
   "why": "Extracellular K⁺ is about 5.",
   "tags": [
    "concentrations"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/physics1-bioelectric/11.webp",
     "lec": "Bioelectric potentials",
     "n": 11
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Extracellular.",
    "Intracellular Na⁺.",
    "No."
   ]
  },
  {
   "q": "The resting potential is close to the K⁺ value because:",
   "options": [
    "K⁺ mobility is 50 to 100 times that of Na⁺ at rest",
    "Na⁺ mobility is higher",
    "Proteins cross freely",
    "The pump stops at rest"
   ],
   "why": "So Na⁺ mobility is negligible in the Goldman equation.",
   "tags": [
    "mobility"
   ],
   "level": "understanding",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/physics1-bioelectric/10.webp",
     "lec": "Bioelectric potentials",
     "n": 10
    },
    {
     "src": "files/slides/physics1-bioelectric/12.webp",
     "lec": "Bioelectric potentials",
     "n": 12
    },
    {
     "src": "files/slides/physics1-bioelectric/13.webp",
     "lec": "Bioelectric potentials",
     "n": 13
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Reversed.",
    "No.",
    "No."
   ]
  },
  {
   "q": "During depolarisation:",
   "options": [
    "Na⁺ channels open and Na⁺ enters",
    "K⁺ channels open and K⁺ leaves",
    "The pump moves Na⁺ in",
    "Cl⁻ leaves"
   ],
   "why": "Potential goes to about +30 mV.",
   "tags": [
    "AP"
   ],
   "level": "understanding",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/physics1-bioelectric/09.webp",
     "lec": "Bioelectric potentials",
     "n": 9
    },
    {
     "src": "files/slides/physics1-bioelectric/15.webp",
     "lec": "Bioelectric potentials",
     "n": 15
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Repolarisation.",
    "No.",
    "No."
   ]
  },
  {
   "q": "The peak of the action potential is about:",
   "options": [
    "+30 mV",
    "−70 mV",
    "−80 mV",
    "+150 mV"
   ],
   "why": "On the slide.",
   "tags": [
    "AP"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/physics1-bioelectric/15.webp",
     "lec": "Bioelectric potentials",
     "n": 15
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Rest.",
    "Hyperpolarisation.",
    "Too high."
   ]
  },
  {
   "q": "Hyperpolarisation after an action potential is caused by:",
   "options": [
    "Prolonged opening of K⁺ channels",
    "Prolonged opening of Na⁺ channels",
    "The Na⁺/K⁺ pump stopping",
    "Cl⁻ entry"
   ],
   "why": "It reaches about −80 mV.",
   "tags": [
    "AP"
   ],
   "level": "understanding",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/physics1-bioelectric/09.webp",
     "lec": "Bioelectric potentials",
     "n": 9
    },
    {
     "src": "files/slides/physics1-bioelectric/15.webp",
     "lec": "Bioelectric potentials",
     "n": 15
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "No.",
    "The pump restores rest.",
    "Not on the slides."
   ]
  },
  {
   "q": "The refractory period exists because:",
   "options": [
    "While Na⁺ channels are open the membrane cannot respond to a new stimulus",
    "The cell is dead",
    "K⁺ is all outside",
    "The myelin blocks it"
   ],
   "why": "On the slide.",
   "tags": [
    "refractory"
   ],
   "level": "understanding",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/physics1-bioelectric/20.webp",
     "lec": "Bioelectric potentials",
     "n": 20
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "No.",
    "No.",
    "No."
   ]
  },
  {
   "q": "Saltatory conduction:",
   "options": [
    "Jumps from node of Ranvier to node in myelinated axons",
    "Happens in unmyelinated axons",
    "Is slower than step by step conduction",
    "Goes both ways along the axon"
   ],
   "why": "Myelin insulates.",
   "tags": [
    "propagation"
   ],
   "level": "understanding",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/physics1-bioelectric/18.webp",
     "lec": "Bioelectric potentials",
     "n": 18
    },
    {
     "src": "files/slides/physics1-bioelectric/20.webp",
     "lec": "Bioelectric potentials",
     "n": 20
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Step by step there.",
    "Faster.",
    "Generally one-way."
   ]
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Na⁺/K⁺-ATPase?",
   "back": "3 Na⁺ out, 2 K⁺ in."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Ion concentrations?",
   "back": "K⁺ 150 in, 5 out. Na⁺ 15 in, 150 out."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Resting potential?",
   "back": "About −70 mV, set by K⁺."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Action potential phases?",
   "back": "Na⁺ in to +30, K⁺ out, hyperpolarisation −80."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Saltatory conduction?",
   "back": "Node to node in myelinated axons."
  }
 ],
 "deeper": [],
 "resources": [],
 "checks": [],
 "sources": [],
 "verified": "15 Dec 2026",
 "examProfile": {
  "weight": 0,
  "target": 11,
  "styleNote": "Single-answer and choose-all questions on the slide content."
 }
};
SINA.lectures["physics1-exercises"] = {
 "id": "physics1-exercises",
 "subject": "physics1",
 "group": "States of matter and energetics",
 "title": "Physics exercises: gases, solutions and diving",
 "sourceFile": "Exercises with correction (Physics, Pr. I. Ghfir, 2025-26)",
 "sourceUrl": "https://drive.google.com/file/d/15P7UmpyFGYLgH_h6nWHB7d5b8jbjRPGs/view?usp=drivesdk",
 "buildNote": "<strong>Built from the exercises and the professor's corrections.</strong> On the solutions page the glucose line shows 22/44, a slip: with 90 g and 180 g/mol it is 0.5 mol, as the final answer uses.",
 "summary": [
  {
   "id": "s0",
   "title": "The four exercises",
   "html": "<ul><li><strong>Mole fractions</strong>: 64 g of O₂ (32 g/mol) = 2 mol, 22 g of CO₂ (44 g/mol) = 0.5 mol. Total 2.5 mol. <strong>x(O₂) = 0.8</strong>, <strong>x(CO₂) = 0.2</strong>.</li><li><strong>STPD</strong>: 10 L at 27 °C (300 K) and 0.5 atm. V(STPD) = 10 × 0.5 × 273 / 300 ≈ <strong>4.55 L</strong>.</li><li><strong>Osmolarity</strong>: 12 g urea (60) = 0.2 mol, 90 g glucose (180) = 0.5 mol, 8 g sulfur (32) = 0.25 mol in 1 L. Osmolarity = sum = <strong>0.95 osmol/L</strong> for these non-dissociating solutes.</li><li><strong>Diver at 100 m</strong> (11 atm) breathing 80% nitrogen: dissolved gas is high. A slow ascent lets the lungs expel it. A <strong>sudden ascent</strong> drops the pressure and forms <strong>gas bubbles</strong>: <strong>gas embolism</strong>.</li><li><strong>Henry's law</strong>: dissolved volume per volume of liquid = s × P. With blood 4.5 L and s = 0.013 L/atm, the lungs must extract about <strong>0.468 L of nitrogen</strong> (STPD).</li></ul>"
  }
 ],
 "exam": [
  "n = m/M. xi = ni/n.",
  "PV/T constant: STPD at 273 K, 1 atm.",
  "Osmolarity = sum of particle concentrations.",
  "Henry: dissolved gas = s × P.",
  "Sudden ascent: gas embolism."
 ],
 "mcqs": [
  {
   "q": "64 g of O₂ and 22 g of CO₂ are mixed. The mole fraction of O₂ is:",
   "options": [
    "0.8",
    "0.2",
    "0.5",
    "0.74"
   ],
   "why": "2 mol of O₂ out of 2.5 mol.",
   "tags": [
    "mole fraction"
   ],
   "level": "application",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/physics1-exercises/02.webp",
     "lec": "Physics exercises",
     "n": 2
    },
    {
     "src": "files/slides/physics1-exercises/03.webp",
     "lec": "Physics exercises",
     "n": 3
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "CO₂.",
    "No.",
    "Mass fraction."
   ]
  },
  {
   "q": "10 L of gas at 27 °C and 0.5 atm is, in STPD, about:",
   "options": [
    "4.55 L",
    "20 L",
    "5 L",
    "9.1 L"
   ],
   "why": "10 × 0.5 × 273/300.",
   "tags": [
    "STPD"
   ],
   "level": "application",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/physics1-exercises/04.webp",
     "lec": "Physics exercises",
     "n": 4
    },
    {
     "src": "files/slides/physics1-exercises/05.webp",
     "lec": "Physics exercises",
     "n": 5
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "No.",
    "Ignores temperature.",
    "Ignores pressure."
   ]
  },
  {
   "q": "12 g urea, 90 g glucose and 8 g sulfur in 1 L give an osmolarity of:",
   "options": [
    "0.95 osmol/L",
    "0.5 osmol/L",
    "110 osmol/L",
    "0.2 osmol/L"
   ],
   "why": "0.2 + 0.5 + 0.25.",
   "tags": [
    "osmolarity"
   ],
   "level": "application",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/physics1-exercises/06.webp",
     "lec": "Physics exercises",
     "n": 6
    },
    {
     "src": "files/slides/physics1-exercises/07.webp",
     "lec": "Physics exercises",
     "n": 7
    },
    {
     "src": "files/slides/physics1-exercises/08.webp",
     "lec": "Physics exercises",
     "n": 8
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Glucose only.",
    "Grams.",
    "Urea only."
   ]
  },
  {
   "q": "A diver ascending suddenly from 100 m risks:",
   "options": [
    "Gas bubbles in the blood, gas embolism",
    "Hypothermia only",
    "Too much oxygen",
    "No problem"
   ],
   "why": "Pressure falls faster than gas can be exhaled.",
   "tags": [
    "diving"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/physics1-exercises/08.webp",
     "lec": "Physics exercises",
     "n": 8
    },
    {
     "src": "files/slides/physics1-exercises/09.webp",
     "lec": "Physics exercises",
     "n": 9
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "No.",
    "No.",
    "No."
   ]
  },
  {
   "q": "Henry's law states that dissolved gas volume per volume of liquid equals:",
   "options": [
    "Solubility coefficient × partial pressure",
    "Pressure / volume",
    "Mass / molar mass",
    "Density × height"
   ],
   "why": "Vi/V = si × Pi.",
   "tags": [
    "Henry"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/physics1-exercises/10.webp",
     "lec": "Physics exercises",
     "n": 10
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "No.",
    "Moles.",
    "Hydrostatic."
   ]
  },
  {
   "q": "Why must a diver's lungs extract nitrogen on ascent?",
   "options": [
    "Less nitrogen stays dissolved at lower pressure",
    "Nitrogen is produced by metabolism",
    "Oxygen turns into nitrogen",
    "Nitrogen solubility rises at the surface"
   ],
   "why": "Henry's law: dissolved gas falls with pressure.",
   "tags": [
    "Henry"
   ],
   "level": "application",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/physics1-exercises/10.webp",
     "lec": "Physics exercises",
     "n": 10
    },
    {
     "src": "files/slides/physics1-exercises/11.webp",
     "lec": "Physics exercises",
     "n": 11
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "No.",
    "No.",
    "No."
   ]
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Mole fraction?",
   "back": "ni / n total."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "STPD?",
   "back": "0 °C, 1 atm, dry."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Osmolarity?",
   "back": "Sum of osmotically active particle concentrations."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Henry's law?",
   "back": "Dissolved = s × P."
  }
 ],
 "deeper": [],
 "resources": [],
 "checks": [],
 "sources": [],
 "verified": "15 Dec 2026",
 "examProfile": {
  "weight": 0,
  "target": 6,
  "styleNote": "Single-answer and choose-all questions on the slide content."
 }
};
SINA.lectures["physics1-acid-base-exercises"] = {
 "id": "physics1-acid-base-exercises",
 "subject": "physics1",
 "group": "Membranes and major functions",
 "title": "Acid-base balance exercises",
 "sourceFile": "Exercises: Acid-base balance (Physics, Pr. I. Ghfir, 2025-26)",
 "sourceUrl": "https://drive.google.com/file/d/1AtXP_N37IQxF1Jvfo4fOYYMFFXmDUjuU/view?usp=drivesdk",
 "buildNote": "<strong>Built from the exercises and the professor's solutions.</strong> On the last solution slide the new bicarbonate is printed as 55 mmol/L, a slip: 0.03 × 32 × 10^1.36 gives about 22 mmol/L.",
 "summary": [
  {
   "id": "s0",
   "title": "Method",
   "html": "<ul><li><strong>Henderson-Hasselbalch</strong>: pH = 6.1 + log([HCO₃⁻] / (0.03 × PCO₂)).</li><li><strong>Exercise 1</strong>: HCO₃⁻ 12 mmol/L, PCO₂ 40 mmHg. pH = 6.1 + log(12/1.2) = <strong>7.10</strong>: <strong>pure metabolic acidosis</strong>. To bring pH back to 7.40 with HCO₃⁻ still 12, the ratio must be 20, so 0.03 × PCO₂ = 0.6: <strong>PCO₂ = 20 mmHg</strong> (full respiratory compensation).</li><li><strong>Exercise 2</strong>: pH 7.30 with normal HCO₃⁻ 26: <strong>respiratory acidosis</strong>. Ratio 10^1.2 ≈ 15.8, so <strong>PCO₂ ≈ 55 mmHg</strong>.</li><li>After assisted ventilation: PCO₂ 32, pH 7.46: <strong>respiratory alkalosis, not yet compensated</strong>. New HCO₃⁻ = 0.03 × 32 × 10^1.36 ≈ <strong>22 mmol/L</strong>.</li></ul>"
  }
 ],
 "exam": [
  "pH = 6.1 + log(HCO₃⁻ / 0.03 PCO₂).",
  "Normal ratio 20 at pH 7.4.",
  "Low pH, low HCO₃⁻: metabolic acidosis.",
  "Low pH, normal HCO₃⁻, high PCO₂: respiratory acidosis."
 ],
 "mcqs": [
  {
   "q": "The Henderson-Hasselbalch equation for blood is:",
   "options": [
    "pH = 6.1 + log of HCO₃⁻ over 0.03 × PCO₂",
    "pH = 7.4 − PCO₂",
    "pH = log of PCO₂",
    "pH = 6.1 × HCO₃⁻"
   ],
   "why": "0.03 converts PCO₂ to dissolved CO₂.",
   "tags": [
    "HH"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base-exercises/03.webp",
     "lec": "Acid-base exercises",
     "n": 3
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "No.",
    "No.",
    "No."
   ]
  },
  {
   "q": "HCO₃⁻ 12 mmol/L and PCO₂ 40 mmHg give a pH of:",
   "options": [
    "7.10",
    "7.40",
    "7.30",
    "6.80"
   ],
   "why": "6.1 + log 10.",
   "tags": [
    "ex1"
   ],
   "level": "application",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base-exercises/03.webp",
     "lec": "Acid-base exercises",
     "n": 3
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "No.",
    "No.",
    "No."
   ]
  },
  {
   "q": "That patient's disorder is:",
   "options": [
    "Pure metabolic acidosis",
    "Respiratory acidosis",
    "Metabolic alkalosis",
    "Compensated respiratory alkalosis"
   ],
   "why": "Low HCO₃⁻, normal PCO₂.",
   "tags": [
    "ex1"
   ],
   "level": "application",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base-exercises/03.webp",
     "lec": "Acid-base exercises",
     "n": 3
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "PCO₂ normal.",
    "No.",
    "No."
   ]
  },
  {
   "q": "With HCO₃⁻ fixed at 12, the PCO₂ needed for pH 7.40 is:",
   "options": [
    "20 mmHg",
    "40 mmHg",
    "10 mmHg",
    "60 mmHg"
   ],
   "why": "Ratio must be 20: 12 / 0.6.",
   "tags": [
    "ex1"
   ],
   "level": "application",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base-exercises/04.webp",
     "lec": "Acid-base exercises",
     "n": 4
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "No change.",
    "No.",
    "No."
   ]
  },
  {
   "q": "pH 7.30 with HCO₃⁻ 26 mmol/L indicates:",
   "options": [
    "Respiratory acidosis with PCO₂ about 55 mmHg",
    "Metabolic acidosis",
    "Respiratory alkalosis",
    "Normal blood"
   ],
   "why": "Ratio 15.8.",
   "tags": [
    "ex2"
   ],
   "level": "application",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base-exercises/05.webp",
     "lec": "Acid-base exercises",
     "n": 5
    },
    {
     "src": "files/slides/physics1-acid-base-exercises/06.webp",
     "lec": "Acid-base exercises",
     "n": 6
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "HCO₃⁻ normal.",
    "pH low.",
    "pH low."
   ]
  },
  {
   "q": "After ventilation, PCO₂ 32 and pH 7.46 indicate:",
   "options": [
    "Uncompensated respiratory alkalosis",
    "Metabolic acidosis",
    "Respiratory acidosis",
    "Compensated metabolic alkalosis"
   ],
   "why": "New HCO₃⁻ about 22 mmol/L.",
   "tags": [
    "ex2"
   ],
   "level": "application",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/physics1-acid-base-exercises/07.webp",
     "lec": "Acid-base exercises",
     "n": 7
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "No.",
    "No.",
    "No."
   ]
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Henderson-Hasselbalch?",
   "back": "pH = 6.1 + log(HCO₃⁻/0.03 PCO₂)."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Normal ratio?",
   "back": "20 at pH 7.4."
  }
 ],
 "deeper": [],
 "resources": [],
 "checks": [],
 "sources": [],
 "verified": "15 Dec 2026",
 "examProfile": {
  "weight": 0,
  "target": 6,
  "styleNote": "Single-answer and choose-all questions on the slide content."
 }
};
