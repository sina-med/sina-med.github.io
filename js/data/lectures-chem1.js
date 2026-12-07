/* chem1: 17 lectures, merged for upload. Edit the source files, not this one. */
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["chem1-matter"] = {
 "id": "chem1-matter",
 "subject": "chem1",
 "group": "General chemistry",
 "title": "Structure of matter: the atom and its nucleus",
 "sourceFile": "Lecture 1 - General Chemistry (2025-2026) (General Chemistry, Prof. Tarik Ouchbani)",
 "sourceUrl": "https://drive.google.com/file/d/1uiDfl1VijY9p9PtyhQOZhK4u73lUt_sd/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "The big picture",
   "html": "<p>The General Chemistry course covers: I. structure of matter, II. model of the atom, III. chemical bonds, IV. chemistry in solutions, V. redox reactions. Matter exists in three <strong>phases</strong> (solid, liquid, gas); a substance like water can be in any of them depending on temperature and pressure, even all three at once. Matter is made of atoms combining into molecules and crystals. Key ideas: atoms are made of <strong>electrons and nuclei</strong>; atom size is set by the <strong>electron distribution</strong>; nuclei are tiny but hold almost all the <strong>mass</strong>; bonding arises from electrical forces between electrons and nuclei and the <strong>sharing of electrons</strong>.</p>"
  },
  {
   "id": "s1",
   "title": "The particles",
   "html": "<p><strong>Electron</strong>: stable, negative; charge <strong>q = −1.602 × 10⁻¹⁹ C</strong>, mass <strong>mₑ = 9.109 × 10⁻³¹ kg</strong>. The <strong>nucleus</strong> is made of <strong>nucleons</strong>: the <strong>proton</strong> (charge +1.602 × 10⁻¹⁹ C; mass 1.673 × 10⁻²⁷ kg = <strong>1836 mₑ</strong> ≈ 1.0073 u) and the <strong>neutron</strong> (neutral; mass 1.675 × 10⁻²⁷ kg = <strong>1839 mₑ</strong> ≈ 1.0087 u).</p><p>An element is written <sup>A</sup><sub>Z</sub>X. <strong>Z</strong> (atomic or charge number) = number of <strong>protons</strong> (and electrons in the neutral atom); it identifies the element. <strong>A</strong> (mass number) = number of <strong>nucleons</strong> = protons + neutrons, so neutrons N = A − Z. <strong>Isotopes</strong> are atoms of the same element (same Z) with different A (different numbers of neutrons), each with a natural relative abundance.</p>"
  },
  {
   "id": "s2",
   "title": "Atomic mass and the mole",
   "html": "<p>The atomic mass of an element is the mass of <strong>one mole</strong> of its atoms (gram-atom, atomic molar mass), i.e. the mass of <strong>Avogadro's number</strong> of atoms, <strong>Nₐ ≈ 6.02 × 10²³ mol⁻¹</strong> (the slides use 6.023 × 10²³). Two scales: <strong>atomic mass units</strong> (u, a.m.u.) and <strong>grams per mole</strong>, both referenced to <strong>carbon-12</strong>. By definition <strong>1 u = 1/12 of the mass of a ¹²C atom</strong> (6 protons, 6 neutrons); one mole of carbon weighs <strong>12 g</strong>, so <strong>1 u = 1/Nₐ g ≈ 1.66 × 10⁻²⁴ g</strong>. The mass of one atom = molar mass / Nₐ.</p>"
  },
  {
   "id": "s3",
   "title": "Mass defect and binding energy",
   "html": "<p>The measured mass of a nucleus is always <strong>smaller</strong> than the sum of its free protons and neutrons. This <strong>mass defect Δm</strong> has been converted into energy by <strong>Einstein's relation ΔE = Δm · c²</strong> (c = 3 × 10⁸ m/s). ΔE is the <strong>binding (cohesion) energy</strong> of the nucleus: the energy needed to break it into separate nucleons.</p>"
  }
 ],
 "exam": [
  "Three phases: solid, liquid, gas; one substance can exist in all three.",
  "Atoms = electrons + nucleus; nucleus holds almost all the mass.",
  "Electron: −1.602×10⁻¹⁹ C, 9.109×10⁻³¹ kg.",
  "Proton: +1.602×10⁻¹⁹ C, 1836 mₑ; neutron: 0, 1839 mₑ.",
  "Z = protons (defines the element); A = protons + neutrons; N = A − Z.",
  "Isotopes: same Z, different A.",
  "Mole: Nₐ ≈ 6.02×10²³; atomic mass = mass of one mole.",
  "1 u = 1/12 of ¹²C = 1/Nₐ g ≈ 1.66×10⁻²⁴ g.",
  "Mass of one atom = M / Nₐ.",
  "Mass defect Δm → binding energy ΔE = Δm·c²."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Inside the atom",
   "caption": "Particles, numbers and the mass defect. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"480\" y1=\"70\" x2=\"40\" y2=\"200\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"380\" y1=\"100\" x2=\"380\" y2=\"170\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"720\" y1=\"70\" x2=\"280\" y2=\"200\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"480\" y1=\"200\" x2=\"520\" y2=\"200\"/>",
   "parts": {
    "e": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"40\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Electron: −1.602×10⁻¹⁹ C,",
      "9.109×10⁻³¹ kg"
     ],
     "lx": 140.0,
     "ly": 68.0
    },
    "p": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"280\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Proton: +1.602×10⁻¹⁹ C,",
      "1836 mₑ"
     ],
     "lx": 380.0,
     "ly": 68.0
    },
    "n": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"520\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Neutron: 0 C,",
      "1839 mₑ"
     ],
     "lx": 620.0,
     "ly": 68.0
    },
    "z": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"40\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Z = protons",
      "(atomic number)"
     ],
     "lx": 140.0,
     "ly": 198.0
    },
    "a": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"280\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "A = protons + neutrons",
      "(mass number)"
     ],
     "lx": 380.0,
     "ly": 198.0
    },
    "def": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"520\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Mass defect Δm →",
      "binding energy ΔE = Δm·c²"
     ],
     "lx": 620.0,
     "ly": 198.0
    }
   },
   "arrows": {
    "e": [
     {
      "t": [
       40.0,
       48.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "p": [
     {
      "t": [
       280.0,
       48.0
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
       520.0,
       48.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "z": [
     {
      "t": [
       40.0,
       178.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "a": [
     {
      "t": [
       280.0,
       178.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "def": [
     {
      "t": [
       520.0,
       178.0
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
   "q": "What sets the size of an atom?",
   "options": [
    "The nucleus",
    "The number of neutrons",
    "The mass number",
    "The distribution of its electrons"
   ],
   "answer": 3,
   "why": "The nucleus is tiny.",
   "slides": [
    {
     "src": "files/slides/chem1-matter/04.jpg",
     "lec": "Structure of matter: the atom and its",
     "n": 4
    }
   ]
  },
  {
   "q": "Where is almost all the mass of an atom?",
   "options": [
    "Between atoms",
    "Evenly spread",
    "Nucleus",
    "Electron cloud"
   ],
   "answer": 2,
   "why": "Protons and neutrons are ~1,800 times heavier than electrons.",
   "slides": [
    {
     "src": "files/slides/chem1-matter/05.jpg",
     "lec": "Structure of matter: the atom and its",
     "n": 5
    },
    {
     "src": "files/slides/chem1-matter/06.jpg",
     "lec": "Structure of matter: the atom and its",
     "n": 6
    }
   ]
  },
  {
   "q": "The charge of an electron is:",
   "options": [
    "+1.602×10⁻¹⁹ C",
    "0 C",
    "−9.109×10⁻³¹ C",
    "−1.602×10⁻¹⁹ C"
   ],
   "answer": 3,
   "why": "9.109×10⁻³¹ kg is its mass.",
   "slides": [
    {
     "src": "files/slides/chem1-matter/07.jpg",
     "lec": "Structure of matter: the atom and its",
     "n": 7
    }
   ]
  },
  {
   "q": "The proton mass is about how many electron masses?",
   "options": [
    "183,600",
    "1",
    "1836",
    "18"
   ],
   "answer": 2,
   "why": "The neutron is 1839.",
   "slides": [
    {
     "src": "files/slides/chem1-matter/08.jpg",
     "lec": "Structure of matter: the atom and its",
     "n": 8
    },
    {
     "src": "files/slides/chem1-matter/17.jpg",
     "lec": "Structure of matter: the atom and its",
     "n": 17
    }
   ]
  },
  {
   "q": "Z represents:",
   "options": [
    "Number of protons",
    "Atomic mass",
    "Number of nucleons",
    "Number of neutrons"
   ],
   "answer": 0,
   "why": "It defines the element.",
   "slides": [
    {
     "src": "files/slides/chem1-matter/09.jpg",
     "lec": "Structure of matter: the atom and its",
     "n": 9
    },
    {
     "src": "files/slides/chem1-matter/11.jpg",
     "lec": "Structure of matter: the atom and its",
     "n": 11
    }
   ]
  },
  {
   "q": "For ²³Na (Z = 11), the number of neutrons is:",
   "options": [
    "23",
    "12",
    "11",
    "34"
   ],
   "answer": 1,
   "why": "N = A − Z = 23 − 11.",
   "slides": [
    {
     "src": "files/slides/chem1-matter/14.jpg",
     "lec": "Structure of matter: the atom and its",
     "n": 14
    }
   ]
  },
  {
   "q": "Isotopes of an element have:",
   "options": [
    "Same A, different Z",
    "Same Z, different A",
    "Different electrons only",
    "Different Z"
   ],
   "answer": 1,
   "why": "Different numbers of neutrons.",
   "slides": [
    {
     "src": "files/slides/chem1-matter/11.jpg",
     "lec": "Structure of matter: the atom and its",
     "n": 11
    }
   ]
  },
  {
   "q": "Avogadro's number is about:",
   "options": [
    "9.1×10⁻³¹",
    "1.66×10⁻²⁴",
    "3×10⁸",
    "6.02×10²³"
   ],
   "answer": 3,
   "why": "Atoms in one mole.",
   "slides": [
    {
     "src": "files/slides/chem1-matter/12.jpg",
     "lec": "Structure of matter: the atom and its",
     "n": 12
    },
    {
     "src": "files/slides/chem1-matter/14.jpg",
     "lec": "Structure of matter: the atom and its",
     "n": 14
    }
   ]
  },
  {
   "q": "By definition, 1 atomic mass unit equals:",
   "options": [
    "The mass of a proton",
    "1/12 of the mass of a carbon-12 atom",
    "The mass of an electron",
    "1 gram"
   ],
   "answer": 1,
   "why": "≈ 1.66×10⁻²⁴ g.",
   "slides": [
    {
     "src": "files/slides/chem1-matter/13.jpg",
     "lec": "Structure of matter: the atom and its",
     "n": 13
    },
    {
     "src": "files/slides/chem1-matter/14.jpg",
     "lec": "Structure of matter: the atom and its",
     "n": 14
    }
   ]
  },
  {
   "q": "One mole of carbon-12 weighs:",
   "options": [
    "12 g",
    "6.02×10²³ g",
    "6 g",
    "1 g"
   ],
   "answer": 0,
   "why": "So 1 u = 1/Nₐ g.",
   "slides": [
    {
     "src": "files/slides/chem1-matter/14.jpg",
     "lec": "Structure of matter: the atom and its",
     "n": 14
    }
   ]
  },
  {
   "q": "To find the mass of one atom:",
   "options": [
    "Divide molar mass by Nₐ",
    "Add A and Z",
    "Divide Nₐ by Z",
    "Multiply molar mass by Nₐ"
   ],
   "answer": 0,
   "why": "m = M / Nₐ.",
   "slides": [
    {
     "src": "files/slides/chem1-matter/14.jpg",
     "lec": "Structure of matter: the atom and its",
     "n": 14
    }
   ]
  },
  {
   "q": "The mass defect of a nucleus is:",
   "options": [
    "Mass of electrons",
    "Mass gained when nucleons join",
    "Zero",
    "Missing nucleon mass"
   ],
   "answer": 3,
   "why": "The real nucleus is lighter.",
   "slides": [
    {
     "src": "files/slides/chem1-matter/08.jpg",
     "lec": "Structure of matter: the atom and its",
     "n": 8
    }
   ]
  },
  {
   "q": "The binding energy is calculated by:",
   "options": [
    "E = hν",
    "E = ½mv²",
    "E = mgh",
    "ΔE = Δm·c²"
   ],
   "answer": 3,
   "why": "Einstein's relation.",
   "slides": [
    {
     "src": "files/slides/chem1-matter/17.jpg",
     "lec": "Structure of matter: the atom and its",
     "n": 17
    }
   ]
  },
  {
   "q": "The neutron is:",
   "options": [
    "Electrically neutral",
    "A lepton",
    "Positive",
    "Negative"
   ],
   "answer": 0,
   "why": "Slightly heavier than the proton.",
   "slides": [
    {
     "src": "files/slides/chem1-matter/06.jpg",
     "lec": "Structure of matter: the atom and its",
     "n": 6
    },
    {
     "src": "files/slides/chem1-matter/08.jpg",
     "lec": "Structure of matter: the atom and its",
     "n": 8
    }
   ]
  },
  {
   "q": "Which element is at the arrow?",
   "target": "e",
   "options": [
    "Atomic number Z",
    "Electron",
    "Neutron",
    "Proton"
   ],
   "answer": 1,
   "why": "The arrow points to: Electron. Stable, negatively charged; sets the size of the atom through its distribution."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "p",
   "options": [
    "Atomic number Z",
    "Electron",
    "Proton",
    "Mass number A"
   ],
   "answer": 2,
   "why": "The arrow points to: Proton. Positively charged nucleon, 1.673×10⁻²⁷ kg ≈ 1.0073 u."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "n",
   "options": [
    "Atomic number Z",
    "Mass number A",
    "Neutron",
    "Proton"
   ],
   "answer": 2,
   "why": "The arrow points to: Neutron. Neutral nucleon, 1.675×10⁻²⁷ kg ≈ 1.0087 u."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "z",
   "options": [
    "Proton",
    "Atomic number Z",
    "Neutron",
    "Mass number A"
   ],
   "answer": 1,
   "why": "The arrow points to: Atomic number Z. Number of protons (= electrons in the neutral atom); defines the element."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "a",
   "options": [
    "Mass number A",
    "Atomic number Z",
    "Neutron",
    "Mass defect"
   ],
   "answer": 0,
   "why": "The arrow points to: Mass number A. Number of nucleons: protons + neutrons; N = A − Z neutrons."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "def",
   "options": [
    "Electron",
    "Atomic number Z",
    "Mass defect",
    "Neutron"
   ],
   "answer": 2,
   "why": "The arrow points to: Mass defect. The real nucleus is lighter than its separate nucleons; the missing mass is the binding energy."
  },
  {
   "q": "How many neutrons are in the nucleus of ¹H (Z = 1)?",
   "options": [
    "0",
    "2",
    "1",
    "3"
   ],
   "answer": 0,
   "why": "N = A − Z = 1 − 1 = 0.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ²H (Z = 1)?",
   "options": [
    "0",
    "3",
    "2",
    "1"
   ],
   "answer": 3,
   "why": "N = A − Z = 2 − 1 = 1.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ³H (Z = 1)?",
   "options": [
    "3",
    "4",
    "1",
    "2"
   ],
   "answer": 3,
   "why": "N = A − Z = 3 − 1 = 2.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ⁴He (Z = 2)?",
   "options": [
    "4",
    "6",
    "3",
    "2"
   ],
   "answer": 3,
   "why": "N = A − Z = 4 − 2 = 2.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ⁷Li (Z = 3)?",
   "options": [
    "3",
    "4",
    "10",
    "7"
   ],
   "answer": 1,
   "why": "N = A − Z = 7 − 3 = 4.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ⁹Be (Z = 4)?",
   "options": [
    "5",
    "9",
    "13",
    "4"
   ],
   "answer": 0,
   "why": "N = A − Z = 9 − 4 = 5.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ¹¹B (Z = 5)?",
   "options": [
    "6",
    "16",
    "5",
    "11"
   ],
   "answer": 0,
   "why": "N = A − Z = 11 − 5 = 6.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ¹²C (Z = 6)?",
   "options": [
    "12",
    "6",
    "18",
    "7"
   ],
   "answer": 1,
   "why": "N = A − Z = 12 − 6 = 6.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ¹³C (Z = 6)?",
   "options": [
    "7",
    "13",
    "6",
    "19"
   ],
   "answer": 0,
   "why": "N = A − Z = 13 − 6 = 7.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ¹⁴C (Z = 6)?",
   "options": [
    "14",
    "8",
    "20",
    "6"
   ],
   "answer": 1,
   "why": "N = A − Z = 14 − 6 = 8.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ¹⁴N (Z = 7)?",
   "options": [
    "14",
    "21",
    "7",
    "8"
   ],
   "answer": 2,
   "why": "N = A − Z = 14 − 7 = 7.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ¹⁵N (Z = 7)?",
   "options": [
    "7",
    "15",
    "8",
    "22"
   ],
   "answer": 2,
   "why": "N = A − Z = 15 − 7 = 8.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ¹⁶O (Z = 8)?",
   "options": [
    "9",
    "16",
    "24",
    "8"
   ],
   "answer": 3,
   "why": "N = A − Z = 16 − 8 = 8.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ¹⁸O (Z = 8)?",
   "options": [
    "26",
    "8",
    "10",
    "18"
   ],
   "answer": 2,
   "why": "N = A − Z = 18 − 8 = 10.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ¹⁹F (Z = 9)?",
   "options": [
    "19",
    "28",
    "10",
    "9"
   ],
   "answer": 2,
   "why": "N = A − Z = 19 − 9 = 10.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ²³Na (Z = 11)?",
   "options": [
    "12",
    "23",
    "11",
    "34"
   ],
   "answer": 0,
   "why": "N = A − Z = 23 − 11 = 12.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ²⁴Mg (Z = 12)?",
   "options": [
    "36",
    "24",
    "13",
    "12"
   ],
   "answer": 3,
   "why": "N = A − Z = 24 − 12 = 12.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ²⁷Al (Z = 13)?",
   "options": [
    "27",
    "40",
    "14",
    "13"
   ],
   "answer": 2,
   "why": "N = A − Z = 27 − 13 = 14.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ³¹P (Z = 15)?",
   "options": [
    "46",
    "15",
    "31",
    "16"
   ],
   "answer": 3,
   "why": "N = A − Z = 31 − 15 = 16.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ³²S (Z = 16)?",
   "options": [
    "32",
    "48",
    "17",
    "16"
   ],
   "answer": 3,
   "why": "N = A − Z = 32 − 16 = 16.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ³⁵Cl (Z = 17)?",
   "options": [
    "17",
    "18",
    "35",
    "52"
   ],
   "answer": 1,
   "why": "N = A − Z = 35 − 17 = 18.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ³⁷Cl (Z = 17)?",
   "options": [
    "17",
    "20",
    "37",
    "54"
   ],
   "answer": 1,
   "why": "N = A − Z = 37 − 17 = 20.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ³⁹K (Z = 19)?",
   "options": [
    "39",
    "58",
    "19",
    "20"
   ],
   "answer": 3,
   "why": "N = A − Z = 39 − 19 = 20.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ⁴⁰Ca (Z = 20)?",
   "options": [
    "40",
    "60",
    "20",
    "21"
   ],
   "answer": 2,
   "why": "N = A − Z = 40 − 20 = 20.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ⁵⁶Fe (Z = 26)?",
   "options": [
    "30",
    "26",
    "56",
    "82"
   ],
   "answer": 0,
   "why": "N = A − Z = 56 − 26 = 30.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ⁶³Cu (Z = 29)?",
   "options": [
    "29",
    "34",
    "92",
    "63"
   ],
   "answer": 1,
   "why": "N = A − Z = 63 − 29 = 34.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ⁶⁵Zn (Z = 30)?",
   "options": [
    "95",
    "65",
    "30",
    "35"
   ],
   "answer": 3,
   "why": "N = A − Z = 65 − 30 = 35.",
   "x": 1
  },
  {
   "q": "How many neutrons are in the nucleus of ⁸⁰Br (Z = 35)?",
   "options": [
    "80",
    "45",
    "115",
    "35"
   ],
   "answer": 1,
   "why": "N = A − Z = 80 − 35 = 45.",
   "x": 1
  },
  {
   "q": "How many nucleons does ¹²C contain?",
   "options": [
    "18",
    "13",
    "6",
    "12"
   ],
   "answer": 3,
   "why": "The mass number A is the number of nucleons (protons + neutrons).",
   "x": 1
  },
  {
   "q": "How many nucleons does ¹⁶O contain?",
   "options": [
    "8",
    "16",
    "24",
    "17"
   ],
   "answer": 1,
   "why": "The mass number A is the number of nucleons (protons + neutrons).",
   "x": 1
  },
  {
   "q": "How many nucleons does ³⁵Cl contain?",
   "options": [
    "18",
    "17",
    "52",
    "35"
   ],
   "answer": 3,
   "why": "The mass number A is the number of nucleons (protons + neutrons).",
   "x": 1
  },
  {
   "q": "How many nucleons does ⁵⁶Fe contain?",
   "options": [
    "30",
    "26",
    "56",
    "82"
   ],
   "answer": 2,
   "why": "The mass number A is the number of nucleons (protons + neutrons).",
   "x": 1
  },
  {
   "q": "How many nucleons does ⁴⁰Ca contain?",
   "options": [
    "60",
    "20",
    "41",
    "40"
   ],
   "answer": 3,
   "why": "The mass number A is the number of nucleons (protons + neutrons).",
   "x": 1
  },
  {
   "q": "How many nucleons does ²³Na contain?",
   "options": [
    "34",
    "11",
    "23",
    "12"
   ],
   "answer": 2,
   "why": "The mass number A is the number of nucleons (protons + neutrons).",
   "x": 1
  },
  {
   "q": "How many nucleons does ⁶³Cu contain?",
   "options": [
    "29",
    "92",
    "63",
    "34"
   ],
   "answer": 2,
   "why": "The mass number A is the number of nucleons (protons + neutrons).",
   "x": 1
  },
  {
   "q": "How many nucleons does ³²S contain?",
   "options": [
    "33",
    "32",
    "16",
    "48"
   ],
   "answer": 1,
   "why": "The mass number A is the number of nucleons (protons + neutrons).",
   "x": 1
  },
  {
   "q": "How many electrons does the ion Na⁺ (Z = 11) have?",
   "options": [
    "8",
    "11",
    "12",
    "10"
   ],
   "answer": 3,
   "why": "A cation loses electrons, an anion gains them: 11 − 1 = 10.",
   "x": 1
  },
  {
   "q": "How many electrons does the ion Mg²⁺ (Z = 12) have?",
   "options": [
    "14",
    "10",
    "12",
    "11"
   ],
   "answer": 1,
   "why": "A cation loses electrons, an anion gains them: 12 − 2 = 10.",
   "x": 1
  },
  {
   "q": "How many electrons does the ion Al³⁺ (Z = 13) have?",
   "options": [
    "10",
    "11",
    "13",
    "16"
   ],
   "answer": 0,
   "why": "A cation loses electrons, an anion gains them: 13 − 3 = 10.",
   "x": 1
  },
  {
   "q": "How many electrons does the ion O²⁻ (Z = 8) have?",
   "options": [
    "6",
    "8",
    "10",
    "11"
   ],
   "answer": 2,
   "why": "A cation loses electrons, an anion gains them: 8 + 2 = 10.",
   "x": 1
  },
  {
   "q": "How many electrons does the ion F⁻ (Z = 9) have?",
   "options": [
    "10",
    "9",
    "11",
    "8"
   ],
   "answer": 0,
   "why": "A cation loses electrons, an anion gains them: 9 + 1 = 10.",
   "x": 1
  },
  {
   "q": "How many electrons does the ion Cl⁻ (Z = 17) have?",
   "options": [
    "19",
    "18",
    "17",
    "16"
   ],
   "answer": 1,
   "why": "A cation loses electrons, an anion gains them: 17 + 1 = 18.",
   "x": 1
  },
  {
   "q": "How many electrons does the ion S²⁻ (Z = 16) have?",
   "options": [
    "18",
    "14",
    "16",
    "19"
   ],
   "answer": 0,
   "why": "A cation loses electrons, an anion gains them: 16 + 2 = 18.",
   "x": 1
  },
  {
   "q": "How many electrons does the ion Ca²⁺ (Z = 20) have?",
   "options": [
    "19",
    "18",
    "20",
    "22"
   ],
   "answer": 1,
   "why": "A cation loses electrons, an anion gains them: 20 − 2 = 18.",
   "x": 1
  },
  {
   "q": "How many electrons does the ion K⁺ (Z = 19) have?",
   "options": [
    "19",
    "16",
    "20",
    "18"
   ],
   "answer": 3,
   "why": "A cation loses electrons, an anion gains them: 19 − 1 = 18.",
   "x": 1
  },
  {
   "q": "How many electrons does the ion Fe²⁺ (Z = 26) have?",
   "options": [
    "26",
    "24",
    "28",
    "25"
   ],
   "answer": 1,
   "why": "A cation loses electrons, an anion gains them: 26 − 2 = 24.",
   "x": 1
  },
  {
   "q": "How many electrons does the ion Fe³⁺ (Z = 26) have?",
   "options": [
    "26",
    "29",
    "24",
    "23"
   ],
   "answer": 3,
   "why": "A cation loses electrons, an anion gains them: 26 − 3 = 23.",
   "x": 1
  },
  {
   "q": "How many electrons does the ion N³⁻ (Z = 7) have?",
   "options": [
    "11",
    "4",
    "7",
    "10"
   ],
   "answer": 3,
   "why": "A cation loses electrons, an anion gains them: 7 + 3 = 10.",
   "x": 1
  },
  {
   "q": "How many moles are in 24 g of carbon (M ≈ 12.01 g/mol)?",
   "options": [
    "20 mol",
    "2 mol",
    "0.5 mol",
    "288 mol"
   ],
   "answer": 1,
   "why": "n = m / M = 24 / 12.01 = 2 mol.",
   "x": 1
  },
  {
   "q": "How many moles are in 5 g of oxygen (M ≈ 16 g/mol)?",
   "options": [
    "0.312 mol",
    "80 mol",
    "3.12 mol",
    "3.2 mol"
   ],
   "answer": 0,
   "why": "n = m / M = 5 / 16 = 0.312 mol.",
   "x": 1
  },
  {
   "q": "How many moles are in 40 g of sodium (M ≈ 22.99 g/mol)?",
   "options": [
    "1.74 mol",
    "0.575 mol",
    "17.4 mol",
    "920 mol"
   ],
   "answer": 0,
   "why": "n = m / M = 40 / 22.99 = 1.74 mol.",
   "x": 1
  },
  {
   "q": "How many moles are in 2 g of magnesium (M ≈ 24.31 g/mol)?",
   "options": [
    "0.0823 mol",
    "12.2 mol",
    "0.823 mol",
    "48.6 mol"
   ],
   "answer": 0,
   "why": "n = m / M = 2 / 24.31 = 0.0823 mol.",
   "x": 1
  },
  {
   "q": "How many moles are in 4 g of chlorine (M ≈ 35.45 g/mol)?",
   "options": [
    "1.13 mol",
    "142 mol",
    "0.113 mol",
    "8.86 mol"
   ],
   "answer": 2,
   "why": "n = m / M = 4 / 35.45 = 0.113 mol.",
   "x": 1
  },
  {
   "q": "How many moles are in 4 g of calcium (M ≈ 40.08 g/mol)?",
   "options": [
    "160 mol",
    "0.998 mol",
    "0.0998 mol",
    "10 mol"
   ],
   "answer": 2,
   "why": "n = m / M = 4 / 40.08 = 0.0998 mol.",
   "x": 1
  },
  {
   "q": "How many moles are in 24 g of iron (M ≈ 55.85 g/mol)?",
   "options": [
    "4.3 mol",
    "2.33 mol",
    "1.34e+03 mol",
    "0.43 mol"
   ],
   "answer": 3,
   "why": "n = m / M = 24 / 55.85 = 0.43 mol.",
   "x": 1
  },
  {
   "q": "How many moles are in 2 g of copper (M ≈ 63.55 g/mol)?",
   "options": [
    "0.0315 mol",
    "0.315 mol",
    "31.8 mol",
    "127 mol"
   ],
   "answer": 0,
   "why": "n = m / M = 2 / 63.55 = 0.0315 mol.",
   "x": 1
  },
  {
   "q": "The mass of one atom of hydrogen (M ≈ 1.008 g/mol) is about:",
   "options": [
    "1.008 g",
    "1.67×10^−24 g",
    "5.97×10^23 g",
    "6.07×10^23 g"
   ],
   "answer": 1,
   "why": "Mass of one atom = molar mass / Avogadro's number.",
   "x": 1
  },
  {
   "q": "The mass of one atom of carbon (M ≈ 12.01 g/mol) is about:",
   "options": [
    "5.01×10^22 g",
    "2×10^−23 g",
    "12.01 g",
    "7.23×10^24 g"
   ],
   "answer": 1,
   "why": "Mass of one atom = molar mass / Avogadro's number.",
   "x": 1
  },
  {
   "q": "The mass of one atom of oxygen (M ≈ 16 g/mol) is about:",
   "options": [
    "3.76×10^22 g",
    "9.63×10^24 g",
    "16 g",
    "2.66×10^−23 g"
   ],
   "answer": 3,
   "why": "Mass of one atom = molar mass / Avogadro's number.",
   "x": 1
  },
  {
   "q": "The mass of one atom of magnesium (M ≈ 24.31 g/mol) is about:",
   "options": [
    "1.46×10^25 g",
    "24.31 g",
    "4.04×10^−23 g",
    "2.48×10^22 g"
   ],
   "answer": 2,
   "why": "Mass of one atom = molar mass / Avogadro's number.",
   "x": 1
  },
  {
   "q": "The mass of one atom of iron (M ≈ 55.85 g/mol) is about:",
   "options": [
    "3.36×10^25 g",
    "1.08×10^22 g",
    "9.28×10^−23 g",
    "55.85 g"
   ],
   "answer": 2,
   "why": "Mass of one atom = molar mass / Avogadro's number.",
   "x": 1
  },
  {
   "q": "How many atoms are in 0.5 mol of an element?",
   "options": [
    "6.02×10^23",
    "8.31×10^−25",
    "5×10^22",
    "3.01×10^23"
   ],
   "answer": 3,
   "why": "N = n × Nₐ.",
   "x": 1
  },
  {
   "q": "How many atoms are in 2 mol of an element?",
   "options": [
    "6.02×10^23",
    "2×10^23",
    "3.32×10^−24",
    "1.2×10^24"
   ],
   "answer": 3,
   "why": "N = n × Nₐ.",
   "x": 1
  },
  {
   "q": "How many atoms are in 0.1 mol of an element?",
   "options": [
    "6.02×10^23",
    "1×10^22",
    "1.66×10^−25",
    "6.02×10^22"
   ],
   "answer": 3,
   "why": "N = n × Nₐ.",
   "x": 1
  },
  {
   "q": "How many atoms are in 3 mol of an element?",
   "options": [
    "6.02×10^23",
    "3×10^23",
    "1.81×10^24",
    "4.98×10^−24"
   ],
   "answer": 2,
   "why": "N = n × Nₐ.",
   "x": 1
  },
  {
   "q": "Which particle has a negative charge?",
   "options": [
    "The nucleus",
    "The electron",
    "The proton",
    "The neutron"
   ],
   "answer": 1,
   "why": "q = −1.602 × 10⁻¹⁹ C.",
   "x": 1
  },
  {
   "q": "The electron mass is about:",
   "options": [
    "1.675 × 10⁻²⁷ kg",
    "9.109 × 10⁻³¹ kg",
    "1.602 × 10⁻¹⁹ kg",
    "1.673 × 10⁻²⁷ kg"
   ],
   "answer": 1,
   "why": "The proton and neutron are about 1836 and 1839 times heavier.",
   "x": 1
  },
  {
   "q": "Nucleons are:",
   "options": [
    "Only protons",
    "Electrons and neutrons",
    "Protons and electrons",
    "Protons and neutrons"
   ],
   "answer": 3,
   "notes": [
    "Wrong: Neutrons are nucleons too.",
    "Wrong: Electrons are outside the nucleus.",
    "Wrong: Electrons are not in the nucleus.",
    "Correct: Both particles of the nucleus."
   ],
   "why": "Nucleons are the particles of the nucleus: protons and neutrons. Electrons sit outside it.",
   "x": 1
  },
  {
   "q": "The element is identified by:",
   "options": [
    "Its atomic number Z",
    "Its molar mass",
    "Its number of neutrons",
    "Its mass number A"
   ],
   "answer": 0,
   "notes": [
    "Correct: The atomic number Z, the number of protons, defines the element.",
    "Wrong: Molar mass varies with the isotopes.",
    "Wrong: Isotopes of one element have different numbers of neutrons.",
    "Wrong: Isotopes share Z but differ in A."
   ],
   "why": "The atomic number Z, the number of protons, defines the element.",
   "x": 1
  },
  {
   "q": "In a neutral atom, the number of electrons equals:",
   "options": [
    "The number of protons",
    "A − Z",
    "The mass number",
    "The number of neutrons"
   ],
   "answer": 0,
   "notes": [
    "Correct: Equal numbers of electrons and protons.",
    "Wrong: A − Z is the number of neutrons.",
    "Wrong: The mass number counts protons and neutrons.",
    "Wrong: Neutrons carry no charge, so they do not set the electron count."
   ],
   "why": "A neutral atom has as many electrons as protons, so their charges cancel.",
   "x": 1
  },
  {
   "q": "The size of an atom is set by:",
   "options": [
    "Its nucleus",
    "Its mass number",
    "Its electron distribution",
    "Its neutrons"
   ],
   "answer": 2,
   "why": "Nuclei are tiny but hold almost all the mass.",
   "x": 1
  },
  {
   "q": "The mass defect of a nucleus corresponds to:",
   "options": [
    "Isotopic abundance",
    "The energy released when it forms from its nucleons",
    "Missing protons",
    "Extra electrons"
   ],
   "answer": 1,
   "why": "ΔE = Δm·c².",
   "x": 1
  },
  {
   "q": "The neutron mass is about:",
   "options": [
    "9.109 × 10⁻³¹ kg",
    "1.675 × 10⁻²⁷ kg (1839 mₑ)",
    "1.602 × 10⁻¹⁹ kg",
    "1 g"
   ],
   "answer": 1,
   "notes": [
    "Wrong: 9.109 × 10⁻³¹ kg is the electron.",
    "Correct: The neutron weighs about 1.675 × 10⁻²⁷ kg, roughly 1839 times the electron.",
    "Wrong: 1.602 × 10⁻¹⁹ is the charge of the electron in coulombs, not a mass.",
    "Wrong: 1 g is about the mass of a mole of nucleons."
   ],
   "why": "The neutron weighs about 1.675 × 10⁻²⁷ kg, roughly 1839 times the electron.",
   "x": 1
  },
  {
   "q": "Matter exists in how many usual phases?",
   "options": [
    "Two",
    "One",
    "Four",
    "Three: solid, liquid, gas"
   ],
   "answer": 3,
   "why": "Water can be in all three at once.",
   "x": 1
  },
  {
   "q": "Chemical bonding arises from:",
   "options": [
    "Nuclear forces only",
    "Electrical forces between electrons and nuclei and sharing of electrons",
    "Gravity",
    "Magnetism only"
   ],
   "answer": 1,
   "notes": [
    "Wrong: Nuclear forces act inside the nucleus.",
    "Correct: Electrical attraction and sharing of electrons hold atoms together.",
    "Wrong: Gravity is far too weak between atoms.",
    "Wrong: Magnetism alone does not form bonds."
   ],
   "why": "Bonds come from electrical forces between electrons and nuclei, including the sharing of electrons.",
   "x": 1
  },
  {
   "q": "The atomic mass of an element is the mass of:",
   "options": [
    "One atom",
    "One mole of its atoms",
    "One gram",
    "One proton"
   ],
   "answer": 1,
   "why": "A gram-atom.",
   "x": 1
  },
  {
   "q": "The reference for the atomic mass scale is:",
   "options": [
    "Carbon-12",
    "Hydrogen-1",
    "Iron-56",
    "Oxygen-16"
   ],
   "answer": 0,
   "notes": [
    "Correct: The scale is based on carbon-12.",
    "Wrong: Hydrogen-1 was used historically, not today.",
    "Wrong: Iron-56 is not the reference.",
    "Wrong: Oxygen-16 was an older chemists' reference."
   ],
   "why": "The atomic mass unit is defined as 1/12 of the mass of a carbon-12 atom.",
   "x": 1
  },
  {
   "q": "Isotopes of an element differ in:",
   "options": [
    "Their atomic number",
    "Their number of protons",
    "Their number of neutrons",
    "Their chemical properties"
   ],
   "answer": 2,
   "notes": [
    "Wrong: Same atomic number: same element.",
    "Wrong: The number of protons is Z, which is shared.",
    "Correct: Isotopes have the same Z but different numbers of neutrons, so different mass numbers.",
    "Wrong: Chemistry depends on the electrons, so isotopes react alike."
   ],
   "why": "Isotopes have the same Z but different numbers of neutrons, so different mass numbers.",
   "x": 1
  },
  {
   "q": "1 u expressed in grams is about:",
   "options": [
    "1 g",
    "6.02 × 10²³ g",
    "12 g",
    "1.66 × 10⁻²⁴ g"
   ],
   "answer": 3,
   "why": "1/12 of the mass of a ¹²C atom.",
   "x": 1
  },
  {
   "q": "How many neutrons are in ⁶Li (Z = 3)?",
   "options": [
    "9",
    "3",
    "6",
    "5"
   ],
   "answer": 1,
   "why": "N = A − Z = 3.",
   "x": 1
  },
  {
   "q": "How many neutrons are in ²⁰Ne (Z = 10)?",
   "options": [
    "12",
    "20",
    "30",
    "10"
   ],
   "answer": 3,
   "why": "N = A − Z = 10.",
   "x": 1
  },
  {
   "q": "How many neutrons are in ²²Ne (Z = 10)?",
   "options": [
    "12",
    "32",
    "22",
    "10"
   ],
   "answer": 0,
   "why": "N = A − Z = 12.",
   "x": 1
  },
  {
   "q": "How many neutrons are in ²⁶Mg (Z = 12)?",
   "options": [
    "14",
    "12",
    "26",
    "38"
   ],
   "answer": 0,
   "why": "N = A − Z = 14.",
   "x": 1
  },
  {
   "q": "How many neutrons are in ²⁸Si (Z = 14)?",
   "options": [
    "14",
    "42",
    "28",
    "16"
   ],
   "answer": 0,
   "why": "N = A − Z = 14.",
   "x": 1
  },
  {
   "q": "How many neutrons are in ⁴⁰Ar (Z = 18)?",
   "options": [
    "40",
    "22",
    "58",
    "18"
   ],
   "answer": 1,
   "why": "N = A − Z = 22.",
   "x": 1
  },
  {
   "q": "How many neutrons are in ⁴⁴Ca (Z = 20)?",
   "options": [
    "64",
    "44",
    "20",
    "24"
   ],
   "answer": 3,
   "why": "N = A − Z = 24.",
   "x": 1
  },
  {
   "q": "How many neutrons are in ⁵²Cr (Z = 24)?",
   "options": [
    "52",
    "24",
    "76",
    "28"
   ],
   "answer": 3,
   "why": "N = A − Z = 28.",
   "x": 1
  },
  {
   "q": "How many neutrons are in ⁵⁹Co (Z = 27)?",
   "options": [
    "86",
    "59",
    "32",
    "27"
   ],
   "answer": 2,
   "why": "N = A − Z = 32.",
   "x": 1
  },
  {
   "q": "How many neutrons are in ⁵⁸Ni (Z = 28)?",
   "options": [
    "30",
    "58",
    "28",
    "86"
   ],
   "answer": 0,
   "why": "N = A − Z = 30.",
   "x": 1
  },
  {
   "q": "How many neutrons are in ⁸⁴Kr (Z = 36)?",
   "options": [
    "48",
    "84",
    "120",
    "36"
   ],
   "answer": 0,
   "why": "N = A − Z = 48.",
   "x": 1
  },
  {
   "q": "How many neutrons are in ³²P (Z = 15)?",
   "options": [
    "17",
    "32",
    "15",
    "47"
   ],
   "answer": 0,
   "why": "N = A − Z = 17.",
   "x": 1
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Three states (phases) of matter?",
   "back": "Solid, liquid, gas; one substance (e.g. water) can exist in all three depending on temperature and pressure."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Charge and mass of the electron?",
   "back": "−1.602×10⁻¹⁹ C; 9.109×10⁻³¹ kg."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Proton vs neutron?",
   "back": "Proton: +1.602×10⁻¹⁹ C, 1.673×10⁻²⁷ kg (1836 mₑ). Neutron: 0 C, 1.675×10⁻²⁷ kg (1839 mₑ)."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Z, A and N?",
   "back": "Z: protons (atomic number). A: nucleons (mass number). N = A − Z: neutrons."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "What are isotopes?",
   "back": "Atoms of the same element (same Z) with different mass numbers (different neutron counts)."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Define the atomic mass unit.",
   "back": "1 u = 1/12 of the mass of a ¹²C atom = 1/Nₐ g ≈ 1.66×10⁻²⁴ g."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Atomic (molar) mass?",
   "back": "Mass of one mole (Nₐ ≈ 6.02×10²³) of atoms, in g/mol; one atom = M / Nₐ."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Mass defect and binding energy?",
   "back": "Real nucleus mass < sum of nucleons; Δm converts to binding energy ΔE = Δm·c²."
  },
  {
   "id": "img-e",
   "type": "image",
   "target": "e",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Electron. Stable, negatively charged; sets the size of the atom through its distribution."
  },
  {
   "id": "img-p",
   "type": "image",
   "target": "p",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Proton. Positively charged nucleon, 1.673×10⁻²⁷ kg ≈ 1.0073 u."
  },
  {
   "id": "img-n",
   "type": "image",
   "target": "n",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Neutron. Neutral nucleon, 1.675×10⁻²⁷ kg ≈ 1.0087 u."
  },
  {
   "id": "img-z",
   "type": "image",
   "target": "z",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Atomic number Z. Number of protons (= electrons in the neutral atom); defines the element."
  },
  {
   "id": "img-a",
   "type": "image",
   "target": "a",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Mass number A. Number of nucleons: protons + neutrons; N = A − Z neutrons."
  },
  {
   "id": "img-def",
   "type": "image",
   "target": "def",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Mass defect. The real nucleus is lighter than its separate nucleons; the missing mass is the binding energy."
  }
 ],
 "deeper": [
  {
   "title": "Why the nucleus is lighter than its parts",
   "html": "<p>When protons and neutrons bind, energy is released, and by E = mc² that energy carries away mass. To pull the nucleus apart you must put the same energy back, which is why it is called the binding energy. The effect is tiny for each nucleus but enormous per mole, and it powers nuclear reactions.</p><p class='src'>Source: the lecture's atomic mass defect slides.</p>"
  },
  {
   "title": "Why carbon-12 anchors the mass scale",
   "html": "<p>Defining the atomic mass unit as one twelfth of a carbon-12 atom makes the mass of one mole of carbon-12 exactly 12 g, so atomic masses in u and molar masses in g/mol are the same numbers. That is why you can read an element's molar mass straight off the periodic table.</p><p class='src'>Source: the lecture's atomic mass slides.</p>"
  }
 ],
 "resources": [
  {
   "title": "Atomic structure (Khan Academy)",
   "url": "https://www.khanacademy.org/science/chemistry/atomic-structure-and-properties",
   "kind": "Website",
   "why": "Particles, isotopes and atomic mass.",
   "note": ""
  },
  {
   "title": "CODATA fundamental constants (NIST)",
   "url": "https://physics.nist.gov/cuu/Constants/",
   "kind": "Website",
   "why": "Current values of the electron charge, masses and Avogadro's number.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Atomic structure (Khan Academy)",
   "url": "https://www.khanacademy.org/science/chemistry/atomic-structure-and-properties"
  },
  {
   "name": "CODATA fundamental constants (NIST)",
   "url": "https://physics.nist.gov/cuu/Constants/"
  }
 ],
 "verified": "22 Sep 2026"
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["chem1-bohr"] = {
 "id": "chem1-bohr",
 "subject": "chem1",
 "group": "General chemistry",
 "title": "Models of the atom: Rutherford, quantum theory and Bohr",
 "sourceFile": "Lecture 2 - General Chemistry (2025-2026) (General Chemistry, Prof. Tarik Ouchbani)",
 "sourceUrl": "https://drive.google.com/file/d/1-ZtpTPUeErS-ePaVOUkrPInYJHck9NEP/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "The big picture",
   "html": "<p>Chapter II builds the model of the atom step by step: Rutherford's nuclear model, the hydrogen emission spectrum that it could not explain, Planck-Einstein quantum theory, and Bohr's quantised model applied to hydrogen and hydrogen-like ions. (Quantum mechanics, quantum numbers, orbitals, electron configuration and periodic trends follow in the next lectures.)</p>"
  },
  {
   "id": "s1",
   "title": "Rutherford's model and its failure",
   "html": "<p><strong>Rutherford</strong>: the positive charge and almost all the mass are concentrated in a tiny <strong>nucleus</strong>; negative electrons <strong>orbit</strong> it at high speed in circular paths, held by <strong>electrostatic attraction</strong>, balanced by the centrifugal effect. Total energy = kinetic energy (½mv²) + potential energy. <strong>Hydrogen emission spectrum</strong>: an electric discharge through low-pressure hydrogen emits light which a prism splits into <strong>discrete lines</strong>; four visible lines form the <strong>Balmer series</strong>. <strong>Failure</strong>: by classical physics an orbiting (accelerating) electron should radiate energy continuously and spiral into the nucleus, giving a <strong>continuous</strong> spectrum; but hydrogen's spectrum is <strong>discontinuous</strong> and atoms are stable.</p>"
  },
  {
   "id": "s2",
   "title": "Quantum theory",
   "html": "<p><strong>Planck and Einstein</strong>: energy is exchanged between radiation and matter only in finite packets, <strong>quanta</strong>: <strong>ΔE = hν</strong> (h = Planck's constant ≈ 6.626 × 10⁻³⁴ J·s; ν = frequency). <strong>Absorption</strong> (excitation): Ef = Ei + hν (ΔE > 0). <strong>Emission</strong>: Ef = Ei − hν (ΔE < 0).</p>"
  },
  {
   "id": "s3",
   "title": "Bohr's model (1913)",
   "html": "<p>The first application of quantum theory to the atom, with three postulates. (1) <strong>Mechanical</strong>: the electron moves only on <strong>stationary circular orbits</strong> of fixed radius and <strong>quantised energy</strong>. (2) <strong>Optical</strong>: jumping between orbits absorbs or emits exactly <strong>|ΔE| = |En′ − En| = hν</strong>; <strong>n = 1</strong> is the <strong>ground state</strong> (minimum energy); absorbing a photon gives an <strong>excited</strong> atom; falling back emits a photon. (3) <strong>Angular momentum</strong> is quantised: <strong>mvr = n·h/2π</strong>, where n is the <strong>principal quantum number</strong>.</p><p><strong>Hydrogen</strong>: energy levels <strong>Eₙ = −13.6/n² eV</strong> (ground state −13.6 eV; ionisation at n = ∞, E = 0) and radii rₙ = 0.53 n² Å. Line series follow the <strong>Ritz formula</strong> 1/λ = R<sub>H</sub> (1/n₁² − 1/n₂²) (R<sub>H</sub> = Rydberg constant): <strong>Lyman</strong> (to n = 1, UV), <strong>Balmer</strong> (to n = 2, visible), then Paschen, Brackett, Pfund (infrared). <strong>Hydrogen-like ions</strong> (one electron, Z > 1: He⁺, Li²⁺, Be³⁺, B⁴⁺): Eₙ = −13.6 Z²/n² eV and <strong>R = Z² R<sub>H</sub></strong>.</p>"
  }
 ],
 "exam": [
  "Rutherford: tiny dense positive nucleus; electrons orbit it.",
  "Hydrogen spectrum is discontinuous (lines); Balmer = 4 visible lines.",
  "Classical physics: orbiting electron should spiral in → Rutherford model fails.",
  "Quantum theory: ΔE = hν (Planck, Einstein).",
  "Bohr 1913: stationary orbits, quantised energy.",
  "Transitions: |ΔE| = hν; n = 1 ground state.",
  "Angular momentum mvr = n·h/2π; n = principal quantum number.",
  "H: Eₙ = −13.6/n² eV; ionisation 13.6 eV.",
  "Ritz: 1/λ = R_H (1/n₁² − 1/n₂²); Lyman (n₁ = 1), Balmer (n₁ = 2).",
  "Hydrogen-like ions: R = Z² R_H."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Bohr energy levels of hydrogen",
   "caption": "Transitions produce the spectral series. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"380\" y1=\"85\" x2=\"380\" y2=\"140\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"380\" y1=\"190\" x2=\"380\" y2=\"210\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"380\" y1=\"260\" x2=\"380\" y2=\"300\"/>",
   "parts": {
    "n1": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"280\" y=\"300\" width=\"200\" height=\"55\" rx=\"10\"/>",
     "label": [
      "n = 1: ground state",
      "E₁ = −13.6 eV"
     ],
     "lx": 380.0,
     "ly": 325.5
    },
    "n2": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"280\" y=\"210\" width=\"200\" height=\"50\" rx=\"10\"/>",
     "label": [
      "n = 2: −3.4 eV"
     ],
     "lx": 380.0,
     "ly": 241.0
    },
    "n3": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"280\" y=\"140\" width=\"200\" height=\"50\" rx=\"10\"/>",
     "label": [
      "n = 3: −1.51 eV"
     ],
     "lx": 380.0,
     "ly": 171.0
    },
    "ninf": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"280\" y=\"30\" width=\"200\" height=\"55\" rx=\"10\"/>",
     "label": [
      "n = ∞: 0 eV",
      "(ionisation)"
     ],
     "lx": 380.0,
     "ly": 55.5
    },
    "lyman": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"40\" y=\"230\" width=\"180\" height=\"55\" rx=\"10\"/>",
     "label": [
      "Lyman: → n = 1",
      "(ultraviolet)"
     ],
     "lx": 130.0,
     "ly": 255.5
    },
    "balmer": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"540\" y=\"150\" width=\"180\" height=\"55\" rx=\"10\"/>",
     "label": [
      "Balmer: → n = 2",
      "(visible, 4 lines)"
     ],
     "lx": 630.0,
     "ly": 175.5
    }
   },
   "arrows": {
    "n1": [
     {
      "t": [
       280.0,
       308.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "n2": [
     {
      "t": [
       280.0,
       218.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "n3": [
     {
      "t": [
       280.0,
       148.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "ninf": [
     {
      "t": [
       280.0,
       38.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "lyman": [
     {
      "t": [
       40.0,
       238.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "balmer": [
     {
      "t": [
       540.0,
       158.0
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
   "q": "In Rutherford's model, most of the atom's mass is:",
   "options": [
    "In the electrons",
    "Evenly spread",
    "In the orbits",
    "In a tiny positive nucleus"
   ],
   "answer": 3,
   "why": "Electrons orbit around it.",
   "slides": [
    {
     "src": "files/slides/chem1-bohr/06.jpg",
     "lec": "Models of the atom: Rutherford,",
     "n": 6
    }
   ]
  },
  {
   "q": "What holds electrons around the nucleus in Rutherford's model?",
   "options": [
    "Gravity",
    "Magnetism",
    "Electrostatic attraction",
    "Nuclear force"
   ],
   "answer": 2,
   "why": "Balanced by the centrifugal effect.",
   "slides": [
    {
     "src": "files/slides/chem1-bohr/06.jpg",
     "lec": "Models of the atom: Rutherford,",
     "n": 6
    },
    {
     "src": "files/slides/chem1-bohr/07.jpg",
     "lec": "Models of the atom: Rutherford,",
     "n": 7
    }
   ]
  },
  {
   "q": "The hydrogen emission spectrum is:",
   "options": [
    "Made of discrete lines",
    "Continuous",
    "Absent",
    "Only infrared"
   ],
   "answer": 0,
   "why": "Evidence of quantised energy.",
   "slides": [
    {
     "src": "files/slides/chem1-bohr/09.jpg",
     "lec": "Models of the atom: Rutherford,",
     "n": 9
    },
    {
     "src": "files/slides/chem1-bohr/11.jpg",
     "lec": "Models of the atom: Rutherford,",
     "n": 11
    }
   ]
  },
  {
   "q": "The four visible lines of hydrogen form the:",
   "options": [
    "Paschen series",
    "Pfund series",
    "Balmer series",
    "Lyman series"
   ],
   "answer": 2,
   "why": "Ending on n = 2.",
   "slides": [
    {
     "src": "files/slides/chem1-bohr/09.jpg",
     "lec": "Models of the atom: Rutherford,",
     "n": 9
    }
   ]
  },
  {
   "q": "Why did Rutherford's model fail?",
   "options": [
    "Electrons would spiral in",
    "It had no nucleus",
    "It predicted discrete lines",
    "It ignored protons"
   ],
   "answer": 0,
   "why": "And give a continuous spectrum.",
   "slides": [
    {
     "src": "files/slides/chem1-bohr/10.jpg",
     "lec": "Models of the atom: Rutherford,",
     "n": 10
    }
   ]
  },
  {
   "q": "The energy of a quantum is:",
   "options": [
    "ΔE = qV",
    "ΔE = hν",
    "ΔE = ½mv²",
    "ΔE = mc²"
   ],
   "answer": 1,
   "why": "Planck-Einstein.",
   "slides": [
    {
     "src": "files/slides/chem1-bohr/11.jpg",
     "lec": "Models of the atom: Rutherford,",
     "n": 11
    }
   ]
  },
  {
   "q": "When an atom absorbs a photon of frequency ν:",
   "options": [
    "Ef = Ei",
    "Ef = Ei − hν",
    "Ef = Ei + hν",
    "E = 0"
   ],
   "answer": 2,
   "why": "It becomes excited.",
   "slides": [
    {
     "src": "files/slides/chem1-bohr/13.jpg",
     "lec": "Models of the atom: Rutherford,",
     "n": 13
    }
   ]
  },
  {
   "q": "Bohr's first postulate states that electrons move on:",
   "options": [
    "The nucleus",
    "Elliptical orbits only",
    "Random paths",
    "Quantised stationary orbits"
   ],
   "answer": 3,
   "why": "Mechanical postulate.",
   "slides": [
    {
     "src": "files/slides/chem1-bohr/13.jpg",
     "lec": "Models of the atom: Rutherford,",
     "n": 13
    }
   ]
  },
  {
   "q": "The ground state of hydrogen corresponds to:",
   "options": [
    "n = ∞",
    "n = 1",
    "n = 0",
    "n = 2"
   ],
   "answer": 1,
   "why": "Minimum energy."
  },
  {
   "q": "Bohr's quantisation condition for angular momentum is:",
   "options": [
    "mvr = n·h/2π",
    "E = n·h",
    "r = n·h",
    "mvr = h·ν"
   ],
   "answer": 0,
   "why": "n is the principal quantum number.",
   "slides": [
    {
     "src": "files/slides/chem1-bohr/14.jpg",
     "lec": "Models of the atom: Rutherford,",
     "n": 14
    }
   ]
  },
  {
   "q": "The energy of hydrogen's level n is:",
   "options": [
    "−13.6/n² eV",
    "−13.6·n² eV",
    "+13.6/n eV",
    "−13.6·n eV"
   ],
   "answer": 0,
   "why": "Ground state −13.6 eV.",
   "slides": [
    {
     "src": "files/slides/chem1-bohr/13.jpg",
     "lec": "Models of the atom: Rutherford,",
     "n": 13
    }
   ]
  },
  {
   "q": "The ionisation energy of hydrogen is:",
   "options": [
    "3.4 eV",
    "1.51 eV",
    "0 eV",
    "13.6 eV"
   ],
   "answer": 3,
   "why": "From n = 1 to n = ∞."
  },
  {
   "q": "The Lyman series corresponds to transitions ending on:",
   "options": [
    "n = ∞",
    "n = 2",
    "n = 3",
    "n = 1"
   ],
   "answer": 3,
   "why": "In the ultraviolet."
  },
  {
   "q": "For hydrogen-like ions, the Rydberg constant becomes:",
   "options": [
    "Z² R_H",
    "Z R_H",
    "R_H / Z",
    "R_H"
   ],
   "answer": 0,
   "why": "Energies scale with Z²."
  },
  {
   "q": "Which is a hydrogen-like ion?",
   "options": [
    "He",
    "He⁺",
    "H⁺",
    "Li"
   ],
   "answer": 1,
   "why": "One electron, Z = 2."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "n1",
   "options": [
    "Higher levels",
    "Ionisation limit",
    "First excited state",
    "Ground state"
   ],
   "answer": 3,
   "why": "The arrow points to: Ground state. n = 1, lowest energy (−13.6 eV for hydrogen); the most stable state."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "n2",
   "options": [
    "Ionisation limit",
    "Lyman series",
    "First excited state",
    "Ground state"
   ],
   "answer": 2,
   "why": "The arrow points to: First excited state. n = 2; Eₙ = −13.6/n² eV."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "n3",
   "options": [
    "Ionisation limit",
    "Higher levels",
    "Lyman series",
    "First excited state"
   ],
   "answer": 1,
   "why": "The arrow points to: Higher levels. Levels crowd together as n increases."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "ninf",
   "options": [
    "Lyman series",
    "Ionisation limit",
    "Higher levels",
    "First excited state"
   ],
   "answer": 1,
   "why": "The arrow points to: Ionisation limit. At n = ∞ the electron is free (E = 0); ionisation energy of H = 13.6 eV."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "lyman",
   "options": [
    "Lyman series",
    "Ionisation limit",
    "Higher levels",
    "Balmer series"
   ],
   "answer": 0,
   "why": "The arrow points to: Lyman series. Emission lines ending on n = 1, in the ultraviolet."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "balmer",
   "options": [
    "Ionisation limit",
    "Higher levels",
    "Balmer series",
    "Ground state"
   ],
   "answer": 2,
   "why": "The arrow points to: Balmer series. Lines ending on n = 2; the four visible lines seen in the discharge tube."
  },
  {
   "q": "The energy of hydrogen's level n = 1 is:",
   "options": [
    "−12.6 eV",
    "−13.6 eV",
    "13.6 eV",
    "0 eV"
   ],
   "answer": 1,
   "why": "Eₙ = −13.6 / n² eV.",
   "x": 1
  },
  {
   "q": "The energy of hydrogen's level n = 2 is:",
   "options": [
    "−6.8 eV",
    "−54.4 eV",
    "3.4 eV",
    "−3.4 eV"
   ],
   "answer": 3,
   "why": "Eₙ = −13.6 / n² eV.",
   "x": 1
  },
  {
   "q": "The energy of hydrogen's level n = 3 is:",
   "options": [
    "1.51 eV",
    "−1.51 eV",
    "−122 eV",
    "−4.53 eV"
   ],
   "answer": 1,
   "why": "Eₙ = −13.6 / n² eV.",
   "x": 1
  },
  {
   "q": "The energy of hydrogen's level n = 4 is:",
   "options": [
    "0.85 eV",
    "−218 eV",
    "−3.4 eV",
    "−0.85 eV"
   ],
   "answer": 3,
   "why": "Eₙ = −13.6 / n² eV.",
   "x": 1
  },
  {
   "q": "The energy of hydrogen's level n = 5 is:",
   "options": [
    "−340 eV",
    "−2.72 eV",
    "−0.544 eV",
    "0.544 eV"
   ],
   "answer": 2,
   "why": "Eₙ = −13.6 / n² eV.",
   "x": 1
  },
  {
   "q": "The energy of hydrogen's level n = 6 is:",
   "options": [
    "−2.27 eV",
    "−490 eV",
    "−0.378 eV",
    "0.378 eV"
   ],
   "answer": 2,
   "why": "Eₙ = −13.6 / n² eV.",
   "x": 1
  },
  {
   "q": "In hydrogen, an electron falls from n = 2 to n = 1. The energy of the emitted photon is:",
   "options": [
    "3.4 eV",
    "17 eV",
    "10.2 eV",
    "6.8 eV"
   ],
   "answer": 2,
   "why": "ΔE = 13.6 (1/1² − 1/2²) = 10.2 eV.",
   "x": 1
  },
  {
   "q": "In hydrogen, an electron falls from n = 3 to n = 1. The energy of the emitted photon is:",
   "options": [
    "1.51 eV",
    "12.1 eV",
    "9.07 eV",
    "15.1 eV"
   ],
   "answer": 1,
   "why": "ΔE = 13.6 (1/1² − 1/3²) = 12.1 eV.",
   "x": 1
  },
  {
   "q": "In hydrogen, an electron falls from n = 4 to n = 1. The energy of the emitted photon is:",
   "options": [
    "10.2 eV",
    "14.4 eV",
    "0.85 eV",
    "12.8 eV"
   ],
   "answer": 3,
   "why": "ΔE = 13.6 (1/1² − 1/4²) = 12.8 eV.",
   "x": 1
  },
  {
   "q": "In hydrogen, an electron falls from n = 3 to n = 2. The energy of the emitted photon is:",
   "options": [
    "4.91 eV",
    "1.51 eV",
    "2.27 eV",
    "1.89 eV"
   ],
   "answer": 3,
   "why": "ΔE = 13.6 (1/2² − 1/3²) = 1.89 eV.",
   "x": 1
  },
  {
   "q": "In hydrogen, an electron falls from n = 4 to n = 2. The energy of the emitted photon is:",
   "options": [
    "0.85 eV",
    "3.4 eV",
    "4.25 eV",
    "2.55 eV"
   ],
   "answer": 3,
   "why": "ΔE = 13.6 (1/2² − 1/4²) = 2.55 eV.",
   "x": 1
  },
  {
   "q": "In hydrogen, an electron falls from n = 5 to n = 2. The energy of the emitted photon is:",
   "options": [
    "3.94 eV",
    "4.08 eV",
    "0.544 eV",
    "2.86 eV"
   ],
   "answer": 3,
   "why": "ΔE = 13.6 (1/2² − 1/5²) = 2.86 eV.",
   "x": 1
  },
  {
   "q": "In hydrogen, an electron falls from n = 6 to n = 2. The energy of the emitted photon is:",
   "options": [
    "0.378 eV",
    "4.53 eV",
    "3.78 eV",
    "3.02 eV"
   ],
   "answer": 3,
   "why": "ΔE = 13.6 (1/2² − 1/6²) = 3.02 eV.",
   "x": 1
  },
  {
   "q": "In hydrogen, an electron falls from n = 4 to n = 3. The energy of the emitted photon is:",
   "options": [
    "0.85 eV",
    "0.661 eV",
    "1.13 eV",
    "2.36 eV"
   ],
   "answer": 1,
   "why": "ΔE = 13.6 (1/3² − 1/4²) = 0.661 eV.",
   "x": 1
  },
  {
   "q": "In hydrogen, an electron falls from n = 5 to n = 3. The energy of the emitted photon is:",
   "options": [
    "1.81 eV",
    "0.967 eV",
    "2.06 eV",
    "0.544 eV"
   ],
   "answer": 1,
   "why": "ΔE = 13.6 (1/3² − 1/5²) = 0.967 eV.",
   "x": 1
  },
  {
   "q": "In hydrogen, an electron falls from n = 5 to n = 4. The energy of the emitted photon is:",
   "options": [
    "0.544 eV",
    "1.39 eV",
    "0.68 eV",
    "0.306 eV"
   ],
   "answer": 3,
   "why": "ΔE = 13.6 (1/4² − 1/5²) = 0.306 eV.",
   "x": 1
  },
  {
   "q": "In hydrogen, an electron falls from n = 6 to n = 1. The energy of the emitted photon is:",
   "options": [
    "11.3 eV",
    "0.378 eV",
    "14 eV",
    "13.2 eV"
   ],
   "answer": 3,
   "why": "ΔE = 13.6 (1/1² − 1/6²) = 13.2 eV.",
   "x": 1
  },
  {
   "q": "In hydrogen, an electron falls from n = 6 to n = 3. The energy of the emitted photon is:",
   "options": [
    "2.27 eV",
    "1.13 eV",
    "1.89 eV",
    "0.378 eV"
   ],
   "answer": 1,
   "why": "ΔE = 13.6 (1/3² − 1/6²) = 1.13 eV.",
   "x": 1
  },
  {
   "q": "The hydrogen transition n = 2 → n = 1 belongs to the:",
   "options": [
    "Lyman series",
    "Brackett series",
    "Balmer series",
    "Paschen series"
   ],
   "answer": 0,
   "why": "The series is named after the lower level (n = 1).",
   "x": 1
  },
  {
   "q": "The hydrogen transition n = 5 → n = 1 belongs to the:",
   "options": [
    "Paschen series",
    "Balmer series",
    "Lyman series",
    "Brackett series"
   ],
   "answer": 2,
   "why": "The series is named after the lower level (n = 1).",
   "x": 1
  },
  {
   "q": "The hydrogen transition n = 3 → n = 2 belongs to the:",
   "options": [
    "Brackett series",
    "Balmer series",
    "Paschen series",
    "Lyman series"
   ],
   "answer": 1,
   "why": "The series is named after the lower level (n = 2).",
   "x": 1
  },
  {
   "q": "The hydrogen transition n = 6 → n = 2 belongs to the:",
   "options": [
    "Brackett series",
    "Balmer series",
    "Paschen series",
    "Lyman series"
   ],
   "answer": 1,
   "why": "The series is named after the lower level (n = 2).",
   "x": 1
  },
  {
   "q": "The hydrogen transition n = 4 → n = 3 belongs to the:",
   "options": [
    "Balmer series",
    "Brackett series",
    "Lyman series",
    "Paschen series"
   ],
   "answer": 3,
   "why": "The series is named after the lower level (n = 3).",
   "x": 1
  },
  {
   "q": "The hydrogen transition n = 7 → n = 3 belongs to the:",
   "options": [
    "Paschen series",
    "Brackett series",
    "Balmer series",
    "Lyman series"
   ],
   "answer": 0,
   "why": "The series is named after the lower level (n = 3).",
   "x": 1
  },
  {
   "q": "The hydrogen transition n = 5 → n = 4 belongs to the:",
   "options": [
    "Brackett series",
    "Lyman series",
    "Paschen series",
    "Balmer series"
   ],
   "answer": 0,
   "why": "The series is named after the lower level (n = 4).",
   "x": 1
  },
  {
   "q": "The hydrogen transition n = 6 → n = 5 belongs to the:",
   "options": [
    "Pfund series",
    "Balmer series",
    "Lyman series",
    "Paschen series"
   ],
   "answer": 0,
   "why": "The series is named after the lower level (n = 5).",
   "x": 1
  },
  {
   "q": "The hydrogen transition n = 4 → n = 2 belongs to the:",
   "options": [
    "Brackett series",
    "Paschen series",
    "Balmer series",
    "Lyman series"
   ],
   "answer": 2,
   "why": "The series is named after the lower level (n = 2).",
   "x": 1
  },
  {
   "q": "The hydrogen transition n = 3 → n = 1 belongs to the:",
   "options": [
    "Brackett series",
    "Paschen series",
    "Balmer series",
    "Lyman series"
   ],
   "answer": 3,
   "why": "The series is named after the lower level (n = 1).",
   "x": 1
  },
  {
   "q": "The energy of the level n = 1 of the hydrogen-like ion He⁺ (Z = 2) is:",
   "options": [
    "54.4 eV",
    "−27.2 eV",
    "−54.4 eV",
    "−13.6 eV"
   ],
   "answer": 2,
   "why": "Eₙ = −13.6 Z² / n² eV.",
   "x": 1
  },
  {
   "q": "The energy of the level n = 2 of the hydrogen-like ion He⁺ (Z = 2) is:",
   "options": [
    "−13.6 eV",
    "13.6 eV",
    "−6.8 eV",
    "−3.4 eV"
   ],
   "answer": 0,
   "why": "Eₙ = −13.6 Z² / n² eV.",
   "x": 1
  },
  {
   "q": "The ionisation energy of He⁺ from its ground state is:",
   "options": [
    "13.6 eV",
    "54.4 eV",
    "3.4 eV",
    "27.2 eV"
   ],
   "answer": 1,
   "why": "Eᵢ = 13.6 Z² eV.",
   "x": 1
  },
  {
   "q": "The energy of the level n = 1 of the hydrogen-like ion Li²⁺ (Z = 3) is:",
   "options": [
    "122 eV",
    "−13.6 eV",
    "−40.8 eV",
    "−122 eV"
   ],
   "answer": 3,
   "why": "Eₙ = −13.6 Z² / n² eV.",
   "x": 1
  },
  {
   "q": "The energy of the level n = 2 of the hydrogen-like ion Li²⁺ (Z = 3) is:",
   "options": [
    "−30.6 eV",
    "−3.4 eV",
    "30.6 eV",
    "−10.2 eV"
   ],
   "answer": 0,
   "why": "Eₙ = −13.6 Z² / n² eV.",
   "x": 1
  },
  {
   "q": "The ionisation energy of Li²⁺ from its ground state is:",
   "options": [
    "13.6 eV",
    "122 eV",
    "40.8 eV",
    "1.51 eV"
   ],
   "answer": 1,
   "why": "Eᵢ = 13.6 Z² eV.",
   "x": 1
  },
  {
   "q": "The energy of the level n = 1 of the hydrogen-like ion Be³⁺ (Z = 4) is:",
   "options": [
    "−13.6 eV",
    "218 eV",
    "−218 eV",
    "−54.4 eV"
   ],
   "answer": 2,
   "why": "Eₙ = −13.6 Z² / n² eV.",
   "x": 1
  },
  {
   "q": "The energy of the level n = 2 of the hydrogen-like ion Be³⁺ (Z = 4) is:",
   "options": [
    "−3.4 eV",
    "−13.6 eV",
    "54.4 eV",
    "−54.4 eV"
   ],
   "answer": 3,
   "why": "Eₙ = −13.6 Z² / n² eV.",
   "x": 1
  },
  {
   "q": "The ionisation energy of Be³⁺ from its ground state is:",
   "options": [
    "54.4 eV",
    "13.6 eV",
    "218 eV",
    "0.85 eV"
   ],
   "answer": 2,
   "why": "Eᵢ = 13.6 Z² eV.",
   "x": 1
  },
  {
   "q": "The Bohr radius of orbit n = 1 for H (Z = 1) is about:",
   "options": [
    "5.3 Å",
    "0.53 Å",
    "1.06 Å",
    "1.53 Å"
   ],
   "answer": 1,
   "why": "rₙ = 0.53 n² / Z Å.",
   "x": 1
  },
  {
   "q": "The Bohr radius of orbit n = 2 for H (Z = 1) is about:",
   "options": [
    "2.12 Å",
    "1.06 Å",
    "21.2 Å",
    "0.133 Å"
   ],
   "answer": 0,
   "why": "rₙ = 0.53 n² / Z Å.",
   "x": 1
  },
  {
   "q": "The Bohr radius of orbit n = 3 for H (Z = 1) is about:",
   "options": [
    "4.77 Å",
    "1.59 Å",
    "0.0589 Å",
    "47.7 Å"
   ],
   "answer": 0,
   "why": "rₙ = 0.53 n² / Z Å.",
   "x": 1
  },
  {
   "q": "The Bohr radius of orbit n = 1 for He⁺ (Z = 2) is about:",
   "options": [
    "2.65 Å",
    "1.06 Å",
    "0.53 Å",
    "0.265 Å"
   ],
   "answer": 3,
   "why": "rₙ = 0.53 n² / Z Å.",
   "x": 1
  },
  {
   "q": "The Bohr radius of orbit n = 2 for He⁺ (Z = 2) is about:",
   "options": [
    "0.53 Å",
    "0.265 Å",
    "4.24 Å",
    "1.06 Å"
   ],
   "answer": 3,
   "why": "rₙ = 0.53 n² / Z Å.",
   "x": 1
  },
  {
   "q": "The Bohr radius of orbit n = 3 for He⁺ (Z = 2) is about:",
   "options": [
    "0.795 Å",
    "2.39 Å",
    "0.118 Å",
    "9.54 Å"
   ],
   "answer": 1,
   "why": "rₙ = 0.53 n² / Z Å.",
   "x": 1
  },
  {
   "q": "The Bohr radius of orbit n = 1 for Li²⁺ (Z = 3) is about:",
   "options": [
    "0.353 Å",
    "1.59 Å",
    "1.77 Å",
    "0.177 Å"
   ],
   "answer": 3,
   "why": "rₙ = 0.53 n² / Z Å.",
   "x": 1
  },
  {
   "q": "The Bohr radius of orbit n = 2 for Li²⁺ (Z = 3) is about:",
   "options": [
    "6.36 Å",
    "0.707 Å",
    "0.398 Å",
    "0.353 Å"
   ],
   "answer": 1,
   "why": "rₙ = 0.53 n² / Z Å.",
   "x": 1
  },
  {
   "q": "The Bohr radius of orbit n = 3 for Li²⁺ (Z = 3) is about:",
   "options": [
    "14.3 Å",
    "0.53 Å",
    "1.59 Å",
    "0.177 Å"
   ],
   "answer": 2,
   "why": "rₙ = 0.53 n² / Z Å.",
   "x": 1
  },
  {
   "q": "When an electron moves from n = 2 to n = 4, the atom:",
   "options": [
    "Emits a photon",
    "Is ionised",
    "Absorbs a photon",
    "Loses mass"
   ],
   "answer": 2,
   "why": "Raising n is absorption.",
   "x": 1
  },
  {
   "q": "When an electron moves from n = 5 to n = 2, the atom:",
   "options": [
    "Gains an electron",
    "Emits a photon",
    "Is ionised",
    "Absorbs a photon"
   ],
   "answer": 1,
   "notes": [
    "Wrong: The number of electrons does not change.",
    "Correct: Moving down releases a photon.",
    "Wrong: Ionisation would take the electron to n = ∞.",
    "Wrong: Absorption raises the electron to a higher n."
   ],
   "why": "Falling from n = 5 to n = 2 releases energy as a photon of energy ΔE = hν.",
   "x": 1
  },
  {
   "q": "Planck's constant h is about:",
   "options": [
    "6.02 × 10²³ J·s",
    "6.626 × 10⁻³⁴ J·s",
    "1.602 × 10⁻¹⁹ J·s",
    "3 × 10⁸ J·s"
   ],
   "answer": 1,
   "notes": [
    "Wrong: 6.02 × 10²³ is Avogadro's number.",
    "Correct: Planck's constant is about 6.626 × 10⁻³⁴ J·s.",
    "Wrong: 1.602 × 10⁻¹⁹ is the charge of the electron in coulombs.",
    "Wrong: 3 × 10⁸ is the speed of light in m/s."
   ],
   "why": "h ≈ 6.626 × 10⁻³⁴ J·s.",
   "x": 1
  },
  {
   "q": "The ionisation limit of hydrogen corresponds to:",
   "options": [
    "n = 0",
    "n = 2",
    "n = 1, E = −13.6 eV",
    "n = ∞, E = 0"
   ],
   "answer": 3,
   "notes": [
    "Wrong: n starts at 1.",
    "Wrong: n = 2 is the first excited state.",
    "Wrong: n = 1 at −13.6 eV is the ground state, not the limit.",
    "Correct: The electron is freed at n = ∞, where E = 0."
   ],
   "why": "At n = ∞ the electron is free: E = 0, the ionisation limit. The ground state, n = 1, is at −13.6 eV.",
   "x": 1
  },
  {
   "q": "Bohr's quantisation condition is:",
   "options": [
    "λ = h/mv",
    "E = mc²",
    "mvr = n·h/2π",
    "Δx·Δp ≥ h/2π"
   ],
   "answer": 2,
   "notes": [
    "Wrong: λ = h/mv is de Broglie.",
    "Wrong: E = mc² is Einstein.",
    "Correct: Angular momentum comes in multiples of h/2π.",
    "Wrong: That is Heisenberg's uncertainty principle."
   ],
   "why": "Bohr: the angular momentum is quantised, mvr = n·h/2π.",
   "x": 1
  },
  {
   "q": "In Rutherford's model, electrons are held by:",
   "options": [
    "Gravity",
    "Electrostatic attraction to the nucleus",
    "Nuclear force",
    "Magnetism"
   ],
   "answer": 1,
   "notes": [
    "Wrong: Gravity is far too weak at this scale.",
    "Correct: Negative electrons are attracted by the positive nucleus.",
    "Wrong: The nuclear force holds protons and neutrons, not electrons.",
    "Wrong: Magnetism does not hold the electrons."
   ],
   "why": "Rutherford: electrons orbit the positive nucleus, held by electrostatic attraction.",
   "x": 1
  },
  {
   "q": "The hydrogen spectrum is obtained by:",
   "options": [
    "Burning hydrogen in air",
    "Heating iron",
    "X-ray diffraction",
    "An electric discharge through low-pressure hydrogen, split by a prism"
   ],
   "answer": 3,
   "notes": [
    "Wrong: Burning gives water, not the atomic spectrum.",
    "Wrong: Iron gives a different spectrum.",
    "Wrong: X-ray diffraction studies crystal structure.",
    "Correct: Discharge, then a prism splits the emitted light into lines."
   ],
   "why": "An electric discharge through hydrogen at low pressure excites the atoms; the emitted light, split by a prism, gives a line spectrum.",
   "x": 1
  },
  {
   "q": "According to classical physics, an orbiting electron should:",
   "options": [
    "Leave the atom",
    "Radiate continuously and spiral into the nucleus",
    "Gain energy",
    "Stay still"
   ],
   "answer": 1,
   "why": "Hence the failure of Rutherford's model.",
   "x": 1
  },
  {
   "q": "A hydrogen-like ion has:",
   "options": [
    "Two electrons",
    "Only one electron with Z > 1",
    "Z = 1 only",
    "No electrons"
   ],
   "answer": 1,
   "why": "He⁺, Li²⁺, Be³⁺.",
   "x": 1
  },
  {
   "q": "The ground state of hydrogen is the level:",
   "options": [
    "n = 0",
    "n = 2",
    "n = ∞",
    "n = 1"
   ],
   "answer": 3,
   "notes": [
    "Wrong: n starts at 1.",
    "Wrong: n = 2 is the first excited state.",
    "Wrong: n = ∞ is the ionisation limit.",
    "Correct: The ground state is the lowest level, n = 1, at −13.6 eV."
   ],
   "why": "The ground state is the lowest level, n = 1, at −13.6 eV.",
   "x": 1
  },
  {
   "q": "The energy exchanged in a transition is:",
   "options": [
    "ΔE = h/ν",
    "|ΔE| = hν",
    "ΔE = 0",
    "ΔE = mc"
   ],
   "answer": 1,
   "notes": [
    "Wrong: The formula divides where it should multiply.",
    "Correct: The photon carries the energy gap: |ΔE| = hν.",
    "Wrong: A transition always exchanges energy.",
    "Wrong: That is not a valid energy relation."
   ],
   "why": "The energy of the photon equals the gap between the levels: |ΔE| = hν.",
   "x": 1
  },
  {
   "q": "Using λ(nm) = 1240 / ΔE(eV), the wavelength emitted by hydrogen for n = 2 → 1 is about:",
   "options": [
    "60.8 nm",
    "1.26e+04 nm",
    "243 nm",
    "122 nm"
   ],
   "answer": 3,
   "why": "ΔE = 10.2 eV.",
   "x": 1
  },
  {
   "q": "Using λ(nm) = 1240 / ΔE(eV), the wavelength emitted by hydrogen for n = 3 → 1 is about:",
   "options": [
    "1.5e+04 nm",
    "51.3 nm",
    "205 nm",
    "103 nm"
   ],
   "answer": 3,
   "why": "ΔE = 12.1 eV.",
   "x": 1
  },
  {
   "q": "Using λ(nm) = 1240 / ΔE(eV), the wavelength emitted by hydrogen for n = 3 → 2 is about:",
   "options": [
    "656 nm",
    "328 nm",
    "2.34e+03 nm",
    "1.31e+03 nm"
   ],
   "answer": 0,
   "why": "ΔE = 1.89 eV.",
   "x": 1
  },
  {
   "q": "Using λ(nm) = 1240 / ΔE(eV), the wavelength emitted by hydrogen for n = 4 → 2 is about:",
   "options": [
    "486 nm",
    "243 nm",
    "973 nm",
    "3.16e+03 nm"
   ],
   "answer": 0,
   "why": "ΔE = 2.55 eV.",
   "x": 1
  },
  {
   "q": "Using λ(nm) = 1240 / ΔE(eV), the wavelength emitted by hydrogen for n = 5 → 2 is about:",
   "options": [
    "217 nm",
    "868 nm",
    "434 nm",
    "3.54e+03 nm"
   ],
   "answer": 2,
   "why": "ΔE = 2.86 eV.",
   "x": 1
  },
  {
   "q": "Using λ(nm) = 1240 / ΔE(eV), the wavelength emitted by hydrogen for n = 4 → 3 is about:",
   "options": [
    "820 nm",
    "938 nm",
    "3.75e+03 nm",
    "1.88e+03 nm"
   ],
   "answer": 3,
   "why": "ΔE = 0.661 eV.",
   "x": 1
  },
  {
   "q": "Using λ(nm) = 1240 / ΔE(eV), the wavelength emitted by hydrogen for n = 6 → 2 is about:",
   "options": [
    "410 nm",
    "205 nm",
    "3.75e+03 nm",
    "821 nm"
   ],
   "answer": 0,
   "why": "ΔE = 3.02 eV.",
   "x": 1
  },
  {
   "q": "Using λ(nm) = 1240 / ΔE(eV), the wavelength emitted by hydrogen for n = 5 → 1 is about:",
   "options": [
    "47.5 nm",
    "95 nm",
    "1.62e+04 nm",
    "190 nm"
   ],
   "answer": 1,
   "why": "ΔE = 13.1 eV.",
   "x": 1
  },
  {
   "q": "Is the n = 3 → 2 hydrogen line in the visible range?",
   "options": [
    "No, it is infrared",
    "No, it is ultraviolet",
    "Only for He⁺",
    "Yes, it is a Balmer line"
   ],
   "answer": 3,
   "why": "The four visible lines end on n = 2.",
   "x": 1
  },
  {
   "q": "Is the n = 4 → 2 hydrogen line in the visible range?",
   "options": [
    "Yes, it is a Balmer line",
    "No, it is infrared",
    "No, it is ultraviolet",
    "Only for He⁺"
   ],
   "answer": 0,
   "why": "The four visible lines end on n = 2.",
   "x": 1
  },
  {
   "q": "Is the n = 5 → 2 hydrogen line in the visible range?",
   "options": [
    "Only for He⁺",
    "No, it is infrared",
    "Yes, it is a Balmer line",
    "No, it is ultraviolet"
   ],
   "answer": 2,
   "why": "The four visible lines end on n = 2.",
   "x": 1
  },
  {
   "q": "Is the n = 6 → 2 hydrogen line in the visible range?",
   "options": [
    "No, it is infrared",
    "Only for He⁺",
    "Yes, it is a Balmer line",
    "No, it is ultraviolet"
   ],
   "answer": 2,
   "why": "The four visible lines end on n = 2.",
   "x": 1
  },
  {
   "q": "Lines ending on n = 1 in hydrogen are found in the:",
   "options": [
    "Ultraviolet",
    "Microwave",
    "Visible",
    "Infrared"
   ],
   "answer": 0,
   "notes": [
    "Correct: Falling to n = 1 gives the largest energy jumps: UV.",
    "Wrong: Microwaves have far less energy.",
    "Wrong: Visible lines end on n = 2.",
    "Wrong: Infrared lines end on n = 3 or higher."
   ],
   "why": "Transitions ending on n = 1, the Lyman series, release the largest energies: ultraviolet.",
   "x": 1
  },
  {
   "q": "Lines ending on n = 3 in hydrogen are found in the:",
   "options": [
    "Ultraviolet",
    "Microwave",
    "Visible",
    "Infrared"
   ],
   "answer": 3,
   "notes": [
    "Wrong: UV lines end on n = 1.",
    "Wrong: Microwaves are lower in energy still.",
    "Wrong: Visible lines end on n = 2.",
    "Correct: Transitions ending on n = 3, the Paschen series, release small energies: infrared."
   ],
   "why": "Transitions ending on n = 3, the Paschen series, release small energies: infrared.",
   "x": 1
  },
  {
   "q": "Lines ending on n = 2 in hydrogen are found in the:",
   "options": [
    "Visible",
    "Microwave",
    "Infrared",
    "Ultraviolet"
   ],
   "answer": 0,
   "notes": [
    "Correct: Ending on n = 2 gives visible light.",
    "Wrong: Microwaves have far less energy.",
    "Wrong: Infrared lines end on n = 3 or higher.",
    "Wrong: UV lines end on n = 1."
   ],
   "why": "Transitions ending on n = 2, the Balmer series, give the visible lines.",
   "x": 1
  },
  {
   "q": "The energy needed to ionise a hydrogen atom whose electron is already in n = 2 is:",
   "options": [
    "13.6 eV",
    "3.4 eV",
    "54.4 eV",
    "6.8 eV"
   ],
   "answer": 1,
   "why": "Eᵢ = 13.6 / n² eV from level n.",
   "x": 1
  },
  {
   "q": "The energy needed to ionise a hydrogen atom whose electron is already in n = 3 is:",
   "options": [
    "1.51 eV",
    "122 eV",
    "4.53 eV",
    "13.6 eV"
   ],
   "answer": 0,
   "why": "Eᵢ = 13.6 / n² eV from level n.",
   "x": 1
  },
  {
   "q": "The energy needed to ionise a hydrogen atom whose electron is already in n = 4 is:",
   "options": [
    "218 eV",
    "13.6 eV",
    "3.4 eV",
    "0.85 eV"
   ],
   "answer": 3,
   "why": "Eᵢ = 13.6 / n² eV from level n.",
   "x": 1
  },
  {
   "q": "For He⁺ (Z = 2), the photon emitted for n = 2 → 1 has an energy of:",
   "options": [
    "20.4 eV",
    "40.8 eV",
    "10.2 eV",
    "81.6 eV"
   ],
   "answer": 1,
   "why": "ΔE = 13.6 Z² (1/n₁² − 1/n₂²).",
   "x": 1
  },
  {
   "q": "For He⁺ (Z = 2), the photon emitted for n = 3 → 1 has an energy of:",
   "options": [
    "96.7 eV",
    "48.4 eV",
    "12.1 eV",
    "24.2 eV"
   ],
   "answer": 1,
   "why": "ΔE = 13.6 Z² (1/n₁² − 1/n₂²).",
   "x": 1
  },
  {
   "q": "For He⁺ (Z = 2), the photon emitted for n = 3 → 2 has an energy of:",
   "options": [
    "3.78 eV",
    "1.89 eV",
    "7.56 eV",
    "15.1 eV"
   ],
   "answer": 2,
   "why": "ΔE = 13.6 Z² (1/n₁² − 1/n₂²).",
   "x": 1
  },
  {
   "q": "For He⁺ (Z = 2), the photon emitted for n = 4 → 2 has an energy of:",
   "options": [
    "20.4 eV",
    "10.2 eV",
    "5.1 eV",
    "2.55 eV"
   ],
   "answer": 1,
   "why": "ΔE = 13.6 Z² (1/n₁² − 1/n₂²).",
   "x": 1
  },
  {
   "q": "For He⁺ (Z = 2), the photon emitted for n = 4 → 3 has an energy of:",
   "options": [
    "5.29 eV",
    "0.661 eV",
    "1.32 eV",
    "2.64 eV"
   ],
   "answer": 3,
   "why": "ΔE = 13.6 Z² (1/n₁² − 1/n₂²).",
   "x": 1
  },
  {
   "q": "For He⁺ (Z = 2), the photon emitted for n = 6 → 4 has an energy of:",
   "options": [
    "0.944 eV",
    "3.78 eV",
    "0.472 eV",
    "1.89 eV"
   ],
   "answer": 3,
   "why": "ΔE = 13.6 Z² (1/n₁² − 1/n₂²).",
   "x": 1
  },
  {
   "q": "Which hydrogen transition emits the more energetic photon: 2→1 or 3→2?",
   "options": [
    "2→1",
    "Both are equal",
    "3→2",
    "Neither emits"
   ],
   "answer": 0,
   "why": "Compare ΔE = 13.6 (1/n₁² − 1/n₂²); transitions ending on n = 1 are the most energetic.",
   "x": 1
  },
  {
   "q": "Which hydrogen transition emits the more energetic photon: 4→3 or 2→1?",
   "options": [
    "4→3",
    "Neither emits",
    "2→1",
    "Both are equal"
   ],
   "answer": 2,
   "why": "Compare ΔE = 13.6 (1/n₁² − 1/n₂²); transitions ending on n = 1 are the most energetic.",
   "x": 1
  },
  {
   "q": "Which hydrogen transition emits the more energetic photon: 3→1 or 4→2?",
   "options": [
    "3→1",
    "4→2",
    "Both are equal",
    "Neither emits"
   ],
   "answer": 0,
   "why": "Compare ΔE = 13.6 (1/n₁² − 1/n₂²); transitions ending on n = 1 are the most energetic.",
   "x": 1
  },
  {
   "q": "Which hydrogen transition emits the more energetic photon: 5→2 or 2→1?",
   "options": [
    "Neither emits",
    "Both are equal",
    "2→1",
    "5→2"
   ],
   "answer": 2,
   "why": "Compare ΔE = 13.6 (1/n₁² − 1/n₂²); transitions ending on n = 1 are the most energetic.",
   "x": 1
  },
  {
   "q": "The Rydberg constant for a hydrogen-like ion becomes:",
   "options": [
    "R_H / Z²",
    "Z² R_H",
    "R_H",
    "Z R_H"
   ],
   "answer": 1,
   "notes": [
    "Wrong: The constant grows with Z, it does not shrink.",
    "Correct: Energies scale with Z²: Z² R_H.",
    "Wrong: Unchanged only for hydrogen, where Z = 1.",
    "Wrong: The dependence is on Z², not Z."
   ],
   "why": "For a hydrogen-like ion with nuclear charge Z, energies scale with Z², so R becomes Z² R_H.",
   "x": 1
  },
  {
   "q": "Bohr's model is valid for:",
   "options": [
    "One-electron systems",
    "All atoms",
    "Molecules",
    "Metals"
   ],
   "answer": 0,
   "notes": [
    "Correct: Only one-electron atoms and ions.",
    "Wrong: It fails for atoms with several electrons.",
    "Wrong: It does not describe molecular bonds.",
    "Wrong: Metals have many electrons."
   ],
   "why": "Bohr's model works only for one-electron systems: H, He⁺, Li²⁺.",
   "x": 1
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Rutherford's model?",
   "back": "Tiny, dense, positive nucleus containing almost all the mass; electrons orbit it held by electrostatic attraction."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Why did Rutherford's model fail?",
   "back": "Accelerating (orbiting) electrons should radiate, spiral into the nucleus and give a continuous spectrum; hydrogen's spectrum is discrete and atoms are stable."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Planck-Einstein quantum relation?",
   "back": "ΔE = hν; absorption Ef = Ei + hν; emission Ef = Ei − hν."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Bohr's three postulates?",
   "back": "1) Stationary orbits with quantised energy. 2) Transitions absorb/emit |ΔE| = hν. 3) Angular momentum mvr = n·h/2π."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Energy levels of hydrogen?",
   "back": "Eₙ = −13.6/n² eV; n = 1 ground state; ionisation energy 13.6 eV."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Ritz formula and series?",
   "back": "1/λ = R_H (1/n₁² − 1/n₂²); Lyman n₁ = 1 (UV), Balmer n₁ = 2 (visible), Paschen, Brackett, Pfund (IR)."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Hydrogen-like ions?",
   "back": "One electron, Z > 1 (He⁺, Li²⁺, Be³⁺, B⁴⁺); Eₙ = −13.6 Z²/n² eV; R = Z² R_H."
  },
  {
   "id": "img-n1",
   "type": "image",
   "target": "n1",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Ground state. n = 1, lowest energy (−13.6 eV for hydrogen); the most stable state."
  },
  {
   "id": "img-n2",
   "type": "image",
   "target": "n2",
   "front": "What is at the arrow, and why does it matter?",
   "back": "First excited state. n = 2; Eₙ = −13.6/n² eV."
  },
  {
   "id": "img-n3",
   "type": "image",
   "target": "n3",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Higher levels. Levels crowd together as n increases."
  },
  {
   "id": "img-ninf",
   "type": "image",
   "target": "ninf",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Ionisation limit. At n = ∞ the electron is free (E = 0); ionisation energy of H = 13.6 eV."
  },
  {
   "id": "img-lyman",
   "type": "image",
   "target": "lyman",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Lyman series. Emission lines ending on n = 1, in the ultraviolet."
  },
  {
   "id": "img-balmer",
   "type": "image",
   "target": "balmer",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Balmer series. Lines ending on n = 2; the four visible lines seen in the discharge tube."
  }
 ],
 "deeper": [
  {
   "title": "Why line spectra prove quantised energy",
   "html": "<p>If an electron could have any energy, excited atoms would emit light of every wavelength, a continuous rainbow. Hydrogen emits only a few sharp colours, which means only certain energy differences are possible, so the electron's energy levels themselves are fixed. Bohr's model turned this observation into a theory.</p><p class='src'>Source: the lecture's emission spectrum and Bohr slides.</p>"
  },
  {
   "title": "Why energies are negative",
   "html": "<p>The zero of energy is chosen as the free electron at infinite distance (n = ∞). A bound electron has less energy than a free one, so its energy is negative; the deeper it sits (n = 1), the more negative. The ionisation energy, 13.6 eV for hydrogen, is the energy needed to bring it from −13.6 eV to 0.</p><p class='src'>Source: the lecture's hydrogen energy diagram.</p>"
  }
 ],
 "resources": [
  {
   "title": "The Bohr model (Khan Academy)",
   "url": "https://www.khanacademy.org/science/chemistry/electronic-structure-of-atoms/bohr-model-hydrogen/a/bohrs-model-of-hydrogen",
   "kind": "Article",
   "why": "Bohr's postulates and hydrogen energy levels.",
   "note": ""
  },
  {
   "title": "Hydrogen spectrum (Chemistry LibreTexts)",
   "url": "https://chem.libretexts.org/",
   "kind": "Website",
   "why": "Balmer, Lyman and Rydberg formula explained.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "The Bohr model (Khan Academy)",
   "url": "https://www.khanacademy.org/science/chemistry/electronic-structure-of-atoms/bohr-model-hydrogen/a/bohrs-model-of-hydrogen"
  },
  {
   "name": "Hydrogen spectrum (Chemistry LibreTexts)",
   "url": "https://chem.libretexts.org/"
  }
 ],
 "verified": "22 Sep 2026"
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["chem1-quantum"] = {
 "id": "chem1-quantum",
 "subject": "chem1",
 "group": "General chemistry",
 "title": "Quantum mechanics, quantum numbers and atomic orbitals",
 "sourceFile": "Lecture 3 - General Chemistry (2025-2026) (General Chemistry, Prof. Tarik Ouchbani)",
 "sourceUrl": "https://drive.google.com/file/d/1d_Qkg4r6EHEv_P0V2L9qrpEHGnnQWLyQ/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "The big picture",
   "html": "<p>Bohr's model works only for one-electron systems. <strong>Quantum mechanics</strong> replaces the idea of a trajectory with the <strong>probability of presence</strong> of the electron, described by a <strong>wave function ψ</strong> and four <strong>quantum numbers</strong>.</p>"
  },
  {
   "id": "s1",
   "title": "Wave-particle duality and uncertainty",
   "html": "<p><strong>De Broglie</strong>: matter such as an electron has both wave and particle character: <strong>λ = h / (m·v)</strong> (λ wavelength, h Planck's constant, m·v momentum). <strong>Heisenberg's uncertainty principle</strong>: position and speed cannot both be known precisely: <strong>Δx · Δp ≥ h/2π</strong> (Δp = m·Δv). So the electron's trajectory cannot be predicted: we speak of its <strong>probability of presence</strong> in a region around the nucleus.</p><p><strong>Schrödinger (1926)</strong> described electrons by a <strong>wave function ψ(x, y, z)</strong>; <strong>ψ²</strong> is proportional to the probability of finding the electron in a volume. The region where this probability is essentially certain is the <strong>atomic orbital</strong>.</p>"
  },
  {
   "id": "s2",
   "title": "Quantum numbers",
   "html": "<p><strong>n (principal)</strong>: integer ≥ 1; the <strong>shell</strong>; larger n = farther from the nucleus, larger atom, higher energy; n = 1 is the innermost shell (ground state); absorption raises n, emission lowers it. <strong>l (azimuthal, orbital angular momentum)</strong>: from <strong>0 to n − 1</strong>; gives the <strong>subshell shape</strong> and number of angular nodes: <strong>l = 0 → s, 1 → p, 2 → d, 3 → f</strong>. n = 2 gives 2s and 2p only (<strong>no 2d</strong>); n = 3 gives 3s, 3p, 3d. <strong>mₗ (magnetic)</strong>: from <strong>−l to +l</strong>; gives the <strong>orientation</strong> and the number of orbitals, <strong>2l + 1</strong> (s 1, p 3, d 5, f 7). <strong>mₛ (spin)</strong>: <strong>+½</strong> (↑, spin up) or <strong>−½</strong> (↓); independent of the others; determines magnetic behaviour.</p><p>Each orbital holds <strong>2 electrons</strong> of opposite spin, so a subshell holds 2(2l + 1): s 2, p 6, d 10, f 14. No two electrons of an atom can share all four quantum numbers: this is the <strong>Pauli exclusion principle</strong>. Worked example: n = 4 gives 4s (1 orbital, 2 e⁻), 4p (3, 6), 4d (5, 10), 4f (7, 14); l = 4 gives 9 orbitals with mₗ = −4 … +4.</p>"
  }
 ],
 "exam": [
  "De Broglie: λ = h / (m·v); matter has wave and particle character.",
  "Heisenberg: position and momentum cannot both be known exactly.",
  "Trajectory replaced by probability of presence.",
  "Schrödinger 1926: wave function ψ; ψ² ∝ probability; orbital.",
  "n: shell (≥ 1), size and energy.",
  "l: 0 to n−1; s, p, d, f; no 2d.",
  "mₗ: −l to +l; 2l + 1 orbitals.",
  "mₛ: +½ or −½.",
  "2 electrons per orbital: s 2, p 6, d 10, f 14.",
  "Pauli: no two electrons share all four numbers."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "The four quantum numbers",
   "caption": "From shell to spin. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"240\" y1=\"70\" x2=\"280\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"480\" y1=\"70\" x2=\"520\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"620\" y1=\"100\" x2=\"620\" y2=\"170\"/>",
   "parts": {
    "n": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"40\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "n: shell (size, energy)",
      "n = 1, 2, 3…"
     ],
     "lx": 140.0,
     "ly": 68.0
    },
    "l": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"280\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "l: subshell shape",
      "0 to n−1 (s, p, d, f)"
     ],
     "lx": 380.0,
     "ly": 68.0
    },
    "ml": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"520\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "mₗ: orientation",
      "−l to +l (2l+1 orbitals)"
     ],
     "lx": 620.0,
     "ly": 68.0
    },
    "ms": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"520\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "mₛ: spin",
      "+½ (↑) or −½ (↓)"
     ],
     "lx": 620.0,
     "ly": 198.0
    },
    "orb": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"280\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Orbital: region where",
      "ψ² gives the electron"
     ],
     "lx": 380.0,
     "ly": 198.0
    },
    "pauli": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"40\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "No two electrons share",
      "all four numbers"
     ],
     "lx": 140.0,
     "ly": 198.0
    }
   },
   "arrows": {
    "n": [
     {
      "t": [
       40.0,
       48.0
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
       280.0,
       48.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "ml": [
     {
      "t": [
       520.0,
       48.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "ms": [
     {
      "t": [
       520.0,
       178.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "orb": [
     {
      "t": [
       280.0,
       178.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "pauli": [
     {
      "t": [
       40.0,
       178.0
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
   "root": "Quantum model",
   "branches": [
    [
     "Foundations",
     [
      "De Broglie λ = h/mv",
      "Heisenberg uncertainty",
      "Schrödinger ψ, ψ²"
     ]
    ],
    [
     "Quantum numbers",
     [
      "n: shell",
      "l: 0 to n−1 (s p d f)",
      "mₗ: −l to +l",
      "mₛ: ±½"
     ]
    ],
    [
     "Capacity",
     [
      "2l + 1 orbitals",
      "2 e⁻ per orbital",
      "s 2, p 6, d 10, f 14"
     ]
    ],
    [
     "Rules",
     [
      "No 2d orbital",
      "Pauli exclusion"
     ]
    ]
   ]
  }
 },
 "mcqs": [
  {
   "q": "De Broglie's relation is:",
   "options": [
    "E = hν",
    "ΔE = Δm·c²",
    "E = −13.6/n²",
    "λ = h / (m·v)"
   ],
   "answer": 3,
   "why": "Matter waves.",
   "slides": [
    {
     "src": "files/slides/chem1-quantum/02.jpg",
     "lec": "Quantum mechanics, quantum numbers",
     "n": 2
    }
   ]
  },
  {
   "q": "Heisenberg's principle states that we cannot know precisely both:",
   "options": [
    "Mass and charge",
    "Z and A",
    "Position and speed",
    "Energy and time only"
   ],
   "answer": 2,
   "why": "Δx·Δp ≥ h/2π.",
   "slides": [
    {
     "src": "files/slides/chem1-quantum/02.jpg",
     "lec": "Quantum mechanics, quantum numbers",
     "n": 2
    },
    {
     "src": "files/slides/chem1-quantum/03.jpg",
     "lec": "Quantum mechanics, quantum numbers",
     "n": 3
    }
   ]
  },
  {
   "q": "In quantum mechanics, the electron's trajectory is replaced by:",
   "options": [
    "A fixed orbit",
    "A straight line",
    "The nucleus",
    "A probability of presence"
   ],
   "answer": 3,
   "why": "Described by ψ.",
   "slides": [
    {
     "src": "files/slides/chem1-quantum/03.jpg",
     "lec": "Quantum mechanics, quantum numbers",
     "n": 3
    }
   ]
  },
  {
   "q": "ψ² is proportional to:",
   "options": [
    "The electron's mass",
    "The energy",
    "Presence probability",
    "The nuclear charge"
   ],
   "answer": 2,
   "why": "It defines the orbital.",
   "slides": [
    {
     "src": "files/slides/chem1-quantum/04.jpg",
     "lec": "Quantum mechanics, quantum numbers",
     "n": 4
    }
   ]
  },
  {
   "q": "The principal quantum number n can be:",
   "options": [
    "Any integer ≥ 1",
    "0",
    "Negative",
    "Half-integer"
   ],
   "answer": 0,
   "why": "n = 1 is the innermost shell.",
   "slides": [
    {
     "src": "files/slides/chem1-quantum/06.jpg",
     "lec": "Quantum mechanics, quantum numbers",
     "n": 6
    }
   ]
  },
  {
   "q": "For n = 3, the possible l values are:",
   "options": [
    "0 to 3",
    "0, 1, 2",
    "Only 0",
    "1, 2, 3"
   ],
   "answer": 1,
   "why": "3s, 3p, 3d.",
   "slides": [
    {
     "src": "files/slides/chem1-quantum/09.jpg",
     "lec": "Quantum mechanics, quantum numbers",
     "n": 9
    },
    {
     "src": "files/slides/chem1-quantum/13.jpg",
     "lec": "Quantum mechanics, quantum numbers",
     "n": 13
    }
   ]
  },
  {
   "q": "Which subshell does not exist?",
   "options": [
    "3d",
    "2d",
    "2p",
    "4f"
   ],
   "answer": 1,
   "why": "l must be less than n."
  },
  {
   "q": "l = 2 corresponds to which subshell?",
   "options": [
    "s",
    "f",
    "p",
    "d"
   ],
   "answer": 3,
   "why": "l = 0 s, 1 p, 3 f."
  },
  {
   "q": "For l = 3, mₗ can take:",
   "options": [
    "±½",
    "−3 to +3",
    "0 to 3",
    "1 to 7"
   ],
   "answer": 1,
   "why": "2l + 1 = 7 orbitals.",
   "slides": [
    {
     "src": "files/slides/chem1-quantum/17.jpg",
     "lec": "Quantum mechanics, quantum numbers",
     "n": 17
    }
   ]
  },
  {
   "q": "How many orbitals are in a d subshell?",
   "options": [
    "5",
    "3",
    "1",
    "7"
   ],
   "answer": 0,
   "why": "2l + 1 with l = 2.",
   "slides": [
    {
     "src": "files/slides/chem1-quantum/17.jpg",
     "lec": "Quantum mechanics, quantum numbers",
     "n": 17
    }
   ]
  },
  {
   "q": "How many electrons can the 4f subshell hold?",
   "options": [
    "14",
    "7",
    "10",
    "18"
   ],
   "answer": 0,
   "why": "7 orbitals × 2.",
   "slides": [
    {
     "src": "files/slides/chem1-quantum/17.jpg",
     "lec": "Quantum mechanics, quantum numbers",
     "n": 17
    }
   ]
  },
  {
   "q": "The spin quantum number can be:",
   "options": [
    "0 or 1",
    "−l to +l",
    "Any integer",
    "+½ or −½"
   ],
   "answer": 3,
   "why": "Spin up or down.",
   "slides": [
    {
     "src": "files/slides/chem1-quantum/15.jpg",
     "lec": "Quantum mechanics, quantum numbers",
     "n": 15
    }
   ]
  },
  {
   "q": "How many orbitals are there for l = 4?",
   "options": [
    "16",
    "4",
    "8",
    "9"
   ],
   "answer": 3,
   "why": "(2×4) + 1.",
   "slides": [
    {
     "src": "files/slides/chem1-quantum/17.jpg",
     "lec": "Quantum mechanics, quantum numbers",
     "n": 17
    }
   ]
  },
  {
   "q": "The rule that no two electrons in an atom share all four quantum numbers is:",
   "options": [
    "The Pauli exclusion principle",
    "Hund's rule",
    "De Broglie's relation",
    "Heisenberg's principle"
   ],
   "answer": 0,
   "why": "Hence max 2 electrons of opposite spin per orbital.",
   "slides": [
    {
     "src": "files/slides/chem1-quantum/05.jpg",
     "lec": "Quantum mechanics, quantum numbers",
     "n": 5
    }
   ]
  },
  {
   "q": "Which element is at the arrow?",
   "target": "n",
   "options": [
    "Spin number mₛ",
    "Principal quantum number n",
    "Magnetic number mₗ",
    "Azimuthal number l"
   ],
   "answer": 1,
   "why": "The arrow points to: Principal quantum number n. Positive integer ≥ 1; larger n = farther from nucleus, bigger atom, higher energy; n = 1 is the innermost shell."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "l",
   "options": [
    "Orbital",
    "Spin number mₛ",
    "Azimuthal number l",
    "Principal quantum number n"
   ],
   "answer": 2,
   "why": "The arrow points to: Azimuthal number l. 0 to n−1: l = 0 s, 1 p, 2 d, 3 f; sets orbital shape and number of angular nodes."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "ml",
   "options": [
    "Spin number mₛ",
    "Azimuthal number l",
    "Magnetic number mₗ",
    "Orbital"
   ],
   "answer": 2,
   "why": "The arrow points to: Magnetic number mₗ. From −l to +l: gives orbital orientation and number of orbitals (2l + 1) in a subshell."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "ms",
   "options": [
    "Azimuthal number l",
    "Spin number mₛ",
    "Magnetic number mₗ",
    "Orbital"
   ],
   "answer": 1,
   "why": "The arrow points to: Spin number mₛ. +½ (spin up) or −½ (spin down); independent of n, l, mₗ."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "orb",
   "options": [
    "Orbital",
    "Magnetic number mₗ",
    "Spin number mₛ",
    "Exclusion"
   ],
   "answer": 0,
   "why": "The arrow points to: Orbital. ψ² is proportional to the probability of finding the electron; the orbital is the volume where it is found."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "pauli",
   "options": [
    "Magnetic number mₗ",
    "Spin number mₛ",
    "Exclusion",
    "Principal quantum number n"
   ],
   "answer": 2,
   "why": "The arrow points to: Exclusion. Each orbital holds at most 2 electrons of opposite spin (Pauli exclusion principle)."
  },
  {
   "q": "For n = 1, the possible values of l are:",
   "options": [
    "0",
    "1",
    "0, 1, 2, 3",
    "0, 1"
   ],
   "answer": 0,
   "why": "l goes from 0 to n − 1.",
   "x": 1
  },
  {
   "q": "For n = 2, the possible values of l are:",
   "options": [
    "0, 1, 2",
    "1, 2",
    "0, 1",
    "0, 1, 2, 3"
   ],
   "answer": 2,
   "why": "l goes from 0 to n − 1.",
   "x": 1
  },
  {
   "q": "For n = 3, the possible values of l are:",
   "options": [
    "1, 2, 3",
    "0, 1",
    "0, 1, 2, 3",
    "0, 1, 2"
   ],
   "answer": 3,
   "why": "l goes from 0 to n − 1.",
   "x": 1
  },
  {
   "q": "For n = 4, the possible values of l are:",
   "options": [
    "0, 1, 2, 3, 4",
    "1, 2, 3, 4",
    "0, 1, 2, 3",
    "0, 1, 2"
   ],
   "answer": 2,
   "why": "l goes from 0 to n − 1.",
   "x": 1
  },
  {
   "q": "For n = 5, the possible values of l are:",
   "options": [
    "0, 1, 2, 3, 4, 5",
    "1, 2, 3, 4, 5",
    "0, 1, 2, 3",
    "0, 1, 2, 3, 4"
   ],
   "answer": 3,
   "why": "l goes from 0 to n − 1.",
   "x": 1
  },
  {
   "q": "For l = 0 (s subshell), the possible values of mₗ are:",
   "options": [
    "1",
    "−1, 0, 1",
    "3",
    "0"
   ],
   "answer": 3,
   "why": "mₗ goes from −l to +l.",
   "x": 1
  },
  {
   "q": "For l = 1 (p subshell), the possible values of mₗ are:",
   "options": [
    "0, 1",
    "1, 2, 3",
    "−2, −1, 0, 1, 2",
    "−1, 0, 1"
   ],
   "answer": 3,
   "why": "mₗ goes from −l to +l.",
   "x": 1
  },
  {
   "q": "For l = 2 (d subshell), the possible values of mₗ are:",
   "options": [
    "0, 1, 2",
    "−3, −2, −1, 0, 1, 2, 3",
    "−2, −1, 0, 1, 2",
    "1, 2, 3, 4, 5"
   ],
   "answer": 2,
   "why": "mₗ goes from −l to +l.",
   "x": 1
  },
  {
   "q": "For l = 3 (f subshell), the possible values of mₗ are:",
   "options": [
    "0, 1, 2, 3",
    "1, 2, 3, 4, 5, 6, 7",
    "−4, −3, −2, −1, 0, 1, 2, 3, 4",
    "−3, −2, −1, 0, 1, 2, 3"
   ],
   "answer": 3,
   "why": "mₗ goes from −l to +l.",
   "x": 1
  },
  {
   "q": "How many orbitals does the shell n = 1 contain?",
   "options": [
    "2",
    "1",
    "4",
    "0"
   ],
   "answer": 1,
   "why": "n² orbitals.",
   "x": 1
  },
  {
   "q": "What is the maximum number of electrons in the shell n = 1?",
   "options": [
    "1",
    "8",
    "3",
    "2"
   ],
   "answer": 3,
   "why": "2n² electrons.",
   "x": 1
  },
  {
   "q": "How many orbitals does the shell n = 2 contain?",
   "options": [
    "3",
    "2",
    "8",
    "4"
   ],
   "answer": 3,
   "why": "n² orbitals.",
   "x": 1
  },
  {
   "q": "What is the maximum number of electrons in the shell n = 2?",
   "options": [
    "4",
    "6",
    "9",
    "8"
   ],
   "answer": 3,
   "why": "2n² electrons.",
   "x": 1
  },
  {
   "q": "How many orbitals does the shell n = 3 contain?",
   "options": [
    "18",
    "5",
    "9",
    "3"
   ],
   "answer": 2,
   "why": "n² orbitals.",
   "x": 1
  },
  {
   "q": "What is the maximum number of electrons in the shell n = 3?",
   "options": [
    "18",
    "8",
    "6",
    "9"
   ],
   "answer": 0,
   "why": "2n² electrons.",
   "x": 1
  },
  {
   "q": "How many orbitals does the shell n = 4 contain?",
   "options": [
    "7",
    "4",
    "32",
    "16"
   ],
   "answer": 3,
   "why": "n² orbitals.",
   "x": 1
  },
  {
   "q": "What is the maximum number of electrons in the shell n = 4?",
   "options": [
    "33",
    "8",
    "32",
    "16"
   ],
   "answer": 2,
   "why": "2n² electrons.",
   "x": 1
  },
  {
   "q": "How many orbitals does the shell n = 5 contain?",
   "options": [
    "5",
    "50",
    "25",
    "9"
   ],
   "answer": 2,
   "why": "n² orbitals.",
   "x": 1
  },
  {
   "q": "What is the maximum number of electrons in the shell n = 5?",
   "options": [
    "25",
    "10",
    "8",
    "50"
   ],
   "answer": 3,
   "why": "2n² electrons.",
   "x": 1
  },
  {
   "q": "The subshell with n = 1 and l = 0 is:",
   "options": [
    "1s",
    "1p",
    "2s",
    "Cannot be determined"
   ],
   "answer": 0,
   "why": "l = 0 is s.",
   "x": 1
  },
  {
   "q": "The subshell with n = 2 and l = 0 is:",
   "options": [
    "3s",
    "1s",
    "2p",
    "2s"
   ],
   "answer": 3,
   "why": "l = 0 is s.",
   "x": 1
  },
  {
   "q": "The subshell with n = 2 and l = 1 is:",
   "options": [
    "2d",
    "1p",
    "1d",
    "2p"
   ],
   "answer": 3,
   "why": "l = 1 is p.",
   "x": 1
  },
  {
   "q": "The subshell with n = 3 and l = 0 is:",
   "options": [
    "3p",
    "3s",
    "2s",
    "4s"
   ],
   "answer": 1,
   "why": "l = 0 is s.",
   "x": 1
  },
  {
   "q": "The subshell with n = 3 and l = 1 is:",
   "options": [
    "2p",
    "1f",
    "3d",
    "3p"
   ],
   "answer": 3,
   "why": "l = 1 is p.",
   "x": 1
  },
  {
   "q": "The subshell with n = 3 and l = 2 is:",
   "options": [
    "2f",
    "3f",
    "2d",
    "3d"
   ],
   "answer": 3,
   "why": "l = 2 is d.",
   "x": 1
  },
  {
   "q": "The subshell with n = 4 and l = 0 is:",
   "options": [
    "3s",
    "4s",
    "5s",
    "4p"
   ],
   "answer": 1,
   "why": "l = 0 is s.",
   "x": 1
  },
  {
   "q": "The subshell with n = 4 and l = 1 is:",
   "options": [
    "1s",
    "4d",
    "3p",
    "4p"
   ],
   "answer": 3,
   "why": "l = 1 is p.",
   "x": 1
  },
  {
   "q": "The subshell with n = 4 and l = 2 is:",
   "options": [
    "2s",
    "4d",
    "4f",
    "3d"
   ],
   "answer": 1,
   "why": "l = 2 is d.",
   "x": 1
  },
  {
   "q": "The subshell with n = 4 and l = 3 is:",
   "options": [
    "4s",
    "3f",
    "4f",
    "3s"
   ],
   "answer": 2,
   "why": "l = 3 is f.",
   "x": 1
  },
  {
   "q": "The subshell with n = 5 and l = 2 is:",
   "options": [
    "2p",
    "5d",
    "5f",
    "4d"
   ],
   "answer": 1,
   "why": "l = 2 is d.",
   "x": 1
  },
  {
   "q": "The subshell with n = 5 and l = 3 is:",
   "options": [
    "3p",
    "4f",
    "5f",
    "5s"
   ],
   "answer": 2,
   "why": "l = 3 is f.",
   "x": 1
  },
  {
   "q": "Is the set (n = 2, l = 1, mₗ = 0, mₛ = +½) allowed?",
   "options": [
    "No",
    "Yes",
    "Only in an excited state",
    "Only for hydrogen"
   ],
   "answer": 1,
   "why": "Allowed: 0 ≤ l ≤ n − 1 and −l ≤ mₗ ≤ +l.",
   "x": 1
  },
  {
   "q": "Is the set (n = 1, l = 0, mₗ = 0, mₛ = −½) allowed?",
   "options": [
    "No",
    "Only in an excited state",
    "Only for hydrogen",
    "Yes"
   ],
   "answer": 3,
   "why": "Allowed: 0 ≤ l ≤ n − 1 and −l ≤ mₗ ≤ +l.",
   "x": 1
  },
  {
   "q": "Is the set (n = 3, l = 2, mₗ = −2, mₛ = +½) allowed?",
   "options": [
    "No",
    "Yes",
    "Only for hydrogen",
    "Only in an excited state"
   ],
   "answer": 1,
   "why": "Allowed: 0 ≤ l ≤ n − 1 and −l ≤ mₗ ≤ +l.",
   "x": 1
  },
  {
   "q": "Is the set (n = 4, l = 3, mₗ = 3, mₛ = −½) allowed?",
   "options": [
    "No",
    "Only for hydrogen",
    "Yes",
    "Only in an excited state"
   ],
   "answer": 2,
   "why": "Allowed: 0 ≤ l ≤ n − 1 and −l ≤ mₗ ≤ +l.",
   "x": 1
  },
  {
   "q": "Is the set (n = 3, l = 1, mₗ = −1, mₛ = +½) allowed?",
   "options": [
    "Only in an excited state",
    "No",
    "Yes",
    "Only for hydrogen"
   ],
   "answer": 2,
   "why": "Allowed: 0 ≤ l ≤ n − 1 and −l ≤ mₗ ≤ +l.",
   "x": 1
  },
  {
   "q": "Is the set (n = 2, l = 0, mₗ = 0, mₛ = +½) allowed?",
   "options": [
    "Only in an excited state",
    "Yes",
    "Only for hydrogen",
    "No"
   ],
   "answer": 1,
   "why": "Allowed: 0 ≤ l ≤ n − 1 and −l ≤ mₗ ≤ +l.",
   "x": 1
  },
  {
   "q": "Is the set (n = 2, l = 2, mₗ = 0, mₛ = +½) allowed?",
   "options": [
    "No",
    "Only for hydrogen",
    "Only in an excited state",
    "Yes"
   ],
   "answer": 0,
   "why": "Not allowed: l must be ≤ n − 1.",
   "x": 1
  },
  {
   "q": "Is the set (n = 1, l = 1, mₗ = 0, mₛ = +½) allowed?",
   "options": [
    "No",
    "Yes",
    "Only in an excited state",
    "Only for hydrogen"
   ],
   "answer": 0,
   "why": "Not allowed: l must be ≤ n − 1.",
   "x": 1
  },
  {
   "q": "Is the set (n = 3, l = 1, mₗ = 2, mₛ = −½) allowed?",
   "options": [
    "Only in an excited state",
    "No",
    "Only for hydrogen",
    "Yes"
   ],
   "answer": 1,
   "why": "Not allowed: mₗ must lie between −l and +l.",
   "x": 1
  },
  {
   "q": "Is the set (n = 2, l = 1, mₗ = −2, mₛ = +½) allowed?",
   "options": [
    "Only in an excited state",
    "Yes",
    "No",
    "Only for hydrogen"
   ],
   "answer": 2,
   "why": "Not allowed: mₗ must lie between −l and +l.",
   "x": 1
  },
  {
   "q": "Is the set (n = 3, l = 3, mₗ = 0, mₛ = +½) allowed?",
   "options": [
    "No",
    "Only in an excited state",
    "Yes",
    "Only for hydrogen"
   ],
   "answer": 0,
   "why": "Not allowed: l must be ≤ n − 1.",
   "x": 1
  },
  {
   "q": "Is the set (n = 4, l = 2, mₗ = 3, mₛ = −½) allowed?",
   "options": [
    "Yes",
    "No",
    "Only for hydrogen",
    "Only in an excited state"
   ],
   "answer": 1,
   "why": "Not allowed: mₗ must lie between −l and +l.",
   "x": 1
  },
  {
   "q": "Is the set (n = 0, l = 0, mₗ = 0, mₛ = +½) allowed?",
   "options": [
    "Only for hydrogen",
    "Yes",
    "No",
    "Only in an excited state"
   ],
   "answer": 2,
   "why": "n must be at least 1.",
   "x": 1
  },
  {
   "q": "Is the set (n = 3, l = 0, mₗ = 1, mₛ = +½) allowed?",
   "options": [
    "Only for hydrogen",
    "Only in an excited state",
    "No",
    "Yes"
   ],
   "answer": 2,
   "why": "Not allowed: mₗ must lie between −l and +l.",
   "x": 1
  },
  {
   "q": "How many electrons can a s subshell hold at most?",
   "options": [
    "2",
    "1",
    "4",
    "6"
   ],
   "answer": 0,
   "why": "2(2l + 1).",
   "x": 1
  },
  {
   "q": "How many electrons can a p subshell hold at most?",
   "options": [
    "6",
    "10",
    "8",
    "3"
   ],
   "answer": 0,
   "why": "2(2l + 1).",
   "x": 1
  },
  {
   "q": "How many electrons can a d subshell hold at most?",
   "options": [
    "10",
    "14",
    "5",
    "12"
   ],
   "answer": 0,
   "why": "2(2l + 1).",
   "x": 1
  },
  {
   "q": "How many electrons can a f subshell hold at most?",
   "options": [
    "14",
    "18",
    "7",
    "16"
   ],
   "answer": 0,
   "why": "2(2l + 1).",
   "x": 1
  },
  {
   "q": "De Broglie associates with a moving particle a wavelength:",
   "options": [
    "λ = m·v / h",
    "λ = c / h",
    "λ = h·ν",
    "λ = h / (m·v)"
   ],
   "answer": 3,
   "notes": [
    "Wrong: The formula is inverted.",
    "Wrong: c / h mixes the speed of light with Planck's constant; not de Broglie.",
    "Wrong: h·ν is the energy of a photon, E = hν.",
    "Correct: λ = h divided by the momentum m·v."
   ],
   "why": "De Broglie: any moving particle has a wavelength λ = h / (m·v), with m·v its momentum.",
   "x": 1
  },
  {
   "q": "The square of the wave function ψ² is proportional to:",
   "options": [
    "The probability of finding the electron",
    "The energy",
    "The electron's charge",
    "The orbit radius"
   ],
   "answer": 0,
   "notes": [
    "Correct: ψ² gives the probability of presence.",
    "Wrong: Energy comes from solving the equation, not from ψ².",
    "Wrong: The charge of the electron is constant.",
    "Wrong: Quantum mechanics has no fixed orbit radius."
   ],
   "why": "ψ² is proportional to the probability of finding the electron at a point (the probability density).",
   "x": 1
  },
  {
   "q": "The region where finding the electron is almost certain is called:",
   "options": [
    "A shell",
    "An atomic orbital",
    "A nucleus",
    "An orbit"
   ],
   "answer": 1,
   "notes": [
    "Wrong: A shell is a group of orbitals with the same n.",
    "Correct: The orbital is the high-probability region around the nucleus.",
    "Wrong: The nucleus holds protons and neutrons.",
    "Wrong: Orbits are Bohr's fixed paths, replaced by orbitals."
   ],
   "why": "An atomic orbital is the region of space where the probability of finding the electron is very high.",
   "x": 1
  },
  {
   "q": "The principal quantum number n describes:",
   "options": [
    "The shape only",
    "The orientation",
    "The spin",
    "The shell"
   ],
   "answer": 3,
   "notes": [
    "Wrong: Shape is l.",
    "Wrong: Orientation is mₗ.",
    "Wrong: Spin is mₛ.",
    "Correct: n gives the shell: its size and main energy level."
   ],
   "why": "n gives the shell: its size and main energy level.",
   "x": 1
  },
  {
   "q": "The azimuthal quantum number l describes:",
   "options": [
    "The subshell shape",
    "The shell",
    "The orientation",
    "The spin"
   ],
   "answer": 0,
   "notes": [
    "Correct: l, from 0 to n − 1, gives the subshell and its shape: s, p, d, f.",
    "Wrong: The shell is n.",
    "Wrong: Orientation is mₗ.",
    "Wrong: Spin is mₛ."
   ],
   "why": "l, from 0 to n − 1, gives the subshell and its shape: s, p, d, f.",
   "x": 1
  },
  {
   "q": "The magnetic quantum number mₗ gives:",
   "options": [
    "The energy level",
    "The spin",
    "The shape",
    "The orientation and number of orbitals"
   ],
   "answer": 3,
   "notes": [
    "Wrong: The energy level is mainly n.",
    "Wrong: Spin is mₛ.",
    "Wrong: Shape is l.",
    "Correct: mₗ gives orientation and the number of orbitals."
   ],
   "why": "mₗ runs from −l to +l: it gives the orientation of the orbitals and their number, 2l + 1.",
   "x": 1
  },
  {
   "q": "The spin quantum number mₛ can be:",
   "options": [
    "Any integer",
    "0 or 1",
    "−1, 0 or +1",
    "+½ or −½"
   ],
   "answer": 3,
   "notes": [
    "Wrong: Spin is not an integer.",
    "Wrong: Spin takes half values.",
    "Wrong: −1, 0, +1 are the mₗ values for l = 1.",
    "Correct: The spin quantum number has only two values: +½ or −½."
   ],
   "why": "The spin quantum number has only two values: +½ or −½.",
   "x": 1
  },
  {
   "q": "Schrödinger described electrons by:",
   "options": [
    "A wave function ψ(x, y, z)",
    "Planck's constant only",
    "Fixed orbits",
    "The Rydberg formula"
   ],
   "answer": 0,
   "why": "1926.",
   "x": 1
  },
  {
   "q": "Heisenberg's uncertainty principle is written:",
   "options": [
    "Δx · Δp ≥ h/2π",
    "λ = h/mv",
    "E = hν",
    "mvr = nh/2π"
   ],
   "answer": 0,
   "notes": [
    "Correct: Position and momentum uncertainties: Δx · Δp ≥ h/2π.",
    "Wrong: λ = h/mv is de Broglie.",
    "Wrong: E = hν is Planck's photon energy.",
    "Wrong: mvr = nh/2π is Bohr's quantisation."
   ],
   "why": "Heisenberg: position and momentum cannot both be known exactly; Δx · Δp ≥ h/2π.",
   "x": 1
  },
  {
   "q": "Why is there no 2d subshell?",
   "options": [
    "Because n must be odd",
    "Because l can only go up to n − 1 = 1",
    "Because d needs 10 electrons",
    "Because 2d is too high in energy"
   ],
   "answer": 1,
   "notes": [
    "Wrong: n can be any positive integer.",
    "Correct: For n = 2, l can only be 0 or 1; d needs l = 2.",
    "Wrong: Capacity does not decide whether a subshell exists.",
    "Wrong: It does not exist at all, whatever its energy."
   ],
   "why": "l runs from 0 to n − 1. For n = 2, l is 0 (s) or 1 (p); a d subshell needs l = 2, so it starts at n = 3.",
   "x": 1
  },
  {
   "q": "How many orbitals does a s subshell contain?",
   "options": [
    "1",
    "3",
    "0",
    "2"
   ],
   "answer": 0,
   "why": "2l + 1 orbitals.",
   "x": 1
  },
  {
   "q": "How many orbitals does a p subshell contain?",
   "options": [
    "6",
    "2",
    "5",
    "3"
   ],
   "answer": 3,
   "why": "2l + 1 orbitals.",
   "x": 1
  },
  {
   "q": "How many orbitals does a d subshell contain?",
   "options": [
    "10",
    "3",
    "5",
    "7"
   ],
   "answer": 2,
   "why": "2l + 1 orbitals.",
   "x": 1
  },
  {
   "q": "How many orbitals does a f subshell contain?",
   "options": [
    "14",
    "9",
    "7",
    "4"
   ],
   "answer": 2,
   "why": "2l + 1 orbitals.",
   "x": 1
  },
  {
   "q": "What is the maximum number of electrons with n = 2 and l = 1?",
   "options": [
    "3",
    "6",
    "8",
    "7"
   ],
   "answer": 1,
   "why": "2(2l + 1).",
   "x": 1
  },
  {
   "q": "What is the maximum number of electrons with n = 3 and l = 2?",
   "options": [
    "18",
    "11",
    "10",
    "5"
   ],
   "answer": 2,
   "why": "2(2l + 1).",
   "x": 1
  },
  {
   "q": "What is the maximum number of electrons with n = 4 and l = 3?",
   "options": [
    "15",
    "14",
    "7",
    "32"
   ],
   "answer": 1,
   "why": "2(2l + 1).",
   "x": 1
  },
  {
   "q": "What is the maximum number of electrons with n = 3 and l = 1?",
   "options": [
    "6",
    "3",
    "18",
    "4"
   ],
   "answer": 0,
   "why": "2(2l + 1).",
   "x": 1
  },
  {
   "q": "What is the maximum number of electrons with n = 4 and l = 0?",
   "options": [
    "32",
    "2",
    "1",
    "4"
   ],
   "answer": 1,
   "why": "2(2l + 1).",
   "x": 1
  },
  {
   "q": "What is the maximum number of electrons with n = 5 and l = 1?",
   "options": [
    "7",
    "50",
    "3",
    "6"
   ],
   "answer": 3,
   "why": "2(2l + 1).",
   "x": 1
  },
  {
   "q": "How many electrons can have n = 2 and mₛ = +½?",
   "options": [
    "2",
    "8",
    "5",
    "4"
   ],
   "answer": 3,
   "why": "One per orbital: n² orbitals.",
   "x": 1
  },
  {
   "q": "How many electrons can have n = 3 and mₛ = +½?",
   "options": [
    "18",
    "10",
    "3",
    "9"
   ],
   "answer": 3,
   "why": "One per orbital: n² orbitals.",
   "x": 1
  },
  {
   "q": "How many electrons can have n = 4 and mₛ = +½?",
   "options": [
    "17",
    "4",
    "32",
    "16"
   ],
   "answer": 3,
   "why": "One per orbital: n² orbitals.",
   "x": 1
  },
  {
   "q": "Is the set (n = 5, l = 4, mₗ = −4, mₛ = +½) allowed?",
   "options": [
    "Only for hydrogen",
    "Only in an excited state",
    "No",
    "Yes"
   ],
   "answer": 3,
   "why": "Allowed.",
   "x": 1
  },
  {
   "q": "Is the set (n = 2, l = 1, mₗ = 1, mₛ = −½) allowed?",
   "options": [
    "No",
    "Yes",
    "Only for hydrogen",
    "Only in an excited state"
   ],
   "answer": 1,
   "why": "Allowed.",
   "x": 1
  },
  {
   "q": "Is the set (n = 4, l = 1, mₗ = 0, mₛ = +½) allowed?",
   "options": [
    "Only in an excited state",
    "Only for hydrogen",
    "Yes",
    "No"
   ],
   "answer": 2,
   "why": "Allowed.",
   "x": 1
  },
  {
   "q": "Is the set (n = 3, l = 2, mₗ = 3, mₛ = +½) allowed?",
   "options": [
    "Yes",
    "Only in an excited state",
    "No",
    "Only for hydrogen"
   ],
   "answer": 2,
   "why": "mₗ must be between −l and +l.",
   "x": 1
  },
  {
   "q": "Is the set (n = 5, l = 5, mₗ = 0, mₛ = −½) allowed?",
   "options": [
    "Only for hydrogen",
    "Yes",
    "Only in an excited state",
    "No"
   ],
   "answer": 3,
   "why": "l must be ≤ n − 1.",
   "x": 1
  },
  {
   "q": "Is the set (n = 2, l = 1, mₗ = 0, mₛ = +1) allowed?",
   "options": [
    "Only for hydrogen",
    "No",
    "Only in an excited state",
    "Yes"
   ],
   "answer": 1,
   "why": "mₛ can only be ±½.",
   "x": 1
  },
  {
   "q": "How many angular nodes does an orbital with l = 0 have?",
   "options": [
    "0",
    "5",
    "3",
    "1"
   ],
   "answer": 0,
   "why": "The number of angular nodes equals l.",
   "x": 1
  },
  {
   "q": "How many angular nodes does an orbital with l = 1 have?",
   "options": [
    "1",
    "2",
    "0",
    "3"
   ],
   "answer": 0,
   "why": "The number of angular nodes equals l.",
   "x": 1
  },
  {
   "q": "How many angular nodes does an orbital with l = 2 have?",
   "options": [
    "1",
    "3",
    "5",
    "2"
   ],
   "answer": 3,
   "why": "The number of angular nodes equals l.",
   "x": 1
  },
  {
   "q": "How many angular nodes does an orbital with l = 3 have?",
   "options": [
    "2",
    "7",
    "3",
    "4"
   ],
   "answer": 2,
   "why": "The number of angular nodes equals l.",
   "x": 1
  },
  {
   "q": "Two electrons in the same orbital must differ in:",
   "options": [
    "n",
    "mₗ",
    "l",
    "mₛ"
   ],
   "answer": 3,
   "why": "Pauli exclusion principle.",
   "x": 1
  },
  {
   "q": "The number of subshells in shell n is:",
   "options": [
    "2n²",
    "n − 1",
    "n²",
    "n"
   ],
   "answer": 3,
   "notes": [
    "Wrong: 2n² is the number of electrons a shell can hold.",
    "Wrong: l goes from 0 to n − 1, which is n values.",
    "Wrong: n² is the number of orbitals in the shell.",
    "Correct: Shell n has n subshells, l = 0 to n − 1."
   ],
   "why": "Shell n has n subshells, l = 0 to n − 1.",
   "x": 1
  },
  {
   "q": "As n increases, the electron is:",
   "options": [
    "Farther from the nucleus with higher energy",
    "Closer to the nucleus",
    "Unchanged",
    "Lower in energy"
   ],
   "answer": 0,
   "notes": [
    "Correct: Higher n means farther and higher in energy.",
    "Wrong: It moves away from the nucleus.",
    "Wrong: The size and energy change with n.",
    "Wrong: Energy rises with n."
   ],
   "why": "Higher n: a bigger shell, the electron farther from the nucleus and at higher energy.",
   "x": 1
  },
  {
   "q": "Absorption of energy by an electron raises:",
   "options": [
    "n",
    "A",
    "mₛ",
    "Z"
   ],
   "answer": 0,
   "notes": [
    "Correct: The electron moves to a higher n.",
    "Wrong: The mass number A belongs to the nucleus.",
    "Wrong: Spin does not rise with absorbed energy.",
    "Wrong: Z, the number of protons, does not change."
   ],
   "why": "Absorbing energy promotes the electron to a higher shell: n increases.",
   "x": 1
  },
  {
   "q": "The number of orbitals in a subshell is:",
   "options": [
    "2l + 1",
    "l + 1",
    "n²",
    "2l"
   ],
   "answer": 0,
   "notes": [
    "Correct: A subshell has 2l + 1 orbitals: s 1, p 3, d 5, f 7.",
    "Wrong: l + 1 gives 2 for p instead of 3.",
    "Wrong: n² counts all orbitals in a shell.",
    "Wrong: 2l gives 0 for s, but s has one orbital."
   ],
   "why": "A subshell has 2l + 1 orbitals: s 1, p 3, d 5, f 7.",
   "x": 1
  },
  {
   "q": "Quantum mechanics replaced the idea of a trajectory with:",
   "options": [
    "Fixed circular orbits",
    "The probability of presence of the electron",
    "Electron clouds of fixed shape and path",
    "Elliptical orbits"
   ],
   "answer": 1,
   "notes": [
    "Wrong: Fixed circular orbits were Bohr's model.",
    "Correct: Only probabilities of presence remain.",
    "Wrong: A cloud is a probability, not a fixed path.",
    "Wrong: Elliptical orbits were Sommerfeld's refinement of Bohr."
   ],
   "why": "Quantum mechanics gives up exact trajectories: it gives the probability of presence of the electron.",
   "x": 1
  },
  {
   "q": "Which quantum number determines the magnetic behaviour of an electron?",
   "options": [
    "n",
    "l",
    "mₛ",
    "mₗ only"
   ],
   "answer": 2,
   "notes": [
    "Wrong: n sets the shell.",
    "Wrong: l sets the subshell shape.",
    "Correct: Spin gives the electron its own magnetic moment.",
    "Wrong: mₗ orients orbitals, but the electron's own magnetism comes from spin."
   ],
   "why": "The spin, mₛ = +½ or −½, makes each electron behave like a tiny magnet; unpaired spins give paramagnetism.",
   "x": 1
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "De Broglie relation?",
   "back": "λ = h / (m·v): matter (e.g. an electron) has an associated wavelength."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Heisenberg uncertainty principle?",
   "back": "Position and momentum cannot both be known exactly: Δx·Δp ≥ h/2π; hence probability of presence, not trajectory."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Wave function and orbital?",
   "back": "Schrödinger (1926): ψ(x, y, z) describes the electron; ψ² ∝ probability of presence; the orbital is where the electron is found."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Principal quantum number n?",
   "back": "Integer ≥ 1; shell; larger n = farther from nucleus, larger size, higher energy."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Azimuthal quantum number l?",
   "back": "0 to n − 1; subshell shape: 0 s, 1 p, 2 d, 3 f."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Magnetic quantum number mₗ?",
   "back": "−l to +l; orbital orientation; 2l + 1 orbitals per subshell."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Spin quantum number mₛ?",
   "back": "+½ (↑) or −½ (↓), independent of n, l, mₗ."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Capacity of subshells?",
   "back": "2 electrons per orbital: s 2, p 6, d 10, f 14; n = 4 has 4s, 4p, 4d, 4f."
  },
  {
   "id": "img-n",
   "type": "image",
   "target": "n",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Principal quantum number n. Positive integer ≥ 1; larger n = farther from nucleus, bigger atom, higher energy; n = 1 is the innermost shell."
  },
  {
   "id": "img-l",
   "type": "image",
   "target": "l",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Azimuthal number l. 0 to n−1: l = 0 s, 1 p, 2 d, 3 f; sets orbital shape and number of angular nodes."
  },
  {
   "id": "img-ml",
   "type": "image",
   "target": "ml",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Magnetic number mₗ. From −l to +l: gives orbital orientation and number of orbitals (2l + 1) in a subshell."
  },
  {
   "id": "img-ms",
   "type": "image",
   "target": "ms",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Spin number mₛ. +½ (spin up) or −½ (spin down); independent of n, l, mₗ."
  },
  {
   "id": "img-orb",
   "type": "image",
   "target": "orb",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Orbital. ψ² is proportional to the probability of finding the electron; the orbital is the volume where it is found."
  },
  {
   "id": "img-pauli",
   "type": "image",
   "target": "pauli",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Exclusion. Each orbital holds at most 2 electrons of opposite spin (Pauli exclusion principle)."
  }
 ],
 "deeper": [
  {
   "title": "Why an electron has no path",
   "html": "<p>To trace a path you need position and speed at every instant. Heisenberg showed that for a particle as light as an electron, measuring one precisely disturbs the other, so both can never be known together. Chemists therefore describe where an electron is likely to be, the orbital, rather than where it goes.</p><p class='src'>Source: the lecture's uncertainty principle and probability slides.</p>"
  },
  {
   "title": "Why there is no 2d orbital",
   "html": "<p>The azimuthal number l can only go up to n − 1. For the second shell (n = 2), l can be 0 or 1, so only 2s and 2p exist. d orbitals (l = 2) first appear in the third shell. This rule explains the shape of the periodic table: its blocks follow the subshells available at each n.</p><p class='src'>Source: the lecture's azimuthal quantum number slides.</p>"
  }
 ],
 "resources": [
  {
   "title": "Quantum numbers (Chemistry LibreTexts)",
   "url": "https://chem.libretexts.org/",
   "kind": "Website",
   "why": "Search 'quantum numbers' for worked examples.",
   "note": ""
  },
  {
   "title": "Electron configurations and orbitals (Khan Academy)",
   "url": "https://www.khanacademy.org/science/chemistry/electronic-structure-of-atoms",
   "kind": "Website",
   "why": "Orbitals, quantum numbers, configurations.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Quantum numbers (Chemistry LibreTexts)",
   "url": "https://chem.libretexts.org/"
  },
  {
   "name": "Electron configurations and orbitals (Khan Academy)",
   "url": "https://www.khanacademy.org/science/chemistry/electronic-structure-of-atoms"
  }
 ],
 "verified": "22 Sep 2026"
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["chem1-configuration"] = {
 "id": "chem1-configuration",
 "subject": "chem1",
 "group": "General chemistry",
 "title": "Atomic orbitals and electron configuration",
 "sourceFile": "Lecture 4 - General Chemistry (2025-2026) (General Chemistry, Prof. Tarik Ouchbani)",
 "sourceUrl": "https://drive.google.com/file/d/1XpdQB7tRgircTkdh-0DB09lDUtbzhEv1/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "The big picture",
   "html": "<p>This lecture turns quantum numbers into pictures and rules: the shapes of <strong>s, p, d, f orbitals</strong>, and how electrons fill them to give each element's <strong>electron configuration</strong>, which determines valency, family properties and atomic spectra.</p>"
  },
  {
   "id": "s1",
   "title": "Orbital shapes",
   "html": "<p><strong>s orbitals</strong> are <strong>spherical</strong> around the nucleus; 1s is closest, 2s, 3s, 4s are progressively farther out (s electrons penetrate close to the nucleus, which slightly lowers their energy). <strong>p orbitals</strong> appear from n = 2: three equivalent orbitals at right angles, <strong>pₓ, p<sub>y</sub>, p<sub>z</sub></strong> (a p orbital is the region with a 95% chance of finding the electron). From n = 3 there are five <strong>d</strong> orbitals (complex shapes), and from n = 4 seven <strong>f</strong> orbitals. Orbitals per level: n = 1: 1; n = 2: 4; n = 3: 9; n = 4: 16 (n²).</p>"
  },
  {
   "id": "s2",
   "title": "Writing configurations",
   "html": "<p>Notation: shell number + subshell letter + electrons as a superscript, e.g. <strong>1s²</strong> ('one s two'). Maximum per <strong>shell = 2n²</strong> (2, 8, 18, 32); per <strong>subshell = 2(2l + 1)</strong>: s 2, p 6, d 10, f 14. Examples: <strong>Na (Z = 11): 1s² 2s² 2p⁶ 3s¹</strong>; <strong>Mg (Z = 12): 1s² 2s² 2p⁶ 3s²</strong>. 'Electrons in boxes' show each orbital as a box with arrows (↑↓) for spins. Configurations help determine <strong>valency</strong>, predict <strong>group properties</strong> (similar configurations → similar properties) and interpret <strong>spectra</strong>.</p>"
  },
  {
   "id": "s3",
   "title": "Filling rules",
   "html": "<p><strong>Aufbau principle</strong> ('build up'): electrons occupy lower-energy orbitals first; energy follows <strong>n + l</strong> (at equal n + l, lower n first): <strong>1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, 5p, 6s, 4f, 5d, 6p, 7s, 5f, 6d, 7p</strong>. Exceptions such as <strong>chromium and copper</strong> are explained by the extra stability of half-filled or completely filled subshells (Cr: …3d⁵ 4s¹; Cu: …3d¹⁰ 4s¹). <strong>Pauli exclusion principle</strong>: at most <strong>two electrons per orbital, with opposite spins</strong>; no two electrons share all four quantum numbers. <strong>Hund's rule</strong> (maximum multiplicity): in a subshell, every orbital is <strong>singly occupied first</strong>, with <strong>parallel spins</strong>, before any pairing. Examples: <strong>N (Z = 7): 1s² 2s² 2p³</strong> with three unpaired 2p electrons; <strong>O (Z = 8): 1s² 2s² 2p⁴</strong> with one paired and two unpaired 2p electrons.</p>"
  }
 ],
 "exam": [
  "s spherical; p: three orbitals px, py, pz at right angles; d five; f seven.",
  "Orbitals per shell = n²; electrons per shell = 2n².",
  "Subshell capacity 2(2l + 1): s 2, p 6, d 10, f 14.",
  "Notation 1s² = 'one s two'.",
  "Na: 1s² 2s² 2p⁶ 3s¹; Mg: 1s² 2s² 2p⁶ 3s².",
  "Aufbau: fill by increasing n + l; 4s before 3d.",
  "Exceptions: Cr 3d⁵4s¹, Cu 3d¹⁰4s¹.",
  "Pauli: max 2 electrons of opposite spin per orbital.",
  "Hund: singly fill each orbital with parallel spins before pairing.",
  "N: 2p³ (3 unpaired); O: 2p⁴ (2 unpaired)."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Filling order of subshells (Aufbau, n + l rule)",
   "caption": "Lowest energy first. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"240\" y1=\"70\" x2=\"280\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"480\" y1=\"70\" x2=\"520\" y2=\"70\"/>",
   "parts": {
    "a": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"40\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "1s → 2s → 2p",
      "→ 3s → 3p"
     ],
     "lx": 140.0,
     "ly": 68.0
    },
    "b": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"280\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "→ 4s → 3d",
      "(4s before 3d)"
     ],
     "lx": 380.0,
     "ly": 68.0
    },
    "c": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"520\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "→ 4p → 5s → 4d",
      "→ 5p → 6s → 4f…"
     ],
     "lx": 620.0,
     "ly": 68.0
    },
    "pauli": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"40\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Pauli: ≤ 2 electrons,",
      "opposite spins"
     ],
     "lx": 140.0,
     "ly": 198.0
    },
    "hund": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"280\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Hund: fill each orbital",
      "singly first, same spin"
     ],
     "lx": 380.0,
     "ly": 198.0
    },
    "exc": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"520\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Exceptions: Cr, Cu",
      "(half/full d subshell)"
     ],
     "lx": 620.0,
     "ly": 198.0
    }
   },
   "arrows": {
    "a": [
     {
      "t": [
       40.0,
       48.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "b": [
     {
      "t": [
       280.0,
       48.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "c": [
     {
      "t": [
       520.0,
       48.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "pauli": [
     {
      "t": [
       40.0,
       178.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "hund": [
     {
      "t": [
       280.0,
       178.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "exc": [
     {
      "t": [
       520.0,
       178.0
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
   "root": "Electron configuration",
   "branches": [
    [
     "Orbitals",
     [
      "s: sphere",
      "p: px, py, pz",
      "d: 5",
      "f: 7"
     ]
    ],
    [
     "Capacity",
     [
      "Shell 2n²",
      "Subshell 2(2l+1)"
     ]
    ],
    [
     "Rules",
     [
      "Aufbau (n + l)",
      "Pauli",
      "Hund"
     ]
    ],
    [
     "Examples",
     [
      "Na 3s¹",
      "Mg 3s²",
      "N 2p³",
      "O 2p⁴",
      "Cr, Cu exceptions"
     ]
    ]
   ]
  }
 },
 "mcqs": [
  {
   "q": "What is the shape of an s orbital?",
   "options": [
    "Cloverleaf",
    "Dumbbell",
    "Ring",
    "Spherical"
   ],
   "answer": 3,
   "why": "Around the nucleus."
  },
  {
   "q": "How many p orbitals exist in a given shell (n ≥ 2)?",
   "options": [
    "5",
    "7",
    "3",
    "1"
   ],
   "answer": 2,
   "why": "px, py, pz."
  },
  {
   "q": "The d orbitals first appear at:",
   "options": [
    "n = 4",
    "n = 2",
    "n = 1",
    "n = 3"
   ],
   "answer": 3,
   "why": "Five d orbitals.",
   "slides": [
    {
     "src": "files/slides/chem1-configuration/08.jpg",
     "lec": "Atomic orbitals and electron",
     "n": 8
    }
   ]
  },
  {
   "q": "How many orbitals are in the n = 3 level?",
   "options": [
    "3",
    "18",
    "9",
    "4"
   ],
   "answer": 2,
   "why": "n² = 9: one 3s, three 3p, five 3d.",
   "slides": [
    {
     "src": "files/slides/chem1-configuration/05.jpg",
     "lec": "Atomic orbitals and electron",
     "n": 5
    },
    {
     "src": "files/slides/chem1-configuration/08.jpg",
     "lec": "Atomic orbitals and electron",
     "n": 8
    }
   ]
  },
  {
   "q": "The maximum number of electrons in shell n is:",
   "options": [
    "2n²",
    "2(2l + 1)",
    "n²",
    "2l + 1"
   ],
   "answer": 0,
   "why": "2, 8, 18, 32."
  },
  {
   "q": "The electron configuration of sodium (Z = 11) is:",
   "options": [
    "1s² 2s² 2p⁶ 3p¹",
    "1s² 2s² 2p⁶ 3s¹",
    "1s² 2s² 2p⁷",
    "1s² 2s⁸ 3s¹"
   ],
   "answer": 1,
   "why": "One valence electron.",
   "slides": [
    {
     "src": "files/slides/chem1-configuration/10.jpg",
     "lec": "Atomic orbitals and electron",
     "n": 10
    }
   ]
  },
  {
   "q": "'1s²' is read as:",
   "options": [
    "One s squared",
    "One s two",
    "Two s one",
    "One squared s"
   ],
   "answer": 1,
   "why": "The superscript counts electrons.",
   "slides": [
    {
     "src": "files/slides/chem1-configuration/07.jpg",
     "lec": "Atomic orbitals and electron",
     "n": 7
    },
    {
     "src": "files/slides/chem1-configuration/14.jpg",
     "lec": "Atomic orbitals and electron",
     "n": 14
    }
   ]
  },
  {
   "q": "According to the Aufbau principle, which fills first?",
   "options": [
    "Both 3d and 4p",
    "3d",
    "4p",
    "4s"
   ],
   "answer": 3,
   "why": "4s has lower n + l (4) than 3d (5).",
   "slides": [
    {
     "src": "files/slides/chem1-configuration/15.jpg",
     "lec": "Atomic orbitals and electron",
     "n": 15
    }
   ]
  },
  {
   "q": "Orbital energy order in the Aufbau rule follows:",
   "options": [
    "n only",
    "n + l",
    "mₗ",
    "l only"
   ],
   "answer": 1,
   "why": "Lower n first when n + l is equal.",
   "slides": [
    {
     "src": "files/slides/chem1-configuration/15.jpg",
     "lec": "Atomic orbitals and electron",
     "n": 15
    }
   ]
  },
  {
   "q": "Which elements are classic exceptions to the Aufbau order?",
   "options": [
    "Cr and Cu",
    "He and Ne",
    "N and O",
    "Na and Mg"
   ],
   "answer": 0,
   "why": "Half-filled or full d subshells.",
   "slides": [
    {
     "src": "files/slides/chem1-configuration/17.jpg",
     "lec": "Atomic orbitals and electron",
     "n": 17
    }
   ]
  },
  {
   "q": "The Pauli exclusion principle limits each orbital to:",
   "options": [
    "2 electrons of opposite spin",
    "2 electrons of the same spin",
    "6 electrons",
    "1 electron"
   ],
   "answer": 0,
   "why": "No two share all four numbers.",
   "slides": [
    {
     "src": "files/slides/chem1-configuration/18.jpg",
     "lec": "Atomic orbitals and electron",
     "n": 18
    }
   ]
  },
  {
   "q": "Hund's rule states that in a subshell electrons:",
   "options": [
    "Have random spins",
    "Fill the highest energy first",
    "Pair up first",
    "Fill singly, parallel spins"
   ],
   "answer": 3,
   "why": "Maximum multiplicity.",
   "slides": [
    {
     "src": "files/slides/chem1-configuration/18.jpg",
     "lec": "Atomic orbitals and electron",
     "n": 18
    }
   ]
  },
  {
   "q": "How many unpaired electrons does nitrogen (1s² 2s² 2p³) have?",
   "options": [
    "1",
    "5",
    "0",
    "3"
   ],
   "answer": 3,
   "why": "One in each 2p orbital."
  },
  {
   "q": "Magnesium (Z = 12) has the configuration:",
   "options": [
    "1s² 2s² 2p⁶ 3s²",
    "1s² 2s² 2p⁶ 3p²",
    "1s² 2s² 2p⁸",
    "1s² 2s² 2p⁶ 3s¹ 3p¹"
   ],
   "answer": 0,
   "why": "Two valence electrons.",
   "slides": [
    {
     "src": "files/slides/chem1-configuration/10.jpg",
     "lec": "Atomic orbitals and electron",
     "n": 10
    }
   ]
  },
  {
   "q": "Which element is at the arrow?",
   "target": "a",
   "options": [
    "4s before 3d",
    "First subshells",
    "Continuing order",
    "Pauli exclusion"
   ],
   "answer": 1,
   "why": "The arrow points to: First subshells. Order by increasing n + l; at equal n + l, lower n first."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "b",
   "options": [
    "Hund's rule",
    "First subshells",
    "4s before 3d",
    "Pauli exclusion"
   ],
   "answer": 2,
   "why": "The arrow points to: 4s before 3d. 4s (n + l = 4) fills before 3d (n + l = 5)."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "c",
   "options": [
    "Pauli exclusion",
    "Hund's rule",
    "Continuing order",
    "4s before 3d"
   ],
   "answer": 2,
   "why": "The arrow points to: Continuing order. … 4p, 5s, 4d, 5p, 6s, 4f, 5d, 6p, 7s, 5f, 6d, 7p."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "pauli",
   "options": [
    "4s before 3d",
    "Pauli exclusion",
    "Hund's rule",
    "Continuing order"
   ],
   "answer": 1,
   "why": "The arrow points to: Pauli exclusion. Two electrons in one orbital must have opposite spins; no two share all four quantum numbers."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "hund",
   "options": [
    "Hund's rule",
    "Pauli exclusion",
    "Exceptions",
    "Continuing order"
   ],
   "answer": 0,
   "why": "The arrow points to: Hund's rule. Within a subshell, each orbital gets one electron (parallel spins) before any pairing."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "exc",
   "options": [
    "First subshells",
    "Continuing order",
    "Exceptions",
    "Pauli exclusion"
   ],
   "answer": 2,
   "why": "The arrow points to: Exceptions. Chromium and copper adopt half-filled or filled 3d configurations for extra stability."
  },
  {
   "q": "The ground-state electron configuration of hydrogen (H, Z = 1) is:",
   "options": [
    "1s²",
    "1s² 2s³",
    "1s¹",
    "1s¹ 2s¹"
   ],
   "answer": 2,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of helium (He, Z = 2) is:",
   "options": [
    "1s¹",
    "1s²",
    "1s² 2s¹",
    "1s¹ 2s¹"
   ],
   "answer": 1,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of lithium (Li, Z = 3) is:",
   "options": [
    "1s²",
    "1s¹ 2s¹",
    "1s² 2s¹",
    "1s² 2s²"
   ],
   "answer": 2,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of beryllium (Be, Z = 4) is:",
   "options": [
    "1s¹ 2s²",
    "1s² 2s²",
    "1s² 2s² 2p¹",
    "1s² 2s¹"
   ],
   "answer": 1,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of boron (B, Z = 5) is:",
   "options": [
    "1s¹ 2s² 2p¹",
    "1s² 2s² 2p²",
    "1s² 2s²",
    "1s² 2s² 2p¹"
   ],
   "answer": 3,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of carbon (C, Z = 6) is:",
   "options": [
    "1s² 2s² 2p³",
    "1s² 2s² 2p²",
    "1s¹ 2s² 2p²",
    "1s² 2s² 2p¹"
   ],
   "answer": 1,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of nitrogen (N, Z = 7) is:",
   "options": [
    "1s² 2s² 2p²",
    "1s¹ 2s² 2p³",
    "1s² 2s² 2p⁴",
    "1s² 2s² 2p³"
   ],
   "answer": 3,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of oxygen (O, Z = 8) is:",
   "options": [
    "1s² 2s² 2p⁴",
    "1s¹ 2s² 2p⁴",
    "1s² 2s² 2p³",
    "1s² 2s² 2p⁵"
   ],
   "answer": 0,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of fluorine (F, Z = 9) is:",
   "options": [
    "1s² 2s² 2p⁶",
    "1s² 2s² 2p⁵",
    "1s¹ 2s² 2p⁵",
    "1s² 2s² 2p⁴"
   ],
   "answer": 1,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of neon (Ne, Z = 10) is:",
   "options": [
    "1s² 2s² 2p⁶",
    "1s¹ 2s² 2p⁶",
    "1s² 2s² 2p⁵",
    "1s² 2s² 2p⁶ 3s¹"
   ],
   "answer": 0,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of sodium (Na, Z = 11) is:",
   "options": [
    "1s¹ 2s² 2p⁶ 3s¹",
    "1s² 2s² 2p⁶ 3s²",
    "1s² 2s² 2p⁶ 3s¹",
    "1s² 2s² 2p⁶"
   ],
   "answer": 2,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of magnesium (Mg, Z = 12) is:",
   "options": [
    "1s¹ 2s² 2p⁶ 3s²",
    "1s² 2s² 2p⁶ 3s² 3p¹",
    "1s² 2s² 2p⁶ 3s¹",
    "1s² 2s² 2p⁶ 3s²"
   ],
   "answer": 3,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of aluminium (Al, Z = 13) is:",
   "options": [
    "1s² 2s² 2p⁶ 3s² 3p¹",
    "1s² 2s² 2p⁶ 3s² 3p²",
    "1s¹ 2s² 2p⁶ 3s² 3p¹",
    "1s² 2s² 2p⁶ 3s²"
   ],
   "answer": 0,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of silicon (Si, Z = 14) is:",
   "options": [
    "1s¹ 2s² 2p⁶ 3s² 3p²",
    "1s² 2s² 2p⁶ 3s² 3p³",
    "1s² 2s² 2p⁶ 3s² 3p¹",
    "1s² 2s² 2p⁶ 3s² 3p²"
   ],
   "answer": 3,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of phosphorus (P, Z = 15) is:",
   "options": [
    "1s¹ 2s² 2p⁶ 3s² 3p³",
    "1s² 2s² 2p⁶ 3s² 3p²",
    "1s² 2s² 2p⁶ 3s² 3p³",
    "1s² 2s² 2p⁶ 3s² 3p⁴"
   ],
   "answer": 2,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of sulphur (S, Z = 16) is:",
   "options": [
    "1s¹ 2s² 2p⁶ 3s² 3p⁴",
    "1s² 2s² 2p⁶ 3s² 3p⁴",
    "1s² 2s² 2p⁶ 3s² 3p⁵",
    "1s² 2s² 2p⁶ 3s² 3p³"
   ],
   "answer": 1,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of chlorine (Cl, Z = 17) is:",
   "options": [
    "1s² 2s² 2p⁶ 3s² 3p⁶",
    "1s² 2s² 2p⁶ 3s² 3p⁴",
    "1s¹ 2s² 2p⁶ 3s² 3p⁵",
    "1s² 2s² 2p⁶ 3s² 3p⁵"
   ],
   "answer": 3,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of argon (Ar, Z = 18) is:",
   "options": [
    "1s² 2s² 2p⁶ 3s² 3p⁵",
    "1s² 2s² 2p⁶ 3s² 3p⁶",
    "1s¹ 2s² 2p⁶ 3s² 3p⁶",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹"
   ],
   "answer": 1,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of potassium (K, Z = 19) is:",
   "options": [
    "1s² 2s² 2p⁶ 3s² 3p⁶",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 4s²",
    "1s¹ 2s² 2p⁶ 3s² 3p⁶ 4s¹"
   ],
   "answer": 1,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of calcium (Ca, Z = 20) is:",
   "options": [
    "1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 4s²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹ 4s²",
    "1s¹ 2s² 2p⁶ 3s² 3p⁶ 4s²"
   ],
   "answer": 1,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of scandium (Sc, Z = 21) is:",
   "options": [
    "1s¹ 2s² 2p⁶ 3s² 3p⁶ 3d¹ 4s²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 4s²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d² 4s²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹ 4s²"
   ],
   "answer": 3,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of titanium (Ti, Z = 22) is:",
   "options": [
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹ 4s²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d³ 4s²",
    "1s¹ 2s² 2p⁶ 3s² 3p⁶ 3d² 4s²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d² 4s²"
   ],
   "answer": 3,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of vanadium (V, Z = 23) is:",
   "options": [
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵ 4s¹",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d² 4s²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d³ 4s²",
    "1s¹ 2s² 2p⁶ 3s² 3p⁶ 3d³ 4s²"
   ],
   "answer": 2,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of chromium (Cr, Z = 24) is:",
   "options": [
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵ 4s²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁴ 4s²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d³ 4s²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵ 4s¹"
   ],
   "answer": 3,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p with the half-filled/filled d exception.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of manganese (Mn, Z = 25) is:",
   "options": [
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵ 4s²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶ 4s²",
    "1s¹ 2s² 2p⁶ 3s² 3p⁶ 3d⁵ 4s²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵ 4s¹"
   ],
   "answer": 0,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of iron (Fe, Z = 26) is:",
   "options": [
    "1s¹ 2s² 2p⁶ 3s² 3p⁶ 3d⁶ 4s²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵ 4s²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶ 4s²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁷ 4s²"
   ],
   "answer": 2,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of cobalt (Co, Z = 27) is:",
   "options": [
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁷ 4s²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶ 4s²",
    "1s¹ 2s² 2p⁶ 3s² 3p⁶ 3d⁷ 4s²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁸ 4s²"
   ],
   "answer": 0,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of nickel (Ni, Z = 28) is:",
   "options": [
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁸ 4s²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁷ 4s²",
    "1s¹ 2s² 2p⁶ 3s² 3p⁶ 3d⁸ 4s²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s¹"
   ],
   "answer": 0,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of copper (Cu, Z = 29) is:",
   "options": [
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s¹",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁸ 4s²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁹ 4s²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s²"
   ],
   "answer": 0,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p with the half-filled/filled d exception.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of zinc (Zn, Z = 30) is:",
   "options": [
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s²",
    "1s¹ 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s¹",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p¹"
   ],
   "answer": 0,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of gallium (Ga, Z = 31) is:",
   "options": [
    "1s¹ 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p¹",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p¹"
   ],
   "answer": 3,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of germanium (Ge, Z = 32) is:",
   "options": [
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p³",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p¹",
    "1s¹ 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p²"
   ],
   "answer": 3,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of arsenic (As, Z = 33) is:",
   "options": [
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p³",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p²",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁴",
    "1s¹ 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p³"
   ],
   "answer": 0,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of selenium (Se, Z = 34) is:",
   "options": [
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p³",
    "1s¹ 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁴",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁵",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁴"
   ],
   "answer": 3,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of bromine (Br, Z = 35) is:",
   "options": [
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶",
    "1s¹ 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁵",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁴",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁵"
   ],
   "answer": 3,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "The ground-state electron configuration of krypton (Kr, Z = 36) is:",
   "options": [
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁵",
    "1s¹ 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁴",
    "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶"
   ],
   "answer": 3,
   "why": "Aufbau order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
   "x": 1
  },
  {
   "q": "How many unpaired electrons does hydrogen (Z = 1) have in its ground state?",
   "options": [
    "1",
    "3",
    "0",
    "2"
   ],
   "answer": 0,
   "why": "Hund's rule: fill orbitals singly with parallel spins before pairing.",
   "x": 1
  },
  {
   "q": "How many unpaired electrons does boron (Z = 5) have in its ground state?",
   "options": [
    "0",
    "1",
    "2",
    "3"
   ],
   "answer": 1,
   "why": "Hund's rule: fill orbitals singly with parallel spins before pairing.",
   "x": 1
  },
  {
   "q": "How many unpaired electrons does carbon (Z = 6) have in its ground state?",
   "options": [
    "2",
    "1",
    "4",
    "3"
   ],
   "answer": 0,
   "why": "Hund's rule: fill orbitals singly with parallel spins before pairing.",
   "x": 1
  },
  {
   "q": "How many unpaired electrons does nitrogen (Z = 7) have in its ground state?",
   "options": [
    "5",
    "2",
    "3",
    "4"
   ],
   "answer": 2,
   "why": "Hund's rule: fill orbitals singly with parallel spins before pairing.",
   "x": 1
  },
  {
   "q": "How many unpaired electrons does oxygen (Z = 8) have in its ground state?",
   "options": [
    "4",
    "2",
    "3",
    "1"
   ],
   "answer": 1,
   "why": "Hund's rule: fill orbitals singly with parallel spins before pairing.",
   "x": 1
  },
  {
   "q": "How many unpaired electrons does fluorine (Z = 9) have in its ground state?",
   "options": [
    "2",
    "3",
    "0",
    "1"
   ],
   "answer": 3,
   "why": "Hund's rule: fill orbitals singly with parallel spins before pairing.",
   "x": 1
  },
  {
   "q": "How many unpaired electrons does phosphorus (Z = 15) have in its ground state?",
   "options": [
    "4",
    "2",
    "3",
    "5"
   ],
   "answer": 2,
   "why": "Hund's rule: fill orbitals singly with parallel spins before pairing.",
   "x": 1
  },
  {
   "q": "How many unpaired electrons does sulphur (Z = 16) have in its ground state?",
   "options": [
    "3",
    "2",
    "1",
    "4"
   ],
   "answer": 1,
   "why": "Hund's rule: fill orbitals singly with parallel spins before pairing.",
   "x": 1
  },
  {
   "q": "How many unpaired electrons does chlorine (Z = 17) have in its ground state?",
   "options": [
    "2",
    "3",
    "1",
    "0"
   ],
   "answer": 2,
   "why": "Hund's rule: fill orbitals singly with parallel spins before pairing.",
   "x": 1
  },
  {
   "q": "How many unpaired electrons does chromium (Z = 24) have in its ground state?",
   "options": [
    "6",
    "5",
    "8",
    "7"
   ],
   "answer": 0,
   "why": "Hund's rule: fill orbitals singly with parallel spins before pairing.",
   "x": 1
  },
  {
   "q": "How many unpaired electrons does manganese (Z = 25) have in its ground state?",
   "options": [
    "5",
    "6",
    "4",
    "7"
   ],
   "answer": 0,
   "why": "Hund's rule: fill orbitals singly with parallel spins before pairing.",
   "x": 1
  },
  {
   "q": "How many unpaired electrons does iron (Z = 26) have in its ground state?",
   "options": [
    "5",
    "4",
    "3",
    "6"
   ],
   "answer": 1,
   "why": "Hund's rule: fill orbitals singly with parallel spins before pairing.",
   "x": 1
  },
  {
   "q": "How many unpaired electrons does copper (Z = 29) have in its ground state?",
   "options": [
    "0",
    "2",
    "3",
    "1"
   ],
   "answer": 3,
   "why": "Hund's rule: fill orbitals singly with parallel spins before pairing.",
   "x": 1
  },
  {
   "q": "How many unpaired electrons does zinc (Z = 30) have in its ground state?",
   "options": [
    "1",
    "0",
    "2",
    "3"
   ],
   "answer": 1,
   "why": "Hund's rule: fill orbitals singly with parallel spins before pairing.",
   "x": 1
  },
  {
   "q": "How many unpaired electrons does neon (Z = 10) have in its ground state?",
   "options": [
    "3",
    "1",
    "2",
    "0"
   ],
   "answer": 3,
   "why": "Hund's rule: fill orbitals singly with parallel spins before pairing.",
   "x": 1
  },
  {
   "q": "How many unpaired electrons does magnesium (Z = 12) have in its ground state?",
   "options": [
    "1",
    "0",
    "2",
    "3"
   ],
   "answer": 1,
   "why": "Hund's rule: fill orbitals singly with parallel spins before pairing.",
   "x": 1
  },
  {
   "q": "How many electrons does lithium (Li) have in its outer shell?",
   "options": [
    "1",
    "3",
    "7",
    "2"
   ],
   "answer": 0,
   "why": "Count the electrons of the highest n.",
   "x": 1
  },
  {
   "q": "How many electrons does beryllium (Be) have in its outer shell?",
   "options": [
    "1",
    "6",
    "2",
    "3"
   ],
   "answer": 2,
   "why": "Count the electrons of the highest n.",
   "x": 1
  },
  {
   "q": "How many electrons does boron (B) have in its outer shell?",
   "options": [
    "5",
    "2",
    "4",
    "3"
   ],
   "answer": 3,
   "why": "Count the electrons of the highest n.",
   "x": 1
  },
  {
   "q": "How many electrons does carbon (C) have in its outer shell?",
   "options": [
    "4",
    "5",
    "7",
    "3"
   ],
   "answer": 0,
   "why": "Count the electrons of the highest n.",
   "x": 1
  },
  {
   "q": "How many electrons does nitrogen (N) have in its outer shell?",
   "options": [
    "3",
    "5",
    "6",
    "4"
   ],
   "answer": 1,
   "why": "Count the electrons of the highest n.",
   "x": 1
  },
  {
   "q": "How many electrons does oxygen (O) have in its outer shell?",
   "options": [
    "5",
    "2",
    "7",
    "6"
   ],
   "answer": 3,
   "why": "Count the electrons of the highest n.",
   "x": 1
  },
  {
   "q": "How many electrons does fluorine (F) have in its outer shell?",
   "options": [
    "6",
    "8",
    "7",
    "1"
   ],
   "answer": 2,
   "why": "Count the electrons of the highest n.",
   "x": 1
  },
  {
   "q": "How many electrons does sodium (Na) have in its outer shell?",
   "options": [
    "1",
    "7",
    "3",
    "2"
   ],
   "answer": 0,
   "why": "Count the electrons of the highest n.",
   "x": 1
  },
  {
   "q": "How many electrons does magnesium (Mg) have in its outer shell?",
   "options": [
    "6",
    "3",
    "1",
    "2"
   ],
   "answer": 3,
   "why": "Count the electrons of the highest n.",
   "x": 1
  },
  {
   "q": "How many electrons does aluminium (Al) have in its outer shell?",
   "options": [
    "2",
    "4",
    "5",
    "3"
   ],
   "answer": 3,
   "why": "Count the electrons of the highest n.",
   "x": 1
  },
  {
   "q": "How many electrons does silicon (Si) have in its outer shell?",
   "options": [
    "4",
    "3",
    "5",
    "7"
   ],
   "answer": 0,
   "why": "Count the electrons of the highest n.",
   "x": 1
  },
  {
   "q": "How many electrons does phosphorus (P) have in its outer shell?",
   "options": [
    "4",
    "3",
    "6",
    "5"
   ],
   "answer": 3,
   "why": "Count the electrons of the highest n.",
   "x": 1
  },
  {
   "q": "How many electrons does sulphur (S) have in its outer shell?",
   "options": [
    "5",
    "7",
    "6",
    "2"
   ],
   "answer": 2,
   "why": "Count the electrons of the highest n.",
   "x": 1
  },
  {
   "q": "How many electrons does chlorine (Cl) have in its outer shell?",
   "options": [
    "8",
    "6",
    "7",
    "1"
   ],
   "answer": 2,
   "why": "Count the electrons of the highest n.",
   "x": 1
  },
  {
   "q": "How many electrons does potassium (K) have in its outer shell?",
   "options": [
    "7",
    "1",
    "2",
    "3"
   ],
   "answer": 1,
   "why": "Count the electrons of the highest n.",
   "x": 1
  },
  {
   "q": "How many electrons does calcium (Ca) have in its outer shell?",
   "options": [
    "1",
    "2",
    "3",
    "6"
   ],
   "answer": 1,
   "why": "Count the electrons of the highest n.",
   "x": 1
  },
  {
   "q": "How many electrons does bromine (Br) have in its outer shell?",
   "options": [
    "8",
    "6",
    "1",
    "7"
   ],
   "answer": 3,
   "why": "Count the electrons of the highest n.",
   "x": 1
  },
  {
   "q": "Which subshell fills first: 4s or 3d?",
   "options": [
    "It depends on the element only",
    "3d",
    "They fill at the same time",
    "4s"
   ],
   "answer": 3,
   "why": "Lower n + l first; at equal n + l, lower n first.",
   "x": 1
  },
  {
   "q": "Which subshell fills first: 3d or 4p?",
   "options": [
    "It depends on the element only",
    "3d",
    "4p",
    "They fill at the same time"
   ],
   "answer": 1,
   "why": "Lower n + l first; at equal n + l, lower n first.",
   "x": 1
  },
  {
   "q": "Which subshell fills first: 2p or 3s?",
   "options": [
    "3s",
    "They fill at the same time",
    "2p",
    "It depends on the element only"
   ],
   "answer": 2,
   "why": "Lower n + l first; at equal n + l, lower n first.",
   "x": 1
  },
  {
   "q": "Which subshell fills first: 3p or 4s?",
   "options": [
    "4s",
    "It depends on the element only",
    "3p",
    "They fill at the same time"
   ],
   "answer": 2,
   "why": "Lower n + l first; at equal n + l, lower n first.",
   "x": 1
  },
  {
   "q": "Which subshell fills first: 4p or 5s?",
   "options": [
    "5s",
    "It depends on the element only",
    "They fill at the same time",
    "4p"
   ],
   "answer": 3,
   "why": "Lower n + l first; at equal n + l, lower n first.",
   "x": 1
  },
  {
   "q": "Which subshell fills first: 5s or 4d?",
   "options": [
    "It depends on the element only",
    "They fill at the same time",
    "4d",
    "5s"
   ],
   "answer": 3,
   "why": "Lower n + l first; at equal n + l, lower n first.",
   "x": 1
  },
  {
   "q": "Which subshell fills first: 4f or 5d?",
   "options": [
    "5d",
    "4f",
    "It depends on the element only",
    "They fill at the same time"
   ],
   "answer": 1,
   "why": "Lower n + l first; at equal n + l, lower n first.",
   "x": 1
  },
  {
   "q": "Which subshell fills first: 6s or 4f?",
   "options": [
    "They fill at the same time",
    "6s",
    "It depends on the element only",
    "4f"
   ],
   "answer": 1,
   "why": "Lower n + l first; at equal n + l, lower n first.",
   "x": 1
  },
  {
   "q": "The Aufbau principle states that electrons:",
   "options": [
    "Pair before filling empty orbitals",
    "Cannot share four quantum numbers",
    "Have parallel spins only",
    "Occupy lower-energy orbitals first"
   ],
   "answer": 3,
   "notes": [
    "Wrong: Hund's rule: electrons spread out before pairing.",
    "Wrong: That is Pauli's exclusion principle.",
    "Wrong: Parallel spins in separate orbitals is Hund's rule, and paired electrons have opposite spins.",
    "Correct: Aufbau: electrons fill the lowest-energy orbitals first."
   ],
   "why": "Aufbau: electrons fill the lowest-energy orbitals first.",
   "x": 1
  },
  {
   "q": "Orbitals with equal n + l are filled:",
   "options": [
    "Higher n first",
    "At random",
    "Lower n first",
    "Only after d"
   ],
   "answer": 2,
   "why": "Klechkowski's rule.",
   "x": 1
  },
  {
   "q": "In 'electrons in boxes', each box represents:",
   "options": [
    "A nucleus",
    "An electron",
    "A shell",
    "An orbital, holding up to 2 electrons with opposite spins"
   ],
   "answer": 3,
   "notes": [
    "Wrong: The nucleus is not drawn as boxes.",
    "Wrong: Electrons are the arrows inside the boxes.",
    "Wrong: A shell is a row of several boxes.",
    "Correct: One box is one orbital, up to 2 electrons."
   ],
   "why": "Each box is one orbital; it holds at most 2 electrons, with opposite spins (Pauli).",
   "x": 1
  },
  {
   "q": "p orbitals appear from which shell?",
   "options": [
    "n = 4",
    "n = 3",
    "n = 1",
    "n = 2"
   ],
   "answer": 3,
   "why": "Three equivalent orbitals pₓ, p_y, p_z at right angles.",
   "x": 1
  },
  {
   "q": "The shape of an s orbital is:",
   "options": [
    "Linear",
    "Clover",
    "Spherical",
    "Dumbbell"
   ],
   "answer": 2,
   "notes": [
    "Wrong: No orbital is a straight line.",
    "Wrong: Clover-leaf shapes are d orbitals.",
    "Correct: s orbitals are spherical.",
    "Wrong: Dumbbells are p orbitals."
   ],
   "why": "s orbitals are spherical.",
   "x": 1
  },
  {
   "q": "Electron configurations help to determine:",
   "options": [
    "Valency, family properties and spectra",
    "Density",
    "Number of neutrons",
    "Atomic mass only"
   ],
   "answer": 0,
   "notes": [
    "Correct: The outer configuration explains valency, family properties and spectra.",
    "Wrong: Density depends on packing and mass.",
    "Wrong: Neutrons are not part of the electron configuration.",
    "Wrong: Atomic mass comes from the nucleus."
   ],
   "why": "The outer configuration explains valency, family properties and spectra.",
   "x": 1
  },
  {
   "q": "The shortened (noble-gas core) configuration of sodium (Na) is:",
   "options": [
    "[Ne]",
    "[Ne] 3s²",
    "[Ne] 3s¹",
    "[He] 3s¹"
   ],
   "answer": 2,
   "why": "Write the previous noble gas in brackets, then the remaining electrons.",
   "x": 1
  },
  {
   "q": "The shortened (noble-gas core) configuration of phosphorus (P) is:",
   "options": [
    "[Ne] 3s² 3p⁴",
    "[Ne] 3s² 3p³",
    "[He] 3s² 3p³",
    "[Ne] 3s²"
   ],
   "answer": 1,
   "why": "Write the previous noble gas in brackets, then the remaining electrons.",
   "x": 1
  },
  {
   "q": "The shortened (noble-gas core) configuration of chlorine (Cl) is:",
   "options": [
    "[Ne] 3s² 3p⁶",
    "[Ne] 3s²",
    "[Ne] 3s² 3p⁵",
    "[He] 3s² 3p⁵"
   ],
   "answer": 2,
   "why": "Write the previous noble gas in brackets, then the remaining electrons.",
   "x": 1
  },
  {
   "q": "The shortened (noble-gas core) configuration of potassium (K) is:",
   "options": [
    "[Ar]",
    "[Ar] 4s¹",
    "[Ne] 4s¹",
    "[Ar] 4s²"
   ],
   "answer": 1,
   "why": "Write the previous noble gas in brackets, then the remaining electrons.",
   "x": 1
  },
  {
   "q": "The shortened (noble-gas core) configuration of calcium (Ca) is:",
   "options": [
    "[Ar] 4s²",
    "[Ar] 4s³",
    "[Ar]",
    "[Ne] 4s²"
   ],
   "answer": 0,
   "why": "Write the previous noble gas in brackets, then the remaining electrons.",
   "x": 1
  },
  {
   "q": "The shortened (noble-gas core) configuration of iron (Fe) is:",
   "options": [
    "[Ar] 3d⁶ 4s³",
    "[Ar] 3d⁶ 4s²",
    "[Ar] 3d⁶",
    "[Ne] 3d⁶ 4s²"
   ],
   "answer": 1,
   "why": "Write the previous noble gas in brackets, then the remaining electrons.",
   "x": 1
  },
  {
   "q": "The shortened (noble-gas core) configuration of zinc (Zn) is:",
   "options": [
    "[Ar] 3d¹⁰ 4s²",
    "[Ne] 3d¹⁰ 4s²",
    "[Ar] 3d¹⁰ 4s³",
    "[Ar] 3d¹⁰"
   ],
   "answer": 0,
   "why": "Write the previous noble gas in brackets, then the remaining electrons.",
   "x": 1
  },
  {
   "q": "The shortened (noble-gas core) configuration of bromine (Br) is:",
   "options": [
    "[Ne] 3d¹⁰ 4s² 4p⁵",
    "[Ar] 3d¹⁰ 4s²",
    "[Ar] 3d¹⁰ 4s² 4p⁶",
    "[Ar] 3d¹⁰ 4s² 4p⁵"
   ],
   "answer": 3,
   "why": "Write the previous noble gas in brackets, then the remaining electrons.",
   "x": 1
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Orbital shapes?",
   "back": "s spherical; p three dumbbell orbitals px, py, pz at right angles (from n = 2); d five (from n = 3); f seven (from n = 4)."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Orbitals and electrons per shell?",
   "back": "n² orbitals; 2n² electrons (2, 8, 18, 32)."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Subshell capacities?",
   "back": "2(2l + 1): s 2, p 6, d 10, f 14."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Aufbau filling order?",
   "back": "1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, 5p, 6s, 4f, 5d, 6p, 7s…, by increasing n + l."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Pauli exclusion principle?",
   "back": "Max two electrons per orbital, with opposite spins; no two electrons share all four quantum numbers."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Hund's rule?",
   "back": "Fill each orbital of a subshell singly with parallel spins before pairing (maximum multiplicity)."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Exceptions to Aufbau?",
   "back": "Cr (…3d⁵ 4s¹) and Cu (…3d¹⁰ 4s¹): half-filled or filled d subshells are extra stable."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Uses of electron configuration?",
   "back": "Determine valency, predict group properties, interpret atomic spectra."
  },
  {
   "id": "img-a",
   "type": "image",
   "target": "a",
   "front": "What is at the arrow, and why does it matter?",
   "back": "First subshells. Order by increasing n + l; at equal n + l, lower n first."
  },
  {
   "id": "img-b",
   "type": "image",
   "target": "b",
   "front": "What is at the arrow, and why does it matter?",
   "back": "4s before 3d. 4s (n + l = 4) fills before 3d (n + l = 5)."
  },
  {
   "id": "img-c",
   "type": "image",
   "target": "c",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Continuing order. … 4p, 5s, 4d, 5p, 6s, 4f, 5d, 6p, 7s, 5f, 6d, 7p."
  },
  {
   "id": "img-pauli",
   "type": "image",
   "target": "pauli",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Pauli exclusion. Two electrons in one orbital must have opposite spins; no two share all four quantum numbers."
  },
  {
   "id": "img-hund",
   "type": "image",
   "target": "hund",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Hund's rule. Within a subshell, each orbital gets one electron (parallel spins) before any pairing."
  },
  {
   "id": "img-exc",
   "type": "image",
   "target": "exc",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Exceptions. Chromium and copper adopt half-filled or filled 3d configurations for extra stability."
  }
 ],
 "deeper": [
  {
   "title": "Why 4s fills before 3d",
   "html": "<p>The 4s orbital has a higher principal number than 3d, but its electrons penetrate close to the nucleus, feel more of its charge and end up slightly lower in energy. The n + l rule captures this: 4s (4 + 0 = 4) comes before 3d (3 + 2 = 5). This is why potassium and calcium start the fourth period before the transition metals.</p><p class='src'>Source: the lecture's s-orbital and Aufbau slides.</p>"
  },
  {
   "title": "Why Hund's rule makes sense",
   "html": "<p>Electrons repel each other. Placing them in separate orbitals of the same subshell keeps them apart, and parallel spins lower the energy further. Only when every orbital has one electron is pairing unavoidable. This is why nitrogen has three unpaired electrons and forms three bonds.</p><p class='src'>Source: the lecture's Hund's rule slide and nitrogen example.</p>"
  }
 ],
 "resources": [
  {
   "title": "Electron configurations (Khan Academy)",
   "url": "https://www.khanacademy.org/science/chemistry/electronic-structure-of-atoms/electron-configurations-jay-sal/a/electron-configurations",
   "kind": "Article",
   "why": "Aufbau, Pauli and Hund with examples.",
   "note": ""
  },
  {
   "title": "Ptable: interactive periodic table",
   "url": "https://ptable.com/",
   "kind": "Website",
   "why": "Shows electron configurations for every element.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Electron configurations (Khan Academy)",
   "url": "https://www.khanacademy.org/science/chemistry/electronic-structure-of-atoms/electron-configurations-jay-sal/a/electron-configurations"
  },
  {
   "name": "Ptable: interactive periodic table",
   "url": "https://ptable.com/"
  }
 ],
 "verified": "22 Sep 2026"
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["chem1-periodic"] = {
 "id": "chem1-periodic",
 "subject": "chem1",
 "group": "General chemistry",
 "title": "The periodic table",
 "sourceFile": "Lecture 5 - General Chemistry: periodic classification (2025-2026) (General Chemistry, Prof. Tarik Ouchbani)",
 "sourceUrl": "https://drive.google.com/file/d/1bnWUqxnAaCZNh4hnG0HgdRbBfkiIcrJ4/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "The big picture",
   "html": "<p>In 1800 only 31 elements were known; by 1865 about 63 more had been found, creating the need to classify them. Today <strong>118 elements</strong> are known, some man-made. The periodic table arranges them so that properties repeat at regular intervals, letting chemists predict an element's behaviour from its neighbours.</p>"
  },
  {
   "id": "s1",
   "title": "Metals, non-metals, metalloids",
   "html": "<p><strong>Metals</strong>: solid at normal T and P (except <strong>mercury</strong>), shiny, <strong>malleable</strong> (can be rolled) and <strong>ductile</strong> (can be stretched), <strong>electron donors</strong>, good conductors of heat and electricity; they form <strong>cations</strong>, their oxides are <strong>basic</strong>, they react with acids. <strong>Non-metals</strong>: often gases or liquids, dull, neither malleable nor ductile, poor conductors. <strong>Metalloids</strong>: on the stepped line between the two; semiconductors whose electrical resistance <strong>decreases with temperature</strong>; brittle.</p>"
  },
  {
   "id": "s2",
   "title": "Structure of the modern table",
   "html": "<p>Elements are ordered by <strong>atomic number Z</strong> (no longer atomic mass), following <strong>Klechkowski's</strong> (Aufbau) rule, so an element's position reflects its electron configuration; the <strong>valence layer</strong> fixes chemical properties. <strong>7 rows (periods)</strong>, each filling a new shell (ns, (n−2)f, (n−1)d, np), and <strong>18 columns</strong>: elements with the same outer-layer configuration are in the same column (family) with similar properties: hence 'periodic'. <strong>Blocks</strong>: <strong>s</strong> (IA, IIA: ns¹⁻²; e.g. Na 3s¹), <strong>p</strong> (IIIA-VIIIA: ns² np¹⁻⁶; e.g. B 2p¹), <strong>d</strong> (IIIB-VIIIB, IB, IIB: ns² (n−1)d¹⁻¹⁰; e.g. Sc 4s² 3d¹), <strong>f</strong> (the 'balconies').</p>"
  },
  {
   "id": "s3",
   "title": "Main families",
   "html": "<p><strong>Alkali metals</strong> (IA, ns¹: Li, Na, K, Rb, Cs, Fr): monovalent, electropositive, form M⁺, very reactive, oxides (Na₂O) give strong bases (NaOH). <strong>Alkaline earths</strong> (IIA, ns²: Be, Mg, Ca, Sr, Ba, Ra): bivalent, form M²⁺, oxides (MgO, CaO) give strong bases. <strong>Boron family</strong> (ns² np¹), <strong>carbon family</strong> (ns² np²; excited state gives more unpaired electrons), <strong>nitrogen family</strong> (ns² np³; N and P essential to life). <strong>Chalcogens</strong> (ns² np⁴: O, S, Se, Te; Po radioactive): gain 2 electrons (O²⁻), usual oxidation state −2 (also +2, +4, +6). <strong>Halogens</strong> (ns² np⁵: F, Cl, Br, I, At): gain one electron, oxidation state −1, occur as ions or diatomic molecules (Cl₂, Br₂, I₂), form ionic bonds and strong acids with hydrogen (HF, HCl). <strong>Noble gases</strong> (ns² np⁶). <strong>Transition metals</strong> (ns² (n−1)dˣ): three series of 10 in periods 4-6, all metals, many oxidation states.</p>"
  }
 ],
 "exam": [
  "118 known elements.",
  "Metals: shiny, malleable, ductile, conductors, cations, basic oxides (Hg liquid).",
  "Metalloids: semiconductors, resistance falls with temperature.",
  "Order by Z (not mass), following Klechkowski's rule.",
  "7 periods (shells) × 18 columns (families).",
  "Same outer configuration → same column → similar properties.",
  "Blocks: s (ns¹⁻²), p (ns² np¹⁻⁶), d (ns² (n−1)d¹⁻¹⁰), f.",
  "Alkali ns¹ → M⁺, strong bases; alkaline earths ns² → M²⁺.",
  "Chalcogens ns² np⁴ → −2; halogens ns² np⁵ → −1, strong acids HX.",
  "Transition metals: many oxidation states."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Blocks of the periodic table",
   "caption": "Where the outer electrons go. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs>",
   "parts": {
    "s": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"40\" y=\"40\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "s block: IA, IIA",
      "ns¹, ns²"
     ],
     "lx": 120.0,
     "ly": 68.0
    },
    "d": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"215\" y=\"40\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "d block: transition",
      "ns² (n−1)dˣ"
     ],
     "lx": 295.0,
     "ly": 68.0
    },
    "p": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"390\" y=\"40\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "p block: IIIA-VIIIA",
      "ns² npˣ"
     ],
     "lx": 470.0,
     "ly": 68.0
    },
    "f": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"565\" y=\"40\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "f block:",
      "lanthanides, actinides"
     ],
     "lx": 645.0,
     "ly": 68.0
    },
    "per": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"120\" y=\"170\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "7 periods (rows):",
      "one value of n"
     ],
     "lx": 230.0,
     "ly": 198.0
    },
    "grp": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"420\" y=\"170\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "18 columns: same",
      "outer layer = same family"
     ],
     "lx": 530.0,
     "ly": 198.0
    }
   },
   "arrows": {
    "s": [
     {
      "t": [
       40.0,
       48.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "d": [
     {
      "t": [
       215.0,
       48.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "p": [
     {
      "t": [
       390.0,
       48.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "f": [
     {
      "t": [
       565.0,
       48.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "per": [
     {
      "t": [
       120.0,
       178.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "grp": [
     {
      "t": [
       420.0,
       178.0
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
   "q": "How many elements are known today?",
   "options": [
    "103",
    "92",
    "150",
    "118"
   ],
   "answer": 3,
   "why": "Some are man-made.",
   "slides": [
    {
     "src": "files/slides/chem1-periodic/04.jpg",
     "lec": "The periodic table",
     "n": 4
    }
   ]
  },
  {
   "q": "Which metal is liquid at normal temperature?",
   "options": [
    "Copper",
    "Iron",
    "Mercury",
    "Sodium"
   ],
   "answer": 2,
   "why": "All other metals are solid.",
   "slides": [
    {
     "src": "files/slides/chem1-periodic/06.jpg",
     "lec": "The periodic table",
     "n": 6
    }
   ]
  },
  {
   "q": "'Ductile' means a metal can be:",
   "options": [
    "Rolled into sheets",
    "Magnetised",
    "Melted easily",
    "Stretched without breaking"
   ],
   "answer": 3,
   "why": "Malleable = can be rolled or crushed.",
   "slides": [
    {
     "src": "files/slides/chem1-periodic/08.jpg",
     "lec": "The periodic table",
     "n": 8
    }
   ]
  },
  {
   "q": "Metals form:",
   "options": [
    "Only covalent bonds",
    "Anions and acidic oxides",
    "Cations and basic oxides",
    "Diatomic gases"
   ],
   "answer": 2,
   "why": "They are electron donors.",
   "slides": [
    {
     "src": "files/slides/chem1-periodic/08.jpg",
     "lec": "The periodic table",
     "n": 8
    }
   ]
  },
  {
   "q": "Metalloids are characterised by:",
   "options": [
    "Being semiconductors",
    "Being malleable",
    "Being gases",
    "Resistance rising with temperature"
   ],
   "answer": 0,
   "why": "Resistance falls with temperature.",
   "slides": [
    {
     "src": "files/slides/chem1-periodic/10.jpg",
     "lec": "The periodic table",
     "n": 10
    }
   ]
  },
  {
   "q": "The modern periodic table orders elements by:",
   "options": [
    "Discovery date",
    "Atomic number Z",
    "Atomic mass",
    "Density"
   ],
   "answer": 1,
   "why": "Following Klechkowski's rule.",
   "slides": [
    {
     "src": "files/slides/chem1-periodic/12.jpg",
     "lec": "The periodic table",
     "n": 12
    }
   ]
  },
  {
   "q": "How many periods and columns does the periodic table have?",
   "options": [
    "6 and 20",
    "7 and 18",
    "18 and 7",
    "8 and 16"
   ],
   "answer": 1,
   "why": "Periods = shells.",
   "slides": [
    {
     "src": "files/slides/chem1-periodic/13.jpg",
     "lec": "The periodic table",
     "n": 13
    }
   ]
  },
  {
   "q": "Elements in the same column share:",
   "options": [
    "The same mass",
    "The same Z",
    "The same period",
    "Outer configuration"
   ],
   "answer": 3,
   "why": "Hence similar properties.",
   "slides": [
    {
     "src": "files/slides/chem1-periodic/12.jpg",
     "lec": "The periodic table",
     "n": 12
    },
    {
     "src": "files/slides/chem1-periodic/13.jpg",
     "lec": "The periodic table",
     "n": 13
    }
   ]
  },
  {
   "q": "Scandium (1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹) belongs to the:",
   "options": [
    "f block",
    "d block",
    "s block",
    "p block"
   ],
   "answer": 1,
   "why": "Outer ns² (n−1)d¹.",
   "slides": [
    {
     "src": "files/slides/chem1-periodic/17.jpg",
     "lec": "The periodic table",
     "n": 17
    }
   ]
  },
  {
   "q": "Alkali metals have outer configuration:",
   "options": [
    "ns¹",
    "ns² np⁵",
    "ns²",
    "ns² np⁶"
   ],
   "answer": 0,
   "why": "Li, Na, K…",
   "slides": [
    {
     "src": "files/slides/chem1-periodic/20.jpg",
     "lec": "The periodic table",
     "n": 20
    }
   ]
  },
  {
   "q": "Alkali metal oxides react with water to give:",
   "options": [
    "Strong bases",
    "Neutral salts",
    "Noble gases",
    "Strong acids"
   ],
   "answer": 0,
   "why": "E.g. NaOH.",
   "slides": [
    {
     "src": "files/slides/chem1-periodic/20.jpg",
     "lec": "The periodic table",
     "n": 20
    }
   ]
  },
  {
   "q": "Halogens usually have oxidation state:",
   "options": [
    "−2",
    "+1",
    "0",
    "−1"
   ],
   "answer": 3,
   "why": "They gain one electron.",
   "slides": [
    {
     "src": "files/slides/chem1-periodic/25.jpg",
     "lec": "The periodic table",
     "n": 25
    }
   ]
  },
  {
   "q": "Chalcogens (O, S, Se) tend to:",
   "options": [
    "Lose 2 electrons",
    "Share 5 electrons",
    "Gain 1 electron",
    "Gain 2 electrons"
   ],
   "answer": 3,
   "why": "Oxidation state −2.",
   "slides": [
    {
     "src": "files/slides/chem1-periodic/24.jpg",
     "lec": "The periodic table",
     "n": 24
    },
    {
     "src": "files/slides/chem1-periodic/25.jpg",
     "lec": "The periodic table",
     "n": 25
    }
   ]
  },
  {
   "q": "Transition metals are known for:",
   "options": [
    "Many oxidation states",
    "A single oxidation state",
    "Being non-metals",
    "ns¹ configuration only"
   ],
   "answer": 0,
   "why": "Three series of 10.",
   "slides": [
    {
     "src": "files/slides/chem1-periodic/32.jpg",
     "lec": "The periodic table",
     "n": 32
    }
   ]
  },
  {
   "q": "Which element is at the arrow?",
   "target": "s",
   "options": [
    "f block",
    "s block",
    "d block",
    "p block"
   ],
   "answer": 1,
   "why": "The arrow points to: s block. Alkali metals (ns¹: Li, Na, K…; monovalent, strong bases) and alkaline earths (ns²: Be, Mg, Ca…; bivalent)."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "d",
   "options": [
    "Periods",
    "s block",
    "d block",
    "f block"
   ],
   "answer": 2,
   "why": "The arrow points to: d block. Transition metals: three series of 10 elements in periods 4-6; many oxidation states."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "p",
   "options": [
    "Periods",
    "d block",
    "p block",
    "f block"
   ],
   "answer": 2,
   "why": "The arrow points to: p block. ns² npˣ: boron, carbon, nitrogen families, chalcogens (ns² np⁴), halogens (ns² np⁵), noble gases (ns² np⁶)."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "f",
   "options": [
    "p block",
    "f block",
    "Periods",
    "d block"
   ],
   "answer": 1,
   "why": "The arrow points to: f block. The 'balconies' filling f subshells."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "per",
   "options": [
    "Periods",
    "Groups",
    "p block",
    "f block"
   ],
   "answer": 0,
   "why": "The arrow points to: Periods. Each row fills a new shell: ns, (n−2)f, (n−1)d, np."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "grp",
   "options": [
    "s block",
    "f block",
    "Groups",
    "p block"
   ],
   "answer": 2,
   "why": "The arrow points to: Groups. Elements with the same outer-layer configuration share chemical properties."
  },
  {
   "q": "In which period is hydrogen (H, Z = 1)?",
   "options": [
    "0",
    "1",
    "2",
    "3"
   ],
   "answer": 1,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does hydrogen (H, Z = 1) belong?",
   "options": [
    "s block",
    "f block",
    "p block",
    "d block"
   ],
   "answer": 0,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is lithium (Li, Z = 3)?",
   "options": [
    "2",
    "1",
    "3",
    "4"
   ],
   "answer": 0,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does lithium (Li, Z = 3) belong?",
   "options": [
    "d block",
    "f block",
    "p block",
    "s block"
   ],
   "answer": 3,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is beryllium (Be, Z = 4)?",
   "options": [
    "4",
    "3",
    "2",
    "1"
   ],
   "answer": 2,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does beryllium (Be, Z = 4) belong?",
   "options": [
    "f block",
    "d block",
    "s block",
    "p block"
   ],
   "answer": 2,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is boron (B, Z = 5)?",
   "options": [
    "4",
    "3",
    "2",
    "1"
   ],
   "answer": 2,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does boron (B, Z = 5) belong?",
   "options": [
    "f block",
    "p block",
    "d block",
    "s block"
   ],
   "answer": 1,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is carbon (C, Z = 6)?",
   "options": [
    "3",
    "2",
    "4",
    "1"
   ],
   "answer": 1,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does carbon (C, Z = 6) belong?",
   "options": [
    "d block",
    "f block",
    "p block",
    "s block"
   ],
   "answer": 2,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is nitrogen (N, Z = 7)?",
   "options": [
    "3",
    "2",
    "1",
    "4"
   ],
   "answer": 1,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does nitrogen (N, Z = 7) belong?",
   "options": [
    "d block",
    "f block",
    "p block",
    "s block"
   ],
   "answer": 2,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is oxygen (O, Z = 8)?",
   "options": [
    "4",
    "2",
    "3",
    "1"
   ],
   "answer": 1,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does oxygen (O, Z = 8) belong?",
   "options": [
    "d block",
    "s block",
    "f block",
    "p block"
   ],
   "answer": 3,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is fluorine (F, Z = 9)?",
   "options": [
    "3",
    "2",
    "4",
    "1"
   ],
   "answer": 1,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does fluorine (F, Z = 9) belong?",
   "options": [
    "s block",
    "d block",
    "f block",
    "p block"
   ],
   "answer": 3,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is neon (Ne, Z = 10)?",
   "options": [
    "4",
    "3",
    "2",
    "1"
   ],
   "answer": 2,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does neon (Ne, Z = 10) belong?",
   "options": [
    "d block",
    "s block",
    "f block",
    "p block"
   ],
   "answer": 3,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is sodium (Na, Z = 11)?",
   "options": [
    "4",
    "5",
    "2",
    "3"
   ],
   "answer": 3,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does sodium (Na, Z = 11) belong?",
   "options": [
    "f block",
    "p block",
    "d block",
    "s block"
   ],
   "answer": 3,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is magnesium (Mg, Z = 12)?",
   "options": [
    "3",
    "4",
    "2",
    "5"
   ],
   "answer": 0,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does magnesium (Mg, Z = 12) belong?",
   "options": [
    "s block",
    "d block",
    "f block",
    "p block"
   ],
   "answer": 0,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is aluminium (Al, Z = 13)?",
   "options": [
    "2",
    "5",
    "3",
    "4"
   ],
   "answer": 2,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does aluminium (Al, Z = 13) belong?",
   "options": [
    "d block",
    "p block",
    "s block",
    "f block"
   ],
   "answer": 1,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is silicon (Si, Z = 14)?",
   "options": [
    "5",
    "3",
    "4",
    "2"
   ],
   "answer": 1,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does silicon (Si, Z = 14) belong?",
   "options": [
    "f block",
    "d block",
    "s block",
    "p block"
   ],
   "answer": 3,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is phosphorus (P, Z = 15)?",
   "options": [
    "2",
    "5",
    "3",
    "4"
   ],
   "answer": 2,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does phosphorus (P, Z = 15) belong?",
   "options": [
    "p block",
    "f block",
    "d block",
    "s block"
   ],
   "answer": 0,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is sulphur (S, Z = 16)?",
   "options": [
    "3",
    "4",
    "2",
    "5"
   ],
   "answer": 0,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does sulphur (S, Z = 16) belong?",
   "options": [
    "f block",
    "p block",
    "s block",
    "d block"
   ],
   "answer": 1,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is chlorine (Cl, Z = 17)?",
   "options": [
    "3",
    "4",
    "5",
    "2"
   ],
   "answer": 0,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does chlorine (Cl, Z = 17) belong?",
   "options": [
    "p block",
    "s block",
    "f block",
    "d block"
   ],
   "answer": 0,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is argon (Ar, Z = 18)?",
   "options": [
    "2",
    "3",
    "4",
    "5"
   ],
   "answer": 1,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does argon (Ar, Z = 18) belong?",
   "options": [
    "s block",
    "p block",
    "f block",
    "d block"
   ],
   "answer": 1,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is potassium (K, Z = 19)?",
   "options": [
    "4",
    "3",
    "5",
    "6"
   ],
   "answer": 0,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does potassium (K, Z = 19) belong?",
   "options": [
    "p block",
    "d block",
    "f block",
    "s block"
   ],
   "answer": 3,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is calcium (Ca, Z = 20)?",
   "options": [
    "5",
    "6",
    "3",
    "4"
   ],
   "answer": 3,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does calcium (Ca, Z = 20) belong?",
   "options": [
    "s block",
    "p block",
    "d block",
    "f block"
   ],
   "answer": 0,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is scandium (Sc, Z = 21)?",
   "options": [
    "3",
    "6",
    "5",
    "4"
   ],
   "answer": 3,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does scandium (Sc, Z = 21) belong?",
   "options": [
    "p block",
    "f block",
    "s block",
    "d block"
   ],
   "answer": 3,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is chromium (Cr, Z = 24)?",
   "options": [
    "3",
    "6",
    "4",
    "5"
   ],
   "answer": 2,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does chromium (Cr, Z = 24) belong?",
   "options": [
    "s block",
    "f block",
    "p block",
    "d block"
   ],
   "answer": 3,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is iron (Fe, Z = 26)?",
   "options": [
    "3",
    "5",
    "6",
    "4"
   ],
   "answer": 3,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does iron (Fe, Z = 26) belong?",
   "options": [
    "p block",
    "s block",
    "d block",
    "f block"
   ],
   "answer": 2,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is copper (Cu, Z = 29)?",
   "options": [
    "6",
    "5",
    "3",
    "4"
   ],
   "answer": 3,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does copper (Cu, Z = 29) belong?",
   "options": [
    "f block",
    "p block",
    "d block",
    "s block"
   ],
   "answer": 2,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is zinc (Zn, Z = 30)?",
   "options": [
    "5",
    "6",
    "4",
    "3"
   ],
   "answer": 2,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does zinc (Zn, Z = 30) belong?",
   "options": [
    "p block",
    "d block",
    "s block",
    "f block"
   ],
   "answer": 1,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is gallium (Ga, Z = 31)?",
   "options": [
    "5",
    "4",
    "6",
    "3"
   ],
   "answer": 1,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does gallium (Ga, Z = 31) belong?",
   "options": [
    "d block",
    "s block",
    "p block",
    "f block"
   ],
   "answer": 2,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is bromine (Br, Z = 35)?",
   "options": [
    "3",
    "5",
    "4",
    "6"
   ],
   "answer": 2,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does bromine (Br, Z = 35) belong?",
   "options": [
    "s block",
    "p block",
    "d block",
    "f block"
   ],
   "answer": 1,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "In which period is krypton (Kr, Z = 36)?",
   "options": [
    "5",
    "4",
    "6",
    "3"
   ],
   "answer": 1,
   "why": "The period is the highest shell n being filled.",
   "x": 1
  },
  {
   "q": "To which block does krypton (Kr, Z = 36) belong?",
   "options": [
    "s block",
    "f block",
    "p block",
    "d block"
   ],
   "answer": 2,
   "why": "The block is the subshell receiving the last electron.",
   "x": 1
  },
  {
   "q": "Li belongs to the family of:",
   "options": [
    "Noble gases",
    "Alkali metals",
    "Alkaline earth metals",
    "Halogens"
   ],
   "answer": 1,
   "notes": [
    "Wrong: Noble gases: group 18, full ns² np⁶ shell, almost inert; Li is not one.",
    "Correct: Li is in period 2, group 1: 2s¹.",
    "Wrong: Alkaline earth metals: group 2, ns², form M²⁺; Li is not one.",
    "Wrong: Halogens: group 17, ns² np⁵, gain an electron to form X⁻; Li is not one."
   ],
   "why": "Li is in period 2, group 1: 2s¹, so it belongs to the alkali metals.",
   "x": 1
  },
  {
   "q": "Na belongs to the family of:",
   "options": [
    "Halogens",
    "Alkali metals",
    "Noble gases",
    "Alkaline earth metals"
   ],
   "answer": 1,
   "notes": [
    "Wrong: Halogens: group 17, ns² np⁵, gain an electron to form X⁻; Na is not one.",
    "Correct: Na is in period 3, group 1: 3s¹.",
    "Wrong: Noble gases: group 18, full ns² np⁶ shell, almost inert; Na is not one.",
    "Wrong: Alkaline earth metals: group 2, ns², form M²⁺; Na is not one."
   ],
   "why": "Na is in period 3, group 1: 3s¹, so it belongs to the alkali metals.",
   "x": 1
  },
  {
   "q": "K belongs to the family of:",
   "options": [
    "Alkaline earth metals",
    "Alkali metals",
    "Halogens",
    "Noble gases"
   ],
   "answer": 1,
   "notes": [
    "Wrong: Alkaline earth metals: group 2, ns², form M²⁺; K is not one.",
    "Correct: K is in period 4, group 1: 4s¹.",
    "Wrong: Halogens: group 17, ns² np⁵, gain an electron to form X⁻; K is not one.",
    "Wrong: Noble gases: group 18, full ns² np⁶ shell, almost inert; K is not one."
   ],
   "why": "K is in period 4, group 1: 4s¹, so it belongs to the alkali metals.",
   "x": 1
  },
  {
   "q": "Be belongs to the family of:",
   "options": [
    "Halogens",
    "Alkaline earth metals",
    "Noble gases",
    "Alkali metals"
   ],
   "answer": 1,
   "notes": [
    "Wrong: Halogens: group 17, ns² np⁵, gain an electron to form X⁻; Be is not one.",
    "Correct: Be is in period 2, group 2: 2s².",
    "Wrong: Noble gases: group 18, full ns² np⁶ shell, almost inert; Be is not one.",
    "Wrong: Alkali metals: group 1, one outer electron ns¹, form M⁺; Be is not one."
   ],
   "why": "Be is in period 2, group 2: 2s², so it belongs to the alkaline earth metals.",
   "x": 1
  },
  {
   "q": "Mg belongs to the family of:",
   "options": [
    "Alkaline earth metals",
    "Alkali metals",
    "Noble gases",
    "Halogens"
   ],
   "answer": 0,
   "notes": [
    "Correct: Mg is in period 3, group 2: 3s².",
    "Wrong: Alkali metals: group 1, one outer electron ns¹, form M⁺; Mg is not one.",
    "Wrong: Noble gases: group 18, full ns² np⁶ shell, almost inert; Mg is not one.",
    "Wrong: Halogens: group 17, ns² np⁵, gain an electron to form X⁻; Mg is not one."
   ],
   "why": "Mg is in period 3, group 2: 3s², so it belongs to the alkaline earth metals.",
   "x": 1
  },
  {
   "q": "Ca belongs to the family of:",
   "options": [
    "Alkali metals",
    "Noble gases",
    "Halogens",
    "Alkaline earth metals"
   ],
   "answer": 3,
   "notes": [
    "Wrong: Alkali metals: group 1, one outer electron ns¹, form M⁺; Ca is not one.",
    "Wrong: Noble gases: group 18, full ns² np⁶ shell, almost inert; Ca is not one.",
    "Wrong: Halogens: group 17, ns² np⁵, gain an electron to form X⁻; Ca is not one.",
    "Correct: Ca is in period 4, group 2: 4s²."
   ],
   "why": "Ca is in period 4, group 2: 4s², so it belongs to the alkaline earth metals.",
   "x": 1
  },
  {
   "q": "F belongs to the family of:",
   "options": [
    "Alkali metals",
    "Noble gases",
    "Halogens",
    "Alkaline earth metals"
   ],
   "answer": 2,
   "notes": [
    "Wrong: Alkali metals: group 1, one outer electron ns¹, form M⁺; F is not one.",
    "Wrong: Noble gases: group 18, full ns² np⁶ shell, almost inert; F is not one.",
    "Correct: F is in period 2, group 17: 2s² 2p⁵.",
    "Wrong: Alkaline earth metals: group 2, ns², form M²⁺; F is not one."
   ],
   "why": "F is in period 2, group 17: 2s² 2p⁵, so it belongs to the halogens.",
   "x": 1
  },
  {
   "q": "Cl belongs to the family of:",
   "options": [
    "Noble gases",
    "Halogens",
    "Alkaline earth metals",
    "Alkali metals"
   ],
   "answer": 1,
   "notes": [
    "Wrong: Noble gases: group 18, full ns² np⁶ shell, almost inert; Cl is not one.",
    "Correct: Cl is in period 3, group 17: 3s² 3p⁵.",
    "Wrong: Alkaline earth metals: group 2, ns², form M²⁺; Cl is not one.",
    "Wrong: Alkali metals: group 1, one outer electron ns¹, form M⁺; Cl is not one."
   ],
   "why": "Cl is in period 3, group 17: 3s² 3p⁵, so it belongs to the halogens.",
   "x": 1
  },
  {
   "q": "Br belongs to the family of:",
   "options": [
    "Alkaline earth metals",
    "Alkali metals",
    "Noble gases",
    "Halogens"
   ],
   "answer": 3,
   "notes": [
    "Wrong: Alkaline earth metals: group 2, ns², form M²⁺; Br is not one.",
    "Wrong: Alkali metals: group 1, one outer electron ns¹, form M⁺; Br is not one.",
    "Wrong: Noble gases: group 18, full ns² np⁶ shell, almost inert; Br is not one.",
    "Correct: Br is in period 4, group 17: 4s² 4p⁵."
   ],
   "why": "Br is in period 4, group 17: 4s² 4p⁵, so it belongs to the halogens.",
   "x": 1
  },
  {
   "q": "Ne belongs to the family of:",
   "options": [
    "Alkaline earth metals",
    "Alkali metals",
    "Halogens",
    "Noble gases"
   ],
   "answer": 3,
   "notes": [
    "Wrong: Alkaline earth metals: group 2, ns², form M²⁺; Ne is not one.",
    "Wrong: Alkali metals: group 1, one outer electron ns¹, form M⁺; Ne is not one.",
    "Wrong: Halogens: group 17, ns² np⁵, gain an electron to form X⁻; Ne is not one.",
    "Correct: Ne is in period 2, group 18: 2s² 2p⁶."
   ],
   "why": "Ne is in period 2, group 18: 2s² 2p⁶, so it belongs to the noble gases.",
   "x": 1
  },
  {
   "q": "Ar belongs to the family of:",
   "options": [
    "Alkaline earth metals",
    "Alkali metals",
    "Halogens",
    "Noble gases"
   ],
   "answer": 3,
   "notes": [
    "Wrong: Alkaline earth metals: group 2, ns², form M²⁺; Ar is not one.",
    "Wrong: Alkali metals: group 1, one outer electron ns¹, form M⁺; Ar is not one.",
    "Wrong: Halogens: group 17, ns² np⁵, gain an electron to form X⁻; Ar is not one.",
    "Correct: Ar is in period 3, group 18: 3s² 3p⁶."
   ],
   "why": "Ar is in period 3, group 18: 3s² 3p⁶, so it belongs to the noble gases.",
   "x": 1
  },
  {
   "q": "Kr belongs to the family of:",
   "options": [
    "Alkaline earth metals",
    "Alkali metals",
    "Halogens",
    "Noble gases"
   ],
   "answer": 3,
   "notes": [
    "Wrong: Alkaline earth metals: group 2, ns², form M²⁺; Kr is not one.",
    "Wrong: Alkali metals: group 1, one outer electron ns¹, form M⁺; Kr is not one.",
    "Wrong: Halogens: group 17, ns² np⁵, gain an electron to form X⁻; Kr is not one.",
    "Correct: Kr is in period 4, group 18: 4s² 4p⁶."
   ],
   "why": "Kr is in period 4, group 18: 4s² 4p⁶, so it belongs to the noble gases.",
   "x": 1
  },
  {
   "q": "How many elements are known today?",
   "options": [
    "31",
    "63",
    "118",
    "92"
   ],
   "answer": 2,
   "why": "Some are man-made.",
   "x": 1
  },
  {
   "q": "The modern periodic table has:",
   "options": [
    "18 periods and 7 columns",
    "7 periods and 18 columns",
    "10 periods and 10 columns",
    "8 periods and 7 columns"
   ],
   "answer": 1,
   "notes": [
    "Wrong: Periods are the 7 rows; the 18 are columns.",
    "Correct: The modern periodic table has 7 periods (rows) and 18 columns (groups).",
    "Wrong: The table is not square.",
    "Wrong: There are 18 columns, not 7."
   ],
   "why": "The modern periodic table has 7 periods (rows) and 18 columns (groups).",
   "x": 1
  },
  {
   "q": "Which metal is liquid at normal temperature and pressure?",
   "options": [
    "Sodium",
    "Iron",
    "Copper",
    "Mercury"
   ],
   "answer": 3,
   "notes": [
    "Wrong: Sodium is a soft solid.",
    "Wrong: Iron is solid.",
    "Wrong: Copper is solid.",
    "Correct: Mercury is liquid at room temperature."
   ],
   "why": "Mercury is the only metal that is liquid at normal temperature and pressure.",
   "x": 1
  },
  {
   "q": "Metals typically:",
   "options": [
    "Have acidic oxides",
    "Are poor conductors",
    "Form anions",
    "Form cations and have basic oxides"
   ],
   "answer": 3,
   "notes": [
    "Wrong: Acidic oxides are typical of non-metals.",
    "Wrong: Metals are good conductors of heat and electricity.",
    "Wrong: Anions are formed by non-metals.",
    "Correct: Metals form cations and basic oxides."
   ],
   "why": "Metals lose electrons to form cations, and their oxides are basic.",
   "x": 1
  },
  {
   "q": "Metalloids are:",
   "options": [
    "Semiconductors whose resistance decreases with temperature",
    "Gases",
    "Perfect conductors",
    "Always liquid"
   ],
   "answer": 0,
   "why": "On the stepped line between metals and non-metals.",
   "x": 1
  },
  {
   "q": "Malleable means a metal can be:",
   "options": [
    "Melted easily",
    "Dissolved in water",
    "Rolled into sheets",
    "Stretched into wires"
   ],
   "answer": 2,
   "why": "Ductile = stretched into wires.",
   "x": 1
  },
  {
   "q": "Elements of the same column have:",
   "options": [
    "The same Z",
    "The same number of shells",
    "The same outer-shell configuration",
    "The same mass"
   ],
   "answer": 2,
   "notes": [
    "Wrong: Each element has its own Z.",
    "Wrong: The number of shells is shared along a period, a row.",
    "Correct: Same column, same outer configuration.",
    "Wrong: Mass rises down a column."
   ],
   "why": "A column (group) shares the same outer-shell configuration, hence similar chemistry.",
   "x": 1
  },
  {
   "q": "Alkali metal oxides such as Na₂O give:",
   "options": [
    "Noble gases",
    "Strong bases",
    "Strong acids",
    "Neutral salts only"
   ],
   "answer": 1,
   "notes": [
    "Wrong: Oxides do not produce noble gases.",
    "Correct: Na₂O dissolves to give NaOH, a strong base.",
    "Wrong: Strong acids come from non-metal oxides.",
    "Wrong: The solution is strongly basic."
   ],
   "why": "Alkali metal oxides react with water to give strong bases: Na₂O + H₂O → 2 NaOH.",
   "x": 1
  },
  {
   "q": "Alkaline earth metals are:",
   "options": [
    "Non-metals",
    "Bivalent and form M²⁺",
    "Halogens",
    "Monovalent"
   ],
   "answer": 1,
   "notes": [
    "Wrong: They are metals.",
    "Correct: Two outer electrons lost: M²⁺.",
    "Wrong: Halogens are group 17.",
    "Wrong: Monovalent M⁺ is the alkali metals."
   ],
   "why": "Alkaline earth metals have ns² outer electrons and lose both: bivalent, M²⁺.",
   "x": 1
  },
  {
   "q": "Halogens tend to:",
   "options": [
    "Be inert",
    "Lose two electrons",
    "Gain an electron to form X⁻",
    "Form M²⁺"
   ],
   "answer": 2,
   "notes": [
    "Wrong: Inert describes the noble gases.",
    "Wrong: Halogens gain electrons.",
    "Correct: Gaining one electron completes the octet: X⁻.",
    "Wrong: M²⁺ is the alkaline earth metals."
   ],
   "why": "Halogens (ns² np⁵) are one electron short of the octet and gain it to form X⁻.",
   "x": 1
  },
  {
   "q": "Noble gases have the outer configuration:",
   "options": [
    "ns¹",
    "ns²",
    "ns² np⁶",
    "ns² np⁵"
   ],
   "answer": 2,
   "notes": [
    "Wrong: ns¹ is the alkali metals.",
    "Wrong: ns² is the alkaline earth metals.",
    "Correct: Noble gases have a full outer shell ns² np⁶ (helium: 1s²), which makes them almost inert.",
    "Wrong: ns² np⁵ is the halogens."
   ],
   "why": "Noble gases have a full outer shell ns² np⁶ (helium: 1s²), which makes them almost inert.",
   "x": 1
  },
  {
   "q": "Elements are ordered in the modern table by:",
   "options": [
    "Density",
    "Atomic mass",
    "Discovery date",
    "Atomic number Z"
   ],
   "answer": 3,
   "notes": [
    "Wrong: Density is not the ordering rule.",
    "Wrong: Mendeleev used atomic mass; the modern table uses Z.",
    "Wrong: Discovery date plays no part.",
    "Correct: Elements follow increasing Z."
   ],
   "why": "The modern table orders elements by atomic number Z, the number of protons.",
   "x": 1
  },
  {
   "q": "The d block elements are also called:",
   "options": [
    "Halogens",
    "Transition metals",
    "Alkali metals",
    "Noble gases"
   ],
   "answer": 1,
   "notes": [
    "Wrong: Halogens are group 17, in the p block.",
    "Correct: The d block is the transition metals.",
    "Wrong: Alkali metals are group 1, in the s block.",
    "Wrong: Noble gases are group 18, in the p block."
   ],
   "why": "The d block, groups 3 to 12, is the transition metals.",
   "x": 1
  },
  {
   "q": "The f block elements are placed:",
   "options": [
    "In two rows below the table",
    "In column 1",
    "Above the table",
    "In column 18"
   ],
   "answer": 0,
   "notes": [
    "Correct: Two separate rows under the table.",
    "Wrong: Column 1 is the alkali metals.",
    "Wrong: Nothing is placed above the table.",
    "Wrong: Column 18 is the noble gases."
   ],
   "why": "The f block, lanthanides and actinides, is placed in two rows below the main table.",
   "x": 1
  },
  {
   "q": "In which group (column 1-18) is lithium (Li)?",
   "options": [
    "2",
    "1",
    "17",
    "11"
   ],
   "answer": 1,
   "why": "Main groups: 1, 2 and 13 to 18.",
   "x": 1
  },
  {
   "q": "In which group (column 1-18) is magnesium (Mg)?",
   "options": [
    "16",
    "1",
    "3",
    "2"
   ],
   "answer": 3,
   "why": "Main groups: 1, 2 and 13 to 18.",
   "x": 1
  },
  {
   "q": "In which group (column 1-18) is aluminium (Al)?",
   "options": [
    "5",
    "13",
    "12",
    "14"
   ],
   "answer": 1,
   "why": "Main groups: 1, 2 and 13 to 18.",
   "x": 1
  },
  {
   "q": "In which group (column 1-18) is carbon (C)?",
   "options": [
    "14",
    "4",
    "13",
    "15"
   ],
   "answer": 0,
   "why": "Main groups: 1, 2 and 13 to 18.",
   "x": 1
  },
  {
   "q": "In which group (column 1-18) is phosphorus (P)?",
   "options": [
    "3",
    "15",
    "14",
    "16"
   ],
   "answer": 1,
   "why": "Main groups: 1, 2 and 13 to 18.",
   "x": 1
  },
  {
   "q": "In which group (column 1-18) is sulphur (S)?",
   "options": [
    "15",
    "2",
    "16",
    "17"
   ],
   "answer": 2,
   "why": "Main groups: 1, 2 and 13 to 18.",
   "x": 1
  },
  {
   "q": "In which group (column 1-18) is fluorine (F)?",
   "options": [
    "16",
    "18",
    "1",
    "17"
   ],
   "answer": 3,
   "why": "Main groups: 1, 2 and 13 to 18.",
   "x": 1
  },
  {
   "q": "In which group (column 1-18) is bromine (Br)?",
   "options": [
    "16",
    "18",
    "1",
    "17"
   ],
   "answer": 3,
   "why": "Main groups: 1, 2 and 13 to 18.",
   "x": 1
  },
  {
   "q": "In which group (column 1-18) is argon (Ar)?",
   "options": [
    "18",
    "17",
    "19",
    "8"
   ],
   "answer": 0,
   "why": "Main groups: 1, 2 and 13 to 18.",
   "x": 1
  },
  {
   "q": "In which group (column 1-18) is potassium (K)?",
   "options": [
    "11",
    "1",
    "17",
    "2"
   ],
   "answer": 1,
   "why": "Main groups: 1, 2 and 13 to 18.",
   "x": 1
  },
  {
   "q": "In which group (column 1-18) is beryllium (Be)?",
   "options": [
    "3",
    "2",
    "1",
    "16"
   ],
   "answer": 1,
   "why": "Main groups: 1, 2 and 13 to 18.",
   "x": 1
  },
  {
   "q": "In which group (column 1-18) is nitrogen (N)?",
   "options": [
    "3",
    "15",
    "14",
    "16"
   ],
   "answer": 1,
   "why": "Main groups: 1, 2 and 13 to 18.",
   "x": 1
  },
  {
   "q": "In which group (column 1-18) is arsenic (As)?",
   "options": [
    "3",
    "14",
    "15",
    "16"
   ],
   "answer": 2,
   "why": "Main groups: 1, 2 and 13 to 18.",
   "x": 1
  },
  {
   "q": "In which group (column 1-18) is silicon (Si)?",
   "options": [
    "14",
    "13",
    "4",
    "15"
   ],
   "answer": 0,
   "why": "Main groups: 1, 2 and 13 to 18.",
   "x": 1
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Why classify elements?",
   "back": "Properties repeat periodically; the table predicts an element's behaviour in reactions and gathers its key data."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Metals vs non-metals vs metalloids?",
   "back": "Metals: shiny, malleable, ductile, conductors, cations, basic oxides. Non-metals: dull, brittle, poor conductors. Metalloids: semiconductors, resistance falls with temperature."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Organising principle of the modern table?",
   "back": "Increasing Z, following Klechkowski's rule; 7 periods (shells), 18 columns (families with the same outer configuration)."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "The four blocks?",
   "back": "s: ns¹⁻² (IA, IIA). p: ns² np¹⁻⁶ (IIIA-VIIIA). d: ns² (n−1)d¹⁻¹⁰ (transition metals). f: lanthanides, actinides."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Alkali vs alkaline earth metals?",
   "back": "Alkali: ns¹, monovalent, M⁺, strong bases. Alkaline earths: ns², bivalent, M²⁺, strong bases."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Chalcogens and halogens?",
   "back": "Chalcogens: ns² np⁴, gain 2 e⁻, −2 (also +2, +4, +6). Halogens: ns² np⁵, gain 1 e⁻, −1, diatomic, strong acids HX."
  },
  {
   "id": "img-s",
   "type": "image",
   "target": "s",
   "front": "What is at the arrow, and why does it matter?",
   "back": "s block. Alkali metals (ns¹: Li, Na, K…; monovalent, strong bases) and alkaline earths (ns²: Be, Mg, Ca…; bivalent)."
  },
  {
   "id": "img-d",
   "type": "image",
   "target": "d",
   "front": "What is at the arrow, and why does it matter?",
   "back": "d block. Transition metals: three series of 10 elements in periods 4-6; many oxidation states."
  },
  {
   "id": "img-p",
   "type": "image",
   "target": "p",
   "front": "What is at the arrow, and why does it matter?",
   "back": "p block. ns² npˣ: boron, carbon, nitrogen families, chalcogens (ns² np⁴), halogens (ns² np⁵), noble gases (ns² np⁶)."
  },
  {
   "id": "img-f",
   "type": "image",
   "target": "f",
   "front": "What is at the arrow, and why does it matter?",
   "back": "f block. The 'balconies' filling f subshells."
  },
  {
   "id": "img-per",
   "type": "image",
   "target": "per",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Periods. Each row fills a new shell: ns, (n−2)f, (n−1)d, np."
  },
  {
   "id": "img-grp",
   "type": "image",
   "target": "grp",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Groups. Elements with the same outer-layer configuration share chemical properties."
  }
 ],
 "deeper": [
  {
   "title": "Why columns share chemistry",
   "html": "<p>Chemical reactions involve only the outer (valence) electrons. Elements in the same column have the same outer arrangement, for example ns¹ for all alkali metals, so they react in the same way: each gives up one electron to form a +1 ion. The inner shells only change the size and how easily that electron is lost.</p><p class='src'>Source: the lecture's construction principle slide.</p>"
  },
  {
   "title": "Why ordering by Z, not mass, fixed the table",
   "html": "<p>Early tables sorted elements by atomic mass, which put a few pairs in the wrong order. Sorting by atomic number, the number of protons and therefore electrons, lines every element up with its electron configuration, so properties repeat exactly where the configuration repeats.</p><p class='src'>Source: the lecture's modern classification slide.</p>"
  }
 ],
 "resources": [
  {
   "title": "Ptable: interactive periodic table",
   "url": "https://ptable.com/",
   "kind": "Website",
   "why": "Blocks, families and configurations for every element.",
   "note": ""
  },
  {
   "title": "Periodic table (Royal Society of Chemistry)",
   "url": "https://www.rsc.org/periodic-table",
   "kind": "Website",
   "why": "Element data and history.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Ptable: interactive periodic table",
   "url": "https://ptable.com/"
  },
  {
   "name": "Periodic table (Royal Society of Chemistry)",
   "url": "https://www.rsc.org/periodic-table"
  }
 ],
 "verified": "22 Sep 2026"
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["chem1-bonds"] = {
 "id": "chem1-bonds",
 "subject": "chem1",
 "group": "General chemistry",
 "title": "Chemical bonds",
 "sourceFile": "Lecture 6 - General Chemistry: chemical bonds (2025-2026) (General Chemistry, Prof. Tarik Ouchbani)",
 "sourceUrl": "https://drive.google.com/file/d/1bnWUqxnAaCZNh4hnG0HgdRbBfkiIcrJ4/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "The big picture",
   "html": "<p>A <strong>chemical bond</strong> is the attractive force holding atoms or ions together, stabilising them by an overall <strong>loss of energy</strong>. Attractive forces lower energy; repulsive forces raise it. The stronger the bonds, the more stable the compound; weakly bonded compounds react to form stronger bonds.</p>"
  },
  {
   "id": "s1",
   "title": "Lewis and Kossel theories",
   "html": "<p><strong>Lewis</strong>: an atom is a positive <strong>kernel</strong> (nucleus + inner electrons) plus an outer shell holding at most <strong>eight</strong> electrons; the <strong>octet</strong> is a stable configuration. Atoms reach it by <strong>gaining or losing</strong> electrons (NaCl, MgCl₂) or by <strong>sharing</strong> (F₂); only <strong>valence electrons</strong> take part. <strong>Lewis symbols</strong> show valence electrons as dots (Li 1, O 6, Ne 8); valency = number of dots or 8 minus it. <strong>Kossel</strong>: noble gases separate the very electronegative halogens from the very electropositive alkali metals; ions with a noble-gas configuration (ns² np⁶) attract electrostatically: an <strong>electrovalent</strong> bond (e.g. MgCl₂). <strong>Duet rule</strong> for H (Z ≤ 4, structure of He); <strong>octet rule</strong> for periods 2 and 3. A shared electron pair (binding doublet) is drawn as a dash (H–H).</p>"
  },
  {
   "id": "s2",
   "title": "Types of bonds",
   "html": "<p><strong>Covalent</strong>: electrons <strong>shared</strong> between atoms (typical of organic, carbon compounds). <strong>Polar covalent</strong>: unequal sharing because the more <strong>electronegative</strong> atom pulls the pair; partial charges appear (water). <strong>Hydrogen bond</strong>: weaker than ionic or covalent bonds; a hydrogen bonded to an electronegative atom such as oxygen carries a partial positive charge and is attracted to the negative charges of a neighbouring atom; responsible for many properties of water. <strong>Ionic (electrovalent)</strong>: strong electrostatic attraction between cations and anions arranged in a <strong>crystal lattice</strong> stabilised by the <strong>lattice enthalpy</strong>; favoured by low <strong>ionisation energy</strong> of the cation-forming atom, high <strong>electron gain enthalpy</strong> of the anion-forming atom and high lattice enthalpy; typically <strong>metal + non-metal</strong>.</p>"
  },
  {
   "id": "s3",
   "title": "Lewis structures, valence, MO theory",
   "html": "<p><strong>Writing Lewis structures</strong>: (1) add the valence electrons (CH₄: 4 + 4 = 8); (2) add one electron per negative charge, subtract one per positive charge; (3) draw the skeleton and place bonding pairs; (4) the <strong>least electronegative atom is central</strong>, H and F terminal; (5) use remaining pairs for multiple bonds or lone pairs so each atom gets an octet. Example <strong>CO</strong>: 4 + 6 = 10 electrons → <strong>triple bond</strong> with a lone pair on each atom. <strong>Valence</strong> = number of covalent bonds an atom can make.</p><p><strong>Molecular orbital theory (LCAO)</strong>: only atomic orbitals of comparable symmetry and close energy combine; <strong>as many MOs form as AOs combined</strong>, each with a defined energy: <strong>bonding</strong> and <strong>antibonding</strong> (σ from axial overlap, π from side overlap). For A₂ molecules with Z ≤ 7, <strong>s-p interaction</strong> places π below σz. <strong>H₂</strong>: two 1s AOs give σ1s and σ*1s; configuration <strong>σ1s²</strong>. From the 8 valence AOs (2s, 2p) of second-period diatomics come 4 bonding and 4 antibonding MOs.</p>"
  }
 ],
 "exam": [
  "Bond = attraction lowering energy; stronger bonds = more stable compound.",
  "Lewis: kernel + up to 8 outer electrons; octet by gain, loss or sharing.",
  "Kossel: ions with noble-gas configuration → electrovalent bond.",
  "Duet rule for H; octet for periods 2-3.",
  "Covalent: shared pair. Polar covalent: unequal sharing (water).",
  "Hydrogen bond: weak, δ+ H attracted to electronegative neighbours.",
  "Ionic: cations + anions in a lattice; metal + non-metal.",
  "Lewis structure: count valence e⁻, central least electronegative atom, complete octets; CO has a triple bond.",
  "MO (LCAO): n AOs → n MOs, bonding and antibonding; σ axial, π lateral.",
  "H₂: σ1s²."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Types of chemical bonds",
   "caption": "From sharing to transfer. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"240\" y1=\"70\" x2=\"280\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"480\" y1=\"70\" x2=\"520\" y2=\"70\"/>",
   "parts": {
    "cov": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"40\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Covalent: shared",
      "electron pair (H₂, F₂)"
     ],
     "lx": 140.0,
     "ly": 68.0
    },
    "pol": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"280\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Polar covalent: unequal",
      "sharing (H₂O)"
     ],
     "lx": 380.0,
     "ly": 68.0
    },
    "ion": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"520\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Ionic: electron transfer,",
      "electrostatic (NaCl, MgCl₂)"
     ],
     "lx": 620.0,
     "ly": 68.0
    },
    "hb": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"40\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Hydrogen bond: weak,",
      "H near O, N, F"
     ],
     "lx": 140.0,
     "ly": 198.0
    },
    "oct": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"280\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Octet (duet for H):",
      "noble gas structure"
     ],
     "lx": 380.0,
     "ly": 198.0
    },
    "mo": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"520\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "MO theory (LCAO):",
      "bonding + antibonding"
     ],
     "lx": 620.0,
     "ly": 198.0
    }
   },
   "arrows": {
    "cov": [
     {
      "t": [
       40.0,
       48.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "pol": [
     {
      "t": [
       280.0,
       48.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "ion": [
     {
      "t": [
       520.0,
       48.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "hb": [
     {
      "t": [
       40.0,
       178.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "oct": [
     {
      "t": [
       280.0,
       178.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "mo": [
     {
      "t": [
       520.0,
       178.0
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
   "root": "Chemical bonds",
   "branches": [
    [
     "Theories",
     [
      "Lewis: octet, dots",
      "Kossel: ions",
      "Duet (H)"
     ]
    ],
    [
     "Bond types",
     [
      "Covalent",
      "Polar covalent",
      "Hydrogen bond",
      "Ionic"
     ]
    ],
    [
     "Lewis structures",
     [
      "Count valence e⁻",
      "Central: least electronegative",
      "Complete octets",
      "CO: triple bond"
     ]
    ],
    [
     "MO theory",
     [
      "LCAO",
      "Bonding / antibonding",
      "σ axial, π lateral",
      "H₂: σ1s²"
     ]
    ]
   ]
  }
 },
 "mcqs": [
  {
   "q": "Forming a chemical bond:",
   "options": [
    "Increases energy",
    "Has no energy change",
    "Destroys atoms",
    "Lowers the overall energy"
   ],
   "answer": 3,
   "why": "Stability comes from energy loss.",
   "slides": [
    {
     "src": "files/slides/chem1-bonds/36.jpg",
     "lec": "Chemical bonds",
     "n": 36
    }
   ]
  },
  {
   "q": "In Lewis theory, the kernel is:",
   "options": [
    "Only the nucleus",
    "A lone pair",
    "Nucleus + inner electrons",
    "The valence shell"
   ],
   "answer": 2,
   "why": "The outer shell holds up to 8 electrons.",
   "slides": [
    {
     "src": "files/slides/chem1-bonds/37.jpg",
     "lec": "Chemical bonds",
     "n": 37
    }
   ]
  },
  {
   "q": "Which electrons form chemical bonds?",
   "options": [
    "Valence electrons",
    "Inner electrons",
    "All electrons",
    "Nuclear particles"
   ],
   "answer": 0,
   "why": "Shown as dots in Lewis symbols.",
   "slides": [
    {
     "src": "files/slides/chem1-bonds/37.jpg",
     "lec": "Chemical bonds",
     "n": 37
    },
    {
     "src": "files/slides/chem1-bonds/47.jpg",
     "lec": "Chemical bonds",
     "n": 47
    }
   ]
  },
  {
   "q": "How many dots does oxygen's Lewis symbol have?",
   "options": [
    "4",
    "2",
    "6",
    "8"
   ],
   "answer": 2,
   "why": "Six valence electrons.",
   "slides": [
    {
     "src": "files/slides/chem1-bonds/38.jpg",
     "lec": "Chemical bonds",
     "n": 38
    }
   ]
  },
  {
   "q": "The duet rule applies to:",
   "options": [
    "Hydrogen",
    "Chlorine",
    "Sodium",
    "Carbon"
   ],
   "answer": 0,
   "why": "It reaches the He structure.",
   "slides": [
    {
     "src": "files/slides/chem1-bonds/50.jpg",
     "lec": "Chemical bonds",
     "n": 50
    }
   ]
  },
  {
   "q": "A covalent bond is formed by:",
   "options": [
    "Hydrogen only",
    "Sharing of an electron pair",
    "Transfer of electrons",
    "Attraction between ions"
   ],
   "answer": 1,
   "why": "Typical of carbon compounds.",
   "slides": [
    {
     "src": "files/slides/chem1-bonds/41.jpg",
     "lec": "Chemical bonds",
     "n": 41
    }
   ]
  },
  {
   "q": "In a polar covalent bond:",
   "options": [
    "No electrons are shared",
    "Electrons are shared equally",
    "Electronegative atom pulls pair",
    "Ions are formed"
   ],
   "answer": 2,
   "why": "Water is an example.",
   "slides": [
    {
     "src": "files/slides/chem1-bonds/42.jpg",
     "lec": "Chemical bonds",
     "n": 42
    }
   ]
  },
  {
   "q": "Compared with ionic and covalent bonds, hydrogen bonds are:",
   "options": [
    "Stronger",
    "Identical",
    "Nuclear",
    "Weaker"
   ],
   "answer": 3,
   "why": "They shape water's properties.",
   "slides": [
    {
     "src": "files/slides/chem1-bonds/43.jpg",
     "lec": "Chemical bonds",
     "n": 43
    }
   ]
  },
  {
   "q": "An ionic bond typically forms between:",
   "options": [
    "Two non-metals",
    "A metal and a non-metal",
    "Two identical atoms",
    "Two noble gases"
   ],
   "answer": 1,
   "why": "E.g. NaCl, MgCl₂.",
   "slides": [
    {
     "src": "files/slides/chem1-bonds/45.jpg",
     "lec": "Chemical bonds",
     "n": 45
    }
   ]
  },
  {
   "q": "Which favours ionic bond formation?",
   "options": [
    "Low ionisation energy of the cation-forming atom",
    "Low lattice enthalpy",
    "Equal electronegativities",
    "High ionisation energy of the metal"
   ],
   "answer": 0,
   "why": "Plus high electron gain enthalpy of the anion-forming atom.",
   "slides": [
    {
     "src": "files/slides/chem1-bonds/45.jpg",
     "lec": "Chemical bonds",
     "n": 45
    }
   ]
  },
  {
   "q": "In a Lewis structure, the central atom is usually the:",
   "options": [
    "Least electronegative",
    "Fluorine",
    "Hydrogen",
    "Most electronegative"
   ],
   "answer": 0,
   "why": "H and F are terminal.",
   "slides": [
    {
     "src": "files/slides/chem1-bonds/48.jpg",
     "lec": "Chemical bonds",
     "n": 48
    }
   ]
  },
  {
   "q": "How many valence electrons does CO have in total?",
   "options": [
    "14",
    "12",
    "8",
    "10"
   ],
   "answer": 3,
   "why": "4 (C) + 6 (O); triple bond.",
   "slides": [
    {
     "src": "files/slides/chem1-bonds/49.jpg",
     "lec": "Chemical bonds",
     "n": 49
    }
   ]
  },
  {
   "q": "In LCAO theory, combining 2 atomic orbitals gives:",
   "options": [
    "1 MO",
    "4 MOs",
    "No MOs",
    "2 MOs"
   ],
   "answer": 3,
   "why": "Number of MOs = number of AOs.",
   "slides": [
    {
     "src": "files/slides/chem1-bonds/53.jpg",
     "lec": "Chemical bonds",
     "n": 53
    }
   ]
  },
  {
   "q": "A π molecular orbital comes from:",
   "options": [
    "Side overlap",
    "s orbitals only",
    "Axial overlap",
    "Nuclear fusion"
   ],
   "answer": 0,
   "why": "σ comes from axial overlap.",
   "slides": [
    {
     "src": "files/slides/chem1-bonds/55.jpg",
     "lec": "Chemical bonds",
     "n": 55
    },
    {
     "src": "files/slides/chem1-bonds/56.jpg",
     "lec": "Chemical bonds",
     "n": 56
    }
   ]
  },
  {
   "q": "The electron configuration of H₂ is:",
   "options": [
    "σ1s² σ*1s²",
    "σ1s²",
    "σ1s¹",
    "σ*1s²"
   ],
   "answer": 1,
   "why": "Both electrons in the bonding MO.",
   "slides": [
    {
     "src": "files/slides/chem1-bonds/37.jpg",
     "lec": "Chemical bonds",
     "n": 37
    },
    {
     "src": "files/slides/chem1-bonds/39.jpg",
     "lec": "Chemical bonds",
     "n": 39
    }
   ]
  },
  {
   "q": "Which element is at the arrow?",
   "target": "cov",
   "options": [
    "Ionic bond",
    "Hydrogen bond",
    "Polar covalent",
    "Covalent bond"
   ],
   "answer": 3,
   "why": "The arrow points to: Covalent bond. Two atoms share a pair of electrons (a binding doublet), common in carbon compounds."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "pol",
   "options": [
    "Covalent bond",
    "Hydrogen bond",
    "Polar covalent",
    "Octet and duet rules"
   ],
   "answer": 2,
   "why": "The arrow points to: Polar covalent. The more electronegative atom pulls the shared pair, creating partial charges δ+ and δ−."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "ion",
   "options": [
    "Polar covalent",
    "Ionic bond",
    "Hydrogen bond",
    "Octet and duet rules"
   ],
   "answer": 1,
   "why": "The arrow points to: Ionic bond. Electrostatic attraction between cations and anions in a crystal lattice; favoured by low ionisation energy and high lattice enthalpy."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "hb",
   "options": [
    "Polar covalent",
    "Hydrogen bond",
    "Octet and duet rules",
    "Ionic bond"
   ],
   "answer": 1,
   "why": "The arrow points to: Hydrogen bond. Weaker attraction between a δ+ hydrogen and a lone pair on a neighbouring electronegative atom; explains many properties of water."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "oct",
   "options": [
    "Octet and duet rules",
    "Hydrogen bond",
    "Ionic bond",
    "Molecular orbitals"
   ],
   "answer": 0,
   "why": "The arrow points to: Octet and duet rules. Atoms gain, lose or share electrons to reach 8 outer electrons (2 for H)."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "mo",
   "options": [
    "Covalent bond",
    "Ionic bond",
    "Molecular orbitals",
    "Hydrogen bond"
   ],
   "answer": 2,
   "why": "The arrow points to: Molecular orbitals. Atomic orbitals of similar energy and symmetry combine: as many MOs as AOs, bonding and antibonding."
  },
  {
   "q": "How many valence electrons are used to draw the Lewis structure of H₂O?",
   "options": [
    "6",
    "9",
    "8",
    "10"
   ],
   "answer": 2,
   "why": "Add the valence electrons; add one per negative charge, subtract one per positive charge.",
   "x": 1
  },
  {
   "q": "How many valence electrons are used to draw the Lewis structure of NH₃?",
   "options": [
    "9",
    "6",
    "8",
    "10"
   ],
   "answer": 2,
   "why": "Add the valence electrons; add one per negative charge, subtract one per positive charge.",
   "x": 1
  },
  {
   "q": "How many valence electrons are used to draw the Lewis structure of CH₄?",
   "options": [
    "6",
    "8",
    "10",
    "9"
   ],
   "answer": 1,
   "why": "Add the valence electrons; add one per negative charge, subtract one per positive charge.",
   "x": 1
  },
  {
   "q": "How many valence electrons are used to draw the Lewis structure of CO₂?",
   "options": [
    "18",
    "17",
    "16",
    "14"
   ],
   "answer": 2,
   "why": "Add the valence electrons; add one per negative charge, subtract one per positive charge.",
   "x": 1
  },
  {
   "q": "How many valence electrons are used to draw the Lewis structure of N₂?",
   "options": [
    "10",
    "8",
    "11",
    "12"
   ],
   "answer": 0,
   "why": "Add the valence electrons; add one per negative charge, subtract one per positive charge.",
   "x": 1
  },
  {
   "q": "How many valence electrons are used to draw the Lewis structure of O₂?",
   "options": [
    "14",
    "12",
    "13",
    "10"
   ],
   "answer": 1,
   "why": "Add the valence electrons; add one per negative charge, subtract one per positive charge.",
   "x": 1
  },
  {
   "q": "How many valence electrons are used to draw the Lewis structure of HCN?",
   "options": [
    "10",
    "8",
    "11",
    "12"
   ],
   "answer": 0,
   "why": "Add the valence electrons; add one per negative charge, subtract one per positive charge.",
   "x": 1
  },
  {
   "q": "How many valence electrons are used to draw the Lewis structure of NH₄⁺?",
   "options": [
    "10",
    "6",
    "8",
    "9"
   ],
   "answer": 2,
   "why": "Add the valence electrons; add one per negative charge, subtract one per positive charge.",
   "x": 1
  },
  {
   "q": "How many valence electrons are used to draw the Lewis structure of OH⁻?",
   "options": [
    "9",
    "10",
    "8",
    "6"
   ],
   "answer": 2,
   "why": "Add the valence electrons; add one per negative charge, subtract one per positive charge.",
   "x": 1
  },
  {
   "q": "How many valence electrons are used to draw the Lewis structure of H₃O⁺?",
   "options": [
    "10",
    "6",
    "9",
    "8"
   ],
   "answer": 3,
   "why": "Add the valence electrons; add one per negative charge, subtract one per positive charge.",
   "x": 1
  },
  {
   "q": "How many valence electrons are used to draw the Lewis structure of NO₃⁻?",
   "options": [
    "24",
    "22",
    "25",
    "26"
   ],
   "answer": 0,
   "why": "Add the valence electrons; add one per negative charge, subtract one per positive charge.",
   "x": 1
  },
  {
   "q": "How many valence electrons are used to draw the Lewis structure of SO₄²⁻?",
   "options": [
    "33",
    "34",
    "32",
    "30"
   ],
   "answer": 2,
   "why": "Add the valence electrons; add one per negative charge, subtract one per positive charge.",
   "x": 1
  },
  {
   "q": "How many valence electrons are used to draw the Lewis structure of CO₃²⁻?",
   "options": [
    "24",
    "26",
    "25",
    "22"
   ],
   "answer": 0,
   "why": "Add the valence electrons; add one per negative charge, subtract one per positive charge.",
   "x": 1
  },
  {
   "q": "How many valence electrons are used to draw the Lewis structure of Cl₂?",
   "options": [
    "12",
    "15",
    "14",
    "16"
   ],
   "answer": 2,
   "why": "Add the valence electrons; add one per negative charge, subtract one per positive charge.",
   "x": 1
  },
  {
   "q": "How many valence electrons are used to draw the Lewis structure of HCl?",
   "options": [
    "10",
    "6",
    "8",
    "9"
   ],
   "answer": 2,
   "why": "Add the valence electrons; add one per negative charge, subtract one per positive charge.",
   "x": 1
  },
  {
   "q": "How many valence electrons are used to draw the Lewis structure of C₂H₆?",
   "options": [
    "15",
    "12",
    "16",
    "14"
   ],
   "answer": 3,
   "why": "Add the valence electrons; add one per negative charge, subtract one per positive charge.",
   "x": 1
  },
  {
   "q": "How many valence electrons are used to draw the Lewis structure of C₂H₄?",
   "options": [
    "10",
    "13",
    "12",
    "14"
   ],
   "answer": 2,
   "why": "Add the valence electrons; add one per negative charge, subtract one per positive charge.",
   "x": 1
  },
  {
   "q": "How many valence electrons are used to draw the Lewis structure of C₂H₂?",
   "options": [
    "10",
    "12",
    "8",
    "11"
   ],
   "answer": 0,
   "why": "Add the valence electrons; add one per negative charge, subtract one per positive charge.",
   "x": 1
  },
  {
   "q": "How many valence electrons are used to draw the Lewis structure of PCl₃?",
   "options": [
    "27",
    "28",
    "24",
    "26"
   ],
   "answer": 3,
   "why": "Add the valence electrons; add one per negative charge, subtract one per positive charge.",
   "x": 1
  },
  {
   "q": "How many valence electrons are used to draw the Lewis structure of H₂S?",
   "options": [
    "8",
    "10",
    "6",
    "9"
   ],
   "answer": 0,
   "why": "Add the valence electrons; add one per negative charge, subtract one per positive charge.",
   "x": 1
  },
  {
   "q": "How many valence electrons are used to draw the Lewis structure of CCl₄?",
   "options": [
    "32",
    "34",
    "33",
    "30"
   ],
   "answer": 0,
   "why": "Add the valence electrons; add one per negative charge, subtract one per positive charge.",
   "x": 1
  },
  {
   "q": "How many valence electrons are used to draw the Lewis structure of F₂?",
   "options": [
    "16",
    "14",
    "15",
    "12"
   ],
   "answer": 1,
   "why": "Add the valence electrons; add one per negative charge, subtract one per positive charge.",
   "x": 1
  },
  {
   "q": "The bond between Na and Cl is mainly:",
   "options": [
    "Polar covalent",
    "Pure covalent",
    "Metallic",
    "Ionic"
   ],
   "answer": 3,
   "why": "Metal + non-metal: ionic; identical atoms: pure covalent; different non-metals: polar covalent.",
   "x": 1
  },
  {
   "q": "The bond between Mg and O is mainly:",
   "options": [
    "Ionic",
    "Pure covalent",
    "Metallic",
    "Polar covalent"
   ],
   "answer": 0,
   "why": "Metal + non-metal: ionic; identical atoms: pure covalent; different non-metals: polar covalent.",
   "x": 1
  },
  {
   "q": "The bond between K and Br is mainly:",
   "options": [
    "Ionic",
    "Pure covalent",
    "Polar covalent",
    "Metallic"
   ],
   "answer": 0,
   "why": "Metal + non-metal: ionic; identical atoms: pure covalent; different non-metals: polar covalent.",
   "x": 1
  },
  {
   "q": "The bond between Ca and F is mainly:",
   "options": [
    "Ionic",
    "Pure covalent",
    "Polar covalent",
    "Metallic"
   ],
   "answer": 0,
   "why": "Metal + non-metal: ionic; identical atoms: pure covalent; different non-metals: polar covalent.",
   "x": 1
  },
  {
   "q": "The bond between H and H is mainly:",
   "options": [
    "Metallic",
    "Pure covalent",
    "Polar covalent",
    "Ionic"
   ],
   "answer": 1,
   "why": "Metal + non-metal: ionic; identical atoms: pure covalent; different non-metals: polar covalent.",
   "x": 1
  },
  {
   "q": "The bond between Cl and Cl is mainly:",
   "options": [
    "Ionic",
    "Pure covalent",
    "Metallic",
    "Polar covalent"
   ],
   "answer": 1,
   "why": "Metal + non-metal: ionic; identical atoms: pure covalent; different non-metals: polar covalent.",
   "x": 1
  },
  {
   "q": "The bond between O and O is mainly:",
   "options": [
    "Metallic",
    "Ionic",
    "Polar covalent",
    "Pure covalent"
   ],
   "answer": 3,
   "why": "Metal + non-metal: ionic; identical atoms: pure covalent; different non-metals: polar covalent.",
   "x": 1
  },
  {
   "q": "The bond between H and Cl is mainly:",
   "options": [
    "Pure covalent",
    "Polar covalent",
    "Metallic",
    "Ionic"
   ],
   "answer": 1,
   "why": "Metal + non-metal: ionic; identical atoms: pure covalent; different non-metals: polar covalent.",
   "x": 1
  },
  {
   "q": "The bond between H and O is mainly:",
   "options": [
    "Pure covalent",
    "Ionic",
    "Polar covalent",
    "Metallic"
   ],
   "answer": 2,
   "why": "Metal + non-metal: ionic; identical atoms: pure covalent; different non-metals: polar covalent.",
   "x": 1
  },
  {
   "q": "The bond between N and H is mainly:",
   "options": [
    "Polar covalent",
    "Pure covalent",
    "Metallic",
    "Ionic"
   ],
   "answer": 0,
   "why": "Metal + non-metal: ionic; identical atoms: pure covalent; different non-metals: polar covalent.",
   "x": 1
  },
  {
   "q": "The bond between C and O is mainly:",
   "options": [
    "Pure covalent",
    "Metallic",
    "Polar covalent",
    "Ionic"
   ],
   "answer": 2,
   "why": "Metal + non-metal: ionic; identical atoms: pure covalent; different non-metals: polar covalent.",
   "x": 1
  },
  {
   "q": "The bond between Li and F is mainly:",
   "options": [
    "Ionic",
    "Polar covalent",
    "Pure covalent",
    "Metallic"
   ],
   "answer": 0,
   "why": "Metal + non-metal: ionic; identical atoms: pure covalent; different non-metals: polar covalent.",
   "x": 1
  },
  {
   "q": "How many covalent bonds does H usually form (its valence)?",
   "options": [
    "3",
    "5",
    "1",
    "2"
   ],
   "answer": 2,
   "why": "Valence = number of single electrons available, or 8 minus the number of valence electrons.",
   "x": 1
  },
  {
   "q": "How many covalent bonds does O usually form (its valence)?",
   "options": [
    "4",
    "2",
    "1",
    "3"
   ],
   "answer": 1,
   "why": "Valence = number of single electrons available, or 8 minus the number of valence electrons.",
   "x": 1
  },
  {
   "q": "How many covalent bonds does N usually form (its valence)?",
   "options": [
    "5",
    "3",
    "4",
    "2"
   ],
   "answer": 1,
   "why": "Valence = number of single electrons available, or 8 minus the number of valence electrons.",
   "x": 1
  },
  {
   "q": "How many covalent bonds does C usually form (its valence)?",
   "options": [
    "5",
    "3",
    "4",
    "6"
   ],
   "answer": 2,
   "why": "Valence = number of single electrons available, or 8 minus the number of valence electrons.",
   "x": 1
  },
  {
   "q": "How many covalent bonds does F usually form (its valence)?",
   "options": [
    "1",
    "5",
    "3",
    "2"
   ],
   "answer": 0,
   "why": "Valence = number of single electrons available, or 8 minus the number of valence electrons.",
   "x": 1
  },
  {
   "q": "How many covalent bonds does Cl usually form (its valence)?",
   "options": [
    "5",
    "2",
    "3",
    "1"
   ],
   "answer": 3,
   "why": "Valence = number of single electrons available, or 8 minus the number of valence electrons.",
   "x": 1
  },
  {
   "q": "How many covalent bonds does S usually form (its valence)?",
   "options": [
    "3",
    "1",
    "2",
    "4"
   ],
   "answer": 2,
   "why": "Valence = number of single electrons available, or 8 minus the number of valence electrons.",
   "x": 1
  },
  {
   "q": "How many lone pairs are on the central atom of H₂O?",
   "options": [
    "4",
    "2",
    "1",
    "3"
   ],
   "answer": 1,
   "notes": [
    "Wrong: 4 pairs would need 8 non-bonding electrons; O has only 6 valence electrons.",
    "Correct: O keeps 4 non-bonding electrons, which is 2 pairs.",
    "Wrong: 1 pair would leave O with 6 electrons around it, short of the octet.",
    "Wrong: 3 pairs is the count for Cl in HCl."
   ],
   "why": "Lone pairs on the central atom = (valence electrons of the central atom − electrons used in its bonds) ÷ 2. O has 6 valence electrons and uses 2 in its two O–H bonds: 4 left, so 2 lone pairs.",
   "x": 1
  },
  {
   "q": "How many lone pairs are on the central atom of NH₃?",
   "options": [
    "3",
    "2",
    "0",
    "1"
   ],
   "answer": 3,
   "notes": [
    "Wrong: 3 pairs would need 6 non-bonding electrons; N has 5 and uses 3 in bonds.",
    "Wrong: 2 pairs is H₂O, where O has 6 valence electrons.",
    "Wrong: 0 pairs is CH₄, where all 4 carbon electrons bond.",
    "Correct: N keeps 2 non-bonding electrons: 1 pair."
   ],
   "why": "Lone pairs on the central atom = (valence electrons of the central atom − electrons used in its bonds) ÷ 2. N has 5 valence electrons and uses 3 in its three N–H bonds: 2 left, so 1 lone pair.",
   "x": 1
  },
  {
   "q": "How many lone pairs are on the central atom of CH₄?",
   "options": [
    "1",
    "0",
    "3",
    "2"
   ],
   "answer": 1,
   "notes": [
    "Wrong: Carbon has no electrons left after its 4 bonds.",
    "Correct: All 4 valence electrons of C are in bonds.",
    "Wrong: 3 pairs is Cl in HCl.",
    "Wrong: 2 pairs is O in H₂O."
   ],
   "why": "Lone pairs on the central atom = (valence electrons of the central atom − electrons used in its bonds) ÷ 2. C has 4 valence electrons and uses all 4 in its four C–H bonds: no lone pair.",
   "x": 1
  },
  {
   "q": "How many lone pairs are on the central atom of H₂S?",
   "options": [
    "2",
    "1",
    "3",
    "4"
   ],
   "answer": 0,
   "notes": [
    "Correct: S keeps 4 non-bonding electrons: 2 pairs.",
    "Wrong: 1 pair is N in NH₃.",
    "Wrong: 3 pairs is Cl in HCl.",
    "Wrong: 4 pairs would need 8 non-bonding electrons."
   ],
   "why": "Lone pairs on the central atom = (valence electrons of the central atom − electrons used in its bonds) ÷ 2. S, like O in the same group, has 6 valence electrons and uses 2 in its two S–H bonds: 2 lone pairs, as in water.",
   "x": 1
  },
  {
   "q": "How many lone pairs are on the central atom of HCl (on Cl)?",
   "options": [
    "5",
    "2",
    "4",
    "3"
   ],
   "answer": 3,
   "notes": [
    "Wrong: 5 pairs would mean 10 non-bonding electrons, more than Cl has.",
    "Wrong: 2 pairs is O in H₂O.",
    "Wrong: 4 pairs would leave no electron for the bond.",
    "Correct: Cl keeps 6 non-bonding electrons: 3 pairs."
   ],
   "why": "Lone pairs on the central atom = (valence electrons of the central atom − electrons used in its bonds) ÷ 2. Cl has 7 valence electrons and uses 1 in the H–Cl bond: 6 left, so 3 lone pairs.",
   "x": 1
  },
  {
   "q": "Combining 2 atomic orbitals gives how many molecular orbitals?",
   "options": [
    "2",
    "1",
    "3",
    "4"
   ],
   "answer": 0,
   "why": "As many MOs as AOs combined (half bonding, half antibonding).",
   "x": 1
  },
  {
   "q": "Combining 4 atomic orbitals gives how many molecular orbitals?",
   "options": [
    "2",
    "8",
    "4",
    "5"
   ],
   "answer": 2,
   "why": "As many MOs as AOs combined (half bonding, half antibonding).",
   "x": 1
  },
  {
   "q": "Combining 6 atomic orbitals gives how many molecular orbitals?",
   "options": [
    "7",
    "12",
    "6",
    "3"
   ],
   "answer": 2,
   "why": "As many MOs as AOs combined (half bonding, half antibonding).",
   "x": 1
  },
  {
   "q": "Combining 8 atomic orbitals gives how many molecular orbitals?",
   "options": [
    "4",
    "9",
    "16",
    "8"
   ],
   "answer": 3,
   "why": "As many MOs as AOs combined (half bonding, half antibonding).",
   "x": 1
  },
  {
   "q": "A dash (H–H) in a Lewis structure represents:",
   "options": [
    "A single electron",
    "A shared electron pair",
    "An ionic charge",
    "A lone pair"
   ],
   "answer": 1,
   "notes": [
    "Wrong: A single electron is drawn as a dot.",
    "Correct: A dash is one shared pair of electrons.",
    "Wrong: Charges are written as + or − signs.",
    "Wrong: Lone pairs are drawn as pairs of dots on one atom."
   ],
   "why": "A shared electron pair, the binding doublet, is drawn as a dash: H–H.",
   "x": 1
  },
  {
   "q": "Which is NOT a step in writing a Lewis structure?",
   "options": [
    "Completing octets with lone pairs or multiple bonds",
    "Placing H as the central atom",
    "Adding electrons for negative charges",
    "Counting valence electrons"
   ],
   "answer": 1,
   "why": "H and F are terminal.",
   "x": 1
  },
  {
   "q": "The CO molecule contains:",
   "options": [
    "A single bond",
    "A triple bond and one lone pair on each atom",
    "An ionic bond",
    "A double bond and no lone pairs"
   ],
   "answer": 1,
   "notes": [
    "Wrong: A single bond would leave both atoms short of the octet.",
    "Correct: Triple bond plus one lone pair on C and one on O: 10 electrons in all.",
    "Wrong: C and O are both non-metals: they share electrons.",
    "Wrong: A double bond with no lone pairs uses only 4 of the 10 electrons."
   ],
   "why": "CO has 4 + 6 = 10 valence electrons: a triple bond uses 6 and the remaining 4 form one lone pair on each atom.",
   "x": 1
  },
  {
   "q": "Hydrogen bonds are responsible for many properties of:",
   "options": [
    "Sodium metal",
    "Noble gases",
    "Methane",
    "Water"
   ],
   "answer": 3,
   "notes": [
    "Wrong: Sodium is held by metallic bonding.",
    "Wrong: Noble gases form almost no bonds.",
    "Wrong: Methane has no H on an electronegative atom, so no hydrogen bonds.",
    "Correct: Water molecules are held together by hydrogen bonds."
   ],
   "why": "A hydrogen bonded to oxygen carries a partial positive charge and is attracted to the lone pairs of a neighbouring molecule: these hydrogen bonds explain many properties of water.",
   "x": 1
  },
  {
   "q": "Ionic compounds form:",
   "options": [
    "Gases at room temperature",
    "A crystal lattice stabilised by lattice enthalpy",
    "Discrete molecules only",
    "Metallic bonds"
   ],
   "answer": 1,
   "notes": [
    "Wrong: Ionic compounds are crystalline solids at room temperature.",
    "Correct: Ions pack into a lattice stabilised by lattice enthalpy.",
    "Wrong: There are no discrete molecules in an ionic crystal, only a repeating lattice.",
    "Wrong: Metallic bonding is a different type, between metal atoms."
   ],
   "why": "Ionic compounds are cations and anions arranged in a crystal lattice, stabilised by the lattice enthalpy.",
   "x": 1
  },
  {
   "q": "Kossel's theory explains:",
   "options": [
    "The electrovalent bond",
    "Molecular orbitals",
    "Hydrogen bonds",
    "The covalent bond"
   ],
   "answer": 0,
   "notes": [
    "Correct: Kossel's theory is about ions attracting: the electrovalent bond.",
    "Wrong: Molecular orbitals are the LCAO theory.",
    "Wrong: Hydrogen bonds are a weaker, separate interaction.",
    "Wrong: Sharing of electrons is Lewis's covalent bond."
   ],
   "why": "Kossel: ions with a noble-gas configuration attract electrostatically, the electrovalent (ionic) bond, as in MgCl₂.",
   "x": 1
  },
  {
   "q": "The octet rule applies to atoms of:",
   "options": [
    "Transition metals only",
    "Periods 2 and 3",
    "Period 1 only",
    "Noble gases only"
   ],
   "answer": 1,
   "why": "H follows the duet rule.",
   "x": 1
  },
  {
   "q": "A σ molecular orbital comes from:",
   "options": [
    "Axial overlap",
    "Ionic attraction",
    "Side overlap",
    "No overlap"
   ],
   "answer": 0,
   "notes": [
    "Correct: Head-on overlap along the bond axis gives a σ orbital.",
    "Wrong: Ionic attraction involves no orbital overlap.",
    "Wrong: Side overlap gives π orbitals.",
    "Wrong: Without overlap no molecular orbital forms."
   ],
   "why": "Axial (head-on) overlap of atomic orbitals gives σ orbitals; side overlap gives π orbitals.",
   "x": 1
  },
  {
   "q": "For A₂ molecules with Z ≤ 7, s-p interaction places:",
   "options": [
    "All MOs at the same energy",
    "σ*2s below σ2s",
    "π below σz",
    "σz below π"
   ],
   "answer": 2,
   "notes": [
    "Wrong: s–p interaction separates the levels.",
    "Wrong: An antibonding orbital always lies above its bonding partner.",
    "Correct: With s–p mixing, π2p lies below σ2pz.",
    "Wrong: σz below π is the order for O₂ and F₂, where s–p mixing is small."
   ],
   "why": "For B₂, C₂ and N₂ (Z ≤ 7), 2s–2p mixing pushes σ2pz up, so the π2p orbitals lie below σ2pz.",
   "x": 1
  },
  {
   "q": "From the 8 valence AOs (2s, 2p) of a second-period diatomic, we get:",
   "options": [
    "8 bonding MOs",
    "2 bonding and 6 antibonding",
    "4 bonding and 4 antibonding MOs",
    "4 MOs in total"
   ],
   "answer": 2,
   "notes": [
    "Wrong: Each bonding MO comes with an antibonding partner.",
    "Wrong: The split is equal: 4 and 4.",
    "Correct: 8 AOs give 4 bonding and 4 antibonding MOs.",
    "Wrong: 8 AOs give 8 MOs, not 4."
   ],
   "why": "As many MOs form as AOs combine: 8 AOs give 8 MOs, half bonding and half antibonding.",
   "x": 1
  },
  {
   "q": "Covalent bonds are typical of:",
   "options": [
    "Organic compounds",
    "Noble gases",
    "Metal salts",
    "Alloys"
   ],
   "answer": 0,
   "notes": [
    "Correct: Carbon compounds are held by shared electrons.",
    "Wrong: Noble gases form almost no bonds.",
    "Wrong: Metal salts are ionic.",
    "Wrong: Alloys are held by metallic bonding."
   ],
   "why": "Covalent bonds, shared electrons, are typical of organic (carbon) compounds.",
   "x": 1
  },
  {
   "q": "Weakly bonded compounds tend to:",
   "options": [
    "Have high bond energy",
    "Be the most stable",
    "Never react",
    "React to form stronger bonds"
   ],
   "answer": 3,
   "notes": [
    "Wrong: Weak bonds mean low bond energy.",
    "Wrong: Strongly bonded compounds are the most stable.",
    "Wrong: Weakly bonded compounds react readily.",
    "Correct: They react to form stronger, more stable bonds."
   ],
   "why": "The stronger the bonds, the more stable the compound; weakly bonded compounds react to form stronger bonds.",
   "x": 1
  },
  {
   "q": "How many valence electrons does SO₂ have in total for its Lewis structure?",
   "options": [
    "19",
    "18",
    "16",
    "20"
   ],
   "answer": 1,
   "notes": [
    "Wrong: 19 is odd; SO₂ has no extra electron.",
    "Correct: S 6 + O 6 × 2 = 18 valence electrons.",
    "Wrong: 16 would leave out one oxygen's electrons.",
    "Wrong: 20 would need 2 extra electrons, as in an anion."
   ],
   "why": "S 6 + O 6 × 2 = 18 valence electrons.",
   "x": 1
  },
  {
   "q": "How many valence electrons does O₃ have in total for its Lewis structure?",
   "options": [
    "18",
    "16",
    "19",
    "20"
   ],
   "answer": 0,
   "notes": [
    "Correct: O 6 × 3 = 18 valence electrons.",
    "Wrong: 16 is one O short of 2 electrons.",
    "Wrong: 19 is odd; ozone is neutral.",
    "Wrong: 20 would need a 2− charge."
   ],
   "why": "O 6 × 3 = 18 valence electrons.",
   "x": 1
  },
  {
   "q": "How many valence electrons does NO₂⁻ have in total for its Lewis structure?",
   "options": [
    "16",
    "20",
    "19",
    "18"
   ],
   "answer": 3,
   "notes": [
    "Wrong: 16 forgets the extra electron and miscounts O.",
    "Wrong: 20 would be a 3− ion.",
    "Wrong: 19 adds 2 for a 1− charge.",
    "Correct: 17 + 1 for the negative charge = 18."
   ],
   "why": "N 5 + O 6 × 2 = 17, plus 1 for the negative charge = 18.",
   "x": 1
  },
  {
   "q": "How many valence electrons does CH₃OH have in total for its Lewis structure?",
   "options": [
    "14",
    "12",
    "15",
    "16"
   ],
   "answer": 0,
   "notes": [
    "Correct: C 4 + H 1 × 4 + O 6 = 14 valence electrons.",
    "Wrong: 12 leaves out 2 electrons.",
    "Wrong: 15 is odd; methanol is neutral.",
    "Wrong: 16 would add 2 electrons."
   ],
   "why": "C 4 + H 1 × 4 + O 6 = 14 valence electrons.",
   "x": 1
  },
  {
   "q": "How many valence electrons does H₂O₂ have in total for its Lewis structure?",
   "options": [
    "12",
    "15",
    "16",
    "14"
   ],
   "answer": 3,
   "notes": [
    "Wrong: 12 leaves out 2 electrons.",
    "Wrong: 15 is odd; H₂O₂ is neutral.",
    "Wrong: 16 would add 2 electrons.",
    "Correct: H 1 × 2 + O 6 × 2 = 14 valence electrons."
   ],
   "why": "H 1 × 2 + O 6 × 2 = 14 valence electrons.",
   "x": 1
  },
  {
   "q": "How many valence electrons does BF₃ have in total for its Lewis structure?",
   "options": [
    "24",
    "26",
    "22",
    "25"
   ],
   "answer": 0,
   "notes": [
    "Correct: B 3 + F 7 × 3 = 24 valence electrons.",
    "Wrong: 26 would need 2 extra electrons.",
    "Wrong: 22 leaves out 2 electrons.",
    "Wrong: 25 is odd; BF₃ is neutral."
   ],
   "why": "B 3 + F 7 × 3 = 24 valence electrons.",
   "x": 1
  },
  {
   "q": "How many valence electrons does SiH₄ have in total for its Lewis structure?",
   "options": [
    "10",
    "6",
    "8",
    "9"
   ],
   "answer": 2,
   "notes": [
    "Wrong: 10 adds 2 electrons.",
    "Wrong: 6 leaves out 2 electrons.",
    "Correct: Si 4 + H 1 × 4 = 8 valence electrons, as for CH₄ (same group).",
    "Wrong: 9 is odd; SiH₄ is neutral."
   ],
   "why": "Si 4 + H 1 × 4 = 8 valence electrons, as for CH₄ (same group).",
   "x": 1
  },
  {
   "q": "How many valence electrons does PH₃ have in total for its Lewis structure?",
   "options": [
    "8",
    "6",
    "9",
    "10"
   ],
   "answer": 0,
   "notes": [
    "Correct: P 5 + H 1 × 3 = 8 valence electrons, as for NH₃ (same group).",
    "Wrong: 6 leaves out 2 electrons.",
    "Wrong: 9 is odd; PH₃ is neutral.",
    "Wrong: 10 adds 2 electrons."
   ],
   "why": "P 5 + H 1 × 3 = 8 valence electrons, as for NH₃ (same group).",
   "x": 1
  },
  {
   "q": "How many valence electrons does CN⁻ have in total for its Lewis structure?",
   "options": [
    "10",
    "12",
    "11",
    "8"
   ],
   "answer": 0,
   "notes": [
    "Correct: C 4 + N 5 = 9, plus 1 for the negative charge = 10.",
    "Wrong: 12 adds 3 for a 1− charge.",
    "Wrong: 11 adds 2 for a 1− charge.",
    "Wrong: 8 subtracts instead of adding."
   ],
   "why": "C 4 + N 5 = 9, plus 1 for the negative charge = 10.",
   "x": 1
  },
  {
   "q": "How many valence electrons does NO⁺ have in total for its Lewis structure?",
   "options": [
    "10",
    "8",
    "12",
    "11"
   ],
   "answer": 0,
   "notes": [
    "Correct: 11 − 1 for the positive charge = 10.",
    "Wrong: 8 removes 3 electrons.",
    "Wrong: 12 adds an electron instead of removing it.",
    "Wrong: 11 forgets the positive charge."
   ],
   "why": "N 5 + O 6 = 11, minus 1 for the positive charge = 10.",
   "x": 1
  },
  {
   "q": "The bond between K and Cl is mainly:",
   "options": [
    "Pure covalent",
    "Ionic",
    "Metallic",
    "Polar covalent"
   ],
   "answer": 1,
   "notes": [
    "Wrong: Identical atoms are needed for pure covalent.",
    "Correct: K gives its electron to Cl: ionic.",
    "Wrong: Metallic bonding is between metal atoms.",
    "Wrong: The difference is too large for sharing: K⁺ and Cl⁻ form."
   ],
   "why": "Metal + non-metal with a large electronegativity difference, K 0.8 and Cl 3.2: an ionic bond.",
   "x": 1
  },
  {
   "q": "The bond between N and N is mainly:",
   "options": [
    "Pure covalent",
    "Ionic",
    "Polar covalent",
    "Metallic"
   ],
   "answer": 0,
   "notes": [
    "Correct: Identical atoms, equal sharing.",
    "Wrong: Ionic needs a metal and a non-metal.",
    "Wrong: Identical atoms have no electronegativity difference.",
    "Wrong: Nitrogen is a non-metal."
   ],
   "why": "Two identical atoms share equally: a pure covalent bond, a triple bond in N₂.",
   "x": 1
  },
  {
   "q": "The bond between C and H is mainly:",
   "options": [
    "Metallic",
    "Pure covalent",
    "Polar covalent",
    "Ionic"
   ],
   "answer": 2,
   "notes": [
    "Wrong: Metallic bonding is between metal atoms.",
    "Wrong: C and H are not identical, so sharing is not exactly equal.",
    "Correct: Small difference: shared unequally, polar covalent.",
    "Wrong: The difference is far too small for ions."
   ],
   "why": "C 2.55 and H 2.20 differ slightly: unequal sharing, a weakly polar covalent bond.",
   "x": 1
  },
  {
   "q": "The bond between Na and O is mainly:",
   "options": [
    "Metallic",
    "Pure covalent",
    "Ionic",
    "Polar covalent"
   ],
   "answer": 2,
   "notes": [
    "Wrong: Metallic bonding is between metal atoms.",
    "Wrong: The atoms are different, so not pure covalent.",
    "Correct: Na gives electrons to O: ionic.",
    "Wrong: The difference is too large for sharing."
   ],
   "why": "Na 0.9 and O 3.4: a metal and a strongly electronegative non-metal: ionic, as in Na₂O.",
   "x": 1
  },
  {
   "q": "The bond between F and F is mainly:",
   "options": [
    "Ionic",
    "Pure covalent",
    "Polar covalent",
    "Metallic"
   ],
   "answer": 1,
   "notes": [
    "Wrong: Ionic needs a large electronegativity difference.",
    "Correct: Identical atoms, equal sharing.",
    "Wrong: Identical atoms have no difference to polarise the bond.",
    "Wrong: Fluorine is a non-metal."
   ],
   "why": "Two identical atoms share equally: pure covalent, as in F₂.",
   "x": 1
  },
  {
   "q": "The bond between S and O is mainly:",
   "options": [
    "Polar covalent",
    "Metallic",
    "Pure covalent",
    "Ionic"
   ],
   "answer": 0,
   "notes": [
    "Correct: Different non-metals sharing unequally.",
    "Wrong: Both are non-metals.",
    "Wrong: The atoms differ, so the sharing is unequal.",
    "Wrong: The difference is too small for ions."
   ],
   "why": "S 2.6 and O 3.4: two non-metals with a moderate difference, a polar covalent bond.",
   "x": 1
  },
  {
   "q": "The bond between Mg and Cl is mainly:",
   "options": [
    "Pure covalent",
    "Metallic",
    "Ionic",
    "Polar covalent"
   ],
   "answer": 2,
   "notes": [
    "Wrong: The atoms differ strongly.",
    "Wrong: Metallic bonding is between metal atoms.",
    "Correct: Mg 1.3 and Cl 3.2: metal + non-metal; Mg loses 2 electrons, as in MgCl₂.",
    "Wrong: The difference is too large for sharing."
   ],
   "why": "Mg 1.3 and Cl 3.2: metal + non-metal; Mg loses 2 electrons, as in MgCl₂.",
   "x": 1
  },
  {
   "q": "The bond between H and F is mainly:",
   "options": [
    "Pure covalent",
    "Polar covalent",
    "Ionic",
    "Metallic"
   ],
   "answer": 1,
   "notes": [
    "Wrong: The atoms differ, so the sharing is unequal.",
    "Correct: Unequal sharing, with δ+ on H and δ− on F.",
    "Wrong: HF is a molecule, not a lattice of ions.",
    "Wrong: Both are non-metals."
   ],
   "why": "H 2.2 and F 4.0: two non-metals sharing very unequally: a strongly polar covalent bond.",
   "x": 1
  },
  {
   "q": "In MgCl₂, magnesium:",
   "options": [
    "Shares 4 electrons",
    "Keeps its electrons",
    "Gains 2 electrons",
    "Loses 2 electrons to reach a noble-gas configuration"
   ],
   "answer": 3,
   "notes": [
    "Wrong: Ionic compounds transfer electrons, they do not share them.",
    "Wrong: Mg gives its electrons away.",
    "Wrong: Chlorine gains electrons; magnesium loses them.",
    "Correct: Mg loses 2 electrons and reaches the configuration of neon."
   ],
   "why": "Mg loses its 2 valence electrons to become Mg²⁺ with the neon configuration; each Cl gains one.",
   "x": 1
  },
  {
   "q": "In F₂, the octet is reached by:",
   "options": [
    "Electron transfer",
    "Sharing one electron pair",
    "A triple bond",
    "Losing 7 electrons"
   ],
   "answer": 1,
   "notes": [
    "Wrong: Two identical atoms cannot transfer electrons to each other.",
    "Correct: One shared pair completes both octets.",
    "Wrong: F₂ has a single bond.",
    "Wrong: Losing 7 electrons would need enormous energy."
   ],
   "why": "Each F has 7 valence electrons; sharing one pair gives each an octet: F–F.",
   "x": 1
  },
  {
   "q": "The Lewis symbol of lithium has:",
   "options": [
    "2 dots",
    "3 dots",
    "1 dot",
    "7 dots"
   ],
   "answer": 2,
   "why": "One valence electron.",
   "x": 1
  },
  {
   "q": "The Lewis symbol of neon has:",
   "options": [
    "2 dots",
    "8 dots",
    "0 dots",
    "10 dots"
   ],
   "answer": 1,
   "notes": [
    "Wrong: 2 dots is helium, or a group 2 element.",
    "Correct: Neon has 8 valence electrons.",
    "Wrong: Dots show valence electrons; neon has 8.",
    "Wrong: Only the valence electrons are drawn, not all 10."
   ],
   "why": "Lewis symbols show valence electrons as dots: neon has 8 (2s² 2p⁶).",
   "x": 1
  },
  {
   "q": "A polar covalent bond carries:",
   "options": [
    "No charge separation",
    "Partial charges δ+ and δ−",
    "Full ionic charges",
    "Only positive charges"
   ],
   "answer": 1,
   "notes": [
    "Wrong: Unequal sharing separates charge partially.",
    "Correct: The charges are partial, δ+ and δ−.",
    "Wrong: Full charges belong to ionic bonds.",
    "Wrong: There is a δ− on the more electronegative atom as well."
   ],
   "why": "The more electronegative atom pulls the shared pair: partial charges δ− and δ+ appear, as in water.",
   "x": 1
  },
  {
   "q": "The configuration of H₂ in MO theory is σ1s². Its antibonding orbital σ*1s is:",
   "options": [
    "Absent",
    "Empty",
    "Full",
    "Half-filled"
   ],
   "answer": 1,
   "notes": [
    "Wrong: σ*1s exists; it is simply not filled.",
    "Correct: Both electrons are in σ1s, so σ*1s is empty.",
    "Wrong: A full σ*1s would cancel the bond, as in He₂.",
    "Wrong: Half-filled σ*1s is H₂⁻ or He₂⁺."
   ],
   "why": "H₂ has 2 electrons, both in σ1s; the antibonding σ*1s stays empty, giving bond order 1.",
   "x": 1
  },
  {
   "q": "In the Lewis structure of N₂, the nitrogen atoms are joined by:",
   "options": [
    "A single bond",
    "A double bond",
    "An ionic bond",
    "A triple bond"
   ],
   "answer": 3,
   "why": "10 valence electrons: N≡N with one lone pair each.",
   "x": 1
  },
  {
   "q": "In CO₂, each oxygen is joined to carbon by:",
   "options": [
    "A triple bond",
    "A double bond",
    "A hydrogen bond",
    "A single bond"
   ],
   "answer": 1,
   "why": "O=C=O, 16 valence electrons.",
   "x": 1
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Define a chemical bond.",
   "back": "The attractive force holding atoms/ions together, stabilising them by an overall loss of energy."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Lewis theory of bonding?",
   "back": "Atom = kernel + outer shell (max 8); octet reached by gaining, losing or sharing valence electrons; Lewis symbols show valence electrons as dots."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Kossel theory?",
   "back": "Halogens gain and alkali metals lose electrons to reach noble-gas configuration; the ions attract electrostatically (electrovalent bond)."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Octet and duet rules?",
   "back": "Atoms reach a noble-gas structure: 2 electrons for H (duet), 8 for periods 2-3 (octet)."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Four main bond types?",
   "back": "Covalent (shared pair), polar covalent (unequal sharing), hydrogen bond (weak δ+ H attraction), ionic (electrostatic between ions)."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Conditions for ionic bonding?",
   "back": "Low ionisation energy (cation), high electron gain enthalpy (anion), high lattice enthalpy; usually metal + non-metal."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Steps to write a Lewis structure?",
   "back": "Count valence e⁻ (adjust for charge), draw skeleton with least electronegative atom central, place bonding pairs, complete octets with lone pairs or multiple bonds."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Principles of MO (LCAO) theory?",
   "back": "AOs of similar symmetry and energy combine; n AOs → n MOs (bonding and antibonding); σ axial, π lateral overlap; H₂ = σ1s²."
  },
  {
   "id": "img-cov",
   "type": "image",
   "target": "cov",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Covalent bond. Two atoms share a pair of electrons (a binding doublet), common in carbon compounds."
  },
  {
   "id": "img-pol",
   "type": "image",
   "target": "pol",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Polar covalent. The more electronegative atom pulls the shared pair, creating partial charges δ+ and δ−."
  },
  {
   "id": "img-ion",
   "type": "image",
   "target": "ion",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Ionic bond. Electrostatic attraction between cations and anions in a crystal lattice; favoured by low ionisation energy and high lattice enthalpy."
  },
  {
   "id": "img-hb",
   "type": "image",
   "target": "hb",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Hydrogen bond. Weaker attraction between a δ+ hydrogen and a lone pair on a neighbouring electronegative atom; explains many properties of water."
  },
  {
   "id": "img-oct",
   "type": "image",
   "target": "oct",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Octet and duet rules. Atoms gain, lose or share electrons to reach 8 outer electrons (2 for H)."
  },
  {
   "id": "img-mo",
   "type": "image",
   "target": "mo",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Molecular orbitals. Atomic orbitals of similar energy and symmetry combine: as many MOs as AOs, bonding and antibonding."
  }
 ],
 "deeper": [
  {
   "title": "Why CO needs a triple bond",
   "html": "<p>Carbon brings 4 valence electrons and oxygen 6, 10 in all. A single bond plus lone pairs completes oxygen's octet but leaves carbon with only 4 electrons around it. Moving lone pairs into shared pairs until both atoms have 8 gives a triple bond, which also explains why carbon monoxide is so stable and binds haemoglobin so tightly.</p><p class='src'>Source: the lecture's Lewis structure example.</p>"
  },
  {
   "title": "Why antibonding orbitals exist",
   "html": "<p>When two atomic orbitals combine, their waves can add in phase, building electron density between the nuclei (bonding, lower energy), or out of phase, leaving a node between them (antibonding, higher energy). Both always form together, which is why the number of molecular orbitals equals the number of atomic orbitals combined.</p><p class='src'>Source: the lecture's molecular orbital slides.</p>"
  }
 ],
 "resources": [
  {
   "title": "Chemical bonds (Khan Academy)",
   "url": "https://www.khanacademy.org/science/chemistry/chemical-bonds",
   "kind": "Website",
   "why": "Ionic, covalent and polar bonds, Lewis structures.",
   "note": ""
  },
  {
   "title": "Molecular orbital theory (Chemistry LibreTexts)",
   "url": "https://chem.libretexts.org/",
   "kind": "Website",
   "why": "Search 'molecular orbital theory' for diagrams.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Chemical bonds (Khan Academy)",
   "url": "https://www.khanacademy.org/science/chemistry/chemical-bonds"
  },
  {
   "name": "Molecular orbital theory (Chemistry LibreTexts)",
   "url": "https://chem.libretexts.org/"
  }
 ],
 "verified": "22 Sep 2026"
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["chem1-solutions"] = {
 "id": "chem1-solutions",
 "subject": "chem1",
 "group": "General chemistry",
 "title": "Chemistry in solutions",
 "sourceFile": "General chemistry 6+7: Chapter IV Chemistry in solutions (2022-2023) (General Chemistry, Prof. Tarik Ouchbani)",
 "sourceUrl": "https://drive.google.com/file/d/1RxHn5W7gkw1peYCCL72PvYf8gSYcPbO_/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "The big picture",
   "html": "<p>A <strong>solution</strong> is a <strong>homogeneous mixture</strong> of two or more components with particles <strong>smaller than 1 nm</strong>, forming a single phase (sugar or salt in water, soda water). The <strong>solvent</strong> dissolves the <strong>solute</strong> and is usually in greater amount; either can be solid, liquid or gas, giving <strong>nine types</strong> of solutions (air: gas in gas; alloys: solid solutions; tincture of iodine: iodine in alcohol). Properties: homogeneous, particles invisible, <strong>no light scattering</strong>, stable (no sedimentation), <strong>not separable by filtration</strong>.</p>"
  },
  {
   "id": "s1",
   "title": "Concentration",
   "html": "<p>'Dilute' and 'concentrated' are qualitative. Quantitative units: <strong>mass concentration</strong> (amount of solute per litre); <strong>ppm, ppb, ppt</strong> (for dilute aqueous solutions, 1 kg ≈ 1 L, so <strong>1 ppm = 1 mg/L</strong>, 1 ppb = 1 µg/L, 1 ppt = 1 ng/L); <strong>mass %</strong> (w/w); <strong>volume %</strong> (v/v); <strong>mass/volume %</strong> (w/v: grams per 100 mL, used in pharmacy); <strong>molarity</strong> (M = moles of solute per <strong>litre of solution</strong>; 0.25 M ethanol = 0.25 mol per litre; n = m/M_solute = C·V); <strong>molality</strong> (m = moles per <strong>kg of solvent</strong>); <strong>normality</strong> (gram equivalents per litre; <strong>N = molarity × valency</strong>, i.e. × number of H⁺ or OH⁻); <strong>mole fraction</strong> x_A = n_A/(n_A + n_B). Molarity depends on <strong>temperature</strong>; molality and mole fraction do not.</p>"
  },
  {
   "id": "s2",
   "title": "Dilution and safety",
   "html": "<p><strong>Dilution</strong> adds solvent to lower concentration; <strong>concentration</strong> removes solvent. Moles of solute stay constant, so <strong>M₁V₁ = M₂V₂</strong>. Safety: <strong>always add acid to water</strong>, never water to concentrated acid: mixing releases heat, and water poured into acid can boil and spatter concentrated acid; acid added to water warms a large volume of water only slightly.</p>"
  },
  {
   "id": "s3",
   "title": "Aqueous solutions, saturation, acids and bases",
   "html": "<p>An <strong>aqueous solution</strong> has water as solvent. The body is ~65% water (22% of bone, up to 76% of brain; ~45 L in a 70 kg person). Water is an <strong>ionising solvent</strong> transporting nutrients, wastes and gases; it dissolves <strong>hydrophilic</strong> substances (acids, bases, many salts), not hydrophobic ones (fats, oils). <strong>Electrolytes</strong> (NaCl, KCl) give conducting ions; <strong>non-electrolytes</strong> (sugar) dissolve as intact molecules and do not conduct. <strong>Solubility</strong> = maximum concentration at equilibrium under given conditions: <strong>saturated</strong> (= solubility), <strong>unsaturated</strong> (below), <strong>supersaturated</strong> (above; non-equilibrium, e.g. an unopened fizzy drink losing CO₂).</p><p>Water is <strong>amphoteric</strong> (proton donor and acceptor); about one molecule in half a billion dissociates: 2 H₂O ⇌ H₃O⁺ + OH⁻. <strong>Kw = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴</strong> at 25 °C. <strong>Neutral</strong>: both 10⁻⁷ M; <strong>acidic</strong>: [H₃O⁺] > 10⁻⁷; <strong>basic</strong>: [H₃O⁺] < 10⁻⁷. <strong>pH = −log[H₃O⁺]</strong> ('potential of hydrogen'): measures acidity; pH 7 neutral at 25 °C, below 7 acidic, above 7 basic.</p>"
  }
 ],
 "exam": [
  "Solution: homogeneous, particles < 1 nm, single phase, no light scattering, not filterable.",
  "Solvent dissolves solute; nine types by physical state.",
  "1 ppm = 1 mg/L (dilute aqueous).",
  "Molarity = mol/L solution (T-dependent); molality = mol/kg solvent (T-independent).",
  "Normality = molarity × valency (H⁺/OH⁻).",
  "n = m/M = C·V; dilution M₁V₁ = M₂V₂.",
  "Always add acid to water.",
  "Body ~65% water; electrolytes conduct, sugar does not.",
  "Saturated, unsaturated, supersaturated.",
  "Kw = 10⁻¹⁴ at 25 °C; neutral [H₃O⁺] = 10⁻⁷; pH = −log[H₃O⁺]."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Ways to express concentration",
   "caption": "Pick the unit for the job. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs>",
   "parts": {
    "mol": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"40\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Molarity M = n / V(L)",
      "(depends on T)"
     ],
     "lx": 140.0,
     "ly": 68.0
    },
    "molal": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"280\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Molality m = n / kg",
      "solvent (T-independent)"
     ],
     "lx": 380.0,
     "ly": 68.0
    },
    "norm": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"520\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Normality N = M ×",
      "valency (H⁺ or OH⁻)"
     ],
     "lx": 620.0,
     "ly": 68.0
    },
    "pct": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"40\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "% w/w, % v/v,",
      "% w/v (per 100 mL)"
     ],
     "lx": 140.0,
     "ly": 198.0
    },
    "ppm": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"280\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "ppm = mg/L; ppb = µg/L;",
      "ppt = ng/L"
     ],
     "lx": 380.0,
     "ly": 198.0
    },
    "dil": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"520\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Dilution:",
      "M₁V₁ = M₂V₂"
     ],
     "lx": 620.0,
     "ly": 198.0
    }
   },
   "arrows": {
    "mol": [
     {
      "t": [
       40.0,
       48.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "molal": [
     {
      "t": [
       280.0,
       48.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "norm": [
     {
      "t": [
       520.0,
       48.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "pct": [
     {
      "t": [
       40.0,
       178.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "ppm": [
     {
      "t": [
       280.0,
       178.0
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "dil": [
     {
      "t": [
       520.0,
       178.0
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
   "root": "Chemistry in solutions",
   "branches": [
    [
     "Solutions",
     [
      "Homogeneous, < 1 nm",
      "Solvent + solute",
      "9 types"
     ]
    ],
    [
     "Concentration",
     [
      "ppm = mg/L",
      "% w/w, v/v, w/v",
      "Molarity, molality",
      "Normality, mole fraction"
     ]
    ],
    [
     "Dilution",
     [
      "M₁V₁ = M₂V₂",
      "Acid into water"
     ]
    ],
    [
     "Water",
     [
      "Body ~65%",
      "Electrolytes",
      "Saturation"
     ]
    ],
    [
     "Acids & bases",
     [
      "Kw = 10⁻¹⁴",
      "Neutral 10⁻⁷",
      "pH = −log[H₃O⁺]"
     ]
    ]
   ]
  }
 },
 "mcqs": [
  {
   "q": "A solution is a:",
   "options": [
    "Heterogeneous mixture",
    "Suspension",
    "Colloid that scatters light",
    "Homogeneous mixture with particles < 1 nm"
   ],
   "answer": 3,
   "why": "Single phase.",
   "slides": [
    {
     "src": "files/slides/chem1-solutions/04.jpg",
     "lec": "Chemistry in solutions",
     "n": 4
    }
   ]
  },
  {
   "q": "In tincture of iodine, the solvent is:",
   "options": [
    "Iodine",
    "Air",
    "Alcohol",
    "Water"
   ],
   "answer": 2,
   "why": "Iodine is the solute.",
   "slides": [
    {
     "src": "files/slides/chem1-solutions/06.jpg",
     "lec": "Chemistry in solutions",
     "n": 6
    }
   ]
  },
  {
   "q": "How many types of solutions exist by physical state?",
   "options": [
    "6",
    "9",
    "3",
    "12"
   ],
   "answer": 1,
   "why": "Any state as solute or solvent.",
   "slides": [
    {
     "src": "files/slides/chem1-solutions/07.jpg",
     "lec": "Chemistry in solutions",
     "n": 7
    }
   ]
  },
  {
   "q": "Which property belongs to a true solution?",
   "options": [
    "It can be separated by filtration",
    "It scatters light",
    "Its particles do not sediment",
    "Particles are visible"
   ],
   "answer": 2,
   "why": "It is stable.",
   "slides": [
    {
     "src": "files/slides/chem1-solutions/09.jpg",
     "lec": "Chemistry in solutions",
     "n": 9
    }
   ]
  },
  {
   "q": "For dilute aqueous solutions, 1 ppm equals:",
   "options": [
    "1 mg/L",
    "1 µg/L",
    "1 ng/L",
    "1 g/L"
   ],
   "answer": 0,
   "why": "Assuming 1 kg ≈ 1 L."
  },
  {
   "q": "Molarity is defined as:",
   "options": [
    "Equivalents per litre",
    "Moles of solute per litre of solution",
    "Moles per kg of solvent",
    "Grams per 100 mL"
   ],
   "answer": 1,
   "why": "M = n/V.",
   "slides": [
    {
     "src": "files/slides/chem1-solutions/14.jpg",
     "lec": "Chemistry in solutions",
     "n": 14
    },
    {
     "src": "files/slides/chem1-solutions/15.jpg",
     "lec": "Chemistry in solutions",
     "n": 15
    }
   ]
  },
  {
   "q": "Which unit is independent of temperature?",
   "options": [
    "Normality",
    "Mass concentration per litre",
    "Molality",
    "Molarity"
   ],
   "answer": 2,
   "why": "Also mole fraction.",
   "slides": [
    {
     "src": "files/slides/chem1-solutions/17.jpg",
     "lec": "Chemistry in solutions",
     "n": 17
    }
   ]
  },
  {
   "q": "The normality of 1 M H₂SO₄ is:",
   "options": [
    "4 N",
    "1 N",
    "0.5 N",
    "2 N"
   ],
   "answer": 3,
   "why": "Two H⁺ per molecule.",
   "slides": [
    {
     "src": "files/slides/chem1-solutions/15.jpg",
     "lec": "Chemistry in solutions",
     "n": 15
    }
   ]
  },
  {
   "q": "How much 2 M stock is needed to make 100 mL of 0.5 M solution?",
   "options": [
    "200 mL",
    "25 mL",
    "10 mL",
    "50 mL"
   ],
   "answer": 1,
   "why": "M₁V₁ = M₂V₂: 2 × V = 0.5 × 100.",
   "slides": [
    {
     "src": "files/slides/chem1-solutions/13.jpg",
     "lec": "Chemistry in solutions",
     "n": 13
    },
    {
     "src": "files/slides/chem1-solutions/14.jpg",
     "lec": "Chemistry in solutions",
     "n": 14
    }
   ]
  },
  {
   "q": "When diluting a strong acid you should:",
   "options": [
    "Add the acid to the water",
    "Add water to the acid",
    "Use boiling water",
    "Mix quickly with heat"
   ],
   "answer": 0,
   "why": "The heat is absorbed by the water.",
   "slides": [
    {
     "src": "files/slides/chem1-solutions/20.jpg",
     "lec": "Chemistry in solutions",
     "n": 20
    }
   ]
  },
  {
   "q": "About what percentage of the human body is water?",
   "options": [
    "65%",
    "45%",
    "90%",
    "25%"
   ],
   "answer": 0,
   "why": "About 45 L in a 70 kg person.",
   "slides": [
    {
     "src": "files/slides/chem1-solutions/21.jpg",
     "lec": "Chemistry in solutions",
     "n": 21
    }
   ]
  },
  {
   "q": "Which solute makes water conduct electricity?",
   "options": [
    "Oil",
    "Sugar",
    "Ethanol",
    "NaCl"
   ],
   "answer": 3,
   "why": "It is an electrolyte.",
   "slides": [
    {
     "src": "files/slides/chem1-solutions/22.jpg",
     "lec": "Chemistry in solutions",
     "n": 22
    }
   ]
  },
  {
   "q": "A supersaturated solution:",
   "options": [
    "Is at equilibrium",
    "Is always solid",
    "Contains no solute",
    "Exceeds its solubility"
   ],
   "answer": 3,
   "why": "E.g. a fizzy drink before going flat.",
   "slides": [
    {
     "src": "files/slides/chem1-solutions/24.jpg",
     "lec": "Chemistry in solutions",
     "n": 24
    }
   ]
  },
  {
   "q": "At 25 °C, Kw equals:",
   "options": [
    "10⁻¹⁴",
    "7",
    "10⁻¹",
    "10⁻⁷"
   ],
   "answer": 0,
   "why": "[H₃O⁺][OH⁻].",
   "slides": [
    {
     "src": "files/slides/chem1-solutions/28.jpg",
     "lec": "Chemistry in solutions",
     "n": 28
    }
   ]
  },
  {
   "q": "A solution with [H₃O⁺] = 10⁻⁴ M is:",
   "options": [
    "Neutral",
    "Acidic",
    "Saturated",
    "Basic"
   ],
   "answer": 1,
   "why": "pH 4.",
   "slides": [
    {
     "src": "files/slides/chem1-solutions/50.jpg",
     "lec": "Chemistry in solutions",
     "n": 50
    },
    {
     "src": "files/slides/chem1-solutions/51.jpg",
     "lec": "Chemistry in solutions",
     "n": 51
    }
   ]
  },
  {
   "q": "pH is defined as:",
   "options": [
    "[H₃O⁺] × 10⁷",
    "Kw / [H₃O⁺]",
    "log[OH⁻]",
    "−log[H₃O⁺]"
   ],
   "answer": 3,
   "why": "Potential of hydrogen.",
   "slides": [
    {
     "src": "files/slides/chem1-solutions/32.jpg",
     "lec": "Chemistry in solutions",
     "n": 32
    }
   ]
  },
  {
   "q": "Which element is at the arrow?",
   "target": "mol",
   "options": [
    "Molality",
    "Percentages",
    "Molarity",
    "Normality"
   ],
   "answer": 2,
   "why": "The arrow points to: Molarity. Moles of solute per litre of solution; n = C·V; varies with temperature."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "molal",
   "options": [
    "Percentages",
    "Molality",
    "Molarity",
    "Trace units"
   ],
   "answer": 1,
   "why": "The arrow points to: Molality. Moles of solute per kg of solvent; independent of temperature, like mole fraction."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "norm",
   "options": [
    "Trace units",
    "Normality",
    "Molality",
    "Percentages"
   ],
   "answer": 1,
   "why": "The arrow points to: Normality. Gram equivalents per litre: N = M × number of H⁺ or OH⁻ exchanged."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "pct",
   "options": [
    "Percentages",
    "Molality",
    "Trace units",
    "Normality"
   ],
   "answer": 0,
   "why": "The arrow points to: Percentages. Mass %, volume %, and mass/volume % (pharmacy: grams per 100 mL)."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "ppm",
   "options": [
    "Trace units",
    "Normality",
    "Percentages",
    "Dilution"
   ],
   "answer": 0,
   "why": "The arrow points to: Trace units. For dilute aqueous solutions, 1 kg ≈ 1 L: 1 ppm = 1 mg/L."
  },
  {
   "q": "Which element is at the arrow?",
   "target": "dil",
   "options": [
    "Normality",
    "Molarity",
    "Dilution",
    "Percentages"
   ],
   "answer": 2,
   "why": "The arrow points to: Dilution. Moles of solute are constant, so M₁V₁ = M₂V₂. Always add acid to water."
  },
  {
   "q": "5.85 g of NaCl (M = 58.5 g/mol) are dissolved to make 500 mL of solution. The molarity is:",
   "options": [
    "11.7 M",
    "0.2 M",
    "0.02 M",
    "0.1 M"
   ],
   "answer": 1,
   "why": "n = 5.85/58.5 = 0.1 mol; C = n/V = 0.2 M.",
   "x": 1
  },
  {
   "q": "4.0 g of NaOH (M = 40 g/mol) are dissolved to make 250 mL of solution. The molarity is:",
   "options": [
    "16 M",
    "0.04 M",
    "0.4 M",
    "0.1 M"
   ],
   "answer": 2,
   "why": "n = 4.0/40 = 0.1 mol; C = n/V = 0.4 M.",
   "x": 1
  },
  {
   "q": "9.0 g of glucose (M = 180 g/mol) are dissolved to make 1000 mL of solution. The molarity is:",
   "options": [
    "0.5 M",
    "0.005 M",
    "9 M",
    "0.05 M"
   ],
   "answer": 3,
   "why": "n = 9.0/180 = 0.05 mol; C = n/V = 0.05 M.",
   "x": 1
  },
  {
   "q": "7.45 g of KCl (M = 74.5 g/mol) are dissolved to make 500 mL of solution. The molarity is:",
   "options": [
    "0.2 M",
    "0.02 M",
    "14.9 M",
    "0.1 M"
   ],
   "answer": 0,
   "why": "n = 7.45/74.5 = 0.1 mol; C = n/V = 0.2 M.",
   "x": 1
  },
  {
   "q": "11.7 g of NaCl (M = 58.5 g/mol) are dissolved to make 2000 mL of solution. The molarity is:",
   "options": [
    "5.85 M",
    "0.1 M",
    "0.2 M",
    "0.01 M"
   ],
   "answer": 1,
   "why": "n = 11.7/58.5 = 0.2 mol; C = n/V = 0.1 M.",
   "x": 1
  },
  {
   "q": "2.0 g of NaOH (M = 40 g/mol) are dissolved to make 100 mL of solution. The molarity is:",
   "options": [
    "1.5 M",
    "0.05 M",
    "0.5 M",
    "20 M"
   ],
   "answer": 2,
   "why": "n = 2.0/40 = 0.05 mol; C = n/V = 0.5 M.",
   "x": 1
  },
  {
   "q": "18 g of glucose (M = 180 g/mol) are dissolved to make 500 mL of solution. The molarity is:",
   "options": [
    "0.2 M",
    "36 M",
    "0.1 M",
    "0.02 M"
   ],
   "answer": 0,
   "why": "n = 18/180 = 0.1 mol; C = n/V = 0.2 M.",
   "x": 1
  },
  {
   "q": "1.17 g of NaCl (M = 58.5 g/mol) are dissolved to make 200 mL of solution. The molarity is:",
   "options": [
    "0.01 M",
    "5.85 M",
    "0.02 M",
    "0.1 M"
   ],
   "answer": 3,
   "why": "n = 1.17/58.5 = 0.02 mol; C = n/V = 0.1 M.",
   "x": 1
  },
  {
   "q": "3.42 g of sucrose (M = 342 g/mol) are dissolved to make 100 mL of solution. The molarity is:",
   "options": [
    "0.1 M",
    "34.2 M",
    "1.1 M",
    "0.01 M"
   ],
   "answer": 0,
   "why": "n = 3.42/342 = 0.01 mol; C = n/V = 0.1 M.",
   "x": 1
  },
  {
   "q": "10 g of NaOH (M = 40 g/mol) are dissolved to make 1000 mL of solution. The molarity is:",
   "options": [
    "0.025 M",
    "2.5 M",
    "10 M",
    "0.25 M"
   ],
   "answer": 3,
   "why": "n = 10/40 = 0.25 mol; C = n/V = 0.25 M.",
   "x": 1
  },
  {
   "q": "What volume of 2 M stock is needed to prepare 100 mL of 0.5 M solution?",
   "options": [
    "25 mL",
    "400 mL",
    "75 mL",
    "1 mL"
   ],
   "answer": 0,
   "why": "M₁V₁ = M₂V₂.",
   "x": 1
  },
  {
   "q": "What volume of 1 M stock is needed to prepare 250 mL of 0.1 M solution?",
   "options": [
    "0.1 mL",
    "2.5e+03 mL",
    "25 mL",
    "225 mL"
   ],
   "answer": 2,
   "why": "M₁V₁ = M₂V₂.",
   "x": 1
  },
  {
   "q": "What volume of 6 M stock is needed to prepare 500 mL of 1.5 M solution?",
   "options": [
    "125 mL",
    "2e+03 mL",
    "375 mL",
    "9 mL"
   ],
   "answer": 0,
   "why": "M₁V₁ = M₂V₂.",
   "x": 1
  },
  {
   "q": "What volume of 12 M stock is needed to prepare 1000 mL of 0.6 M solution?",
   "options": [
    "2e+04 mL",
    "7.2 mL",
    "950 mL",
    "50 mL"
   ],
   "answer": 3,
   "why": "M₁V₁ = M₂V₂.",
   "x": 1
  },
  {
   "q": "What volume of 5 M stock is needed to prepare 200 mL of 1 M solution?",
   "options": [
    "160 mL",
    "5 mL",
    "1e+03 mL",
    "40 mL"
   ],
   "answer": 3,
   "why": "M₁V₁ = M₂V₂.",
   "x": 1
  },
  {
   "q": "What volume of 10 M stock is needed to prepare 50 mL of 2 M solution?",
   "options": [
    "20 mL",
    "250 mL",
    "10 mL",
    "40 mL"
   ],
   "answer": 2,
   "why": "M₁V₁ = M₂V₂.",
   "x": 1
  },
  {
   "q": "What volume of 0.5 M stock is needed to prepare 100 mL of 0.1 M solution?",
   "options": [
    "0.05 mL",
    "20 mL",
    "500 mL",
    "80 mL"
   ],
   "answer": 1,
   "why": "M₁V₁ = M₂V₂.",
   "x": 1
  },
  {
   "q": "What volume of 3 M stock is needed to prepare 300 mL of 0.5 M solution?",
   "options": [
    "1.5 mL",
    "250 mL",
    "50 mL",
    "1.8e+03 mL"
   ],
   "answer": 2,
   "why": "M₁V₁ = M₂V₂.",
   "x": 1
  },
  {
   "q": "What volume of 4 M stock is needed to prepare 1000 mL of 0.2 M solution?",
   "options": [
    "0.8 mL",
    "50 mL",
    "2e+04 mL",
    "950 mL"
   ],
   "answer": 1,
   "why": "M₁V₁ = M₂V₂.",
   "x": 1
  },
  {
   "q": "What volume of 2 M stock is needed to prepare 500 mL of 0.4 M solution?",
   "options": [
    "0.8 mL",
    "400 mL",
    "100 mL",
    "2.5e+03 mL"
   ],
   "answer": 2,
   "why": "M₁V₁ = M₂V₂.",
   "x": 1
  },
  {
   "q": "The normality of a 1 M H₂SO₄ solution is:",
   "options": [
    "3 N",
    "2 N",
    "1 N",
    "0.5 N"
   ],
   "answer": 1,
   "why": "N = M × number of H⁺ or OH⁻ = 1 × 2.",
   "x": 1
  },
  {
   "q": "The normality of a 0.5 M HCl solution is:",
   "options": [
    "0 N",
    "1 N",
    "1.5 N",
    "0.5 N"
   ],
   "answer": 3,
   "why": "N = M × number of H⁺ or OH⁻ = 0.5 × 1.",
   "x": 1
  },
  {
   "q": "The normality of a 1 M H₃PO₄ solution is:",
   "options": [
    "0.333333 N",
    "3 N",
    "1 N",
    "4 N"
   ],
   "answer": 1,
   "why": "N = M × number of H⁺ or OH⁻ = 1 × 3.",
   "x": 1
  },
  {
   "q": "The normality of a 2 M NaOH solution is:",
   "options": [
    "3 N",
    "2 N",
    "4 N",
    "0 N"
   ],
   "answer": 1,
   "why": "N = M × number of H⁺ or OH⁻ = 2 × 1.",
   "x": 1
  },
  {
   "q": "The normality of a 0.5 M Ca(OH)₂ solution is:",
   "options": [
    "1 N",
    "0.5 N",
    "2 N",
    "0.25 N"
   ],
   "answer": 0,
   "why": "N = M × number of H⁺ or OH⁻ = 0.5 × 2.",
   "x": 1
  },
  {
   "q": "The normality of a 0.25 M H₂SO₄ solution is:",
   "options": [
    "1.5 N",
    "0.25 N",
    "0.5 N",
    "0.125 N"
   ],
   "answer": 2,
   "why": "N = M × number of H⁺ or OH⁻ = 0.25 × 2.",
   "x": 1
  },
  {
   "q": "A solution has [H₃O⁺] = 10⁻¹ M at 25 °C. Its pH is:",
   "options": [
    "13",
    "2",
    "−1",
    "1"
   ],
   "answer": 3,
   "why": "pH = −log[H₃O⁺]; below 7 acidic, above 7 basic.",
   "x": 1
  },
  {
   "q": "A solution has [H₃O⁺] = 10⁻² M at 25 °C. Its pH is:",
   "options": [
    "2",
    "12",
    "3",
    "−2"
   ],
   "answer": 0,
   "why": "pH = −log[H₃O⁺]; below 7 acidic, above 7 basic.",
   "x": 1
  },
  {
   "q": "A solution has [H₃O⁺] = 10⁻³ M at 25 °C. Its pH is:",
   "options": [
    "3",
    "−3",
    "4",
    "11"
   ],
   "answer": 0,
   "why": "pH = −log[H₃O⁺]; below 7 acidic, above 7 basic.",
   "x": 1
  },
  {
   "q": "A solution has [H₃O⁺] = 10⁻⁴ M at 25 °C. Its pH is:",
   "options": [
    "10",
    "4",
    "5",
    "−4"
   ],
   "answer": 1,
   "why": "pH = −log[H₃O⁺]; below 7 acidic, above 7 basic.",
   "x": 1
  },
  {
   "q": "A solution has [H₃O⁺] = 10⁻⁵ M at 25 °C. Its pH is:",
   "options": [
    "5",
    "6",
    "9",
    "−5"
   ],
   "answer": 0,
   "why": "pH = −log[H₃O⁺]; below 7 acidic, above 7 basic.",
   "x": 1
  },
  {
   "q": "A solution has [H₃O⁺] = 10⁻⁷ M at 25 °C. Its pH is:",
   "options": [
    "8",
    "0",
    "7",
    "−7"
   ],
   "answer": 2,
   "why": "pH = −log[H₃O⁺]; below 7 acidic, above 7 basic.",
   "x": 1
  },
  {
   "q": "A solution has [H₃O⁺] = 10⁻⁹ M at 25 °C. Its pH is:",
   "options": [
    "9",
    "10",
    "5",
    "−9"
   ],
   "answer": 0,
   "why": "pH = −log[H₃O⁺]; below 7 acidic, above 7 basic.",
   "x": 1
  },
  {
   "q": "A solution has [H₃O⁺] = 10⁻¹¹ M at 25 °C. Its pH is:",
   "options": [
    "−11",
    "11",
    "3",
    "12"
   ],
   "answer": 1,
   "why": "pH = −log[H₃O⁺]; below 7 acidic, above 7 basic.",
   "x": 1
  },
  {
   "q": "A solution has [H₃O⁺] = 10⁻¹² M at 25 °C. Its pH is:",
   "options": [
    "13",
    "2",
    "12",
    "−12"
   ],
   "answer": 2,
   "why": "pH = −log[H₃O⁺]; below 7 acidic, above 7 basic.",
   "x": 1
  },
  {
   "q": "At 25 °C, [OH⁻] = 10⁻² M. [H₃O⁺] is:",
   "options": [
    "10⁻¹² M",
    "10¹² M",
    "10⁻² M",
    "10⁻⁷ M"
   ],
   "answer": 0,
   "why": "Kw = [H₃O⁺][OH⁻] = 10⁻¹⁴.",
   "x": 1
  },
  {
   "q": "At 25 °C, [OH⁻] = 10⁻⁴ M. [H₃O⁺] is:",
   "options": [
    "10¹⁰ M",
    "10⁻⁷ M",
    "10⁻¹⁰ M",
    "10⁻⁴ M"
   ],
   "answer": 2,
   "why": "Kw = [H₃O⁺][OH⁻] = 10⁻¹⁴.",
   "x": 1
  },
  {
   "q": "At 25 °C, [OH⁻] = 10⁻⁶ M. [H₃O⁺] is:",
   "options": [
    "10⁻⁶ M",
    "10⁻⁸ M",
    "10⁸ M",
    "10⁻⁷ M"
   ],
   "answer": 1,
   "why": "Kw = [H₃O⁺][OH⁻] = 10⁻¹⁴.",
   "x": 1
  },
  {
   "q": "At 25 °C, [OH⁻] = 10⁻³ M. [H₃O⁺] is:",
   "options": [
    "10⁻¹¹ M",
    "10⁻³ M",
    "10¹¹ M",
    "10⁻⁷ M"
   ],
   "answer": 0,
   "why": "Kw = [H₃O⁺][OH⁻] = 10⁻¹⁴.",
   "x": 1
  },
  {
   "q": "At 25 °C, [OH⁻] = 10⁻⁵ M. [H₃O⁺] is:",
   "options": [
    "10⁻⁷ M",
    "10⁻⁹ M",
    "10⁻⁵ M",
    "10⁹ M"
   ],
   "answer": 1,
   "why": "Kw = [H₃O⁺][OH⁻] = 10⁻¹⁴.",
   "x": 1
  },
  {
   "q": "A dilute aqueous solution contains 1 ppm of a solute. This equals:",
   "options": [
    "1000 mg/L",
    "1 µg/L",
    "1 mg/L",
    "1 g/L"
   ],
   "answer": 2,
   "why": "For dilute aqueous solutions 1 ppm = 1 mg/L, 1 ppb = 1 µg/L.",
   "x": 1
  },
  {
   "q": "A dilute aqueous solution contains 5 ppm of a solute. This equals:",
   "options": [
    "5000 mg/L",
    "5 g/L",
    "5 mg/L",
    "5 µg/L"
   ],
   "answer": 2,
   "why": "For dilute aqueous solutions 1 ppm = 1 mg/L, 1 ppb = 1 µg/L.",
   "x": 1
  },
  {
   "q": "A dilute aqueous solution contains 20 ppm of a solute. This equals:",
   "options": [
    "20000 mg/L",
    "20 mg/L",
    "20 µg/L",
    "20 g/L"
   ],
   "answer": 1,
   "why": "For dilute aqueous solutions 1 ppm = 1 mg/L, 1 ppb = 1 µg/L.",
   "x": 1
  },
  {
   "q": "A dilute aqueous solution contains 0.5 ppm of a solute. This equals:",
   "options": [
    "0.5 µg/L",
    "0.5 g/L",
    "0.5 mg/L",
    "500 mg/L"
   ],
   "answer": 2,
   "why": "For dilute aqueous solutions 1 ppm = 1 mg/L, 1 ppb = 1 µg/L.",
   "x": 1
  },
  {
   "q": "5 g of solute in 100 mL of solution is a w/v percentage of:",
   "options": [
    "5%",
    "0.5%",
    "Cannot be determined",
    "50%"
   ],
   "answer": 0,
   "why": "% w/v = grams per 100 mL.",
   "x": 1
  },
  {
   "q": "0.9 g of solute in 100 mL of solution is a w/v percentage of:",
   "options": [
    "9%",
    "0.09%",
    "Cannot be determined",
    "0.9%"
   ],
   "answer": 3,
   "why": "% w/v = grams per 100 mL.",
   "x": 1
  },
  {
   "q": "10 g of solute in 250 mL of solution is a w/v percentage of:",
   "options": [
    "4%",
    "0.4%",
    "10%",
    "40%"
   ],
   "answer": 0,
   "why": "% w/v = grams per 100 mL.",
   "x": 1
  },
  {
   "q": "A mixture contains 1 mol of A and 9 mol of B. The mole fraction of A is:",
   "options": [
    "0.9",
    "0.11",
    "1",
    "0.1"
   ],
   "answer": 3,
   "why": "x_A = n_A / (n_A + n_B).",
   "x": 1
  },
  {
   "q": "A mixture contains 2 mol of A and 8 mol of B. The mole fraction of A is:",
   "options": [
    "0.2",
    "0.25",
    "0.8",
    "2"
   ],
   "answer": 0,
   "why": "x_A = n_A / (n_A + n_B).",
   "x": 1
  },
  {
   "q": "A mixture contains 0.5 mol of A and 4.5 mol of B. The mole fraction of A is:",
   "options": [
    "0.9",
    "0.11",
    "0.1",
    "0.5"
   ],
   "answer": 2,
   "why": "x_A = n_A / (n_A + n_B).",
   "x": 1
  },
  {
   "q": "A mixture contains 3 mol of A and 7 mol of B. The mole fraction of A is:",
   "options": [
    "0.43",
    "0.7",
    "0.3",
    "3"
   ],
   "answer": 2,
   "why": "x_A = n_A / (n_A + n_B).",
   "x": 1
  },
  {
   "q": "Which concentration unit depends on temperature?",
   "options": [
    "Molarity",
    "Mass of solute per kg of solvent",
    "Mole fraction",
    "Molality"
   ],
   "answer": 0,
   "why": "Volume changes with temperature.",
   "x": 1
  },
  {
   "q": "Which solute dissolves as intact molecules and does not conduct electricity?",
   "options": [
    "HCl",
    "NaCl",
    "Sugar",
    "KCl"
   ],
   "answer": 2,
   "why": "A non-electrolyte.",
   "x": 1
  },
  {
   "q": "Air is a solution of:",
   "options": [
    "Solid in gas",
    "Gas in gas",
    "Solid in solid",
    "Liquid in liquid"
   ],
   "answer": 1,
   "why": "Alloys are solid solutions.",
   "x": 1
  },
  {
   "q": "A true solution:",
   "options": [
    "Does not scatter light and cannot be separated by filtration",
    "Scatters light",
    "Sediments on standing",
    "Contains particles larger than 1 µm"
   ],
   "answer": 0,
   "notes": [
    "Correct: No light scattering and no separation by filtration.",
    "Wrong: Scattering light is the Tyndall effect of colloids.",
    "Wrong: Sedimenting belongs to suspensions.",
    "Wrong: Particles over 1 µm make a suspension."
   ],
   "why": "A true solution has dissolved particles too small to scatter light or be filtered out; it never settles.",
   "x": 1
  },
  {
   "q": "An unsaturated solution contains:",
   "options": [
    "More than its solubility",
    "No solute",
    "Exactly its solubility",
    "Less solute than its solubility"
   ],
   "answer": 3,
   "notes": [
    "Wrong: More than the solubility is supersaturated.",
    "Wrong: With no solute it is just the solvent.",
    "Wrong: Exactly the solubility is saturated.",
    "Correct: Below the solubility: unsaturated."
   ],
   "why": "Unsaturated: less solute than the solubility allows, so more can still dissolve.",
   "x": 1
  },
  {
   "q": "Water is amphoteric because it:",
   "options": [
    "Has no ions",
    "Is neutral",
    "Can donate and accept protons",
    "Conducts electricity strongly"
   ],
   "answer": 2,
   "notes": [
    "Wrong: Water self-ionises slightly.",
    "Wrong: Neutral describes its pH, not its behaviour as acid and base.",
    "Correct: It can donate and accept protons.",
    "Wrong: Pure water conducts electricity poorly."
   ],
   "why": "Water is amphoteric: it can give a proton (acid) or take one (base); it self-ionises into H₃O⁺ and OH⁻.",
   "x": 1
  },
  {
   "q": "When preparing a dilute acid, you should:",
   "options": [
    "Heat the acid first",
    "Add water to the concentrated acid",
    "Mix them quickly in any order",
    "Add the acid slowly to the water"
   ],
   "answer": 3,
   "why": "Water poured into acid can boil and spatter.",
   "x": 1
  },
  {
   "q": "About how much water is in a 70 kg person?",
   "options": [
    "About 70 L",
    "About 100 L",
    "About 45 L",
    "About 5 L"
   ],
   "answer": 2,
   "notes": [
    "Wrong: 70 L would be 100% of body mass.",
    "Wrong: 100 L is more than the whole body mass.",
    "Correct: Water is about 60 to 65% of body mass: roughly 45 L in a 70 kg adult.",
    "Wrong: 5 L is about the blood volume."
   ],
   "why": "Water is about 60 to 65% of body mass: roughly 45 L in a 70 kg adult.",
   "x": 1
  },
  {
   "q": "Water dissolves well:",
   "options": [
    "Hydrophilic substances such as acids, bases and many salts",
    "Fats and oils",
    "Hydrophobic substances",
    "Waxes"
   ],
   "answer": 0,
   "notes": [
    "Correct: Polar water dissolves polar and ionic substances.",
    "Wrong: Fats are non-polar.",
    "Wrong: Hydrophobic means it does not mix with water.",
    "Wrong: Waxes are non-polar."
   ],
   "why": "Water is polar: it dissolves hydrophilic substances such as acids, bases and many salts; like dissolves like.",
   "x": 1
  },
  {
   "q": "What mass of NaCl (M = 58.5 g/mol) is needed for 1000 mL of a 0.1 M solution?",
   "options": [
    "5.85 g",
    "0.1 g",
    "6.85 g",
    "58.5 g"
   ],
   "answer": 0,
   "why": "m = C × V × M = 0.1 × 1 × 58.5 = 5.85 g.",
   "x": 1
  },
  {
   "q": "What mass of NaOH (M = 40 g/mol) is needed for 250 mL of a 0.5 M solution?",
   "options": [
    "5 g",
    "80 g",
    "0.125 g",
    "20 g"
   ],
   "answer": 0,
   "why": "m = C × V × M = 0.5 × 0.25 × 40 = 5 g.",
   "x": 1
  },
  {
   "q": "What mass of glucose (M = 180 g/mol) is needed for 500 mL of a 0.2 M solution?",
   "options": [
    "18 g",
    "36 g",
    "72 g",
    "0.1 g"
   ],
   "answer": 0,
   "why": "m = C × V × M = 0.2 × 0.5 × 180 = 18 g.",
   "x": 1
  },
  {
   "q": "What mass of KCl (M = 74.5 g/mol) is needed for 100 mL of a 1 M solution?",
   "options": [
    "0.1 g",
    "745 g",
    "74.5 g",
    "7.45 g"
   ],
   "answer": 3,
   "why": "m = C × V × M = 1 × 0.1 × 74.5 = 7.45 g.",
   "x": 1
  },
  {
   "q": "What mass of NaCl (M = 58.5 g/mol) is needed for 2000 mL of a 0.15 M solution?",
   "options": [
    "8.78 g",
    "17.6 g",
    "4.39 g",
    "0.3 g"
   ],
   "answer": 1,
   "why": "m = C × V × M = 0.15 × 2 × 58.5 = 17.6 g.",
   "x": 1
  },
  {
   "q": "What mass of H₂SO₄ (M = 98 g/mol) is needed for 200 mL of a 0.5 M solution?",
   "options": [
    "9.8 g",
    "0.1 g",
    "245 g",
    "49 g"
   ],
   "answer": 0,
   "why": "m = C × V × M = 0.5 × 0.2 × 98 = 9.8 g.",
   "x": 1
  },
  {
   "q": "What mass of HCl (M = 36.5 g/mol) is needed for 500 mL of a 1 M solution?",
   "options": [
    "73 g",
    "36.5 g",
    "0.5 g",
    "18.2 g"
   ],
   "answer": 3,
   "why": "m = C × V × M = 1 × 0.5 × 36.5 = 18.2 g.",
   "x": 1
  },
  {
   "q": "What mass of sucrose (M = 342 g/mol) is needed for 250 mL of a 0.1 M solution?",
   "options": [
    "137 g",
    "8.55 g",
    "34.2 g",
    "0.025 g"
   ],
   "answer": 1,
   "why": "m = C × V × M = 0.1 × 0.25 × 342 = 8.55 g.",
   "x": 1
  },
  {
   "q": "What mass of NaOH (M = 40 g/mol) is needed for 100 mL of a 2 M solution?",
   "options": [
    "0.2 g",
    "800 g",
    "8 g",
    "80 g"
   ],
   "answer": 2,
   "why": "m = C × V × M = 2 × 0.1 × 40 = 8 g.",
   "x": 1
  },
  {
   "q": "What mass of glucose (M = 180 g/mol) is needed for 50 mL of a 1 M solution?",
   "options": [
    "9 g",
    "180 g",
    "3.6e+03 g",
    "0.05 g"
   ],
   "answer": 0,
   "why": "m = C × V × M = 1 × 0.05 × 180 = 9 g.",
   "x": 1
  },
  {
   "q": "0.5 mol of solute in 1 kg of water gives a molality of:",
   "options": [
    "1.5 mol/kg",
    "0.5 mol/kg",
    "2 mol/kg",
    "500 mol/kg"
   ],
   "answer": 1,
   "why": "Molality = moles of solute per kg of solvent.",
   "x": 1
  },
  {
   "q": "1 mol of solute in 2 kg of water gives a molality of:",
   "options": [
    "1.5 mol/kg",
    "2 mol/kg",
    "500 mol/kg",
    "0.5 mol/kg"
   ],
   "answer": 3,
   "why": "Molality = moles of solute per kg of solvent.",
   "x": 1
  },
  {
   "q": "0.2 mol of solute in 0.5 kg of water gives a molality of:",
   "options": [
    "400 mol/kg",
    "0.4 mol/kg",
    "0.1 mol/kg",
    "2.5 mol/kg"
   ],
   "answer": 1,
   "why": "Molality = moles of solute per kg of solvent.",
   "x": 1
  },
  {
   "q": "3 mol of solute in 1.5 kg of water gives a molality of:",
   "options": [
    "4.5 mol/kg",
    "2e+03 mol/kg",
    "0.5 mol/kg",
    "2 mol/kg"
   ],
   "answer": 3,
   "why": "Molality = moles of solute per kg of solvent.",
   "x": 1
  },
  {
   "q": "A solution is diluted 2 times. Its concentration becomes:",
   "options": [
    "2 times the initial value",
    "Unchanged",
    "1/4 of the initial value",
    "1/2 of the initial value"
   ],
   "answer": 3,
   "why": "Moles stay constant; volume is multiplied.",
   "x": 1
  },
  {
   "q": "A solution is diluted 5 times. Its concentration becomes:",
   "options": [
    "5 times the initial value",
    "1/25 of the initial value",
    "Unchanged",
    "1/5 of the initial value"
   ],
   "answer": 3,
   "why": "Moles stay constant; volume is multiplied.",
   "x": 1
  },
  {
   "q": "A solution is diluted 10 times. Its concentration becomes:",
   "options": [
    "Unchanged",
    "1/100 of the initial value",
    "10 times the initial value",
    "1/10 of the initial value"
   ],
   "answer": 3,
   "why": "Moles stay constant; volume is multiplied.",
   "x": 1
  },
  {
   "q": "A solution is diluted 20 times. Its concentration becomes:",
   "options": [
    "1/20 of the initial value",
    "20 times the initial value",
    "Unchanged",
    "1/400 of the initial value"
   ],
   "answer": 0,
   "why": "Moles stay constant; volume is multiplied.",
   "x": 1
  },
  {
   "q": "A 0.1 M HCl solution (fully dissociated) has a pH of:",
   "options": [
    "1",
    "2",
    "13",
    "0.1"
   ],
   "answer": 0,
   "why": "[H₃O⁺] = C for a strong monoacid; pH = −log C.",
   "x": 1
  },
  {
   "q": "A 0.01 M HCl solution (fully dissociated) has a pH of:",
   "options": [
    "0.01",
    "3",
    "12",
    "2"
   ],
   "answer": 3,
   "why": "[H₃O⁺] = C for a strong monoacid; pH = −log C.",
   "x": 1
  },
  {
   "q": "A 0.001 M HCl solution (fully dissociated) has a pH of:",
   "options": [
    "4",
    "0.001",
    "3",
    "11"
   ],
   "answer": 2,
   "why": "[H₃O⁺] = C for a strong monoacid; pH = −log C.",
   "x": 1
  },
  {
   "q": "A 0.0001 M HCl solution (fully dissociated) has a pH of:",
   "options": [
    "5",
    "10",
    "0.0001",
    "4"
   ],
   "answer": 3,
   "why": "[H₃O⁺] = C for a strong monoacid; pH = −log C.",
   "x": 1
  },
  {
   "q": "A solution with pH 3 has [H₃O⁺] equal to:",
   "options": [
    "3 M",
    "10³ M",
    "10⁻³ M",
    "10⁻¹¹ M"
   ],
   "answer": 2,
   "why": "[H₃O⁺] = 10^−pH.",
   "x": 1
  },
  {
   "q": "A solution with pH 5 has [H₃O⁺] equal to:",
   "options": [
    "10⁻⁹ M",
    "10⁵ M",
    "5 M",
    "10⁻⁵ M"
   ],
   "answer": 3,
   "why": "[H₃O⁺] = 10^−pH.",
   "x": 1
  },
  {
   "q": "A solution with pH 8 has [H₃O⁺] equal to:",
   "options": [
    "10⁻⁸ M",
    "10⁸ M",
    "8 M",
    "10⁻⁶ M"
   ],
   "answer": 0,
   "why": "[H₃O⁺] = 10^−pH.",
   "x": 1
  },
  {
   "q": "A solution with pH 10 has [H₃O⁺] equal to:",
   "options": [
    "10⁻¹⁰ M",
    "10 M",
    "10⁻⁴ M",
    "10¹⁰ M"
   ],
   "answer": 0,
   "why": "[H₃O⁺] = 10^−pH.",
   "x": 1
  },
  {
   "q": "A solution with pH 2 has [H₃O⁺] equal to:",
   "options": [
    "10⁻¹² M",
    "10⁻² M",
    "2 M",
    "10² M"
   ],
   "answer": 1,
   "why": "[H₃O⁺] = 10^−pH.",
   "x": 1
  },
  {
   "q": "A solution with pH 13 has [H₃O⁺] equal to:",
   "options": [
    "10⁻¹ M",
    "10⁻¹³ M",
    "13 M",
    "10¹³ M"
   ],
   "answer": 1,
   "why": "[H₃O⁺] = 10^−pH.",
   "x": 1
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Define a solution and its properties.",
   "back": "Homogeneous mixture, particles < 1 nm, one phase; no light scattering, stable, not separable by filtration."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Solvent vs solute?",
   "back": "Solvent dissolves (usually major component); solute is dissolved; any state for either (9 types)."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "ppm, ppb, ppt?",
   "back": "Parts per million/billion/trillion; for dilute aqueous: 1 ppm = 1 mg/L, 1 ppb = 1 µg/L, 1 ppt = 1 ng/L."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Molarity vs molality?",
   "back": "Molarity: mol solute per L solution (T-dependent). Molality: mol solute per kg solvent (T-independent)."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Normality?",
   "back": "Gram equivalents per litre; N = M × valency (number of H⁺ or OH⁻)."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Dilution formula and safety?",
   "back": "M₁V₁ = M₂V₂ (moles constant); always add acid to water."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Electrolytes vs non-electrolytes?",
   "back": "Electrolytes (NaCl, KCl) dissociate into ions and conduct; non-electrolytes (sugar) stay intact, no conduction."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Saturated, unsaturated, supersaturated?",
   "back": "At solubility; below it; above it (non-equilibrium)."
  },
  {
   "id": "x8",
   "type": "text",
   "front": "Water ionisation and pH?",
   "back": "2 H₂O ⇌ H₃O⁺ + OH⁻; Kw = 10⁻¹⁴ at 25 °C; neutral 10⁻⁷ M; pH = −log[H₃O⁺]."
  },
  {
   "id": "img-mol",
   "type": "image",
   "target": "mol",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Molarity. Moles of solute per litre of solution; n = C·V; varies with temperature."
  },
  {
   "id": "img-molal",
   "type": "image",
   "target": "molal",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Molality. Moles of solute per kg of solvent; independent of temperature, like mole fraction."
  },
  {
   "id": "img-norm",
   "type": "image",
   "target": "norm",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Normality. Gram equivalents per litre: N = M × number of H⁺ or OH⁻ exchanged."
  },
  {
   "id": "img-pct",
   "type": "image",
   "target": "pct",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Percentages. Mass %, volume %, and mass/volume % (pharmacy: grams per 100 mL)."
  },
  {
   "id": "img-ppm",
   "type": "image",
   "target": "ppm",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Trace units. For dilute aqueous solutions, 1 kg ≈ 1 L: 1 ppm = 1 mg/L."
  },
  {
   "id": "img-dil",
   "type": "image",
   "target": "dil",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Dilution. Moles of solute are constant, so M₁V₁ = M₂V₂. Always add acid to water."
  }
 ],
 "deeper": [
  {
   "title": "Why add acid to water",
   "html": "<p>Dissolving a strong acid releases a lot of heat. If a little water is poured onto concentrated acid, that small amount of water can boil instantly and throw droplets of hot concentrated acid out of the container. Adding acid slowly to a large volume of water spreads the heat through the water, which only warms a little.</p><p class='src'>Source: the lecture's dilution safety slide.</p>"
  },
  {
   "title": "Why molality is used for precise work",
   "html": "<p>A litre of solution expands or contracts with temperature, so molarity changes slightly as the lab warms or cools. Molality uses the mass of solvent, which does not change with temperature, so it stays constant. That is why properties such as freezing-point depression are expressed with molality.</p><p class='src'>Source: the lecture's comparison of concentration units.</p>"
  }
 ],
 "resources": [
  {
   "title": "Solutions and concentration (Khan Academy)",
   "url": "https://www.khanacademy.org/science/chemistry/states-of-matter-and-intermolecular-forces/mixtures-and-solutions",
   "kind": "Website",
   "why": "Molarity, dilution and solubility.",
   "note": ""
  },
  {
   "title": "Acids, bases and pH (Khan Academy)",
   "url": "https://www.khanacademy.org/science/chemistry/acids-and-bases-topic",
   "kind": "Website",
   "why": "Kw, pH and acid-base basics.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Solutions and concentration (Khan Academy)",
   "url": "https://www.khanacademy.org/science/chemistry/states-of-matter-and-intermolecular-forces/mixtures-and-solutions"
  },
  {
   "name": "Acids, bases and pH (Khan Academy)",
   "url": "https://www.khanacademy.org/science/chemistry/acids-and-bases-topic"
  }
 ],
 "verified": "22 Sep 2026"
};
/* ---- Organic chemistry (Prof. T. Ouchbani, 2025-2026) ---- */
SINA.lectures["chem1-org-intro"] = {
 "id": "chem1-org-intro",
 "subject": "chem1",
 "group": "Organic chemistry",
 "title": "Introduction: carbon, hybridization and formulas",
 "sourceFile": "Lecture 1 - Organic Chemistry (2025-2026) (Organic Chemistry, Prof. Tarik Ouchbani)",
 "sourceUrl": "https://drive.google.com/file/d/1SfrSgQ_A2Vaq0BePJP6a8zlQ3PmEknME/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> The orbital drawings, the acetic acid and morphine exercise and the three functional-group tables are pictures in the PDF and are not reproduced here: see the PDF. Practise this lecture in <a href='#/lecture/chem1-org-tutorial-1'>Tutorial 1: hybridization, functional groups, names and isomers</a>. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s1",
   "title": "What organic chemistry studies",
   "html": "<p><strong>Organic chemistry</strong> is the study of the structure, properties, composition, reactions and preparation of carbon-containing compounds (American Chemical Society definition). Most organic compounds contain carbon and hydrogen, and many also contain nitrogen, oxygen, halogens, phosphorus or sulfur. The lecture writes any organic molecule with the general formula <strong>C<sub>x</sub>H<sub>y</sub>O<sub>z</sub>N<sub>t</sub>X<sub>v</sub></strong>, where X is a halogen and each subscript is the number of atoms of that element in one molecule.</p><p>The examples run from methane (CH<sub>4</sub>) to DNA. Applications named on the slides: medicine, pharmaceuticals, biochemistry, natural products, energy, the environment, food industry, cosmetics, gastronomy, botany and zoology.</p><p>The course then moves through hybridization, families of molecules, nomenclature, isomerism, stereochemistry, inductive and mesomeric effects, and the main reaction mechanisms (addition, substitution, elimination, addition-elimination).</p>"
  },
  {
   "id": "s2",
   "title": "Covalent bonds: sigma and pi",
   "html": "<p>A <strong>covalent bond</strong> is a shared pair of electrons between two atoms. It holds the atoms together through the electrostatic attraction of both nuclei for the shared electrons. Atoms share electrons to reach a stable configuration (the octet rule). Covalent bonds are far more common in organic chemistry than ionic bonds; they are also called molecular bonds.</p><p>Two kinds of overlap make covalent bonds. A <strong>sigma (σ) bond</strong> forms when orbitals overlap head-on, along the axis joining the nuclei; every single bond is one σ bond. A <strong>pi (π) bond</strong> forms by <em>lateral</em> overlap of two parallel p orbitals, above and below that axis. Because π overlap is sideways, rotating one end would break it, which is why there is no free rotation about double and triple bonds (used again in the isomerism lecture).</p><table><thead><tr><th scope='col'>Bond</th><th scope='col'>Made of</th></tr></thead><tbody><tr><th scope='row'>Single C–C</th><td>1 σ</td></tr><tr><th scope='row'>Double C=C</th><td>1 σ + 1 π</td></tr><tr><th scope='row'>Triple C≡C</th><td>1 σ + 2 π</td></tr></tbody></table>"
  },
  {
   "id": "s3",
   "title": "Hybridization of carbon",
   "html": "<p>In its ground state carbon (1s² 2s² 2p²) has only two unpaired electrons, yet it forms four bonds. The standard explanation: one 2s electron is promoted to the empty 2p orbital, and the 2s orbital then mixes with some of the 2p orbitals to give equivalent <strong>hybrid orbitals</strong>. How many p orbitals join the mix decides the geometry. Hybrid orbitals form σ bonds; any p orbital left out of the mix is free to form π bonds.</p><table><thead><tr><th scope='col'>Hybridization</th><th scope='col'>Orbitals mixed</th><th scope='col'>Bonds on the carbon</th><th scope='col'>Valence angle</th><th scope='col'>Example</th></tr></thead><tbody><tr><th scope='row'><strong>sp³</strong></th><td>s + p<sub>x</sub> + p<sub>y</sub> + p<sub>z</sub></td><td>4 σ (only single bonds)</td><td>109° (tetrahedral)</td><td>methane, any CH<sub>3</sub> or CH<sub>2</sub> in an alkane chain</td></tr><tr><th scope='row'><strong>sp²</strong></th><td>s + p<sub>x</sub> + p<sub>y</sub>; p<sub>z</sub> left over</td><td>3 σ + 1 π (one double bond)</td><td>120° (trigonal planar)</td><td>ethylene; the carbon of C=O in –CHO or –COOH</td></tr><tr><th scope='row'><strong>sp</strong></th><td>s + p<sub>x</sub>; p<sub>y</sub> and p<sub>z</sub> left over</td><td>2 σ + 2 π (a triple bond, or two double bonds)</td><td>180° (linear)</td><td>acetylene HC≡CH</td></tr></tbody></table><p>Quick rule for exams: look at the carbon's bonds. Only single bonds: sp³. One double bond: sp². A triple bond or two double bonds: sp.</p>"
  },
  {
   "id": "s4",
   "title": "Classifying carbons and the valences to remember",
   "html": "<p>A carbon is classified by how many other <em>carbons</em> it is bonded to: <strong>primary</strong> (one), <strong>secondary</strong> (two), <strong>tertiary</strong> (three), <strong>quaternary</strong> (four). The same idea later classifies alcohols and carbocations.</p><p>The <strong>valence</strong> of an atom is the number of covalent bonds it normally forms; the electrons it does not share stay as lone pairs. Checking valences is how you catch a wrong structure or a missing hydrogen in a condensed formula.</p><table><thead><tr><th scope='col'>Atom</th><th scope='col'>Valence</th><th scope='col'>Lone pairs</th></tr></thead><tbody><tr><th scope='row'>Carbon</th><td>4</td><td>0</td></tr><tr><th scope='row'>Nitrogen</th><td>3</td><td>1</td></tr><tr><th scope='row'>Oxygen</th><td>2</td><td>2</td></tr><tr><th scope='row'>Hydrogen</th><td>1</td><td>0</td></tr><tr><th scope='row'>Halogen</th><td>1</td><td>3</td></tr></tbody></table>"
  },
  {
   "id": "s5",
   "title": "Families of organic molecules",
   "html": "<p>A <strong>hydrocarbon</strong> contains only carbon and hydrogen (C<sub>x</sub>H<sub>y</sub>). Hydrocarbons split into two families:</p><table><thead><tr><th scope='col'></th><th scope='col'>Aliphatic (R)</th><th scope='col'>Aromatic (Ar)</th></tr></thead><tbody><tr><th scope='row'>Shape</th><td>Open, uncyclic chain</td><td>Cyclic (closed), planar</td></tr><tr><th scope='row'>Bonds</th><td><strong>Saturated</strong>: only σ single bonds (alkanes). <strong>Unsaturated</strong>: contain π bonds, i.e. double or triple bonds (alkenes, alkynes)</td><td>Conjugated, alternating double bonds</td></tr><tr><th scope='row'>Example</th><td>ethane, ethene, ethyne</td><td>benzene</td></tr></tbody></table><p>A <strong>hydrocarbon derivative</strong> forms when a functional group replaces one or more hydrogens of a hydrocarbon: ethane becomes ethanol, C<sub>2</sub>H<sub>5</sub>OH. A <strong>functional group</strong> is a specific grouping of atoms with its own characteristic properties whatever the rest of the molecule is. Functional groups decide chemical behaviour, so compounds are classified and named by them. The groups this course covers: alcohol –OH, aldehyde –CHO, ketone (carbonyl) –CO–, carboxylic acid –COOH, ester –COOR, amine –NH<sub>2</sub>, plus ethers and alkyl halides. When a molecule carries several groups, an <strong>order of priority</strong> decides which one names it (next lecture).</p>"
  },
  {
   "id": "s6",
   "title": "Ways to write a formula",
   "html": "<table><thead><tr><th scope='col'>Formula</th><th scope='col'>What it shows</th><th scope='col'>Ethanol written this way</th></tr></thead><tbody><tr><th scope='row'><strong>Kekulé</strong></th><td>Every bonding pair drawn as a line; no lone pairs and no formal charges (a Lewis structure shows the lone pairs)</td><td>H<sub>3</sub>C–CH<sub>2</sub>–O–H with every C–H drawn</td></tr><tr><th scope='row'><strong>Condensed</strong></th><td>Bonds not drawn; normal valences are understood, so each atom's hydrogens are written next to it</td><td>CH<sub>3</sub>CH<sub>2</sub>OH</td></tr><tr><th scope='row'><strong>Stereochemical</strong></th><td>3D arrangement with wedges and dashes</td><td>used when the shape in space matters (isomerism lectures)</td></tr><tr><th scope='row'><strong>Skeletal</strong> (line-angle, bond-line, zig-zag)</th><td>Only the skeleton: no C or H letters. Each line end or vertex is a carbon carrying enough H to make four bonds; heteroatoms and their H are written</td><td>a two-segment zig-zag ending in OH</td></tr></tbody></table><p>Skeletal formulas are the fastest to draw and the ones used in tutorials; to read one, count the carbons at vertices and line ends and add hydrogens to complete four bonds on each.</p>"
  }
 ],
 "exam": [
  "Organic chemistry = chemistry of carbon compounds; general formula CxHyOzNtXv.",
  "Covalent bond = shared electron pair; σ from axial overlap, π from lateral overlap of p orbitals.",
  "Single = 1σ; double = 1σ + 1π; triple = 1σ + 2π.",
  "sp³: 4σ, 109°. sp²: 3σ + 1π, 120°. sp: 2σ + 2π, 180°.",
  "Primary/secondary/tertiary/quaternary carbon = bonded to 1/2/3/4 carbons.",
  "Valences: C 4, N 3, O 2, H 1, halogen 1; lone pairs: N 1, O 2, halogen 3.",
  "Hydrocarbon = C and H only; aliphatic (open) saturated or unsaturated; aromatic = cyclic, planar, conjugated.",
  "Hydrocarbon derivative = functional group in place of H (ethanol).",
  "Kekulé: bonds as lines, no lone pairs. Condensed: bonds implied. Skeletal: no C or H letters."
 ],
 "mcqs": [
  {
   "q": "Organic chemistry is the study of compounds that contain:",
   "options": [
    "Only hydrogen and oxygen",
    "Nitrogen",
    "Carbon",
    "Metals bonded to oxygen"
   ],
   "answer": 2,
   "why": "Organic chemistry is the chemistry of carbon-containing compounds; most also contain H, and may contain N, O, halogens, P, S (slide 4).",
   "notes": [
    "That is water and peroxides, not organic chemistry.",
    "Many organic compounds contain N, but carbon is what defines them.",
    "The ACS definition: carbon-containing compounds.",
    "That describes many inorganic compounds."
   ],
   "tags": [
    "definition",
    "organic-chemistry"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "inorganic-confusion",
    "heteroatom-defines-organic",
    null,
    "inorganic-confusion"
   ],
   "whyNot": [
    "That is water and peroxides, not organic chemistry.",
    "Many organic compounds contain N, but carbon is what defines them.",
    null,
    "That describes many inorganic compounds."
   ]
  },
  {
   "q": "In the general formula CxHyOzNtXv, what does X stand for?",
   "options": [
    "A halogen",
    "An unknown number of carbons",
    "Xenon",
    "Any element other than carbon"
   ],
   "answer": 0,
   "why": "In CxHyOzNtXv each subscript counts atoms and X is the halogen (F, Cl, Br, I) (slide 4).",
   "notes": [
    "X = F, Cl, Br or I.",
    "The number of carbons is the subscript x.",
    "Noble gases are not part of the general organic formula.",
    "The other elements have their own letters: H, O, N."
   ],
   "tags": [
    "general-formula"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "x-subscript-confusion",
    "symbol-literal",
    "x-any-element"
   ],
   "whyNot": [
    null,
    "The number of carbons is the subscript x.",
    "Noble gases are not part of the general organic formula.",
    "The other elements have their own letters: H, O, N."
   ]
  },
  {
   "q": "A covalent bond forms when two atoms:",
   "options": [
    "Share a pair of electrons",
    "Transfer an electron from one to the other",
    "Share a pair of protons",
    "Attract each other only by their charges as ions"
   ],
   "answer": 0,
   "why": "A covalent bond is an electron pair shared between two atoms, held by both nuclei's attraction (slide 11).",
   "notes": [
    "Both nuclei attract the shared pair.",
    "That gives ions and an ionic bond.",
    "Protons stay in the nuclei; electrons are shared.",
    "That is ionic bonding."
   ],
   "tags": [
    "covalent-bond"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "covalent-vs-ionic",
    "particle-confusion",
    "covalent-vs-ionic"
   ],
   "whyNot": [
    null,
    "That gives ions and an ionic bond.",
    "Protons stay in the nuclei; electrons are shared.",
    "That is ionic bonding."
   ]
  },
  {
   "q": "A π bond is formed by:",
   "options": [
    "Head-on overlap of two hybrid orbitals",
    "Transfer of an electron between atoms",
    "Overlap of two s orbitals",
    "Lateral overlap of two p orbitals"
   ],
   "answer": 3,
   "why": "Sideways (lateral) overlap of two parallel p orbitals gives the π bond; head-on overlap gives σ (slide 13).",
   "notes": [
    "Head-on overlap gives a σ bond.",
    "Transfer gives ions, not a π bond.",
    "s orbitals can only overlap head-on, giving σ.",
    "Side-by-side overlap, above and below the bond axis."
   ],
   "tags": [
    "pi-bond",
    "orbital-overlap"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "sigma-pi-swap",
    "covalent-vs-ionic",
    "sigma-pi-swap",
    null
   ],
   "whyNot": [
    "Head-on overlap gives a σ bond.",
    "Transfer gives ions, not a π bond.",
    "s orbitals can only overlap head-on, giving σ.",
    null
   ],
   "followUps": {
    "0": [
     {
      "q": "Which bond is formed by head-on overlap along the axis joining the two nuclei?",
      "options": [
       "Ionic bond",
       "σ bond",
       "π bond",
       "Hydrogen bond"
      ],
      "answer": 1,
      "why": "Head-on overlap along the axis gives σ; π needs sideways overlap of p orbitals (slide 13)."
     }
    ]
   }
  },
  {
   "q": "A carbon–carbon triple bond is made of:",
   "options": [
    "2 σ and 1 π bonds",
    "3 π bonds",
    "3 σ bonds",
    "1 σ and 2 π bonds"
   ],
   "answer": 3,
   "why": "Only one σ bond fits on the axis between two atoms, so a triple bond is 1 σ + 2 π (slide 14).",
   "notes": [
    "Two σ bonds cannot share the same axis.",
    "Every bond between two atoms starts with one σ bond.",
    "Only one σ bond can lie along the axis between two atoms.",
    "One axial overlap plus two lateral ones."
   ],
   "tags": [
    "triple-bond",
    "sigma-pi-count"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "sigma-pi-count",
    "all-pi",
    "all-sigma",
    null
   ],
   "whyNot": [
    "Two σ bonds cannot share the same axis.",
    "Every bond between two atoms starts with one σ bond.",
    "Only one σ bond can lie along the axis between two atoms.",
    null
   ]
  },
  {
   "q": "The valence angle around an sp³ carbon is about:",
   "options": [
    "180°",
    "109°",
    "120°",
    "90°"
   ],
   "answer": 1,
   "why": "Four sp³ hybrids point to the corners of a tetrahedron, about 109° apart (slide 15).",
   "notes": [
    "180° is sp, linear; sp³ is 109°.",
    "Tetrahedral geometry.",
    "That is sp², trigonal planar.",
    "No carbon hybridization gives 90° between its bonds."
   ],
   "tags": [
    "sp3",
    "valence-angle"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "angle-swap",
    null,
    "angle-swap",
    "square-geometry"
   ],
   "whyNot": [
    "180° is sp, linear; sp³ is 109°.",
    null,
    "That is sp², trigonal planar.",
    "No carbon hybridization gives 90° between its bonds."
   ]
  },
  {
   "q": "Which hybridization gives a valence angle of 120°?",
   "options": [
    "sp³",
    "sp²",
    "sp",
    "sp³d"
   ],
   "answer": 1,
   "why": "Three sp² hybrids lie in one plane, 120° apart, with the leftover p orbital for the π bond (slide 16).",
   "notes": [
    "sp³ has four σ bonds at 109°, tetrahedral.",
    "Three σ bonds in a plane.",
    "sp has two σ bonds at 180°, linear.",
    "Not a hybridization of carbon."
   ],
   "tags": [
    "sp2",
    "valence-angle"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "angle-swap",
    null,
    "angle-swap",
    "expanded-octet"
   ],
   "whyNot": [
    "sp³ has four σ bonds at 109°, tetrahedral.",
    null,
    "sp has two σ bonds at 180°, linear.",
    "Not a hybridization of carbon."
   ]
  },
  {
   "q": "The carbons of acetylene, HC≡CH, are:",
   "options": [
    "Unhybridized",
    "sp³",
    "sp",
    "sp²"
   ],
   "answer": 2,
   "why": "A triple bond leaves each carbon 2 σ + 2 π, which is sp hybridization, linear at 180° (slide 17).",
   "notes": [
    "Carbon hybridizes to form its bonds.",
    "sp³ carbons have only single bonds.",
    "A triple bond: 2σ + 2π on each carbon.",
    "sp² carbons carry one double bond."
   ],
   "tags": [
    "sp",
    "acetylene"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "no-hybridization",
    "hybrid-count-pi",
    null,
    "hybrid-count-pi"
   ],
   "whyNot": [
    "Carbon hybridizes to form its bonds.",
    "sp³ carbons have only single bonds.",
    null,
    "sp² carbons carry one double bond."
   ]
  },
  {
   "q": "In propene, CH₂=CH–CH₃, the hybridizations of C1, C2 and C3 are:",
   "options": [
    "sp³, sp², sp³",
    "sp², sp², sp²",
    "sp, sp, sp³",
    "sp², sp², sp³"
   ],
   "answer": 3,
   "why": "Judge each carbon by its own bonds: C1 and C2 share the double bond (sp²), C3 has only single bonds (sp³) (slides 14 to 16).",
   "notes": [
    "C1 is part of the double bond too.",
    "C3 has only single bonds.",
    "sp needs a triple bond or two double bonds.",
    "Both carbons of the double bond are sp²; the CH₃ is sp³."
   ],
   "tags": [
    "hybridization",
    "propene"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "one-end-only",
    "whole-molecule-same",
    "hybrid-count-pi",
    null
   ],
   "whyNot": [
    "C1 is part of the double bond too.",
    "C3 has only single bonds.",
    "sp needs a triple bond or two double bonds.",
    null
   ]
  },
  {
   "q": "The carbon of an aldehyde group, –CHO, is:",
   "options": [
    "sp²",
    "sp",
    "sp³ because oxygen is attached",
    "sp³"
   ],
   "answer": 0,
   "why": "The CHO carbon carries one double bond (C=O), and one double bond means sp² (slide 16; Tutorial 1).",
   "notes": [
    "It carries one double bond, C=O.",
    "It has one double bond, not two.",
    "Hybridization depends on the bonds, not on which atom is attached.",
    "It is not saturated: C=O is a double bond."
   ],
   "tags": [
    "hybridization",
    "carbonyl"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    null,
    "hybrid-count-pi",
    "heteroatom-ignored",
    "heteroatom-ignored"
   ],
   "whyNot": [
    null,
    "It has one double bond, not two.",
    "Hybridization depends on the bonds, not on which atom is attached.",
    "It is not saturated: C=O is a double bond."
   ]
  },
  {
   "q": "An sp² carbon forms how many π bonds?",
   "options": [
    "1",
    "0",
    "2",
    "3"
   ],
   "answer": 0,
   "why": "sp² = s + px + py; the leftover pz makes exactly one π bond: 3 σ + 1 π (slide 14).",
   "notes": [
    "The leftover pz orbital forms one π bond.",
    "sp³ carbons form none; sp² keeps one p orbital for a π bond.",
    "Two π bonds need two leftover p orbitals: sp.",
    "A carbon forms at most two π bonds."
   ],
   "tags": [
    "sp2",
    "pi-bond"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    "hybrid-count-pi",
    "hybrid-count-pi",
    "sigma-pi-count"
   ],
   "whyNot": [
    null,
    "sp³ carbons form none; sp² keeps one p orbital for a π bond.",
    "Two π bonds need two leftover p orbitals: sp.",
    "A carbon forms at most two π bonds."
   ]
  },
  {
   "q": "How many unhybridized p orbitals remain on an sp carbon?",
   "options": [
    "3",
    "1",
    "2",
    "0"
   ],
   "answer": 2,
   "why": "sp = s + px, so py and pz stay unhybridized and form the two π bonds (slide 17; Tutorial 1 solution slide 6).",
   "notes": [
    "One p orbital is used in the sp hybrids.",
    "One leftover p orbital, as in sp²; sp keeps two.",
    "py and pz stay unmixed and form two π bonds.",
    "No leftover p orbital, as in sp³; sp keeps two."
   ],
   "tags": [
    "sp",
    "unhybridized-p"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "orbital-arithmetic",
    "hybrid-count-pi",
    null,
    "hybrid-count-pi"
   ],
   "whyNot": [
    "One p orbital is used in the sp hybrids.",
    "One leftover p orbital, as in sp²; sp keeps two.",
    null,
    "No leftover p orbital, as in sp³; sp keeps two."
   ]
  },
  {
   "q": "A carbon bonded to three other carbon atoms is:",
   "options": [
    "Primary",
    "Secondary",
    "Quaternary",
    "Tertiary"
   ],
   "answer": 3,
   "why": "Carbons are classed by the number of carbon neighbours: three carbon neighbours = tertiary (slide 18).",
   "notes": [
    "Primary = one carbon neighbour.",
    "Secondary = two carbon neighbours.",
    "Quaternary = four carbon neighbours.",
    "Three carbon neighbours."
   ],
   "tags": [
    "carbon-classification"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "class-off-by-one",
    "class-off-by-one",
    "class-off-by-one",
    null
   ],
   "whyNot": [
    "Primary = one carbon neighbour.",
    "Secondary = two carbon neighbours.",
    "Quaternary = four carbon neighbours.",
    null
   ]
  },
  {
   "q": "In 2,2-dimethylbutane, CH₃C(CH₃)₂CH₂CH₃, carbon 2 is:",
   "options": [
    "Tertiary",
    "Primary",
    "Secondary",
    "Quaternary"
   ],
   "answer": 3,
   "why": "C2 is bonded to C1, C3 and two methyl carbons: four carbon neighbours = quaternary (slide 18).",
   "notes": [
    "Count again: four carbon neighbours, no hydrogen.",
    "The CH₃ carbons are the primary ones.",
    "Only the CH₂ carbon is secondary here.",
    "It is bonded to C1, two methyls and C3: four carbons."
   ],
   "tags": [
    "carbon-classification"
   ],
   "level": "application",
   "sec": "s4",
   "miss": [
    "class-off-by-one",
    "class-off-by-one",
    "class-off-by-one",
    null
   ],
   "whyNot": [
    "Count again: four carbon neighbours, no hydrogen.",
    "The CH₃ carbons are the primary ones.",
    "Only the CH₂ carbon is secondary here.",
    null
   ]
  },
  {
   "q": "In organic molecules nitrogen usually forms:",
   "options": [
    "3 bonds and keeps 2 lone pairs",
    "3 bonds and keeps 1 lone pair",
    "2 bonds and keeps 2 lone pairs",
    "4 bonds and no lone pair"
   ],
   "answer": 1,
   "why": "Nitrogen has 5 valence electrons: 3 shared in bonds plus 1 lone pair (slide 19).",
   "notes": [
    "That would be 7 valence electrons used; nitrogen has 5.",
    "Valence 3, one lone pair.",
    "2 bonds and 2 lone pairs is oxygen; nitrogen makes 3 bonds and keeps 1 pair.",
    "Four bonds make a positive ammonium nitrogen."
   ],
   "tags": [
    "valence",
    "nitrogen"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "electron-count",
    null,
    "valence-swap",
    "valence-like-carbon"
   ],
   "whyNot": [
    "That would be 7 valence electrons used; nitrogen has 5.",
    null,
    "2 bonds and 2 lone pairs is oxygen; nitrogen makes 3 bonds and keeps 1 pair.",
    "Four bonds make a positive ammonium nitrogen."
   ]
  },
  {
   "q": "A halogen bonded to carbon carries how many lone pairs?",
   "options": [
    "1",
    "2",
    "3",
    "0"
   ],
   "answer": 2,
   "why": "A halogen has 7 valence electrons: 1 shared in the C–X bond plus 3 lone pairs (slide 19).",
   "notes": [
    "1 lone pair is nitrogen; a halogen keeps 3.",
    "2 lone pairs is oxygen; a halogen makes 1 bond and keeps 3 pairs.",
    "One bond plus three lone pairs completes the octet.",
    "That is carbon or hydrogen."
   ],
   "tags": [
    "valence",
    "halogen"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "valence-swap",
    "valence-swap",
    null,
    "valence-swap"
   ],
   "whyNot": [
    "1 lone pair is nitrogen; a halogen keeps 3.",
    "2 lone pairs is oxygen; a halogen makes 1 bond and keeps 3 pairs.",
    null,
    "That is carbon or hydrogen."
   ]
  },
  {
   "q": "A hydrocarbon contains:",
   "options": [
    "Only carbon and hydrogen",
    "Carbon, hydrogen and oxygen",
    "Any compound with a C–H bond",
    "Carbon and water"
   ],
   "answer": 0,
   "why": "A hydrocarbon is made of carbon and hydrogen only, CxHy (slide 21).",
   "notes": [
    "CxHy.",
    "Adding O makes a hydrocarbon derivative.",
    "Ethanol has C–H bonds but is a derivative.",
    "Carbohydrates are not hydrocarbons."
   ],
   "tags": [
    "hydrocarbon"
   ],
   "level": "recall",
   "sec": "s5",
   "miss": [
    null,
    "derivative-confusion",
    "derivative-confusion",
    "name-confusion"
   ],
   "whyNot": [
    null,
    "Adding O makes a hydrocarbon derivative.",
    "Ethanol has C–H bonds but is a derivative.",
    "Carbohydrates are not hydrocarbons."
   ]
  },
  {
   "q": "Alkanes are:",
   "options": [
    "Unsaturated aliphatic hydrocarbons",
    "Saturated aliphatic hydrocarbons",
    "Aromatic hydrocarbons",
    "Hydrocarbon derivatives"
   ],
   "answer": 1,
   "why": "Alkanes are open-chain (aliphatic) with only σ single bonds, i.e. saturated (slide 22).",
   "notes": [
    "Unsaturated means π bonds: alkenes and alkynes.",
    "Open chains with only σ single bonds.",
    "Aromatics are cyclic, planar and conjugated.",
    "Alkanes contain no functional group."
   ],
   "tags": [
    "aliphatic",
    "saturated"
   ],
   "level": "recall",
   "sec": "s5",
   "miss": [
    "saturation-swap",
    null,
    "family-confusion",
    "derivative-confusion"
   ],
   "whyNot": [
    "Unsaturated means π bonds: alkenes and alkynes.",
    null,
    "Aromatics are cyclic, planar and conjugated.",
    "Alkanes contain no functional group."
   ]
  },
  {
   "q": "Which feature rules out a hydrocarbon being aromatic?",
   "options": [
    "Alternating double bonds",
    "An open, uncyclic chain",
    "A closed ring of six carbons",
    "A planar ring"
   ],
   "answer": 1,
   "why": "Aromatic hydrocarbons must be cyclic, planar and conjugated, so an open chain cannot be aromatic (slide 22).",
   "notes": [
    "Conjugation is required for aromaticity.",
    "Aromatic compounds must be cyclic.",
    "Benzene is exactly that.",
    "Planarity is required for aromaticity."
   ],
   "tags": [
    "aromatic",
    "criteria"
   ],
   "level": "understanding",
   "sec": "s5",
   "miss": [
    "criteria-inverted",
    null,
    "criteria-inverted",
    "criteria-inverted"
   ],
   "whyNot": [
    "Conjugation is required for aromaticity.",
    null,
    "Benzene is exactly that.",
    "Planarity is required for aromaticity."
   ]
  },
  {
   "q": "Ethanol, C₂H₅OH, is classified as:",
   "options": [
    "An aromatic compound",
    "An alkane",
    "A hydrocarbon",
    "A hydrocarbon derivative"
   ],
   "answer": 3,
   "why": "Replacing an H of ethane by –OH gives a hydrocarbon derivative (slide 23).",
   "notes": [
    "Aromatic compounds are cyclic, planar and conjugated; ethanol has no ring.",
    "Alkanes have no functional group.",
    "A hydrocarbon has only C and H; ethanol contains O.",
    "An –OH group has replaced one H of ethane."
   ],
   "tags": [
    "hydrocarbon-derivative",
    "functional-group"
   ],
   "level": "understanding",
   "sec": "s5",
   "miss": [
    "family-confusion",
    "derivative-confusion",
    "derivative-confusion",
    null
   ],
   "whyNot": [
    "Aromatic compounds are cyclic, planar and conjugated; ethanol has no ring.",
    "Alkanes have no functional group.",
    "A hydrocarbon has only C and H; ethanol contains O.",
    null
   ]
  },
  {
   "q": "A functional group is best defined as:",
   "options": [
    "A grouping of atoms with its own characteristic properties",
    "The hydrogens of a hydrocarbon",
    "Any carbon atom with four bonds",
    "The longest continuous carbon chain of the molecule, used for naming"
   ],
   "answer": 0,
   "why": "A functional group is a set of atoms with its own characteristic properties whatever the rest of the molecule (slide 24).",
   "notes": [
    "Its behaviour is roughly the same whatever molecule carries it.",
    "Functional groups replace hydrogens.",
    "That is just a saturated carbon.",
    "That is the parent chain used in naming."
   ],
   "tags": [
    "functional-group"
   ],
   "level": "recall",
   "sec": "s5",
   "miss": [
    null,
    "derivative-confusion",
    "group-is-carbon",
    "parent-chain-confusion"
   ],
   "whyNot": [
    null,
    "Functional groups replace hydrogens.",
    "That is just a saturated carbon.",
    "That is the parent chain used in naming."
   ]
  },
  {
   "q": "A Kekulé formula:",
   "options": [
    "Shows lone pairs as dots on every atom",
    "Bonds as lines, no lone pairs",
    "Shows no C or H letters",
    "Shows only atoms, with no bonds"
   ],
   "answer": 1,
   "why": "A Kekulé formula draws bonding pairs as lines and leaves out lone pairs and formal charges (slide 28).",
   "notes": [
    "That is a full Lewis structure.",
    "Lone pairs and formal charges are left out.",
    "That is a skeletal formula.",
    "That is closer to a condensed formula."
   ],
   "tags": [
    "kekule-formula"
   ],
   "level": "recall",
   "sec": "s6",
   "miss": [
    "kekule-lewis-swap",
    null,
    "formula-type-swap",
    "formula-type-swap"
   ],
   "whyNot": [
    "That is a full Lewis structure.",
    null,
    "That is a skeletal formula.",
    "That is closer to a condensed formula."
   ]
  },
  {
   "q": "In a skeletal formula:",
   "options": [
    "Heteroatoms are also left out",
    "Only rings can be drawn",
    "C and H letters are left out",
    "Every hydrogen is written"
   ],
   "answer": 2,
   "why": "A skeletal formula shows only the skeleton: no C or H letters, heteroatoms written (slide 31).",
   "notes": [
    "O, N and halogens are written.",
    "Chains are drawn as zig-zags.",
    "Vertices and line ends are carbons.",
    "That is a Kekulé formula."
   ],
   "tags": [
    "skeletal-formula"
   ],
   "level": "recall",
   "sec": "s6",
   "miss": [
    "heteroatom-omitted",
    "ring-only",
    null,
    "formula-type-swap"
   ],
   "whyNot": [
    "O, N and halogens are written.",
    "Chains are drawn as zig-zags.",
    null,
    "That is a Kekulé formula."
   ]
  },
  {
   "q": "In a condensed formula such as CH₃CH₂OH:",
   "options": [
    "Wedges show the 3D shape",
    "Lone pairs are shown as dots",
    "Bonds are implied by normal valences",
    "Each bond, including every C–H, is drawn as a line"
   ],
   "answer": 2,
   "why": "Condensed formulas omit the bond lines; normal valences tell you where each atom is bonded (slide 29).",
   "notes": [
    "That is a stereochemical formula.",
    "Dots for lone pairs belong to a Lewis structure; condensed formulas show neither bonds nor dots.",
    "That is what makes it compact.",
    "Drawing every bond as a line is the Kekulé formula, not the condensed one."
   ],
   "tags": [
    "condensed-formula"
   ],
   "level": "recall",
   "sec": "s6",
   "miss": [
    "formula-type-swap",
    "kekule-lewis-swap",
    null,
    "formula-type-swap"
   ],
   "whyNot": [
    "That is a stereochemical formula.",
    "Dots for lone pairs belong to a Lewis structure; condensed formulas show neither bonds nor dots.",
    null,
    "Drawing every bond as a line is the Kekulé formula, not the condensed one."
   ]
  },
  {
   "q": "An unsaturated aliphatic hydrocarbon contains:",
   "options": [
    "At least one π bond",
    "Only σ bonds",
    "An oxygen atom",
    "An aromatic ring"
   ],
   "answer": 0,
   "why": "Unsaturated means the chain contains a π bond: a double or triple bond (slide 22).",
   "notes": [
    "A double or triple bond.",
    "Only σ bonds means saturated; unsaturated needs a π bond.",
    "Then it is no longer a hydrocarbon.",
    "Aromatic is a separate family."
   ],
   "tags": [
    "unsaturated"
   ],
   "level": "recall",
   "sec": "s5",
   "miss": [
    null,
    "saturation-swap",
    "derivative-confusion",
    "family-confusion"
   ],
   "whyNot": [
    null,
    "Only σ bonds means saturated; unsaturated needs a π bond.",
    "Then it is no longer a hydrocarbon.",
    "Aromatic is a separate family."
   ]
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Define organic chemistry.",
   "back": "The study of the structure, properties, composition, reactions and preparation of carbon-containing compounds."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "General formula of an organic molecule?",
   "back": "CxHyOzNtXv (X = halogen; subscripts = numbers of atoms)."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "σ versus π bond?",
   "back": "σ: head-on (axial) overlap, one per bond. π: lateral overlap of p orbitals; in double and triple bonds."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "sp³ carbon?",
   "back": "s + 3p; 4 σ bonds; 109°; tetrahedral."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "sp² carbon?",
   "back": "s + 2p, pz left; 3 σ + 1 π; 120°; planar."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "sp carbon?",
   "back": "s + 1p, py and pz left; 2 σ + 2 π; 180°; linear (acetylene)."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Primary, secondary, tertiary, quaternary carbon?",
   "back": "Bonded to 1, 2, 3 or 4 other carbons."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Valence and lone pairs of C, N, O, H, halogen?",
   "back": "C 4/0; N 3/1; O 2/2; H 1/0; halogen 1/3."
  },
  {
   "id": "x8",
   "type": "text",
   "front": "Criteria for an aromatic hydrocarbon (lecture 1)?",
   "back": "Cyclic, planar, conjugated (alternating) double bonds."
  },
  {
   "id": "x9",
   "type": "text",
   "front": "Hydrocarbon derivative?",
   "back": "A hydrocarbon in which a functional group replaces one or more H (ethanol)."
  },
  {
   "id": "x10",
   "type": "text",
   "front": "Kekulé versus Lewis formula?",
   "back": "Kekulé draws bonding pairs as lines and omits lone pairs and formal charges; Lewis shows them."
  },
  {
   "id": "x11",
   "type": "text",
   "front": "Skeletal formula?",
   "back": "Line-angle zig-zag; no C or H letters; each vertex is a carbon with implied H."
  }
 ],
 "deeper": [
  {
   "title": "Why sp³ carbons sit at 109°",
   "html": "<p>Four electron pairs around carbon repel each other and settle as far apart as possible, which in three dimensions is the corners of a tetrahedron: 109.5° apart. With three σ bonds (sp²) the farthest arrangement is flat at 120°, and with two (sp) it is a straight line at 180°. The left-over p orbitals sit perpendicular to these hybrids, ready for π bonding.</p><p class='src'>Source: standard VSEPR reasoning behind the lecture's angles.</p>"
  },
  {
   "title": "Reading a skeletal formula without mistakes",
   "html": "<p>Start at one end, number each line end and vertex as a carbon, then give each carbon enough hydrogens to reach four bonds: a line end is CH₃, a vertex with two lines is CH₂, with three lines CH, with four lines no H. A double line counts as two bonds. Heteroatoms are always written, with their hydrogens (OH, NH₂).</p><p class='src'>Source: the lecture's definition of the skeletal formula.</p>"
  }
 ],
 "resources": [
  {
   "note": "On this site",
   "title": "Tutorial 1: hybridization, functional groups, names and isomers",
   "url": "#/lecture/chem1-org-tutorial-1",
   "kind": "Tutorial",
   "why": "The tutorial series and its solutions for this lecture, as questions.",
   "img": "icons/icon-512.png"
  },
  {
   "note": "",
   "title": "Organic chemistry (Khan Academy)",
   "url": "https://www.khanacademy.org/science/organic-chemistry",
   "kind": "Website",
   "why": "Bonding, hybridization and structure, with videos."
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Lecture 1 - Organic Chemistry (2025-2026) (Organic Chemistry, Prof. Tarik Ouchbani)",
   "url": "https://drive.google.com/file/d/1SfrSgQ_A2Vaq0BePJP6a8zlQ3PmEknME/view?usp=drivesdk"
  },
  {
   "name": "Organic chemistry (Khan Academy)",
   "url": "https://www.khanacademy.org/science/organic-chemistry"
  }
 ],
 "verified": "5 Dec 2026"
};
SINA.lectures["chem1-org-nomenclature"] = {
 "id": "chem1-org-nomenclature",
 "subject": "chem1",
 "group": "Organic chemistry",
 "title": "IUPAC nomenclature",
 "sourceFile": "Lecture 2 - Organic Chemistry (2025-2026) (Organic Chemistry, Prof. Tarik Ouchbani)",
 "sourceUrl": "https://drive.google.com/file/d/16XEipHOz1l8qXIsQhPSyay24E4SAOyyn/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> The worked naming examples for ethers, aldehydes, ketones, amines, acids and esters, the substituent table and the functional-group priority tables are pictures in the PDF: see the PDF. Where this page gives a priority order or an example name that the slide text does not spell out, it is the standard IUPAC one. Practise in <a href='#/lecture/chem1-org-tutorial-1'>Tutorial 1: hybridization, functional groups, names and isomers</a> (exercise 3). If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s1",
   "title": "Why IUPAC names",
   "html": "<p><strong>IUPAC</strong> (International Union of Pure and Applied Chemistry) sets the standards for chemical nomenclature, measurements and atomic weights. Its naming system aims to give every structure one unique, unambiguous name and every name one structure, so chemists anywhere can communicate. A name is built on the molecule's longest carbon chain (or ring); every deviation from a plain alkane, whether a multiple bond or an atom other than C and H, is shown as a prefix or a suffix according to a fixed order of priority.</p>"
  },
  {
   "id": "s2",
   "title": "The five steps",
   "html": "<ol><li><strong>Find the parent chain.</strong> It is the longest chain that contains, in this order: the highest-priority functional group (the one with the most oxidized carbon, which gives the suffix), the maximum number of multiple bonds, then the maximum number of substituents. Double and triple bonds must be inside the chain.</li><li><strong>Number the chain</strong> so that the lowest numbers go first to the main functional group, then to the unsaturations, then to the substituents. When all groups have the same priority, the substituted carbons get the lowest numbers possible.</li><li><strong>Name the substituents</strong>: groups that are not part of the parent chain become prefixes (methyl, ethyl, chloro, hydroxy...).</li><li><strong>Give each substituent a locant.</strong> Repeated substituents take di-, tri-, tetra- and one number each, even on the same carbon: 2,2-dimethyl, not 2-dimethyl.</li><li><strong>Write the name.</strong> Substituents in alphabetical order, each preceded by its number. Multiplying prefixes (di-, tri-, tetra-) and hyphenated prefixes (n-, tert-) are ignored when alphabetizing; iso-, neo- and cyclo- are part of the name and count. Numbers are separated by commas, numbers and words by hyphens. The name ends with the parent chain and the suffix of the main function.</li></ol><p>Example: CH<sub>3</sub>–C≡C–CH(Cl)–CH<sub>3</sub>. Numbered from the left, the triple bond starts at C2 and Cl sits on C4; from the right, Cl would be on C2 but the triple bond on C3. The unsaturation outranks the substituent, so the name is <strong>4-chloropent-2-yne</strong> (Tutorial 1).</p>"
  },
  {
   "id": "s3",
   "title": "How a full name is laid out",
   "html": "<table><thead><tr><th scope='col'>Part</th><th scope='col'>Shows</th><th scope='col'>In 3,7-dimethylocta-2,6-dienal (citral)</th></tr></thead><tbody><tr><th scope='row'>Locants + prefixes</th><td>position and name of substituents and secondary functions</td><td>3,7-dimethyl</td></tr><tr><th scope='row'>Root</th><td>parent chain length</td><td>octa</td></tr><tr><th scope='row'>Locants + unsaturation suffix</th><td>where the double or triple bonds start</td><td>-2,6-dien</td></tr><tr><th scope='row'>Locant + main suffix</th><td>the highest-priority function</td><td>-al (an aldehyde is always C1, so no number)</td></tr></tbody></table><p>Current IUPAC adds an 'a' to the root before a multiplied ending such as -dienal, hence octa-2,6-dienal; Tutorial 1 writes oct-2,6-dienal for the same molecule.</p>"
  },
  {
   "id": "s4",
   "title": "Hydrocarbons",
   "html": "<p><strong>Alkanes</strong> are saturated hydrocarbons, open-chain or ring (<strong>cycloalkanes</strong>). They carry no functional group but form the framework that other classes build on. Roots for 1 to 10 carbons: meth, eth, prop, but, pent, hex, hept, oct, non, dec.</p><table><thead><tr><th scope='col'>Class</th><th scope='col'>Bond</th><th scope='col'>General formula</th><th scope='col'>Name ending</th><th scope='col'>Example</th></tr></thead><tbody><tr><th scope='row'>Alkane</th><td>only C–C</td><td>C<sub>n</sub>H<sub>2n+2</sub> (maximum H for n carbons)</td><td>-ane</td><td>propane C<sub>3</sub>H<sub>8</sub></td></tr><tr><th scope='row'>Cycloalkane</th><td>ring, only C–C</td><td>C<sub>n</sub>H<sub>2n</sub></td><td>cyclo- ... -ane</td><td>cyclohexane C<sub>6</sub>H<sub>12</sub></td></tr><tr><th scope='row'>Alkene</th><td>one C=C</td><td>C<sub>n</sub>H<sub>2n</sub> (each double bond removes 2 H)</td><td>-ene</td><td>propene C<sub>3</sub>H<sub>6</sub></td></tr><tr><th scope='row'>Alkyne</th><td>one C≡C</td><td>C<sub>n</sub>H<sub>2n−2</sub> (each triple bond removes 4 H)</td><td>-yne</td><td>propyne C<sub>3</sub>H<sub>4</sub></td></tr></tbody></table><p>A ring removes two hydrogens just as a double bond does, so a cycloalkane and an alkene with the same number of carbons share a formula (cyclohexane and hexene are both C<sub>6</sub>H<sub>12</sub>). This is the basis of the unsaturation index in the isomerism lecture.</p>"
  },
  {
   "id": "s5",
   "title": "Naming the functional groups",
   "html": "<table><thead><tr><th scope='col'>Group</th><th scope='col'>Rule from the lecture</th><th scope='col'>Example</th></tr></thead><tbody><tr><th scope='row'><strong>Alcohol</strong> –OH</th><td>Drop the final -e of the parent and add <strong>-ol</strong>, with its locant; if an aldehyde, ketone or carboxylic acid is present, the OH becomes the prefix <strong>hydroxy-</strong>. Alcohols are primary, secondary or tertiary by the number of carbons on the carbon bearing OH. An OH on an aromatic ring is a <strong>phenol</strong></td><td>propan-1-ol (1-propanol)</td></tr><tr><th scope='row'><strong>Ether</strong> R–O–R′</th><td>alkoxy prefix on the larger chain (standard IUPAC)</td><td>methoxyethane</td></tr><tr><th scope='row'><strong>Aldehyde</strong> –CHO</th><td>-al; the CHO carbon is C1 (standard)</td><td>propanal</td></tr><tr><th scope='row'><strong>Ketone</strong> –CO–</th><td>-one with its locant (standard)</td><td>propanone (acetone), butan-2-one</td></tr><tr><th scope='row'><strong>Amine</strong></th><td>Primary: -amine. Secondary and tertiary: named as a primary amine on the longest chain bonded to N; the other groups are prefixes preceded by <em>N</em>. All substituents, on N or on carbon, go in one alphabetical list</td><td>N-methylpropan-1-amine</td></tr><tr><th scope='row'><strong>Carboxylic acid</strong> –COOH</th><td>-oic acid; outranks every other group, so it defines the parent chain and all other groups become prefixes</td><td>ethanoic acid</td></tr><tr><th scope='row'><strong>Ester</strong> –COOR</th><td>alkyl (from the alcohol) + alkanoate (from the acid)</td><td>ethyl ethanoate (ethanol + ethanoic acid); methyl propanoate; butyl octanoate</td></tr></tbody></table><p>Benzene derivatives keep accepted names that become parents: benzaldehyde (C<sub>6</sub>H<sub>5</sub>–CHO), benzoic acid (–COOH), benzyl alcohol (–CH<sub>2</sub>OH). Vanillin is <strong>4-hydroxy-3-methoxybenzaldehyde</strong>: CHO on C1 gives the parent, OH and OCH<sub>3</sub> are prefixes in alphabetical order (Tutorial 1).</p>"
  },
  {
   "id": "s6",
   "title": "Functional group priority",
   "html": "<p>The slide priority tables are images. The principle the lecture states: the group with the most oxidized carbon gives the suffix, and carboxylic acids are at the top. The standard IUPAC order from highest to lowest is:</p><p>carboxylic acid &gt; ester &gt; amide &gt; nitrile &gt; aldehyde &gt; ketone &gt; alcohol &gt; amine &gt; alkene / alkyne.</p><p>Some groups can only ever be prefixes and are simply listed alphabetically with the alkyl groups: halogens (fluoro-, chloro-, bromo-, iodo-), nitro-, and alkoxy- (ethers).</p>"
  }
 ],
 "exam": [
  "IUPAC: one structure, one unambiguous name.",
  "Five steps: parent chain, number, name substituents, locants, assemble.",
  "Parent chain holds the main function, then the most multiple bonds, then the most substituents.",
  "Lowest numbers: main function, then unsaturations, then substituents.",
  "Alphabetize ignoring di-, tri-, tetra-, n-, tert-; count iso-, neo-, cyclo-.",
  "Commas between numbers, hyphens between numbers and words.",
  "Alkane CnH2n+2 (-ane); cycloalkane and alkene CnH2n; alkyne CnH2n−2 (-yne).",
  "Alcohol -ol, or hydroxy- when an aldehyde, ketone or acid is present.",
  "Secondary/tertiary amines: N-substituents on the longest chain bonded to N.",
  "Carboxylic acid has the highest priority. Ester = alkyl alkanoate (ethyl ethanoate)."
 ],
 "mcqs": [
  {
   "q": "IUPAC stands for:",
   "options": [
    "International Union of Physical and Analytical Chemistry",
    "International Unit of Pure and Atomic Constants",
    "International Union of Pure and Applied Chemistry",
    "Institute for Universal Pharmaceutical and Agricultural Chemistry"
   ],
   "answer": 2,
   "why": "IUPAC is the International Union of Pure and Applied Chemistry, the naming authority (slide 2).",
   "notes": [
    "Close, but the words are Pure and Applied.",
    "No such body; the U is Union and the A is Applied.",
    "The recognized naming authority.",
    "The naming authority is the International Union of Pure and Applied Chemistry."
   ],
   "tags": [
    "iupac"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "acronym",
    "acronym",
    null,
    "acronym"
   ],
   "whyNot": [
    "Close, but the words are Pure and Applied.",
    "No such body; the U is Union and the A is Applied.",
    null,
    "The naming authority is the International Union of Pure and Applied Chemistry."
   ]
  },
  {
   "q": "The aim of IUPAC nomenclature is that:",
   "options": [
    "Only drugs receive official names",
    "Each structure has one unique, unambiguous name",
    "Names describe how the compound was made",
    "Each compound keeps its traditional common name"
   ],
   "answer": 1,
   "why": "The IUPAC system gives each structure one unambiguous name and each name one structure (slide 2).",
   "notes": [
    "IUPAC names every compound.",
    "And each name one structure.",
    "Names describe structure, not synthesis.",
    "Common names are what IUPAC replaces."
   ],
   "tags": [
    "iupac",
    "purpose"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "scope",
    null,
    "name-describes-origin",
    "common-names"
   ],
   "whyNot": [
    "IUPAC names every compound.",
    null,
    "Names describe structure, not synthesis.",
    "Common names are what IUPAC replaces."
   ]
  },
  {
   "q": "The parent chain is the longest carbon chain that:",
   "options": [
    "Has the most hydrogens",
    "Contains the highest-priority functional group",
    "Starts at the first carbon drawn on the left of the page",
    "Avoids all double and triple bonds"
   ],
   "answer": 1,
   "why": "The parent chain must contain the highest-priority group, then the most multiple bonds, then the most substituents (slide 4).",
   "notes": [
    "Hydrogen count does not decide the parent chain.",
    "That group must be in the chain to give the suffix.",
    "Drawing position is irrelevant.",
    "Multiple bonds must be included."
   ],
   "tags": [
    "parent-chain"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "parent-by-h",
    null,
    "drawing-order",
    "skip-unsaturation"
   ],
   "whyNot": [
    "Hydrogen count does not decide the parent chain.",
    null,
    "Drawing position is irrelevant.",
    "Multiple bonds must be included."
   ]
  },
  {
   "q": "Carbon 1 of the parent chain is chosen:",
   "options": [
    "Nearest the main functional group",
    "Always at the left end",
    "On the carbon with the most hydrogens",
    "At the end closest to the first substituent"
   ],
   "answer": 0,
   "why": "C1 is the end nearest the highest-priority functional group, so that group gets the lowest number (slide 5).",
   "notes": [
    "So the main function gets the lowest number.",
    "Direction is set by the groups, not the drawing.",
    "Numbering starts at the end nearest the main function, not at the carbon with most H.",
    "Substituents come last in the numbering rules."
   ],
   "tags": [
    "numbering"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "drawing-order",
    "parent-by-h",
    "numbering-order"
   ],
   "whyNot": [
    null,
    "Direction is set by the groups, not the drawing.",
    "Numbering starts at the end nearest the main function, not at the carbon with most H.",
    "Substituents come last in the numbering rules."
   ]
  },
  {
   "q": "If all groups on a chain have the same priority, number it so that:",
   "options": [
    "Substituted carbons get the lowest numbers",
    "The substituents are numbered alphabetically",
    "The highest numbers go to halogens",
    "The longest substituent is on C1"
   ],
   "answer": 0,
   "why": "With groups of equal priority, number so that the set of substituted carbons gets the lowest locants (slide 5).",
   "notes": [
    "The lowest set of locants wins.",
    "Alphabetical order is for writing the name, not numbering.",
    "Halogens are ordinary substituents and get the lowest numbers possible, like the others.",
    "C1 is in the parent chain, not a substituent."
   ],
   "tags": [
    "numbering",
    "same-priority"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "alpha-vs-number",
    "numbering-order",
    "numbering-order"
   ],
   "whyNot": [
    null,
    "Alphabetical order is for writing the name, not numbering.",
    "Halogens are ordinary substituents and get the lowest numbers possible, like the others.",
    "C1 is in the parent chain, not a substituent."
   ]
  },
  {
   "q": "The functional group that gives the suffix is the one:",
   "options": [
    "That appears most often in the molecule",
    "With the fewest atoms",
    "Nearest to the end of the chain",
    "Whose carbon is the most oxidized"
   ],
   "answer": 3,
   "why": "The group with the most oxidized carbon outranks the others and takes the suffix (slide 4).",
   "notes": [
    "Frequency is irrelevant.",
    "Size is not the criterion.",
    "Position does not decide priority.",
    "Slide 4: the most oxidized carbon has the highest priority."
   ],
   "tags": [
    "priority",
    "oxidation"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "frequency-priority",
    "size-priority",
    "position-priority",
    null
   ],
   "whyNot": [
    "Frequency is irrelevant.",
    "Size is not the criterion.",
    "Position does not decide priority.",
    null
   ]
  },
  {
   "q": "Which prefix is ignored when putting substituents in alphabetical order?",
   "options": [
    "neo-",
    "cyclo-",
    "iso-",
    "tert-"
   ],
   "answer": 3,
   "why": "Multipliers (di-, tri-, tetra-) and hyphenated prefixes (n-, tert-) are ignored; iso-, neo-, cyclo- count (slide 9).",
   "notes": [
    "neo- is part of the substituent name and counts in alphabetical order.",
    "cyclo- is part of the substituent name and counts in alphabetical order.",
    "iso- is part of the substituent name and counts.",
    "Hyphenated prefixes such as n- and tert- are ignored."
   ],
   "tags": [
    "alphabetical-order"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "iso-ignored",
    "iso-ignored",
    "iso-ignored",
    null
   ],
   "whyNot": [
    "neo- is part of the substituent name and counts in alphabetical order.",
    "cyclo- is part of the substituent name and counts in alphabetical order.",
    "iso- is part of the substituent name and counts.",
    null
   ]
  },
  {
   "q": "Which name is written correctly?",
   "options": [
    "3-ethyl-2-dimethylpentane",
    "3-ethyl-2,2-dimethylpentane",
    "2,2-dimethyl-3-ethylpentane",
    "3-ethyl-2,2-methylpentane"
   ],
   "answer": 1,
   "why": "Alphabetize ignoring di- (ethyl before methyl) and give every methyl its own locant: 2,2-dimethyl (slides 8 and 9).",
   "notes": [
    "Each methyl needs its own locant, even on the same carbon.",
    "Ethyl before methyl, di- ignored; one locant per methyl.",
    "Alphabetized on 'd' of di-, which must be ignored.",
    "Two methyls need the multiplier di-."
   ],
   "tags": [
    "alphabetical-order",
    "locants"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "one-locant",
    null,
    "alphabetize-di",
    "no-multiplier"
   ],
   "whyNot": [
    "Each methyl needs its own locant, even on the same carbon.",
    null,
    "Alphabetized on 'd' of di-, which must be ignored.",
    "Two methyls need the multiplier di-."
   ],
   "followUps": {
    "2": [
     {
      "q": "When alphabetizing, the substituent 'dimethyl' is filed under:",
      "options": [
       "d",
       "di",
       "Last, after single substituents",
       "m"
      ],
      "answer": 3,
      "why": "Multipliers such as di- are ignored, so dimethyl is filed under m (slide 9)."
     }
    ]
   }
  },
  {
   "q": "In an IUPAC name, numbers are separated from each other by ______ and from words by ______.",
   "options": [
    "full stops; spaces",
    "commas; hyphens",
    "spaces; hyphens",
    "hyphens; commas"
   ],
   "answer": 1,
   "why": "Locants are separated from each other by commas and from words by hyphens: 2,2-dimethyl (slide 9).",
   "notes": [
    "Neither is used: commas between numbers, hyphens between numbers and words.",
    "2,2-dimethyl.",
    "No spaces between locants.",
    "Reversed: commas go between numbers (2,2), hyphens between numbers and words."
   ],
   "tags": [
    "punctuation"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "punctuation-swap",
    null,
    "punctuation-swap",
    "punctuation-swap"
   ],
   "whyNot": [
    "Neither is used: commas between numbers, hyphens between numbers and words.",
    null,
    "No spaces between locants.",
    "Reversed: commas go between numbers (2,2), hyphens between numbers and words."
   ]
  },
  {
   "q": "Name CH₃–C≡C–CH(Cl)–CH₃.",
   "options": [
    "2-chloropent-3-yne",
    "4-chloropent-3-yne",
    "4-chloropent-2-yne",
    "2-chlorohex-3-yne"
   ],
   "answer": 2,
   "why": "Number from the end that gives the triple bond the lower locant (2, not 3); Cl then sits on C4 (Tutorial 1 solution slides 13 and 18).",
   "notes": [
    "This numbers from the Cl end; the unsaturation must get the lowest number first.",
    "The triple bond starts at C2 when numbered from the left.",
    "The triple bond takes the lower number before the substituent.",
    "There are five carbons in the chain."
   ],
   "tags": [
    "numbering",
    "alkyne"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "substituent-first",
    "locant-error",
    null,
    "chain-count"
   ],
   "whyNot": [
    "This numbers from the Cl end; the unsaturation must get the lowest number first.",
    "The triple bond starts at C2 when numbered from the left.",
    null,
    "There are five carbons in the chain."
   ],
   "followUps": {
    "0": [
     {
      "q": "In CH₃–C≡C–CH(Cl)–CH₃, which feature decides the direction of numbering?",
      "options": [
       "The chloro substituent",
       "The end drawn on the left",
       "Alphabetical order of prefixes",
       "The triple bond"
      ],
      "answer": 3,
      "why": "No main function is present, so the unsaturation gets the lowest locant before the substituent (Tutorial 1 solution slide 13)."
     },
     {
      "q": "Name CH₂=CH–CH₂–CH(CH₃)–CH₃.",
      "options": [
       "4-methylpent-1-ene",
       "2-methylpent-4-ene",
       "4-methylpent-4-ene",
       "2-methylpent-1-ene"
      ],
      "answer": 0,
      "why": "The double bond outranks the methyl substituent for the lowest locant, so C1 is the CH₂= end (Tutorial 1 solution slide 13)."
     }
    ]
   }
  },
  {
   "q": "The general formula of an alkane is:",
   "options": [
    "CnH2n−2",
    "CnH2n+2",
    "CnHn",
    "CnH2n"
   ],
   "answer": 1,
   "why": "Alkanes are saturated open chains: the maximum H count, CnH2n+2 (slide 10).",
   "notes": [
    "CnH2n−2 is the alkyne formula: one triple bond.",
    "The maximum H for n carbons.",
    "Not a general formula of these families.",
    "That is an alkene or a cycloalkane."
   ],
   "tags": [
    "alkane",
    "general-formula"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "formula-swap",
    null,
    "formula-swap",
    "formula-swap"
   ],
   "whyNot": [
    "CnH2n−2 is the alkyne formula: one triple bond.",
    null,
    "Not a general formula of these families.",
    "That is an alkene or a cycloalkane."
   ]
  },
  {
   "q": "A cycloalkane of n carbons has the formula:",
   "options": [
    "CnH2n",
    "CnH2n+1",
    "CnH2n+2",
    "CnH2n−2"
   ],
   "answer": 0,
   "why": "Closing a ring removes two H from the alkane formula: CnH2n (slide 12).",
   "notes": [
    "Closing the ring removes 2 H.",
    "That is an alkyl group, not a molecule.",
    "That is the open-chain alkane.",
    "That would need a second ring or a double bond."
   ],
   "tags": [
    "cycloalkane"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    null,
    "alkyl-group",
    "ring-no-change",
    "formula-swap"
   ],
   "whyNot": [
    null,
    "That is an alkyl group, not a molecule.",
    "That is the open-chain alkane.",
    "That would need a second ring or a double bond."
   ]
  },
  {
   "q": "The general formula of an alkyne with one triple bond is:",
   "options": [
    "CnH2n+2",
    "CnH2n−4",
    "CnH2n−2",
    "CnH2n"
   ],
   "answer": 2,
   "why": "A triple bond removes 4 H from the alkane formula: CnH2n+2 − 4 = CnH2n−2 (slide 13).",
   "notes": [
    "CnH2n+2 is the alkane formula, the open saturated chain.",
    "That would be two triple bonds.",
    "Each triple bond removes 4 H.",
    "CnH2n is the alkene or cycloalkane formula."
   ],
   "tags": [
    "alkyne",
    "general-formula"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "formula-swap",
    "formula-swap",
    null,
    "formula-swap"
   ],
   "whyNot": [
    "CnH2n+2 is the alkane formula, the open saturated chain.",
    "That would be two triple bonds.",
    null,
    "CnH2n is the alkene or cycloalkane formula."
   ]
  },
  {
   "q": "What is the molecular formula of hexene?",
   "options": [
    "C₆H₁₂",
    "C₆H₁₀",
    "C₆H₆",
    "C₆H₁₄"
   ],
   "answer": 0,
   "why": "Alkenes are CnH2n; with n = 6, hexene is C₆H₁₂ (slide 14).",
   "notes": [
    "CnH2n with n = 6.",
    "C₆H₁₀ is CnH2n−2, an alkyne: hexyne.",
    "C₆H₆ is benzene, far fewer H than CnH2n.",
    "C₆H₁₄ is CnH2n+2, an alkane: hexane."
   ],
   "tags": [
    "alkene",
    "formula"
   ],
   "level": "application",
   "sec": "s4",
   "miss": [
    null,
    "formula-swap",
    "formula-swap",
    "formula-swap"
   ],
   "whyNot": [
    null,
    "C₆H₁₀ is CnH2n−2, an alkyne: hexyne.",
    "C₆H₆ is benzene, far fewer H than CnH2n.",
    "C₆H₁₄ is CnH2n+2, an alkane: hexane."
   ]
  },
  {
   "q": "What is the molecular formula of propyne?",
   "options": [
    "C₃H₂",
    "C₃H₄",
    "C₃H₈",
    "C₃H₆"
   ],
   "answer": 1,
   "why": "Alkynes are CnH2n−2; with n = 3, propyne is C₃H₄ (slide 14).",
   "notes": [
    "Too few hydrogens for one triple bond.",
    "CnH2n−2 with n = 3.",
    "C₃H₈ is propane, CnH2n+2.",
    "C₃H₆ is propene, CnH2n."
   ],
   "tags": [
    "alkyne",
    "formula"
   ],
   "level": "application",
   "sec": "s4",
   "miss": [
    "formula-swap",
    null,
    "formula-swap",
    "formula-swap"
   ],
   "whyNot": [
    "Too few hydrogens for one triple bond.",
    null,
    "C₃H₈ is propane, CnH2n+2.",
    "C₃H₆ is propene, CnH2n."
   ]
  },
  {
   "q": "Which compound has the same molecular formula as hexene?",
   "options": [
    "Hexane",
    "Hexyne",
    "Cyclohexane",
    "Benzene"
   ],
   "answer": 2,
   "why": "A ring and a double bond each remove 2 H, so cyclohexane and hexene are both C₆H₁₂ (slides 12 and 13).",
   "notes": [
    "Hexane is C₆H₁₄, CnH2n+2: two more H than hexene.",
    "Hexyne is C₆H₁₀, CnH2n−2: two fewer H than hexene.",
    "Both C₆H₁₂: a ring and a double bond each remove 2 H.",
    "Benzene is C₆H₆: a ring plus three double bonds, far fewer H."
   ],
   "tags": [
    "isomers",
    "general-formula"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    "ring-no-change",
    "formula-swap",
    null,
    "formula-swap"
   ],
   "whyNot": [
    "Hexane is C₆H₁₄, CnH2n+2: two more H than hexene.",
    "Hexyne is C₆H₁₀, CnH2n−2: two fewer H than hexene.",
    null,
    "Benzene is C₆H₆: a ring plus three double bonds, far fewer H."
   ]
  },
  {
   "q": "An alcohol is named by replacing the final -e of the parent with:",
   "options": [
    "-oic acid",
    "-one",
    "-ol",
    "-al"
   ],
   "answer": 2,
   "why": "An alcohol drops the final -e of the parent and adds -ol: propane → propan-1-ol (slide 17).",
   "notes": [
    "That is the carboxylic acid ending.",
    "-one is the ketone ending.",
    "Propane becomes propan-1-ol.",
    "-al is the aldehyde ending."
   ],
   "tags": [
    "alcohol"
   ],
   "level": "recall",
   "sec": "s5",
   "miss": [
    "suffix-swap",
    "suffix-swap",
    null,
    "suffix-swap"
   ],
   "whyNot": [
    "That is the carboxylic acid ending.",
    "-one is the ketone ending.",
    null,
    "-al is the aldehyde ending."
   ]
  },
  {
   "q": "A molecule has both a ketone and an OH group. The OH is named:",
   "options": [
    "It is not named",
    "With both -one and -ol as suffixes",
    "With the suffix -ol",
    "As the prefix hydroxy-"
   ],
   "answer": 3,
   "why": "An aldehyde, ketone or acid outranks the alcohol, so the OH becomes the prefix hydroxy- (slide 17).",
   "notes": [
    "Every group appears in the name.",
    "Only one main suffix is allowed.",
    "-ol is used only when the alcohol is the main function.",
    "The ketone outranks the alcohol and takes the suffix."
   ],
   "tags": [
    "alcohol",
    "hydroxy-prefix"
   ],
   "level": "understanding",
   "sec": "s5",
   "miss": [
    "omit-group",
    "both-suffixes",
    "both-suffixes",
    null
   ],
   "whyNot": [
    "Every group appears in the name.",
    "Only one main suffix is allowed.",
    "-ol is used only when the alcohol is the main function.",
    null
   ]
  },
  {
   "q": "Alcohols are classified as primary, secondary or tertiary by:",
   "options": [
    "The number of carbons attached to the carbon bearing OH",
    "The number of OH groups in the molecule",
    "The total length of the carbon chain carrying the OH",
    "The position of OH on the chain"
   ],
   "answer": 0,
   "why": "Primary, secondary, tertiary = 1, 2 or 3 carbons bonded to the carbon that carries the OH (slide 18).",
   "notes": [
    "Same idea as carbon classification.",
    "That makes diols, triols.",
    "Chain length does not set the class.",
    "Position gives the locant, not the class."
   ],
   "tags": [
    "alcohol",
    "classification"
   ],
   "level": "recall",
   "sec": "s5",
   "miss": [
    null,
    "count-oh",
    "chain-length",
    "position-class"
   ],
   "whyNot": [
    null,
    "That makes diols, triols.",
    "Chain length does not set the class.",
    "Position gives the locant, not the class."
   ]
  },
  {
   "q": "An OH group on an aromatic ring gives:",
   "options": [
    "An ether",
    "A benzyl alcohol",
    "An aldehyde",
    "A phenol"
   ],
   "answer": 3,
   "why": "An OH on an aromatic ring is called a phenol (slide 18).",
   "notes": [
    "An ether has O between two carbons.",
    "Benzyl alcohol has OH on a CH₂ attached to the ring.",
    "An aldehyde is –CHO.",
    "Slide 18."
   ],
   "tags": [
    "phenol"
   ],
   "level": "recall",
   "sec": "s5",
   "miss": [
    "group-swap",
    "benzyl-phenol",
    "group-swap",
    null
   ],
   "whyNot": [
    "An ether has O between two carbons.",
    "Benzyl alcohol has OH on a CH₂ attached to the ring.",
    "An aldehyde is –CHO.",
    null
   ]
  },
  {
   "q": "In a secondary or tertiary amine, groups on the nitrogen are written as prefixes preceded by:",
   "options": [
    "Nothing; they are listed after the name",
    "amino-",
    "The number 1",
    "N"
   ],
   "answer": 3,
   "why": "Groups on the nitrogen of a secondary or tertiary amine are prefixes preceded by N, listed alphabetically with the rest (slides 24 and 25).",
   "notes": [
    "Prefixes come before the parent.",
    "amino- is used when the amine is not the main function.",
    "Numbers are for carbons of the chain.",
    "Shows they are on nitrogen, not carbon."
   ],
   "tags": [
    "amine",
    "N-prefix"
   ],
   "level": "recall",
   "sec": "s5",
   "miss": [
    "order-of-name",
    "amino-prefix",
    "locant-on-n",
    null
   ],
   "whyNot": [
    "Prefixes come before the parent.",
    "amino- is used when the amine is not the main function.",
    "Numbers are for carbons of the chain.",
    null
   ]
  },
  {
   "q": "Name CH₃–NH–CH₂CH₂CH₃.",
   "options": [
    "1-methylaminopropane",
    "N-propylmethanamine",
    "N-methylpropan-1-amine",
    "2-methylpropan-1-amine"
   ],
   "answer": 2,
   "why": "The parent is the longest chain on N (propyl → propan-1-amine); the methyl on N becomes N-methyl (slide 24).",
   "notes": [
    "Amines take the -amine suffix when they are the main function.",
    "The parent must be the longest chain bonded to N.",
    "Longest chain on N is propyl; methyl sits on N.",
    "That puts the methyl on carbon 2, a different compound."
   ],
   "tags": [
    "amine",
    "naming"
   ],
   "level": "application",
   "sec": "s5",
   "miss": [
    "amino-prefix",
    "short-parent",
    null,
    "locant-on-carbon"
   ],
   "whyNot": [
    "Amines take the -amine suffix when they are the main function.",
    "The parent must be the longest chain bonded to N.",
    null,
    "That puts the methyl on carbon 2, a different compound."
   ]
  },
  {
   "q": "When a carboxylic acid is present with other groups:",
   "options": [
    "It defines the parent chain and the others become prefixes",
    "All groups take suffixes",
    "It becomes the prefix carboxy-",
    "The longest substituent defines the parent chain and the acid is a prefix"
   ],
   "answer": 0,
   "why": "The carboxylic acid outranks every other group, so it fixes the parent chain and all others are prefixes (slide 28).",
   "notes": [
    "It has the highest priority.",
    "Only the main function takes a suffix; every other group becomes a prefix.",
    "Only a higher group would push it to a prefix; there is none.",
    "The main function decides the parent."
   ],
   "tags": [
    "carboxylic-acid",
    "priority"
   ],
   "level": "recall",
   "sec": "s5",
   "miss": [
    null,
    "both-suffixes",
    "acid-as-prefix",
    "parent-by-size"
   ],
   "whyNot": [
    null,
    "Only the main function takes a suffix; every other group becomes a prefix.",
    "Only a higher group would push it to a prefix; there is none.",
    "The main function decides the parent."
   ]
  },
  {
   "q": "The ester formed from ethanol and ethanoic acid is:",
   "options": [
    "Diethyl ether",
    "Ethyl ethanol",
    "Ethyl ethanoate",
    "Ethanoyl ethanol"
   ],
   "answer": 2,
   "why": "Ester = alkyl from the alcohol + -oate from the acid: ethanol + ethanoic acid → ethyl ethanoate (slide 29).",
   "notes": [
    "That is an ether, not an ester.",
    "The acid part must become -oate.",
    "Alcohol part → ethyl; acid part → ethanoate.",
    "Not the ester naming pattern."
   ],
   "tags": [
    "ester"
   ],
   "level": "recall",
   "sec": "s5",
   "miss": [
    "ether-ester",
    "ester-pattern",
    null,
    "ester-pattern"
   ],
   "whyNot": [
    "That is an ether, not an ester.",
    "The acid part must become -oate.",
    null,
    "Not the ester naming pattern."
   ]
  },
  {
   "q": "The ester made from propan-1-ol and ethanoic acid is:",
   "options": [
    "Propyl ethanoate",
    "Ethanoyl propanol",
    "Propyl propanoate",
    "Ethyl propanoate"
   ],
   "answer": 0,
   "why": "Alkyl from the alcohol (propyl) + -oate from the acid (ethanoate) gives propyl ethanoate (slide 29).",
   "notes": [
    "Alkyl from the alcohol, -oate from the acid.",
    "Esters are named alkyl alkanoate, not as an acyl group on an alcohol.",
    "The acid has two carbons: ethanoate.",
    "That ester comes from ethanol and propanoic acid."
   ],
   "tags": [
    "ester",
    "naming"
   ],
   "level": "application",
   "sec": "s5",
   "miss": [
    null,
    "ester-pattern",
    "ester-pattern",
    "ester-swap"
   ],
   "whyNot": [
    null,
    "Esters are named alkyl alkanoate, not as an acyl group on an alcohol.",
    "The acid has two carbons: ethanoate.",
    "That ester comes from ethanol and propanoic acid."
   ],
   "followUps": {
    "3": [
     {
      "q": "Methyl propanoate is made from:",
      "options": [
       "Propanol and methanoic acid",
       "Methanol and propanoic acid",
       "Propanoic acid and methanoic acid",
       "Methanol and propanol"
      ],
      "answer": 1,
      "why": "The first word is the alkyl from the alcohol, the second the -oate from the acid (slide 29)."
     }
    ]
   }
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Five naming steps?",
   "back": "1 parent chain; 2 number; 3 name substituents; 4 give locants; 5 assemble alphabetically with the main suffix."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "What must the parent chain contain?",
   "back": "The main (highest-priority) function, then the most multiple bonds, then the most substituents."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Numbering priority?",
   "back": "Lowest numbers to the main function, then unsaturations, then substituents."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Ignored in alphabetizing?",
   "back": "di-, tri-, tetra-, n-, tert-. Counted: iso-, neo-, cyclo-."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Alkane, cycloalkane, alkene, alkyne formulas?",
   "back": "CnH2n+2; CnH2n; CnH2n; CnH2n−2."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Alcohol naming?",
   "back": "-ol with locant; hydroxy- if an aldehyde, ketone or acid is present."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Naming a secondary or tertiary amine?",
   "back": "Longest chain on N is the parent amine; other groups are N- prefixes, all prefixes alphabetical."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Ester naming?",
   "back": "Alkyl (from alcohol) + alkanoate (from acid): ethyl ethanoate."
  },
  {
   "id": "x8",
   "type": "text",
   "front": "Highest-priority functional group?",
   "back": "Carboxylic acid (most oxidized carbon)."
  },
  {
   "id": "x9",
   "type": "text",
   "front": "Name CH₃–C≡C–CH(Cl)–CH₃.",
   "back": "4-chloropent-2-yne."
  },
  {
   "id": "x10",
   "type": "text",
   "front": "Vanillin's IUPAC name?",
   "back": "4-hydroxy-3-methoxybenzaldehyde."
  }
 ],
 "deeper": [
  {
   "title": "Why the most oxidized carbon wins",
   "html": "<p>Oxidation state of carbon rises as it gains bonds to oxygen: an alcohol carbon has one C–O bond, an aldehyde or ketone carbon two (C=O), a carboxylic acid carbon three. The naming rule follows this ladder, so acid &gt; aldehyde &gt; ketone &gt; alcohol. Derivatives of acids (esters, amides) keep the three bonds to heteroatoms and sit just under the acid.</p><p class='src'>Source: the lecture's rule that the most oxidized carbon gives the suffix.</p>"
  }
 ],
 "resources": [
  {
   "note": "On this site",
   "title": "Tutorial 1: hybridization, functional groups, names and isomers",
   "url": "#/lecture/chem1-org-tutorial-1",
   "kind": "Tutorial",
   "why": "Exercise 3 names citral, vanillin, L-DOPA and 4-chloropent-2-yne.",
   "img": "icons/icon-512.png"
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Lecture 2 - Organic Chemistry (2025-2026) (Organic Chemistry, Prof. Tarik Ouchbani)",
   "url": "https://drive.google.com/file/d/16XEipHOz1l8qXIsQhPSyay24E4SAOyyn/view?usp=drivesdk"
  }
 ],
 "verified": "5 Dec 2026"
};
SINA.lectures["chem1-org-isomerism"] = {
 "id": "chem1-org-isomerism",
 "subject": "chem1",
 "group": "Organic chemistry",
 "title": "Isomerism, projections and conformations",
 "sourceFile": "Lectures 3+4 - Organic Chemistry (2025-2026) (Organic Chemistry, Prof. Tarik Ouchbani), lecture 3 part",
 "sourceUrl": "https://drive.google.com/file/d/1ZiXrycsmTPx6-WvbwQMi00Vr2eDFN5g3/view?usp=drivesdk",
 "buildNote": "<strong>Built from the first half of the lecture 3+4 slides</strong> (slides 1 to 34); the second half is <a href='#/lecture/chem1-org-stereochemistry'>Stereochemistry: E/Z, chirality and R/S</a>. The isomer examples, Cram, Newman and chair drawings and the worked Fischer projections are pictures in the PDF: see the PDF. Practise in <a href='#/lecture/chem1-org-tutorial-1'>Tutorial 1</a> (exercise 4: C₃H₆O) and <a href='#/lecture/chem1-org-tutorial-2'>Tutorial 2: stereochemistry</a> (exercise 6: Newman and Fischer). If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s1",
   "title": "What isomers are",
   "html": "<p><strong>Isomers</strong> are molecules with the same numbers of the same atoms, so the same molecular formula, but different structures, and therefore different physical and chemical properties. The lecture sorts them into two branches:</p><table><thead><tr><th scope='col'>Branch</th><th scope='col'>What differs</th><th scope='col'>Kinds</th></tr></thead><tbody><tr><th scope='row'><strong>Structural (constitutional) isomers</strong></th><td>Connectivity: which atom is bonded to which. Different names</td><td>chain, position, function</td></tr><tr><th scope='row'><strong>Stereoisomers</strong></th><td>Only the arrangement in space; connectivity identical</td><td>geometric (Z/E, cis/trans) and optical (R/S); next page</td></tr></tbody></table><p><strong>Conformations</strong>, the shapes reached by rotating about single bonds, are treated separately below: they interconvert without breaking any bond.</p>"
  },
  {
   "id": "s2",
   "title": "Constitutional isomers",
   "html": "<table><thead><tr><th scope='col'>Type</th><th scope='col'>Definition</th><th scope='col'>Example</th></tr></thead><tbody><tr><th scope='row'><strong>Chain</strong></th><td>Different carbon skeletons</td><td>butane and 2-methylpropane (C<sub>4</sub>H<sub>10</sub>)</td></tr><tr><th scope='row'><strong>Position</strong></th><td>Same skeleton and same functional group, but the group, a substituent or a multiple bond sits on a different carbon</td><td>propan-1-ol and propan-2-ol; CH<sub>3</sub>–CH=CH–OH and CH<sub>2</sub>=C(OH)–CH<sub>3</sub> (Tutorial 1)</td></tr><tr><th scope='row'><strong>Function</strong></th><td>Different functional groups. Some groups almost always have such isomers</td><td>propanal and propanone (C<sub>3</sub>H<sub>6</sub>O); ethanol and dimethyl ether</td></tr></tbody></table>"
  },
  {
   "id": "s3",
   "title": "From a molecular formula to its isomers",
   "html": "<p>First the molecular formula. <strong>Elemental analysis</strong> identifies and quantifies the elements in a sample with an elemental analyzer. The four common techniques: atomic absorption (AA), ICP mass spectrometry (ICP-MS), ICP optical emission spectroscopy (ICP-OES) and X-ray fluorescence (XRF). Percent composition plus the molar mass gives the formula (Tutorial 1: 62.1 % C, 10.3 % H, 27.6 % O and M = 58 g/mol give C<sub>3</sub>H<sub>6</sub>O).</p><p>Then, for C<sub>x</sub>H<sub>y</sub>O<sub>z</sub>N<sub>t</sub>X<sub>n</sub> (X = halogen), the <strong>unsaturation index</strong> I counts rings plus π bonds:</p><p><strong>I = ½ [(2x + 2) − y − n + t]</strong></p><p>2x + 2 is the maximum number of H for x carbons. Each halogen takes the place of one H, so it is subtracted like one; each nitrogen brings one extra bond, so it is added; oxygen (two bonds) changes nothing and does not appear.</p><table><thead><tr><th scope='col'>I</th><th scope='col'>Possible structures</th></tr></thead><tbody><tr><th scope='row'>0</th><td>only σ bonds, no ring</td></tr><tr><th scope='row'>1</th><td>one double bond or one ring</td></tr><tr><th scope='row'>2</th><td>two double bonds, or one triple bond, or one double bond + one ring, or two rings</td></tr></tbody></table><p>Last, list every constitutional isomer: isomers of function, then of position, then of chain. For C<sub>3</sub>H<sub>6</sub>O, I = ½(8 − 6) = 1, and the tutorial counts 9 constitutional isomers.</p>"
  },
  {
   "id": "s4",
   "title": "Drawing molecules in 3D",
   "html": "<table><thead><tr><th scope='col'>Projection</th><th scope='col'>How it is drawn</th><th scope='col'>Used for</th></tr></thead><tbody><tr><th scope='row'><strong>Perspective</strong></th><td>all bonds drawn in perspective</td><td>mainly cyclic molecules</td></tr><tr><th scope='row'><strong>Cram</strong></th><td>plain line = in the plane; solid wedge = toward you; hashed wedge = away from you</td><td>any stereocentre</td></tr><tr><th scope='row'><strong>Newman</strong></th><td>looking straight down one C–C bond: the front carbon is a point, the rear carbon a circle, each with its three substituents</td><td>conformations</td></tr><tr><th scope='row'><strong>Fischer</strong></th><td>a cross: vertical chain going away from you, horizontal bonds coming toward you</td><td>sugars and amino acids, several stereocentres</td></tr></tbody></table>"
  },
  {
   "id": "s5",
   "title": "Conformations",
   "html": "<p><strong>Conformational isomerism</strong> is the set of 3D shapes a molecule adopts by rotating about single bonds. It matters for drugs: a drug must adopt a shape compatible with its biological target to bind it. Each conformation has its own free energy, which sets how abundant it is. Those at energy minima are called <strong>conformers</strong> or <strong>rotamers</strong>. Rotation is free only about single bonds; double and triple bonds do not rotate (rotating would break the π overlap).</p><p><strong>Ethane</strong>: turning the rear carbon by 60° in a Newman projection switches between <strong>eclipsed</strong> (rear H hidden behind front H, highest energy) and <strong>staggered</strong> (rear H between front H, lowest energy).</p><p>With a larger group on each carbon (the energy diagram of slide 21), the dihedral angle runs through eclipsed (0°, highest), gauche (60°), partially eclipsed (120°), <strong>anti</strong> (180°), then back. The anti conformer has the lowest energy because the two large groups are as far apart as possible: lowest steric hindrance, most stable.</p><p>The exception the lecture gives is <strong>ethane-1,2-diol</strong>: in the gauche conformer the two OH groups are close enough to form an intramolecular hydrogen bond, so gauche is lower in energy and more stable than anti.</p><p><strong>Cyclohexane</strong> passes through chair, half-chair, twist-boat and boat. The <strong>chair</strong> is the most stable (lowest energy, lowest steric hindrance). In a complete chair-to-chair ring flip, axial hydrogens become equatorial and equatorial become axial.</p>"
  },
  {
   "id": "s6",
   "title": "Fischer projections and D/L",
   "html": "<p>Fischer projections draw 3D molecules flat while keeping stereochemical information, which makes them good for molecules with several stereocentres (glucose, fructose, alanine) and for spotting planes of symmetry. Each chiral carbon is the crossing point of a horizontal and a vertical line.</p><p>Building one from a wedge-dash drawing (slide 32):</p><ol><li>Put the longest chain and the chiral carbons in a vertical line, with the most oxidized group (CHO, COOH) as C1 at the top.</li><li>Push the two bonds coming toward you onto the plane (they become the horizontals).</li><li>Pull the two bonds going away onto the plane (the verticals).</li><li>Remove the drawn chiral carbon: the cross remains.</li></ol><table><thead><tr><th scope='col'>Molecule</th><th scope='col'>Reference carbon</th><th scope='col'>Right</th><th scope='col'>Left</th></tr></thead><tbody><tr><th scope='row'>Aldohexose (glucose)</th><td>C5, the last chiral carbon (aldehyde = C1)</td><td>OH right = <strong>D</strong></td><td>OH left = <strong>L</strong></td></tr><tr><th scope='row'>Aldopentose</th><td>C4</td><td>OH right = D</td><td>OH left = L</td></tr><tr><th scope='row'>Ketohexose (fructose)</th><td>ketone = C2, reference still C5</td><td>OH right = D</td><td>OH left = L</td></tr><tr><th scope='row'>Amino acid</th><td>C2, the carbon after COOH (C1)</td><td>NH<sub>2</sub> right = <strong>D</strong></td><td>NH<sub>2</sub> left = <strong>L</strong></td></tr></tbody></table><p>D/L only describes one reference carbon in a Fischer projection; it is not the same as R/S and says nothing about the direction of optical rotation. Natural sugars are mostly D and the amino acids of proteins L.</p>"
  }
 ],
 "exam": [
  "Isomers: same molecular formula, different structure and properties.",
  "Constitutional: chain (skeleton), position (place of group), function (different group).",
  "Stereoisomers: same connectivity, different arrangement in space.",
  "Elemental analysis: AA, ICP-MS, ICP-OES, XRF.",
  "I = ½[(2x + 2) − y − n + t]; O not counted. I = 1: one double bond or ring.",
  "Projections: perspective, Cram, Newman, Fischer.",
  "Conformers come from rotation about single bonds; no rotation about double or triple bonds.",
  "Ethane: 60° switches eclipsed ↔ staggered; anti is the most stable (least steric hindrance).",
  "Ethane-1,2-diol: gauche more stable (intramolecular H bond).",
  "Cyclohexane: chair most stable; ring flip swaps axial and equatorial.",
  "Fischer: most oxidized group at top. D/L: OH on last chiral carbon (sugars), NH₂ on C2 (amino acids) right = D."
 ],
 "mcqs": [
  {
   "q": "Isomers have:",
   "options": [
    "The same functional group, whatever their molecular formula",
    "The same structure but different formulas",
    "The same molecular formula but different structures",
    "The same structure and the same formula"
   ],
   "answer": 2,
   "why": "Isomers share the molecular formula but differ in structure, hence in properties (slide 2).",
   "notes": [
    "Function isomers even have different groups.",
    "Then they would be different compounds, not isomers.",
    "So different properties.",
    "That is the same compound."
   ],
   "tags": [
    "isomers",
    "definition"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "isomer-functional",
    "isomer-inverted",
    null,
    "isomer-identical"
   ],
   "whyNot": [
    "Function isomers even have different groups.",
    "Then they would be different compounds, not isomers.",
    null,
    "That is the same compound."
   ]
  },
  {
   "q": "Propanal, CH₃CH₂CHO, and propanone, CH₃COCH₃, are:",
   "options": [
    "Stereoisomers",
    "Function isomers",
    "Chain isomers",
    "Position isomers"
   ],
   "answer": 1,
   "why": "Same formula C₃H₆O, different functional group (aldehyde versus ketone): function isomers (slide 8; Tutorial 1 solution slide 26).",
   "notes": [
    "Their connectivity differs.",
    "Aldehyde versus ketone.",
    "Both have a straight three-carbon chain.",
    "The functional groups themselves differ."
   ],
   "tags": [
    "function-isomers",
    "C3H6O"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "stereo-constitutional",
    null,
    "chain-function",
    "position-function"
   ],
   "whyNot": [
    "Their connectivity differs.",
    null,
    "Both have a straight three-carbon chain.",
    "The functional groups themselves differ."
   ]
  },
  {
   "q": "Position isomers have:",
   "options": [
    "The same skeleton and group, at a different place",
    "Different carbon skeletons",
    "The same connectivity but different arrangements in space",
    "Different functional groups"
   ],
   "answer": 0,
   "why": "Position isomers keep the skeleton and the group but put the group, substituent or multiple bond on another carbon (slide 6).",
   "notes": [
    "Slide 6.",
    "That is chain isomerism.",
    "That is stereoisomerism.",
    "That is function isomerism."
   ],
   "tags": [
    "position-isomers"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "chain-function",
    "stereo-constitutional",
    "position-function"
   ],
   "whyNot": [
    null,
    "That is chain isomerism.",
    "That is stereoisomerism.",
    "That is function isomerism."
   ]
  },
  {
   "q": "Butane and 2-methylpropane, both C₄H₁₀, are:",
   "options": [
    "Position isomers",
    "Function isomers",
    "Conformers",
    "Chain isomers"
   ],
   "answer": 3,
   "why": "Same formula C₄H₁₀, straight versus branched skeleton: chain isomers (slide 7).",
   "notes": [
    "They have no functional group to move.",
    "Neither has a functional group.",
    "No rotation turns one into the other.",
    "Straight versus branched skeleton."
   ],
   "tags": [
    "chain-isomers"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "chain-function",
    "position-function",
    "conformer-constitutional",
    null
   ],
   "whyNot": [
    "They have no functional group to move.",
    "Neither has a functional group.",
    "No rotation turns one into the other.",
    null
   ]
  },
  {
   "q": "CH₃–CH=CH–OH and CH₂=C(OH)–CH₃ are:",
   "options": [
    "Identical",
    "Chain isomers",
    "Position isomers",
    "Function isomers"
   ],
   "answer": 2,
   "why": "Same skeleton, both enols; only the place of the OH and the C=C changes: position isomers (slide 6; Tutorial 1 solution slide 26).",
   "notes": [
    "The OH is on different carbons.",
    "Both have a three-carbon chain.",
    "Same skeleton and groups; the OH and double bond sit elsewhere.",
    "Both are enols with the same groups."
   ],
   "tags": [
    "position-isomers",
    "enol"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "isomer-identical",
    "chain-function",
    null,
    "position-function"
   ],
   "whyNot": [
    "The OH is on different carbons.",
    "Both have a three-carbon chain.",
    null,
    "Both are enols with the same groups."
   ]
  },
  {
   "q": "Stereoisomers differ in:",
   "options": [
    "The number of carbon atoms",
    "Their molecular formula",
    "The arrangement of atoms in space",
    "Which atoms are bonded to which"
   ],
   "answer": 2,
   "why": "Stereoisomers have the same connectivity and differ only in the arrangement of atoms in space (slide 12).",
   "notes": [
    "Same formula, same count.",
    "Isomers always share the formula.",
    "Connectivity is the same.",
    "That is constitutional isomerism."
   ],
   "tags": [
    "stereoisomers"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "isomer-inverted",
    "isomer-inverted",
    null,
    "stereo-constitutional"
   ],
   "whyNot": [
    "Same formula, same count.",
    "Isomers always share the formula.",
    null,
    "That is constitutional isomerism."
   ]
  },
  {
   "q": "In I = ½[(2x + 2) − y − n + t], t is the number of:",
   "options": [
    "Halogen atoms",
    "Triple bonds",
    "Nitrogen atoms",
    "Oxygen atoms"
   ],
   "answer": 2,
   "why": "In CxHyOzNtXn, t counts nitrogen atoms, which are added in the unsaturation index (slide 10).",
   "notes": [
    "Halogens are n, subtracted.",
    "Triple bonds are what I helps find.",
    "Each N adds one.",
    "Oxygen does not appear in the formula."
   ],
   "tags": [
    "unsaturation-index"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "index-letter-swap",
    "index-letter-swap",
    null,
    "oxygen-counted"
   ],
   "whyNot": [
    "Halogens are n, subtracted.",
    "Triple bonds are what I helps find.",
    null,
    "Oxygen does not appear in the formula."
   ]
  },
  {
   "q": "Adding one oxygen atom to a molecular formula changes the unsaturation index by:",
   "options": [
    "+1",
    "0",
    "−1",
    "+2"
   ],
   "answer": 1,
   "why": "Oxygen (z) does not appear in I = ½[(2x + 2) − y − n + t], so adding O changes nothing (slide 10).",
   "notes": [
    "That is what one nitrogen does.",
    "z does not appear in the formula.",
    "That is what one halogen does.",
    "No single atom adds 2."
   ],
   "tags": [
    "unsaturation-index",
    "oxygen"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "oxygen-counted",
    null,
    "oxygen-counted",
    "oxygen-counted"
   ],
   "whyNot": [
    "That is what one nitrogen does.",
    null,
    "That is what one halogen does.",
    "No single atom adds 2."
   ]
  },
  {
   "q": "What is the unsaturation index of C₃H₆O?",
   "options": [
    "2",
    "0",
    "1.5",
    "1"
   ],
   "answer": 3,
   "why": "I = ½[(2 × 3 + 2) − 6] = ½ × 2 = 1 (slide 10; Tutorial 1 solution slide 24).",
   "notes": [
    "Forgot to halve: I is half of the bracket.",
    "8 − 6 = 2, halved = 1.",
    "The O is not counted.",
    "½[(6 + 2) − 6] = 1."
   ],
   "tags": [
    "unsaturation-index",
    "C3H6O"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "index-arithmetic",
    "index-arithmetic",
    "oxygen-counted",
    null
   ],
   "whyNot": [
    "Forgot to halve: I is half of the bracket.",
    "8 − 6 = 2, halved = 1.",
    "The O is not counted.",
    null
   ]
  },
  {
   "q": "An unsaturation index of 1 means the molecule has:",
   "options": [
    "One aromatic ring",
    "One double bond or one ring",
    "Only single bonds and no ring",
    "One triple bond"
   ],
   "answer": 1,
   "why": "I = 1 means one π bond or one ring (slide 10).",
   "notes": [
    "Benzene alone has I = 4.",
    "Each counts as one.",
    "Only σ bonds and no ring means I = 0, not 1.",
    "A triple bond counts 2."
   ],
   "tags": [
    "unsaturation-index",
    "interpretation"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "index-meaning",
    null,
    "index-meaning",
    "triple-counts-one"
   ],
   "whyNot": [
    "Benzene alone has I = 4.",
    null,
    "Only σ bonds and no ring means I = 0, not 1.",
    "A triple bond counts 2."
   ]
  },
  {
   "q": "Which of these does NOT fit I = 2?",
   "options": [
    "One triple bond",
    "Two double bonds",
    "Three rings",
    "One double bond and one ring"
   ],
   "answer": 2,
   "why": "Each ring or π bond counts 1 and a triple bond counts 2; three rings give I = 3 (slide 10).",
   "notes": [
    "A triple bond has two π bonds, so it counts 2 and fits I = 2.",
    "Each double bond counts 1, so two give I = 2.",
    "That gives I = 3.",
    "A ring and a double bond each count 1, so together I = 2."
   ],
   "tags": [
    "unsaturation-index",
    "interpretation"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "triple-counts-one",
    "index-meaning",
    null,
    "index-meaning"
   ],
   "whyNot": [
    "A triple bond has two π bonds, so it counts 2 and fits I = 2.",
    "Each double bond counts 1, so two give I = 2.",
    null,
    "A ring and a double bond each count 1, so together I = 2."
   ]
  },
  {
   "q": "What is the unsaturation index of C₄H₆?",
   "options": [
    "2",
    "3",
    "4",
    "1"
   ],
   "answer": 0,
   "why": "I = ½[(2 × 4 + 2) − 6] = ½ × 4 = 2 (slide 10).",
   "notes": [
    "½[(8 + 2) − 6] = 2.",
    "With x = 4, 2x + 2 = 10; 10 − 6 = 4, halved = 2.",
    "Forgot to halve: I is half of the bracket.",
    "10 − 6 = 4, halved = 2."
   ],
   "tags": [
    "unsaturation-index"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    null,
    "index-arithmetic",
    "index-arithmetic",
    "index-arithmetic"
   ],
   "whyNot": [
    null,
    "With x = 4, 2x + 2 = 10; 10 − 6 = 4, halved = 2.",
    "Forgot to halve: I is half of the bracket.",
    "10 − 6 = 4, halved = 2."
   ]
  },
  {
   "q": "What is the unsaturation index of chloroethene, C₂H₃Cl?",
   "options": [
    "2",
    "1",
    "0",
    "1.5"
   ],
   "answer": 1,
   "why": "I = ½[(2 × 2 + 2) − 3 − 1] = ½ × 2 = 1, the C=C (slide 10).",
   "notes": [
    "Cl must be subtracted like an H.",
    "½[(4 + 2) − 3 − 1] = 1.",
    "The halogen is subtracted, not added twice.",
    "Cl is subtracted like one H: 6 − 3 − 1 = 2, halved = 1."
   ],
   "tags": [
    "unsaturation-index",
    "halogen"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "halogen-ignored",
    null,
    "index-arithmetic",
    "halogen-ignored"
   ],
   "whyNot": [
    "Cl must be subtracted like an H.",
    null,
    "The halogen is subtracted, not added twice.",
    "Cl is subtracted like one H: 6 − 3 − 1 = 2, halved = 1."
   ]
  },
  {
   "q": "What is the unsaturation index of C₅H₅N?",
   "options": [
    "3",
    "4",
    "5",
    "8"
   ],
   "answer": 1,
   "why": "I = ½[(2 × 5 + 2) − 5 + 1] = ½ × 8 = 4 (slide 10).",
   "notes": [
    "N is added in the bracket: 12 − 5 + 1 = 8, halved = 4.",
    "½[(10 + 2) − 5 + 1] = 4.",
    "Check: 12 − 5 + 1 = 8, halved = 4.",
    "Forgot to halve: I is half of the bracket."
   ],
   "tags": [
    "unsaturation-index",
    "nitrogen"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "nitrogen-sign",
    null,
    "index-arithmetic",
    "index-arithmetic"
   ],
   "whyNot": [
    "N is added in the bracket: 12 − 5 + 1 = 8, halved = 4.",
    null,
    "Check: 12 − 5 + 1 = 8, halved = 4.",
    "Forgot to halve: I is half of the bracket."
   ],
   "followUps": {
    "0": [
     {
      "q": "In the unsaturation index, each nitrogen atom:",
      "options": [
       "Subtracts 1 inside the bracket",
       "Adds 1 inside the bracket",
       "Is ignored",
       "Counts like an oxygen"
      ],
      "answer": 1,
      "why": "In I = ½[(2x + 2) − y − n + t] the nitrogen count t is added (slide 10)."
     }
    ]
   }
  },
  {
   "q": "Which technique is one of the four used for elemental analysis?",
   "options": [
    "Thin-layer chromatography",
    "Polarimetry",
    "Newman projection",
    "ICP-MS"
   ],
   "answer": 3,
   "why": "The four elemental analysis techniques are AA, ICP-MS, ICP-OES and XRF (slide 9).",
   "notes": [
    "Separates compounds; it does not give elemental composition.",
    "Polarimetry measures optical rotation.",
    "A Newman projection is a way of drawing conformations, not an analytical technique.",
    "With AA, ICP-OES and XRF."
   ],
   "tags": [
    "elemental-analysis"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "technique-swap",
    "technique-swap",
    "technique-swap",
    null
   ],
   "whyNot": [
    "Separates compounds; it does not give elemental composition.",
    "Polarimetry measures optical rotation.",
    "A Newman projection is a way of drawing conformations, not an analytical technique.",
    null
   ]
  },
  {
   "q": "In a Newman projection, the rear carbon is drawn as:",
   "options": [
    "A circle",
    "A vertical line",
    "A hashed wedge",
    "A point"
   ],
   "answer": 0,
   "why": "Newman convention: front carbon = point, rear carbon = circle (Tutorial 2 solution slide 17).",
   "notes": [
    "The front carbon is a point.",
    "Vertical and horizontal lines belong to Fischer projections.",
    "Wedges belong to Cram projections, not Newman.",
    "The point is the front carbon."
   ],
   "tags": [
    "newman-projection"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    null,
    "projection-swap",
    "projection-swap",
    "newman-swap"
   ],
   "whyNot": [
    null,
    "Vertical and horizontal lines belong to Fischer projections.",
    "Wedges belong to Cram projections, not Newman.",
    "The point is the front carbon."
   ]
  },
  {
   "q": "In a Cram projection, a hashed wedge means the bond:",
   "options": [
    "Points away from the viewer",
    "Lies in the plane",
    "Is a double bond",
    "Points toward the viewer"
   ],
   "answer": 0,
   "why": "In Cram projections a hashed wedge goes behind the plane, a solid wedge comes toward you (slide 14).",
   "notes": [
    "Behind the plane.",
    "That is a plain line.",
    "Wedges show direction, not bond order.",
    "That is the solid wedge."
   ],
   "tags": [
    "cram-projection"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    null,
    "wedge-swap",
    "wedge-order",
    "wedge-swap"
   ],
   "whyNot": [
    null,
    "That is a plain line.",
    "Wedges show direction, not bond order.",
    "That is the solid wedge."
   ]
  },
  {
   "q": "Conformational isomers interconvert by:",
   "options": [
    "Breaking and remaking bonds",
    "Rotation about double bonds",
    "Moving a hydrogen to another atom",
    "Rotation about single bonds"
   ],
   "answer": 3,
   "why": "Conformers interconvert by rotation about single bonds; double and triple bonds do not rotate (slides 15 and 18).",
   "notes": [
    "That would make constitutional isomers.",
    "Double bonds cannot rotate.",
    "Moving an H between atoms is tautomerism and makes a different compound.",
    "A ring flip only rotates bonds; no bond is broken or formed."
   ],
   "tags": [
    "conformation",
    "rotation"
   ],
   "level": "recall",
   "sec": "s5",
   "miss": [
    "conformer-constitutional",
    "rotate-double",
    "tautomer-conformer",
    null
   ],
   "whyNot": [
    "That would make constitutional isomers.",
    "Double bonds cannot rotate.",
    "Moving an H between atoms is tautomerism and makes a different compound.",
    null
   ]
  },
  {
   "q": "Starting from eclipsed ethane, a 60° rotation gives:",
   "options": [
    "The staggered conformer",
    "A different compound",
    "The anti conformer of a diol",
    "Another eclipsed conformer"
   ],
   "answer": 0,
   "why": "Turning the rear carbon of ethane by 60° moves its H from behind the front H to between them: staggered (slides 19 and 20).",
   "notes": [
    "Rear H sit between front H.",
    "Conformers are the same compound.",
    "Ethane has only H on each carbon.",
    "Eclipsed forms recur every 120°; 60° gives staggered."
   ],
   "tags": [
    "ethane",
    "eclipsed-staggered"
   ],
   "level": "understanding",
   "sec": "s5",
   "miss": [
    null,
    "conformer-constitutional",
    "anti-ethane",
    "rotation-angle"
   ],
   "whyNot": [
    null,
    "Conformers are the same compound.",
    "Ethane has only H on each carbon.",
    "Eclipsed forms recur every 120°; 60° gives staggered."
   ]
  },
  {
   "q": "On the dihedral-angle energy diagram, the most stable conformer is:",
   "options": [
    "Anti, at 180°",
    "Eclipsed, at 0°",
    "Gauche, at 60°",
    "Partially eclipsed, at 120°"
   ],
   "answer": 0,
   "why": "The anti conformer at 180° sits at the energy minimum of the dihedral diagram (slides 21 and 22).",
   "notes": [
    "Lowest energy.",
    "Eclipsed at 0° is the energy maximum: the groups are closest.",
    "Higher than anti, except with an H bond.",
    "A maximum on the curve."
   ],
   "tags": [
    "anti-conformer",
    "stability"
   ],
   "level": "recall",
   "sec": "s5",
   "miss": [
    null,
    "eclipsed-stable",
    "gauche-always",
    "eclipsed-stable"
   ],
   "whyNot": [
    null,
    "Eclipsed at 0° is the energy maximum: the groups are closest.",
    "Higher than anti, except with an H bond.",
    "A maximum on the curve."
   ]
  },
  {
   "q": "Why is the anti conformer the most stable?",
   "options": [
    "It has a hydrogen bond between the groups",
    "It has the shortest C–C bond",
    "Its π bond is fully overlapped",
    "Least steric hindrance"
   ],
   "answer": 3,
   "why": "In the anti conformer the large groups are farthest apart, so steric hindrance and energy are lowest (slide 22).",
   "notes": [
    "That explains the diol's gauche preference.",
    "Bond length does not change with rotation.",
    "There is no π bond in the rotating C–C.",
    "Slide 22."
   ],
   "tags": [
    "anti-conformer",
    "steric-hindrance"
   ],
   "level": "understanding",
   "sec": "s5",
   "miss": [
    "hbond-anti",
    "bond-length",
    "pi-in-alkane",
    null
   ],
   "whyNot": [
    "That explains the diol's gauche preference.",
    "Bond length does not change with rotation.",
    "There is no π bond in the rotating C–C.",
    null
   ]
  },
  {
   "q": "In ethane-1,2-diol the gauche conformer is more stable than anti because:",
   "options": [
    "The OH groups repel less when close",
    "Gauche always has the lowest energy",
    "The C–C bond becomes a double bond",
    "An intramolecular hydrogen bond"
   ],
   "answer": 3,
   "why": "In the gauche form the two OH are close enough to form an intramolecular H bond, lowering its energy below anti (slide 23).",
   "notes": [
    "Close groups usually repel more.",
    "Usually anti is lowest.",
    "No bond order changes.",
    "Only possible when they are close."
   ],
   "tags": [
    "ethane-1,2-diol",
    "gauche"
   ],
   "level": "understanding",
   "sec": "s5",
   "miss": [
    "steric-reversed",
    "gauche-always",
    "pi-in-alkane",
    null
   ],
   "whyNot": [
    "Close groups usually repel more.",
    "Usually anti is lowest.",
    "No bond order changes.",
    null
   ]
  },
  {
   "q": "The most stable conformation of cyclohexane is:",
   "options": [
    "The chair",
    "The planar ring",
    "The half-chair",
    "The boat"
   ],
   "answer": 0,
   "why": "The chair has the lowest energy and the least steric hindrance of the cyclohexane conformers (slides 27 and 28).",
   "notes": [
    "Lowest energy and steric hindrance.",
    "A flat ring would strain the angles.",
    "The highest point between chair and twist-boat.",
    "The boat has more steric hindrance and higher energy than the chair."
   ],
   "tags": [
    "cyclohexane",
    "chair"
   ],
   "level": "recall",
   "sec": "s5",
   "miss": [
    null,
    "planar-ring",
    "boat-stable",
    "boat-stable"
   ],
   "whyNot": [
    null,
    "A flat ring would strain the angles.",
    "The highest point between chair and twist-boat.",
    "The boat has more steric hindrance and higher energy than the chair."
   ]
  },
  {
   "q": "After a complete chair-to-chair ring flip, an axial hydrogen becomes:",
   "options": [
    "Bonded to another carbon",
    "Equatorial",
    "Eclipsed",
    "Still axial"
   ],
   "answer": 1,
   "why": "A full chair-to-chair flip turns axial positions into equatorial and equatorial into axial (slide 26).",
   "notes": [
    "A ring flip only rotates bonds; no bond is broken or formed.",
    "Axial and equatorial swap.",
    "Eclipsed describes Newman views, not chair positions.",
    "In a full ring flip axial and equatorial positions swap."
   ],
   "tags": [
    "ring-flip",
    "axial-equatorial"
   ],
   "level": "recall",
   "sec": "s5",
   "miss": [
    "conformer-constitutional",
    null,
    "term-swap",
    "ring-flip-none"
   ],
   "whyNot": [
    "A ring flip only rotates bonds; no bond is broken or formed.",
    null,
    "Eclipsed describes Newman views, not chair positions.",
    "In a full ring flip axial and equatorial positions swap."
   ]
  },
  {
   "q": "In a Fischer projection, the group placed at the top is:",
   "options": [
    "The last chiral carbon of the chain",
    "The hydrogen",
    "The largest substituent",
    "The most oxidized group, as C1"
   ],
   "answer": 3,
   "why": "The most oxidized group (CHO, COOH) is C1 and goes at the top of the vertical chain (slide 32).",
   "notes": [
    "That sits near the bottom.",
    "H atoms sit on the horizontals.",
    "The top position goes to the most oxidized carbon, not the biggest group.",
    "CHO for an aldose, COOH for an amino acid."
   ],
   "tags": [
    "fischer-projection"
   ],
   "level": "recall",
   "sec": "s6",
   "miss": [
    "fischer-top",
    "fischer-top",
    "fischer-top",
    null
   ],
   "whyNot": [
    "That sits near the bottom.",
    "H atoms sit on the horizontals.",
    "The top position goes to the most oxidized carbon, not the biggest group.",
    null
   ]
  },
  {
   "q": "An aldohexose is D when, in its Fischer projection:",
   "options": [
    "The OH on C5 is on the left",
    "The OH on C2 is on the right",
    "It rotates light clockwise",
    "The OH on C5 is on the right"
   ],
   "answer": 3,
   "why": "For an aldohexose the reference is C5, the last chiral carbon: OH on the right = D (slide 33).",
   "notes": [
    "OH on the left of the reference carbon means L, not D.",
    "C2 is not the reference carbon.",
    "D/L is not the sign of rotation.",
    "C5 is the last chiral carbon."
   ],
   "tags": [
    "D-L",
    "sugars"
   ],
   "level": "recall",
   "sec": "s6",
   "miss": [
    "d-l-swap",
    "reference-carbon",
    "d-equals-plus",
    null
   ],
   "whyNot": [
    "OH on the left of the reference carbon means L, not D.",
    "C2 is not the reference carbon.",
    "D/L is not the sign of rotation.",
    null
   ],
   "followUps": {
    "1": [
     {
      "q": "For D/L of glucose, an aldohexose, you look at the OH on:",
      "options": [
       "C5",
       "C6",
       "C1",
       "C2"
      ],
      "answer": 0,
      "why": "The reference is the last chiral carbon, C5; C6 is CH₂OH and not chiral (slide 33)."
     }
    ]
   }
  },
  {
   "q": "For an aldopentose, the reference carbon for D/L is:",
   "options": [
    "C1",
    "C4",
    "C5",
    "C2"
   ],
   "answer": 1,
   "why": "An aldopentose has five carbons; its last chiral carbon, the D/L reference, is C4 (slide 33).",
   "notes": [
    "C1 is the aldehyde carbon, not chiral and not the reference.",
    "The last chiral carbon of a five-carbon aldose.",
    "C5 is the CH₂OH, not chiral.",
    "C2 is the first chiral carbon."
   ],
   "tags": [
    "D-L",
    "aldopentose"
   ],
   "level": "application",
   "sec": "s6",
   "miss": [
    "reference-carbon",
    null,
    "reference-carbon",
    "reference-carbon"
   ],
   "whyNot": [
    "C1 is the aldehyde carbon, not chiral and not the reference.",
    null,
    "C5 is the CH₂OH, not chiral.",
    "C2 is the first chiral carbon."
   ]
  },
  {
   "q": "An amino acid is L when, in its Fischer projection:",
   "options": [
    "NH₂ on C2 is on the left",
    "The COOH is at the bottom",
    "OH on the last carbon is on the left",
    "NH₂ on C2 is on the right"
   ],
   "answer": 0,
   "why": "For amino acids look at C2, just under COOH: NH₂ on the left = L (slide 34).",
   "notes": [
    "C1 is the COOH at the top.",
    "COOH goes at the top.",
    "That is the sugar rule.",
    "NH₂ on the right of C2 means D, not L."
   ],
   "tags": [
    "D-L",
    "amino-acids"
   ],
   "level": "recall",
   "sec": "s6",
   "miss": [
    null,
    "fischer-top",
    "sugar-aa-swap",
    "d-l-swap"
   ],
   "whyNot": [
    null,
    "COOH goes at the top.",
    "That is the sugar rule.",
    "NH₂ on the right of C2 means D, not L."
   ]
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Isomers?",
   "back": "Same molecular formula, different structure (and properties)."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Chain, position, function isomers?",
   "back": "Different skeleton; same skeleton and group but moved; different functional group."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Unsaturation index formula?",
   "back": "I = ½[(2x + 2) − y − n + t] for CxHyOzNtXn."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "What does I = 2 allow?",
   "back": "Two double bonds, one triple bond, one double bond + one ring, or two rings."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Four elemental analysis techniques?",
   "back": "AA, ICP-MS, ICP-OES, XRF."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Four projections?",
   "back": "Perspective, Cram, Newman, Fischer."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Conformers?",
   "back": "Shapes from rotation about single bonds at energy minima (rotamers)."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Most stable open-chain conformer and why?",
   "back": "Anti (180°): lowest steric hindrance."
  },
  {
   "id": "x8",
   "type": "text",
   "front": "Ethane-1,2-diol exception?",
   "back": "Gauche is more stable than anti because of an intramolecular H bond."
  },
  {
   "id": "x9",
   "type": "text",
   "front": "Most stable cyclohexane conformer?",
   "back": "Chair; a ring flip swaps axial and equatorial."
  },
  {
   "id": "x10",
   "type": "text",
   "front": "Fischer projection rules?",
   "back": "Chain vertical, most oxidized group at top; horizontals toward viewer, verticals away."
  },
  {
   "id": "x11",
   "type": "text",
   "front": "D or L?",
   "back": "Sugar: OH on last chiral carbon right = D. Amino acid: NH₂ on C2 right = D, left = L."
  }
 ],
 "deeper": [
  {
   "title": "Why the halogen is subtracted and the nitrogen added",
   "html": "<p>Start from an alkane: x carbons hold at most 2x + 2 hydrogens. A halogen makes one bond, exactly like H, so it occupies one of those positions and is counted as if it were H. Nitrogen makes three bonds: inserted into a chain it brings one extra position for H, so a saturated compound with one N has one more H than the alkane and t is added back. Oxygen makes two bonds; inserted into a chain it leaves the H count unchanged, so it disappears from the formula. Every missing pair of hydrogens is one ring or one π bond.</p><p class='src'>Source: reasoning behind the lecture's formula, slide 10.</p>"
  },
  {
   "title": "Why drugs care about conformations",
   "html": "<p>A receptor binding site is a rigid 3D pocket. A flexible drug spends most of its time in its lowest-energy conformers, but it binds in whichever conformation fits the pocket. If that shape is high in energy, binding is weaker. Medicinal chemists sometimes lock a molecule into the active shape with a ring or a double bond, which removes rotation about that bond.</p><p class='src'>Source: the lecture's note on drug-target binding, slide 15.</p>"
  }
 ],
 "resources": [
  {
   "note": "On this site",
   "title": "Tutorial 1: hybridization, functional groups, names and isomers",
   "url": "#/lecture/chem1-org-tutorial-1",
   "kind": "Tutorial",
   "why": "Exercise 4: formula from percent composition and the isomers of C₃H₆O.",
   "img": "icons/icon-512.png"
  },
  {
   "note": "On this site",
   "title": "Tutorial 2: stereochemistry",
   "url": "#/lecture/chem1-org-tutorial-2",
   "kind": "Tutorial",
   "why": "Exercise 6: Newman and Fischer projections, D/L.",
   "img": "icons/icon-512.png"
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Lectures 3+4 - Organic Chemistry (2025-2026) (Organic Chemistry, Prof. Tarik Ouchbani), lecture 3 part",
   "url": "https://drive.google.com/file/d/1ZiXrycsmTPx6-WvbwQMi00Vr2eDFN5g3/view?usp=drivesdk"
  }
 ],
 "verified": "5 Dec 2026"
};
SINA.lectures["chem1-org-stereochemistry"] = {
 "id": "chem1-org-stereochemistry",
 "subject": "chem1",
 "group": "Organic chemistry",
 "title": "Stereochemistry: E/Z, chirality and R/S",
 "sourceFile": "Lectures 3+4 - Organic Chemistry (2025-2026) (Organic Chemistry, Prof. Tarik Ouchbani), lecture 4 part",
 "sourceUrl": "https://drive.google.com/file/d/1ZiXrycsmTPx6-WvbwQMi00Vr2eDFN5g3/view?usp=drivesdk",
 "buildNote": "<strong>Built from the second half of the lecture 3+4 slides</strong> (slides 35 to 80); the first half is <a href='#/lecture/chem1-org-isomerism'>Isomerism, projections and conformations</a>. The worked E/Z, R/S, erythro/threo and chirality-axis drawings are pictures in the PDF: see the PDF; this page explains the rules they apply. Practise in <a href='#/lecture/chem1-org-tutorial-2'>Tutorial 2: stereochemistry</a>. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s1",
   "title": "Why stereoisomers matter",
   "html": "<p><strong>Stereoisomers</strong> share the molecular formula and the connectivity but differ in the arrangement of atoms in space. That is enough to change boiling and melting points, reactivity and spectra. The lecture's example: (Z)-1,2-dichloroethene boils at 60 °C and (E)-1,2-dichloroethene at 48 °C, so the two can be separated.</p>"
  },
  {
   "id": "s2",
   "title": "E/Z for double bonds",
   "html": "<p>A double bond cannot rotate, so groups fixed on the same or on opposite sides give different molecules. The minimum requirement for this <strong>geometric isomerism</strong> is that <em>each</em> carbon of the double bond carries two different groups. Propene (CH<sub>2</sub>=CH–CH<sub>3</sub>) has none, because C1 carries two H.</p><p>The <strong>Cahn-Ingold-Prelog (CIP) rules</strong> rank the two groups on each carbon:</p><ol><li>Rank by the atomic number of the atom directly attached to the double-bond carbon: <strong>I &gt; Br &gt; Cl &gt; S &gt; F &gt; O &gt; N &gt; C &gt; H &gt; lone pair</strong>.</li><li>If the attached atoms tie, compare the sets of atoms attached to them, highest first. Ethyl (C attached to C, H, H) beats methyl (C attached to H, H, H).</li><li>Multiple bonds count as duplicated single bonds: C=O is read as C attached to (O, O); C≡N as C attached to (N, N, N).</li></ol><p>Then: both rank-1 groups on the same side = <strong>Z</strong> (German <em>zusammen</em>, together); on opposite sides = <strong>E</strong> (<em>entgegen</em>, opposite). Maleic acid, HOOC–CH=CH–COOH with both COOH on one side, is Z; fumaric acid is E (Tutorial 2). The same rules apply to C=N, where the nitrogen lone pair ranks lowest.</p>"
  },
  {
   "id": "s3",
   "title": "cis/trans in rings",
   "html": "<p>A ring cannot rotate either. For cis-trans isomerism to exist in a ring, two (and only two) ring carbons must each carry non-identical substituents, one above and one below the ring. In <strong>cis</strong>-1,2-dichlorocyclopentane both Cl are on the same face (both wedges); in <strong>trans</strong> they are on opposite faces (one wedge, one dash). Same connectivity, different arrangement. With more substituted rings the lecture switches to R/S at each centre.</p>"
  },
  {
   "id": "s4",
   "title": "Chirality and optical activity",
   "html": "<p>An object is <strong>chiral</strong> when it is not superimposable on its mirror image. A mirror plane or a centre of symmetry makes a molecule achiral; a rotation axis alone does not, so chiral molecules can still have one (the slide's wording, \"devoid of symmetry elements\", means these two). The usual cause is a <strong>chiral carbon</strong> (also stereogenic or asymmetric carbon, written C*): a tetrahedral carbon bearing four different groups. Those four groups can be arranged in exactly two ways, giving two configurations.</p><p>The two non-superimposable mirror images are <strong>enantiomers</strong>. They have the same physical properties except one: they rotate <strong>plane-polarized light</strong> by equal angles in opposite directions (<strong>optical activity</strong>, measured with a polarimeter). Clockwise rotation is <strong>dextrorotatory</strong>, (+); counterclockwise is <strong>levorotatory</strong>, (−).</p><p>The lecture's examples: the two carvone enantiomers smell different (spearmint and caraway) and rotate light by +10° and −10°. The slide assigns +10° to (R)-carvone; published values give (R)-carvone as the levorotatory, spearmint one. Either way the lesson holds: the sign of rotation is measured, not deduced from R or S. Ibuprofen is sold as a mixture though only one enantiomer is the active anti-inflammatory. Most biological molecules are chiral, which is why enantiomers of a drug can act differently.</p><p>Atoms other than carbon can be chiral centres too: ammonium nitrogen, silicon, phosphorus (phosphines), and sulfur in sulfoxides.</p>"
  },
  {
   "id": "s5",
   "title": "Assigning R and S",
   "html": "<ol><li>Rank the four groups on the chiral carbon by CIP (as for E/Z): highest atomic number = 1, lowest = 4.</li><li>Orient the molecule so group 4 points away from you (on the hashed wedge).</li><li>Follow 1 → 2 → 3. Clockwise = <strong>R</strong> (<em>rectus</em>, right); counterclockwise = <strong>S</strong> (<em>sinister</em>, left).</li></ol><p>If group 4 is not pointing away, either <strong>rotate</strong> the drawing about a bond in the plane until it is, or read the direction as drawn and take the <strong>opposite</strong> (the permutation method). The slides use permutation for Fischer projections: there the horizontal bonds point toward you, so when the H is on a horizontal line, read 1 → 2 → 3 and reverse the answer.</p><p>Worked ranking from Tutorial 2: a carbon carrying OH, CH<sub>2</sub>Cl, CH<sub>3</sub> and H. O (Z = 8) is 1. CH<sub>2</sub>Cl and CH<sub>3</sub> tie at C, so look one atom further: (Cl, H, H) beats (H, H, H), so CH<sub>2</sub>Cl is 2, CH<sub>3</sub> is 3, H is 4.</p>"
  },
  {
   "id": "s6",
   "title": "Several chiral centres, meso forms",
   "html": "<p>With n chiral centres there are at most <strong>2<sup>n</sup></strong> stereoisomers. Two centres give four: 2R,3R; 2S,3S; 2R,3S; 2S,3R.</p><table><thead><tr><th scope='col'>Relationship</th><th scope='col'>Definition</th><th scope='col'>With two centres</th></tr></thead><tbody><tr><th scope='row'><strong>Enantiomers</strong></th><td>non-superimposable mirror images: every centre inverted</td><td>RR/SS and RS/SR: 2 pairs</td></tr><tr><th scope='row'><strong>Diastereoisomers</strong></th><td>stereoisomers that are not mirror images and not superimposable: some centres inverted, not all</td><td>RR/RS, RR/SR, SS/RS, SS/SR: 4 pairs</td></tr></tbody></table><p>A <strong>meso</strong> compound has two or more stereocentres, R and S, arranged so that the molecule has an internal plane of symmetry. It is superimposable on its mirror image, so it is achiral and optically inactive, and the count drops below 2<sup>n</sup>.</p><p><strong>Erythro</strong> and <strong>threo</strong> name diastereoisomers with two adjacent centres: in the Fischer projection, erythro has the similar groups on the same side, threo on opposite sides (standard definition; the slides show it only as drawings).</p>"
  },
  {
   "id": "s7",
   "title": "Chirality without a chiral centre",
   "html": "<p>A molecule can be chiral because of a <strong>chiral axis</strong> instead of a chiral centre. In an <strong>allene</strong> (C=C=C) the two groups on one end carbon lie in a plane perpendicular to the plane of the groups on the other end. If each end carries two different groups, the molecule has no plane of symmetry, its mirror images are not superimposable and it is optically active. In a <strong>spirane</strong> the double bonds are replaced by two rings sharing one carbon; the rings are not coplanar, so the same argument applies.</p><p>To assign <strong>aR</strong> or <strong>aS</strong>: view the molecule along the axis as a Newman projection; rank the two groups on the front carbon (1, 2) and the two on the rear carbon (1′, 2′) separately by CIP; follow 1 → 2 → 1′. Clockwise = aR, counterclockwise = aS. Tutorial 2: the spirane (HO &gt; CH<sub>3</sub>; Br &gt; H) is aR, the allene aS.</p>"
  }
 ],
 "exam": [
  "Stereoisomers: same connectivity, different arrangement in space, different properties ((Z)- and (E)-1,2-dichloroethene boil at 60 and 48 °C).",
  "E/Z needs two different groups on each carbon of the double bond.",
  "CIP: I > Br > Cl > S > F > O > N > C > H > lone pair; ties → next atoms; multiple bonds duplicated.",
  "Z = rank-1 groups together; E = opposite. Maleic acid Z, fumaric E.",
  "Rings: cis = same face, trans = opposite faces.",
  "Chiral = non-superimposable mirror image; C* = four different groups.",
  "Enantiomers: same properties except equal and opposite rotation of polarized light; (+) clockwise, (−) counterclockwise.",
  "R/S: group 4 away, 1 → 2 → 3 clockwise = R. Group 4 toward you or on a Fischer horizontal: reverse.",
  "2ⁿ stereoisomers; 2 centres → 2 enantiomer pairs, 4 diastereoisomer pairs.",
  "Meso: stereocentres + internal plane of symmetry → optically inactive.",
  "Allenes and spiranes: chiral axis, aR/aS by 1 → 2 → 1′."
 ],
 "mcqs": [
  {
   "q": "(Z)- and (E)-1,2-dichloroethene can be separated because they:",
   "options": [
    "Have different molecular formulas",
    "Have different connectivity",
    "Rotate polarized light in opposite directions",
    "Have different boiling points, 60 and 48 °C"
   ],
   "answer": 3,
   "why": "The two isomers boil at 60 and 48 °C; different physical properties let them be separated (slide 37).",
   "notes": [
    "They are isomers: same formula.",
    "Stereoisomers share connectivity.",
    "They are not chiral.",
    "Different physical properties."
   ],
   "tags": [
    "stereoisomers",
    "properties"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "isomer-inverted",
    "stereo-constitutional",
    "geometric-optical",
    null
   ],
   "whyNot": [
    "They are isomers: same formula.",
    "Stereoisomers share connectivity.",
    "They are not chiral.",
    null
   ]
  },
  {
   "q": "The minimum requirement for E/Z isomerism of an alkene is that:",
   "options": [
    "The double bond is inside a ring",
    "Each carbon of the double bond carries two different groups",
    "The molecule also contains at least one chiral carbon centre",
    "At least one carbon carries two different groups"
   ],
   "answer": 1,
   "why": "Each double-bond carbon needs two different groups, otherwise swapping sides gives the same molecule (slide 38).",
   "notes": [
    "Open-chain alkenes show E/Z too.",
    "Slide 38.",
    "That is optical isomerism.",
    "Both double-bond carbons need two different groups, not just one."
   ],
   "tags": [
    "E-Z",
    "requirement"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "ring-required",
    null,
    "geometric-optical",
    "one-carbon-enough"
   ],
   "whyNot": [
    "Open-chain alkenes show E/Z too.",
    null,
    "That is optical isomerism.",
    "Both double-bond carbons need two different groups, not just one."
   ]
  },
  {
   "q": "Which alkene has no E/Z isomers?",
   "options": [
    "But-2-ene, CH₃–CH=CH–CH₃",
    "Propene, CH₂=CH–CH₃",
    "1,2-dichloroethene, ClCH=CHCl",
    "Pent-2-ene, CH₃–CH=CH–CH₂CH₃"
   ],
   "answer": 1,
   "why": "C1 of propene carries two H, so the two 'sides' are identical and no E/Z exists (slide 38).",
   "notes": [
    "Each carbon has CH₃ and H.",
    "C1 carries two identical H, so it is not chiral.",
    "Each carbon has Cl and H.",
    "Each carbon has two different groups."
   ],
   "tags": [
    "E-Z",
    "requirement"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "one-carbon-enough",
    null,
    "one-carbon-enough",
    "one-carbon-enough"
   ],
   "whyNot": [
    "Each carbon has CH₃ and H.",
    null,
    "Each carbon has Cl and H.",
    "Each carbon has two different groups."
   ],
   "followUps": {
    "0": [
     {
      "q": "In but-2-ene, CH₃–CH=CH–CH₃, what does each double-bond carbon carry?",
      "options": [
       "Two CH₃, so no E/Z",
       "CH₃ and CH₃, so no E/Z",
       "Two H, so no E/Z",
       "CH₃ and H, so E/Z exists"
      ],
      "answer": 3,
      "why": "Each carbon carries two different groups, CH₃ and H, so (Z)- and (E)-but-2-ene both exist (slide 38)."
     }
    ]
   }
  },
  {
   "q": "CIP priority is first decided by:",
   "options": [
    "Electronegativity",
    "The total atomic mass of the whole group",
    "The first atom's atomic number",
    "The size of the whole group"
   ],
   "answer": 2,
   "why": "CIP ranks first by the atomic number of the atom directly attached; higher Z, higher priority (slide 39).",
   "notes": [
    "Close for many atoms, but CIP uses atomic number: Cl > F.",
    "Atomic number, not mass of the group.",
    "Higher Z = higher priority.",
    "Only if the first atoms tie do you look further."
   ],
   "tags": [
    "CIP",
    "priority"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "electronegativity-cip",
    "mass-not-z",
    null,
    "group-size"
   ],
   "whyNot": [
    "Close for many atoms, but CIP uses atomic number: Cl > F.",
    "Atomic number, not mass of the group.",
    null,
    "Only if the first atoms tie do you look further."
   ],
   "followUps": {
    "0": [
     {
      "q": "By CIP, which ranks higher: Cl or F?",
      "options": [
       "Cl",
       "Depends on the solvent",
       "F",
       "They tie"
      ],
      "answer": 0,
      "why": "Cl (Z = 17) beats F (Z = 9): CIP uses atomic number, not electronegativity (slide 39)."
     }
    ]
   }
  },
  {
   "q": "Which atom has the highest CIP priority?",
   "options": [
    "N",
    "O",
    "F",
    "S"
   ],
   "answer": 3,
   "why": "By atomic number S (16) > F (9) > O (8) > N (7) (slide 39).",
   "notes": [
    "N has atomic number 7, below S (16).",
    "O has atomic number 8, below S (16).",
    "F has atomic number 9, below S (16); CIP uses Z, not electronegativity.",
    "Z = 16."
   ],
   "tags": [
    "CIP",
    "priority"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "electronegativity-cip",
    "electronegativity-cip",
    "electronegativity-cip",
    null
   ],
   "whyNot": [
    "N has atomic number 7, below S (16).",
    "O has atomic number 8, below S (16).",
    "F has atomic number 9, below S (16); CIP uses Z, not electronegativity.",
    null
   ]
  },
  {
   "q": "In CIP ranking, the lowest priority goes to:",
   "options": [
    "Carbon atom",
    "Iodine atom",
    "Hydrogen atom",
    "A lone pair"
   ],
   "answer": 3,
   "why": "In the CIP list a lone pair ranks below H, the lowest of all (slide 39).",
   "notes": [
    "C (Z = 6) ranks above H and the lone pair.",
    "I is the highest of the common atoms.",
    "H ranks just above a lone pair.",
    "Below H."
   ],
   "tags": [
    "CIP",
    "lone-pair"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "h-lowest",
    "order-inverted",
    "h-lowest",
    null
   ],
   "whyNot": [
    "C (Z = 6) ranks above H and the lone pair.",
    "I is the highest of the common atoms.",
    "H ranks just above a lone pair.",
    null
   ]
  },
  {
   "q": "Z means the two rank-1 groups are:",
   "options": [
    "Both hydrogens",
    "On the same carbon",
    "On the same side",
    "On opposite sides"
   ],
   "answer": 2,
   "why": "Z (zusammen, together): the two rank-1 groups are on the same side of the double bond (slide 39).",
   "notes": [
    "H usually ranks 2 on its carbon; Z is about the rank-1 groups.",
    "Each carbon has its own rank-1 group.",
    "Zusammen: together.",
    "Rank-1 groups on opposite sides is E (entgegen), not Z."
   ],
   "tags": [
    "Z-definition"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "cis-means-h",
    "same-carbon",
    null,
    "e-z-swap"
   ],
   "whyNot": [
    "H usually ranks 2 on its carbon; Z is about the rank-1 groups.",
    "Each carbon has its own rank-1 group.",
    null,
    "Rank-1 groups on opposite sides is E (entgegen), not Z."
   ]
  },
  {
   "q": "Maleic acid, HOOC–CH=CH–COOH with both COOH on the same side, is:",
   "options": [
    "Z",
    "E",
    "R",
    "Meso"
   ],
   "answer": 0,
   "why": "Each carbon's rank-1 group is COOH; both on the same side means Z (slide 39; Tutorial 2 solution slide 15).",
   "notes": [
    "Rank-1 groups (COOH) together.",
    "That is fumaric acid.",
    "R/S is for chiral centres.",
    "Meso needs stereocentres."
   ],
   "tags": [
    "maleic-fumaric"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "e-z-swap",
    "geometric-optical",
    "geometric-optical"
   ],
   "whyNot": [
    null,
    "That is fumaric acid.",
    "R/S is for chiral centres.",
    "Meso needs stereocentres."
   ]
  },
  {
   "q": "Why does –CH₂CH₃ outrank –CH₃ in CIP ranking?",
   "options": [
    "At the next atoms, C,H,H beats H,H,H",
    "Ethyl is longer",
    "Ethyl is more electronegative than methyl overall",
    "Ethyl is heavier"
   ],
   "answer": 0,
   "why": "Tie at the first C: compare the next atoms; ethyl's (C, H, H) beats methyl's (H, H, H) (slide 42, rule 4).",
   "notes": [
    "The tie at the first carbon is broken one step out.",
    "Length alone is not the rule.",
    "CIP uses atomic numbers, compared atom by atom, not electronegativity.",
    "CIP compares atomic numbers atom by atom, not group mass."
   ],
   "tags": [
    "CIP",
    "ties"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    "group-size",
    "electronegativity-cip",
    "mass-not-z"
   ],
   "whyNot": [
    null,
    "Length alone is not the rule.",
    "CIP uses atomic numbers, compared atom by atom, not electronegativity.",
    "CIP compares atomic numbers atom by atom, not group mass."
   ]
  },
  {
   "q": "One alkene carbon carries Cl and CHO; the other carries C₂H₅ and CH₃. Cl and C₂H₅ are on opposite sides. The configuration is:",
   "options": [
    "E",
    "None, no E/Z possible",
    "Z",
    "Z, because CHO outranks Cl"
   ],
   "answer": 0,
   "why": "Cl (Z = 17) beats the C of CHO, and C₂H₅ beats CH₃; rank-1 groups opposite = E (slide 39; Tutorial 2 solution slide 14).",
   "notes": [
    "Cl > CHO and C₂H₅ > CH₃; rank-1 groups are opposite.",
    "Each carbon has two different groups.",
    "The rank-1 groups are on opposite sides.",
    "Cl (Z = 17) beats C."
   ],
   "tags": [
    "E-Z",
    "assignment"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    null,
    "one-carbon-enough",
    "e-z-swap",
    "group-size"
   ],
   "whyNot": [
    null,
    "Each carbon has two different groups.",
    "The rank-1 groups are on opposite sides.",
    "Cl (Z = 17) beats C."
   ]
  },
  {
   "q": "For CIP ranking, the carbon of C=O is treated as a carbon attached to:",
   "options": [
    "One oxygen and one hydrogen always",
    "One oxygen",
    "Nothing extra; double bonds are ignored",
    "Two oxygens"
   ],
   "answer": 3,
   "why": "A multiple bond counts as duplicated atoms: C=O is read as C attached to O, O (slide 42, rule 5).",
   "notes": [
    "The duplicate is O, not H.",
    "The double bond counts twice.",
    "Multiple bonds are counted.",
    "The double bond is duplicated."
   ],
   "tags": [
    "CIP",
    "multiple-bonds"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "multiple-bond-once",
    "multiple-bond-once",
    "multiple-bond-once",
    null
   ],
   "whyNot": [
    "The duplicate is O, not H.",
    "The double bond counts twice.",
    "Multiple bonds are counted.",
    null
   ]
  },
  {
   "q": "cis-trans isomerism in a ring requires:",
   "options": [
    "Two ring carbons with non-identical substituents",
    "A chiral axis",
    "A double bond inside the ring to block rotation",
    "Only one carbon bearing two different substituents"
   ],
   "answer": 0,
   "why": "Two ring carbons must each carry non-identical substituents, one above and one below the ring (slide 45).",
   "notes": [
    "Slide 45.",
    "That is allenes and spiranes.",
    "The ring itself blocks rotation.",
    "Two ring carbons must each carry non-identical substituents."
   ],
   "tags": [
    "cis-trans",
    "rings"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "axis-ring",
    "ring-required",
    "one-carbon-enough"
   ],
   "whyNot": [
    null,
    "That is allenes and spiranes.",
    "The ring itself blocks rotation.",
    "Two ring carbons must each carry non-identical substituents."
   ]
  },
  {
   "q": "In trans-1,2-dichlorocyclopentane the two chlorines are:",
   "options": [
    "On the same carbon",
    "On opposite faces of the ring",
    "On the same face",
    "In the plane of the ring"
   ],
   "answer": 1,
   "why": "trans: the two Cl are on opposite faces of the ring, one wedge and one dash (slide 47).",
   "notes": [
    "1,2 means adjacent carbons.",
    "One wedge, one dash.",
    "Both Cl on the same face is the cis isomer.",
    "Substituents point above or below."
   ],
   "tags": [
    "cis-trans",
    "rings"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "locant-misread",
    null,
    "cis-trans-swap",
    "planar-ring"
   ],
   "whyNot": [
    "1,2 means adjacent carbons.",
    null,
    "Both Cl on the same face is the cis isomer.",
    "Substituents point above or below."
   ]
  },
  {
   "q": "A molecule is chiral when:",
   "options": [
    "It has an internal plane of symmetry through its centre",
    "It is not superimposable on its mirror image",
    "It contains a double bond",
    "It contains any carbon atom"
   ],
   "answer": 1,
   "why": "Chiral = not superimposable on its mirror image; a mirror plane or a centre of symmetry rules chirality out, a rotation axis does not (slide 49).",
   "notes": [
    "A symmetry plane makes it achiral.",
    "Slide 49.",
    "That relates to E/Z.",
    "Most carbons are not chiral centres."
   ],
   "tags": [
    "chirality"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "symmetry-chiral",
    null,
    "geometric-optical",
    "any-carbon-chiral"
   ],
   "whyNot": [
    "A symmetry plane makes it achiral.",
    null,
    "That relates to E/Z.",
    "Most carbons are not chiral centres."
   ]
  },
  {
   "q": "A chiral carbon is:",
   "options": [
    "A carbon in a double bond",
    "Any sp² carbon",
    "An sp³ carbon with four different groups",
    "A carbon with two identical groups"
   ],
   "answer": 2,
   "why": "A chiral carbon is a tetrahedral (sp³) carbon carrying four different groups (slide 55).",
   "notes": [
    "A double-bond carbon is sp², not tetrahedral, so it cannot be a chiral centre.",
    "It needs four groups, so sp³.",
    "C*, stereogenic, asymmetric.",
    "Two identical groups remove chirality."
   ],
   "tags": [
    "chiral-carbon"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "sp2-chiral",
    "sp2-chiral",
    null,
    "two-same-chiral"
   ],
   "whyNot": [
    "A double-bond carbon is sp², not tetrahedral, so it cannot be a chiral centre.",
    "It needs four groups, so sp³.",
    null,
    "Two identical groups remove chirality."
   ]
  },
  {
   "q": "Which molecule contains a chiral carbon?",
   "options": [
    "Propan-2-ol, CH₃CH(OH)CH₃",
    "Butan-2-ol, CH₃CH(OH)CH₂CH₃",
    "Ethanol, CH₃CH₂OH",
    "2-methylpropan-2-ol, (CH₃)₃COH"
   ],
   "answer": 1,
   "why": "Butan-2-ol's C2 carries H, OH, CH₃ and C₂H₅: four different groups (slide 55).",
   "notes": [
    "C2 carries two identical CH₃ groups, so it is not chiral.",
    "C2 carries H, OH, CH₃ and C₂H₅.",
    "C1 carries two identical H, so it is not chiral.",
    "Three identical CH₃."
   ],
   "tags": [
    "chiral-carbon"
   ],
   "level": "application",
   "sec": "s4",
   "miss": [
    "two-same-chiral",
    null,
    "two-same-chiral",
    "two-same-chiral"
   ],
   "whyNot": [
    "C2 carries two identical CH₃ groups, so it is not chiral.",
    null,
    "C1 carries two identical H, so it is not chiral.",
    "Three identical CH₃."
   ]
  },
  {
   "q": "A pair of enantiomers differ in:",
   "options": [
    "Their molecular formula",
    "Their boiling and melting points",
    "Their connectivity",
    "Direction of optical rotation"
   ],
   "answer": 3,
   "why": "Enantiomers share physical properties but rotate plane-polarized light in opposite directions (slides 50 and 51).",
   "notes": [
    "Enantiomers are isomers, so they share one molecular formula.",
    "Enantiomers share physical properties.",
    "Enantiomers have the same connectivity; only spatial arrangement differs.",
    "Equal angle, opposite direction."
   ],
   "tags": [
    "enantiomers",
    "optical-activity"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "isomer-inverted",
    "enantiomer-properties",
    "stereo-constitutional",
    null
   ],
   "whyNot": [
    "Enantiomers are isomers, so they share one molecular formula.",
    "Enantiomers share physical properties.",
    "Enantiomers have the same connectivity; only spatial arrangement differs.",
    null
   ]
  },
  {
   "q": "One enantiomer rotates plane-polarized light by +10°. Under the same conditions the other rotates it by:",
   "options": [
    "0°",
    "+10°",
    "−10°",
    "−20°"
   ],
   "answer": 2,
   "why": "Enantiomers rotate polarized light by equal angles in opposite directions: +10° then −10° (slides 51 and 52).",
   "notes": [
    "That is a racemate or an achiral compound.",
    "Then they would not be distinguishable.",
    "Equal and opposite.",
    "Enantiomers rotate by the same angle, so 10°, not 20°."
   ],
   "tags": [
    "enantiomers",
    "rotation"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    "racemate-single",
    "enantiomer-properties",
    null,
    "rotation-magnitude"
   ],
   "whyNot": [
    "That is a racemate or an achiral compound.",
    "Then they would not be distinguishable.",
    null,
    "Enantiomers rotate by the same angle, so 10°, not 20°."
   ]
  },
  {
   "q": "A dextrorotatory compound rotates plane-polarized light:",
   "options": [
    "Not at all",
    "Clockwise, sign −",
    "Clockwise, sign +",
    "Counterclockwise, sign −"
   ],
   "answer": 2,
   "why": "Clockwise rotation is dextrorotatory, written (+); counterclockwise is levorotatory, (−) (slide 52).",
   "notes": [
    "Then it is optically inactive.",
    "Clockwise rotation is written (+), not (−).",
    "Dextro = right.",
    "That is levorotatory."
   ],
   "tags": [
    "dextrorotatory"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "racemate-single",
    "dextro-levo-swap",
    null,
    "dextro-levo-swap"
   ],
   "whyNot": [
    "Then it is optically inactive.",
    "Clockwise rotation is written (+), not (−).",
    null,
    "That is levorotatory."
   ]
  },
  {
   "q": "Before reading the 1 → 2 → 3 direction, the lowest-priority group must:",
   "options": [
    "Point toward you",
    "Lie in the plane",
    "Be at the top of the drawing",
    "Point away from you"
   ],
   "answer": 3,
   "why": "Group 4 must point away from you, on the hashed wedge, before you read the direction (slide 58).",
   "notes": [
    "Then you must reverse the result.",
    "Group 4 must point back, away from you, not lie in the plane.",
    "Position on the page does not matter.",
    "On the hashed wedge."
   ],
   "tags": [
    "R-S",
    "procedure"
   ],
   "level": "recall",
   "sec": "s5",
   "miss": [
    "group4-toward",
    "group4-toward",
    "drawing-order",
    null
   ],
   "whyNot": [
    "Then you must reverse the result.",
    "Group 4 must point back, away from you, not lie in the plane.",
    "Position on the page does not matter.",
    null
   ]
  },
  {
   "q": "With group 4 pointing away, 1 → 2 → 3 runs counterclockwise. The centre is:",
   "options": [
    "S",
    "Z",
    "(−)",
    "R"
   ],
   "answer": 0,
   "why": "With group 4 away, counterclockwise 1 → 2 → 3 is S (sinister), clockwise is R (slide 59).",
   "notes": [
    "Sinister, left.",
    "Z/E is for double bonds.",
    "Rotation sign is measured, not read from the drawing.",
    "R needs clockwise 1 → 2 → 3 with group 4 away; this is counterclockwise."
   ],
   "tags": [
    "R-S"
   ],
   "level": "recall",
   "sec": "s5",
   "miss": [
    null,
    "geometric-optical",
    "rs-equals-sign",
    "r-s-swap"
   ],
   "whyNot": [
    null,
    "Z/E is for double bonds.",
    "Rotation sign is measured, not read from the drawing.",
    "R needs clockwise 1 → 2 → 3 with group 4 away; this is counterclockwise."
   ]
  },
  {
   "q": "Group 4 points toward you and 1 → 2 → 3 runs clockwise. The configuration is:",
   "options": [
    "S",
    "R",
    "Cannot be assigned",
    "Meso"
   ],
   "answer": 0,
   "why": "With group 4 toward you, read the direction and take the opposite: clockwise becomes S (slides 60 to 62).",
   "notes": [
    "Viewed from the wrong side: reverse.",
    "Correct only if group 4 pointed away.",
    "Reverse the reading, or rotate the drawing.",
    "Meso needs two centres and a symmetry plane."
   ],
   "tags": [
    "R-S",
    "permutation"
   ],
   "level": "application",
   "sec": "s5",
   "miss": [
    null,
    "group4-toward",
    "cannot-assign",
    "geometric-optical"
   ],
   "whyNot": [
    null,
    "Correct only if group 4 pointed away.",
    "Reverse the reading, or rotate the drawing.",
    "Meso needs two centres and a symmetry plane."
   ],
   "followUps": {
    "1": [
     {
      "q": "In a Fischer projection the H is on a horizontal bond and 1 → 2 → 3 runs counterclockwise. Configuration?",
      "options": [
       "Cannot be assigned",
       "E",
       "R",
       "S"
      ],
      "answer": 2,
      "why": "Horizontal bonds point toward you, so reverse the reading: counterclockwise becomes R (slide 72)."
     }
    ]
   }
  },
  {
   "q": "Rank the groups on C(OH)(CH₂Cl)(CH₃)H.",
   "options": [
    "OH > CH₃ > CH₂Cl > H",
    "CH₂Cl > OH > CH₃ > H",
    "OH > CH₂Cl > CH₃ > H",
    "CH₂Cl > CH₃ > OH > H"
   ],
   "answer": 2,
   "why": "First atoms O > C, C > H; the C tie breaks at the next atoms, (Cl, H, H) over (H, H, H) (slide 57; Tutorial 2 solution slide 4).",
   "notes": [
    "At the next atoms, (Cl, H, H) beats (H, H, H).",
    "First atoms: O (8) beats C (6).",
    "O first; Cl breaks the C tie.",
    "Compare first atoms first."
   ],
   "tags": [
    "CIP",
    "R-S"
   ],
   "level": "application",
   "sec": "s5",
   "miss": [
    "ties-ignored",
    "group-size",
    null,
    "group-size"
   ],
   "whyNot": [
    "At the next atoms, (Cl, H, H) beats (H, H, H).",
    "First atoms: O (8) beats C (6).",
    null,
    "Compare first atoms first."
   ]
  },
  {
   "q": "A molecule with three chiral centres has at most how many stereoisomers?",
   "options": [
    "9",
    "4",
    "8",
    "6"
   ],
   "answer": 2,
   "why": "Maximum stereoisomers = 2ⁿ; with n = 3, 2³ = 8 (slide 67).",
   "notes": [
    "9 is 3²; the rule is 2ⁿ, so 2³ = 8.",
    "That is two centres.",
    "2³ = 8.",
    "6 is 2 × 3; the rule is 2ⁿ, so 2³ = 8."
   ],
   "tags": [
    "2n-rule"
   ],
   "level": "application",
   "sec": "s6",
   "miss": [
    "multiply-not-power",
    "multiply-not-power",
    null,
    "multiply-not-power"
   ],
   "whyNot": [
    "9 is 3²; the rule is 2ⁿ, so 2³ = 8.",
    "That is two centres.",
    null,
    "6 is 2 × 3; the rule is 2ⁿ, so 2³ = 8."
   ]
  },
  {
   "q": "2R,3R and 2S,3S forms of the same compound are:",
   "options": [
    "Enantiomers",
    "Diastereoisomers",
    "Constitutional isomers",
    "Identical"
   ],
   "answer": 0,
   "why": "Inverting every centre gives the mirror image: 2R,3R and 2S,3S are enantiomers (slide 68).",
   "notes": [
    "Every centre inverted.",
    "Diastereoisomers invert some centres, not all.",
    "Connectivity is the same.",
    "Not unless the compound is meso."
   ],
   "tags": [
    "enantiomers",
    "two-centres"
   ],
   "level": "application",
   "sec": "s6",
   "miss": [
    null,
    "enantiomer-diastereomer",
    "stereo-constitutional",
    "meso-overused"
   ],
   "whyNot": [
    null,
    "Diastereoisomers invert some centres, not all.",
    "Connectivity is the same.",
    "Not unless the compound is meso."
   ]
  },
  {
   "q": "2R,3R and 2R,3S forms of the same compound are:",
   "options": [
    "Enantiomers",
    "Diastereoisomers",
    "E/Z isomers",
    "Conformers"
   ],
   "answer": 1,
   "why": "Only one of the two centres differs, so they are not mirror images: diastereoisomers (slide 68).",
   "notes": [
    "The mirror image of 2R,3R is 2S,3S.",
    "Only one centre differs: not mirror images.",
    "There is no double bond involved.",
    "Rotation cannot change a configuration."
   ],
   "tags": [
    "diastereoisomers",
    "two-centres"
   ],
   "level": "application",
   "sec": "s6",
   "miss": [
    "enantiomer-diastereomer",
    null,
    "geometric-optical",
    "conformer-config"
   ],
   "whyNot": [
    "The mirror image of 2R,3R is 2S,3S.",
    null,
    "There is no double bond involved.",
    "Rotation cannot change a configuration."
   ]
  },
  {
   "q": "A meso compound:",
   "options": [
    "Is a 50:50 mixture of two enantiomers, so it does not rotate light",
    "Has a single chiral centre",
    "Is optically inactive despite its stereocentres",
    "Rotates light more than its enantiomer"
   ],
   "answer": 2,
   "why": "A meso compound has stereocentres but an internal mirror plane, so it is achiral and optically inactive (slide 69).",
   "notes": [
    "That is a racemate: two compounds, whereas a meso form is one achiral compound.",
    "Meso needs two or more.",
    "Slide 69.",
    "It has no enantiomer; it is achiral."
   ],
   "tags": [
    "meso"
   ],
   "level": "recall",
   "sec": "s6",
   "miss": [
    "meso-racemate",
    "meso-one-centre",
    null,
    "symmetry-chiral"
   ],
   "whyNot": [
    "That is a racemate: two compounds, whereas a meso form is one achiral compound.",
    "Meso needs two or more.",
    null,
    "It has no enantiomer; it is achiral."
   ],
   "followUps": {
    "0": [
     {
      "q": "A racemate differs from a meso compound because a racemate:",
      "options": [
       "Is a single achiral molecule",
       "Has no stereocentre",
       "Is a mixture of two enantiomers",
       "Has a plane of symmetry"
      ],
      "answer": 2,
      "why": "A racemate is a 50:50 mixture of enantiomers; a meso form is one achiral molecule with stereocentres (slide 69; Tutorial 4 solution slide 5)."
     }
    ]
   }
  },
  {
   "q": "A suitably substituted allene is chiral because:",
   "options": [
    "It can rotate freely about its double bonds",
    "Its central carbon has four different groups",
    "Its end groups lie in perpendicular planes",
    "All allenes are chiral"
   ],
   "answer": 2,
   "why": "In an allene the end groups lie in perpendicular planes, leaving no mirror plane: a chiral axis (slide 75).",
   "notes": [
    "Double bonds do not rotate.",
    "The central carbon has only two double bonds.",
    "Chiral axis, slide 75.",
    "Each end needs two different groups."
   ],
   "tags": [
    "allene",
    "chiral-axis"
   ],
   "level": "understanding",
   "sec": "s7",
   "miss": [
    "rotate-double",
    "allene-centre",
    null,
    "one-carbon-enough"
   ],
   "whyNot": [
    "Double bonds do not rotate.",
    "The central carbon has only two double bonds.",
    null,
    "Each end needs two different groups."
   ]
  },
  {
   "q": "Spiranes are optically active because:",
   "options": [
    "Their two rings are not coplanar",
    "They always contain a chiral carbon",
    "They are planar",
    "They contain two successive double bonds"
   ],
   "answer": 0,
   "why": "A spirane's two rings are not coplanar, so it has no mirror plane and is chiral (slide 78).",
   "notes": [
    "Slide 78.",
    "The chirality is axial.",
    "A planar molecule would have a symmetry plane.",
    "That is the allene; spiranes have rings instead."
   ],
   "tags": [
    "spirane"
   ],
   "level": "recall",
   "sec": "s7",
   "miss": [
    null,
    "allene-centre",
    "planar-ring",
    "spirane-allene"
   ],
   "whyNot": [
    null,
    "The chirality is axial.",
    "A planar molecule would have a symmetry plane.",
    "That is the allene; spiranes have rings instead."
   ]
  },
  {
   "q": "To assign aR or aS, you rank:",
   "options": [
    "Each end separately, then 1 → 2 → 1′",
    "Only the two largest groups",
    "All four groups together by CIP, as for a chiral carbon",
    "By the sign of optical rotation"
   ],
   "answer": 0,
   "why": "Rank the two groups on each end separately by CIP, then follow 1 → 2 → 1′ (slides 79 and 80; Tutorial 2 solution slide 26).",
   "notes": [
    "Tutorial 2, exercise 7.",
    "Both pairs are ranked.",
    "Front and back pairs are ranked separately.",
    "a(R/S) comes from CIP, not from rotation."
   ],
   "tags": [
    "aR-aS"
   ],
   "level": "recall",
   "sec": "s7",
   "miss": [
    null,
    "axis-ranking",
    "axis-ranking",
    "rs-equals-sign"
   ],
   "whyNot": [
    null,
    "Both pairs are ranked.",
    "Front and back pairs are ranked separately.",
    "a(R/S) comes from CIP, not from rotation."
   ]
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Requirement for E/Z?",
   "back": "Each carbon of the double bond carries two different groups."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "CIP order of common atoms?",
   "back": "I > Br > Cl > S > F > O > N > C > H > lone pair."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "CIP tie-breaking?",
   "back": "Compare the next atoms out; multiple bonds count as duplicated atoms (C=O → O, O)."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Z and E?",
   "back": "Z: rank-1 groups together (zusammen). E: opposite (entgegen)."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "cis-trans in rings?",
   "back": "Two ring carbons each with non-identical substituents; cis same face, trans opposite."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Chiral carbon?",
   "back": "Tetrahedral carbon with four different groups (C*)."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Enantiomers?",
   "back": "Non-superimposable mirror images; same properties except equal and opposite optical rotation."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "R/S procedure?",
   "back": "Rank 1–4; group 4 away; 1 → 2 → 3 clockwise R, counterclockwise S; group 4 toward you → reverse."
  },
  {
   "id": "x8",
   "type": "text",
   "front": "How many stereoisomers with n centres?",
   "back": "At most 2ⁿ."
  },
  {
   "id": "x9",
   "type": "text",
   "front": "Enantiomers versus diastereoisomers?",
   "back": "All centres inverted (mirror images) versus some inverted (not mirror images)."
  },
  {
   "id": "x10",
   "type": "text",
   "front": "Meso compound?",
   "back": "Stereocentres + internal plane of symmetry; achiral, optically inactive."
  },
  {
   "id": "x11",
   "type": "text",
   "front": "Chiral axis?",
   "back": "Allenes and spiranes: end groups in perpendicular planes; aR/aS by 1 → 2 → 1′."
  }
 ],
 "deeper": [
  {
   "title": "Why reversing works when group 4 faces you",
   "html": "<p>Looking at a steering wheel from the front or from behind the dashboard, the same turn looks clockwise from one side and counterclockwise from the other. The R/S rule is defined for a viewer opposite group 4. If group 4 points at you, you are on the wrong side, so whatever direction you read is reversed. In a Fischer projection the horizontal bonds come toward you, so an H on a horizontal line puts you on the wrong side.</p><p class='src'>Source: the permutation method, slides 60 to 62 and 72.</p>"
  },
  {
   "title": "Why a meso compound has fewer than 2ⁿ isomers",
   "html": "<p>Take a molecule with two identical halves, such as 2,3-dibromobutane. The 2R,3S form has an internal mirror plane between C2 and C3, so its mirror image, 2S,3R, is the same molecule. Four labels describe only three compounds: the RR/SS pair of enantiomers and one meso form. Tartaric acid is the classic example.</p><p class='src'>Source: the meso form, slides 69 and 73; tartaric acid is a standard textbook example.</p>"
  }
 ],
 "resources": [
  {
   "note": "On this site",
   "title": "Tutorial 2: stereochemistry",
   "url": "#/lecture/chem1-org-tutorial-2",
   "kind": "Tutorial",
   "why": "CIP ranking, R/S, meso, threonine, E/Z, D/L and chirality axes.",
   "img": "icons/icon-512.png"
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Lectures 3+4 - Organic Chemistry (2025-2026) (Organic Chemistry, Prof. Tarik Ouchbani), lecture 4 part",
   "url": "https://drive.google.com/file/d/1ZiXrycsmTPx6-WvbwQMi00Vr2eDFN5g3/view?usp=drivesdk"
  }
 ],
 "verified": "5 Dec 2026"
};
SINA.lectures["chem1-org-effects-reactions"] = {
 "id": "chem1-org-effects-reactions",
 "subject": "chem1",
 "group": "Organic chemistry",
 "title": "Electronic effects and reaction mechanisms",
 "sourceFile": "Lectures 5+6 - Organic Chemistry (2025-2026) (Organic Chemistry, Prof. Tarik Ouchbani)",
 "sourceUrl": "https://drive.google.com/file/d/1Hd2W21U1RLoSJN8qPmR_oBgrCSpxns3Y/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture 5+6 slides.</strong> The tables of M+ and M− groups on the aromatic ring, the tautomer examples, the electrophile preparations and the mechanism drawings are pictures in the PDF: see the PDF. Where this page names a group or an example the slide text does not, it is standard textbook content. Practise in <a href='#/lecture/chem1-org-tutorial-3'>Tutorial 3: electronic effects, acidity and basicity</a>, <a href='#/lecture/chem1-org-tutorial-4'>Tutorial 4: reactions of alkenes and alkynes</a> and <a href='#/lecture/chem1-org-tutorial-5'>Tutorial 5: aromatic compounds and electrophilic substitution</a>. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s1",
   "title": "Polarized σ bonds",
   "html": "<p>A σ bond between carbon and a more electronegative heteroatom is <strong>polarized</strong>: the shared pair sits closer to the heteroatom, which carries a partial negative charge (δ−), leaving carbon δ+. This holds for C–X (X = F, Cl, Br, I), C–O and C–N. A bond between two identical atoms (C–C, Cl–Cl) is not polarized.</p><p>Electronegativity, decreasing: <strong>F &gt; O &gt; Cl &gt; N &gt; Br &gt; I &gt; S &gt; C &gt; P ≈ H &gt; B &gt; Si &gt; Al &gt; Mg &gt; Li &gt; Na</strong>. Metals sit at the end, so in C–Mg or C–Li bonds carbon is the δ− end.</p>"
  },
  {
   "id": "s2",
   "title": "The inductive effect",
   "html": "<p>The <strong>inductive effect</strong> is the shift of σ-bond electrons caused by an electronegativity difference, passed along the chain through σ bonds. It is permanent, it weakens with distance and becomes negligible beyond the third carbon (unless π bonds relay it), and it changes physical and chemical properties.</p><table><thead><tr><th scope='col'>Effect</th><th scope='col'>Meaning</th><th scope='col'>Groups</th></tr></thead><tbody><tr><th scope='row'><strong>−I</strong> (attracting)</th><td>pulls electron density toward itself</td><td>halogens: −F &gt; −Cl &gt; −Br &gt; −I; also O, N and groups such as –NO<sub>2</sub></td></tr><tr><th scope='row'><strong>+I</strong> (donating)</th><td>pushes electron density away</td><td>alkyl groups; metals (Na, Li, K, Mg)</td></tr></tbody></table><p>Why alkyl groups donate: in a C–H bond the hydrogen is slightly δ+ and carbon slightly δ−, so each H acts as a small donor; added up over a CH<sub>3</sub> or larger alkyl, the group becomes electron-donating. More alkyl groups, more donation.</p>"
  },
  {
   "id": "s3",
   "title": "What the inductive effect explains",
   "html": "<table><thead><tr><th scope='col'>Property</th><th scope='col'>Order</th><th scope='col'>Reason</th></tr></thead><tbody><tr><th scope='row'><strong>Carbocation</strong> stability</th><td>tertiary &gt; secondary &gt; primary &gt; methyl</td><td>each alkyl (+I) feeds electrons to the positive carbon and spreads the charge</td></tr><tr><th scope='row'><strong>Carbanion</strong> stability</th><td>methyl &gt; primary &gt; secondary &gt; tertiary</td><td>alkyls (+I) pile more electron density onto a carbon that already carries a negative charge</td></tr><tr><th scope='row'>Acidity of carboxylic acids</th><td>CH<sub>3</sub>COOH &lt; CH<sub>2</sub>FCOOH &lt; CHF<sub>2</sub>COOH &lt; CF<sub>3</sub>COOH; HCOOH &gt; CH<sub>3</sub>COOH</td><td>−I groups spread the negative charge of the carboxylate and stabilize it, so the acid ionizes more; +I (CH<sub>3</sub>) destabilizes it</td></tr><tr><th scope='row'>Acidity of phenols</th><td>p-nitrophenol &gt; phenol &gt; p-cresol</td><td>–NO<sub>2</sub> withdraws (−I), –CH<sub>3</sub> donates (+I)</td></tr><tr><th scope='row'>Basicity of amines</th><td>CH<sub>3</sub>NH<sub>2</sub> &gt; NH<sub>3</sub> &gt; C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub></td><td>alkyl (+I) enriches the N lone pair; aryl withdraws it</td></tr><tr><th scope='row'>Carbonyl reactivity toward nucleophiles</th><td>HCHO &gt; CH<sub>3</sub>CHO &gt; CH<sub>3</sub>COCH<sub>3</sub></td><td>each +I alkyl makes the C=O carbon less δ+, so less attractive to a nucleophile</td></tr></tbody></table><p>Tutorial 3 puts numbers on the acid case: chloroethanoic acid, ClCH<sub>2</sub>COOH, has pKa 2.85; ethanoic acid 4.75. The lower the pKa, the stronger the acid.</p>"
  },
  {
   "id": "s4",
   "title": "The mesomeric (resonance) effect",
   "html": "<p>The <strong>mesomeric effect</strong> (M or R) is the polarity created when π electrons, lone pairs or charges are delocalized through a <strong>conjugated system</strong>: two π bonds separated by one single bond, or a π bond next to an atom carrying a lone pair, an empty orbital or a single electron. No conjugation, no mesomeric effect. The lecture lists five conjugated systems: π–σ–π; π–σ–lone pair; π–σ–(+) (empty orbital); lone pair–σ–(+); π–σ–single electron (radical).</p><table><thead><tr><th scope='col'>Effect</th><th scope='col'>Meaning</th><th scope='col'>Groups</th></tr></thead><tbody><tr><th scope='row'><strong>+M</strong> (donating)</th><td>releases electrons into the conjugated system, raising its density</td><td>atoms with a lone pair next to the π system: –O<sup>−</sup>, –OH, –OR, –NH<sub>2</sub>, –NR<sub>2</sub>, –OCOR, –S–, halogens</td></tr><tr><th scope='row'><strong>−M</strong> (withdrawing)</th><td>pulls π electrons out of the system</td><td>groups with a π bond to an electronegative atom (standard list): –NO<sub>2</sub>, –CHO, –COR, –COOH, –CN, –SO<sub>3</sub>H</td></tr></tbody></table><p>When both effects act on the same group, the <strong>mesomeric effect takes priority</strong>.</p><p>On a benzene ring this decides reactivity. <strong>Aniline</strong>'s –NH<sub>2</sub> (+M) pushes its lone pair into the ring, raising electron density at the ortho and para positions, so the ring is activated toward electrophilic substitution. The same delocalization makes the N lone pair less available, which is why aniline is less basic than ammonia and alkylamines. <strong>Phenol</strong>'s –OH (+M) does the same: more reactive, substitution at ortho and para. <strong>Nitrobenzene</strong>'s –NO<sub>2</sub> (−M) pulls density out of the ring, particularly at ortho and para, so the ring is deactivated and substitution goes meta.</p><p>Among aliphatic amines, basicity increases <strong>NH<sub>3</sub> &lt; R<sub>3</sub>N &lt; RNH<sub>2</sub> &lt; R<sub>2</sub>NH</strong>: alkyls help, but crowded tertiary amines are slightly less basic than expected.</p>"
  },
  {
   "id": "s5",
   "title": "Tautomerism",
   "html": "<p><strong>Tautomerism</strong> (desmotropism) is the existence of two or more compounds that interconvert easily, usually by moving one hydrogen from one atom to another. Only a proton moves, so the two <strong>tautomers</strong> sit in a dynamic equilibrium. Common pairs (Tutorial 3): ketone ⇌ enol (CH<sub>3</sub>COCH<sub>3</sub> ⇌ CH<sub>2</sub>=C(OH)CH<sub>3</sub>) and imine ⇌ enamine. The keto form is usually the more stable, which is why alkyne hydration ends on a ketone (Tutorial 4).</p>"
  },
  {
   "id": "s6",
   "title": "Breaking bonds: radicals and ions",
   "html": "<table><thead><tr><th scope='col'>Cleavage</th><th scope='col'>Electrons</th><th scope='col'>Gives</th><th scope='col'>Needs</th></tr></thead><tbody><tr><th scope='row'><strong>Homolytic</strong></th><td>one electron to each fragment</td><td>free radicals (atoms with an unpaired electron)</td><td>light (photons), heat or peroxide</td></tr><tr><th scope='row'><strong>Heterolytic</strong> (ionic)</th><td>both electrons to one atom, the more electronegative</td><td>a cation and an anion (from neutral atoms)</td><td>most likely in polar bonds</td></tr></tbody></table><p>Heterolysis produces the two kinds of reacting species: an <strong>electrophile</strong> is electron-poor (a cation or an atom with an empty orbital) and seeks electrons; a <strong>nucleophile</strong> is electron-rich (an anion or a lone pair) and seeks a δ+ centre.</p>"
  },
  {
   "id": "s7",
   "title": "The four reaction types",
   "html": "<p>Defined by what happens to π bonds: <strong>addition</strong> breaks a π bond and forms two σ bonds; <strong>elimination</strong> is the reverse, breaking two σ bonds to form a π bond; <strong>substitution</strong> replaces one group (the leaving group, LG) by another (Nu + R–LG → R–Nu + LG); <strong>addition-elimination</strong> is a two-step substitution, an addition then an elimination.</p><table><thead><tr><th scope='col'>Reaction</th><th scope='col'>Substrate</th><th scope='col'>Driven by</th><th scope='col'>Notes</th></tr></thead><tbody><tr><th scope='row'>Nucleophilic substitution</th><td>alkyl halides R–X</td><td>direct inductive effect (C<sup>δ+</sup>–X<sup>δ−</sup>)</td><td>the halide leaves</td></tr><tr><th scope='row'>Electrophilic substitution</th><td>aromatic ring</td><td>mesomeric effect of the ring</td><td>E<sup>+</sup> made from the reagent by a Lewis acid catalyst: AlCl<sub>3</sub>, AlBr<sub>3</sub>, BF<sub>3</sub>, BH<sub>3</sub>, FeBr<sub>3</sub>, ZnCl<sub>2</sub></td></tr><tr><th scope='row'>Electrophilic addition</th><td>C=C or C≡C (alkenes, alkynes)</td><td>indirect inductive effect</td><td>acidic medium (H<sup>+</sup>); reagents A–B: H–OH, H–X, X–X</td></tr><tr><th scope='row'>Nucleophilic addition</th><td>C=O or C=N (aldehydes, ketones, imines)</td><td>direct inductive effect</td><td>the nucleophile attacks the δ+ carbon</td></tr><tr><th scope='row'>Elimination</th><td>e.g. alcohols, alkyl halides</td><td>indirect inductive effect</td><td>alcohol dehydration gives an alkene</td></tr><tr><th scope='row'>Addition-elimination</th><td>C=O of acids and derivatives: carboxylic acids, acid chlorides, esters, amides</td><td>direct inductive effect</td><td>net substitution at the carbonyl; also nucleophilic aromatic substitution</td></tr></tbody></table>"
  }
 ],
 "exam": [
  "C–X, C–O, C–N polarized with C δ+; C–C not polarized.",
  "Electronegativity: F > O > Cl > N > Br > I > S > C > P ≈ H ... > Na.",
  "Inductive effect: through σ bonds, permanent, fades beyond the 3rd carbon.",
  "−I: F > Cl > Br > I. +I: alkyls, metals.",
  "Carbocations: 3° > 2° > 1° > CH₃⁺. Carbanions: the reverse.",
  "Acidity: CF₃COOH > CHF₂COOH > CH₂FCOOH > CH₃COOH; HCOOH > CH₃COOH; ClCH₂COOH pKa 2.85 vs 4.75.",
  "Basicity: CH₃NH₂ > NH₃ > C₆H₅NH₂; NH₃ < R₃N < RNH₂ < R₂NH.",
  "Carbonyl reactivity: HCHO > CH₃CHO > CH₃COCH₃.",
  "Mesomeric effect needs conjugation and wins over the inductive effect.",
  "–NH₂, –OH (+M): activate, ortho/para. –NO₂ (−M): deactivates, meta.",
  "Tautomers: proton shift, equilibrium (keto ⇌ enol, imine ⇌ enamine).",
  "Homolytic → radicals (light, heat, peroxide); heterolytic → ions.",
  "Addition breaks π; elimination forms π; substitution swaps a group; A/E on C=O of acid derivatives."
 ],
 "mcqs": [
  {
   "q": "Which bond is not polarized?",
   "options": [
    "C–Cl",
    "C–O",
    "C–C",
    "C–N"
   ],
   "answer": 2,
   "why": "Only a bond between two different atoms is polarized; C–C joins identical atoms (slide 2).",
   "notes": [
    "Cl is more electronegative: C δ+.",
    "O is more electronegative.",
    "Two identical atoms.",
    "N is more electronegative."
   ],
   "tags": [
    "polarization"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "all-bonds-polar",
    "all-bonds-polar",
    null,
    "all-bonds-polar"
   ],
   "whyNot": [
    "Cl is more electronegative: C δ+.",
    "O is more electronegative.",
    null,
    "N is more electronegative."
   ]
  },
  {
   "q": "In a C–Br bond, the carbon carries:",
   "options": [
    "No charge",
    "A partial negative charge, δ−",
    "A full positive charge",
    "A partial positive charge, δ+"
   ],
   "answer": 3,
   "why": "Br is more electronegative than C, so Br is δ− and C is δ+ (slide 2).",
   "notes": [
    "The bond is polarized.",
    "Br is more electronegative than C.",
    "Polarization gives partial charges only.",
    "Br pulls the electrons."
   ],
   "tags": [
    "polarization"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "all-bonds-polar",
    "polarity-reversed",
    "partial-full",
    null
   ],
   "whyNot": [
    "The bond is polarized.",
    "Br is more electronegative than C.",
    "Polarization gives partial charges only.",
    null
   ]
  },
  {
   "q": "Which is the most electronegative of these?",
   "options": [
    "S",
    "N",
    "O",
    "Cl"
   ],
   "answer": 2,
   "why": "The lecture's scale runs F > O > Cl > N > Br > I > S, so O is the highest here (slide 2).",
   "notes": [
    "On the lecture's scale S ranks below O, Cl, N, Br and I.",
    "On the lecture's scale N ranks below O and Cl.",
    "F > O > Cl > N...",
    "O ranks above Cl on the lecture's scale."
   ],
   "tags": [
    "electronegativity"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "cl-above-o",
    "cl-above-o",
    null,
    "cl-above-o"
   ],
   "whyNot": [
    "On the lecture's scale S ranks below O, Cl, N, Br and I.",
    "On the lecture's scale N ranks below O and Cl.",
    null,
    "O ranks above Cl on the lecture's scale."
   ]
  },
  {
   "q": "The inductive effect is transmitted through:",
   "options": [
    "π bonds only",
    "Space, not bonds",
    "Hydrogen bonds",
    "σ bonds"
   ],
   "answer": 3,
   "why": "The inductive effect is an electronegativity-driven shift passed along σ bonds (slide 4).",
   "notes": [
    "That describes the mesomeric effect.",
    "It runs along the bonds.",
    "Intermolecular, not inductive.",
    "Slide 4."
   ],
   "tags": [
    "inductive-effect"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "inductive-mesomeric-swap",
    "field-effect",
    "hbond-effect",
    null
   ],
   "whyNot": [
    "That describes the mesomeric effect.",
    "It runs along the bonds.",
    "Intermolecular, not inductive.",
    null
   ]
  },
  {
   "q": "Beyond which carbon does the inductive effect become negligible?",
   "options": [
    "The tenth",
    "The third",
    "The first",
    "It never weakens"
   ],
   "answer": 1,
   "why": "The inductive effect weakens along the chain and is negligible beyond the third carbon (slide 4).",
   "notes": [
    "It fades much faster.",
    "Unless relayed by π bonds.",
    "It is still felt at the second and third carbons.",
    "It decreases with distance."
   ],
   "tags": [
    "inductive-effect",
    "distance"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "distance-range",
    null,
    "distance-range",
    "distance-range"
   ],
   "whyNot": [
    "It fades much faster.",
    null,
    "It is still felt at the second and third carbons.",
    "It decreases with distance."
   ]
  },
  {
   "q": "The −I effect of the halogens decreases in the order:",
   "options": [
    "All equal",
    "F > Cl > Br > I",
    "I > Br > Cl > F",
    "Cl > F > Br > I"
   ],
   "answer": 1,
   "why": "−I follows electronegativity: F > Cl > Br > I (slide 8).",
   "notes": [
    "They differ: the −I effect follows electronegativity, F strongest, I weakest.",
    "Follows electronegativity.",
    "That is the CIP order, by atomic number.",
    "F is the most electronegative."
   ],
   "tags": [
    "-I",
    "halogens"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "distance-range",
    null,
    "cip-vs-inductive",
    "cl-above-o"
   ],
   "whyNot": [
    "They differ: the −I effect follows electronegativity, F strongest, I weakest.",
    null,
    "That is the CIP order, by atomic number.",
    "F is the most electronegative."
   ],
   "followUps": {
    "2": [
     {
      "q": "Which order is by atomic number, used for CIP priorities?",
      "options": [
       "Cl > F > Br > I",
       "F > I > Cl > Br",
       "I > Br > Cl > F",
       "F > Cl > Br > I"
      ],
      "answer": 2,
      "why": "CIP ranks by atomic number, I > Br > Cl > F; the inductive effect follows electronegativity (slide 8)."
     }
    ]
   }
  },
  {
   "q": "Which group shows a +I effect?",
   "options": [
    "–OH",
    "–NO₂",
    "–CH₃",
    "–F"
   ],
   "answer": 2,
   "why": "Alkyl groups (and metals) are +I donors; halogens, O, N and NO₂ are −I (slides 6 and 8).",
   "notes": [
    "Oxygen is more electronegative than carbon, so –OH is −I.",
    "Strongly withdrawing.",
    "Alkyl groups donate.",
    "F is more electronegative than C, so halogens are −I."
   ],
   "tags": [
    "+I"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "plus-minus-swap",
    "plus-minus-swap",
    null,
    "plus-minus-swap"
   ],
   "whyNot": [
    "Oxygen is more electronegative than carbon, so –OH is −I.",
    "Strongly withdrawing.",
    null,
    "F is more electronegative than C, so halogens are −I."
   ]
  },
  {
   "q": "Which carbocation is the most stable?",
   "options": [
    "(CH₃)₂CH⁺",
    "CH₃⁺",
    "CH₃CH₂⁺",
    "(CH₃)₃C⁺"
   ],
   "answer": 3,
   "why": "Each alkyl group donates by +I and spreads the positive charge, so tertiary is most stable (slide 11).",
   "notes": [
    "Secondary: two alkyls.",
    "No alkyl to help: least stable.",
    "Primary: only one +I alkyl, less stable than tertiary.",
    "Tertiary: three +I alkyls."
   ],
   "tags": [
    "carbocation",
    "stability"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "class-off-by-one",
    "carbanion-carbocation-swap",
    "class-off-by-one",
    null
   ],
   "whyNot": [
    "Secondary: two alkyls.",
    "No alkyl to help: least stable.",
    "Primary: only one +I alkyl, less stable than tertiary.",
    null
   ]
  },
  {
   "q": "Which carbanion is the most stable?",
   "options": [
    "CH₃CH₂⁻",
    "CH₃⁻",
    "(CH₃)₂CH⁻",
    "(CH₃)₃C⁻"
   ],
   "answer": 1,
   "why": "Alkyl groups (+I) add density to a carbanion and destabilize it, so CH₃⁻ is most stable (slide 12).",
   "notes": [
    "One alkyl still destabilizes.",
    "No +I alkyls adding density.",
    "Two donating alkyls destabilize it.",
    "Tertiary carbanions are the least stable."
   ],
   "tags": [
    "carbanion",
    "stability"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "carbanion-carbocation-swap",
    null,
    "carbanion-carbocation-swap",
    "carbanion-carbocation-swap"
   ],
   "whyNot": [
    "One alkyl still destabilizes.",
    null,
    "Two donating alkyls destabilize it.",
    "Tertiary carbanions are the least stable."
   ],
   "followUps": {
    "3": [
     {
      "q": "Alkyl groups stabilize:",
      "options": [
       "Carbocations",
       "Both equally",
       "Carbanions",
       "Neither"
      ],
      "answer": 0,
      "why": "+I donation stabilizes a positive centre and destabilizes a negative one (slides 11 and 12)."
     }
    ]
   }
  },
  {
   "q": "Which acid is the strongest?",
   "options": [
    "CF₃COOH",
    "CH₂FCOOH",
    "CH₃COOH",
    "CHF₂COOH"
   ],
   "answer": 0,
   "why": "Each −I fluorine stabilizes the carboxylate more; three F make CF₃COOH strongest (slide 13).",
   "notes": [
    "Three −I fluorines.",
    "One −I fluorine helps less than three: CF₃COOH is stronger.",
    "The weakest of the series.",
    "Two F; CF₃COOH has three."
   ],
   "tags": [
    "acidity",
    "carboxylic-acids"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    null,
    "count-effects",
    "inductive-acidity-reversed",
    "count-effects"
   ],
   "whyNot": [
    null,
    "One −I fluorine helps less than three: CF₃COOH is stronger.",
    "The weakest of the series.",
    "Two F; CF₃COOH has three."
   ]
  },
  {
   "q": "Formic acid is stronger than acetic acid because:",
   "options": [
    "Formic acid has a −I methyl group",
    "Acetic acid has more oxygen atoms to hold the charge",
    "Formic acid is a bigger molecule",
    "Acetic acid's +I CH₃ destabilizes its anion"
   ],
   "answer": 3,
   "why": "The +I methyl destabilizes acetate, so acetic acid ionizes less than formic acid (slide 13).",
   "notes": [
    "Formic acid has no methyl.",
    "Both acids have two O; the difference is the +I methyl.",
    "Smaller, and size is not the reason.",
    "Slide 13."
   ],
   "tags": [
    "acidity",
    "formic-acetic"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "plus-minus-swap",
    "oxygen-count",
    "size-acidity",
    null
   ],
   "whyNot": [
    "Formic acid has no methyl.",
    "Both acids have two O; the difference is the +I methyl.",
    "Smaller, and size is not the reason.",
    null
   ]
  },
  {
   "q": "Chloroethanoic acid has pKa 2.85 and ethanoic acid 4.75. Which statement is right?",
   "options": [
    "Cl makes the acid weaker by +I",
    "They are equally strong",
    "ClCH₂COOH is stronger: −I of Cl",
    "Ethanoic acid is stronger: its pKa is higher"
   ],
   "answer": 2,
   "why": "Lower pKa means stronger acid; Cl's −I effect makes ClCH₂COOH (2.85) stronger than CH₃COOH (4.75) (Tutorial 3 solution slide 16).",
   "notes": [
    "Cl is −I: it pulls electrons and makes the acid stronger.",
    "1.9 pKa units apart.",
    "Lower pKa = stronger acid.",
    "A higher pKa means a weaker acid."
   ],
   "tags": [
    "acidity",
    "pKa"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "plus-minus-swap",
    "pka-direction",
    null,
    "pka-direction"
   ],
   "whyNot": [
    "Cl is −I: it pulls electrons and makes the acid stronger.",
    "1.9 pKa units apart.",
    null,
    "A higher pKa means a weaker acid."
   ]
  },
  {
   "q": "Rank by decreasing acidity: phenol, p-nitrophenol, p-cresol.",
   "options": [
    "p-nitrophenol > p-cresol > phenol",
    "p-nitrophenol > phenol > p-cresol",
    "p-cresol > phenol > p-nitrophenol",
    "phenol > p-nitrophenol > p-cresol"
   ],
   "answer": 1,
   "why": "−I NO₂ stabilizes the phenolate and raises acidity; +I CH₃ lowers it (slide 15).",
   "notes": [
    "CH₃ lowers acidity below phenol.",
    "−I NO₂ helps, +I CH₃ hurts.",
    "Reversed: −I NO₂ raises acidity and +I CH₃ lowers it.",
    "−I NO₂ raises acidity above phenol, so p-nitrophenol is first."
   ],
   "tags": [
    "acidity",
    "phenols"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "inductive-acidity-reversed",
    null,
    "inductive-acidity-reversed",
    "inductive-acidity-reversed"
   ],
   "whyNot": [
    "CH₃ lowers acidity below phenol.",
    null,
    "Reversed: −I NO₂ raises acidity and +I CH₃ lowers it.",
    "−I NO₂ raises acidity above phenol, so p-nitrophenol is first."
   ]
  },
  {
   "q": "Rank by decreasing basicity: NH₃, CH₃NH₂, C₆H₅NH₂.",
   "options": [
    "CH₃NH₂ > C₆H₅NH₂ > NH₃",
    "C₆H₅NH₂ > NH₃ > CH₃NH₂",
    "CH₃NH₂ > NH₃ > C₆H₅NH₂",
    "NH₃ > CH₃NH₂ > C₆H₅NH₂"
   ],
   "answer": 2,
   "why": "Alkyl (+I) enriches the N lone pair, aryl withdraws it: CH₃NH₂ > NH₃ > C₆H₅NH₂ (slide 16).",
   "notes": [
    "Aniline is weaker than ammonia.",
    "Reversed: the aryl group withdraws the lone pair, the alkyl group enriches it.",
    "Alkyl enriches N; aryl withdraws.",
    "The methyl raises basicity."
   ],
   "tags": [
    "basicity",
    "amines"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "basicity-reversed",
    "basicity-reversed",
    null,
    "basicity-reversed"
   ],
   "whyNot": [
    "Aniline is weaker than ammonia.",
    "Reversed: the aryl group withdraws the lone pair, the alkyl group enriches it.",
    null,
    "The methyl raises basicity."
   ]
  },
  {
   "q": "Aniline is a weaker base than ammonia mainly because:",
   "options": [
    "Its large phenyl ring stops it from reaching a proton",
    "The phenyl group is +I",
    "It has no lone pair on nitrogen",
    "Its N lone pair is delocalized into the ring"
   ],
   "answer": 3,
   "why": "Aniline's N lone pair is delocalized into the ring (+M), so it is less available for a proton (slide 27).",
   "notes": [
    "Size is not the reason.",
    "Aryl groups withdraw.",
    "It has one, but it is delocalized.",
    "Less available to take a proton."
   ],
   "tags": [
    "aniline",
    "basicity",
    "+M"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    "size-acidity",
    "plus-minus-swap",
    "no-lone-pair",
    null
   ],
   "whyNot": [
    "Size is not the reason.",
    "Aryl groups withdraw.",
    "It has one, but it is delocalized.",
    null
   ]
  },
  {
   "q": "Among aliphatic amines, the most basic is usually:",
   "options": [
    "The secondary amine, R₂NH",
    "Ammonia",
    "The tertiary amine, R₃N",
    "The primary amine, RNH₂"
   ],
   "answer": 0,
   "why": "For aliphatic amines NH₃ < R₃N < RNH₂ < R₂NH; crowding lowers the tertiary amine (slide 28).",
   "notes": [
    "NH₃ < R₃N < RNH₂ < R₂NH.",
    "Least basic of the series.",
    "Crowding makes it slightly less basic.",
    "Secondary is above primary."
   ],
   "tags": [
    "basicity",
    "aliphatic-amines"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    null,
    "basicity-reversed",
    "more-alkyl-more-basic",
    "more-alkyl-more-basic"
   ],
   "whyNot": [
    null,
    "Least basic of the series.",
    "Crowding makes it slightly less basic.",
    "Secondary is above primary."
   ],
   "followUps": {
    "2": [
     {
      "q": "Why is a tertiary amine slightly less basic than expected from three +I groups?",
      "options": [
       "Its nitrogen has no lone pair",
       "Alkyl groups are −I",
       "It is aromatic",
       "Its large groups crowd the nitrogen"
      ],
      "answer": 3,
      "why": "Crowding around nitrogen makes tertiary amines slightly less basic than expected (slide 28)."
     }
    ]
   }
  },
  {
   "q": "Which is the most reactive toward nucleophilic addition?",
   "options": [
    "Formaldehyde, HCHO",
    "All equally reactive",
    "Acetone, CH₃COCH₃",
    "Acetaldehyde, CH₃CHO"
   ],
   "answer": 0,
   "why": "Each +I alkyl lowers the δ+ on the C=O carbon; HCHO has none and reacts fastest (slide 17).",
   "notes": [
    "No +I alkyl on the carbonyl carbon.",
    "Alkyls lower the δ+ on carbon.",
    "Two +I methyls: least reactive.",
    "One +I methyl already lowers the δ+ on carbon, so it is less reactive than HCHO."
   ],
   "tags": [
    "carbonyl",
    "nucleophilic-addition"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    null,
    "alkyl-activates",
    "alkyl-activates",
    "alkyl-activates"
   ],
   "whyNot": [
    null,
    "Alkyls lower the δ+ on carbon.",
    "Two +I methyls: least reactive.",
    "One +I methyl already lowers the δ+ on carbon, so it is less reactive than HCHO."
   ]
  },
  {
   "q": "A mesomeric effect requires:",
   "options": [
    "A conjugated system",
    "A chiral centre",
    "A metal atom",
    "Only σ bonds"
   ],
   "answer": 0,
   "why": "A mesomeric effect needs a conjugated system: π–σ–π, or π next to a lone pair, charge or radical (slides 18 and 20).",
   "notes": [
    "Slide 18.",
    "Chirality is about 3D arrangement; the mesomeric effect needs conjugation.",
    "Metals give a +I effect; the mesomeric effect needs a conjugated system, not a metal.",
    "σ bonds carry the inductive effect."
   ],
   "tags": [
    "mesomeric-effect",
    "conjugation"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    null,
    "geometric-optical",
    "metal-needed",
    "inductive-mesomeric-swap"
   ],
   "whyNot": [
    null,
    "Chirality is about 3D arrangement; the mesomeric effect needs conjugation.",
    "Metals give a +I effect; the mesomeric effect needs a conjugated system, not a metal.",
    "σ bonds carry the inductive effect."
   ]
  },
  {
   "q": "When inductive and mesomeric effects act together, the dominant one is:",
   "options": [
    "Neither; they cancel",
    "The mesomeric effect",
    "The inductive effect",
    "Whichever is closer to the end of the chain"
   ],
   "answer": 1,
   "why": "When inductive and mesomeric effects coexist, the mesomeric effect has priority (slides 19 and 20).",
   "notes": [
    "They do not simply cancel.",
    "Slides 19 and 20.",
    "The lecture gives priority to M.",
    "Position on the chain does not decide; the mesomeric effect always has priority."
   ],
   "tags": [
    "mesomeric-vs-inductive"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "inductive-wins",
    null,
    "inductive-wins",
    "inductive-wins"
   ],
   "whyNot": [
    "They do not simply cancel.",
    null,
    "The lecture gives priority to M.",
    "Position on the chain does not decide; the mesomeric effect always has priority."
   ]
  },
  {
   "q": "The –NH₂ group of aniline raises electron density on the ring mainly at:",
   "options": [
    "The nitrogen only",
    "The meta positions",
    "Ortho and para",
    "All positions equally"
   ],
   "answer": 2,
   "why": "The NH₂ lone pair is delocalized into the ring, raising density at ortho and para (slide 27).",
   "notes": [
    "Density moves into the ring.",
    "That is where −M groups leave density.",
    "Slide 27.",
    "Delocalization favours ortho and para."
   ],
   "tags": [
    "aniline",
    "ortho-para"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "no-delocalization",
    "meta-op-swap",
    null,
    "meta-op-swap"
   ],
   "whyNot": [
    "Density moves into the ring.",
    "That is where −M groups leave density.",
    null,
    "Delocalization favours ortho and para."
   ]
  },
  {
   "q": "The –NO₂ group in nitrobenzene:",
   "options": [
    "Raises density at ortho and para",
    "Is −M and deactivates the ring",
    "Is +M and activates the ring",
    "Has no effect on the ring"
   ],
   "answer": 1,
   "why": "–NO₂ withdraws π density (−M), so the ring is deactivated toward electrophiles (slide 30).",
   "notes": [
    "−M NO₂ lowers density at ortho and para, it does not raise it.",
    "Slide 30.",
    "NO₂ withdraws π density, so it is −M and deactivates the ring.",
    "It strongly withdraws."
   ],
   "tags": [
    "nitrobenzene",
    "-M"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "meta-op-swap",
    null,
    "plus-minus-swap",
    "no-delocalization"
   ],
   "whyNot": [
    "−M NO₂ lowers density at ortho and para, it does not raise it.",
    null,
    "NO₂ withdraws π density, so it is −M and deactivates the ring.",
    "It strongly withdraws."
   ]
  },
  {
   "q": "Tautomers interconvert by:",
   "options": [
    "Moving a proton from one atom to another",
    "Moving only π electrons, no atoms",
    "Rotating about a single bond",
    "Swapping two groups on a chiral carbon"
   ],
   "answer": 0,
   "why": "Tautomers interconvert by moving a proton between two atoms, in dynamic equilibrium (slide 24).",
   "notes": [
    "Dynamic equilibrium.",
    "That is resonance; tautomers are real, separate compounds.",
    "That gives conformers.",
    "That makes enantiomers."
   ],
   "tags": [
    "tautomerism"
   ],
   "level": "recall",
   "sec": "s5",
   "miss": [
    null,
    "tautomer-resonance",
    "tautomer-conformer",
    "geometric-optical"
   ],
   "whyNot": [
    null,
    "That is resonance; tautomers are real, separate compounds.",
    "That gives conformers.",
    "That makes enantiomers."
   ],
   "followUps": {
    "1": [
     {
      "q": "Mesomeric (resonance) forms differ from tautomers because mesomeric forms:",
      "options": [
       "Differ only in electron placement, not atom positions",
       "Differ by the position of a proton",
       "Have different formulas",
       "Can be separated in a flask"
      ],
      "answer": 0,
      "why": "Tautomers are distinct compounds that exchange a proton; limiting forms are one molecule drawn several ways (slides 20 and 24)."
     }
    ]
   }
  },
  {
   "q": "Homolytic cleavage produces:",
   "options": [
    "Two cations",
    "A cation and an anion",
    "A carbanion only",
    "Free radicals"
   ],
   "answer": 3,
   "why": "Homolysis gives each fragment one electron, producing free radicals; it needs light, heat or peroxide (slide 32).",
   "notes": [
    "Charges are not created.",
    "That is heterolytic.",
    "Homolysis gives radicals, not ions such as a carbanion.",
    "Each fragment keeps one electron."
   ],
   "tags": [
    "homolytic"
   ],
   "level": "recall",
   "sec": "s6",
   "miss": [
    "homo-hetero-swap",
    "homo-hetero-swap",
    "homo-hetero-swap",
    null
   ],
   "whyNot": [
    "Charges are not created.",
    "That is heterolytic.",
    "Homolysis gives radicals, not ions such as a carbanion.",
    null
   ]
  },
  {
   "q": "In heterolytic cleavage, the shared electrons go to:",
   "options": [
    "One each",
    "The more electronegative atom",
    "The less electronegative atom",
    "Neither; they are lost"
   ],
   "answer": 1,
   "why": "Heterolysis gives both electrons to the more electronegative atom, making a cation and an anion (slide 33).",
   "notes": [
    "One electron each is homolytic cleavage.",
    "Slide 33.",
    "Reversed: the more electronegative atom takes both electrons.",
    "Electrons are conserved."
   ],
   "tags": [
    "heterolytic"
   ],
   "level": "recall",
   "sec": "s6",
   "miss": [
    "homo-hetero-swap",
    null,
    "polarity-reversed",
    "homo-hetero-swap"
   ],
   "whyNot": [
    "One electron each is homolytic cleavage.",
    null,
    "Reversed: the more electronegative atom takes both electrons.",
    "Electrons are conserved."
   ]
  },
  {
   "q": "An addition reaction:",
   "options": [
    "Forms a π bond from two σ bonds",
    "Replaces one group by another on the same carbon",
    "Breaks a π bond, forms two σ bonds",
    "Breaks only σ bonds"
   ],
   "answer": 2,
   "why": "Addition breaks a π bond and forms a new σ bond on each of its two carbons (slide 39).",
   "notes": [
    "That is elimination.",
    "That is substitution.",
    "Slide 39.",
    "The π bond is what opens."
   ],
   "tags": [
    "addition"
   ],
   "level": "recall",
   "sec": "s7",
   "miss": [
    "addition-elimination-swap",
    "reaction-type-swap",
    null,
    "addition-elimination-swap"
   ],
   "whyNot": [
    "That is elimination.",
    "That is substitution.",
    null,
    "The π bond is what opens."
   ]
  },
  {
   "q": "Alcohol dehydration to an alkene is:",
   "options": [
    "A tautomerism",
    "A substitution",
    "An addition",
    "An elimination"
   ],
   "answer": 3,
   "why": "Dehydration removes H and OH from adjacent carbons and forms a C=C: an elimination (slides 43 and 45).",
   "notes": [
    "Atoms are lost, not just moved.",
    "No group takes the OH's place.",
    "Water is removed, not added.",
    "Two σ bonds broken, one π formed."
   ],
   "tags": [
    "elimination"
   ],
   "level": "recall",
   "sec": "s7",
   "miss": [
    "tautomer-conformer",
    "reaction-type-swap",
    "addition-elimination-swap",
    null
   ],
   "whyNot": [
    "Atoms are lost, not just moved.",
    "No group takes the OH's place.",
    "Water is removed, not added.",
    null
   ]
  },
  {
   "q": "The substrate of an electrophilic addition is:",
   "options": [
    "A C=O bond",
    "An alkyl halide",
    "A C=C or C≡C bond",
    "An aromatic ring"
   ],
   "answer": 2,
   "why": "Electrophilic addition happens on C=C and C≡C (alkenes, alkynes) in acid, with H–OH, H–X or X–X (slide 41).",
   "notes": [
    "C=O undergoes nucleophilic addition.",
    "Alkyl halides undergo substitution.",
    "Alkenes and alkynes.",
    "Rings undergo electrophilic substitution."
   ],
   "tags": [
    "electrophilic-addition"
   ],
   "level": "recall",
   "sec": "s7",
   "miss": [
    "electro-nucleo-swap",
    "reaction-type-swap",
    null,
    "reaction-type-swap"
   ],
   "whyNot": [
    "C=O undergoes nucleophilic addition.",
    "Alkyl halides undergo substitution.",
    null,
    "Rings undergo electrophilic substitution."
   ]
  },
  {
   "q": "Nucleophilic addition occurs on:",
   "options": [
    "Alkanes",
    "C=C bonds",
    "Aromatic rings",
    "C=O and C=N bonds"
   ],
   "answer": 3,
   "why": "Nucleophilic addition happens on C=O and C=N, whose carbon is δ+ by direct inductive effect (slide 42).",
   "notes": [
    "Alkanes have no π bond, so no addition can occur.",
    "They take electrophiles.",
    "Electrophilic substitution.",
    "Aldehydes, ketones, imines."
   ],
   "tags": [
    "nucleophilic-addition"
   ],
   "level": "recall",
   "sec": "s7",
   "miss": [
    "reaction-type-swap",
    "electro-nucleo-swap",
    "reaction-type-swap",
    null
   ],
   "whyNot": [
    "Alkanes have no π bond, so no addition can occur.",
    "They take electrophiles.",
    "Electrophilic substitution.",
    null
   ]
  },
  {
   "q": "Which is a Lewis acid catalyst for electrophilic aromatic substitution?",
   "options": [
    "NH₃",
    "H₂O",
    "AlCl₃",
    "NaOH"
   ],
   "answer": 2,
   "why": "Lewis acids such as AlCl₃, FeBr₃, BF₃ turn the reagent into the electrophile E⁺ (slide 37).",
   "notes": [
    "NH₃ donates a lone pair: a Lewis base, not an acid catalyst.",
    "Not a Lewis acid catalyst here.",
    "Also AlBr₃, BF₃, BH₃, FeBr₃, ZnCl₂.",
    "NaOH is a base; EAS needs a Lewis acid that accepts electrons."
   ],
   "tags": [
    "electrophilic-substitution",
    "lewis-acid"
   ],
   "level": "recall",
   "sec": "s7",
   "miss": [
    "acid-base-swap",
    "acid-base-swap",
    null,
    "acid-base-swap"
   ],
   "whyNot": [
    "NH₃ donates a lone pair: a Lewis base, not an acid catalyst.",
    "Not a Lewis acid catalyst here.",
    null,
    "NaOH is a base; EAS needs a Lewis acid that accepts electrons."
   ]
  },
  {
   "q": "Addition-elimination is typical of:",
   "options": [
    "Esters and amides",
    "Alkanes",
    "Alkyl halides",
    "Alkenes"
   ],
   "answer": 0,
   "why": "Addition-elimination happens on the C=O of acids and derivatives: esters, acid chlorides, amides (slide 48).",
   "notes": [
    "C=O of acids and derivatives.",
    "Alkanes have no π bond and no C=O, so no addition-elimination.",
    "Direct substitution.",
    "They undergo addition."
   ],
   "tags": [
    "addition-elimination"
   ],
   "level": "recall",
   "sec": "s7",
   "miss": [
    null,
    "reaction-type-swap",
    "reaction-type-swap",
    "reaction-type-swap"
   ],
   "whyNot": [
    null,
    "Alkanes have no π bond and no C=O, so no addition-elimination.",
    "Direct substitution.",
    "They undergo addition."
   ]
  },
  {
   "q": "Nucleophilic substitution in this lecture is observed mainly on:",
   "options": [
    "Alkyl halides",
    "Aromatic rings",
    "Ketones",
    "Alkenes"
   ],
   "answer": 0,
   "why": "Nucleophilic substitution is observed on alkyl halides, with the halide as leaving group (slide 36).",
   "notes": [
    "Slide 36.",
    "Electrophilic substitution.",
    "Nucleophilic addition.",
    "Alkenes undergo electrophilic addition, not nucleophilic substitution."
   ],
   "tags": [
    "nucleophilic-substitution"
   ],
   "level": "recall",
   "sec": "s7",
   "miss": [
    null,
    "electro-nucleo-swap",
    "reaction-type-swap",
    "reaction-type-swap"
   ],
   "whyNot": [
    null,
    "Electrophilic substitution.",
    "Nucleophilic addition.",
    "Alkenes undergo electrophilic addition, not nucleophilic substitution."
   ]
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Electronegativity order (lecture)?",
   "back": "F > O > Cl > N > Br > I > S > C > P ≈ H > B > Si > Al > Mg > Li > Na."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Inductive effect?",
   "back": "Electron shift along σ bonds from electronegativity differences; permanent; fades beyond the 3rd carbon."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "−I and +I groups?",
   "back": "−I: F > Cl > Br > I, O, N, NO₂. +I: alkyls, metals."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Carbocation and carbanion stability?",
   "back": "Carbocation 3° > 2° > 1° > methyl; carbanion the reverse."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Carboxylic acid acidity order?",
   "back": "CH₃COOH < CH₂FCOOH < CHF₂COOH < CF₃COOH; HCOOH > CH₃COOH."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Amine basicity orders?",
   "back": "CH₃NH₂ > NH₃ > C₆H₅NH₂; NH₃ < R₃N < RNH₂ < R₂NH."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Carbonyl reactivity to nucleophiles?",
   "back": "HCHO > CH₃CHO > CH₃COCH₃."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Mesomeric effect?",
   "back": "Delocalization of π electrons, lone pairs or charges through a conjugated system; beats the inductive effect."
  },
  {
   "id": "x8",
   "type": "text",
   "front": "+M and −M on benzene?",
   "back": "+M (NH₂, OH): activate, ortho/para. −M (NO₂): deactivate, meta."
  },
  {
   "id": "x9",
   "type": "text",
   "front": "Tautomerism?",
   "back": "Easy interconversion by moving a proton; equilibrium (keto ⇌ enol, imine ⇌ enamine)."
  },
  {
   "id": "x10",
   "type": "text",
   "front": "Homolytic versus heterolytic?",
   "back": "Homolytic: one electron each, radicals, needs light/heat/peroxide. Heterolytic: both to the more electronegative atom, ions."
  },
  {
   "id": "x11",
   "type": "text",
   "front": "Four reaction types?",
   "back": "Addition (π → 2σ), elimination (2σ → π), substitution, addition-elimination."
  },
  {
   "id": "x12",
   "type": "text",
   "front": "Which substrate for which reaction?",
   "back": "R–X: nucleophilic substitution; arene: electrophilic substitution; C=C: electrophilic addition; C=O/C=N: nucleophilic addition; acid derivatives: A/E."
  }
 ],
 "deeper": [
  {
   "title": "Why −I groups make an acid stronger",
   "html": "<p>An acid's strength depends on how comfortable its conjugate base is. When R–COOH loses H⁺, the negative charge sits on the carboxylate. A −I group pulls electron density toward itself through the σ bonds, spreading that charge over more atoms; a spread-out charge is more stable, so the equilibrium shifts toward ionization. Three fluorines pull harder than one, hence CF₃COOH &gt; CHF₂COOH &gt; CH₂FCOOH. A +I methyl does the opposite, which is why acetic acid is weaker than formic acid. Because the effect fades with distance, a halogen far down the chain barely changes the pKa.</p><p class='src'>Source: slide 13 and Tutorial 3, exercise 4.</p>"
  },
  {
   "title": "Why −OH is a donor on a ring although oxygen is electronegative",
   "html": "<p>Through the σ bond, oxygen pulls electrons (−I). But its lone pair sits next to the ring's π system and can be shared with it (+M). The lecture's rule is that the mesomeric effect wins, so overall –OH feeds the ring, mainly at the ortho and para positions. Halogens are the borderline case: their −I is strong enough to slow the reaction, but their +M still steers the incoming group ortho/para.</p><p class='src'>Source: slides 19, 20 and 29; the halogen case is Holleman's rule, Tutorial 5.</p>"
  }
 ],
 "resources": [
  {
   "note": "On this site",
   "title": "Tutorial 3: electronic effects, acidity and basicity",
   "url": "#/lecture/chem1-org-tutorial-3",
   "kind": "Tutorial",
   "why": "Inductive and mesomeric effects, tautomers, acids and bases, carbocations.",
   "img": "icons/icon-512.png"
  },
  {
   "note": "On this site",
   "title": "Tutorial 4: reactions of alkenes and alkynes",
   "url": "#/lecture/chem1-org-tutorial-4",
   "kind": "Tutorial",
   "why": "Additions, Markovnikov's rule, E2, alkyne reactions and oxidations.",
   "img": "icons/icon-512.png"
  },
  {
   "note": "On this site",
   "title": "Tutorial 5: aromatic compounds and electrophilic substitution",
   "url": "#/lecture/chem1-org-tutorial-5",
   "kind": "Tutorial",
   "why": "Hückel's rule, Holleman's rule, nitration, sulfonation, Friedel-Crafts.",
   "img": "icons/icon-512.png"
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Lectures 5+6 - Organic Chemistry (2025-2026) (Organic Chemistry, Prof. Tarik Ouchbani)",
   "url": "https://drive.google.com/file/d/1Hd2W21U1RLoSJN8qPmR_oBgrCSpxns3Y/view?usp=drivesdk"
  }
 ],
 "verified": "5 Dec 2026"
};
SINA.lectures["chem1-org-tutorial-1"] = {
 "id": "chem1-org-tutorial-1",
 "subject": "chem1",
 "group": "Tutorials",
 "title": "Tutorial 1: hybridization, functional groups, names and isomers",
 "sourceFile": "Tutorial series 1 and solutions - Organic Chemistry (2025-2026) (Organic Chemistry, Prof. Tarik Ouchbani)",
 "sourceUrl": "https://drive.google.com/file/d/15Q6nC3_ZiQzo2QBJD-vMdLrNtaWxpZcH/view?usp=drivesdk",
 "buildNote": "<strong>Built from tutorial series 1 and its written solutions.</strong> Lectures: <a href='#/lecture/chem1-org-intro'>Introduction: carbon, hybridization and formulas</a>, <a href='#/lecture/chem1-org-nomenclature'>IUPAC nomenclature</a> and <a href='#/lecture/chem1-org-isomerism'>Isomerism, projections and conformations</a>. The molecules are drawings, so some parts depend on structures the text extraction lost. Not turned into questions, see the PDF: exercise 1, drawing the skeletal formulas and the carbon-by-carbon hybridization map; exercise 2, the full structures of aspirin, vitamin B5 and the fourth molecule; exercise 4 part 2, drawing the nine isomers; exercise 4 part 3, the third pair of molecules. <a href='https://drive.google.com/file/d/1yd5jh_A7Q8GF5GjHUhfk8hHkVV_YFsFH/view?usp=drivesdk' target='_blank' rel='noopener'>Solutions PDF</a>. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s1",
   "title": "Exercise 1: skeletal formulas and hybridization",
   "html": "<p>Redraw two molecules as skeletal formulas and give each carbon's hybridization. The rule the solution uses:</p><table><thead><tr><th scope='col'>Hybridization</th><th scope='col'>Orbitals mixed</th><th scope='col'>Angle</th><th scope='col'>Bonds</th></tr></thead><tbody><tr><th scope='row'>sp³</th><td>s + px + py + pz</td><td>109°</td><td>4 σ</td></tr><tr><th scope='row'>sp²</th><td>s + px + py (pz left)</td><td>120°</td><td>3 σ + 1 π</td></tr><tr><th scope='row'>sp</th><td>s + px (py, pz left)</td><td>180°</td><td>2 σ + 2 π</td></tr></tbody></table><p>What the text of the solution keeps: molecule 1 (built around H<sub>2</sub>C, three chain carbons, a CHO and a CH<sub>3</sub>) has the labels sp², sp, sp, sp² (CHO) and sp³ (CH<sub>3</sub>), so it contains two sp carbons, i.e. a C≡C or a cumulated C=C=C unit. In molecule 2 (H<sub>3</sub>C–CH–CH–CH<sub>2</sub>–COOH with NH<sub>2</sub> and OH) every chain carbon is sp³ and the COOH carbon is sp².</p>"
  },
  {
   "id": "s2",
   "title": "Exercise 2: functional groups and their valency",
   "html": "<p>A functional group is <strong>monovalent</strong>, <strong>divalent</strong> or <strong>trivalent</strong> according to its valency, i.e. how many bonds the functional carbon makes to heteroatoms: one for an alcohol (C–OH) or an amine (C–N), two for a ketone or aldehyde (C=O), three for an acid, ester or amide (C=O plus C–O or C–N).</p><table><thead><tr><th scope='col'>Molecule</th><th scope='col'>Groups found (solution)</th></tr></thead><tbody><tr><th scope='row'>Aspirin</th><td>carboxylic acid (trivalent), ester (trivalent)</td></tr><tr><th scope='row'>Vitamin B5</th><td>amide (trivalent), primary alcohol (monovalent), secondary alcohol (monovalent), carboxylic acid (trivalent)</td></tr><tr><th scope='row'>Fourth molecule</th><td>ketone (divalent), primary amine (monovalent)</td></tr></tbody></table>"
  },
  {
   "id": "s3",
   "title": "Exercise 3: naming",
   "html": "<p>The solution restates the parent-chain rules: the longest chain containing the main function, then the most multiple bonds (double before triple), then the most substituents; lowest numbers to the main function, then the unsaturations, then the substituents.</p><table><thead><tr><th scope='col'>Molecule</th><th scope='col'>Name</th></tr></thead><tbody><tr><th scope='row'>CH<sub>3</sub>–C≡C–CH(Cl)–CH<sub>3</sub></th><td><strong>4-chloropent-2-yne</strong> (4-chloro-2-pentyne)</td></tr><tr><th scope='row'>Citral (lemon)</th><td><strong>3,7-dimethylocta-2,6-dienal</strong> (the solution writes oct-2,6-dienal; IUPAC adds an 'a' before 'dien')</td></tr><tr><th scope='row'>Vanillin (vanilla)</th><td><strong>4-hydroxy-3-methoxybenzaldehyde</strong>: benzaldehyde is the parent, CHO on C1, OCH<sub>3</sub> on C3, OH on C4</td></tr><tr><th scope='row'>L-DOPA (dopamine precursor)</th><td><strong>L-2-amino-3-(3,4-dihydroxyphenyl)propanoic acid</strong> (3,4-dihydroxyphenylalanine)</td></tr></tbody></table><p>Benzene derivatives used as parents: benzaldehyde (–CHO), benzoic acid (–COOH), benzyl alcohol (–CH<sub>2</sub>OH).</p>"
  },
  {
   "id": "s4",
   "title": "Exercise 4: formula and isomers of C₃H₆O",
   "html": "<p>Composition 62.1 % C, 10.3 % H, 27.6 % O; molar mass 58 g/mol. For each element, number of atoms = (% × M) / (100 × atomic mass):</p><table><thead><tr><th scope='col'>Element</th><th scope='col'>Calculation</th><th scope='col'>Atoms</th></tr></thead><tbody><tr><th scope='row'>C</th><td>62.1 × 58 / (100 × 12) = 3.0015</td><td>3</td></tr><tr><th scope='row'>H</th><td>10.3 × 58 / (100 × 1) = 5.974</td><td>6</td></tr><tr><th scope='row'>O</th><td>27.6 × 58 / (100 × 16) = 1.0005</td><td>1</td></tr></tbody></table><p>Formula <strong>C<sub>3</sub>H<sub>6</sub>O</strong>. Unsaturation index I = (2 × 3 + 2 − 6)/2 = <strong>1</strong>: one double bond or one ring. The solution counts <strong>9 constitutional isomers</strong>: propanal, propanone (acetone), prop-2-en-1-ol (CH<sub>2</sub>=CH–CH<sub>2</sub>OH), methoxyethene (CH<sub>2</sub>=CH–O–CH<sub>3</sub>), prop-1-en-1-ol (CH<sub>3</sub>–CH=CH–OH), prop-1-en-2-ol (CH<sub>2</sub>=C(OH)–CH<sub>3</sub>), and three rings: cyclopropanol, oxetane and methyloxirane.</p><p>Pairs: propanone and propanal are isomers of <strong>function</strong>; CH<sub>3</sub>–CH=CH–OH and CH<sub>2</sub>=C(OH)–CH<sub>3</sub> are isomers of <strong>position</strong>; the third pair is an isomerism of chain (drawing in the PDF).</p>"
  }
 ],
 "exam": [
  "sp³ 109° 4σ; sp² 120° 3σ + 1π; sp 180° 2σ + 2π.",
  "CHO and COOH carbons are sp²; CH₃ is sp³.",
  "Valency of a functional group: alcohol and amine monovalent; ketone divalent; acid, ester, amide trivalent.",
  "CH₃C≡CCH(Cl)CH₃ = 4-chloropent-2-yne; citral = 3,7-dimethylocta-2,6-dienal; vanillin = 4-hydroxy-3-methoxybenzaldehyde.",
  "Atoms = %·M / (100·atomic mass): 62.1 % C, 10.3 % H, 27.6 % O, M 58 → C₃H₆O.",
  "C₃H₆O: I = 1; 9 constitutional isomers.",
  "Acetone/propanal: function isomers; CH₃CH=CHOH/CH₂=C(OH)CH₃: position isomers."
 ],
 "mcqs": [
  {
   "q": "Exercise 1: in molecule 1, the carbon of the CHO group is:",
   "options": [
    "sp³d",
    "sp",
    "sp³",
    "sp²"
   ],
   "answer": 3,
   "why": "The CHO carbon has one double bond (C=O), so it is sp² (solution slide 8).",
   "notes": [
    "Not a carbon hybridization.",
    "sp needs a triple bond or two double bonds.",
    "It carries a double bond.",
    "C=O is one double bond."
   ],
   "tags": [
    "hybridization",
    "aldehyde"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "expanded-octet",
    "hybrid-count-pi",
    "heteroatom-ignored",
    null
   ],
   "whyNot": [
    "Not a carbon hybridization.",
    "sp needs a triple bond or two double bonds.",
    "It carries a double bond.",
    null
   ]
  },
  {
   "q": "Exercise 1: molecule 1 contains two sp carbons. Which unit must be present?",
   "options": [
    "Only single bonds",
    "A C≡C triple bond or two adjacent double bonds",
    "An aromatic ring",
    "Exactly one C=C double bond and otherwise single bonds"
   ],
   "answer": 1,
   "why": "Two sp carbons need 2 π bonds each: a C≡C or two adjacent C=C (solution slides 6 and 8).",
   "notes": [
    "A carbon with only single bonds is sp³, not sp.",
    "sp carbons carry 2 π bonds each.",
    "Ring carbons of benzene are sp².",
    "A single C=C gives two sp² carbons."
   ],
   "tags": [
    "hybridization",
    "sp"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "hybrid-count-pi",
    null,
    "aromatic-sp",
    "hybrid-count-pi"
   ],
   "whyNot": [
    "A carbon with only single bonds is sp³, not sp.",
    null,
    "Ring carbons of benzene are sp².",
    "A single C=C gives two sp² carbons."
   ]
  },
  {
   "q": "Exercise 1: in molecule 2, H₃C–CH–CH–CH₂–COOH with NH₂ and OH, which carbon is sp²?",
   "options": [
    "The COOH carbon",
    "The carbon bearing OH",
    "The carbon bearing NH₂",
    "The CH₃ carbon"
   ],
   "answer": 0,
   "why": "Only the COOH carbon has a double bond (C=O), so only it is sp²; the rest are sp³ (solution slide 8).",
   "notes": [
    "Its C=O is the only double bond.",
    "C–OH is a single bond: sp³.",
    "C–N is a single bond, so that carbon is sp³.",
    "Four single bonds: sp³."
   ],
   "tags": [
    "hybridization",
    "carboxylic-acid"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    null,
    "heteroatom-ignored",
    "heteroatom-ignored",
    "hybrid-count-pi"
   ],
   "whyNot": [
    null,
    "C–OH is a single bond: sp³.",
    "C–N is a single bond, so that carbon is sp³.",
    "Four single bonds: sp³."
   ]
  },
  {
   "q": "Exercise 2: which functional groups does the solution find in aspirin?",
   "options": [
    "An amide and an amine",
    "A carboxylic acid and an ester",
    "An alcohol and a ketone",
    "An aldehyde and an ether"
   ],
   "answer": 1,
   "why": "Aspirin has a carboxylic acid and an ester, both trivalent (solution slide 10).",
   "notes": [
    "Those are in vitamin B5 and molecule 4.",
    "Both trivalent.",
    "Aspirin has no free OH or ketone.",
    "Aspirin has no CHO and no ether; its groups are COOH and an ester."
   ],
   "tags": [
    "functional-groups",
    "aspirin"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "group-swap",
    null,
    "group-swap",
    "group-swap"
   ],
   "whyNot": [
    "Those are in vitamin B5 and molecule 4.",
    null,
    "Aspirin has no free OH or ketone.",
    "Aspirin has no CHO and no ether; its groups are COOH and an ester."
   ]
  },
  {
   "q": "Exercise 2: a carboxylic acid is a ______ functional group.",
   "options": [
    "Trivalent",
    "Monovalent",
    "Divalent",
    "Tetravalent"
   ],
   "answer": 0,
   "why": "An acid carbon makes three bonds to O (C=O plus C–O): trivalent (solution slide 10).",
   "notes": [
    "Three bonds from carbon to oxygen.",
    "That is an alcohol or amine.",
    "That is a ketone or aldehyde.",
    "That would be CO₂-like carbon."
   ],
   "tags": [
    "valency",
    "carboxylic-acid"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "valency-count",
    "valency-count",
    "valency-count"
   ],
   "whyNot": [
    null,
    "That is an alcohol or amine.",
    "That is a ketone or aldehyde.",
    "That would be CO₂-like carbon."
   ]
  },
  {
   "q": "Exercise 2: a ketone is a ______ functional group.",
   "options": [
    "Trivalent",
    "Divalent",
    "Zero-valent",
    "Monovalent"
   ],
   "answer": 1,
   "why": "A ketone carbon makes two bonds to O (C=O): divalent (solution slide 12).",
   "notes": [
    "Acids and derivatives are trivalent.",
    "C=O: two bonds to O.",
    "A ketone carbon has two bonds to O, so it is not zero-valent.",
    "One bond to O is an alcohol."
   ],
   "tags": [
    "valency",
    "ketone"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "valency-count",
    null,
    "valency-count",
    "valency-count"
   ],
   "whyNot": [
    "Acids and derivatives are trivalent.",
    null,
    "A ketone carbon has two bonds to O, so it is not zero-valent.",
    "One bond to O is an alcohol."
   ]
  },
  {
   "q": "Exercise 2: in vitamin B5, which pair is classed as monovalent?",
   "options": [
    "The amide and the carboxylic acid",
    "The carboxylic acid and the secondary alcohol",
    "The primary and secondary alcohols",
    "The amide and the primary alcohol"
   ],
   "answer": 2,
   "why": "Each alcohol carbon makes one bond to O, so both alcohols are monovalent (solution slide 11).",
   "notes": [
    "Amide and acid carbons make three bonds to heteroatoms: trivalent.",
    "The acid is trivalent.",
    "One C–O bond each.",
    "The amide is trivalent."
   ],
   "tags": [
    "valency",
    "vitamin-B5"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "valency-count",
    "valency-count",
    null,
    "valency-count"
   ],
   "whyNot": [
    "Amide and acid carbons make three bonds to heteroatoms: trivalent.",
    "The acid is trivalent.",
    null,
    "The amide is trivalent."
   ]
  },
  {
   "q": "Exercise 2: a primary amine is a ______ functional group.",
   "options": [
    "Trivalent",
    "Tetravalent",
    "Monovalent",
    "Divalent"
   ],
   "answer": 2,
   "why": "A primary amine carbon makes one bond to N: monovalent (solution slide 12).",
   "notes": [
    "Trivalent includes amides, not amines.",
    "A functional carbon makes at most three bonds to heteroatoms here; amines make one.",
    "One C–N bond.",
    "Divalent is the ketone."
   ],
   "tags": [
    "valency",
    "amine"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "amine-amide",
    "valency-count",
    null,
    "valency-count"
   ],
   "whyNot": [
    "Trivalent includes amides, not amines.",
    "A functional carbon makes at most three bonds to heteroatoms here; amines make one.",
    null,
    "Divalent is the ketone."
   ]
  },
  {
   "q": "Exercise 3: name CH₃–C≡C–CH(Cl)–CH₃.",
   "options": [
    "4-chloropent-3-yne",
    "4-chloropent-2-yne",
    "2-chloropent-3-yne",
    "1-chloro-1-methylbut-2-yne"
   ],
   "answer": 1,
   "why": "The triple bond gets the lower locant (2, not 3), then Cl is on C4 (solution slide 18).",
   "notes": [
    "The triple bond starts at C2.",
    "Triple bond gets the lower number.",
    "Numbered from the wrong end.",
    "The parent must be the longest chain: five carbons."
   ],
   "tags": [
    "naming",
    "alkyne"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "locant-error",
    null,
    "substituent-first",
    "chain-count"
   ],
   "whyNot": [
    "The triple bond starts at C2.",
    null,
    "Numbered from the wrong end.",
    "The parent must be the longest chain: five carbons."
   ]
  },
  {
   "q": "Exercise 3: the correct IUPAC name of citral is:",
   "options": [
    "2,6-dimethylocta-3,7-dienal",
    "3,7-dimethylocta-2,6-dienal",
    "3,7-dimethylocta-2,6-dienol",
    "3,7-dimethylnona-2,6-dienal"
   ],
   "answer": 1,
   "why": "Eight-carbon chain, aldehyde C1, C=C at 2 and 6, methyls at 3 and 7; IUPAC writes octa- before 'dien', the solution writes oct- (solution slide 19).",
   "notes": [
    "The aldehyde carbon is C1, which puts the double bonds at 2 and 6 and the methyls at 3 and 7.",
    "Eight-carbon dienal, two methyls; the solution writes oct-2,6-dienal, IUPAC adds the 'a'.",
    "Citral is an aldehyde, so the suffix is -al, not the alcohol's -ol.",
    "The parent chain has eight carbons, octa-, not nine."
   ],
   "tags": [
    "naming",
    "citral"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "locant-error",
    null,
    "suffix-swap",
    "chain-count"
   ],
   "whyNot": [
    "The aldehyde carbon is C1, which puts the double bonds at 2 and 6 and the methyls at 3 and 7.",
    null,
    "Citral is an aldehyde, so the suffix is -al, not the alcohol's -ol.",
    "The parent chain has eight carbons, octa-, not nine."
   ]
  },
  {
   "q": "Exercise 3: the correct IUPAC name of vanillin is:",
   "options": [
    "3-methoxy-4-hydroxybenzaldehyde",
    "4-hydroxy-3-methoxybenzoic acid",
    "3-hydroxy-4-methoxybenzaldehyde",
    "4-hydroxy-3-methoxybenzaldehyde"
   ],
   "answer": 3,
   "why": "Benzaldehyde parent, CHO on C1, OCH₃ on C3, OH on C4; prefixes in alphabetical order, hydroxy before methoxy (solution slides 17 and 20).",
   "notes": [
    "Prefixes must be alphabetical: hydroxy before methoxy.",
    "Vanillin has CHO, not COOH.",
    "OH and OCH₃ swapped: in vanillin OH is on C4 and OCH₃ on C3.",
    "CHO on C1, OCH₃ on C3, OH on C4."
   ],
   "tags": [
    "naming",
    "vanillin"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "alpha-vs-number",
    "suffix-swap",
    "locant-error",
    null
   ],
   "whyNot": [
    "Prefixes must be alphabetical: hydroxy before methoxy.",
    "Vanillin has CHO, not COOH.",
    "OH and OCH₃ swapped: in vanillin OH is on C4 and OCH₃ on C3.",
    null
   ]
  },
  {
   "q": "Exercise 3: L-DOPA's systematic name is:",
   "options": [
    "L-2-amino-3-(3,4-dimethoxyphenyl)propanoic acid",
    "L-2-amino-3-(3,4-dihydroxyphenyl)propanoic acid",
    "L-3-amino-2-(3,4-dihydroxyphenyl)propanoic acid",
    "L-2-amino-3-(3,4-dihydroxyphenyl)propanal"
   ],
   "answer": 1,
   "why": "Propanoic acid parent, NH₂ on C2, the 3,4-dihydroxyphenyl ring on C3 (solution slide 21).",
   "notes": [
    "The ring carries OH groups.",
    "Solution slide 21.",
    "NH₂ is on C2, next to COOH.",
    "It is an acid, not an aldehyde."
   ],
   "tags": [
    "naming",
    "L-DOPA"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "group-swap",
    null,
    "locant-error",
    "suffix-swap"
   ],
   "whyNot": [
    "The ring carries OH groups.",
    null,
    "NH₂ is on C2, next to COOH.",
    "It is an acid, not an aldehyde."
   ]
  },
  {
   "q": "Exercise 4: 62.1 % C, 10.3 % H, 27.6 % O and M = 58 g/mol give the molecular formula:",
   "options": [
    "C₄H₁₀",
    "C₂H₂O₂",
    "C₃H₈O",
    "C₃H₆O"
   ],
   "answer": 3,
   "why": "x = 62.1 × 58 / 1200 = 3.0; y = 10.3 × 58 / 100 = 6.0; z = 27.6 × 58 / 1600 = 1.0 (solution slide 22).",
   "notes": [
    "C₄H₁₀ has no oxygen, but the analysis found 27.6 % O.",
    "Gives 58 g/mol but not the composition.",
    "C₃H₈O weighs 36 + 8 + 16 = 60 g/mol, not 58.",
    "x = 3.0, y = 6.0, z = 1.0."
   ],
   "tags": [
    "molecular-formula",
    "percent-composition"
   ],
   "level": "application",
   "sec": "s4",
   "miss": [
    "mass-only",
    "mass-only",
    "formula-arithmetic",
    null
   ],
   "whyNot": [
    "C₄H₁₀ has no oxygen, but the analysis found 27.6 % O.",
    "Gives 58 g/mol but not the composition.",
    "C₃H₈O weighs 36 + 8 + 16 = 60 g/mol, not 58.",
    null
   ],
   "followUps": {
    "1": [
     {
      "q": "For carbon: 62.1 × 58 / (100 × 12) ≈",
      "options": [
       "5",
       "3",
       "6",
       "2"
      ],
      "answer": 1,
      "why": "62.1 × 58 / 1200 = 3.0015, so three carbons (solution slide 22)."
     }
    ]
   }
  },
  {
   "q": "Exercise 4: the unsaturation index of C₃H₆O is:",
   "options": [
    "1",
    "2",
    "3",
    "0"
   ],
   "answer": 0,
   "why": "I = ½[(2 × 3 + 2) − 6] = 1: one double bond or one ring (solution slide 24).",
   "notes": [
    "(6 + 2 − 6)/2.",
    "Forgot to halve: I is half of the bracket.",
    "3 would need ½[(8) − 6] = 3, which is wrong: the result is 1.",
    "Check: 8 − 6 = 2, halved = 1."
   ],
   "tags": [
    "unsaturation-index",
    "C3H6O"
   ],
   "level": "application",
   "sec": "s4",
   "miss": [
    null,
    "index-arithmetic",
    "index-arithmetic",
    "index-arithmetic"
   ],
   "whyNot": [
    null,
    "Forgot to halve: I is half of the bracket.",
    "3 would need ½[(8) − 6] = 3, which is wrong: the result is 1.",
    "Check: 8 − 6 = 2, halved = 1."
   ]
  },
  {
   "q": "Exercise 4: how many constitutional isomers of C₃H₆O does the solution count?",
   "options": [
    "6",
    "2",
    "4",
    "9"
   ],
   "answer": 3,
   "why": "Six open-chain isomers (two carbonyls, three enols or allyl alcohol, one ether) plus three rings = 9 (solution slide 25).",
   "notes": [
    "The ring isomers count too.",
    "Propanal and acetone are only the carbonyl ones.",
    "Enols and the ether count too.",
    "Six open-chain, three rings."
   ],
   "tags": [
    "isomers",
    "C3H6O"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "rings-forgotten",
    "only-carbonyls",
    "only-carbonyls",
    null
   ],
   "whyNot": [
    "The ring isomers count too.",
    "Propanal and acetone are only the carbonyl ones.",
    "Enols and the ether count too.",
    null
   ]
  },
  {
   "q": "Exercise 4: propanone and propanal are:",
   "options": [
    "Constitutional isomers of position",
    "Stereoisomers",
    "Constitutional isomers of function",
    "Constitutional isomers of chain"
   ],
   "answer": 2,
   "why": "Same formula and chain, aldehyde versus ketone: isomers of function (solution slide 26).",
   "notes": [
    "The groups differ, not just their place.",
    "Different connectivity.",
    "Ketone versus aldehyde.",
    "Same three-carbon chain."
   ],
   "tags": [
    "function-isomers"
   ],
   "level": "application",
   "sec": "s4",
   "miss": [
    "position-function",
    "stereo-constitutional",
    null,
    "chain-function"
   ],
   "whyNot": [
    "The groups differ, not just their place.",
    "Different connectivity.",
    null,
    "Same three-carbon chain."
   ]
  },
  {
   "q": "Exercise 4: CH₃–CH=CH–OH and CH₂=C(OH)–CH₃ are:",
   "options": [
    "Constitutional isomers of position",
    "Constitutional isomers of chain",
    "Tautomers of each other",
    "Constitutional isomers of function"
   ],
   "answer": 0,
   "why": "Same chain and same enol groups on different carbons: isomers of position (solution slide 26).",
   "notes": [
    "Same groups, different carbons.",
    "Both have the same three-carbon chain, so not chain isomers.",
    "Each is the enol of a different carbonyl; one proton shift cannot turn one into the other.",
    "Both carry the same enol groups, so not function isomers."
   ],
   "tags": [
    "position-isomers"
   ],
   "level": "application",
   "sec": "s4",
   "miss": [
    null,
    "chain-function",
    "tautomer-position",
    "position-function"
   ],
   "whyNot": [
    null,
    "Both have the same three-carbon chain, so not chain isomers.",
    "Each is the enol of a different carbonyl; one proton shift cannot turn one into the other.",
    "Both carry the same enol groups, so not function isomers."
   ]
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Valency of alcohol, ketone, acid groups?",
   "back": "Monovalent, divalent, trivalent."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Aspirin's groups?",
   "back": "Carboxylic acid and ester (both trivalent)."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Vitamin B5's groups?",
   "back": "Amide, carboxylic acid (trivalent); primary and secondary alcohols (monovalent)."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Citral?",
   "back": "3,7-dimethylocta-2,6-dienal (solution: oct-2,6-dienal)."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Vanillin?",
   "back": "4-hydroxy-3-methoxybenzaldehyde."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "L-DOPA?",
   "back": "L-2-amino-3-(3,4-dihydroxyphenyl)propanoic acid."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "62.1 % C, 10.3 % H, 27.6 % O, M = 58?",
   "back": "C₃H₆O; I = 1; 9 constitutional isomers."
  }
 ],
 "deeper": [],
 "resources": [
  {
   "note": "On this site",
   "title": "Introduction: carbon, hybridization and formulas",
   "url": "#/lecture/chem1-org-intro",
   "kind": "Lecture",
   "why": "The lecture this tutorial practises.",
   "img": "icons/icon-512.png"
  },
  {
   "note": "On this site",
   "title": "IUPAC nomenclature",
   "url": "#/lecture/chem1-org-nomenclature",
   "kind": "Lecture",
   "why": "The lecture this tutorial practises.",
   "img": "icons/icon-512.png"
  },
  {
   "note": "On this site",
   "title": "Isomerism, projections and conformations",
   "url": "#/lecture/chem1-org-isomerism",
   "kind": "Lecture",
   "why": "The lecture this tutorial practises.",
   "img": "icons/icon-512.png"
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Tutorial series 1 (Prof. T. Ouchbani, 2025-2026)",
   "url": "https://drive.google.com/file/d/15Q6nC3_ZiQzo2QBJD-vMdLrNtaWxpZcH/view?usp=drivesdk"
  },
  {
   "name": "Tutorial series 1 solutions (Prof. T. Ouchbani, 2025-2026)",
   "url": "https://drive.google.com/file/d/1yd5jh_A7Q8GF5GjHUhfk8hHkVV_YFsFH/view?usp=drivesdk"
  }
 ],
 "verified": "5 Dec 2026"
};
SINA.lectures["chem1-org-tutorial-2"] = {
 "id": "chem1-org-tutorial-2",
 "subject": "chem1",
 "group": "Tutorials",
 "title": "Tutorial 2: stereochemistry",
 "sourceFile": "Tutorial series 2 and solutions - Organic Chemistry (2025-2026) (Organic Chemistry, Prof. Tarik Ouchbani)",
 "sourceUrl": "https://drive.google.com/file/d/1dNGkDZajaEb9TAJyWbLw7bygHhqsokMJ/view?usp=drivesdk",
 "buildNote": "<strong>Built from tutorial series 2 and its written solutions.</strong> Lectures: <a href='#/lecture/chem1-org-isomerism'>Isomerism, projections and conformations</a> and <a href='#/lecture/chem1-org-stereochemistry'>Stereochemistry: E/Z, chirality and R/S</a>. Every molecule in this series is a drawing, so the final answers that depend on how a drawing is oriented are not turned into questions, see the PDF: exercise 1, the R/S result of each molecule (molecule 1 is S, molecule 2 is 2R,3S, molecule 3 illegible); exercise 2, which drawing is A and which is B; exercise 3, the erythro/threo label of each threonine isomer; exercise 4, all but the worked example; exercise 5 (cis/trans of the rings); exercise 6, whether each Newman projection is eclipsed or staggered; exercise 7, the aR/aS result for each drawing (spirane aR, allene aS). The rankings and rules behind them are covered. <a href='https://drive.google.com/file/d/1yMEipqy29cbE2a0K2Dbd-ZKrIfB_kFUE/view?usp=drivesdk' target='_blank' rel='noopener'>Solutions PDF</a>. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s1",
   "title": "Exercise 1: CIP ranking and R/S",
   "html": "<p>Rank by the atomic number of the first atom; on a tie, compare the next atoms; a multiple bond counts as duplicated atoms (C=O → C with O, O; C≡N → C with N, N, N). With group 4 on the hashed wedge, 1 → 2 → 3 clockwise is R, counterclockwise S; if group 4 is toward you (or the solution 'eclipses H behind C*'), reverse or rotate first.</p><p>Molecule 1 carries OH, CH<sub>2</sub>Cl, CH<sub>3</sub> and H. First atoms: O (8), C (6), C (6), H (1), so OH = 1 and H = 4. CH<sub>2</sub>Cl against CH<sub>3</sub>: next atoms (Cl, H, H) beat (H, H, H), so CH<sub>2</sub>Cl = 2, CH<sub>3</sub> = 3. The drawing gives S. Molecule 2 has two chiral carbons and comes out 2R,3S.</p>"
  },
  {
   "id": "s2",
   "title": "Exercise 2: optical activity versus meso",
   "html": "<p>Compound A is not superimposable on its mirror image: chiral, optically active, one of a pair of enantiomers. Compound B has a plane of symmetry: it is superimposable on its mirror image and optically inactive, the meso form. The solution concludes that a molecule with an element of symmetry (point, axis or plane) is achiral; precisely, a mirror plane or a centre of symmetry makes it achiral, while a rotation axis alone does not (trans-1,2-dimethylcyclopropane has one and is chiral). Optical activity is measured with a polarimeter.</p>"
  },
  {
   "id": "s3",
   "title": "Exercise 3: the stereoisomers of threonine",
   "html": "<p>Threonine, CH<sub>3</sub>–CH(OH)–CH(NH<sub>2</sub>)–COOH, has two chiral carbons, C2 (bearing NH<sub>2</sub>) and C3 (bearing OH), so 2<sup>2</sup> = <strong>4 stereoisomers</strong>: I (2R,3R), II (2S,3S), III (2R,3S), IV (2S,3R).</p><table><thead><tr><th scope='col'>Relationship</th><th scope='col'>Pairs</th></tr></thead><tbody><tr><th scope='row'>Enantiomers (2 couples)</th><td>I/II, III/IV</td></tr><tr><th scope='row'>Diastereoisomers (4 couples)</th><td>I/III, I/IV, II/III, II/IV</td></tr></tbody></table><p>The erythro/threo labels are on the drawings (see the PDF). Rule of thumb: in the Fischer projection, erythro has the OH and NH<sub>2</sub> on the same side, threo on opposite sides.</p>"
  },
  {
   "id": "s4",
   "title": "Exercise 4: Z/E",
   "html": "<p>Rank the two groups on each double-bond carbon; rank-1 groups together = Z, opposite = E. Worked example: C<sub>2</sub>H<sub>5</sub> &gt; CH<sub>3</sub> on one carbon and Cl &gt; CHO on the other; the drawing places them on opposite sides, so <strong>E</strong>. HOOC–CH=CH–COOH: maleic acid is <strong>Z</strong>, fumaric acid <strong>E</strong>.</p>"
  },
  {
   "id": "s5",
   "title": "Exercise 5: cis/trans in rings",
   "html": "<p>With an OH and a CH<sub>3</sub> on two ring carbons: both on the same face = cis, on opposite faces = trans. The ring drawings are in the PDF.</p>"
  },
  {
   "id": "s6",
   "title": "Exercise 6: Newman, Fischer and D/L",
   "html": "<p><strong>Newman</strong>: the front carbon is a point, the rear carbon a circle, each with its three substituents; the first molecule (threonine-like) is drawn eclipsed, the second (sugar-like) staggered.</p><p><strong>Fischer</strong>: chain vertical with the most oxidized group at the top; bonds coming toward you go horizontal, bonds going away vertical; remove the drawn carbon.</p><p><strong>D/L</strong>: for the amino acid, the NH<sub>2</sub> of the first chiral carbon under the COOH is on the left, so <strong>L</strong>. For the sugar, the OH of the last chiral carbon (at the bottom) is on the right, so <strong>D</strong>.</p>"
  },
  {
   "id": "s7",
   "title": "Exercise 7: chirality axes",
   "html": "<p>Draw the molecule as a Newman projection along the axis. Rank the two groups of the front carbon (1, 2) and of the rear carbon (1′, 2′) separately by CIP, then follow 1 → 2 → 1′: clockwise = aR, counterclockwise = aS. Spirane: HO &gt; CH<sub>3</sub> on one end, Br &gt; H on the other; result aR. Allene (ClCH<sub>2</sub>, C<sub>2</sub>H<sub>5</sub>, Cl, CH<sub>3</sub>): aS.</p>"
  }
 ],
 "exam": [
  "CIP: first atom by atomic number; ties → next atoms; C=O = (O, O).",
  "OH > CH₂Cl > CH₃ > H.",
  "Mirror plane or centre of symmetry → achiral (a rotation axis alone is not enough); meso = optically inactive.",
  "Threonine: 2 chiral carbons → 4 stereoisomers; 2 enantiomer pairs, 4 diastereoisomer pairs.",
  "Maleic acid Z, fumaric acid E.",
  "Newman: front point, rear circle.",
  "Amino acid NH₂ left → L; sugar last OH right → D.",
  "Chirality axis: rank each end separately; 1 → 2 → 1′ clockwise = aR."
 ],
 "mcqs": [
  {
   "q": "Exercise 1: rank OH, CH₂Cl, CH₃ and H on the chiral carbon of molecule 1.",
   "options": [
    "OH > CH₂Cl > CH₃ > H",
    "OH > CH₃ > CH₂Cl > H",
    "CH₂Cl > CH₃ > OH > H",
    "CH₂Cl > OH > CH₃ > H"
   ],
   "answer": 0,
   "why": "O (Z = 8) ranks 1; the C tie breaks at the next atoms, (Cl, H, H) over (H, H, H); H is 4 (solution slide 4).",
   "notes": [
    "O first; Cl breaks the C tie.",
    "Next atoms (Cl, H, H) beat (H, H, H).",
    "O outranks both carbons.",
    "Compare first atoms: O beats C."
   ],
   "tags": [
    "CIP",
    "ranking"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    null,
    "ties-ignored",
    "group-size",
    "group-size"
   ],
   "whyNot": [
    null,
    "Next atoms (Cl, H, H) beat (H, H, H).",
    "O outranks both carbons.",
    "Compare first atoms: O beats C."
   ]
  },
  {
   "q": "Exercise 1: by the solution's rule, a C≡N group is read as a carbon attached to:",
   "options": [
    "Nitrogen and two hydrogens",
    "Two nitrogens",
    "Three nitrogens",
    "One nitrogen"
   ],
   "answer": 2,
   "why": "Multiple bonds count as duplicated atoms: C≡N is read as C attached to N, N, N (solution slide 2).",
   "notes": [
    "The duplicates are N, not H.",
    "A triple bond is duplicated three times: N, N, N.",
    "A triple bond counts three times.",
    "Multiple bonds are duplicated."
   ],
   "tags": [
    "CIP",
    "multiple-bonds"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "multiple-bond-once",
    "multiple-bond-once",
    null,
    "multiple-bond-once"
   ],
   "whyNot": [
    "The duplicates are N, not H.",
    "A triple bond is duplicated three times: N, N, N.",
    null,
    "Multiple bonds are duplicated."
   ]
  },
  {
   "q": "Exercise 1: when the H on the chiral carbon points toward you, the solution's approach is to:",
   "options": [
    "Rank H first",
    "Give up: no configuration exists",
    "Read 1 → 2 → 3 directly as drawn",
    "Rotate it, or read and reverse"
   ],
   "answer": 3,
   "why": "Viewed with group 4 toward you, every direction is reversed: rotate first, or read and take the opposite (solution slides 3, 6 and 7).",
   "notes": [
    "H has the lowest atomic number, so it stays rank 4 whatever its direction.",
    "It can always be assigned.",
    "That gives the wrong answer.",
    "Group 4 must point away to read directly."
   ],
   "tags": [
    "R-S",
    "eclipsed-H"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "h-lowest",
    "cannot-assign",
    "group4-toward",
    null
   ],
   "whyNot": [
    "H has the lowest atomic number, so it stays rank 4 whatever its direction.",
    "It can always be assigned.",
    "That gives the wrong answer.",
    null
   ]
  },
  {
   "q": "Exercise 2: a compound with two stereocentres and an internal plane of symmetry is:",
   "options": [
    "Meso, optically inactive",
    "A racemic mixture",
    "An E isomer",
    "Chiral, optically active"
   ],
   "answer": 0,
   "why": "An internal mirror plane makes the compound superimposable on its mirror image: meso, optically inactive (solution slide 10).",
   "notes": [
    "Superimposable on its mirror image.",
    "A racemate is a mixture of two compounds.",
    "E/Z is about double bonds.",
    "A symmetry plane rules out chirality."
   ],
   "tags": [
    "meso",
    "symmetry"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "meso-racemate",
    "geometric-optical",
    "symmetry-chiral"
   ],
   "whyNot": [
    null,
    "A racemate is a mixture of two compounds.",
    "E/Z is about double bonds.",
    "A symmetry plane rules out chirality."
   ]
  },
  {
   "q": "Exercise 2: optical activity is measured with:",
   "options": [
    "A pH meter",
    "A polarimeter",
    "A mass spectrometer",
    "An elemental analyzer"
   ],
   "answer": 1,
   "why": "A polarimeter measures how far a sample rotates plane-polarized light (solution slide 8).",
   "notes": [
    "A pH meter measures acidity, not optical rotation.",
    "Measures rotation of plane-polarized light.",
    "A mass spectrometer gives molar mass, not optical rotation.",
    "An elemental analyzer gives composition, not optical rotation."
   ],
   "tags": [
    "optical-activity",
    "polarimeter"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "technique-swap",
    null,
    "technique-swap",
    "technique-swap"
   ],
   "whyNot": [
    "A pH meter measures acidity, not optical rotation.",
    null,
    "A mass spectrometer gives molar mass, not optical rotation.",
    "An elemental analyzer gives composition, not optical rotation."
   ]
  },
  {
   "q": "Exercise 3: how many stereoisomers does threonine, CH₃–CH(OH)–CH(NH₂)–COOH, have?",
   "options": [
    "8",
    "2",
    "3",
    "4"
   ],
   "answer": 3,
   "why": "Two chiral carbons give 2² = 4 stereoisomers (solution slide 11).",
   "notes": [
    "That needs three centres.",
    "That is one chiral carbon.",
    "Threonine has no meso form: its two centres carry different groups.",
    "Two chiral carbons: 2²."
   ],
   "tags": [
    "threonine",
    "2n-rule"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "multiply-not-power",
    "multiply-not-power",
    "meso-overused",
    null
   ],
   "whyNot": [
    "That needs three centres.",
    "That is one chiral carbon.",
    "Threonine has no meso form: its two centres carry different groups.",
    null
   ]
  },
  {
   "q": "Exercise 3: which carbons of threonine are chiral?",
   "options": [
    "C3 and C4",
    "C2 and C3",
    "C1 and C2",
    "Only C2"
   ],
   "answer": 1,
   "why": "C2 carries H, NH₂, COOH and CH(OH)CH₃; C3 carries H, OH, CH₃ and CH(NH₂)COOH: four different groups each (solution slide 11).",
   "notes": [
    "C4 is the CH₃ carbon with three identical H, so it is not chiral.",
    "C2: H, NH₂, COOH, CH(OH)CH₃. C3: H, OH, CH₃, CH(NH₂)COOH.",
    "C1 is the COOH carbon, sp².",
    "C3 also has four different groups."
   ],
   "tags": [
    "threonine",
    "chiral-carbon"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "two-same-chiral",
    null,
    "sp2-chiral",
    "count-centres"
   ],
   "whyNot": [
    "C4 is the CH₃ carbon with three identical H, so it is not chiral.",
    null,
    "C1 is the COOH carbon, sp².",
    "C3 also has four different groups."
   ]
  },
  {
   "q": "Exercise 3: threonine isomers 2R,3R and 2S,3S are:",
   "options": [
    "Identical",
    "Diastereoisomers",
    "Conformers",
    "Enantiomers"
   ],
   "answer": 3,
   "why": "Both centres inverted gives the mirror image: enantiomers, couple I/II (solution slide 12).",
   "notes": [
    "Threonine has no meso form.",
    "Diastereoisomers differ at some centres, not all; here both centres differ.",
    "Configurations do not change by rotation.",
    "Both centres inverted."
   ],
   "tags": [
    "threonine",
    "enantiomers"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "meso-overused",
    "enantiomer-diastereomer",
    "conformer-config",
    null
   ],
   "whyNot": [
    "Threonine has no meso form.",
    "Diastereoisomers differ at some centres, not all; here both centres differ.",
    "Configurations do not change by rotation.",
    null
   ]
  },
  {
   "q": "Exercise 3: threonine isomers 2R,3R and 2S,3R are:",
   "options": [
    "Constitutional isomers",
    "Identical",
    "Diastereoisomers",
    "Enantiomers"
   ],
   "answer": 2,
   "why": "Only C2 differs, so they are not mirror images: diastereoisomers, couple I/IV (solution slide 12).",
   "notes": [
    "Connectivity is the same.",
    "One centre differs, so they are different stereoisomers, not the same compound.",
    "Only C2 differs.",
    "The enantiomer of 2R,3R is 2S,3S."
   ],
   "tags": [
    "threonine",
    "diastereoisomers"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "stereo-constitutional",
    "meso-overused",
    null,
    "enantiomer-diastereomer"
   ],
   "whyNot": [
    "Connectivity is the same.",
    "One centre differs, so they are different stereoisomers, not the same compound.",
    null,
    "The enantiomer of 2R,3R is 2S,3S."
   ]
  },
  {
   "q": "Exercise 3: how many couples of diastereoisomers do the four threonine isomers form?",
   "options": [
    "2",
    "3",
    "6",
    "4"
   ],
   "answer": 3,
   "why": "4 isomers make 6 pairs; 2 are enantiomer pairs, so 4 are diastereoisomer pairs (solution slide 12).",
   "notes": [
    "Two is the number of enantiomer couples.",
    "4 isomers make 6 pairs; minus 2 enantiomer pairs leaves 4, not 3.",
    "Six is all pairs; two of them are enantiomers.",
    "I/III, I/IV, II/III, II/IV."
   ],
   "tags": [
    "diastereoisomers",
    "count"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "enantiomer-diastereomer",
    "all-pairs",
    "all-pairs",
    null
   ],
   "whyNot": [
    "Two is the number of enantiomer couples.",
    "4 isomers make 6 pairs; minus 2 enantiomer pairs leaves 4, not 3.",
    "Six is all pairs; two of them are enantiomers.",
    null
   ],
   "followUps": {
    "2": [
     {
      "q": "Four stereoisomers form how many pairs in total, and how many of those are enantiomers?",
      "options": [
       "4 pairs, 4 enantiomer pairs",
       "8 pairs, 2 enantiomer pairs",
       "6 pairs, 2 enantiomer pairs",
       "6 pairs, 4 enantiomer pairs"
      ],
      "answer": 2,
      "why": "4 × 3 / 2 = 6 pairs; 2 are mirror images, 4 are diastereoisomers (solution slide 12)."
     }
    ]
   }
  },
  {
   "q": "Exercise 4: on the worked alkene, which groups rank 1?",
   "options": [
    "C₂H₅ and Cl",
    "CH₃ and CHO",
    "CH₃ and Cl",
    "C₂H₅ and CHO"
   ],
   "answer": 0,
   "why": "C₂H₅ beats CH₃ at the next atoms; Cl (Z = 17) beats the C of CHO (solution slide 14).",
   "notes": [
    "C₂H₅ > CH₃; Cl > CHO.",
    "The lower-ranked groups.",
    "C₂H₅ beats CH₃ at the next atoms.",
    "Cl (Z = 17) beats the C of CHO."
   ],
   "tags": [
    "CIP",
    "E-Z"
   ],
   "level": "application",
   "sec": "s4",
   "miss": [
    null,
    "order-inverted",
    "ties-ignored",
    "group-size"
   ],
   "whyNot": [
    null,
    "The lower-ranked groups.",
    "C₂H₅ beats CH₃ at the next atoms.",
    "Cl (Z = 17) beats the C of CHO."
   ]
  },
  {
   "q": "Exercise 4: fumaric acid, HOOC–CH=CH–COOH with the COOH groups on opposite sides, is:",
   "options": [
    "Z",
    "E",
    "cis",
    "Meso"
   ],
   "answer": 1,
   "why": "Rank-1 COOH groups on opposite sides of the double bond: E (solution slide 15).",
   "notes": [
    "That is maleic acid.",
    "Rank-1 COOH groups opposite.",
    "Opposite sides would be trans.",
    "Fumaric acid has no stereocentre, so it cannot be meso."
   ],
   "tags": [
    "maleic-fumaric"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "e-z-swap",
    null,
    "cis-trans-swap",
    "geometric-optical"
   ],
   "whyNot": [
    "That is maleic acid.",
    null,
    "Opposite sides would be trans.",
    "Fumaric acid has no stereocentre, so it cannot be meso."
   ]
  },
  {
   "q": "Exercise 6: in a Newman projection, the carbon toward you is drawn as:",
   "options": [
    "A circle",
    "A point",
    "A cross",
    "A wedge"
   ],
   "answer": 1,
   "why": "Newman convention: carbon toward you = point, carbon behind = circle (solution slide 17).",
   "notes": [
    "The circle is the rear carbon.",
    "The rear carbon is a circle.",
    "Fischer projections use a cross.",
    "Cram projections use wedges."
   ],
   "tags": [
    "newman-projection"
   ],
   "level": "recall",
   "sec": "s6",
   "miss": [
    "newman-swap",
    null,
    "projection-swap",
    "projection-swap"
   ],
   "whyNot": [
    "The circle is the rear carbon.",
    null,
    "Fischer projections use a cross.",
    "Cram projections use wedges."
   ]
  },
  {
   "q": "Exercise 6: in the Fischer projection of the amino acid, the NH₂ on the chiral carbon under the COOH is on the left. The configuration is:",
   "options": [
    "D",
    "S",
    "(−)",
    "L"
   ],
   "answer": 3,
   "why": "In the Fischer projection of an amino acid, NH₂ on C2 to the left means L (solution slide 24).",
   "notes": [
    "D would have NH₂ on the right.",
    "R/S is a different system.",
    "D/L does not give the sign of rotation.",
    "NH₂ left = L."
   ],
   "tags": [
    "D-L",
    "amino-acids"
   ],
   "level": "application",
   "sec": "s6",
   "miss": [
    "d-l-swap",
    "dl-rs-same",
    "d-equals-plus",
    null
   ],
   "whyNot": [
    "D would have NH₂ on the right.",
    "R/S is a different system.",
    "D/L does not give the sign of rotation.",
    null
   ]
  },
  {
   "q": "Exercise 6: in the Fischer projection of the sugar, the OH of the last asymmetric carbon is on the right. The configuration is:",
   "options": [
    "D",
    "Cannot tell without C2",
    "R",
    "L"
   ],
   "answer": 0,
   "why": "For a sugar, OH on the last asymmetric carbon to the right means D (solution slide 25).",
   "notes": [
    "Last OH right = D.",
    "C2 is not the reference carbon.",
    "R/S is a different system.",
    "L would be on the left."
   ],
   "tags": [
    "D-L",
    "sugars"
   ],
   "level": "application",
   "sec": "s6",
   "miss": [
    null,
    "reference-carbon",
    "dl-rs-same",
    "d-l-swap"
   ],
   "whyNot": [
    null,
    "C2 is not the reference carbon.",
    "R/S is a different system.",
    "L would be on the left."
   ]
  },
  {
   "q": "Exercise 7: to assign a chirality axis, the solution:",
   "options": [
    "Ranks each end separately, then 1 → 2 → 1′",
    "Ranks all four groups together in a single CIP list",
    "Looks for a chiral carbon",
    "Uses the D/L rule"
   ],
   "answer": 0,
   "why": "Rank the two groups on each end of the axis separately, then follow 1 → 2 → 1′ in a Newman view (solution slide 26).",
   "notes": [
    "In a Newman view along the axis.",
    "The ends are ranked separately.",
    "Allenes and spiranes have none.",
    "D/L is for Fischer projections."
   ],
   "tags": [
    "aR-aS",
    "method"
   ],
   "level": "recall",
   "sec": "s7",
   "miss": [
    null,
    "axis-ranking",
    "allene-centre",
    "dl-rs-same"
   ],
   "whyNot": [
    null,
    "The ends are ranked separately.",
    "Allenes and spiranes have none.",
    "D/L is for Fischer projections."
   ]
  },
  {
   "q": "Exercise 7: on the spirane, which groups rank 1 on each end?",
   "options": [
    "HO and H",
    "CH₃ and Br",
    "HO and Br",
    "CH₃ and H"
   ],
   "answer": 2,
   "why": "HO (O, Z = 8) beats CH₃ (C, Z = 6), and Br (Z = 35) beats H (Z = 1) (solution slide 26).",
   "notes": [
    "Br (Z = 35) beats H (Z = 1) on that end.",
    "HO (O, Z = 8) beats CH₃ (C, Z = 6) on that end.",
    "HO > CH₃; Br > H.",
    "CH₃ and H are the lower-ranked group on each end."
   ],
   "tags": [
    "aR-aS",
    "CIP"
   ],
   "level": "recall",
   "sec": "s7",
   "miss": [
    "order-inverted",
    "group-size",
    null,
    "order-inverted"
   ],
   "whyNot": [
    "Br (Z = 35) beats H (Z = 1) on that end.",
    "HO (O, Z = 8) beats CH₃ (C, Z = 6) on that end.",
    null,
    "CH₃ and H are the lower-ranked group on each end."
   ]
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "CH₂Cl versus CH₃ in CIP?",
   "back": "CH₂Cl wins at the next atoms: (Cl, H, H) > (H, H, H)."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "A molecule with a mirror plane or a centre of symmetry is…?",
   "back": "Achiral, optically inactive (meso if it has stereocentres). A rotation axis alone does not make it achiral."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Threonine stereoisomers?",
   "back": "4: 2R3R, 2S3S, 2R3S, 2S3R; enantiomers I/II and III/IV; 4 diastereoisomer pairs."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Maleic and fumaric acid?",
   "back": "Maleic Z, fumaric E."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "D/L in Fischer projections?",
   "back": "Amino acid: NH₂ of C2 left = L. Sugar: OH of last chiral carbon right = D."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "aR/aS?",
   "back": "Rank each end separately; 1 → 2 → 1′ clockwise aR, counterclockwise aS."
  }
 ],
 "deeper": [],
 "resources": [
  {
   "note": "On this site",
   "title": "Isomerism, projections and conformations",
   "url": "#/lecture/chem1-org-isomerism",
   "kind": "Lecture",
   "why": "The lecture this tutorial practises.",
   "img": "icons/icon-512.png"
  },
  {
   "note": "On this site",
   "title": "Stereochemistry: E/Z, chirality and R/S",
   "url": "#/lecture/chem1-org-stereochemistry",
   "kind": "Lecture",
   "why": "The lecture this tutorial practises.",
   "img": "icons/icon-512.png"
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Tutorial series 2 (Prof. T. Ouchbani, 2025-2026)",
   "url": "https://drive.google.com/file/d/1dNGkDZajaEb9TAJyWbLw7bygHhqsokMJ/view?usp=drivesdk"
  },
  {
   "name": "Tutorial series 2 solutions (Prof. T. Ouchbani, 2025-2026)",
   "url": "https://drive.google.com/file/d/1yMEipqy29cbE2a0K2Dbd-ZKrIfB_kFUE/view?usp=drivesdk"
  }
 ],
 "verified": "5 Dec 2026"
};
SINA.lectures["chem1-org-tutorial-3"] = {
 "id": "chem1-org-tutorial-3",
 "subject": "chem1",
 "group": "Tutorials",
 "title": "Tutorial 3: electronic effects, acidity and basicity",
 "sourceFile": "Tutorial series 3 and solutions - Organic Chemistry (2025-2026) (Organic Chemistry, Prof. Tarik Ouchbani)",
 "sourceUrl": "https://drive.google.com/file/d/1zXwCPLmcuQut44sGrevnk2RgaQ-pN5Db/view?usp=drivesdk",
 "buildNote": "<strong>Built from tutorial series 3 and its written solutions.</strong> Lecture: <a href='#/lecture/chem1-org-effects-reactions'>Electronic effects and reaction mechanisms</a>. The series sheet is all drawings; the questions here follow what the solutions state. Not turned into questions, see the PDF: exercise 1, the δ+/δ− marks on each bold group; exercise 2, the limiting forms of the two dienes; exercise 3, which compounds were given; exercise 6, which number is which ion. <a href='https://drive.google.com/file/d/105YbU0B-kpLlZDp0kKWrbtnQyHnZNWC7/view?usp=drivesdk' target='_blank' rel='noopener'>Solutions PDF</a>. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s1",
   "title": "Exercise 1: direction of the effects",
   "html": "<p>+I groups (alkyls, metals) push electrons along σ bonds; −I atoms (F, Cl, Br, I, O, N) pull them. +M groups release electrons into a conjugated system; −M groups withdraw them. Partial charges follow: the atom that gains density is δ−, the one that loses it δ+. If a group shows both effects, the mesomeric one decides.</p>"
  },
  {
   "id": "s2",
   "title": "Exercise 2: limiting (mesomeric) forms",
   "html": "<p>Each conjugated structure is written as its set of limiting forms, moving π electrons or lone pairs one step at a time. The two dienes give 2 forms each. Phenol-type rings (–OH, +M) give <strong>5</strong> limiting forms with negative charge on the ortho and para carbons, so electrophilic substitution goes <strong>ortho and para</strong>. Nitrobenzene-type rings (–NO<sub>2</sub>, −M) give <strong>5</strong> forms with positive charge on ortho and para, leaving <strong>meta</strong> as the least-depleted site for an electrophile.</p>"
  },
  {
   "id": "s3",
   "title": "Exercise 3: tautomers",
   "html": "<p>Tautomers interconvert by moving one hydrogen between two atoms. Ketone ⇌ enol: CH<sub>3</sub>–CO–CH<sub>3</sub> ⇌ CH<sub>2</sub>=C(OH)–CH<sub>3</sub>. Imine ⇌ enamine: CH<sub>3</sub>–C(=NH)–CH<sub>3</sub> ⇌ CH<sub>2</sub>=C(NH<sub>2</sub>)–CH<sub>3</sub>.</p>"
  },
  {
   "id": "s4",
   "title": "Exercise 4: acids and bases",
   "html": "<p>A carboxylic acid ionizes: R–COOH + H<sub>2</sub>O ⇌ R–COO<sup>−</sup> + H<sub>3</sub>O<sup>+</sup>; K<sub>a</sub> = [RCOO<sup>−</sup>][H<sub>3</sub>O<sup>+</sup>]/[RCOOH], pK<sub>a</sub> = −log K<sub>a</sub>. The more it dissociates, the higher K<sub>a</sub> and the lower pK<sub>a</sub>.</p><table><thead><tr><th scope='col'>Acid</th><th scope='col'>Effect of R</th><th scope='col'>O–H bond</th><th scope='col'>pKa</th></tr></thead><tbody><tr><th scope='row'>ClCH<sub>2</sub>COOH</th><td>Cl is −I: pulls electrons</td><td>depleted, highly polarized, easy to break</td><td>2.85 (stronger)</td></tr><tr><th scope='row'>CH<sub>3</sub>COOH</th><td>CH<sub>3</sub> is +I: pushes electrons</td><td>enriched, less polarized, harder to break</td><td>4.75 (weaker)</td></tr></tbody></table><p>Amines are bases through the nitrogen lone pair: R<sub>3</sub>N + H<sub>2</sub>O ⇌ R<sub>3</sub>NH<sup>+</sup> + OH<sup>−</sup>. Alkyl groups (+I) enrich the lone pair; in aniline the lone pair is delocalized into the ring (+M) and less available. So an alkylamine is more basic than aniline: CH<sub>3</sub>NH<sub>2</sub> &gt; NH<sub>3</sub> &gt; C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub>; and among alkylamines NH<sub>3</sub> &lt; R<sub>3</sub>N &lt; RNH<sub>2</sub> &lt; R<sub>2</sub>NH.</p>"
  },
  {
   "id": "s5",
   "title": "Exercise 5: acidic hydrogens",
   "html": "<p>A hydrogen on the carbon next to (alpha to) C=O or C≡N is acidic for two reasons: the group's −I effect makes that H δ+, and the anion left behind is stabilized by the mesomeric effect (an <strong>enolate</strong> for carbonyls). Strong bases remove it: sodium ethanolate C<sub>2</sub>H<sub>5</sub>ONa, NaH, KH, sodium amide NaNH<sub>2</sub>, LDA (lithium diisopropylamide).</p><p>Examples from the solution: ketone + NaH → sodium enolate + H<sub>2</sub>; aldehyde + KH → potassium enolate + H<sub>2</sub>; CH<sub>3</sub>–C≡N + LDA → <sup>−</sup>CH<sub>2</sub>–C≡N Li<sup>+</sup>.</p>"
  },
  {
   "id": "s6",
   "title": "Exercise 6: carbocations and carbanions",
   "html": "<p>Carbocations: the solution ranks a mesomerically stabilized cation first, then tertiary (three +I), secondary, primary. The more the positive charge is delocalized, the more stable and the less reactive the ion. One refinement: resonance alone puts the parent allyl cation, CH<sub>2</sub>=CH–CH<sub>2</sub><sup>+</sup>, only at about the level of a secondary cation; the most stable are cations that combine both effects, such as a tertiary allylic (CH<sub>3</sub>)<sub>2</sub>C<sup>+</sup>–CH=CH<sub>2</sub> or a tertiary benzylic cation.</p><p>Carbanions, decreasing stability: Cl<sub>2</sub>CH<sup>−</sup> (two −I) &gt; ClCH<sub>2</sub><sup>−</sup> (one −I) &gt; CH<sub>3</sub>CH<sub>2</sub><sup>−</sup> (destabilized by +I).</p>"
  }
 ],
 "exam": [
  "+I alkyls and metals; −I halogens, O, N; mesomeric beats inductive.",
  "Phenol: 5 limiting forms, ortho/para. Nitrobenzene: 5 forms, meta.",
  "Ketone ⇌ enol; imine ⇌ enamine.",
  "Lower pKa = stronger acid. ClCH₂COOH 2.85 vs CH₃COOH 4.75.",
  "Alkylamine > NH₃ > aniline; NH₃ < R₃N < RNH₂ < R₂NH.",
  "α-H acidic: −I of C=O/C≡N + mesomeric stabilization of the anion.",
  "Strong bases: NaOEt, NaH, KH, NaNH₂, LDA.",
  "Carbocations: tertiary allylic/benzylic > 3° > 2° ≈ parent allyl > 1°. Carbanions: Cl₂CH⁻ > ClCH₂⁻ > CH₃CH₂⁻."
 ],
 "mcqs": [
  {
   "q": "Exercise 1: an alkyl group bonded to a carbon chain shows:",
   "options": [
    "A +I effect, donating electrons",
    "A −I effect, attracting electrons",
    "No effect at all",
    "A −M effect"
   ],
   "answer": 0,
   "why": "Alkyl groups push σ electrons along the chain: +I donors (solution slide 7).",
   "notes": [
    "Alkyls push density along σ bonds.",
    "That is halogens, O, N.",
    "Alkyl groups have a +I effect: they donate.",
    "Alkyls have no π system to withdraw into."
   ],
   "tags": [
    "+I",
    "-I"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "plus-minus-swap",
    "no-delocalization",
    "inductive-mesomeric-swap"
   ],
   "whyNot": [
    null,
    "That is halogens, O, N.",
    "Alkyl groups have a +I effect: they donate.",
    "Alkyls have no π system to withdraw into."
   ]
  },
  {
   "q": "Exercise 1: an –OH on a benzene ring is −I and +M. Overall it acts as:",
   "options": [
    "A donor, because the mesomeric effect has priority",
    "A donor only through σ bonds",
    "An acceptor, because oxygen is electronegative",
    "Neither: the effects cancel"
   ],
   "answer": 0,
   "why": "–OH is −I but +M, and the mesomeric effect has priority, so overall it donates (solution slide 5).",
   "notes": [
    "Lone pair into the ring.",
    "Donation is through π, mesomeric.",
    "Inductive loses to mesomeric.",
    "They do not cancel: the mesomeric effect has priority, so OH donates."
   ],
   "tags": [
    "mesomeric-vs-inductive"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    "inductive-mesomeric-swap",
    "inductive-wins",
    "inductive-wins"
   ],
   "whyNot": [
    null,
    "Donation is through π, mesomeric.",
    "Inductive loses to mesomeric.",
    "They do not cancel: the mesomeric effect has priority, so OH donates."
   ]
  },
  {
   "q": "Exercise 2: how many limiting forms does the solution write for the phenol-type ring?",
   "options": [
    "6",
    "5",
    "2",
    "3"
   ],
   "answer": 1,
   "why": "Two Kekulé forms plus three with the negative charge on ortho, para and the other ortho: 5 forms (solution slide 11).",
   "notes": [
    "The solution draws 5 forms: two Kekulé plus three with charge on o, p, o′.",
    "Solution slide 11.",
    "Two is for the dienes.",
    "Lone-pair donation adds forms beyond the two Kekulé ones."
   ],
   "tags": [
    "mesomeric-forms",
    "phenol"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "forms-count",
    null,
    "forms-count",
    "forms-count"
   ],
   "whyNot": [
    "The solution draws 5 forms: two Kekulé plus three with charge on o, p, o′.",
    null,
    "Two is for the dienes.",
    "Lone-pair donation adds forms beyond the two Kekulé ones."
   ]
  },
  {
   "q": "Exercise 2: from phenol's limiting forms, electrophilic substitution takes place at:",
   "options": [
    "Ipso, replacing OH",
    "The oxygen only",
    "Ortho and para",
    "Meta"
   ],
   "answer": 2,
   "why": "Phenol's limiting forms put negative charge on ortho and para, where the electrophile attacks (solution slide 11).",
   "notes": [
    "Not what the solution concludes.",
    "The ring carbons react.",
    "Negative charge sits there.",
    "Meta is for −M groups."
   ],
   "tags": [
    "phenol",
    "ortho-para"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "ipso",
    "no-delocalization",
    null,
    "meta-op-swap"
   ],
   "whyNot": [
    "Not what the solution concludes.",
    "The ring carbons react.",
    null,
    "Meta is for −M groups."
   ]
  },
  {
   "q": "Exercise 2: from nitrobenzene's limiting forms, electrophilic substitution takes place at:",
   "options": [
    "Meta",
    "Ortho and para",
    "The nitrogen",
    "All positions equally"
   ],
   "answer": 0,
   "why": "Nitrobenzene's forms put positive charge on ortho and para, so the electrophile goes meta (solution slide 12).",
   "notes": [
    "Ortho and para carry δ+.",
    "They are electron-depleted.",
    "Substitution happens on ring carbons; nitrogen is not a ring position.",
    "−M depletes ortho and para more."
   ],
   "tags": [
    "nitrobenzene",
    "meta"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    null,
    "meta-op-swap",
    "no-delocalization",
    "meta-op-swap"
   ],
   "whyNot": [
    null,
    "They are electron-depleted.",
    "Substitution happens on ring carbons; nitrogen is not a ring position.",
    "−M depletes ortho and para more."
   ]
  },
  {
   "q": "Exercise 3: the enol tautomer of acetone, CH₃COCH₃, is:",
   "options": [
    "CH₂=CH–O–CH₃",
    "CH₂=C(OH)CH₃",
    "CH₃CH₂CHO",
    "CH₃CH(OH)CH₃"
   ],
   "answer": 1,
   "why": "Moving the α-H from carbon to oxygen turns the ketone into the enol CH₂=C(OH)CH₃ (solution slide 13).",
   "notes": [
    "That is an ether; the skeleton changed.",
    "H moves from carbon to oxygen.",
    "That is propanal, a different compound.",
    "That is propan-2-ol: two H added."
   ],
   "tags": [
    "tautomerism",
    "keto-enol"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "tautomer-function",
    null,
    "tautomer-function",
    "tautomer-reduction"
   ],
   "whyNot": [
    "That is an ether; the skeleton changed.",
    null,
    "That is propanal, a different compound.",
    "That is propan-2-ol: two H added."
   ]
  },
  {
   "q": "Exercise 3: an imine is in tautomeric equilibrium with:",
   "options": [
    "An amide",
    "A nitrile",
    "An enol",
    "An enamine"
   ],
   "answer": 3,
   "why": "Moving an H from carbon to nitrogen interconverts imine C=N–H and enamine C=C–NH₂ (solution slide 13).",
   "notes": [
    "Not a tautomer of an imine.",
    "A nitrile has a different formula, so it cannot be a tautomer of the imine.",
    "Enols pair with ketones.",
    "C=N–H ⇌ C=C–NH₂."
   ],
   "tags": [
    "tautomerism",
    "imine-enamine"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "tautomer-pair",
    "tautomer-pair",
    "tautomer-pair",
    null
   ],
   "whyNot": [
    "Not a tautomer of an imine.",
    "A nitrile has a different formula, so it cannot be a tautomer of the imine.",
    "Enols pair with ketones.",
    null
   ]
  },
  {
   "q": "Exercise 4: the stronger an acid,",
   "options": [
    "Ka and pKa do not depend on strength",
    "The higher its Ka and the lower its pKa",
    "The higher both Ka and pKa",
    "The lower its Ka and the higher its pKa"
   ],
   "answer": 1,
   "why": "pKa = −log Ka: more dissociation means a larger Ka and a smaller pKa (solution slide 14).",
   "notes": [
    "Ka and pKa are exactly the measures of acid strength.",
    "pKa = −log Ka.",
    "They move in opposite directions.",
    "Reversed: a stronger acid dissociates more, so Ka rises and pKa falls."
   ],
   "tags": [
    "pKa",
    "Ka"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    "pka-direction",
    null,
    "pka-direction",
    "pka-direction"
   ],
   "whyNot": [
    "Ka and pKa are exactly the measures of acid strength.",
    null,
    "They move in opposite directions.",
    "Reversed: a stronger acid dissociates more, so Ka rises and pKa falls."
   ]
  },
  {
   "q": "Exercise 4: which is the stronger acid, and why?",
   "options": [
    "CH₃COOH: +I of CH₃ polarizes the O–H bond",
    "CH₃COOH: its pKa is higher",
    "They are equal: both are carboxylic acids",
    "ClCH₂COOH: −I of Cl polarizes the O–H bond"
   ],
   "answer": 3,
   "why": "−I of Cl polarizes the O–H bond so H⁺ leaves easily: pKa 2.85 versus 4.75 for CH₃COOH (solution slide 16).",
   "notes": [
    "+I makes the O–H less polarized.",
    "A higher pKa means weaker.",
    "The substituent changes acidity.",
    "pKa 2.85 versus 4.75."
   ],
   "tags": [
    "acidity",
    "chloroacetic"
   ],
   "level": "application",
   "sec": "s4",
   "miss": [
    "plus-minus-swap",
    "pka-direction",
    "inductive-acidity-reversed",
    null
   ],
   "whyNot": [
    "+I makes the O–H less polarized.",
    "A higher pKa means weaker.",
    "The substituent changes acidity.",
    null
   ]
  },
  {
   "q": "Exercise 4: why is an alkylamine more basic than aniline?",
   "options": [
    "Aniline has no lone pair left on its nitrogen atom",
    "+I enriches N; aniline's lone pair is delocalized",
    "The phenyl group of aniline is a strong +I donor",
    "Alkylamines are acids"
   ],
   "answer": 1,
   "why": "+I alkyls enrich the N lone pair; in aniline it is delocalized into the ring (+M) and less available (solution slide 19).",
   "notes": [
    "It has one, delocalized.",
    "Solution slide 19.",
    "An aryl group withdraws the lone pair; it is not a +I donor.",
    "Amines accept a proton through the N lone pair: they are bases."
   ],
   "tags": [
    "basicity",
    "aniline"
   ],
   "level": "application",
   "sec": "s4",
   "miss": [
    "no-lone-pair",
    null,
    "plus-minus-swap",
    "acid-base-swap"
   ],
   "whyNot": [
    "It has one, delocalized.",
    null,
    "An aryl group withdraws the lone pair; it is not a +I donor.",
    "Amines accept a proton through the N lone pair: they are bases."
   ]
  },
  {
   "q": "Exercise 4: increasing basicity of aliphatic amines is:",
   "options": [
    "NH₃ < R₃N < RNH₂ < R₂NH",
    "R₃N < NH₃ < R₂NH < RNH₂",
    "NH₃ < RNH₂ < R₂NH < R₃N",
    "R₂NH < RNH₂ < R₃N < NH₃"
   ],
   "answer": 0,
   "why": "Alkyls raise basicity, but crowding lowers the tertiary amine: NH₃ < R₃N < RNH₂ < R₂NH (solution slide 19).",
   "notes": [
    "Solution slide 19.",
    "Ammonia is the least basic.",
    "Tertiary amines are slightly less basic: crowding.",
    "Reversed: ammonia is the least basic, the secondary amine the most."
   ],
   "tags": [
    "basicity",
    "aliphatic-amines"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    null,
    "basicity-reversed",
    "more-alkyl-more-basic",
    "basicity-reversed"
   ],
   "whyNot": [
    null,
    "Ammonia is the least basic.",
    "Tertiary amines are slightly less basic: crowding.",
    "Reversed: ammonia is the least basic, the secondary amine the most."
   ]
  },
  {
   "q": "Exercise 5: a hydrogen alpha to a C=O is acidic because:",
   "options": [
    "C–H bonds are always acidic",
    "It is bonded directly to oxygen",
    "−I of C=O and a resonance-stabilized enolate",
    "Neighbouring alkyl groups pull electrons away from it"
   ],
   "answer": 2,
   "why": "The C=O's −I makes the α-H δ+, and the enolate left behind is stabilized by resonance (solution slide 20).",
   "notes": [
    "Only activated ones are.",
    "The α-H is on carbon, next to C=O, not on oxygen.",
    "Both reasons from the solution.",
    "Alkyl groups are +I donors; they do not pull electrons away."
   ],
   "tags": [
    "alpha-hydrogen",
    "acidity"
   ],
   "level": "understanding",
   "sec": "s5",
   "miss": [
    "all-ch-acidic",
    "alpha-on-oxygen",
    null,
    "plus-minus-swap"
   ],
   "whyNot": [
    "Only activated ones are.",
    "The α-H is on carbon, next to C=O, not on oxygen.",
    null,
    "Alkyl groups are +I donors; they do not pull electrons away."
   ]
  },
  {
   "q": "Exercise 5: which is NOT one of the strong bases the solution uses to remove acidic hydrogens?",
   "options": [
    "LDA",
    "NaNH₂",
    "H₂SO₄",
    "NaH"
   ],
   "answer": 2,
   "why": "The listed strong bases are C₂H₅ONa, NaH, KH, NaNH₂ and LDA; H₂SO₄ is a strong acid (solution slide 21).",
   "notes": [
    "Lithium diisopropylamide is listed.",
    "Sodium amide is listed.",
    "A strong acid, not a base.",
    "Sodium hydride is listed."
   ],
   "tags": [
    "strong-bases"
   ],
   "level": "recall",
   "sec": "s5",
   "miss": [
    "acid-base-swap",
    "acid-base-swap",
    null,
    "acid-base-swap"
   ],
   "whyNot": [
    "Lithium diisopropylamide is listed.",
    "Sodium amide is listed.",
    null,
    "Sodium hydride is listed."
   ]
  },
  {
   "q": "Exercise 5: a ketone with an α-H treated with NaH gives:",
   "options": [
    "A carboxylic acid",
    "A sodium enolate and H₂",
    "An alcohol",
    "An alkene and water"
   ],
   "answer": 1,
   "why": "H⁻ from NaH takes the acidic α-H as H₂, leaving the resonance-stabilized sodium enolate (solution slide 22).",
   "notes": [
    "No oxidation occurs.",
    "H⁻ takes the α-H⁺ as H₂.",
    "NaH removes H⁺; it does not reduce C=O here.",
    "That would be an elimination."
   ],
   "tags": [
    "enolate",
    "NaH"
   ],
   "level": "application",
   "sec": "s5",
   "miss": [
    "oxidation-confusion",
    null,
    "tautomer-reduction",
    "reaction-type-swap"
   ],
   "whyNot": [
    "No oxidation occurs.",
    null,
    "NaH removes H⁺; it does not reduce C=O here.",
    "That would be an elimination."
   ]
  },
  {
   "q": "Exercise 6: which carbocation is the most stable?",
   "options": [
    "(CH₃)₂CH⁺, isopropyl",
    "(CH₃)₂C⁺–CH=CH₂",
    "(CH₃)₃C⁺, tert-butyl",
    "CH₂=CH–CH₂⁺, parent allyl"
   ],
   "answer": 1,
   "why": "Resonance and +I add up: a tertiary allylic cation is both delocalized and alkyl-stabilized; the parent allyl cation alone is only about as stable as a secondary one (solution slide 25).",
   "notes": [
    "Secondary: only two +I groups and no resonance.",
    "Tertiary and allylic: two +I methyls plus delocalization of the charge onto C3.",
    "Three +I methyls but no resonance, so below the tertiary allylic cation.",
    "Delocalized but with no alkyl help; it is only about as stable as a secondary cation."
   ],
   "tags": [
    "carbocation",
    "resonance"
   ],
   "level": "application",
   "sec": "s6",
   "miss": [
    "class-off-by-one",
    null,
    "inductive-over-resonance",
    "allyl-above-tertiary"
   ],
   "whyNot": [
    "Secondary: only two +I groups and no resonance.",
    null,
    "Three +I methyls but no resonance, so below the tertiary allylic cation.",
    "Delocalized but with no alkyl help; it is only about as stable as a secondary cation."
   ]
  },
  {
   "q": "Exercise 6: rank the carbanions by decreasing stability.",
   "options": [
    "All equally stable",
    "ClCH₂⁻ > Cl₂CH⁻ > CH₃CH₂⁻",
    "Cl₂CH⁻ > ClCH₂⁻ > CH₃CH₂⁻",
    "CH₃CH₂⁻ > ClCH₂⁻ > Cl₂CH⁻"
   ],
   "answer": 2,
   "why": "Each −I chlorine spreads the negative charge, and +I alkyls destabilize it: Cl₂CH⁻ > ClCH₂⁻ > CH₃CH₂⁻ (solution slide 26).",
   "notes": [
    "Substituents change stability.",
    "Two Cl stabilize more than one.",
    "Two −I > one −I > +I.",
    "Reversed: +I destabilizes a carbanion."
   ],
   "tags": [
    "carbanion",
    "stability"
   ],
   "level": "application",
   "sec": "s6",
   "miss": [
    "count-effects",
    "count-effects",
    null,
    "carbanion-carbocation-swap"
   ],
   "whyNot": [
    "Substituents change stability.",
    "Two Cl stabilize more than one.",
    null,
    "Reversed: +I destabilizes a carbanion."
   ]
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Limiting forms of phenol and nitrobenzene?",
   "back": "5 each; phenol → ortho/para substitution; nitrobenzene → meta."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Keto-enol and imine-enamine?",
   "back": "CH₃COCH₃ ⇌ CH₂=C(OH)CH₃; C=N–H ⇌ C=C–NH₂."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "ClCH₂COOH versus CH₃COOH?",
   "back": "pKa 2.85 versus 4.75: −I Cl makes the first stronger."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Why is an α-H acidic?",
   "back": "−I of C=O/C≡N makes it δ+; the anion is resonance-stabilized."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Strong bases for α-H?",
   "back": "C₂H₅ONa, NaH, KH, NaNH₂, LDA."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Carbocation order in exercise 6?",
   "back": "Resonance plus alkyls (tertiary allylic or benzylic) most stable; then 3° > 2° ≈ parent allyl > 1°."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Carbanion order in exercise 6?",
   "back": "Cl₂CH⁻ > ClCH₂⁻ > CH₃CH₂⁻."
  }
 ],
 "deeper": [],
 "resources": [
  {
   "note": "On this site",
   "title": "Electronic effects and reaction mechanisms",
   "url": "#/lecture/chem1-org-effects-reactions",
   "kind": "Lecture",
   "why": "The lecture this tutorial practises.",
   "img": "icons/icon-512.png"
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Tutorial series 3 (Prof. T. Ouchbani, 2025-2026)",
   "url": "https://drive.google.com/file/d/1zXwCPLmcuQut44sGrevnk2RgaQ-pN5Db/view?usp=drivesdk"
  },
  {
   "name": "Tutorial series 3 solutions (Prof. T. Ouchbani, 2025-2026)",
   "url": "https://drive.google.com/file/d/105YbU0B-kpLlZDp0kKWrbtnQyHnZNWC7/view?usp=drivesdk"
  }
 ],
 "verified": "5 Dec 2026"
};
SINA.lectures["chem1-org-tutorial-4"] = {
 "id": "chem1-org-tutorial-4",
 "subject": "chem1",
 "group": "Tutorials",
 "title": "Tutorial 4: reactions of alkenes and alkynes",
 "sourceFile": "Tutorial series 4 and solutions - Organic Chemistry (2025-2026) (Organic Chemistry, Prof. Tarik Ouchbani)",
 "sourceUrl": "https://drive.google.com/file/d/1AC7tJ1VglxK7tCs1eMQui7DeyEsa_VQa/view?usp=drivesdk",
 "buildNote": "<strong>Built from tutorial series 4 and its written solutions.</strong> Lecture: <a href='#/lecture/chem1-org-effects-reactions'>Electronic effects and reaction mechanisms</a> (addition, elimination, substitution). The series sheet is only reaction schemes, so which number is which reaction is partly lost; questions follow the solutions. Not turned into questions, see the PDF: exercise 1, the third electrophilic addition (its reagent is illegible) and the exact substrate of the E2 example; exercise 2, the reagent for the trans hydrogenation of the alkyne (illegible; the usual reagent is sodium in liquid ammonia); extra exercise 3, the products of the ozonolysis. Two notes on the solutions: the alkyne alkylation is labelled both SN1 and SN2 in the PDF, but it is an SN2 (the slide itself says order 2); and the addition of Br₂/H₂O to propene is labelled anti-Markovnikov, while the product it shows, CH₃–CH(OH)–CH₂Br, puts the OH on the more substituted carbon, the usual Markovnikov-type orientation for this reaction. <a href='https://drive.google.com/file/d/1WZhfceZ7iPxsIEUgIswecoDvDAZWz4xR/view?usp=drivesdk' target='_blank' rel='noopener'>Solutions PDF</a>. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s1",
   "title": "Exercise 1: additions to alkenes",
   "html": "<p><strong>Markovnikov's rule</strong>: when H–A adds to an unsymmetrical alkene, the H goes to the double-bond carbon that already carries more hydrogens. The reason is the intermediate: the proton adds so as to leave the more substituted, more stable carbocation, and A<sup>−</sup> then bonds there.</p><table><thead><tr><th scope='col'>Reaction</th><th scope='col'>Product</th><th scope='col'>Type</th></tr></thead><tbody><tr><th scope='row'>propene + HCl</th><td>CH<sub>3</sub>–CHCl–CH<sub>3</sub>, 2-chloropropane</td><td>electrophilic addition, Markovnikov</td></tr><tr><th scope='row'>propene + H<sub>2</sub>O (H<sup>+</sup>)</th><td>CH<sub>3</sub>–CH(OH)–CH<sub>3</sub>, propan-2-ol</td><td>electrophilic addition, Markovnikov</td></tr><tr><th scope='row'>propene + BH<sub>3</sub>, then H<sub>2</sub>O<sub>2</sub>/HO<sup>−</sup> (hydroboration-oxidation)</th><td>CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub>OH, propan-1-ol</td><td>anti-Markovnikov: H goes to the carbon with fewer H</td></tr><tr><th scope='row'>propene + Br<sub>2</sub>/H<sub>2</sub>O</th><td>CH<sub>3</sub>–CH(OH)–CH<sub>2</sub>Br, 1-bromopropan-2-ol</td><td>electrophilic addition with Markovnikov orientation: Br⁺ goes to C1 and OH to the more substituted C2. The slide labels it anti-Markovnikov; that label is wrong</td></tr></tbody></table><p><strong>Anti addition of Br<sub>2</sub></strong>: Br<sub>2</sub> first forms a cyclic <strong>bromonium ion</strong> on one face of the double bond; Br<sup>−</sup> must then attack from the opposite face. The two Br end up trans. On but-2-ene the solution's result is 50 % (2S,3S) + 50 % (2R,3R)-2,3-dibromobutane: a <strong>racemate</strong> (racemic mixture), the outcome for (Z)-but-2-ene; the (E) isomer would give the meso compound.</p><p><strong>E2 elimination</strong> with NaOH: the H and the Br that leave must be <strong>anti</strong> (on opposite sides, in one plane), so the molecule rotates into that conformation first. Products: the alkene, NaBr and H<sub>2</sub>O. E2 is an elimination of order 2 and <strong>stereospecific</strong>: one geometric isomer only.</p>"
  },
  {
   "id": "s2",
   "title": "Exercise 2: alkynes",
   "html": "<table><thead><tr><th scope='col'>Step</th><th scope='col'>Reaction</th><th scope='col'>Notes</th></tr></thead><tbody><tr><th scope='row'>1</th><td>CH<sub>3</sub>–C≡C–H + NaNH<sub>2</sub> → CH<sub>3</sub>–C≡C<sup>−</sup> Na<sup>+</sup> + NH<sub>3</sub></td><td>the terminal C–H is strongly polarized and acidic; sodium amide is a strong base</td></tr><tr><th scope='row'>2</th><td>CH<sub>3</sub>–C≡C<sup>−</sup> Na<sup>+</sup> + CH<sub>3</sub>CH<sub>2</sub>Cl → CH<sub>3</sub>–C≡C–CH<sub>2</sub>CH<sub>3</sub> + NaCl</td><td>nucleophilic substitution of order 2 (<strong>SN2</strong>); product pent-2-yne</td></tr><tr><th scope='row'>3</th><td>CH<sub>3</sub>–C≡C–CH<sub>3</sub> + H<sub>2</sub>O (Hg<sup>2+</sup>) → enol CH<sub>3</sub>–C(OH)=CH–CH<sub>3</sub> → CH<sub>3</sub>–CO–CH<sub>2</sub>–CH<sub>3</sub></td><td>hydration; the enol tautomerizes to the more stable ketone, butan-2-one</td></tr><tr><th scope='row'>4</th><td>but-2-yne + H<sub>2</sub>, Lindlar Pd</td><td>cis addition → (Z)-but-2-ene</td></tr><tr><th scope='row'>5</th><td>but-2-yne + 2 H<sub>2</sub>, Ni</td><td>full hydrogenation → butane</td></tr><tr><th scope='row'>6</th><td>but-2-yne, trans hydrogenation</td><td>trans addition → (E)-but-2-ene</td></tr></tbody></table>"
  },
  {
   "id": "s3",
   "title": "Extra exercise 3: oxidation of alkenes",
   "html": "<table><thead><tr><th scope='col'>Reagent</th><th scope='col'>Result</th></tr></thead><tbody><tr><th scope='row'>Concentrated KMnO<sub>4</sub>, hot (brutal oxidation)</th><td>cuts the C=C: CH<sub>3</sub>–CH=C(CH<sub>3</sub>)<sub>2</sub> → CH<sub>3</sub>COOH (ethanoic acid) + CH<sub>3</sub>COCH<sub>3</sub> (acetone); a terminal =CH<sub>2</sub> would end as CO<sub>2</sub></td></tr><tr><th scope='row'>Ozone, O<sub>3</sub> (ozonolysis)</th><td>cuts the C=C into carbonyl compounds</td></tr><tr><th scope='row'>Peroxybenzoic acid (epoxidation)</th><td>an epoxide; cyclohexene gives 7-oxabicyclo[4.1.0]heptane</td></tr><tr><th scope='row'>Dilute, cold KMnO<sub>4</sub>, HO<sup>−</sup>/H<sub>2</sub>O</th><td>through a cyclic manganate ester: CH<sub>3</sub>–CH=CH–CH<sub>3</sub> → CH<sub>3</sub>–CH(OH)–CH(OH)–CH<sub>3</sub> + MnO<sub>2</sub>; both OH add on the same face (cis addition, stereospecific)</td></tr></tbody></table><p>The difference between the two KMnO<sub>4</sub> conditions is the exam point: cold and dilute stops at the diol; hot and concentrated breaks the carbon chain.</p>"
  }
 ],
 "exam": [
  "Markovnikov: H to the carbon that already has more H (via the more stable carbocation).",
  "Propene + HCl → 2-chloropropane; + H₂O/H⁺ → propan-2-ol.",
  "Hydroboration-oxidation (BH₃; H₂O₂/HO⁻) → propan-1-ol, anti-Markovnikov.",
  "Br₂: bromonium ion, anti addition; RR + SS 50:50 = racemate.",
  "E2: H and leaving group anti; order 2; stereospecific.",
  "Terminal alkyne + NaNH₂ → acetylide; + RCl → longer alkyne by SN2.",
  "Alkyne + H₂O/Hg²⁺ → enol → ketone.",
  "Lindlar: Z alkene; 2 H₂/Ni: alkane; trans addition: E alkene.",
  "Hot conc. KMnO₄ cleaves C=C; cold dilute KMnO₄ → cis diol."
 ],
 "mcqs": [
  {
   "q": "Markovnikov's rule says that in H–A addition the hydrogen bonds to:",
   "options": [
    "The carbon that already has more H",
    "Either carbon equally",
    "The carbon farthest from the double bond",
    "The double-bond carbon with fewer hydrogens"
   ],
   "answer": 0,
   "why": "H adds to the carbon that already has more H, leaving the more substituted, more stable carbocation (solution slide 3).",
   "notes": [
    "Solution slide 3.",
    "The addition is regioselective.",
    "Only the two double-bond carbons react.",
    "That is the anti-Markovnikov outcome."
   ],
   "tags": [
    "markovnikov"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "no-regioselectivity",
    "wrong-carbon",
    "markovnikov-swap"
   ],
   "whyNot": [
    null,
    "The addition is regioselective.",
    "Only the two double-bond carbons react.",
    "That is the anti-Markovnikov outcome."
   ]
  },
  {
   "q": "Propene + HCl gives mainly:",
   "options": [
    "2-chloropropane, CH₃–CHCl–CH₃",
    "1-chloropropane, CH₃CH₂CH₂Cl",
    "1,2-dichloropropane",
    "Chloropropene"
   ],
   "answer": 0,
   "why": "H⁺ goes to C1, the secondary carbocation forms on C2 and Cl⁻ bonds there: 2-chloropropane (solution slide 3).",
   "notes": [
    "Markovnikov.",
    "H would have gone to the wrong carbon.",
    "One HCl adds H and Cl, not two Cl.",
    "Addition removes the double bond."
   ],
   "tags": [
    "markovnikov",
    "HCl"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    null,
    "markovnikov-swap",
    "reagent-misread",
    "addition-elimination-swap"
   ],
   "whyNot": [
    null,
    "H would have gone to the wrong carbon.",
    "One HCl adds H and Cl, not two Cl.",
    "Addition removes the double bond."
   ],
   "followUps": {
    "1": [
     {
      "q": "Why does Cl end up on C2 when HCl adds to propene?",
      "options": [
       "Cl⁻ adds to C1 first, then H⁺ adds to C2 in a radical step",
       "H and Cl add in one step to the less crowded side of C2",
       "H⁺ adds to C1, leaving the more stable secondary cation on C2",
       "C1 is more electronegative, so it pulls the H⁺ toward itself"
      ],
      "answer": 2,
      "why": "The secondary carbocation on C2 is stabilized by two +I alkyl groups, so H⁺ goes to C1 (solution slide 3)."
     }
    ]
   }
  },
  {
   "q": "Propene + H₂O in acid gives mainly:",
   "options": [
    "Propane-1,2-diol",
    "Propan-2-ol",
    "Propanal",
    "Propan-1-ol"
   ],
   "answer": 1,
   "why": "H⁺ adds to C1, water attacks the secondary carbocation on C2: propan-2-ol (solution slide 3).",
   "notes": [
    "One H and one OH add.",
    "OH on the more substituted carbon.",
    "No oxidation occurs.",
    "That is the hydroboration product."
   ],
   "tags": [
    "markovnikov",
    "hydration"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "reagent-misread",
    null,
    "oxidation-confusion",
    "markovnikov-swap"
   ],
   "whyNot": [
    "One H and one OH add.",
    null,
    "No oxidation occurs.",
    "That is the hydroboration product."
   ]
  },
  {
   "q": "Propene treated with BH₃, then H₂O₂/HO⁻, gives:",
   "options": [
    "Propanone",
    "Propane",
    "Propan-2-ol",
    "Propan-1-ol"
   ],
   "answer": 3,
   "why": "BH₃ puts B on C1 and H on C2; oxidation replaces B by OH: propan-1-ol, anti-Markovnikov (solution slide 4).",
   "notes": [
    "Hydroboration-oxidation gives an alcohol; no ketone forms.",
    "The OH is added, not just H.",
    "That is acid-catalysed hydration.",
    "Anti-Markovnikov."
   ],
   "tags": [
    "hydroboration",
    "anti-markovnikov"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "oxidation-confusion",
    "reagent-misread",
    "markovnikov-swap",
    null
   ],
   "whyNot": [
    "Hydroboration-oxidation gives an alcohol; no ketone forms.",
    "The OH is added, not just H.",
    "That is acid-catalysed hydration.",
    null
   ]
  },
  {
   "q": "Propene + Br₂ in water gives, according to the solution:",
   "options": [
    "CH₃–CH₂–CH₂Br",
    "CH₃–CH(OH)–CH₂Br",
    "CH₃–CHBr–CH₂OH",
    "CH₃–CHBr–CH₂Br"
   ],
   "answer": 1,
   "why": "Br⁺ bonds to C1 and water attacks the more substituted C2: OH on C2, Br on C1 (solution slide 4).",
   "notes": [
    "Br₂/H₂O adds Br and OH; no H is added, so no simple bromopropane forms.",
    "OH on C2, Br on C1.",
    "Br and OH swapped: OH goes to the more substituted C2.",
    "In water, OH competes with Br⁻."
   ],
   "tags": [
    "halohydrin"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "reagent-misread",
    null,
    "markovnikov-swap",
    "reagent-misread"
   ],
   "whyNot": [
    "Br₂/H₂O adds Br and OH; no H is added, so no simple bromopropane forms.",
    null,
    "Br and OH swapped: OH goes to the more substituted C2.",
    "In water, OH competes with Br⁻."
   ]
  },
  {
   "q": "In Br₂ addition, why do the two bromines end up on opposite faces?",
   "options": [
    "The bromonium ion shields one face",
    "The two Br atoms repel and rotate apart afterwards",
    "Br₂ adds in a single step to one face",
    "Via a free radical"
   ],
   "answer": 0,
   "why": "The bromonium ion blocks one face, so Br⁻ must attack from the opposite face: anti addition (solution slide 5).",
   "notes": [
    "Anti (trans) addition.",
    "Configuration is set at the attack step.",
    "That would give cis addition.",
    "Ionic mechanism through bromonium."
   ],
   "tags": [
    "bromonium",
    "anti-addition"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    "rotation-after",
    "cis-trans-swap",
    "homo-hetero-swap"
   ],
   "whyNot": [
    null,
    "Configuration is set at the attack step.",
    "That would give cis addition.",
    "Ionic mechanism through bromonium."
   ]
  },
  {
   "q": "A 50:50 mixture of (2R,3R)- and (2S,3S)-2,3-dibromobutane is called:",
   "options": [
    "A meso compound",
    "A racemate",
    "A tautomeric mixture",
    "A pair of diastereoisomers"
   ],
   "answer": 1,
   "why": "A 50:50 mixture of two enantiomers is a racemate (solution slide 5).",
   "notes": [
    "Meso is a single achiral molecule.",
    "Equal amounts of two enantiomers.",
    "No proton exchange is involved.",
    "RR and SS are enantiomers."
   ],
   "tags": [
    "racemate"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "meso-racemate",
    null,
    "tautomer-conformer",
    "enantiomer-diastereomer"
   ],
   "whyNot": [
    "Meso is a single achiral molecule.",
    null,
    "No proton exchange is involved.",
    "RR and SS are enantiomers."
   ]
  },
  {
   "q": "For the E2 elimination, the H and the Br that leave must be:",
   "options": [
    "Anti-periplanar",
    "Gauche",
    "Eclipsed",
    "On the same carbon"
   ],
   "answer": 0,
   "why": "E2 needs the leaving H and Br anti-periplanar, which fixes the geometry of the alkene (solution slide 6).",
   "notes": [
    "Solution slide 6.",
    "E2 needs H and Br anti-periplanar, not gauche or eclipsed.",
    "E2 needs H and Br anti-periplanar, not gauche or eclipsed.",
    "They leave from adjacent carbons."
   ],
   "tags": [
    "E2",
    "anti-periplanar"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "gauche-always",
    "eclipsed-stable",
    "same-carbon"
   ],
   "whyNot": [
    null,
    "E2 needs H and Br anti-periplanar, not gauche or eclipsed.",
    "E2 needs H and Br anti-periplanar, not gauche or eclipsed.",
    "They leave from adjacent carbons."
   ]
  },
  {
   "q": "The E2 reaction in the solution is described as:",
   "options": [
    "Order 2 and stereospecific",
    "An addition",
    "Order 1 and through a carbocation",
    "A substitution"
   ],
   "answer": 0,
   "why": "E2 is an elimination of order 2 and stereospecific: a single geometric isomer forms (solution slide 6).",
   "notes": [
    "One geometric isomer.",
    "A π bond forms; nothing adds.",
    "Order 1 through a carbocation describes E1; this is E2, order 2.",
    "An alkene forms: elimination."
   ],
   "tags": [
    "E2",
    "stereospecific"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "addition-elimination-swap",
    "e1-e2",
    "reaction-type-swap"
   ],
   "whyNot": [
    null,
    "A π bond forms; nothing adds.",
    "Order 1 through a carbocation describes E1; this is E2, order 2.",
    "An alkene forms: elimination."
   ]
  },
  {
   "q": "Why does propyne react with NaNH₂?",
   "options": [
    "All C–H bonds react with NaNH₂",
    "NaNH₂ is an oxidant",
    "NaNH₂ adds across the triple bond",
    "Its terminal C–H is acidic"
   ],
   "answer": 3,
   "why": "The terminal C≡C–H is strongly polarized and acidic; strong base NaNH₂ removes it, giving NH₃ (solution slide 7).",
   "notes": [
    "Only the acidic terminal C≡C–H reacts with NaNH₂.",
    "NaNH₂ is a strong base that removes H⁺, not an oxidant.",
    "It removes H⁺; it does not add.",
    "Acid-base: acetylide + NH₃."
   ],
   "tags": [
    "terminal-alkyne",
    "NaNH2"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "all-ch-acidic",
    "oxidation-confusion",
    "reaction-type-swap",
    null
   ],
   "whyNot": [
    "Only the acidic terminal C≡C–H reacts with NaNH₂.",
    "NaNH₂ is a strong base that removes H⁺, not an oxidant.",
    "It removes H⁺; it does not add.",
    null
   ]
  },
  {
   "q": "CH₃–C≡C⁻ Na⁺ + CH₃CH₂Cl gives pent-2-yne by:",
   "options": [
    "Electrophilic addition",
    "SN1 through a carbocation",
    "Elimination",
    "SN2, order 2"
   ],
   "answer": 3,
   "why": "The acetylide displaces Cl⁻ from a primary halide in one step: nucleophilic substitution of order 2, SN2 (solution slide 7).",
   "notes": [
    "Nothing adds to a π bond.",
    "A primary halide with a strong nucleophile reacts SN2; the slide says order 2.",
    "No π bond forms in the product chain.",
    "One step; the acetylide displaces Cl⁻."
   ],
   "tags": [
    "SN2",
    "alkylation"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "reaction-type-swap",
    "sn1-sn2",
    "addition-elimination-swap",
    null
   ],
   "whyNot": [
    "Nothing adds to a π bond.",
    "A primary halide with a strong nucleophile reacts SN2; the slide says order 2.",
    "No π bond forms in the product chain.",
    null
   ],
   "followUps": {
    "1": [
     {
      "q": "Which features point to SN2 rather than SN1 for CH₃CH₂Cl + acetylide?",
      "options": [
       "Primary halide and a strong nucleophile",
       "Tertiary halide and a weak nucleophile",
       "A stable carbocation",
       "Acid catalysis and heat"
      ],
      "answer": 0,
      "why": "Primary carbocations are too unstable for SN1; a primary halide with a strong nucleophile reacts SN2 (solution slide 7)."
     }
    ]
   }
  },
  {
   "q": "But-2-yne + H₂O with Hg²⁺ gives:",
   "options": [
    "The enol, which is stable",
    "Butanal",
    "Butan-2-one, via an enol",
    "Butan-2-ol"
   ],
   "answer": 2,
   "why": "Water adds to give an enol, which tautomerizes to the more stable ketone, butan-2-one (solution slide 8).",
   "notes": [
    "The ketone is more stable.",
    "Hydration of an internal alkyne gives a ketone.",
    "The enol tautomerizes to the ketone.",
    "That would need an extra H₂."
   ],
   "tags": [
    "alkyne-hydration",
    "tautomerism"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "enol-stable",
    "tautomer-function",
    null,
    "tautomer-reduction"
   ],
   "whyNot": [
    "The ketone is more stable.",
    "Hydration of an internal alkyne gives a ketone.",
    null,
    "That would need an extra H₂."
   ]
  },
  {
   "q": "But-2-yne + H₂ on Lindlar palladium gives:",
   "options": [
    "Butane",
    "(E)-but-2-ene",
    "(Z)-but-2-ene",
    "But-1-ene"
   ],
   "answer": 2,
   "why": "Lindlar palladium adds one H₂ to one face (cis addition), giving the Z alkene (solution slide 9).",
   "notes": [
    "Lindlar stops at the alkene.",
    "That is trans addition.",
    "cis addition.",
    "The double bond stays at C2."
   ],
   "tags": [
    "lindlar",
    "cis-addition"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "full-reduction",
    "e-z-swap",
    null,
    "locant-error"
   ],
   "whyNot": [
    "Lindlar stops at the alkene.",
    "That is trans addition.",
    null,
    "The double bond stays at C2."
   ]
  },
  {
   "q": "But-2-yne + 2 H₂ over nickel gives:",
   "options": [
    "(E)-but-2-ene",
    "(Z)-but-2-ene",
    "Butane",
    "Butan-2-ol"
   ],
   "answer": 2,
   "why": "Nickel and two H₂ saturate the triple bond completely: butane (solution slide 9).",
   "notes": [
    "Needs trans conditions and one H₂.",
    "Needs Lindlar and one H₂.",
    "Full hydrogenation.",
    "No oxygen in the reagents."
   ],
   "tags": [
    "hydrogenation",
    "nickel"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "full-reduction",
    "full-reduction",
    null,
    "reagent-misread"
   ],
   "whyNot": [
    "Needs trans conditions and one H₂.",
    "Needs Lindlar and one H₂.",
    null,
    "No oxygen in the reagents."
   ]
  },
  {
   "q": "Hot concentrated KMnO₄ on CH₃–CH=C(CH₃)₂ gives:",
   "options": [
    "Ethanoic acid and acetone",
    "2-methylbutane-2,3-diol",
    "2-methylbutane",
    "An epoxide"
   ],
   "answer": 0,
   "why": "Hot concentrated KMnO₄ cuts the C=C: =CH–CH₃ becomes ethanoic acid and =C(CH₃)₂ becomes acetone (solution slide 10).",
   "notes": [
    "The C=C is cut.",
    "That is cold dilute KMnO₄.",
    "That is hydrogenation.",
    "That needs a peracid."
   ],
   "tags": [
    "KMnO4",
    "oxidative-cleavage"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    "kmno4-conditions",
    "reagent-misread",
    "reagent-misread"
   ],
   "whyNot": [
    null,
    "That is cold dilute KMnO₄.",
    "That is hydrogenation.",
    "That needs a peracid."
   ],
   "followUps": {
    "1": [
     {
      "q": "Cold dilute KMnO₄ on but-2-ene gives:",
      "options": [
       "Butane-2,3-diol by cis addition",
       "An epoxide",
       "Two molecules of ethanoic acid",
       "Butan-2-one"
      ],
      "answer": 0,
      "why": "Cold dilute KMnO₄ stops at the cis diol; only hot concentrated KMnO₄ cuts the chain (solution slides 10 and 11)."
     }
    ]
   }
  },
  {
   "q": "An alkene treated with peroxybenzoic acid gives:",
   "options": [
    "An alkyne",
    "A diol",
    "A carboxylic acid",
    "An epoxide"
   ],
   "answer": 3,
   "why": "A peracid transfers one O across the C=C, giving a three-membered epoxide (solution slide 10).",
   "notes": [
    "No atoms are removed to make a triple bond; a peracid adds O.",
    "That is KMnO₄ or acid opening of the epoxide.",
    "A peracid does not cut the C=C, so no acid forms.",
    "Cyclohexene → 7-oxabicyclo[4.1.0]heptane."
   ],
   "tags": [
    "epoxidation"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "reaction-type-swap",
    "kmno4-conditions",
    "oxidation-confusion",
    null
   ],
   "whyNot": [
    "No atoms are removed to make a triple bond; a peracid adds O.",
    "That is KMnO₄ or acid opening of the epoxide.",
    "A peracid does not cut the C=C, so no acid forms.",
    null
   ]
  },
  {
   "q": "Cold dilute KMnO₄ adds the two OH groups:",
   "options": [
    "Randomly",
    "On the same face: cis addition",
    "On the same carbon",
    "On opposite faces: trans addition"
   ],
   "answer": 1,
   "why": "Cold dilute KMnO₄ forms a cyclic manganate ester on one face, so both OH add cis (solution slide 11).",
   "notes": [
    "The mechanism is stereospecific.",
    "Through a cyclic manganate ester.",
    "One OH on each carbon.",
    "That is the bromonium pattern."
   ],
   "tags": [
    "KMnO4",
    "cis-diol"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "no-regioselectivity",
    null,
    "same-carbon",
    "cis-trans-swap"
   ],
   "whyNot": [
    "The mechanism is stereospecific.",
    null,
    "One OH on each carbon.",
    "That is the bromonium pattern."
   ]
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Markovnikov's rule?",
   "back": "H adds to the double-bond carbon that already has more H."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Hydroboration-oxidation of propene?",
   "back": "Propan-1-ol: anti-Markovnikov."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Br₂ addition mechanism?",
   "back": "Bromonium ion, then anti attack of Br⁻: trans addition."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "E2 requirements?",
   "back": "H and leaving group anti; order 2; stereospecific."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Propyne + NaNH₂, then CH₃CH₂Cl?",
   "back": "Sodium propynide + NH₃; then SN2 → pent-2-yne + NaCl."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Alkyne + H₂O/Hg²⁺?",
   "back": "Enol → ketone (tautomerism)."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Lindlar, Ni, trans hydrogenation of an alkyne?",
   "back": "Z alkene; alkane; E alkene."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "KMnO₄ hot concentrated versus cold dilute?",
   "back": "Cleavage to acids/ketones versus cis diol."
  }
 ],
 "deeper": [],
 "resources": [
  {
   "note": "On this site",
   "title": "Electronic effects and reaction mechanisms",
   "url": "#/lecture/chem1-org-effects-reactions",
   "kind": "Lecture",
   "why": "The lecture this tutorial practises.",
   "img": "icons/icon-512.png"
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Tutorial series 4 (Prof. T. Ouchbani, 2025-2026)",
   "url": "https://drive.google.com/file/d/1AC7tJ1VglxK7tCs1eMQui7DeyEsa_VQa/view?usp=drivesdk"
  },
  {
   "name": "Tutorial series 4 solutions (Prof. T. Ouchbani, 2025-2026)",
   "url": "https://drive.google.com/file/d/1WZhfceZ7iPxsIEUgIswecoDvDAZWz4xR/view?usp=drivesdk"
  }
 ],
 "verified": "5 Dec 2026"
};
SINA.lectures["chem1-org-tutorial-5"] = {
 "id": "chem1-org-tutorial-5",
 "subject": "chem1",
 "group": "Tutorials",
 "title": "Tutorial 5: aromatic compounds and electrophilic substitution",
 "sourceFile": "Tutorial series 5 and solutions - Organic Chemistry (2025-2026) (Organic Chemistry, Prof. Tarik Ouchbani)",
 "sourceUrl": "https://drive.google.com/file/d/1eRfkjJxAlmyPgsPj6wsnt4e576lBPazh/view?usp=drivesdk",
 "buildNote": "<strong>Built from tutorial series 5 and its written solutions.</strong> Lectures: <a href='#/lecture/chem1-org-effects-reactions'>Electronic effects and reaction mechanisms</a> (mesomeric effect on the ring, electrophilic substitution) and <a href='#/lecture/chem1-org-intro'>Introduction: carbon, hybridization and formulas</a> (aromatic hydrocarbons). Not turned into questions, see the PDF: exercise 1, which drawn structure is aromatic (the rule is covered); the table of activating and deactivating groups. Notes on the solutions: one slide says chlorine directs meta; it does not. Chlorine is a deactivating ortho/para director, as Holleman's rule two slides earlier and the chlorobenzene sulfonation in the same exercise show. The nitration of chloromethylbenzene gives only the ortho product on the slide; the para isomer forms as well. And the Friedel-Crafts methylation of nitrobenzene is an orientation exercise: in the lab, Friedel-Crafts reactions fail on a ring as deactivated as nitrobenzene. <a href='https://drive.google.com/file/d/1JwRa4bVWsiAbAnsOzhWinWWjIXWSTolw/view?usp=drivesdk' target='_blank' rel='noopener'>Solutions PDF</a>. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s1",
   "title": "Exercise 1: Hückel's rule",
   "html": "<p>A molecule is <strong>aromatic</strong> when it is cyclic, flat (planar), every ring atom is part of the conjugated system, and the ring holds <strong>4n + 2 π electrons</strong> (n = 0, 1, 2...). Benzene: 6 = 4 × 1 + 2, aromatic. A ring with 10 conjugated electrons (4 × 2 + 2) is aromatic too. A ring that is not fully conjugated, or does not reach a 4n + 2 count, is not.</p>"
  },
  {
   "id": "s2",
   "title": "Electrophilic aromatic substitution: the mechanism",
   "html": "<ol><li><strong>Make the electrophile</strong> E<sup>+</sup> with a catalyst: a protic acid (H<sub>2</sub>SO<sub>4</sub>, H<sub>3</sub>PO<sub>4</sub>) or a Lewis acid (AlCl<sub>3</sub>, FeCl<sub>3</sub>, FeBr<sub>3</sub>), i.e. a metal with an empty orbital.</li><li><strong>Slow step</strong>: the ring's π electrons attack E<sup>+</sup>, giving the <strong>Wheland intermediate</strong> (σ complex), a carbocation spread over the ring by resonance.</li><li><strong>Fast step</strong>: loss of the H<sup>+</sup> on the attacked carbon restores the three π doublets, so the ring is aromatic again.</li><li><strong>Regenerate the catalyst</strong> (e.g. AlCl<sub>4</sub><sup>−</sup> + H<sup>+</sup> → AlCl<sub>3</sub> + HCl).</li></ol><table><thead><tr><th scope='col'>Reaction</th><th scope='col'>Reagents</th><th scope='col'>Electrophile</th><th scope='col'>Group added</th></tr></thead><tbody><tr><th scope='row'>Halogenation</th><td>X<sub>2</sub> + FeX<sub>3</sub> or AlX<sub>3</sub></td><td>X<sup>+</sup> (Br<sub>2</sub> + FeBr<sub>3</sub> → Br<sup>+</sup> + FeBr<sub>4</sub><sup>−</sup>)</td><td>–X</td></tr><tr><th scope='row'>Nitration</th><td>HNO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub></td><td>NO<sub>2</sub><sup>+</sup>, nitronium (+ HSO<sub>4</sub><sup>−</sup> + H<sub>2</sub>O)</td><td>–NO<sub>2</sub></td></tr><tr><th scope='row'>Sulfonation</th><td>H<sub>2</sub>SO<sub>4</sub></td><td>HSO<sub>3</sub><sup>+</sup> (from 2 H<sub>2</sub>SO<sub>4</sub>)</td><td>–SO<sub>3</sub>H</td></tr><tr><th scope='row'>Friedel-Crafts alkylation</th><td>R–Cl + AlCl<sub>3</sub></td><td>R<sup>+</sup> (CH<sub>3</sub>Cl + AlCl<sub>3</sub> → CH<sub>3</sub><sup>+</sup> + AlCl<sub>4</sub><sup>−</sup>)</td><td>–R</td></tr><tr><th scope='row'>Friedel-Crafts acylation</th><td>RCOCl + AlCl<sub>3</sub></td><td>RC≡O<sup>+</sup>, acylium</td><td>–COR</td></tr></tbody></table><p>Exercise 2: benzene + Br<sub>2</sub>/FeBr<sub>3</sub> → bromobenzene + HBr, with FeBr<sub>3</sub> regenerated.</p>"
  },
  {
   "id": "s3",
   "title": "Exercise 3: Holleman's rule",
   "html": "<p>When a monosubstituted benzene (substituent Y) takes a second electrophile, check two things: <strong>activation</strong> (does Y speed up or slow down the reaction?) and <strong>orientation</strong> (does Y send E to ortho/para or to meta?). <strong>Holleman's rule</strong> answers both:</p><table><thead><tr><th scope='col'>Substituent</th><th scope='col'>Effect on rate</th><th scope='col'>Orientation</th></tr></thead><tbody><tr><th scope='row'>+I or +M donors (–CH<sub>3</sub>, –OH, –NH<sub>2</sub>)</th><td>activate</td><td>ortho and para; <strong>para is the major product</strong></td></tr><tr><th scope='row'>−I or −M withdrawers (–NO<sub>2</sub>, –COR, –SO<sub>3</sub>H)</th><td>deactivate</td><td>meta</td></tr><tr><th scope='row'>Halogens (–Cl, –Br)</th><td>deactivate (−I)</td><td>ortho and para (+M)</td></tr></tbody></table><table><thead><tr><th scope='col'>Substrate</th><th scope='col'>Reaction</th><th scope='col'>Products</th></tr></thead><tbody><tr><th scope='row'>Nitrobenzene + CH<sub>3</sub>Cl/AlCl<sub>3</sub></th><td>Friedel-Crafts alkylation</td><td>the solution gives 1-methyl-3-nitrobenzene (m-nitrotoluene), because NO<sub>2</sub> directs meta. In practice there is no reaction: Friedel-Crafts fails on a ring as deactivated as nitrobenzene. Read it as an orientation exercise; a reaction that does work, Br<sub>2</sub>/FeBr<sub>3</sub>, gives 1-bromo-3-nitrobenzene</td></tr><tr><th scope='row'>Chlorobenzene + H<sub>2</sub>SO<sub>4</sub></th><td>sulfonation</td><td>4-chlorobenzenesulfonic acid (major) + 2-chlorobenzenesulfonic acid (minor)</td></tr><tr><th scope='row'>Chloromethylbenzene + HNO<sub>3</sub>/H<sub>2</sub>SO<sub>4</sub></th><td>nitration</td><td>1-(chloromethyl)-2-nitrobenzene on the slide (with the para isomer)</td></tr><tr><th scope='row'>Toluene + CH<sub>3</sub>COCl/AlCl<sub>3</sub></th><td>Friedel-Crafts acylation</td><td>1-(4-methylphenyl)ethanone, p-methylacetophenone (major) + the ortho isomer (minor)</td></tr></tbody></table><p>Why para wins over ortho for a donor: there are two ortho positions but they sit next to the existing group, so the incoming group is crowded there; the para position is free.</p>"
  },
  {
   "id": "s4",
   "title": "Extra exercise 4: reactions on the side chain",
   "html": "<p>The carbon attached to the ring (the benzylic carbon) reacts without touching the ring. Toluene + K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> (oxidation) → <strong>benzoic acid</strong>, C<sub>6</sub>H<sub>5</sub>COOH. Toluene + Cl<sub>2</sub> under light or heat → <strong>benzyl chloride</strong> (chloromethylbenzene), C<sub>6</sub>H<sub>5</sub>CH<sub>2</sub>Cl, by <strong>radical substitution</strong>, not by electrophilic substitution on the ring (no Lewis acid).</p>"
  }
 ],
 "exam": [
  "Hückel: cyclic, planar, fully conjugated, 4n + 2 π electrons (6, 10...).",
  "EAS: make E⁺ → slow Wheland intermediate → fast loss of H⁺ → catalyst regenerated.",
  "Electrophiles: Br⁺, NO₂⁺ (nitronium), HSO₃⁺, R⁺, RCO⁺ (acylium).",
  "Holleman: +I/+M activate, ortho/para, para major; −I/−M deactivate, meta; halogens deactivate but ortho/para.",
  "NO₂ directs meta: nitrobenzene + Br₂/FeBr₃ → 1-bromo-3-nitrobenzene. The solution's CH₃Cl/AlCl₃ example → m-nitrotoluene would not react in practice (Friedel-Crafts fails on nitrobenzene).",
  "Chlorobenzene sulfonation → para major, ortho minor.",
  "Toluene acylation → p-methylacetophenone major.",
  "Toluene + K₂Cr₂O₇ → benzoic acid; + Cl₂/light → benzyl chloride (radical)."
 ],
 "mcqs": [
  {
   "q": "Exercise 1: which is NOT a criterion of Hückel's rule?",
   "options": [
    "The molecule is planar",
    "4n + 2 conjugated π electrons",
    "The ring contains a heteroatom",
    "The molecule is cyclic"
   ],
   "answer": 2,
   "why": "Hückel requires cyclic, planar, fully conjugated, 4n + 2 π electrons; heteroatoms are not required (solution slide 9).",
   "notes": [
    "Planar is one of Hückel's criteria.",
    "4n + 2 π electrons is the central Hückel criterion.",
    "Not required; benzene has none.",
    "Cyclic is one of Hückel's criteria."
   ],
   "tags": [
    "huckel",
    "aromaticity"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "criteria-inverted",
    "criteria-inverted",
    null,
    "criteria-inverted"
   ],
   "whyNot": [
    "Planar is one of Hückel's criteria.",
    "4n + 2 π electrons is the central Hückel criterion.",
    null,
    "Cyclic is one of Hückel's criteria."
   ]
  },
  {
   "q": "Exercise 1: a cyclic, planar, fully conjugated ring with 10 π electrons is:",
   "options": [
    "Aromatic only if it contains nitrogen",
    "Not aromatic: only 6 works",
    "Aromatic: 4 × 2 + 2 = 10",
    "Not aromatic: 10 is a multiple of 4n"
   ],
   "answer": 2,
   "why": "10 = 4 × 2 + 2, so with n = 2 the ring obeys Hückel's rule and is aromatic (solution slide 9).",
   "notes": [
    "Heteroatoms are not required.",
    "Any 4n + 2 count works.",
    "n = 2.",
    "10 is not a multiple of 4."
   ],
   "tags": [
    "huckel",
    "electron-count"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "criteria-inverted",
    "only-six",
    null,
    "4n-confusion"
   ],
   "whyNot": [
    "Heteroatoms are not required.",
    "Any 4n + 2 count works.",
    null,
    "10 is not a multiple of 4."
   ]
  },
  {
   "q": "In electrophilic aromatic substitution, the slow step is:",
   "options": [
    "Formation of the Wheland intermediate",
    "Regeneration of the catalyst",
    "Loss of H⁺ from the intermediate",
    "Formation of the Lewis acid catalyst itself"
   ],
   "answer": 0,
   "why": "Forming the Wheland intermediate breaks the aromatic π system, so it is the slow step (solution slide 2).",
   "notes": [
    "The ring loses aromaticity here.",
    "Catalyst regeneration is a fast final step, not the slow one.",
    "Losing H⁺ restores aromaticity, so it is fast.",
    "The catalyst is added, not made."
   ],
   "tags": [
    "EAS",
    "wheland"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "slow-fast-swap",
    "slow-fast-swap",
    "slow-fast-swap"
   ],
   "whyNot": [
    null,
    "Catalyst regeneration is a fast final step, not the slow one.",
    "Losing H⁺ restores aromaticity, so it is fast.",
    "The catalyst is added, not made."
   ],
   "followUps": {
    "2": [
     {
      "q": "Why is loss of H⁺ from the Wheland intermediate fast?",
      "options": [
       "It needs a Lewis acid",
       "It restores the aromatic ring",
       "It forms a carbocation",
       "It breaks the aromatic ring"
      ],
      "answer": 1,
      "why": "Losing H⁺ restores the three π doublets of the aromatic ring, which is strongly favourable (solution slide 2)."
     }
    ]
   }
  },
  {
   "q": "Exercise 2: Br₂ + FeBr₃ produce the electrophile:",
   "options": [
    "Br⁺",
    "Br•",
    "Br⁻",
    "HBr"
   ],
   "answer": 0,
   "why": "FeBr₃ takes Br⁻ from Br₂, leaving Br⁺ and FeBr₄⁻ (solution slide 10).",
   "notes": [
    "With FeBr₄⁻.",
    "Radicals come from light, not FeBr₃.",
    "An anion is a nucleophile.",
    "HBr is a by-product."
   ],
   "tags": [
    "bromination",
    "FeBr3"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "homo-hetero-swap",
    "electro-nucleo-swap",
    "byproduct-electrophile"
   ],
   "whyNot": [
    null,
    "Radicals come from light, not FeBr₃.",
    "An anion is a nucleophile.",
    "HBr is a by-product."
   ]
  },
  {
   "q": "Exercise 2: benzene + Br₂/FeBr₃ gives:",
   "options": [
    "Bromobenzene and HBr",
    "1,2-dibromocyclohexa-3,5-diene",
    "Benzyl bromide",
    "Bromocyclohexane"
   ],
   "answer": 0,
   "why": "Br⁺ substitutes one ring H, the Wheland intermediate loses H⁺, and H⁺ + FeBr₄⁻ gives HBr (solution slide 11).",
   "notes": [
    "Substitution keeps the ring aromatic.",
    "Addition would destroy aromaticity.",
    "The ring H is substituted, not a side chain.",
    "No H₂ is involved, so the ring is not hydrogenated."
   ],
   "tags": [
    "bromination",
    "product"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    null,
    "addition-on-arene",
    "side-chain-ring",
    "addition-on-arene"
   ],
   "whyNot": [
    null,
    "Addition would destroy aromaticity.",
    "The ring H is substituted, not a side chain.",
    "No H₂ is involved, so the ring is not hydrogenated."
   ]
  },
  {
   "q": "In nitration, HNO₃ + H₂SO₄ form the electrophile:",
   "options": [
    "HSO₃⁺",
    "NO₂⁻",
    "NO₃⁻",
    "NO₂⁺"
   ],
   "answer": 3,
   "why": "HNO₃ + H₂SO₄ → NO₂⁺ + HSO₄⁻ + H₂O; nitronium is the electrophile (solution slide 17).",
   "notes": [
    "That is the sulfonation electrophile.",
    "Nitrite is a nucleophile.",
    "An anion cannot be the electrophile.",
    "Solution slide 17."
   ],
   "tags": [
    "nitration",
    "nitronium"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "electrophile-swap",
    "electro-nucleo-swap",
    "electro-nucleo-swap",
    null
   ],
   "whyNot": [
    "That is the sulfonation electrophile.",
    "Nitrite is a nucleophile.",
    "An anion cannot be the electrophile.",
    null
   ]
  },
  {
   "q": "In Friedel-Crafts acylation, CH₃COCl + AlCl₃ form:",
   "options": [
    "The nitronium ion",
    "The acylium ion, CH₃C≡O⁺",
    "The methyl cation, CH₃⁺",
    "Acetic acid"
   ],
   "answer": 1,
   "why": "AlCl₃ takes Cl⁻ from the acyl chloride, leaving the acylium ion CH₃C≡O⁺ (solution slide 19).",
   "notes": [
    "The nitronium ion belongs to nitration, not acylation.",
    "Solution slide 19.",
    "That is from CH₃Cl, alkylation.",
    "No water is involved, so acetic acid does not form."
   ],
   "tags": [
    "acylation",
    "acylium"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "electrophile-swap",
    null,
    "electrophile-swap",
    "byproduct-electrophile"
   ],
   "whyNot": [
    "The nitronium ion belongs to nitration, not acylation.",
    null,
    "That is from CH₃Cl, alkylation.",
    "No water is involved, so acetic acid does not form."
   ]
  },
  {
   "q": "Holleman's rule: a +I or +M substituent on benzene:",
   "options": [
    "Deactivates the ring and directs meta",
    "Activates the ring and directs meta",
    "Has no effect on orientation",
    "Activates; ortho/para, para major"
   ],
   "answer": 3,
   "why": "+I/+M donors activate the ring and direct ortho/para, para major (solution slides 5 and 12).",
   "notes": [
    "That is −I/−M groups.",
    "Donors direct ortho/para.",
    "It decides orientation.",
    "Solution slides 5 and 12."
   ],
   "tags": [
    "holleman",
    "donors"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "meta-op-swap",
    "meta-op-swap",
    "no-delocalization",
    null
   ],
   "whyNot": [
    "That is −I/−M groups.",
    "Donors direct ortho/para.",
    "It decides orientation.",
    null
   ]
  },
  {
   "q": "By Holleman's rule, a chlorine on benzene:",
   "options": [
    "Activates the ring and directs meta",
    "Activates the ring and directs ortho/para",
    "Deactivates the ring and directs meta",
    "Deactivates the ring but directs ortho/para"
   ],
   "answer": 3,
   "why": "Halogens are −I (deactivating) but +M, which directs ortho/para (solution slide 5).",
   "notes": [
    "Halogens neither activate nor direct meta: they deactivate and direct ortho/para.",
    "Halogens deactivate.",
    "One solution slide says meta; the rule and the sulfonation result say ortho/para.",
    "−I slows; +M orients."
   ],
   "tags": [
    "holleman",
    "halogens"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "halogen-activates",
    "halogen-activates",
    "halogen-meta",
    null
   ],
   "whyNot": [
    "Halogens neither activate nor direct meta: they deactivate and direct ortho/para.",
    "Halogens deactivate.",
    "One solution slide says meta; the rule and the sulfonation result say ortho/para.",
    null
   ],
   "followUps": {
    "2": [
     {
      "q": "Chlorobenzene is sulfonated. The major product is:",
      "options": [
       "4-chlorobenzenesulfonic acid",
       "2-chlorobenzenesulfonic acid only",
       "3-chlorobenzenesulfonic acid",
       "Benzenesulfonic acid"
      ],
      "answer": 0,
      "why": "Ortho/para orientation, para major (solution slide 15)."
     }
    ]
   }
  },
  {
   "q": "Exercise 3 applied: nitrobenzene + Br₂/FeBr₃ gives mainly:",
   "options": [
    "1-bromo-4-nitrobenzene",
    "1-bromo-3-nitrobenzene",
    "Bromobenzene and HNO₃",
    "1-bromo-2-nitrobenzene"
   ],
   "answer": 1,
   "why": "–NO₂ is −M: it deactivates the ring and directs the electrophile meta, giving 1-bromo-3-nitrobenzene (solution slides 5 and 12).",
   "notes": [
    "Para substitution is for +I/+M donors; NO₂ withdraws.",
    "NO₂ is −M: it deactivates the ring and sends Br⁺ meta.",
    "EAS replaces a ring H; the NO₂ group stays on the ring.",
    "Ortho substitution is for donors and halogens; NO₂ directs meta."
   ],
   "tags": [
    "holleman",
    "nitrobenzene",
    "bromination"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "meta-op-swap",
    null,
    "ipso",
    "meta-op-swap"
   ],
   "whyNot": [
    "Para substitution is for +I/+M donors; NO₂ withdraws.",
    null,
    "EAS replaces a ring H; the NO₂ group stays on the ring.",
    "Ortho substitution is for donors and halogens; NO₂ directs meta."
   ]
  },
  {
   "q": "Exercise 3: the major product of sulfonating chlorobenzene is:",
   "options": [
    "3-chlorobenzenesulfonic acid",
    "4-chlorobenzenesulfonic acid",
    "2-chlorobenzenesulfonic acid",
    "Chlorosulfonylbenzene"
   ],
   "answer": 1,
   "why": "Cl directs ortho/para and para is major: 4-chlorobenzenesulfonic acid (solution slides 15 and 16).",
   "notes": [
    "Cl does not direct meta.",
    "Para major.",
    "Ortho is the minor product.",
    "Sulfonation adds –SO₃H to the ring; the Cl stays as it is."
   ],
   "tags": [
    "sulfonation",
    "chlorobenzene"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "halogen-meta",
    null,
    "ortho-major",
    "reagent-misread"
   ],
   "whyNot": [
    "Cl does not direct meta.",
    null,
    "Ortho is the minor product.",
    "Sulfonation adds –SO₃H to the ring; the Cl stays as it is."
   ]
  },
  {
   "q": "Exercise 3: the major product of toluene + CH₃COCl/AlCl₃ is:",
   "options": [
    "1-(2-methylphenyl)ethanone",
    "Benzoic acid",
    "1-(3-methylphenyl)ethanone",
    "1-(4-methylphenyl)ethanone"
   ],
   "answer": 3,
   "why": "CH₃ (+I) directs ortho/para, para major: 1-(4-methylphenyl)ethanone (solution slide 7).",
   "notes": [
    "The ortho isomer forms but is the minor product; para is major.",
    "Benzoic acid comes from side-chain oxidation, not acylation.",
    "CH₃ (+I) does not direct meta.",
    "p-methylacetophenone: para major."
   ],
   "tags": [
    "acylation",
    "toluene"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "ortho-major",
    "side-chain-ring",
    "meta-op-swap",
    null
   ],
   "whyNot": [
    "The ortho isomer forms but is the minor product; para is major.",
    "Benzoic acid comes from side-chain oxidation, not acylation.",
    "CH₃ (+I) does not direct meta.",
    null
   ],
   "followUps": {
    "0": [
     {
      "q": "Why is para usually favoured over ortho for a donor group?",
      "options": [
       "Para is the only position with a hydrogen",
       "Ortho positions are crowded by the existing group",
       "Ortho positions are deactivated by +I",
       "There are more para positions"
      ],
      "answer": 1,
      "why": "There are two ortho positions, but the existing group crowds them, so para wins; this steric reason is standard chemistry, not on the slides."
     }
    ]
   }
  },
  {
   "q": "For a second substitution on a monosubstituted benzene, the two criteria to check are:",
   "options": [
    "Hückel count and ring size",
    "Boiling point and solubility",
    "Chirality and conformation",
    "Activation and orientation"
   ],
   "answer": 3,
   "why": "For a second substitution check activation (rate) and orientation (o/p or meta) of the first group (solution slide 4).",
   "notes": [
    "That decides aromaticity.",
    "Physical properties do not decide this.",
    "Chirality and conformation do not decide where a second electrophile goes.",
    "Solution slide 4."
   ],
   "tags": [
    "activation",
    "orientation"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "huckel-orientation",
    "technique-swap",
    "geometric-optical",
    null
   ],
   "whyNot": [
    "That decides aromaticity.",
    "Physical properties do not decide this.",
    "Chirality and conformation do not decide where a second electrophile goes.",
    null
   ]
  },
  {
   "q": "Extra exercise 4: toluene + K₂Cr₂O₇ gives:",
   "options": [
    "Benzyl chloride",
    "Benzoic acid",
    "Methylcyclohexane",
    "Phenol"
   ],
   "answer": 1,
   "why": "K₂Cr₂O₇ oxidizes the side-chain CH₃ to COOH: benzoic acid (solution slide 20).",
   "notes": [
    "That needs Cl₂ and light.",
    "The side chain is oxidized to COOH.",
    "That is hydrogenation.",
    "The ring is not oxidized."
   ],
   "tags": [
    "side-chain",
    "oxidation"
   ],
   "level": "application",
   "sec": "s4",
   "miss": [
    "reagent-misread",
    null,
    "reagent-misread",
    "side-chain-ring"
   ],
   "whyNot": [
    "That needs Cl₂ and light.",
    null,
    "That is hydrogenation.",
    "The ring is not oxidized."
   ]
  },
  {
   "q": "Extra exercise 4: toluene + Cl₂ under light gives benzyl chloride by:",
   "options": [
    "Electrophilic substitution on the ring",
    "Nucleophilic substitution",
    "Radical substitution on the side chain",
    "Electrophilic addition"
   ],
   "answer": 2,
   "why": "Light makes Cl• radicals, which substitute an H of the side-chain CH₃: radical substitution (solution slide 20).",
   "notes": [
    "That needs a Lewis acid and puts Cl on the ring.",
    "Toluene has no leaving group.",
    "No Lewis acid; light makes Cl•.",
    "Nothing adds to a π bond."
   ],
   "tags": [
    "radical-substitution",
    "benzyl-chloride"
   ],
   "level": "application",
   "sec": "s4",
   "miss": [
    "side-chain-ring",
    "reaction-type-swap",
    null,
    "reaction-type-swap"
   ],
   "whyNot": [
    "That needs a Lewis acid and puts Cl on the ring.",
    "Toluene has no leaving group.",
    null,
    "Nothing adds to a π bond."
   ]
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Hückel's rule?",
   "back": "Cyclic, planar, fully conjugated, 4n + 2 π electrons."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Four steps of EAS?",
   "back": "Make E⁺; slow Wheland intermediate; fast loss of H⁺; catalyst regenerated."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Electrophiles of the five EAS reactions?",
   "back": "X⁺, NO₂⁺, HSO₃⁺, R⁺, RCO⁺."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Holleman's rule?",
   "back": "+I/+M: activate, o/p, para major. −I/−M: deactivate, meta. Halogens: deactivate, o/p."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Nitrobenzene + CH₃Cl/AlCl₃?",
   "back": "Solution: m-nitrotoluene, an orientation answer. In practice no reaction: Friedel-Crafts fails on strongly deactivated rings."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Toluene + CH₃COCl/AlCl₃?",
   "back": "p-methylacetophenone (major) + ortho isomer."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Toluene side-chain reactions?",
   "back": "K₂Cr₂O₇ → benzoic acid; Cl₂/light → benzyl chloride (radical)."
  }
 ],
 "deeper": [],
 "resources": [
  {
   "note": "On this site",
   "title": "Electronic effects and reaction mechanisms",
   "url": "#/lecture/chem1-org-effects-reactions",
   "kind": "Lecture",
   "why": "The lecture this tutorial practises.",
   "img": "icons/icon-512.png"
  },
  {
   "note": "On this site",
   "title": "Introduction: carbon, hybridization and formulas",
   "url": "#/lecture/chem1-org-intro",
   "kind": "Lecture",
   "why": "The lecture this tutorial practises.",
   "img": "icons/icon-512.png"
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Tutorial series 5 (Prof. T. Ouchbani, 2025-2026)",
   "url": "https://drive.google.com/file/d/1eRfkjJxAlmyPgsPj6wsnt4e576lBPazh/view?usp=drivesdk"
  },
  {
   "name": "Tutorial series 5 solutions (Prof. T. Ouchbani, 2025-2026)",
   "url": "https://drive.google.com/file/d/1JwRa4bVWsiAbAnsOzhWinWWjIXWSTolw/view?usp=drivesdk"
  }
 ],
 "verified": "5 Dec 2026"
};
