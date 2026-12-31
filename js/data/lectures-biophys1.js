/* biophys1: 6 lectures, merged for upload. Edit the source files, not this one. */
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["biophys1-radioactivity"] = {
 "id": "biophys1-radioactivity",
 "subject": "biophys1",
 "group": "Biophysics",
 "title": "Radioactivity: general concepts",
 "sourceFile": "1 Radioactivity general concepts (2025-2026) (Biophysics, Pr. Hasnae Guerrouj)",
 "sourceUrl": "https://drive.google.com/file/d/1n0zt6m-wqy8n-fsQRvrvhXsAtbsF-ZIG/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Ionising radiation and radioactive transformations",
   "html": "<p>Radioactivity is a <strong>spontaneous</strong> phenomenon whose origin is the <strong>instability of the nucleus</strong>: the unstable nucleus \"decays\" until it becomes stable, emitting <strong>ionising radiation</strong> (IR) on the way. A radiation is a propagation of energy in space as waves or particles; it may or may not be charged or have a mass.</p><table><thead><tr><th>Class</th><th>Members</th><th>Mass / charge</th></tr></thead><tbody><tr><td>Charged particles</td><td>α, e⁻, β⁻, β⁺, p⁺</td><td>Mass and charge</td></tr><tr><td>Photons</td><td>X-rays, γ rays</td><td>No mass, no charge</td></tr><tr><td>Neutrons</td><td>n</td><td>No charge; mass a little above the proton</td></tr></tbody></table><p>Two kinds of radioactive transformation exist. <strong>Disintegration</strong>: an excess of nucleons; the parent X* becomes a chemically different atom Y (stable) or Y* (left excited, e.g. metastable ⁹⁹ᵐTc), with emission of radiation. <strong>De-excitation</strong>: the nucleus keeps an excess of energy, usually <strong>after</strong> an α, β or EC disintegration, and releases it as γ photons. Charge, energy and momentum are conserved. A radioactive nucleus can also capture an electron from a shell close to the nucleus, mostly K.</p><p><strong>Ionisation</strong>: the energy is enough to eject the electron and leave a positive ion. <strong>Excitation</strong>: not enough, so it only moves an electron from an inner to an outer orbit.</p>"
  },
  {
   "id": "s1",
   "title": "Atoms, nuclides and units",
   "html": "<p><strong>Atom</strong>: the smallest component of matter with a chemical identity; a nucleus of protons (+1.602 × 10⁻¹⁹ C) and neutrons (no charge) surrounded by electrons. A neutral atom has as many electrons as protons. Masses: proton 1.673 × 10⁻²⁷ kg, neutron 1.675 × 10⁻²⁷ kg, electron 9.109 × 10⁻³¹ kg.</p><p><strong>Bohr model</strong>: circular orbits called shells K, L, M…, each with a principal quantum number n = 1, 2, 3…, filled in order from K. A shell holds at most <strong>2n²</strong> electrons. Each orbit is an energy level, the binding energy Eₙ, which is <strong>negative</strong>: removing the electron needs more energy than Eₙ.</p><p><sup>A</sup><sub>Z</sub>X: A = N + Z (nucleons); <strong>Z</strong> (number of protons) defines the chemical element and its <strong>chemical</strong> properties; <strong>A</strong> determines the <strong>physical</strong> properties.</p><table><thead><tr><th>Family</th><th>Constant</th><th>Varies</th><th>Example</th></tr></thead><tbody><tr><td>Isotopes</td><td>Z</td><td>A</td><td>¹²³I, ¹²⁴I, ¹²⁵I, ¹²⁷I, ¹³¹I (Z = 53)</td></tr><tr><td>Isobars</td><td>A</td><td>Z</td><td>⁶⁰Zn (Z = 30), ⁶⁰Cu (Z = 29), ⁶⁰Ni (Z = 28)</td></tr><tr><td>Isotones</td><td>N</td><td>Z</td><td>N = 28: ⁵²Cr, ⁵⁴Fe; N = 50: ⁸⁶Kr, ⁸⁷Rb; N = 82: ¹³⁶Xe, ¹³⁸Ba</td></tr><tr><td>Isomers</td><td>Same nucleus</td><td>Energy state</td><td>⁹⁹ᵐTc and ⁹⁹Tc (Z = 43)</td></tr></tbody></table><p>Slide error: copper-60 has Z = 29 (N = 31) and nickel-60 has Z = 28 (N = 32); slide 13 prints Z = 31 for copper and Z = 32 for nickel. Neutron number of ¹³¹I: N = 131 − 53 = 78.</p><table><thead><tr><th>Quantity</th><th>Value</th></tr></thead><tbody><tr><td>1 eV</td><td>1.602 × 10⁻¹⁹ J (energy gained by an electron across 1 V); keV, MeV and GeV are the usual multiples</td></tr><tr><td>E = mc²</td><td>Mass and energy are equivalent; masses are written in MeV/c² (c = 3 × 10⁸ m/s)</td></tr><tr><td>1 u</td><td>1/12 of the mass of a ¹²C atom = 1.66 × 10⁻²⁷ kg = 1.5 × 10⁻¹⁰ J ≈ 931 MeV/c²</td></tr><tr><td>Electron mass</td><td>0.511 MeV = 511 keV</td></tr><tr><td>Avogadro number</td><td>6.02 × 10²³ atoms per mole</td></tr></tbody></table>"
  },
  {
   "id": "s2",
   "title": "Types of decay",
   "html": "<p>Each decay has a cause, emitted radiations and a medical use.</p><table><thead><tr><th>Decay</th><th>Cause</th><th>Emission and change</th><th>Use</th></tr></thead><tbody><tr><td>β⁻</td><td>Excess of neutrons</td><td>n → p + e⁻ + antineutrino; Z + 1, A unchanged; energy shared between the two</td><td>Targeted radionuclide (metabolic) therapy: ¹³¹I for thyroid cancer, ¹⁵³Sm for metastatic bone pain</td></tr><tr><td>β⁺</td><td>Excess of protons; energy above 1.022 MeV</td><td>p → n + positron + neutrino; Z − 1</td><td>PET</td></tr><tr><td>Electron capture (EC)</td><td>Excess of protons; low energy below 1.022 MeV; heavy nuclei (high Z)</td><td>Proton + K electron → neutron + neutrino; Z − 1</td><td>Competes with β⁺</td></tr><tr><td>α</td><td>Heavy nucleus, N > 126, strong proton repulsion</td><td>Helium nucleus (2 p + 2 n), 4-9 MeV; Z − 2, A − 4</td><td></td></tr><tr><td>γ</td><td>Excited nucleus after α, β⁻, β⁺ or EC</td><td>Photons, E = hν = Eᵢ − E_f; Z and A unchanged</td><td>Isomeric γ of ⁹⁹ᵐTc</td></tr></tbody></table><p><strong>β⁻</strong>: the electron interacts with matter; the antineutrino is neutral, has almost no mass and is undetectable, with no interaction with matter. <strong>β⁺</strong>: E⁺max = [M(A,Z) − M(A,Z−1)]c² − 2mₑc², so the threshold is 2 × 0.511 = <strong>1.022 MeV</strong>. The positron loses its energy in matter, meets an electron and <strong>annihilates</strong> into <strong>two photons of 0.511 MeV emitted at 180°</strong>; detecting the pair in coincidence is the basis of PET.</p><p><strong>After EC</strong> the instability passes from the nucleus to the shells: the K-shell hole is filled by electrons from outer shells, emitting a <strong>fluorescence X-ray</strong>; sometimes an <strong>Auger electron</strong> is ejected from an outer orbit instead.</p><p><strong>γ emission</strong>: instantaneous when it occurs within 10⁻⁶ s to 1 s; <strong>isomeric</strong> when delayed beyond 1 s.</p>"
  },
  {
   "id": "s3",
   "title": "Decay law, activity and half-life",
   "html": "<p>Decay is <strong>random</strong>: the moment a nucleus transforms cannot be predicted, but its probability per unit time, the <strong>radioactive constant λ</strong>, is a characteristic of the nuclide and independent of physical or chemical conditions and of the age of the atom. <strong>N(t) = N₀·e^(−λt)</strong> (exponential decrease); the <strong>activity</strong>, the number of disintegrations per second of the source, follows <strong>A(t) = A₀·e^(−λt)</strong>.</p><table><thead><tr><th>Unit</th><th>Definition</th></tr></thead><tbody><tr><td>Becquerel (Bq)</td><td>1 disintegration per second; the SI unit, MBq in practice</td></tr><tr><td>Curie (Ci)</td><td>Classical unit, the activity of 1 g of radium; 1 Ci = 3.7 × 10¹⁰ Bq</td></tr><tr><td>1 mCi</td><td>3.7 × 10⁷ Bq = 37 MBq</td></tr></tbody></table><p><strong>Half-life T</strong>: the time needed to halve the activity. e^(−λT) = 1/2, so <strong>T = ln 2/λ = 0.693/λ</strong>. It is a characteristic of the radionuclide, from fractions of a second to billions of years.</p><table><thead><tr><th>Nuclide</th><th>Half-life</th></tr></thead><tbody><tr><td>¹²B</td><td>0.02 s</td></tr><tr><td>⁹⁹ᵐTc</td><td>6 h</td></tr><tr><td>³²P</td><td>14.3 days</td></tr><tr><td>³H (tritium)</td><td>12.3 years</td></tr><tr><td>²³⁸U</td><td>4.5 × 10⁹ years</td></tr></tbody></table><table><thead><tr><th>Time</th><th>Residual activity</th></tr></thead><tbody><tr><td>T</td><td>A₀/2</td></tr><tr><td>2T</td><td>A₀/4</td></tr><tr><td>3T</td><td>A₀/8</td></tr><tr><td>nT</td><td>A₀/2ⁿ</td></tr><tr><td>10T</td><td>A₀/1024: no further exposure risk</td></tr><tr><td>Any t</td><td>A = A₀·e^(−(t/T)·ln 2)</td></tr></tbody></table><p>On a log scale ln A falls in a straight line, from ln A₀ to ln(A₀/2) at T.</p><p><strong>Effective half-life</strong>: Tp is the physical half-life (decay only); Tb the biological half-life, the time the body needs to process and eliminate half of a substance; Te the time for the activity in tissues to halve through decay and elimination together: <strong>1/Te = 1/Tp + 1/Tb</strong>, so Te is shorter than both. Either clearing can dominate, depending on the nuclide.</p><p><strong>Filiation</strong>: nuclei linked by successive decays, A* → B* → C* …, are genetically linked. <strong>Molybdenum generator</strong>: ⁹⁹Mo (Z = 42, T₁ = 67 h, λ₁ = 10⁻²/h) → ⁹⁹ᵐTc (Z = 43, T₂ = 6 h, λ₂ = 12 × 10⁻²/h) → ⁹⁹Tc (Z = 43). With T₁ > T₂ the ratio A₂/A₁ is constant and the daughter decreases with the parent's half-life T₁: a balance regime (transient equilibrium).</p>"
  }
 ],
 "exam": [
  "Radioactivity: spontaneous decay of unstable nuclei emitting ionising radiation.",
  "Z → chemical properties; A → physical properties.",
  "Isotopes (same Z), isobars (same A), isotones (same N), isomers (energy states: ⁹⁹ᵐTc).",
  "1 eV = 1.602×10⁻¹⁹ J; 1 u ≈ 931 MeV/c²; mₑ = 0.511 MeV.",
  "Ionisation ejects an electron; excitation moves it outward.",
  "β⁻: excess n → e⁻ + antineutrino (therapy).",
  "β⁺: excess p, > 1.022 MeV → annihilation, two 511 keV photons at 180° (PET).",
  "Electron capture: K electron captured, X-rays or Auger electrons.",
  "α: heavy nuclei → ⁴He; γ: de-excitation, Z unchanged.",
  "A = A₀·e^(−λt); T = 0.693/λ; 1 Ci = 3.7×10¹⁰ Bq; after 10 T ≈ A₀/1024."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Radioactive transformations",
   "caption": "Why a nucleus decays and what it emits. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs>",
   "parts": {
    "bm": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"20\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "β⁻: excess neutrons",
      "→ e⁻ + antineutrino"
     ],
     "lx": 105,
     "ly": 68
    },
    "bp": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"200\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "β⁺: excess protons",
      "→ positron (PET)"
     ],
     "lx": 285,
     "ly": 68
    },
    "ec": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"380\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Electron capture:",
      "→ X-rays, Auger e⁻"
     ],
     "lx": 465,
     "ly": 68
    },
    "a": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"560\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "α: heavy nuclei",
      "→ ⁴He nucleus"
     ],
     "lx": 645,
     "ly": 68
    },
    "g": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"120\" y=\"170\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "γ de-excitation:",
      "photon, Z unchanged"
     ],
     "lx": 230,
     "ly": 198
    },
    "law": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"420\" y=\"170\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "N(t) = N₀·e^(−λt);",
      "T = 0.693 / λ"
     ],
     "lx": 530,
     "ly": 198
    }
   },
   "arrows": {
    "bm": [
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
    "bp": [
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
    "ec": [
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
    "a": [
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
    "g": [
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
    "law": [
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
   "root": "Radioactivity",
   "branches": [
    [
     "Nuclides",
     [
      "Z: chemistry, A: physics",
      "Isotopes, isobars, isotones, isomers"
     ]
    ],
    [
     "Units",
     [
      "1 eV = 1.6×10⁻¹⁹ J",
      "1 u = 931 MeV",
      "e⁻ = 0.511 MeV"
     ]
    ],
    [
     "Decays",
     [
      "β⁻: therapy",
      "β⁺: PET (2 × 511 keV)",
      "Electron capture: X-rays",
      "α: ⁴He",
      "γ: de-excitation"
     ]
    ],
    [
     "Decay law",
     [
      "A = A₀e^(−λt)",
      "T = 0.693/λ",
      "A₀/2ⁿ",
      "Bq, Ci = 3.7×10¹⁰ Bq"
     ]
    ]
   ]
  }
 },
 "mcqs": [
  {
   "q": "A nucleus is radioactive when it:",
   "options": [
    "Can capture an electron on an electronic layer often close to the nucleus",
    "Can desexcite by emitting electromagnetic radiation",
    "Has a high binding energy that ensures the cohesion of its nucleons",
    "Emits one or more ionizing radiations",
    "Is transformed by disintegration or desexcitation"
   ],
   "answers": [
    0,
    1,
    3,
    4
   ],
   "multi": true,
   "why": "A radioactive nucleus is unstable: it evolves spontaneously towards stability by disintegration (α, β⁻, β⁺, or electron capture of an electron from a shell close to the nucleus, mostly K) or by de-excitation with γ photons, and in doing so emits ionising radiation. A strong binding energy holding the nucleons together is what a stable nucleus has.",
   "notes": [
    "",
    "",
    "Radioactivity comes from an unstable nucleus with excess energy; strong cohesion of the nucleons is the mark of stability.",
    "",
    ""
   ],
   "tags": [
    "radioactivity - definition",
    "radioactive transformations"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    null,
    "binding-energy-means-radioactive",
    null,
    null
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-biophys-23",
    "label": "Biophysics exam 2023"
   },
   "followUps": {},
   "clip": {
    "url": "https://www.youtube.com/watch?v=7Q192buuIYI",
    "start": 0,
    "end": 213,
    "caption": "The three types of radioactive decay (alpha, beta, gamma) and what each emits."
   }
  },
  {
   "q": "A radioactive disintegration (decay) is a reaction that:",
   "options": [
    "Follows a desexcitation",
    "Can produce a metastable element",
    "Emits charged particles",
    "Results in an atom chemically identical to the initial atom",
    "Can produce a stable atom"
   ],
   "answers": [
    1,
    2,
    4
   ],
   "multi": true,
   "why": "In a disintegration the parent X* becomes another element Y, either stable or left excited (Y*), as ⁹⁹Mo gives metastable ⁹⁹ᵐTc. α, β⁻ and β⁺ decays emit charged particles. The de-excitation comes after the disintegration that left the nucleus excited, not before it.",
   "notes": [
    "The order is reversed: de-excitation usually follows a disintegration that leaves the daughter nucleus excited.",
    "",
    "",
    "Disintegration changes Z, so the daughter is another chemical element.",
    ""
   ],
   "tags": [
    "disintegration - products",
    "disintegration vs de-excitation"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "decay-after-deexcitation",
    null,
    null,
    "daughter-same-element",
    null
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-biophys-23",
    "label": "Biophysics exam 2023"
   },
   "followUps": {},
   "clip": {
    "url": "https://www.youtube.com/watch?v=7Q192buuIYI",
    "start": 0,
    "end": 213,
    "caption": "The three types of radioactive decay (alpha, beta, gamma) and what each emits."
   }
  },
  {
   "q": "Which number of an atom decides its chemical properties?",
   "options": [
    "Its atomic number Z",
    "Its mass number A",
    "Its neutron number N",
    "Its nuclear energy state"
   ],
   "answer": 0,
   "why": "Z, the number of protons and so of electrons in the neutral atom, defines the chemical element and its chemistry. A = N + Z decides the physical properties.",
   "notes": [
    "",
    "A = N + Z decides the physical properties, such as the mass, not the chemistry.",
    "Isotones share N but have different Z, so they are different elements.",
    "Isomers differ only in nuclear energy state and keep the same chemistry."
   ],
   "tags": [
    "atomic nomenclature - Z and A"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "A-sets-chemistry",
    "N-sets-chemistry",
    "energy-state-sets-chemistry"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioactivity/09.webp",
     "lec": "Radioactivity: general concepts",
     "n": 9
    }
   ]
  },
  {
   "q": "⁹⁹ᵐTc and ⁹⁹Tc are:",
   "options": [
    "Isobars",
    "Isotones",
    "Isotopes",
    "Isomers"
   ],
   "answer": 3,
   "why": "Isomers are identical nuclei, here Z = 43 and A = 99, in different energy states; ⁹⁹ᵐTc is the metastable excited state that reaches ⁹⁹Tc by isomeric γ emission.",
   "notes": [
    "Isobars share A but differ in Z; here Z is the same.",
    "Isotones share N but differ in Z; these two share both Z and N.",
    "Isotopes share Z but differ in A; here A is the same too.",
    ""
   ],
   "tags": [
    "isomers - 99mTc"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "isomer-as-isobar",
    "isomer-as-isotone",
    "isomer-as-isotope",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioactivity/13.webp",
     "lec": "Radioactivity: general concepts",
     "n": 13
    }
   ]
  },
  {
   "q": "⁶⁰Zn, ⁶⁰Cu and ⁶⁰Ni are grouped together because they share the same:",
   "options": [
    "Atomic number",
    "Chemical properties",
    "Mass number",
    "Neutron number"
   ],
   "answer": 2,
   "why": "Isobars have the same mass number A but different Z: Zn has Z = 30, Cu Z = 29 and Ni Z = 28, so N is 30, 31 and 32.",
   "notes": [
    "Each has a different Z: 30, 29 and 28.",
    "Different Z means different elements, so the chemistry differs.",
    "",
    "N differs too: 30, 31 and 32."
   ],
   "tags": [
    "isobars - definition"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "isobar-same-Z",
    "isobar-same-chemistry",
    null,
    "isobar-same-N"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioactivity/12.webp",
     "lec": "Radioactivity: general concepts",
     "n": 12
    }
   ]
  },
  {
   "q": "Iodine-123, iodine-127 and iodine-131 have:",
   "options": [
    "The same mass number",
    "The same physical properties",
    "Different numbers of neutrons",
    "The same chemical properties",
    "The same atomic number"
   ],
   "answers": [
    2,
    3,
    4
   ],
   "multi": true,
   "why": "They are isotopes: same Z = 53, so the same element with the same chemistry, but different A, so different neutron numbers and different physical properties, such as stability and half-life.",
   "notes": [
    "A differs: 123, 127 and 131.",
    "A, which differs, decides the physical properties.",
    "",
    "",
    ""
   ],
   "tags": [
    "isotopes - iodine"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "isotope-same-A",
    "isotope-same-physics",
    null,
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioactivity/12.webp",
     "lec": "Radioactivity: general concepts",
     "n": 12
    }
   ]
  },
  {
   "q": "Iodine-131 has Z = 53. How many neutrons does its nucleus contain?",
   "options": [
    "78",
    "53",
    "131",
    "184"
   ],
   "answer": 0,
   "why": "N = A − Z = 131 − 53 = 78.",
   "notes": [
    "",
    "53 is Z, the number of protons.",
    "131 is A, the total number of nucleons.",
    "184 is A + Z; neutrons are A − Z."
   ],
   "tags": [
    "neutron number - calculation"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    null,
    "N-equals-Z",
    "N-equals-A",
    "N-equals-A-plus-Z"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioactivity/03.webp",
     "lec": "Radioactivity: general concepts",
     "n": 3
    }
   ]
  },
  {
   "q": "In Bohr's model of the atom:",
   "options": [
    "Electrons move on circular orbits labelled K, L, M",
    "Shells are filled in order, K first, then L and M",
    "A shell can hold at most n electrons",
    "Each orbit corresponds to a principal quantum number n",
    "The binding energy Eₙ of an orbital electron is positive"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "Bohr's atom has circular orbits, the shells K, L, M…, each with a principal quantum number n = 1, 2, 3… and an energy level. Shell n holds at most 2n² electrons, filled from K outwards. Eₙ is negative: at least that much energy must be supplied to remove the electron.",
   "notes": [
    "",
    "",
    "The maximum is 2n² electrons: 2 on K, 8 on L, 18 on M.",
    "",
    "Eₙ is negative; energy must be supplied to tear the electron away."
   ],
   "tags": [
    "Bohr model",
    "electron shells - 2n2"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    null,
    "shell-capacity-n",
    null,
    "binding-energy-positive"
   ],
   "followUps": {}
  },
  {
   "q": "1 eV is equal to:",
   "options": [
    "1.602 × 10⁻¹³ J",
    "1.602 × 10⁻¹⁹ J",
    "3.7 × 10¹⁰ J",
    "1.66 × 10⁻²⁷ J"
   ],
   "answer": 1,
   "why": "An electronvolt is the energy an electron gains crossing a potential difference of 1 V: E = qV = 1.602 × 10⁻¹⁹ C × 1 V = 1.602 × 10⁻¹⁹ J.",
   "notes": [
    "1.602 × 10⁻¹³ J is 1 MeV, a million times more.",
    "",
    "3.7 × 10¹⁰ is the number of becquerels in one curie.",
    "1.66 × 10⁻²⁷ is the atomic mass unit in kilograms."
   ],
   "tags": [
    "electronvolt - joules"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "eV-vs-MeV",
    null,
    "eV-vs-curie",
    "eV-vs-amu"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioactivity/15.webp",
     "lec": "Radioactivity: general concepts",
     "n": 15
    }
   ]
  },
  {
   "q": "One atomic mass unit corresponds to an energy of about:",
   "options": [
    "1.022 MeV",
    "1.66 MeV",
    "0.511 MeV",
    "931 MeV"
   ],
   "answer": 3,
   "why": "1 u = 1.66 × 10⁻²⁷ kg; E = mc² = 1.66 × 10⁻²⁷ × (3 × 10⁸)² ≈ 1.5 × 10⁻¹⁰ J, and 1.5 × 10⁻¹⁰ / 1.6 × 10⁻¹⁹ ≈ 931 × 10⁶ eV, so 1 u ≈ 931 MeV/c².",
   "notes": [
    "1.022 MeV is two electron masses, the β⁺ threshold.",
    "1.66 comes from the mass of 1 u in kg, 1.66 × 10⁻²⁷, not from its energy.",
    "0.511 MeV is the rest energy of an electron.",
    ""
   ],
   "tags": [
    "atomic mass unit - 931 MeV",
    "E = mc2"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "amu-vs-beta-plus-threshold",
    "amu-mass-as-energy",
    "amu-vs-electron",
    null
   ],
   "followUps": {}
  },
  {
   "q": "A radiation gives an orbital electron enough energy to move it to an outer shell, but not to free it from the atom. This is:",
   "options": [
    "Electron capture",
    "Annihilation",
    "Excitation",
    "Ionisation"
   ],
   "answer": 2,
   "why": "If the energy transferred is not enough to remove the electron from the atom, it only moves the electron from an inner to an outer orbit: excitation. Ionisation ejects it and leaves a positive ion.",
   "notes": [
    "In electron capture the nucleus takes in an orbital electron.",
    "Annihilation is the meeting of a positron and an electron, giving two 511 keV photons.",
    "",
    "Ionisation ejects the electron from the atom, leaving a positive ion."
   ],
   "tags": [
    "ionisation vs excitation"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "excitation-as-EC",
    "excitation-as-annihilation",
    null,
    "excitation-as-ionisation"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioactivity/20.webp",
     "lec": "Radioactivity: general concepts",
     "n": 20
    }
   ]
  },
  {
   "q": "Which of these radiations have neither mass nor electric charge?",
   "options": [
    "α particles",
    "γ rays",
    "β⁺ particles",
    "Neutrons",
    "X-rays"
   ],
   "answers": [
    1,
    4
   ],
   "multi": true,
   "why": "X and γ photons carry no mass and no charge. Neutrons are neutral but have a mass a little above the proton's; α, β⁻, β⁺ and protons have both mass and charge.",
   "notes": [
    "An α particle is a helium nucleus with charge +2 and mass 4 u.",
    "",
    "A positron carries a positive charge and the mass of an electron.",
    "Neutrons are uncharged but have a mass slightly above the proton's.",
    ""
   ],
   "tags": [
    "ionising radiation - mass and charge"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "alpha-neutral",
    null,
    "positron-neutral",
    "neutron-massless",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioactivity/19.webp",
     "lec": "Radioactivity: general concepts",
     "n": 19
    }
   ]
  },
  {
   "q": "In β⁻ decay:",
   "options": [
    "The emitted energy is shared between the electron and the antineutrino",
    "The antineutrino interacts strongly with matter",
    "The parent nucleus has an excess of neutrons",
    "The atomic number falls by one",
    "An electron and an antineutrino are emitted"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "β⁻ decay corrects an excess of neutrons: a neutron becomes a proton, so Z rises by one and A is unchanged. An electron and an antineutrino leave the nucleus and share the energy, so the electron energy varies. The antineutrino is neutral, nearly massless and practically undetectable.",
   "notes": [
    "",
    "The antineutrino is neutral, nearly massless and has practically no interaction with matter.",
    "",
    "A neutron becomes a proton, so Z rises by one.",
    ""
   ],
   "tags": [
    "beta-minus decay - mechanism"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    "antineutrino-interacts",
    null,
    "beta-minus-Z-falls",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioactivity/23.webp",
     "lec": "Radioactivity: general concepts",
     "n": 23
    }
   ]
  },
  {
   "q": "Targeted radionuclide therapy with β⁻ emitters includes:",
   "options": [
    "Technetium-99m for scintigraphy",
    "Samarium-153 for painful bone metastases",
    "Positron emitters for positron emission tomography",
    "Iodine-131 for thyroid cancer"
   ],
   "answers": [
    1,
    3
   ],
   "multi": true,
   "why": "The β⁻ electron deposits its energy close to where the radionuclide is fixed, which is used for metabolic radiotherapy: iodine-131 for thyroid cancer and samarium-153 for metastatic bone pain.",
   "notes": [
    "⁹⁹ᵐTc is an isomer that emits γ photons for imaging, not a β⁻ therapy agent.",
    "",
    "PET uses β⁺ emitters and the two 511 keV annihilation photons; it is imaging, not therapy.",
    ""
   ],
   "tags": [
    "beta-minus - medical uses"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "Tc99m-as-therapy",
    null,
    "PET-as-beta-therapy",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioactivity/24.webp",
     "lec": "Radioactivity: general concepts",
     "n": 24
    }
   ]
  },
  {
   "q": "β⁺ decay is possible only if the mass-energy difference between parent and daughter exceeds:",
   "options": [
    "1.022 MeV",
    "0.511 MeV",
    "2.044 MeV",
    "931 MeV"
   ],
   "answer": 0,
   "why": "E⁺max = [M(A,Z) − M(A,Z−1)]c² − 2mₑc²: the transition must supply two electron rest masses, 2 × 0.511 = 1.022 MeV, before the positron gets any kinetic energy. Below this, only electron capture is possible.",
   "notes": [
    "",
    "0.511 MeV is one electron rest mass; two are needed.",
    "2.044 MeV is four electron rest masses; two are needed.",
    "931 MeV is the energy of one atomic mass unit."
   ],
   "tags": [
    "beta-plus decay - 1.022 MeV threshold"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "threshold-one-electron",
    "threshold-four-electrons",
    "threshold-amu"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioactivity/27.webp",
     "lec": "Radioactivity: general concepts",
     "n": 27
    }
   ]
  },
  {
   "q": "The annihilation reaction:",
   "options": [
    "Occurs during an interaction between a positron and matter",
    "Leads to the production of two electrons emitted at 90° from each other",
    "Leads to the production of two photons with an energy of 511 keV each",
    "Constitutes the physical basis of positron emission tomography"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "The exercise sheet gives no key; this follows slide 25. The positron emitted in β⁺ decay slows down in matter and annihilates with an electron of the medium; the two masses become two γ photons of 0.511 MeV each, emitted in opposite directions at 180°. Detecting these pairs in coincidence is the basis of PET.",
   "notes": [
    "",
    "Annihilation gives two photons, not electrons, and they leave at 180°, not 90°.",
    "",
    ""
   ],
   "tags": [
    "annihilation - 511 keV photons",
    "PET"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    "annihilation-products",
    null,
    null
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-exercises-1",
    "label": "Biophysics exercises I"
   },
   "followUps": {},
   "clip": {
    "url": "https://www.youtube.com/watch?v=GHLBcCv4rqk",
    "start": 0,
    "end": 93,
    "caption": "Animation of how a PET scan works, from positron annihilation to the two 511 keV photons detected."
   },
   "slides": [
    {
     "src": "files/slides/biophys1-radioactivity/25.webp",
     "lec": "Radioactivity: general concepts",
     "n": 25
    }
   ]
  },
  {
   "q": "In electron capture:",
   "options": [
    "The vacancy in the shell leads to fluorescence X-rays or Auger electrons",
    "A proton captures an orbital electron, most often from the K shell",
    "It is favoured when the available energy exceeds 1.022 MeV",
    "The atomic number falls by one",
    "A positron is emitted by the nucleus"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "In a proton-rich nucleus without enough energy for β⁺, a proton captures an orbital electron, K first, then L, M, and becomes a neutron: Z → Z − 1, with only a neutrino leaving the nucleus. The electrons rearrange to fill the hole and emit fluorescence X-rays or Auger electrons. EC is favoured in heavy nuclei with less than 1.022 MeV.",
   "notes": [
    "",
    "",
    "EC is favoured below 1.022 MeV; above it, β⁺ competes.",
    "",
    "No positron is emitted; the nucleus emits only a neutrino."
   ],
   "tags": [
    "electron capture - mechanism"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    null,
    "EC-energy-threshold",
    null,
    "EC-emits-positron"
   ],
   "followUps": {}
  },
  {
   "q": "A proton-rich nucleus has only 0.6 MeV available for its transformation. Which mode is open to it?",
   "options": [
    "β⁻ decay",
    "α decay",
    "β⁺ decay",
    "Electron capture"
   ],
   "answer": 3,
   "why": "β⁺ needs more than 2 × 0.511 = 1.022 MeV, so at 0.6 MeV the excess of protons can only be corrected by electron capture.",
   "notes": [
    "β⁻ corrects an excess of neutrons, not of protons.",
    "α decay concerns heavy nuclei with N above 126 and strong proton repulsion.",
    "β⁺ needs more than 1.022 MeV; 0.6 MeV is below the threshold.",
    ""
   ],
   "tags": [
    "electron capture vs beta-plus"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "beta-minus-for-proton-excess",
    "alpha-for-proton-excess",
    "beta-plus-below-threshold",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioactivity/27.webp",
     "lec": "Radioactivity: general concepts",
     "n": 27
    }
   ]
  },
  {
   "q": "Radium-226, Z = 88, decays by α emission. The daughter nucleus has:",
   "options": [
    "A = 226 and Z = 87",
    "A = 222 and Z = 86",
    "A = 224 and Z = 86",
    "A = 222 and Z = 88"
   ],
   "answer": 1,
   "why": "An α particle is a ⁴He nucleus, 2 protons and 2 neutrons, so A falls by 4 and Z by 2: 226 − 4 = 222 and 88 − 2 = 86.",
   "notes": [
    "A loss of one charge with A unchanged is electron capture or β⁺, not α.",
    "",
    "A must fall by 4, not 2: the α particle has four nucleons.",
    "Z must fall by 2: the α particle takes two protons."
   ],
   "tags": [
    "alpha decay - daughter"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "alpha-as-EC",
    null,
    "alpha-A-minus-2",
    "alpha-Z-unchanged"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioactivity/19.webp",
     "lec": "Radioactivity: general concepts",
     "n": 19
    }
   ]
  },
  {
   "q": "Iodine-131, Z = 53, decays to xenon-131, Z = 54. The emission involved is:",
   "options": [
    "α",
    "Electron capture",
    "β⁻",
    "β⁺"
   ],
   "answer": 2,
   "why": "A is unchanged and Z rises by one: a neutron turned into a proton, which is β⁻ decay, with an electron and an antineutrino emitted.",
   "notes": [
    "α lowers A by 4 and Z by 2; here A is unchanged.",
    "Electron capture lowers Z by one; here Z rises.",
    "",
    "β⁺ lowers Z by one; here Z rises."
   ],
   "tags": [
    "beta-minus decay - daughter"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "isobaric-as-alpha",
    "Z-up-as-EC",
    null,
    "Z-up-as-beta-plus"
   ],
   "followUps": {}
  },
  {
   "q": "Emission of γ photons by a nucleus:",
   "options": [
    "Follows a disintegration that leaves the nucleus excited",
    "Is called isomeric when it is delayed beyond 1 s",
    "Leaves the atomic number unchanged",
    "Reduces the mass number by one",
    "Releases particles that have mass and charge"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "γ emission is a de-excitation: a nucleus left excited after α, β⁻ or β⁺ decay releases its excess energy as photons, E = hν = Eᵢ − E_f, with no change in Z or A. It is immediate when it occurs within about 1 s and isomeric when delayed beyond 1 s, as for ⁹⁹ᵐTc.",
   "notes": [
    "",
    "",
    "",
    "A photon carries no nucleon; A is unchanged.",
    "γ photons have no mass and no charge."
   ],
   "tags": [
    "gamma emission - de-excitation",
    "isomeric transition"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    null,
    null,
    "gamma-changes-A",
    "gamma-has-mass"
   ],
   "followUps": {}
  },
  {
   "q": "Technetium-99m (Tc-99m):",
   "options": [
    "Is a gamma emitter with an energy of 511 keV",
    "Is used in scintigraphic imaging",
    "Is a product of a generator that follows a secular equilibrium",
    "Comes from the decay of Molybdenum-99"
   ],
   "answers": [
    1,
    3
   ],
   "multi": true,
   "why": "The exercise sheet gives no key; this follows slide 42 and the detection slides. ⁹⁹Mo, T₁ = 67 h, decays to ⁹⁹ᵐTc, T₂ = 6 h, which reaches ⁹⁹Tc by an isomeric γ transition used for scintigraphy. Because T₁ is only about ten times T₂, the generator reaches a transient equilibrium: A₂/A₁ is constant while both activities fall with the parent's 67 h half-life. Secular equilibrium needs a parent so long-lived that its activity barely changes.",
   "notes": [
    "511 keV belongs to β⁺ annihilation, not to Tc-99m.",
    "",
    "The Mo/Tc generator is in transient equilibrium: both activities decrease with the 67 h half-life of ⁹⁹Mo.",
    ""
   ],
   "tags": [
    "technetium-99m - generator",
    "radioactive filiation"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "Tc99m-511keV",
    null,
    "generator-secular",
    null
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-exercises-1",
    "label": "Biophysics exercises I"
   },
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioactivity/42.webp",
     "lec": "Radioactivity: general concepts",
     "n": 42
    }
   ]
  },
  {
   "q": "The radioactive constant λ of a nuclide:",
   "options": [
    "Is the probability that a nucleus decays per unit time",
    "Changes with the chemical form of the nuclide",
    "Depends on temperature and pressure",
    "Is characteristic of the nuclide",
    "Increases as the atoms get older"
   ],
   "answers": [
    0,
    3
   ],
   "multi": true,
   "why": "Decay of a single nucleus is random, but its probability per unit time, λ, is a fixed characteristic of the nuclide: it depends neither on physical or chemical conditions nor on the age of the atom.",
   "notes": [
    "",
    "λ does not depend on chemical conditions.",
    "λ does not depend on physical conditions such as temperature or pressure.",
    "",
    "λ does not depend on the age of the atom."
   ],
   "tags": [
    "radioactive constant - lambda"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "lambda-chemical-form",
    "lambda-physical-conditions",
    null,
    "lambda-ageing"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioactivity/31.webp",
     "lec": "Radioactivity: general concepts",
     "n": 31
    }
   ]
  },
  {
   "q": "The half-life T and the radioactive constant λ are related by:",
   "options": [
    "T = 0.693/λ",
    "T = λ/0.693",
    "T = 0.693 × λ",
    "T = 1/λ"
   ],
   "answer": 0,
   "why": "At t = T, N = N₀/2, so e^(−λT) = 1/2 and λT = ln 2: T = ln 2/λ = 0.693/λ.",
   "notes": [
    "",
    "Inverted: a larger λ means faster decay and a shorter T.",
    "T falls as λ rises, so they cannot be proportional.",
    "The ln 2 factor is missing: λT = ln 2."
   ],
   "tags": [
    "half-life - lambda"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "half-life-inverted",
    "half-life-proportional",
    "half-life-no-ln2"
   ],
   "followUps": {}
  },
  {
   "q": "About activity units:",
   "options": [
    "1 Ci is the activity of 1 g of radium",
    "1 mCi equals 3.7 MBq",
    "The curie is the SI unit of activity",
    "1 Bq is one disintegration per second",
    "1 Ci equals 3.7 × 10¹⁰ Bq"
   ],
   "answers": [
    0,
    3,
    4
   ],
   "multi": true,
   "why": "The becquerel is the international unit: 1 Bq = 1 disintegration per second, so MBq are used in practice. The curie is the classical unit, the activity of 1 g of radium: 1 Ci = 3.7 × 10¹⁰ Bq and 1 mCi = 3.7 × 10⁷ Bq = 37 MBq.",
   "notes": [
    "",
    "1 mCi = 3.7 × 10⁷ Bq = 37 MBq, ten times more.",
    "The SI unit is the becquerel; the curie is the classical unit.",
    "",
    ""
   ],
   "tags": [
    "activity units - Bq and Ci"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "mCi-conversion",
    "curie-SI",
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioactivity/33.webp",
     "lec": "Radioactivity: general concepts",
     "n": 33
    }
   ]
  },
  {
   "q": "A source has an activity of 10 mCi. In becquerels this is:",
   "options": [
    "3.7 GBq",
    "37 GBq",
    "37 MBq",
    "370 MBq"
   ],
   "answer": 3,
   "why": "1 mCi = 37 MBq, so 10 mCi = 370 MBq, that is 3.7 × 10⁸ Bq.",
   "notes": [
    "3.7 GBq is 100 mCi.",
    "37 GBq is 1 Ci.",
    "37 MBq is 1 mCi.",
    ""
   ],
   "tags": [
    "activity units - conversion"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "mCi-x100",
    "mCi-as-Ci",
    "mCi-x1",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioactivity/33.webp",
     "lec": "Radioactivity: general concepts",
     "n": 33
    }
   ]
  },
  {
   "q": "A ⁹⁹ᵐTc dose has an activity of 400 MBq. Its half-life is 6 h. What is its activity 24 h later?",
   "options": [
    "12.5 MBq",
    "25 MBq",
    "50 MBq",
    "100 MBq"
   ],
   "answer": 1,
   "why": "24 h is 4 half-lives, so A = A₀/2ⁿ = 400/2⁴ = 25 MBq.",
   "notes": [
    "12.5 MBq is after 5 half-lives, 30 h.",
    "",
    "50 MBq is after 3 half-lives, 18 h.",
    "100 MBq is after 2 half-lives, 12 h."
   ],
   "tags": [
    "residual activity - calculation"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "half-lives-miscounted",
    null,
    "half-lives-miscounted",
    "half-lives-miscounted"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioactivity/39.webp",
     "lec": "Radioactivity: general concepts",
     "n": 39
    }
   ]
  },
  {
   "q": "A radiopharmaceutical with a half-life of 2 h must deliver 400 MBq at 14:00. It is prepared at 08:00. What activity must be prepared?",
   "options": [
    "3200 MBq",
    "1200 MBq",
    "1600 MBq",
    "6400 MBq"
   ],
   "answer": 0,
   "why": "From 08:00 to 14:00 is 6 h, 3 half-lives. The activity is divided by 2³ = 8 meanwhile, so A₀ = 400 × 8 = 3200 MBq.",
   "notes": [
    "",
    "Activity decays exponentially, not linearly: multiply by 2³, not by 3.",
    "1600 MBq would cover only 2 half-lives, 4 h.",
    "6400 MBq would cover 4 half-lives, 8 h."
   ],
   "tags": [
    "activity to prepare - calculation"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    null,
    "decay-linear",
    "half-lives-miscounted",
    "half-lives-miscounted"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioactivity/39.webp",
     "lec": "Radioactivity: general concepts",
     "n": 39
    }
   ]
  },
  {
   "q": "The activity of an iodine-131 sample falls by a factor of 16 in 32 days. Its half-life is:",
   "options": [
    "16 days",
    "4 days",
    "8 days",
    "2 days"
   ],
   "answer": 2,
   "why": "16 = 2⁴, so 4 half-lives have passed in 32 days: T = 32/4 = 8 days.",
   "notes": [
    "16 days would give 2 half-lives, a factor of 4.",
    "4 days would give 8 half-lives, a factor of 256.",
    "",
    "2 days divides 32 by 16; the factor 16 means 4 half-lives, not 16."
   ],
   "tags": [
    "half-life - calculation"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "half-lives-miscounted",
    "half-lives-miscounted",
    null,
    "factor-as-number-of-half-lives"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioactivity/34.webp",
     "lec": "Radioactivity: general concepts",
     "n": 34
    }
   ]
  },
  {
   "q": "After how many half-lives has an activity fallen to about one thousandth of its initial value?",
   "options": [
    "20",
    "7",
    "5",
    "10"
   ],
   "answer": 3,
   "why": "After n half-lives A = A₀/2ⁿ; 2¹⁰ = 1024, so after 10 half-lives about A₀/1000 is left, which the lecture treats as no further exposure risk.",
   "notes": [
    "After 20 half-lives only about a millionth is left.",
    "After 7 half-lives A₀/128 is still left.",
    "After 5 half-lives A₀/32 is still left.",
    ""
   ],
   "tags": [
    "residual activity - 10 half-lives"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "ten-half-lives",
    "ten-half-lives",
    "ten-half-lives",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioactivity/37.webp",
     "lec": "Radioactivity: general concepts",
     "n": 37
    }
   ]
  },
  {
   "q": "A radiopharmaceutical has a physical half-life of 6 h and a biological half-life of 3 h. Its effective half-life is:",
   "options": [
    "3 h",
    "2 h",
    "9 h",
    "4.5 h"
   ],
   "answer": 1,
   "why": "1/Te = 1/Tp + 1/Tb = 1/6 + 1/3 = 1/2, so Te = 2 h: shorter than either half-life, since decay and elimination act together.",
   "notes": [
    "Te must be shorter than the shorter of the two half-lives.",
    "",
    "9 h is the sum; the reciprocals add, not the values.",
    "4.5 h is the average of the two; the reciprocals add, not the values."
   ],
   "tags": [
    "effective half-life - calculation"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "Te-equals-shorter",
    null,
    "Te-sum",
    "Te-average"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioactivity/38.webp",
     "lec": "Radioactivity: general concepts",
     "n": 38
    }
   ]
  },
  {
   "q": "About physical, biological and effective half-lives:",
   "options": [
    "The physical half-life varies with the patient's metabolism",
    "The effective half-life is shorter than both the physical and the biological half-lives",
    "The biological half-life is the time the body takes to eliminate half of a substance",
    "The effective half-life is the sum of the physical and biological half-lives"
   ],
   "answers": [
    1,
    2
   ],
   "multi": true,
   "why": "Tp depends only on the nuclide; Tb is the time the body needs to process and eliminate half of the substance; Te reflects both decay and elimination: 1/Te = 1/Tp + 1/Tb, so Te is shorter than each.",
   "notes": [
    "Tp is a characteristic of the nuclide; metabolism sets Tb.",
    "",
    "",
    "It is the reciprocals that add: 1/Te = 1/Tp + 1/Tb."
   ],
   "tags": [
    "physical biological effective half-life"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "Tp-metabolic",
    null,
    null,
    "Te-sum"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioactivity/38.webp",
     "lec": "Radioactivity: general concepts",
     "n": 38
    }
   ]
  },
  {
   "q": "Which radionuclide and half-life pairs are correct?",
   "options": [
    "³H: 12.3 years",
    "²³⁸U: 4.5 years",
    "³²P: 14.3 days",
    "⁹⁹ᵐTc: 6 hours"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "Half-lives range from fractions of a second to billions of years: ¹²B 0.02 s, ⁹⁹ᵐTc 6 h, ³²P 14.3 days, tritium 12.3 years, ²³⁸U 4.5 × 10⁹ years.",
   "notes": [
    "",
    "²³⁸U has a half-life of 4.5 × 10⁹ years, billions not a few.",
    "",
    ""
   ],
   "tags": [
    "half-life - examples"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "U238-half-life",
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioactivity/34.webp",
     "lec": "Radioactivity: general concepts",
     "n": 34
    }
   ]
  },
  {
   "q": "Which transformation does the highlighted box describe?",
   "target": "bm",
   "options": [
    "β⁺ decay",
    "Electron capture",
    "β⁻ decay",
    "α decay"
   ],
   "answer": 2,
   "why": "The arrow points to: β⁻ decay. Neutron → proton; emits an electron and an antineutrino sharing the energy; used in targeted radionuclide therapy.",
   "notes": [
    "β⁺ is the opposite case, an excess of protons, and gives a positron.",
    "Electron capture also corrects an excess of protons.",
    "",
    "α decay concerns heavy nuclei and emits a helium nucleus."
   ],
   "tags": [
    "β⁻ decay - excess neutrons"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "bm-as-bp",
    "bm-as-ec",
    null,
    "bm-as-alpha"
   ],
   "followUps": {}
  },
  {
   "q": "The marked box sums up which decay?",
   "target": "bp",
   "options": [
    "β⁻ decay",
    "β⁺ decay",
    "γ emission",
    "α decay"
   ],
   "answer": 1,
   "why": "The arrow points to: β⁺ decay. Proton → neutron; the positron annihilates with an electron into two 511 keV photons at 180°: the basis of PET.",
   "notes": [
    "β⁻ corrects an excess of neutrons and emits an electron.",
    "",
    "γ emission is a de-excitation with no particle emitted.",
    "α decay emits a helium nucleus from a heavy nucleus."
   ],
   "tags": [
    "β⁺ decay - PET"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "bp-as-bm",
    null,
    "bp-as-gamma",
    "bp-as-alpha"
   ],
   "followUps": {}
  },
  {
   "q": "Name the process summarised in the highlighted box.",
   "target": "ec",
   "options": [
    "α decay",
    "Electron capture",
    "β⁺ decay",
    "γ emission"
   ],
   "answer": 1,
   "why": "The arrow points to: Electron capture. A proton captures a K-shell electron (Z → Z − 1); the vacancy is filled with emission of fluorescence X-rays or Auger electrons; favoured in heavy nuclei with < 1.022 MeV.",
   "notes": [
    "α decay emits a helium nucleus; no orbital electron is captured.",
    "",
    "β⁺ emits a positron; it needs more than 1.022 MeV.",
    "γ emission is a de-excitation that changes no Z."
   ],
   "tags": [
    "electron capture - box"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "ec-as-alpha",
    null,
    "ec-as-bp",
    "ec-as-gamma"
   ],
   "followUps": {}
  },
  {
   "q": "Which decay mode is shown in the marked box?",
   "target": "a",
   "options": [
    "α decay",
    "β⁺ decay",
    "γ emission",
    "Electron capture"
   ],
   "answer": 0,
   "why": "The arrow points to: α decay. Heavy nuclei (N > 126) emit a helium nucleus (2 p + 2 n).",
   "notes": [
    "",
    "β⁺ emits a positron from a proton-rich nucleus.",
    "γ emission releases photons, not a helium nucleus.",
    "Electron capture takes in an orbital electron."
   ],
   "tags": [
    "alpha decay - box"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "alpha-as-bp",
    "alpha-as-gamma",
    "alpha-as-ec"
   ],
   "followUps": {}
  },
  {
   "q": "What does the highlighted box represent?",
   "target": "g",
   "options": [
    "γ emission",
    "Electron capture",
    "α decay",
    "Decay law"
   ],
   "answer": 0,
   "why": "The arrow points to: γ emission. An excited nucleus left after decay releases photons; isomeric if delayed (e.g. ⁹⁹ᵐTc).",
   "notes": [
    "",
    "Electron capture changes Z by −1; this box keeps Z unchanged.",
    "α decay changes both A and Z.",
    "The decay law describes how activity falls with time, not an emission."
   ],
   "tags": [
    "gamma emission - box"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "gamma-as-ec",
    "gamma-as-alpha",
    "gamma-as-law"
   ],
   "followUps": {}
  },
  {
   "q": "Which part of the figure is indicated?",
   "target": "law",
   "options": [
    "Electron capture",
    "β⁻ decay",
    "Decay law",
    "α decay"
   ],
   "answer": 2,
   "why": "The arrow points to: Decay law. Activity A(t) = A₀·e^(−λt); after n half-lives A = A₀/2ⁿ; after 10 half-lives ≈ A₀/1024.",
   "notes": [
    "Electron capture is a decay mode, not the time law of activity.",
    "β⁻ decay is a decay mode, not the time law of activity.",
    "",
    "α decay is a decay mode, not the time law of activity."
   ],
   "tags": [
    "decay law - box"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "law-as-ec",
    "law-as-bm",
    null,
    "law-as-alpha"
   ],
   "followUps": {}
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>Disintegration against de-excitation</strong>: in <strong>disintegration</strong> the nucleus has an <strong>excess of nucleons</strong> and becomes a <strong>chemically different atom</strong>; in <strong>de-excitation</strong> it keeps the same Z and A and only <strong>releases excess energy as γ photons</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The four families</strong>: <strong>isotopes</strong> — same <strong>Z</strong> · <strong>isobars</strong> — same <strong>A</strong> · <strong>isotones</strong> — same <strong>N</strong> · <strong>isomers</strong> — the same nucleus in a different <strong>energy state</strong> (⁹⁹ᵐTc and ⁹⁹Tc). Remember that <strong>Z defines the chemical element</strong> and A the physical properties."
  },
  {
   "t": "note",
   "html": "<strong>Which decay, and why</strong>: <strong>β⁻</strong> — excess of <strong>neutrons</strong>, n → p + e⁻, <strong>Z + 1</strong> · <strong>β⁺</strong> — excess of <strong>protons</strong> <strong>above 1.022 MeV</strong>, <strong>Z − 1</strong> · <strong>electron capture</strong> — excess of protons <strong>below 1.022 MeV</strong>, heavy nuclei, also Z − 1 · <strong>α</strong> — heavy nucleus, <strong>Z − 2 and A − 4</strong> · <strong>γ</strong> — excited nucleus, <strong>Z and A unchanged</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Why the β⁺ threshold is exactly 1.022 MeV</strong>: the reaction must create a positron <strong>and</strong> account for an electron, each <strong>0.511 MeV</strong> — so <strong>2 × 0.511</strong>. The positron then <strong>annihilates with an electron into two 0.511 MeV photons at 180°</strong>, and detecting that pair in coincidence <strong>is PET</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The decay law</strong>: <strong>N(t) = N₀e^(−λt)</strong> and <strong>A(t) = A₀e^(−λt)</strong>, with <strong>T = ln2/λ = 0.693/λ</strong>. <strong>λ is independent of physical and chemical conditions and of the atom's age</strong>. After <strong>10 half-lives</strong> the activity is <strong>A₀/1024</strong> — no further exposure risk."
  },
  {
   "t": "note",
   "html": "<strong>Effective half-life</strong>: <strong>1/Te = 1/Tp + 1/Tb</strong>, so <strong>Te is always shorter than either</strong> — physical decay and biological elimination both remove activity."
  },
  {
   "t": "note",
   "html": "<strong>Units</strong>: <strong>1 Bq = 1 disintegration per second</strong> (SI) · <strong>1 Ci = 3.7 × 10¹⁰ Bq</strong> · <strong>1 mCi = 37 MBq</strong>. And <strong>1 u ≈ 931 MeV/c²</strong>, the electron being <strong>511 keV</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>The molybdenum generator</strong>: <strong>⁹⁹Mo (T = 67 h) → ⁹⁹ᵐTc (T = 6 h)</strong>. Because <strong>the parent's half-life is the longer</strong>, the ratio settles and the daughter <strong>decays with the parent's half-life</strong> — a <strong>transient equilibrium</strong>, which is what lets a hospital milk the generator for days."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Isotopes, isobars, isotones, isomers?",
   "back": "Isotopes: same Z. Isobars: same A. Isotones: same N. Isomers: same nucleus, different energy states (⁹⁹ᵐTc)."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Key energy equivalences?",
   "back": "1 eV = 1.602×10⁻¹⁹ J; 1 u ≈ 931 MeV/c²; electron 0.511 MeV."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Ionisation vs excitation?",
   "back": "Ionisation: electron ejected, ion formed. Excitation: electron moved to an outer shell."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "β⁻ decay?",
   "back": "Excess neutrons; n → p + e⁻ + antineutrino; energy shared; used in radionuclide therapy."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "β⁺ decay and PET?",
   "back": "Excess protons, > 1.022 MeV; positron annihilates with an electron → two 511 keV photons at 180°."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Electron capture?",
   "back": "Excess protons, low energy, heavy nuclei; K electron captured (Z − 1); X-ray fluorescence or Auger electrons."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "α and γ?",
   "back": "α: heavy nuclei (N > 126) emit ⁴He. γ: de-excitation photons, Z unchanged; isomeric if delayed."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Decay law and units?",
   "back": "N = N₀e^(−λt), A = A₀e^(−λt); Bq = 1 decay/s; 1 Ci = 3.7×10¹⁰ Bq; T = 0.693/λ; after n T: A₀/2ⁿ."
  },
  {
   "id": "img-bm",
   "type": "image",
   "target": "bm",
   "front": "What is at the arrow, and why does it matter?",
   "back": "β⁻ decay. Neutron → proton; emits an electron and an antineutrino sharing the energy; used in targeted radionuclide therapy."
  },
  {
   "id": "img-bp",
   "type": "image",
   "target": "bp",
   "front": "What is at the arrow, and why does it matter?",
   "back": "β⁺ decay. Proton → neutron; the positron annihilates with an electron into two 511 keV photons at 180°: the basis of PET."
  },
  {
   "id": "img-ec",
   "type": "image",
   "target": "ec",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Electron capture. A proton captures a K-shell electron (Z → Z − 1); the vacancy is filled with emission of fluorescence X-rays or Auger electrons; favoured in heavy nuclei with < 1.022 MeV."
  },
  {
   "id": "img-a",
   "type": "image",
   "target": "a",
   "front": "What is at the arrow, and why does it matter?",
   "back": "α decay. Heavy nuclei (N > 126) emit a helium nucleus (2 p + 2 n)."
  },
  {
   "id": "img-g",
   "type": "image",
   "target": "g",
   "front": "What is at the arrow, and why does it matter?",
   "back": "γ emission. An excited nucleus left after decay releases photons; isomeric if delayed (e.g. ⁹⁹ᵐTc)."
  },
  {
   "id": "img-law",
   "type": "image",
   "target": "law",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Decay law. Activity A(t) = A₀·e^(−λt); after n half-lives A = A₀/2ⁿ; after 10 half-lives ≈ A₀/1024."
  }
 ],
 "deeper": [
  {
   "title": "Why PET sees two photons at once",
   "html": "<p>A positron travels only a millimetre or so before meeting an electron; both vanish and their mass becomes two 511 keV photons flying in exactly opposite directions. A ring of detectors registers pairs arriving at the same instant, and the line joining them passes through the point of emission, which is how PET localises where a tracer such as ¹⁸F-FDG has accumulated.</p><p class='src'>Source: the lecture's β⁺ decay and annihilation slide.</p>"
  },
  {
   "title": "Why ⁹⁹ᵐTc is the workhorse of nuclear medicine",
   "html": "<p>Its 6-hour half-life is long enough to prepare the tracer and image the patient but short enough that little radiation remains afterwards, and as a metastable isomer it emits a gamma photon with no charged particles, giving good images with a low dose. After 10 half-lives (~2.5 days) its activity is about a thousandth of the initial level.</p><p class='src'>Source: the lecture's isomer and half-life slides.</p>"
  }
 ],
 "resources": [
  {
   "title": "Radioactivity basics (Khan Academy)",
   "url": "https://www.khanacademy.org/science/physics/quantum-physics/in-in-nuclear-physics/a/types-of-decay",
   "kind": "Article",
   "why": "α, β and γ decay explained.",
   "note": ""
  },
  {
   "title": "Radiation basics (US NRC)",
   "url": "https://www.nrc.gov/about-nrc/radiation/health-effects/radiation-basics.html",
   "kind": "Website",
   "why": "Types of radiation and units.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Radioactivity basics (Khan Academy)",
   "url": "https://www.khanacademy.org/science/physics/quantum-physics/in-in-nuclear-physics/a/types-of-decay"
  },
  {
   "name": "Radiation basics (US NRC)",
   "url": "https://www.nrc.gov/about-nrc/radiation/health-effects/radiation-basics.html"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 1,
  "target": 39,
  "styleNote": "June 2023 exam style: a short stem ending in a colon ('A nucleus is radioactive when it:'), five options, choose all with two to four right; wrong options reverse an order (decay after de-excitation), give the daughter the parent's chemistry, or credit stability to a radioactive nucleus. Expect half-life and activity calculations with clean numbers."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["biophys1-interactions"] = {
 "id": "biophys1-interactions",
 "subject": "biophys1",
 "group": "Biophysics",
 "title": "Radiation-matter interactions, detection and dosimetry",
 "sourceFile": "2 Interactions, detection, dosimetry (Biophysics, Pr. Hasnae Guerrouj)",
 "sourceUrl": "https://drive.google.com/file/d/1SlZVPY9R8CUG7Fp8oyIjzAtp-gpcJOzh/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Classes of ionising radiation",
   "html": "<p>Ionising radiations (IR) fall into two categories according to how they ionise matter.</p><table><thead><tr><th>Category</th><th>Members</th></tr></thead><tbody><tr><td>Directly ionising</td><td>Light charged particles: β⁻, β⁺ (electrons); heavy charged particles: α, p, fission fragments</td></tr><tr><td>Indirectly ionising</td><td>Photons (X and γ); neutrons</td></tr></tbody></table><p><strong>X photons</strong> have an electronic origin: braking X-rays (Bremsstrahlung) and fluorescence X-rays. <strong>γ photons</strong> come from the nucleus (transition of an unstable nucleus with excess energy) or from annihilation after β⁺ emission. Photons have no mass and no charge and ionise only indirectly. The energy a charged particle transfers depends on the particle (nature, mass, energy) and on the material (composition, density, Z).</p>"
  },
  {
   "id": "s1",
   "title": "Charged particles and their applications",
   "html": "<p><strong>Heavy particles (α)</strong> collide often with electrons, yet their path is only slightly changed: nearly straight. <strong>LET</strong> (linear transfer of energy): energy transferred to the material per unit length, <strong>LET = K·q²·n·Z/v²</strong> (q charge of the particle, n target atoms per unit volume, Z their atomic number, v particle velocity). Doubling q at the same velocity multiplies LET by 4. <strong>LDI</strong> (linear density of ionisation) = ion pairs per unit length; LET = W × LDI.</p><p><strong>Bragg curve</strong>: at the start of the path the loss per unit distance is small; it rises as the particle slows; near the end of the range the energy deposit is maximal and very localised: the <strong>Bragg peak</strong>. After it the particle stops and no longer ionises.</p><table><thead><tr><th>Application</th><th>Fact</th></tr></thead><tbody><tr><td>Radiotherapy</td><td>Choosing the kinetic energy sets the depth of the Bragg peak, so it falls on the tumour and spares the surrounding healthy tissue</td></tr><tr><td>Radiation protection</td><td>α particles are stopped by a few cm of air, a sheet of paper or the surface layer of the skin: no risk in external exposure</td></tr><tr><td>Internal exposure</td><td>Inhaled or ingested α emitters keep emitting and damage cells and tissues: dangerous</td></tr></tbody></table><p><strong>Electrons</strong> (light particles): with an orbital electron, the energy transferred either ejects it (<strong>ionisation</strong>) or only moves it to an outer orbit (<strong>excitation</strong>); the path is a broken line, with consequences in radiobiology. Near a nucleus the electron is deflected and accelerated by its electric and magnetic fields and loses energy as X-rays: <strong>Bremsstrahlung</strong> (braking X-rays). This is used in the <strong>Coolidge tube</strong> (diagnostic imaging) and in <strong>particle accelerators</strong> (external radiotherapy); brachytherapy, by contrast, places a sealed source inside the body.</p>"
  },
  {
   "id": "s2",
   "title": "Photons: attenuation and interactions",
   "html": "<p>Photons interact randomly with matter, so a beam is attenuated: <strong>Nₓ = N₀·e^(−µx)</strong>, with µ (cm⁻¹) the linear attenuation coefficient. Of the photons, some are <strong>absorbed</strong> (photoelectric effect, materialisation), some <strong>transmitted</strong> without interaction and some <strong>scattered</strong> (Compton effect). Attenuation depends on the energy, the density and the composition of the material: higher-energy photons are less attenuated; materials of high density and high Z attenuate more (calcified structures far more than fat, muscle or gas). The transmitted beam is the result of attenuation, not a cause. Log N = −µx + log N₀ is a straight line.</p><p><strong>Half-value layer</strong>: X½ is the thickness that halves the intensity: N₀/2 = N₀e^(−µX½), so <strong>X½ = ln 2/µ</strong>. The beam is N₀/2, N₀/4, N₀/8… after 1, 2, 3 X½.</p><table><thead><tr><th>Interaction</th><th>Electron involved</th><th>What happens</th></tr></thead><tbody><tr><td>Photoelectric effect</td><td>Strongly bound, most often K, then L, M</td><td>Needs Eᵢ greater than the binding energy; the photon disappears; photoelectron Ek = Eᵢ − E_binding; then fluorescence X-rays, Auger electrons, ionisation and excitation of matter</td></tr><tr><td>Compton effect</td><td>Loosely bound, outer orbit</td><td>Electron projected at 0 to 90° with Ek; photon scattered at 0 to 180° with lower energy E₂ = hν′</td></tr><tr><td>Materialisation</td><td>Field of a nucleus</td><td>Photon above 1.022 MeV gives an electron-positron pair (twice 0.511 MeV)</td></tr></tbody></table>"
  },
  {
   "id": "s3",
   "title": "Detection of ionising radiation",
   "html": "<p>No sense detects IR. A detector lets the radiation lose its energy by ionisation or excitation in it, and converts this into a measurable electric signal. Three functions: detect the presence of radioactivity, quantify it (activity), and image the radioactivity fixed by a structure (scintigraphy).</p><table><thead><tr><th>Characteristic</th><th>Definition</th></tr></thead><tbody><tr><td>Extrinsic efficiency</td><td>IR detected / IR emitted by the source</td></tr><tr><td>Intrinsic efficiency</td><td>IR detected / IR received by the detector</td></tr><tr><td>Background (\"clean movement\")</td><td>Count rate with no source: telluric and cosmic IR, radioactivity of the detector materials, electronic noise</td></tr><tr><td>Energy resolution</td><td>Ability to separate two close energies; NaI about 5-10% (formerly 20%) for ⁹⁹ᵐTc at 140 keV, semiconductors about 1%</td></tr><tr><td>Dead time</td><td>Period after an event when no other event is registered; about 200 µs for a Geiger-Müller tube</td></tr></tbody></table><p>The spectrum shows the photoelectric peak (total absorption) and the Compton continuum (scatter); close energies, as Co-57 at 122 keV and Tc-99m at 140 keV, overlap if resolution is poor.</p><p><strong>Scintillation detector</strong>: the photon excites and ionises the molecules of a transparent crystal (NaI); de-excitation emits visible light, converted by photomultipliers and electronics into a signal. Types: gamma camera (SPECT, PET) and whole-body counter, which measures γ emitters inside the body to assess internal contamination.</p><p><strong>Gas ionisation detector</strong>: passing IR creates ion pairs; ions go to the cathode and electrons to the anode, giving a current. With no radiation there is no current at any voltage.</p><table><thead><tr><th>Zone</th><th>Voltage</th><th>Regime and use</th></tr></thead><tbody><tr><td>1</td><td>V below 100 V</td><td>Recombination: field too weak</td></tr><tr><td>2</td><td>V above 200 V</td><td>Ionisation chamber: all charges collected, independent of V but dependent on energy; dose calibrator (activity before administration), ambient dosimeter</td></tr><tr><td>3</td><td>300 to 1000 V</td><td>Proportional counter: surface detector for β and γ contamination</td></tr><tr><td>4</td><td></td><td>Limited proportionality</td></tr><tr><td>5</td><td>V above 1100 V</td><td>Geiger-Müller: avalanche; counts but does not quantify or sort energies</td></tr></tbody></table><table><thead><tr><th>Dosimeter</th><th>Type</th><th>Principle</th></tr></thead><tbody><tr><td>Photographic film</td><td>Passive, delayed</td><td>Silver bromide becomes metallic silver: darkening gives the dose; simplest and oldest</td></tr><tr><td>TLD</td><td>Passive, delayed</td><td>Crystal defects from IR; heating repairs them and releases light proportional to the dose; more sensitive than film</td></tr><tr><td>OSL</td><td>Passive, delayed</td><td>Optical stimulation; non-destructive reading; 0.01 mSv to 10 Sv; sensitive at all energies</td></tr><tr><td>Ionisation chamber (ambient), semiconductor (operational)</td><td>Active, direct reading</td><td>Real-time dose and dose rate, alarms, dose history, remote transmission</td></tr></tbody></table>"
  }
 ],
 "exam": [
  "Direct ionising: charged particles (α, β, p). Indirect: photons, neutrons.",
  "LET = energy lost per unit length; rises as particles slow.",
  "Bragg peak: maximum dose at the end of range (protontherapy).",
  "α: stopped by paper or skin; dangerous internally.",
  "Electrons: ionisation, excitation, Bremsstrahlung (X-ray tube).",
  "N = N₀e^(−µx); X½ = ln2/µ.",
  "Photoelectric: photon absorbed by K electron; Compton: outer electron + scattered photon; pair production > 1.022 MeV.",
  "Detector qualities: efficiency, background, energy resolution, dead time.",
  "Scintillation (NaI + photomultiplier): gamma camera, PET.",
  "Gas detectors: ionisation chamber, proportional counter, Geiger-Müller; dosimeters: film, TLD, OSL, electronic."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "How ionising radiation interacts with matter",
   "caption": "Direct vs indirect ionisation. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"720\" y1=\"70\" x2=\"40\" y2=\"200\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"720\" y1=\"70\" x2=\"280\" y2=\"200\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"620\" y1=\"100\" x2=\"620\" y2=\"170\"/>",
   "parts": {
    "heavy": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"40\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Heavy charged (α, p):",
      "straight, Bragg peak"
     ],
     "lx": 140,
     "ly": 68
    },
    "light": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"280\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Electrons (β): ionisation,",
      "excitation, Bremsstrahlung"
     ],
     "lx": 380,
     "ly": 68
    },
    "ph": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"520\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Photons (X, γ): indirect,",
      "attenuated N = N₀e^(−µx)"
     ],
     "lx": 620,
     "ly": 68
    },
    "pe": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"40\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Photoelectric: K electron",
      "ejected, photon absorbed"
     ],
     "lx": 140,
     "ly": 198
    },
    "co": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"280\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Compton: outer electron",
      "+ scattered photon"
     ],
     "lx": 380,
     "ly": 198
    },
    "pp": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"520\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Materialisation: photon",
      "→ e⁻ + e⁺ (> 1.022 MeV)"
     ],
     "lx": 620,
     "ly": 198
    }
   },
   "arrows": {
    "heavy": [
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
    "light": [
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
    "ph": [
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
    "pe": [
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
    "co": [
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
    "pp": [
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
   "q": "The attenuation of the X-Ray photon beam, by a structure, depends on:",
   "options": [
    "The origin of the photons produced",
    "The transmitted beam that crossed the material",
    "The thickness and the density of the tissue crossed",
    "The energy of the incident X-Ray beam",
    "The nature and the composition of the different structures of the crossed material"
   ],
   "answers": [
    2,
    3,
    4
   ],
   "multi": true,
   "why": "N = N₀·e^(−µx): attenuation grows with the thickness x crossed, and µ depends on the material, its density and composition or Z, and on the photon energy. Dense, high-Z materials attenuate more; high-energy photons are attenuated less. The transmitted beam is the result of attenuation, not a cause, and a photon of given energy is attenuated the same way whatever its origin.",
   "notes": [
    "X and γ photons of the same energy are attenuated alike; origin does not enter µ.",
    "The transmitted beam is what is left after attenuation; it does not determine it.",
    "",
    "",
    ""
   ],
   "tags": [
    "photon attenuation - factors"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "photon-origin-matters",
    "transmitted-beam-as-cause",
    null,
    null,
    null
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-biophys-23",
    "label": "Biophysics exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "The photoelectric effect involves:",
   "options": [
    "The ionization and excitation of matter by the emitted photoelectron",
    "The disappearance of the incident photon during the interaction",
    "The emission of a photoelectron with a kinetic energy",
    "An interaction of a light atom with a very high energy",
    "An incident photon that interacts with a strongly bound electron in its orbit"
   ],
   "answers": [
    0,
    1,
    2,
    4
   ],
   "multi": true,
   "why": "In the photoelectric effect a photon whose energy exceeds the binding energy of a bound electron, K most often, gives all its energy to it and disappears. The electron leaves as a photoelectron with Ek = Eᵢ − E_binding and goes on to ionise and excite the medium. It acts on strongly bound electrons, most often in the K shell, less in L or M.",
   "notes": [
    "",
    "",
    "",
    "The effect acts on strongly bound electrons, mostly K shell, not on a light atom at very high energy.",
    ""
   ],
   "tags": [
    "photoelectric effect - mechanism"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    null,
    null,
    "photoelectric-light-atoms",
    null
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-biophys-23",
    "label": "Biophysics exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "The radiant image reflects the attenuation of the crossed structures:",
   "options": [
    "It corresponds to the beam that exits homogeneously from the body",
    "It is virtual and becomes visible with a detector",
    "It is situated between the patient and the detector",
    "It has all the information concerning the materials crossed",
    "It needs a static or dynamic detector to be visible"
   ],
   "answers": [
    1,
    2,
    3,
    4
   ],
   "multi": true,
   "why": "The radiant image is the beam leaving the patient, whose intensity varies from point to point with the attenuation of each structure crossed, N = N₀·e^(−µx). It lies between the patient and the detector, holds all the information on the materials crossed, and stays invisible until a detector, static or dynamic, turns it into a visible image. The slides do not define the radiant image; this follows standard radiology teaching.",
   "notes": [
    "The emerging beam is heterogeneous: each structure attenuates it differently, which is what makes the image.",
    "",
    "",
    "",
    ""
   ],
   "tags": [
    "radiant image",
    "photon attenuation - imaging"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "radiant-image-homogeneous",
    null,
    null,
    null,
    null
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-biophys-23",
    "label": "Biophysics exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "Which of these structures attenuates X-Rays the most strongly:",
   "options": [
    "Muscular",
    "Gaseous",
    "Greasy",
    "Calcic",
    "Visceral"
   ],
   "answers": [
    3
   ],
   "multi": true,
   "why": "Materials of high density and high atomic number attenuate photons most. Calcified structures such as bone contain calcium, with a higher Z and density than soft tissue, fat or air, so they appear white on a radiograph.",
   "notes": [
    "Muscle is soft tissue of low Z, attenuating far less than calcium.",
    "Gas has the lowest density and attenuates least.",
    "Fat is less dense than water and attenuates less than muscle.",
    "",
    "Visceral soft tissue has a low Z, far below calcium."
   ],
   "tags": [
    "photon attenuation - tissues"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "soft-tissue-attenuates-most",
    "gas-attenuates-most",
    "fat-attenuates-most",
    null,
    "soft-tissue-attenuates-most"
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-biophys-23",
    "label": "Biophysics exam 2023"
   },
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/16.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 16
    }
   ]
  },
  {
   "q": "Techniques using external radiation therapy are:",
   "options": [
    "Interstitial brachytherapy",
    "X-Ray tube generation",
    "Linear accelerators",
    "Stereotactic Radiosurgery",
    "Endoluminal brachytherapy"
   ],
   "answers": [
    1,
    2,
    3
   ],
   "multi": true,
   "why": "External radiotherapy irradiates the tumour from a source outside the body: particle accelerators, which produce braking X-rays (slide 11), including stereotactic radiosurgery, and any X-ray generator outside the body. The slides link the Coolidge tube to diagnostic imaging, so counting the X-ray tube rests on general radiotherapy knowledge. Brachytherapy places a sealed source inside the body, in the tissue or in a lumen, so it is not external.",
   "notes": [
    "Interstitial brachytherapy places the source inside the tumour tissue.",
    "",
    "",
    "",
    "Endoluminal brachytherapy places the source inside a body lumen."
   ],
   "tags": [
    "external radiotherapy - techniques",
    "bremsstrahlung - applications"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "brachytherapy-as-external",
    null,
    null,
    null,
    "brachytherapy-as-external"
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-biophys-23",
    "label": "Biophysics exam 2023"
   },
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/11.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 11
    }
   ]
  },
  {
   "q": "Which radiations are indirectly ionising?",
   "options": [
    "γ photons",
    "α particles",
    "β⁺ positrons",
    "Neutrons",
    "X photons"
   ],
   "answers": [
    0,
    3,
    4
   ],
   "multi": true,
   "why": "Charged particles, light β⁻ and β⁺ or heavy α, protons and fission fragments, ionise directly. Uncharged radiations, X and γ photons and neutrons, ionise indirectly through the charged particles they set in motion.",
   "notes": [
    "",
    "α particles are heavy charged particles and ionise directly.",
    "Positrons are light charged particles and ionise directly.",
    "",
    ""
   ],
   "tags": [
    "direct vs indirect ionisation"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    null,
    "alpha-indirect",
    "positron-indirect",
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/03.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 3
    }
   ]
  },
  {
   "q": "Alpha particles:",
   "options": [
    "Are light charged particles",
    "Are used in imaging",
    "Have a high Linear Energy Transfer",
    "Have straight-line trajectories"
   ],
   "answers": [
    2,
    3
   ],
   "multi": true,
   "why": "The exercise sheet gives no key; this follows slides 3, 5 and 9. α particles are heavy charged particles; their collisions with electrons barely deflect them, so their path is nearly straight, and they lose a lot of energy per unit length, a high LET. They are stopped by a sheet of paper or the skin surface, so they cannot leave the body to form an image.",
   "notes": [
    "They are heavy charged particles; β⁻ and β⁺ are the light ones.",
    "Stopped by a few cm of air or the skin surface, α particles cannot reach a detector outside the body.",
    "",
    ""
   ],
   "tags": [
    "alpha particles - properties"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "alpha-light",
    "alpha-imaging",
    null,
    null
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-exercises-1",
    "label": "Biophysics exercises I"
   },
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/03.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 3
    },
    {
     "src": "files/slides/biophys1-interactions/05.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 5
    },
    {
     "src": "files/slides/biophys1-interactions/09.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 9
    }
   ]
  },
  {
   "q": "The linear energy transfer of a heavy charged particle is proportional to:",
   "options": [
    "q²nZ/v²",
    "q²nZv²",
    "v²/q²nZ",
    "qnZ/v"
   ],
   "answer": 0,
   "why": "LET = K·q²·n·Z/v², with q the particle's charge, n the number of target atoms per unit volume, Z their atomic number and v the particle's velocity. LET rises as the particle slows down.",
   "notes": [
    "",
    "LET falls with speed: v² is in the denominator.",
    "Inverted: LET rises with charge and falls with speed.",
    "Charge and velocity enter squared, not to the first power."
   ],
   "tags": [
    "LET - formula"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "LET-velocity-numerator",
    "LET-inverted",
    "LET-linear"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/06.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 6
    }
   ]
  },
  {
   "q": "Two particles cross the same tissue at the same velocity; one carries twice the charge of the other. Its LET is:",
   "options": [
    "The same",
    "4 times higher",
    "Half as high",
    "2 times higher"
   ],
   "answer": 1,
   "why": "LET ∝ q²nZ/v². With the same medium and velocity, doubling q multiplies LET by 2² = 4.",
   "notes": [
    "LET depends on the charge of the particle.",
    "",
    "More charge means more energy lost per unit length, not less.",
    "Charge enters squared: 2² = 4, not 2."
   ],
   "tags": [
    "LET - charge"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "LET-charge-free",
    null,
    "LET-inverted",
    "LET-linear"
   ],
   "followUps": {}
  },
  {
   "q": "The Bragg peak of a charged particle lies:",
   "options": [
    "Halfway along its path",
    "Beyond the point where it stops",
    "At its entry into the tissue",
    "Near the end of its range"
   ],
   "answer": 3,
   "why": "Energy loss per unit length is small at first and rises as the particle slows, reaching a maximum in a small region near the end of its range: the Bragg peak. After it the particle stops and ionises no more.",
   "notes": [
    "Loss keeps rising as the particle slows, so the maximum is near the end.",
    "Once stopped, the particle causes no further ionisation.",
    "At entry the particle is fast and loses little energy per unit length.",
    ""
   ],
   "tags": [
    "Bragg peak - position"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "bragg-midway",
    "bragg-beyond-range",
    "bragg-at-entry",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/07.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 7
    }
   ]
  },
  {
   "q": "In radiotherapy with charged particles, the Bragg peak:",
   "options": [
    "Can be placed in the tumour by choosing the kinetic energy of the particles",
    "Helps protect the healthy tissue around the tumour",
    "Lies closer to the skin as the particle energy rises",
    "Is the place of maximal energy deposit per unit length",
    "Is followed by a long tail of ionisation in deep tissue"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "Choosing the kinetic energy sets the depth of the Bragg peak, so the maximal dose lands in the tumour while surrounding healthy tissue gets less. More energetic particles travel further, so the peak moves deeper; beyond it the particles stop.",
   "notes": [
    "",
    "",
    "A higher energy carries the particles further, so the peak moves deeper.",
    "",
    "After the peak the particles stop and no longer ionise."
   ],
   "tags": [
    "Bragg peak - radiotherapy"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    null,
    "bragg-energy-depth",
    null,
    "bragg-tail"
   ],
   "followUps": {}
  },
  {
   "q": "An α emitter is mainly a danger when it is:",
   "options": [
    "Kept behind paper",
    "Held at a metre",
    "Inhaled or ingested",
    "On a lab bench"
   ],
   "answer": 2,
   "why": "α particles are stopped by a few cm of air, a sheet of paper or the surface layer of the skin, so an external source is of little danger. Taken into the body, the source irradiates cells continuously: internal exposure.",
   "notes": [
    "A sheet of paper stops α particles.",
    "A few cm of air stop α particles, so a metre of air is ample.",
    "",
    "Outside the body, α particles cannot cross the air and the skin surface."
   ],
   "tags": [
    "alpha particles - internal exposure"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "alpha-paper",
    "alpha-external-range",
    null,
    "alpha-external"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/09.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 9
    }
   ]
  },
  {
   "q": "An incident electron passing close to a nucleus is deflected and slowed by its field. The energy it loses is emitted as:",
   "options": [
    "Braking X-rays",
    "Fluorescence X-rays",
    "Auger electrons",
    "Annihilation photons"
   ],
   "answer": 0,
   "why": "Deflected and decelerated in the nuclear field, the electron emits its lost energy as X-rays: Bremsstrahlung, used in the Coolidge tube for imaging and in particle accelerators for external radiotherapy.",
   "notes": [
    "",
    "Fluorescence X-rays come from electrons filling a shell vacancy, not from braking.",
    "Auger electrons are ejected during shell rearrangement after a vacancy.",
    "Annihilation photons come from a positron meeting an electron."
   ],
   "tags": [
    "bremsstrahlung - origin"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "bremsstrahlung-as-fluorescence",
    "bremsstrahlung-as-auger",
    "bremsstrahlung-as-annihilation"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/11.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 11
    }
   ]
  },
  {
   "q": "X-rays:",
   "options": [
    "Are produced only after electron capture",
    "Bremsstrahlung, or braking, X-rays are used in radiodiagnosis",
    "Are produced during electronic rearrangements",
    "Are electromagnetic waves"
   ],
   "answers": [
    1,
    2,
    3
   ],
   "multi": true,
   "why": "The exercise sheet gives no key; this follows slides 11 and 13. X-rays are photons of electronic origin: braking X-rays from electrons slowed by nuclei, used in the Coolidge tube for diagnostic imaging, and fluorescence X-rays from electron rearrangement after any shell vacancy, whether from electron capture, the photoelectric effect or ionisation.",
   "notes": [
    "Fluorescence X-rays follow any inner-shell vacancy, and braking X-rays need no vacancy at all.",
    "",
    "",
    ""
   ],
   "tags": [
    "X-rays - origin"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "xray-only-EC",
    null,
    null,
    null
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-exercises-1",
    "label": "Biophysics exercises I"
   },
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/11.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 11
    },
    {
     "src": "files/slides/biophys1-interactions/13.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 13
    }
   ]
  },
  {
   "q": "A narrow beam of N₀ photons crosses a thickness x of material. The number transmitted is:",
   "options": [
    "N = N₀/x²",
    "N = N₀·e^−µx",
    "N = N₀·e^µx",
    "N = N₀ − µx"
   ],
   "answer": 1,
   "why": "Photon attenuation is exponential: N = N₀·e^(−µx), with µ in cm⁻¹ the linear attenuation coefficient, which depends on the material's Z and density and on the photon energy. ln N falls linearly with x.",
   "notes": [
    "The inverse square law is about distance from a point source, not thickness of material.",
    "",
    "A positive exponent would make the beam grow with thickness.",
    "The decrease is exponential, not linear."
   ],
   "tags": [
    "photon attenuation - law"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "attenuation-inverse-square",
    null,
    "attenuation-sign",
    "attenuation-linear"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/15.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 15
    }
   ]
  },
  {
   "q": "A material has a linear attenuation coefficient µ = 0.693 cm⁻¹. Its half-value layer is:",
   "options": [
    "0.5 cm",
    "2 cm",
    "0.693 cm",
    "1 cm"
   ],
   "answer": 3,
   "why": "X½ = ln 2/µ = 0.693/0.693 cm⁻¹ = 1 cm.",
   "notes": [
    "0.5 cm would need µ = 1.386 cm⁻¹.",
    "2 cm would need µ = 0.347 cm⁻¹.",
    "0.693 is the value of µ, not of X½.",
    ""
   ],
   "tags": [
    "half-value layer - calculation"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "HVL-calc",
    "HVL-calc",
    "HVL-equals-mu",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/15.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 15
    }
   ]
  },
  {
   "q": "Lead has a half-value layer of 1 cm for a γ beam. About what thickness reduces the beam by a factor of 1000?",
   "options": [
    "10 cm",
    "20 cm",
    "5 cm",
    "3 cm"
   ],
   "answer": 0,
   "why": "Each half-value layer halves the beam: n layers give N₀/2ⁿ. 2¹⁰ = 1024 ≈ 1000, so 10 half-value layers, 10 cm.",
   "notes": [
    "",
    "20 cm divides the beam by about a million.",
    "5 cm divides the beam by 2⁵ = 32.",
    "3 cm is the base-10 logarithm of 1000; the beam halves per layer, so 3 layers only divide it by 8."
   ],
   "tags": [
    "half-value layer - shielding"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    null,
    "HVL-calc",
    "HVL-calc",
    "HVL-log10"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/17.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 17
    }
   ]
  },
  {
   "q": "A 0.2 cm thickness of a material attenuates 50% of a monoenergetic photon beam.",
   "options": [
    "The Half-Value Layer of this material is 0.4 cm",
    "The linear attenuation coefficient is higher in bone than in blood",
    "The linear attenuation coefficient is 0.035 m",
    "0.4 cm of this material attenuates 75% of the beam"
   ],
   "answers": [
    1,
    3
   ],
   "multi": true,
   "why": "The exercise sheet gives no key; this follows slides 15 to 17. Halving the beam in 0.2 cm makes X½ = 0.2 cm, so µ = ln 2/X½ = 0.693/0.2 ≈ 3.47 cm⁻¹. 0.4 cm is two half-value layers: N₀/4 is left, so 75% is attenuated. Bone, denser and with calcium of higher Z, has a higher µ than blood.",
   "notes": [
    "The thickness that halves the beam, 0.2 cm, is the half-value layer itself.",
    "",
    "µ = 0.693/0.2 ≈ 3.47 cm⁻¹, and an attenuation coefficient is in inverse length, not in metres.",
    ""
   ],
   "tags": [
    "half-value layer - calculation",
    "attenuation coefficient - tissues"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "HVL-doubled",
    null,
    "mu-calc",
    null
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-exercises-1",
    "label": "Biophysics exercises I"
   },
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/15.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 15
    },
    {
     "src": "files/slides/biophys1-interactions/16.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 16
    },
    {
     "src": "files/slides/biophys1-interactions/17.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 17
    }
   ]
  },
  {
   "q": "The photoelectric effect can occur only if the photon energy:",
   "options": [
    "Is below the binding energy of the electron",
    "Equals the rest energy of the electron",
    "Exceeds the binding energy of the electron",
    "Exceeds twice the electron rest energy"
   ],
   "answer": 2,
   "why": "The photon must extract the electron and give it kinetic energy: Eᵢ > E_binding, with Ek = Eᵢ − E_binding. The 1.022 MeV threshold, twice the electron rest energy, belongs to materialisation.",
   "notes": [
    "Below the binding energy the photon cannot extract the electron.",
    "0.511 MeV is the energy of each annihilation photon, not a photoelectric condition.",
    "",
    "1.022 MeV is the materialisation threshold, not a photoelectric condition."
   ],
   "tags": [
    "photoelectric effect - condition"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "photoelectric-below-binding",
    "photoelectric-511",
    null,
    "photoelectric-as-pair"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/19.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 19
    }
   ]
  },
  {
   "q": "A 100 keV photon is absorbed by photoelectric effect on a K electron bound with 30 keV. The photoelectron's kinetic energy is:",
   "options": [
    "100 keV",
    "70 keV",
    "30 keV",
    "130 keV"
   ],
   "answer": 1,
   "why": "Ek = Eᵢ − E_binding = 100 − 30 = 70 keV: part of the photon's energy extracts the electron, the rest becomes its kinetic energy.",
   "notes": [
    "Part of the energy is used to extract the electron.",
    "",
    "30 keV is the binding energy, not what is left.",
    "The binding energy is spent, not gained: subtract it."
   ],
   "tags": [
    "photoelectric effect - kinetic energy"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "photoelectron-all-energy",
    null,
    "photoelectron-equals-binding",
    "photoelectron-add-binding"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/19.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 19
    }
   ]
  },
  {
   "q": "The photoelectric effect:",
   "options": [
    "Can occur when there is an interaction between an electron and matter",
    "Produces a scattered photon",
    "Occurs between a photon and an electron",
    "Has no application in the medical field"
   ],
   "answers": [
    2
   ],
   "multi": true,
   "why": "The exercise sheet gives no key; this follows slides 19, 20 and 27. The photoelectric effect is an interaction of a photon with a bound electron: the photon disappears entirely and no scattered photon remains. It gives the total-absorption peak used by detectors.",
   "notes": [
    "It needs an incident photon, not an incident electron; an electron meeting matter gives ionisation, excitation or braking X-rays.",
    "A scattered photon is the hallmark of the Compton effect; in the photoelectric effect the photon disappears.",
    "",
    "Its total-absorption peak is what gamma cameras count."
   ],
   "tags": [
    "photoelectric effect - mechanism"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "photoelectric-electron-incident",
    "photoelectric-scatter",
    null,
    "photoelectric-no-use"
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-exercises-1",
    "label": "Biophysics exercises I"
   },
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/19.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 19
    },
    {
     "src": "files/slides/biophys1-interactions/27.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 27
    }
   ]
  },
  {
   "q": "In the Compton effect, the incident photon interacts with:",
   "options": [
    "A positron of the medium",
    "A tightly bound K-shell electron",
    "The electric field of the nucleus",
    "A loosely bound outer electron"
   ],
   "answer": 3,
   "why": "The Compton effect occurs on a loosely bound electron of an outer orbit: the photon gives it part of its energy and is scattered, at 0 to 180°, with lower energy, while the Compton electron leaves at 0 to 90°.",
   "notes": [
    "A positron meeting an electron gives annihilation, not the Compton effect.",
    "A tightly bound K electron is the target of the photoelectric effect.",
    "Materialisation, not the Compton effect, happens in the field of a nucleus.",
    ""
   ],
   "tags": [
    "Compton effect - target electron"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "compton-positron",
    "compton-K-electron",
    "compton-nucleus",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/21.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 21
    }
   ]
  },
  {
   "q": "Photon interactions with matter:",
   "options": [
    "Produce a scattered photon in the case of the Compton effect",
    "Occur through the Compton effect",
    "Produce a scattered photon in the case of the photoelectric effect",
    "Occur through the photoelectric effect"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "The exercise sheet gives no key; this follows slides 15, 19 and 21. Photons interact by photoelectric absorption, Compton scattering and materialisation. In the Compton effect a lower-energy photon is scattered; in the photoelectric effect the photon is wholly absorbed and disappears.",
   "notes": [
    "",
    "",
    "In the photoelectric effect the photon disappears; only Compton leaves a scattered photon.",
    ""
   ],
   "tags": [
    "photon interactions - types"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    null,
    "photoelectric-scatter",
    null
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-exercises-1",
    "label": "Biophysics exercises I"
   },
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/15.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 15
    },
    {
     "src": "files/slides/biophys1-interactions/19.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 19
    },
    {
     "src": "files/slides/biophys1-interactions/21.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 21
    }
   ]
  },
  {
   "q": "The count rate a detector records with no source present is called its:",
   "options": [
    "Background",
    "Dead time",
    "Energy resolution",
    "Intrinsic efficiency"
   ],
   "answer": 0,
   "why": "The background, the lecture's 'clean movement', is the count recorded without a source. It comes from telluric and cosmic radiation, the radioactivity of the detector's materials and the noise of its electronics.",
   "notes": [
    "",
    "Dead time is the period after an event when no new event can be recorded.",
    "Energy resolution is the ability to separate two close energies.",
    "Intrinsic efficiency is the share of radiations received that are detected."
   ],
   "tags": [
    "detector - background"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "background-as-dead-time",
    "background-as-resolution",
    "background-as-efficiency"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/25.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 25
    }
   ]
  },
  {
   "q": "A source emits 10 000 photons per second; 4000 per second reach the detector and 2000 per second are counted. The intrinsic efficiency is:",
   "options": [
    "40%",
    "50%",
    "80%",
    "20%"
   ],
   "answer": 1,
   "why": "Intrinsic efficiency = radiations detected / radiations received by the detector = 2000/4000 = 50%. Extrinsic efficiency = detected / emitted by the source = 2000/10 000 = 20%.",
   "notes": [
    "40% is the share of emitted photons that reach the detector.",
    "",
    "80% does not follow from these counts.",
    "20% is the extrinsic efficiency, detected over emitted."
   ],
   "tags": [
    "detection efficiency - calculation"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "efficiency-geometry",
    null,
    "efficiency-calc",
    "intrinsic-as-extrinsic"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/25.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 25
    }
   ]
  },
  {
   "q": "About detector characteristics:",
   "options": [
    "A NaI detector resolves energies better than a semiconductor",
    "A Geiger-Müller tube has a dead time of about 200 µs",
    "Extrinsic efficiency compares counts with radiations received by the detector",
    "Background comes partly from cosmic and telluric radiation",
    "Energy resolution is the ability to separate two close energies"
   ],
   "answers": [
    1,
    3,
    4
   ],
   "multi": true,
   "why": "Energy resolution, the ability to separate two close energies, sets detector quality: NaI ≈ 5-10% at 140 keV, semiconductors ≈ 1% for finer spectrometry. Dead time follows each event; about 200 µs for a Geiger-Müller tube. Background comes from telluric and cosmic radiation, detector materials and electronics. Extrinsic efficiency uses radiations emitted by the source.",
   "notes": [
    "A semiconductor, R ≈ 1%, resolves better than NaI, R ≈ 5-10%.",
    "",
    "Counts over radiations received is the intrinsic efficiency; extrinsic uses those emitted.",
    "",
    ""
   ],
   "tags": [
    "detector characteristics"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "NaI-better-than-semiconductor",
    null,
    "extrinsic-as-intrinsic",
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/26.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 26
    }
   ]
  },
  {
   "q": "In a scintillation detector, the NaI crystal:",
   "options": [
    "Darkens as silver bromide turns to silver",
    "Collects positive ions on its cathode",
    "Emits light only when heated after exposure",
    "Emits visible light as its excited molecules de-excite"
   ],
   "answer": 3,
   "why": "Radiation ionises and excites the crystal's molecules; their de-excitation emits visible light, which the photomultipliers coupled to the crystal turn into a measurable electrical signal.",
   "notes": [
    "Silver bromide darkening is the principle of the film dosimeter.",
    "Ion collection between electrodes is how a gas detector works.",
    "Light on heating is thermoluminescence, the principle of the TLD.",
    ""
   ],
   "tags": [
    "scintillation detector - principle"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "scintillator-as-film",
    "scintillator-as-gas",
    "scintillator-as-TLD",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/29.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 29
    }
   ]
  },
  {
   "q": "The gamma camera:",
   "options": [
    "Is composed of a collimator, a crystal, and a photomultiplier, respectively",
    "Is a scintillation detector",
    "Is used to perform scintigraphic imaging",
    "Detects braking X-rays"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "The exercise sheet gives no key; this follows slides 29 and 31. The gamma camera is a scintillation detector that images the γ photons emitted by a radiopharmaceutical in the patient: scintigraphy, SPECT. The photons cross a collimator, then hit the NaI crystal, whose light is converted by photomultipliers. The collimator, placed in front of the crystal, is background knowledge beyond the slides.",
   "notes": [
    "",
    "",
    "",
    "It detects γ photons emitted from the patient; braking X-rays come from an X-ray tube."
   ],
   "tags": [
    "gamma camera"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    null,
    null,
    "gamma-camera-xrays"
   ],
   "origin": {
    "kind": "mock",
    "paper": "biophys1-tut-exercises-1",
    "label": "Biophysics exercises I"
   },
   "followUps": {},
   "clip": {
    "url": "https://www.youtube.com/watch?v=m7gzIcRhv88",
    "start": 0,
    "end": 261,
    "caption": "Animation of the gamma camera: collimator, scintillation crystal and photomultiplier tubes forming the image."
   },
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/29.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 29
    },
    {
     "src": "files/slides/biophys1-interactions/31.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 31
    }
   ]
  },
  {
   "q": "A whole-body counter is used to:",
   "options": [
    "Image how a tracer is spread in an organ",
    "Record a worker's dose over a month",
    "Assess internal contamination by γ emitters",
    "Measure the activity of a syringe before injection"
   ],
   "answer": 2,
   "why": "A whole-body counter is a scintillation system that measures γ-emitting radionuclides inside the body, to assess internal contamination.",
   "notes": [
    "Imaging tracer distribution is the gamma camera's job.",
    "Monthly personal dose is recorded by passive dosimeters.",
    "",
    "Measuring a syringe before injection is the dose calibrator's job."
   ],
   "tags": [
    "whole-body counter"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "WBC-as-gamma-camera",
    "WBC-as-dosimeter",
    null,
    "WBC-as-dose-calibrator"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/31.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 31
    }
   ]
  },
  {
   "q": "In gas ionisation detectors:",
   "options": [
    "Without radiation no current flows, whatever the voltage",
    "In the ionisation-chamber regime all primary ions are collected",
    "The Geiger-Müller counter measures the energy of each particle",
    "Below about 100 V the ions recombine before collection",
    "The Geiger-Müller regime lies above about 1100 V"
   ],
   "answers": [
    0,
    1,
    3,
    4
   ],
   "multi": true,
   "why": "Radiation ionises the gas; ions go to the cathode and electrons to the anode, giving a current, with none in the absence of radiation. Below 100 V ions recombine; above 200 V all primary ions are collected, independent of V but dependent on energy: ionisation chamber. From 300 to 1000 V comes proportionality; above 1100 V the Geiger-Müller avalanche counts particles without measuring their energy.",
   "notes": [
    "",
    "",
    "The Geiger-Müller counter only counts; it cannot sort radiations by energy.",
    "",
    ""
   ],
   "tags": [
    "gas detectors - regimes"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    null,
    "GM-measures-energy",
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/38.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 38
    }
   ]
  },
  {
   "q": "In nuclear medicine, the activity of a radiopharmaceutical is checked before injection with:",
   "options": [
    "An ionisation chamber",
    "A proportional counter",
    "A whole-body counter",
    "A Geiger-Müller counter"
   ],
   "answer": 0,
   "why": "The dose calibrator is an ionisation chamber: it measures the activity of the radiopharmaceutical before it is given to the patient.",
   "notes": [
    "",
    "Proportional counters serve as surface detectors for β and γ contamination.",
    "A whole-body counter measures radionuclides inside a person.",
    "A Geiger-Müller counter only counts particles and cannot quantify activity."
   ],
   "tags": [
    "dose calibrator"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "dose-calibrator-proportional",
    "dose-calibrator-WBC",
    "dose-calibrator-GM"
   ],
   "followUps": {}
  },
  {
   "q": "Which dosimeters give a delayed reading of the dose received?",
   "options": [
    "Electronic semiconductor dosimeter",
    "Thermoluminescent dosimeter",
    "OSL dosimeter",
    "Ambient ionisation chamber",
    "Photographic film"
   ],
   "answers": [
    1,
    2,
    4
   ],
   "multi": true,
   "why": "Passive dosimeters are read after the exposure: film, TLD and OSL. Active dosimeters, the ambient ionisation chamber and electronic semiconductor dosimeters, read the dose directly, in real time, with alarms.",
   "notes": [
    "Electronic dosimeters display dose and dose rate in real time.",
    "",
    "",
    "The ionisation chamber is an active, direct-reading ambient dosimeter.",
    ""
   ],
   "tags": [
    "dosimeters - passive vs active"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "electronic-passive",
    null,
    null,
    "chamber-passive",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/40.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 40
    }
   ]
  },
  {
   "q": "A thermoluminescent dosimeter gives the dose from:",
   "options": [
    "Charge collected between electrodes",
    "Light released on optical stimulation",
    "Darkening of silver bromide grains",
    "Light released on heating the crystal"
   ],
   "answer": 3,
   "why": "Radiation creates defects in the TLD crystal; heating repairs them and releases light in proportion to the dose: thermoluminescence.",
   "notes": [
    "Charge collected between electrodes is an ionisation chamber.",
    "Light released by optical stimulation is the OSL dosimeter.",
    "Darkening of silver bromide is the film dosimeter.",
    ""
   ],
   "tags": [
    "TLD - principle"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "TLD-as-chamber",
    "TLD-as-OSL",
    "TLD-as-film",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/42.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 42
    }
   ]
  },
  {
   "q": "Which radiation class does the highlighted box describe?",
   "target": "heavy",
   "options": [
    "Photons",
    "Electrons",
    "Photoelectric effect",
    "Heavy charged particles"
   ],
   "answer": 3,
   "why": "The arrow points to: Heavy charged particles. Interact mainly with electrons; energy loss (LET) rises as they slow, peaking at the end of range (Bragg peak).",
   "notes": [
    "Photons have no charge and are attenuated exponentially.",
    "Electrons are light and follow a broken path.",
    "The photoelectric effect is a photon interaction, not a particle class.",
    ""
   ],
   "tags": [
    "heavy charged particles - box"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "heavy-as-photons",
    "heavy-as-electrons",
    "heavy-as-photoelectric",
    null
   ],
   "followUps": {}
  },
  {
   "q": "The marked box sums up which radiation?",
   "target": "light",
   "options": [
    "Compton effect",
    "Heavy charged particles",
    "Electrons",
    "Photoelectric effect"
   ],
   "answer": 2,
   "why": "The arrow points to: Electrons. Ionise or excite atomic electrons along a broken path; deflected by nuclei they emit braking X-rays (Bremsstrahlung), used in X-ray tubes.",
   "notes": [
    "The Compton effect is a photon interaction.",
    "Heavy charged particles follow nearly straight paths with a Bragg peak.",
    "",
    "The photoelectric effect is a photon interaction."
   ],
   "tags": [
    "electrons - box"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "light-as-compton",
    "light-as-heavy",
    null,
    "light-as-photoelectric"
   ],
   "followUps": {}
  },
  {
   "q": "Name the radiation summarised in the highlighted box.",
   "target": "ph",
   "options": [
    "Electrons",
    "Photons",
    "Compton effect",
    "Photoelectric effect"
   ],
   "answer": 1,
   "why": "The arrow points to: Photons. No mass or charge; interact randomly; attenuation grows with density and Z and falls with energy.",
   "notes": [
    "Electrons are charged and have mass.",
    "",
    "The Compton effect is one way photons interact, not the radiation itself.",
    "The photoelectric effect is one way photons interact, not the radiation itself."
   ],
   "tags": [
    "photons - box"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "photons-as-electrons",
    null,
    "photons-as-compton",
    "photons-as-photoelectric"
   ],
   "followUps": {}
  },
  {
   "q": "Which photon interaction is shown in the marked box?",
   "target": "pe",
   "options": [
    "Electrons",
    "Photoelectric effect",
    "Photons",
    "Compton effect"
   ],
   "answer": 1,
   "why": "The arrow points to: Photoelectric effect. Photon fully absorbed by a bound (mostly K) electron, which leaves; vacancy filling gives fluorescence X-rays or Auger electrons.",
   "notes": [
    "Electrons are a radiation, not a photon interaction.",
    "",
    "Photons are the radiation, not the interaction.",
    "In the Compton effect a scattered photon remains."
   ],
   "tags": [
    "photoelectric effect - box"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "pe-as-electrons",
    null,
    "pe-as-photons",
    "pe-as-compton"
   ],
   "followUps": {}
  },
  {
   "q": "Which process does the highlighted box represent?",
   "target": "co",
   "options": [
    "Compton effect",
    "Materialisation",
    "Photoelectric effect",
    "Photons"
   ],
   "answer": 0,
   "why": "The arrow points to: Compton effect. Photon transfers part of its energy to a loosely bound outer electron and is scattered with lower energy.",
   "notes": [
    "",
    "Materialisation turns a photon above 1.022 MeV into an electron and a positron.",
    "In the photoelectric effect the photon is wholly absorbed.",
    "Photons are the radiation, not the interaction."
   ],
   "tags": [
    "Compton effect - box"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "compton-as-pair",
    "compton-as-photoelectric",
    "compton-as-photons"
   ],
   "followUps": {}
  },
  {
   "q": "Which part of the figure is indicated?",
   "target": "pp",
   "options": [
    "Photoelectric effect",
    "Heavy charged particles",
    "Materialisation",
    "Photons"
   ],
   "answer": 2,
   "why": "The arrow points to: Materialisation. High-energy photon near a nucleus creates an electron-positron pair.",
   "notes": [
    "In the photoelectric effect a bound electron absorbs the photon; no pair is created.",
    "Heavy charged particles are a radiation class, not a photon process.",
    "",
    "Photons are the radiation, not the interaction."
   ],
   "tags": [
    "materialisation - box"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "pair-as-photoelectric",
    "pair-as-heavy",
    null,
    "pair-as-photons"
   ],
   "followUps": {}
  },
  {
   "q": "For an X-ray examination of a 12 cm thick part of the body, the half-value layer of the tissue is 3 cm. The radiographer raises the photon energy and the half-value layer becomes 4 cm. How does the fraction of photons crossing without interaction change?",
   "options": [
    "It stays at 1/16, since the thickness of the patient has not changed",
    "It falls from 1/8 to 1/16, since higher energy photons are stopped more",
    "It rises from 1/4 to 1/3, since first 4 and then 3 half-value layers are crossed",
    "It rises from 1/16 to 1/8, since the beam now crosses three half-value layers"
   ],
   "answer": 3,
   "why": "At 3 cm per half-value layer, 12 cm is four layers, so 1/16 gets through. At 4 cm it is three layers, so 1/8 gets through. Higher energy lowers the linear attenuation coefficient, ln 2 divided by the half-value layer, and doubles the transmitted fraction here.",
   "notes": [
    "The fraction depends on thickness and on the attenuation coefficient, which changes with energy.",
    "Higher energy photons are less attenuated, which is why the half-value layer grew.",
    "Attenuation is exponential: each half-value layer halves what is left, so the fraction is not 1 over the number of layers.",
    ""
   ],
   "miss": [
    "ignores-mu-energy",
    "energy-direction-reversed",
    "linear-attenuation",
    null
   ],
   "tags": [
    "clinical-case",
    "Half-value layer - photon energy"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "2": [
     {
      "q": "A beam crosses two half-value layers. What fraction remains?",
      "options": [
       "One third",
       "One quarter",
       "None, since half plus half is removed",
       "One half"
      ],
      "answer": 1,
      "why": "After n half-value layers the fraction left is 1 over 2 to the power n.",
      "notes": [
       "The fraction is a power of one half.",
       "",
       "The second layer halves only what is left.",
       "That is after a single layer."
      ],
      "tags": [
       "Half-value layer"
      ],
      "level": "application"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/biophys1-interactions/17.webp",
     "lec": "Radiation-matter interactions, detection and dosimetry",
     "n": 17
    }
   ]
  },
  {
   "q": "A tumour lies a few centimetres in front of the spinal cord and is treated with a proton beam entering from the front. A planning check shows the Bragg peak falling beyond the tumour, in the cord. What should be changed?",
   "options": [
    "Raise the protons' energy, so that they cross the tumour and cord faster",
    "Keep the energy and shorten the irradiation time to move the peak forward",
    "Lower the protons' energy, so that they come to rest at the tumour depth",
    "Replace the protons with X photons, which stop at a chosen depth"
   ],
   "answer": 2,
   "why": "A heavy charged particle deposits most of its energy near the end of its path, then stops. The depth of that Bragg peak is set by the kinetic energy it starts with. A peak that is too deep means too much energy, so lowering it brings the peak back into the tumour and spares the cord.",
   "notes": [
    "More energy lengthens the range and pushes the peak even deeper.",
    "Time changes the number of particles delivered, not how far each one travels.",
    "",
    "Photons have no Bragg peak: the beam is attenuated exponentially and some always continues beyond."
   ],
   "miss": [
    "peak-ignored",
    "time-moves-depth",
    null,
    "photons-have-range"
   ],
   "tags": [
    "clinical-case",
    "Bragg peak - treatment planning"
   ],
   "level": "application",
   "sec": "s1",
   "followUps": {
    "3": [
     {
      "q": "Why does energy loss per unit length rise as a heavy particle approaches the end of its path?",
      "options": [
       "It slows down, and LET varies as the inverse square of velocity",
       "It turns into a photon before stopping",
       "The tissue it crosses always becomes much denser as the depth increases",
       "Its charge grows along the way"
      ],
      "answer": 0,
      "why": "LET is proportional to q squared over v squared, so a slower particle transfers more energy per unit length.",
      "notes": [
       "",
       "A proton remains a proton.",
       "The peak appears even in a uniform material.",
       "The charge of the particle does not grow."
      ],
      "tags": [
       "LET and Bragg peak"
      ],
      "level": "understanding"
     }
    ]
   }
  },
  {
   "q": "Activity is found on a laboratory bench. It could be cobalt-57, emitting at 122 keV, or technetium-99m, emitting at 140 keV, and the team must find out which. Which instrument is the best choice?",
   "options": [
    "A Geiger-Müller tube, because its avalanche gives the biggest signal per photon",
    "An ionisation chamber, because it collects every charge that is created",
    "A photographic film, because the darkening it shows depends on the dose",
    "A semiconductor spectrometer, because its energy resolution is about 1 percent"
   ],
   "answer": 3,
   "why": "The two lines are only 18 keV apart, about 13 percent. Naming the emitter needs a detector that separates close energies, that is a good energy resolution: about 1 percent for a semiconductor. A Geiger-Müller tube would only confirm that something radioactive is there.",
   "notes": [
    "The avalanche gives the same large pulse whatever the energy, so it counts but cannot sort.",
    "It is used to measure activity or dose rate; it does not display the energies of single photons.",
    "A film gives a delayed dose reading, not the energy of the emitter.",
    ""
   ],
   "miss": [
    "big-signal-means-identification",
    "full-collection-as-resolution",
    "film-identifies",
    null
   ],
   "tags": [
    "clinical-case",
    "Choosing a detector"
   ],
   "level": "application",
   "sec": "s3",
   "followUps": {
    "0": [
     {
      "q": "What can a Geiger-Müller counter tell about a contaminated bench?",
      "options": [
       "That radiation is present, by counting events",
       "The exact radionuclide that was spilled there",
       "The dose already received by the staff",
       "The energy of each photon"
      ],
      "answer": 0,
      "why": "In the avalanche regime the pulse no longer depends on the energy deposited.",
      "notes": [
       "",
       "That needs energy discrimination.",
       "That is the job of personal dosimeters.",
       "All its pulses are alike."
      ],
      "tags": [
       "Geiger-Muller counter"
      ],
      "level": "understanding"
     }
    ]
   }
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>Directly against indirectly ionising</strong>: <strong>charged particles</strong> (β⁻, β⁺, α, protons, fission fragments) ionise <strong>directly</strong>; <strong>photons (X and γ) and neutrons</strong> ionise <strong>indirectly</strong>, having <strong>no charge</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Where the photons come from</strong>: <strong>X</strong> photons are <strong>electronic</strong> — Bremsstrahlung and fluorescence; <strong>γ</strong> photons are <strong>nuclear</strong>, or come from <strong>annihilation</strong> after β⁺ emission."
  },
  {
   "t": "note",
   "html": "<strong>LET</strong> = K·q²·n·Z/v² — so it rises with <strong>the square of the charge</strong> and falls with <strong>the square of the velocity</strong>: <strong>doubling the charge at the same speed multiplies LET by four</strong>, and <strong>a slower particle deposits more</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>The Bragg peak is the whole argument for particle therapy</strong>: the deposit is <strong>small at the start, maximal and very localised near the end of the range</strong>, then nothing. <strong>Choosing the kinetic energy sets the depth</strong>, so the peak falls on the tumour and spares what lies beyond."
  },
  {
   "t": "clinic",
   "html": "<strong>α particles are harmless outside and dangerous inside</strong>: a <strong>few cm of air, a sheet of paper or the surface layer of skin</strong> stops them — but <strong>inhaled or ingested they keep emitting</strong> into the tissue around them."
  },
  {
   "t": "note",
   "html": "<strong>Photon attenuation</strong>: <strong>Nₓ = N₀e^(−µx)</strong>, <strong>X½ = ln2/µ</strong>. Attenuation <strong>falls</strong> as photon energy rises and <strong>rises</strong> with the density and Z of the material — which is why <strong>calcified structures attenuate far more than fat, muscle or gas</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The three photon interactions</strong>: <strong>photoelectric</strong> — a <strong>strongly bound (K)</strong> electron, the <strong>photon disappears</strong> · <strong>Compton</strong> — a <strong>loosely bound outer</strong> electron, the photon is <strong>scattered with less energy</strong> · <strong>materialisation</strong> — <strong>above 1.022 MeV</strong>, an <strong>electron-positron pair</strong> in the field of a nucleus."
  },
  {
   "t": "note",
   "html": "<strong>The gas detector by voltage</strong>: <strong>ionisation chamber</strong> (above 200 V) — all charges collected, used for the <strong>dose calibrator</strong> · <strong>proportional counter</strong> (300–1000 V) — surface contamination · <strong>Geiger-Müller</strong> (above 1100 V) — <strong>counts but neither quantifies nor sorts energies</strong>, with a dead time near 200 µs."
  },
  {
   "t": "note",
   "html": "<strong>Energy resolution decides what you can separate</strong>: <strong>NaI about 5–10%</strong>, <strong>semiconductors about 1%</strong>. Co-57 at <strong>122 keV</strong> and ⁹⁹ᵐTc at <strong>140 keV</strong> overlap when the resolution is poor."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Directly vs indirectly ionising radiation?",
   "back": "Direct: charged particles (β⁻, β⁺, α, protons). Indirect: photons (X, γ) and neutrons."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "LET and LID?",
   "back": "LET: energy lost per unit length (∝ q²nZ/v²). LID: ion pairs per unit length. LET = W × LID."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Bragg curve and its uses?",
   "back": "Energy loss rises as the particle slows, peaking at the end (Bragg peak); protontherapy targets tumours; α dangerous internally."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Electron interactions?",
   "back": "With electrons: ionisation or excitation. With nuclei: Bremsstrahlung (X-ray tubes, accelerators)."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Photon attenuation law?",
   "back": "N = N₀e^(−µx); µ depends on Z, density, energy; half-value layer X½ = ln2/µ."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Three photon interactions?",
   "back": "Photoelectric (absorbed by bound K electron), Compton (outer electron + scattered photon), materialisation (e⁻e⁺ pair > 1.022 MeV)."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Detector characteristics?",
   "back": "Efficiency (intrinsic, extrinsic), background, energy resolution, dead time."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Detector types?",
   "back": "Scintillation (NaI + PM: gamma camera, PET), gas (ionisation chamber, proportional counter, Geiger-Müller), dosimeters (film, TLD, OSL, electronic)."
  },
  {
   "id": "img-heavy",
   "type": "image",
   "target": "heavy",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Heavy charged particles. Interact mainly with electrons; energy loss (LET) rises as they slow, peaking at the end of range (Bragg peak)."
  },
  {
   "id": "img-light",
   "type": "image",
   "target": "light",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Electrons. Ionise or excite atomic electrons along a broken path; deflected by nuclei they emit braking X-rays (Bremsstrahlung), used in X-ray tubes."
  },
  {
   "id": "img-ph",
   "type": "image",
   "target": "ph",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Photons. No mass or charge; interact randomly; attenuation grows with density and Z and falls with energy."
  },
  {
   "id": "img-pe",
   "type": "image",
   "target": "pe",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Photoelectric effect. Photon fully absorbed by a bound (mostly K) electron, which leaves; vacancy filling gives fluorescence X-rays or Auger electrons."
  },
  {
   "id": "img-co",
   "type": "image",
   "target": "co",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Compton effect. Photon transfers part of its energy to a loosely bound outer electron and is scattered with lower energy."
  },
  {
   "id": "img-pp",
   "type": "image",
   "target": "pp",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Materialisation. High-energy photon near a nucleus creates an electron-positron pair."
  }
 ],
 "deeper": [
  {
   "title": "Why protontherapy spares healthy tissue",
   "html": "<p>X-ray beams deposit dose all along their path, including beyond the tumour. Protons deposit little energy on entry and most of it in the Bragg peak at a depth set by their energy, then stop. Tuning the energy puts the peak inside the tumour and leaves tissue behind it almost untouched, which matters near the spinal cord or in children.</p><p class='src'>Source: the lecture's Bragg curve applications.</p>"
  },
  {
   "title": "Why lead shields X-rays",
   "html": "<p>Photon attenuation increases with the density and atomic number of the absorber, especially through the photoelectric effect at diagnostic energies. Lead is dense and has a high Z, so a few millimetres cut the beam by several half-value layers, which is why aprons and walls in radiology use it.</p><p class='src'>Source: the lecture's photon attenuation slides.</p>"
  }
 ],
 "resources": [
  {
   "title": "Interaction of radiation with matter (IAEA)",
   "url": "https://www.iaea.org/topics/radiation-protection",
   "kind": "Website",
   "why": "Radiation basics and protection.",
   "note": ""
  },
  {
   "title": "Radiation detection (US NRC)",
   "url": "https://www.nrc.gov/about-nrc/radiation/health-effects/measuring-radiation.html",
   "kind": "Website",
   "why": "How radiation is measured.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Interaction of radiation with matter (IAEA)",
   "url": "https://www.iaea.org/topics/radiation-protection"
  },
  {
   "name": "Radiation detection (US NRC)",
   "url": "https://www.nrc.gov/about-nrc/radiation/health-effects/measuring-radiation.html"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 1,
  "target": 39,
  "styleNote": "June 2023 exam style: a short stem ending in a colon ('The photoelectric effect involves:'), five options, choose all with one to four right; wrong options swap the photoelectric and Compton targets, call the emerging beam homogeneous, or count brachytherapy as external. Expect half-value-layer and LET calculations with clean numbers, and detector or dosimeter matching."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["biophys1-radiobiology"] = {
 "id": "biophys1-radiobiology",
 "subject": "biophys1",
 "group": "Biophysics",
 "title": "Radiobiology: biological effects of ionising radiation",
 "sourceFile": "4 Radiobiology (Biophysics, Pr. Hasnae Guerrouj)",
 "sourceUrl": "https://drive.google.com/file/d/1yf7TuECTpvLHfiQ_V5oW9FhZN5dOcBc2/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Scope and dose quantities",
   "html": "<p><strong>Radiobiology</strong> studies how ionising radiation (IR) acts on living organisms, from particles to the whole body, to predict effects in <strong>radiotherapy</strong> and to ensure <strong>radiation protection</strong>. Effects depend on the <strong>radiation</strong> (type, energy, path), the <strong>organism</strong> (cell, tissue, species) and the <strong>irradiation conditions</strong> (total dose, dose rate).</p>"
  },
  {
   "id": "s1",
   "title": "Dose quantities",
   "html": "<table><tr><th>Quantity</th><th>Definition</th><th>Unit</th></tr>\n<tr><td>Absorbed dose D</td><td>energy transferred to matter per unit mass</td><td>gray, Gy = J/kg (old rad: 1 rad = 0.01 Gy)</td></tr>\n<tr><td>Dose rate</td><td>dose per unit time</td><td>Gy per time</td></tr>\n<tr><td>Equivalent dose H<sub>T</sub> = D × W<sub>R</sub></td><td>dose in a tissue T, weighted by radiation type and quality</td><td>sievert, Sv</td></tr>\n<tr><td>Effective dose E = Σ H<sub>T</sub> × W<sub>T</sub></td><td>weighted equivalent doses over all tissues, internal and external irradiation</td><td>Sv</td></tr></table>\n<p><strong>Radiation weighting factor W<sub>R</sub></strong>: photons (all energies) 1; electrons (all energies) 1; protons above 2 MeV 5; alpha particles, fission fragments, heavy nuclei 20; neutrons by energy: below 10 keV 5, 10-100 keV 10, above 100 keV to 2 MeV 20, above 2 MeV to 20 MeV 10, above 20 MeV 5.</p>\n<p><strong>Tissue weighting factor W<sub>T</sub></strong> (relative sensitivity of the organ): gonads 0.20; red bone marrow, colon, lung, stomach 0.12 each; bladder, liver, oesophagus, thyroid 0.04 each; skin, bone surface, brain, salivary glands 0.01 each; remainder tissues combined 0.12.</p>"
  },
  {
   "id": "s2",
   "title": "Molecular and cellular effects",
   "html": "<p><strong>Sequence</strong>:</p>\n<p>Ionisation (10⁻¹⁵ s), free radicals (10⁻⁵ s), lesions of vital molecules (seconds to minutes), cell death (days to weeks), cancerisation and mutations in descendants (years).</p>\n<p><strong>Water</strong> (about 65% of body mass) is the first and main target. <strong>Radiolysis</strong> produces <strong>•OH</strong>, a strong oxidant, and <strong>•H</strong>, a reducing agent; the toxic oxidative radicals damage proteins, lipids and DNA (oxidative stress). <strong>High LET</strong> radiation (alpha, protons) gives dense ionisations, so H• and OH• lie close: H• + OH• gives H₂O, but OH• + OH• gives toxic <strong>H₂O₂</strong>. <strong>Low LET</strong> radiation (X, gamma) gives sparse ionisations and more recombination to water. <strong>Oxygen</strong> forms strong oxidants (O₂•⁻, ROO•), so it enhances toxicity and radiosensitivity; <strong>heat</strong> speeds radical diffusion and reactions.</p>\n<p><strong>Defences</strong> keep the <strong>redox balance</strong> (production of reactive oxygen species against antioxidant defences): superoxide dismutase turns superoxide into H₂O₂ and O₂, peroxidases and <strong>catalase</strong> break H₂O₂ down to water (catalase also gives O₂). <em>Slide error: the slide writes that superoxide dismutase converts H₂O₂ to ROOH; the correct fact is that it dismutates O₂•⁻.</em> The slide also lists beta minus as high LET; electrons are low LET.</p>\n<p><strong>Direct effect</strong>: covalent bond breakage in vital molecules such as DNA, giving mutations or death. <strong>Indirect effect</strong> (radicals from water): protein and mitochondrial damage; membrane lipid peroxidation with disturbed permeability and inflammation; DNA is the most important target.</p>\n<table><tr><th>DNA lesion</th><th>Consequence</th></tr>\n<tr><td>Double-strand break</td><td>irreparable when the two breaks are opposite: cell death</td></tr>\n<tr><td>Single-strand break</td><td>usually repaired, unless lesions accumulate and replication fails</td></tr>\n<tr><td>Base damage</td><td>destruction or modification: mutations</td></tr>\n<tr><td>Sugar damage</td><td>deoxyribose degradation: unstable backbone</td></tr>\n<tr><td>Cross-links (DNA-DNA, DNA-protein)</td><td>distortion interfering with replication and transcription</td></tr></table>\n<p>Damage to <strong>oncogenes or tumour suppressor genes</strong> can start carcinogenesis or transformation. <strong>Chromosomal aberrations</strong> follow double-strand breaks, are detectable from <strong>0.1 Gy</strong>, and between 0.5 and 2 Gy can exceed one per cell on average.</p>\n<p><strong>DNA repair</strong>: efficient repair restores the DNA and the cell survives; accumulated lesions make repair incomplete, replication fails and the cell dies; repair errors give chromosomal mutations and cancerous transformation.</p>\n<table><tr><th>Cell death</th><th>Features</th></tr>\n<tr><td>Immediate (necrosis)</td><td>rare, at very high doses 10²-10³ Gy; lymphocytes and oocytes die at about 1 Gy</td></tr>\n<tr><td>Apoptosis</td><td>genetically programmed; the cell fragments into small harmless vesicles; protects genomic integrity</td></tr>\n<tr><td>Mitotic (delayed)</td><td>cells look normal and keep their functions but cannot proliferate; death at the first division or after a few; the lineage dies out</td></tr>\n<tr><td>Indirect</td><td>differentiated cells (nervous system, liver) damaged through injury to surrounding interstitial cells</td></tr></table>\n<p>A surviving cell may carry <strong>viable DNA changes</strong>: mutations, transformation, cancerisation.</p>\n<p><strong>Radiosensitivity</strong> depends on the radiation (type, energy), the environment (oxygen, temperature, repair) and the cell type: actively dividing or less differentiated cells are more sensitive. Highly renewing tissues (bone marrow, spermatogonia, mucosae, basal epidermis) have fast proliferation, early cell death and high sensitivity; slowly renewing ones (liver, kidney, neurons) have efficient repair, low sensitivity and late effects. By cell cycle, sensitivity is <strong>highest in M phase and lowest in S phase</strong>.</p>"
  },
  {
   "id": "s3",
   "title": "Deterministic and stochastic effects",
   "html": "<table><tr><th></th><th>Deterministic</th><th>Stochastic</th></tr>\n<tr><td>Threshold</td><td>certain once a threshold dose is exceeded</td><td>no threshold identified</td></tr>\n<tr><td>Dose link</td><td>severity increases with dose; linked to cell death and tissue injury</td><td>probability, not severity, rises with dose</td></tr>\n<tr><td>Timing</td><td>early or medium term; generally reversible if limited</td><td>long latency; generally irreversible; not certain even after exposure</td></tr>\n</table>\n<p>Stochastic mutations in a <strong>somatic cell</strong> (two sets of chromosomes) cause radio-induced cancer in the individual; in a <strong>germ cell</strong> (one set) they cause genetic effects in offspring.</p>\n<p><strong>Acute whole-body irradiation</strong>:</p>\n<table><tr><th>Dose (Gy)</th><th>Form</th><th>Signs</th></tr>\n<tr><td>below 0.3</td><td>subclinical</td><td>nothing</td></tr>\n<tr><td>0.3-1</td><td>subclinical</td><td>transient, reversible lymphocyte fall; no treatment</td></tr>\n<tr><td>1-2</td><td>general reaction</td><td>malaise, asthenia, nausea, vomiting in 3-6 h; hospitalisation, spontaneous healing</td></tr>\n<tr><td>2-4</td><td>moderate haematopoietic</td><td>white cells, red cells and platelets fall over 3 weeks; specialised centre; normal in 4-6 months</td></tr>\n<tr><td>4-6</td><td>severe haematopoietic</td><td>haemorrhage, marrow aplasia; LD50 4-4.5 Gy</td></tr>\n<tr><td>6-7</td><td>gastrointestinal</td><td>diarrhoea, vomiting, haemorrhage, dehydration; death certain without transplant</td></tr>\n<tr><td>8-10</td><td>pulmonary</td><td>haemoptysis, respiratory failure</td></tr>\n<tr><td>above 10</td><td>cerebral</td><td>neurological signs, coma; no effective treatment; death in 14-36 h</td></tr></table>\n<p><strong>Partial exposure</strong>: skin erythema and desquamation, permanent epilation above 3 Gy; testes sterility; ovaries cycle disorders; lens cataract (neutrons 5-8 Gy, X-rays 10 Gy).</p>"
  }
 ],
 "exam": [
  "Effects depend on radiation, organism and dose/dose rate.",
  "Absorbed dose: Gy = J/kg (1 rad = 0.01 Gy).",
  "Equivalent dose H = D × W_R (Sv): photons, electrons 1; α 20.",
  "Effective dose E = Σ H_T × W_T (Sv).",
  "Water radiolysis → •OH, •H; oxygen increases damage.",
  "Double-strand breaks: most lethal; aberrations from 0.1 Gy.",
  "Death: necrosis, apoptosis (lymphocytes), mitotic death.",
  "Radiosensitive: marrow, gonads, mucosa, basal skin; M phase most, S phase least.",
  "Deterministic: threshold, severity ∝ dose. Stochastic: probability ∝ dose, no threshold.",
  "Acute: 1-2 Gy nausea; 2-4 Gy marrow; LD50 ≈ 4-4.5 Gy; > 6 Gy digestive."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "From irradiation to disease: the time scale",
   "caption": "Physical, chemical, biological stages. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"190\" y1=\"70\" x2=\"200\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"370\" y1=\"70\" x2=\"380\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"550\" y1=\"70\" x2=\"560\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"730\" y1=\"70\" x2=\"200\" y2=\"200\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"370\" y1=\"200\" x2=\"380\" y2=\"200\"/>",
   "parts": {
    "t1": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"20\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "10⁻¹⁵ s: ionisations,",
      "excitations"
     ],
     "lx": 105,
     "ly": 68
    },
    "t2": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"200\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "10⁻⁵ s: free radicals",
      "(water radiolysis)"
     ],
     "lx": 285,
     "ly": 68
    },
    "t3": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"380\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Seconds-minutes:",
      "DNA lesions"
     ],
     "lx": 465,
     "ly": 68
    },
    "t4": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"560\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Days-weeks:",
      "cell death"
     ],
     "lx": 645,
     "ly": 68
    },
    "t5": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"200\" y=\"170\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Years: cancer",
      "(stochastic)"
     ],
     "lx": 285,
     "ly": 198
    },
    "t6": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"380\" y=\"170\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Descendants:",
      "genetic mutations"
     ],
     "lx": 465,
     "ly": 198
    }
   },
   "arrows": {
    "t1": [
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
    "t2": [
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
    "t3": [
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
    "t4": [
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
    "t5": [
     {
      "t": [
       200,
       178
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "t6": [
     {
      "t": [
       380,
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
   "root": "Radiobiology",
   "branches": [
    [
     "Doses",
     [
      "Absorbed: Gy",
      "Equivalent: D × W_R (Sv)",
      "Effective: Σ H_T × W_T"
     ]
    ],
    [
     "Molecular",
     [
      "Water radiolysis: •OH",
      "Oxygen effect",
      "Direct / indirect",
      "DNA double-strand breaks"
     ]
    ],
    [
     "Cellular",
     [
      "Necrosis, apoptosis",
      "Mitotic death",
      "Mutations, cancer"
     ]
    ],
    [
     "Radiosensitivity",
     [
      "Marrow, gonads, mucosa",
      "M phase high, S low",
      "Oxygen, repair"
     ]
    ],
    [
     "Tissue effects",
     [
      "Deterministic: threshold",
      "Stochastic: no threshold",
      "LD50 ≈ 4-4.5 Gy"
     ]
    ]
   ]
  }
 },
 "mcqs": [
  {
   "q": "An X-Ray source has:",
   "options": [
    "An activity measured in Becquerels",
    "An absorbed dose measured in Joule per kilogram",
    "An equivalent dose measured in Gray",
    "An effective dose measured in Sievert",
    "A residual activity in Sievert"
   ],
   "answers": [
    1,
    3
   ],
   "multi": true,
   "why": "An X-ray tube makes photons by braking electrons; it holds no radioactive nuclei, so it has no activity in becquerels and no residual activity. The radiation it delivers is described by doses: absorbed dose in gray, 1 Gy = 1 J/kg, and equivalent and effective doses in sievert.",
   "notes": [
    "Activity counts disintegrations of radioactive nuclei; an X-ray tube contains none.",
    "",
    "Equivalent dose, H_T = D × W_R, is in sievert; gray is for absorbed dose.",
    "",
    "Activity would be in becquerels, and an X-ray tube has none to leave behind."
   ],
   "tags": [
    "dose units",
    "X-ray source vs radioactive source"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "xray-tube-activity",
    null,
    "equivalent-dose-in-Gy",
    null,
    "activity-in-Sv"
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-biophys-23",
    "label": "Biophysics exam 2023"
   },
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/08.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 8
    }
   ]
  },
  {
   "q": "Radiolysis of water produces free radicals which:",
   "options": [
    "Constitute an oxidant and a reductant",
    "Cause damage to the DNA molecule by indirect effect",
    "Can aggregate and recombine without biological consequences",
    "Can induce an oxidative stress that modifies the cell structure",
    "Are powerful oxidants with low toxicity for biological molecules"
   ],
   "answers": [
    0,
    1,
    2,
    3
   ],
   "multi": true,
   "why": "Radiolysis splits water into •OH, a strong oxidant, and •H, a reductant. Close radicals can recombine, and only H• + OH• → H2O is harmless; OH• + OH• gives toxic H2O2, so 'can' means some recombination, not all. The radicals cause oxidative stress that damages proteins, lipids and DNA: the indirect effect.",
   "notes": [
    "",
    "",
    "",
    "",
    "The radicals are highly toxic to biological molecules, not of low toxicity."
   ],
   "tags": [
    "water radiolysis - free radicals"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    null,
    null,
    null,
    "radicals-low-toxicity"
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-biophys-23",
    "label": "Biophysics exam 2023"
   },
   "followUps": {},
   "clip": {
    "url": "https://www.youtube.com/watch?v=ox7F00cZ3NI",
    "start": 0,
    "end": 206,
    "caption": "Radiolysis of water: ionising radiation splits water into reactive free radicals."
   }
  },
  {
   "q": "The advantages of fractionation in radiation therapy are:",
   "options": [
    "Repair of radiation damage",
    "Redistribution of cells in the cell cycle",
    "Reoxygenation of tumor cells to become more radiosensitive",
    "Destruction of tumor and healthy cells",
    "To better target tumor cells by mobilizing them in the cell cycle"
   ],
   "answers": [
    0,
    1,
    2,
    4
   ],
   "multi": true,
   "why": "Splitting the dose into sessions uses the factors of radiosensitivity: between fractions healthy cells repair their damage, surviving tumour cells move on into the more sensitive phases of the cycle, M being the most sensitive, and hypoxic tumour cells reoxygenate, and oxygen raises radiosensitivity. Killing healthy cells is the harm fractionation tries to limit, not an advantage. Repair, redistribution and reoxygenation are the standard radiobiology reasons for fractionation; the slides give the factors (repair, cell-cycle phase, oxygen) but not fractionation itself.",
   "notes": [
    "",
    "",
    "",
    "Damage to healthy cells is what fractionation tries to spare, not a benefit.",
    ""
   ],
   "tags": [
    "fractionation - radiotherapy",
    "radiosensitivity - cell cycle and oxygen"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    null,
    null,
    "fractionation-kills-healthy",
    null
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-biophys-23",
    "label": "Biophysics exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "The biological effects of ionising radiation depend on:",
   "options": [
    "The type, energy and trajectory of the radiation",
    "The type of cells or tissues irradiated",
    "The total dose and the dose rate",
    "Only the total dose, whatever the dose rate"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "The effects depend on the radiation, its type, energy and trajectory; on the organism, its cells, tissues and species; and on the irradiation conditions, both total dose and dose rate.",
   "notes": [
    "",
    "",
    "",
    "The dose rate matters as well as the total dose."
   ],
   "tags": [
    "biological effects - factors"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    null,
    null,
    null,
    "dose-rate-irrelevant"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/04.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 4
    }
   ]
  },
  {
   "q": "An absorbed dose of 50 rad is equal to:",
   "options": [
    "0.05 Gy",
    "5 Gy",
    "0.5 Gy",
    "50 Gy"
   ],
   "answer": 2,
   "why": "The absorbed dose is energy per unit mass in gray, 1 Gy = 1 J/kg. The former unit, the rad, is 0.01 Gy, so 50 rad = 0.5 Gy.",
   "notes": [
    "0.05 Gy would be 5 rad.",
    "5 Gy would be 500 rad.",
    "",
    "Gray and rad are not equal: 1 rad = 0.01 Gy."
   ],
   "tags": [
    "absorbed dose - rad and gray"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "rad-conversion",
    "rad-conversion",
    null,
    "rad-equals-gray"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/05.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 5
    }
   ]
  },
  {
   "q": "The equivalent dose to a tissue is the absorbed dose multiplied by:",
   "options": [
    "The activity of the source",
    "The dose rate",
    "The tissue weighting factor",
    "The radiation weighting factor"
   ],
   "answer": 3,
   "why": "H_T = D × W_R, in sievert: W_R reflects the nature and biological effectiveness of the radiation. The tissue weighting factor W_T enters the effective dose.",
   "notes": [
    "Activity, in Bq, describes the source, not the dose to tissue.",
    "The dose rate is dose per unit time, not a weighting factor.",
    "W_T is used for the effective dose, E = Σ H_T × W_T.",
    ""
   ],
   "tags": [
    "equivalent dose - formula"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "HT-uses-activity",
    "HT-uses-dose-rate",
    "HT-uses-WT",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/06.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 6
    }
   ]
  },
  {
   "q": "A tissue absorbs 2 mGy of α radiation. Its equivalent dose is:",
   "options": [
    "2 mSv",
    "40 mSv",
    "10 mSv",
    "0.1 mSv"
   ],
   "answer": 1,
   "why": "H_T = D × W_R; for α particles W_R = 20, so 2 mGy × 20 = 40 mSv.",
   "notes": [
    "W_R = 1 applies to photons and electrons, not to α particles.",
    "",
    "W_R = 5 is for protons above 2 MeV; α particles have 20.",
    "The dose is multiplied by W_R, not divided."
   ],
   "tags": [
    "equivalent dose - calculation"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "alpha-WR-1",
    null,
    "alpha-WR-5",
    "WR-divided"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/06.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 6
    }
   ]
  },
  {
   "q": "Which radiation weighting factors are correct?",
   "options": [
    "Protons above 2 MeV: 5",
    "Neutrons below 10 keV: 20",
    "Electrons: 1",
    "α particles: 10",
    "Photons: 1"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "W_R: photons and electrons of all energies 1; protons above 2 MeV 5; α particles, fission fragments and heavy nuclei 20; neutrons 5 to 20 by energy: 5 below 10 keV, 10 from 10 to 100 keV, 20 from 100 keV to 2 MeV, 10 up to 20 MeV, 5 above.",
   "notes": [
    "",
    "Neutrons below 10 keV have W_R = 5; 20 is for 100 keV to 2 MeV.",
    "",
    "α particles have W_R = 20.",
    ""
   ],
   "tags": [
    "radiation weighting factors"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "neutron-WR",
    null,
    "alpha-WR-10",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/07.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 7
    }
   ]
  },
  {
   "q": "The effective dose is:",
   "options": [
    "The sum over tissues of H_T × W_T",
    "The energy absorbed per unit mass",
    "The absorbed dose times W_R",
    "The absorbed dose per unit time"
   ],
   "answer": 0,
   "why": "E = Σ H_T × W_T, in sievert: the equivalent doses to all tissues, from internal and external irradiation, each weighted by the tissue's sensitivity.",
   "notes": [
    "",
    "Energy per unit mass is the absorbed dose.",
    "D × W_R is the equivalent dose.",
    "Dose per unit time is the dose rate."
   ],
   "tags": [
    "effective dose - definition"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "E-as-absorbed-dose",
    "E-as-HT",
    "E-as-dose-rate"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/08.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 8
    }
   ]
  },
  {
   "q": "Only the lungs, W_T = 0.12, receive an equivalent dose of 50 mSv. The effective dose is:",
   "options": [
    "50 mSv",
    "60 mSv",
    "6 mSv",
    "0.6 mSv"
   ],
   "answer": 2,
   "why": "E = Σ H_T × W_T = 50 × 0.12 = 6 mSv.",
   "notes": [
    "The lung dose must be weighted by W_T = 0.12.",
    "50 × 0.12 is 6, not 60.",
    "",
    "50 × 0.12 is 6, not 0.6."
   ],
   "tags": [
    "effective dose - calculation"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "E-unweighted",
    "E-calc",
    null,
    "E-calc"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/08.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 8
    }
   ]
  },
  {
   "q": "Which tissues have a tissue weighting factor of 0.12 in the lecture's table?",
   "options": [
    "Red bone marrow",
    "Thyroid",
    "Gonads",
    "Colon",
    "Lung"
   ],
   "answers": [
    0,
    3,
    4
   ],
   "multi": true,
   "why": "W_T: gonads 0.20; red bone marrow, colon, lung, stomach and the remainder 0.12; bladder, liver, oesophagus and thyroid 0.04; skin, bone surface, brain and salivary glands 0.01.",
   "notes": [
    "",
    "The thyroid has W_T = 0.04.",
    "The gonads have the highest factor, 0.20.",
    "",
    ""
   ],
   "tags": [
    "tissue weighting factors"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "thyroid-WT",
    "gonads-WT",
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/09.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 9
    }
   ]
  },
  {
   "q": "Water is the main initial target of ionising radiation in the body because it:",
   "options": [
    "Has the highest atomic number",
    "Is concentrated in the nucleus",
    "Absorbs only low-energy photons",
    "Makes up about 65% of body mass"
   ],
   "answer": 3,
   "why": "Water is about 65% of body mass, so most of the energy is first deposited in water, whose radiolysis yields the free radicals •OH and •H.",
   "notes": [
    "Water's elements, H and O, have low atomic numbers; calcium in bone is higher.",
    "Water fills the whole cell; its abundance, not its location, makes it the main target.",
    "Water interacts with photons of all energies.",
    ""
   ],
   "tags": [
    "water - main target"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "water-high-Z",
    "water-in-nucleus",
    "water-low-energy",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/11.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 11
    }
   ]
  },
  {
   "q": "The hydroxyl radical •OH formed by radiolysis of water is:",
   "options": [
    "A strong oxidising agent",
    "A stable, harmless product",
    "An antioxidant enzyme",
    "A reducing agent"
   ],
   "answer": 0,
   "why": "Radiolysis gives •OH, a strong oxidising agent, and •H, a reducing agent. These radicals are toxic to proteins, lipids and DNA.",
   "notes": [
    "",
    "•OH is highly reactive and toxic.",
    "Antioxidant enzymes such as catalase remove radical products; •OH is the product.",
    "•H is the reducing radical."
   ],
   "tags": [
    "hydroxyl radical"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "OH-harmless",
    "OH-as-enzyme",
    "OH-reductant"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/11.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 11
    }
   ]
  },
  {
   "q": "After high-LET radiation such as α particles, the radicals formed in water:",
   "options": [
    "Are sparse and mostly recombine into water",
    "Are made harmless by the density of ionisations",
    "Are formed close together",
    "Can recombine into H₂O₂, which is toxic"
   ],
   "answers": [
    2,
    3
   ],
   "multi": true,
   "why": "High-LET radiation creates dense ionisations, so H• and OH• are close together; OH• + OH• gives toxic H₂O₂. Low-LET X and γ radiation gives sparse ionisations, where H• + OH• recombining into water is more likely. The slide also lists β⁻ as high LET; electrons are low-LET radiation, with W_R = 1.",
   "notes": [
    "Sparse ionisation and recombination into water describe low-LET X and γ radiation.",
    "Dense radicals form toxic H₂O₂; density does not make them harmless.",
    "",
    ""
   ],
   "tags": [
    "LET - radical density"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "high-LET-sparse",
    "dense-radicals-harmless",
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/13.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 13
    }
   ]
  },
  {
   "q": "Which factors increase the toxicity of free radicals?",
   "options": [
    "Presence of oxygen",
    "Superoxide dismutase activity",
    "Catalase activity",
    "Elevated temperature"
   ],
   "answers": [
    0,
    3
   ],
   "multi": true,
   "why": "Oxygen forms strong oxidants such as O₂•⁻ and ROO•, raising radical toxicity, and heat speeds radical diffusion and reactions. Superoxide dismutase, catalase and peroxidases are defences that keep the redox balance. Superoxide dismutase turns the superoxide radical into H₂O₂ and O₂; the slide writes it as converting H₂O₂ into ROOH.",
   "notes": [
    "",
    "Superoxide dismutase is a defence enzyme that removes superoxide.",
    "Catalase is a defence enzyme that breaks down H₂O₂.",
    ""
   ],
   "tags": [
    "free radicals - oxygen and temperature",
    "antioxidant enzymes"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    "SOD-increases-toxicity",
    "catalase-increases-toxicity",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/14.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 14
    }
   ]
  },
  {
   "q": "Catalase protects the cell by:",
   "options": [
    "Producing hydroxyl radicals from water",
    "Breaking H₂O₂ down into water and oxygen",
    "Rejoining double-strand breaks in DNA",
    "Raising the oxygen level in the tissue"
   ],
   "answer": 1,
   "why": "Catalase decomposes hydrogen peroxide: 2 H₂O₂ → 2 H₂O + O₂, one of the enzyme defences, with superoxide dismutase and peroxidases, that keep the redox balance against oxidative stress.",
   "notes": [
    "Radiolysis of water, not catalase, produces •OH.",
    "",
    "DNA repair is done by repair enzymes, not by an antioxidant enzyme.",
    "More oxygen would raise radical toxicity, not protect."
   ],
   "tags": [
    "antioxidant enzymes - catalase"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "catalase-makes-radicals",
    null,
    "catalase-repairs-DNA",
    "catalase-adds-oxygen"
   ],
   "followUps": {}
  },
  {
   "q": "Indirect effects of ionising radiation:",
   "options": [
    "Result from free radicals formed by radiolysis of water",
    "Can damage proteins and mitochondria",
    "Spare the DNA in the nucleus",
    "Are covalent bond breaks caused by the radiation hitting DNA itself",
    "Include lipid peroxidation of membranes"
   ],
   "answers": [
    0,
    1,
    4
   ],
   "multi": true,
   "why": "Indirect effects come from radicals of water radiolysis: protein and mitochondrial lesions in the cytoplasm, lipid peroxidation of membranes with permeability disorders and inflammation, and above all damage to nuclear DNA. Bond breakage by the radiation itself is the direct effect.",
   "notes": [
    "",
    "",
    "Nuclear DNA is the most important target of indirect effects too.",
    "Bond breakage by the radiation itself is the direct effect.",
    ""
   ],
   "tags": [
    "direct vs indirect effects"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    null,
    "indirect-spares-DNA",
    "direct-as-indirect",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/17.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 17
    }
   ]
  },
  {
   "q": "Which DNA lesion is most often lethal to the cell?",
   "options": [
    "Single-strand break",
    "Base modification",
    "Deoxyribose damage",
    "Double-strand break"
   ],
   "answer": 3,
   "why": "Double-strand breaks, especially when the breaks face each other, are irreparable and lead to cell death; they also cause chromosomal aberrations. Single-strand breaks are usually repaired; base damage causes mutations; sugar damage weakens the backbone.",
   "notes": [
    "Single-strand breaks are usually repaired unless lesions accumulate.",
    "Base damage mainly causes mutations.",
    "Sugar damage destabilises the backbone but is not the main lethal lesion.",
    ""
   ],
   "tags": [
    "DNA lesions - double-strand break"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "SSB-lethal",
    "base-lethal",
    "sugar-lethal",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/20.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 20
    }
   ]
  },
  {
   "q": "About DNA lesions after irradiation:",
   "options": [
    "Single-strand breaks are usually repairable",
    "Cross-links interfere with replication and transcription",
    "Opposite double-strand breaks are easily repaired",
    "Base damage can cause mutations"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "Single-strand breaks are usually repaired; base destruction or modification leads to mutations; DNA-DNA and DNA-protein cross-links distort the molecule and block replication and transcription. Opposite double-strand breaks are irreparable and kill the cell.",
   "notes": [
    "",
    "",
    "Opposite double-strand breaks are irreparable and lead to cell death.",
    ""
   ],
   "tags": [
    "DNA lesions - types"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    null,
    "DSB-repairable",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/20.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 20
    }
   ]
  },
  {
   "q": "Chromosomal aberrations become detectable from a dose of about:",
   "options": [
    "10 Gy",
    "100 Gy",
    "0.1 Gy",
    "0.001 Gy"
   ],
   "answer": 2,
   "why": "Chromosomal aberrations, the result of double-strand breaks, are detectable from 0.1 Gy; between 0.5 and 2 Gy there can be more than one aberration per cell on average.",
   "notes": [
    "Aberrations are already detectable a hundred times lower.",
    "100 Gy is in the range of immediate cell death.",
    "",
    "1 mGy is below the 0.1 Gy detection level."
   ],
   "tags": [
    "chromosomal aberrations - dose"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "aberrations-threshold",
    "aberrations-threshold",
    null,
    "aberrations-threshold"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/22.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 22
    }
   ]
  },
  {
   "q": "Irradiated cells look normal and keep their functions, but the cell line dies out after one or a few divisions. This is:",
   "options": [
    "Mitotic death",
    "Necrosis",
    "Indirect cell death",
    "Apoptosis"
   ],
   "answer": 0,
   "why": "In delayed, mitotic death the cells keep their appearance and function but lose the ability to proliferate; they die at the first division or after a few, and the cell line dies out.",
   "notes": [
    "",
    "Necrosis is immediate death at very high doses, 10² to 10³ Gy.",
    "Indirect death hits differentiated cells through damage to the surrounding interstitial cells.",
    "Apoptosis is programmed fragmentation into small vesicles, not tied to division."
   ],
   "tags": [
    "cell death - mitotic"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    "mitotic-as-necrosis",
    "mitotic-as-indirect",
    "mitotic-as-apoptosis"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/27.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 27
    }
   ]
  },
  {
   "q": "Apoptosis after irradiation:",
   "options": [
    "Fragments the cell into small non-toxic vesicles",
    "Damages the tissue around the dying cell",
    "Removes cells with damaged genetic material",
    "Is genetically programmed cell death"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "Apoptosis is programmed, defensive cell death: the cell breaks into small vesicles harmless to its surroundings, so the organism does not keep cells with altered genetic material.",
   "notes": [
    "",
    "The vesicles are harmless to the surrounding tissue.",
    "",
    ""
   ],
   "tags": [
    "cell death - apoptosis"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "apoptosis-harms-tissue",
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/26.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 26
    }
   ]
  },
  {
   "q": "Immediate cell death by necrosis needs doses of about:",
   "options": [
    "4 to 4.5 Gy",
    "10² to 10³ Gy",
    "0.1 to 1 Gy",
    "1 to 10 mGy"
   ],
   "answer": 1,
   "why": "Immediate death by necrosis is rare and needs 10² to 10³ Gy, which stop vital cell functions. Very radiosensitive cells such as lymphocytes and oocytes can die at about 1 Gy.",
   "notes": [
    "4 to 4.5 Gy is the whole-body LD50, not the dose for immediate cytolysis.",
    "",
    "0.1 Gy is where chromosomal aberrations become detectable.",
    "Milligray doses are far too low to kill cells outright."
   ],
   "tags": [
    "cell death - immediate"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "necrosis-as-LD50",
    null,
    "necrosis-low-dose",
    "necrosis-low-dose"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/25.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 25
    }
   ]
  },
  {
   "q": "Which tissues are highly radiosensitive?",
   "options": [
    "Bone marrow",
    "Basal epidermal cells",
    "Spermatogonia",
    "Neurons",
    "Liver"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "Rapidly renewing tissues, bone marrow, spermatogonia, mucosae and basal epidermal cells, proliferate fast and die early: high radiosensitivity. Slowly renewing tissues, liver, kidney and neurons, proliferate little and repair well: low radiosensitivity with late effects.",
   "notes": [
    "",
    "",
    "",
    "Neurons renew slowly and are of low radiosensitivity.",
    "The liver renews slowly, repairs well and shows late effects."
   ],
   "tags": [
    "radiosensitivity - tissues"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    null,
    null,
    "neurons-radiosensitive",
    "liver-radiosensitive"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/31.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 31
    }
   ]
  },
  {
   "q": "About radiosensitivity and the cell cycle:",
   "options": [
    "It is the same in every phase",
    "It is highest in S phase",
    "It is lowest in S phase",
    "It is highest in M phase"
   ],
   "answers": [
    2,
    3
   ],
   "multi": true,
   "why": "Radiosensitivity varies through the cycle: it is highest during mitosis, M phase, and lowest during S phase.",
   "notes": [
    "Sensitivity changes through the cycle, from highest in M to lowest in S.",
    "S phase is the least sensitive phase.",
    "",
    ""
   ],
   "tags": [
    "radiosensitivity - cell cycle"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "cycle-irrelevant",
    "S-phase-most-sensitive",
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/32.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 32
    }
   ]
  },
  {
   "q": "Deterministic effects:",
   "options": [
    "Are often reversible if the damage is limited",
    "Are linked to cell death and tissue injury",
    "Have a severity unrelated to the dose",
    "Occur once a threshold dose is exceeded",
    "Appear only after a long latency"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "Deterministic effects occur inevitably above a threshold dose, result from cell death and tissue injury, have specific clinical features, appear early or in the medium term, and are often reversible if damage is limited. Severity unrelated to dose and long latency describe stochastic effects.",
   "notes": [
    "",
    "",
    "Severity unrelated to dose is a feature of stochastic effects.",
    "",
    "Long latency is a feature of stochastic effects; deterministic ones appear early or in the medium term."
   ],
   "tags": [
    "deterministic effects"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    null,
    "deterministic-severity",
    null,
    "deterministic-latency"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/36.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 36
    }
   ]
  },
  {
   "q": "Stochastic effects:",
   "options": [
    "Are generally irreversible",
    "Appear after a long latency",
    "Have a severity that rises with dose",
    "Have specific clinical features",
    "Have no identified threshold"
   ],
   "answers": [
    0,
    1,
    4
   ],
   "multi": true,
   "why": "Stochastic effects, radiation-induced cancers and hereditary effects, have no identified threshold, need not occur after exposure, are generally irreversible and appear after a long latency. Their severity is unrelated to the dose and they have no specific clinical features.",
   "notes": [
    "",
    "",
    "Their severity is unrelated to the dose; only their probability rises with it.",
    "A radiation-induced cancer looks like any other cancer: no specific features.",
    ""
   ],
   "tags": [
    "stochastic effects"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    null,
    "stochastic-severity",
    "stochastic-specific",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/39.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 39
    }
   ]
  },
  {
   "q": "A random mutation in a germ cell leads to:",
   "options": [
    "Radiation-induced cancer in the person",
    "A deterministic effect above a threshold",
    "Mitotic death of the bone marrow",
    "Genetic effects in the offspring"
   ],
   "answer": 3,
   "why": "A mutated gene in a germ cell, with one set of chromosomes, is passed on: genetic effects in descendants. The same mutation in a somatic cell, with two sets, gives somatic effects: radiation-induced cancer in the person.",
   "notes": [
    "Cancer in the exposed person comes from a mutation in a somatic cell.",
    "Mutations cause stochastic effects, which have no threshold.",
    "Marrow cell death is a deterministic, not a hereditary, effect.",
    ""
   ],
   "tags": [
    "stochastic effects - genetic vs somatic"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "germ-as-somatic",
    "mutation-deterministic",
    "germ-as-marrow",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/40.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 40
    }
   ]
  },
  {
   "q": "The LD50 for acute whole-body irradiation is about:",
   "options": [
    "4 to 4.5 Gy",
    "1 to 2 Gy",
    "0.3 to 1 Gy",
    "Over 10 Gy"
   ],
   "answer": 0,
   "why": "In the 4-6 Gy band, the severe haematopoietic form, with haemorrhage and marrow aplasia, the LD50 is 4 to 4.5 Gy.",
   "notes": [
    "",
    "1 to 2 Gy gives a general reaction with spontaneous recovery.",
    "0.3 to 1 Gy gives only a transient fall in lymphocytes.",
    "Above 10 Gy the cerebral form is lethal in 14 to 36 h, well beyond the LD50."
   ],
   "tags": [
    "acute irradiation - LD50"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "LD50-too-low",
    "LD50-too-low",
    "LD50-too-high"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/37.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 37
    }
   ]
  },
  {
   "q": "After a whole-body exposure, a worker has malaise, asthenia and vomiting within 4 h, and recovers spontaneously under hospital observation. The likely dose is:",
   "options": [
    "Below 0.3 Gy",
    "6 to 7 Gy",
    "1 to 2 Gy",
    "Above 10 Gy"
   ],
   "answer": 2,
   "why": "At 1-2 Gy the general reaction gives malaise, asthenia, nausea and vomiting within 3-6 h; hospitalisation is needed but healing is spontaneous.",
   "notes": [
    "Below 0.3 Gy there are no clinical signs.",
    "6 to 7 Gy gives the gastrointestinal form, fatal without a transplant.",
    "",
    "Above 10 Gy the cerebral form leads to coma and death within 14 to 36 h."
   ],
   "tags": [
    "acute irradiation - general reaction"
   ],
   "level": "vignette",
   "sec": "s3",
   "miss": [
    "dose-too-low",
    "dose-too-high",
    null,
    "dose-too-high"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/37.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 37
    }
   ]
  },
  {
   "q": "Three weeks after a whole-body exposure, a patient's white cells, red cells and platelets are falling. With specialised care, counts return to normal in 4 to 6 months. The dose was about:",
   "options": [
    "0.3 to 1 Gy",
    "2 to 4 Gy",
    "Above 10 Gy",
    "8 to 10 Gy"
   ],
   "answer": 1,
   "why": "2 to 4 Gy gives the moderate haematopoietic form: all blood lines fall over about 3 weeks, treatment is in a specialised centre and counts recover in 4 to 6 months.",
   "notes": [
    "0.3 to 1 Gy gives only a transient fall in lymphocytes, with no treatment needed.",
    "",
    "Above 10 Gy the cerebral form is untreatable and fatal within 14 to 36 h.",
    "8 to 10 Gy gives the pulmonary form with intestinal and marrow lesions."
   ],
   "tags": [
    "acute irradiation - haematopoietic form"
   ],
   "level": "vignette",
   "sec": "s3",
   "miss": [
    "dose-too-low",
    null,
    "dose-too-high",
    "dose-too-high"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/37.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 37
    }
   ]
  },
  {
   "q": "Which pairings of acute whole-body dose and outcome are correct?",
   "options": [
    "Above 10 Gy: recovery with marrow support",
    "0.3 to 1 Gy: transient fall in lymphocytes",
    "1 to 2 Gy: certain death without a transplant",
    "6 to 7 Gy: gastrointestinal form",
    "Below 0.3 Gy: no clinical sign"
   ],
   "answers": [
    1,
    3,
    4
   ],
   "multi": true,
   "why": "Below 0.3 Gy nothing is seen; 0.3-1 Gy brings a reversible fall in lymphocytes; 6-7 Gy the gastrointestinal form with diarrhoea, vomiting, haemorrhage and dehydration, fatal without a transplant; above 10 Gy the cerebral form, with coma and death in 14-36 h whatever the treatment.",
   "notes": [
    "Above 10 Gy no treatment works; death follows in 14 to 36 h.",
    "",
    "1 to 2 Gy heals spontaneously; certain death without a transplant is the 6 to 7 Gy form.",
    "",
    ""
   ],
   "tags": [
    "acute irradiation - dose bands"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "cerebral-treatable",
    null,
    "general-reaction-lethal",
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/37.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 37
    }
   ]
  },
  {
   "q": "Which stage of radiation action does the highlighted step show?",
   "target": "t1",
   "options": [
    "Molecular lesions",
    "Cellular stage",
    "Physical stage",
    "Chemical stage"
   ],
   "answer": 2,
   "why": "The arrow points to: Physical stage. Energy deposited in femtoseconds by ionisation and excitation.",
   "notes": [
    "Molecular lesions come seconds to minutes later.",
    "The cellular stage takes days to weeks.",
    "",
    "The chemical stage, radical formation, follows at about 10⁻⁵ s."
   ],
   "tags": [
    "physical stage - box"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "physical-as-molecular",
    "physical-as-cellular",
    null,
    "physical-as-chemical"
   ],
   "followUps": {}
  },
  {
   "q": "The marked step on the timeline is:",
   "target": "t2",
   "options": [
    "Late effects",
    "Chemical stage",
    "Cellular stage",
    "Physical stage"
   ],
   "answer": 1,
   "why": "The arrow points to: Chemical stage. Radiolysis of water (65% of the body) forms •OH (oxidant) and •H radicals; oxygen amplifies damage.",
   "notes": [
    "Late effects such as cancer appear after years.",
    "",
    "The cellular stage takes days to weeks.",
    "The physical stage of ionisation lasts about 10⁻¹⁵ s."
   ],
   "tags": [
    "chemical stage - box"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "chemical-as-late",
    null,
    "chemical-as-cellular",
    "chemical-as-physical"
   ],
   "followUps": {}
  },
  {
   "q": "Name the step highlighted on the timeline.",
   "target": "t3",
   "options": [
    "Late effects",
    "Molecular lesions",
    "Cellular stage",
    "Chemical stage"
   ],
   "answer": 1,
   "why": "The arrow points to: Molecular lesions. Direct bond breakage or indirect radical attack on DNA, proteins, membranes.",
   "notes": [
    "Late effects appear after years.",
    "",
    "The cellular stage, cell death, comes days to weeks later.",
    "The chemical stage is the production of radicals, before the lesions."
   ],
   "tags": [
    "molecular lesions - box"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "molecular-as-late",
    null,
    "molecular-as-cellular",
    "molecular-as-chemical"
   ],
   "followUps": {}
  },
  {
   "q": "Which stage is indicated on the timeline?",
   "target": "t4",
   "options": [
    "Cellular stage",
    "Late effects",
    "Molecular lesions",
    "Chemical stage"
   ],
   "answer": 0,
   "why": "The arrow points to: Cellular stage. Immediate death (very high doses), apoptosis, mitotic death, or survival with mutations.",
   "notes": [
    "",
    "Late effects such as cancer appear after years.",
    "Molecular lesions come seconds to minutes after irradiation.",
    "The chemical stage, radical formation, takes about 10⁻⁵ s."
   ],
   "tags": [
    "cellular stage - box"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "cellular-as-late",
    "cellular-as-molecular",
    "cellular-as-chemical"
   ],
   "followUps": {}
  },
  {
   "q": "What does the highlighted step on the timeline represent?",
   "target": "t5",
   "options": [
    "Late effects",
    "Hereditary effects",
    "Molecular lesions",
    "Cellular stage"
   ],
   "answer": 0,
   "why": "The arrow points to: Late effects. Cancerisation years later: probability rises with dose, no threshold.",
   "notes": [
    "",
    "Hereditary effects appear in descendants, not in the exposed person.",
    "Molecular lesions come seconds to minutes after irradiation.",
    "The cellular stage takes days to weeks."
   ],
   "tags": [
    "late effects - box"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "late-as-hereditary",
    "late-as-molecular",
    "late-as-cellular"
   ],
   "followUps": {}
  },
  {
   "q": "The last step marked on the timeline is:",
   "target": "t6",
   "options": [
    "Cellular stage",
    "Physical stage",
    "Hereditary effects",
    "Molecular lesions"
   ],
   "answer": 2,
   "why": "The arrow points to: Hereditary effects. Mutations transmitted to offspring if germ cells are hit.",
   "notes": [
    "The cellular stage takes days to weeks in the exposed person.",
    "The physical stage of ionisation lasts about 10⁻¹⁵ s.",
    "",
    "Molecular lesions come seconds to minutes after irradiation."
   ],
   "tags": [
    "hereditary effects - box"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "hereditary-as-cellular",
    "hereditary-as-physical",
    null,
    "hereditary-as-molecular"
   ],
   "followUps": {}
  },
  {
   "q": "After two laboratory incidents, worker A has absorbed 1 mGy to the lungs from an inhaled alpha emitter. Worker B has absorbed 20 mGy to the thyroid from gamma rays. Alpha WR 20, gamma WR 1, lung WT 0.12, thyroid WT 0.04. How do their effective doses compare?",
   "options": [
    "Worker B's is three times higher, since the thyroid concentrates radionuclides",
    "Worker B's is twenty times higher, since more energy was absorbed per kilogram",
    "Worker A's is twenty times higher, since alpha particles weigh twenty times more",
    "They are equal, since each organ has received an equivalent dose of 20 mSv",
    "Worker A's is three times higher, since the lung's tissue factor is three times larger"
   ],
   "answer": 4,
   "why": "Equivalent dose is absorbed dose times WR: 1 x 20 = 20 mSv for A and 20 x 1 = 20 mSv for B. Effective dose then multiplies by the tissue factor: 20 x 0.12 = 2.4 mSv for A and 20 x 0.04 = 0.8 mSv for B. So A's is three times higher although far less energy was deposited.",
   "notes": [
    "Concentration changes the dose an organ absorbs, which is already given; the thyroid's weighting factor is only 0.04.",
    "Absorbed dose ignores the kind of radiation and the organ hit; both must be weighted before comparing risk.",
    "The factor 20 for alpha is already offset by the twentyfold lower absorbed dose; only the tissue factor is left.",
    "The equivalent doses are indeed equal, but the lung counts three times more than the thyroid in the effective dose.",
    ""
   ],
   "miss": [
    "organ-uptake-as-weight",
    "absorbed-dose-as-risk",
    "radiation-weight-only",
    "stops-at-equivalent-dose",
    null
   ],
   "tags": [
    "clinical-case",
    "Effective dose - tissue and radiation weighting"
   ],
   "level": "application",
   "sec": "s1",
   "followUps": {
    "3": [
     {
      "q": "Which step turns an equivalent dose into an effective dose?",
      "options": [
       "Weighting each tissue's equivalent dose by its tissue factor and adding",
       "Multiplying the equivalent dose by the time of exposure",
       "Multiplying by the radiation weighting factor of the particle",
       "Dividing each tissue's equivalent dose by the mass of the organ that was irradiated"
      ],
      "answer": 0,
      "why": "Effective dose is the sum over tissues of equivalent dose times tissue weighting factor, which reflects how sensitive each organ is.",
      "notes": [
       "",
       "Time enters the dose rate, not the effective dose.",
       "That step comes earlier: it turns absorbed dose into equivalent dose.",
       "Mass is already in the absorbed dose, in joules per kilogram."
      ],
      "tags": [
       "Effective dose - definition"
      ],
      "level": "recall"
     }
    ]
   }
  },
  {
   "q": "A man receives about 5 Gy to the whole body in an industrial accident. Over the next weeks his blood counts collapse and he bleeds, yet he has no neurological signs. Which statements explain his situation?",
   "options": [
    "His neurons absorbed much less energy per kilogram than his marrow",
    "His dose is above the LD50, so his survival is at risk",
    "A gastrointestinal form with severe diarrhoea should dominate the picture",
    "His marrow cells divide often, so they are lost early",
    "Neurons rarely divide, so they resist this dose far better"
   ],
   "answers": [
    1,
    3,
    4
   ],
   "multi": true,
   "why": "Radiosensitivity is highest in actively dividing, poorly differentiated cells, so marrow precursors die while neurons are spared. Mature blood cells are not replaced, so counts fall over weeks. At 4 to 6 Gy this is the severe haematopoietic form, and the LD50 is 4 to 4.5 Gy.",
   "notes": [
    "The irradiation is whole-body: the difference lies in how the tissues respond, not in the dose they received.",
    "",
    "That is the 6 to 7 Gy form; at 4 to 6 Gy the picture is marrow aplasia and haemorrhage.",
    "",
    ""
   ],
   "miss": [
    "uneven-dose-assumed",
    null,
    "dose-band-shifted",
    null,
    null
   ],
   "tags": [
    "clinical-case",
    "Acute irradiation - radiosensitivity"
   ],
   "level": "application",
   "sec": "s3",
   "followUps": {
    "0": [
     {
      "q": "Which property of a tissue best predicts early damage after irradiation?",
      "options": [
       "A position deep inside the body",
       "A fast rate of cell renewal",
       "A large mass of tissue",
       "A high content of fully differentiated cells"
      ],
      "answer": 1,
      "why": "Highly renewing tissues such as marrow, mucosae and basal epidermis show early cell death; slowly renewing ones show late effects.",
      "notes": [
       "Depth may change the dose reaching a tissue, but not how sensitive it is.",
       "",
       "Dose is energy per unit mass, so size does not set sensitivity.",
       "Differentiated cells are the more resistant ones."
      ],
      "tags": [
       "Radiosensitivity - renewal"
      ],
      "level": "understanding"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/31.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 31
    }
   ]
  },
  {
   "q": "A large tumour is treated with X-rays. Its well-vascularised rim shrinks, but cells in the poorly oxygenated centre survive the same absorbed dose. What best explains this?",
   "options": [
    "Without oxygen, the central cells absorb less energy from the X-ray beam",
    "Without oxygen, central cells are blocked in M phase, the most resistant part of the cycle",
    "Without oxygen, water cannot be split into free radicals by the X-rays",
    "Without oxygen, fewer strong oxidants such as superoxide and peroxyl radicals form"
   ],
   "answer": 3,
   "why": "X-rays act on cells largely through radicals produced from water, which then damage DNA. Oxygen turns these radicals into further strong oxidants, O2 radical and ROO radical, and so raises radiosensitivity. A poorly oxygenated centre therefore suffers less damage for the same dose.",
   "notes": [
    "The absorbed dose is stated to be the same; oxygen changes what the radicals do afterwards.",
    "M phase is the most sensitive phase, not the most resistant.",
    "Radiolysis splits water itself and needs no oxygen to start.",
    ""
   ],
   "miss": [
    "oxygen-changes-absorbed-dose",
    "m-phase-resistant",
    "radiolysis-needs-o2",
    null
   ],
   "tags": [
    "clinical-case",
    "Oxygen effect - hypoxic tumour"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "1": [
     {
      "q": "In which phase of the cell cycle is a cell most sensitive to radiation?",
      "options": [
       "S phase",
       "G0, outside the cycle",
       "M phase",
       "All phases equally"
      ],
      "answer": 2,
      "why": "Sensitivity is highest in M phase and lowest in S phase.",
      "notes": [
       "S phase is the least sensitive phase.",
       "Non-dividing cells are among the more resistant.",
       "",
       "Sensitivity varies clearly across the cycle."
      ],
      "tags": [
       "Radiosensitivity - cell cycle"
      ],
      "level": "recall"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/14.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 14
    }
   ]
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>The three dose quantities</strong>: <strong>absorbed dose D</strong> in <strong>gray (J/kg)</strong> — energy per unit mass · <strong>equivalent dose H = D × W_R</strong> in <strong>sievert</strong> — weighted by <strong>the kind of radiation</strong> · <strong>effective dose E = Σ H × W_T</strong> — weighted by <strong>which tissue</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The weighting factors worth memorising</strong>: <strong>W_R</strong> — photons and electrons <strong>1</strong>, protons 5, <strong>α and heavy nuclei 20</strong>, neutrons 5 to 20 by energy. <strong>W_T</strong> — <strong>gonads 0.20</strong>; <strong>red marrow, colon, lung, stomach 0.12</strong> each; bladder, liver, oesophagus, thyroid 0.04; skin, bone surface, brain 0.01."
  },
  {
   "t": "note",
   "html": "<strong>The timescale of injury</strong>: ionisation at <strong>10⁻¹⁵ s</strong> → free radicals at <strong>10⁻⁵ s</strong> → molecular lesions in seconds to minutes → <strong>cell death in days to weeks</strong> → <strong>cancer and heritable mutations in years</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Why water is the main target</strong>: it is about <strong>65% of body mass</strong>, and its radiolysis gives <strong>•OH, a strong oxidant</strong>, and •H, a reductant. <strong>High-LET</strong> radiation packs the ionisations close, so <strong>OH• + OH• gives toxic H₂O₂</strong>; <strong>low-LET</strong> radiation spreads them, and more simply recombine to water."
  },
  {
   "t": "note",
   "html": "<strong>Oxygen raises radiosensitivity</strong> by forming strong oxidants (O₂•⁻, ROO•). The defences: <strong>superoxide dismutase</strong> turns <strong>O₂•⁻</strong> into H₂O₂ and O₂, then <strong>catalase and peroxidases</strong> break the H₂O₂ down to water."
  },
  {
   "t": "note",
   "html": "<strong>The DNA lesions, by repairability</strong>: <strong>double-strand break</strong> — <strong>irreparable when the two breaks are opposite</strong>, so cell death · <strong>single-strand break</strong> — usually repaired · base and sugar damage — mutations · <strong>cross-links</strong> — blocked replication. <strong>Chromosomal aberrations are detectable from 0.1 Gy</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Radiosensitivity by tissue and by cycle phase</strong>: <strong>actively dividing and less differentiated cells are the most sensitive</strong> — marrow, spermatogonia, mucosae, basal epidermis; liver, kidney and neurons repair well and show <strong>late</strong> effects. Across the cycle, sensitivity is <strong>highest in M and lowest in S</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Deterministic against stochastic</strong>: <strong>deterministic</strong> — <strong>a threshold</strong>, <strong>severity</strong> rising with dose, early and often reversible · <strong>stochastic</strong> — <strong>no threshold</strong>, <strong>probability</strong> rising with dose, long latency, irreversible. <strong>Somatic</strong> mutations give cancer in the person; <strong>germ-cell</strong> ones give genetic effects in the offspring."
  },
  {
   "t": "clinic",
   "html": "<strong>Acute whole-body irradiation, by band</strong>: <strong>under 0.3 Gy</strong> nothing · <strong>1–2</strong> malaise and vomiting at 3 to 6 h · <strong>2–4</strong> the three blood lines fall over 3 weeks · <strong>4–6</strong> marrow aplasia, <strong>LD50 at 4 to 4.5 Gy</strong> · <strong>6–7</strong> gastrointestinal, death without transplant · <strong>above 10</strong> cerebral, <strong>death in 14 to 36 hours</strong>."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Factors governing biological effects?",
   "back": "Radiation (type, energy, trajectory), organism (cells, tissues, species), irradiation conditions (dose, dose rate)."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Absorbed, equivalent and effective dose?",
   "back": "Absorbed D (Gy = J/kg). Equivalent H_T = D × W_R (Sv). Effective E = Σ H_T × W_T (Sv)."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Radiation weighting factors?",
   "back": "Photons and electrons 1; protons 5; neutrons 5-20 by energy; α 20."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Timeline of radiation action?",
   "back": "10⁻¹⁵ s ionisation, 10⁻⁵ s free radicals, seconds-minutes molecular lesions, days-weeks cell death, years cancer, descendants mutations."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Water radiolysis and oxygen effect?",
   "back": "Radiation splits water into •OH (oxidant) and •H; oxygen forms more toxic radicals, increasing radiosensitivity."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "DNA lesions from radiation?",
   "back": "Double-strand breaks (most lethal), single-strand breaks (repairable), base and sugar damage, cross-links."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Types of radiation-induced cell death?",
   "back": "Immediate necrosis (very high doses), apoptosis (lymphocytes, oocytes), mitotic death, indirect death."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Determinants of radiosensitivity?",
   "back": "Radiation type, oxygen, temperature, repair capacity, proliferation rate (marrow, gonads, mucosa high), cell cycle (M high, S low)."
  },
  {
   "id": "x8",
   "type": "text",
   "front": "Deterministic vs stochastic effects?",
   "back": "Deterministic: threshold, severity rises with dose (cell death). Stochastic: probability rises with dose, no threshold (cancer, hereditary)."
  },
  {
   "id": "x9",
   "type": "text",
   "front": "Acute whole-body irradiation by dose?",
   "back": "0.3-1 Gy lymphopenia; 1-2 Gy nausea; 2-4 Gy marrow syndrome; 4-6 Gy aplasia, LD50 ≈ 4-4.5 Gy; > 6 Gy gastrointestinal."
  },
  {
   "id": "img-t1",
   "type": "image",
   "target": "t1",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Physical stage. Energy deposited in femtoseconds by ionisation and excitation."
  },
  {
   "id": "img-t2",
   "type": "image",
   "target": "t2",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Chemical stage. Radiolysis of water (65% of the body) forms •OH (oxidant) and •H radicals; oxygen amplifies damage."
  },
  {
   "id": "img-t3",
   "type": "image",
   "target": "t3",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Molecular lesions. Direct bond breakage or indirect radical attack on DNA, proteins, membranes."
  },
  {
   "id": "img-t4",
   "type": "image",
   "target": "t4",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Cellular stage. Immediate death (very high doses), apoptosis, mitotic death, or survival with mutations."
  },
  {
   "id": "img-t5",
   "type": "image",
   "target": "t5",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Late effects. Cancerisation years later: probability rises with dose, no threshold."
  },
  {
   "id": "img-t6",
   "type": "image",
   "target": "t6",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Hereditary effects. Mutations transmitted to offspring if germ cells are hit."
  }
 ],
 "deeper": [
  {
   "title": "Why oxygen makes tumours easier to kill",
   "html": "<p>Radiation breaks DNA directly and through radicals; oxygen reacts with the damaged sites and fixes the damage so it cannot be repaired. Well-oxygenated cells are therefore two to three times more radiosensitive than hypoxic ones. The poorly oxygenated core of large tumours resists radiotherapy, which is why treatment is split into fractions that let the tumour reoxygenate between sessions.</p><p class='src'>Source: the lecture's free radical and oxygen slides.</p>"
  },
  {
   "title": "Why the bone marrow fails first",
   "html": "<p>Tissues that constantly renew their cells depend on active divisions, and dividing cells are the most radiosensitive. After a few gray the marrow stem cells die; circulating blood cells then run out over the following weeks, giving infections and bleeding. Slowly renewing organs such as liver and brain show damage only much later.</p><p class='src'>Source: the lecture's radiosensitivity and acute irradiation slides.</p>"
  }
 ],
 "resources": [
  {
   "title": "Ionizing radiation, health effects (WHO)",
   "url": "https://www.who.int/news-room/fact-sheets/detail/ionizing-radiation-and-health-effects",
   "kind": "Article",
   "why": "Deterministic and stochastic effects, doses.",
   "note": ""
  },
  {
   "title": "ICRP Publication 103 summary",
   "url": "https://www.icrp.org/publication.asp?id=ICRP%20Publication%20103",
   "kind": "Website",
   "why": "Current weighting factors and dose concepts.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Ionizing radiation, health effects (WHO)",
   "url": "https://www.who.int/news-room/fact-sheets/detail/ionizing-radiation-and-health-effects"
  },
  {
   "name": "ICRP Publication 103 summary",
   "url": "https://www.icrp.org/publication.asp?id=ICRP%20Publication%20103"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 1,
  "target": 38,
  "styleNote": "June 2023 exam style: a short stem ending in a colon ('Radiolysis of water produces free radicals which:'), five options, choose all with two to four right; wrong options put a dose in the wrong unit (equivalent dose in Gy, activity in Sv), call radicals harmless, or count healthy-cell killing as a benefit. Expect W_R, W_T and dose-band questions and short dose calculations."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["biophys1-radioprotection"] = {
 "id": "biophys1-radioprotection",
 "subject": "biophys1",
 "group": "Biophysics",
 "title": "Radiation protection and safety in the medical sector",
 "sourceFile": "Radiation protection (Biophysics, Pr. Hasnae Guerrouj)",
 "sourceUrl": "https://drive.google.com/file/d/1OlcbQ0k_v7NKk-Csmv2qcgpdRIojdX37/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Definition, history and organisation",
   "html": "<p><strong>Radiation protection</strong> is the set of technical, legal and administrative measures that protect people and the environment from the harmful effects of ionising radiation while allowing its controlled, justified use: a balance of <strong>risk and expected benefit</strong>. History: <strong>1902</strong> first radiation-induced cancers in physicians and physicists; <strong>1921</strong> committee for protection against X-rays; <strong>1928</strong> creation of the <strong>ICRP</strong>. Organisation: international <strong>ICRP</strong>, <strong>UNSCEAR</strong>, <strong>IAEA</strong>; European <strong>Euratom</strong>; in Morocco the <strong>CNRP</strong> (National Center for Radiation Protection) and <strong>AMSSNuR</strong> (Moroccan Agency for Nuclear and Radiological Safety and Security).</p>"
  },
  {
   "id": "s1",
   "title": "Sources of exposure",
   "html": "<p><strong>Natural</strong> (largest source): cosmic rays (<strong>0.2 mSv/year at sea level</strong>, 0.4 at 1,500 m, more when flying), soil radionuclides (U-238, Th-232: 0.3-0.5 mSv/year), and body radionuclides, mainly <strong>potassium-40</strong> (~0.25 mSv/year). <strong>Artificial</strong> (industry, nuclear test fallout): ~0.1 mSv/year. <strong>Medical</strong>: ~<strong>1 mSv/year</strong> on average, where the patient benefits directly (X-rays, CT, radiotherapy); effective dose is the key risk quantity. <strong>Occupational</strong>: health workers, industrial radiographers, aircrew and astronauts.</p>"
  },
  {
   "id": "s2",
   "title": "Modes of exposure",
   "html": "<p><strong>External exposure</strong>: the source is outside the body, no intake; reduced by the three rules <strong>time, distance, shielding</strong> (lead syringe shields, shielded hoods and screens, gamma cameras run from a separate room, lead aprons for accompanying parents). <strong>External contamination</strong>: radioactive material deposited on surfaces, in the air, or on skin and hair (can lead to intake if not removed). <strong>Internal contamination</strong>: intake by <strong>inhalation, ingestion or wounds</strong>; behaviour depends on chemical form: <strong>I-131 concentrates in the thyroid</strong>, <strong>Sr-90 in bone</strong>, others are excreted; risks include local organ irradiation and long-term cancer. Health risks: local irradiation of critical organs, long-term cancer risk, systemic effects if large amounts are absorbed. Prevention: protective equipment, controlled ventilation, monitoring (whole-body counters, bioassays), decontamination and, if needed, decorporation therapy. External contamination has three types: work environment (equipment, surfaces, floors), atmospheric (airborne aerosols or gases) and corporeal (skin, hair).</p>"
  },
  {
   "id": "s3",
   "title": "Principles, limits and monitoring",
   "html": "<p>Three principles: <strong>justification</strong> (net benefit; avoid useless exposure; a useful exam's result, positive or negative, changes patient management; physicians carry primary responsibility, the radiologist or nuclear physician performing the act decides, even against the referrer), <strong>optimisation</strong> (<strong>ALARA</strong>, as low as reasonably achievable, with technical, social and economic factors; measures: control contamination, reduce time, increase distance, shielding) and <strong>limitation</strong> (individual doses below the limits).</p>\n<table><tr><th>Category</th><th>Whole body</th><th>Skin, extremities</th><th>Lens</th></tr>\n<tr><td>A workers (may receive more than 3/10 of the limits)</td><td>20 mSv/year</td><td>500 mSv/year</td><td>150 mSv/year</td></tr>\n<tr><td>B workers (less than 3/10)</td><td>6 mSv/year</td><td>150 mSv/year</td><td>45 mSv/year</td></tr>\n<tr><td>Public</td><td>1 mSv/year</td><td></td><td></td></tr></table>\n<p>Pregnant worker: abdomen below 1 mSv. <strong>Zoning</strong>: <strong>controlled area</strong> (a worker may receive more than 3/10 of a limit) and <strong>supervised area</strong> (exposure could exceed 1/10), clearly marked, with restricted access and monitoring.</p>\n<p><strong>Controls</strong> by the employer: sources and facilities (storage containers, shielding, ventilation, interlocks, signage, contamination detectors, workstation levels); environment (fixed detectors with alarms, portable survey detectors, contamination checks in hot labs and injection rooms, air monitoring for technetium or iodine aerosols); exposed workers.</p>\n<p><strong>Individual monitoring</strong>: <strong>passive regulatory dosimeter</strong> (TLD or OSL luminescence; evaluates doses, detects overexposure, archives records), <strong>ring dosimeter</strong> for syringe handling, <strong>active electronic dosimeter</strong> (real-time dose and dose rate, audible or visual alarm; complements the passive one). <strong>Internal exposure</strong>: whole-body counting, radiotoxicological analysis of urine and faeces (alpha and beta emitters), thyroid monitoring after I-131, measures in air, water and food. <strong>Medical surveillance</strong> mainly for category A workers; blood count every 6 months.</p>"
  }
 ],
 "exam": [
  "RP: protect people and environment while allowing justified use.",
  "ICRP 1928; UNSCEAR; IAEA; Morocco: CNRP, AMSSNuR.",
  "Natural exposure largest: cosmic 0.2 mSv/yr (sea level), soil 0.3-0.5, K-40 0.25.",
  "Medical ≈ 1 mSv/yr; artificial ≈ 0.1 mSv/yr.",
  "External exposure: time, distance, shielding.",
  "Internal contamination: inhalation, ingestion, wounds; I-131 thyroid, Sr-90 bone.",
  "Principles: justification, optimisation (ALARA), limitation.",
  "Worker A 20 mSv/yr; B 6 mSv/yr; public 1 mSv/yr; pregnancy < 1 mSv abdomen.",
  "Lens limit 150 mSv/yr (A); extremities 500 mSv/yr.",
  "Controlled area > 3/10, supervised > 1/10 of limits; TLD/OSL, ring, electronic dosimeters."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Radiation protection at a glance",
   "caption": "Principles, exposure modes and limits. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs>",
   "parts": {
    "just": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"40\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Justification:",
      "net benefit"
     ],
     "lx": 140,
     "ly": 68
    },
    "opt": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"280\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Optimisation:",
      "ALARA"
     ],
     "lx": 380,
     "ly": 68
    },
    "lim": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"520\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Limitation:",
      "dose limits"
     ],
     "lx": 620,
     "ly": 68
    },
    "ext": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"40\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "External exposure:",
      "time, distance, shielding"
     ],
     "lx": 140,
     "ly": 198
    },
    "cont": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"280\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Contamination: external",
      "(skin) / internal (intake)"
     ],
     "lx": 380,
     "ly": 198
    },
    "zone": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"520\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Zones: controlled (> 3/10),",
      "supervised (> 1/10)"
     ],
     "lx": 620,
     "ly": 198
    }
   },
   "arrows": {
    "just": [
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
    "opt": [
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
    "lim": [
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
    "ext": [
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
    "cont": [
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
    "zone": [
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
  },
  "mindmap": {
   "root": "Radiation protection",
   "branches": [
    [
     "Organisation",
     [
      "ICRP, UNSCEAR, IAEA",
      "Euratom",
      "Morocco: CNRP, AMSSNuR"
     ]
    ],
    [
     "Sources",
     [
      "Natural (largest)",
      "Medical ~1 mSv/yr",
      "Artificial ~0.1 mSv/yr",
      "Occupational"
     ]
    ],
    [
     "Exposure modes",
     [
      "External: time, distance, shielding",
      "External contamination",
      "Internal: I-131 thyroid, Sr-90 bone"
     ]
    ],
    [
     "Principles",
     [
      "Justification",
      "Optimisation (ALARA)",
      "Limitation"
     ]
    ],
    [
     "Limits",
     [
      "Worker A 20 mSv",
      "Worker B 6 mSv",
      "Public 1 mSv",
      "Pregnancy < 1 mSv"
     ]
    ],
    [
     "Control",
     [
      "Controlled / supervised areas",
      "TLD, OSL, ring, electronic"
     ]
    ]
   ]
  }
 },
 "mcqs": [
  {
   "q": "The passive dosimeter is a device:",
   "options": [
    "Displays cumulative doses over a period of one month or one quarter",
    "Emits an audible signal if the dose is exceeded",
    "Electronic with immediate reading for operational procedures",
    "Has a delayed reading that is done after the event",
    "Which is required for any worker under Ionizing Radiation"
   ],
   "answers": [
    0,
    3,
    4
   ],
   "multi": true,
   "why": "The passive dosimeter, film, TLD or OSL, is the regulatory dosimeter every exposed worker wears. It records the dose accumulated over the wearing period, usually a month or a quarter, and is read afterwards, which also archives the dose record. Alarms and immediate electronic reading belong to the active, operational dosimeter. The one-month or one-quarter wearing period is standard practice, not stated in the slide text.",
   "notes": [
    "",
    "An audible alarm is a feature of the active electronic dosimeter.",
    "Electronic, real-time reading describes the active operational dosimeter.",
    "",
    ""
   ],
   "tags": [
    "passive dosimeter",
    "individual monitoring"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    "passive-has-alarm",
    "passive-is-electronic",
    null,
    null
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-biophys-23",
    "label": "Biophysics exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "During Internal Contamination:",
   "options": [
    "The subject can't contaminate the immediate entourage or the environment",
    "The radioactive source can be incorporated into the body",
    "The subject must be isolated in strict confinement",
    "The subject is not likely to have new lesions in the body",
    "Radiation exposure occurs continuously within the body"
   ],
   "answers": [
    1,
    4
   ],
   "multi": true,
   "why": "In internal contamination radionuclides enter the body by inhalation, ingestion or a wound and are deposited there, some in specific organs, I-131 in the thyroid and Sr-90 in bone, so they irradiate the tissues continuously until they decay or are excreted. Excreta can spread the contamination to others, new lesions can follow, including later cancers, and strict confinement is not the rule.",
   "notes": [
    "Radionuclides excreted in urine or faeces can contaminate those around and the environment.",
    "",
    "Management relies on monitoring, decontamination and decorporation, not strict isolation.",
    "Continuous internal irradiation can cause local organ damage and later stochastic effects such as cancer.",
    ""
   ],
   "tags": [
    "internal contamination"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "internal-no-spread",
    null,
    "internal-isolation",
    "internal-no-lesions",
    null
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-biophys-23",
    "label": "Biophysics exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "The effective dose E is a parameter:",
   "options": [
    "Which derives from the absorbed dose",
    "Measured in Gray",
    "Which depends on the nature of the tissue",
    "Whose measured unit is the Becquerel",
    "Is related to the harmfulness of the radiation"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "E = Σ H_T × W_T, with H_T = D × W_R: it derives from the absorbed dose, weighted by the radiation's harmfulness through W_R and by each tissue's sensitivity through W_T. Its unit is the sievert; it is the most relevant quantity to assess the risk of a medical examination.",
   "notes": [
    "",
    "Gray is the unit of absorbed dose; effective dose is in sievert.",
    "",
    "The becquerel measures the activity of a source, not a dose.",
    ""
   ],
   "tags": [
    "effective dose"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    "E-in-Gy",
    null,
    "E-in-Bq",
    null
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-biophys-23",
    "label": "Biophysics exam 2023"
   },
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radiobiology/06.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 6
    }
   ]
  },
  {
   "q": "The principle of optimization, in radiation protection, is based on:",
   "options": [
    "Ensure control of patient doses",
    "Ensure periodic quality control of medical imaging equipment",
    "Respect and regularly review the procedures of the different explorations",
    "Reduce the exposure dose even if this reduces the quality of the image",
    "Reduce the patient's exposure dose as much as reasonably possible"
   ],
   "answers": [
    0,
    1,
    2,
    4
   ],
   "multi": true,
   "why": "Optimisation is ALARA: keep doses as low as reasonably achievable, taking technical, social and economic factors into account. In practice this means well-set and reviewed procedures, quality control of equipment and control of patient doses. The dose must not be cut so far that the image loses its diagnostic value, or the exposure brings no benefit. Quality control of equipment, control of patient doses and review of procedures are standard optimisation practice from general radiation protection; the slides list control of contamination, shorter time, greater distance and shielding.",
   "notes": [
    "",
    "",
    "",
    "An image too poor to be useful wastes the dose; ALARA means as low as reasonably achievable for a useful result.",
    ""
   ],
   "tags": [
    "optimisation - ALARA"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    null,
    null,
    "optimisation-at-any-cost",
    null
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-biophys-23",
    "label": "Biophysics exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "A Category A Worker is likely to:",
   "options": [
    "Receive a dose equivalent to 3/10 of another limit",
    "Not to exceed an effective dose of 20 mSv per year",
    "Receive an annual effective dose greater than 6 mSv",
    "Exceed a limit of 1 mSv for the public",
    "Receive an annual dose greater than 20 mSv"
   ],
   "answers": [
    1,
    2
   ],
   "multi": true,
   "why": "Category A workers may receive more than 3/10 of the annual limits: more than 6 mSv, 3/10 of 20 mSv, but never above their whole-body limit of 20 mSv/year. Category B workers stay below 3/10, at most 6 mSv. The public limit of 1 mSv applies to people not occupationally exposed.",
   "notes": [
    "Slide 30 defines category A as more than 3/10 of the limits; 'equivalent to 3/10 of another limit' names the boundary value of a limit that is not specified, not the category.",
    "",
    "",
    "The 1 mSv limit is for the public; workers are judged against their own limits.",
    "20 mSv/year is the category A limit, which must not be exceeded."
   ],
   "tags": [
    "category A workers - dose limits"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "catA-3-10-wording",
    null,
    null,
    "catA-public-limit",
    "catA-above-limit"
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-biophys-23",
    "label": "Biophysics exam 2023"
   },
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/30.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 30
    }
   ]
  },
  {
   "q": "The colors designating controlled areas are:",
   "options": [
    "Blue",
    "Green",
    "Red",
    "Orange",
    "Yellow"
   ],
   "answers": [
    1,
    2,
    3,
    4
   ],
   "multi": true,
   "why": "Zone signs use a colour for each level: blue marks the supervised area, where doses could exceed 1/10 of a limit; green, yellow, orange and red mark controlled areas of rising dose rate, where a worker could exceed 3/10 of a limit. The colours are standard zoning practice; the slide text does not list them.",
   "notes": [
    "Blue marks the supervised area, not a controlled one.",
    "",
    "",
    "",
    ""
   ],
   "tags": [
    "zoning - colours"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "blue-controlled",
    null,
    null,
    null,
    null
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-biophys-23",
    "label": "Biophysics exam 2023"
   },
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/32.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 32
    }
   ]
  },
  {
   "q": "Radiation protection aims to:",
   "options": [
    "Protect people and the environment from the harmful effects of ionising radiation",
    "Allow a controlled and justified use of ionising radiation",
    "Weigh the risk of an exposure against its expected benefit",
    "Remove every exposure, whatever its benefit"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "Radiation protection is the set of technical, legal and administrative measures that protect humans and the environment from ionising radiation while allowing its controlled, justified use, without hindering beneficial practices: a balance of risk and expected benefit.",
   "notes": [
    "",
    "",
    "",
    "It must not hinder beneficial practices; justified exposures are allowed."
   ],
   "tags": [
    "radiation protection - definition"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    null,
    null,
    null,
    "zero-exposure"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/04.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 4
    }
   ]
  },
  {
   "q": "The International Commission on Radiological Protection was founded in:",
   "options": [
    "1928",
    "1902",
    "1921",
    "1948"
   ],
   "answer": 0,
   "why": "1902: first radiation-induced cancers seen in physicians and physicists; 1921: Committee for the Protection against X-Rays; 1928: creation of the ICRP.",
   "notes": [
    "",
    "1902 is when the first radiation-induced cancers were observed.",
    "1921 is the Committee for the Protection against X-Rays.",
    "The ICRP dates from 1928, twenty years earlier."
   ],
   "tags": [
    "radiation protection - history"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    null,
    "ICRP-1902",
    "ICRP-1921",
    "ICRP-date"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/05.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 5
    }
   ]
  },
  {
   "q": "Which bodies work at the international level?",
   "options": [
    "IAEA",
    "ICRP",
    "CNRP",
    "UNSCEAR",
    "AMSSNuR"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "International: ICRP, UNSCEAR and IAEA. European: Euratom. National, in Morocco: the CNRP, National Center for Radiation Protection, and AMSSNuR, the Moroccan Agency for Nuclear and Radiological Safety and Security.",
   "notes": [
    "",
    "",
    "The CNRP is Morocco's National Center for Radiation Protection.",
    "",
    "AMSSNuR is the Moroccan national safety and security agency."
   ],
   "tags": [
    "radiation protection - organisation"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    null,
    null,
    "CNRP-international",
    null,
    "AMSSNuR-international"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/06.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 6
    }
   ]
  },
  {
   "q": "The most significant source of radiation exposure for the population is:",
   "options": [
    "Occupational exposure",
    "Natural irradiation",
    "Medical irradiation",
    "Artificial irradiation"
   ],
   "answer": 1,
   "why": "Natural irradiation, from cosmic rays, terrestrial radionuclides and radionuclides in the body, is the largest source. Medical exposure averages about 1 mSv/year and artificial exposure about 0.1 mSv/year.",
   "notes": [
    "Occupational exposure concerns only some professions.",
    "",
    "Medical exposure averages about 1 mSv/year, less than natural sources.",
    "Artificial exposure, from industry and test fallout, is only about 0.1 mSv/year."
   ],
   "tags": [
    "sources of exposure - natural"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "occupational-largest",
    null,
    "medical-largest",
    "artificial-largest"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/08.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 8
    }
   ]
  },
  {
   "q": "Natural irradiation comes from:",
   "options": [
    "Terrestrial radionuclides such as U-238 and Th-232",
    "Fallout from atmospheric nuclear tests",
    "Potassium-40 inside the body",
    "Diagnostic X-ray examinations",
    "Cosmic rays"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "Natural sources: cosmic rays, 0.2 mSv/year at sea level and more with altitude; soil radionuclides such as U-238 and Th-232, 0.3 to 0.5 mSv/year; and radionuclides in the body, mainly K-40, about 0.25 mSv/year.",
   "notes": [
    "",
    "Nuclear test fallout is artificial irradiation.",
    "",
    "X-ray examinations are medical irradiation.",
    ""
   ],
   "tags": [
    "natural irradiation - sources"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "fallout-natural",
    null,
    "medical-natural",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/09.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 9
    }
   ]
  },
  {
   "q": "The internal natural exposure of about 0.25 mSv per year comes mainly from:",
   "options": [
    "Technetium-99m",
    "Iodine-131",
    "Strontium-90",
    "Potassium-40"
   ],
   "answer": 3,
   "why": "Naturally occurring radionuclides in the body give an internal exposure of about 0.25 mSv/year, mainly from potassium-40.",
   "notes": [
    "⁹⁹ᵐTc is a short-lived medical radionuclide, not a natural body constituent.",
    "I-131 is an artificial radionuclide used in medicine; it concentrates in the thyroid after contamination.",
    "Sr-90 is an artificial radionuclide that settles in bone after contamination.",
    ""
   ],
   "tags": [
    "natural irradiation - potassium-40"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "body-Tc99m",
    "body-I131",
    "body-Sr90",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/09.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 9
    }
   ]
  },
  {
   "q": "The average medical exposure per person is about:",
   "options": [
    "0.01 mSv per year",
    "20 mSv per year",
    "1 mSv per year",
    "0.1 mSv per year"
   ],
   "answer": 2,
   "why": "Medical irradiation averages about 1 mSv/year; the irradiated person is the direct beneficiary of the diagnostic or therapeutic benefit.",
   "notes": [
    "The average medical dose is a hundred times higher.",
    "20 mSv/year is the category A worker limit.",
    "",
    "0.1 mSv/year is the artificial, non-medical exposure."
   ],
   "tags": [
    "medical irradiation - average dose"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "medical-too-low",
    "medical-as-catA",
    null,
    "medical-as-artificial"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/11.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 11
    }
   ]
  },
  {
   "q": "Which people are occupationally exposed?",
   "options": [
    "People living at high altitude",
    "Industrial operators doing radiography",
    "Healthcare workers using radiological equipment",
    "Airline crew members",
    "Patients undergoing a CT scan"
   ],
   "answers": [
    1,
    2,
    3
   ],
   "multi": true,
   "why": "Occupational exposure concerns healthcare workers using diagnostic or therapeutic radiological equipment, industrial operators using ionising sources, and airline crew and astronauts exposed to more cosmic radiation.",
   "notes": [
    "Living at altitude raises natural cosmic exposure; it is not occupational.",
    "",
    "",
    "",
    "Patients receive medical, not occupational, exposure."
   ],
   "tags": [
    "occupational exposure"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "altitude-occupational",
    null,
    null,
    null,
    "patient-occupational"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/12.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 12
    }
   ]
  },
  {
   "q": "Which three rules reduce external exposure?",
   "options": [
    "Time, distance, shielding",
    "Inhalation, ingestion, wounds",
    "Justification, optimisation, limitation",
    "Ventilation, monitoring, decontamination"
   ],
   "answer": 0,
   "why": "With the source outside the body, the dose is cut by spending less time near it, moving further from it and placing shielding between it and the body.",
   "notes": [
    "",
    "These are the routes of internal contamination.",
    "These are the three fundamental principles of radiation protection, not the rules against external exposure.",
    "These measures target contamination."
   ],
   "tags": [
    "external exposure - time distance shielding"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "external-as-intake-routes",
    "external-as-principles",
    "external-as-contamination-control"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/13.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 13
    }
   ]
  },
  {
   "q": "A nurse works for 30 min where the dose rate is 20 µSv/h. Her dose is:",
   "options": [
    "40 µSv",
    "10 µSv",
    "20 µSv",
    "600 µSv"
   ],
   "answer": 1,
   "why": "Dose = dose rate × time = 20 µSv/h × 0.5 h = 10 µSv. Halving the time halves the dose: the time rule.",
   "notes": [
    "40 µSv would need two hours.",
    "",
    "20 µSv would need a full hour.",
    "Minutes must be converted to hours: 30 min is 0.5 h, not 30."
   ],
   "tags": [
    "time rule - calculation"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "time-calc",
    null,
    "time-calc",
    "time-units"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/39.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 39
    }
   ]
  },
  {
   "q": "At 1 m from a point γ source the dose rate is 40 µSv/h. At 2 m it is about:",
   "options": [
    "5 µSv/h",
    "40 µSv/h",
    "20 µSv/h",
    "10 µSv/h"
   ],
   "answer": 3,
   "why": "For a point source the dose rate falls with the square of the distance: doubling the distance divides it by 2² = 4, so 40/4 = 10 µSv/h. The inverse-square law comes from general physics; the slides say only to increase the distance.",
   "notes": [
    "5 µSv/h would be at about 2.8 m, dividing by 8.",
    "Dose rate falls as distance from the source increases.",
    "The fall is with the square of the distance, not in proportion to it.",
    ""
   ],
   "tags": [
    "distance rule - inverse square"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "distance-calc",
    "distance-no-effect",
    "distance-linear",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/29.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 29
    }
   ]
  },
  {
   "q": "Which measures shown in the lecture protect by shielding?",
   "options": [
    "A leaded syringe shield",
    "A leaded protective screen",
    "A shorter time beside the patient",
    "Decorporation therapy",
    "A lead apron for an accompanying parent"
   ],
   "answers": [
    0,
    1,
    4
   ],
   "multi": true,
   "why": "Shielding places matter between source and body: leaded syringe shields, leaded hoods and screens, lead aprons for accompanying parents. Shortening the time is the time rule; decorporation treats internal contamination.",
   "notes": [
    "",
    "",
    "Cutting the time spent is the time rule, not shielding.",
    "Decorporation removes incorporated radionuclides; it treats internal contamination.",
    ""
   ],
   "tags": [
    "shielding - examples"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    null,
    null,
    "time-as-shielding",
    "decorporation-as-shielding",
    null
   ],
   "followUps": {}
  },
  {
   "q": "Radioactive material deposited on a worker's skin and hair is called:",
   "options": [
    "Corporeal contamination",
    "Internal contamination",
    "External exposure",
    "Atmospheric contamination"
   ],
   "answer": 0,
   "why": "External contamination is a deposit of radioactive material: on equipment and floors, in the air, or on the body. Corporeal contamination on skin and hair can lead to intake if it is not removed promptly.",
   "notes": [
    "",
    "Internal contamination means the radionuclide has entered the body.",
    "External exposure involves a source at a distance, with no deposit.",
    "Atmospheric contamination means airborne aerosols or gases in the workspace."
   ],
   "tags": [
    "external contamination - types"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "corporeal-as-internal",
    "corporeal-as-exposure",
    "corporeal-as-atmospheric"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/21.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 21
    }
   ]
  },
  {
   "q": "Which radionuclide and organ pairings in internal contamination are correct?",
   "options": [
    "I-131: bone",
    "Sr-90: bone",
    "Sr-90: thyroid",
    "I-131: thyroid"
   ],
   "answers": [
    1,
    3
   ],
   "multi": true,
   "why": "Behaviour after intake depends on chemical form and isotope: iodine-131 accumulates in the thyroid, strontium-90 in bone; others are rapidly excreted in urine or faeces.",
   "notes": [
    "Iodine goes to the thyroid.",
    "",
    "Strontium settles in bone.",
    ""
   ],
   "tags": [
    "internal contamination - target organs"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "I131-bone",
    null,
    "Sr90-thyroid",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/22.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 22
    }
   ]
  },
  {
   "q": "Internal contamination is monitored or treated by:",
   "options": [
    "Whole-body counting",
    "Radiotoxicological analysis of urine and faeces",
    "Decorporation therapy",
    "A ring dosimeter"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "Internal exposure is assessed by whole-body counting, anthropogammametry, by radiotoxicological analysis of urine and faeces for α and β emitters, and by in vivo measures such as thyroid monitoring; it is treated by decontamination and, if needed, decorporation therapy.",
   "notes": [
    "",
    "",
    "",
    "A ring dosimeter measures external exposure of the hands during syringe handling."
   ],
   "tags": [
    "internal contamination - monitoring"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    null,
    null,
    "ring-internal"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/40.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 40
    }
   ]
  },
  {
   "q": "Justification of an exposure means that:",
   "options": [
    "Individual doses must stay below the limits",
    "Its dose must be as low as reasonably achievable",
    "It must bring a net benefit",
    "The room must be marked and restricted"
   ],
   "answer": 2,
   "why": "Justification: every practice involving exposure must produce a net benefit, avoiding any unnecessary exposure. A useful medical examination is one whose result, positive or negative, changes patient management.",
   "notes": [
    "Keeping doses under limits is the limitation principle.",
    "As low as reasonably achievable is the optimisation principle.",
    "",
    "Marking and restricting areas is zoning."
   ],
   "tags": [
    "justification"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "justification-as-limitation",
    "justification-as-optimisation",
    null,
    "justification-as-zoning"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/27.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 27
    }
   ]
  },
  {
   "q": "A referring physician requests a CT scan, but the doctor due to perform it considers it unjustified. Who takes the final decision?",
   "options": [
    "The patient",
    "The radiologist",
    "The medical physicist",
    "The referring physician"
   ],
   "answer": 1,
   "why": "Physicians bear the primary responsibility for justifying a radiological procedure, but the final decision rests with the radiologist or nuclear physician who performs it, even when the referring physician disagrees.",
   "notes": [
    "The patient benefits from justification but does not take the decision.",
    "",
    "The lecture gives the final decision to the physician performing the act.",
    "The referrer shares responsibility for justification, but the performing radiologist decides."
   ],
   "tags": [
    "medical justification - responsibility"
   ],
   "level": "vignette",
   "sec": "s3",
   "miss": [
    "decision-patient",
    null,
    "decision-physicist",
    "decision-referrer"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/28.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 28
    }
   ]
  },
  {
   "q": "Which annual limits for category B workers are correct?",
   "options": [
    "Lens of the eye: 150 mSv",
    "Lens of the eye: 45 mSv",
    "Whole body: 20 mSv",
    "Whole body: 6 mSv",
    "Skin and extremities: 150 mSv"
   ],
   "answers": [
    1,
    3,
    4
   ],
   "multi": true,
   "why": "Category B: 6 mSv whole body, 150 mSv skin and extremities, 45 mSv lens of the eye, all 3/10 of the category A limits of 20, 500 and 150 mSv.",
   "notes": [
    "150 mSv is the category A limit for the lens.",
    "",
    "20 mSv is the category A whole-body limit.",
    "",
    ""
   ],
   "tags": [
    "category B workers - limits"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "catB-as-catA",
    null,
    "catB-as-catA",
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/31.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 31
    }
   ]
  },
  {
   "q": "For a category A worker, the annual limit for skin and extremities is:",
   "options": [
    "150 mSv",
    "45 mSv",
    "20 mSv",
    "500 mSv"
   ],
   "answer": 3,
   "why": "Category A: 20 mSv/year whole body, 500 mSv/year skin and extremities, 150 mSv/year lens of the eye.",
   "notes": [
    "150 mSv is the category A lens limit, or the category B skin limit.",
    "45 mSv is the category B lens limit.",
    "20 mSv is the category A whole-body limit.",
    ""
   ],
   "tags": [
    "category A workers - limits"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "extremity-as-lens",
    "extremity-as-catB-lens",
    "extremity-as-whole-body",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/31.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 31
    }
   ]
  },
  {
   "q": "The annual effective dose limit for the public is:",
   "options": [
    "1 mSv",
    "20 mSv",
    "0.1 mSv",
    "6 mSv"
   ],
   "answer": 0,
   "why": "People not occupationally exposed have a limit of 1 mSv/year; category B workers 6 mSv and category A workers 20 mSv.",
   "notes": [
    "",
    "20 mSv is the category A worker limit.",
    "0.1 mSv/year is the average artificial exposure, not a limit.",
    "6 mSv is the category B worker limit."
   ],
   "tags": [
    "public dose limit"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "public-as-catA",
    "public-as-artificial",
    "public-as-catB"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/31.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 31
    }
   ]
  },
  {
   "q": "For a pregnant worker, the dose to the abdomen must stay below:",
   "options": [
    "6 mSv",
    "1 mSv",
    "150 mSv",
    "20 mSv"
   ],
   "answer": 1,
   "why": "Once pregnancy is declared, the dose to the abdomen must stay below 1 mSv, the same level as the public limit.",
   "notes": [
    "6 mSv is the category B whole-body limit.",
    "",
    "150 mSv is the category A lens limit.",
    "20 mSv is the category A whole-body limit."
   ],
   "tags": [
    "pregnant worker - limit"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "pregnancy-catB",
    null,
    "pregnancy-lens",
    "pregnancy-catA"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/31.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 31
    }
   ]
  },
  {
   "q": "A supervised area is one where exposure could exceed:",
   "options": [
    "1/100 of a regulatory limit",
    "The full regulatory limit",
    "3/10 of a regulatory limit",
    "1/10 of a regulatory limit"
   ],
   "answer": 3,
   "why": "A supervised area is where exposure could exceed 1/10 of a regulatory limit; a controlled area is where a worker may receive more than 3/10. Both are marked, with restricted access and monitoring.",
   "notes": [
    "The supervised threshold is 1/10, not 1/100.",
    "No area is planned for doses above the limit.",
    "More than 3/10 defines a controlled area.",
    ""
   ],
   "tags": [
    "zoning - supervised area"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "supervised-threshold",
    "supervised-full-limit",
    "supervised-as-controlled",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/32.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 32
    }
   ]
  },
  {
   "q": "Controls of sources and facilities include checking:",
   "options": [
    "The interlocks of storage enclosures",
    "Workers' blood counts every 6 months",
    "The integrity of storage containers and shielding",
    "The signage of controlled areas"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "Source and facility controls detect leaks and check safety systems: containers, shielding and ventilation, interlocks, signage of controlled areas and rooms, contamination detectors and waste systems, and dose levels at workstations.",
   "notes": [
    "",
    "A 6-monthly blood count is part of the medical surveillance of category A workers.",
    "",
    ""
   ],
   "tags": [
    "controls - sources and facilities"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "blood-count-as-facility",
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/35.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 35
    }
   ]
  },
  {
   "q": "A nurse draws up and injects radioactive doses all day. Besides the chest badge, which device best records the dose to her fingers?",
   "options": [
    "A dose calibrator",
    "A fixed area detector",
    "A ring dosimeter",
    "A whole-body counter"
   ],
   "answer": 2,
   "why": "A ring dosimeter measures the dose to the fingers, which are closest to the syringe, on top of the regulatory passive dosimeter worn on the body.",
   "notes": [
    "A dose calibrator measures the activity in a syringe, not the nurse's dose.",
    "Fixed detectors monitor the workplace, not a person's dose.",
    "",
    "A whole-body counter is a fixed installation that measures internal contamination."
   ],
   "tags": [
    "ring dosimeter"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "ring-as-calibrator",
    "ring-as-area",
    null,
    "ring-as-WBC"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/37.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 37
    }
   ]
  },
  {
   "q": "Active electronic dosimeters:",
   "options": [
    "Are read only at the end of the monitoring period",
    "Display the dose and dose rate in real time",
    "Complement the passive regulatory dosimeter",
    "Sound an alarm when a threshold is exceeded"
   ],
   "answers": [
    1,
    2,
    3
   ],
   "multi": true,
   "why": "Active, operational dosimeters are electronic: they show dose and dose rate in real time and give audible or visual alarms, which allows immediate detection and dose optimisation. They complement, not replace, the passive regulatory dosimeter.",
   "notes": [
    "Delayed reading is the feature of passive dosimeters.",
    "",
    "",
    ""
   ],
   "tags": [
    "active dosimeter"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "active-delayed",
    null,
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/39.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 39
    }
   ]
  },
  {
   "q": "Medical surveillance of exposed workers:",
   "options": [
    "Includes a blood count every 6 months",
    "Identifies contraindications to posts with radiation exposure",
    "Applies mainly to category A workers",
    "Takes place only after an accidental overexposure"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "Medical surveillance mainly concerns category A workers: it prevents and detects radiation-related conditions, looks for contraindications, assesses workers after accidental or planned overexposure and before exceptional assignments, with a blood count every 6 months.",
   "notes": [
    "",
    "",
    "",
    "Surveillance is regular, with a blood count every 6 months, not only after an accident."
   ],
   "tags": [
    "medical surveillance"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    null,
    null,
    "surveillance-after-accident-only"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/41.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 41
    }
   ]
  },
  {
   "q": "Which principle does the highlighted box state?",
   "target": "just",
   "options": [
    "Limitation",
    "Optimisation",
    "External exposure",
    "Justification"
   ],
   "answer": 3,
   "why": "The arrow points to: Justification. Every exposure must bring a net benefit; a useful exam changes patient management; the prescriber is responsible.",
   "notes": [
    "Limitation keeps individual doses below the limits.",
    "Optimisation keeps doses as low as reasonably achievable.",
    "External exposure is a mode of exposure, not a principle.",
    ""
   ],
   "tags": [
    "justification - box"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "just-as-lim",
    "just-as-opt",
    "just-as-ext",
    null
   ],
   "followUps": {}
  },
  {
   "q": "The marked box sums up which principle?",
   "target": "opt",
   "options": [
    "Justification",
    "External exposure",
    "Optimisation",
    "Contamination"
   ],
   "answer": 2,
   "why": "The arrow points to: Optimisation. As Low As Reasonably Achievable, considering technical, social and economic factors.",
   "notes": [
    "Justification requires a net benefit.",
    "External exposure is a mode of exposure, not a principle.",
    "",
    "Contamination is a mode of exposure, not a principle."
   ],
   "tags": [
    "optimisation - box"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "opt-as-just",
    "opt-as-ext",
    null,
    "opt-as-cont"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/29.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 29
    }
   ]
  },
  {
   "q": "Name the principle in the highlighted box.",
   "target": "lim",
   "options": [
    "External exposure",
    "Limitation",
    "Optimisation",
    "Contamination"
   ],
   "answer": 1,
   "why": "The arrow points to: Limitation. Workers A: 20 mSv/year whole body; public: 1 mSv/year; pregnancy: < 1 mSv to the abdomen.",
   "notes": [
    "External exposure is a mode of exposure, not a principle.",
    "",
    "Optimisation is ALARA, not the dose limits themselves.",
    "Contamination is a mode of exposure, not a principle."
   ],
   "tags": [
    "limitation - box"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "lim-as-ext",
    null,
    "lim-as-opt",
    "lim-as-cont"
   ],
   "followUps": {}
  },
  {
   "q": "Which item of the figure is marked?",
   "target": "ext",
   "options": [
    "Optimisation",
    "External exposure",
    "Contamination",
    "Limitation"
   ],
   "answer": 1,
   "why": "The arrow points to: External exposure. Source outside the body: reduce time, increase distance, use shielding (lead aprons, screens, syringe shields).",
   "notes": [
    "Optimisation is a principle, not a mode of exposure.",
    "",
    "Contamination involves deposited or incorporated radioactive material.",
    "Limitation is a principle, not a mode of exposure."
   ],
   "tags": [
    "external exposure - box"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "ext-as-opt",
    null,
    "ext-as-cont",
    "ext-as-lim"
   ],
   "followUps": {}
  },
  {
   "q": "What does the highlighted box describe?",
   "target": "cont",
   "options": [
    "Contamination",
    "Zoning",
    "Limitation",
    "External exposure"
   ],
   "answer": 0,
   "why": "The arrow points to: Contamination. Deposit on skin or clothes; intake by inhalation, ingestion or wounds (I-131 to thyroid, Sr-90 to bone).",
   "notes": [
    "",
    "Zoning classifies work areas by possible dose.",
    "Limitation is a principle, not a mode of exposure.",
    "External exposure involves a source outside the body with no deposit."
   ],
   "tags": [
    "contamination - box"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "cont-as-zone",
    "cont-as-lim",
    "cont-as-ext"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/22.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 22
    }
   ]
  },
  {
   "q": "The box at the arrow refers to:",
   "target": "zone",
   "options": [
    "External exposure",
    "Limitation",
    "Zoning",
    "Justification"
   ],
   "answer": 2,
   "why": "The arrow points to: Zoning. Controlled area: dose could exceed 3/10 of a limit; supervised area: over 1/10; marked and access-restricted.",
   "notes": [
    "External exposure is a mode of exposure.",
    "Limitation sets individual dose limits, not area classes.",
    "",
    "Justification requires a net benefit."
   ],
   "tags": [
    "zoning - box"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "zone-as-ext",
    "zone-as-lim",
    null,
    "zone-as-just"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/32.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 32
    }
   ]
  },
  {
   "q": "A nuclear medicine technician prepares syringes all day. Her expected annual doses are 4 mSv to the whole body and 180 mSv to the fingers. Category A and B are separated at three tenths of the annual limits: 20 mSv whole body and 500 mSv extremities. How should she be classed?",
   "options": [
    "Category B, because her finger dose is still well under the 500 mSv limit",
    "Over the legal limit, because her fingers receive more than 150 mSv",
    "Category B, because her body dose stays under three tenths of 20 mSv",
    "Category A, because her finger dose may pass three tenths of its limit"
   ],
   "answer": 3,
   "why": "Three tenths of the extremity limit is 150 mSv, and her fingers may receive 180 mSv. A worker likely to exceed three tenths of a limit is category A, even if the whole-body dose of 4 mSv is under 6 mSv. She is still within the legal limits and needs closer medical surveillance and a ring dosimeter.",
   "notes": [
    "Staying under the limit is required for everyone; the category depends on three tenths of it.",
    "150 mSv is the category B figure for extremities; for a category A worker the limit is 500 mSv.",
    "Three tenths of 20 mSv is 6, so the body alone would give B, but every limit must be checked.",
    ""
   ],
   "miss": [
    "limit-not-three-tenths",
    "b-limit-as-legal-limit",
    "whole-body-only",
    null
   ],
   "tags": [
    "clinical-case",
    "Worker categories - extremity dose"
   ],
   "level": "application",
   "sec": "s3",
   "followUps": {
    "2": [
     {
      "q": "What should she wear to follow the dose to her hands?",
      "options": [
       "A whole-body counter",
       "A chest badge worn under the apron",
       "A fixed room detector with an alarm",
       "A ring dosimeter"
      ],
      "answer": 3,
      "why": "The fingers are much closer to the source than the chest, so they need their own dosimeter.",
      "notes": [
       "It measures radioactivity inside the body, not external dose to the fingers.",
       "A chest badge estimates the trunk, not the fingers close to the syringe.",
       "It monitors the environment, not one person's fingers.",
       ""
      ],
      "tags": [
       "Individual monitoring - extremities"
      ],
      "level": "recall"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/31.webp",
     "lec": "Radiation protection and safety in the medical sector",
     "n": 31
    }
   ]
  },
  {
   "q": "A technician spills an iodine-131 solution, splashes her forearm and breathes some vapour. Her chest dosimeter shows an unremarkable reading. Which actions or conclusions are correct?",
   "options": [
    "Moving far from the spill stops the irradiation from inhaled iodine",
    "A lead apron worn now would protect her thyroid from inhaled iodine",
    "Her thyroid should be monitored for iodine uptake",
    "Her forearm should be decontaminated to prevent further intake",
    "The normal badge reading rules out any significant exposure"
   ],
   "answers": [
    2,
    3
   ],
   "multi": true,
   "why": "Iodine-131 that is inhaled concentrates in the thyroid and keeps irradiating it from inside, so thyroid monitoring is needed whatever the badge says. Material left on the skin is a corporeal contamination that can lead to intake, hence decontamination. Time, distance and shielding act only on external exposure.",
   "notes": [
    "Distance works only against a source outside the body; incorporated iodine goes with her.",
    "Shielding stands between an outside source and the body; here the source is inside the gland.",
    "",
    "",
    "A badge records external radiation reaching it; iodine taken into the body must be measured in the body or excreta."
   ],
   "miss": [
    "distance-for-internal",
    "shielding-for-internal",
    null,
    null,
    "badge-measures-internal"
   ],
   "tags": [
    "clinical-case",
    "Internal contamination - iodine-131"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "4": [
     {
      "q": "Which method detects radioactivity that has already entered the body?",
      "options": [
       "An active electronic dosimeter",
       "Whole-body counting or analysis of urine",
       "A portable survey meter passed over the bench",
       "A passive TLD badge"
      ],
      "answer": 1,
      "why": "Internal exposure is assessed by whole-body counting, thyroid measurement and radiotoxicological analysis of urine and faeces.",
      "notes": [
       "It shows external dose and dose rate in real time.",
       "",
       "It finds contamination left on surfaces.",
       "It records external dose where it is worn."
      ],
      "tags": [
       "Monitoring internal exposure"
      ],
      "level": "recall"
     }
    ]
   }
  },
  {
   "q": "A patient with a typical, mild complaint asks for a CT scan to be reassured. The doctor already knows that the treatment and follow-up will be the same whether the scan is normal or abnormal. What is correct?",
   "options": [
    "The scan is not justified, since neither result would change the patient's management",
    "The scan is justified if the protocol keeps the dose as low as reasonably achievable",
    "The scan is justified if the patient's dose stays under the annual limit for the public",
    "The scan is justified, since a normal result is always useful information for a patient"
   ],
   "answer": 0,
   "why": "Justification asks for a net benefit. A medical exam is useful when its result, positive or negative, changes what is done for the patient. Here nothing changes, so there is only risk, and optimisation and limits are not even reached.",
   "notes": [
    "",
    "Optimisation reduces the dose of an exam that is already justified; it cannot justify a useless one.",
    "A dose figure never makes an exam useful; justification comes first, and the public limit is not the test.",
    "A useful result, positive or negative, is one that changes management; this one would not."
   ],
   "miss": [
    null,
    "optimisation-replaces-justification",
    "dose-limit-justifies",
    "any-information-is-benefit"
   ],
   "tags": [
    "clinical-case",
    "Justification of a medical exposure"
   ],
   "level": "application",
   "sec": "s3",
   "followUps": {
    "1": [
     {
      "q": "What does the optimisation principle apply to?",
      "options": [
       "Choosing who may enter a controlled area",
       "Deciding whether an exam brings enough net benefit to the patient to be done at all",
       "Keeping the dose of a justified exposure as low as reasonably achievable",
       "Fixing the maximum annual dose of a worker"
      ],
      "answer": 2,
      "why": "Optimisation, or ALARA, follows justification: the exam is done with the lowest reasonable dose.",
      "notes": [
       "That is zoning.",
       "That is justification.",
       "",
       "That is limitation."
      ],
      "tags": [
       "Optimisation"
      ],
      "level": "understanding"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/biophys1-radioprotection/28.webp",
     "lec": "Radiobiology: biological effects of ionising radiation",
     "n": 28
    }
   ]
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>The definition carries the idea</strong>: radiation protection balances <strong>risk against expected benefit</strong> — it does not forbid exposure, it allows the <strong>controlled, justified</strong> use of it."
  },
  {
   "t": "note",
   "html": "<strong>Where the dose comes from, per year</strong>: <strong>natural is the largest</strong> — cosmic <strong>0.2 mSv at sea level</strong>, soil <strong>0.3–0.5</strong>, body <strong>potassium-40 about 0.25</strong> · <strong>medical about 1 mSv</strong> · <strong>artificial about 0.1 mSv</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The three modes of exposure</strong>: <strong>external</strong> — source outside, <strong>no intake</strong>, countered by <strong>time, distance, shielding</strong> · <strong>external contamination</strong> — material <strong>deposited</strong> on surfaces or skin · <strong>internal contamination</strong> — <strong>inhalation, ingestion or wounds</strong>, and the <strong>chemical form decides the organ</strong>: <strong>I-131 to the thyroid, Sr-90 to bone</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The three principles</strong>: <strong>justification</strong> — a net benefit, and <strong>a useful exam is one whose result, positive or negative, changes management</strong> · <strong>optimisation</strong> — <strong>ALARA</strong>, as low as reasonably achievable · <strong>limitation</strong> — individual doses below the limits."
  },
  {
   "t": "note",
   "html": "<strong>The limits</strong>: <strong>category A</strong> workers <strong>20 mSv/year</strong> whole body, 500 to the extremities, 150 to the lens · <strong>category B</strong> 6 / 150 / 45 · <strong>public 1 mSv/year</strong> · <strong>pregnant worker: abdomen below 1 mSv</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Zoning follows the same fractions</strong>: a <strong>controlled</strong> area is where a worker could receive <strong>more than 3/10</strong> of a limit — which is also what defines a <strong>category A</strong> worker — and a <strong>supervised</strong> area where exposure could exceed <strong>1/10</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Who watches</strong>: internationally the <strong>ICRP (founded 1928)</strong>, <strong>UNSCEAR</strong> and the <strong>IAEA</strong>; in Europe <strong>Euratom</strong>; in Morocco the <strong>CNRP</strong> and <strong>AMSSNuR</strong>."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Define radiation protection.",
   "back": "Technical, legal and administrative measures protecting humans and the environment from ionising radiation while allowing its justified, controlled use (risk-benefit)."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Organisation of radiation protection?",
   "back": "International: ICRP (1928), UNSCEAR, IAEA. Europe: Euratom. Morocco: CNRP, AMSSNuR."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Natural exposure components?",
   "back": "Cosmic (0.2 mSv/yr at sea level, higher at altitude), soil radionuclides U-238, Th-232 (0.3-0.5), internal K-40 (0.25)."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Artificial and medical exposure?",
   "back": "Artificial ~0.1 mSv/yr (industry, fallout); medical ~1 mSv/yr (diagnosis, therapy)."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Modes of exposure?",
   "back": "External exposure (source outside), external contamination (deposit on skin/surfaces), internal contamination (inhalation, ingestion, wounds)."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Three principles of radiation protection?",
   "back": "Justification (net benefit), optimisation (ALARA), limitation (dose limits)."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Dose limits?",
   "back": "Category A 20 mSv/yr (skin 500, lens 150); category B 6 mSv/yr (skin 150, lens 45); public 1 mSv/yr; pregnancy < 1 mSv abdomen."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Zoning and monitoring?",
   "back": "Controlled (> 3/10 of limit) and supervised (> 1/10) areas; source, environment and worker controls; passive TLD/OSL, ring and electronic dosimeters."
  },
  {
   "id": "img-just",
   "type": "image",
   "target": "just",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Justification. Every exposure must bring a net benefit; a useful exam changes patient management; the prescriber is responsible."
  },
  {
   "id": "img-opt",
   "type": "image",
   "target": "opt",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Optimisation. As Low As Reasonably Achievable, considering technical, social and economic factors."
  },
  {
   "id": "img-lim",
   "type": "image",
   "target": "lim",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Limitation. Workers A: 20 mSv/year whole body; public: 1 mSv/year; pregnancy: < 1 mSv to the abdomen."
  },
  {
   "id": "img-ext",
   "type": "image",
   "target": "ext",
   "front": "What is at the arrow, and why does it matter?",
   "back": "External exposure. Source outside the body: reduce time, increase distance, use shielding (lead aprons, screens, syringe shields)."
  },
  {
   "id": "img-cont",
   "type": "image",
   "target": "cont",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Contamination. Deposit on skin or clothes; intake by inhalation, ingestion or wounds (I-131 to thyroid, Sr-90 to bone)."
  },
  {
   "id": "img-zone",
   "type": "image",
   "target": "zone",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Zoning. Controlled area: dose could exceed 3/10 of a limit; supervised area: over 1/10; marked and access-restricted."
  }
 ],
 "deeper": [
  {
   "title": "Why distance is such a powerful protection",
   "html": "<p>Radiation from a small source spreads out in all directions, so its intensity falls with the square of the distance. Doubling the distance cuts the dose rate to a quarter; stepping back a metre or two from a patient injected with a tracer reduces exposure far more than most shields, at no cost.</p><p class='src'>Source: the lecture's three principles of external exposure reduction.</p>"
  },
  {
   "title": "Why medical exposure has no dose limit",
   "html": "<p>Dose limits protect workers and the public, who gain nothing from their exposure. A patient receiving a CT scan or radiotherapy benefits directly, so the dose is governed by justification (is the exam useful?) and optimisation (lowest dose for a diagnostic image), not by a fixed limit that could prevent necessary care.</p><p class='src'>Source: the lecture's medical irradiation and principles slides.</p>"
  }
 ],
 "resources": [
  {
   "title": "Radiation protection of patients (IAEA)",
   "url": "https://www.iaea.org/resources/rpop",
   "kind": "Website",
   "why": "Justification and optimisation in medical imaging.",
   "note": ""
  },
  {
   "title": "Ionizing radiation and health effects (WHO)",
   "url": "https://www.who.int/news-room/fact-sheets/detail/ionizing-radiation-and-health-effects",
   "kind": "Article",
   "why": "Sources of exposure and protection.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Radiation protection of patients (IAEA)",
   "url": "https://www.iaea.org/resources/rpop"
  },
  {
   "name": "Ionizing radiation and health effects (WHO)",
   "url": "https://www.who.int/news-room/fact-sheets/detail/ionizing-radiation-and-health-effects"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 1,
  "target": 38,
  "styleNote": "June 2023 exam style: a short stem ending in a colon ('The passive dosimeter is a device:'), five options, choose all with one to four right; wrong options give a passive dosimeter an alarm, put effective dose in Bq or Gy, call blue a controlled-area colour, or push category A workers above 20 mSv. Expect dose-limit tables, zoning thresholds and time or distance calculations."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["biophys1-optics"] = {
 "id": "biophys1-optics",
 "subject": "biophys1",
 "group": "Biophysics",
 "title": "Geometrical optics applied to vision",
 "sourceFile": "Geometrical Optics Applied to Vision (2025-2026) (Biophysics, Pr. Hasnae Guerrouj)",
 "sourceUrl": "https://drive.google.com/file/d/1XjxT_Q0GiwP8cNSmXuwXuGTO_O0fhNby/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Geometrical optics and light rays",
   "html": "<p>Geometrical optics studies how <strong>light rays</strong> propagate through transparent media. It rests on <strong>Fermat's principle</strong> (1657), from which the light ray and the <strong>Snell-Descartes laws</strong> of reflection and refraction follow. Applied to vision, it explains the dioptric system of the eye, accommodation, binocular vision, acuity and the correction of refractive errors.</p><p>A <strong>light ray</strong> is the <strong>actual path followed by light</strong>; in a homogeneous medium light travels in a straight line (rectilinear propagation), drawn as a line with an arrow for the direction. <strong>Visible light</strong> is electromagnetic waves of <strong>380-700 nm</strong>; in vacuum it travels at <strong>c = 3 × 10⁸ m/s</strong>.</p>"
  },
  {
   "id": "s1",
   "title": "Refraction, diopters and power",
   "html": "<p>A <strong>diopter</strong> is a surface separating two transparent media of different refractive index (n₁, n₂). A ray reaching it at the point of incidence splits into a <strong>reflected ray</strong> (back in medium 1) and a <strong>refracted ray</strong> (in medium 2) of different intensities; the change of direction is <strong>refraction</strong>, <strong>n₁ sin i₁ = n₂ sin i₂</strong>.</p><table><tr><th>Quantity</th><th>Fact</th></tr><tr><td>Refractive index</td><td><strong>n = c/v</strong>: how much the medium slows light; higher n = slower light, stronger bending</td></tr><tr><td>Values</td><td>Air 1.0003 ≈ 1; water 1.333; glass 1.5</td></tr><tr><td>Power of a diopter</td><td><strong>P = (n₂ − n₁)/r</strong>, r = radius of curvature in metres, unit dioptre (D)</td></tr><tr><td>Sign</td><td><strong>Positive power = converging</strong>; <strong>negative = diverging</strong></td></tr></table><p><strong>Conventions:</strong> the optical axis runs in the direction of light, left to right; the object space is in front of the system and the image space beyond it. A real object and a real image have rays that truly originate from and converge at the points.</p><p><strong>Stigmatism:</strong> in a stigmatic system a point object gives a <strong>point image</strong>; an elongated or blurred spot means the system or diopter is <strong>astigmatic</strong>.</p>"
  },
  {
   "id": "s2",
   "title": "Dioptrics of the normal eye and accommodation",
   "html": "<p>The eye is a centred system of four diopters; light crosses transparent media whose indices differ from air, which converges rays into a focused retinal image.</p><table><tr><th>Diopter</th><th>Data</th><th>Power</th></tr><tr><td><strong>Anterior cornea</strong></td><td>n = 1.377, r = 7.8 mm, from air</td><td><strong>+48 D</strong></td></tr><tr><td><strong>Posterior cornea</strong></td><td>aqueous n = 1.337, r' = 6.5 mm</td><td><strong>−6 D</strong></td></tr><tr><td><strong>Anterior lens</strong></td><td>n = 1.42, r = 10 mm</td><td><strong>+8 D</strong></td></tr><tr><td><strong>Posterior lens</strong></td><td>vitreous n = 1.337, r = −6 mm</td><td><strong>+14 D</strong></td></tr></table><p>Total power of the eye at rest: 48 − 6 + 8 + 14 = <strong>64 D</strong>. The two lens radii change during accommodation.</p><p><strong>Emmetropia:</strong> the normal eye at rest sees clearly an object at infinity, parallel rays focusing on the retina. Because the <strong>retina is fixed</strong>, to see near the eye must <strong>increase its power</strong>.</p><table><tr><th>Step of accommodation</th><th></th></tr><tr><td>1</td><td><strong>Ciliary muscle contracts</strong></td></tr><tr><td>2</td><td><strong>Zonular fibres relax</strong> (tension released)</td></tr><tr><td>3</td><td>Lens becomes <strong>more convex</strong>, power rises, giving the vergence needed for near vision</td></tr></table><p>Power ranges from a minimum at rest (distance vision) to a maximum in accommodation (near vision). The <strong>amplitude of accommodation</strong> is the maximal change in power; for a normal eye the far point is at infinity (vergence zero), so it equals the vergence of the near point. The two conjugate points of the retina are the <strong>punctum remotum</strong> (far point, clear without accommodation; infinity in the normal eye) and the <strong>punctum proximum</strong> (near point, closest sharp distance with maximal accommodation).</p><p><strong>Near point with age:</strong> about <strong>10 cm</strong> in a very young child, <strong>≤ 25 cm</strong> in the average adult, then it recedes as accommodative amplitude falls with loss of lens elasticity.</p><p><strong>Presbyopia:</strong> amplitude of accommodation <strong>below 4 D</strong>, from age-related sclerosis and hardening of the lens; the near point moves <strong>beyond 25 cm</strong>, making near vision difficult. Correction: <strong>converging (positive spherical) lenses</strong>. It appears <strong>later in myopes</strong>, whose stronger eye is already adapted to near vision and needs less accommodative effort.</p>"
  },
  {
   "id": "s3",
   "title": "Binocular vision, acuity and ametropias",
   "html": "<table><tr><th>Topic</th><th>Key facts</th></tr><tr><td><strong>Binocular vision</strong></td><td>Simultaneous perception: both eyes project onto <strong>corresponding retinal areas</strong>, giving single stable vision; in the cortex the two slightly different images fuse into a 3D (<strong>stereoscopic</strong>) percept with depth</td></tr><tr><td><strong>Diplopia</strong></td><td>Image of one object on <strong>non-corresponding</strong> points (retinal disparity), so no fusion: double vision, e.g. ocular muscle imbalance</td></tr><tr><td><strong>Amblyopia</strong></td><td>If diplopia persists the brain <strong>suppresses the deviating eye</strong> (lazy eye). Treatable <strong>before age 6</strong>, irreversible after about 10; glasses cannot restore it. Treat the cause (strabismus) and <strong>patch the healthy eye</strong> until optimal recovery</td></tr><tr><td><strong>Visual acuity</strong></td><td>Resolving power: smallest separation of two points seen as distinct. <strong>VA = 1/α</strong>, α the visual angle in minutes; normal <strong>1′ = 10/10</strong>; <strong>5′ = 2/10</strong>; measured with optotype charts</td></tr></table><p><strong>Ametropia:</strong> the optical system fails to focus parallel rays from infinity on the retina, giving a blurred image. <strong>Spherical ametropias</strong> (all diopters spherical): myopia and hyperopia. <strong>Non-spherical ametropia</strong>: astigmatism.</p><table><tr><th></th><th>Myopia</th><th>Hyperopia</th></tr><tr><td>Image of a point at infinity</td><td><strong>In front</strong> of the retina</td><td><strong>Behind</strong> the retina</td></tr><tr><td>Cause</td><td>Eye <strong>too powerful</strong> or too long</td><td>Eye <strong>not powerful enough</strong> or too short</td></tr><tr><td>Far point (PR)</td><td>Real, at a finite distance in front of the eye</td><td><strong>Virtual</strong>, behind the eye: rays arrive converging</td></tr><tr><td>At rest</td><td>Adapted for near vision</td><td><strong>Always accommodating</strong></td></tr><tr><td>Degree</td><td>Excess of power = 1/PR</td><td>Lack of power = 1/PR</td></tr><tr><td>Correction</td><td><strong>Diverging</strong> spherical lens, power = degree</td><td><strong>Converging</strong> spherical lens, power = degree</td></tr></table><p><strong>Slide 45 heading:</strong> the correction of hyperopia is a <strong>converging</strong> spherical lens; the slide titles that line \"Correction of the myopia\" although it describes the hyperopia correction.</p><p>The uncorrected hyperope keeps increasing accommodative effort, with trouble holding fixation (screens, reading), and with age faces <strong>premature presbyopia</strong>.</p><p><strong>Astigmatism:</strong> loss of rotational symmetry of one or more diopters, most often the <strong>cornea</strong>, which has different curvatures in different meridians (like the back of a spoon). Rays focus not at one point but along <strong>two focal lines</strong>. A <strong>meridian</strong> is a line through the centre of the cornea defined by its axis in degrees (horizontal = 0°/180°); only the two perpendicular principal meridians are analysed, one more curved (stronger) and one flatter.</p><table><tr><th>Type</th><th>Findings</th><th>Correction</th></tr><tr><td><strong>Simple regular</strong></td><td>Only <strong>one focal line</strong> falls on the retina; the other lies in front of or behind it</td><td><strong>Cylindrical lens</strong></td></tr><tr><td><strong>Compound regular</strong></td><td>Neither focal line on the retina: astigmatism plus myopia or hyperopia</td><td><strong>Spherocylindrical lens</strong></td></tr></table>"
  }
 ],
 "exam": [
  "Snell-Descartes: n₁ sin i₁ = n₂ sin i₂; n = c/v.",
  "Visible light 380-700 nm; c = 3×10⁸ m/s.",
  "Diopter power P = (n₂ − n₁)/r, in dioptres; + converging, − diverging.",
  "Eye: cornea +48 and −6 D, lens +8 and +14 D; total ≈ 64 D.",
  "Accommodation: ciliary contraction, zonule relaxes, lens bulges.",
  "Near point ~10 cm (child), ≤ 25 cm (adult); presbyopia: > 25 cm, converging lenses.",
  "Diplopia → amblyopia; patch the healthy eye before age 6.",
  "Normal acuity: 1′ = 10/10; VA = 1/α.",
  "Myopia: image in front, diverging lens. Hyperopia: behind, converging lens.",
  "Astigmatism: non-spherical cornea, cylindrical lens."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "The eye's refracting surfaces",
   "caption": "Powers that add up to about 64 D at rest. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"190\" y1=\"70\" x2=\"200\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"370\" y1=\"70\" x2=\"380\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"550\" y1=\"70\" x2=\"560\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"730\" y1=\"70\" x2=\"120\" y2=\"200\"/>",
   "parts": {
    "c1": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"20\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Anterior cornea:",
      "+48 D"
     ],
     "lx": 105,
     "ly": 68
    },
    "c2": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"200\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Posterior cornea:",
      "−6 D"
     ],
     "lx": 285,
     "ly": 68
    },
    "l1": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"380\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Anterior lens:",
      "+8 D"
     ],
     "lx": 465,
     "ly": 68
    },
    "l2": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"560\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Posterior lens:",
      "+14 D"
     ],
     "lx": 645,
     "ly": 68
    },
    "tot": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"120\" y=\"170\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Total ≈ 64 D",
      "at rest"
     ],
     "lx": 230,
     "ly": 198
    },
    "acc": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"420\" y=\"170\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Accommodation: lens",
      "more convex (ciliary muscle)"
     ],
     "lx": 530,
     "ly": 198
    }
   },
   "arrows": {
    "c1": [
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
    "c2": [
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
    "l1": [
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
    "l2": [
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
    "tot": [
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
    "acc": [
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
   "root": "Optics of vision",
   "branches": [
    [
     "Optics",
     [
      "n = c/v",
      "Snell-Descartes",
      "P = (n₂ − n₁)/r"
     ]
    ],
    [
     "Eye powers",
     [
      "Cornea +48, −6 D",
      "Lens +8, +14 D",
      "Total ≈ 64 D"
     ]
    ],
    [
     "Accommodation",
     [
      "Ciliary contraction",
      "PR and PP",
      "Presbyopia: + lenses"
     ]
    ],
    [
     "Binocular",
     [
      "Stereoscopy",
      "Diplopia",
      "Amblyopia: patch < 6 y"
     ]
    ],
    [
     "Acuity",
     [
      "VA = 1/α",
      "1′ = 10/10"
     ]
    ],
    [
     "Ametropias",
     [
      "Myopia: − lens",
      "Hyperopia: + lens",
      "Astigmatism: cylinder"
     ]
    ]
   ]
  }
 },
 "mcqs": [
  {
   "q": "The light ray and the Snell–Descartes laws of reflection and refraction are derived from:",
   "options": [
    "Fermat's principle",
    "Huygens' principle",
    "Pascal's principle",
    "Archimedes' principle"
   ],
   "answer": 0,
   "why": "Geometrical optics studies light rays in transparent media. It rests on Fermat's principle of 1657, from which the light ray and the Snell–Descartes laws of reflection and refraction are derived.",
   "notes": [
    "",
    "Huygens' principle belongs to wave optics; the lecture derives geometrical optics from Fermat's principle.",
    "Pascal's principle concerns pressure in fluids, not light.",
    "Archimedes' principle concerns buoyancy in fluids, not light."
   ],
   "tags": [
    "geometrical optics - Fermat's principle"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    null,
    "optics-principle",
    "optics-principle",
    "optics-principle"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-optics/04.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 4
    }
   ]
  },
  {
   "q": "The wavelengths of visible light range from about:",
   "options": [
    "1 to 10 µm",
    "700 to 1,000 nm",
    "100 to 300 nm",
    "380 to 700 nm"
   ],
   "answer": 3,
   "why": "Visible light is the band of electromagnetic waves the eye perceives: wavelengths from 380 to 700 nm. In a vacuum it travels in a straight line at c = 3 × 10⁸ m/s.",
   "notes": [
    "Micrometre wavelengths are infrared, far beyond the visible range.",
    "Beyond 700 nm lies the infrared, invisible to the eye.",
    "These shorter wavelengths are ultraviolet, invisible to the eye.",
    ""
   ],
   "tags": [
    "visible light - wavelength range"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "visible-range",
    "visible-range",
    "visible-range",
    null
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-optics/06.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 6
    }
   ],
   "followUps": {}
  },
  {
   "q": "A light ray :",
   "options": [
    "Travels faster in glass than in a vacuum",
    "Is drawn as a straight line in a homogeneous medium",
    "Curves continuously inside a homogeneous medium",
    "Is the actual path followed by light",
    "Travels at about 3 × 10⁸ m/s in a vacuum"
   ],
   "answers": [
    1,
    3,
    4
   ],
   "multi": true,
   "why": "A light ray is the actual path of light; in a homogeneous medium light propagates in straight lines, drawn with an arrow for the direction. In a vacuum c ≈ 3 × 10⁸ m/s, and any medium slows it.",
   "notes": [
    "Light is fastest in a vacuum; a medium of index n slows it to v = c / n.",
    "",
    "Propagation in a homogeneous medium is rectilinear: the ray is a straight line.",
    "",
    ""
   ],
   "tags": [
    "light ray - definition"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "faster-in-medium",
    null,
    "ray-curves",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-optics/06.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 6
    }
   ],
   "followUps": {}
  },
  {
   "q": "Light travels through a transparent medium at v = 2 × 10⁸ m/s. Taking c = 3 × 10⁸ m/s, the refractive index of the medium is:",
   "options": [
    "2",
    "1.5",
    "1.33",
    "0.67"
   ],
   "answer": 1,
   "why": "n = c / v = 3 × 10⁸ ÷ 2 × 10⁸ = 1.5, the value the lecture gives for glass.",
   "notes": [
    "2 would need v = 1.5 × 10⁸ m/s; here n = 3 / 2.",
    "",
    "1.33 is the index of water, where light travels at about 2.25 × 10⁸ m/s.",
    "0.67 is v / c, the inverse ratio; n = c / v is always at least 1."
   ],
   "tags": [
    "refractive index - calculation"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "index-calc",
    null,
    "index-water",
    "index-inverted"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-optics/10.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 10
    }
   ]
  },
  {
   "q": "Refractive indices :",
   "options": [
    "A higher index means light travels faster in the medium",
    "A higher index means light bends more strongly on entering the medium",
    "Water has an index of 1.333",
    "Water has a higher index than glass",
    "Air has an index of about 1"
   ],
   "answers": [
    1,
    2,
    4
   ],
   "multi": true,
   "why": "Each medium's ability to slow light is its refractive index n = c / v: air 1.0003 ≈ 1, water 1.333, glass 1.5. A higher index means slower light and stronger bending on entry.",
   "notes": [
    "A higher index means light travels more slowly: v = c / n.",
    "",
    "",
    "Water is 1.333 and glass 1.5.",
    ""
   ],
   "tags": [
    "refractive index - values"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "index-faster",
    null,
    null,
    "index-water-glass",
    null
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-optics/10.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 10
    }
   ],
   "followUps": {}
  },
  {
   "q": "An incident ray reaches a diopter separating media of indices n1 and n2 :",
   "options": [
    "The refracted ray propagates through the medium of index n2",
    "The reflected ray propagates back into the medium of index n1",
    "It splits into a reflected ray and a refracted ray",
    "The reflected and refracted rays carry the same intensity",
    "The diopter separates two media with the same index"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "A diopter is a surface between two transparent media of different indices. At the point of incidence the ray splits into a reflected ray, back into n1, and a refracted ray into n2, of different intensities; the change of direction is refraction.",
   "notes": [
    "",
    "",
    "",
    "The two rays have different intensities.",
    "A diopter separates two transparent media of different indices; with equal indices there is no refraction."
   ],
   "tags": [
    "diopter - reflection and refraction"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    null,
    null,
    "equal-intensity",
    "diopter-same-index"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-optics/08.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 8
    }
   ]
  },
  {
   "q": "A diopter whose power is negative is:",
   "options": [
    "Reflecting",
    "Converging",
    "Diverging",
    "Stigmatic"
   ],
   "answer": 2,
   "why": "P = (n2 − n1) / r, in dioptres: a positive power is a converging surface, a negative power a diverging one.",
   "notes": [
    "The sign of the power says whether the refracted rays converge or diverge, not whether light is reflected.",
    "A converging surface has a positive power.",
    "",
    "Stigmatism means a point object gives a point image; it is not given by the sign of the power."
   ],
   "tags": [
    "diopter power - sign"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "power-reflect",
    "power-sign",
    null,
    "power-stigmatism"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-optics/12.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 12
    }
   ],
   "followUps": {}
  },
  {
   "q": "A spherical diopter separates air, n = 1, from glass, n = 1.5, with a radius of curvature r = 5 cm. Its power is:",
   "options": [
    "10 D",
    "30 D",
    "2.5 D",
    "0.1 D"
   ],
   "answer": 0,
   "why": "P = (n2 − n1) / r = (1.5 − 1) / 0.05 m = 10 D, positive, so the surface converges.",
   "notes": [
    "",
    "Use the difference of indices, n2 − n1 = 0.5, not n2 alone.",
    "The formula divides by r: 0.5 / 0.05 = 10 D, not 0.5 × 5.",
    "r must be in metres: 0.5 / 0.05 = 10 D, not 0.5 / 5."
   ],
   "tags": [
    "diopter power - calculation"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    null,
    "index-difference",
    "power-formula",
    "radius-units"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-optics/12.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 12
    }
   ],
   "followUps": {}
  },
  {
   "q": "Object space, image space and sign convention :",
   "options": [
    "The optical axis is oriented in the direction of light propagation",
    "The image space lies on the left of the optical system",
    "A real image forms where the emerging rays actually converge",
    "The object space lies in front of the optical system, on the left",
    "Light is taken to travel from right to left"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "The object space, with object A, is in front of the system, on the left; the image space, with A′, begins beyond it, on the right; the axis points from left to right. A real object and image are points from which rays actually come and at which they actually converge.",
   "notes": [
    "",
    "The image space begins beyond the system, on the right.",
    "",
    "",
    "The axis runs left to right, the direction of propagation."
   ],
   "tags": [
    "sign convention - object and image space"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "image-space-left",
    null,
    null,
    "axis-direction"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-optics/13.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 13
    }
   ]
  },
  {
   "q": "An optical system is called stigmatic when:",
   "options": [
    "It reflects all the incident light",
    "A point object gives an elongated spot",
    "Its power is equal to zero",
    "A point object gives a point image"
   ],
   "answer": 3,
   "why": "In a stigmatic system a point object produces a point image. If the image of a point is an elongated or blurred spot, the system or surface is astigmatic.",
   "notes": [
    "Stigmatism concerns how a point is imaged, not reflection.",
    "An elongated or blurred spot defines an astigmatic system.",
    "Stigmatism concerns the quality of the image, not the value of the power.",
    ""
   ],
   "tags": [
    "stigmatism - definition"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "stigmatism-reflection",
    "stigmatic-vs-astigmatic",
    "stigmatism-power",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-optics/16.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 16
    }
   ]
  },
  {
   "q": "The anterior cornea has an index nc = 1.377 and an external radius r = 7.8 mm; the index of air is 1. The power of the anterior corneal diopter is about:",
   "options": [
    "+177 D",
    "+4.8 D",
    "+48 D",
    "−48 D"
   ],
   "answer": 2,
   "why": "P = (nc − nair) / r = (1.377 − 1) / 0.0078 = 48 D: the strongest surface of the eye, because of the large index step between air and cornea.",
   "notes": [
    "Use the index difference, 1.377 − 1 = 0.377, not 1.377 alone.",
    "r must be in metres: 0.377 / 0.0078 ≈ 48 D.",
    "",
    "Light enters a higher index through a convex surface: the power is positive."
   ],
   "tags": [
    "cornea - anterior diopter power"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "index-difference",
    "radius-units",
    null,
    "power-sign"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-optics/21.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 21
    }
   ],
   "followUps": {}
  },
  {
   "q": "The posterior corneal diopter separates the cornea, n = 1.377, from the aqueous humour, n = 1.337, with r′ = 6.5 mm. Its power is about:",
   "options": [
    "−6 D",
    "+6 D",
    "−0.6 D",
    "+48 D"
   ],
   "answer": 0,
   "why": "P = (nH − nc) / r′ = (1.337 − 1.377) / 0.0065 ≈ −6 D: a weakly diverging surface, because light passes into a slightly lower index.",
   "notes": [
    "",
    "Light passes into a lower index, 1.337 < 1.377, so n2 − n1 is negative.",
    "r′ must be in metres: −0.04 / 0.0065 ≈ −6 D.",
    "+48 D is the anterior corneal surface, where the index step from air is large."
   ],
   "tags": [
    "cornea - posterior diopter power"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    null,
    "posterior-cornea-sign",
    "radius-units",
    "cornea-surfaces-swap"
   ],
   "followUps": {}
  },
  {
   "q": "The four ocular diopters have powers of +48, −6, +8 and +14 D. The total refractive power of the eye at rest is about:",
   "options": [
    "48 D",
    "64 D",
    "76 D",
    "22 D"
   ],
   "answer": 1,
   "why": "The eye is a centred system of four diopters: 48 − 6 + 8 + 14 = 64 D at rest.",
   "notes": [
    "48 D is the anterior cornea alone.",
    "",
    "76 D adds the −6 D surface as if it were +6 D.",
    "22 D is the lens alone, 8 + 14."
   ],
   "tags": [
    "eye - total refractive power"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "total-cornea-only",
    null,
    "total-sign-ignored",
    "total-lens-only"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-optics/25.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 25
    }
   ],
   "followUps": {}
  },
  {
   "q": "The crystalline lens :",
   "options": [
    "Has a refractive index of about 1.42",
    "Keeps fixed radii of curvature during accommodation",
    "Has an anterior radius of 10 mm and a posterior radius of 6 mm",
    "Has a stronger anterior surface than posterior surface",
    "Is a biconvex lens"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "The lens is biconvex, n ≈ 1.42, with ra = 10 mm and rp = 6 mm, both of which change in accommodation. At rest its anterior surface gives about +8 D and its posterior surface about +14 D.",
   "notes": [
    "",
    "Both radii change during accommodation; the lens becomes more convex.",
    "",
    "The anterior surface gives about +8 D and the more curved posterior one about +14 D.",
    ""
   ],
   "tags": [
    "crystalline lens - characteristics"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "lens-fixed",
    null,
    "lens-surfaces-swap",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-optics/23.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 23
    }
   ]
  },
  {
   "q": "During accommodation for near vision:",
   "options": [
    "The ciliary muscles relax, zonular tension falls, the lens becomes flatter",
    "The ciliary muscles contract, zonular tension rises, the lens becomes flatter",
    "The ciliary muscles relax, zonular tension rises, the lens becomes more convex",
    "The ciliary muscles contract, zonular tension falls, the lens becomes more convex"
   ],
   "answer": 3,
   "why": "Accommodation: the ciliary muscles contract, the tension of the zonular fibres is released, and the lens becomes more curved, more convex, which raises its power for near vision.",
   "notes": [
    "The ciliary muscles contract, and a lens freed of tension bulges.",
    "Contraction releases zonular tension, so the lens bulges rather than flattens.",
    "Relaxed ciliary muscles leave the zonule tense, which flattens the lens: that is the state at rest.",
    ""
   ],
   "tags": [
    "accommodation - mechanism"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "accommodation-reversed",
    "zonule-tightens",
    "ciliary-relaxes",
    null
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-optics/28.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 28
    }
   ],
   "followUps": {}
  },
  {
   "q": "The punctum remotum is:",
   "options": [
    "The far point, seen clearly with maximum accommodation",
    "The image point on the retina of an object at infinity",
    "The far point, seen clearly without accommodation",
    "The near point, seen clearly with maximum accommodation"
   ],
   "answer": 2,
   "why": "The two extreme powers of the eye define two points conjugate to the retina: the punctum remotum, the far point seen without accommodation, at minimum power, and the punctum proximum, the nearest point seen sharply with maximum accommodation.",
   "notes": [
    "The far point is seen at rest, with minimum power; maximum accommodation gives the near point.",
    "The punctum remotum is an object point conjugate to the retina, not a point on it.",
    "",
    "That is the punctum proximum."
   ],
   "tags": [
    "punctum remotum - definition"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "remotum-accommodation",
    "remotum-on-retina",
    null,
    "remotum-proximum-swap"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-optics/29.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 29
    }
   ]
  },
  {
   "q": "The near point :",
   "options": [
    "Recedes with age as the lens loses its elasticity",
    "Lies about 10 cm from the cornea in a very young child",
    "Recedes with age because the cornea flattens",
    "Lies within 25 cm of the cornea in the average adult",
    "Moves closer to the eye with age"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "The near point is about 10 cm away in a very young child and within 25 cm in the average adult. It recedes with age because the amplitude of accommodation falls as the lens loses elasticity; beyond 25 cm this is presbyopia.",
   "notes": [
    "",
    "",
    "The recession comes from the loss of lens elasticity, presbyopia.",
    "",
    "It moves away with age, as the amplitude of accommodation falls."
   ],
   "tags": [
    "near point - age"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    null,
    "near-point-cornea",
    null,
    "near-point-approaches"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-optics/31.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 31
    }
   ],
   "followUps": {}
  },
  {
   "q": "A 55-year-old emmetrope's near point has receded to 50 cm; the far point is at infinity. The amplitude of accommodation is:",
   "options": [
    "2 D",
    "50 D",
    "0.5 D",
    "4 D"
   ],
   "answer": 0,
   "why": "Amplitude = power for near vision − power for distance vision = 1/PP − 1/PR. With the far point at infinity its vergence is 0, so A = 1 / 0.5 m = 2 D: below 4 D, which is presbyopia.",
   "notes": [
    "",
    "Distances must be in metres: 1 / 0.5 = 2 D.",
    "Amplitude is a vergence: 1 / 0.5 m = 2 D, not 0.5.",
    "4 D is the amplitude of a near point at 25 cm; at 50 cm it is half that."
   ],
   "tags": [
    "amplitude of accommodation - calculation"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    null,
    "radius-units",
    "amplitude-inverted",
    "amplitude-calc"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-optics/32.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 32
    }
   ],
   "followUps": {}
  },
  {
   "q": "Presbyopia :",
   "options": [
    "Is corrected with diverging spherical lenses",
    "Is corrected with converging spherical lenses",
    "Brings the near point closer than 25 cm",
    "Reduces the amplitude of accommodation below 4 diopters",
    "Results from age-related hardening of the crystalline lens"
   ],
   "answers": [
    1,
    3,
    4
   ],
   "multi": true,
   "why": "Presbyopia is an age-related loss of lens elasticity: the amplitude of accommodation falls below 4 D and the near point moves beyond 25 cm. Converging, positive spherical lenses add power and restore near vision.",
   "notes": [
    "Diverging lenses reduce power; presbyopia needs added power, a converging lens.",
    "",
    "The near point moves beyond 25 cm, which is why near vision becomes hard.",
    "",
    ""
   ],
   "tags": [
    "presbyopia"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "presbyopia-diverging",
    null,
    "presbyopia-near-point",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-optics/32.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 32
    }
   ],
   "followUps": {}
  },
  {
   "q": "Presbyopia appears later in a myope than in an emmetrope because the myopic eye:",
   "options": [
    "Has a weaker refractive power",
    "Already has a stronger refractive power",
    "Has a far point at infinity",
    "Keeps a more elastic lens with age"
   ],
   "answer": 1,
   "why": "The myopic eye already has a stronger refractive power, so it is adapted for near vision and needs less accommodative effort; even as accommodation falls with age, near objects stay clear.",
   "notes": [
    "The myopic eye is too powerful, not too weak.",
    "",
    "The myope's far point is at a finite distance in front of the eye.",
    "The lens ages in the same way; the myope simply needs less accommodation."
   ],
   "tags": [
    "presbyopia - myopia"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "myope-weak",
    null,
    "myope-far-point",
    "myope-lens-elastic"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-optics/44.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 44
    }
   ],
   "followUps": {}
  },
  {
   "q": "Stereoscopic vision results from:",
   "options": [
    "Suppression of the image from one eye",
    "Cortical fusion of two identical retinal images",
    "Images falling on non-corresponding retinal points",
    "Cortical fusion of two slightly different retinal images"
   ],
   "answer": 3,
   "why": "In the visual cortex, the two slightly different retinal images are fused into a single three-dimensional perception: stereoscopic fusion gives depth and relief.",
   "notes": [
    "Suppression of one eye's image is the route to amblyopia, not depth.",
    "The two retinal images are slightly different; their fusion gives depth.",
    "Non-corresponding points prevent fusion and give diplopia.",
    ""
   ],
   "tags": [
    "binocular vision - stereoscopy"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "stereo-suppression",
    "stereo-identical",
    "stereo-diplopia",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-optics/33.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 33
    }
   ]
  },
  {
   "q": "Amblyopia :",
   "options": [
    "Can follow a lasting diplopia when the brain suppresses the deviating eye",
    "Is treated by patching the amblyopic eye",
    "Can be treated successfully if detected before the age of 6",
    "Is treated by occluding the healthy eye",
    "Is still corrected by glasses after the age of 10"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "Diplopia is an image on non-corresponding retinal points. If it persists, the brain suppresses the deviating eye, which leads to amblyopia. Before age 6 it can be treated: treat the cause, such as strabismus, and patch the healthy eye. After age 10 it is irreversible.",
   "notes": [
    "",
    "The patch goes on the healthy eye, forcing the brain to use the weaker one.",
    "",
    "",
    "After age 10 amblyopia is irreversible: no glasses or contact lenses restore normal vision."
   ],
   "tags": [
    "amblyopia"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "amblyopia-patch-wrong-eye",
    null,
    null,
    "amblyopia-late"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-optics/36.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 36
    }
   ],
   "followUps": {}
  },
  {
   "q": "A normal eye separates two points at a visual angle of 1′ and has an acuity of 10/10. A patient who separates points only at a minimum angle of 2′ has an acuity of:",
   "options": [
    "5/10",
    "8/10",
    "2/10",
    "20/10"
   ],
   "answer": 0,
   "why": "Visual acuity is the inverse of the minimum resolvable angle, VA = 1/α: 1′ gives 10/10, so 2′ gives 5/10 and 5′ gives 2/10.",
   "notes": [
    "",
    "Acuity is the inverse of the angle, not 10 minus it: 10/2 = 5/10.",
    "2/10 corresponds to a minimum angle of 5′.",
    "Doubling the angle halves the acuity; it does not double it."
   ],
   "tags": [
    "visual acuity - calculation"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    null,
    "acuity-subtract",
    "acuity-calc",
    "acuity-inverted"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-optics/40.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 40
    }
   ],
   "followUps": {}
  },
  {
   "q": "Ametropias :",
   "options": [
    "Form the myopic image behind the retina",
    "Fail to focus parallel rays from infinity on the retina",
    "Include astigmatism as a non-spherical ametropia",
    "Arise in astigmatism most often from the lens",
    "Include myopia and hyperopia as spherical ametropias"
   ],
   "answers": [
    1,
    2,
    4
   ],
   "multi": true,
   "why": "Ametropias are refractive errors in which the eye does not bring parallel rays from infinity to a focus on the retina. Spherical: myopia, image in front of the retina, and hyperopia, behind. Non-spherical: astigmatism, most often from the cornea.",
   "notes": [
    "The myopic image forms in front of the retina; behind is hyperopia.",
    "",
    "",
    "Astigmatism most often comes from the cornea.",
    ""
   ],
   "tags": [
    "ametropia - types"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "myopia-behind",
    null,
    null,
    "astigmatism-lens",
    null
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-optics/42.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 42
    }
   ],
   "followUps": {}
  },
  {
   "q": "A myopic eye has its far point 50 cm in front of the eye. It is corrected with a lens of power:",
   "options": [
    "−0.5 D, diverging",
    "−50 D, diverging",
    "−2 D, diverging",
    "+2 D, converging"
   ],
   "answer": 2,
   "why": "The degree of myopia is the excess of power, 1/PR = 1 / 0.5 m = 2 D. It is corrected by a diverging spherical lens of that power, −2 D.",
   "notes": [
    "The degree is a vergence: 1 / 0.5 m = 2 D, not 0.5.",
    "Distances must be in metres: 1 / 0.5 = 2 D.",
    "",
    "The myopic eye has an excess of power; a converging lens would add more."
   ],
   "tags": [
    "myopia - degree and correction"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "degree-inverted",
    "radius-units",
    null,
    "myopia-converging"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-optics/43.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 43
    }
   ],
   "followUps": {}
  },
  {
   "q": "In the hyperopic subject :",
   "options": [
    "The correction is a diverging spherical lens",
    "The eye is too powerful or too long",
    "The eye at rest is always accommodating",
    "The far point is virtual, behind the eye",
    "The image of a point at infinity forms behind the retina"
   ],
   "answers": [
    2,
    3,
    4
   ],
   "multi": true,
   "why": "Hyperopia: the eye is not powerful enough or too short, so the image of a point at infinity forms behind the retina. Rays converge toward a virtual far point behind the eye, the eye accommodates even at rest, and a converging lens equal to the lack of power corrects it.",
   "notes": [
    "The hyperopic eye lacks power: it needs a converging lens of power equal to the degree of hyperopia.",
    "That is myopia; the hyperopic eye is not powerful enough or too short.",
    "",
    "",
    ""
   ],
   "tags": [
    "hyperopia"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "hyperopia-diverging",
    "hyperopia-too-strong",
    null,
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-optics/45.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 45
    }
   ]
  },
  {
   "q": "A hyperope who goes uncorrected:",
   "options": [
    "Develops presbyopia later than an emmetrope",
    "Is at risk of premature presbyopia",
    "Has a far point at a finite distance in front",
    "Sees near objects without accommodating"
   ],
   "answer": 1,
   "why": "The hyperopic eye accommodates constantly, which makes fixation and reading tiring. As the amplitude of accommodation falls with age, it can no longer focus the image on the retina: it is at risk of premature presbyopia.",
   "notes": [
    "Later presbyopia is the myope's advantage; the hyperope spends accommodation even at rest.",
    "",
    "A far point in front of the eye is myopia; the hyperope's far point is virtual, behind the eye.",
    "The hyperopic eye must accommodate even for distant objects, and more for near ones."
   ],
   "tags": [
    "hyperopia - premature presbyopia"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "hyperope-late-presbyopia",
    null,
    "hyperope-far-point",
    "hyperope-no-accommodation"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-optics/46.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 46
    }
   ]
  },
  {
   "q": "In an astigmatic eye, the image of a point object is:",
   "options": [
    "A single point in front of the retina",
    "A single point behind the retina",
    "A sharp point on the retina",
    "Two distinct focal lines"
   ],
   "answer": 3,
   "why": "In astigmatism, a refracting surface, most often the cornea, has different curvatures in different meridians, so rays do not meet at one focus but along two distinct focal lines.",
   "notes": [
    "A point image in front of the retina is myopia.",
    "A point image behind the retina is hyperopia.",
    "A sharp point on the retina is the normal, stigmatic eye.",
    ""
   ],
   "tags": [
    "astigmatism - focal lines"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "astigmatism-myopia",
    "astigmatism-hyperopia",
    "astigmatism-normal",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-optics/47.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 47
    }
   ]
  },
  {
   "q": "Compound regular astigmatism :",
   "options": [
    "Is corrected with a spherocylindrical lens",
    "Has neither focal line on the retina",
    "Is associated with a spherical ametropia",
    "Has one focal line on the retina",
    "Is corrected with a cylindrical lens alone"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "In compound regular astigmatism both principal meridians are abnormal and neither focal line falls on the retina: astigmatism plus myopia or hyperopia, corrected with a spherocylindrical lens. Simple astigmatism, with one focal line on the retina, takes a cylindrical lens.",
   "notes": [
    "",
    "",
    "",
    "One focal line on the retina is simple astigmatism.",
    "A cylinder alone corrects simple astigmatism; compound astigmatism also needs a spherical component."
   ],
   "tags": [
    "astigmatism - compound"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    null,
    null,
    "compound-vs-simple",
    "compound-cylinder-only"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-optics/52.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 52
    }
   ]
  },
  {
   "q": "The punctum proximum is :",
   "options": [
    "Situated at a finite distance for a normal eye when it accommodates at maximum",
    "A conjugate point on the retina where the power is minimal",
    "Very close in the myopic subject compared to the emmetropic subject",
    "Very close in the presbyopic subject",
    "Far away and can be real or virtual in the hyperopic"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "The punctum proximum is the nearest point seen sharply with maximum accommodation: a finite distance in the normal eye, within 25 cm in the adult. The myopic eye has excess power, so its near point is closer. The hyperopic eye spends part of its accommodation on its lack of power, so its near point is far away, and it becomes virtual once the hyperopia exceeds the amplitude of accommodation.",
   "notes": [
    "",
    "The punctum proximum is conjugate to the retina at maximal power, with full accommodation; minimal power gives the punctum remotum.",
    "",
    "In presbyopia the near point recedes beyond 25 cm.",
    ""
   ],
   "tags": [
    "punctum proximum"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    "proximum-minimal-power",
    null,
    "presbyopia-near-point",
    null
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-optics/31.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 31
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-biophys-23",
    "label": "Biophysics exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "Accommodation is by definition :",
   "options": [
    "An important reflex in children",
    "An important abnormal phenomenon in the elderly",
    "A normal increase in power of the eye in the emmetropic subject",
    "The lens increases its anterior radius of curvature",
    "A phenomenon that allows to see distant objects"
   ],
   "answers": [
    0,
    2
   ],
   "multi": true,
   "why": "Accommodation is the normal increase in ocular power that lets near objects be seen clearly: the ciliary muscles contract and the lens becomes more convex, with a smaller radius. It is strongest in young children, whose near point is about 10 cm, and weakens with age.",
   "notes": [
    "",
    "Accommodation is normal; with age it weakens, which is presbyopia.",
    "",
    "The lens becomes more convex, so its radius of curvature decreases.",
    "Distant objects are seen at rest; accommodation serves near vision."
   ],
   "tags": [
    "accommodation - definition"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "accommodation-abnormal",
    null,
    "accommodation-radius",
    "accommodation-for-far"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-optics/28.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 28
    },
    {
     "src": "files/slides/biophys1-optics/31.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 31
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-biophys-23",
    "label": "Biophysics exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "In the myopic subject :",
   "options": [
    "The image of a point is in front of the retina",
    "The power of the eye is strong compared to normal",
    "The Punctum Proximum is closer than normal",
    "The correction aims at reducing its power by a divergent spherical lens",
    "The correction moves, on the retina, the image formed behind"
   ],
   "answers": [
    0,
    1,
    2,
    3
   ],
   "multi": true,
   "why": "The myopic eye is too powerful or too long, so the image of a point at infinity forms in front of the retina. Its excess power brings both the far point and the near point closer. A diverging spherical lens equal to the degree of myopia removes the excess power.",
   "notes": [
    "",
    "",
    "",
    "",
    "The myopic image forms in front of the retina; the diverging lens moves it back onto the retina."
   ],
   "tags": [
    "myopia"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    null,
    null,
    null,
    "myopia-behind"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-optics/43.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 43
    },
    {
     "src": "files/slides/biophys1-optics/44.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 44
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-biophys-23",
    "label": "Biophysics exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "In simple astigmatism, the power of the eye :",
   "options": [
    "Which is abnormal in only one PM, defines the degree of astigmatism",
    "Is null in one PM but not null in the other PM",
    "Is corrected by a spherical-cylindrical lens that acts on the abnormal power",
    "Is normal in one principal meridian, PM, but abnormal in the other PM",
    "Is non-null in both meridians"
   ],
   "answers": [
    0,
    3,
    4
   ],
   "multi": true,
   "why": "In simple regular astigmatism only one focal line falls on the retina: the power is normal in one principal meridian and abnormal in the other, and that abnormal meridian sets the degree of astigmatism. The eye still has power in both meridians, about 64 D overall, so it is never null: it is non-null in both. The key first printed on the Papers page left out 'non-null in both meridians'; that printed key was wrong. A cylindrical lens corrects simple astigmatism.",
   "notes": [
    "",
    "The eye keeps its power, about 64 D, in every meridian; in simple astigmatism it is normal in one PM, not null.",
    "Simple astigmatism takes a cylindrical lens; the spherocylindrical lens corrects compound astigmatism.",
    "",
    ""
   ],
   "tags": [
    "astigmatism - simple"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    "astigmatism-null-power",
    "simple-spherocylindrical",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-optics/25.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 25
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-biophys-23",
    "label": "Biophysics exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "A subject does not see a close object well because :",
   "options": [
    "His lens is less transparent and becomes opaque: this is the cataract",
    "The image of an object is outside the retina",
    "His punctum proximum is too close together",
    "His eye is too powerful",
    "He is old"
   ],
   "answers": [
    0,
    1,
    4
   ],
   "multi": true,
   "why": "Poor near vision comes with age, as presbyopia moves the near point beyond 25 cm; with an image that falls off the retina, behind it, when the eye lacks power; and with a cataract, an opaque lens that blurs vision at every distance. Cataract is not in the slides; it is standard clinical knowledge.",
   "notes": [
    "",
    "",
    "A close near point means good near vision; poor near vision comes with a near point that has receded.",
    "A too powerful, myopic eye is adapted for near vision.",
    ""
   ],
   "tags": [
    "near vision - causes of poor vision"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    null,
    "near-point-close",
    "near-vision-myope",
    null
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-optics/32.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 32
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-biophys-23",
    "label": "Biophysics exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "Which ocular diopter is at the arrow?",
   "target": "c1",
   "options": [
    "Anterior lens surface",
    "Posterior corneal surface",
    "Posterior lens surface",
    "Anterior corneal surface"
   ],
   "answer": 3,
   "why": "Anterior corneal surface. (1.377 − 1)/0.0078 ≈ +48 D: the strongest surface, because of the air-cornea index jump.",
   "notes": [
    "The anterior lens surface is the box worth about +8 D.",
    "The posterior corneal surface is the box worth about −6 D, slightly diverging.",
    "The posterior lens surface is the box worth about +14 D.",
    ""
   ],
   "tags": [
    "eye diopters - overview diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "diagram-box",
    "diagram-box",
    "diagram-box",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-optics/21.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 21
    }
   ]
  },
  {
   "q": "Name the box the arrow points to.",
   "target": "c2",
   "options": [
    "Posterior lens surface",
    "Total power",
    "Posterior corneal surface",
    "Anterior corneal surface"
   ],
   "answer": 2,
   "why": "Posterior corneal surface. (1.337 − 1.377)/0.0065 ≈ −6 D, slightly diverging.",
   "notes": [
    "The posterior lens surface is the box worth about +14 D.",
    "Total power is the box summing the four surfaces, about 64 D at rest.",
    "",
    "The anterior corneal surface is the box worth about +48 D, the strongest surface."
   ],
   "tags": [
    "eye diopters - overview diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "diagram-box",
    "diagram-box",
    null,
    "diagram-box"
   ],
   "followUps": {}
  },
  {
   "q": "What does the arrowed box stand for?",
   "target": "l1",
   "options": [
    "Posterior corneal surface",
    "Anterior lens surface",
    "Posterior lens surface",
    "Total power"
   ],
   "answer": 1,
   "why": "Anterior lens surface. (1.42 − 1.337)/0.010 ≈ +8 D.",
   "notes": [
    "The posterior corneal surface is the box worth about −6 D, slightly diverging.",
    "",
    "The posterior lens surface is the box worth about +14 D.",
    "Total power is the box summing the four surfaces, about 64 D at rest."
   ],
   "tags": [
    "eye diopters - overview diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "diagram-box",
    null,
    "diagram-box",
    "diagram-box"
   ],
   "followUps": {}
  },
  {
   "q": "Which part of the diagram is at the arrow?",
   "target": "l2",
   "options": [
    "Anterior lens surface",
    "Posterior lens surface",
    "Total power",
    "Posterior corneal surface"
   ],
   "answer": 1,
   "why": "Posterior lens surface. (1.337 − 1.42)/(−0.006) ≈ +14 D.",
   "notes": [
    "The anterior lens surface is the box worth about +8 D.",
    "",
    "Total power is the box summing the four surfaces, about 64 D at rest.",
    "The posterior corneal surface is the box worth about −6 D, slightly diverging."
   ],
   "tags": [
    "eye diopters - overview diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "diagram-box",
    null,
    "diagram-box",
    "diagram-box"
   ],
   "followUps": {}
  },
  {
   "q": "Which label belongs at the arrow?",
   "target": "tot",
   "options": [
    "Total power",
    "Posterior lens surface",
    "Accommodation",
    "Anterior lens surface"
   ],
   "answer": 0,
   "why": "Total power. ≈ 64 D at rest: an emmetropic eye focuses objects at infinity on the retina.",
   "notes": [
    "",
    "The posterior lens surface is the box worth about +14 D.",
    "Accommodation is the box where the lens bulges to raise power for near vision.",
    "The anterior lens surface is the box worth about +8 D."
   ],
   "tags": [
    "eye diopters - overview diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "diagram-box",
    "diagram-box",
    "diagram-box"
   ],
   "followUps": {}
  },
  {
   "q": "Identify the box marked by the arrow.",
   "target": "acc",
   "options": [
    "Anterior lens surface",
    "Anterior corneal surface",
    "Accommodation",
    "Posterior lens surface"
   ],
   "answer": 2,
   "why": "Accommodation. Ciliary muscle contraction relaxes the zonule so the lens bulges and power increases for near vision.",
   "notes": [
    "The anterior lens surface is the box worth about +8 D.",
    "The anterior corneal surface is the box worth about +48 D, the strongest surface.",
    "",
    "The posterior lens surface is the box worth about +14 D."
   ],
   "tags": [
    "eye diopters - overview diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "diagram-box",
    "diagram-box",
    null,
    "diagram-box"
   ],
   "followUps": {}
  },
  {
   "q": "A 9-year-old reads the board clearly but has headaches after reading. Without accommodation, his far point is virtual, 50 cm behind each eye. Which statements are correct?",
   "options": [
    "A diverging spherical lens of -2 D would relieve his strain",
    "He sees the distant board only by accommodating",
    "Clear distance vision shows that his eyes are emmetropic",
    "Reading at 33 cm costs him about 5 D of accommodation",
    "A converging spherical lens of +2 D corrects his eyes"
   ],
   "answers": [
    1,
    3,
    4
   ],
   "multi": true,
   "why": "A far point 0.5 m behind the eye means the eye lacks 1/0.5 = 2 D. He supplies those 2 D by accommodating even for distance, and reading at 33 cm adds about 3 D more, so 5 D in all. A +2 D lens gives the missing power and relieves the constant effort.",
   "notes": [
    "A diverging lens corrects myopia and would force him to accommodate even more.",
    "",
    "A young hyperope can hide the defect by accommodating, so a clear board proves nothing.",
    "",
    ""
   ],
   "miss": [
    "lens-sign-reversed",
    null,
    "clear-far-vision-equals-normal",
    null,
    null
   ],
   "tags": [
    "clinical-case",
    "Hyperopia in a child"
   ],
   "level": "application",
   "sec": "s3",
   "followUps": {
    "2": [
     {
      "q": "In an unaccommodated hyperopic eye, where does a distant point focus?",
      "options": [
       "Exactly on the retina",
       "On two separate focal lines",
       "In front of the retina",
       "Behind the retina"
      ],
      "answer": 3,
      "why": "The hyperopic eye is too weak or too short, so the image of a distant point falls behind the retina.",
      "notes": [
       "That is the emmetropic eye.",
       "That describes astigmatism.",
       "That is the myopic eye.",
       ""
      ],
      "tags": [
       "Hyperopia - image position"
      ],
      "level": "recall"
     }
    ]
   }
  },
  {
   "q": "A 4-year-old has a deviating left eye. His vision in that eye is falling although the eye itself is healthy and glasses do not restore it. The parents prefer to wait until he is 12. What is the best advice?",
   "options": [
    "Prescribe stronger glasses for the left eye and review him at 12",
    "Wait, because the brain can relearn to use a suppressed eye at any age",
    "Treat the strabismus and patch the left eye now, so that the weak eye can rest",
    "Treat the strabismus and patch the right eye now, while recovery is possible"
   ],
   "answer": 3,
   "why": "The deviating eye sends an image to non-corresponding points, and the brain suppresses it to avoid double vision. This amblyopia can be treated before about 6 years and becomes irreversible after about 10. The cause is treated and the healthy eye is covered until the weak one recovers.",
   "notes": [
    "The problem is the brain suppressing the eye, which a lens cannot undo.",
    "Recovery is possible early; after about 10 years the loss is irreversible.",
    "Covering the weak eye deepens the suppression; the healthy eye is patched to force use of the other.",
    ""
   ],
   "miss": [
    "glasses-cure-amblyopia",
    "plasticity-unlimited",
    "patch-wrong-eye",
    null
   ],
   "tags": [
    "clinical-case",
    "Amblyopia - timing of treatment"
   ],
   "level": "application",
   "sec": "s3",
   "followUps": {
    "2": [
     {
      "q": "Why is the healthy eye the one that is patched?",
      "options": [
       "To force the brain to use the suppressed eye",
       "To protect it from the strain of working alone",
       "To stop light from reaching the weak eye",
       "To increase the power of the healthy lens"
      ],
      "answer": 0,
      "why": "With the dominant eye covered, the brain has to process the signal from the neglected eye.",
      "notes": [
       "",
       "Patching is not for protecting the good eye.",
       "It is the healthy eye that is covered.",
       "A patch changes no optical power."
      ],
      "tags": [
       "Amblyopia - patching"
      ],
      "level": "understanding"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/biophys1-optics/36.webp",
     "lec": "Geometrical optics applied to vision",
     "n": 36
    }
   ]
  },
  {
   "q": "A 48-year-old woman with myopia has her far point 50 cm away and an amplitude of accommodation of 3 D. With her distance glasses she can no longer read at 25 cm, but without them she can. Why?",
   "options": [
    "Without glasses her amplitude of accommodation rises from 3 D to 5 D",
    "Without glasses, reading at 25 cm needs only 2 D; with them it needs 4 D",
    "Her glasses add power, so reading with them needs less than 3 D",
    "Without glasses her myopic eye needs no accommodation at all to see at 25 cm"
   ],
   "answer": 1,
   "why": "An object at 25 cm has a vergence of 4 D. Her uncorrected eye already has 2 D of excess power, 1/0.5, so it needs only 2 D of accommodation, within her 3 D. With the correcting lenses it behaves like a normal eye and needs 4 D, more than she has.",
   "notes": [
    "Amplitude belongs to the lens of the eye and does not change when glasses come off.",
    "",
    "Her lenses are diverging: they remove power and raise the accommodation needed.",
    "No effort is needed only at her far point, 50 cm; closer than that she must accommodate."
   ],
   "miss": [
    "glasses-change-amplitude",
    null,
    "diverging-adds-power",
    "myope-never-accommodates"
   ],
   "tags": [
    "clinical-case",
    "Myopia and presbyopia - near vision"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "2": [
     {
      "q": "Which lens corrects her distance vision?",
      "options": [
       "A cylindrical lens of -2 D",
       "A diverging lens of -2 D",
       "A converging lens of +2 D",
       "A diverging lens of -4 D"
      ],
      "answer": 1,
      "why": "The degree of myopia is 1 over the far point, 1/0.5 = 2 D, corrected by a diverging lens of that power.",
      "notes": [
       "A cylinder corrects astigmatism.",
       "",
       "That would make her even more myopic.",
       "4 D corresponds to a far point of 25 cm."
      ],
      "tags": [
       "Myopia - correction"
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
   "html": "<strong>The two formulas of a diopter</strong>: <strong>n₁ sin i₁ = n₂ sin i₂</strong> for the direction, and <strong>P = (n₂ − n₁)/r</strong> for the power, in <strong>dioptres</strong>. <strong>Positive is converging, negative is diverging</strong>, and <strong>n = c/v</strong> — the higher the index, the slower the light and the stronger the bending."
  },
  {
   "t": "note",
   "html": "<strong>The eye's power adds up to 64 D at rest</strong>: anterior cornea <strong>+48</strong>, posterior cornea <strong>−6</strong>, anterior lens <strong>+8</strong>, posterior lens <strong>+14</strong>. <strong>Most of the eye's power is the air-cornea interface, not the lens</strong> — but <strong>only the lens can change</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Accommodation, in order</strong>: the <strong>ciliary muscle contracts</strong> → the <strong>zonular fibres relax</strong> → the <strong>lens becomes more convex</strong> and its power rises. It is needed because <strong>the retina is fixed</strong>, so near vision demands more power."
  },
  {
   "t": "note",
   "html": "<strong>The two conjugate points</strong>: the <strong>punctum remotum</strong> — clear <strong>without</strong> accommodation, <strong>at infinity in the normal eye</strong> — and the <strong>punctum proximum</strong> — the closest sharp point <strong>with maximal</strong> accommodation, about <strong>10 cm in a young child and 25 cm in an adult</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>Presbyopia</strong> is amplitude of accommodation <strong>below 4 D</strong>, from <strong>hardening of the lens</strong>, pushing the near point <strong>beyond 25 cm</strong>; it is corrected with <strong>converging lenses</strong> and <strong>appears later in myopes</strong>, whose over-powerful eye is already suited to near work."
  },
  {
   "t": "clinic",
   "html": "<strong>Myopia against hyperopia</strong>: <strong>myopia</strong> — image <strong>in front of</strong> the retina, eye <strong>too powerful or too long</strong>, far point <strong>real</strong> at a finite distance, corrected by a <strong>diverging</strong> lens · <strong>hyperopia</strong> — image <strong>behind</strong>, eye <strong>not powerful enough or too short</strong>, far point <strong>virtual, behind the eye</strong>, <strong>always accommodating</strong>, corrected by a <strong>converging</strong> lens."
  },
  {
   "t": "clinic",
   "html": "<strong>Amblyopia is a deadline, not just a diagnosis</strong>: when diplopia persists the brain <strong>suppresses the deviating eye</strong>. It is <strong>treatable before age 6 and irreversible after about 10</strong>, and <strong>glasses alone cannot restore it</strong> — treat the strabismus and <strong>patch the healthy eye</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Acuity and astigmatism</strong>: <strong>VA = 1/α</strong> with α in minutes, so <strong>1′ = 10/10</strong> and 5′ = 2/10. <strong>Astigmatism</strong> is loss of rotational symmetry, <strong>most often corneal</strong>: the rays focus along <strong>two focal lines</strong> rather than a point, corrected by a <strong>cylindrical</strong> lens, or a <strong>spherocylindrical</strong> one when neither line reaches the retina."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Fundamentals of geometrical optics?",
   "back": "Fermat's principle; rays travel straight in homogeneous media; Snell-Descartes reflection and refraction (n₁ sin i₁ = n₂ sin i₂); n = c/v."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Power of a diopter?",
   "back": "P = (n₂ − n₁)/r in dioptres (r in metres); positive converging, negative diverging."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Powers of the ocular surfaces?",
   "back": "Anterior cornea +48 D, posterior cornea −6 D, anterior lens +8 D, posterior lens +14 D; total ≈ 64 D."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Mechanism of accommodation?",
   "back": "Ciliary muscle contracts → zonular fibres relax → lens becomes more convex → power increases for near vision."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Punctum remotum and proximum?",
   "back": "Remotum: far point without accommodation (infinity if emmetropic). Proximum: near point at maximal accommodation (~10 cm child, ≤ 25 cm adult)."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Presbyopia?",
   "back": "Age-related lens hardening, accommodation < 4 D, near point > 25 cm; converging lenses; later in myopes."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Diplopia and amblyopia?",
   "back": "Diplopia: images on non-corresponding retinal points. Amblyopia: suppression of one eye; patch the healthy eye before age 6; irreversible after ~10."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Visual acuity?",
   "back": "VA = 1/α; normal: 1′ = 10/10; 5′ = 2/10; measured with optotypes."
  },
  {
   "id": "x8",
   "type": "text",
   "front": "Myopia vs hyperopia vs astigmatism?",
   "back": "Myopia: image in front, diverging lens. Hyperopia: behind, converging lens. Astigmatism: non-spherical cornea, cylindrical lens."
  },
  {
   "id": "img-c1",
   "type": "image",
   "target": "c1",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Anterior corneal surface. (1.377 − 1)/0.0078 ≈ +48 D: the strongest surface, because of the air-cornea index jump."
  },
  {
   "id": "img-c2",
   "type": "image",
   "target": "c2",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Posterior corneal surface. (1.337 − 1.377)/0.0065 ≈ −6 D, slightly diverging."
  },
  {
   "id": "img-l1",
   "type": "image",
   "target": "l1",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Anterior lens surface. (1.42 − 1.337)/0.010 ≈ +8 D."
  },
  {
   "id": "img-l2",
   "type": "image",
   "target": "l2",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Posterior lens surface. (1.337 − 1.42)/(−0.006) ≈ +14 D."
  },
  {
   "id": "img-tot",
   "type": "image",
   "target": "tot",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Total power. ≈ 64 D at rest: an emmetropic eye focuses objects at infinity on the retina."
  },
  {
   "id": "img-acc",
   "type": "image",
   "target": "acc",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Accommodation. Ciliary muscle contraction relaxes the zonule so the lens bulges and power increases for near vision."
  }
 ],
 "deeper": [
  {
   "title": "Why the cornea does most of the focusing",
   "html": "<p>Refraction depends on the jump in refractive index at a surface. Between air (1.0) and cornea (1.377) the jump is large, so the front of the cornea bends light by about 48 D, while inside the eye the indices of cornea, aqueous humour and lens are close, giving smaller powers. That is why reshaping the cornea (refractive surgery) can correct large errors, and why vision blurs underwater, where the air-cornea jump disappears.</p><p class='src'>Source: the lecture's ocular diopters slides.</p>"
  },
  {
   "title": "Why amblyopia must be caught early",
   "html": "<p>The visual cortex wires itself to each eye during early childhood. If one eye sends a blurred or conflicting image, the brain learns to ignore it, and its connections weaken. Patching the good eye forces the brain to use the weak one while the system is still plastic; after about age 10 the wiring is fixed and glasses can no longer restore vision.</p><p class='src'>Source: the lecture's diplopia and amblyopia slides.</p>"
  }
 ],
 "resources": [
  {
   "title": "Refractive errors (National Eye Institute)",
   "url": "https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/refractive-errors",
   "kind": "Website",
   "why": "Myopia, hyperopia, astigmatism, presbyopia.",
   "note": ""
  },
  {
   "title": "Lazy eye (NHS)",
   "url": "https://www.nhs.uk/conditions/lazy-eye/",
   "kind": "Article",
   "why": "Amblyopia and patching treatment.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Refractive errors (National Eye Institute)",
   "url": "https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/refractive-errors"
  },
  {
   "name": "Lazy eye (NHS)",
   "url": "https://www.nhs.uk/conditions/lazy-eye/"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 0.1,
  "target": 40,
  "styleNote": "June 2023 exam style, 5 of its 50 items on this lecture: a short stem ending in ' :', five statements, choose all, two to four right ('In the myopic subject :', 'The punctum proximum is :'). Wrong lines put the image on the wrong side of the retina, swap converging and diverging corrections or cylindrical and spherocylindrical lenses, reverse the near point's movement with age, or flip the lens radius during accommodation. Short calculations use P = (n2 − n1) / r, n = c / v, 1/PR and VA = 1/α."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["biophys1-hearing"] = {
 "id": "biophys1-hearing",
 "subject": "biophys1",
 "group": "Biophysics",
 "title": "Biophysics of hearing",
 "sourceFile": "Biophysics of hearing (Biophysics, Pr. Hasnae Guerrouj)",
 "sourceUrl": "https://drive.google.com/file/d/1_xKtEqEgWJDEnr8uydRTrSP6u8JCJ7m_/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "The ear at a glance",
   "html": "<p>The ear is the organ of hearing and also of balance. It has a <strong>sound-transmission system</strong> (outer and middle ear) and a <strong>sensory-perception system</strong> (inner ear, the cochlea).</p><table><tr><th>Part</th><th>Role</th></tr><tr><td><strong>Outer ear</strong></td><td>Collects, filters and localises sound; canal resonance; eardrum turns sound into mechanical vibration</td></tr><tr><td><strong>Middle ear</strong></td><td>Impedance matching from air to cochlear fluid (ossicles)</td></tr><tr><td><strong>Inner ear</strong></td><td>Cochlea: frequency analysis and transduction into nerve signals</td></tr><tr><td><strong>Central pathways</strong></td><td>Nerve to cortex, bilateral, for redundancy and localisation</td></tr></table><p>Signal chain: air pressure wave → eardrum vibration → ossicle movement → fluid wave in the cochlea → hair-cell electrical signal → auditory nerve → brain.</p>"
  },
  {
   "id": "s1",
   "title": "Physics of sound",
   "html": "<p>Sound is a <strong>mechanical wave</strong> in a medium, defined by <strong>frequency</strong> (pitch), <strong>amplitude</strong> (loudness) and <strong>phase</strong>. Speed in air is about <strong>343 m/s</strong> at 20 °C, and <strong>λ = c/f</strong>: a higher frequency gives a shorter wavelength (3,430 Hz gives 0.1 m).</p><table><tr><th>Quantity</th><th>Fact</th></tr><tr><td>Detectable pressure</td><td>About <strong>20 µPa to 20 Pa</strong></td></tr><tr><td>Intensity vs pressure</td><td>Intensity ∝ pressure²: doubling the pressure gives <strong>4× the intensity</strong></td></tr><tr><td>Sound pressure level</td><td><strong>dB = 20·log₁₀(P/P_ref)</strong>, P_ref = <strong>20 µPa</strong>, the hearing threshold</td></tr><tr><td>+10 dB</td><td><strong>10× the intensity</strong>, perceived as about <strong>2× as loud</strong></td></tr><tr><td>+20 dB (e.g. 40 to 60 dB)</td><td><strong>100× the intensity</strong>, about <strong>4× as loud</strong></td></tr></table><p>SPL is a pressure level; it is a physical measure (the slide says it quantifies the acoustic energy reaching the eardrum).</p><p><strong>Loudness</strong> is the subjective perception of how strong a sound feels: a psychological response of the auditory system, not a physical property of the sound. By the <strong>Weber-Fechner law</strong> loudness grows <strong>logarithmically</strong> with intensity: ten times the intensity feels only about twice as loud, because the brain compresses intensity.</p><p>The ear is most sensitive to <strong>2-4 kHz</strong>, the range of speech consonants. <strong>Equal SPL does not mean equal loudness</strong>: at 60 dB a 3 kHz tone sounds louder than a 50 Hz tone.</p>"
  },
  {
   "id": "s2",
   "title": "Anatomy and function of the ear",
   "html": "<table><tr><th>Structure</th><th>Function</th></tr><tr><td><strong>Pinna</strong></td><td>Collects and filters sound by direction (HRTF, head-related transfer function), so the brain can tell above, below, front or back</td></tr><tr><td><strong>Ear canal</strong></td><td>A small tube that amplifies frequencies near <strong>2.5-3 kHz</strong>, the speech consonants; this explains the peak sensitivity</td></tr><tr><td><strong>Eardrum</strong></td><td>Converts acoustic into mechanical vibration, passed to the ossicles</td></tr><tr><td><strong>Middle ear</strong></td><td><strong>Impedance matching</strong> between air and cochlear fluid: without it about <strong>99%</strong> of the energy would be reflected. The ossicles (<strong>malleus → incus → stapes</strong>) form a lever and raise the pressure about <strong>22×</strong> before the cochlea</td></tr></table><p><strong>Cochlea:</strong> snail-shaped, about <strong>2.5 turns</strong>, completely filled with fluid, so sound travels in it only as fluid waves, never as air waves. It has <strong>three chambers</strong> running its whole length:</p><table><tr><th>Chamber</th><th>Content and landmark</th></tr><tr><td><strong>Scala vestibuli</strong></td><td>Perilymph; starts at the oval window</td></tr><tr><td><strong>Scala media</strong> (cochlear duct)</td><td>Endolymph; houses the organ of Corti</td></tr><tr><td><strong>Scala tympani</strong></td><td>Perilymph; ends at the round window</td></tr></table><p><strong>Basilar membrane (tonotopy):</strong> the <strong>base</strong> is stiff and narrow and responds to <strong>high</strong> frequencies (8, 16 kHz); the <strong>apex</strong> is floppy and wide and responds to <strong>low</strong> frequencies (100, 200 Hz). A travelling wave peaks at the characteristic place of each frequency.</p><p><strong>Organ of Corti:</strong> <strong>inner hair cells detect</strong> (true sensory receptors, converting vibration to electrical signals); <strong>outer hair cells amplify</strong> and fine-tune the basilar membrane vibration (biological amplifier).</p><p><strong>Central pathway (ascending):</strong> auditory nerve → cochlear nucleus → superior olivary complex → inferior colliculus → medial geniculate body (thalamus) → auditory cortex. Each ear projects to <strong>both</strong> hemispheres, giving <strong>redundancy</strong> (one damaged side still leaves hearing) and <strong>localisation</strong> (the brain compares left and right signals).</p>"
  },
  {
   "id": "s3",
   "title": "Audiometry, hearing loss and treatment",
   "html": "<table><tr><th>Test</th><th>Route</th><th>What it tests</th></tr><tr><td><strong>Air conduction</strong></td><td>Headphones or insert earphones; outer ear → middle ear → inner ear → nerve, each ear separately</td><td>The whole system</td></tr><tr><td><strong>Bone conduction</strong></td><td>Vibrator on the mastoid or forehead; reaches the cochlea through the skull</td><td>Inner ear and nerve only (bypasses outer and middle ear)</td></tr></table><table><tr><th>Pattern</th><th>Type</th><th>Site and causes</th></tr><tr><td>Air ↓, bone normal</td><td><strong>Conductive</strong></td><td>Before the cochlea: wax (cerumen), otitis media (fluid), otosclerosis (stapes fixed)</td></tr><tr><td>Air ↓ and bone ↓ equally</td><td><strong>Sensorineural</strong></td><td>Cochlea or nerve: noise (destroys hair cells), presbycusis, ototoxic drugs (aminoglycosides, chemotherapy)</td></tr><tr><td>Both components</td><td><strong>Mixed</strong></td><td>Conductive plus sensorineural, e.g. otitis media with presbycusis</td></tr></table><p>The air-bone comparison is the key diagnostic tool. In conductive loss the cochlea works normally but sound arrives weakened; in sensorineural loss transmission is normal but neural conversion is impaired.</p><table><tr><th>Treatment</th><th>Principle</th></tr><tr><td><strong>Hearing aid</strong></td><td>Boosts only the poorly heard frequencies (e.g. high-pitched consonants s, f, t) and reduces background noise digitally; needs a partly functional cochlea; useful in <strong>mild to moderate sensorineural</strong> loss</td></tr><tr><td><strong>Cochlear implant</strong></td><td>Bypasses destroyed hair cells and stimulates the auditory nerve directly with electrical pulses</td></tr></table>"
  }
 ],
 "exam": [
  "Sound: mechanical wave; frequency = pitch, amplitude = loudness; c ≈ 343 m/s in air.",
  "Hearing range of pressure: 20 µPa to 20 Pa.",
  "dB = 20 log₁₀(P/20 µPa); +10 dB = 10× intensity ≈ 2× loudness.",
  "Weber-Fechner: perception is logarithmic.",
  "Best sensitivity 2-4 kHz; canal resonance 2.5-3 kHz.",
  "Middle ear: impedance matching, ×22 pressure; otherwise 99% reflected.",
  "Cochlea: base = high frequencies (stiff, narrow); apex = low (wide, floppy).",
  "Inner hair cells detect; outer hair cells amplify.",
  "Pathway: cochlear nucleus → olive → inferior colliculus → MGB → cortex; bilateral.",
  "Conductive: air ↓ bone normal. Sensorineural: both ↓. Aids vs cochlear implants."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Path of sound through the ear",
   "caption": "Air → mechanics → fluid → nerve. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"180\" y1=\"70\" x2=\"195\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"355\" y1=\"70\" x2=\"370\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"530\" y1=\"70\" x2=\"545\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"715\" y1=\"70\" x2=\"200\" y2=\"200\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"360\" y1=\"200\" x2=\"545\" y2=\"200\"/>",
   "parts": {
    "pinna": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"20\" y=\"40\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Pinna: collects,",
      "localises (HRTF)"
     ],
     "lx": 100,
     "ly": 68
    },
    "canal": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"195\" y=\"40\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Ear canal: resonance",
      "2.5-3 kHz"
     ],
     "lx": 275,
     "ly": 68
    },
    "drum": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"370\" y=\"40\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Eardrum + ossicles:",
      "×22 pressure"
     ],
     "lx": 450,
     "ly": 68
    },
    "coch": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"545\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Cochlea: basilar",
      "membrane tonotopy"
     ],
     "lx": 630,
     "ly": 68
    },
    "ihc": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"200\" y=\"170\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Inner hair cells:",
      "transduce"
     ],
     "lx": 280,
     "ly": 198
    },
    "ohc": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"380\" y=\"170\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Outer hair cells:",
      "amplify"
     ],
     "lx": 460,
     "ly": 198
    },
    "brain": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d9ecec\" x=\"545\" y=\"170\" width=\"180\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Nucleus → olive → colliculus",
      "→ MGB → cortex"
     ],
     "lx": 635,
     "ly": 198
    }
   },
   "arrows": {
    "pinna": [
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
    "canal": [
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
    "drum": [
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
    "coch": [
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
    "ihc": [
     {
      "t": [
       200,
       178
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "ohc": [
     {
      "t": [
       380,
       178
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "brain": [
     {
      "t": [
       545,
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
   "root": "Hearing",
   "branches": [
    [
     "Sound",
     [
      "343 m/s",
      "dB = 20 log(P/20 µPa)",
      "+10 dB = 10× intensity",
      "Weber-Fechner"
     ]
    ],
    [
     "Outer ear",
     [
      "Pinna: HRTF",
      "Canal: 2.5-3 kHz"
     ]
    ],
    [
     "Middle ear",
     [
      "Impedance matching",
      "×22 pressure"
     ]
    ],
    [
     "Cochlea",
     [
      "Base: high freq",
      "Apex: low freq",
      "IHC detect, OHC amplify"
     ]
    ],
    [
     "Pathway",
     [
      "Cochlear nucleus → olive",
      "→ colliculus → MGB → cortex"
     ]
    ],
    [
     "Hearing loss",
     [
      "Conductive: air ↓ only",
      "Sensorineural: both ↓",
      "Aids, implants"
     ]
    ]
   ]
  }
 },
 "mcqs": [
  {
   "q": "The speed of sound in air at 20 °C is about:",
   "options": [
    "343 m/s",
    "34 m/s",
    "1,500 m/s",
    "3 × 10⁸ m/s"
   ],
   "answer": 0,
   "why": "Sound is a mechanical wave; in air at 20 °C it travels at about 343 m/s. Its wavelength follows from λ = c / f.",
   "notes": [
    "",
    "Ten times too slow: sound travels at about 343 m/s in air at 20 °C.",
    "About 1,500 m/s is the speed of sound in water and soft tissue, not in air.",
    "3 × 10⁸ m/s is the speed of light, an electromagnetic wave; sound is a much slower mechanical wave."
   ],
   "tags": [
    "sound - speed in air"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "sound-speed-value",
    "sound-speed-medium",
    "sound-vs-light"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/03.webp",
     "lec": "Biophysics of hearing",
     "n": 3
    }
   ],
   "followUps": {}
  },
  {
   "q": "A 3,430 Hz tone travels through air at 20 °C, where c = 343 m/s. Its wavelength is about:",
   "options": [
    "10 m",
    "0.01 m",
    "0.1 m",
    "1 m"
   ],
   "answer": 2,
   "why": "λ = c / f = 343 m/s ÷ 3,430 Hz = 0.1 m.",
   "notes": [
    "λ = c / f gets shorter, not longer, as frequency rises: 343 / 3,430 = 0.1 m.",
    "That would need a frequency of 34,300 Hz: λ = 343 / 3,430 = 0.1 m.",
    "",
    "1 m is the wavelength of a 343 Hz tone; here the frequency is ten times higher."
   ],
   "tags": [
    "sound - wavelength calculation"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "wavelength-inverted",
    "wavelength-calc",
    null,
    "wavelength-calc"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/03.webp",
     "lec": "Biophysics of hearing",
     "n": 3
    }
   ],
   "followUps": {}
  },
  {
   "q": "Sound :",
   "options": [
    "Is an electromagnetic wave that also crosses a vacuum",
    "Is characterized by its frequency, amplitude and phase",
    "Has a wavelength equal to its speed divided by its frequency",
    "Is a mechanical wave that needs a medium to propagate",
    "Travels as air waves inside the cochlea"
   ],
   "answers": [
    1,
    2,
    3
   ],
   "multi": true,
   "why": "Sound is a mechanical wave propagating in a medium, characterized by frequency, amplitude and phase; λ = c / f. Inside the fluid-filled cochlea it can only travel as fluid waves.",
   "notes": [
    "Sound is a mechanical wave in a medium; it cannot cross a vacuum.",
    "",
    "",
    "",
    "The cochlea is completely filled with fluid, so sound travels there only as fluid waves."
   ],
   "tags": [
    "sound - physical nature"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "sound-electromagnetic",
    null,
    null,
    null,
    "cochlea-air-waves"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/03.webp",
     "lec": "Biophysics of hearing",
     "n": 3
    }
   ],
   "followUps": {}
  },
  {
   "q": "The perceived pitch of a sound depends mainly on its:",
   "options": [
    "Phase",
    "Frequency",
    "Speed of propagation",
    "Amplitude"
   ],
   "answer": 1,
   "why": "Frequency gives the pitch and amplitude gives the loudness; phase is the third property that characterizes the wave.",
   "notes": [
    "Phase is the third property of a sound wave; it does not set the pitch.",
    "",
    "Speed depends on the medium: 343 m/s in air for every pitch.",
    "Amplitude sets the loudness, not the pitch."
   ],
   "tags": [
    "sound - frequency and pitch"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "pitch-phase",
    null,
    "pitch-speed",
    "pitch-amplitude"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/03.webp",
     "lec": "Biophysics of hearing",
     "n": 3
    }
   ],
   "followUps": {}
  },
  {
   "q": "The human ear can detect sound pressures ranging from about:",
   "options": [
    "2 µPa to 2 Pa",
    "20 Pa to 20 kPa",
    "20 mPa to 200 Pa",
    "20 µPa to 20 Pa"
   ],
   "answer": 3,
   "why": "The ear detects pressures from about 20 µPa, the hearing threshold used as the dB reference, up to about 20 Pa: a millionfold range.",
   "notes": [
    "Ten times too low at both ends: the range runs from 20 µPa to 20 Pa.",
    "20 Pa is the top of the range, not the bottom; the threshold is 20 µPa.",
    "The threshold is a thousand times lower, 20 µPa, and the top is 20 Pa.",
    ""
   ],
   "tags": [
    "sound pressure - hearing range"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "pressure-range",
    "pressure-range",
    "pressure-range",
    null
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/04.webp",
     "lec": "Biophysics of hearing",
     "n": 4
    }
   ],
   "followUps": {}
  },
  {
   "q": "If the sound pressure reaching the eardrum doubles, the acoustic intensity:",
   "options": [
    "Is multiplied by four",
    "Is multiplied by 1.4",
    "Is multiplied by two",
    "Is multiplied by eight"
   ],
   "answer": 0,
   "why": "Acoustic intensity is proportional to the square of the pressure, so doubling the pressure gives 2² = 4 times the intensity.",
   "notes": [
    "",
    "1.4 is √2, the square root; intensity goes with the square of pressure.",
    "Intensity is not proportional to pressure but to its square: 2² = 4.",
    "That would be a cube law; intensity goes with the square of pressure: 2² = 4."
   ],
   "tags": [
    "sound intensity - pressure squared"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    "intensity-root",
    "intensity-linear-pressure",
    "intensity-cube"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/04.webp",
     "lec": "Biophysics of hearing",
     "n": 4
    }
   ],
   "followUps": {}
  },
  {
   "q": "In the decibel formula dB = 20 · log₁₀ (P / Pref), the reference pressure Pref is:",
   "options": [
    "20 Pa",
    "101 kPa",
    "20 µPa",
    "1 Pa"
   ],
   "answer": 2,
   "why": "Pref = 20 µPa, the threshold of human hearing, so a sound at the threshold is 0 dB.",
   "notes": [
    "20 Pa is the top of the hearing range; the reference is the threshold, 20 µPa.",
    "101 kPa is atmospheric pressure; Pref is the hearing threshold, 20 µPa.",
    "",
    "Pref is the hearing threshold, 20 µPa."
   ],
   "tags": [
    "decibel - reference pressure"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "dB-reference",
    "dB-reference-atm",
    null,
    "dB-reference"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/05.webp",
     "lec": "Biophysics of hearing",
     "n": 5
    }
   ],
   "followUps": {}
  },
  {
   "q": "A tone has a pressure 100 times the reference pressure of 20 µPa. Its sound level is:",
   "options": [
    "2 dB",
    "20 dB",
    "100 dB",
    "40 dB"
   ],
   "answer": 3,
   "why": "dB = 20 · log₁₀ (P / Pref) = 20 · log₁₀ 100 = 20 × 2 = 40 dB.",
   "notes": [
    "log₁₀ 100 = 2 must still be multiplied by 20: 40 dB.",
    "20 dB is a pressure ratio of 10: 20 · log₁₀ 10 = 20.",
    "The level is a logarithm, not the ratio itself: 20 · log₁₀ 100 = 40 dB.",
    ""
   ],
   "tags": [
    "decibel - calculation"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "dB-missing-factor",
    "dB-calc",
    "dB-not-log",
    null
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/05.webp",
     "lec": "Biophysics of hearing",
     "n": 5
    }
   ],
   "followUps": {}
  },
  {
   "q": "A sound level rises from 40 dB to 60 dB:",
   "options": [
    "The sound is perceived about four times as loud",
    "The sound is perceived about twenty times as loud",
    "The physical intensity is multiplied by 20",
    "The physical intensity is multiplied by 100"
   ],
   "answers": [
    0,
    3
   ],
   "multi": true,
   "why": "+10 dB is a tenfold increase in intensity and is perceived as about a doubling of loudness. +20 dB is therefore 10 × 10 = 100 times the intensity but only about 2 × 2 = 4 times the loudness.",
   "notes": [
    "",
    "Each +10 dB only about doubles loudness: +20 dB is about 2 × 2 = 4 times as loud.",
    "Each +10 dB multiplies intensity by 10, so +20 dB is 10 × 10 = 100, not 20.",
    ""
   ],
   "tags": [
    "decibel - intensity and loudness"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    null,
    "loudness-linear",
    "dB-additive",
    null
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/05.webp",
     "lec": "Biophysics of hearing",
     "n": 5
    },
    {
     "src": "files/slides/biophys1-hearing/08.webp",
     "lec": "Biophysics of hearing",
     "n": 8
    }
   ],
   "followUps": {}
  },
  {
   "q": "Loudness is best described as:",
   "options": [
    "A physical property of the sound wave",
    "A psychological response of the auditory system",
    "Another name for the sound pressure level",
    "The acoustic energy reaching the eardrum"
   ],
   "answer": 1,
   "why": "Loudness is the subjective perception of how strong a sound feels: a psychological response generated by the auditory system, not a physical property of the sound.",
   "notes": [
    "Loudness is not a physical property of the sound itself; it is how strong the sound feels.",
    "",
    "SPL is physical; two sounds at the same SPL can differ in loudness.",
    "Energy is a physical quantity; loudness is how the sound is perceived, not energy."
   ],
   "tags": [
    "loudness - definition"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "loudness-physical",
    null,
    "loudness-equals-SPL",
    "loudness-equals-SPL"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/04.webp",
     "lec": "Biophysics of hearing",
     "n": 4
    }
   ],
   "followUps": {}
  },
  {
   "q": "According to the Weber–Fechner law, the perception of loudness grows with stimulus intensity:",
   "options": [
    "Logarithmically",
    "With the square of intensity",
    "Linearly",
    "Exponentially"
   ],
   "answer": 0,
   "why": "Weber–Fechner: perception grows logarithmically with stimulus intensity; the brain compresses intensity, so 10 times the intensity feels only about twice as loud.",
   "notes": [
    "",
    "The square law links intensity to pressure, not perception to intensity.",
    "If perception were linear, 10 times the intensity would feel 10 times louder; it feels only about twice as loud.",
    "The brain compresses intensity; an exponential law would expand it."
   ],
   "tags": [
    "Weber-Fechner law"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "loudness-square",
    "loudness-linear",
    "loudness-exponential"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/08.webp",
     "lec": "Biophysics of hearing",
     "n": 8
    }
   ],
   "followUps": {}
  },
  {
   "q": "The human ear is most sensitive to frequencies of about:",
   "options": [
    "12–16 kHz",
    "200–400 Hz",
    "50–100 Hz",
    "2–4 kHz"
   ],
   "answer": 3,
   "why": "The ear hears best in the middle frequencies, 2,000 to 4,000 Hz, which correspond to speech and especially consonants; the ear canal's resonance at 2.5–3 kHz adds to this.",
   "notes": [
    "High frequencies such as these excite the base of the cochlea but are not where the ear hears best.",
    "The best sensitivity is ten times higher, at 2–4 kHz, the range of speech consonants.",
    "Low frequencies sound quieter than mid frequencies at the same SPL.",
    ""
   ],
   "tags": [
    "hearing - frequency sensitivity"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "sensitivity-high",
    "sensitivity-range",
    "sensitivity-low",
    null
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/09.webp",
     "lec": "Biophysics of hearing",
     "n": 9
    }
   ],
   "followUps": {}
  },
  {
   "q": "Three tones are played at the same level of 60 dB SPL: 50 Hz, 1,000 Hz and 3,000 Hz. Which statements are correct?",
   "options": [
    "The 50 Hz tone seems the loudest because low tones carry more energy",
    "All three seem equally loud because their SPL is equal",
    "The 50 Hz tone may seem the quietest",
    "The 3,000 Hz tone may seem the loudest"
   ],
   "answers": [
    2,
    3
   ],
   "multi": true,
   "why": "Equal SPL ≠ equal loudness. The ear is most sensitive at 2–4 kHz, so at 60 dB a 3,000 Hz tone may seem louder than a 1,000 Hz tone, and a 50 Hz tone may seem quieter.",
   "notes": [
    "At equal SPL the energy is the same; the ear is least sensitive to the low tone.",
    "Equal SPL does not mean equal loudness: perceived loudness depends on frequency.",
    "",
    ""
   ],
   "tags": [
    "loudness - equal SPL vs frequency"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "low-frequency-louder",
    "equal-SPL-equal-loudness",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/09.webp",
     "lec": "Biophysics of hearing",
     "n": 9
    }
   ],
   "followUps": {}
  },
  {
   "q": "The ear :",
   "options": [
    "Perceives sound in the inner ear",
    "Plays a major role in maintaining balance",
    "Has the ear canal as its sensory organ",
    "Transmits sound through the outer and middle ear",
    "Perceives sound in the middle ear"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "The ear is the organ of hearing and also plays a major role in balance. It has a sound-transmission system, the outer and middle ear, and a sensory-perception system, the inner ear.",
   "notes": [
    "",
    "",
    "The ear canal is a resonating tube of the transmission system; the sensory cells are in the cochlea.",
    "",
    "The middle ear belongs to the transmission system; perception is the inner ear's job."
   ],
   "tags": [
    "ear - transmission and perception"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    null,
    null,
    "canal-sensory",
    null,
    "middle-ear-perceives"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/12.webp",
     "lec": "Biophysics of hearing",
     "n": 12
    }
   ]
  },
  {
   "q": "The direction-dependent filtering of sound by the pinna, which tells the brain whether a sound comes from above, below, front or back, is called the:",
   "options": [
    "Ear canal resonance",
    "Impedance matching",
    "Head-related transfer function",
    "Tonotopic map"
   ],
   "answer": 2,
   "why": "The pinna collects sound, and its shape filters frequencies differently depending on direction. This pattern, the HRTF or head-related transfer function, helps the brain localise the source.",
   "notes": [
    "Canal resonance boosts 2.5–3 kHz whatever the direction; it does not encode direction.",
    "Impedance matching is the middle ear's job between air and cochlear fluid.",
    "",
    "The tonotopic map is the frequency-to-place layout of the basilar membrane."
   ],
   "tags": [
    "pinna - HRTF"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "HRTF-vs-resonance",
    "HRTF-vs-impedance",
    null,
    "HRTF-vs-tonotopy"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/13.webp",
     "lec": "Biophysics of hearing",
     "n": 13
    }
   ]
  },
  {
   "q": "Acting as a small resonating tube, the ear canal naturally amplifies frequencies around:",
   "options": [
    "2.5–3 kHz",
    "250–300 Hz",
    "8–16 kHz",
    "20–25 kHz"
   ],
   "answer": 0,
   "why": "A tube the length of the ear canal resonates around 2.5–3 kHz, the range of speech consonants, which is why the ear is most sensitive in this region.",
   "notes": [
    "",
    "Ten times too low: the canal's resonance is near 2.5–3 kHz.",
    "These high frequencies are coded at the cochlear base; the canal resonates near 2.5–3 kHz.",
    "20 kHz is the upper limit of human hearing, far above the canal's resonance."
   ],
   "tags": [
    "ear canal - resonance"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "canal-resonance",
    "canal-resonance",
    "canal-resonance"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/14.webp",
     "lec": "Biophysics of hearing",
     "n": 14
    }
   ],
   "followUps": {}
  },
  {
   "q": "The tympanic membrane:",
   "options": [
    "Amplifies the vibration of the basilar membrane",
    "Converts acoustic vibration into mechanical movement",
    "Filters sound by direction for localisation",
    "Converts sound vibration into electrical nerve signals"
   ],
   "answer": 1,
   "why": "The eardrum vibrates when sound hits it, and these vibrations become mechanical movements passed to the ossicles: the first step from sound to a mechanical, then neural, signal.",
   "notes": [
    "That is the outer hair cells' role.",
    "",
    "Directional filtering is done by the pinna.",
    "That is the inner hair cells' role, inside the cochlea."
   ],
   "tags": [
    "tympanic membrane - function"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "eardrum-amplifier",
    null,
    "eardrum-HRTF",
    "eardrum-transduction"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/15.webp",
     "lec": "Biophysics of hearing",
     "n": 15
    }
   ]
  },
  {
   "q": "The middle ear :",
   "options": [
    "Prevents the reflection of about 99% of the sound energy",
    "Transmits vibration from the stapes to the malleus",
    "Matches the acoustic impedance of air to that of the cochlear fluids",
    "Increases the pressure about 22 times before it enters the cochlea",
    "Analyses sound frequencies along its ossicles"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "Air and cochlear fluid have very different impedances: without compensation 99% of the energy would be reflected. The middle ear acts as a transformer: the ossicles, malleus → incus → stapes, form a lever and the pressure rises about 22 times.",
   "notes": [
    "",
    "The chain runs the other way: malleus → incus → stapes.",
    "",
    "",
    "Frequency analysis is done by the basilar membrane in the cochlea."
   ],
   "tags": [
    "middle ear - impedance matching"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "ossicle-order",
    null,
    null,
    "middle-ear-frequency"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/16.webp",
     "lec": "Biophysics of hearing",
     "n": 16
    },
    {
     "src": "files/slides/biophys1-hearing/17.webp",
     "lec": "Biophysics of hearing",
     "n": 17
    }
   ],
   "followUps": {}
  },
  {
   "q": "The cochlea :",
   "options": [
    "Is a snail-shaped organ with about 2.5 turns",
    "Contains the malleus, incus and stapes",
    "Is completely filled with fluid",
    "Is divided into two chambers by the basilar membrane"
   ],
   "answers": [
    0,
    2
   ],
   "multi": true,
   "why": "The cochlea is a coiled, snail-shaped organ of about 2.5 turns, completely filled with fluid, so sound inside it travels only as fluid waves.",
   "notes": [
    "",
    "The ossicles are in the middle ear.",
    "",
    "The cochlea has three fluid-filled chambers (scala vestibuli, media, tympani), not two."
   ],
   "tags": [
    "cochlea - anatomy"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "ossicles-in-cochlea",
    null,
    "cochlea-two-chambers"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/19.webp",
     "lec": "Biophysics of hearing",
     "n": 19
    }
   ]
  },
  {
   "q": "The cochlear chambers :",
   "options": [
    "The scala tympani houses the hair cells",
    "The scala vestibuli starts at the oval window",
    "The scala media contains endolymph and houses the organ of Corti",
    "The scala tympani ends at the round window",
    "The scala vestibuli is filled with endolymph"
   ],
   "answers": [
    1,
    2,
    3
   ],
   "multi": true,
   "why": "Three tubes run the whole length of the cochlea: scala vestibuli from the oval window, perilymph; scala media, endolymph and the organ of Corti; scala tympani to the round window, perilymph.",
   "notes": [
    "The hair cells are in the organ of Corti, in the scala media.",
    "",
    "",
    "",
    "The scala vestibuli holds perilymph; endolymph is in the scala media."
   ],
   "tags": [
    "cochlea - scalae and fluids"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "scala-corti",
    null,
    null,
    null,
    "scala-fluids"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/20.webp",
     "lec": "Biophysics of hearing",
     "n": 20
    }
   ]
  },
  {
   "q": "At the base of the cochlea, the basilar membrane is:",
   "options": [
    "Narrow and stiff, responding to low frequencies",
    "Wide and floppy, responding to low frequencies",
    "Wide and floppy, responding to high frequencies",
    "Narrow and stiff, responding to high frequencies"
   ],
   "answer": 3,
   "why": "The basilar membrane changes gradually: the base is stiff and narrow and responds to high frequencies such as 8 or 16 kHz; the apex is wide and floppy and responds to low ones such as 100 or 200 Hz.",
   "notes": [
    "A narrow, stiff membrane is tuned to high frequencies, not low ones.",
    "This is the apex, at the far end of the cochlea.",
    "Wide and floppy describes the apex, which responds to low frequencies.",
    ""
   ],
   "tags": [
    "basilar membrane - base"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "base-low",
    "base-apex-swap",
    "base-wide",
    null
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/21.webp",
     "lec": "Biophysics of hearing",
     "n": 21
    }
   ],
   "followUps": {}
  },
  {
   "q": "A pure 100 Hz tone produces a travelling wave that peaks on the basilar membrane:",
   "options": [
    "Near the base",
    "Equally along the whole length",
    "Near the apex",
    "Halfway along the cochlea"
   ],
   "answer": 2,
   "why": "Tonotopy: the travelling wave peaks at the place of the characteristic frequency. Low frequencies such as 100–200 Hz vibrate the wide, floppy apex; high frequencies vibrate the narrow, stiff base.",
   "notes": [
    "The base responds to high frequencies such as 8–16 kHz.",
    "Each frequency peaks at one precise place: that is tonotopy.",
    "",
    "Low frequencies such as 100 Hz peak at the far end, the apex."
   ],
   "tags": [
    "tonotopy - low frequency"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "low-freq-base",
    "no-tonotopy",
    null,
    "low-freq-middle"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/21.webp",
     "lec": "Biophysics of hearing",
     "n": 21
    },
    {
     "src": "files/slides/biophys1-hearing/23.webp",
     "lec": "Biophysics of hearing",
     "n": 23
    }
   ],
   "followUps": {}
  },
  {
   "q": "In the organ of Corti :",
   "options": [
    "Outer hair cells are the true sensory receptors",
    "Inner hair cells act as the biological amplifier",
    "Inner hair cells convert mechanical vibration into electrical signals",
    "Outer hair cells amplify and fine-tune the basilar membrane vibration"
   ],
   "answers": [
    2,
    3
   ],
   "multi": true,
   "why": "IHC = detect: inner hair cells transduce vibration into electrical signals for the brain and are the true receptors. OHC = amplify: outer hair cells amplify and fine-tune the basilar membrane's vibration.",
   "notes": [
    "The true sensory receptors are the inner hair cells.",
    "The amplifier is the outer hair cells: IHC detect, OHC amplify.",
    "",
    ""
   ],
   "tags": [
    "hair cells - inner vs outer"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "OHC-receptor",
    "IHC-amplify",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/24.webp",
     "lec": "Biophysics of hearing",
     "n": 24
    }
   ],
   "followUps": {}
  },
  {
   "q": "From the auditory nerve, the ascending auditory pathway runs:",
   "options": [
    "Cochlear nucleus → superior olivary complex → inferior colliculus → medial geniculate body → cortex",
    "Superior olivary complex → cochlear nucleus → inferior colliculus → medial geniculate body → cortex",
    "Cochlear nucleus → inferior colliculus → superior olivary complex → medial geniculate body → cortex",
    "Cochlear nucleus → superior olivary complex → superior colliculus → lateral geniculate body → cortex"
   ],
   "answer": 0,
   "why": "Auditory nerve → cochlear nucleus → superior olivary complex → inferior colliculus → medial geniculate body, the thalamic relay → auditory cortex.",
   "notes": [
    "",
    "The cochlear nucleus is the first station after the nerve.",
    "The olivary complex comes before the colliculus.",
    "The superior colliculus and the lateral geniculate body are visual relays; hearing uses the inferior colliculus and the medial geniculate body."
   ],
   "tags": [
    "auditory pathway - order"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "auditory-path-order",
    "auditory-path-order",
    "auditory-vs-visual-relay"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/25.webp",
     "lec": "Biophysics of hearing",
     "n": 25
    }
   ],
   "followUps": {}
  },
  {
   "q": "Because each ear sends signals to both sides of the brain:",
   "options": [
    "Sound localisation no longer needs the two ears",
    "The brain can locate a sound by comparing left and right signals",
    "Hearing is preserved if one side of the pathway is damaged",
    "A lesion of one auditory cortex makes the opposite ear deaf"
   ],
   "answers": [
    1,
    2
   ],
   "multi": true,
   "why": "Bilateral pathways give redundancy, since if one side is damaged the other still receives information, and localisation, since the brain compares left and right signals to find the direction of the source.",
   "notes": [
    "Localisation works because the brain compares the signals from the two sides.",
    "",
    "",
    "Bilateral wiring gives redundancy: the other side still receives the information."
   ],
   "tags": [
    "auditory pathway - bilateral"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "localisation-one-ear",
    null,
    null,
    "unilateral-lesion-deafness"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/27.webp",
     "lec": "Biophysics of hearing",
     "n": 27
    }
   ]
  },
  {
   "q": "In pure-tone audiometry :",
   "options": [
    "Air conduction tests the outer, middle and inner ear and the nerve",
    "Air conduction delivers tones to each ear separately through headphones",
    "Bone conduction bypasses the outer and middle ear",
    "Bone conduction is tested with insert earphones",
    "An abnormal air conduction places the problem in the middle ear"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "Air conduction, through headphones or insert earphones for each ear separately, tests the whole pathway, so on its own it does not locate the problem. Bone conduction, with a vibrator on the mastoid or forehead, reaches the cochlea through the skull and isolates inner ear and nerve function.",
   "notes": [
    "",
    "",
    "",
    "Bone conduction uses a vibrating oscillator on the mastoid or forehead.",
    "Air conduction tests the whole system, so an abnormal result could come from anywhere."
   ],
   "tags": [
    "audiometry - air and bone conduction"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    null,
    null,
    "bone-conduction-earphones",
    "air-conduction-localises"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/29.webp",
     "lec": "Biophysics of hearing",
     "n": 29
    }
   ]
  },
  {
   "q": "On audiometry, a patient's air-conduction thresholds are raised while bone-conduction thresholds are normal. The hearing loss is:",
   "options": [
    "Sensorineural",
    "Central",
    "Mixed",
    "Conductive"
   ],
   "answer": 3,
   "why": "Air ↓ with bone normal → conductive loss: the cochlea works, but the outer or middle ear does not transmit sound to it at full intensity.",
   "notes": [
    "Sensorineural loss lowers air and bone conduction equally.",
    "Bone conduction is normal, so the cochlea and nerve work; the block is before the cochlea.",
    "Mixed loss also lowers bone conduction, since a sensorineural part is present.",
    ""
   ],
   "tags": [
    "audiometry - conductive pattern"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "conductive-vs-SN",
    "conductive-vs-central",
    "conductive-vs-mixed",
    null
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/31.webp",
     "lec": "Biophysics of hearing",
     "n": 31
    }
   ],
   "followUps": {}
  },
  {
   "q": "A 72-year-old man hears poorly by both air and bone conduction, to the same degree. Which statements fit?",
   "options": [
    "The loss is sensorineural",
    "His sound transmission to the cochlea is impaired",
    "Presbycusis is a likely cause",
    "The problem lies in the outer or middle ear"
   ],
   "answers": [
    0,
    2
   ],
   "multi": true,
   "why": "Air ↓ and bone ↓ equally → sensorineural loss, inside the cochlea or nerve. Ageing, presbycusis, progressively reduces hair cell sensitivity; transmission is normal but neural processing is impaired.",
   "notes": [
    "",
    "In sensorineural loss sound transmission is normal; the neural conversion is impaired.",
    "",
    "Bone conduction bypasses the outer and middle ear and is also low, so the problem is in the cochlea or nerve."
   ],
   "tags": [
    "sensorineural loss - presbycusis"
   ],
   "level": "vignette",
   "sec": "s3",
   "miss": [
    null,
    "SN-transmission",
    null,
    "SN-located-middle-ear"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/31.webp",
     "lec": "Biophysics of hearing",
     "n": 31
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which of these cause a conductive hearing loss?",
   "options": [
    "Earwax blocking the ear canal",
    "Otosclerosis",
    "Prolonged noise exposure",
    "Otitis media",
    "Aminoglycoside treatment"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "Conductive loss is before the cochlea: wax blocks the canal, otitis media fills the middle ear with fluid, and otosclerosis blocks stapes movement. Noise, ageing and ototoxic drugs damage hair cells or nerve: sensorineural.",
   "notes": [
    "",
    "",
    "Noise destroys hair cells: a sensorineural loss.",
    "",
    "Aminoglycosides are ototoxic: they kill hair cells or damage the nerve, a sensorineural loss."
   ],
   "tags": [
    "conductive loss - causes"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    null,
    "noise-conductive",
    null,
    "ototoxic-conductive"
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/33.webp",
     "lec": "Biophysics of hearing",
     "n": 33
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which combination produces a mixed hearing loss?",
   "options": [
    "Aminoglycosides with noise exposure",
    "Otitis media with presbycusis",
    "Noise exposure with presbycusis",
    "Earwax with otosclerosis"
   ],
   "answer": 1,
   "why": "Mixed loss is a conductive problem plus a sensorineural one, as with otitis media and presbycusis together; each part usually needs its own treatment.",
   "notes": [
    "Both damage hair cells: sensorineural.",
    "",
    "Both are sensorineural problems, in the cochlea.",
    "Both are conductive problems, before the cochlea."
   ],
   "tags": [
    "mixed hearing loss"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "mixed-both-SN",
    null,
    "mixed-both-SN",
    "mixed-both-conductive"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/35.webp",
     "lec": "Biophysics of hearing",
     "n": 35
    }
   ]
  },
  {
   "q": "A cochlear implant :",
   "options": [
    "Stimulates the auditory nerve directly",
    "Amplifies sound for the remaining hair cells",
    "Needs a partly functional cochlea to work",
    "Bypasses the destroyed hair cells"
   ],
   "answers": [
    0,
    3
   ],
   "multi": true,
   "why": "When hair cells are destroyed, the cochlea cannot convert vibration into nerve activity. A cochlear implant bypasses them and stimulates the auditory nerve directly, so the brain receives electrical pulses.",
   "notes": [
    "",
    "Amplification for remaining hair cells is what a hearing aid does.",
    "A hearing aid needs a partly working cochlea; an implant is used when hair cells are destroyed.",
    ""
   ],
   "tags": [
    "cochlear implant"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "implant-amplifies",
    "implant-needs-cochlea",
    null
   ],
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/36.webp",
     "lec": "Biophysics of hearing",
     "n": 36
    }
   ],
   "followUps": {}
  },
  {
   "q": "Modern hearing aids :",
   "options": [
    "Boost the frequencies the patient hears poorly",
    "Bypass the inner ear like a cochlear implant",
    "Amplify the whole sound spectrum evenly",
    "Reduce background noise by digital processing",
    "Suit mild to moderate sensorineural loss"
   ],
   "answers": [
    0,
    3,
    4
   ],
   "multi": true,
   "why": "A hearing aid boosts only the poorly heard frequencies, such as high-pitched consonants s, f and t, and processes sound digitally to cut noise and highlight speech. It suits mild to moderate sensorineural loss, where some hair cells still work.",
   "notes": [
    "",
    "Hearing aids do not bypass the inner ear; they need a partly functional cochlea.",
    "They boost only the frequencies the audiogram shows are poorly heard.",
    "",
    ""
   ],
   "tags": [
    "hearing aids"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "aid-bypasses",
    "aid-whole-spectrum",
    null,
    null
   ],
   "followUps": {}
  },
  {
   "q": "Which element of the hearing chain is at the arrow?",
   "target": "pinna",
   "options": [
    "Ear canal",
    "Pinna",
    "Cochlea",
    "Middle ear"
   ],
   "answer": 1,
   "why": "Pinna. Captures sound and filters it by direction (head-related transfer function) to help localisation.",
   "notes": [
    "The ear canal is the box whose tube resonance boosts 2.5–3 kHz.",
    "",
    "The cochlea is the box where the basilar membrane sorts frequencies by place.",
    "The middle ear is the box of eardrum and ossicles that raises pressure about 22 times."
   ],
   "tags": [
    "hearing chain - overview diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "diagram-box",
    null,
    "diagram-box",
    "diagram-box"
   ],
   "followUps": {}
  },
  {
   "q": "Name the box the arrow points to.",
   "target": "canal",
   "options": [
    "Cochlea",
    "Ear canal",
    "Pinna",
    "Inner hair cells"
   ],
   "answer": 1,
   "why": "Ear canal. Tube resonance amplifies 2.5-3 kHz, the range of speech consonants.",
   "notes": [
    "The cochlea is the box where the basilar membrane sorts frequencies by place.",
    "",
    "The pinna is the box that collects sound and filters it by direction, the HRTF.",
    "Inner hair cells are the box of true receptors that transduce vibration."
   ],
   "tags": [
    "hearing chain - overview diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "diagram-box",
    null,
    "diagram-box",
    "diagram-box"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/14.webp",
     "lec": "Biophysics of hearing",
     "n": 14
    }
   ]
  },
  {
   "q": "What does the arrowed box stand for?",
   "target": "drum",
   "options": [
    "Central pathway",
    "Cochlea",
    "Middle ear",
    "Ear canal"
   ],
   "answer": 2,
   "why": "Middle ear. Eardrum and ossicles (malleus, incus, stapes) match air to fluid impedance, raising pressure ~22×; without it ~99% of energy would be reflected.",
   "notes": [
    "The central pathway is the box running from the cochlear nucleus to the cortex.",
    "The cochlea is the box where the basilar membrane sorts frequencies by place.",
    "",
    "The ear canal is the box whose tube resonance boosts 2.5–3 kHz."
   ],
   "tags": [
    "hearing chain - overview diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "diagram-box",
    "diagram-box",
    null,
    "diagram-box"
   ],
   "followUps": {}
  },
  {
   "q": "Which part of the diagram is at the arrow?",
   "target": "coch",
   "options": [
    "Outer hair cells",
    "Inner hair cells",
    "Middle ear",
    "Cochlea"
   ],
   "answer": 3,
   "why": "Cochlea. 2.5 turns; scala vestibuli and tympani (perilymph), scala media (endolymph); stiff narrow base = high frequencies, wide floppy apex = low.",
   "notes": [
    "Outer hair cells are the box of the biological amplifier.",
    "Inner hair cells are the box of true receptors that transduce vibration.",
    "The middle ear is the box of eardrum and ossicles that raises pressure about 22 times.",
    ""
   ],
   "tags": [
    "hearing chain - overview diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "diagram-box",
    "diagram-box",
    "diagram-box",
    null
   ],
   "followUps": {}
  },
  {
   "q": "Which label belongs at the arrow?",
   "target": "ihc",
   "options": [
    "Inner hair cells",
    "Pinna",
    "Middle ear",
    "Cochlea"
   ],
   "answer": 0,
   "why": "Inner hair cells. True sensory receptors converting vibration into nerve signals.",
   "notes": [
    "",
    "The pinna is the box that collects sound and filters it by direction, the HRTF.",
    "The middle ear is the box of eardrum and ossicles that raises pressure about 22 times.",
    "The cochlea is the box where the basilar membrane sorts frequencies by place."
   ],
   "tags": [
    "hearing chain - overview diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "diagram-box",
    "diagram-box",
    "diagram-box"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/24.webp",
     "lec": "Biophysics of hearing",
     "n": 24
    }
   ]
  },
  {
   "q": "Identify the box marked by the arrow.",
   "target": "ohc",
   "options": [
    "Pinna",
    "Inner hair cells",
    "Outer hair cells",
    "Ear canal"
   ],
   "answer": 2,
   "why": "Outer hair cells. Biological amplifier sharpening basilar membrane vibration.",
   "notes": [
    "The pinna is the box that collects sound and filters it by direction, the HRTF.",
    "Inner hair cells are the box of true receptors that transduce vibration.",
    "",
    "The ear canal is the box whose tube resonance boosts 2.5–3 kHz."
   ],
   "tags": [
    "hearing chain - overview diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "diagram-box",
    "diagram-box",
    null,
    "diagram-box"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/24.webp",
     "lec": "Biophysics of hearing",
     "n": 24
    }
   ]
  },
  {
   "q": "Which stage of the chain does the arrow mark?",
   "target": "brain",
   "options": [
    "Central pathway",
    "Cochlea",
    "Outer hair cells",
    "Ear canal"
   ],
   "answer": 0,
   "why": "Central pathway. Bilateral: redundancy and sound localisation.",
   "notes": [
    "",
    "The cochlea is the box where the basilar membrane sorts frequencies by place.",
    "Outer hair cells are the box of the biological amplifier.",
    "The ear canal is the box whose tube resonance boosts 2.5–3 kHz."
   ],
   "tags": [
    "hearing chain - overview diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "diagram-box",
    "diagram-box",
    "diagram-box"
   ],
   "followUps": {}
  },
  {
   "q": "A 70-year-old with fluid behind the eardrum has these thresholds in one ear: bone conduction raised to 30 dB, air conduction raised to 65 dB. Which conclusions are justified?",
   "options": [
    "The pattern is that of a mixed hearing loss",
    "The loss is purely sensorineural, since bone conduction is abnormal",
    "Clearing the fluid should bring both thresholds back to normal",
    "Part of the loss lies in the inner ear or the nerve",
    "Part of the loss lies before the cochlea"
   ],
   "answers": [
    0,
    3,
    4
   ],
   "multi": true,
   "why": "Bone conduction bypasses the outer and middle ear, so its 30 dB threshold shows a cochlear or neural part. Air conduction is a further 35 dB worse, which is a conductive part added in front of the cochlea. Both together make a mixed loss, as with middle ear fluid plus presbycusis.",
   "notes": [
    "",
    "A pure sensorineural loss raises air and bone thresholds equally; here air is 35 dB worse.",
    "Clearing it can only close the air-bone gap; the raised bone threshold would remain.",
    "",
    ""
   ],
   "miss": [
    null,
    "bone-abnormal-means-pure",
    "mixed-read-as-conductive",
    null,
    null
   ],
   "tags": [
    "clinical-case",
    "Mixed hearing loss - reading thresholds"
   ],
   "level": "application",
   "sec": "s3",
   "followUps": {
    "2": [
     {
      "q": "What does bone conduction audiometry test?",
      "options": [
       "The outer and middle ear only",
       "The whole system from pinna to nerve",
       "The inner ear and the nerve",
       "The eardrum mobility"
      ],
      "answer": 2,
      "why": "The vibrator drives the cochlea through the skull.",
      "notes": [
       "These are exactly what it bypasses.",
       "That is air conduction.",
       "",
       "The vibrator on the skull does not use the eardrum route."
      ],
      "tags": [
       "Bone conduction"
      ],
      "level": "recall"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/31.webp",
     "lec": "Biophysics of hearing",
     "n": 31
    }
   ]
  },
  {
   "q": "After a long aminoglycoside course, a man has a profound loss in both ears with air and bone thresholds equally raised. A powerful hearing aid gives him loud noise but almost no speech. Why might a cochlear implant help where the aid failed?",
   "options": [
    "It amplifies sound far more strongly than any hearing aid can do",
    "It replaces the ossicles and restores the transfer of pressure to the cochlea",
    "It bypasses the auditory nerve and sends the signal straight to the cortex",
    "It bypasses the lost hair cells and stimulates the auditory nerve directly"
   ],
   "answer": 3,
   "why": "Equal raising of air and bone thresholds points to a sensorineural loss, and aminoglycosides are ototoxic. A hearing aid only makes sound louder, so it needs a partly working cochlea. The implant turns sound into electrical pulses delivered to the nerve, skipping the destroyed hair cells.",
   "notes": [
    "More amplification still needs hair cells to turn vibration into nerve signals.",
    "His bone thresholds show the fault is not in the middle ear.",
    "The implant relies on a working nerve; its electrodes stimulate it.",
    ""
   ],
   "miss": [
    "implant-as-amplifier",
    "implant-as-middle-ear",
    "implant-skips-nerve",
    null
   ],
   "tags": [
    "clinical-case",
    "Hearing aid or cochlear implant"
   ],
   "level": "application",
   "sec": "s3",
   "followUps": {
    "0": [
     {
      "q": "Which finding would make a cochlear implant unlikely to work?",
      "options": [
       "Earwax in the canal",
       "Destruction of the cochlear hair cells",
       "Destruction of the auditory nerve",
       "A fixed stapes"
      ],
      "answer": 2,
      "why": "The implant stimulates the nerve, so the nerve must be able to carry the signal.",
      "notes": [
       "The signal does not travel through the canal.",
       "That is the very situation it is built for.",
       "",
       "The implant does not depend on the ossicles."
      ],
      "tags": [
       "Cochlear implant"
      ],
      "level": "understanding"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/36.webp",
     "lec": "Biophysics of hearing",
     "n": 36
    }
   ]
  },
  {
   "q": "A stroke destroys the auditory cortex of the left hemisphere. On pure-tone testing the patient still hears in both ears, although he now has trouble telling where sounds come from. What explains the preserved hearing?",
   "options": [
    "The inferior colliculus can replace the cortex for conscious hearing",
    "The right ear is wired only to the right cortex, which has been spared",
    "Each ear sends its signals to both hemispheres through the pathway",
    "Pure tones are analysed fully in the cochlea and need no brain pathway"
   ],
   "answer": 2,
   "why": "Beyond the cochlear nucleus the auditory pathway projects to both sides, so one intact hemisphere still receives both ears. This gives redundancy. Locating a sound relies on comparing the two sides, which suffers when part of the system is lost.",
   "notes": [
    "It is a relay on the way up to the thalamus and cortex, not a substitute for the cortex.",
    "Each ear reaches both hemispheres; an uncrossed wiring would not explain why both ears still hear.",
    "",
    "The cochlea sorts frequencies, but hearing a tone still needs the signal to reach the brain."
   ],
   "miss": [
    "colliculus-as-cortex",
    "uncrossed-pathway",
    null,
    "cochlea-is-enough"
   ],
   "tags": [
    "clinical-case",
    "Central auditory pathway"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "1": [
     {
      "q": "Which relay lies just before the auditory cortex?",
      "options": [
       "The inferior colliculus",
       "The cochlear nucleus",
       "The superior olivary complex",
       "The medial geniculate body"
      ],
      "answer": 3,
      "why": "The order is cochlear nucleus, superior olive, inferior colliculus, medial geniculate body, cortex.",
      "notes": [
       "It sends the signal on to the thalamus.",
       "It is the first relay.",
       "It comes early, after the cochlear nucleus.",
       ""
      ],
      "tags": [
       "Auditory pathway"
      ],
      "level": "recall"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/biophys1-hearing/27.webp",
     "lec": "Biophysics of hearing",
     "n": 27
    }
   ]
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>The decibel scale and what it feels like</strong>: <strong>dB = 20·log₁₀(P/P_ref)</strong> with <strong>P_ref = 20 µPa</strong>. <strong>+10 dB is ten times the intensity but only about twice as loud</strong>; +20 dB is <strong>100× the intensity, about four times as loud</strong> — the <strong>Weber-Fechner</strong> compression."
  },
  {
   "t": "note",
   "html": "<strong>Intensity goes as the square of the pressure</strong>, so <strong>doubling the pressure gives four times the intensity</strong>. And <strong>SPL is physical, loudness is perceptual</strong>: at 60 dB a 3 kHz tone sounds louder than a 50 Hz one."
  },
  {
   "t": "note",
   "html": "<strong>Why the ear peaks at 2 to 4 kHz</strong>: the <strong>ear canal resonates near 2.5 to 3 kHz</strong> — exactly the band of the <strong>speech consonants</strong>. The <strong>pinna</strong> filters by direction (HRTF), which is how the brain tells above from below and front from back."
  },
  {
   "t": "note",
   "html": "<strong>The middle ear exists for impedance matching</strong>: without it about <strong>99% of the energy would be reflected</strong> at the air-fluid boundary. The <strong>malleus → incus → stapes</strong> lever raises the pressure about <strong>22×</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Tonotopy</strong>: the <strong>base</strong> of the basilar membrane is <strong>stiff and narrow</strong> — <strong>high</strong> frequencies; the <strong>apex</strong> is <strong>floppy and wide</strong> — <strong>low</strong> frequencies. And in the organ of Corti the <strong>inner</strong> hair cells <strong>detect</strong> while the <strong>outer</strong> ones <strong>amplify and fine-tune</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>The air-bone comparison is the whole audiogram</strong>: <strong>air down, bone normal</strong> → <strong>conductive</strong>, the lesion <strong>before the cochlea</strong> (wax, otitis media, otosclerosis); <strong>both down equally</strong> → <strong>sensorineural</strong>, cochlea or nerve (noise, presbycusis, aminoglycosides); both components → <strong>mixed</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>Hearing aid against cochlear implant</strong>: the <strong>aid</strong> boosts the poorly heard frequencies and <strong>needs a partly functional cochlea</strong> — mild to moderate sensorineural loss; the <strong>implant</strong> <strong>bypasses the destroyed hair cells</strong> and stimulates the auditory nerve directly."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Physical properties of sound?",
   "back": "Mechanical wave; frequency (pitch), amplitude (loudness), phase; c ≈ 343 m/s in air; λ = c/f."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Decibel scale?",
   "back": "dB SPL = 20 log₁₀(P/20 µPa); +10 dB = 10× intensity ≈ perceived doubling; range 20 µPa-20 Pa."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Loudness and Weber-Fechner?",
   "back": "Loudness is subjective; perception grows logarithmically; ear most sensitive 2-4 kHz, so equal SPL ≠ equal loudness."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Roles of the outer ear?",
   "back": "Pinna: collection, directional filtering (HRTF). Canal: resonance 2.5-3 kHz. Eardrum: acoustic → mechanical."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Role of the middle ear?",
   "back": "Impedance matching air → fluid via ossicle lever; pressure ×22; prevents ~99% reflection."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Cochlear structure and tonotopy?",
   "back": "Scala vestibuli and tympani (perilymph), scala media (endolymph, organ of Corti); base stiff/narrow = high, apex wide/floppy = low."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Inner vs outer hair cells?",
   "back": "Inner: transduction (true receptors). Outer: amplification and tuning."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Central auditory pathway?",
   "back": "Auditory nerve → cochlear nucleus → superior olive → inferior colliculus → medial geniculate body → auditory cortex; bilateral."
  },
  {
   "id": "x8",
   "type": "text",
   "front": "Conductive vs sensorineural loss?",
   "back": "Conductive: air ↓, bone normal (wax, otitis media, otosclerosis). Sensorineural: both ↓ (noise, presbycusis, ototoxic drugs). Mixed: both."
  },
  {
   "id": "x9",
   "type": "text",
   "front": "Hearing aid vs cochlear implant?",
   "back": "Aid: amplifies poorly heard frequencies (mild-moderate sensorineural). Implant: stimulates the auditory nerve when hair cells are destroyed."
  },
  {
   "id": "img-pinna",
   "type": "image",
   "target": "pinna",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Pinna. Captures sound and filters it by direction (head-related transfer function) to help localisation."
  },
  {
   "id": "img-canal",
   "type": "image",
   "target": "canal",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Ear canal. Tube resonance amplifies 2.5-3 kHz, the range of speech consonants."
  },
  {
   "id": "img-drum",
   "type": "image",
   "target": "drum",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Middle ear. Eardrum and ossicles (malleus, incus, stapes) match air to fluid impedance, raising pressure ~22×; without it ~99% of energy would be reflected."
  },
  {
   "id": "img-coch",
   "type": "image",
   "target": "coch",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Cochlea. 2.5 turns; scala vestibuli and tympani (perilymph), scala media (endolymph); stiff narrow base = high frequencies, wide floppy apex = low."
  },
  {
   "id": "img-ihc",
   "type": "image",
   "target": "ihc",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Inner hair cells. True sensory receptors converting vibration into nerve signals."
  },
  {
   "id": "img-ohc",
   "type": "image",
   "target": "ohc",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Outer hair cells. Biological amplifier sharpening basilar membrane vibration."
  },
  {
   "id": "img-brain",
   "type": "image",
   "target": "brain",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Central pathway. Bilateral: redundancy and sound localisation."
  }
 ],
 "deeper": [
  {
   "title": "Why the middle ear is needed",
   "html": "<p>Sound in air carries little pressure but lots of movement; cochlear fluid needs high pressure to move. Sending airborne sound straight into fluid would reflect almost all the energy, as happens when you shout at a swimming pool. The large eardrum funnels force onto the tiny stapes footplate and the ossicle lever adds leverage, multiplying pressure about 22 times.</p><p class='src'>Source: the lecture's middle ear function slide.</p>"
  },
  {
   "title": "Why air vs bone conduction pinpoints the problem",
   "html": "<p>Bone conduction vibrates the skull and reaches the cochlea directly, skipping the outer and middle ear. If a patient hears poorly through headphones but normally through bone, the cochlea works and the block is in transmission (conductive). If both are equally poor, the cochlea or nerve is damaged (sensorineural).</p><p class='src'>Source: the lecture's audiometry slides.</p>"
  }
 ],
 "resources": [
  {
   "title": "How do we hear? (NIDCD)",
   "url": "https://www.nidcd.nih.gov/health/how-do-we-hear",
   "kind": "Article",
   "why": "The ear and hearing explained.",
   "note": ""
  },
  {
   "title": "Hearing loss (NHS)",
   "url": "https://www.nhs.uk/conditions/hearing-loss/",
   "kind": "Article",
   "why": "Types, causes, hearing aids and implants.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "How do we hear? (NIDCD)",
   "url": "https://www.nidcd.nih.gov/health/how-do-we-hear"
  },
  {
   "name": "Hearing loss (NHS)",
   "url": "https://www.nhs.uk/conditions/hearing-loss/"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 0.02,
  "target": 39,
  "styleNote": "June 2023 exam style: a short stem ending in ' :', five statements, choose all, often three right. Only one item of that exam touched sound, on ultrasound, which these slides do not teach. Wrong lines here swap base and apex, inner and outer hair cells, conductive and sensorineural causes, intensity and loudness, or treat a dB step as additive; short calculations use λ = c / f and dB = 20 log₁₀ (P / 20 µPa)."
 }
};
SINA.lectures["biophys1-ir-applications"] = {
 "id": "biophys1-ir-applications",
 "subject": "biophys1",
 "group": "Ionising radiation",
 "title": "Medical applications of ionising radiation",
 "sourceFile": "Ionizing radiations applications in medical sector (Biophysics, Pr. Hasnae Guerrouj, 2025-26)",
 "sourceUrl": "https://drive.google.com/file/d/1_IVGczsC6SnQoJnnFcBzcSeu5Ff1a9EN/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Uses at a glance",
   "html": "<ul><li><strong>Diagnosis</strong>: <strong>X-rays in radiology</strong>, imaging by attenuation (radiography, CT). <strong>Gamma rays in nuclear medicine</strong>, imaging by emission: <strong>scintigraphy</strong> (single photon, gamma camera: thyroid, bone, kidney, heart, lung, brain, parathyroid) and <strong>PET</strong> (two photons).</li><li><strong>Therapy</strong>: external radiotherapy (source outside), <strong>brachytherapy</strong> (source inside), <strong>targeted radionuclide therapy</strong> (β⁻ or α emitters), interventional radiology (X-ray guided).</li></ul>"
  },
  {
   "id": "s1",
   "title": "Radiology and X-rays",
   "html": "<ul><li><strong>1895</strong>: Wilhelm <strong>Röntgen</strong> discovers X-rays (his wife's hand). July 1896: first X-ray treatment. <strong>1972</strong>: <strong>Hounsfield</strong> introduces CT. 1980s helical CT, late 1990s multi-detector CT with 3D volumes.</li><li><strong>X-ray tube</strong> (Coolidge tube): high vacuum glass tube. <strong>Cathode</strong>: heated <strong>tungsten filament</strong> emits electrons. High voltage accelerates them. <strong>Anode</strong> target emits X-rays. Diagnostic voltages about 40 to 150 kV.</li><li>Operator-set parameters: <strong>voltage (kV)</strong> and <strong>charge</strong> (number of electrons). The anode Z is fixed by the maker.</li><li>Attenuation depends on tissue <strong>density, nature (atomic number), thickness</strong> and beam energy.</li><li><strong>Bone</strong> (P 15, Ca 20): high attenuation, <strong>white, opacity</strong>. <strong>Air</strong> (lungs, sinuses, gut): low attenuation, <strong>black, radiolucency</strong>. Fat dark grey, soft tissue and water light grey, metal brilliant white.</li><li><strong>Contrast agents</strong>: <strong>iodine</strong> for vessels, <strong>barium sulfate</strong> for the digestive tract.</li><li>Detection: <strong>film</strong> (Ag⁺ reduced to black metallic silver) or <strong>digital detectors</strong> (better signal to noise, reconstruction, archiving, remote access).</li><li><strong>CT</strong>: multi-slice scanner, 3D, fine sections. <strong>Hounsfield units</strong>: bone +1000, water 0, air −1000. Good spatial resolution and fast, but irradiating.</li></ul>"
  },
  {
   "id": "s2",
   "title": "Nuclear medicine",
   "html": "<ul><li>A <strong>radiopharmaceutical</strong> is given, usually IV (iodine-131 orally, gases by inhalation). It emits <strong>gamma rays</strong> detected by a <strong>gamma camera</strong>: the image is a <strong>scintigraphy</strong>, showing where the tracer goes.</li><li>A radiopharmaceutical = <strong>tracer (vector)</strong>, a molecule with a physiological function that carries it to the organ, + <strong>marker</strong>, the gamma-emitting radionuclide. Some markers work alone (iodine-131 or 123, thallium-201). Examples: <strong>MAG3-Tc99m</strong> for kidney, <strong>MDP-Tc99m</strong> for bone. Prepared in a shielded, ventilated hot lab under aseptic and radiation protection rules.</li><li><strong>SPECT</strong>: gamma camera with two heads making tomography. <strong>SPECT-CT</strong> fuses functional and anatomical images.</li><li><strong>PET</strong>: β⁺ annihilation gives <strong>two 511 keV photons at 180°</strong>, detected in coincidence by a ring of detectors. β⁺ emitters: <strong>FDG-F18</strong>, O-15 (2 min), N-13 (10 min), C-11 (20 min).</li><li><strong>FDG</strong>: deoxyglucose labelled with <strong>fluorine-18 (half-life 110 min)</strong>, made in a cyclotron. Taken up by sugar-hungry cancer cells. PET-CT for cancer staging, recurrence and treatment response (lymphoma, lung, digestive, breast, ovary).</li></ul>"
  },
  {
   "id": "s3",
   "title": "Targeted radionuclide therapy",
   "html": "<ul><li>Uses high-energy <strong>β⁻ and α emitters</strong> (MeV) with <strong>short range in tissue</strong>. About 5 to 10% of indications.</li><li><strong>Radiosynoviorthesis</strong>: yttrium-90, rhenium-186 or erbium-169 colloids injected into a joint destroy the synovium.</li><li>Hepatocellular carcinoma: <strong>¹³¹I-lipiodol</strong> embolisation.</li><li><strong>Iodine-131</strong>: hyperthyroidism and thyroid cancer, using the thyroid's iodine uptake.</li><li>Bone metastases: <strong>radium-223</strong>, strontium-89, samarium-153.</li><li><strong>Radioimmunotherapy</strong>: yttrium-90 anti-CD20 antibody (Zevalin) for relapsed follicular non-Hodgkin lymphoma.</li></ul>"
  },
  {
   "id": "s4",
   "title": "Radiotherapy",
   "html": "<ul><li>Delivers a precise dose to the tumour and its extensions (<strong>target volume</strong>), killing cancer cells through <strong>DNA damage</strong> while sparing healthy tissue.</li><li>Radiations: X and gamma photons, electrons, neutrons, protons, alpha particles, 10 keV to 200 MeV. Sources: conventional units, <strong>linear accelerators</strong>, telegammatherapy, brachytherapy sources.</li><li><strong>External</strong> radiotherapy is the most used. <strong>Brachytherapy</strong>: sources placed in or near the tumour (uterus, prostate) for a limited time.</li><li>Choice depends on tumour type, site, size, stage, general condition and symptoms.</li><li><strong>Curative</strong> (eradicate the tumour), <strong>palliative</strong> (slow progression), <strong>symptomatic</strong> (relieve pain, for example bone metastases).</li></ul>"
  }
 ],
 "exam": [
  "Radiology: attenuation. Nuclear medicine: emission.",
  "Röntgen 1895, Hounsfield CT 1972.",
  "Tube: tungsten cathode, high voltage, anode.",
  "Bone white, air black. Iodine vessels, barium gut.",
  "HU: bone +1000, water 0, air −1000.",
  "Radiopharmaceutical = tracer + marker. Tc99m-MDP bone.",
  "PET: two 511 keV photons at 180°. FDG F-18, 110 min.",
  "I-131 thyroid, Ra-223 bone metastases.",
  "Radiotherapy: curative, palliative, symptomatic."
 ],
 "mcqs": [
  {
   "q": "Radiology images are formed by:",
   "options": [
    "Attenuation of X-rays passing through the body",
    "Gamma emission from the patient",
    "β⁺ annihilation",
    "Magnetic resonance"
   ],
   "why": "Nuclear medicine uses emission.",
   "tags": [
    "overview"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-ir-applications/03.webp",
     "lec": "IR applications",
     "n": 3
    },
    {
     "src": "files/slides/biophys1-ir-applications/04.webp",
     "lec": "IR applications",
     "n": 4
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Nuclear medicine.",
    "PET.",
    "Not ionising."
   ]
  },
  {
   "q": "In brachytherapy, the radioactive source is:",
   "options": [
    "Placed inside the body",
    "Outside the patient",
    "Injected as FDG",
    "An X-ray tube"
   ],
   "why": "In or near the tumour.",
   "tags": [
    "overview"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-ir-applications/05.webp",
     "lec": "IR applications",
     "n": 5
    },
    {
     "src": "files/slides/biophys1-ir-applications/58.webp",
     "lec": "IR applications",
     "n": 58
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "External radiotherapy.",
    "Diagnosis.",
    "Radiology."
   ]
  },
  {
   "q": "X-rays were discovered in 1895 by:",
   "options": [
    "Wilhelm Röntgen",
    "Hounsfield",
    "Marie Curie",
    "Becquerel"
   ],
   "why": "He imaged his wife's hand.",
   "tags": [
    "history"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/biophys1-ir-applications/07.webp",
     "lec": "IR applications",
     "n": 7
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "CT in 1972.",
    "Radioactivity work.",
    "Radioactivity."
   ]
  },
  {
   "q": "In the X-ray tube, electrons are produced by:",
   "options": [
    "A heated tungsten filament at the cathode",
    "The anode target",
    "The vacuum",
    "The detector"
   ],
   "why": "Accelerated by high voltage to the anode.",
   "tags": [
    "tube"
   ],
   "level": "understanding",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/biophys1-ir-applications/10.webp",
     "lec": "IR applications",
     "n": 10
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Emits X-rays.",
    "No.",
    "No."
   ]
  },
  {
   "q": "The operator-dependent parameters of an X-ray exposure are:",
   "options": [
    "Voltage in kV and charge",
    "Anode atomic number",
    "Tube glass type",
    "Room temperature"
   ],
   "why": "Z is fixed by the maker.",
   "tags": [
    "tube"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/biophys1-ir-applications/11.webp",
     "lec": "IR applications",
     "n": 11
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Fixed.",
    "No.",
    "No."
   ]
  },
  {
   "q": "Bone appears white on a radiograph because:",
   "options": [
    "It has a high density and atomic number and absorbs more X-rays",
    "It absorbs fewer X-rays",
    "It contains air",
    "It emits gamma rays"
   ],
   "why": "Opacity.",
   "tags": [
    "attenuation"
   ],
   "level": "understanding",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/biophys1-ir-applications/13.webp",
     "lec": "IR applications",
     "n": 13
    },
    {
     "src": "files/slides/biophys1-ir-applications/14.webp",
     "lec": "IR applications",
     "n": 14
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Radiolucency.",
    "No.",
    "No."
   ]
  },
  {
   "q": "For radiography of the digestive tract the contrast agent is:",
   "options": [
    "Barium sulfate",
    "Iodine",
    "FDG",
    "Technetium"
   ],
   "why": "Iodine for vessels.",
   "tags": [
    "contrast"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/biophys1-ir-applications/17.webp",
     "lec": "IR applications",
     "n": 17
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Vessels.",
    "PET.",
    "Scintigraphy."
   ]
  },
  {
   "q": "On the Hounsfield scale, water is:",
   "options": [
    "0 HU",
    "+1000 HU",
    "−1000 HU",
    "+100 HU"
   ],
   "why": "Bone +1000, air −1000.",
   "tags": [
    "CT"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/biophys1-ir-applications/23.webp",
     "lec": "IR applications",
     "n": 23
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Bone.",
    "Air.",
    "No."
   ]
  },
  {
   "q": "On a radiographic film, the black areas are due to:",
   "options": [
    "Metallic silver from reduced Ag⁺",
    "Bromine",
    "Unexposed film",
    "Barium"
   ],
   "why": "Ag⁺ + e⁻ → Ag.",
   "tags": [
    "film"
   ],
   "level": "understanding",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/biophys1-ir-applications/18.webp",
     "lec": "IR applications",
     "n": 18
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "No.",
    "Stays clear.",
    "No."
   ]
  },
  {
   "q": "A radiopharmaceutical is made of:",
   "options": [
    "A tracer carrying a radioactive marker",
    "Only a stable molecule",
    "An X-ray tube",
    "A contrast agent"
   ],
   "why": "The tracer targets the organ.",
   "tags": [
    "NM"
   ],
   "level": "understanding",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/biophys1-ir-applications/34.webp",
     "lec": "IR applications",
     "n": 34
    },
    {
     "src": "files/slides/biophys1-ir-applications/38.webp",
     "lec": "IR applications",
     "n": 38
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "No.",
    "No.",
    "Radiology."
   ]
  },
  {
   "q": "Bone scintigraphy uses:",
   "options": [
    "MDP-Tc99m",
    "MAG3-Tc99m",
    "FDG-F18",
    "Barium"
   ],
   "why": "MAG3 for kidney.",
   "tags": [
    "NM"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/biophys1-ir-applications/34.webp",
     "lec": "IR applications",
     "n": 34
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Kidney.",
    "PET.",
    "Radiology."
   ]
  },
  {
   "q": "PET detects:",
   "options": [
    "Two 511 keV photons emitted at 180° from β⁺ annihilation",
    "A single gamma photon",
    "X-rays transmitted through the body",
    "α particles"
   ],
   "why": "Coincidence detection.",
   "tags": [
    "PET"
   ],
   "level": "understanding",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/biophys1-ir-applications/43.webp",
     "lec": "IR applications",
     "n": 43
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Scintigraphy.",
    "Radiology.",
    "No."
   ]
  },
  {
   "q": "The half-life of fluorine-18 is about:",
   "options": [
    "110 minutes",
    "8 days",
    "2 minutes",
    "6 hours"
   ],
   "why": "Made in a cyclotron.",
   "tags": [
    "FDG"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/biophys1-ir-applications/45.webp",
     "lec": "IR applications",
     "n": 45
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Iodine-131.",
    "Oxygen-15.",
    "Not on the slide."
   ]
  },
  {
   "q": "FDG accumulates in tumours because:",
   "options": [
    "Cancer cells take up large amounts of glucose",
    "It binds calcium",
    "It is a contrast agent",
    "It emits X-rays"
   ],
   "why": "Glucose analogue.",
   "tags": [
    "FDG"
   ],
   "level": "understanding",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/biophys1-ir-applications/45.webp",
     "lec": "IR applications",
     "n": 45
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
   "q": "SPECT-CT is useful because it:",
   "options": [
    "Fuses functional and anatomical images",
    "Avoids all radiation",
    "Uses positrons",
    "Replaces the gamma camera"
   ],
   "why": "Better diagnostic accuracy.",
   "tags": [
    "SPECT-CT"
   ],
   "level": "understanding",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/biophys1-ir-applications/40.webp",
     "lec": "IR applications",
     "n": 40
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Both irradiate.",
    "PET.",
    "It uses one."
   ]
  },
  {
   "q": "Targeted radionuclide therapy uses β⁻ and α emitters because they:",
   "options": [
    "Have a very short range in tissue",
    "Penetrate deeply",
    "Are photons",
    "Are not ionising"
   ],
   "why": "Dose stays local.",
   "tags": [
    "TRT"
   ],
   "level": "understanding",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/biophys1-ir-applications/50.webp",
     "lec": "IR applications",
     "n": 50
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
   "q": "Iodine-131 therapy is used for:",
   "options": [
    "Hyperthyroidism and thyroid cancer",
    "Bone fractures",
    "Lung infection",
    "Anaemia"
   ],
   "why": "Uses the thyroid's iodine uptake.",
   "tags": [
    "TRT"
   ],
   "level": "recall",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/biophys1-ir-applications/52.webp",
     "lec": "IR applications",
     "n": 52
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
   "q": "Which treats bone metastases?",
   "options": [
    "Radium-223",
    "Iodine-131 lipiodol",
    "Yttrium-90 Zevalin",
    "Technetium-99m"
   ],
   "why": "Also strontium-89 and samarium-153.",
   "tags": [
    "TRT"
   ],
   "level": "recall",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/biophys1-ir-applications/52.webp",
     "lec": "IR applications",
     "n": 52
    },
    {
     "src": "files/slides/biophys1-ir-applications/53.webp",
     "lec": "IR applications",
     "n": 53
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Liver.",
    "Lymphoma.",
    "Diagnostic."
   ]
  },
  {
   "q": "Radiotherapy kills cancer cells mainly through:",
   "options": [
    "DNA damage in their nuclei",
    "Heating the tumour",
    "Blocking blood flow",
    "Hormone effects"
   ],
   "why": "Inhibits division.",
   "tags": [
    "radiotherapy"
   ],
   "level": "recall",
   "sec": "s4",
   "slides": [
    {
     "src": "files/slides/biophys1-ir-applications/56.webp",
     "lec": "IR applications",
     "n": 56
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
   "q": "Radiotherapy for pain from bone metastases is:",
   "options": [
    "Symptomatic",
    "Curative",
    "Diagnostic",
    "Brachytherapy only"
   ],
   "why": "Palliative slows progression, curative eradicates.",
   "tags": [
    "radiotherapy"
   ],
   "level": "understanding",
   "sec": "s4",
   "slides": [
    {
     "src": "files/slides/biophys1-ir-applications/60.webp",
     "lec": "IR applications",
     "n": 60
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
   "front": "Radiology vs NM?",
   "back": "Attenuation of X-rays vs emission of gamma rays."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "X-ray tube?",
   "back": "Tungsten cathode, high voltage, anode target."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Contrast agents?",
   "back": "Iodine vessels, barium gut."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Hounsfield units?",
   "back": "Bone +1000, water 0, air −1000."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Radiopharmaceutical?",
   "back": "Tracer + marker. MDP-Tc99m bone, MAG3 kidney."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "PET?",
   "back": "Two 511 keV photons at 180°."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "FDG?",
   "back": "F-18, 110 min, glucose uptake."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "TRT examples?",
   "back": "I-131 thyroid, Ra-223 bone, Y-90 Zevalin lymphoma."
  },
  {
   "id": "x8",
   "type": "text",
   "front": "Radiotherapy aims?",
   "back": "Curative, palliative, symptomatic."
  }
 ],
 "deeper": [],
 "resources": [],
 "checks": [],
 "sources": [],
 "verified": "15 Dec 2026",
 "examProfile": {
  "weight": 0,
  "target": 20,
  "styleNote": "Single-answer and choose-all questions on the slide content."
 }
};
SINA.lectures["biophys1-hearing-exercises"] = {
 "id": "biophys1-hearing-exercises",
 "subject": "biophys1",
 "group": "Senses",
 "title": "Hearing exercises: biophysics of sound and the ear",
 "sourceFile": "Hearing exercises with answers (Biophysics, Pr. H. Guerrouj, 2025-26)",
 "sourceUrl": "https://drive.google.com/file/d/1XPsaRH8GLrthzAaSRaTWUfj6I9OpSCzQ/view?usp=drivesdk",
 "buildNote": "<strong>The professor's hearing exercises, with the professor's answer key.</strong> The notes on each option are added to explain the key.",
 "summary": [
  {
   "id": "s0",
   "title": "What the exercises cover",
   "html": "<ul><li>Sound is a <strong>mechanical wave</strong> that needs a material medium. <strong>Pitch</strong> depends on <strong>frequency</strong>.</li><li>The ear detects pressures from <strong>20 µPa to 20 Pa</strong>. Intensity ∝ pressure², so <strong>doubling pressure quadruples intensity</strong>. The reference 0 dB is 20 µPa. <strong>+10 dB = 10 × intensity</strong>.</li><li><strong>Weber-Fechner</strong>: loudness grows roughly <strong>logarithmically</strong>: 10 × intensity feels about twice as loud.</li><li>Best sensitivity <strong>2,000 to 4,000 Hz</strong>. The pinna captures and filters sound (HRTF). The ear canal resonates around <strong>2.5 to 3 kHz</strong>, boosting speech.</li><li>Middle ear: <strong>impedance matching</strong> air to fluid, ossicle lever, pressure at the oval window about <strong>22 ×</strong>.</li><li>Cochlea: three fluid-filled scalae, <strong>perilymph and endolymph</strong>. Basilar membrane: <strong>narrow and stiff at the base (high frequencies)</strong>, wide and floppy at the apex.</li><li>Bilateral pathways send each ear to both sides of the brain. <strong>Air conduction</strong> tests the whole ear through earphones. <strong>Bone conduction</strong> uses a vibrator on the mastoid or forehead and bypasses outer and middle ear.</li><li><strong>Conductive loss</strong>: lesion before the cochlea, air conduction down, bone normal. Hearing aids amplify by audiogram. <strong>Cochlear implants stimulate the auditory nerve</strong> when hair cells are badly damaged.</li></ul>"
  }
 ],
 "exam": [
  "Pitch = frequency.",
  "20 µPa to 20 Pa. 2 × pressure = 4 × intensity.",
  "+10 dB = 10 × intensity, feels about 2 × loud.",
  "Best 2-4 kHz. Canal resonance 2.5-3 kHz.",
  "Ossicles: about 22 × pressure gain.",
  "Base: narrow, stiff, high frequencies.",
  "Conductive loss: air down, bone normal."
 ],
 "mcqs": [
  {
   "q": "Sound in physics is:",
   "options": [
    "A mechanical wave propagating in a medium",
    "A mechanical wave that needs a material medium",
    "An electromagnetic wave in vacuum",
    "A chemical reaction in the cochlea"
   ],
   "why": "It cannot travel in vacuum.",
   "tags": [
    "sound"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-hearing-exercises/01.webp",
     "lec": "Hearing exercises",
     "n": 1
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Key: true.",
    "Key: true.",
    "Light, not sound.",
    "No."
   ]
  },
  {
   "q": "The physical quantity that mainly sets the pitch of a sound is:",
   "options": [
    "Frequency",
    "Amplitude",
    "Intensity",
    "Phase"
   ],
   "why": "Amplitude and intensity set loudness.",
   "tags": [
    "pitch"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-hearing-exercises/01.webp",
     "lec": "Hearing exercises",
     "n": 1
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Loudness.",
    "Loudness.",
    "No."
   ]
  },
  {
   "q": "Which are true about sound pressure and intensity?",
   "options": [
    "The ear detects pressures from 20 µPa to 20 Pa",
    "Doubling pressure quadruples intensity",
    "Intensity is inversely proportional to pressure squared",
    "0 dB corresponds to 2 Pa"
   ],
   "why": "Intensity is proportional to pressure squared. 0 dB is 20 µPa.",
   "tags": [
    "pressure"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-hearing-exercises/01.webp",
     "lec": "Hearing exercises",
     "n": 1
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Key: true.",
    "Key: true.",
    "Proportional, not inverse.",
    "20 µPa."
   ]
  },
  {
   "q": "Regarding the decibel scale:",
   "options": [
    "The hearing reference threshold in air is 20 µPa",
    "+10 dB is a tenfold increase in intensity",
    "+10 dB is a tenfold increase in pressure",
    "SPL is a frequency"
   ],
   "why": "+20 dB is tenfold pressure.",
   "tags": [
    "decibel"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-hearing-exercises/01.webp",
     "lec": "Hearing exercises",
     "n": 1
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Key: true.",
    "Key: true.",
    "That is +20 dB.",
    "A level in dB."
   ]
  },
  {
   "q": "By the Weber-Fechner law:",
   "options": [
    "Loudness grows roughly logarithmically with intensity",
    "10 × the intensity feels about twice as loud",
    "Loudness grows linearly with intensity",
    "10 × the intensity feels exactly 10 × louder"
   ],
   "why": "Perception is logarithmic.",
   "tags": [
    "Weber-Fechner"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-hearing-exercises/01.webp",
     "lec": "Hearing exercises",
     "n": 1
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Key: true.",
    "Key: true.",
    "No.",
    "No."
   ]
  },
  {
   "q": "The human ear is most sensitive to:",
   "options": [
    "2,000 to 4,000 Hz",
    "20 to 100 Hz",
    "200 to 500 Hz",
    "10,000 to 20,000 Hz"
   ],
   "why": "Where the canal resonance and speech sounds lie.",
   "tags": [
    "sensitivity"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-hearing-exercises/01.webp",
     "lec": "Hearing exercises",
     "n": 1
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Less sensitive.",
    "Less sensitive.",
    "Less sensitive."
   ]
  },
  {
   "q": "Functions of the pinna include:",
   "options": [
    "Capturing sound",
    "Frequency-dependent filtering, HRTF",
    "Converting sound into nerve signals",
    "Equalising middle ear pressure"
   ],
   "why": "Transduction is cochlear, pressure equalisation is the Eustachian tube.",
   "tags": [
    "pinna"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-hearing-exercises/02.webp",
     "lec": "Hearing exercises",
     "n": 2
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Key: true.",
    "Key: true.",
    "Cochlea.",
    "Eustachian tube."
   ]
  },
  {
   "q": "The ear canal mainly:",
   "options": [
    "Resonates around 2.5 to 3 kHz",
    "Amplifies frequencies important for speech",
    "Strongly attenuates consonants",
    "Produces endolymph"
   ],
   "why": "It boosts speech frequencies.",
   "tags": [
    "canal"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-hearing-exercises/02.webp",
     "lec": "Hearing exercises",
     "n": 2
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Key: true.",
    "Key: true.",
    "The reverse.",
    "Inner ear."
   ]
  },
  {
   "q": "The main roles of the middle ear are:",
   "options": [
    "Impedance matching between air and cochlear fluids",
    "A lever system through the ossicles",
    "Producing perilymph and endolymph",
    "Generating action potentials"
   ],
   "why": "Fluids and action potentials belong to the inner ear.",
   "tags": [
    "middle ear"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-hearing-exercises/02.webp",
     "lec": "Hearing exercises",
     "n": 2
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Key: true.",
    "Key: true.",
    "No.",
    "No."
   ]
  },
  {
   "q": "The ossicles:",
   "options": [
    "Increase pressure at the oval window about 22 times",
    "Help overcome the air-fluid impedance mismatch",
    "Turn mechanical into electrical energy",
    "Close the round window in loud sound"
   ],
   "why": "Hair cells transduce.",
   "tags": [
    "ossicles"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-hearing-exercises/02.webp",
     "lec": "Hearing exercises",
     "n": 2
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Key: true.",
    "Key: true.",
    "Hair cells.",
    "No."
   ]
  },
  {
   "q": "About the cochlea:",
   "options": [
    "It contains perilymph and endolymph",
    "It has three fluid-filled chambers along its spiral",
    "Sound travels in it as air-borne waves",
    "Scala vestibuli and tympani are full of endolymph"
   ],
   "why": "Those two scalae contain perilymph.",
   "tags": [
    "cochlea"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-hearing-exercises/02.webp",
     "lec": "Hearing exercises",
     "n": 2
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Key: true.",
    "Key: true.",
    "Fluid waves.",
    "Perilymph."
   ]
  },
  {
   "q": "The basilar membrane:",
   "options": [
    "Is narrow and stiff at the base",
    "Is wide and floppy at the apex",
    "Responds to high frequencies at the base",
    "Responds to high frequencies at the apex"
   ],
   "why": "Low frequencies at the apex.",
   "tags": [
    "basilar"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-hearing-exercises/03.webp",
     "lec": "Hearing exercises",
     "n": 3
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "Key: true.",
    "Key: true.",
    "Key: true.",
    "Low there."
   ]
  },
  {
   "q": "Bilateral auditory pathways:",
   "options": [
    "Send each ear to both sides of the brain",
    "Give redundancy if one side is injured",
    "Prevent sound localisation",
    "Are unique to humans"
   ],
   "why": "They help localisation.",
   "tags": [
    "pathways"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-hearing-exercises/03.webp",
     "lec": "Hearing exercises",
     "n": 3
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Key: true.",
    "Key: true.",
    "No.",
    "No."
   ]
  },
  {
   "q": "Air conduction audiometry:",
   "options": [
    "Tests outer, middle and inner ear together",
    "Uses headphones or insert earphones",
    "Bypasses outer and middle ear",
    "Vibrates the skull directly"
   ],
   "why": "Those describe bone conduction.",
   "tags": [
    "audiometry"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-hearing-exercises/03.webp",
     "lec": "Hearing exercises",
     "n": 3
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Key: true.",
    "Key: true.",
    "Bone conduction.",
    "Bone conduction."
   ]
  },
  {
   "q": "Bone conduction audiometry:",
   "options": [
    "Uses a vibrator on the mastoid or forehead",
    "Bypasses outer and middle ear",
    "Stimulates the cochlea through the skull",
    "Tests only the outer ear"
   ],
   "why": "It tests the cochlea.",
   "tags": [
    "audiometry"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-hearing-exercises/03.webp",
     "lec": "Hearing exercises",
     "n": 3
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "Key: true.",
    "Key: true.",
    "Key: true.",
    "No."
   ]
  },
  {
   "q": "In conductive hearing loss:",
   "options": [
    "The problem is before the cochlea",
    "Air conduction is reduced, bone conduction normal",
    "Air and bone are equally reduced",
    "The lesion is in hair cells or nerve"
   ],
   "why": "Equal loss means sensorineural.",
   "tags": [
    "hearing loss"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-hearing-exercises/03.webp",
     "lec": "Hearing exercises",
     "n": 3
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Key: true.",
    "Key: true.",
    "Sensorineural.",
    "Sensorineural."
   ]
  },
  {
   "q": "About hearing aids and cochlear implants:",
   "options": [
    "Hearing aids amplify ranges set by the audiogram",
    "Cochlear implants stimulate the auditory nerve directly",
    "Implants are used when hair cells are badly damaged",
    "Both work by amplifying sound in the canal"
   ],
   "why": "Implants bypass hair cells.",
   "tags": [
    "devices"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-hearing-exercises/04.webp",
     "lec": "Hearing exercises",
     "n": 4
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "Key: true.",
    "Key: true.",
    "Key: true.",
    "Only hearing aids."
   ]
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Pitch?",
   "back": "Frequency."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Hearing pressure range?",
   "back": "20 µPa to 20 Pa."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "+10 dB?",
   "back": "10 × intensity, about 2 × loudness."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Ossicle gain?",
   "back": "About 22 × pressure."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Basilar membrane base?",
   "back": "Narrow, stiff, high frequencies."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Conductive loss?",
   "back": "Air down, bone normal."
  }
 ],
 "deeper": [],
 "resources": [],
 "checks": [],
 "sources": [],
 "verified": "15 Dec 2026",
 "examProfile": {
  "weight": 0,
  "target": 17,
  "styleNote": "Single-answer and choose-all questions on the slide content."
 }
};
SINA.lectures["biophys1-practice-qcm"] = {
 "id": "biophys1-practice-qcm",
 "subject": "biophys1",
 "group": "Ionising radiation",
 "title": "Biophysics practice QCM: radiation, nuclear medicine and vision",
 "sourceFile": "Biophysics Exercises QCM (Biophysics, Pr. H. Guerrouj, 2025-26)",
 "sourceUrl": "https://drive.google.com/file/d/1MepAGYYdCCHPYEq-v2tZWPuBIcTOgq_9/view?usp=drivesdk",
 "buildNote": "<strong>Built from the professor's practice QCM.</strong> The file has no answer key. A few options that depend on wording were left out, so every option here has a clear answer from the lectures. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Key points",
   "html": "<ul><li>1 u = <strong>1/12 of a carbon-12 atom</strong>. Electron rest energy <strong>511 keV</strong>.</li><li>Radioactivity is <strong>spontaneous and random</strong>, natural or artificial. λ is a decay probability, characteristic of the nuclide, in s⁻¹. Half-life: time to halve, can be fractions of a second.</li><li><strong>LET</strong>: energy given per unit path, higher with more charge and lower speed.</li><li><strong>Mo-99 from a reactor</strong>, <strong>Tc-99m from a generator</strong>, <strong>F-18 and N-13 from a cyclotron</strong>.</li><li>Detectors: energy resolution, intrinsic noise, dead time. Scintigraphy uses a <strong>gamma camera</strong>. <strong>Curie</strong>: activity of 1 g of radium. <strong>Becquerel</strong>: SI unit, 1 decay per second.</li><li>SPECT detects <strong>140 keV</strong> photons of Tc-99m and can be coupled to CT. PET is a scintillation detector giving 3D images.</li><li>I-131 half-life 8 days. Radiation weighting factor: high for α, used for equivalent dose. Tissue weighting factor: high for gonads, used for effective dose.</li></ul>"
  }
 ],
 "exam": [
  "1 u = 1/12 of C-12. e⁻: 511 keV.",
  "λ in s⁻¹, characteristic.",
  "Mo-99 reactor, Tc-99m generator, F-18 cyclotron.",
  "Bq = 1 decay/s. Ci = 1 g radium.",
  "SPECT 140 keV. PET scintillation, 3D.",
  "wR: equivalent dose. wT: effective dose."
 ],
 "mcqs": [
  {
   "q": "The atomic mass unit:",
   "options": [
    "Is one twelfth of the mass of a carbon-12 atom",
    "Has an electron energy equivalent of 511 keV for the electron",
    "Is the mass of one mole of carbon-12",
    "Corresponds to 140 keV for a proton"
   ],
   "why": "A proton is about 938 MeV.",
   "tags": [
    "units"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-practice-qcm/02.webp",
     "lec": "Biophysics QCM",
     "n": 2
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "True.",
    "True.",
    "That is 12 g.",
    "No."
   ]
  },
  {
   "q": "Radioactivity is:",
   "options": [
    "Spontaneous",
    "Random",
    "Possibly artificial",
    "Exclusively natural"
   ],
   "why": "It can be natural or artificial.",
   "tags": [
    "radioactivity"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-practice-qcm/03.webp",
     "lec": "Biophysics QCM",
     "n": 3
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "True.",
    "True.",
    "True.",
    "No."
   ]
  },
  {
   "q": "The decay constant λ:",
   "options": [
    "Is a probability of decay",
    "Is characteristic of the radionuclide",
    "Is in s⁻¹",
    "Depends on the chemical state"
   ],
   "why": "Chemistry does not change it.",
   "tags": [
    "decay"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-practice-qcm/06.webp",
     "lec": "Biophysics QCM",
     "n": 6
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "True.",
    "True.",
    "True.",
    "No."
   ]
  },
  {
   "q": "The radioactive half-life:",
   "options": [
    "Is the time for the number of atoms to halve",
    "Can be fractions of a second",
    "Is influenced by temperature",
    "Is the time to fall by a factor of 10"
   ],
   "why": "Physical constants are not changed by temperature.",
   "tags": [
    "half-life"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-practice-qcm/07.webp",
     "lec": "Biophysics QCM",
     "n": 7
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "True.",
    "True.",
    "No.",
    "No."
   ]
  },
  {
   "q": "Linear energy transfer:",
   "options": [
    "Is the energy given per unit path length",
    "Rises with the particle's charge",
    "Rises as the particle slows",
    "Is the number of ion pairs per unit length"
   ],
   "why": "Ion pairs per length is the linear ionisation density.",
   "tags": [
    "LET"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-practice-qcm/08.webp",
     "lec": "Biophysics QCM",
     "n": 8
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "True.",
    "True.",
    "True.",
    "Ionisation density."
   ]
  },
  {
   "q": "Regarding radionuclides in nuclear medicine:",
   "options": [
    "Mo-99 is produced in a reactor",
    "F-18 is produced in a cyclotron",
    "Tc-99m comes from a generator",
    "I-131 is produced in a cyclotron"
   ],
   "why": "I-131 comes from a reactor.",
   "tags": [
    "production"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-practice-qcm/11.webp",
     "lec": "Biophysics QCM",
     "n": 11
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "True.",
    "True.",
    "True.",
    "Reactor."
   ]
  },
  {
   "q": "Characteristics of a detector are:",
   "options": [
    "Energy resolution",
    "Intrinsic noise",
    "Dead time",
    "Acoustic impedance"
   ],
   "why": "Impedance is ultrasound.",
   "tags": [
    "detectors"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-practice-qcm/12.webp",
     "lec": "Biophysics QCM",
     "n": 12
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "True.",
    "True.",
    "True.",
    "No."
   ]
  },
  {
   "q": "In scintigraphy:",
   "options": [
    "Detection uses a gamma camera",
    "It is transmission imaging",
    "The tracer emits β⁻",
    "Tc-99m is used for PET"
   ],
   "why": "It is emission imaging with gamma emitters. Tc-99m is used for SPECT.",
   "tags": [
    "scintigraphy"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-practice-qcm/14.webp",
     "lec": "Biophysics QCM",
     "n": 14
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Emission.",
    "Gamma.",
    "SPECT."
   ]
  },
  {
   "q": "The becquerel:",
   "options": [
    "Is the current SI unit of radioactivity",
    "Equals one disintegration per second",
    "Is the activity of 1 g of radium",
    "Is a unit of atomic mass"
   ],
   "why": "1 g of radium is the curie.",
   "tags": [
    "units"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-practice-qcm/15.webp",
     "lec": "Biophysics QCM",
     "n": 15
    },
    {
     "src": "files/slides/biophys1-practice-qcm/16.webp",
     "lec": "Biophysics QCM",
     "n": 16
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "True.",
    "True.",
    "Curie.",
    "No."
   ]
  },
  {
   "q": "Radiopharmaceuticals can be:",
   "options": [
    "Inhaled",
    "Injected into a joint",
    "Given only intravenously",
    "Never taken orally"
   ],
   "why": "I-131 is taken orally.",
   "tags": [
    "routes"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-practice-qcm/18.webp",
     "lec": "Biophysics QCM",
     "n": 18
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "True.",
    "Radiosynoviorthesis.",
    "No.",
    "No."
   ]
  },
  {
   "q": "The SPECT gamma camera:",
   "options": [
    "Detects 140 keV gamma photons",
    "Can be coupled to CT",
    "Is gas-filled",
    "Gives only planar images"
   ],
   "why": "It is a scintillation tomograph.",
   "tags": [
    "SPECT"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-practice-qcm/20.webp",
     "lec": "Biophysics QCM",
     "n": 20
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "True.",
    "True.",
    "No.",
    "Tomography."
   ]
  },
  {
   "q": "The PET camera:",
   "options": [
    "Is a scintillation detector",
    "Gives 3D images",
    "Is an ionisation chamber",
    "Is a passive dosimeter"
   ],
   "why": "Coincidence detection.",
   "tags": [
    "PET"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-practice-qcm/21.webp",
     "lec": "Biophysics QCM",
     "n": 21
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "True.",
    "True.",
    "No.",
    "No."
   ]
  },
  {
   "q": "Nitrogen-13:",
   "options": [
    "Has an excess of protons",
    "Is produced in a cyclotron",
    "Is used in PET",
    "Emits two photons at 90°"
   ],
   "why": "Annihilation photons go at 180°.",
   "tags": [
    "N-13"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-practice-qcm/25.webp",
     "lec": "Biophysics QCM",
     "n": 25
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "True.",
    "True.",
    "True.",
    "180°."
   ]
  },
  {
   "q": "An I-131 capsule of 200 mCi was calibrated 8 days before use. The activity given is:",
   "options": [
    "100 mCi",
    "200 mCi",
    "50 mCi",
    "25 mCi"
   ],
   "why": "One half-life of 8 days.",
   "tags": [
    "decay calc"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-practice-qcm/26.webp",
     "lec": "Biophysics QCM",
     "n": 26
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "No decay assumed.",
    "Two half-lives.",
    "Three."
   ]
  },
  {
   "q": "The radiation weighting factor:",
   "options": [
    "Is high for α particles",
    "Reflects the harm of a radiation type",
    "Is used for the equivalent dose",
    "Is characteristic of a tissue"
   ],
   "why": "The tissue factor is for tissues.",
   "tags": [
    "weighting"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-practice-qcm/30.webp",
     "lec": "Biophysics QCM",
     "n": 30
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "True.",
    "True.",
    "True.",
    "Tissue factor."
   ]
  },
  {
   "q": "The tissue weighting factor:",
   "options": [
    "Is high for the gonads",
    "Is used for the effective dose",
    "Is characteristic of a radiation type"
   ],
   "why": "It describes tissue sensitivity.",
   "tags": [
    "weighting"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-practice-qcm/29.webp",
     "lec": "Biophysics QCM",
     "n": 29
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "True.",
    "True.",
    "Radiation factor."
   ]
  },
  {
   "q": "Myopia:",
   "options": [
    "Affects distance vision",
    "Is corrected with diverging lenses",
    "Is a non-spherical ametropia"
   ],
   "why": "It is a spherical ametropia. Astigmatism is non-spherical.",
   "tags": [
    "vision"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-practice-qcm/32.webp",
     "lec": "Biophysics QCM",
     "n": 32
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "True.",
    "True.",
    "Astigmatism."
   ]
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "1 u?",
   "back": "1/12 of a C-12 atom."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Where Tc-99m comes from?",
   "back": "A Mo-99 generator."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Bq vs Ci?",
   "back": "1 decay/s vs activity of 1 g radium."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "SPECT energy?",
   "back": "140 keV."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "I-131 half-life?",
   "back": "8 days."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "wR vs wT?",
   "back": "Equivalent dose vs effective dose."
  }
 ],
 "deeper": [],
 "resources": [],
 "checks": [],
 "sources": [],
 "verified": "15 Dec 2026",
 "examProfile": {
  "weight": 0,
  "target": 17,
  "styleNote": "Single-answer and choose-all questions on the slide content."
 }
};
SINA.lectures["biophys1-exercises-radioactivity"] = {
 "id": "biophys1-exercises-radioactivity",
 "subject": "biophys1",
 "group": "Ionising radiation",
 "title": "Biophysics exercises 1: radioactivity, decay and attenuation",
 "sourceFile": "Biophysics Exercises 1 (Biophysics, Pr. H. Guerrouj, 2025-26)",
 "sourceUrl": "https://drive.google.com/file/d/10qGmA6zEan98y0Y1T3VXqc8YhTTDAgpR/view?usp=drivesdk",
 "buildNote": "<strong>Built from the professor's exercise sheet.</strong> The sheet has no corrections, so the answers are worked out from the radioactivity, interactions and applications lectures. Two options that depend on wording were left out. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Worked answers",
   "html": "<ul><li><strong>Na-23</strong> (Z = 11): 11 protons, 11 electrons, 12 neutrons. Bohr shells: K 2, L 8, M 1.</li><li>Notation: neutron ¹₀n, proton ¹₁p, electron ⁰₋₁e, positron ⁰₊₁e. The sheet's versions are written wrongly on purpose, so check Z and A.</li><li><strong>Isomers</strong>: same Z and A, different energy state. Tc-99m emits a 140 keV γ photon used in scintigraphy.</li><li><strong>I-131 → Xe-131</strong>: Z rises by 1, so <strong>β⁻</strong>. Used for thyroid therapy. A factor of 16 is 4 half-lives, so 32 days / 4 = <strong>8 days</strong>.</li><li><strong>Ir-192 → Pt-192</strong>: different Z, so <strong>not isotopes</strong> (same A: isobars). β⁻ decay. Half the activity after one half-life, <strong>74 days, about 2.5 months</strong>.</li><li><strong>F-18 → O-18</strong>: Z falls by 1, so <strong>β⁺</strong>, which competes with electron capture. Used in <strong>PET</strong>.</li><li><strong>PET syringe</strong>: 8:00 to 13:30 is 330 min = 3 half-lives of 110 min. Prepare 400 × 2³ = <strong>3200 MBq</strong>. The positron annihilates, giving two 511 keV photons at 180°.</li><li><strong>Attenuation</strong>: N = N₀e^(−µx), HVL = 0.693/µ.<br>95% stopped by 1 cm: µ = ln 20 ≈ 3 cm⁻¹, HVL ≈ <strong>0.23 cm</strong>.<br>µ = 0.6 cm⁻¹: HVL ≈ <strong>1.15 cm</strong>, so a 5 mm shield stops only about a quarter of the photons.<br>Factor 1000 ≈ 2¹⁰: <strong>10 HVL = 10 cm</strong> of lead.<br>50% stopped by 0.2 cm: HVL = 0.2 cm, and 0.4 cm stops 75%.</li></ul>"
  }
 ],
 "exam": [
  "Z + 1: β⁻. Z − 1: β⁺ or electron capture.",
  "Factor 2ⁿ = n half-lives.",
  "HVL = 0.693/µ.",
  "Factor 1000 ≈ 10 HVL.",
  "Annihilation: 2 × 511 keV at 180°."
 ],
 "mcqs": [
  {
   "q": "Sodium-23, Z = 11, has:",
   "options": [
    "11 protons, 11 electrons and 12 neutrons",
    "11 protons and 23 neutrons",
    "12 protons and 11 neutrons",
    "23 electrons"
   ],
   "why": "A − Z = 12 neutrons. Bohr: K 2, L 8, M 1.",
   "tags": [
    "atom"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radioactivity/02.webp",
     "lec": "Biophysics exercises 1",
     "n": 2
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "23 is the mass number.",
    "Swapped.",
    "A neutral atom has Z electrons."
   ]
  },
  {
   "q": "The correct notation of the positron is:",
   "options": [
    "⁰₊₁e",
    "¹₀e",
    "⁰₋₁e",
    "¹₁p"
   ],
   "why": "Charge +1, mass number 0.",
   "tags": [
    "notation"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radioactivity/03.webp",
     "lec": "Biophysics exercises 1",
     "n": 3
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Wrong order of A and Z.",
    "That is the electron.",
    "That is the proton."
   ]
  },
  {
   "q": "Nuclear isomers:",
   "options": [
    "Have the same Z and the same A",
    "Differ only by their energy state",
    "Include Tc-99m, used in scintigraphy",
    "Have different Z"
   ],
   "why": "Tc-99m de-excites by γ emission at 140 keV.",
   "tags": [
    "isomers"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radioactivity/04.webp",
     "lec": "Biophysics exercises 1",
     "n": 4
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "Same nucleus composition.",
    "Metastable state.",
    "γ at 140 keV.",
    "Different Z means a different element."
   ]
  },
  {
   "q": "Iodine-131, Z = 53, decays to xenon-131, Z = 54. Its activity falls by 16 in 32 days.",
   "options": [
    "It is a β⁻ emitter",
    "Its half-life is 8 days",
    "It is used to treat thyroid disease",
    "It is a β⁺ emitter"
   ],
   "why": "Z rises by 1. 16 = 2⁴, so 4 half-lives in 32 days.",
   "tags": [
    "I-131"
   ],
   "level": "application",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radioactivity/05.webp",
     "lec": "Biophysics exercises 1",
     "n": 5
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "A neutron becomes a proton.",
    "32 / 4.",
    "Metabolic radiotherapy.",
    "β⁺ lowers Z."
   ]
  },
  {
   "q": "Iridium-192, Z = 77, decays to platinum-192, Z = 78, half-life 74 days.",
   "options": [
    "Ir-192 and Pt-192 are not isotopes",
    "The decay is β⁻",
    "The wire is replaced after about 2.5 months",
    "They are isotopes"
   ],
   "why": "Isotopes share Z. These share A.",
   "tags": [
    "Ir-192"
   ],
   "level": "application",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radioactivity/06.webp",
     "lec": "Biophysics exercises 1",
     "n": 6
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "Different Z.",
    "Z rises by 1.",
    "One half-life is 74 days.",
    "Same A, different Z: isobars."
   ]
  },
  {
   "q": "β⁺ emission:",
   "options": [
    "Competes with electron capture",
    "Is the decay of fluorine-18",
    "Has no energy condition",
    "Raises Z by one"
   ],
   "why": "It needs enough transition energy, above 1.022 MeV.",
   "tags": [
    "beta plus"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radioactivity/07.webp",
     "lec": "Biophysics exercises 1",
     "n": 7
    },
    {
     "src": "files/slides/biophys1-exercises-radioactivity/08.webp",
     "lec": "Biophysics exercises 1",
     "n": 8
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Both lower Z.",
    "F-18 to O-18.",
    "It needs 1.022 MeV.",
    "It lowers Z."
   ]
  },
  {
   "q": "400 MBq of F-18, half-life 110 min, must be injected at 13:30. Prepared at 8:00, the syringe must hold:",
   "options": [
    "3200 MBq",
    "1200 MBq",
    "1600 MBq",
    "800 MBq"
   ],
   "why": "330 min is 3 half-lives: 400 × 8.",
   "tags": [
    "PET calc"
   ],
   "level": "application",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radioactivity/09.webp",
     "lec": "Biophysics exercises 1",
     "n": 9
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Multiplies by 3, not 2³.",
    "Only 2 half-lives.",
    "Only 1 half-life."
   ]
  },
  {
   "q": "A beam loses 95% of its intensity through 1 cm of material. Its HVL is about:",
   "options": [
    "0.23 cm",
    "0.5 cm",
    "0.05 cm",
    "1 cm"
   ],
   "why": "µ = ln 20 ≈ 3 cm⁻¹, HVL = 0.693/3.",
   "tags": [
    "HVL"
   ],
   "level": "application",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radioactivity/10.webp",
     "lec": "Biophysics exercises 1",
     "n": 10
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "No.",
    "No.",
    "That would be 50% loss."
   ]
  },
  {
   "q": "A lead shield has µ = 0.6 cm⁻¹. Which are true?",
   "options": [
    "Its HVL is about 1.15 cm",
    "A 5 mm shield stops less than half the photons",
    "A 5 mm shield stops 95% of the photons",
    "Its HVL is 0.6 cm"
   ],
   "why": "0.693/0.6. Through 0.5 cm, e^(−0.3) ≈ 0.74 passes.",
   "tags": [
    "HVL"
   ],
   "level": "application",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radioactivity/11.webp",
     "lec": "Biophysics exercises 1",
     "n": 11
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "0.693/0.6.",
    "About 26% stopped.",
    "No.",
    "µ is not the HVL."
   ]
  },
  {
   "q": "To divide 1.25 MeV cobalt photons by 1000 with lead of HVL 1 cm, you need:",
   "options": [
    "About 10 cm",
    "About 3 cm",
    "About 100 cm",
    "About 1 cm"
   ],
   "why": "2¹⁰ = 1024.",
   "tags": [
    "HVL"
   ],
   "level": "application",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radioactivity/12.webp",
     "lec": "Biophysics exercises 1",
     "n": 12
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "That divides by 8.",
    "Far too much.",
    "That halves it."
   ]
  },
  {
   "q": "The annihilation reaction:",
   "options": [
    "Happens when a positron meets matter",
    "Gives two 511 keV photons",
    "Is the basis of PET",
    "Gives two electrons at 90°"
   ],
   "why": "Two photons at 180°.",
   "tags": [
    "annihilation"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radioactivity/13.webp",
     "lec": "Biophysics exercises 1",
     "n": 13
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "Positron meets an electron.",
    "Yes.",
    "Coincidence detection.",
    "Photons at 180°."
   ]
  },
  {
   "q": "Alpha particles:",
   "options": [
    "Have straight trajectories",
    "Have a high LET",
    "Are light particles",
    "Are used in imaging"
   ],
   "why": "They are heavy, and used in therapy, not imaging.",
   "tags": [
    "alpha"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radioactivity/14.webp",
     "lec": "Biophysics exercises 1",
     "n": 14
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Heavy particles.",
    "Dense ionisation.",
    "Heavy.",
    "Too short range to image."
   ]
  },
  {
   "q": "The photoelectric effect:",
   "options": [
    "Occurs between a photon and a bound electron",
    "Produces a scattered photon",
    "Occurs between an electron and matter",
    "Has no medical use"
   ],
   "why": "The photon is fully absorbed. It makes image contrast.",
   "tags": [
    "photoelectric"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radioactivity/15.webp",
     "lec": "Biophysics exercises 1",
     "n": 15
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "That is Compton.",
    "It is a photon interaction.",
    "Radiology contrast."
   ]
  },
  {
   "q": "0.2 cm of a material stops 50% of a beam.",
   "options": [
    "0.4 cm stops 75% of the beam",
    "µ is higher in bone than in blood",
    "The HVL is 0.4 cm",
    "µ is 0.035 m"
   ],
   "why": "HVL = 0.2 cm, so µ ≈ 3.5 cm⁻¹. µ is in m⁻¹ or cm⁻¹, never in m.",
   "tags": [
    "attenuation"
   ],
   "level": "application",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radioactivity/16.webp",
     "lec": "Biophysics exercises 1",
     "n": 16
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Two HVL.",
    "Bone is denser.",
    "0.2 cm.",
    "Wrong value and unit."
   ]
  },
  {
   "q": "Iodine isotopes in medicine:",
   "options": [
    "I-123, a γ emitter, for thyroid scintigraphy",
    "I-127, stable, as an X-ray contrast agent",
    "I-131, β⁻, for thyroid cancer therapy",
    "I-123 for PET"
   ],
   "why": "PET needs a β⁺ emitter.",
   "tags": [
    "iodine"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radioactivity/17.webp",
     "lec": "Biophysics exercises 1",
     "n": 17
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "Yes.",
    "High Z absorbs X-rays.",
    "Yes.",
    "Not a positron emitter."
   ]
  },
  {
   "q": "Photon interactions with matter:",
   "options": [
    "Include the Compton effect",
    "Include the photoelectric effect",
    "The Compton effect gives a scattered photon",
    "The photoelectric effect gives a scattered photon"
   ],
   "why": "The photoelectric photon is absorbed.",
   "tags": [
    "photons"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radioactivity/18.webp",
     "lec": "Biophysics exercises 1",
     "n": 18
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "Yes.",
    "Yes.",
    "Yes.",
    "Absorbed."
   ]
  },
  {
   "q": "Technetium-99m:",
   "options": [
    "Comes from molybdenum-99",
    "Is used in scintigraphy",
    "Emits 511 keV photons",
    "Comes from a secular equilibrium"
   ],
   "why": "140 keV. The generator is in transient equilibrium.",
   "tags": [
    "Tc-99m"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radioactivity/19.webp",
     "lec": "Biophysics exercises 1",
     "n": 19
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Generator.",
    "Yes.",
    "140 keV.",
    "Transient."
   ]
  },
  {
   "q": "The gamma camera:",
   "options": [
    "Is a scintillation detector",
    "Has a collimator, crystal and photomultiplier, in that order",
    "Is used in scintigraphy",
    "Detects braking X-rays"
   ],
   "why": "It detects γ photons.",
   "tags": [
    "gamma camera"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radioactivity/20.webp",
     "lec": "Biophysics exercises 1",
     "n": 20
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "NaI crystal.",
    "Yes.",
    "Yes.",
    "γ photons."
   ]
  },
  {
   "q": "The activity meter, or dose calibrator:",
   "options": [
    "Is a gas-filled ionisation chamber",
    "Measures a radiopharmaceutical's activity before injection",
    "Is a scintillation detector"
   ],
   "why": "It measures the syringe before injection.",
   "tags": [
    "activity meter"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radioactivity/21.webp",
     "lec": "Biophysics exercises 1",
     "n": 21
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Yes.",
    "Yes.",
    "Gas-filled."
   ]
  },
  {
   "q": "X-rays:",
   "options": [
    "Are electromagnetic waves",
    "Can come from electronic rearrangement",
    "Bremsstrahlung is used in radiodiagnosis",
    "Come only after electron capture"
   ],
   "why": "Fluorescence X-rays follow any inner vacancy.",
   "tags": [
    "X-rays"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radioactivity/22.webp",
     "lec": "Biophysics exercises 1",
     "n": 22
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "Yes.",
    "Fluorescence.",
    "Coolidge tube.",
    "Not only."
   ]
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Z rises by 1?",
   "back": "β⁻."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Z falls by 1?",
   "back": "β⁺ or electron capture."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "HVL formula?",
   "back": "0.693/µ."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Attenuate by 1000?",
   "back": "About 10 HVL."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Annihilation?",
   "back": "Two 511 keV photons at 180°."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Tc-99m energy?",
   "back": "140 keV."
  }
 ],
 "deeper": [],
 "resources": [],
 "checks": [],
 "sources": [],
 "verified": "15 Dec 2026",
 "examProfile": {
  "weight": 0,
  "target": 20,
  "styleNote": "Single-answer and choose-all questions on the slide content."
 }
};
SINA.lectures["biophys1-exercises-radiobiology"] = {
 "id": "biophys1-exercises-radiobiology",
 "subject": "biophys1",
 "group": "Ionising radiation",
 "title": "Biophysics exercises 2: X-rays, radiobiology and radiation protection",
 "sourceFile": "Biophysics Exercises 2 (Biophysics, Pr. H. Guerrouj, 2025-26)",
 "sourceUrl": "https://drive.google.com/file/d/1u62EAkBmpSYr1F7i2BVCUxAGMjySZr66/view?usp=drivesdk",
 "buildNote": "<strong>Built from the professor's exercise sheet.</strong> It has no corrections, so answers come from the radiobiology, radiation protection and applications lectures. The Coolidge tube diagram, the physician's domains question and three options that depend on wording were left out. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Key points",
   "html": "<ul><li>Radiopharmaceuticals: diagnosis <strong>and</strong> therapy, can be given into a joint, can target tumour antigens.</li><li>X-ray imaging is <strong>morphological</strong>. Bone looks white because it <strong>attenuates more</strong>. CT is sectional. Attenuation is exponential, HVL is a <strong>thickness</strong> that halves the beam, and contrast depends on the tissues' µ.</li><li>Equivalent dose: absorbed dose × radiation factor. Deterministic effects have a <strong>threshold</strong> and appear in everyone above it. Stochastic effects come from <strong>DNA mutations</strong>: their probability, not severity, rises with dose.</li><li>Oxygen <strong>enhances</strong> radiation effects, so hypoxic tumours are <strong>radioresistant</strong>. Catalase is a defence. Free radicals cause damage. DNA damage is the most important.</li><li>Radiosensitivity: dividing cells (lymphocytes, stem cells, gut epithelium) more than stable ones (liver, muscle, glia).</li><li>Protection: 3 principles (justification, optimisation, limitation) and 3 rules (<strong>time, distance, shielding</strong>). Dose falls with the square of distance. Shielding is against external exposure.</li><li>Limits: public <strong>1 mSv</strong>, category B <strong>6 mSv</strong>, category A <strong>20 mSv</strong> per year, pregnant worker abdomen below 1 mSv. National bodies in Morocco: <strong>CNRP</strong> and <strong>AMSSNuR</strong>. ICRP and IAEA are international.</li></ul>"
  }
 ],
 "exam": [
  "Bone white: attenuates more.",
  "HVL is a thickness.",
  "Hypoxia: radioresistance.",
  "Public 1, B 6, A 20 mSv/yr.",
  "Deterministic: threshold. Stochastic: probability rises."
 ],
 "mcqs": [
  {
   "q": "Radiopharmaceuticals:",
   "options": [
    "Can be given into a joint",
    "Can target tumour antigens",
    "Are used only for diagnosis",
    "Are chosen only by biological half-life"
   ],
   "why": "They are also used in therapy, and chosen on physical and biological criteria.",
   "tags": [
    "radiopharm"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radiobiology/02.webp",
     "lec": "Biophysics exercises 2",
     "n": 2
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Radiosynoviorthesis.",
    "Radioimmunotherapy.",
    "Also therapy.",
    "Physical half-life and emission matter too."
   ]
  },
  {
   "q": "X-rays:",
   "options": [
    "Are electromagnetic waves",
    "Can be produced by electronic rearrangement",
    "Bremsstrahlung X-rays are used in radiology",
    "Are produced only after electron capture"
   ],
   "why": "Any inner-shell vacancy gives fluorescence X-rays.",
   "tags": [
    "X-rays"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radiobiology/04.webp",
     "lec": "Biophysics exercises 2",
     "n": 4
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "Yes.",
    "Fluorescence.",
    "Coolidge tube.",
    "Not only."
   ]
  },
  {
   "q": "X-ray examinations:",
   "options": [
    "Are morphological imaging",
    "Can use film as a detector",
    "CT is sectional imaging with X-rays",
    "Bone is white because X-rays cross it more"
   ],
   "why": "Bone attenuates more, so fewer photons reach the film.",
   "tags": [
    "radiology"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radiobiology/05.webp",
     "lec": "Biophysics exercises 2",
     "n": 5
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "Anatomy.",
    "Yes.",
    "Yes.",
    "The reverse."
   ]
  },
  {
   "q": "Attenuation of the X-ray beam:",
   "options": [
    "Follows a decreasing exponential",
    "Image contrast depends on the tissues' µ",
    "The HVL is in m⁻¹",
    "The HVL reduces the beam by ln 2"
   ],
   "why": "HVL is a thickness that halves the beam.",
   "tags": [
    "attenuation"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radiobiology/06.webp",
     "lec": "Biophysics exercises 2",
     "n": 6
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "N = N₀e^(−µx).",
    "Yes.",
    "µ is in m⁻¹.",
    "By a factor of 2."
   ]
  },
  {
   "q": "Which are correct?",
   "options": [
    "Scintigraphy is emission imaging",
    "A radiopharmaceutical is a vector labelled with a γ or β⁺ emitter",
    "Detection uses a gamma camera or PET",
    "Scintigraphy is used for diagnosis"
   ],
   "why": "All four are true.",
   "tags": [
    "scintigraphy"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radiobiology/07.webp",
     "lec": "Biophysics exercises 2",
     "n": 7
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2,
    3
   ],
   "multi": true,
   "notes": [
    "Yes.",
    "Yes.",
    "Yes.",
    "Yes."
   ]
  },
  {
   "q": "In radiobiology:",
   "options": [
    "Equivalent dose is absorbed dose × radiation weighting factor",
    "Cellular effects can be death or mutation",
    "Deterministic effects have a threshold"
   ],
   "why": "All three are true.",
   "tags": [
    "radiobiology"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radiobiology/08.webp",
     "lec": "Biophysics exercises 2",
     "n": 8
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "Yes.",
    "Yes.",
    "Yes."
   ]
  },
  {
   "q": "In radiation protection:",
   "options": [
    "There are three fundamental principles",
    "Dose is inversely proportional to the square of distance",
    "A lead syringe shield reduces hand exposure",
    "Shielding reduces internal contamination"
   ],
   "why": "Shielding is against external exposure.",
   "tags": [
    "protection"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radiobiology/09.webp",
     "lec": "Biophysics exercises 2",
     "n": 9
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "Justification, optimisation, limitation.",
    "Yes.",
    "Yes.",
    "External."
   ]
  },
  {
   "q": "Which are correct?",
   "options": [
    "Oxygen enhances radiation effects",
    "Effects on DNA are the most significant",
    "Irradiation always kills the cell"
   ],
   "why": "Cells can repair or survive with mutations.",
   "tags": [
    "radiobiology"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radiobiology/10.webp",
     "lec": "Biophysics exercises 2",
     "n": 10
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Yes.",
    "Yes.",
    "No."
   ]
  },
  {
   "q": "Which are correct?",
   "options": [
    "Hypoxic tumours are radioresistant",
    "Catalases enhance radiation effects",
    "Free radicals repair damage"
   ],
   "why": "Catalase is a defence. Radicals cause the damage.",
   "tags": [
    "modifiers"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radiobiology/11.webp",
     "lec": "Biophysics exercises 2",
     "n": 11
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "They protect.",
    "They damage."
   ]
  },
  {
   "q": "About radiation protection:",
   "options": [
    "The three rules are distance, time and shielding",
    "A pregnant worker is limited to 1 mSv at the abdomen",
    "The public limit is 6 mSv per year"
   ],
   "why": "Public 1 mSv.",
   "tags": [
    "protection"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radiobiology/12.webp",
     "lec": "Biophysics exercises 2",
     "n": 12
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Yes.",
    "Yes.",
    "1 mSv."
   ]
  },
  {
   "q": "Cellular radiosensitivity:",
   "options": [
    "Lymphocytes are more sensitive than hepatocytes",
    "Stem cells are more sensitive than muscle cells",
    "Gut epithelium is more sensitive than glia",
    "Glia are more sensitive than lymphocytes"
   ],
   "why": "Dividing cells are the most sensitive.",
   "tags": [
    "radiosensitivity"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radiobiology/13.webp",
     "lec": "Biophysics exercises 2",
     "n": 13
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "Yes.",
    "Yes.",
    "Yes.",
    "The reverse."
   ]
  },
  {
   "q": "Radiolysis and DNA damage:",
   "options": [
    "Radiolysis radicals can damage DNA",
    "Lesions can affect coding regions",
    "Faulty repair can create initiated cells",
    "A free radical is always a negative ion"
   ],
   "why": "A radical has an unpaired electron and can be neutral, like •OH.",
   "tags": [
    "DNA"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radiobiology/14.webp",
     "lec": "Biophysics exercises 2",
     "n": 14
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "•OH.",
    "Yes.",
    "First step to cancer.",
    "•OH is neutral."
   ]
  },
  {
   "q": "Dose limits:",
   "options": [
    "The public limit is 1 mSv per year",
    "Medical doses can reach high values",
    "Category B is 6 to 20 mSv per year",
    "Category A is below 6 mSv per year"
   ],
   "why": "B is 6 mSv, A is 20 mSv.",
   "tags": [
    "limits"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radiobiology/15.webp",
     "lec": "Biophysics exercises 2",
     "n": 15
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Yes.",
    "Yes.",
    "That range is A.",
    "That is B."
   ]
  },
  {
   "q": "National, not international, radiation protection bodies:",
   "options": [
    "CNRP",
    "AMSSNuR",
    "ICRP",
    "IAEA"
   ],
   "why": "Both Moroccan.",
   "tags": [
    "bodies"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radiobiology/16.webp",
     "lec": "Biophysics exercises 2",
     "n": 16
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Morocco.",
    "Morocco.",
    "International.",
    "International."
   ]
  },
  {
   "q": "Radiation effects in a population:",
   "options": [
    "Deterministic effects appear only above a threshold",
    "Above the threshold, all exposed people show the deterministic effect",
    "DNA mutations cause deterministic effects",
    "Stochastic severity rises with dose"
   ],
   "why": "Mutations cause stochastic effects, whose probability rises.",
   "tags": [
    "effects"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-radiobiology/17.webp",
     "lec": "Biophysics exercises 2",
     "n": 17
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Yes.",
    "Yes.",
    "Stochastic.",
    "Probability, not severity."
   ]
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Bone white on X-ray?",
   "back": "It attenuates more."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "HVL?",
   "back": "Thickness that halves the beam."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Oxygen effect?",
   "back": "Enhances damage, hypoxic tumours resist."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Dose limits?",
   "back": "Public 1, B 6, A 20 mSv/yr."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Moroccan bodies?",
   "back": "CNRP, AMSSNuR."
  }
 ],
 "deeper": [],
 "resources": [],
 "checks": [],
 "sources": [],
 "verified": "15 Dec 2026",
 "examProfile": {
  "weight": 0,
  "target": 15,
  "styleNote": "Single-answer and choose-all questions on the slide content."
 }
};
SINA.lectures["biophys1-exercises-optics"] = {
 "id": "biophys1-exercises-optics",
 "subject": "biophys1",
 "group": "Senses",
 "title": "Biophysics exercises 3: optics of the eye",
 "sourceFile": "Biophysics Exercises 3 (Biophysics, Pr. H. Guerrouj, 2025-26)",
 "sourceUrl": "https://drive.google.com/file/d/1FwK-X0I2oq4s6tdNm4ZnGjUjFt3X8LQW/view?usp=drivesdk",
 "buildNote": "<strong>Built from the professor's exercise sheet.</strong> It has no corrections, so answers come from the optics of vision lecture. The three against-the-rule astigmatism questions and the glasses-power calculation were left out because the lecture does not cover them. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Key points",
   "html": "<ul><li>Geometrical optics rests on <strong>Fermat's principle</strong>. Visible light: <strong>380 to 700 nm</strong>. Snell-Descartes laws cover reflection and refraction.</li><li>Diopter power P = (n₂ − n₁)/r. The eye has <strong>four diopters</strong>: cornea +48 and −6 D, lens +8 and +14 D, total about <strong>64 D</strong> at rest, mostly from the anterior cornea.</li><li><strong>Stigmatism</strong>: one object point gives one image point. <strong>Astigmatism</strong>: a point gives a stretched spot.</li><li><strong>Accommodation</strong> raises the eye's power for near vision, mainly through the lens, and falls with age. Far point of the normal eye: <strong>infinity</strong>.</li><li>Visual acuity is the eye's <strong>resolving power</strong>. Amblyopia is a neural problem of binocular development.</li><li><strong>Myopia</strong>: image in front of the retina, eye too powerful or too long, blurred distance vision, diverging lenses. <strong>Hyperopia</strong>: image behind, eye not powerful enough. Refractive surgery reshapes the cornea.</li><li><strong>Presbyopia</strong>: loss of accommodation, appears later in myopes, corrected with converging lenses.</li></ul>"
  }
 ],
 "exam": [
  "Fermat. 380-700 nm.",
  "P = (n₂ − n₁)/r.",
  "4 diopters, about 64 D, mostly cornea +48 D.",
  "Myopia: in front, too long. Hyperopia: behind.",
  "Presbyopia: accommodation, converging lenses."
 ],
 "mcqs": [
  {
   "q": "Geometrical optics rests on:",
   "options": [
    "Fermat's principle",
    "The uncertainty principle",
    "The superposition principle",
    "The duplication principle"
   ],
   "why": "The light ray and Snell-Descartes laws follow from it.",
   "tags": [
    "principle"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-optics/02.webp",
     "lec": "Biophysics exercises 3",
     "n": 2
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Quantum physics.",
    "Waves.",
    "Not a principle."
   ]
  },
  {
   "q": "Visible light lies between:",
   "options": [
    "380 and 700 nm",
    "400 and 800 nm",
    "200 and 400 nm",
    "500 and 1000 nm"
   ],
   "why": "As in the lecture.",
   "tags": [
    "light"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-optics/02.webp",
     "lec": "Biophysics exercises 3",
     "n": 2
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Not the lecture's range.",
    "Ultraviolet.",
    "Into infrared."
   ]
  },
  {
   "q": "Snell-Descartes laws deal with:",
   "options": [
    "Refraction of light",
    "Reflection of light",
    "Diffraction of sound",
    "Dispersion of sound"
   ],
   "why": "There is a law of reflection and a law of refraction.",
   "tags": [
    "Snell"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-optics/03.webp",
     "lec": "Biophysics exercises 3",
     "n": 3
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "n₁ sin i₁ = n₂ sin i₂.",
    "Equal angles.",
    "Not optics.",
    "Not optics."
   ]
  },
  {
   "q": "The power of a spherical diopter is proportional to:",
   "options": [
    "The difference of refractive indices",
    "The inverse of the radius of curvature",
    "The wavelength",
    "The thickness"
   ],
   "why": "P = (n₂ − n₁)/r.",
   "tags": [
    "power"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-optics/03.webp",
     "lec": "Biophysics exercises 3",
     "n": 3
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Numerator.",
    "Denominator.",
    "No.",
    "No."
   ]
  },
  {
   "q": "In the eye's model, how many diopters are used?",
   "options": [
    "4",
    "2",
    "3",
    "5"
   ],
   "why": "Two corneal and two lens surfaces.",
   "tags": [
    "model"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-optics/04.webp",
     "lec": "Biophysics exercises 3",
     "n": 4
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
   "q": "Ocular accommodation is:",
   "options": [
    "Increasing the eye's power to see near objects",
    "Reducing the eye's power",
    "Changing the cornea's curvature",
    "Changing the iris size"
   ],
   "why": "The lens bulges.",
   "tags": [
    "accommodation"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-optics/04.webp",
     "lec": "Biophysics exercises 3",
     "n": 4
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "The reverse.",
    "The lens changes.",
    "That is the pupil."
   ]
  },
  {
   "q": "In a normal eye, the far point is at:",
   "options": [
    "Infinity",
    "1 m",
    "25 cm",
    "50 cm"
   ],
   "why": "Seen sharp without accommodation.",
   "tags": [
    "far point"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-optics/05.webp",
     "lec": "Biophysics exercises 3",
     "n": 5
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "No.",
    "Near point region.",
    "No."
   ]
  },
  {
   "q": "Stigmatism means:",
   "options": [
    "One object point gives one image point",
    "Light travels in straight lines",
    "Light reflects perfectly",
    "The image is distorted"
   ],
   "why": "Astigmatism loses this.",
   "tags": [
    "stigmatism"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-optics/06.webp",
     "lec": "Biophysics exercises 3",
     "n": 6
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Rectilinear propagation.",
    "No.",
    "No."
   ]
  },
  {
   "q": "In optics, astigmatism is:",
   "options": [
    "A point object giving a stretched spot",
    "A double image",
    "A refraction problem inside the media",
    "Perfect focusing"
   ],
   "why": "Different curvatures in different meridians.",
   "tags": [
    "astigmatism"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-optics/07.webp",
     "lec": "Biophysics exercises 3",
     "n": 7
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Diplopia.",
    "Too vague.",
    "No."
   ]
  },
  {
   "q": "The image focal point of a diopter is where:",
   "options": [
    "Rays parallel to the axis converge after refraction",
    "All incident rays cross",
    "The object is",
    "Furthest from the source"
   ],
   "why": "F′.",
   "tags": [
    "focal point"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-optics/07.webp",
     "lec": "Biophysics exercises 3",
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
  },
  {
   "q": "The anterior cornea's power is about:",
   "options": [
    "48 D",
    "40 D",
    "42 D",
    "50 D"
   ],
   "why": "The largest diopter.",
   "tags": [
    "cornea"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-optics/08.webp",
     "lec": "Biophysics exercises 3",
     "n": 8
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
   "q": "The eye's total power at rest is about:",
   "options": [
    "64 D",
    "48 D",
    "52 D",
    "60 D"
   ],
   "why": "48 − 6 + 8 + 14.",
   "tags": [
    "total"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-optics/08.webp",
     "lec": "Biophysics exercises 3",
     "n": 8
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Cornea only.",
    "No.",
    "Close but not the lecture's value."
   ]
  },
  {
   "q": "Visual acuity is:",
   "options": [
    "The eye's resolving power",
    "Colour discrimination",
    "Light adaptation",
    "Motion perception"
   ],
   "why": "Normal: 1 minute of arc, 10/10.",
   "tags": [
    "acuity"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-optics/09.webp",
     "lec": "Biophysics exercises 3",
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
   "q": "Amblyopia comes from:",
   "options": [
    "A deficit in the neural development of binocular vision",
    "A corneal refraction problem",
    "A lens deformation",
    "Early ageing of the eye"
   ],
   "why": "Patch the healthy eye before age 6.",
   "tags": [
    "amblyopia"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-optics/09.webp",
     "lec": "Biophysics exercises 3",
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
   "q": "An ametropia is:",
   "options": [
    "A disorder of ocular refraction",
    "A convergence defect",
    "Corneal inflammation",
    "Retinal degeneration"
   ],
   "why": "Myopia, hyperopia, astigmatism.",
   "tags": [
    "ametropia"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-optics/10.webp",
     "lec": "Biophysics exercises 3",
     "n": 10
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "No.",
    "Keratitis.",
    "No."
   ]
  },
  {
   "q": "In myopia, the image of a distant point forms:",
   "options": [
    "In front of the retina",
    "Behind the retina",
    "On the retina",
    "Blurred at all distances"
   ],
   "why": "Eye too powerful or too long.",
   "tags": [
    "myopia"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-optics/10.webp",
     "lec": "Biophysics exercises 3",
     "n": 10
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Hyperopia.",
    "Normal eye.",
    "Near vision is clear."
   ]
  },
  {
   "q": "Axial myopia is caused by:",
   "options": [
    "An eye that is too long",
    "Too much corneal curvature",
    "A weak lens",
    "A higher lens index"
   ],
   "why": "The others give refractive myopia or hyperopia.",
   "tags": [
    "axial myopia"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-optics/11.webp",
     "lec": "Biophysics exercises 3",
     "n": 11
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Curvature myopia.",
    "Hyperopia.",
    "Index myopia."
   ]
  },
  {
   "q": "Hyperopia is:",
   "options": [
    "An eye that is not powerful enough",
    "An eye that is too long",
    "An eye that is too powerful",
    "Excess corneal curvature"
   ],
   "why": "Image behind the retina.",
   "tags": [
    "hyperopia"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-optics/11.webp",
     "lec": "Biophysics exercises 3",
     "n": 11
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Myopia.",
    "Myopia.",
    "Myopia."
   ]
  },
  {
   "q": "An eye with blurred distance vision corrected by spherical lenses is:",
   "options": [
    "Myopic",
    "Emmetropic",
    "Presbyopic",
    "Hyperopic"
   ],
   "why": "Diverging spherical lenses.",
   "tags": [
    "myopia"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-optics/12.webp",
     "lec": "Biophysics exercises 3",
     "n": 12
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "No defect.",
    "Near vision.",
    "A young hyperope accommodates for distance."
   ]
  },
  {
   "q": "Accommodation:",
   "options": [
    "Is essential for near vision",
    "Is mainly due to the lens",
    "Decreases with age",
    "Is a corneal sphericity defect"
   ],
   "why": "It is a normal process.",
   "tags": [
    "accommodation"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-optics/13.webp",
     "lec": "Biophysics exercises 3",
     "n": 13
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "Yes.",
    "Yes.",
    "Presbyopia.",
    "That is astigmatism."
   ]
  },
  {
   "q": "Refractive surgery for myopia:",
   "options": [
    "Corrects the cornea's curvature",
    "Shortens the eye",
    "Increases lens power",
    "Lowers lens index"
   ],
   "why": "It flattens the cornea.",
   "tags": [
    "surgery"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-optics/15.webp",
     "lec": "Biophysics exercises 3",
     "n": 15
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
   "q": "Presbyopia:",
   "options": [
    "Is a disorder of accommodation",
    "Appears later in myopes",
    "Is a disorder of distance vision",
    "Is corrected with diverging lenses"
   ],
   "why": "Converging lenses for near vision.",
   "tags": [
    "presbyopia"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-optics/19.webp",
     "lec": "Biophysics exercises 3",
     "n": 19
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Yes.",
    "Yes.",
    "Near vision.",
    "Converging."
   ]
  },
  {
   "q": "About the eye's dioptrics:",
   "options": [
    "Its power comes mainly from the anterior cornea",
    "The model has three diopters",
    "Total power at rest is 74 D",
    "The anterior lens surface faces the vitreous"
   ],
   "why": "Four diopters, about 64 D. The anterior lens faces aqueous humour.",
   "tags": [
    "dioptrics"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/biophys1-exercises-optics/20.webp",
     "lec": "Biophysics exercises 3",
     "n": 20
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Four.",
    "About 64 D.",
    "Aqueous humour."
   ]
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Optics principle?",
   "back": "Fermat."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Diopter power?",
   "back": "(n₂ − n₁)/r."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Eye power?",
   "back": "About 64 D, cornea +48."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Myopia?",
   "back": "Image in front, diverging lens."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Presbyopia?",
   "back": "Lost accommodation, converging lens."
  }
 ],
 "deeper": [],
 "resources": [],
 "checks": [],
 "sources": [],
 "verified": "15 Dec 2026",
 "examProfile": {
  "weight": 0,
  "target": 23,
  "styleNote": "Single-answer and choose-all questions on the slide content."
 }
};
