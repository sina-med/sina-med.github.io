/* cellbio1: 4 lectures, merged for upload. Edit the source files, not this one. */
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["cellbio1-methods"] = {
 "id": "cellbio1-methods",
 "subject": "cellbio1",
 "group": "Cell biology",
 "title": "Cell study methods: microscopy, histology and cell culture",
 "sourceFile": "Chap1 Cell Studying Methods (2025) (Cell Biology, Pr. Aboussaouira)",
 "sourceUrl": "https://drive.google.com/file/d/1Saw5PTa_i1gPTQudhY2gqCzGGSfpniV2/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Why study cells, and at which level",
   "html": "<p>Cells are studied at three levels: <strong>morphological</strong> (microscopy), <strong>biochemical</strong> (electrophoresis, chromatography, ELISA: see biochemistry) and <strong>physiological</strong> (<strong>cell culture</strong>). In medicine these methods <strong>confirm diagnoses</strong> (biopsy in cancer) and <strong>identify germs</strong> (tuberculosis in sputum). Six microscopes serve medicine: LM, FM, CM, RM (inverted), TEM and SEM.</p>"
  },
  {
   "id": "s1",
   "title": "Microscopes",
   "html": "<p><strong>Light microscope (LM)</strong>: base, handle and optical tube; lamp lights the specimen from below; three glass lenses: <strong>condenser</strong> (focuses the light on the specimen), <strong>objective</strong> (4×, 10×, 100×) and <strong>ocular</strong> or eyepiece (10×). Observes cell structure (membrane, cytoplasm, nucleus) and confirms diagnosis. It cannot show labelling or living unstained cells, hence three special light microscopes. <strong>Fluorescent</strong>: an LM with a UV lamp in place of the light lamp, which detects fluorescent labelling molecules and helps specify the cancer type. <strong>Confocal</strong>: an improved fluorescent microscope, higher resolution and better localisation of the fluorescence. <strong>Reverse (inverted)</strong>: lamp on top, objective under the stage, observes <strong>living, unstained cells of a culture</strong> (embryos in assisted reproduction); its special objective is a phase-contrast optic that turns the <strong>phase</strong> differences of a transparent cell into <strong>amplitude</strong> (brightness) differences. Slide 22 says the reverse, amplitude into phase.</p>\n<p>Resolution: light and special microscopes reach about <strong>1000×</strong> (structure); none shows organelles. The electron microscope reaches about <strong>100 000×</strong> (<strong>ultrastructure</strong>, organelles).</p>\n<p><strong>TEM</strong>: same layout as the LM, but an <strong>electron beam</strong> replaces the lamp, the three lenses (condenser, objective, ocular) are <strong>magnetic</strong>, and a <strong>vacuum pump</strong> keeps the beam undeflected on its path (slide 25 blames magnetic fields; the vacuum prevents collisions with air molecules, the magnetic lenses bend the beam on purpose). <strong>SEM</strong>: the beam scans the biopsy surface; gives <strong>3D images</strong>, topography and cell reliefs of whole cells, bacteria and viruses.</p>\n<table><thead><tr><th>Microscope</th><th>Components</th><th>Shows</th></tr></thead><tbody><tr><td>LM</td><td>Lamp, condenser, objective, ocular</td><td>Structure</td></tr><tr><td>FM</td><td>UV lamp, condenser, objective, ocular</td><td>Labelled cells</td></tr><tr><td>CM</td><td>FM layout with laser, pinhole, photomultiplier</td><td>Labelled cells, more precisely</td></tr><tr><td>RM</td><td>LM, inverted, special objective</td><td>Living, unstained cultured cells</td></tr><tr><td>TEM</td><td>Electron beam, condenser, objective, ocular, vacuum pump</td><td>Ultrastructure, organelles</td></tr><tr><td>SEM</td><td>Electron beam source, detector, converter, TV monitor</td><td>3D cell image, topography, reliefs</td></tr></tbody></table>"
  },
  {
   "id": "s2",
   "title": "Preparing samples: smears and histology",
   "html": "<p><strong>Cytology (smears)</strong> is for <strong>free cells</strong>: blood, bone marrow, ascitic fluid, cerebrospinal fluid, vaginal and oral cells. Blood smear: drop at the slide edge, spread with a second slide, <strong>air-dry</strong> by shaking, stain with <strong>MGG (May-Grünwald-Giemsa)</strong>. <strong>Histology</strong> is for <strong>consistent tissues</strong>, in the order <strong>sampling, fixation, inclusion, sectioning, staining</strong>.</p>\n<table><thead><tr><th>Step</th><th>What it does</th></tr></thead><tbody><tr><td>Fixation</td><td>Avoids cell damage and keeps the tissue life-like; Bouin liquid</td></tr><tr><td>Inclusion (embedding)</td><td>Replaces intracellular water with paraffin, hardening the tissue for thin sections</td></tr><tr><td>Sectioning (microtomy)</td><td>Microtome with a razor, cryostat for frozen tissue; 3-4 µm so that photons can cross the tissue</td></tr><tr><td>Staining</td><td>Gives contrast to transparent structures whose refractive indices are very close</td></tr></tbody></table>\n<p>Two stain types: basic stains (<strong>haematoxylin</strong>) colour the <strong>nucleus blue</strong>; acidic stains (<strong>eosin</strong>) colour the <strong>cytoplasm pink</strong>. Standard stainings: <strong>HE</strong> (haematein-eosin), and <strong>HES</strong> (adds saffron, <strong>fibres in yellow</strong>, used for fibrosis).</p>"
  },
  {
   "id": "s3",
   "title": "Cell culture",
   "html": "<p>Medical uses: <strong>karyotype</strong> (chromosomes for genetic diseases); drug development for <strong>marketing authorisation</strong> in three steps (1 in vitro test, 2 animal test, 3 human clinical test); <strong>assisted reproduction</strong> (in vitro fertilisation).</p>\n<table><thead><tr><th>Condition</th><th>Value</th></tr></thead><tbody><tr><td>Temperature</td><td>37 °C, in the incubator</td></tr><tr><td>pH</td><td>7 to 7.4, kept by a 5% CO₂ atmosphere in the incubator</td></tr><tr><td>Sterility</td><td>Laminar flow hood, germicidal UV lamp</td></tr><tr><td>Medium</td><td>Solid or liquid (MEM, RPMI 1640): water, mineral salts, vitamins, amino acids or proteins, glucose, antibiotics, fetal calf serum, growth factors</td></tr></tbody></table>\n<p>Steps, under the culture hood: remove a sample of living tissue; <strong>mechanical dissociation</strong> with scalpel or scissors; <strong>trypsination</strong>, enzymatic dissociation with trypsin or collagenase; count the cells under the microscope; add nutrient medium (10⁶ cells per 10 ml); incubate at 37 °C and pH 7; count the cells each morning with the inverted microscope; transplant into other flasks when the number exceeds 10⁶ cells per 10 ml.</p>"
  }
 ],
 "exam": [
  "Three levels: morphological, biochemical, physiological (culture).",
  "LM: condenser, objective (4-100×), eyepiece (10×); ~1,000×.",
  "Fluorescence: UV lamp, labelled cells; confocal: higher resolution.",
  "Inverted: living unstained cultured cells (IVF embryos).",
  "TEM: electron beam, magnetic lenses, vacuum; ~100,000×, ultrastructure.",
  "SEM: 3D surface images.",
  "Smear: spread, air-dry, MGG stain.",
  "Histology: sampling, fixation (Bouin), paraffin inclusion, 3-4 µm sections, staining.",
  "HE: haematoxylin nuclei blue, eosin cytoplasm pink; HES fibres yellow.",
  "Culture: 37 °C, pH 7-7.4, 5% CO₂, sterile hood, RPMI/MEM; trypsin dissociation."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "The six microscopes of medicine",
   "caption": "Light-based vs electron-based. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"240\" y1=\"70\" x2=\"280\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"480\" y1=\"70\" x2=\"520\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"480\" y1=\"200\" x2=\"520\" y2=\"200\"/>",
   "parts": {
    "lm": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"40\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Light (LM): stained",
      "sections, ~1,000×"
     ],
     "lx": 140,
     "ly": 68
    },
    "fm": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"280\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Fluorescent (FM): UV lamp,",
      "labelled cells"
     ],
     "lx": 380,
     "ly": 68
    },
    "cm": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"520\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Confocal (CM): sharper",
      "fluorescence, laser"
     ],
     "lx": 620,
     "ly": 68
    },
    "rm": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"40\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Inverted: living unstained",
      "cultured cells, IVF"
     ],
     "lx": 140,
     "ly": 198
    },
    "tem": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"280\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "TEM: electron beam, vacuum,",
      "ultrastructure ~100,000×"
     ],
     "lx": 380,
     "ly": 198
    },
    "sem": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"520\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "SEM: 3D surface",
      "(cells, bacteria, viruses)"
     ],
     "lx": 620,
     "ly": 198
    }
   },
   "arrows": {
    "lm": [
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
    "fm": [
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
    "cm": [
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
    "rm": [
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
    "tem": [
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
    "sem": [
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
   "root": "Cell study methods",
   "branches": [
    [
     "Microscopy",
     [
      "Light: ~1,000×",
      "Fluorescence, confocal",
      "Inverted (culture)",
      "TEM: ultrastructure",
      "SEM: 3D surface"
     ]
    ],
    [
     "Cytology",
     [
      "Smears (blood, marrow, CSF)",
      "MGG stain"
     ]
    ],
    [
     "Histology",
     [
      "Fixation (Bouin)",
      "Paraffin inclusion",
      "3-4 µm sections",
      "HE, HES"
     ]
    ],
    [
     "Cell culture",
     [
      "37 °C, pH 7-7.4, 5% CO₂",
      "Sterile hood",
      "Trypsin",
      "Karyotype, IVF, drugs"
     ]
    ]
   ]
  }
 },
 "mcqs": [
  {
   "q": "The transmission electron microscope (TEM) components are:",
   "options": [
    "electron beam",
    "UV lamp",
    "vacuum pump",
    "ocular lens",
    "modified objective"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "An earlier answer key for this paper left out the ocular lens. It belongs to the TEM: the TEM keeps the three lenses of the light microscope as magnetic lenses (condenser, objective, ocular), and adds an electron beam source in place of the lamp and a vacuum pump. The slide 31 table lists TEM as electron beam, condenser, objective, ocular, vacuum pump.",
   "notes": [
    "",
    "The UV lamp replaces the ordinary lamp in the fluorescent microscope.",
    "",
    "",
    "The special, modified objective belongs to the inverted microscope."
   ],
   "miss": [
    null,
    "uv-lamp-in-tem",
    null,
    null,
    "modified-objective-in-tem"
   ],
   "tags": [
    "TEM - components"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/25.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 25
    },
    {
     "src": "files/slides/cellbio1-methods/31.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 31
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-cellbio-jan23",
    "label": "Cell biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "The reverse microscope leads to observe:",
   "options": [
    "labelled cell",
    "cultured cells",
    "3D cell shape",
    "organelles",
    "living cells"
   ],
   "answers": [
    1,
    4
   ],
   "multi": true,
   "why": "The reverse, or inverted, microscope puts the lamp on top and the objective under the stage; it is used to observe living, unstained cells of a cell culture. Its special objective works by phase contrast: light crossing an unstained cell is shifted in phase but not dimmed, and the optics turn those phase differences into brightness differences. Slide 22 words it the other way round, amplitude into phase.",
   "notes": [
    "Labelled cells are seen with the fluorescent and confocal microscopes.",
    "",
    "3D images of the cell surface come from the scanning electron microscope.",
    "Organelles are ultrastructure, seen only with the electron microscope at about 100 000×.",
    ""
   ],
   "miss": [
    "labelling-in-rm",
    null,
    "3d-in-rm",
    "organelles-in-rm",
    null
   ],
   "tags": [
    "inverted microscope - use"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/22.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 22
    },
    {
     "src": "files/slides/cellbio1-methods/31.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 31
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-cellbio-jan23",
    "label": "Cell biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "The sectioning step of histological technique for optical microscope involves:",
   "options": [
    "endoscopic forceps",
    "automaton",
    "microtome",
    "cryostat",
    "CO2 incubator"
   ],
   "answers": [
    2,
    3
   ],
   "multi": true,
   "why": "Microtomy cuts sections 3 to 4 µm thick with a razor-fitted microtome, or with a cryostat for frozen tissue, and lays them on glass slides so that light can cross the tissue.",
   "notes": [
    "Forceps take the biopsy at the sampling step; they do not cut sections.",
    "An automaton is not the cutting tool: sections come from a microtome or, for frozen tissue, a cryostat.",
    "",
    "",
    "The CO2 incubator holds cell cultures at 37 °C and pH 7 to 7.4; it has no place in histology."
   ],
   "miss": [
    "sampling-tool-as-sectioning",
    "automaton-as-sectioning",
    null,
    null,
    "culture-tool-in-histology"
   ],
   "tags": [
    "histology - sectioning tools"
   ],
   "level": "recall",
   "sec": "s2",
   "origin": {
    "kind": "past",
    "paper": "y1-cellbio-jan23",
    "label": "Cell biology exam 2023"
   },
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/41.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 41
    }
   ]
  },
  {
   "q": "Biopsy fixation for histological technique needs:",
   "options": [
    "osmic acid",
    "glutaraldehyde",
    "heavy metal salts",
    "Bouin liquid",
    "synthetic resins"
   ],
   "answers": [
    3
   ],
   "multi": true,
   "why": "Fixation avoids cell damage and preserves the tissue in a life-like state; for the light microscope, medicine uses Bouin liquid.",
   "notes": [
    "Osmic acid is not the fixative the lecture names; Bouin liquid fixes biopsies for the light microscope.",
    "Glutaraldehyde is not the fixative the lecture names; medicine fixes biopsies for the light microscope with Bouin liquid.",
    "Heavy metal salts are not a fixative; the lecture names Bouin liquid for fixation.",
    "",
    "Synthetic resins are not a fixative; paraffin embeds the tissue at the inclusion step, after fixation."
   ],
   "miss": [
    "em-reagent-for-lm",
    "em-reagent-for-lm",
    "em-reagent-for-lm",
    null,
    "embedding-as-fixation"
   ],
   "tags": [
    "histology - fixation"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/39.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 39
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-cellbio-jan23",
    "label": "Cell biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "The photonic microscope is constituted of:",
   "options": [
    "a photonic lamp and a condenser",
    "a modified objective",
    "an ocular",
    "a UV lamp"
   ],
   "answers": [
    0,
    2
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows slides 7 and 31. The light microscope's optical tube holds a lamp that lights the specimen from below and three glass lenses: the condenser, the objective and the ocular.",
   "notes": [
    "",
    "The modified objective belongs to the inverted microscope; the light microscope has an ordinary objective of 4×, 10× or 100×.",
    "",
    "The UV lamp replaces the ordinary lamp in the fluorescent microscope."
   ],
   "miss": [
    null,
    "modified-objective-in-lm",
    null,
    "uv-lamp-in-lm"
   ],
   "tags": [
    "light microscope - components"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/07.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 7
    },
    {
     "src": "files/slides/cellbio1-methods/31.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 31
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "cell1-practice-mcq-midterm",
    "label": "Cell biology practice MCQs"
   },
   "followUps": {}
  },
  {
   "q": "The fluorescent microscope components are:",
   "options": [
    "electron source",
    "modified objective",
    "pinhole",
    "ocular",
    "condenser"
   ],
   "answers": [
    3,
    4
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows slides 15 and 31. The fluorescent microscope is a light microscope with a UV lamp instead of the ordinary lamp, so it keeps the condenser, objective and ocular; the UV light detects fluorescent labelling molecules.",
   "notes": [
    "An electron source replaces the lamp only in the electron microscopes.",
    "The modified objective belongs to the inverted microscope.",
    "The pinhole, with a laser and a photomultiplier, is what the confocal microscope adds.",
    "",
    ""
   ],
   "miss": [
    "electron-source-in-fm",
    "modified-objective-in-fm",
    "pinhole-in-fm",
    null,
    null
   ],
   "tags": [
    "fluorescent microscope - components"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/15.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 15
    },
    {
     "src": "files/slides/cellbio1-methods/31.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 31
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "cell1-tutorial1-methods-fm25",
    "label": "Cell biology tutorial 2025"
   },
   "followUps": {}
  },
  {
   "q": "The confocal microscope:",
   "options": [
    "is a modified fluorescent microscope",
    "involves a photomultiplier",
    "involves an objective",
    "involves an electronic source",
    "involves a pinhole"
   ],
   "answers": [
    0,
    1,
    2,
    4
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows the comparison table on slide 31. The confocal microscope is an improved fluorescent microscope with higher resolution and better localisation of the fluorescence; it uses a laser, condenser, objective, ocular, pinhole and photomultiplier.",
   "notes": [
    "",
    "",
    "",
    "Only the electron microscopes use an electron source; the confocal microscope uses a laser.",
    ""
   ],
   "miss": [
    null,
    null,
    null,
    "electron-source-in-cm",
    null
   ],
   "tags": [
    "confocal microscope - components"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/31.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 31
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "cell1-others-cmq-chap1-2025",
    "label": "Cell biology MCQs 2025"
   },
   "followUps": {}
  },
  {
   "q": "The TEM leads to observe:",
   "options": [
    "cell ultrastructure",
    "cell structure",
    "living cells",
    "cell labelling",
    "organelles"
   ],
   "answers": [
    0,
    4
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows slides 24 and 31. The light microscopes reach about 1000× and show structure; the electron microscope reaches about 100 000× and shows ultrastructure, the organelles.",
   "notes": [
    "",
    "Cell structure, membrane, cytoplasm and nucleus, is the light microscope's level at about 1000×.",
    "Living, unstained cultured cells are observed with the inverted microscope.",
    "Labelled cells are seen with the fluorescent and confocal microscopes.",
    ""
   ],
   "miss": [
    null,
    "structure-as-tem",
    "living-cells-in-tem",
    "labelling-in-tem",
    null
   ],
   "tags": [
    "TEM - use"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/24.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 24
    },
    {
     "src": "files/slides/cellbio1-methods/31.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 31
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "cell1-practice-mcq-midterm",
    "label": "Cell biology practice MCQs"
   },
   "followUps": {}
  },
  {
   "q": "The TEM is constituted of:",
   "options": [
    "UV lamp",
    "condenser",
    "objective",
    "three glass lenses",
    "electron source"
   ],
   "answers": [
    1,
    2,
    4
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows slide 25. The TEM keeps the light microscope's plan of a source and three lenses, but the source emits electrons and the condenser, objective and ocular are magnetic bands rather than glass.",
   "notes": [
    "The UV lamp is the source of the fluorescent microscope.",
    "",
    "",
    "Glass lenses belong to the light microscopes; the TEM's three lenses are magnetic bands.",
    ""
   ],
   "miss": [
    "uv-lamp-in-tem",
    null,
    null,
    "glass-lenses-in-tem",
    null
   ],
   "tags": [
    "TEM - magnetic lenses"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/25.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 25
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "cell1-self-assessment-chap1",
    "label": "Cell biology self-assessment 2025"
   },
   "followUps": {}
  },
  {
   "q": "The SEM leads to observe:",
   "options": [
    "cell structure",
    "3D images",
    "organelles",
    "labelled cells",
    "cell reliefs"
   ],
   "answers": [
    1,
    4
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows slides 28 and 31. The SEM scans the biopsy with electrons; its detector, converter and monitor give 3D images of the cell surface, its topography and reliefs, for whole cells, bacteria and viruses.",
   "notes": [
    "Cell structure, membrane, cytoplasm and nucleus, is the light microscope's use.",
    "",
    "Organelles inside the cell are the TEM's use; the SEM shows surfaces.",
    "Labelled cells are seen with the fluorescent and confocal microscopes.",
    ""
   ],
   "miss": [
    "structure-as-sem",
    null,
    "organelles-in-sem",
    "labelling-in-sem",
    null
   ],
   "tags": [
    "SEM - use"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/28.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 28
    },
    {
     "src": "files/slides/cellbio1-methods/31.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 31
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "cell1-tutorial1-methods-fm25",
    "label": "Cell biology tutorial 2025"
   },
   "followUps": {}
  },
  {
   "q": "The microscope medical applications are:",
   "options": [
    "cancer diagnosis",
    "assisted medical procreation, AMP",
    "karyotype analysis",
    "blood pressure measurement",
    "glycemia measurement"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows slides 7 and 15 and the lecture's medical applications. The light microscope confirms cancer on a biopsy and the fluorescent microscope specifies its type; the inverted microscope follows the embryo in assisted medical procreation; a karyotype is read by looking at the lined-up chromosomes under the microscope.",
   "notes": [
    "",
    "",
    "",
    "Blood pressure is measured with a pressure cuff, not with a microscope.",
    "Glycemia is measured by a biochemical assay of blood glucose, not by microscopy."
   ],
   "miss": [
    null,
    null,
    null,
    "non-microscopy-use",
    "non-microscopy-use"
   ],
   "tags": [
    "microscopy - medical uses"
   ],
   "level": "understanding",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/07.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 7
    },
    {
     "src": "files/slides/cellbio1-methods/15.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 15
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "cell1-tutorial1-methods-fm25",
    "label": "Cell biology tutorial 2025"
   },
   "followUps": {}
  },
  {
   "q": "A cytological sampling:",
   "options": [
    "concerns muscle",
    "is stained by HES",
    "concerns blood",
    "uses a carrot",
    "concerns ascitic liquid"
   ],
   "answers": [
    2,
    4
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows the cytology slides. Cytology studies free cells spread as smears: blood, bone marrow, ascitic fluid, cerebrospinal fluid, vaginal or oral cells; smears are stained with MGG.",
   "notes": [
    "Muscle is a consistent tissue, processed by histology into sections.",
    "HES stains histological sections; smears are stained with MGG.",
    "",
    "A solid core of tissue taken by biopsy goes to histology; cytology works on free cells spread as smears.",
    ""
   ],
   "miss": [
    "solid-tissue-as-cytology",
    "hes-on-smear",
    null,
    "core-biopsy-as-cytology",
    null
   ],
   "tags": [
    "cytology - free-cell samples"
   ],
   "level": "recall",
   "sec": "s2",
   "origin": {
    "kind": "mock",
    "paper": "cell1-practice-mcq-midterm",
    "label": "Cell biology practice MCQs"
   },
   "followUps": {}
  },
  {
   "q": "The biopsy fixation for the microscope (LM):",
   "options": [
    "involves Bouin liquid in medicine",
    "involves paraffin",
    "keeps the cells in a life-like state",
    "prevents cell damage",
    "uses fluorescent labelling"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows slide 39. Fixation avoids cell damage and preserves the tissue in a life-like state; in medicine it uses Bouin liquid.",
   "notes": [
    "",
    "Paraffin belongs to inclusion, the next step: it replaces intracellular water and hardens the tissue.",
    "",
    "",
    "Fluorescent labelling is detected with the fluorescent microscope; it is not part of fixation."
   ],
   "miss": [
    null,
    "paraffin-as-fixation",
    null,
    null,
    "labelling-as-fixation"
   ],
   "tags": [
    "histology - fixation"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/39.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 39
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "cell1-tutorial1-methods-fm25",
    "label": "Cell biology tutorial 2025"
   },
   "followUps": {}
  },
  {
   "q": "The biopsy inclusion for the light microscope:",
   "options": [
    "involves paraffin",
    "introduces contrast between cell structures",
    "uses acidic stains",
    "prepares the biopsy for the section step",
    "uses the Bouin mixture"
   ],
   "answers": [
    0,
    3
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows slide 40. Inclusion, or embedding, replaces intracellular water by paraffin; the hardened tissue can then be cut into thin sections.",
   "notes": [
    "",
    "Contrast between transparent structures is the job of staining.",
    "Acidic stains such as eosin belong to the staining step.",
    "",
    "Bouin liquid is the fixative, used at the step before inclusion."
   ],
   "miss": [
    null,
    "staining-as-inclusion",
    "staining-as-inclusion",
    null,
    "fixative-as-inclusion"
   ],
   "tags": [
    "histology - inclusion"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/40.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 40
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "cell1-practice-mcq-midterm",
    "label": "Cell biology practice MCQs"
   },
   "followUps": {}
  },
  {
   "q": "Standard stainings for histological sections:",
   "options": [
    "stain nucleus in yellow",
    "stain fibers in blue",
    "stain cytoplasm in pink",
    "are HE and HES"
   ],
   "answers": [
    2,
    3
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows slide 44. The two standard stainings are hematein-eosin, nucleus blue and cytoplasm pink, and HES, which adds fibres in yellow and is used for fibrosis.",
   "notes": [
    "The nucleus stains blue with the basic stain hematoxylin; yellow is the colour of fibres in HES.",
    "Fibres stain yellow in HES; blue is the colour of the nucleus.",
    "",
    ""
   ],
   "miss": [
    "stain-colour-swap",
    "stain-colour-swap",
    null,
    null
   ],
   "tags": [
    "staining - standard stains"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/44.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 44
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "cell1-others-cmq-chap1-2025",
    "label": "Cell biology MCQs 2025"
   },
   "followUps": {}
  },
  {
   "q": "Hematein Eosin (HE) staining for histological biopsy:",
   "options": [
    "stains fibers in yellow",
    "is a standard staining",
    "stains cytoplasm in pink",
    "stains nucleus in blue"
   ],
   "answers": [
    1,
    2,
    3
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows slides 43 and 44. HE is one of the two standard stainings: the basic stain hematoxylin colours the nucleus blue and the acidic stain eosin colours the cytoplasm pink. Yellow fibres need the saffron of HES.",
   "notes": [
    "Fibres in yellow are the addition of HES, the staining used for fibrosis.",
    "",
    "",
    ""
   ],
   "miss": [
    "hes-as-he",
    null,
    null,
    null
   ],
   "tags": [
    "staining - HE"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/43.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 43
    },
    {
     "src": "files/slides/cellbio1-methods/44.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 44
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "cell1-self-assessment-chap1",
    "label": "Cell biology self-assessment 2025"
   },
   "followUps": {}
  },
  {
   "q": "The steps of cell culture are the:",
   "options": [
    "cell counting",
    "trypsination with enzyme",
    "nutritive liquid addition",
    "Bouin fixation",
    "living fragment sampling"
   ],
   "answers": [
    0,
    1,
    2,
    4
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows slide 55. Under the culture hood: sample living tissue, dissociate it mechanically then with trypsin or collagenase, count the cells, add nutrient medium at 10⁶ cells per 10 ml, incubate at 37 °C, count every morning and transplant into other flasks when the cells are too many.",
   "notes": [
    "",
    "",
    "",
    "Fixation kills and preserves tissue for histology; a culture needs living cells.",
    ""
   ],
   "miss": [
    null,
    null,
    null,
    "fixation-in-culture",
    null
   ],
   "tags": [
    "cell culture - steps"
   ],
   "level": "recall",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/55.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 55
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "cell1-others-cmq-chap1-2025",
    "label": "Cell biology MCQs 2025"
   },
   "followUps": {}
  },
  {
   "q": "The cell culture involves:",
   "options": [
    "the permease to dissociate the cells",
    "a laminar flow hood",
    "a nutritive medium as MEM",
    "a maximum of sterility",
    "a nutritive medium as RPMI1640"
   ],
   "answers": [
    1,
    2,
    3,
    4
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows slides 53 and 55. Nutrient media are MEM or RPMI1640; sterility comes from the laminar flow hood and a germicidal UV lamp; cells are dissociated by trypsin or collagenase.",
   "notes": [
    "Permeases are membrane carrier proteins; cells are dissociated by trypsin or collagenase.",
    "",
    "",
    "",
    ""
   ],
   "miss": [
    "permease-as-dissociation",
    null,
    null,
    null,
    null
   ],
   "tags": [
    "cell culture - materials"
   ],
   "level": "recall",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/53.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 53
    },
    {
     "src": "files/slides/cellbio1-methods/55.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 55
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "cell1-practice-mcq-midterm",
    "label": "Cell biology practice MCQs"
   },
   "followUps": {}
  },
  {
   "q": "Among the culture's conditions exist:",
   "options": [
    "a non-sterile nutritive medium",
    "a temperature of 34°C",
    "efficient cell culture recipients",
    "a sufficient nutrient cell medium",
    "a neutral pH"
   ],
   "answers": [
    2,
    3,
    4
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows slide 53. The five conditions are a temperature of 37 °C, a pH of 7 to 7.4 under 5% CO2, sterility, single-use plastic culture vessels, and a solid or liquid nutrient medium.",
   "notes": [
    "Sterility is a condition: laminar flow hood and germicidal UV lamp.",
    "Cultures are incubated at 37 °C.",
    "",
    "",
    ""
   ],
   "miss": [
    "non-sterile-culture",
    "culture-temperature",
    null,
    null,
    null
   ],
   "tags": [
    "cell culture - conditions"
   ],
   "level": "recall",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/53.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 53
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "cell1-practice-mcq-midterm",
    "label": "Cell biology practice MCQs"
   },
   "followUps": {}
  },
  {
   "q": "Among cell culture applications exist:",
   "options": [
    "karyotype analysis",
    "medical assisted procreation",
    "cancer diagnosis",
    "therapeutic drugs effects"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows the lecture's list of medical uses of cell culture: the karyotype for genetic diseases, the in vitro first step of drug testing before marketing authorisation, and in vitro fertilisation in assisted medical procreation.",
   "notes": [
    "",
    "",
    "Cancer diagnosis is confirmed on a biopsy with the light microscope, not by culturing cells.",
    ""
   ],
   "miss": [
    null,
    null,
    "diagnosis-as-culture-use",
    null
   ],
   "tags": [
    "cell culture - medical uses"
   ],
   "level": "recall",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/63.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 63
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "cell1-practice-mcq-midterm",
    "label": "Cell biology practice MCQs"
   },
   "followUps": {}
  },
  {
   "q": "During cell culture:",
   "options": [
    "laminar flow hood is used",
    "biopsy is fixed by Bouin liquid",
    "cell counting is done",
    "CO2 incubator is used",
    "trypsination involves collagenase"
   ],
   "answers": [
    0,
    2,
    3,
    4
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows slides 53 and 55. Work is done under a laminar flow hood; trypsination dissociates the tissue with trypsin or collagenase; cells are counted, then incubated at 37 °C in a CO2 incubator and counted again each morning.",
   "notes": [
    "",
    "Bouin fixation kills the cells; it belongs to histology, while culture keeps cells alive.",
    "",
    "",
    ""
   ],
   "miss": [
    null,
    "fixation-in-culture",
    null,
    null,
    null
   ],
   "tags": [
    "cell culture - steps and tools"
   ],
   "level": "recall",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/53.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 53
    },
    {
     "src": "files/slides/cellbio1-methods/55.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 55
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "cell1-self-assessment-chap1",
    "label": "Cell biology self-assessment 2025"
   },
   "followUps": {}
  },
  {
   "q": "Cell culture belongs to which level of cell study?",
   "options": [
    "Physiological study",
    "Morphological study",
    "Biochemical study",
    "Histological study"
   ],
   "answer": 0,
   "why": "The lecture separates three levels of cell study: morphological study by microscopy, biochemical study by techniques such as electrophoresis, chromatography and ELISA, and physiological study by cell culture.",
   "notes": [
    "",
    "Morphological study is microscopy.",
    "Biochemical study uses electrophoresis, chromatography and ELISA.",
    "Histological processing prepares biopsies for the microscope, which is morphological study."
   ],
   "miss": [
    null,
    "culture-level",
    "culture-level",
    "culture-level"
   ],
   "tags": [
    "cell study - three levels"
   ],
   "level": "recall",
   "sec": "s0",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/02.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 2
    }
   ]
  },
  {
   "q": "In the light microscope, the condenser:",
   "options": [
    "Magnifies the image 4×, 10× or 100×",
    "Magnifies the image a further 10×",
    "Lights the specimen from below",
    "Focuses the light on the specimen"
   ],
   "answer": 3,
   "why": "The optical tube holds a lamp that lights the specimen from below and three glass lenses: the condenser focuses the light on the specimen, the objective magnifies 4×, 10× or 100×, and the ocular magnifies the image again, 10×.",
   "notes": [
    "Magnifying 4×, 10× or 100× is the objective's role.",
    "The further 10× magnification is the ocular's, or eyepiece's, role.",
    "Lighting from below is the lamp's role; the condenser then focuses that light.",
    ""
   ],
   "miss": [
    "lens-roles",
    "lens-roles",
    "lens-roles",
    null
   ],
   "tags": [
    "light microscope - condenser"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/07.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 7
    }
   ],
   "followUps": {}
  },
  {
   "q": "A pathologist wants to specify the type of a cancer on a biopsy whose cells carry a labelling molecule that a special lamp detects. Which microscope fits?",
   "options": [
    "Scanning electron microscope",
    "Transmission electron microscope",
    "Fluorescent microscope",
    "Inverted microscope"
   ],
   "answer": 2,
   "why": "The fluorescent microscope is a light microscope with a UV lamp in place of the ordinary lamp; the UV light detects fluorescent labelling molecules, and the lecture uses it to specify the cancer type.",
   "notes": [
    "The SEM gives 3D surface images; it does not detect fluorescent labels.",
    "The TEM shows organelles with an electron beam; it has no UV lamp to detect labels.",
    "",
    "The inverted microscope shows living, unstained cultured cells, not labels."
   ],
   "miss": [
    "labelling-microscope",
    "labelling-microscope",
    null,
    "labelling-microscope"
   ],
   "tags": [
    "fluorescent microscope - cancer typing"
   ],
   "level": "application",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/15.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 15
    }
   ],
   "followUps": {}
  },
  {
   "followUps": {},
   "q": "A laboratory receives a skin biopsy and a sample of cerebrospinal fluid. How are they prepared?",
   "options": [
    "Skin as sections, fluid as a smear",
    "Both as sections stained with HE",
    "Both as smears stained with MGG",
    "Skin as a smear, fluid as sections"
   ],
   "answer": 0,
   "why": "Histology serves consistent tissues such as skin: sampling, fixation, inclusion, sectioning, staining. Cytology serves free cells such as cerebrospinal fluid, which are spread as a smear and stained with MGG.",
   "notes": [
    "",
    "Cerebrospinal fluid holds free cells and is spread as a smear; sections are for consistent tissues.",
    "Skin is consistent tissue and needs sections; only free cells are spread as smears.",
    "Skin is a consistent tissue and goes to histology; cerebrospinal fluid holds free cells and goes to cytology."
   ],
   "miss": [
    null,
    "cytology-as-section",
    "histology-as-smear",
    "cytology-histology-swap"
   ],
   "tags": [
    "cytology vs histology - sample choice"
   ],
   "level": "application",
   "sec": "s2"
  },
  {
   "followUps": {},
   "q": "In histological processing, the inclusion step comes between:",
   "options": [
    "Staining and diagnosis",
    "Fixation and sectioning",
    "Sampling and fixation",
    "Sectioning and staining"
   ],
   "answer": 1,
   "why": "The order is sampling, fixation, inclusion, sectioning, staining. Inclusion replaces the water of the fixed tissue with paraffin, which hardens it so that thin sections can be cut.",
   "notes": [
    "Staining is the last step, so nothing needs to be included after it.",
    "",
    "Sampling is followed by fixation, which preserves the tissue before anything else is done to it.",
    "Sectioning is followed by staining, and inclusion has already happened by then."
   ],
   "miss": [
    "step-order",
    null,
    "step-order",
    "step-order"
   ],
   "tags": [
    "histology - step order"
   ],
   "level": "understanding",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/40.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 40
    }
   ]
  },
  {
   "q": "In the TEM, the vacuum pump is needed to:",
   "options": [
    "Focus the beam on the biopsy",
    "Cool the biopsy under the beam",
    "Turn the electrons into an image",
    "Prevent deviation of the electrons"
   ],
   "answer": 3,
   "why": "The TEM column is kept under vacuum so that the electron beam travels without being deviated. The slide puts the deviation down to magnetic fields; in fact the vacuum stops electrons from striking air molecules and scattering, while the magnetic lenses bend the beam on purpose to focus it.",
   "notes": [
    "Focusing the beam is done by the magnetic condenser.",
    "The pump removes air from the column; cooling is not its role.",
    "In the TEM the image forms on a fluorescent screen or photographic plate; an image converter is an SEM component.",
    ""
   ],
   "miss": [
    "vacuum-role",
    "vacuum-role",
    "vacuum-role",
    null
   ],
   "tags": [
    "TEM - vacuum pump"
   ],
   "level": "understanding",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/25.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 25
    }
   ],
   "followUps": {}
  },
  {
   "q": "The SEM is built from:",
   "options": [
    "an electron detector",
    "an image converter",
    "a UV lamp",
    "a pinhole",
    "a TV monitor"
   ],
   "answers": [
    0,
    1,
    4
   ],
   "multi": true,
   "why": "The SEM has four components: an electron beam source, an electron detector, an image converter that turns electrons into images, and a TV monitor that presents the image.",
   "notes": [
    "",
    "",
    "The UV lamp is the source of the fluorescent microscope.",
    "The pinhole belongs to the confocal microscope.",
    ""
   ],
   "miss": [
    null,
    null,
    "uv-lamp-in-sem",
    "pinhole-in-sem",
    null
   ],
   "tags": [
    "SEM - components"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/28.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 28
    }
   ],
   "followUps": {}
  },
  {
   "q": "When making a blood smear, the step right after spreading the drop with a second slide is:",
   "options": [
    "Embedding the smear in paraffin",
    "Fixing the smear in Bouin liquid",
    "Air-drying the slide by shaking it",
    "Staining it with May-Grünwald-Giemsa"
   ],
   "answer": 2,
   "why": "A blood smear takes four steps: put a drop on the edge of the slide, spread it with another slide, shake the slide to air-dry it, then stain with MGG, May-Grünwald-Giemsa.",
   "notes": [
    "Paraffin embedding is a histology step for solid tissues.",
    "Bouin fixation belongs to histological processing of solid biopsies, not to smears.",
    "",
    "MGG staining is the last of the four steps, after air-drying."
   ],
   "miss": [
    "histology-step-in-smear",
    "histology-step-in-smear",
    null,
    "smear-order"
   ],
   "tags": [
    "cytology - blood smear steps"
   ],
   "level": "understanding",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/36.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 36
    }
   ],
   "followUps": {}
  },
  {
   "q": "Histological sections are cut 3-4 µm thin so that:",
   "options": [
    "Light can cross the tissue",
    "Paraffin can replace the water",
    "The fixative preserves the cells",
    "Electrons are not deviated"
   ],
   "answer": 0,
   "why": "Microtomy cuts sections 3 to 4 µm thick with a microtome, or a cryostat for frozen tissue, so that photons can cross the tissue; the sections are then laid on glass slides.",
   "notes": [
    "",
    "Paraffin replaces the water at inclusion, before sections are cut.",
    "Fixation comes before sectioning; it preserves the tissue in a life-like state.",
    "Preventing electron deviation is the role of the TEM's vacuum pump."
   ],
   "miss": [
    null,
    "section-purpose",
    "section-purpose",
    "section-purpose"
   ],
   "tags": [
    "histology - sectioning"
   ],
   "level": "understanding",
   "sec": "s2",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/41.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 41
    }
   ]
  },
  {
   "q": "Staining is needed before light microscopy because cell structures:",
   "options": [
    "Lose their contrast once fixed in Bouin liquid",
    "Are too small to resolve at about 1000× magnification",
    "Are hidden by the paraffin used for inclusion",
    "Are transparent with close refractive indices"
   ],
   "answer": 3,
   "why": "Under the light microscope cell structures are transparent and their refractive indices are very close, so staining introduces contrast: basic stains such as hematoxylin colour the nucleus blue and acidic stains such as eosin colour the cytoplasm pink.",
   "notes": [
    "Fixation preserves the tissue in a life-like state; contrast is lacking because the structures are transparent.",
    "Cell structure, membrane, cytoplasm and nucleus, is resolved at the light microscope's 1000×; only organelles need the electron microscope.",
    "Paraffin hardens the tissue for sectioning; the need for stain comes from the transparency of the structures.",
    ""
   ],
   "miss": [
    "staining-purpose",
    "staining-purpose",
    "staining-purpose",
    null
   ],
   "tags": [
    "staining - purpose"
   ],
   "level": "understanding",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/43.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 43
    }
   ],
   "followUps": {}
  },
  {
   "q": "A culture flask now holds more than 10⁶ cells per 10 ml of medium. What is done next?",
   "options": [
    "Add fetal calf serum to slow their growth",
    "Transplant part of the cells into other flasks",
    "Move the flask out of the CO2 incubator",
    "Fix the cells in Bouin liquid, then stain them with MGG"
   ],
   "answer": 1,
   "why": "Cells are counted each morning under the microscope; when their number exceeds 10⁶ cells per 10 ml of medium, they are transplanted into other flasks.",
   "notes": [
    "Fetal calf serum and growth factors are part of the medium; they support growth rather than slow it.",
    "",
    "The CO2 incubator keeps 37 °C and pH 7 to 7.4; taking the flask out would harm the culture.",
    "Fixation kills the cells, while a culture keeps them alive and growing."
   ],
   "miss": [
    "subculture",
    null,
    "subculture",
    "subculture"
   ],
   "tags": [
    "cell culture - transplanting"
   ],
   "level": "application",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/55.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 55
    }
   ],
   "followUps": {}
  },
  {
   "followUps": {},
   "q": "The 5% CO2 atmosphere of the culture incubator is there to hold the:",
   "options": [
    "Sterility of the vessels",
    "Serum level of the medium",
    "pH between 7 and 7.4",
    "Temperature at 37 °C"
   ],
   "answer": 2,
   "why": "The incubator keeps two conditions: 37 °C, and a pH of 7 to 7.4 maintained by an atmosphere with 5% CO2. Sterility comes from the laminar flow hood and a germicidal UV lamp.",
   "notes": [
    "Sterility comes from the laminar flow hood and the germicidal UV lamp, not from CO2.",
    "The serum is part of the nutrient medium and is added by hand; the gas does not set it.",
    "",
    "The incubator heater sets the temperature at 37 °C; the CO2 atmosphere is for pH."
   ],
   "miss": [
    "culture-condition-swap",
    "culture-condition-swap",
    null,
    "culture-condition-swap"
   ],
   "tags": [
    "cell culture - incubator conditions"
   ],
   "level": "understanding",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/53.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 53
    }
   ]
  },
  {
   "q": "In the marketing authorisation of a new medicine, cell culture provides:",
   "options": [
    "Step 1, the in vitro test",
    "Step 3, the human clinical test",
    "A test that replaces animal testing",
    "Step 2, the animal test"
   ],
   "answer": 0,
   "why": "Marketing authorisation for medicine, MAM, runs in three steps: step 1 is the in vitro assay on cultured cells, step 2 the animal assay and step 3 the human clinical assay.",
   "notes": [
    "",
    "The human clinical assay is step 3, done on patients.",
    "The in vitro step comes before the animal step; it does not replace it.",
    "The animal assay is step 2, done on living animals, not on cultured cells."
   ],
   "miss": [
    null,
    "mam-steps",
    "mam-replaces-animal",
    "mam-steps"
   ],
   "tags": [
    "cell culture - drug authorisation"
   ],
   "level": "understanding",
   "sec": "s3",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/50.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 50
    }
   ]
  },
  {
   "q": "Which microscope is at the arrow?",
   "target": "lm",
   "options": [
    "Confocal microscope",
    "Inverted microscope",
    "Light microscope",
    "Fluorescence microscope"
   ],
   "answer": 2,
   "why": "The arrow points to: Light microscope. Lamp, condenser, objective (4×, 10×, 100×), eyepiece (10×); observes cell structure, confirms diagnosis on biopsies.",
   "notes": [
    "The confocal microscope is the improved fluorescence microscope, with higher resolution and better localisation.",
    "The inverted microscope has its lamp on top and objective under the stage, for living cultured cells.",
    "",
    "The fluorescence microscope is the light microscope with a UV lamp, for labelled cells."
   ],
   "miss": [
    "microscope-diagram",
    "microscope-diagram",
    null,
    "microscope-diagram"
   ],
   "tags": [
    "microscopes - overview diagram"
   ],
   "level": "recall",
   "sec": "s1",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/07.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 7
    }
   ]
  },
  {
   "q": "Name the instrument the arrow points to.",
   "target": "fm",
   "options": [
    "Transmission EM",
    "Fluorescence microscope",
    "Inverted microscope",
    "Light microscope"
   ],
   "answer": 1,
   "why": "The arrow points to: Fluorescence microscope. LM with a UV lamp to detect fluorescent labels; helps specify the type of cancer.",
   "notes": [
    "The transmission EM uses an electron beam, magnetic lenses and a vacuum pump to show organelles.",
    "",
    "The inverted microscope has its lamp on top and objective under the stage, for living cultured cells.",
    "The light microscope has a lamp, condenser, objective and ocular, and shows cell structure."
   ],
   "miss": [
    "microscope-diagram",
    null,
    "microscope-diagram",
    "microscope-diagram"
   ],
   "tags": [
    "microscopes - overview diagram"
   ],
   "level": "recall",
   "sec": "s1",
   "followUps": {}
  },
  {
   "q": "Which instrument does the arrowed box stand for?",
   "target": "cm",
   "options": [
    "Transmission EM",
    "Confocal microscope",
    "Inverted microscope",
    "Fluorescence microscope"
   ],
   "answer": 1,
   "why": "The arrow points to: Confocal microscope. Improved fluorescence microscope with higher resolution and better localisation of the signal.",
   "notes": [
    "The transmission EM uses an electron beam, magnetic lenses and a vacuum pump to show organelles.",
    "",
    "The inverted microscope has its lamp on top and objective under the stage, for living cultured cells.",
    "The fluorescence microscope is the light microscope with a UV lamp, for labelled cells."
   ],
   "miss": [
    "microscope-diagram",
    null,
    "microscope-diagram",
    "microscope-diagram"
   ],
   "tags": [
    "microscopes - overview diagram"
   ],
   "level": "recall",
   "sec": "s1",
   "followUps": {}
  },
  {
   "q": "Identify the microscope marked by the arrow.",
   "target": "rm",
   "options": [
    "Inverted microscope",
    "Transmission EM",
    "Confocal microscope",
    "Fluorescence microscope"
   ],
   "answer": 0,
   "why": "The arrow points to: Inverted microscope. Lamp above, objective below the stage; observes living, unstained cells in culture (e.g. embryos in assisted reproduction).",
   "notes": [
    "",
    "The transmission EM uses an electron beam, magnetic lenses and a vacuum pump to show organelles.",
    "The confocal microscope is the improved fluorescence microscope, with higher resolution and better localisation.",
    "The fluorescence microscope is the light microscope with a UV lamp, for labelled cells."
   ],
   "miss": [
    null,
    "microscope-diagram",
    "microscope-diagram",
    "microscope-diagram"
   ],
   "tags": [
    "microscopes - overview diagram"
   ],
   "level": "recall",
   "sec": "s1",
   "followUps": {}
  },
  {
   "q": "Which label belongs at the arrow?",
   "target": "tem",
   "options": [
    "Transmission EM",
    "Scanning EM",
    "Confocal microscope",
    "Inverted microscope"
   ],
   "answer": 0,
   "why": "The arrow points to: Transmission EM. Electron source, magnetic lenses, vacuum pump; sees organelles (e.g. demyelinated axons in prion disease).",
   "notes": [
    "",
    "The scanning EM gives 3D surface images through a detector, converter and monitor.",
    "The confocal microscope is the improved fluorescence microscope, with higher resolution and better localisation.",
    "The inverted microscope has its lamp on top and objective under the stage, for living cultured cells."
   ],
   "miss": [
    null,
    "microscope-diagram",
    "microscope-diagram",
    "microscope-diagram"
   ],
   "tags": [
    "microscopes - overview diagram"
   ],
   "level": "recall",
   "sec": "s1",
   "followUps": {}
  },
  {
   "q": "Which microscope type does the arrow show?",
   "target": "sem",
   "options": [
    "Inverted microscope",
    "Confocal microscope",
    "Scanning EM",
    "Light microscope"
   ],
   "answer": 2,
   "why": "The arrow points to: Scanning EM. Electron beam scans the surface, detector and converter give 3D images of cells, bacteria, viruses.",
   "notes": [
    "The inverted microscope has its lamp on top and objective under the stage, for living cultured cells.",
    "The confocal microscope is the improved fluorescence microscope, with higher resolution and better localisation.",
    "",
    "The light microscope has a lamp, condenser, objective and ocular, and shows cell structure."
   ],
   "miss": [
    "microscope-diagram",
    "microscope-diagram",
    null,
    "microscope-diagram"
   ],
   "tags": [
    "microscopes - overview diagram"
   ],
   "level": "recall",
   "sec": "s1",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/28.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 28
    }
   ]
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>Resolution decides the word</strong>: light and special microscopes reach about <strong>1,000×</strong> and show <strong>structure</strong>; the <strong>electron</strong> microscope reaches about <strong>100,000×</strong> and shows <strong>ultrastructure</strong> — the organelles. <strong>No light microscope shows organelles</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Which microscope for which question</strong>: <strong>LM</strong> — structure · <strong>fluorescent</strong> — labelled cells (UV lamp replaces the light lamp) · <strong>confocal</strong> — the same, more precisely · <strong>inverted (reverse)</strong> — <strong>living, unstained cultured cells</strong>, with a <strong>phase-contrast</strong> objective · <strong>TEM</strong> — ultrastructure · <strong>SEM</strong> — <strong>3D surface</strong> and topography."
  },
  {
   "t": "note",
   "html": "<strong>Why the TEM needs a vacuum</strong>: to stop the electron beam <strong>colliding with air molecules</strong>. Its three lenses — condenser, objective, ocular — are <strong>magnetic</strong>, and they bend the beam on purpose."
  },
  {
   "t": "note",
   "html": "<strong>Cytology against histology</strong>: <strong>cytology (smears)</strong> is for <strong>free cells</strong> — blood, marrow, CSF, ascitic fluid — stained with <strong>MGG</strong>; <strong>histology</strong> is for <strong>consistent tissues</strong>, in the order <strong>sampling, fixation, inclusion, sectioning, staining</strong>."
  },
  {
   "t": "note",
   "html": "<strong>What each step of histology is for</strong>: <strong>fixation</strong> keeps the tissue life-like (Bouin) · <strong>inclusion</strong> replaces intracellular water with <strong>paraffin</strong> so it can be cut · <strong>sectioning</strong> at <strong>3 to 4 µm</strong>, thin enough for photons to cross · <strong>staining</strong> gives contrast, because the refractive indices are too close."
  },
  {
   "t": "note",
   "html": "<strong>Basic against acidic stains</strong>: <strong>basic (haematoxylin)</strong> colours the <strong>nucleus blue</strong>; <strong>acidic (eosin)</strong> colours the <strong>cytoplasm pink</strong>. <strong>HES</strong> adds saffron, which stains <strong>fibres yellow</strong> — used for fibrosis."
  },
  {
   "t": "note",
   "html": "<strong>Culture conditions</strong>: <strong>37 °C</strong>, <strong>pH 7 to 7.4 held by a 5% CO₂ atmosphere</strong>, sterility under a laminar flow hood, and a medium (MEM, RPMI 1640) with <strong>fetal calf serum</strong> and growth factors. Cells are transplanted when they pass <strong>10⁶ per 10 mL</strong>."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Three levels of cell study?",
   "back": "Morphological (microscopy), biochemical (electrophoresis, chromatography, ELISA), physiological (cell culture)."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Light microscope components?",
   "back": "Light source, condenser (focuses light), objective (4×, 10×, 100×), eyepiece (10×); base, arm, optical tube."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Special light microscopes?",
   "back": "Fluorescence (UV, labelled cells), confocal (higher-resolution fluorescence), inverted (living unstained cultured cells)."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "TEM vs SEM?",
   "back": "TEM: electron beam, magnetic lenses, vacuum, internal ultrastructure (~100,000×). SEM: scans surface, 3D images of cells, bacteria, viruses."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Steps of a blood smear?",
   "back": "Drop at slide edge, spread with a second slide, air-dry, stain with MGG."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Steps of histological processing?",
   "back": "Sampling, fixation (Bouin), inclusion (paraffin), sectioning (3-4 µm microtome), staining (HE, HES)."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "HE and HES?",
   "back": "HE: haematoxylin nuclei blue, eosin cytoplasm pink. HES: plus saffron, fibres yellow."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Cell culture conditions?",
   "back": "37 °C, pH 7-7.4, 5% CO₂ incubator, sterility (hood, UV), sterile vessels, MEM/RPMI 1640 medium with serum and antibiotics."
  },
  {
   "id": "x8",
   "type": "text",
   "front": "Cell culture steps?",
   "back": "Tissue sample, mechanical then enzymatic (trypsin) dissociation, count, add medium (~10⁶/10 mL), incubate, daily counts, subculture."
  },
  {
   "id": "img-lm",
   "type": "image",
   "target": "lm",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Light microscope. Lamp, condenser, objective (4×, 10×, 100×), eyepiece (10×); observes cell structure, confirms diagnosis on biopsies."
  },
  {
   "id": "img-fm",
   "type": "image",
   "target": "fm",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Fluorescence microscope. LM with a UV lamp to detect fluorescent labels; helps specify the type of cancer."
  },
  {
   "id": "img-cm",
   "type": "image",
   "target": "cm",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Confocal microscope. Improved fluorescence microscope with higher resolution and better localisation of the signal."
  },
  {
   "id": "img-rm",
   "type": "image",
   "target": "rm",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Inverted microscope. Lamp above, objective below the stage; observes living, unstained cells in culture (e.g. embryos in assisted reproduction)."
  },
  {
   "id": "img-tem",
   "type": "image",
   "target": "tem",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Transmission EM. Electron source, magnetic lenses, vacuum pump; sees organelles (e.g. demyelinated axons in prion disease)."
  },
  {
   "id": "img-sem",
   "type": "image",
   "target": "sem",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Scanning EM. Electron beam scans the surface, detector and converter give 3D images of cells, bacteria, viruses."
  }
 ],
 "deeper": [
  {
   "title": "Why electron microscopes see more",
   "html": "<p>What limits a microscope is the wavelength of what it uses to 'see'. Visible light cannot separate structures closer than about 0.2 µm, so organelles blur together. Electrons have a far shorter wavelength, so an electron microscope can separate much finer detail, revealing membranes and organelles; the price is a vacuum and dead, specially prepared samples.</p><p class='src'>Source: the lecture's light and special microscope limits slide.</p>"
  },
  {
   "title": "Why tissues are stained",
   "html": "<p>Most cell structures are colourless and have similar refractive indices, so an unstained section looks almost blank. Haematoxylin, a basic dye, binds acidic structures such as DNA in the nucleus, and eosin, an acidic dye, binds basic proteins in the cytoplasm. The blue-pink contrast lets pathologists read tissue architecture and spot tumours.</p><p class='src'>Source: the lecture's staining slides.</p>"
  }
 ],
 "resources": [
  {
   "title": "Microscopy basics (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/structure-of-a-cell",
   "kind": "Website",
   "why": "Cell structure and microscopy.",
   "note": ""
  },
  {
   "title": "Histology techniques (video linked in the lecture)",
   "url": "https://www.youtube.com/watch?v=P0cZKCfyUwE",
   "kind": "Video",
   "why": "Tissue processing from biopsy to slide.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Microscopy basics (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/structure-of-a-cell"
  },
  {
   "name": "Histology techniques (video linked in the lecture)",
   "url": "https://www.youtube.com/watch?v=P0cZKCfyUwE"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 1,
  "target": 40,
  "styleNote": "Cell biology exam: a short stem ending in a colon, four or five options, choose all with one to three right. Wrong options give a part or use of a neighbouring microscope (UV lamp or modified objective to the TEM, organelles or labelling to the inverted microscope), an electron-microscopy reagent to light-microscope fixation, or a culture tool to histology. Asked here: TEM components, inverted microscope uses, sectioning tools, fixation. The professor's practice MCQs and tutorials add stains, smears and cell culture conditions, steps and uses."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["cellbio1-membrane"] = {
 "id": "cellbio1-membrane",
 "subject": "cellbio1",
 "group": "Cell biology",
 "title": "The plasma membrane: structure, exchanges and signalling",
 "sourceFile": "Chap2 Plasma Membrane (2024) (Cell Biology, Pr. Aboussaouira)",
 "sourceUrl": "https://drive.google.com/file/d/1pBRhaIYB3_c_boRD6cTRCBM8RZeSJ1t3/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "The membrane model and its roles",
   "html": "<p>The plasma membrane is a <strong>fluid mosaic</strong>: all membrane molecules move in every direction (fluid) and the lipids, proteins and carbohydrates are diverse (mosaic). It is <strong>non-symmetric</strong> because the carbohydrates sit only on the extracellular face. The red cell membrane is <strong>40% lipids, 50% proteins, 10% carbohydrates</strong>. Its physiological roles are <strong>nutrient exchange</strong>, <strong>cell signalling</strong> and <strong>cell adhesion</strong>.</p>"
  },
  {
   "id": "s1",
   "title": "Components",
   "html": "<table><thead><tr><th>Component</th><th>Facts</th></tr></thead><tbody><tr><td>Phospholipids (75% of lipids)</td><td>One glycerol, two hydrophobic fatty acid chains, one phosphate and one small hydrophilic molecule (choline, inositol, serine or ethanolamine); heads outward form the bilayer</td></tr><tr><td>Cholesterol (25%)</td><td>One hydrophilic alcohol group, four rings, one hydrophobic hydrocarbon chain; inserted between phospholipids, it limits permeability</td></tr><tr><td>Peripheral proteins</td><td>Hydrophilic, on the cytosolic or extracellular face: clathrin, G proteins</td></tr><tr><td>Integral proteins</td><td>Amphipathic, hydrophobic part buried in the bilayer; transmembrane ones cross it: pumps, permeases, ion channels. Slide 7 lists spectrin as an integral protein in a half layer; spectrin is a peripheral cytoskeletal protein on the cytosolic face</td></tr><tr><td>Carbohydrates</td><td>Oligo- and polysaccharides on lipids (glycolipids) or proteins (glycoproteins), extracellular side only; they form the cell coat or glycocalyx, with an antigenic and protective role, more important in external tissues such as epidermis and gums</td></tr></tbody></table>"
  },
  {
   "id": "s2",
   "title": "Exchanges",
   "html": "<p>Exchange depends on size. <strong>Permeability</strong> serves small, low-molecular-weight molecules (amino acids, fatty acids, ions, glucose) and does not deform the membrane; <strong>vesicular exchange</strong> serves large molecules (proteins, lipids, carbohydrates), bacteria and viruses, deforms the membrane into vesicles and uses ATP.</p>\n<table><thead><tr><th>Route</th><th>ATP</th><th>Gradient</th><th>Facts</th></tr></thead><tbody><tr><td>Simple diffusion</td><td>No</td><td>Down</td><td>No transporter: gases (O₂, CO₂, NO), water, ions, small uncharged molecules (urea, glycerol). Slide 14 also lists glucose and ions; they need a carrier or a channel</td></tr><tr><td>Facilitated diffusion</td><td>No</td><td>Down</td><td>Transporter: aquaporins (water), ion channels, carrier proteins. Glucose permease: glucose binds its site, the carrier changes shape using the gradient, glucose is released inside, the carrier returns</td></tr><tr><td>Active transport</td><td>Yes</td><td>Against</td><td>Ions (Na⁺, K⁺, H⁺, Cl⁻, Ca²⁺) by specific ATPase pumps</td></tr></tbody></table>\n<p><strong>Water</strong>: in this lecture osmosis is water crossing the hydrophobic tails by molecular adhesion, the molecules linking as a rosary; filtration, in blood capillaries and urinary tubes, goes through aquaporins.</p>\n<p><strong>Na⁺/K⁺ ATPase</strong>: transmembrane pump of two subunits, one with a Na⁺ site and one with a K⁺ site. Cycle: intracellular Na⁺ binds; ATP is hydrolysed and the pump is phosphorylated and changes shape; Na⁺ is released outside; extracellular K⁺ binds; the pump is dephosphorylated; K⁺ is released in the cytosol. One ATP per cycle. <strong>MDR (ABC) pumps</strong> expel numerous drugs (xenobiotics): not specific, ATP-dependent, in normal and cancer cells; they explain tumour resistance to chemotherapy and resistance of Plasmodium-infected cells to antimalarials.</p>\n<p><strong>Endocytosis</strong> (4 steps): adsorption on the clathrins, invagination, vesicle formation and detachment, migration into the cytoplasm, fusion with a lysosome into a digestive vacuole. Clathrin is a peripheral, cytosolic, triskelion-shaped protein. <strong>Phagocytosis</strong> takes solids (macrophages, Kupffer cells, osteoclasts); <strong>pinocytosis</strong> takes liquids. Slide 23 puts phagocytosis under clathrin; it is actin-driven and clathrin-independent. <strong>Exocytosis</strong> is the reverse, via <strong>SNARE</strong> proteins: the vesicle migrates to the membrane, the membranes fuse, a fragile diaphragm forms and breaks up, and the content is discharged. It expels saliva, most hormones, digestive vacuole residues and pancreatic zymogens.</p>"
  },
  {
   "id": "s3",
   "title": "Cell signalling",
   "html": "<p>A cell needs a signal for each function (mitosis, metabolism, secretion, differentiation, contraction, neurotransmission, migration); with no signal it goes to <strong>apoptosis</strong>. Signals: hormones, <strong>growth factors</strong> (EGF, NGF, FGF, PDGF; mitosis), lipids, photons, and <strong>death factors</strong> (xenobiotics, UV, H₂O₂, ROS, TNF, FasL). Scheme: signal, membrane receptor, kinase cascade, cell answer.</p>\n<table><thead><tr><th>Pathway</th><th>Receptor</th><th>Steps</th></tr></thead><tbody><tr><td>PKA</td><td>GPCR (hormone)</td><td>G protein activates adenylyl cyclase, ATP becomes cAMP, cAMP activates PKA, which phosphorylates a channel, enzyme or transcription factor</td></tr><tr><td>PKC</td><td>GPCR (hormone)</td><td>G protein activates phospholipase C, inositol phospholipid gives DAG and IP3, IP3 opens the Ca²⁺ channel of the smooth ER, DAG with Ca²⁺ activates PKC; e.g. muscle contraction</td></tr><tr><td>MAP kinase</td><td>RTK (growth factor)</td><td>Dimerisation, autophosphorylation, small G protein Ras or Rac, kinase cascade, transcription factor, proliferation</td></tr><tr><td>Apoptosis</td><td>Death receptor</td><td>See below</td></tr></tbody></table>\n<p>Slides 34-35 write that the G protein is phosphorylated by GTP hydrolysis; a G protein is activated when GTP replaces GDP, and GTP hydrolysis switches it off. Slide 33 gives insulin as a GPCR hormone; its receptor is an RTK. Second messengers: cAMP for PKA, Ca²⁺ for PKC. MAP cascades: Ras, Raf, MKK1, Erk1/2, Elk1 and Rac, MEKK1, MKK4, Jnk, c-jun. In several cancers Ras carries a point mutation that keeps it active, so MAPK stays on and proliferation never stops: Ras is the oncogene.</p>\n<p><strong>Apoptosis</strong>. External pathway: a death signal (TNF, FasL) binds a death receptor (TNFR, FasR), which trimerises and recruits adaptors with death domains (FADD, TRADD); procaspase 8 becomes caspase 8, which activates effector caspases 3, 6 and 7. Internal pathway: mitochondria release cytochrome c; Apaf1 oligomerises and, with cytochrome c and caspase 9, forms the apoptosome, which dimerises procaspase 9; caspase 9 activates caspase 3. Effector caspases cut actin, beta-catenin, adhesion proteins, lamins and cyclins, and activate CAD, which cuts DNA. IAPs inhibit apoptosis; Smac/DIABLO and XAF1 oppose the IAPs.</p>"
  },
  {
   "id": "s4",
   "title": "Cell adhesion",
   "html": "<p>Cells adhere to each other through <strong>CAMs</strong> (cell adhesion molecules, membrane glycoproteins) and to the extracellular matrix through <strong>SAMs</strong> (substrate adhesion molecules).</p>\n<table><thead><tr><th>Family</th><th>Facts</th></tr></thead><tbody><tr><td>Selectins (3)</td><td>L on leucocytes, P on platelets, E on endothelial cells</td></tr><tr><td>ICAM family (about 100)</td><td>Links immune and nervous cells: VCAM, NCAM, ICAM</td></tr><tr><td>Cadherins (about 20 types)</td><td>Calcium-dependent glycoproteins: E on epithelial cells, P in placenta, N on neurones, VE on vascular endothelium</td></tr><tr><td>Integrins (SAMs, about 20 types)</td><td>Heterodimers of alpha and beta subunits that bind matrix components: fibronectin, laminin, collagen</td></tr></tbody></table>\n<p>Medical applications: cadherins, then integrins, are cut off during metastasis; a platelet integrin deficit causes continuous bleeding; in pemphigus, a bullous disease, a CAM is mutated.</p>"
  }
 ],
 "exam": [
  "Asymmetric fluid mosaic; red cell membrane 40% lipid, 50% protein, 10% carbohydrate.",
  "Phospholipids (~75%): glycerol, 2 fatty acids, phosphate, choline/inositol/serine/ethanolamine.",
  "Cholesterol (~25%) limits permeability.",
  "Proteins: peripheral (clathrin, G proteins) vs integral/transmembrane (pumps, channels).",
  "Carbohydrates only outside: glycocalyx.",
  "Passive: simple (gases, water) or facilitated (channels, aquaporins, GLUT4).",
  "Active: Na⁺/K⁺-ATPase (3 Na⁺ out, 2 K⁺ in per ATP); MDR pumps → drug resistance.",
  "Endocytosis (clathrin): phagocytosis, pinocytosis → lysosome. Exocytosis (SNARE).",
  "Signal → receptor → kinase cascade → response; no survival signal → apoptosis.",
  "GPCR → adenylyl cyclase → cAMP → PKA; GPCR → PLC → IP3 + DAG → Ca²⁺ + PKC; RTK → MAP kinase."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Transport across the plasma membrane",
   "caption": "By molecule size and energy use. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs>",
   "parts": {
    "simple": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"20\" y=\"40\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Simple diffusion: O₂, CO₂,",
      "water, small uncharged"
     ],
     "lx": 130,
     "ly": 68
    },
    "fac": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"260\" y=\"40\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Facilitated: channels,",
      "aquaporins, carriers (GLUT)"
     ],
     "lx": 370,
     "ly": 68
    },
    "act": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"500\" y=\"40\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Active: Na⁺/K⁺-ATPase,",
      "MDR pumps (ATP)"
     ],
     "lx": 610,
     "ly": 68
    },
    "endo": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"120\" y=\"170\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Endocytosis (clathrin):",
      "phago-, pinocytosis"
     ],
     "lx": 230,
     "ly": 198
    },
    "exo": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"420\" y=\"170\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Exocytosis (SNARE):",
      "hormones, zymogens"
     ],
     "lx": 530,
     "ly": 198
    }
   },
   "arrows": {
    "simple": [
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
    "fac": [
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
    "act": [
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
    "endo": [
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
    "exo": [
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
   "root": "Plasma membrane",
   "branches": [
    [
     "Structure",
     [
      "Phospholipids ~75%",
      "Cholesterol ~25%",
      "Peripheral / integral proteins",
      "Glycocalyx (outside)"
     ]
    ],
    [
     "Passive",
     [
      "Simple diffusion",
      "Facilitated: channels, aquaporins, GLUT4",
      "Osmosis"
     ]
    ],
    [
     "Active",
     [
      "Na⁺/K⁺-ATPase",
      "MDR pumps"
     ]
    ],
    [
     "Vesicular",
     [
      "Endocytosis (clathrin)",
      "Phago- / pinocytosis",
      "Exocytosis (SNARE)"
     ]
    ],
    [
     "Signalling",
     [
      "GPCR → cAMP → PKA",
      "PLC → IP3, DAG → PKC",
      "RTK → MAP kinase",
      "Apoptosis"
     ]
    ]
   ]
  }
 },
 "mcqs": [
  {
   "q": "The PKC signaling pathway involves:",
   "options": [
    "diacylglycerol",
    "Ras protein",
    "G protein receptor",
    "IP3 molecule",
    "tyrosine kinase"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "In the PKC pathway a hormone binds a G protein-coupled receptor; the activated G protein stimulates phospholipase C, which splits the inositol phospholipid into diacylglycerol and IP3. IP3 opens the calcium channel of the smooth ER, and DAG with Ca2+ activates protein kinase C.",
   "notes": [
    "",
    "Ras is the small G protein of the MAP kinase pathway, recruited by a tyrosine kinase receptor.",
    "",
    "",
    "The tyrosine kinase receptor starts the MAP kinase pathway for growth factors."
   ],
   "miss": [
    null,
    "mapk-part-in-pkc",
    null,
    null,
    "mapk-part-in-pkc"
   ],
   "tags": [
    "PKC pathway - components"
   ],
   "level": "recall",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/39.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 39
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-cellbio-jan23",
    "label": "Cell biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "In the absence of cAMP:",
   "options": [
    "signaling pathway is activated",
    "catalytic subunits are active",
    "PKA forms an inactive tetrameric complex",
    "PKA undergoes conformational change",
    "PKA catalytic and regulatory subunits are associated"
   ],
   "answers": [
    2,
    4
   ],
   "multi": true,
   "why": "Standard biology beyond the slides: PKA is a tetramer of two regulatory and two catalytic subunits. Without cAMP the regulatory subunits hold the catalytic subunits in an inactive complex; cAMP made by adenylyl cyclase binds the regulatory subunits, changes their conformation and frees the active catalytic subunits, which phosphorylate the target proteins.",
   "notes": [
    "Without cAMP, PKA stays inactive, so the pathway is off.",
    "The catalytic subunits become active only once cAMP frees them from the regulatory subunits.",
    "",
    "The conformational change of the regulatory subunits follows cAMP binding.",
    ""
   ],
   "miss": [
    "pka-active-without-camp",
    "pka-active-without-camp",
    null,
    "pka-active-without-camp",
    null
   ],
   "tags": [
    "PKA - activation by cAMP"
   ],
   "level": "understanding",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/37.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 37
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-cellbio-jan23",
    "label": "Cell biology exam 2023"
   },
   "followUps": {},
   "clip": {
    "url": "https://www.youtube.com/watch?v=XIdBJm8DaFo",
    "start": 0,
    "end": 247,
    "caption": "GPCR signalling: G protein, adenylyl cyclase, cAMP and PKA activation."
   }
  },
  {
   "q": "MAPKinase signaling pathway involves:",
   "options": [
    "tyrosine Kinase receptor, TKR",
    "Ras or Rac protein",
    "adenylyl cyclase",
    "MKK4 kinase",
    "growth factors"
   ],
   "answers": [
    0,
    1,
    3,
    4
   ],
   "multi": true,
   "why": "An earlier answer key for this paper left out MKK4. The lecture's MAP kinase cascades are Ras, Raf, MKK1, Erk1/2, Elk1 and Rac, MEKK1, MKK4, Jnk, c-jun, so MKK4 belongs to the pathway. A growth factor binds a receptor tyrosine kinase, which recruits the small G protein Ras or Rac. Adenylyl cyclase belongs to the PKA pathway.",
   "notes": [
    "",
    "",
    "Adenylyl cyclase makes cAMP in the PKA pathway, behind a G protein-coupled receptor.",
    "",
    ""
   ],
   "miss": [
    null,
    null,
    "pka-part-in-mapk",
    null,
    null
   ],
   "tags": [
    "MAP kinase pathway - components"
   ],
   "level": "recall",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/45.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 45
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-cellbio-jan23",
    "label": "Cell biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "During MAP kinase activation by RTK:",
   "options": [
    "tyrosine kinase receptor dimerize",
    "the receptor is autophosphorylated",
    "calcium and IP3 step in",
    "cell proliferation is induced",
    "G protein coupled receptor is involved"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "The growth factor binds its receptor tyrosine kinase, the receptor dimerises and autophosphorylates, recruits Ras and starts a kinase cascade that activates transcription factors; the cell answer is proliferation.",
   "notes": [
    "",
    "",
    "Calcium and IP3 are messengers of the PKC pathway.",
    "",
    "G protein-coupled receptors start the PKA and PKC pathways; the MAP kinase pathway starts at a tyrosine kinase receptor."
   ],
   "miss": [
    null,
    null,
    "pkc-part-in-mapk",
    null,
    "gpcr-in-mapk"
   ],
   "tags": [
    "MAP kinase pathway - RTK activation"
   ],
   "level": "understanding",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/45.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 45
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-cellbio-jan23",
    "label": "Cell biology exam 2023"
   },
   "followUps": {},
   "clip": {
    "url": "https://www.youtube.com/watch?v=Miu2vEyfSXM",
    "start": 0,
    "end": 245,
    "caption": "Receptor tyrosine kinase signalling: dimerisation, autophosphorylation and the Ras pathway."
   }
  },
  {
   "q": "In numerous types of cancer:",
   "options": [
    "the protein Ras is mutated",
    "Ras is an oncogene protein",
    "Raf kinase is inactivated",
    "PKA is always activated",
    "continued cell proliferation occurs"
   ],
   "answers": [
    0,
    1,
    4
   ],
   "multi": true,
   "why": "In several cancers Ras carries a point mutation that keeps it permanently active, so the MAP kinase cascade stays on and the cells proliferate without stopping; Ras is therefore an oncogene.",
   "notes": [
    "",
    "",
    "Mutated Ras keeps the cascade on, so Raf downstream is activated, not inactivated.",
    "PKA belongs to the hormone pathway; the cancer example is the MAP kinase pathway.",
    ""
   ],
   "miss": [
    null,
    null,
    "raf-inactivated",
    "pka-in-cancer",
    null
   ],
   "tags": [
    "Ras - oncogene"
   ],
   "level": "understanding",
   "sec": "s3",
   "origin": {
    "kind": "past",
    "paper": "y1-cellbio-jan23",
    "label": "Cell biology exam 2023"
   },
   "followUps": {},
   "clip": {
    "url": "https://www.youtube.com/watch?v=zDujNlMFJFw",
    "start": 0,
    "end": 50,
    "caption": "The MAPK cascade from Ras to cell proliferation, in one minute."
   },
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/52.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 52
    }
   ]
  },
  {
   "q": "The passive membrane transport:",
   "options": [
    "is facilitated by membrane transporter",
    "concerns saliva and hormones",
    "follows the concentration gradient",
    "involves membrane pumps",
    "consumes cellular ATP energy"
   ],
   "answers": [
    0,
    2
   ],
   "multi": true,
   "why": "Passive transport consumes no ATP and follows the concentration gradient, using the energy of the gradient; it occurs without a transporter, simple diffusion, or with one, facilitated diffusion.",
   "notes": [
    "",
    "Saliva and most hormones leave the cell by exocytosis, a vesicular exchange.",
    "",
    "Pumps, the ATPases, carry out active transport against the gradient.",
    "Using ATP defines active transport."
   ],
   "miss": [
    null,
    "vesicular-as-passive",
    null,
    "pump-in-passive",
    "atp-in-passive"
   ],
   "tags": [
    "passive transport - properties"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/12.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 12
    },
    {
     "src": "files/slides/cellbio1-membrane/13.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 13
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-cellbio-jan23",
    "label": "Cell biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "Active primary transport:",
   "options": [
    "concerns mainly ions",
    "is coupled with ATP hydrolysis",
    "concerns proteins and lipids",
    "occurs against the concentration gradient",
    "involves specific pump or ATPase"
   ],
   "answers": [
    0,
    1,
    3,
    4
   ],
   "multi": true,
   "why": "Active transport concerns essentially ions such as Na+, K+, H+, Cl- and Ca2+; it is coupled to ATP hydrolysis, runs against the concentration gradient and uses a specific pump, an ATPase.",
   "notes": [
    "",
    "",
    "Proteins and lipids are large molecules that cross by vesicular exchange.",
    "",
    ""
   ],
   "miss": [
    null,
    null,
    "macromolecules-in-active",
    null,
    null
   ],
   "tags": [
    "active transport - properties"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/19.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 19
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-cellbio-jan23",
    "label": "Cell biology exam 2023"
   },
   "followUps": {},
   "clip": {
    "url": "https://www.youtube.com/watch?v=J0SMjoMJ03s",
    "start": 0,
    "end": 81,
    "caption": "The sodium potassium pump using ATP to move ions against their gradients."
   }
  },
  {
   "q": "Exocytosis mechanism involves:",
   "options": [
    "migration of exocytosis vesicle to plasma membrane",
    "fusion of the plasma membrane with vesicle membrane",
    "rupture of the diaphragm",
    "formation of a well strong diaphragm",
    "discharge vesicle content outside the cell"
   ],
   "answers": [
    0,
    1,
    2,
    4
   ],
   "multi": true,
   "why": "An earlier answer key for this paper ticked every option. The lecture's five exocytosis steps are migration of the vesicle, fusion of the two membranes, formation of a diaphragm that is more fragile, break-up of the diaphragm, and discharge of the content. The diaphragm is fragile, not strong, which is why it breaks up. So 'a well strong diaphragm' is not part of the mechanism. If you ticked it, you probably had the right step in mind (a diaphragm forms), but it is fragile, not strong.",
   "notes": [
    "",
    "",
    "",
    "The diaphragm that forms is more fragile, not strong: that fragility lets it break up.",
    ""
   ],
   "miss": [
    null,
    null,
    null,
    "diaphragm-strong",
    null
   ],
   "tags": [
    "exocytosis - steps"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/25.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 25
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-cellbio-jan23",
    "label": "Cell biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "Substances eliminated by exocytosis are:",
   "options": [
    "residues of digestive vacuoles",
    "small molecules like amino acid",
    "water, gas and ions",
    "most hormones",
    "precursors of digestive enzymes"
   ],
   "answers": [
    0,
    3,
    4
   ],
   "multi": true,
   "why": "Exocytosis exports secretions and excretions in vesicles: saliva, most hormones, residues of digestive vacuoles and zymogens, the precursors of digestive enzymes secreted by the pancreas into the duodenum.",
   "notes": [
    "",
    "Small molecules such as amino acids cross by permeability, not in vesicles.",
    "Water, gases and ions are small and cross by permeability without deforming the membrane.",
    "",
    ""
   ],
   "miss": [
    null,
    "small-molecules-vesicular",
    "small-molecules-vesicular",
    null,
    null
   ],
   "tags": [
    "exocytosis - substances"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/25.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 25
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-cellbio-jan23",
    "label": "Cell biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "During glucose permease mechanism, you could observe:",
   "options": [
    "cellular ATP energy using",
    "permease conformation change",
    "glucose binding to the permease",
    "permease return to initial conformation",
    "glucose penetration into the cell"
   ],
   "answers": [
    1,
    2,
    3,
    4
   ],
   "multi": true,
   "why": "The glucose permease is a specific transmembrane carrier: glucose binds its specific site, the carrier changes conformation using the energy of the concentration gradient, glucose is internalised, and the carrier returns to its initial conformation. No ATP is used: it is facilitated diffusion.",
   "notes": [
    "The conformation change uses the energy of the concentration gradient, not ATP.",
    "",
    "",
    "",
    ""
   ],
   "miss": [
    "atp-in-permease",
    null,
    null,
    null,
    null
   ],
   "tags": [
    "glucose permease - mechanism"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/17.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 17
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-cellbio-jan23",
    "label": "Cell biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "The xenobiotic detoxification:",
   "options": [
    "occurs at endoplasmic reticulum liver",
    "occurs at endoplasmic reticulum kidney",
    "involves hydroxylation",
    "involves glucuronic acid",
    "eliminates free radicals"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "Xenobiotics such as drugs are detoxified mainly in the smooth endoplasmic reticulum of liver cells: enzymes hydroxylate them, then conjugate them with glucuronic acid, which makes them water-soluble so they can be excreted.",
   "notes": [
    "",
    "Detoxification is a liver function; the kidney excretes the water-soluble products.",
    "",
    "",
    "Free radicals are removed by antioxidant enzymes; detoxification handles foreign molecules such as drugs."
   ],
   "miss": [
    null,
    "detox-in-kidney",
    null,
    null,
    "detox-free-radicals"
   ],
   "tags": [
    "xenobiotics - detoxification"
   ],
   "level": "recall",
   "sec": "s2",
   "origin": {
    "kind": "past",
    "paper": "y1-cellbio-jan23",
    "label": "Cell biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "The components of the plasma membrane are:",
   "options": [
    "amino acids",
    "polysaccharides",
    "molecules of water",
    "lipids",
    "cholesterol"
   ],
   "answers": [
    1,
    3,
    4
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows the slides on membrane components. The plasma membrane is built of lipids, phospholipids and cholesterol, of proteins, and of carbohydrates, oligosaccharides and polysaccharides, attached to lipids or proteins.",
   "notes": [
    "Amino acids are the building blocks of the membrane proteins; the component is the protein, not free amino acids.",
    "",
    "Water crosses the membrane but is not one of its three components.",
    "",
    ""
   ],
   "miss": [
    "amino-acids-as-component",
    null,
    "water-as-component",
    null,
    null
   ],
   "tags": [
    "plasma membrane - components"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/03.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 3
    },
    {
     "src": "files/slides/cellbio1-membrane/05.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 5
    },
    {
     "src": "files/slides/cellbio1-membrane/07.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 7
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "cell1-practice-mcq-midterm",
    "label": "Cell biology practice MCQs"
   },
   "followUps": {}
  },
  {
   "q": "Among the permeability exchange types exist:",
   "options": [
    "facilitated diffusion",
    "osmosis",
    "filtration",
    "endocytosis",
    "exocytosis"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows the slides on cell exchanges. Permeability serves small molecules without deforming the membrane: simple and facilitated diffusion, with osmosis and filtration for water, and active transport. Endocytosis and exocytosis are vesicular exchanges for large molecules.",
   "notes": [
    "",
    "",
    "",
    "Endocytosis is a vesicular exchange: it deforms the membrane to bring in large substances.",
    "Exocytosis is a vesicular exchange that expels substances in vesicles."
   ],
   "miss": [
    null,
    null,
    null,
    "vesicular-as-permeability",
    "vesicular-as-permeability"
   ],
   "tags": [
    "cell exchanges - permeability types"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/12.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 12
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "cell1-practice-mcq-midterm",
    "label": "Cell biology practice MCQs"
   },
   "followUps": {}
  },
  {
   "q": "Osmosis:",
   "options": [
    "uses the molecular adherence",
    "uses vesicles, endocytosis",
    "consumes the energy of the gradient",
    "uses pumps",
    "is a simple diffusion"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows the slides on simple diffusion and water exchange. In the lecture, osmosis is water crossing the hydrophobic tails of the membrane by simple diffusion: water molecules link to each other by molecular adhesion, neutralise their charges and form a rosary that crosses easily, driven by the gradient.",
   "notes": [
    "",
    "Osmosis is a passive permeability exchange; vesicles belong to endocytosis and exocytosis.",
    "",
    "Pumps use ATP to move ions against the gradient; osmosis is passive.",
    ""
   ],
   "miss": [
    null,
    "vesicle-in-osmosis",
    null,
    "pump-in-osmosis",
    null
   ],
   "tags": [
    "water exchange - osmosis"
   ],
   "level": "understanding",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/14.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 14
    },
    {
     "src": "files/slides/cellbio1-membrane/16.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 16
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "cell1-practice-mcq-midterm",
    "label": "Cell biology practice MCQs"
   },
   "followUps": {}
  },
  {
   "q": "The blood filtration:",
   "options": [
    "uses molecular adherence",
    "consumes the energy of the gradient",
    "uses aquaporin",
    "is a facilitated diffusion",
    "uses pumps"
   ],
   "answers": [
    1,
    2,
    3
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows the slide on water exchange. In this lecture filtration occurs at some levels of the body, blood capillaries and urinary tubes, where blood water and molecules cross through aquaporins, a facilitated diffusion that follows the gradient.",
   "notes": [
    "Molecular adhesion, the water rosary, is the lecture's mechanism for osmosis.",
    "",
    "",
    "",
    "Pumps move ions against the gradient using ATP; filtration is passive."
   ],
   "miss": [
    "osmosis-as-filtration",
    null,
    null,
    null,
    "pump-in-filtration"
   ],
   "tags": [
    "water exchange - filtration"
   ],
   "level": "understanding",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/16.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 16
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "cell1-practice-mcq-midterm",
    "label": "Cell biology practice MCQs"
   },
   "followUps": {}
  },
  {
   "q": "The ATPase Na+/K+ pump:",
   "options": [
    "consumes the energy of the gradient",
    "is formed by 2 subunits",
    "concerns ions",
    "is not specific",
    "consumes ATP"
   ],
   "answers": [
    1,
    2,
    4
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows the slide on active transport. The Na+/K+ ATPase is a transmembrane pump of two subunits, one with a specific Na+ site and one with a specific K+ site; it hydrolyses ATP to move Na+ out and K+ in against their gradients.",
   "notes": [
    "Working against the gradient, the pump uses ATP; the energy of the gradient drives passive transport.",
    "",
    "",
    "Each subunit has a specific site, for Na+ or K+; the non-specific pump is the MDR pump.",
    ""
   ],
   "miss": [
    "gradient-energy-in-active",
    null,
    null,
    "pump-non-specific",
    null
   ],
   "tags": [
    "Na+/K+ ATPase - properties"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/19.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 19
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "cell1-practice-mcq-midterm",
    "label": "Cell biology practice MCQs"
   },
   "followUps": {},
   "clip": {
    "url": "https://www.youtube.com/watch?v=J0SMjoMJ03s",
    "start": 0,
    "end": 81,
    "caption": "The sodium potassium pump using ATP to move ions against their gradients."
   }
  },
  {
   "q": "The MDR pump:",
   "options": [
    "is specific",
    "concerns lipids",
    "has 3 subunits",
    "consumes ATP",
    "concerns xenobiotics"
   ],
   "answers": [
    3,
    4
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows the slide on multi-drug-resistant pumps. MDR or ABC pumps are membrane proteins that export numerous drugs, xenobiotics, out of the cell; they are not specific and are ATP-dependent, which explains the resistance of some tumour cells to chemotherapy.",
   "notes": [
    "MDR pumps are not specific: they export many different drugs.",
    "MDR pumps export drugs; lipids are large molecules handled by vesicular exchange.",
    "The lecture gives no subunit count for MDR pumps; the two-subunit pump is the Na+/K+ ATPase.",
    "",
    ""
   ],
   "miss": [
    "mdr-specific",
    "mdr-lipids",
    "mdr-subunits",
    null,
    null
   ],
   "tags": [
    "MDR pump - properties"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/22.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 22
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "cell1-practice-mcq-midterm",
    "label": "Cell biology practice MCQs"
   },
   "followUps": {}
  },
  {
   "q": "The endocytosis involves the:",
   "options": [
    "SNARE",
    "clathrins",
    "vesicles",
    "permeases",
    "aquaporin"
   ],
   "answers": [
    1,
    2
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows the endocytosis slide. The substance adsorbs onto the membrane over the clathrins, peripheral cytosolic proteins shaped like a triskelion; the membrane invaginates and forms an endocytosis vesicle that detaches and migrates into the cytoplasm.",
   "notes": [
    "SNARE proteins fuse the vesicle with the membrane in exocytosis.",
    "",
    "",
    "Permeases are carriers of facilitated diffusion, a permeability exchange.",
    "Aquaporins carry water across the membrane without vesicles."
   ],
   "miss": [
    "snare-in-endocytosis",
    null,
    null,
    "permeability-in-vesicular",
    "permeability-in-vesicular"
   ],
   "tags": [
    "endocytosis - clathrin"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/24.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 24
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "cell1-practice-mcq-midterm",
    "label": "Cell biology practice MCQs"
   },
   "followUps": {},
   "clip": {
    "url": "https://www.youtube.com/watch?v=18kXAnFOx_w",
    "start": 0,
    "end": 145,
    "caption": "Endocytosis, exocytosis, phagocytosis and pinocytosis."
   }
  },
  {
   "q": "The exocytosis:",
   "options": [
    "consumes ATP",
    "concerns saliva",
    "concerns gas",
    "involves SNARE",
    "is a simple diffusion"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows the exocytosis slide. Exocytosis is a vesicular exchange that consumes ATP: SNARE proteins fuse the vesicle with the membrane and the content, such as saliva, most hormones or zymogens, is discharged out of the cell.",
   "notes": [
    "",
    "",
    "Gases cross by simple diffusion.",
    "",
    "Exocytosis deforms the membrane with vesicles; simple diffusion crosses it without deformation."
   ],
   "miss": [
    null,
    null,
    "gas-vesicular",
    null,
    "vesicular-as-diffusion"
   ],
   "tags": [
    "exocytosis - properties"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/25.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 25
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "cell1-practice-mcq-midterm",
    "label": "Cell biology practice MCQs"
   },
   "followUps": {}
  },
  {
   "q": "The endocytosis steps are:",
   "options": [
    "the formation of a diaphragm",
    "the invagination of the plasma membrane",
    "the adsorption of the vesicle to the membrane",
    "the fusion of the vesicle with a lysosome",
    "the migration of the vesicle"
   ],
   "answers": [
    1,
    3,
    4
   ],
   "multi": true,
   "why": "The tutorial gives no key; this follows the endocytosis slide. The substance adsorbs onto the membrane over clathrins, the membrane invaginates, the vesicle forms and detaches, migrates into the cytoplasm and fuses with a lysosome to form a digestive vacuole.",
   "notes": [
    "The fragile diaphragm forms during exocytosis, after the vesicle fuses with the membrane.",
    "",
    "In endocytosis the substance adsorbs onto the membrane; a vesicle reaching the membrane is the exocytosis sequence.",
    "",
    ""
   ],
   "miss": [
    "exocytosis-step-in-endocytosis",
    null,
    "exocytosis-step-in-endocytosis",
    null,
    null
   ],
   "tags": [
    "endocytosis - steps"
   ],
   "level": "understanding",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/24.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 24
    }
   ],
   "origin": {
    "kind": "mock",
    "paper": "cell1-practice-mcq-midterm",
    "label": "Cell biology practice MCQs"
   },
   "followUps": {},
   "clip": {
    "url": "https://www.youtube.com/watch?v=18kXAnFOx_w",
    "start": 0,
    "end": 145,
    "caption": "Endocytosis, exocytosis, phagocytosis and pinocytosis."
   }
  },
  {
   "q": "The red cell membrane is made of:",
   "options": [
    "40% lipids, 50% proteins, 10% carbohydrates",
    "50% lipids, 40% proteins, 10% carbohydrates",
    "75% lipids, 25% proteins, no carbohydrates",
    "10% lipids, 50% proteins, 40% carbohydrates"
   ],
   "answer": 0,
   "why": "The red cell membrane is 40% lipids, 50% proteins and 10% carbohydrates. Within the lipids, phospholipids make about 75% and cholesterol about 25%.",
   "notes": [
    "",
    "Lipids and proteins are swapped: proteins are the larger share, 50%.",
    "75% and 25% are the shares of phospholipids and cholesterol within the lipids; carbohydrates make 10% of the membrane.",
    "Carbohydrates are the smallest share, 10%; lipids make 40%."
   ],
   "miss": [
    null,
    "membrane-percentages",
    "lipid-shares-as-membrane",
    "membrane-percentages"
   ],
   "tags": [
    "red cell membrane - composition"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/03.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 3
    }
   ],
   "followUps": {}
  },
  {
   "q": "A membrane phospholipid contains:",
   "options": [
    "four carbon rings",
    "two fatty acid chains",
    "one glycerol",
    "one phosphate",
    "a sugar chain on its head"
   ],
   "answers": [
    1,
    2,
    3
   ],
   "multi": true,
   "why": "A phospholipid has one glycerol, two hydrophobic fatty acid chains, one phosphate and one of four small hydrophilic molecules: choline, inositol, serine or ethanolamine. The phosphate and small molecule form the hydrophilic head, the fatty acids the hydrophobic tail.",
   "notes": [
    "Four rings belong to cholesterol, with its alcohol group and hydrocarbon chain.",
    "",
    "",
    "",
    "Sugar chains on a lipid make a glycolipid; the phospholipid head is phosphate plus choline, inositol, serine or ethanolamine."
   ],
   "miss": [
    "cholesterol-as-phospholipid",
    null,
    null,
    null,
    "glycolipid-as-phospholipid"
   ],
   "tags": [
    "phospholipid - structure"
   ],
   "level": "recall",
   "sec": "s1",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/04.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 4
    }
   ]
  },
  {
   "q": "Cholesterol in the plasma membrane:",
   "options": [
    "has a hydrophilic alcohol group",
    "makes up about 75% of membrane lipids",
    "sits between the phospholipids",
    "limits membrane permeability",
    "carries a choline head group"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "Cholesterol makes about 25% of membrane lipids. It is formed by one alcohol group, which is hydrophilic, four rings and a hydrophobic hydrocarbon chain; inserted between the phospholipids, it limits membrane permeability.",
   "notes": [
    "",
    "Cholesterol is about 25% of membrane lipids; phospholipids are the 75%.",
    "",
    "",
    "Choline is one of the small head molecules of phospholipids."
   ],
   "miss": [
    null,
    "cholesterol-share",
    null,
    null,
    "phospholipid-head-on-cholesterol"
   ],
   "tags": [
    "cholesterol - structure and role"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/05.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 5
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which membrane protein is peripheral?",
   "options": [
    "Ion channel",
    "Clathrin",
    "Glucose permease",
    "Na+/K+ ATPase"
   ],
   "answer": 1,
   "why": "Peripheral proteins are hydrophilic and sit on the cytosolic or extracellular face, such as clathrin and the G protein. Integral proteins are amphipathic; those that cross the whole bilayer, transmembrane proteins, include pumps, permeases and ion channels.",
   "notes": [
    "Ion channels are transmembrane proteins that cross the whole bilayer.",
    "",
    "The glucose permease is a transmembrane carrier protein.",
    "The Na+/K+ ATPase is a transmembrane pump that crosses the whole bilayer."
   ],
   "miss": [
    "transmembrane-as-peripheral",
    null,
    "transmembrane-as-peripheral",
    "transmembrane-as-peripheral"
   ],
   "tags": [
    "membrane proteins - peripheral vs integral"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/06.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 6
    }
   ],
   "followUps": {}
  },
  {
   "q": "The plasma membrane is called non-symmetric because:",
   "options": [
    "Its proteins sit only on the cytosolic side",
    "Its molecules move in every direction",
    "Its cholesterol fills only the inner layer",
    "Its sugars face only the extracellular side"
   ],
   "answer": 3,
   "why": "Carbohydrates, as glycolipids and glycoproteins, sit only on the extracellular side, so the two faces differ: the membrane is non-symmetric. Its molecules moving in all directions makes it fluid, and its diverse molecules make it a mosaic.",
   "notes": [
    "Peripheral proteins sit on both the cytosolic and extracellular faces, and integral proteins can cross the bilayer.",
    "Movement in all directions is what makes the membrane fluid, not non-symmetric.",
    "Cholesterol is inserted between the phospholipids of the bilayer, not confined to one layer.",
    ""
   ],
   "miss": [
    "asymmetry-cause",
    "fluidity-as-asymmetry",
    "asymmetry-cause",
    null
   ],
   "tags": [
    "fluid mosaic - asymmetry"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/07.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 7
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which substances enter the cell without deforming the plasma membrane?",
   "options": [
    "glucose",
    "proteins",
    "ions",
    "bacteria",
    "amino acids"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "Cell exchange depends on size. Small, low-molecular-weight molecules such as amino acids, fatty acids, ions and glucose cross by permeability without deforming the membrane. Large molecules, proteins, lipids and carbohydrates, and bacteria or viruses use vesicular exchange, which deforms the membrane into vesicles.",
   "notes": [
    "",
    "Proteins are large molecules taken in by vesicular exchange, which deforms the membrane.",
    "",
    "Bacteria are taken up by macrophages through phagocytosis, a vesicular exchange.",
    ""
   ],
   "miss": [
    null,
    "large-by-permeability",
    null,
    "large-by-permeability",
    null
   ],
   "tags": [
    "cell exchanges - size rule"
   ],
   "level": "understanding",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/12.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 12
    }
   ],
   "followUps": {}
  },
  {
   "q": "In the Na+/K+ ATPase cycle, what happens right after the pump is phosphorylated and changes conformation?",
   "options": [
    "The pump is dephosphorylated",
    "Intracellular Na+ binds its site",
    "Na+ is released out of the cell",
    "K+ is released into the cytosol"
   ],
   "answer": 2,
   "why": "The cycle runs: intracellular Na+ binds its site, ATP is hydrolysed to ADP and Pi, the pump is phosphorylated and changes conformation, Na+ is released outside, extracellular K+ binds, the pump is dephosphorylated and returns to its first conformation, and K+ is released in the cytosol. One ATP is enough per cycle.",
   "notes": [
    "Dephosphorylation follows the binding of extracellular K+.",
    "Na+ binding is the first step, before ATP hydrolysis.",
    "",
    "K+ is released in the cytosol last, after dephosphorylation."
   ],
   "miss": [
    "pump-cycle-order",
    "pump-cycle-order",
    null,
    "pump-cycle-order"
   ],
   "tags": [
    "Na+/K+ ATPase - cycle"
   ],
   "level": "understanding",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/19.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 19
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which adhesion molecule is correctly matched to the cells that carry it?",
   "options": [
    "N-cadherin, neurones",
    "E-cadherin, endothelial cells",
    "VE-cadherin, epithelial cells",
    "P-selectin, placenta"
   ],
   "answer": 0,
   "why": "Cadherins are named for their site: E-cadherin on epithelial cells, P-cadherin in the placenta, N-cadherin on neurones and VE-cadherin on vascular endothelial cells. Selectins are L on leucocytes, P on platelets and E on endothelial cells.",
   "notes": [
    "",
    "E-cadherin sits on epithelial cells; E-selectin is the one on endothelial cells.",
    "VE-cadherin sits on vascular endothelial cells; epithelial cells carry E-cadherin.",
    "P-selectin is on platelets; P-cadherin is the one found in the placenta."
   ],
   "miss": [
    null,
    "adhesion-family-swap",
    "adhesion-family-swap",
    "adhesion-family-swap"
   ],
   "tags": [
    "cell adhesion - cadherin and selectin sites"
   ],
   "level": "understanding",
   "sec": "s4",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/65.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 65
    }
   ]
  },
  {
   "q": "A Kupffer cell in the liver takes up a whole bacterium. This uptake is:",
   "options": [
    "Exocytosis",
    "Phagocytosis",
    "Pinocytosis",
    "Facilitated diffusion"
   ],
   "answer": 1,
   "why": "Endocytosis takes two forms: phagocytosis for solid substances, carried out by macrophages, Kupffer cells in the liver and osteoclasts, and pinocytosis for liquid substances. A bacterium is a solid particle.",
   "notes": [
    "Exocytosis expels substances out of the cell.",
    "",
    "Pinocytosis takes in liquid substances, not solid particles.",
    "Facilitated diffusion carries small molecules through proteins; bacteria need vesicles."
   ],
   "miss": [
    "exocytosis-as-uptake",
    null,
    "pinocytosis-for-solids",
    "large-by-permeability"
   ],
   "tags": [
    "endocytosis - phagocytosis"
   ],
   "level": "application",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/24.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 24
    }
   ],
   "followUps": {}
  },
  {
   "q": "In the PKA pathway, which step comes directly before the activation of protein kinase A?",
   "options": [
    "Opening of the calcium channel of the smooth ER",
    "Dimerisation of a tyrosine kinase receptor",
    "Splitting of phosphatidylinositol by phospholipase C",
    "Formation of cAMP by adenylyl cyclase"
   ],
   "answer": 3,
   "why": "In the PKA pathway the hormone binds its G protein-coupled receptor, the activated G protein moves to adenylyl cyclase, adenylyl cyclase converts ATP into cAMP, and cAMP activates protein kinase A, which phosphorylates a channel, an enzyme or a transcription factor.",
   "notes": [
    "Opening the smooth ER calcium channel is the IP3 step of the PKC pathway.",
    "Receptor dimerisation starts the MAP kinase pathway for growth factors.",
    "Phospholipase C acts in the PKC pathway, making DAG and IP3.",
    ""
   ],
   "miss": [
    "pkc-step-in-pka",
    "mapk-step-in-pka",
    "pkc-step-in-pka",
    null
   ],
   "tags": [
    "PKA pathway - order"
   ],
   "level": "understanding",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/37.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 37
    }
   ],
   "followUps": {}
  },
  {
   "q": "In the PKC pathway, IP3:",
   "options": [
    "Opens the calcium channel of the smooth ER",
    "Binds the hormone at the G protein-coupled receptor",
    "Activates adenylyl cyclase to form cAMP",
    "Phosphorylates the target channel or enzyme directly"
   ],
   "answer": 0,
   "why": "Phospholipase C splits the inositol phospholipid into DAG and IP3. IP3 binds the calcium channel of the smooth ER and opens it, mobilising Ca2+; DAG and Ca2+ then activate protein kinase C, which phosphorylates the target protein.",
   "notes": [
    "",
    "The hormone itself binds the G protein-coupled receptor; IP3 is made later, inside the cell.",
    "Adenylyl cyclase and cAMP belong to the PKA pathway.",
    "Phosphorylating the target is the job of protein kinase C."
   ],
   "miss": [
    null,
    "ip3-role",
    "pka-step-in-pkc",
    "ip3-role"
   ],
   "tags": [
    "PKC pathway - IP3"
   ],
   "level": "recall",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/39.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 39
    }
   ],
   "followUps": {}
  },
  {
   "q": "In the external apoptosis pathway, the trimerised death receptor activates:",
   "options": [
    "Procaspase 9 through Apaf1",
    "Ras through autophosphorylation",
    "Procaspase 8 through FADD",
    "Adenylyl cyclase through a G protein"
   ],
   "answer": 2,
   "why": "A death signal such as FasL or TNF binds its death receptor, which trimerises and recruits adaptor proteins with death domains such as FADD and TRADD. These recruit inactive procaspase 8 and turn it into active caspase 8, which activates the effector caspases 3, 6 and 7.",
   "notes": [
    "Procaspase 9 joins cytochrome c and Apaf1 in the apoptosome of the mitochondrial, internal pathway.",
    "Ras is recruited by an autophosphorylated tyrosine kinase receptor in the MAP kinase pathway.",
    "",
    "Adenylyl cyclase is activated by a G protein in the PKA pathway."
   ],
   "miss": [
    "intrinsic-as-extrinsic",
    "other-pathway-in-apoptosis",
    null,
    "other-pathway-in-apoptosis"
   ],
   "tags": [
    "apoptosis - external pathway"
   ],
   "level": "understanding",
   "sec": "s3",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/56.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 56
    }
   ]
  },
  {
   "q": "Once formed, the apoptosome recruits and dimerises which inactive enzyme?",
   "options": [
    "Procaspase 3",
    "Procaspase 9",
    "Procaspase 8",
    "Procaspase 7"
   ],
   "answer": 1,
   "why": "In the mitochondrial, internal pathway, mitochondria release cytochrome c into the cytosol; Apaf1 oligomerises and, with cytochrome c and caspase 9, forms the apoptosome, which recruits and dimerises procaspase 9. Active caspase 9 then activates effector caspases such as caspase 3.",
   "notes": [
    "Caspase 3 is an effector caspase, activated afterwards by active caspase 9.",
    "",
    "Procaspase 8 is recruited by FADD at the death receptor, in the external pathway.",
    "Caspase 7 is an effector caspase, activated afterwards by active caspase 9."
   ],
   "miss": [
    "effector-before-initiator",
    null,
    "extrinsic-in-apoptosome",
    "effector-before-initiator"
   ],
   "tags": [
    "apoptosis - apoptosome"
   ],
   "level": "understanding",
   "sec": "s3",
   "followUps": {}
  },
  {
   "q": "A cell attaches to fibronectin of the extracellular matrix. The adhesion molecule involved is:",
   "options": [
    "A selectin",
    "An NCAM",
    "An E-cadherin",
    "An integrin"
   ],
   "answer": 3,
   "why": "Cells adhere to each other through cell adhesion molecules, CAMs, and to the extracellular matrix through substrate adhesion molecules, SAMs. Integrins are the SAM family: alpha-beta heterodimers that bind matrix components such as fibronectin, laminin and collagen.",
   "notes": [
    "Selectins are CAMs of leucocytes, platelets and endothelial cells.",
    "NCAM is a cell-to-cell adhesion molecule of the ICAM family, on neural cells.",
    "Cadherins are CAMs that join cells to each other; E-cadherin is on epithelial cells.",
    ""
   ],
   "miss": [
    "cam-as-sam",
    "cam-as-sam",
    "cam-as-sam",
    null
   ],
   "tags": [
    "cell adhesion - integrins"
   ],
   "level": "application",
   "sec": "s4",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/66.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 66
    }
   ]
  },
  {
   "q": "A patient bleeds continuously because his platelets cannot adhere. Which molecules are deficient?",
   "options": [
    "Integrins",
    "Cadherins",
    "Caspases",
    "Clathrins"
   ],
   "answer": 0,
   "why": "Among the medical applications of adhesion, a deficit of platelet integrins leads to continuous bleeding; cadherins then integrins are cut off during metastasis, and in pemphigus, a bullous disease, a cell adhesion molecule is mutated.",
   "notes": [
    "",
    "Losing cadherins lets cancer cells detach during metastasis; the bleeding disorder is an integrin deficit.",
    "Caspases are the enzymes of apoptosis.",
    "Clathrins are peripheral proteins of endocytosis, not adhesion molecules."
   ],
   "miss": [
    null,
    "adhesion-disease",
    "non-adhesion-protein",
    "non-adhesion-protein"
   ],
   "tags": [
    "cell adhesion - integrin deficit"
   ],
   "level": "application",
   "sec": "s4",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/67.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 67
    }
   ]
  },
  {
   "q": "Which transport route does the arrow point to?",
   "target": "simple",
   "options": [
    "Simple diffusion",
    "Facilitated diffusion",
    "Endocytosis",
    "Active transport"
   ],
   "answer": 0,
   "why": "The arrow points to: Simple diffusion. Down the gradient, no carrier, no ATP: gases, water, some ions, small uncharged molecules (urea).",
   "notes": [
    "",
    "Facilitated diffusion goes down the gradient through a protein: carrier, aquaporin or ion channel.",
    "Endocytosis takes substances in by invaginating the membrane on clathrin into a vesicle.",
    "Active transport moves ions against the gradient with a pump that uses ATP."
   ],
   "miss": [
    null,
    "exchange-diagram",
    "exchange-diagram",
    "exchange-diagram"
   ],
   "tags": [
    "membrane exchanges - diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "followUps": {}
  },
  {
   "q": "Name the exchange marked by the arrow.",
   "target": "fac",
   "options": [
    "Simple diffusion",
    "Endocytosis",
    "Facilitated diffusion",
    "Exocytosis"
   ],
   "answer": 2,
   "why": "The arrow points to: Facilitated diffusion. Down the gradient with a protein: ion channels, aquaporins (water), carriers such as GLUT4 (glucose), which change shape.",
   "notes": [
    "Simple diffusion crosses the bilayer down the gradient with no protein and no ATP, as for gases.",
    "Endocytosis takes substances in by invaginating the membrane on clathrin into a vesicle.",
    "",
    "Exocytosis expels vesicle content after SNARE proteins fuse the vesicle with the membrane."
   ],
   "miss": [
    "exchange-diagram",
    "exchange-diagram",
    null,
    "exchange-diagram"
   ],
   "tags": [
    "membrane exchanges - diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "followUps": {}
  },
  {
   "q": "Which mechanism is shown at the arrow?",
   "target": "act",
   "options": [
    "Active transport",
    "Simple diffusion",
    "Exocytosis",
    "Facilitated diffusion"
   ],
   "answer": 0,
   "why": "The arrow points to: Active transport. Against the gradient using ATP: the Na⁺/K⁺-ATPase; MDR/ABC pumps expel drugs (chemotherapy, antimalarial resistance).",
   "notes": [
    "",
    "Simple diffusion crosses the bilayer down the gradient with no protein and no ATP, as for gases.",
    "Exocytosis expels vesicle content after SNARE proteins fuse the vesicle with the membrane.",
    "Facilitated diffusion goes down the gradient through a protein: carrier, aquaporin or ion channel."
   ],
   "miss": [
    null,
    "exchange-diagram",
    "exchange-diagram",
    "exchange-diagram"
   ],
   "tags": [
    "membrane exchanges - diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "followUps": {}
  },
  {
   "q": "Identify the exchange the arrow designates.",
   "target": "endo",
   "options": [
    "Facilitated diffusion",
    "Active transport",
    "Endocytosis",
    "Simple diffusion"
   ],
   "answer": 2,
   "why": "The arrow points to: Endocytosis. Membrane invaginates on clathrin to form a vesicle that fuses with a lysosome; phagocytosis (solids: macrophages, Kupffer cells, osteoclasts) or pinocytosis (liquids).",
   "notes": [
    "Facilitated diffusion goes down the gradient through a protein: carrier, aquaporin or ion channel.",
    "Active transport moves ions against the gradient with a pump that uses ATP.",
    "",
    "Simple diffusion crosses the bilayer down the gradient with no protein and no ATP, as for gases."
   ],
   "miss": [
    "exchange-diagram",
    "exchange-diagram",
    null,
    "exchange-diagram"
   ],
   "tags": [
    "membrane exchanges - diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/24.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 24
    }
   ]
  },
  {
   "q": "Which label belongs at the arrow?",
   "target": "exo",
   "options": [
    "Endocytosis",
    "Active transport",
    "Exocytosis",
    "Facilitated diffusion"
   ],
   "answer": 2,
   "why": "The arrow points to: Exocytosis. Vesicle migrates to the membrane, SNARE proteins fuse the two membranes, and the content is released (saliva, hormones, pancreatic zymogens).",
   "notes": [
    "Endocytosis takes substances in by invaginating the membrane on clathrin into a vesicle.",
    "Active transport moves ions against the gradient with a pump that uses ATP.",
    "",
    "Facilitated diffusion goes down the gradient through a protein: carrier, aquaporin or ion channel."
   ],
   "miss": [
    "exchange-diagram",
    "exchange-diagram",
    null,
    "exchange-diagram"
   ],
   "tags": [
    "membrane exchanges - diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/cellbio1-membrane/25.webp",
     "lec": "The plasma membrane: structure, exchanges and signalling",
     "n": 25
    }
   ]
  },
  {
   "q": "During a heart attack, cells cut off from blood quickly run out of ATP. Which exchanges are directly stopped by the lack of ATP?",
   "options": [
    "Glucose entry through its permease down its gradient",
    "Diffusion of carbon dioxide across the lipid bilayer",
    "Release of hormones by exocytosis",
    "Export of drugs by MDR pumps",
    "Na+ extrusion by the Na+/K+ pump"
   ],
   "answers": [
    2,
    3,
    4
   ],
   "multi": true,
   "why": "Active transport and vesicular exchange use ATP: the Na+/K+ pump spends one ATP per cycle, MDR pumps are ATP-dependent, and exocytosis consumes ATP. Simple and facilitated diffusion run on the concentration gradient alone.",
   "notes": [
    "Facilitated diffusion uses a carrier but no ATP; it depends on the gradient.",
    "Gases cross by simple diffusion, with no carrier and no energy.",
    "",
    "",
    ""
   ],
   "miss": [
    "facilitated-needs-atp",
    "diffusion-needs-atp",
    null,
    null,
    null
   ],
   "tags": [
    "clinical-case",
    "ATP depletion - which transports stop"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "0": [
     {
      "q": "What distinguishes facilitated diffusion from active transport?",
      "options": [
       "Facilitated diffusion moves against the gradient",
       "Only facilitated diffusion uses a protein",
       "Facilitated diffusion follows the gradient without ATP",
       "Facilitated diffusion carries molecules inside membrane vesicles"
      ],
      "answer": 2,
      "why": "Both may need a membrane protein; only active transport spends ATP to go uphill.",
      "notes": [
       "That is active transport.",
       "Pumps are proteins too.",
       "",
       "Vesicles belong to endocytosis and exocytosis."
      ],
      "tags": [
       "Facilitated vs active transport"
      ],
      "level": "understanding"
     }
    ]
   }
  },
  {
   "q": "A tumour that first responded to several unrelated anticancer drugs now resists all of them. Its cells still take the drugs up, but the drugs do not stay inside. What best explains this?",
   "options": [
    "A new specific channel for each drug, letting it diffuse back outside",
    "A strong activity of MDR pumps, which expel many different xenobiotics",
    "A faster Na+/K+ pump, which expels each drug in exchange for potassium",
    "A loss of clathrin, so that the drugs are no longer taken up by vesicles"
   ],
   "answer": 1,
   "why": "MDR pumps of the ABC family use ATP to expel numerous drugs without being specific for one. A cell rich in them keeps the internal level of several unrelated drugs low, which gives resistance to chemotherapy. The same mechanism makes Plasmodium-infected cells resist antimalarials.",
   "notes": [
    "One mechanism covers unrelated drugs, and a channel could not keep levels low against a gradient.",
    "",
    "That pump carries sodium and potassium only.",
    "The cells still take the drugs up; the problem is that they do not remain."
   ],
   "miss": [
    "specific-channels",
    null,
    "na-k-pump-exports-drugs",
    "entry-blocked"
   ],
   "tags": [
    "clinical-case",
    "MDR pump - chemotherapy resistance"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "2": [
     {
      "q": "Which feature of MDR pumps explains resistance to several drugs at once?",
      "options": [
       "They are not specific and expel many xenobiotics",
       "Each pump recognises one drug only",
       "They trap the drugs and destroy them inside the lysosomes",
       "They work without energy"
      ],
      "answer": 0,
      "why": "Low specificity lets one transporter remove many compounds.",
      "notes": [
       "",
       "Then one pump could not cover unrelated drugs.",
       "They pump drugs out; they do not digest them.",
       "They are ATP-dependent."
      ],
      "tags": [
       "MDR pump"
      ],
      "level": "recall"
     }
    ]
   }
  },
  {
   "q": "A tumour carries a Ras mutation that keeps Ras permanently active. A new drug completely blocks the growth factor receptor tyrosine kinase on its surface. What do you expect?",
   "options": [
    "Proliferation stops, because Ras is activated through cAMP instead",
    "Proliferation continues, because the fault lies downstream of the receptor",
    "Proliferation continues, because the cell switches to a spare receptor",
    "Proliferation stops, because without its receptor no growth signal can ever start"
   ],
   "answer": 1,
   "why": "The order is receptor, Ras, Raf and the following kinases, then transcription factors and proliferation. A permanently active Ras keeps the cascade on whether or not the receptor signals. A useful block would have to act below Ras.",
   "notes": [
    "cAMP belongs to the PKA pathway and is not part of how this drug would act.",
    "",
    "No spare receptor is needed to explain it: the active Ras drives the cascade by itself.",
    "Ras no longer waits for the receptor: it signals on its own."
   ],
   "miss": [
    "wrong-pathway",
    null,
    "spare-receptor",
    "block-upstream-enough"
   ],
   "tags": [
    "clinical-case",
    "Mutated Ras - where to block the pathway"
   ],
   "level": "application",
   "sec": "s3",
   "followUps": {
    "3": [
     {
      "q": "In the MAP kinase pathway, which element sits between the receptor and Raf?",
      "options": [
       "Ras",
       "Adenylyl cyclase",
       "Phospholipase C",
       "Caspase 8"
      ],
      "answer": 0,
      "why": "The activated tyrosine kinase receptor activates Ras, which activates Raf.",
      "notes": [
       "",
       "It belongs to the PKA pathway.",
       "It belongs to the PKC pathway.",
       "It belongs to apoptosis."
      ],
      "tags": [
       "MAP kinase cascade"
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
   "html": "<strong>Fluid mosaic, and why it is not symmetric</strong>: <strong>fluid</strong> because every molecule moves in every direction, <strong>mosaic</strong> because the lipids, proteins and carbohydrates are diverse — and <strong>non-symmetric because the carbohydrates sit only on the extracellular face</strong>. Red cell membrane: <strong>40% lipids, 50% proteins, 10% carbohydrates</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Cholesterol is 25% of the lipids</strong> and, inserted between the phospholipids, it <strong>limits permeability</strong>. <strong>Peripheral</strong> proteins are hydrophilic and sit on one face (clathrin, G proteins, <strong>spectrin</strong>); <strong>integral</strong> ones are amphipathic and buried — pumps, permeases, ion channels."
  },
  {
   "t": "note",
   "html": "<strong>Three routes, by ATP and gradient</strong>: <strong>simple diffusion</strong> — no ATP, down the gradient, <strong>no transporter</strong> (gases, water, urea, glycerol) · <strong>facilitated diffusion</strong> — no ATP, down the gradient, <strong>with a transporter</strong> (aquaporins, channels, glucose permease) · <strong>active transport</strong> — <strong>ATP, against the gradient</strong> (the ion ATPases)."
  },
  {
   "t": "note",
   "html": "<strong>The Na⁺/K⁺ ATPase cycle</strong>: intracellular Na⁺ binds → <strong>ATP is hydrolysed and the pump phosphorylated</strong>, changing shape → Na⁺ released outside → extracellular K⁺ binds → <strong>dephosphorylation</strong> → K⁺ released inside. <strong>One ATP per cycle</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>MDR (ABC) pumps explain two resistances</strong>: they are <strong>not specific</strong> and <strong>ATP-dependent</strong>, expelling xenobiotics from normal and cancer cells — which is why <strong>tumours resist chemotherapy</strong> and <strong>Plasmodium-infected cells resist antimalarials</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Endocytosis in four steps</strong>: adsorption on the <strong>clathrins</strong> → invagination → vesicle formation and detachment → fusion with a <strong>lysosome</strong> into a digestive vacuole. <strong>Phagocytosis</strong> takes solids and is <strong>actin-driven, not clathrin-dependent</strong>; <strong>pinocytosis</strong> takes liquids. <strong>Exocytosis</strong> is the reverse, through <strong>SNARE</strong> proteins."
  },
  {
   "t": "note",
   "html": "<strong>The signalling pathways to know</strong>: <strong>PKA</strong> — GPCR → G protein → adenylyl cyclase → <strong>cAMP</strong> → PKA · <strong>PKC</strong> — GPCR → phospholipase C → <strong>DAG and IP3</strong>, IP3 opening the ER <strong>Ca²⁺</strong> channel · <strong>MAP kinase</strong> — <strong>RTK</strong> (growth factor) → dimerisation and autophosphorylation → <strong>Ras</strong> → cascade → proliferation. <strong>A G protein is switched on when GTP replaces GDP</strong>, and off by hydrolysis."
  },
  {
   "t": "clinic",
   "html": "<strong>Adhesion molecules in disease</strong>: <strong>cadherins, then integrins, are cut off during metastasis</strong>; a <strong>platelet integrin deficit</strong> causes continuous bleeding; in <strong>pemphigus</strong> a CAM is mutated. The families: <strong>selectins</strong> (L, P, E), <strong>ICAM/VCAM/NCAM</strong>, <strong>cadherins</strong> (calcium-dependent), <strong>integrins</strong> (αβ heterodimers binding fibronectin, laminin, collagen)."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Membrane model and composition?",
   "back": "Asymmetric fluid mosaic; red cell: 40% lipids, 50% proteins, 10% carbohydrates."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Phospholipid and cholesterol structure?",
   "back": "Phospholipid: glycerol + 2 fatty acids + phosphate + choline/inositol/serine/ethanolamine. Cholesterol: OH group, 4 rings, hydrocarbon chain; limits permeability."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Membrane proteins?",
   "back": "Peripheral (hydrophilic, e.g. clathrin, G proteins) and integral/transmembrane (pumps, carriers, channels)."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Glycocalyx?",
   "back": "Glycolipids and glycoproteins on the extracellular face only; protective, antigenic cell coat."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Passive transport types?",
   "back": "Simple diffusion (gases, water, small uncharged molecules) and facilitated diffusion (channels, aquaporins, carriers like GLUT4)."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Na⁺/K⁺-ATPase mechanism?",
   "back": "Binds Na⁺ inside, phosphorylated by ATP, releases Na⁺ outside, binds K⁺, dephosphorylated, releases K⁺ inside; 1 ATP per cycle (3 Na⁺ out, 2 K⁺ in)."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Endocytosis vs exocytosis?",
   "back": "Endocytosis: clathrin-coated invagination → vesicle → lysosome (phagocytosis, pinocytosis). Exocytosis: vesicle fuses via SNARE and releases content."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Main signalling pathways?",
   "back": "GPCR → adenylyl cyclase → cAMP → PKA; GPCR → PLC → IP3 (Ca²⁺) + DAG → PKC; RTK → MAP kinase (mitosis); death receptors → apoptosis."
  },
  {
   "id": "img-simple",
   "type": "image",
   "target": "simple",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Simple diffusion. Down the gradient, no carrier, no ATP: gases, water, some ions, small uncharged molecules (urea)."
  },
  {
   "id": "img-fac",
   "type": "image",
   "target": "fac",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Facilitated diffusion. Down the gradient with a protein: ion channels, aquaporins (water), carriers such as GLUT4 (glucose), which change shape."
  },
  {
   "id": "img-act",
   "type": "image",
   "target": "act",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Active transport. Against the gradient using ATP: the Na⁺/K⁺-ATPase; MDR/ABC pumps expel drugs (chemotherapy, antimalarial resistance)."
  },
  {
   "id": "img-endo",
   "type": "image",
   "target": "endo",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Endocytosis. Membrane invaginates on clathrin to form a vesicle that fuses with a lysosome; phagocytosis (solids: macrophages, Kupffer cells, osteoclasts) or pinocytosis (liquids)."
  },
  {
   "id": "img-exo",
   "type": "image",
   "target": "exo",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Exocytosis. Vesicle migrates to the membrane, SNARE proteins fuse the two membranes, and the content is released (saliva, hormones, pancreatic zymogens)."
  }
 ],
 "deeper": [
  {
   "title": "Why cells need a pump that costs energy",
   "html": "<p>Diffusion always moves ions toward equal concentrations, which would erase the high K⁺ inside and high Na⁺ outside that cells depend on for nerve impulses, muscle contraction and volume control. The Na⁺/K⁺-ATPase keeps spending ATP to push them back, maintaining gradients that other transporters then use to move glucose and amino acids.</p><p class='src'>Source: the lecture's active transport slides.</p>"
  },
  {
   "title": "Why second messengers amplify signals",
   "html": "<p>One hormone molecule binding one receptor can activate several G proteins, each enzyme then makes many cAMP molecules, and each kinase phosphorylates many targets. This cascade turns a tiny outside signal into a large response inside the cell, which is why hormones work at very low concentrations.</p><p class='src'>Source: the lecture's PKA and PKC pathway slides.</p>"
  }
 ],
 "resources": [
  {
   "title": "Cell membranes (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/membranes-and-transport",
   "kind": "Website",
   "why": "Membrane structure, diffusion, active transport and bulk transport.",
   "note": ""
  },
  {
   "title": "Cell signaling (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/cell-signaling",
   "kind": "Website",
   "why": "Receptors, second messengers and kinase cascades.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Cell membranes (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/membranes-and-transport"
  },
  {
   "name": "Cell signaling (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/cell-signaling"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 1,
  "target": 40,
  "styleNote": "Cell biology exam: a short stem ending in a colon, five options, choose all with two to five right. Wrong options move a part between pathways (Ras or tyrosine kinase into PKC, adenylyl cyclase into MAP kinase, IP3 into RTK signalling), give ATP or pumps to passive transport, macromolecules to active transport, or small molecules to exocytosis. Asked here: PKC and MAP kinase components, PKA without cAMP, Ras in cancer, passive and active transport, exocytosis steps and products, the glucose permease, xenobiotic detoxification. The practice MCQs add membrane components, osmosis versus filtration, the Na+/K+ and MDR pumps and endocytosis."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["cellbio1-cytoskeleton"] = {
 "id": "cellbio1-cytoskeleton",
 "subject": "cellbio1",
 "group": "Cell biology",
 "title": "The cytosol and the cytoskeleton",
 "sourceFile": "Chap3-1 Cytoskeleton (2025) (Cell Biology, Pr. Aboussaouira)",
 "sourceUrl": "https://drive.google.com/file/d/1fYT02Ieygq_EXBM7Z8-YwRFld9Z27zdC/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Cytosol and cytoskeleton",
   "html": "<p>The <strong>cytosol</strong> (hyaloplasm) is ~<strong>70% water</strong> with small molecules (ions, gases, glucose, amino acids, fatty acids, urea, glycerol), macromolecules (proteins, lipids, carbohydrates, RNA) and inert inclusions (proteasomes, lipid droplets, glycogen rosettes). The <strong>cytoskeleton</strong> is a network of filamentous proteins that gives <strong>mechanical support and 3D shape</strong> and drives <strong>motility</strong>, chromosome movement in mitosis and organelle transport. Three types: <strong>actin microfilaments (5-8 nm)</strong>, <strong>intermediate filaments (8-10 nm)</strong>, <strong>microtubules (20-30 nm)</strong>.</p>"
  },
  {
   "id": "s1",
   "title": "Actin microfilaments",
   "html": "<p><strong>G-actin</strong> (globular monomer with an ATP groove) assembles into <strong>F-actin</strong>, two twisted chains, nucleated by <strong>ARP2/3</strong>. Polymerisation rises with the concentration of G-actin-ATP and reverses when it falls. <strong>Roles</strong>: <strong>cell cortex</strong> under the membrane (3D shape), cytoplasmic currents, <strong>microvilli</strong> (intestine, kidney), endo/exocytosis vesicle traffic, the <strong>contractile ring</strong> of cytokinesis, <strong>diapedesis</strong> of white cells and <strong>cell migration</strong> (macrophages). Associated proteins: ARP2/3 (assembly), <strong>CapZ</strong> (stops polymerisation), <strong>tropomyosin</strong> (protects), troponin, <strong>myosin II</strong> (muscle contraction), severin (cuts), <strong>myosin I</strong> (links cortex to membrane: spectrin in red cells, dystrophin in muscle), crosslinkers (fimbrin, filamin, actinin). <strong>Small G proteins</strong> (GTP active, GDP inactive): <strong>Ras</strong> (signalling), <strong>Rac</strong> (migration), <strong>Rho</strong> (tension), <strong>Cdc42</strong> (migration, polarity, cycle), <strong>Rab</strong> (vesicle traffic), <strong>Ran</strong> (nuclear transport).</p>"
  },
  {
   "id": "s2",
   "title": "Microtubules",
   "html": "<p><strong>α- and β-tubulin</strong> form dimers (with GTP), dimers form protofilaments, and <strong>13 protofilaments</strong> assemble on the <strong>γ-TuRC</strong> (γ-tubulin ring complex) into a tube, stabilised by <strong>MAP2</strong>. Polymerisation depends on free GTP-tubulin; normally balanced; imbalance causes collapse ('<strong>catastrophe</strong>': fewer GTP-tubulins, loss of MAP2, tension). Associated proteins: γ-TuRC, MAP2, <strong>kinetochore</strong> (attaches chromosomes to the spindle), and <strong>motor proteins</strong> converting ATP into movement: <strong>kinesin</strong> and <strong>dynein</strong> carrying cargo along microtubules. <strong>Roles</strong>: shape, organelle transport, <strong>cilia and flagella</strong>, axons, <strong>centrioles</strong>, the <strong>mitotic spindle</strong>, diapedesis and migration. Defective ciliary or flagellar microtubules cause impaired airway clearance and <strong>male infertility</strong>. <strong>Drugs</strong>: <strong>colchicine</strong> binds free tubulin and blocks polymerisation (antimitotic); vinca alkaloids (<strong>vinblastine, vincristine</strong>) and podophyllin are antimitotics in chemotherapy; <strong>taxol</strong> (paclitaxel, from yew; breast cancer) instead <strong>prevents depolymerisation</strong> of the spindle, blocking division.</p>"
  },
  {
   "id": "s3",
   "title": "Intermediate filaments",
   "html": "<p><strong>Stable</strong> (no cycles of polymerisation), the true skeleton maintaining cell shape; <strong>lamins A, B, C</strong> form the <strong>nuclear lamina</strong> reinforcing the nuclear envelope. Built from two-headed filamentous monomers → dimers → tetramers → rope. Families used in <strong>immunohistochemistry</strong> to identify tumour origin: <strong>cytokeratins</strong> (epithelia → carcinomas), <strong>desmin</strong> (muscle), <strong>vimentin</strong> (connective tissue → sarcomas), <strong>neurofilaments</strong> (neurons → neuroblastoma), <strong>GFAP</strong> (glial fibrillary acidic protein; glial cells → gliomas).</p>"
  }
 ],
 "exam": [
  "Cytosol ~70% water; inclusions: proteasomes, lipid droplets, glycogen.",
  "Actin 5-8 nm; intermediate filaments 8-10 nm; microtubules 20-30 nm.",
  "G-actin (ATP) → F-actin, nucleated by ARP2/3.",
  "Actin: cortex, microvilli, contractile ring, migration, diapedesis; myosin II contraction.",
  "Small G proteins: Ras, Rac, Rho, Cdc42, Rab, Ran.",
  "Microtubules: α/β-tubulin + GTP, 13 protofilaments on γ-TuRC, MAP2 stabilises.",
  "Kinesin and dynein carry cargo on microtubules.",
  "MT roles: spindle, cilia, flagella, centrioles, axons.",
  "Colchicine and vinca alkaloids block polymerisation; taxol blocks depolymerisation.",
  "IF: stable; lamins; cytokeratin (carcinoma), vimentin (sarcoma), desmin (muscle), GFAP (glioma)."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "The three cytoskeleton filaments",
   "caption": "Diameter, building block and main roles. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"140\" y1=\"100\" x2=\"140\" y2=\"170\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"380\" y1=\"100\" x2=\"380\" y2=\"170\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"620\" y1=\"100\" x2=\"620\" y2=\"170\"/>",
   "parts": {
    "af": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"40\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Actin microfilaments",
      "5-8 nm; G-actin + ATP"
     ],
     "lx": 140,
     "ly": 68
    },
    "if": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"280\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Intermediate filaments",
      "8-10 nm; stable ropes"
     ],
     "lx": 380,
     "ly": 68
    },
    "mt": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"520\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Microtubules 20-30 nm",
      "α/β-tubulin + GTP"
     ],
     "lx": 620,
     "ly": 68
    },
    "afr": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"40\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Cortex, microvilli, migration,",
      "contractile ring"
     ],
     "lx": 140,
     "ly": 198
    },
    "ifr": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"280\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Cell shape, nuclear lamina;",
      "tumour typing (IHC)"
     ],
     "lx": 380,
     "ly": 198
    },
    "mtr": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"520\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Spindle, cilia, flagella,",
      "kinesin/dynein transport"
     ],
     "lx": 620,
     "ly": 198
    }
   },
   "arrows": {
    "af": [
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
    "if": [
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
    "mt": [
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
    "afr": [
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
    "ifr": [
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
    "mtr": [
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
   "root": "Cytoskeleton",
   "branches": [
    [
     "Actin (5-8 nm)",
     [
      "G-actin + ATP",
      "ARP2/3",
      "Cortex, microvilli",
      "Contractile ring, migration"
     ]
    ],
    [
     "Microtubules (20-30 nm)",
     [
      "α/β-tubulin + GTP",
      "13 protofilaments, γ-TuRC",
      "Spindle, cilia, flagella",
      "Kinesin, dynein"
     ]
    ],
    [
     "Intermediate (8-10 nm)",
     [
      "Stable",
      "Lamins",
      "Keratin, vimentin, desmin, GFAP"
     ]
    ],
    [
     "Drugs",
     [
      "Colchicine, vinca: block assembly",
      "Taxol: blocks disassembly"
     ]
    ],
    [
     "Small G proteins",
     [
      "Ras, Rac, Rho",
      "Cdc42, Rab, Ran"
     ]
    ]
   ]
  }
 },
 "mcqs": [
  {
   "q": "What share of the cytosol is water?",
   "options": [
    "About 70%",
    "About 30%",
    "About 50%",
    "About 95%"
   ],
   "answer": 0,
   "why": "The cytosol, or hyaloplasm, is about 70% water; the rest is small molecules such as ions, glucose and amino acids, macromolecules such as proteins and RNA, and inert inclusions.",
   "notes": [
    "",
    "Far too low: water makes up about 70% of the cytosol.",
    "Too low: water makes up about 70% of the cytosol, with dissolved small molecules and macromolecules making up the rest.",
    "Too high: about 30% of the cytosol is small molecules, macromolecules and inclusions, so water is about 70%."
   ],
   "tags": [
    "cytosol - water content"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    null,
    "cytosol-water",
    "cytosol-water",
    "cytosol-water"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/03.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 3
    }
   ],
   "followUps": {}
  },
  {
   "q": "Low-molecular-weight molecules dissolved in the cytosol include:",
   "options": [
    "RNA",
    "Glucose",
    "Amino acids",
    "Proteasomes",
    "Urea"
   ],
   "answers": [
    1,
    2,
    4
   ],
   "multi": true,
   "why": "The small molecules of the cytosol are ions, gases, oses such as glucose, amino acids, fatty acids, urea and glycerol. Proteins, lipids, carbohydrates and nucleic acids such as RNA are the high-molecular-weight macromolecules.",
   "notes": [
    "RNA is a nucleic acid, listed with the high-molecular-weight macromolecules.",
    "",
    "",
    "Proteasomes are protein complexes, seen as small cylinders, so they are macromolecular, not small molecules.",
    ""
   ],
   "tags": [
    "cytosol - small molecules"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    "rna-small-molecule",
    null,
    null,
    "proteasome-small-molecule",
    null
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/03.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 3
    }
   ],
   "followUps": {}
  },
  {
   "q": "The cytoskeleton is responsible for:",
   "options": [
    "Moving organelles in the cytoplasm",
    "Translating messenger RNA",
    "Moving chromosomes during mitosis",
    "Maintaining the 3D shape of the cell",
    "Making ATP for the cell"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "The cytoskeleton is a network of filamentous proteins that gives mechanical support and keeps the cell's 3D shape, and drives cell motility, chromosome migration in mitosis, organelle movement and some biochemical reactions.",
   "notes": [
    "",
    "Translation of messenger RNA is the work of ribosomes, not of cytoskeletal filaments.",
    "",
    "",
    "ATP is made mainly by mitochondria; motor proteins of the cytoskeleton use ATP, they do not make it."
   ],
   "tags": [
    "cytoskeleton - functions"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    null,
    "cytoskeleton-translation",
    null,
    null,
    "cytoskeleton-makes-atp"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/06.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 6
    }
   ]
  },
  {
   "q": "Which filament is paired with its correct diameter?",
   "options": [
    "Microtubules, 5-8 nm",
    "Actin microfilaments, 20-30 nm",
    "Intermediate filaments, 20-30 nm",
    "Intermediate filaments, 8-10 nm"
   ],
   "answer": 3,
   "why": "Actin microfilaments are the thinnest at 5-8 nm, intermediate filaments are 8-10 nm and microtubules are the thickest at 20-30 nm.",
   "notes": [
    "Microtubules are the thickest filaments, 20-30 nm; 5-8 nm is the actin diameter.",
    "Actin microfilaments are the thinnest filaments, 5-8 nm; 20-30 nm is the microtubule diameter.",
    "Intermediate filaments are 8-10 nm; 20-30 nm is the microtubule diameter.",
    ""
   ],
   "tags": [
    "cytoskeleton - filament diameters"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    "filament-diameter",
    "filament-diameter",
    "filament-diameter",
    null
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/04.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 4
    }
   ],
   "followUps": {}
  },
  {
   "q": "Each G-actin monomer has a groove that binds which nucleotide?",
   "options": [
    "GDP",
    "GTP",
    "ATP",
    "cAMP"
   ],
   "answer": 2,
   "why": "G-actin is a globular protein with one ATP groove; G-actin-ATP units join with their grooves on the same side to form F-actin.",
   "notes": [
    "GDP marks an inactive small G protein; G-actin binds ATP.",
    "GTP is the nucleotide of tubulin dimers and of active small G proteins; G-actin binds ATP.",
    "",
    "cAMP is a second messenger, not the nucleotide bound by actin monomers."
   ],
   "tags": [
    "actin - G-actin ATP"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "actin-gtp",
    "actin-gtp",
    null,
    "actin-camp"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/08.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 8
    }
   ],
   "followUps": {}
  },
  {
   "q": "Nucleation of F-actin into two twisted chains involves:",
   "options": [
    "ARP2/3",
    "γ-TuRC",
    "MAP2",
    "CapZ"
   ],
   "answer": 0,
   "why": "The ARP2/3 complex acts as the mould for actin nucleation: its two sites start the two twisted chains of F-actin.",
   "notes": [
    "",
    "γ-TuRC, the γ-tubulin ring complex, nucleates microtubules from 13 protofilaments.",
    "MAP2 stabilizes microtubules; it plays no part in actin assembly.",
    "CapZ stops actin polymerization rather than starting it."
   ],
   "tags": [
    "actin - ARP2/3 nucleation"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "actin-nucleator-mt",
    "actin-nucleator-mt",
    "capz-nucleates"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/08.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 8
    },
    {
     "src": "files/slides/cellbio1-cytoskeleton/17.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 17
    }
   ],
   "followUps": {}
  },
  {
   "q": "In a cell where the cytosolic concentration of G-actin-ATP falls, actin microfilaments tend to:",
   "options": [
    "Polymerize",
    "Depolymerize",
    "Stay unchanged",
    "Assemble on γ-TuRC"
   ],
   "answer": 1,
   "why": "Actin polymerization depends on the G-actin-ATP concentration: when it rises the filaments polymerize, when it falls they depolymerize.",
   "notes": [
    "Polymerization follows a rise in G-actin-ATP, not a fall.",
    "",
    "Only intermediate filaments are stable; actin filaments grow and shrink with the G-actin-ATP level.",
    "γ-TuRC nucleates microtubules; actin is nucleated by ARP2/3."
   ],
   "tags": [
    "actin - polymerization and G-actin-ATP"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "actin-poly-direction",
    null,
    "actin-stable",
    "actin-nucleator-mt"
   ],
   "followUps": {}
  },
  {
   "q": "Actin microfilaments form or drive:",
   "options": [
    "The cellular cortex under the plasma membrane",
    "The contractile ring of cytokinesis",
    "The core of intestinal microvilli",
    "The axoneme of cilia",
    "The mitotic spindle"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "Actin roles: the cellular cortex under the plasma membrane keeps the 3D shape, actin supports microvilli of intestinal and kidney cells, forms the contractile ring during cytokinesis, and drives vesicle traffic, diapedesis and cell migration.",
   "notes": [
    "",
    "",
    "",
    "Cilia and flagella are supported and beaten by microtubules.",
    "The mitotic spindle is built of microtubules."
   ],
   "tags": [
    "actin - roles"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    null,
    null,
    "cilia-actin",
    "spindle-actin"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/14.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 14
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which actin-associated protein cuts microfilaments to create new ends?",
   "options": [
    "Tropomyosin",
    "Fimbrin",
    "CapZ",
    "Severin"
   ],
   "answer": 3,
   "why": "Severin cuts actin microfilaments, creating new extremities from which filaments can grow or shrink.",
   "notes": [
    "Tropomyosin protects filaments from depolymerization.",
    "Fimbrin is an angulation protein that cross-links filaments, like filamin and alpha-actinin.",
    "CapZ stops actin polymerization; it does not cut filaments.",
    ""
   ],
   "tags": [
    "actin - associated proteins"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "actin-protein-roles",
    "actin-protein-roles",
    "actin-protein-roles",
    null
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/17.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 17
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which protein shields actin microfilaments from depolymerization?",
   "options": [
    "Alpha-actinin",
    "Severin",
    "Tropomyosin",
    "Troponin"
   ],
   "answer": 2,
   "why": "Tropomyosin lies along actin microfilaments and protects them from depolymerization.",
   "notes": [
    "Alpha-actinin is an angulation protein that cross-links actin filaments.",
    "Severin does the opposite: it cuts filaments to create new ends.",
    "",
    "Troponin guards the myosin-binding site rather than the filament itself."
   ],
   "tags": [
    "actin - tropomyosin"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "actin-protein-roles",
    "actin-protein-roles",
    null,
    "troponin-tropomyosin"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/17.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 17
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which myosin links the actin cortex to the plasma membrane?",
   "options": [
    "Myosin I",
    "Tropomyosin",
    "Fimbrin",
    "Myosin II"
   ],
   "answer": 0,
   "why": "Myosin I links the cellular cortex of actin to the membrane, to spectrin in red cells and dystrophin in muscle cells; myosin II is the motor of muscle contraction.",
   "notes": [
    "",
    "Tropomyosin protects actin from depolymerization.",
    "Fimbrin cross-links actin filaments to one another.",
    "Myosin II is the motor protein of muscle contraction."
   ],
   "tags": [
    "actin - myosin I"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "actin-protein-roles",
    "actin-protein-roles",
    "myosin-classes"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/17.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 17
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which motor protein drives muscle contraction?",
   "options": [
    "Myosin I",
    "Kinesin",
    "Dynein",
    "Myosin II"
   ],
   "answer": 3,
   "why": "Myosin II is the actin-associated motor of muscle contraction; myosin I instead links the actin cortex to the membrane.",
   "notes": [
    "Myosin I anchors the cellular cortex to the membrane; it is not the contractile motor.",
    "Kinesin carries cargo along microtubules.",
    "Dynein carries cargo along microtubules and beats cilia.",
    ""
   ],
   "tags": [
    "actin - myosin II"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "myosin-classes",
    "mt-motor-contraction",
    "mt-motor-contraction",
    null
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/17.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 17
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which small G proteins does the lecture link to cell migration?",
   "options": [
    "Ran",
    "Ras",
    "Rac",
    "Rho",
    "Cdc42"
   ],
   "answers": [
    2,
    4
   ],
   "multi": true,
   "why": "Small G proteins are active with GTP and inactive with GDP. Rac allows cell migration and Cdc42 serves migration, polarity and the cell cycle; Ras serves signalling, Rho cell tension, Rab vesicle traffic and Ran nuclear transport.",
   "notes": [
    "Ran drives the transport of molecules through the nuclear pores.",
    "Ras serves signalling pathways.",
    "",
    "Rho controls cell tension.",
    ""
   ],
   "tags": [
    "small G proteins - roles"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "small-g-roles",
    "small-g-roles",
    null,
    "small-g-roles",
    null
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/22.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 22
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which small G protein controls vesicle traffic?",
   "options": [
    "Rho",
    "Rab",
    "Ras",
    "Ran"
   ],
   "answer": 1,
   "why": "Rab is the small G protein of vesicle traffic; like the others it is active when bound to GTP and inactive with GDP.",
   "notes": [
    "Rho controls cell tension.",
    "",
    "Ras serves signalling pathways.",
    "Ran controls transport of molecules into and out of the nucleus."
   ],
   "tags": [
    "small G proteins - Rab"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "small-g-roles",
    null,
    "small-g-roles",
    "small-g-roles"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/22.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 22
    }
   ],
   "followUps": {}
  },
  {
   "q": "Microtubules :",
   "options": [
    "are the thickest of the cytoskeleton",
    "involve in vesicle transport in axon",
    "involve in muscle contraction",
    "involve in cell migration",
    "are formed by G actin polymerization"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "Microtubules, 20-30 nm, are the thickest filaments. Their roles include organelle and vesicle transport, the axon, cilia and flagella, the mitotic spindle and cell migration. Muscle contraction is the work of actin and myosin II.",
   "notes": [
    "",
    "",
    "Muscle contraction uses actin microfilaments with myosin II.",
    "",
    "G-actin polymerizes into actin microfilaments; microtubules are built from alpha- and beta-tubulin."
   ],
   "tags": [
    "microtubules - size and roles"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    null,
    "mt-muscle-contraction",
    null,
    "mt-from-actin"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/04.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 4
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-cellbio-jan23",
    "label": "Cell biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "The functions of the microtubules are :",
   "options": [
    "intracellular transport of organelles",
    "direct intracellular transport",
    "migration of chromosomes during mitosis",
    "muscle contraction",
    "cell migration and motion"
   ],
   "answers": [
    0,
    1,
    2,
    4
   ],
   "multi": true,
   "why": "Microtubules guide the movement of molecules and organelles, so intracellular transport of organelles and direct intracellular transport both hold (the lecture lists guidance and movement of molecules and organelles). Kinesin and dynein carry vesicle traffic, the mitotic spindle moves chromosomes and microtubules take part in cell migration. Muscle contraction is the work of actin and myosin II.",
   "notes": [
    "",
    "",
    "",
    "Muscle contraction uses actin microfilaments with myosin II, not microtubules.",
    ""
   ],
   "tags": [
    "microtubules - functions"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    null,
    null,
    "mt-muscle-contraction",
    null
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/30.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 30
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-cellbio-jan23",
    "label": "Cell biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "Microtubules are present in both :",
   "options": [
    "sarcoplasme and sarcomer",
    "cilia and flagella",
    "Golgi apparatus",
    "axon and spindle",
    "nuclear envelope"
   ],
   "answers": [
    1,
    3
   ],
   "multi": true,
   "why": "Microtubules support cilia, flagella, axons and centrioles and form the mitotic spindle. The sarcomere is built of actin and myosin, and the nuclear envelope is reinforced by the lamin intermediate filaments.",
   "notes": [
    "The sarcomere is built of actin and myosin filaments, the contractile apparatus of muscle.",
    "",
    "The Golgi apparatus is a membranous organelle, not a structure built of microtubules.",
    "",
    "The nuclear envelope is lined by the nuclear lamina of lamins, which are intermediate filaments."
   ],
   "tags": [
    "microtubules - locations"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "sarcomere-mt",
    null,
    "golgi-mt",
    null,
    "lamina-mt"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/34.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 34
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-cellbio-jan23",
    "label": "Cell biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "Actin associated proteins are :",
   "options": [
    "tropomyosin",
    "troponin",
    "myosin",
    "clathrin",
    "kinesin"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "Actin-associated proteins include ARP2/3, CapZ, tropomyosin, troponin, myosins I and II, severin and the angulation proteins fimbrin, filamin and alpha-actinin. Kinesin is a microtubule motor.",
   "notes": [
    "",
    "",
    "",
    "Clathrin coats endocytic vesicles; it is not one of the actin-associated proteins.",
    "Kinesin is a motor protein that moves along microtubules."
   ],
   "tags": [
    "actin - associated proteins"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    null,
    null,
    "clathrin-actin",
    "kinesin-actin"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/17.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 17
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-cellbio-jan23",
    "label": "Cell biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "How many protofilaments assemble on the γ-TuRC to form one microtubule?",
   "options": [
    "9",
    "20",
    "13",
    "2"
   ],
   "answer": 2,
   "why": "Alpha- and beta-tubulin pair into dimers using GTP, dimers line up into protofilaments, and 13 protofilaments bind the γ-TuRC, the γ-tubulin ring complex, to form the hollow tube.",
   "notes": [
    "Nine does not match the 13 protofilaments of one microtubule.",
    "20 is the lower bound of the microtubule diameter in nm, not a protofilament count.",
    "",
    "Two is the number of tubulin types, alpha and beta, that pair into each dimer."
   ],
   "tags": [
    "microtubules - 13 protofilaments"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "protofilament-count",
    "protofilament-count",
    null,
    "protofilament-count"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/25.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 25
    },
    {
     "src": "files/slides/cellbio1-cytoskeleton/26.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 26
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which protein keeps microtubules stable?",
   "options": [
    "MAP2",
    "γ-TuRC",
    "Tropomyosin",
    "Kinesin"
   ],
   "answer": 0,
   "why": "MAP2 is the microtubule-associated protein of stability; its disappearance is one cause of microtubule collapse.",
   "notes": [
    "",
    "γ-TuRC nucleates microtubules; it starts them rather than keeping them stable.",
    "Tropomyosin protects actin microfilaments, not microtubules, from depolymerization.",
    "Kinesin is a motor protein that carries cargo along microtubules."
   ],
   "tags": [
    "microtubules - MAP2"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "mt-protein-roles",
    "tropomyosin-mt",
    "mt-protein-roles"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/30.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 30
    }
   ],
   "followUps": {}
  },
  {
   "q": "Causes of the microtubule disaster phenomenon, or catastrophe, include:",
   "options": [
    "A rise in free GTP-tubulin",
    "Binding of taxol to the spindle",
    "A fall in free GTP-tubulin",
    "Loss of MAP2",
    "Tension in the cytoplasm"
   ],
   "answers": [
    2,
    3,
    4
   ],
   "multi": true,
   "why": "Microtubules depend on a balance between free and linked tubulin: more free GTP-tubulin drives polymerization, less drives depolymerization. When the balance breaks the tube collapses, the disaster phenomenon; causes include fewer free GTP-tubulins, loss of MAP2 and tension in the cytoplasm.",
   "notes": [
    "A rise in free GTP-tubulin drives polymerization, so it grows microtubules rather than collapsing them.",
    "Taxol prevents depolymerization of spindle microtubules, the opposite of a collapse.",
    "",
    "",
    ""
   ],
   "tags": [
    "microtubules - catastrophe"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "gtp-tubulin-direction",
    "taxol-collapse",
    null,
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/28.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 28
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which structure attaches a chromosome to the mitotic spindle?",
   "options": [
    "Nuclear lamina",
    "Centriole",
    "γ-TuRC",
    "Kinetochore"
   ],
   "answer": 3,
   "why": "The kinetochore is listed among the microtubule-associated proteins: it attaches each chromosome to the mitotic spindle during mitosis and acts as the chromosome's motor.",
   "notes": [
    "The nuclear lamina is a layer of lamin intermediate filaments under the inner nuclear membrane.",
    "Centrioles are microtubule cylinders of the centrosome, not the chromosome's attachment point.",
    "γ-TuRC nucleates microtubules; it does not hold chromosomes.",
    ""
   ],
   "tags": [
    "microtubules - kinetochore"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "lamina-spindle",
    "centriole-kinetochore",
    "mt-protein-roles",
    null
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/30.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 30
    }
   ],
   "followUps": {}
  },
  {
   "q": "Kinesin and dynein:",
   "options": [
    "Convert chemical energy into mechanical energy",
    "Keep microtubules stable",
    "Move along actin microfilaments",
    "Bind microtubules by globular heads",
    "Carry cargo on a cytosolic seat"
   ],
   "answers": [
    0,
    3,
    4
   ],
   "multi": true,
   "why": "Kinesin and dynein are the two motor proteins of microtubules: they turn the chemical energy of ATP into mechanical work, bind the microtubule by globular heads and carry a cargo, such as a vesicle, on their cytosolic part.",
   "notes": [
    "",
    "Microtubule stability is the job of MAP2.",
    "Kinesin and dynein walk on microtubules; myosins are the motors that work on actin.",
    "",
    ""
   ],
   "tags": [
    "microtubules - motor proteins"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "motor-stabilizes",
    "motor-on-actin",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/30.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 30
    }
   ],
   "followUps": {}
  },
  {
   "q": "A patient takes colchicine. At the cellular level, the drug:",
   "options": [
    "Binds the spindle and blocks its depolymerization",
    "Binds free tubulin and blocks its polymerization",
    "Binds G-actin and blocks microfilament assembly",
    "Binds lamins and weakens the nuclear envelope"
   ],
   "answer": 1,
   "why": "Colchicine is an antimitotic that binds free tubulin and prevents its polymerization, so the mitotic spindle cannot form.",
   "notes": [
    "Blocking depolymerization of the spindle is how taxol acts.",
    "",
    "Colchicine targets tubulin, the microtubule subunit, not actin.",
    "Lamins are stable intermediate filaments; colchicine acts on tubulin."
   ],
   "tags": [
    "microtubule drugs - colchicine"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "colchicine-taxol",
    null,
    "colchicine-actin",
    "colchicine-lamin"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/37.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 37
    }
   ],
   "followUps": {}
  },
  {
   "q": "Taxol, a yew tree extract used in breast cancer, stops cell division because it:",
   "options": [
    "Prevents depolymerization of spindle microtubules",
    "Cuts the actin filaments of the contractile ring",
    "Removes MAP2 and makes the spindle collapse",
    "Prevents polymerization of free tubulin dimers"
   ],
   "answer": 0,
   "why": "Taxol prevents the depolymerization of mitotic spindle microtubules; a spindle that cannot shrink cannot pull chromosomes apart, so division stops.",
   "notes": [
    "",
    "Cutting actin filaments is the job of severin; taxol acts on microtubules.",
    "Taxol stabilizes microtubules; it does not cause collapse.",
    "Preventing polymerization of free tubulin is the action of colchicine."
   ],
   "tags": [
    "microtubule drugs - taxol"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    "taxol-actin",
    "taxol-collapse",
    "colchicine-taxol"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/37.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 37
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which condition follows from defective microtubules in the sperm flagellum?",
   "options": [
    "Loss of intestinal microvilli",
    "Failure of the contractile ring",
    "Male sterility",
    "Fragile nuclear envelope"
   ],
   "answer": 2,
   "why": "Microtubules control the beating of cilia and flagella; defective flagellar microtubules in spermatozoa cause male sterility.",
   "notes": [
    "Microvilli are supported by actin microfilaments, not by flagellar microtubules.",
    "The contractile ring of cytokinesis is made of actin microfilaments.",
    "",
    "The nuclear envelope is reinforced by lamins, intermediate filaments of the nuclear lamina."
   ],
   "tags": [
    "microtubules - flagella defect"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "flagella-defect",
    "flagella-defect",
    null,
    "flagella-defect"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/34.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 34
    }
   ],
   "followUps": {}
  },
  {
   "q": "Intermediate filaments:",
   "options": [
    "Are nucleated by the ARP2/3 complex",
    "Never polymerize or depolymerize",
    "Are built from globular monomers carrying GTP",
    "Help type cancers by immunohistochemistry",
    "Form the nuclear lamina through lamins A, B and C"
   ],
   "answers": [
    1,
    3,
    4
   ],
   "multi": true,
   "why": "Intermediate filaments are stable, the true skeleton that keeps cell shape; lamins A, B and C form the nuclear lamina against the inner nuclear membrane; and their families are used in immunohistochemistry to identify a cancer's tissue of origin.",
   "notes": [
    "ARP2/3 nucleates actin; intermediate filaments assemble from dimers and tetramers without it.",
    "",
    "They are built from filamentous two-headed monomers; GTP-bound globular subunits describe tubulin.",
    "",
    ""
   ],
   "tags": [
    "intermediate filaments - properties"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "if-nucleator",
    null,
    "if-monomer",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/39.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 39
    }
   ],
   "followUps": {}
  },
  {
   "q": "Intermediate filament assembly proceeds in which order?",
   "options": [
    "Monomers, protofilaments, 13-unit tube",
    "Dimers, monomers, tetramers, rope",
    "Monomers, two twisted chains",
    "Monomers, dimers, tetramers, rope"
   ],
   "answer": 3,
   "why": "Whatever the type, intermediate filaments are made of filamentous two-headed monomers: two monomers dimerize, dimers tetramerize, and tetramers alternate in space to form a rope.",
   "notes": [
    "Protofilaments and a 13-unit tube describe microtubule assembly.",
    "Monomers come first and pair into dimers, not the reverse.",
    "Two twisted chains describe F-actin.",
    ""
   ],
   "tags": [
    "intermediate filaments - assembly"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "if-assembly-mt",
    "if-assembly-order",
    "if-assembly-actin",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/41.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 41
    }
   ]
  },
  {
   "q": "A tumour biopsy stains strongly for cytokeratin by immunohistochemistry. It is most likely a:",
   "options": [
    "Neuroblastoma",
    "Carcinoma",
    "Sarcoma",
    "Glioma"
   ],
   "answer": 1,
   "why": "Cytokeratins, about 20 types, are the intermediate filaments of epithelial cells, so a cytokeratin-positive tumour is a carcinoma.",
   "notes": [
    "Neuroblastomas arise from neurons and carry neurofilaments.",
    "",
    "Sarcomas arise in connective tissue and carry vimentin.",
    "Gliomas arise from glial cells and carry GFAP."
   ],
   "tags": [
    "intermediate filaments - tumour markers"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "if-tumour-marker",
    null,
    "if-tumour-marker",
    "if-tumour-marker"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/40.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 40
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which intermediate filaments are correctly paired with the tumour they identify?",
   "options": [
    "Neurofilaments and neuroblastoma",
    "Vimentin and carcinoma",
    "GFAP and glioma",
    "Desmin and muscle tumours",
    "Cytokeratin and sarcoma"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "Desmin marks muscle cells and their tumours, neurofilaments neurons and neuroblastoma, GFAP glial cells and gliomas, vimentin connective tissue and sarcomas, and cytokeratins epithelia and carcinomas.",
   "notes": [
    "",
    "Vimentin marks connective tissue, so it identifies sarcomas; carcinomas carry cytokeratin.",
    "",
    "",
    "Cytokeratin marks epithelia, so it identifies carcinomas; sarcomas carry vimentin."
   ],
   "tags": [
    "intermediate filaments - families"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "if-tumour-marker",
    null,
    null,
    "if-tumour-marker"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/40.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 40
    }
   ],
   "followUps": {}
  },
  {
   "q": "Cell adhesion molecules are anchored to which scaffold, giving the cell resistance to tension?",
   "options": [
    "Intermediate filaments",
    "Centrioles",
    "Microtubules",
    "Actin microfilaments"
   ],
   "answer": 0,
   "why": "Intermediate filaments form the cell scaffold; adhesion molecules attached to it give the cell more resistance to tension and stable adhesion.",
   "notes": [
    "",
    "Centrioles are microtubule cylinders of the centrosome.",
    "Microtubules are dynamic tracks for transport and the spindle, not the anchoring scaffold for adhesion.",
    "Actin microfilaments form the cortex and drive migration, but the lecture places adhesion resistance on the intermediate filament scaffold."
   ],
   "tags": [
    "intermediate filaments - cell resistance"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    "if-resistance",
    "if-resistance",
    "if-resistance"
   ],
   "followUps": {}
  },
  {
   "q": "Which filament type is in the box at the arrow?",
   "target": "af",
   "options": [
    "Intermediate filaments",
    "Actin roles",
    "Actin microfilaments",
    "Microtubules"
   ],
   "answer": 2,
   "why": "The arrow points to: Actin microfilaments. G-actin monomers carrying ATP polymerise into two twisted F-actin chains, nucleated by ARP2/3.",
   "notes": [
    "Intermediate filaments, 8-10 nm, are stable ropes of two-headed monomers.",
    "Actin roles are cortex, microvilli, migration and the contractile ring.",
    "",
    "Microtubules, 20-30 nm, are tubes of alpha- and beta-tubulin with GTP on the γ-TuRC."
   ],
   "tags": [
    "cytoskeleton diagram - filaments"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "diagram-filament-mixup",
    "diagram-filament-vs-role",
    null,
    "diagram-filament-mixup"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/08.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 8
    }
   ]
  },
  {
   "q": "Name the filament shown in the box the arrow points to.",
   "target": "if",
   "options": [
    "IF roles",
    "Intermediate filaments",
    "Actin microfilaments",
    "Actin roles"
   ],
   "answer": 1,
   "why": "The arrow points to: Intermediate filaments. Two-headed monomers form dimers, then tetramers, then rope-like filaments; they do not cycle.",
   "notes": [
    "Intermediate filament roles are cell shape, the nuclear lamina and tumour typing by immunohistochemistry.",
    "",
    "Actin microfilaments, 5-8 nm, are built from G-actin carrying ATP and nucleated by ARP2/3.",
    "Actin roles are cortex, microvilli, migration and the contractile ring."
   ],
   "tags": [
    "cytoskeleton diagram - filaments"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "diagram-filament-vs-role",
    null,
    "diagram-filament-mixup",
    "diagram-filament-vs-role"
   ],
   "followUps": {}
  },
  {
   "q": "The arrow marks which cytoskeletal filament?",
   "target": "mt",
   "options": [
    "Actin roles",
    "Microtubules",
    "Intermediate filaments",
    "IF roles"
   ],
   "answer": 1,
   "why": "The arrow points to: Microtubules. α/β-tubulin dimers (GTP) form protofilaments; 13 protofilaments on γ-TuRC make a tube; stabilised by MAP2.",
   "notes": [
    "Actin roles are cortex, microvilli, migration and the contractile ring.",
    "",
    "Intermediate filaments, 8-10 nm, are stable ropes of two-headed monomers.",
    "Intermediate filament roles are cell shape, the nuclear lamina and tumour typing by immunohistochemistry."
   ],
   "tags": [
    "cytoskeleton diagram - filaments"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "diagram-filament-vs-role",
    null,
    "diagram-filament-mixup",
    "diagram-filament-vs-role"
   ],
   "followUps": {}
  },
  {
   "q": "The roles listed in the box at the arrow belong to which element?",
   "target": "afr",
   "options": [
    "Actin roles",
    "IF roles",
    "Intermediate filaments",
    "Microtubules"
   ],
   "answer": 0,
   "why": "The arrow points to: Actin roles. Cell cortex, microvilli, vesicle traffic, cytokinesis contractile ring, diapedesis, migration; myosin II contraction.",
   "notes": [
    "",
    "Intermediate filament roles are cell shape, the nuclear lamina and tumour typing by immunohistochemistry.",
    "Intermediate filaments, 8-10 nm, are stable ropes of two-headed monomers.",
    "Microtubules, 20-30 nm, are tubes of alpha- and beta-tubulin with GTP on the γ-TuRC."
   ],
   "tags": [
    "cytoskeleton diagram - roles"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "diagram-filament-mixup",
    "diagram-filament-vs-role",
    "diagram-filament-vs-role"
   ],
   "followUps": {}
  },
  {
   "q": "Whose roles does the box at the arrow summarize?",
   "target": "ifr",
   "options": [
    "IF roles",
    "MT roles",
    "Actin roles",
    "Microtubules"
   ],
   "answer": 0,
   "why": "The arrow points to: IF roles. Mechanical strength and shape; nuclear lamina (lamins); cytokeratin, desmin, vimentin, neurofilaments, GFAP identify tumour origin.",
   "notes": [
    "",
    "Microtubule roles are the spindle, cilia, flagella and kinesin or dynein transport.",
    "Actin roles are cortex, microvilli, migration and the contractile ring.",
    "Microtubules, 20-30 nm, are tubes of alpha- and beta-tubulin with GTP on the γ-TuRC."
   ],
   "tags": [
    "cytoskeleton diagram - roles"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "diagram-filament-mixup",
    "diagram-filament-mixup",
    "diagram-filament-vs-role"
   ],
   "followUps": {}
  },
  {
   "q": "What does the box at the arrow list?",
   "target": "mtr",
   "options": [
    "Actin roles",
    "Actin microfilaments",
    "MT roles",
    "Microtubules"
   ],
   "answer": 2,
   "why": "The arrow points to: MT roles. Mitotic spindle, cilia and flagella, centrioles, axons, organelle transport by kinesin and dynein.",
   "notes": [
    "Actin roles are cortex, microvilli, migration and the contractile ring.",
    "Actin microfilaments, 5-8 nm, are built from G-actin carrying ATP and nucleated by ARP2/3.",
    "",
    "Microtubules, 20-30 nm, are tubes of alpha- and beta-tubulin with GTP on the γ-TuRC."
   ],
   "tags": [
    "cytoskeleton diagram - roles"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "diagram-filament-mixup",
    "diagram-filament-vs-role",
    null,
    "diagram-filament-vs-role"
   ],
   "followUps": {}
  },
  {
   "q": "A woman with breast cancer receives paclitaxel. A student says a drug that keeps microtubules from coming apart should help cells divide, not stop them. What is the correct reply?",
   "options": [
    "Division needs a spindle that can also disassemble, so freezing it blocks mitosis",
    "Paclitaxel stops DNA replication, so the spindle has nothing to separate",
    "Division needs actin filaments only, and paclitaxel poisons these filaments directly",
    "Paclitaxel binds free tubulin, so no spindle can ever be built"
   ],
   "answer": 0,
   "why": "The mitotic spindle works through both assembly and disassembly of microtubules. Paclitaxel prevents depolymerisation, so the spindle cannot remodel and division is blocked. Colchicine and vinca alkaloids reach the same end from the opposite side.",
   "notes": [
    "",
    "The drug targets the spindle, not DNA synthesis.",
    "Paclitaxel acts on microtubules, and chromosome movement depends on the spindle.",
    "That is the action of colchicine; paclitaxel does the opposite."
   ],
   "miss": [
    null,
    "acts-on-dna",
    "wrong-filament",
    "taxol-as-colchicine"
   ],
   "tags": [
    "clinical-case",
    "Taxol - why stabilising stops mitosis"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "3": [
     {
      "q": "How does colchicine act on microtubules?",
      "options": [
       "It breaks down the intermediate filaments of the cell",
       "It binds free tubulin and blocks polymerisation",
       "It prevents their depolymerisation",
       "It cuts actin filaments"
      ],
      "answer": 1,
      "why": "Without new tubulin dimers the spindle cannot form.",
      "notes": [
       "Intermediate filaments are not its target.",
       "",
       "That is paclitaxel.",
       "Severin cuts actin; colchicine targets tubulin."
      ],
      "tags": [
       "Colchicine"
      ],
      "level": "recall"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/cellbio1-cytoskeleton/37.webp",
     "lec": "The cytosol and the cytoskeleton",
     "n": 37
    }
   ]
  },
  {
   "q": "A man consults for infertility with immotile sperm. A defect of microtubules in cilia and flagella is found. Which statements are correct?",
   "options": [
    "His intestinal microvilli should keep their shape",
    "His intestinal microvilli should collapse for lack of microtubules",
    "His skeletal muscles should be unable to contract",
    "Colchicine would be expected to restore his sperm movement",
    "Poor clearance of mucus from his airways is expected"
   ],
   "answers": [
    0,
    4
   ],
   "multi": true,
   "why": "Cilia and flagella are built on microtubules, so the defect that stops his sperm also impairs the airway cilia that clear mucus. Microvilli rest on actin and muscle contraction on actin and myosin II, so neither is expected to fail from this cause.",
   "notes": [
    "",
    "Microvilli are supported by actin microfilaments.",
    "Contraction depends on actin and myosin II.",
    "Colchicine binds free tubulin and blocks polymerisation, so it cannot repair a microtubule structure.",
    ""
   ],
   "miss": [
    null,
    "microvilli-are-microtubules",
    "muscle-uses-microtubules",
    "colchicine-action",
    null
   ],
   "tags": [
    "clinical-case",
    "Defective ciliary microtubules"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "1": [
     {
      "q": "Which filament supports microvilli?",
      "options": [
       "Actin microfilaments",
       "Lamins",
       "Microtubules",
       "Intermediate filaments"
      ],
      "answer": 0,
      "why": "Microvilli of intestine and kidney are actin-based.",
      "notes": [
       "",
       "Lamins line the nuclear envelope.",
       "They support cilia and flagella.",
       "They give resistance to tension."
      ],
      "tags": [
       "Microvilli"
      ],
      "level": "recall"
     }
    ]
   }
  },
  {
   "q": "A scan shows a single brain mass. The biopsy cells are strongly positive for cytokeratin and negative for GFAP and neurofilaments. What is the best conclusion?",
   "options": [
    "A sarcoma from connective tissue, which cytokeratin identifies",
    "A neuroblastoma, since neurons make up the tissue around it",
    "A spread from an epithelial cancer elsewhere, so a primary must be sought",
    "A primary glial tumour, since a single mass lying within the brain starts there"
   ],
   "answer": 2,
   "why": "Tumour cells keep the intermediate filament of the tissue they come from. Cytokeratin marks epithelia, and brain neurons and glia carry neurofilaments and GFAP instead. An epithelial tumour in the brain must therefore have come from another organ.",
   "notes": [
    "Sarcomas are identified by vimentin; cytokeratin marks epithelium.",
    "A neuron-derived tumour would be positive for neurofilaments.",
    "",
    "Glial tumours would carry GFAP; the filament shows the cell of origin better than the site."
   ],
   "miss": [
    "cytokeratin-sarcoma",
    "neighbour-tissue",
    null,
    "site-equals-origin"
   ],
   "tags": [
    "clinical-case",
    "Intermediate filament typing - brain mass"
   ],
   "level": "application",
   "sec": "s3",
   "followUps": {
    "3": [
     {
      "q": "Which intermediate filament identifies a glioma?",
      "options": [
       "Cytokeratin",
       "GFAP",
       "Vimentin",
       "Desmin"
      ],
      "answer": 1,
      "why": "GFAP is the filament of glial cells.",
      "notes": [
       "Cytokeratin marks epithelium.",
       "",
       "Vimentin marks connective tissue.",
       "Desmin marks muscle."
      ],
      "tags": [
       "GFAP"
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
   "html": "<strong>Three filaments, three diameters</strong>: <strong>actin microfilaments 5–8 nm</strong>, <strong>intermediate filaments 8–10 nm</strong>, <strong>microtubules 20–30 nm</strong>. Together they give shape and drive <strong>motility, chromosome movement and organelle transport</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Actin</strong>: <strong>G-actin</strong> monomers with an ATP groove assemble into <strong>F-actin</strong>, two twisted chains, nucleated by <strong>ARP2/3</strong>. Its jobs: the <strong>cell cortex</strong>, microvilli, vesicle traffic, the <strong>contractile ring of cytokinesis</strong>, <strong>diapedesis</strong> and migration."
  },
  {
   "t": "note",
   "html": "<strong>Microtubules</strong>: <strong>α- and β-tubulin dimers</strong> with GTP form protofilaments, and <strong>13 protofilaments</strong> assemble on the <strong>γ-TuRC</strong> into a tube, stabilised by <strong>MAP2</strong>. Losing GTP-tubulin or MAP2 causes a “<strong>catastrophe</strong>” — sudden collapse."
  },
  {
   "t": "clinic",
   "html": "<strong>The antimitotic drugs split into two kinds</strong>: <strong>colchicine</strong> and the <strong>vinca alkaloids (vinblastine, vincristine)</strong> <strong>block polymerisation</strong>; <strong>taxol (paclitaxel)</strong> does the opposite — it <strong>prevents depolymerisation</strong> of the spindle. Either way the division is blocked."
  },
  {
   "t": "clinic",
   "html": "<strong>Defective ciliary or flagellar microtubules</strong> give <strong>impaired airway clearance and male infertility</strong> — the same machinery in two places."
  },
  {
   "t": "clinic",
   "html": "<strong>Intermediate filaments identify a tumour's origin</strong> in immunohistochemistry: <strong>cytokeratins</strong> → epithelia → <strong>carcinomas</strong> · <strong>vimentin</strong> → connective tissue → <strong>sarcomas</strong> · <strong>desmin</strong> → muscle · <strong>neurofilaments</strong> → neuroblastoma · <strong>GFAP</strong> → <strong>gliomas</strong>. The <strong>lamins A, B, C</strong> form the nuclear lamina."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Composition of the cytosol?",
   "back": "~70% water, small molecules (ions, gases, glucose, amino acids), macromolecules (proteins, lipids, carbohydrates, RNA), inclusions (proteasomes, lipid droplets, glycogen)."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Three cytoskeleton filaments?",
   "back": "Actin microfilaments 5-8 nm, intermediate filaments 8-10 nm, microtubules 20-30 nm."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Actin assembly and roles?",
   "back": "G-actin (ATP) → F-actin via ARP2/3; cortex, microvilli, vesicle traffic, contractile ring, diapedesis, migration."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Actin-associated proteins?",
   "back": "ARP2/3, CapZ, tropomyosin, troponin, myosin II (contraction), myosin I (cortex-membrane), severin, fimbrin/filamin/actinin."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Microtubule assembly?",
   "back": "α/β-tubulin dimers (GTP) → protofilaments → 13 on γ-TuRC → microtubule; MAP2 stabilises; catastrophe when unbalanced."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Microtubule roles and motors?",
   "back": "Spindle, cilia, flagella, centrioles, axons, transport by kinesin and dynein."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Drugs acting on microtubules?",
   "back": "Colchicine, vinblastine, vincristine: block polymerisation. Taxol: blocks depolymerisation."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Intermediate filament families and tumours?",
   "back": "Cytokeratin (carcinoma), desmin (muscle), vimentin (sarcoma), neurofilaments (neuroblastoma), GFAP (glioma); lamins form the nuclear lamina."
  },
  {
   "id": "img-af",
   "type": "image",
   "target": "af",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Actin microfilaments. G-actin monomers carrying ATP polymerise into two twisted F-actin chains, nucleated by ARP2/3."
  },
  {
   "id": "img-if",
   "type": "image",
   "target": "if",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Intermediate filaments. Two-headed monomers form dimers, then tetramers, then rope-like filaments; they do not cycle."
  },
  {
   "id": "img-mt",
   "type": "image",
   "target": "mt",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Microtubules. α/β-tubulin dimers (GTP) form protofilaments; 13 protofilaments on γ-TuRC make a tube; stabilised by MAP2."
  },
  {
   "id": "img-afr",
   "type": "image",
   "target": "afr",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Actin roles. Cell cortex, microvilli, vesicle traffic, cytokinesis contractile ring, diapedesis, migration; myosin II contraction."
  },
  {
   "id": "img-ifr",
   "type": "image",
   "target": "ifr",
   "front": "What is at the arrow, and why does it matter?",
   "back": "IF roles. Mechanical strength and shape; nuclear lamina (lamins); cytokeratin, desmin, vimentin, neurofilaments, GFAP identify tumour origin."
  },
  {
   "id": "img-mtr",
   "type": "image",
   "target": "mtr",
   "front": "What is at the arrow, and why does it matter?",
   "back": "MT roles. Mitotic spindle, cilia and flagella, centrioles, axons, organelle transport by kinesin and dynein."
  }
 ],
 "deeper": [
  {
   "title": "Why two opposite drugs both stop cancer cells",
   "html": "<p>The mitotic spindle works only if microtubules keep growing and shrinking to pull chromosomes apart. Colchicine and vinca alkaloids stop them growing; taxol freezes them so they cannot shrink. Either way the spindle cannot do its job, the cell is stuck in mitosis, and fast-dividing cancer cells are hit hardest.</p><p class='src'>Source: the lecture's pharmacological effects on microtubules.</p>"
  },
  {
   "title": "Why intermediate filaments help pathologists",
   "html": "<p>Each tissue makes its own type of intermediate filament, and tumour cells usually keep that type even when they look nothing like the original tissue. Staining a tumour for cytokeratin, vimentin or GFAP therefore reveals whether it arose from epithelium, connective tissue or glia, which guides treatment.</p><p class='src'>Source: the lecture's intermediate filament families slide.</p>"
  }
 ],
 "resources": [
  {
   "title": "The cytoskeleton (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/structure-of-a-cell/tour-of-organelles/a/the-cytoskeleton",
   "kind": "Article",
   "why": "Actin, intermediate filaments and microtubules.",
   "note": ""
  },
  {
   "title": "Intermediate filaments (NCBI Bookshelf, Molecular Biology of the Cell)",
   "url": "https://www.ncbi.nlm.nih.gov/books/NBK26862/",
   "kind": "Book",
   "why": "Structure and tissue specificity of intermediate filaments.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "The cytoskeleton (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/structure-of-a-cell/tour-of-organelles/a/the-cytoskeleton"
  },
  {
   "name": "Intermediate filaments (NCBI Bookshelf, Molecular Biology of the Cell)",
   "url": "https://www.ncbi.nlm.nih.gov/books/NBK26862/"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 1,
  "target": 34,
  "styleNote": "Cell biology exam, January 2023: short stems ending in a colon ('Microtubules :', 'Actin associated proteins are :'), five options, choose all with two to four right; wrong options hand a property of one filament to another (muscle contraction or G-actin to microtubules, kinesin or clathrin to actin, the sarcomere or nuclear envelope as microtubule sites). Asked here: microtubule size, roles and locations, and actin-associated proteins."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["cellbio1-cycle-nucleus"] = {
 "id": "cellbio1-cycle-nucleus",
 "subject": "cellbio1",
 "group": "Cell biology",
 "title": "The cell cycle and the nucleus",
 "sourceFile": "Chap4 Cell cycle and Nucleus (2024) (Cell Biology, Pr. Aboussaouira)",
 "sourceUrl": "https://drive.google.com/file/d/1HXHnfGQYNCvqKKT8mxTf-FpnEJvPVfHf/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Cell cycle phases and the nucleus",
   "html": "<p>The <strong>cell cycle</strong> alternates interphase (<strong>G1, S, G2</strong>) and <strong>mitosis</strong> (prophase, prometaphase, metaphase, anaphase, telophase) with <strong>cytokinesis</strong>. Some cells stop dividing and stay in <strong>G0</strong> (neurons, lens cells). The <strong>nucleus</strong> directs division (mitosis in somatic cells, meiosis in germ cells) and <strong>gene expression</strong>.</p>"
  },
  {
   "id": "s1",
   "title": "Checkpoints and regulators",
   "html": "<p>Three major <strong>checkpoints</strong>: (1) <strong>G1/S</strong> (start, restriction point, point of no return): is the environment favourable and the cell large enough (nucleo-cytoplasmic ratio)? (2) <strong>G2/M</strong>: has all DNA been replicated, in the right quantity and quality? (3) <strong>metaphase</strong>: are all chromosomes aligned on the equatorial plate and attached to the spindle? If anything is wrong, the cycle stops and <strong>apoptosis</strong> begins; if it cannot stop, <strong>cancer</strong> may result. <strong>p53</strong> and <strong>pRb</strong> control checkpoints 1 and 2: they are <strong>tumour suppressors</strong> (anti-oncogenes). Factors <strong>E2F</strong>, <strong>SPF</strong> (start-promoting) and <strong>MPF</strong> (mitosis-promoting) are driven by <strong>cyclin/CDK kinases</strong>, whose levels oscillate through the cycle; activators <strong>CDC25 (A, B, C)</strong>, Polo kinase, CAK; inhibitors <strong>p16, p21, p27, Wee1</strong>.</p>"
  },
  {
   "id": "s2",
   "title": "The interphase nucleus",
   "html": "<p><strong>Nuclear envelope</strong>: two membranes separated by a ~<strong>30 nm perinuclear space</strong>; the outer membrane bears ribosomes and is continuous with the <strong>rough ER</strong>; the inner membrane is lined by the <strong>nuclear lamina</strong> (lamins A, B, C, intermediate filaments) attached by lamina-associated proteins. <strong>Progeria</strong> is due to <strong>lamin A</strong> mutation: chromosomes attach poorly to the lamina, deforming the nucleus. <strong>Chromatin</strong>: one DNA molecule wrapped on <strong>nucleosomes</strong> (histone octamer of 2 × H2A, H2B, H3, H4) like a pearl necklace; <strong>euchromatin</strong> (decondensed, transcribed) vs <strong>heterochromatin</strong> (condensed, silent). <strong>Nucleolus</strong>: ribosome factory built on ~10 rDNA loops from chromosomes <strong>13, 14, 15, 21, 22</strong>; central <strong>fibrillar</strong> region (rDNA, rRNA) and peripheral <strong>granular</strong> region (pre-ribosomes). Also granules for mRNA maturation and splicing, <strong>Cajal bodies</strong> (telomerase repairing <strong>TTAGGG telomeres</strong>), and the <strong>Barr body</strong>: the condensed inactive X in females (XX: 1 Barr body; XXX: 2).</p>"
  },
  {
   "id": "s3",
   "title": "Nuclear pores and transport",
   "html": "<p><strong>2,000-4,000 pores</strong> per nucleus (fewer in S phase, more in G1/G2). The <strong>nuclear pore complex</strong>: two rings, 8 cytoplasmic filaments and a nuclear <strong>basket</strong>, made of <strong>nucleoporins (Nup)</strong>; passage for molecules up to ~<strong>40 nm</strong>. <strong>Import</strong> needs a <strong>nuclear localisation signal (NLS)</strong>: <strong>importin α</strong> binds the NLS, <strong>importin β</strong> binds importin α, the complex docks on Nup358, crosses via elastic <strong>FxFG</strong> repeats, reaches Nup153, and <strong>RanGTP</strong> dissociates it inside (e.g. import of pRb); importins are recycled. <strong>Export</strong> needs a <strong>nuclear export signal (NES)</strong> and <strong>exportin-1 (CRM1)</strong> bound to RanGTP; in the cytoplasm <strong>RanGAP</strong> hydrolyses GTP, releasing the cargo (e.g. STAT1). RNAs are exported through the pores.</p>"
  }
 ],
 "exam": [
  "Cycle: G1, S, G2, M (+ cytokinesis); G0 for non-dividing cells (neurons, lens).",
  "Checkpoints: G1/S (restriction point), G2/M (DNA complete), metaphase (spindle).",
  "Failure → apoptosis; if the cycle cannot stop → cancer.",
  "p53 and pRb: tumour suppressors at checkpoints 1-2.",
  "Cyclin/CDK drive E2F, SPF, MPF; activators CDC25, CAK; inhibitors p16, p21, p27, Wee1.",
  "Envelope: two membranes, 30 nm space, outer continuous with RER, inner with lamina.",
  "Progeria: lamin A mutation.",
  "Nucleolus: rDNA loops on chromosomes 13, 14, 15, 21, 22.",
  "Barr body = inactive X (XX: 1; XXX: 2).",
  "Pores: 2,000-4,000; import via NLS + importin α/β + RanGTP; export via NES + exportin-1."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Cell cycle and its checkpoints",
   "caption": "Interphase, mitosis and the three controls. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"200\" y1=\"70\" x2=\"215\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"375\" y1=\"70\" x2=\"390\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"550\" y1=\"70\" x2=\"565\" y2=\"70\"/>",
   "parts": {
    "g1": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"40\" y=\"40\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "G1: growth",
      "(G0 exit)"
     ],
     "lx": 120,
     "ly": 68
    },
    "s": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"215\" y=\"40\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "S: DNA",
      "replication"
     ],
     "lx": 295,
     "ly": 68
    },
    "g2": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"390\" y=\"40\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "G2: prepare",
      "mitosis"
     ],
     "lx": 470,
     "ly": 68
    },
    "m": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"565\" y=\"40\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "M: mitosis +",
      "cytokinesis"
     ],
     "lx": 645,
     "ly": 68
    },
    "c1": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"40\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Checkpoint 1: G1/S",
      "(restriction point)"
     ],
     "lx": 140,
     "ly": 198
    },
    "c2": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"280\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Checkpoint 2: G2/M",
      "(DNA complete, intact)"
     ],
     "lx": 380,
     "ly": 198
    },
    "c3": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d9ecec\" x=\"520\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Checkpoint 3: metaphase",
      "(spindle attachment)"
     ],
     "lx": 620,
     "ly": 198
    }
   },
   "arrows": {
    "g1": [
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
    "s": [
     {
      "t": [
       215,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "g2": [
     {
      "t": [
       390,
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
       565,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "c1": [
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
    "c2": [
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
    "c3": [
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
   "root": "Cell cycle and nucleus",
   "branches": [
    [
     "Cycle",
     [
      "G1, S, G2, M",
      "G0 (neurons)",
      "Cytokinesis"
     ]
    ],
    [
     "Checkpoints",
     [
      "G1/S restriction point",
      "G2/M",
      "Metaphase",
      "p53, pRb"
     ]
    ],
    [
     "Regulators",
     [
      "Cyclin/CDK",
      "CDC25, CAK",
      "p16, p21, p27, Wee1"
     ]
    ],
    [
     "Nucleus",
     [
      "Envelope + lamina (progeria)",
      "Chromatin: eu/hetero",
      "Nucleolus (13-15, 21, 22)",
      "Barr body, Cajal body"
     ]
    ],
    [
     "Pores",
     [
      "NLS + importins",
      "NES + exportin-1",
      "RanGTP"
     ]
    ]
   ]
  }
 },
 "mcqs": [
  {
   "q": "DNA is replicated during which phase of interphase?",
   "options": [
    "S phase",
    "G1 phase",
    "G2 phase",
    "G0 phase"
   ],
   "answer": 0,
   "why": "Interphase has three phases: G1, a gap or growth phase; S, DNA synthesis; and G2, a second gap or growth phase. Mitosis follows.",
   "notes": [
    "",
    "G1 is a gap or growth phase before DNA synthesis.",
    "G2 is a gap or growth phase after DNA synthesis, before mitosis.",
    "G0 is where cells that no longer divide, such as neurons, rest outside the cycle."
   ],
   "tags": [
    "cell cycle - S phase"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    null,
    "s-phase",
    "s-phase",
    "g0-replication"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/03.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 3
    }
   ],
   "followUps": {}
  },
  {
   "q": "A mature neuron that no longer divides sits in which phase?",
   "options": [
    "S",
    "G0",
    "G1",
    "G2"
   ],
   "answer": 1,
   "why": "Some cells are not divided, such as neurons and cells of the eye lens: they leave the cycle and stay in G0.",
   "notes": [
    "S phase is DNA synthesis in a dividing cell.",
    "",
    "G1 is the growth phase of a cycling cell; cells that stop dividing leave it for G0.",
    "G2 follows DNA synthesis in a cell preparing to divide."
   ],
   "tags": [
    "cell cycle - G0"
   ],
   "level": "application",
   "sec": "s0",
   "miss": [
    "g0-vs-g1",
    null,
    "g0-vs-g1",
    "g0-vs-g1"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/03.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 3
    }
   ],
   "followUps": {}
  },
  {
   "q": "The first checkpoint, at the G1/S transition, controls whether:",
   "options": [
    "Chromosomes are aligned on the equatorial plane",
    "The cell is large enough for its nucleus",
    "The environment is favourable to mitosis",
    "Chromosomes are attached to the spindle",
    "All the DNA has been replicated"
   ],
   "answers": [
    1,
    2
   ],
   "multi": true,
   "why": "Checkpoint 1, at G1/S, also called the start point, restriction point or point of no return, checks that the environment is favourable and the cell size is sufficient, judged by the nucleo-cytoplasmic ratio. Once passed, the cycle runs with no return.",
   "notes": [
    "Alignment on the equatorial plane is checked at checkpoint 3, during metaphase.",
    "",
    "",
    "Spindle attachment is checked at checkpoint 3, during metaphase.",
    "Complete replication of DNA is checked at checkpoint 2, between G2 and M."
   ],
   "tags": [
    "checkpoints - G1/S"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "checkpoint-swap",
    null,
    null,
    "checkpoint-swap",
    "checkpoint-swap"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/05.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 5
    }
   ],
   "followUps": {}
  },
  {
   "q": "The G2/M checkpoint verifies that:",
   "options": [
    "The cell is large enough to divide",
    "The environment favours division",
    "Every chromosome is on the spindle",
    "DNA replication is complete and correct"
   ],
   "answer": 3,
   "why": "Checkpoint 2, between G2 and M, checks that all the DNA has been replicated and verifies the quantity and quality of the DNA obtained.",
   "notes": [
    "Cell size, through the nucleo-cytoplasmic ratio, is checked at G1/S.",
    "A favourable environment is checked at G1/S.",
    "Spindle attachment is checked during metaphase.",
    ""
   ],
   "tags": [
    "checkpoints - G2/M"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "checkpoint-swap",
    "checkpoint-swap",
    "checkpoint-swap",
    null
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/05.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 5
    }
   ],
   "followUps": {}
  },
  {
   "q": "One chromosome of a dividing cell is not attached to the spindle. Where is the cycle stopped?",
   "options": [
    "At the S/G2 transition",
    "At the G1/S checkpoint",
    "At the metaphase checkpoint",
    "At the G2/M checkpoint"
   ],
   "answer": 2,
   "why": "Checkpoint 3, during metaphase, checks that all chromosomes are aligned on the equatorial plane and well attached to the spindle.",
   "notes": [
    "The lecture places no checkpoint at the S/G2 transition; the three are G1/S, G2/M and metaphase.",
    "The G1/S checkpoint checks the environment and cell size.",
    "",
    "The G2/M checkpoint checks DNA replication, before the spindle forms."
   ],
   "tags": [
    "checkpoints - metaphase"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "checkpoint-s-g2",
    "checkpoint-swap",
    null,
    "checkpoint-swap"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/05.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 5
    }
   ],
   "followUps": {}
  },
  {
   "q": "A checkpoint detects an abnormality and the cycle stops. What normally follows?",
   "options": [
    "Apoptosis starts",
    "Cancer develops",
    "The cell enters S phase",
    "Mitosis speeds up"
   ],
   "answer": 0,
   "why": "If a checkpoint finds any abnormality, the cell cycle stops and apoptosis starts; cancer is the outcome when the cycle cannot stop.",
   "notes": [
    "",
    "Cancer follows when the cycle cannot stop despite the abnormality, not when it stops.",
    "A stopped cycle does not move on to DNA synthesis.",
    "The cycle stops; it does not run faster."
   ],
   "tags": [
    "checkpoints - outcome"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    "apoptosis-vs-cancer",
    "checkpoint-outcome",
    "checkpoint-outcome"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/05.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 5
    }
   ],
   "followUps": {}
  },
  {
   "q": "p53 and pRb are best described as:",
   "options": [
    "Cyclins",
    "Tumour suppressors",
    "Cyclin-dependent kinases",
    "Oncogenes"
   ],
   "answer": 1,
   "why": "p53 and pRb control checkpoints 1 and 2; they are anti-oncogenic molecules, or tumour suppressors.",
   "notes": [
    "Cyclins pair with CDKs to drive the cycle; p53 and pRb are control proteins.",
    "",
    "Cyclin-dependent kinases are the CDKs that cyclins activate to drive the cycle; p53 and pRb are control proteins.",
    "They are anti-oncogenic: they stop the cycle rather than drive it."
   ],
   "tags": [
    "checkpoints - p53 and pRb"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "p53-cyclin",
    null,
    "p53-cdk",
    "p53-oncogene"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/06.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 6
    }
   ],
   "followUps": {}
  },
  {
   "q": "pRb and p53 proteins check the cell cycle points :",
   "options": [
    "between S and G2 phases",
    "between G1 and S phases",
    "during prophasis",
    "between G2 and M phases",
    "during telophasis"
   ],
   "answers": [
    1,
    3
   ],
   "multi": true,
   "why": "p53 and pRb control checkpoints 1 and 2, which sit at G1/S and at G2/M. The third checkpoint is during metaphase.",
   "notes": [
    "The lecture places no checkpoint between S and G2.",
    "",
    "No checkpoint sits in prophase; the mitotic checkpoint is in metaphase.",
    "",
    "No checkpoint sits in telophase; the mitotic checkpoint is in metaphase."
   ],
   "tags": [
    "checkpoints - p53 and pRb"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "checkpoint-s-g2",
    null,
    "checkpoint-prophase",
    null,
    "checkpoint-telophase"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/05.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 5
    },
    {
     "src": "files/slides/cellbio1-cycle-nucleus/06.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 6
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-cellbio-jan23",
    "label": "Cell biology exam 2023"
   },
   "followUps": {},
   "clip": {
    "url": "https://www.youtube.com/watch?v=HmrobDrD8xI",
    "start": 0,
    "end": 151,
    "caption": "How DNA damage activates p53 and stops the cell cycle at the checkpoint."
   }
  },
  {
   "q": "Which proteins inhibit cyclin/CDK complexes?",
   "options": [
    "CAK",
    "p27",
    "p21",
    "Wee1",
    "CDC25"
   ],
   "answers": [
    1,
    2,
    3
   ],
   "multi": true,
   "why": "Cyclin/CDK inhibitors are p16, p21, p27 and Wee1; activators are CDC25 A, B and C, Polo kinase and CAK.",
   "notes": [
    "CAK activates cyclin/CDK complexes.",
    "",
    "",
    "",
    "CDC25, in forms A, B and C, activates cyclin/CDK complexes."
   ],
   "tags": [
    "cyclin/CDK - inhibitors"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "cdk-activator-inhibitor",
    null,
    null,
    null,
    "cdk-activator-inhibitor"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/10.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 10
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which protein activates cyclin/CDK complexes?",
   "options": [
    "p16",
    "Wee1",
    "p27",
    "CAK"
   ],
   "answer": 3,
   "why": "CDC25, in forms A, B and C, Polo kinase and CAK activate cyclin/CDK complexes; p16, p21, p27 and Wee1 inhibit them.",
   "notes": [
    "p16 inhibits cyclin D with CDK4 and CDK6 in G1.",
    "Wee1 inhibits cyclin B with CDK1 before mitosis.",
    "p27 is one of the cyclin/CDK inhibitors.",
    ""
   ],
   "tags": [
    "cyclin/CDK - activators"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "cdk-activator-inhibitor",
    "cdk-activator-inhibitor",
    "cdk-activator-inhibitor",
    null
   ],
   "followUps": {}
  },
  {
   "q": "In G1, which inhibitor blocks cyclin D bound to CDK4 or CDK6?",
   "options": [
    "p16",
    "CAK",
    "Wee1",
    "CDC25"
   ],
   "answer": 0,
   "why": "The cyclin/CDK figure shows p16 blocking cyclin D/CDK4 and cyclin D/CDK6 in G1, p21 blocking cyclin E/CDK2, cyclin A/CDK2 and cyclin B/CDK1, and Wee1 blocking cyclin B/CDK1 before mitosis.",
   "notes": [
    "",
    "CAK is an activator of cyclin/CDK complexes, not an inhibitor.",
    "Wee1 blocks cyclin B/CDK1 at the G2/M transition.",
    "CDC25 is an activator of cyclin/CDK complexes, not an inhibitor."
   ],
   "tags": [
    "cyclin/CDK - p16"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    "cdk-activator-inhibitor",
    "cdk-inhibitor-target",
    "cdk-activator-inhibitor"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/10.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 10
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which cyclin/CDK pair acts at the G2/M transition and is held back by Wee1?",
   "options": [
    "Cyclin A with CDK2",
    "Cyclin E with CDK2",
    "Cyclin B with CDK1",
    "Cyclin D with CDK4"
   ],
   "answer": 2,
   "why": "Around the cycle: cyclin D with CDK4 or CDK6 in G1, cyclin E with CDK2 at G1/S, cyclin A with CDK2 in S, cyclin A with CDK1 in G2, and cyclin B with CDK1 at G2/M, the target of Wee1. The pairings are read from the lecture cyclin/CDK figure.",
   "notes": [
    "Cyclin A with CDK2 acts in S phase.",
    "Cyclin E with CDK2 acts at the G1/S transition.",
    "",
    "Cyclin D with CDK4 acts in G1 and is blocked by p16."
   ],
   "tags": [
    "cyclin/CDK - G2/M"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "cyclin-phase",
    "cyclin-phase",
    null,
    "cyclin-phase"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/10.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 10
    }
   ],
   "followUps": {}
  },
  {
   "q": "The cyclins/CDK of the cell cycle D phase are :",
   "options": [
    "cyclinB /CDK1",
    "cyclin A/CDK2",
    "cyclinH/CDK3",
    "cyclinD/CDK4",
    "cyclinD /CDK6"
   ],
   "answers": [
    3,
    4
   ],
   "multi": true,
   "why": "Cyclin D pairs with CDK4 and with CDK6 in G1. Cyclin A pairs with CDK2 in S phase, cyclin B with CDK1 at G2/M.",
   "notes": [
    "Cyclin B with CDK1 acts at the G2/M transition.",
    "Cyclin A with CDK2 acts in S phase.",
    "Cyclin H and CDK3 are not among the cyclin/CDK pairs of the lecture; cyclin D uses CDK4 and CDK6.",
    "",
    ""
   ],
   "tags": [
    "cyclin/CDK - cyclin D"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "cyclin-phase",
    "cyclin-phase",
    "cyclin-h",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/10.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 10
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-cellbio-jan23",
    "label": "Cell biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "The internal pathway of apoptosis involves :",
   "options": [
    "caspase 8",
    "Apaf1 factor",
    "death receptor",
    "several caspases",
    "cytochrome C"
   ],
   "answers": [
    1,
    3,
    4
   ],
   "multi": true,
   "why": "In the internal (mitochondrial) pathway, the mitochondria release cytochrome c, which joins Apaf-1 and procaspase 9 to form the apoptosome. This activates a cascade of caspases (9, then 3, 6, 7). Death receptors and caspase 8 belong to the external pathway. This is covered on the apoptosis slides of the plasma membrane lecture.",
   "notes": [
    "Caspase 8 is the initiator caspase of the external, death-receptor pathway.",
    "",
    "Death receptors start the external pathway at the cell surface.",
    "",
    ""
   ],
   "tags": [
    "apoptosis - internal pathway"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "apoptosis-pathways",
    null,
    "apoptosis-pathways",
    null,
    null
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-cellbio-jan23",
    "label": "Cell biology exam 2023"
   },
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/48.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 48
    }
   ]
  },
  {
   "q": "The death factors and receptors inducing apoptosis are :",
   "options": [
    "TNFR, Tumor Necrosis Factor Receptor",
    "apoptosome",
    "xenobiotics",
    "procaspase",
    "free radicals"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "An earlier answer key for this paper kept only TNFR. The lecture lists the death factors that induce apoptosis as xenobiotics, UV, H2O2 and ROS (free radicals), plus TNF and FasL, and gives TNFR and FasR as the death receptors. So TNFR, xenobiotics and free radicals are all correct. The apoptosome and procaspases are intracellular parts of the pathway, not death factors or receptors.",
   "notes": [
    "",
    "The apoptosome is the internal-pathway complex of cytochrome c and Apaf-1, not a death factor or receptor.",
    "",
    "A procaspase is the inactive precursor of a caspase, activated inside the cell.",
    ""
   ],
   "tags": [
    "apoptosis - death receptors"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "apoptosome-receptor",
    null,
    "procaspase-receptor",
    null
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-cellbio-jan23",
    "label": "Cell biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "The roles of the nucleus include:",
   "options": [
    "Synthesis of most cellular ATP",
    "Meiosis in germinal cells",
    "Mitosis in somatic cells",
    "Assembly of microtubules for cilia",
    "Gene expression for protein synthesis"
   ],
   "answers": [
    1,
    2,
    4
   ],
   "multi": true,
   "why": "The nucleus has two roles: cell division, by mitosis in somatic cells and meiosis in germinal cells, and gene expression leading to protein synthesis.",
   "notes": [
    "Most ATP is made by mitochondria, not by the nucleus.",
    "",
    "",
    "Ciliary microtubules are built in the cytoplasm from a basal body, not by the nucleus.",
    ""
   ],
   "tags": [
    "nucleus - roles"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    "nucleus-atp",
    null,
    null,
    "nucleus-cilia",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/13.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 13
    }
   ]
  },
  {
   "q": "The nuclear envelope:",
   "options": [
    "Has two membranes about 30 nm apart",
    "Is lined inside by a lamina of lamins",
    "Carries ribosomes on its outer membrane",
    "Is lined inside by a network of tubulin",
    "Has an outer membrane continuous with the Golgi"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "The nuclear envelope has outer and inner membranes separated by a 30 nm perinuclear space. The outer membrane carries ribosomes and is continuous with the rough endoplasmic reticulum; the inner membrane is covered by the nuclear lamina, a network of lamins A, B and C, attached by lamina-associated proteins.",
   "notes": [
    "",
    "",
    "",
    "The nuclear lamina is made of lamins, intermediate filaments, not tubulin.",
    "The outer nuclear membrane is continuous with the rough endoplasmic reticulum, not the Golgi."
   ],
   "tags": [
    "nuclear envelope - structure"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    null,
    null,
    "lamina-tubulin",
    "envelope-golgi"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/14.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 14
    },
    {
     "src": "files/slides/cellbio1-cycle-nucleus/24.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 24
    }
   ],
   "followUps": {}
  },
  {
   "q": "An 8-year-old child looks prematurely aged. A mutated gene for a protein that anchors chromosomes to the nuclear envelope is found. Which protein is it?",
   "options": [
    "Histone H3",
    "Lamin A",
    "Lamin B",
    "Nup153"
   ],
   "answer": 1,
   "why": "Progeria is due to a mutation of the lamin A gene: chromosomes attach poorly to the lamina, the nucleus is compressed and protein synthesis suffers.",
   "notes": [
    "Histone H3 is a core histone of the nucleosome, not a lamina protein.",
    "",
    "Lamin B is also a lamina protein, but progeria is due to a mutation of the lamin A gene.",
    "Nup153 is a nucleoporin of the pore basket, not part of the lamina."
   ],
   "tags": [
    "nuclear envelope - progeria"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "progeria-gene",
    null,
    "progeria-gene",
    "progeria-gene"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/25.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 25
    }
   ],
   "followUps": {}
  },
  {
   "q": "Euchromatin is:",
   "options": [
    "The condensed inactive X chromosome",
    "Incompletely decondensed and not transcribed",
    "The DNA loops of the nucleolus",
    "Completely decondensed and transcribed"
   ],
   "answer": 3,
   "why": "Chromatin is the decondensed chromosome: euchromatin is completely decondensed, where genes are transcribed; heterochromatin is incompletely decondensed, with no gene transcription.",
   "notes": [
    "The condensed inactive X is the Barr body, a form of heterochromatin.",
    "Incompletely decondensed chromatin with no transcription is heterochromatin.",
    "The nucleolus is built on rDNA loops from five chromosome pairs.",
    ""
   ],
   "tags": [
    "chromatin - euchromatin"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "eu-barr",
    "eu-hetero-swap",
    "eu-nucleolus",
    null
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/14.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 14
    }
   ],
   "followUps": {}
  },
  {
   "q": "The histones of the nucleosome core include:",
   "options": [
    "H1",
    "H4",
    "H2A",
    "H3",
    "H2B"
   ],
   "answers": [
    1,
    2,
    3,
    4
   ],
   "multi": true,
   "why": "Chromatin is one DNA molecule wound on nucleosomes like a pearl necklace; each nucleosome is built of four pairs of histones, H2A, H2B, H3 and H4.",
   "notes": [
    "H1 is the linker histone outside the core; the nucleosome core has two each of H2A, H2B, H3 and H4.",
    "",
    "",
    "",
    ""
   ],
   "tags": [
    "chromatin - nucleosome"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "histone-h1-core",
    null,
    null,
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/18.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 18
    }
   ],
   "followUps": {}
  },
  {
   "q": "The rDNA loops that build the nucleolus come from chromosomes:",
   "options": [
    "13, 14, 15, 21, 22",
    "14, 15, 17, 18, 20",
    "1, 9, 16, 21, 22",
    "13, 18, 21, X, Y"
   ],
   "answer": 0,
   "why": "The nucleolus, the site of ribosome production, forms where about 10 rDNA loops from chromosomes 13, 14, 15, 21 and 22 fuse together.",
   "notes": [
    "",
    "Chromosomes 17, 18 and 20 carry no nucleolar rDNA loops; the five are 13, 14, 15, 21 and 22.",
    "Chromosomes 1, 9 and 16 carry no nucleolar rDNA loops; the five are 13, 14, 15, 21 and 22.",
    "Chromosomes 18, X and Y carry no nucleolar rDNA loops; the five are 13, 14, 15, 21 and 22."
   ],
   "tags": [
    "nucleolus - rDNA chromosomes"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "nucleolus-chromosomes",
    "nucleolus-chromosomes",
    "nucleolus-chromosomes"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/14.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 14
    }
   ],
   "followUps": {}
  },
  {
   "q": "The nucleolus is the site of :",
   "options": [
    "RNAr synthesis",
    "ribosoms production",
    "telomers repair",
    "DNAr transcription",
    "RNAm splicing"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "The nucleolus produces ribosomes: its central fibrillar region holds the rDNA loops, which are transcribed into rRNA, and its peripheral granular region holds pre-ribosomes and proteins. Splicing of mRNA happens in nuclear granules and telomere repair in Cajal bodies.",
   "notes": [
    "",
    "",
    "Damaged telomeres are fixed by telomerase in Cajal bodies.",
    "",
    "mRNA maturation and splicing are done by the nuclear granules of nucleases and ligases."
   ],
   "tags": [
    "nucleolus - function"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    null,
    "telomere-nucleolus",
    null,
    "splicing-nucleolus"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/14.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 14
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-cellbio-jan23",
    "label": "Cell biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "How many Barr bodies are seen in the nuclei of a 47,XXX woman?",
   "options": [
    "1",
    "2",
    "0",
    "3"
   ],
   "answer": 1,
   "why": "A Barr body is the condensed inactive X chromosome in women. All X chromosomes but one are inactivated: a nucleus with two X shows one Barr body, a nucleus with three X shows two, and a male nucleus shows none.",
   "notes": [
    "One Barr body is the pattern with two X chromosomes; with three X, two are inactive.",
    "",
    "No Barr body is the male pattern; with three X chromosomes two are inactive.",
    "One X stays active, so three X chromosomes give two Barr bodies, not three."
   ],
   "tags": [
    "nucleus - Barr body"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "barr-count",
    null,
    "barr-count",
    "barr-count"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/14.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 14
    }
   ],
   "followUps": {}
  },
  {
   "q": "Telomerase that fixes damaged telomeres is found in:",
   "options": [
    "Barr bodies",
    "Nuclear granules",
    "The nucleolus",
    "Cajal bodies"
   ],
   "answer": 3,
   "why": "Cajal bodies hold the telomerase that fixes damaged telomeres, the protective chromosome ends made of thousands of TTAGGG repeats.",
   "notes": [
    "Barr bodies are condensed inactive X chromosomes.",
    "Nuclear granules of nucleases and ligases mature and splice mRNA.",
    "The nucleolus produces ribosomes from rDNA.",
    ""
   ],
   "tags": [
    "nucleus - Cajal body"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "nuclear-body-roles",
    "nuclear-body-roles",
    "nuclear-body-roles",
    null
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/14.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 14
    }
   ],
   "followUps": {}
  },
  {
   "q": "Telomeres are built by repeating which motif thousands of times?",
   "options": [
    "TTGGAA",
    "GATTAC",
    "TTAGGG",
    "CCGTTA"
   ],
   "answer": 2,
   "why": "Telomeres, the protective ends of chromosomes, are the motif TTAGGG repeated thousands of times; telomerase in Cajal bodies repairs them.",
   "notes": [
    "TTGGAA is not a telomere repeat; the motif is TTAGGG.",
    "GATTAC is not a telomere repeat; the motif is TTAGGG.",
    "",
    "CCGTTA is not a telomere repeat; the motif is TTAGGG."
   ],
   "tags": [
    "chromosome - telomeres"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "telomere-motif",
    "telomere-motif",
    null,
    "telomere-motif"
   ],
   "followUps": {}
  },
  {
   "q": "A nucleus in S phase carries about how many nuclear pores?",
   "options": [
    "About 2000",
    "About 40 000",
    "About 200",
    "About 4000"
   ],
   "answer": 0,
   "why": "A nucleus has 2000 to 4000 pores: about 2000 during S phase and about 4000 during the gap phases G1 and G2.",
   "notes": [
    "",
    "Far too many: a nucleus has 2000 to 4000 pores.",
    "Far too few: a nucleus has 2000 to 4000 pores.",
    "About 4000 pores is the count in the gap phases, G1 and G2."
   ],
   "tags": [
    "nuclear pores - number"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "pore-count",
    "pore-count",
    "pore-count-phase"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/28.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 28
    }
   ]
  },
  {
   "q": "The nuclear pore complex:",
   "options": [
    "Is built of lamins A, B and C",
    "Lets molecules of up to about 400 nm pass",
    "Has eight filaments on its cytoplasmic side",
    "Has a nuclear basket of eight filaments",
    "Has two rings"
   ],
   "answers": [
    2,
    3,
    4
   ],
   "multi": true,
   "why": "The pore complex is built of nucleoproteins called Nup: two rings, eight cytoplasmic filaments and eight filaments in the nucleoplasm forming a basket. It lets molecules of up to about 40 nm pass.",
   "notes": [
    "The pore is made of nucleoproteins called Nup; lamins form the lamina under the inner membrane.",
    "Ten times too large: the pore passes molecules of up to about 40 nm.",
    "",
    "",
    ""
   ],
   "tags": [
    "nuclear pores - structure"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "pore-lamins",
    "pore-size",
    null,
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/29.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 29
    }
   ]
  },
  {
   "q": "During import of pRb into the nucleus:",
   "options": [
    "Exportin-1 recognizes the NLS",
    "RanGTP dissociates the complex inside",
    "Importin beta binds importin alpha",
    "Importin alpha recognizes the NLS",
    "RanGAP dissociates the complex inside"
   ],
   "answers": [
    1,
    2,
    3
   ],
   "multi": true,
   "why": "A protein entering the nucleus needs a nuclear localisation signal. Importin alpha recognizes the NLS and binds importin beta; the complex docks on Nup358, crosses the pore through the elastic FxFG proteins, reaches Nup153, and is dissociated in the nucleus by RanGTP. The importins are recycled to the cytoplasm.",
   "notes": [
    "Exportin-1 recognizes the nuclear export signal of outgoing molecules.",
    "",
    "",
    "",
    "RanGAP acts in the cytoplasm during export, hydrolysing GTP to release the cargo."
   ],
   "tags": [
    "nuclear pores - import"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "import-export-swap",
    null,
    null,
    null,
    "rangap-import"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/32.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 32
    }
   ],
   "followUps": {}
  },
  {
   "q": "An importin complex carrying a protein first docks on the cytoplasmic filaments of the pore through:",
   "options": [
    "Exportin-1",
    "Nup153",
    "Lamin B",
    "Nup358"
   ],
   "answer": 3,
   "why": "The importin complex binds the cytosolic filaments of the pore on the nucleoprotein Nup358, crosses through the FxFG proteins and then progresses into the nucleoplasm by Nup153.",
   "notes": [
    "Exportin-1 is the receptor for nuclear export.",
    "Nup153 is reached on the nuclear side, after crossing the pore.",
    "Lamin B belongs to the nuclear lamina, not to the pore.",
    ""
   ],
   "tags": [
    "nuclear pores - import steps"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "import-export-swap",
    "nup-order",
    "pore-lamins",
    null
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/32.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 32
    }
   ],
   "followUps": {}
  },
  {
   "q": "Nuclear export of a protein such as STAT1 uses:",
   "options": [
    "An NLS and importin alpha",
    "An NES and exportin-1",
    "An NLS and exportin-1",
    "An NES and importin beta"
   ],
   "answer": 1,
   "why": "Molecules leaving the nucleus need a nuclear export signal, NES, recognized by exportin-1, also called CRM1; export is the reverse of import.",
   "notes": [
    "An NLS with importin alpha brings proteins into the nucleus.",
    "",
    "Exportin-1 recognizes the NES; the NLS is the import signal.",
    "Importin beta serves import; the export receptor is exportin-1."
   ],
   "tags": [
    "nuclear pores - export"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "import-export-swap",
    null,
    "import-export-swap",
    "import-export-swap"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/35.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 35
    }
   ],
   "followUps": {}
  },
  {
   "q": "In the cytoplasm, an exportin-1 complex releases its cargo when:",
   "options": [
    "Importin alpha binds the NES",
    "RanGTP binds to importin beta",
    "RanGAP triggers GTP hydrolysis",
    "Nup153 binds the cargo"
   ],
   "answer": 2,
   "why": "Exportin-1 first binds RanGTP and the complex moves through the pore on Nup153. In the cytoplasm it binds the cytosolic filament Nup358 and RanGAP, the GTPase activating protein, which hydrolyses GTP; the complex dissociates and releases the molecule.",
   "notes": [
    "Importin alpha recognizes the NLS of incoming proteins, not the NES.",
    "RanGTP binding is the import step that frees cargo inside the nucleus.",
    "",
    "Nup153 lies on the nuclear side of the pore, where the export complex enters."
   ],
   "tags": [
    "nuclear pores - export release"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "import-export-swap",
    "rangap-import",
    null,
    "nup-order"
   ],
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/35.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 35
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which phase occupies the box at the arrow?",
   "target": "g1",
   "options": [
    "G2 phase",
    "G1 phase",
    "M phase",
    "S phase"
   ],
   "answer": 1,
   "why": "The arrow points to: G1 phase. Cell growth; non-dividing cells (neurons, lens cells) leave into G0.",
   "notes": [
    "G2 is the second gap or growth phase, between S phase and mitosis.",
    "",
    "M phase is mitosis, from prophase to cytokinesis.",
    "S phase is DNA synthesis, between G1 and G2."
   ],
   "tags": [
    "cell cycle diagram - phases"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    "cycle-diagram-order",
    null,
    "cycle-diagram-order",
    "cycle-diagram-order"
   ],
   "followUps": {}
  },
  {
   "q": "Name the phase in the box the arrow points to.",
   "target": "s",
   "options": [
    "M phase",
    "G1 phase",
    "S phase",
    "Restriction point"
   ],
   "answer": 2,
   "why": "The arrow points to: S phase. DNA replication; nuclear pores fewer (~2,000).",
   "notes": [
    "M phase is mitosis, from prophase to cytokinesis.",
    "G1 is the first gap or growth phase, before DNA synthesis; cells that stop dividing leave it for G0.",
    "",
    "The restriction point is checkpoint 1, at G1/S, checking the environment and cell size."
   ],
   "tags": [
    "cell cycle diagram - phases"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    "cycle-diagram-order",
    "cycle-diagram-order",
    null,
    "cycle-diagram-phase-vs-checkpoint"
   ],
   "followUps": {}
  },
  {
   "q": "The arrow marks which stage of the cycle?",
   "target": "g2",
   "options": [
    "S phase",
    "M phase",
    "G2 phase",
    "Metaphase checkpoint"
   ],
   "answer": 2,
   "why": "The arrow points to: G2 phase. Preparation for division.",
   "notes": [
    "S phase is DNA synthesis, between G1 and G2.",
    "M phase is mitosis, from prophase to cytokinesis.",
    "",
    "Checkpoint 3, in metaphase, checks chromosome alignment and spindle attachment."
   ],
   "tags": [
    "cell cycle diagram - phases"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    "cycle-diagram-order",
    "cycle-diagram-order",
    null,
    "cycle-diagram-phase-vs-checkpoint"
   ],
   "followUps": {}
  },
  {
   "q": "Which stage of the cell cycle is boxed at the arrow?",
   "target": "m",
   "options": [
    "M phase",
    "G2 phase",
    "G2/M checkpoint",
    "Restriction point"
   ],
   "answer": 0,
   "why": "The arrow points to: M phase. Prophase, prometaphase, metaphase, anaphase, telophase, then cytokinesis.",
   "notes": [
    "",
    "G2 is the second gap or growth phase, between S phase and mitosis.",
    "Checkpoint 2, at G2/M, checks that all DNA is replicated in quantity and quality.",
    "The restriction point is checkpoint 1, at G1/S, checking the environment and cell size."
   ],
   "tags": [
    "cell cycle diagram - phases"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    null,
    "cycle-diagram-order",
    "cycle-diagram-phase-vs-checkpoint",
    "cycle-diagram-phase-vs-checkpoint"
   ],
   "followUps": {}
  },
  {
   "q": "Which control is shown in the box at the arrow?",
   "target": "c1",
   "options": [
    "Restriction point",
    "G1 phase",
    "G2 phase",
    "M phase"
   ],
   "answer": 0,
   "why": "The arrow points to: Restriction point. Checks a favourable environment and sufficient cell size (N/C ratio); past it, no return. p53 and pRb act here.",
   "notes": [
    "",
    "G1 is the first gap or growth phase, before DNA synthesis; cells that stop dividing leave it for G0.",
    "G2 is the second gap or growth phase, between S phase and mitosis.",
    "M phase is mitosis, from prophase to cytokinesis."
   ],
   "tags": [
    "cell cycle diagram - checkpoints"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "cycle-diagram-phase-vs-checkpoint",
    "cycle-diagram-phase-vs-checkpoint",
    "cycle-diagram-phase-vs-checkpoint"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/05.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 5
    }
   ]
  },
  {
   "q": "Name the checkpoint the arrow points to.",
   "target": "c2",
   "options": [
    "G1 phase",
    "Restriction point",
    "G2/M checkpoint",
    "S phase"
   ],
   "answer": 2,
   "why": "The arrow points to: G2/M checkpoint. Checks that all DNA is replicated, in amount and quality.",
   "notes": [
    "G1 is the first gap or growth phase, before DNA synthesis; cells that stop dividing leave it for G0.",
    "The restriction point is checkpoint 1, at G1/S, checking the environment and cell size.",
    "",
    "S phase is DNA synthesis, between G1 and G2."
   ],
   "tags": [
    "cell cycle diagram - checkpoints"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "cycle-diagram-phase-vs-checkpoint",
    "cycle-diagram-order",
    null,
    "cycle-diagram-phase-vs-checkpoint"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/05.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 5
    }
   ]
  },
  {
   "q": "The box at the arrow shows which checkpoint?",
   "target": "c3",
   "options": [
    "Metaphase checkpoint",
    "M phase",
    "S phase",
    "G2/M checkpoint"
   ],
   "answer": 0,
   "why": "The arrow points to: Metaphase checkpoint. Checks chromosomes are aligned and attached to the spindle; failure triggers apoptosis.",
   "notes": [
    "",
    "M phase is mitosis, from prophase to cytokinesis.",
    "S phase is DNA synthesis, between G1 and G2.",
    "Checkpoint 2, at G2/M, checks that all DNA is replicated in quantity and quality."
   ],
   "tags": [
    "cell cycle diagram - checkpoints"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "cycle-diagram-phase-vs-checkpoint",
    "cycle-diagram-phase-vs-checkpoint",
    "cycle-diagram-order"
   ],
   "followUps": {}
  },
  {
   "q": "Radiation breaks the DNA of two skin cells. One has normal p53; in the other both copies are inactivated. Which outcomes are expected for the second cell compared with the first?",
   "options": [
    "It loses the check on chromosome alignment at metaphase only",
    "It may enter S phase with unrepaired DNA",
    "It may pass into mitosis with damaged DNA",
    "It stops permanently at G1, since no signal releases it",
    "Its damaged descendants may become cancerous"
   ],
   "answers": [
    1,
    2,
    4
   ],
   "multi": true,
   "why": "p53 is a tumour suppressor that controls the G1/S and G2/M checkpoints. A normal cell stops there and, if the damage persists, starts apoptosis. Without p53 the cell can carry on dividing with faulty DNA, which opens the way to cancer.",
   "notes": [
    "p53 is described for the G1/S and G2/M checkpoints, not the metaphase one.",
    "",
    "",
    "p53 acts as a brake; without it the cell is less likely to stop.",
    ""
   ],
   "miss": [
    "p53-at-metaphase",
    null,
    null,
    "suppressor-as-accelerator",
    null
   ],
   "tags": [
    "clinical-case",
    "Loss of p53 after DNA damage"
   ],
   "level": "application",
   "sec": "s1",
   "followUps": {
    "3": [
     {
      "q": "What does a normal cell do when a checkpoint finds damage it cannot correct?",
      "options": [
       "It undergoes apoptosis",
       "It enters S phase again",
       "It forms a Barr body",
       "It divides faster"
      ],
      "answer": 0,
      "why": "The cycle stops and programmed death follows.",
      "notes": [
       "",
       "Replicating again does not repair.",
       "A Barr body is an inactive X chromosome.",
       "That would spread the damage."
      ],
      "tags": [
       "Checkpoint failure"
      ],
      "level": "recall"
     }
    ]
   }
  },
  {
   "q": "In a patient's tumour, the pRb protein is made at a normal level and normal size, but a mutation has destroyed its nuclear localisation signal. Where is it found, and why?",
   "options": [
    "In the cytoplasm, because importin alpha can no longer recognise it",
    "In the cytoplasm, because exportin-1 now binds where the signal is missing",
    "In the nucleus, trapped there because RanGTP cannot release it",
    "In the nucleus, because it diffuses through the pores without help"
   ],
   "answer": 0,
   "why": "Import begins when importin alpha binds the nuclear localisation signal; importin beta then docks the complex on the pore. Without the signal the protein stays in the cytoplasm. It cannot then do its checkpoint work in the nucleus, so a normal amount of protein can still mean lost function.",
   "notes": [
    "",
    "Exportin-1 binds a nuclear export signal, a different sequence.",
    "It never gets in, since the first step of import fails.",
    "Import of this protein depends on its signal being recognised by importin."
   ],
   "miss": [
    null,
    "export-confused",
    "release-confused",
    "free-diffusion"
   ],
   "tags": [
    "clinical-case",
    "Nuclear import signal lost"
   ],
   "level": "application",
   "sec": "s3",
   "followUps": {
    "3": [
     {
      "q": "Which factor releases imported cargo inside the nucleus?",
      "options": [
       "Exportin-1",
       "RanGTP",
       "Nup358",
       "RanGAP"
      ],
      "answer": 1,
      "why": "RanGTP dissociates the importin complex in the nucleus.",
      "notes": [
       "It carries cargo out.",
       "",
       "It is the docking site on the cytoplasmic side.",
       "RanGAP acts in the cytoplasm after export."
      ],
      "tags": [
       "Nuclear import"
      ],
      "level": "recall"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/cellbio1-cycle-nucleus/34.webp",
     "lec": "The cell cycle and the nucleus",
     "n": 34
    }
   ]
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>Three checkpoints, three questions</strong>: <strong>G1/S</strong> — the <strong>restriction point</strong>: is the environment favourable and the cell large enough? · <strong>G2/M</strong> — <strong>is all the DNA replicated</strong>, in the right quantity and quality? · <strong>metaphase</strong> — are all the chromosomes <strong>aligned and attached to the spindle</strong>? If something is wrong the cycle stops and apoptosis begins; <strong>if it cannot stop, cancer may follow</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The regulators</strong>: <strong>p53 and pRb</strong> guard the first two checkpoints and are <strong>tumour suppressors</strong>. The engine is the <strong>cyclin/CDK</strong> pairs, whose levels oscillate; activators <strong>CDC25</strong>, Polo kinase, CAK; inhibitors <strong>p16, p21, p27, Wee1</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The nuclear envelope</strong>: two membranes with a <strong>30 nm perinuclear space</strong>; the <strong>outer</strong> one bears ribosomes and is <strong>continuous with the rough ER</strong>; the <strong>inner</strong> one is lined by the <strong>nuclear lamina</strong>. <strong>Progeria</strong> is a <strong>lamin A mutation</strong>: chromosomes attach poorly and the nucleus deforms."
  },
  {
   "t": "note",
   "html": "<strong>Chromatin</strong>: DNA wrapped on <strong>nucleosomes</strong> — a histone octamer of <strong>2 each of H2A, H2B, H3 and H4</strong>. <strong>Euchromatin</strong> is decondensed and transcribed; <strong>heterochromatin</strong> is condensed and silent."
  },
  {
   "t": "note",
   "html": "<strong>The nucleolus is the ribosome factory</strong>, built on about <strong>10 rDNA loops from chromosomes 13, 14, 15, 21 and 22</strong>. Beside it: Cajal bodies, where <strong>telomerase repairs the TTAGGG telomeres</strong>, and the <strong>Barr body</strong> — the condensed inactive X (<strong>XX gives one, XXX gives two</strong>)."
  },
  {
   "t": "note",
   "html": "<strong>Nuclear transport</strong>: <strong>2,000 to 4,000 pores</strong> per nucleus, passing molecules up to about <strong>40 nm</strong>. Import needs an <strong>NLS</strong> and <strong>importins α and β</strong>, with <strong>RanGTP</strong> dissociating the complex inside; export needs an <strong>NES</strong> and <strong>exportin-1 (CRM1)</strong> with RanGTP, released when <strong>RanGAP</strong> hydrolyses the GTP in the cytoplasm."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Phases of the cell cycle?",
   "back": "Interphase G1, S (DNA replication), G2; M phase (prophase, prometaphase, metaphase, anaphase, telophase) + cytokinesis; G0 for non-dividing cells."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Three cell cycle checkpoints?",
   "back": "G1/S restriction point (environment, size), G2/M (DNA replicated correctly), metaphase (chromosomes aligned and attached)."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Molecular control of the cycle?",
   "back": "Cyclin/CDK activate E2F, SPF, MPF; activators CDC25, Polo kinase, CAK; inhibitors p16, p21, p27, Wee1; p53 and pRb tumour suppressors."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Structure of the nuclear envelope?",
   "back": "Two membranes, 30 nm perinuclear space, outer continuous with RER, inner lined by the lamina (lamins A, B, C); pores."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "What is progeria?",
   "back": "Premature ageing due to lamin A mutation: defective chromosome attachment to the lamina deforms the nucleus."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Nucleolus?",
   "back": "Ribosome factory on rDNA loops from chromosomes 13, 14, 15, 21, 22; fibrillar centre (rDNA, rRNA), granular periphery (pre-ribosomes)."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Barr body?",
   "back": "Condensed inactive X chromosome in females: number = X chromosomes − 1."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Nuclear import vs export?",
   "back": "Import: NLS, importin α/β, Nup358, FxFG, Nup153, RanGTP dissociation. Export: NES, exportin-1 + RanGTP, RanGAP hydrolysis releases cargo."
  },
  {
   "id": "img-g1",
   "type": "image",
   "target": "g1",
   "front": "What is at the arrow, and why does it matter?",
   "back": "G1 phase. Cell growth; non-dividing cells (neurons, lens cells) leave into G0."
  },
  {
   "id": "img-s",
   "type": "image",
   "target": "s",
   "front": "What is at the arrow, and why does it matter?",
   "back": "S phase. DNA replication; nuclear pores fewer (~2,000)."
  },
  {
   "id": "img-g2",
   "type": "image",
   "target": "g2",
   "front": "What is at the arrow, and why does it matter?",
   "back": "G2 phase. Preparation for division."
  },
  {
   "id": "img-m",
   "type": "image",
   "target": "m",
   "front": "What is at the arrow, and why does it matter?",
   "back": "M phase. Prophase, prometaphase, metaphase, anaphase, telophase, then cytokinesis."
  },
  {
   "id": "img-c1",
   "type": "image",
   "target": "c1",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Restriction point. Checks a favourable environment and sufficient cell size (N/C ratio); past it, no return. p53 and pRb act here."
  },
  {
   "id": "img-c2",
   "type": "image",
   "target": "c2",
   "front": "What is at the arrow, and why does it matter?",
   "back": "G2/M checkpoint. Checks that all DNA is replicated, in amount and quality."
  },
  {
   "id": "img-c3",
   "type": "image",
   "target": "c3",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Metaphase checkpoint. Checks chromosomes are aligned and attached to the spindle; failure triggers apoptosis."
  }
 ],
 "deeper": [
  {
   "title": "Why checkpoint failure leads to cancer",
   "html": "<p>Checkpoints stop a cell that has damaged DNA or misattached chromosomes, giving it time to repair or pushing it into apoptosis. When p53 or pRb is lost, damaged cells keep dividing, passing on and accumulating mutations. That is why these genes are called tumour suppressors and are mutated in many cancers.</p><p class='src'>Source: the lecture's checkpoint slides.</p>"
  },
  {
   "title": "Why the nucleolus sits on five chromosomes",
   "html": "<p>Cells need huge numbers of ribosomes, so the genes for ribosomal RNA are repeated many times on the short arms of the acrocentric chromosomes 13, 14, 15, 21 and 22. These loops cluster together in interphase to form the nucleolus, which is why these same chromosomes are involved in Robertsonian translocations.</p><p class='src'>Source: the lecture's nucleolus slide and the genetics course.</p>"
  }
 ],
 "resources": [
  {
   "title": "The cell cycle (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/cellular-molecular-biology/stem-cells-and-cancer/a/cell-cycle-checkpoints-article",
   "kind": "Article",
   "why": "Checkpoints and cyclin/CDK regulation.",
   "note": ""
  },
  {
   "title": "Nuclear pore complex (NHGRI glossary)",
   "url": "https://www.genome.gov/genetics-glossary/Nucleus",
   "kind": "Website",
   "why": "The nucleus and its envelope.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "The cell cycle (Khan Academy)",
   "url": "https://www.khanacademy.org/science/biology/cellular-molecular-biology/stem-cells-and-cancer/a/cell-cycle-checkpoints-article"
  },
  {
   "name": "Nuclear pore complex (NHGRI glossary)",
   "url": "https://www.genome.gov/genetics-glossary/Nucleus"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 1,
  "target": 36,
  "styleNote": "Cell biology exam, January 2023: short stems ending in a colon ('The nucleolus is the site of :', 'The internal pathway of apoptosis involves :'), five options, choose all with one to three right; wrong options move a regulator to the wrong phase or checkpoint (cyclin A/CDK2 or B/CDK1 for G1, a checkpoint between S and G2), give the nucleolus a job of the granules or Cajal bodies, or put an external-pathway element in the internal pathway. Asked here: cyclin D partners, p53 and pRb checkpoints, the nucleolus and apoptosis pathways."
 }
};
SINA.lectures["cellbio1-organelles"] = {
 "id": "cellbio1-organelles",
 "subject": "cellbio1",
 "group": "Cell biology",
 "title": "Cell organelles: endomembrane system, peroxisomes and mitochondria",
 "sourceFile": "Chap3-2 Cell Organelles (Cell Biology, Pr. Aboussaouira)",
 "sourceUrl": "https://drive.google.com/file/d/1Jgb7JpOf1WhiYSMt8RQvoJxN2MjJSpzW/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Three groups of organelles",
   "html": "<ul><li><strong>Endomembrane system</strong> (ER, Golgi, vesicles): synthesis, maturation, packaging and secretion of proteins and lipids. Secretion route: <strong>ER → Golgi → vesicles → plasma membrane</strong> (exocytosis).</li><li><strong>Mitochondria</strong>: ATP production, cell respiration.</li><li><strong>Peroxisomes</strong>: cell purification (H₂O₂).</li></ul>"
  },
  {
   "id": "s1",
   "title": "Endoplasmic reticulum and ribosomes",
   "html": "<ul><li>A network of membranes and cavities (cisternae). <strong>RER</strong>: flattened cisternae with ribosomes. <strong>SER</strong>: tubular, no ribosomes.</li><li><strong>Ribosomes</strong>: no membrane, made of RNA and proteins. Found free in cytoplasm, in mitochondria, on the RER and nuclear membrane. They translate mRNA.</li><li>ER roles: protein synthesis and transfer, <strong>N-glycosylation</strong>, <strong>detoxification</strong> of xenobiotics.</li><li><strong>Protein entry into the RER</strong>: synthesis starts with a <strong>signal peptide</strong>. The <strong>SRP</strong> (signal recognition particle) binds it and pauses translation, then brings the ribosome to the <strong>SRP receptor</strong>. A <strong>translocon</strong> channel opens, SRP is released, synthesis resumes into the lumen until the stop codon. The signal peptide is cleaved and the protein goes on to the Golgi.</li><li><strong>Detoxification</strong> in the SER of <strong>liver and kidney</strong> cells: (1) <strong>hydroxylation</strong> of the xenobiotic, (2) <strong>conjugation with glucuronate</strong>, then excretion in urine or bile. MDR pumps can expel xenobiotics.</li></ul>"
  },
  {
   "id": "s2",
   "title": "Golgi, lysosomes and endosomes",
   "html": "<ul><li>The <strong>Golgi apparatus</strong> forms from ER vesicles. About <strong>20 dictyosomes</strong> per cell, near the nucleus. Each has <strong>4 to 6 cisternae</strong>. <strong>Cis face</strong>: convex, towards the ER. <strong>Trans face</strong>: concave, towards the plasma membrane.</li><li>Golgi functions: receives proteins from the RER and lipids from the SER, <strong>matures</strong> them (O-glycosylation), <strong>packages</strong> them into vesicles by budding, and <strong>secretes</strong> them by exocytosis.</li><li><strong>Lysosomes</strong>: Golgi vesicles with about <strong>40 acid hydrolases</strong> (nucleases, lipases, proteases, glycosidases), <strong>pH 3 to 5</strong> kept by an H⁺ pump. The cell's stomach.</li><li>Lysosome functions: <strong>heterophagy</strong> (outside material, germs) and <strong>autophagy</strong> (old molecules and organelles). Products are sorted to the cytosol, the membrane (waste), the Golgi or the ER.</li><li><strong>Endosomes</strong>: endocytic vesicles fuse into an <strong>early endosome</strong>, receive autophagic material to become a <strong>late endosome</strong>, which fuses with a lysosome.</li><li>Lysosomal diseases come from missing hydrolases, so substrate builds up. <strong>Gaucher disease</strong>: lack of <strong>glucocerebrosidase</strong>, glucosylceramide accumulates in macrophages (crumpled paper look). Tay-Sachs is another lysosomal disease.</li></ul>"
  },
  {
   "id": "s3",
   "title": "Peroxisomes and antioxidants",
   "html": "<ul><li>Round vesicles with a single membrane holding <strong>oxidases and catalase</strong>. Catalase crystallises, giving a crystalline core. Peroxisomes can be round or tubular.</li><li>Cell purification in two steps: <strong>oxidases</strong> oxidise substrates (amino acids, fatty acids, uric acid): RH₂ + O₂ → R + H₂O₂. Then <strong>catalase</strong> removes H₂O₂: R'H₂ + H₂O₂ → R' + 2H₂O, using antioxidants.</li><li>Without antioxidants, H₂O₂ forms the <strong>free radical OH·</strong>, which damages DNA, proteins, lipids and sugars. Free radicals come from UV, pollution, smoking, radiation, inflammation and metabolism, and are linked to cancer, ageing, atherosclerosis, diabetes, cataract and neurodegeneration.</li><li>Peroxisomal disorders: <strong>Zellweger syndrome</strong> (cerebro-hepato-renal: dysmorphic face, hypotonia, seizures, death around 6 months), <strong>X-linked adrenoleukodystrophy</strong> (VLCFA build-up, ABCD1 gene), <strong>Refsum disease</strong>, <strong>rhizomelic chondrodysplasia punctata</strong>.</li><li><strong>Peroxisome proliferators</strong> (some lipid-lowering drugs such as fibrates, aspirin, herbicides, solvents) increase peroxisome number and size up to 60 times in liver, kidney and heart. Long use can cause liver cancer.</li><li>Antioxidant systems: catalase, glutathione peroxidase, superoxide dismutase (Cu/Zn in cytosol, Mn in mitochondria), and dietary vitamins C and E, carotenoids. <strong>Glutathione</strong>, made from <strong>glutamate, glycine and cysteine</strong>, is the main endogenous antioxidant.</li></ul>"
  },
  {
   "id": "s4",
   "title": "Mitochondria",
   "html": "<ul><li><strong>Outer membrane</strong>: permeable, about 40% lipid and 60% protein, like the plasma membrane. <strong>Inner membrane</strong>: poorly permeable, 20% lipid and <strong>80% protein</strong> (respiratory chain and <strong>ATP synthase</strong>), folded into cristae.</li><li><strong>ATP synthase (ATPosome)</strong>: base, stem and head with ATP synthetase. Intermembrane space holds <strong>adenylate kinase</strong>: AMP + ATP → 2 ADP.</li><li><strong>Matrix</strong>: small ribosomes, enzymes, and <strong>circular mitochondrial DNA</strong> of about 16,000 bp, 5 to 10 copies per mitochondrion, <strong>inherited from the mother</strong>, coding for some respiratory chain proteins.</li><li>Functions: <strong>energy production</strong>, <strong>apoptosis</strong>, intracellular <strong>Ca²⁺ regulation</strong>, <strong>fatty acid oxidation</strong>, <strong>steroid synthesis</strong>.</li><li>Cell respiration in 4 phases: (1) breakdown of nutrients to <strong>acetyl-CoA</strong>, (2) <strong>Krebs cycle</strong> extracts electrons, (3) the <strong>respiratory chain</strong> pumps H⁺ into the intermembrane space, (4) <strong>oxidative phosphorylation</strong>: H⁺ flow back through ATP synthase, which turns like a turbine: ADP + Pi → ATP.</li><li>Organelle diseases: Golgi (Alzheimer's, CDG), ER (cystic fibrosis), nuclear envelope (progeria), lysosomes (Tay-Sachs), mitochondria (cardiomyopathy, diabetes with deafness), plasma membrane (familial hypercholesterolaemia).</li></ul>"
  }
 ],
 "exam": [
  "Endomembrane: ER, Golgi, vesicles. ER → Golgi → membrane.",
  "SRP binds signal peptide, translocon.",
  "SER detox in liver and kidney: hydroxylation then glucuronide conjugation.",
  "Golgi: cis convex to ER, trans concave to membrane.",
  "Lysosome pH 3-5, 40 hydrolases. Gaucher: glucocerebrosidase.",
  "Peroxisome: oxidases make H₂O₂, catalase removes it.",
  "Zellweger, X-ALD, Refsum: peroxisomal.",
  "Glutathione: Glu, Gly, Cys.",
  "Inner mito membrane 80% protein. mtDNA maternal, circular.",
  "Respiration: acetyl-CoA, Krebs, chain, ATP synthase."
 ],
 "mcqs": [
  {
   "q": "The endomembrane system includes:",
   "options": [
    "ER, Golgi apparatus and vesicles",
    "Mitochondria and peroxisomes",
    "Ribosomes and centrioles",
    "Nucleus and nucleolus"
   ],
   "why": "Synthesis, maturation, packaging, secretion.",
   "tags": [
    "groups"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-organelles/02.webp",
     "lec": "Cell organelles",
     "n": 2
    },
    {
     "src": "files/slides/cellbio1-organelles/04.webp",
     "lec": "Cell organelles",
     "n": 4
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Separate groups.",
    "No.",
    "No."
   ]
  },
  {
   "q": "Rough ER differs from smooth ER by having:",
   "options": [
    "Ribosomes on flattened cisternae",
    "Tubular cisternae without ribosomes",
    "No membrane",
    "DNA"
   ],
   "why": "SER is tubular without ribosomes.",
   "tags": [
    "ER"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-organelles/05.webp",
     "lec": "Cell organelles",
     "n": 5
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "SER.",
    "No.",
    "No."
   ]
  },
  {
   "q": "Ribosomes are:",
   "options": [
    "Organelles without a membrane, made of RNA and proteins",
    "Membrane vesicles with enzymes",
    "Parts of the Golgi",
    "Made only in mitochondria"
   ],
   "why": "They translate mRNA.",
   "tags": [
    "ribosomes"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-organelles/06.webp",
     "lec": "Cell organelles",
     "n": 6
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Lysosomes.",
    "No.",
    "No."
   ]
  },
  {
   "q": "The signal recognition particle:",
   "options": [
    "Binds the signal peptide and brings the ribosome to the ER",
    "Cleaves the signal peptide",
    "Glycosylates proteins",
    "Forms the Golgi"
   ],
   "why": "It pauses translation until docking at the SRP receptor.",
   "tags": [
    "SRP"
   ],
   "level": "understanding",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-organelles/09.webp",
     "lec": "Cell organelles",
     "n": 9
    },
    {
     "src": "files/slides/cellbio1-organelles/10.webp",
     "lec": "Cell organelles",
     "n": 10
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Signal peptidase.",
    "No.",
    "No."
   ]
  },
  {
   "q": "Proteins enter the RER lumen through:",
   "options": [
    "The translocon channel",
    "Nuclear pores",
    "Gap junctions",
    "Porins"
   ],
   "why": "Opened after docking.",
   "tags": [
    "translocon"
   ],
   "level": "understanding",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-organelles/09.webp",
     "lec": "Cell organelles",
     "n": 9
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Nucleus.",
    "Between cells.",
    "Outer mitochondrial membrane."
   ]
  },
  {
   "q": "N-glycosylation of proteins begins in the:",
   "options": [
    "RER",
    "Lysosome",
    "Mitochondrion",
    "Peroxisome"
   ],
   "why": "O-glycosylation happens in the Golgi.",
   "tags": [
    "glycosylation"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-organelles/07.webp",
     "lec": "Cell organelles",
     "n": 7
    },
    {
     "src": "files/slides/cellbio1-organelles/11.webp",
     "lec": "Cell organelles",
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
  },
  {
   "q": "Detoxification of xenobiotics takes place in the:",
   "options": [
    "SER of liver and kidney cells",
    "RER of muscle cells",
    "Lysosomes of neurons",
    "Nucleus"
   ],
   "why": "Hydroxylation then glucuronide conjugation.",
   "tags": [
    "detox"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-organelles/12.webp",
     "lec": "Cell organelles",
     "n": 12
    },
    {
     "src": "files/slides/cellbio1-organelles/13.webp",
     "lec": "Cell organelles",
     "n": 13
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
   "q": "The second step of xenobiotic detoxification is:",
   "options": [
    "Conjugation with glucuronate",
    "Hydroxylation",
    "Oxidation by catalase",
    "Phagocytosis"
   ],
   "why": "Then excretion in urine or bile.",
   "tags": [
    "detox"
   ],
   "level": "understanding",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-organelles/12.webp",
     "lec": "Cell organelles",
     "n": 12
    },
    {
     "src": "files/slides/cellbio1-organelles/13.webp",
     "lec": "Cell organelles",
     "n": 13
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "First step.",
    "Peroxisome.",
    "No."
   ]
  },
  {
   "q": "The cis face of the Golgi:",
   "options": [
    "Is convex and faces the ER",
    "Is concave and faces the plasma membrane",
    "Faces the nucleus only",
    "Releases lysosomes only"
   ],
   "why": "The trans face is concave, towards the membrane.",
   "tags": [
    "Golgi"
   ],
   "level": "understanding",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-organelles/15.webp",
     "lec": "Cell organelles",
     "n": 15
    },
    {
     "src": "files/slides/cellbio1-organelles/16.webp",
     "lec": "Cell organelles",
     "n": 16
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Trans face.",
    "No.",
    "No."
   ]
  },
  {
   "q": "A dictyosome contains about:",
   "options": [
    "4 to 6 cisternae",
    "20 cisternae",
    "1 cisterna",
    "100 cisternae"
   ],
   "why": "About 20 dictyosomes per cell.",
   "tags": [
    "Golgi"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-organelles/15.webp",
     "lec": "Cell organelles",
     "n": 15
    },
    {
     "src": "files/slides/cellbio1-organelles/16.webp",
     "lec": "Cell organelles",
     "n": 16
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Number of dictyosomes.",
    "No.",
    "No."
   ]
  },
  {
   "q": "The pH inside lysosomes is about:",
   "options": [
    "3 to 5",
    "7.4",
    "8 to 9",
    "1"
   ],
   "why": "Kept by an H⁺ pump.",
   "tags": [
    "lysosome"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-organelles/18.webp",
     "lec": "Cell organelles",
     "n": 18
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Cytosol.",
    "No.",
    "No."
   ]
  },
  {
   "q": "Digestion of a cell's own old organelles by lysosomes is:",
   "options": [
    "Autophagy",
    "Heterophagy",
    "Exocytosis",
    "Pinocytosis"
   ],
   "why": "Heterophagy digests outside material.",
   "tags": [
    "lysosome"
   ],
   "level": "understanding",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-organelles/19.webp",
     "lec": "Cell organelles",
     "n": 19
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Outside material.",
    "No.",
    "No."
   ]
  },
  {
   "q": "A late endosome forms when:",
   "options": [
    "Autophagic material joins an early endosome",
    "A lysosome divides",
    "The Golgi buds",
    "Mitochondria fuse"
   ],
   "why": "It then fuses with a lysosome.",
   "tags": [
    "endosome"
   ],
   "level": "understanding",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-organelles/20.webp",
     "lec": "Cell organelles",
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
   "q": "Gaucher disease is due to a deficiency of:",
   "options": [
    "Glucocerebrosidase",
    "Catalase",
    "Lipase in peroxisomes",
    "ATP synthase"
   ],
   "why": "Glucosylceramide accumulates in macrophages.",
   "tags": [
    "Gaucher"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-organelles/22.webp",
     "lec": "Cell organelles",
     "n": 22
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
   "q": "Peroxisomes contain:",
   "options": [
    "Oxidases and catalase",
    "Acid hydrolases",
    "Ribosomes",
    "DNA"
   ],
   "why": "Catalase gives a crystalline core.",
   "tags": [
    "peroxisome"
   ],
   "level": "recall",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/cellbio1-organelles/24.webp",
     "lec": "Cell organelles",
     "n": 24
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Lysosomes.",
    "No.",
    "No."
   ]
  },
  {
   "q": "In the peroxisome, catalase:",
   "options": [
    "Breaks down H₂O₂ into water",
    "Produces H₂O₂",
    "Hydrolyses proteins",
    "Makes ATP"
   ],
   "why": "Oxidases produce H₂O₂.",
   "tags": [
    "peroxisome"
   ],
   "level": "understanding",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/cellbio1-organelles/25.webp",
     "lec": "Cell organelles",
     "n": 25
    },
    {
     "src": "files/slides/cellbio1-organelles/26.webp",
     "lec": "Cell organelles",
     "n": 26
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Oxidases.",
    "Lysosome.",
    "Mitochondria."
   ]
  },
  {
   "q": "Which is a peroxisomal disorder?",
   "options": [
    "Zellweger syndrome",
    "Gaucher disease",
    "Tay-Sachs disease",
    "Cystic fibrosis"
   ],
   "why": "Also X-ALD, Refsum, rhizomelic chondrodysplasia punctata.",
   "tags": [
    "disorders"
   ],
   "level": "recall",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/cellbio1-organelles/26.webp",
     "lec": "Cell organelles",
     "n": 26
    },
    {
     "src": "files/slides/cellbio1-organelles/29.webp",
     "lec": "Cell organelles",
     "n": 29
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Lysosomal.",
    "Lysosomal.",
    "ER."
   ]
  },
  {
   "q": "Glutathione is made of:",
   "options": [
    "Glutamate, glycine and cysteine",
    "Glucose and galactose",
    "Three cysteines",
    "Alanine and lysine"
   ],
   "why": "The main endogenous antioxidant.",
   "tags": [
    "glutathione"
   ],
   "level": "recall",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/cellbio1-organelles/41.webp",
     "lec": "Cell organelles",
     "n": 41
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
   "q": "The inner mitochondrial membrane is about:",
   "options": [
    "80% protein",
    "40% protein",
    "100% lipid",
    "20% protein"
   ],
   "why": "Respiratory chain and ATP synthase.",
   "tags": [
    "mito"
   ],
   "level": "recall",
   "sec": "s4",
   "slides": [
    {
     "src": "files/slides/cellbio1-organelles/46.webp",
     "lec": "Cell organelles",
     "n": 46
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Outer membrane is 60%.",
    "No.",
    "No."
   ]
  },
  {
   "q": "Mitochondrial DNA is:",
   "options": [
    "Circular and inherited from the mother",
    "Linear and inherited from the father",
    "Found in the nucleus",
    "Absent"
   ],
   "why": "About 16,000 bp, 5 to 10 copies per mitochondrion.",
   "tags": [
    "mtDNA"
   ],
   "level": "recall",
   "sec": "s4",
   "slides": [
    {
     "src": "files/slides/cellbio1-organelles/47.webp",
     "lec": "Cell organelles",
     "n": 47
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
   "q": "Which is NOT a function of mitochondria?",
   "options": [
    "Protein glycosylation",
    "Apoptosis",
    "Fatty acid oxidation",
    "Steroid synthesis"
   ],
   "why": "Glycosylation is in the ER and Golgi.",
   "tags": [
    "functions"
   ],
   "level": "understanding",
   "sec": "s4",
   "slides": [
    {
     "src": "files/slides/cellbio1-organelles/48.webp",
     "lec": "Cell organelles",
     "n": 48
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "A function.",
    "A function.",
    "A function."
   ]
  },
  {
   "q": "ATP synthase makes ATP when:",
   "options": [
    "H⁺ flow back into the matrix down their gradient",
    "H⁺ are pumped into the intermembrane space",
    "Acetyl-CoA enters the Krebs cycle",
    "Glucose enters the cell"
   ],
   "why": "Oxidative phosphorylation.",
   "tags": [
    "respiration"
   ],
   "level": "understanding",
   "sec": "s4",
   "slides": [
    {
     "src": "files/slides/cellbio1-organelles/49.webp",
     "lec": "Cell organelles",
     "n": 49
    },
    {
     "src": "files/slides/cellbio1-organelles/50.webp",
     "lec": "Cell organelles",
     "n": 50
    },
    {
     "src": "files/slides/cellbio1-organelles/52.webp",
     "lec": "Cell organelles",
     "n": 52
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Respiratory chain step.",
    "Krebs step.",
    "No."
   ]
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Endomembrane system?",
   "back": "ER, Golgi, vesicles."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "SRP role?",
   "back": "Binds signal peptide, docks ribosome on ER."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "SER detox steps?",
   "back": "Hydroxylation, glucuronide conjugation."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Golgi faces?",
   "back": "Cis convex to ER, trans concave to membrane."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Lysosome?",
   "back": "pH 3-5, 40 acid hydrolases."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Gaucher?",
   "back": "Glucocerebrosidase deficiency."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Peroxisome enzymes?",
   "back": "Oxidases make H₂O₂, catalase removes it."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Peroxisomal disorders?",
   "back": "Zellweger, X-ALD, Refsum, RCDP."
  },
  {
   "id": "x8",
   "type": "text",
   "front": "Glutathione?",
   "back": "Glu, Gly, Cys."
  },
  {
   "id": "x9",
   "type": "text",
   "front": "mtDNA?",
   "back": "Circular, ~16 kb, maternal."
  }
 ],
 "deeper": [
  {
   "title": "Where are sugars attached in glycosylation?",
   "html": "<p>Slide 11 describes N-glycosylation as sugar fixed on the N end of the protein at an aspartic acid, and O-glycosylation as sugars added at the C end in the Golgi. <em>Beyond the course</em>: standard cell biology texts say N-linked sugars attach to the side-chain nitrogen of <strong>asparagine</strong> (in an Asn-X-Ser/Thr sequence) inside the RER, and O-linked sugars attach to the hydroxyl of <strong>serine or threonine</strong>, mostly in the Golgi, anywhere along the chain. The questions here only ask where each process happens. Check which wording your professor expects.</p>"
  }
 ],
 "resources": [],
 "checks": [],
 "sources": [],
 "verified": "15 Dec 2026",
 "examProfile": {
  "weight": 0,
  "target": 22,
  "styleNote": "Single-answer and choose-all questions on the slide content."
 }
};
SINA.lectures["cellbio1-apoptosis-aging"] = {
 "id": "cellbio1-apoptosis-aging",
 "subject": "cellbio1",
 "group": "Cell biology",
 "title": "Apoptosis and cell aging",
 "sourceFile": "Chap4 Cell cycle, Nucleus, Aging cell, 2025 version, slides 46 to 64 (Cell Biology, Pr. Aboussaouira)",
 "sourceUrl": "https://drive.google.com/file/d/1uQScoMJ9dlCdvdsBPLWwS4-RgfY202iM/view?usp=drivesdk",
 "buildNote": "<strong>Built from the last part of the 2025 chapter 4 slides.</strong> The cell cycle and nucleus part is in the Cell cycle and nucleus lecture. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Two pathways of apoptosis",
   "html": "<ul><li>Apoptosis is programmed cell death. Two pathways meet on the <strong>effector caspases 3, 6 and 7</strong>.</li><li><strong>Extrinsic (death receptor) pathway</strong>: a death signal from outside (<strong>FasL, TNF</strong>, TRAIL, xenobiotics) binds a <strong>death receptor</strong> (FasR, TNFR) whose intracellular <strong>death domain</strong> (FADD, TRADD) recruits <strong>procaspase 8</strong>, which becomes active <strong>caspase 8</strong>.</li><li><strong>Intrinsic (mitochondrial) pathway</strong>: cell stress, genotoxic or antimitotic agents make mitochondria release <strong>cytochrome c</strong>. It binds <strong>Apaf-1</strong> and <strong>procaspase 9</strong> with dATP, forming the <strong>apoptosome</strong>, which activates <strong>caspase 9</strong>. AIF (apoptosis-inducing factor) also leaves the mitochondria.</li><li>Caspase 8 can also cleave <strong>Bid</strong>, linking the extrinsic to the mitochondrial pathway.</li><li>Mitochondrial membrane proteins: <strong>Bax</strong> (with Bak and Bad) is <strong>pro-apoptotic</strong>, forming pores. <strong>Bcl-2</strong> is <strong>anti-apoptotic</strong>, favouring survival. They share BH domains (BH1 to BH4).</li><li>Effector caspases cut the cytoskeleton (actin), nuclear proteins (lamins) and cell cycle proteins.</li></ul>"
  },
  {
   "id": "s1",
   "title": "Cell aging",
   "html": "<ul><li>Three factors of aging: <strong>oxidative stress (ROS)</strong> damaging DNA, <strong>telomere shortening</strong>, and <strong>protein modifications</strong> (glycation, heat damage).</li><li>Defences: <strong>antioxidants</strong>, enzymatic (catalase, SOD, glutathione peroxidase) and non-enzymatic (glutathione, vitamins A, C, E). <strong>Telomerase</strong>. Protein protection by <strong>heat shock proteins</strong> and the <strong>proteasome</strong>.</li><li><strong>Telomeres</strong>: protective chromosome ends made of thousands of repeats of <strong>TTAGGG</strong>. Normal somatic cells have no telomerase, so telomeres shorten at each division until cell death. <strong>Tumour cells have high telomerase activity</strong> and keep their telomeres. Telomerase activity falls with normal aging.</li><li><strong>Glycation</strong>: sugars bind proteins by the <strong>Maillard reaction</strong> (Schiff base, then <strong>Amadori product</strong>), forming advanced glycation end products (AGEs). <strong>HbA1c</strong> is an example. Glycation of lens α-crystallins contributes to <strong>cataract</strong>.</li><li><strong>Heat shock proteins</strong> (hsp30, hsp60, hsp70, hsp90): give proteins their 3D shape and restore it after heat or stress. Their production <strong>falls with age</strong>.</li><li><strong>Proteasome</strong>: damaged proteins are first tagged by <strong>ubiquitin</strong> (ubiquitin ligase). The proteasome recognises only ubiquitinylated proteins and degrades them to peptides and amino acids.</li></ul>"
  }
 ],
 "exam": [
  "Effector caspases 3, 6, 7.",
  "Extrinsic: FasL/TNF, death domain FADD, caspase 8.",
  "Intrinsic: cytochrome c + Apaf-1 + procaspase 9 = apoptosome.",
  "Bax pro-apoptotic, Bcl-2 anti-apoptotic.",
  "Aging: ROS, telomeres, protein modification.",
  "Telomeres TTAGGG. Telomerase high in tumours.",
  "HbA1c: Amadori product, Maillard reaction.",
  "Ubiquitin tags proteins for the proteasome."
 ],
 "mcqs": [
  {
   "q": "The effector caspases are:",
   "options": [
    "Caspases 3, 6 and 7",
    "Caspases 8 and 9",
    "Caspase 1 only",
    "Caspases 2 and 4"
   ],
   "why": "Both pathways converge on them.",
   "tags": [
    "caspases"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-apoptosis-aging/48.webp",
     "lec": "Apoptosis and aging",
     "n": 48
    },
    {
     "src": "files/slides/cellbio1-apoptosis-aging/49.webp",
     "lec": "Apoptosis and aging",
     "n": 49
    },
    {
     "src": "files/slides/cellbio1-apoptosis-aging/51.webp",
     "lec": "Apoptosis and aging",
     "n": 51
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Initiators.",
    "No.",
    "No."
   ]
  },
  {
   "q": "The extrinsic pathway activates which initiator caspase?",
   "options": [
    "Caspase 8",
    "Caspase 9",
    "Caspase 3",
    "Caspase 7"
   ],
   "why": "Recruited by the death domain.",
   "tags": [
    "extrinsic"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-apoptosis-aging/49.webp",
     "lec": "Apoptosis and aging",
     "n": 49
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Intrinsic.",
    "Effector.",
    "Effector."
   ]
  },
  {
   "q": "Which is a death receptor?",
   "options": [
    "Fas receptor",
    "Insulin receptor",
    "β-adrenergic receptor",
    "LDL receptor"
   ],
   "why": "Also TNFR.",
   "tags": [
    "extrinsic"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-apoptosis-aging/49.webp",
     "lec": "Apoptosis and aging",
     "n": 49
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
   "q": "The apoptosome is formed by:",
   "options": [
    "Cytochrome c, Apaf-1 and procaspase 9",
    "Fas, FADD and procaspase 8",
    "Bcl-2 and Bax",
    "Ubiquitin and the proteasome"
   ],
   "why": "It activates caspase 9.",
   "tags": [
    "intrinsic"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-apoptosis-aging/50.webp",
     "lec": "Apoptosis and aging",
     "n": 50
    },
    {
     "src": "files/slides/cellbio1-apoptosis-aging/51.webp",
     "lec": "Apoptosis and aging",
     "n": 51
    },
    {
     "src": "files/slides/cellbio1-apoptosis-aging/52.webp",
     "lec": "Apoptosis and aging",
     "n": 52
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Death-inducing complex, extrinsic.",
    "No.",
    "No."
   ]
  },
  {
   "q": "In the intrinsic pathway, mitochondria release:",
   "options": [
    "Cytochrome c",
    "Caspase 8",
    "FasL",
    "Telomerase"
   ],
   "why": "It binds Apaf-1.",
   "tags": [
    "intrinsic"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-apoptosis-aging/50.webp",
     "lec": "Apoptosis and aging",
     "n": 50
    },
    {
     "src": "files/slides/cellbio1-apoptosis-aging/51.webp",
     "lec": "Apoptosis and aging",
     "n": 51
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
   "q": "Which protein is anti-apoptotic?",
   "options": [
    "Bcl-2",
    "Bax",
    "Bak",
    "Bad"
   ],
   "why": "Bax, Bak and Bad are pro-apoptotic.",
   "tags": [
    "Bcl"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-apoptosis-aging/53.webp",
     "lec": "Apoptosis and aging",
     "n": 53
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Pro.",
    "Pro.",
    "Pro."
   ]
  },
  {
   "q": "The three factors of cell aging are:",
   "options": [
    "Oxidative stress, telomere shortening and protein modification",
    "Mitosis, meiosis and apoptosis",
    "Hormones, growth factors and death factors",
    "Endocytosis, exocytosis and transcytosis"
   ],
   "why": "On the slide.",
   "tags": [
    "aging"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-apoptosis-aging/55.webp",
     "lec": "Apoptosis and aging",
     "n": 55
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "No.",
    "Signals.",
    "Transport."
   ]
  },
  {
   "q": "Telomeres are made of repeats of:",
   "options": [
    "TTAGGG",
    "AATTCC",
    "CAG",
    "GGGTTT"
   ],
   "why": "Thousands of times.",
   "tags": [
    "telomeres"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-apoptosis-aging/56.webp",
     "lec": "Apoptosis and aging",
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
   "q": "Compared with normal somatic cells, tumour cells:",
   "options": [
    "Have high telomerase activity and keep their telomeres",
    "Have no telomerase",
    "Have shorter telomeres each division with no repair",
    "Lack telomeres"
   ],
   "why": "Normal somatic cells shorten telomeres each division.",
   "tags": [
    "telomerase"
   ],
   "level": "understanding",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-apoptosis-aging/57.webp",
     "lec": "Apoptosis and aging",
     "n": 57
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Normal cells.",
    "Normal cells.",
    "No."
   ]
  },
  {
   "q": "HbA1c is formed by:",
   "options": [
    "Glycation, an Amadori product of the Maillard reaction",
    "Phosphorylation",
    "Ubiquitinylation",
    "Oxidation by catalase"
   ],
   "why": "Through a Schiff base intermediate.",
   "tags": [
    "glycation"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-apoptosis-aging/58.webp",
     "lec": "Apoptosis and aging",
     "n": 58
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
   "q": "Heat shock proteins:",
   "options": [
    "Restore the 3D shape of proteins damaged by heat or stress",
    "Degrade proteins to amino acids",
    "Lengthen telomeres",
    "Make free radicals"
   ],
   "why": "Their production falls with age.",
   "tags": [
    "hsp"
   ],
   "level": "understanding",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-apoptosis-aging/60.webp",
     "lec": "Apoptosis and aging",
     "n": 60
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Proteasome.",
    "Telomerase.",
    "No."
   ]
  },
  {
   "q": "For the proteasome to degrade a damaged protein, the protein must first be:",
   "options": [
    "Ubiquitinylated",
    "Glycosylated",
    "Phosphorylated by caspases",
    "Exported from the nucleus"
   ],
   "why": "By ubiquitin ligase.",
   "tags": [
    "proteasome"
   ],
   "level": "understanding",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-apoptosis-aging/62.webp",
     "lec": "Apoptosis and aging",
     "n": 62
    },
    {
     "src": "files/slides/cellbio1-apoptosis-aging/64.webp",
     "lec": "Apoptosis and aging",
     "n": 64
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
   "q": "Which is a non-enzymatic antioxidant defence?",
   "options": [
    "Glutathione",
    "Catalase",
    "Superoxide dismutase",
    "Glutathione peroxidase"
   ],
   "why": "With vitamins A, C and E.",
   "tags": [
    "defences"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-apoptosis-aging/55.webp",
     "lec": "Apoptosis and aging",
     "n": 55
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Enzymatic.",
    "Enzymatic.",
    "Enzymatic."
   ]
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Effector caspases?",
   "back": "3, 6, 7."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Extrinsic pathway?",
   "back": "FasL/TNF, death domain FADD, caspase 8."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Apoptosome?",
   "back": "Cytochrome c + Apaf-1 + procaspase 9."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Bax vs Bcl-2?",
   "back": "Pro- vs anti-apoptotic."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Aging factors?",
   "back": "ROS, telomere shortening, protein modification."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Telomere repeat?",
   "back": "TTAGGG."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Proteasome tag?",
   "back": "Ubiquitin."
  }
 ],
 "deeper": [],
 "resources": [],
 "checks": [],
 "sources": [],
 "verified": "15 Dec 2026",
 "examProfile": {
  "weight": 0,
  "target": 13,
  "styleNote": "Single-answer and choose-all questions on the slide content."
 }
};
SINA.lectures["cellbio1-tutorial-1"] = {
 "id": "cellbio1-tutorial-1",
 "subject": "cellbio1",
 "group": "Tutorials",
 "title": "Tutorial 1: study methods and plasma membrane",
 "sourceFile": "Tutorial 1: Chapters 1 and 2 (Cell Biology, Pr. T. Aboussaouira, 2025)",
 "sourceUrl": "https://drive.google.com/file/d/1AlzKe_su_YVQ5sHW5W8iUMHR7ROZ5gys/view?usp=drivesdk",
 "buildNote": "<strong>Built from the tutorial slides.</strong> The tutorial asks its own MCQs without an answer key. The answers here follow the tutorial tables. The slide file repeats its membrane part three times, only the first copy is used. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "The six microscopes",
   "html": "<ul><li><strong>Light microscope (LM)</strong>: lamp, glass condenser, objective and ocular. <strong>Structure and diagnosis</strong>.</li><li><strong>Fluorescence microscope (FM)</strong>: <strong>UV lamp</strong>, glass lenses. <strong>Labelled cells</strong>.</li><li><strong>Confocal microscope (CM)</strong>: <strong>laser</strong>, glass lenses plus a <strong>pinhole and photomultiplier</strong>. Precise labelling.</li><li><strong>Inverted (reverse) microscope (RM)</strong>: lamp, special objective. <strong>Living and cultured cells</strong>.</li><li><strong>Transmission electron microscope (TEM)</strong>: electron source, <strong>magnetic lenses</strong>, vacuum pump. <strong>Ultrastructure, organelles</strong>.</li><li><strong>Scanning electron microscope (SEM)</strong>: electron source, electron detector and converter, monitor. <strong>3D images, cell relief</strong>.</li><li>Medical uses of microscopy: cancer diagnosis, assisted reproduction (AMP), karyotype analysis.</li></ul>"
  },
  {
   "id": "s1",
   "title": "Preparing samples",
   "html": "<ul><li><strong>Smear (cytological) processing</strong> for tissues with free cells: blood, bone marrow, vaginal, oral, CSF, ascites. Sample, place on the slide, spread with another slide, dry, <strong>MGG stain</strong>.</li><li><strong>Histological processing</strong> for solid tissues (liver, skin, kidney): sampling (biopsy), <strong>fixation</strong> (Bouin liquid, keeps cells life-like, prevents lysis), <strong>inclusion</strong> (paraffin replaces water and hardens the tissue for cutting), <strong>microtomy</strong> (sections of 3 to 4 µm so light passes), <strong>staining</strong> (contrast).</li><li>Standard stains: <strong>HE</strong> (haematein: nucleus blue, eosin: cytoplasm pink) and <strong>HES</strong> (safran adds fibres in yellow, for fibrosis).</li></ul>"
  },
  {
   "id": "s2",
   "title": "Cell culture",
   "html": "<ul><li>Medical uses: <strong>karyotype</strong>, <strong>assisted reproduction (AMP)</strong>, <strong>drug testing (MAM)</strong>.</li><li>Five conditions: <strong>37 °C</strong> (incubator), <strong>neutral pH</strong> (5% CO₂), <strong>maximal sterility</strong> (laminar flow hood, UV lamp), <strong>nutrient medium</strong> (MEM, RPMI 1640), suitable single-use plastic containers.</li><li>Equipment: laminar flow hood, CO₂ incubator, microscope, containers.</li><li>Seven steps: remove living tissue, <strong>mechanical dissociation</strong> (scalpel, scissors), <strong>trypsinisation</strong>, <strong>cell counting</strong>, seeding in medium (10⁶ cells/10 mL), incubation in 5% CO₂, transfer to new tubes.</li></ul>"
  },
  {
   "id": "s3",
   "title": "Plasma membrane review",
   "html": "<ul><li>Lipids: <strong>phospholipids</strong> (glycerol, 2 fatty acids, phosphate, polar head such as choline, inositol, serine, ethanolamine) and <strong>cholesterol</strong> (limits permeability). Proteins: <strong>peripheral</strong> (G proteins, clathrin, SNARE) and <strong>integral</strong> (pumps, channels, carriers, permeases). Carbohydrates on the outside: cell coat, antigenic role. A fluid, asymmetric mosaic.</li><li>Small molecules cross by permeability (passive or active). Macromolecules by <strong>endocytosis and exocytosis</strong>.</li><li>Water: <strong>osmosis</strong> in all cells, <strong>filtration through aquaporins</strong> in kidney and vessels.</li><li><strong>MDR (ABC) pump</strong>: uses ATP, not specific, expels xenobiotics, causes resistance to chemotherapy and antibiotics.</li><li>Signalling: <strong>PKA</strong> (GPCR, adenylate cyclase, cAMP), <strong>PKC</strong> (GPCR, phospholipase C, DAG and IP3, Ca²⁺ from the SER), <strong>MAPK</strong> (growth factor, tyrosine kinase receptor dimerises, Ras, kinase cascade, proliferation). Ras is mutated in several cancers.</li><li>Adhesion: <strong>CAMs</strong> (cell-cell: selectins, ICAM, cadherins) and <strong>SAMs</strong> (cell-matrix: about 20 <strong>integrins</strong>).</li></ul>"
  }
 ],
 "exam": [
  "LM diagnosis, FM labelled, CM laser + pinhole, RM living cells, TEM organelles, SEM 3D.",
  "Smear: free cells, MGG. Histology: fixation, inclusion, section, staining.",
  "Bouin fixes, paraffin includes, HE stains.",
  "Culture: 37 °C, 5% CO₂, sterility, MEM, plastic.",
  "Culture steps: dissociation, trypsin, counting.",
  "PKA cAMP, PKC DAG/IP3, MAPK Ras."
 ],
 "mcqs": [
  {
   "q": "The fluorescence microscope has:",
   "options": [
    "A condenser",
    "An ocular",
    "An electron source",
    "A pinhole"
   ],
   "why": "UV lamp with glass condenser, objective and ocular.",
   "tags": [
    "microscopes"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-1/02.webp",
     "lec": "Cell biology tutorial 1",
     "n": 2
    },
    {
     "src": "files/slides/cellbio1-tutorial-1/03.webp",
     "lec": "Cell biology tutorial 1",
     "n": 3
    },
    {
     "src": "files/slides/cellbio1-tutorial-1/04.webp",
     "lec": "Cell biology tutorial 1",
     "n": 4
    }
   ],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Glass lens.",
    "Glass lens.",
    "Electron microscopes.",
    "Confocal microscope."
   ]
  },
  {
   "q": "The inverted microscope is used in medicine to observe:",
   "options": [
    "Living cells",
    "Cultured cells",
    "Cell ultrastructure",
    "Fluorescent labelled cells"
   ],
   "why": "It has a special objective below the stage.",
   "tags": [
    "microscopes"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-1/02.webp",
     "lec": "Cell biology tutorial 1",
     "n": 2
    },
    {
     "src": "files/slides/cellbio1-tutorial-1/03.webp",
     "lec": "Cell biology tutorial 1",
     "n": 3
    },
    {
     "src": "files/slides/cellbio1-tutorial-1/05.webp",
     "lec": "Cell biology tutorial 1",
     "n": 5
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
    "TEM.",
    "FM."
   ]
  },
  {
   "q": "The SEM gives:",
   "options": [
    "3D images",
    "Cell relief",
    "Organelles inside the cell",
    "Labelled cells"
   ],
   "why": "TEM shows organelles.",
   "tags": [
    "microscopes"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-1/02.webp",
     "lec": "Cell biology tutorial 1",
     "n": 2
    },
    {
     "src": "files/slides/cellbio1-tutorial-1/03.webp",
     "lec": "Cell biology tutorial 1",
     "n": 3
    },
    {
     "src": "files/slides/cellbio1-tutorial-1/06.webp",
     "lec": "Cell biology tutorial 1",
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
    "Yes.",
    "Yes.",
    "TEM.",
    "FM."
   ]
  },
  {
   "q": "Medical applications of microscopy include:",
   "options": [
    "Cancer diagnosis",
    "Assisted reproduction",
    "Karyotype analysis",
    "Blood pressure measurement"
   ],
   "why": "On the tutorial slide.",
   "tags": [
    "microscopes"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-1/07.webp",
     "lec": "Cell biology tutorial 1",
     "n": 7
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
    "No."
   ]
  },
  {
   "q": "The confocal microscope uses:",
   "options": [
    "A laser with a pinhole and photomultiplier",
    "A UV lamp only",
    "Magnetic lenses",
    "An electron detector"
   ],
   "why": "For precise labelling.",
   "tags": [
    "microscopes"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-1/02.webp",
     "lec": "Cell biology tutorial 1",
     "n": 2
    },
    {
     "src": "files/slides/cellbio1-tutorial-1/03.webp",
     "lec": "Cell biology tutorial 1",
     "n": 3
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "FM.",
    "EM.",
    "SEM."
   ]
  },
  {
   "q": "Which sample is processed as a smear?",
   "options": [
    "Blood",
    "Liver biopsy",
    "Skin biopsy",
    "Kidney biopsy"
   ],
   "why": "Free-cell tissues: blood, marrow, CSF, ascites.",
   "tags": [
    "smear"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-1/08.webp",
     "lec": "Cell biology tutorial 1",
     "n": 8
    },
    {
     "src": "files/slides/cellbio1-tutorial-1/09.webp",
     "lec": "Cell biology tutorial 1",
     "n": 9
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Histology.",
    "Histology.",
    "Histology."
   ]
  },
  {
   "q": "Fixation of a biopsy for light microscopy:",
   "options": [
    "Uses Bouin liquid",
    "Keeps cells life-like",
    "Prevents cell damage",
    "Uses paraffin"
   ],
   "why": "Paraffin is used for inclusion.",
   "tags": [
    "fixation"
   ],
   "level": "understanding",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-1/10.webp",
     "lec": "Cell biology tutorial 1",
     "n": 10
    },
    {
     "src": "files/slides/cellbio1-tutorial-1/12.webp",
     "lec": "Cell biology tutorial 1",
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
    "Yes.",
    "Yes.",
    "Yes.",
    "Inclusion."
   ]
  },
  {
   "q": "Inclusion for the light microscope:",
   "options": [
    "Prepares the biopsy for sectioning",
    "Uses paraffin",
    "Introduces contrast",
    "Uses Bouin liquid"
   ],
   "why": "Contrast comes from staining.",
   "tags": [
    "inclusion"
   ],
   "level": "understanding",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-1/10.webp",
     "lec": "Cell biology tutorial 1",
     "n": 10
    },
    {
     "src": "files/slides/cellbio1-tutorial-1/13.webp",
     "lec": "Cell biology tutorial 1",
     "n": 13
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
    "Staining.",
    "Fixation."
   ]
  },
  {
   "q": "In HE staining the nucleus is:",
   "options": [
    "Blue",
    "Pink",
    "Yellow",
    "Green"
   ],
   "why": "Cytoplasm pink. HES adds yellow fibres.",
   "tags": [
    "staining"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-1/10.webp",
     "lec": "Cell biology tutorial 1",
     "n": 10
    },
    {
     "src": "files/slides/cellbio1-tutorial-1/11.webp",
     "lec": "Cell biology tutorial 1",
     "n": 11
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Cytoplasm.",
    "Fibres in HES.",
    "No."
   ]
  },
  {
   "q": "Sections for light microscopy are about:",
   "options": [
    "3 to 4 µm thick",
    "1 mm thick",
    "100 µm thick",
    "0.01 µm thick"
   ],
   "why": "So light can pass.",
   "tags": [
    "section"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-1/10.webp",
     "lec": "Cell biology tutorial 1",
     "n": 10
    },
    {
     "src": "files/slides/cellbio1-tutorial-1/11.webp",
     "lec": "Cell biology tutorial 1",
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
  },
  {
   "q": "Cell culture needs:",
   "options": [
    "MEM medium",
    "A culture hood",
    "Culture containers",
    "Bouin liquid"
   ],
   "why": "Bouin and the microtome belong to histology.",
   "tags": [
    "culture"
   ],
   "level": "understanding",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-1/17.webp",
     "lec": "Cell biology tutorial 1",
     "n": 17
    },
    {
     "src": "files/slides/cellbio1-tutorial-1/20.webp",
     "lec": "Cell biology tutorial 1",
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
    "Yes.",
    "Yes.",
    "Yes.",
    "Histology."
   ]
  },
  {
   "q": "Among cell culture steps are:",
   "options": [
    "Trypsinisation",
    "Cell dissociation",
    "Cell counting",
    "Inclusion"
   ],
   "why": "Staining and inclusion are histology steps.",
   "tags": [
    "culture"
   ],
   "level": "understanding",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-1/19.webp",
     "lec": "Cell biology tutorial 1",
     "n": 19
    },
    {
     "src": "files/slides/cellbio1-tutorial-1/21.webp",
     "lec": "Cell biology tutorial 1",
     "n": 21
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
    "Histology."
   ]
  },
  {
   "q": "Medical applications of cell culture are:",
   "options": [
    "Karyotype",
    "Drug testing",
    "Assisted reproduction",
    "Cell structure diagnosis"
   ],
   "why": "On the slide.",
   "tags": [
    "culture"
   ],
   "level": "understanding",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-1/15.webp",
     "lec": "Cell biology tutorial 1",
     "n": 15
    },
    {
     "src": "files/slides/cellbio1-tutorial-1/22.webp",
     "lec": "Cell biology tutorial 1",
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
    "Yes.",
    "Yes.",
    "Light microscopy."
   ]
  },
  {
   "q": "Cell cultures are incubated at:",
   "options": [
    "37 °C with 5% CO₂",
    "4 °C",
    "25 °C without CO₂",
    "56 °C"
   ],
   "why": "CO₂ keeps the pH neutral.",
   "tags": [
    "culture"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-1/17.webp",
     "lec": "Cell biology tutorial 1",
     "n": 17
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
   "q": "Which is a peripheral membrane protein?",
   "options": [
    "Clathrin",
    "An ion channel",
    "A permease",
    "A Na⁺/K⁺ pump"
   ],
   "why": "Also G proteins and SNARE.",
   "tags": [
    "membrane"
   ],
   "level": "recall",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-1/30.webp",
     "lec": "Cell biology tutorial 1",
     "n": 30
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Integral.",
    "Integral.",
    "Integral."
   ]
  },
  {
   "q": "The MDR (ABC) pump:",
   "options": [
    "Uses ATP to expel many different xenobiotics",
    "Is specific to one drug",
    "Only exists in cancer cells",
    "Brings drugs into the cell"
   ],
   "why": "Causes resistance to chemotherapy and antibiotics.",
   "tags": [
    "MDR"
   ],
   "level": "understanding",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-1/37.webp",
     "lec": "Cell biology tutorial 1",
     "n": 37
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Not specific.",
    "Normal cells too.",
    "Expels."
   ]
  },
  {
   "q": "In the PKC pathway, phospholipase C produces:",
   "options": [
    "DAG and IP3",
    "cAMP",
    "Ras",
    "Cytochrome c"
   ],
   "why": "IP3 releases Ca²⁺ from the SER.",
   "tags": [
    "signalling"
   ],
   "level": "understanding",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-1/49.webp",
     "lec": "Cell biology tutorial 1",
     "n": 49
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "PKA pathway.",
    "MAPK.",
    "Apoptosis."
   ]
  },
  {
   "q": "Cell-matrix adhesion molecules are mainly:",
   "options": [
    "Integrins",
    "Cadherins",
    "Selectins",
    "ICAMs"
   ],
   "why": "SAMs.",
   "tags": [
    "adhesion"
   ],
   "level": "recall",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-1/50.webp",
     "lec": "Cell biology tutorial 1",
     "n": 50
    },
    {
     "src": "files/slides/cellbio1-tutorial-1/52.webp",
     "lec": "Cell biology tutorial 1",
     "n": 52
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Cell-cell.",
    "Cell-cell.",
    "Cell-cell."
   ]
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Microscope uses?",
   "back": "LM structure, FM labelled, CM precise labelled, RM living, TEM organelles, SEM 3D."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Smear processing?",
   "back": "Free cells, spread, MGG."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Histology steps?",
   "back": "Fixation, inclusion, section, staining."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "HE colours?",
   "back": "Nucleus blue, cytoplasm pink. HES fibres yellow."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Culture conditions?",
   "back": "37 °C, 5% CO₂, sterility, MEM, plastic."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Culture uses?",
   "back": "Karyotype, AMP, drug testing."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Signalling pathways?",
   "back": "PKA cAMP, PKC DAG/IP3/Ca²⁺, MAPK Ras."
  }
 ],
 "deeper": [],
 "resources": [],
 "checks": [],
 "sources": [],
 "verified": "15 Dec 2026",
 "examProfile": {
  "weight": 0,
  "target": 18,
  "styleNote": "Single-answer and choose-all questions on the slide content."
 }
};
SINA.lectures["cellbio1-practical-1"] = {
 "id": "cellbio1-practical-1",
 "subject": "cellbio1",
 "group": "Tutorials",
 "title": "Practical work 1: oral smear and onion epidermis",
 "sourceFile": "Practical Work 1: Cells observation under light microscope (Cell Biology, 2025)",
 "sourceUrl": "https://drive.google.com/file/d/1MgwE_xnNCMcB8_dimg76jG_X7AjVbQyD/view?usp=drivesdk",
 "buildNote": "<strong>Built from the practical work sheet.</strong> If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "The practical",
   "html": "<ul><li>Prepare, observe and draw under the light microscope two cell types: <strong>human oral (buccal) cells by smear</strong> and <strong>red onion epidermis</strong>. Compare them in a table and hand in an individual report.</li><li>Marks: oral smear 8/20, onion epidermis 8/20, comparison table 4/20.</li></ul>"
  },
  {
   "id": "s1",
   "title": "Observation 1: oral smear",
   "html": "<ul><li>Gently scrape the inside of the cheek with the pulp of the index finger. Put the cells in the centre of a slide.</li><li>Add <strong>one drop of Lugol</strong>. Lower a <strong>coverslip</strong> from one edge to avoid air bubbles, and remove remaining bubbles with paper towel.</li><li>Observe with the <strong>×10 objective</strong>. Draw a group of <strong>two cells</strong> in proportion. Label on the right: <strong>cell membrane, cytoplasm, nucleus</strong>. Write a full title and the magnification (<strong>G×100</strong>) under the drawing.</li></ul>"
  },
  {
   "id": "s2",
   "title": "Observation 2: onion epidermis",
   "html": "<ul><li>Peel a small piece (0.5 cm²) of epidermis from the <strong>concave side</strong> of a red onion with scalpel and forceps.</li><li>Lay it flat on the slide, internal side down, without folds, with a drop of Lugol, then the coverslip without bubbles.</li><li>Find a clear area with the ×10 objective and draw <strong>three cells</strong>. Use the <strong>×40 objective</strong> to see the <strong>pectocellulose cell wall</strong>.</li><li>Compare the two cell types: shape, size, membrane, nucleus position and shape, cell adhesion.</li></ul>"
  }
 ],
 "exam": [
  "Oral cells: smear. Onion: epidermis peel.",
  "Lugol stain, coverslip from one edge.",
  "×10 objective, drawing at G×100.",
  "Onion cells: pectocellulose wall at ×40."
 ],
 "mcqs": [
  {
   "q": "Oral cells are collected by:",
   "options": [
    "Gently scraping the inner cheek",
    "Taking a blood sample",
    "A skin biopsy",
    "Scraping the tongue with a scalpel"
   ],
   "why": "With the pulp of the index finger.",
   "tags": [
    "method"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-practical-1/01.webp",
     "lec": "Practical work 1",
     "n": 1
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
   "q": "The stain used in this practical is:",
   "options": [
    "Lugol",
    "MGG",
    "HE",
    "Eosin alone"
   ],
   "why": "One drop on each preparation.",
   "tags": [
    "method"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-practical-1/01.webp",
     "lec": "Practical work 1",
     "n": 1
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Blood smears.",
    "Histology.",
    "No."
   ]
  },
  {
   "q": "Why lower the coverslip from one edge?",
   "options": [
    "To avoid trapping air bubbles",
    "To spread the cells",
    "To fix the cells",
    "To stain the nucleus"
   ],
   "why": "Remaining bubbles are removed with paper towel.",
   "tags": [
    "method"
   ],
   "level": "understanding",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-practical-1/01.webp",
     "lec": "Practical work 1",
     "n": 1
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
   "q": "Observed with a ×10 objective, the magnification written under the drawing is:",
   "options": [
    "G×100",
    "G×10",
    "G×1000",
    "G×40"
   ],
   "why": "Objective ×10 times the ocular ×10.",
   "tags": [
    "drawing"
   ],
   "level": "understanding",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-practical-1/01.webp",
     "lec": "Practical work 1",
     "n": 1
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Objective only.",
    "No.",
    "No."
   ]
  },
  {
   "q": "Labels required on the oral cell drawing are:",
   "options": [
    "Cell membrane, cytoplasm and nucleus",
    "Cell wall and vacuole",
    "Chloroplasts",
    "Mitochondria and ribosomes"
   ],
   "why": "Placed on the right of the drawing.",
   "tags": [
    "drawing"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-practical-1/01.webp",
     "lec": "Practical work 1",
     "n": 1
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Plant cell.",
    "No.",
    "Not visible."
   ]
  },
  {
   "q": "Onion epidermis is taken from:",
   "options": [
    "The concave side of a red onion",
    "The root",
    "The outer dry skin",
    "The convex side only"
   ],
   "why": "About 0.5 cm².",
   "tags": [
    "onion"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-practical-1/02.webp",
     "lec": "Practical work 1",
     "n": 2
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
   "q": "Which structure is seen in onion cells but not in oral cells?",
   "options": [
    "A pectocellulose cell wall",
    "A nucleus",
    "Cytoplasm",
    "A cell membrane"
   ],
   "why": "Seen at ×40.",
   "tags": [
    "onion"
   ],
   "level": "understanding",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-practical-1/02.webp",
     "lec": "Practical work 1",
     "n": 2
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Both.",
    "Both.",
    "Both."
   ]
  },
  {
   "q": "The pectocellulose wall is identified with the:",
   "options": [
    "×40 objective",
    "×10 objective",
    "Naked eye",
    "Electron microscope"
   ],
   "why": "High power.",
   "tags": [
    "onion"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-practical-1/02.webp",
     "lec": "Practical work 1",
     "n": 2
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Used to find the area.",
    "No.",
    "No."
   ]
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Oral smear stain?",
   "back": "Lugol."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Drawing magnification with ×10 objective?",
   "back": "G×100."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Onion epidermis side?",
   "back": "Concave side of red onion."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Plant cell feature seen?",
   "back": "Pectocellulose wall, ×40."
  }
 ],
 "deeper": [],
 "resources": [],
 "checks": [],
 "sources": [],
 "verified": "15 Dec 2026",
 "examProfile": {
  "weight": 0,
  "target": 8,
  "styleNote": "Single-answer and choose-all questions on the slide content."
 }
};
SINA.lectures["cellbio1-tutorial-2"] = {
 "id": "cellbio1-tutorial-2",
 "subject": "cellbio1",
 "group": "Tutorials",
 "title": "Tutorial 2: cytoskeleton, organelles, cell cycle and nucleus",
 "sourceFile": "Tutorial 2: Cytoskeleton, Organelles, Nucleus (Cell Biology, Pr. Aboussaouira, 2025-26)",
 "sourceUrl": "https://drive.google.com/file/d/1CEX850BZqS7YWxNaEUE5GWCWt3AJ3QT2/view?usp=drivesdk",
 "buildNote": "<strong>Built from the tutorial summary tables.</strong> If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Cytoskeleton",
   "html": "<ul><li><strong>Actin microfilaments</strong>: under the membrane (cell cortex) and everywhere. Monomer <strong>G-actin</strong>. Nucleation by <strong>Arp</strong> (2 sites). F-actin is two chains of G-actin, polymerising with <strong>ATP</strong>. Roles: muscle contraction, cell shape, diapedesis, migration, <strong>contractile ring of mitosis</strong>, vesicle traffic, cytoplasmic streaming, <strong>microvilli</strong>. Partners: CapZ, myosins, severin, troponin, tropomyosin, filamin, fimbrin, α-actinin.</li><li><strong>Microtubules</strong>: from the <strong>centrosome</strong>. Dimer of <strong>α and β tubulin</strong>. Nucleation by <strong>γ-TuRC</strong> (13 sites), <strong>13 protofilaments</strong>, dimers joined with <strong>GTP</strong>. Roles: cell shape, migration, <strong>mitotic spindle</strong>, vesicle traffic, <strong>cilia, flagella, axons, centrosome</strong>. Partners: MAP2, <strong>dynein, kinesin</strong>.</li><li><strong>Intermediate filaments</strong>: around the nucleus and everywhere. Two roles: <strong>scaffold (shape) and mechanical resistance</strong>.</li></ul>"
  },
  {
   "id": "s1",
   "title": "Organelles at a glance",
   "html": "<ul><li><strong>RER</strong>: ribosomes, protein synthesis, dark (serous) look, flattened cisternae. <strong>SER</strong>: no ribosomes, light look, lipids, <strong>steroids</strong>, <strong>calcium</strong> storage, tubular cisternae.</li><li>Golgi: about 20 dictyosomes, 4 to 6 cisternae each, cis and trans faces. Lysosomes: pH 3 to 5, about 40 hydrolases. Endosomes fuse with lysosomes.</li><li>Peroxisome: oxidases and catalase, H₂O₂. Disorders: Zellweger, Refsum, rhizomelic chondrodysplasia.</li><li>Mitochondria: double membrane, cristae with ATP synthase, matrix with ribosomes and DNA. Respiration in 4 phases ending in oxidative phosphorylation.</li></ul>"
  },
  {
   "id": "s2",
   "title": "Cell cycle",
   "html": "<ul><li>Phases G1, S, G2, M. Three checkpoints: <strong>G1/S</strong> (start), <strong>G2/M</strong>, and <strong>in M</strong> (spindle).</li><li>Control molecules: <strong>p53, pRb, E2F</strong>, SPF, MPF.</li><li><strong>Cyclin/CDK pairs</strong>: G1: <strong>cyclin D/CDK4</strong>, <strong>cyclin D/CDK6</strong>, <strong>cyclin E/CDK2</strong>. S: <strong>cyclin A/CDK1</strong> and <strong>cyclin A/CDK2</strong>. G2/M: <strong>cyclin B/CDK1</strong>.</li><li>Activators: <strong>CDC25 (A, B, C)</strong>, Polo kinase, CAK. Inhibitors: <strong>p16, p21, p27, Wee1</strong>.</li></ul>"
  },
  {
   "id": "s3",
   "title": "Nucleus",
   "html": "<ul><li><strong>Nuclear envelope</strong>: double membrane with pores and pore complexes, <strong>lamina</strong> (lamins A, B, C; mutated lamin A causes <strong>progeria</strong>), ribosomes on the outer membrane, continuous with the RER.</li><li><strong>Chromatin</strong>: one DNA molecule with <strong>nucleosomes</strong> (pearl necklace). Gene expression.</li><li><strong>Nucleolus</strong>: fibrillar region with loops of rDNA from chromosomes <strong>13, 14, 15, 21, 22</strong>, and granular region with rRNA and ribosome subunits. <strong>Ribosome production</strong>.</li><li><strong>Cajal body</strong>: telomerases. <strong>Barr body</strong>: the inactive X in women.</li><li><strong>Import</strong>: proteins with an <strong>NLS</strong> bind <strong>α and β importins</strong>, cross the pore, and <strong>Ran-GTP</strong> separates them in the nucleus. <strong>Export</strong>: an <strong>NES</strong> binds <strong>exportin (CRM1)</strong> with Ran-GTP. Ran-GAP releases the cargo in the cytosol.</li></ul>"
  },
  {
   "id": "s4",
   "title": "Apoptosis and aging",
   "html": "<ul><li>Extrinsic: death factor (FasL, TNF, TRAIL), death receptor trimer, death domain (FADD, TRADD), <strong>caspase 8</strong>, then caspases 3, 6, 7, which cut actin, cyclins, lamins and adhesion proteins. Bcl-2 can stop death.</li><li>Intrinsic: stress, Bax makes mitochondria release <strong>cytochrome c</strong>, with Apaf-1 and procaspase 9 forming the <strong>apoptosome</strong>, caspase 9, then caspases 3, 6, 7.</li><li>Aging: ROS, telomere shortening, protein modifications. Defences: antioxidant enzymes, telomerase, HSPs, proteasomes.</li></ul>"
  }
 ],
 "exam": [
  "Actin: G-actin, ATP, Arp, contractile ring, microvilli.",
  "Microtubules: α/β tubulin, GTP, γ-TuRC, 13 protofilaments, spindle.",
  "IF: scaffold and resistance.",
  "SER: lipids, steroids, Ca²⁺.",
  "G1: cyclin D/CDK4-6, E/CDK2. G2/M: B/CDK1.",
  "Inhibitors p16, p21, p27, Wee1.",
  "Nucleolus: rDNA of 13, 14, 15, 21, 22.",
  "NLS + importins, NES + exportin, Ran-GTP."
 ],
 "mcqs": [
  {
   "q": "Actin filaments polymerise with:",
   "options": [
    "ATP",
    "GTP",
    "cAMP",
    "NADH"
   ],
   "why": "Microtubules use GTP.",
   "tags": [
    "actin"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-2/03.webp",
     "lec": "Cell biology tutorial 2",
     "n": 3
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Microtubules.",
    "No.",
    "No."
   ]
  },
  {
   "q": "Microtubules are nucleated by:",
   "options": [
    "γ-TuRC",
    "Arp",
    "Lamins",
    "Clathrin"
   ],
   "why": "13 protofilaments.",
   "tags": [
    "microtubules"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-2/03.webp",
     "lec": "Cell biology tutorial 2",
     "n": 3
    },
    {
     "src": "files/slides/cellbio1-tutorial-2/06.webp",
     "lec": "Cell biology tutorial 2",
     "n": 6
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Actin.",
    "Nuclear lamina.",
    "Coated vesicles."
   ]
  },
  {
   "q": "The contractile ring of cell division is made of:",
   "options": [
    "Actin microfilaments",
    "Microtubules",
    "Intermediate filaments",
    "Lamins"
   ],
   "why": "Microtubules make the spindle.",
   "tags": [
    "roles"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-2/03.webp",
     "lec": "Cell biology tutorial 2",
     "n": 3
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Spindle.",
    "Scaffold.",
    "Nucleus."
   ]
  },
  {
   "q": "Cilia and flagella are built from:",
   "options": [
    "Microtubules",
    "Actin",
    "Intermediate filaments",
    "Collagen"
   ],
   "why": "With dynein.",
   "tags": [
    "roles"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-2/03.webp",
     "lec": "Cell biology tutorial 2",
     "n": 3
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Microvilli.",
    "No.",
    "No."
   ]
  },
  {
   "q": "Intermediate filaments mainly provide:",
   "options": [
    "Scaffold and mechanical resistance",
    "Muscle contraction",
    "Mitotic spindle",
    "Vesicle traffic"
   ],
   "why": "Two roles.",
   "tags": [
    "IF"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-2/09.webp",
     "lec": "Cell biology tutorial 2",
     "n": 9
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Actin.",
    "Microtubules.",
    "Microtubules and actin."
   ]
  },
  {
   "q": "Which is a role of the smooth ER?",
   "options": [
    "Steroid synthesis and calcium storage",
    "Protein synthesis on ribosomes",
    "ATP synthesis",
    "Ribosome assembly"
   ],
   "why": "It also makes lipids.",
   "tags": [
    "SER"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-2/10.webp",
     "lec": "Cell biology tutorial 2",
     "n": 10
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "RER.",
    "Mitochondria.",
    "Nucleolus."
   ]
  },
  {
   "q": "The cyclin/CDK pair of G2/M is:",
   "options": [
    "Cyclin B/CDK1",
    "Cyclin D/CDK4",
    "Cyclin E/CDK2",
    "Cyclin A/CDK2"
   ],
   "why": "MPF.",
   "tags": [
    "cyclins"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-2/16.webp",
     "lec": "Cell biology tutorial 2",
     "n": 16
    },
    {
     "src": "files/slides/cellbio1-tutorial-2/19.webp",
     "lec": "Cell biology tutorial 2",
     "n": 19
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "G1.",
    "G1/S.",
    "S."
   ]
  },
  {
   "q": "Which cyclin/CDK acts in G1?",
   "options": [
    "Cyclin D/CDK4",
    "Cyclin B/CDK1",
    "Cyclin A/CDK1",
    "Cyclin B/CDK2"
   ],
   "why": "Also D/CDK6 and E/CDK2.",
   "tags": [
    "cyclins"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-2/16.webp",
     "lec": "Cell biology tutorial 2",
     "n": 16
    },
    {
     "src": "files/slides/cellbio1-tutorial-2/19.webp",
     "lec": "Cell biology tutorial 2",
     "n": 19
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "G2/M.",
    "S.",
    "No."
   ]
  },
  {
   "q": "Which is a CDK inhibitor?",
   "options": [
    "p21",
    "CDC25",
    "Polo kinase",
    "CAK"
   ],
   "why": "Also p16, p27, Wee1.",
   "tags": [
    "inhibitors"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-2/16.webp",
     "lec": "Cell biology tutorial 2",
     "n": 16
    },
    {
     "src": "files/slides/cellbio1-tutorial-2/20.webp",
     "lec": "Cell biology tutorial 2",
     "n": 20
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Activator.",
    "Activator.",
    "Activator."
   ]
  },
  {
   "q": "The three cell cycle checkpoints are at:",
   "options": [
    "G1/S, G2/M and within M",
    "G1, S and G2 only",
    "S/G2, M/G1 and G0",
    "Only G1/S"
   ],
   "why": "Controlled by p53 and pRb among others.",
   "tags": [
    "checkpoints"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-2/16.webp",
     "lec": "Cell biology tutorial 2",
     "n": 16
    },
    {
     "src": "files/slides/cellbio1-tutorial-2/17.webp",
     "lec": "Cell biology tutorial 2",
     "n": 17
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
   "q": "rDNA loops in the nucleolus come from chromosomes:",
   "options": [
    "13, 14, 15, 21 and 22",
    "1, 2 and 3",
    "X and Y",
    "17 and 18"
   ],
   "why": "The acrocentric chromosomes.",
   "tags": [
    "nucleolus"
   ],
   "level": "recall",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-2/21.webp",
     "lec": "Cell biology tutorial 2",
     "n": 21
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
   "q": "Progeria is due to a mutated:",
   "options": [
    "Lamin A",
    "Actin",
    "Tubulin",
    "Importin"
   ],
   "why": "Part of the nuclear lamina.",
   "tags": [
    "progeria"
   ],
   "level": "recall",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-2/21.webp",
     "lec": "Cell biology tutorial 2",
     "n": 21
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
   "q": "Nuclear import of a protein requires:",
   "options": [
    "An NLS and importins",
    "An NES and exportin",
    "A signal peptide and SRP",
    "Ubiquitin"
   ],
   "why": "Ran-GTP separates the cargo from importin in the nucleus.",
   "tags": [
    "import"
   ],
   "level": "understanding",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-2/21.webp",
     "lec": "Cell biology tutorial 2",
     "n": 21
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "Export.",
    "ER entry.",
    "Proteasome."
   ]
  },
  {
   "q": "The Barr body is:",
   "options": [
    "The inactive X chromosome in women",
    "The nucleolus",
    "A Cajal body",
    "A peroxisome"
   ],
   "why": "On the slide.",
   "tags": [
    "Barr"
   ],
   "level": "recall",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/cellbio1-tutorial-2/21.webp",
     "lec": "Cell biology tutorial 2",
     "n": 21
    }
   ],
   "followUps": {},
   "answer": 0,
   "notes": [
    "",
    "No.",
    "Telomerase.",
    "No."
   ]
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Actin vs microtubule nucleotide?",
   "back": "Actin ATP, microtubule GTP."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "MT nucleation?",
   "back": "γ-TuRC, 13 protofilaments."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Cyclin/CDK by phase?",
   "back": "G1: D/CDK4-6, E/CDK2. S: A/CDK1-2. G2/M: B/CDK1."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "CDK inhibitors?",
   "back": "p16, p21, p27, Wee1."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Nucleolus organisers?",
   "back": "Chromosomes 13, 14, 15, 21, 22."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Nuclear import?",
   "back": "NLS, α/β importins, Ran-GTP."
  }
 ],
 "deeper": [],
 "resources": [],
 "checks": [],
 "sources": [],
 "verified": "15 Dec 2026",
 "examProfile": {
  "weight": 0,
  "target": 14,
  "styleNote": "Single-answer and choose-all questions on the slide content."
 }
};
SINA.lectures["cellbio1-practice-mcqs"] = {
 "id": "cellbio1-practice-mcqs",
 "subject": "cellbio1",
 "group": "Tutorials",
 "title": "Cell biology practice MCQs: chapters 1 to 4",
 "sourceFile": "Total CMQ Cell Biology 25, with the Practice MCQs for Midterm, Self assessment chap1, Others CMQ Chap1, Others MCQs Midterm 2024 and Review Chap1 & 2 (Cell Biology, Pr. T. Aboussaouira, 2025)",
 "sourceUrl": "https://drive.google.com/file/d/1GcemnwJktFWLIad9d2HWPlhQdZ1FwTmM/view?usp=drivesdk",
 "buildNote": "<strong>A practice set built from Pr Aboussaouira's practice MCQ files.</strong> The files have no answer key. The questions are reworded so every option has a clear answer from the lectures, and each tells you how many to pick. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "How to use it",
   "html": "<ul><li>These questions follow the professor's own practice files for chapters 1 to 4: <strong>study methods</strong>, <strong>plasma membrane</strong>, <strong>cytoplasm and organelles</strong>, <strong>nucleus and cell cycle</strong>.</li><li>Most are <strong>choose-all</strong> questions, as in the exam. Check every option on its own.</li><li>Quick reminders: inverted microscope for living and cultured cells, TEM for organelles, SEM for 3D. Fixation with Bouin, inclusion in paraffin, HE and HES stains. Culture at 37 °C with 5% CO₂, trypsin to dissociate.</li><li>Membrane: passive transport follows the gradient (channels, permeases), active goes against it (pumps, ATP). MDR pump: ATP, not specific, xenobiotics. Endocytosis uses clathrin, exocytosis uses SNARE.</li><li>Cytoskeleton: actin (Rho, Rac, Cdc42), microtubules (tubulin, γ-TuRC, catastrophe), intermediate filaments typed by tissue: cytokeratin epithelia, desmin muscle, vimentin connective tissue, GFAP glia, neurofilaments neurons.</li></ul>"
  }
 ],
 "exam": [
  "Choose-all questions: judge each option.",
  "RM living cells, TEM organelles, SEM 3D.",
  "Passive: gradient. Active: pumps, ATP.",
  "IF by tissue: cytokeratin, desmin, vimentin, GFAP, neurofilaments.",
  "Interphase: G1, S, G2."
 ],
 "mcqs": [
  {
   "q": "The light microscope includes:",
   "options": [
    "A lamp with a condenser",
    "An ocular",
    "A modified objective",
    "A UV lamp"
   ],
   "why": "The inverted microscope has the modified objective, the fluorescence microscope the UV lamp.",
   "tags": [
    "microscopes"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/01.webp",
     "lec": "Cell biology practice MCQs",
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
    "Yes.",
    "Yes.",
    "Inverted microscope.",
    "Fluorescence microscope."
   ]
  },
  {
   "q": "The inverted microscope is used to observe:",
   "options": [
    "Cultured cells",
    "Living cells",
    "Cell ultrastructure",
    "Labelled cells"
   ],
   "why": "Ultrastructure needs the TEM.",
   "tags": [
    "microscopes"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/02.webp",
     "lec": "Cell biology practice MCQs",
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
    "Yes.",
    "Yes.",
    "TEM.",
    "Fluorescence."
   ]
  },
  {
   "q": "The TEM is used to observe:",
   "options": [
    "Organelles",
    "Cell ultrastructure",
    "Living cells",
    "3D cell relief"
   ],
   "why": "SEM gives 3D relief.",
   "tags": [
    "microscopes"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/03.webp",
     "lec": "Cell biology practice MCQs",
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
    "Yes.",
    "Yes.",
    "Samples are fixed.",
    "SEM."
   ]
  },
  {
   "q": "Fixation of a biopsy for light microscopy:",
   "options": [
    "Uses Bouin liquid",
    "Keeps cells life-like",
    "Replaces water by paraffin",
    "Uses MGG staining"
   ],
   "why": "Paraffin is inclusion, MGG is for smears.",
   "tags": [
    "histology"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/04.webp",
     "lec": "Cell biology practice MCQs",
     "n": 4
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
    "Inclusion.",
    "Smears."
   ]
  },
  {
   "q": "Inclusion for light microscopy:",
   "options": [
    "Prepares the biopsy for sectioning",
    "Uses paraffin",
    "Introduces contrast",
    "Uses Bouin liquid"
   ],
   "why": "Contrast is staining, Bouin is fixation.",
   "tags": [
    "histology"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/05.webp",
     "lec": "Cell biology practice MCQs",
     "n": 5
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
    "Staining.",
    "Fixation."
   ]
  },
  {
   "q": "Cell culture needs:",
   "options": [
    "MEM or RPMI 1640 medium",
    "A laminar flow hood",
    "Maximal sterility",
    "A permease to dissociate cells"
   ],
   "why": "Cells are dissociated by trypsin.",
   "tags": [
    "culture"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/06.webp",
     "lec": "Cell biology practice MCQs",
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
    "Yes.",
    "Yes.",
    "Yes.",
    "Trypsin."
   ]
  },
  {
   "q": "Cell culture involves:",
   "options": [
    "Trypsinisation",
    "Cell counting",
    "A CO₂ incubator",
    "A confocal microscope"
   ],
   "why": "An inverted microscope is used, not a confocal one.",
   "tags": [
    "culture"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/07.webp",
     "lec": "Cell biology practice MCQs",
     "n": 7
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
    "5% CO₂.",
    "No."
   ]
  },
  {
   "q": "Cell culture conditions include:",
   "options": [
    "A neutral pH",
    "Suitable culture containers",
    "Sufficient nutrient medium",
    "A temperature of 34 °C"
   ],
   "why": "37 °C.",
   "tags": [
    "culture"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/08.webp",
     "lec": "Cell biology practice MCQs",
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
    "Yes.",
    "37 °C."
   ]
  },
  {
   "q": "The plasma membrane is made of:",
   "options": [
    "Lipids",
    "Cholesterol",
    "Polysaccharides",
    "Free amino acids"
   ],
   "why": "Proteins, not free amino acids.",
   "tags": [
    "membrane"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/11.webp",
     "lec": "Cell biology practice MCQs",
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
    "Yes.",
    "Yes.",
    "Cell coat.",
    "No."
   ]
  },
  {
   "q": "Passive permeability:",
   "options": [
    "Follows the gradient",
    "Can use a permease",
    "Concerns ions",
    "Uses ATP"
   ],
   "why": "Facilitated diffusion uses permeases. No ATP.",
   "tags": [
    "passive"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/13.webp",
     "lec": "Cell biology practice MCQs",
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
    "Facilitated.",
    "Through channels.",
    "Active transport."
   ]
  },
  {
   "q": "Active permeability:",
   "options": [
    "Works against the gradient",
    "Uses pumps",
    "Uses ion channels",
    "Concerns macromolecules"
   ],
   "why": "Macromolecules use vesicles.",
   "tags": [
    "active"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/14.webp",
     "lec": "Cell biology practice MCQs",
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
    "Yes.",
    "Yes.",
    "Passive.",
    "Vesicular."
   ]
  },
  {
   "q": "The Na⁺/K⁺-ATPase:",
   "options": [
    "Consumes ATP",
    "Moves ions",
    "Is non-specific",
    "Uses the energy of the gradient"
   ],
   "why": "It is specific and creates the gradient.",
   "tags": [
    "pump"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/17.webp",
     "lec": "Cell biology practice MCQs",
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
    "Specific.",
    "It builds it."
   ]
  },
  {
   "q": "The MDR pump:",
   "options": [
    "Expels xenobiotics",
    "Consumes ATP",
    "Is specific to one drug",
    "Moves only lipids"
   ],
   "why": "Not specific.",
   "tags": [
    "MDR"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/18.webp",
     "lec": "Cell biology practice MCQs",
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
    "Yes.",
    "Yes.",
    "Not specific.",
    "No."
   ]
  },
  {
   "q": "Vesicular exchanges are:",
   "options": [
    "Endocytosis",
    "Exocytosis",
    "Osmosis",
    "Filtration"
   ],
   "why": "Osmosis and filtration are permeability.",
   "tags": [
    "vesicles"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/19.webp",
     "lec": "Cell biology practice MCQs",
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
    "Permeability.",
    "Permeability."
   ]
  },
  {
   "q": "Endocytosis involves:",
   "options": [
    "Clathrin",
    "Vesicles",
    "Aquaporins",
    "Permeases"
   ],
   "why": "Aquaporins and permeases are permeability.",
   "tags": [
    "endocytosis"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/20.webp",
     "lec": "Cell biology practice MCQs",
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
    "Yes.",
    "Yes.",
    "No.",
    "No."
   ]
  },
  {
   "q": "Exocytosis:",
   "options": [
    "Consumes ATP",
    "Uses SNARE proteins",
    "Releases saliva",
    "Moves gases"
   ],
   "why": "Gases cross by diffusion.",
   "tags": [
    "exocytosis"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/21.webp",
     "lec": "Cell biology practice MCQs",
     "n": 21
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
    "Secretion.",
    "No."
   ]
  },
  {
   "q": "The PKA pathway involves:",
   "options": [
    "A GPCR",
    "Adenylate cyclase",
    "cAMP",
    "A tyrosine kinase receptor"
   ],
   "why": "RTKs are MAPK.",
   "tags": [
    "signalling"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/24.webp",
     "lec": "Cell biology practice MCQs",
     "n": 24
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
    "MAPK."
   ]
  },
  {
   "q": "Cell-cell adhesion molecules (CAMs) include:",
   "options": [
    "Selectins",
    "Cadherins",
    "ICAMs",
    "Integrins"
   ],
   "why": "In the course, integrins are SAMs for the matrix.",
   "tags": [
    "adhesion"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/31.webp",
     "lec": "Cell biology practice MCQs",
     "n": 31
    },
    {
     "src": "files/slides/cellbio1-practice-mcqs/32.webp",
     "lec": "Cell biology practice MCQs",
     "n": 32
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
    "SAM."
   ]
  },
  {
   "q": "Small G proteins linked to the cytoskeleton are:",
   "options": [
    "Rho",
    "Rac",
    "Cdc42",
    "Ran"
   ],
   "why": "Ran works in nuclear transport.",
   "tags": [
    "cytoskeleton"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/37.webp",
     "lec": "Cell biology practice MCQs",
     "n": 37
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
    "Nucleus."
   ]
  },
  {
   "q": "Intermediate filament types by tissue:",
   "options": [
    "Cytokeratin in epithelia",
    "Desmin in muscle",
    "Vimentin in connective tissue",
    "GFAP in neurons"
   ],
   "why": "GFAP marks glial cells.",
   "tags": [
    "IF"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/39.webp",
     "lec": "Cell biology practice MCQs",
     "n": 39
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
    "Glia."
   ]
  },
  {
   "q": "Microtubules:",
   "options": [
    "Are made of tubulin",
    "Have protofilaments",
    "Depolymerise in catastrophe",
    "Form the contractile ring"
   ],
   "why": "The contractile ring is actin.",
   "tags": [
    "microtubules"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/40.webp",
     "lec": "Cell biology practice MCQs",
     "n": 40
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
    "13.",
    "Yes.",
    "Actin."
   ]
  },
  {
   "q": "The RER:",
   "options": [
    "Has flattened cisternae",
    "Carries ribosomes",
    "Is the site of protein synthesis",
    "Detoxifies xenobiotics"
   ],
   "why": "Detoxification is in the SER.",
   "tags": [
    "RER"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/45.webp",
     "lec": "Cell biology practice MCQs",
     "n": 45
    },
    {
     "src": "files/slides/cellbio1-practice-mcqs/46.webp",
     "lec": "Cell biology practice MCQs",
     "n": 46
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
    "SER."
   ]
  },
  {
   "q": "The lysosome:",
   "options": [
    "Is a spherical vesicle",
    "Contains lytic enzymes",
    "Contains catalase",
    "Contains oxidases"
   ],
   "why": "Catalase and oxidases are peroxisomal.",
   "tags": [
    "lysosome"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/48.webp",
     "lec": "Cell biology practice MCQs",
     "n": 48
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
    "Peroxisome.",
    "Peroxisome."
   ]
  },
  {
   "q": "The mitochondrial genome:",
   "options": [
    "Is circular DNA",
    "Has 5 to 10 copies per mitochondrion",
    "Codes about 10% of mitochondrial proteins",
    "Is inherited from the father"
   ],
   "why": "It is maternal.",
   "tags": [
    "mtDNA"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/52.webp",
     "lec": "Cell biology practice MCQs",
     "n": 52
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
    "Mother."
   ]
  },
  {
   "q": "The interphase nucleus contains:",
   "options": [
    "A nuclear envelope",
    "A nucleolus",
    "Chromatin",
    "Condensed chromosomes"
   ],
   "why": "Chromosomes condense in mitosis.",
   "tags": [
    "nucleus"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/54.webp",
     "lec": "Cell biology practice MCQs",
     "n": 54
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
    "Mitosis."
   ]
  },
  {
   "q": "The phases of interphase are:",
   "options": [
    "G1",
    "S",
    "G2",
    "Anaphase"
   ],
   "why": "Anaphase is mitosis.",
   "tags": [
    "cycle"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/58.webp",
     "lec": "Cell biology practice MCQs",
     "n": 58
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
    "Mitosis."
   ]
  },
  {
   "q": "The nuclear envelope:",
   "options": [
    "Has an outer membrane continuous with the RER",
    "Has an inner membrane lined by the lamina",
    "Exchanges molecules through pores",
    "Has no pores"
   ],
   "why": "Several thousand pores.",
   "tags": [
    "envelope"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/60.webp",
     "lec": "Cell biology practice MCQs",
     "n": 60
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
    "No."
   ]
  },
  {
   "q": "Factors of cell aging are:",
   "options": [
    "Protein glycation",
    "Oxidative stress",
    "Telomere shortening",
    "Telomerase activation"
   ],
   "why": "Telomerase protects.",
   "tags": [
    "aging"
   ],
   "level": "understanding",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-practice-mcqs/64.webp",
     "lec": "Cell biology practice MCQs",
     "n": 64
    },
    {
     "src": "files/slides/cellbio1-practice-mcqs/65.webp",
     "lec": "Cell biology practice MCQs",
     "n": 65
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
    "Defence."
   ]
  },
  {
   "q": "The inverted microscope includes:",
   "options": [
    "A light lamp",
    "Modified objectives",
    "An electron converter",
    "A vacuum pump"
   ],
   "why": "Electron converters and vacuum pumps belong to electron microscopes.",
   "tags": [
    "Midterm 2024"
   ],
   "level": "recall",
   "sec": "s0",
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Light microscope.",
    "Placed under the stage.",
    "Electron microscope.",
    "Electron microscope."
   ]
  },
  {
   "q": "Biopsy fixation for the light microscope uses:",
   "options": [
    "Bouin liquid",
    "Eosin",
    "Paraffin"
   ],
   "answer": 0,
   "why": "Eosin is a stain, paraffin is for inclusion.",
   "notes": [
    "",
    "Staining.",
    "Inclusion."
   ],
   "tags": [
    "Midterm 2024"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [],
   "followUps": {}
  },
  {
   "q": "The confocal microscope includes:",
   "options": [
    "An objective",
    "A photomultiplier",
    "A pinhole",
    "An electron beam",
    "A vacuum pump"
   ],
   "why": "It is a laser light microscope.",
   "tags": [
    "Midterm 2024"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/31.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 31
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
    "Detects the light.",
    "Removes out-of-focus light.",
    "Electron microscope.",
    "Electron microscope."
   ]
  },
  {
   "q": "The scanning electron microscope shows:",
   "options": [
    "3D images of cells",
    "Cell surface relief",
    "Organelles",
    "Living cultured cells"
   ],
   "why": "Organelles need the TEM, living cells the inverted microscope.",
   "tags": [
    "Midterm 2024"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/31.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 31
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
    "TEM.",
    "Inverted microscope."
   ]
  },
  {
   "q": "Steps of a blood smear include:",
   "options": [
    "Spreading blood on the slide",
    "Air drying",
    "MGG staining",
    "Paraffin embedding"
   ],
   "why": "Smears are not embedded.",
   "tags": [
    "Midterm 2024"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/36.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 36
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
    "May-Grünwald Giemsa.",
    "Biopsies only."
   ]
  },
  {
   "q": "HES staining of a section:",
   "options": [
    "Stains the cytoplasm pink",
    "Stains the nucleus blue",
    "Is a special stain"
   ],
   "why": "It is a routine stain.",
   "tags": [
    "Midterm 2024"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Eosin.",
    "Haematein.",
    "Routine."
   ]
  },
  {
   "q": "Cell culture needs:",
   "options": [
    "A nutrient medium",
    "37 °C",
    "A laminar flow hood",
    "An acidic pH",
    "Low sterility"
   ],
   "why": "Neutral pH and strict sterility.",
   "tags": [
    "Midterm 2024"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [],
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
    "Neutral.",
    "Strict."
   ]
  },
  {
   "q": "Cell culture steps include:",
   "options": [
    "Trypsinisation of the tissue",
    "Cell counting",
    "Adding culture medium",
    "Cell fixation",
    "PAS staining"
   ],
   "why": "Fixation and PAS are for dead tissue.",
   "tags": [
    "Midterm 2024"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/cellbio1-methods/55.webp",
     "lec": "Cell study methods: microscopy, histology and cell culture",
     "n": 55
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
    "Kills cells.",
    "Histology."
   ]
  },
  {
   "q": "The cell membrane contains:",
   "options": [
    "Phospholipids",
    "Carbohydrates",
    "Integral proteins",
    "Calcium",
    "Water"
   ],
   "why": "Lipids, proteins and the sugar coat.",
   "tags": [
    "Midterm 2024"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [],
   "followUps": {},
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "notes": [
    "Yes.",
    "Cell coat.",
    "Yes.",
    "Not a component.",
    "Not a component."
   ]
  },
  {
   "q": "Passive transport:",
   "options": [
    "Uses the gradient's energy",
    "Can use permeases",
    "Deforms the membrane",
    "Uses vesicles",
    "Uses an ATPase"
   ],
   "why": "Vesicles and ATPases are other mechanisms.",
   "tags": [
    "Midterm 2024"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [],
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Yes.",
    "Facilitated diffusion.",
    "Vesicular.",
    "Vesicular.",
    "Active."
   ]
  },
  {
   "q": "Active transport involves:",
   "options": [
    "ATP",
    "An ATPase",
    "Aquaporins"
   ],
   "why": "Aquaporins are passive.",
   "tags": [
    "Midterm 2024"
   ],
   "level": "recall",
   "sec": "s0",
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Yes.",
    "Pump.",
    "Passive."
   ]
  },
  {
   "q": "The Na⁺/K⁺-ATPase:",
   "options": [
    "Is phosphorylated and dephosphorylated",
    "Changes conformation",
    "Uses ATP",
    "Pushes K⁺ out of the cell",
    "Deforms the membrane"
   ],
   "why": "It brings 2 K⁺ in and sends 3 Na⁺ out.",
   "tags": [
    "Midterm 2024"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [],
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
    "K⁺ goes in.",
    "No."
   ]
  },
  {
   "q": "Exocytosis and endocytosis:",
   "options": [
    "Involve vesicles",
    "Deform the plasma membrane",
    "Concern small molecules",
    "Use pumps",
    "Use the gradient's energy"
   ],
   "why": "They move macromolecules and use ATP.",
   "tags": [
    "Midterm 2024"
   ],
   "level": "recall",
   "sec": "s0",
   "followUps": {},
   "answers": [
    0,
    1
   ],
   "multi": true,
   "notes": [
    "Yes.",
    "Yes.",
    "Macromolecules.",
    "No.",
    "ATP."
   ]
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "RM, TEM, SEM?",
   "back": "Living cells, organelles, 3D."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Passive vs active?",
   "back": "Gradient vs pumps and ATP."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Endocytosis vs exocytosis proteins?",
   "back": "Clathrin vs SNARE."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "IF markers?",
   "back": "Cytokeratin epithelia, desmin muscle, vimentin connective, GFAP glia, neurofilaments neurons."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Cytoskeleton G proteins?",
   "back": "Rho, Rac, Cdc42."
  }
 ],
 "deeper": [],
 "resources": [],
 "checks": [],
 "sources": [],
 "verified": "15 Dec 2026",
 "examProfile": {
  "weight": 0,
  "target": 41,
  "styleNote": "Single-answer and choose-all questions on the slide content."
 }
};
