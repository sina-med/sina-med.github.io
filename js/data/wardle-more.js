/* More Clinidle cases (5 December 2026): 10 for the 1st year, 7 for the 2nd year, after the existing ones. Same format as js/data/wardle.js. */
/* Answers for the 7 December fixes: steroid diabetes, the ascites tap and infected ascites, and a blood gas slip. */
(function (W) {
  W.lists.dx.push(["Secondary diabetes", ["steroid-induced diabetes", "diabetes from Cushing's", "secondary diabetes mellitus"], "Endocrine"], ["Spontaneous bacterial peritonitis", ["SBP", "infected ascites", "ascitic fluid infection"], "Digestive"]);
  W.attr.dx.v["Secondary diabetes"] = ["Endocrine", "Hormone excess", "Subacute"];
  W.attr.dx.v["Spontaneous bacterial peritonitis"] = ["Digestive", "Infective", "Acute"];
  W.lists.test.push(["Diagnostic paracentesis", ["paracentesis", "ascitic tap", "abdominal tap", "ascitic fluid analysis"], "Sample"]);
  W.attr.test.v["Diagnostic paracentesis"] = ["Sample", "Yes", "Abdomen"];
  W.slips.diar = ["BLOOD GAS · ARTERIAL", "Room air", [["pH", "7.28", "7.38–7.42", 1], ["PaCO₂", "28 mmHg", "37–43", 1], ["HCO₃⁻", "13 mmol/L", "24–28", 1]], "Collected 14:20"];
})(SINA.wardle);

SINA.wardle.tracks.y1.cases = SINA.wardle.tracks.y1.cases.concat([
 {
  "title": "Fell on her hand",
  "who": "Woman, 22",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "84"
   ],
   [
    "BP",
    "122/76"
   ],
   [
    "RR",
    "15"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.7"
   ]
  ],
  "line": "Fell on her outstretched hand while skating. Wrist pain on the thumb side; the X-ray looks normal.",
  "dx": "Scaphoid fracture",
  "outcome": "A repeat X-ray at two weeks showed the fracture. Cast for eight weeks; it healed.",
  "takeaways": [
   "Snuffbox tenderness after a fall on the hand is a scaphoid fracture until proven otherwise.",
   "The radial artery crosses the floor of the snuffbox.",
   "Blood enters the scaphoid distally, so the proximal pole can die.",
   "A dislocated lunate can press on the median nerve."
  ],
  "stages": [
   {
    "id": "b",
    "label": "Bone",
    "list": "bone",
    "q": "Which bone is broken?",
    "ev": "Pressing in the hollow at the base of her thumb is very painful.",
    "hints": [
     "The pain is on the radial side of the wrist.",
     "The hollow is bounded by thumb tendons.",
     "It is a carpal bone.",
     "Its floor is the hollow you press.",
     "The most commonly fractured carpal bone."
    ],
    "answer": "Scaphoid",
    "key": 3,
    "why": "Tenderness in the anatomical snuffbox after a fall on the outstretched hand points to the scaphoid, whose waist forms the floor of the snuffbox.",
    "contenders": [
     [
      "Scaphoid",
      "Floor of the snuffbox."
     ],
     [
      "Distal radius",
      "Tender above the wrist, often deformed."
     ],
     [
      "Lunate",
      "Centre of the wrist."
     ],
     [
      "Pisiform",
      "Ulnar side."
     ]
    ],
    "src": [
     [
      "anat1-hand-vessels-nerves",
      "Vascularisation and innervation of the hand",
      1
     ],
     [
      "anat1-upper-skeleton",
      "The skeleton of the upper limb",
      1
     ]
    ]
   },
   {
    "id": "s",
    "label": "Hollow",
    "list": "space",
    "q": "What is the hollow you pressed called?",
    "ev": "It deepens when she extends her thumb.",
    "hints": [
     "It lies on the back and radial side of the wrist.",
     "Extensor pollicis longus forms one border.",
     "Abductor pollicis longus and extensor pollicis brevis form the other.",
     "Snuff was once taken from it.",
     "The radial artery crosses its floor."
    ],
    "answer": "Anatomical snuffbox",
    "key": 3,
    "why": "The anatomical snuffbox lies between the tendons of extensor pollicis longus and of abductor pollicis longus with extensor pollicis brevis.",
    "contenders": [
     [
      "Anatomical snuffbox",
      "Between the thumb tendons."
     ],
     [
      "Carpal tunnel",
      "Front of the wrist, median nerve."
     ],
     [
      "Guyon's canal",
      "Ulnar side, ulnar nerve."
     ],
     [
      "Pulse groove",
      "Front, where you take the radial pulse."
     ]
    ],
    "src": [
     [
      "anat1-hand-vessels-nerves",
      "Vascularisation and innervation of the hand",
      1
     ]
    ]
   },
   {
    "id": "a",
    "label": "Artery",
    "list": "uartery",
    "q": "Which artery crosses its floor?",
    "ev": "You feel a pulse in the hollow.",
    "hints": [
     "It comes from the brachial artery.",
     "It runs on the lateral side of the forearm.",
     "It winds to the back of the wrist.",
     "It ends in the deep palmar arch.",
     "You take the pulse of the same artery at the front of the wrist."
    ],
    "answer": "Radial artery",
    "key": 4,
    "why": "The radial artery winds dorsally across the floor of the snuffbox before entering the palm to form the deep palmar arch.",
    "contenders": [
     [
      "Radial artery",
      "Crosses the snuffbox."
     ],
     [
      "Ulnar artery",
      "Medial side, Guyon's canal."
     ],
     [
      "Superficial palmar arch",
      "In the palm."
     ],
     [
      "Brachial artery",
      "Ends at the elbow."
     ]
    ],
    "src": [
     [
      "anat1-hand-vessels-nerves",
      "Vascularisation and innervation of the hand",
      1
     ]
    ]
   },
   {
    "id": "l",
    "label": "Neighbour",
    "list": "bone",
    "q": "Another fall: which carpal bone dislocates forward into the carpal tunnel?",
    "ev": "Months later, a new fall, and now her fingers tingle.",
    "hints": [
     "It sits next to the scaphoid.",
     "It is in the proximal row.",
     "Its name means moon-shaped.",
     "It articulates with the radius.",
     "It can tip forward into the carpal tunnel."
    ],
    "answer": "Lunate",
    "key": 2,
    "why": "The lunate is the carpal bone that dislocates anteriorly, into the carpal tunnel.",
    "contenders": [
     [
      "Lunate",
      "Moon-shaped, proximal row."
     ],
     [
      "Hamate",
      "Distal row, hook."
     ],
     [
      "Pisiform",
      "Sesamoid in flexor carpi ulnaris."
     ],
     [
      "Scaphoid",
      "Already broken."
     ]
    ],
    "src": [
     [
      "anat1-upper-skeleton",
      "The skeleton of the upper limb",
      1
     ]
    ]
   },
   {
    "id": "n",
    "label": "Nerve",
    "list": "nerve",
    "q": "Which nerve is squeezed?",
    "ev": "The tingling is in the thumb, index and middle finger.",
    "hints": [
     "It runs through the carpal tunnel.",
     "It supplies the thenar muscles.",
     "Its sensory area is the lateral three and a half fingers.",
     "It has a lateral and a medial root.",
     "It is the nerve of carpal tunnel syndrome."
    ],
    "answer": "Median nerve",
    "key": 4,
    "why": "A dislocated lunate narrows the carpal tunnel and compresses the median nerve.",
    "contenders": [
     [
      "Median nerve",
      "In the carpal tunnel."
     ],
     [
      "Ulnar nerve",
      "Guyon's canal, little finger."
     ],
     [
      "Radial nerve",
      "Back of the hand."
     ],
     [
      "Musculocutaneous nerve",
      "Ends in the forearm."
     ]
    ],
    "src": [
     [
      "anat1-hand-vessels-nerves",
      "Vascularisation and innervation of the hand",
      1
     ]
    ],
    "enrich": "The scaphoid's blood enters distally; a waist fracture can leave the proximal pole without blood (avascular necrosis)."
   }
  ],
  "n": 15
 },
 {
  "title": "Salty kisses",
  "who": "Girl, 3",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "118"
   ],
   [
    "BP",
    "95/60"
   ],
   [
    "RR",
    "32"
   ],
   [
    "SpO₂",
    "95%"
   ],
   [
    "T",
    "37.4"
   ]
  ],
  "line": "Repeated chest infections and greasy stools. She is small for her age, and her parents say her skin tastes salty. The parents are cousins.",
  "dx": "Cystic fibrosis",
  "outcome": "Sweat chloride was high. CFTR variants were found in both copies. Physiotherapy, enzymes and follow-up in a CF centre.",
  "takeaways": [
   "Cystic fibrosis is autosomal recessive (CFTR gene).",
   "Two carrier parents: 1 in 4 risk for each child.",
   "Related parents make recessive diseases more likely.",
   "Next-generation sequencing reads the whole gene."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "gdx",
    "q": "Which genetic disease?",
    "ev": "Her chest is noisy and her stools float.",
    "hints": [
     "It affects the lungs and the pancreas.",
     "Thick mucus blocks the airways and ducts.",
     "Sweat is too salty.",
     "A chloride channel does not work.",
     "The CFTR gene."
    ],
    "answer": "Cystic fibrosis",
    "key": 3,
    "why": "Lung infections, pancreatic insufficiency and salty sweat: a faulty CFTR chloride channel.",
    "contenders": [
     [
      "Cystic fibrosis",
      "Lungs, pancreas, sweat."
     ],
     [
      "Sickle cell disease",
      "Blood."
     ],
     [
      "Duchenne muscular dystrophy",
      "Muscle."
     ],
     [
      "Spinal muscular atrophy",
      "Muscle weakness."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ]
    ]
   },
   {
    "id": "i",
    "label": "Inheritance",
    "list": "inh",
    "q": "How is it inherited?",
    "ev": "Both parents are healthy.",
    "hints": [
     "Two healthy parents have an affected child.",
     "Boys and girls are affected equally.",
     "Each parent carries one faulty copy.",
     "The parents are related.",
     "Brothers and sisters can be affected; parents rarely."
    ],
    "answer": "Autosomal recessive",
    "key": 0,
    "why": "Healthy parents, both carriers, and both sexes affected: autosomal recessive.",
    "contenders": [
     [
      "Autosomal recessive",
      "Carriers are healthy."
     ],
     [
      "Autosomal dominant",
      "An affected parent."
     ],
     [
      "X-linked recessive",
      "Mostly boys."
     ],
     [
      "Mitochondrial",
      "From the mother to all children."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ]
    ]
   },
   {
    "id": "r",
    "label": "Risk",
    "list": "risk",
    "q": "What is the risk for their next child?",
    "ev": "They want another baby.",
    "hints": [
     "Both parents are carriers.",
     "Each passes the faulty copy half the time.",
     "One half times one half.",
     "Same for every pregnancy.",
     "One in four."
    ],
    "answer": "25%",
    "key": 4,
    "why": "Two carriers: 1/2 × 1/2 = 1/4 for an affected child, at each pregnancy.",
    "contenders": [
     [
      "25%",
      "Two carriers."
     ],
     [
      "50%",
      "A carrier child (1/2), or dominant."
     ],
     [
      "100%",
      "Two affected parents."
     ],
     [
      "0%",
      "No risk."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ]
    ]
   },
   {
    "id": "c",
    "label": "Concept",
    "list": "gconcept",
    "q": "Which family feature made a recessive disease more likely?",
    "ev": "The parents are first cousins.",
    "hints": [
     "They share a grandparent.",
     "They may share the same rare variant.",
     "It raises the chance that both are carriers.",
     "Recessive diseases are commoner in such families.",
     "Marriage between relatives."
    ],
    "answer": "Consanguinity",
    "key": 4,
    "why": "Related parents may carry the same variant from a common ancestor, so recessive diseases are commoner.",
    "contenders": [
     [
      "Consanguinity",
      "Related parents."
     ],
     [
      "De novo mutation",
      "New in the child."
     ],
     [
      "Incomplete penetrance",
      "Carrier of a dominant without signs."
     ],
     [
      "Genomic imprinting",
      "Parent of origin."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ]
    ]
   },
   {
    "id": "t",
    "label": "Test",
    "list": "gtest",
    "q": "Which test reads every base of the gene?",
    "ev": "The geneticist wants to know the exact variants.",
    "hints": [
     "It reads DNA base by base.",
     "It can read a panel of genes or the exome.",
     "It finds point mutations and small deletions.",
     "It does not see balanced rearrangements.",
     "Next-generation sequencing."
    ],
    "answer": "NGS",
    "key": 4,
    "why": "Sequencing finds the exact variants; a karyotype or microarray would miss single-base changes.",
    "contenders": [
     [
      "NGS",
      "Single base."
     ],
     [
      "Karyotype",
      "Whole chromosomes."
     ],
     [
      "Chromosomal microarray",
      "Copy number only."
     ],
     [
      "MLPA",
      "Exon deletions."
     ]
    ],
    "src": [
     [
      "genetics1-mutation",
      "Gene mutations",
      1
     ]
    ]
   }
  ],
  "n": 16
 },
 {
  "title": "Fell off the monkey bars",
  "who": "Boy, 7",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "120"
   ],
   [
    "BP",
    "100/62"
   ],
   [
    "RR",
    "22"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.9"
   ]
  ],
  "line": "Fell on his outstretched arm. His elbow is swollen and deformed. His hand is pale.",
  "dx": "Supracondylar fracture of the humerus with brachial artery and median nerve injury",
  "outcome": "Closed reduction and pinning; the pulse returned. The nerve recovered in three months.",
  "takeaways": [
   "The commonest elbow fracture in children.",
   "The brachial artery and median nerve lie just in front.",
   "Check the radial pulse and the hand before and after reduction.",
   "The anterior interosseous branch of the median nerve is often hit."
  ],
  "stages": [
   {
    "id": "b",
    "label": "Bone",
    "list": "bone",
    "q": "Where is the fracture?",
    "ev": "The X-ray shows a break just above the elbow joint.",
    "hints": [
     "The fracture is in the humerus.",
     "Above the condyles.",
     "The commonest elbow fracture in children.",
     "The distal fragment is pushed back.",
     "Just above the epicondyles."
    ],
    "answer": "Supracondylar humerus",
    "key": 4,
    "why": "A fall on an outstretched hand in a child: a supracondylar fracture of the humerus.",
    "contenders": [
     [
      "Supracondylar humerus",
      "Above the condyles."
     ],
     [
      "Olecranon",
      "Ulna, from a fall on the elbow."
     ],
     [
      "Radial head",
      "Adults, fall on the hand."
     ],
     [
      "Medial epicondyle",
      "Avulsion, ulnar nerve."
     ]
    ],
    "src": [
     [
      "anat1-upper-skeleton",
      "The skeleton of the upper limb",
      1
     ],
     [
      "anat1-cubital-fold",
      "The cubital fold (antecubital fossa)",
      1
     ]
    ]
   },
   {
    "id": "a",
    "label": "Artery",
    "list": "uartery",
    "q": "Which artery is at risk?",
    "ev": "His radial pulse is weak.",
    "hints": [
     "It runs in front of the elbow.",
     "It lies medial to the biceps tendon.",
     "It continues the axillary artery.",
     "It divides into radial and ulnar arteries.",
     "You put the stethoscope on it to take blood pressure."
    ],
    "answer": "Brachial artery",
    "key": 4,
    "why": "The brachial artery lies in front of the distal humerus and is stretched or trapped by the proximal fragment.",
    "contenders": [
     [
      "Brachial artery",
      "Front of the elbow."
     ],
     [
      "Profunda brachii",
      "Back of the arm."
     ],
     [
      "Radial artery",
      "Starts below the elbow."
     ],
     [
      "Superior ulnar collateral artery",
      "Runs with the ulnar nerve."
     ]
    ],
    "src": [
     [
      "anat1-cubital-fold",
      "The cubital fold (antecubital fossa)",
      1
     ]
    ]
   },
   {
    "id": "n",
    "label": "Nerve",
    "list": "nerve",
    "q": "Which nerve runs beside it?",
    "ev": "He cannot make an 'OK' sign.",
    "hints": [
     "It runs with the brachial artery.",
     "It lies medial to the artery at the elbow.",
     "Its anterior interosseous branch bends the thumb and index tips.",
     "It supplies the forearm flexors.",
     "It goes through the carpal tunnel."
    ],
    "answer": "Median nerve",
    "key": 3,
    "why": "The median nerve, beside the brachial artery, is the nerve most often injured in supracondylar fractures (its anterior interosseous branch).",
    "contenders": [
     [
      "Median nerve",
      "With the brachial artery."
     ],
     [
      "Ulnar nerve",
      "Behind the medial epicondyle."
     ],
     [
      "Radial nerve",
      "Lateral side."
     ],
     [
      "Musculocutaneous nerve",
      "Ends as a skin nerve."
     ]
    ],
    "src": [
     [
      "anat1-cubital-fold",
      "The cubital fold (antecubital fossa)",
      1
     ],
     [
      "anat1-arm",
      "The arm: compartments and brachial canal",
      1
     ]
    ]
   },
   {
    "id": "g",
    "label": "Groove",
    "list": "space",
    "q": "In which groove of the cubital fold do they run?",
    "ev": "You trace them over the elbow.",
    "hints": [
     "It is on the medial side of the biceps tendon.",
     "It holds the median nerve and the brachial artery.",
     "The ulnar nerve is not in it.",
     "The bicipital aponeurosis covers it.",
     "Medial bicipital."
    ],
    "answer": "Medial bicipital groove",
    "key": 4,
    "why": "The medial bicipital groove of the cubital fold holds the brachial artery and median nerve.",
    "contenders": [
     [
      "Medial bicipital groove",
      "Artery and median nerve."
     ],
     [
      "Lateral bicipital groove",
      "Radial nerve."
     ],
     [
      "Epicondylo-olecranon groove",
      "Ulnar nerve."
     ],
     [
      "Brachial canal",
      "Higher, in the arm."
     ]
    ],
    "src": [
     [
      "anat1-cubital-fold",
      "The cubital fold (antecubital fossa)",
      1
     ]
    ]
   },
   {
    "id": "m",
    "label": "Movement",
    "list": "move",
    "q": "If the median nerve were cut at the wrist instead, which movement would be lost?",
    "ev": "You think about the thenar muscles.",
    "hints": [
     "The thenar muscles would be paralysed.",
     "The thumb could not cross the palm.",
     "Opponens pollicis.",
     "Needed to pinch with the pulp.",
     "Touching the little finger with the thumb."
    ],
    "answer": "Thumb opposition",
    "key": 2,
    "why": "At the wrist the median nerve supplies the thenar muscles, so opposition is lost.",
    "contenders": [
     [
      "Thumb opposition",
      "Thenar muscles."
     ],
     [
      "Thumb adduction",
      "Ulnar nerve."
     ],
     [
      "Finger abduction",
      "Ulnar nerve."
     ],
     [
      "Wrist flexion",
      "Forearm muscles, supplied higher."
     ]
    ],
    "src": [
     [
      "anat1-hand-muscles",
      "Muscular compartments of the hand",
      1
     ]
    ],
    "enrich": "Volkmann ischaemic contracture is the feared late result of a missed arterial injury."
   }
  ],
  "n": 17
 },
 {
  "title": "Short and no periods",
  "who": "Girl, 15",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "76"
   ],
   [
    "BP",
    "138/88"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "She is much shorter than her classmates and has not started her periods. She has a broad chest and a low hairline.",
  "dx": "Turner syndrome (45,X with mosaicism)",
  "outcome": "Karyotype 45,X/46,XX. Growth hormone and oestrogen replacement; heart and kidneys checked.",
  "takeaways": [
   "Turner syndrome: one X missing, short stature, no puberty.",
   "A karyotype shows it.",
   "Mosaic forms are milder.",
   "An isochromosome Xq is another cause."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "gdx",
    "q": "Which chromosomal disorder?",
    "ev": "Her neck is webbed and her blood pressure is high in the arms.",
    "hints": [
     "Only girls have it.",
     "Short stature and no puberty.",
     "The ovaries are streaks.",
     "Coarctation of the aorta is linked.",
     "One sex chromosome is missing."
    ],
    "answer": "Turner syndrome",
    "key": 4,
    "why": "Short stature, no puberty, webbed neck and coarctation: Turner syndrome.",
    "contenders": [
     [
      "Turner syndrome",
      "45,X."
     ],
     [
      "Klinefelter syndrome",
      "Tall boys."
     ],
     [
      "Down syndrome",
      "Trisomy 21."
     ],
     [
      "Achondroplasia",
      "Short limbs, normal puberty."
     ]
    ],
    "src": [
     [
      "genetics1-chromosomal",
      "Chromosomal anomalies: detection and characterisation",
      1
     ]
    ]
   },
   {
    "id": "t",
    "label": "Test",
    "list": "gtest",
    "q": "Which test confirms it?",
    "ev": "You need to count her chromosomes.",
    "hints": [
     "It shows all chromosomes.",
     "Cells are stopped in metaphase.",
     "Bands are stained.",
     "It counts sex chromosomes.",
     "The oldest cytogenetic test."
    ],
    "answer": "Karyotype",
    "key": 4,
    "why": "A karyotype counts the chromosomes and shows a missing X.",
    "contenders": [
     [
      "Karyotype",
      "Whole genome, counts chromosomes."
     ],
     [
      "MLPA",
      "Exons."
     ],
     [
      "NGS",
      "Single bases."
     ],
     [
      "FISH",
      "Targeted probes."
     ]
    ],
    "src": [
     [
      "genetics1-chromosomal",
      "Chromosomal anomalies: detection and characterisation",
      1
     ]
    ]
   },
   {
    "id": "c",
    "label": "Change",
    "list": "chrom",
    "q": "What is the classic abnormality?",
    "ev": "The report says 45 chromosomes.",
    "hints": [
     "One chromosome is missing.",
     "It is a numerical change.",
     "Only one chromosome is involved.",
     "It is a loss.",
     "45,X."
    ],
    "answer": "Monosomy",
    "key": 4,
    "why": "45,X is a monosomy of the X chromosome.",
    "contenders": [
     [
      "Monosomy",
      "One chromosome missing."
     ],
     [
      "Free trisomy",
      "One extra."
     ],
     [
      "Interstitial deletion",
      "Part of a chromosome."
     ],
     [
      "Triploidy",
      "A whole set extra."
     ]
    ],
    "src": [
     [
      "genetics1-chromosomal",
      "Chromosomal anomalies: detection and characterisation",
      1
     ]
    ]
   },
   {
    "id": "m",
    "label": "Mixture",
    "list": "chrom",
    "q": "Some of her cells are 46,XX. What is that called?",
    "ev": "The lab counted 30 cells: 20 are 45,X and 10 are 46,XX.",
    "hints": [
     "Two cell lines in one person.",
     "The error happened after fertilisation.",
     "It makes the disease milder.",
     "Some cells normal, some not.",
     "Named after a pattern of tiles."
    ],
    "answer": "Mosaicism",
    "key": 4,
    "why": "Two cell lines in one person is mosaicism; it often explains a milder picture.",
    "contenders": [
     [
      "Mosaicism",
      "Two cell lines."
     ],
     [
      "Monosomy",
      "All cells."
     ],
     [
      "Free trisomy",
      "Extra chromosome."
     ],
     [
      "Balanced reciprocal translocation",
      "Exchanged pieces."
     ]
    ],
    "src": [
     [
      "genetics1-chromosomal",
      "Chromosomal anomalies: detection and characterisation",
      1
     ]
    ]
   },
   {
    "id": "i",
    "label": "Other cause",
    "list": "chrom",
    "q": "Another girl has 46,X,i(Xq). What is i(Xq)?",
    "ev": "She also has Turner syndrome.",
    "hints": [
     "One X has two long arms.",
     "The short arm is lost.",
     "The long arm is doubled.",
     "It forms by a wrong split of the centromere.",
     "Iso means equal: two identical arms."
    ],
    "answer": "Isochromosome",
    "key": 4,
    "why": "An isochromosome has two identical arms: loss of Xp and gain of Xq, enough to cause Turner syndrome.",
    "contenders": [
     [
      "Isochromosome",
      "Two identical arms."
     ],
     [
      "Ring chromosome",
      "Ends joined."
     ],
     [
      "Inversion",
      "A turned segment."
     ],
     [
      "Duplication",
      "One part doubled."
     ]
    ],
    "src": [
     [
      "genetics1-chromosomal",
      "Chromosomal anomalies: detection and characterisation",
      1
     ]
    ]
   }
  ],
  "n": 18
 },
 {
  "title": "Pale and breathless on the stairs",
  "who": "Man, 64",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "98"
   ],
   [
    "BP",
    "128/74"
   ],
   [
    "RR",
    "18"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "36.6"
   ]
  ],
  "line": "Three months of tiredness and breathlessness on the stairs. He has lost 4 kg. No bleeding he has noticed.",
  "dx": "Iron-deficiency anaemia from a colon cancer",
  "outcome": "Colonoscopy found a caecal cancer. Surgery, then oral iron.",
  "takeaways": [
   "Microcytic anaemia with low ferritin is iron deficiency.",
   "In an older man, look for blood loss from the gut.",
   "Colonoscopy, even without visible bleeding.",
   "Replace the iron, but treat the cause."
  ],
  "stages": [
   {
    "id": "t",
    "label": "First test",
    "list": "test",
    "q": "Which test first?",
    "ev": "His conjunctivae are pale.",
    "hints": [
     "It counts red cells.",
     "It gives haemoglobin.",
     "It gives the cell size (MCV).",
     "A cheap blood test.",
     "The first test for any anaemia."
    ],
    "answer": "Blood count",
    "key": 4,
    "why": "A blood count confirms anaemia and gives the MCV that guides the search.",
    "contenders": [
     [
      "Blood count",
      "Haemoglobin and MCV."
     ],
     [
      "Liver tests",
      "Liver."
     ],
     [
      "Electrolytes",
      "Salts."
     ],
     [
      "ECG",
      "Heart."
     ]
    ],
    "src": [
     [
      "hemato1-cbc",
      "The complete blood count",
      1
     ]
    ]
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Haemoglobin 8.9 g/dL, MCV 71 fL, ferritin 6 µg/L. Which anaemia?",
    "ev": "The cells are small and pale.",
    "hints": [
     "The anaemia is microcytic.",
     "And hypochromic.",
     "Ferritin is very low.",
     "Stores are empty.",
     "The commonest anaemia in the world."
    ],
    "answer": "Iron-deficiency anaemia",
    "key": 2,
    "why": "Microcytic, hypochromic anaemia with low ferritin: iron deficiency.",
    "contenders": [
     [
      "Iron-deficiency anaemia",
      "Low ferritin."
     ],
     [
      "Pernicious anaemia",
      "Large cells."
     ],
     [
      "Haemolytic anaemia",
      "Normal size, high reticulocytes."
     ],
     [
      "Chronic kidney disease",
      "Normocytic."
     ]
    ],
    "src": [
     [
      "hemato1-iron",
      "Iron metabolism",
      1
     ],
     [
      "hemato1-anaemias",
      "Anaemias",
      1
     ]
    ]
   },
   {
    "id": "c",
    "label": "Cause",
    "list": "test",
    "q": "Which test looks for the cause?",
    "ev": "He eats well and has no heavy periods to explain it.",
    "hints": [
     "In a man, iron is lost, not lacking.",
     "From the gut.",
     "Often hidden bleeding.",
     "From the right colon in particular.",
     "A camera through the anus."
    ],
    "answer": "Colonoscopy",
    "key": 3,
    "why": "Iron deficiency in an older man means gut blood loss until proven otherwise: colonoscopy (and upper endoscopy).",
    "contenders": [
     [
      "Colonoscopy",
      "Looks at the colon."
     ],
     [
      "Barium swallow",
      "Oesophagus only."
     ],
     [
      "Chest X-ray",
      "Lungs."
     ],
     [
      "Abdominal ultrasound",
      "Misses the bowel lining."
     ]
    ],
    "src": [
     [
      "hemato1-iron",
      "Iron metabolism",
      1
     ]
    ]
   },
   {
    "id": "x",
    "label": "Finding",
    "list": "dx",
    "q": "What did the colonoscopy show?",
    "ev": "A bleeding mass in the caecum.",
    "hints": [
     "It bleeds slowly and silently.",
     "Right-sided tumours rarely block the bowel.",
     "Weight loss.",
     "Age over 50.",
     "Biopsy: adenocarcinoma."
    ],
    "answer": "Colorectal cancer",
    "key": 4,
    "why": "A right-sided colon cancer bleeds slowly and often shows only as iron-deficiency anaemia.",
    "contenders": [
     [
      "Colorectal cancer",
      "Bleeding mass."
     ],
     [
      "Haemorrhoids",
      "Bright blood, low down."
     ],
     [
      "Diverticular disease",
      "Left colon, sudden bleeding."
     ],
     [
      "Inflammatory bowel disease",
      "Young, diarrhoea."
     ]
    ],
    "src": [
     [
      "hemato1-iron",
      "Iron metabolism",
      1
     ]
    ]
   },
   {
    "id": "r",
    "label": "Replace",
    "list": "gdrug",
    "q": "What replaces the iron while he waits for surgery?",
    "ev": "The surgeon asks you to correct the anaemia.",
    "hints": [
     "Taken by mouth.",
     "Best on an empty stomach.",
     "Stools turn black.",
     "Ferrous sulphate.",
     "Iron tablets."
    ],
    "answer": "Oral iron",
    "key": 4,
    "why": "Oral iron refills the stores; the cause still has to be treated.",
    "contenders": [
     [
      "Oral iron",
      "Refills stores."
     ],
     [
      "IV proton pump inhibitor",
      "For a bleeding ulcer."
     ],
     [
      "Aspirin",
      "Worsens bleeding."
     ],
     [
      "Oral antacid",
      "Reduces iron absorption."
     ]
    ],
    "src": [
     [
      "hemato1-iron",
      "Iron metabolism",
      1
     ]
    ]
   }
  ],
  "n": 19
 },
 {
  "title": "Can't lift his fingers",
  "who": "Man, 35",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "82"
   ],
   [
    "BP",
    "130/80"
   ],
   [
    "RR",
    "15"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Fell off a ladder onto his elbow. Swelling on the outer side of the elbow. He can lift his wrist but not his fingers.",
  "dx": "Radial head fracture with posterior interosseous nerve injury",
  "outcome": "The fracture was fixed; finger extension returned in four months.",
  "takeaways": [
   "The deep branch of the radial nerve winds around the radial neck through supinator.",
   "It supplies the finger extensors, not the wrist extensors that act first.",
   "Wrist extension is spared: ECRL is supplied above the split.",
   "No sensory loss: the deep branch is motor."
  ],
  "stages": [
   {
    "id": "b",
    "label": "Bone",
    "list": "bone",
    "q": "Which bone is broken?",
    "ev": "The pain is worse when he turns his forearm.",
    "hints": [
     "Lateral side of the elbow.",
     "It turns during pronation and supination.",
     "It sits in the annular ligament.",
     "The top of the radius.",
     "Its disc-shaped top."
    ],
    "answer": "Radial head",
    "key": 4,
    "why": "A fall on the elbow or hand with lateral pain on rotation: radial head fracture.",
    "contenders": [
     [
      "Radial head",
      "Turns in the annular ligament."
     ],
     [
      "Olecranon",
      "Back of the elbow."
     ],
     [
      "Lateral epicondyle",
      "Humerus."
     ],
     [
      "Supracondylar humerus",
      "Children."
     ]
    ],
    "src": [
     [
      "anat1-cubital-fold",
      "The cubital fold (antecubital fossa)",
      1
     ],
     [
      "anat1-upper-skeleton",
      "The skeleton of the upper limb",
      1
     ]
    ]
   },
   {
    "id": "n",
    "label": "Nerve",
    "list": "nerve",
    "q": "Which nerve is injured?",
    "ev": "No numbness anywhere.",
    "hints": [
     "It winds around the neck of the radius.",
     "It is purely motor.",
     "It passes through supinator.",
     "It is a branch of the radial nerve.",
     "Also called the posterior interosseous nerve."
    ],
    "answer": "Deep branch of the radial nerve",
    "key": 2,
    "why": "The deep (posterior interosseous) branch winds through supinator around the radial neck and is purely motor.",
    "contenders": [
     [
      "Deep branch of the radial nerve",
      "Motor, through supinator."
     ],
     [
      "Radial nerve",
      "Would cause wrist drop and numbness."
     ],
     [
      "Ulnar nerve",
      "Medial side."
     ],
     [
      "Median nerve",
      "Front of the elbow."
     ]
    ],
    "src": [
     [
      "anat1-forearm",
      "Topographic anatomy of the forearm",
      1
     ]
    ]
   },
   {
    "id": "m",
    "label": "Muscle",
    "list": "muscle",
    "q": "Which muscle does it pass through?",
    "ev": "The surgeon sees the nerve disappear into a muscle.",
    "hints": [
     "It wraps around the radius.",
     "It turns the palm up.",
     "It is in the back of the forearm.",
     "Deep, near the elbow.",
     "Its name is its action."
    ],
    "answer": "Supinator",
    "key": 4,
    "why": "The deep branch enters supinator (arcade of Frohse) and winds around the radius.",
    "contenders": [
     [
      "Supinator",
      "The nerve passes through it."
     ],
     [
      "Pronator teres",
      "Median nerve passes through it."
     ],
     [
      "Brachioradialis",
      "Covers the radial nerve."
     ],
     [
      "Flexor carpi ulnaris",
      "Ulnar nerve passes through it."
     ]
    ],
    "src": [
     [
      "anat1-forearm",
      "Topographic anatomy of the forearm",
      1
     ]
    ]
   },
   {
    "id": "l",
    "label": "Lost",
    "list": "move",
    "q": "Which movement is lost?",
    "ev": "He tries to straighten his fingers.",
    "hints": [
     "The extensors of the fingers are paralysed.",
     "Extensor digitorum.",
     "The nerve reaches them after the split.",
     "He can still flex his fingers.",
     "Straightening at the knuckles."
    ],
    "answer": "Finger extension",
    "key": 4,
    "why": "The deep branch supplies extensor digitorum and the thumb extensors: finger extension is lost.",
    "contenders": [
     [
      "Finger extension",
      "Extensor digitorum."
     ],
     [
      "Finger flexion",
      "Median and ulnar."
     ],
     [
      "Elbow flexion",
      "Musculocutaneous."
     ],
     [
      "Thumb opposition",
      "Median."
     ]
    ],
    "src": [
     [
      "anat1-forearm",
      "Topographic anatomy of the forearm",
      1
     ]
    ]
   },
   {
    "id": "k",
    "label": "Kept",
    "list": "move",
    "q": "Why can he still lift his wrist?",
    "ev": "His wrist goes up, a little to the radial side.",
    "hints": [
     "Extensor carpi radialis longus is supplied above the elbow.",
     "By the radial nerve itself.",
     "Before it divides.",
     "So the wrist deviates radially as it lifts.",
     "Wrist drop is absent."
    ],
    "answer": "Wrist extension",
    "key": 0,
    "why": "Extensor carpi radialis longus gets its branch from the radial nerve before the split, so the wrist still extends (with radial deviation).",
    "contenders": [
     [
      "Wrist extension",
      "ECRL is spared."
     ],
     [
      "Wrist flexion",
      "Never affected here."
     ],
     [
      "Supination",
      "Biceps still works."
     ],
     [
      "Elbow extension",
      "Triceps, supplied in the arm."
     ]
    ],
    "src": [
     [
      "anat1-forearm",
      "Topographic anatomy of the forearm",
      1
     ]
    ]
   }
  ],
  "n": 20
 },
 {
  "title": "Found asleep after the party",
  "who": "Man, 19",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "64"
   ],
   [
    "BP",
    "110/70"
   ],
   [
    "RR",
    "6"
   ],
   [
    "SpO₂",
    "88%"
   ],
   [
    "T",
    "36.1"
   ]
  ],
  "line": "Friends found him very drowsy after taking pills at a party. Pinpoint pupils, slow shallow breathing.",
  "dx": "Acute respiratory acidosis from opioid overdose",
  "outcome": "Naloxone and oxygen; his breathing and blood gas were normal in two hours.",
  "takeaways": [
   "Slow breathing keeps CO₂ in: respiratory acidosis.",
   "Acute: HCO₃⁻ barely changes.",
   "The kidneys compensate over days.",
   "Haemoglobin buffers carbonic acid in red cells."
  ],
  "stages": [
   {
    "id": "g",
    "label": "Gas",
    "list": "gas",
    "q": "pH 7.21, PaCO₂ 68 mmHg, HCO₃⁻ 26 mmol/L. Which disorder?",
    "ev": "The gas was taken at once.",
    "hints": [
     "pH is low.",
     "PaCO₂ is high.",
     "HCO₃⁻ is still normal.",
     "So the lungs caused it.",
     "And there was no time to compensate."
    ],
    "answer": "Acute respiratory acidosis",
    "key": 3,
    "why": "Low pH with high PaCO₂ and normal HCO₃⁻: acute respiratory acidosis.",
    "contenders": [
     [
      "Acute respiratory acidosis",
      "High CO₂, normal HCO₃⁻."
     ],
     [
      "Compensated respiratory acidosis",
      "HCO₃⁻ would be high."
     ],
     [
      "Metabolic acidosis",
      "HCO₃⁻ low."
     ],
     [
      "Mixed acidosis",
      "HCO₃⁻ low too."
     ]
    ],
    "src": [
     [
      "physics1-acid-base",
      "Acid-base balance",
      1
     ]
    ]
   },
   {
    "id": "b",
    "label": "Buffer",
    "list": "buffer",
    "q": "Which buffer takes up most of the extra carbonic acid?",
    "ev": "CO₂ cannot be buffered by bicarbonate itself.",
    "hints": [
     "It is a non-bicarbonate buffer.",
     "It sits in red cells.",
     "It also carries oxygen.",
     "Its histidine groups take H⁺.",
     "Deoxygenated, it buffers better."
    ],
    "answer": "Haemoglobin",
    "key": 3,
    "why": "Carbonic acid cannot be buffered by its own pair; haemoglobin in red cells is the main buffer for respiratory acidosis.",
    "contenders": [
     [
      "Haemoglobin",
      "Red cells."
     ],
     [
      "Bicarbonate",
      "Cannot buffer carbonic acid."
     ],
     [
      "Phosphate",
      "Mainly cells and urine."
     ],
     [
      "Ammonia",
      "Urine."
     ]
    ],
    "src": [
     [
      "physics1-acid-base",
      "Acid-base balance",
      1
     ]
    ]
   },
   {
    "id": "o",
    "label": "Organ",
    "list": "organ",
    "q": "If it lasted days, which organ would compensate?",
    "ev": "Think of a COPD patient who keeps a high CO₂.",
    "hints": [
     "It keeps more bicarbonate.",
     "It excretes more H⁺.",
     "Slowly, over days.",
     "Ammonia helps.",
     "Not the lungs: they caused it."
    ],
    "answer": "Kidneys",
    "key": 4,
    "why": "The kidneys compensate a respiratory acidosis by keeping bicarbonate and excreting acid, over days.",
    "contenders": [
     [
      "Kidneys",
      "Hours to days."
     ],
     [
      "Lungs",
      "They cause it."
     ],
     [
      "Blood buffers",
      "Seconds; not compensation."
     ],
     [
      "Liver",
      "Minor role."
     ]
    ],
    "src": [
     [
      "physics1-acid-base",
      "Acid-base balance",
      1
     ]
    ]
   },
   {
    "id": "c",
    "label": "Chronic",
    "list": "gas",
    "q": "pH 7.36, PaCO₂ 60 mmHg, HCO₃⁻ 33 mmol/L in a COPD patient. Which disorder?",
    "ev": "A different patient, stable for months.",
    "hints": [
     "pH is almost normal.",
     "PaCO₂ is high.",
     "HCO₃⁻ is high too.",
     "The kidneys have caught up.",
     "Chronic."
    ],
    "answer": "Compensated respiratory acidosis",
    "key": 3,
    "why": "High CO₂ with a high HCO₃⁻ and a near-normal pH: compensated respiratory acidosis.",
    "contenders": [
     [
      "Compensated respiratory acidosis",
      "HCO₃⁻ raised."
     ],
     [
      "Metabolic alkalosis",
      "pH high."
     ],
     [
      "Acute respiratory acidosis",
      "HCO₃⁻ normal."
     ],
     [
      "Mixed alkalosis",
      "pH high."
     ]
    ],
    "src": [
     [
      "physics1-acid-base",
      "Acid-base balance",
      1
     ]
    ]
   },
   {
    "id": "r",
    "label": "Recovery",
    "list": "organ",
    "q": "Naloxone works and he breathes fast. Which organ corrects his pH within minutes?",
    "ev": "His breathing returns.",
    "hints": [
     "It blows off CO₂.",
     "Fast.",
     "It acts on PCO₂.",
     "Driven by the respiratory centre.",
     "Breathing."
    ],
    "answer": "Lungs",
    "key": 0,
    "why": "Once breathing recovers, the lungs blow off CO₂ in minutes.",
    "contenders": [
     [
      "Lungs",
      "Minutes."
     ],
     [
      "Kidneys",
      "Days."
     ],
     [
      "Bone",
      "Days or more."
     ],
     [
      "Liver",
      "Minor."
     ]
    ],
    "src": [
     [
      "physics1-acid-base",
      "Acid-base balance",
      1
     ]
    ]
   }
  ],
  "n": 21
 },
 {
  "title": "Floppy and always hungry",
  "who": "Boy, 4",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "100"
   ],
   [
    "BP",
    "98/60"
   ],
   [
    "RR",
    "22"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Very floppy as a newborn and fed poorly. Now he eats all the time and is obese. Small hands, learning delay.",
  "dx": "Prader-Willi syndrome (paternal 15q11-q13 deletion)",
  "outcome": "Methylation test and FISH confirmed it. Diet control, growth hormone, follow-up.",
  "takeaways": [
   "Prader-Willi: loss of the paternal 15q11-q13.",
   "Angelman: loss of the maternal copy.",
   "Imprinting: parent of origin matters.",
   "Most are interstitial deletions."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "gdx",
    "q": "Which syndrome?",
    "ev": "A floppy baby, then a hungry, obese child.",
    "hints": [
     "Low tone at birth.",
     "Poor feeding as a baby.",
     "Then constant hunger.",
     "Small hands and feet, small genitals.",
     "Chromosome 15, from the father."
    ],
    "answer": "Prader-Willi syndrome",
    "key": 2,
    "why": "Neonatal hypotonia followed by hyperphagia and obesity: Prader-Willi syndrome.",
    "contenders": [
     [
      "Prader-Willi syndrome",
      "Hungry, obese."
     ],
     [
      "Angelman syndrome",
      "Happy, seizures."
     ],
     [
      "Down syndrome",
      "Trisomy 21."
     ],
     [
      "Fragile X syndrome",
      "Long face, large ears."
     ]
    ],
    "src": [
     [
      "genetics1-chromosomal",
      "Chromosomal anomalies: detection and characterisation",
      1
     ]
    ]
   },
   {
    "id": "c",
    "label": "Concept",
    "list": "gconcept",
    "q": "Why does it matter which parent the deletion came from?",
    "ev": "The same deletion from the mother gives another disease.",
    "hints": [
     "Some genes are silenced on one parental copy.",
     "The silencing is by methylation.",
     "Only the paternal copy of these genes works.",
     "Parent of origin decides.",
     "Imprinting."
    ],
    "answer": "Genomic imprinting",
    "key": 4,
    "why": "In 15q11-q13 some genes work only on the paternal copy and others only on the maternal: genomic imprinting.",
    "contenders": [
     [
      "Genomic imprinting",
      "Parent of origin."
     ],
     [
      "Pleiotropy",
      "One gene, many effects."
     ],
     [
      "Incomplete penetrance",
      "Gene present, no disease."
     ],
     [
      "Germline mosaicism",
      "Several affected sibs."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ]
    ]
   },
   {
    "id": "t",
    "label": "Test",
    "list": "gtest",
    "q": "Which test sees a small deletion with a targeted probe?",
    "ev": "The karyotype looked normal.",
    "hints": [
     "A labelled probe.",
     "Fluorescent.",
     "Targeted to one region.",
     "Resolution about 100 kb to 1 Mb.",
     "Fluorescence in situ hybridisation."
    ],
    "answer": "FISH",
    "key": 4,
    "why": "FISH with a 15q11-q13 probe shows the deletion that a karyotype can miss.",
    "contenders": [
     [
      "FISH",
      "Targeted probe."
     ],
     [
      "Karyotype",
      "5 to 10 Mb."
     ],
     [
      "NGS",
      "Single bases."
     ],
     [
      "MLPA",
      "Exons, can also see it."
     ]
    ],
    "src": [
     [
      "genetics1-chromosomal",
      "Chromosomal anomalies: detection and characterisation",
      1
     ]
    ]
   },
   {
    "id": "x",
    "label": "Change",
    "list": "chrom",
    "q": "What kind of change is the usual cause?",
    "ev": "Most children have a missing piece of chromosome 15.",
    "hints": [
     "A segment is lost.",
     "From the middle of the arm.",
     "Structural.",
     "One chromosome.",
     "Not at the tip."
    ],
    "answer": "Interstitial deletion",
    "key": 4,
    "why": "Most cases are an interstitial deletion of paternal 15q11-q13.",
    "contenders": [
     [
      "Interstitial deletion",
      "Middle segment lost."
     ],
     [
      "Ring chromosome",
      "Ends lost and joined."
     ],
     [
      "Inversion",
      "Nothing lost."
     ],
     [
      "Monosomy",
      "Whole chromosome."
     ]
    ],
    "src": [
     [
      "genetics1-chromosomal",
      "Chromosomal anomalies: detection and characterisation",
      1
     ]
    ]
   },
   {
    "id": "m",
    "label": "Mirror",
    "list": "gdx",
    "q": "Which syndrome comes from the same deletion on the maternal chromosome?",
    "ev": "Seizures, jerky movements and a happy smile.",
    "hints": [
     "Same region of 15.",
     "From the mother.",
     "Severe learning disability, no speech.",
     "Frequent laughter.",
     "Once called the happy puppet syndrome."
    ],
    "answer": "Angelman syndrome",
    "key": 4,
    "why": "Loss of the maternal 15q11-q13 (UBE3A) gives Angelman syndrome.",
    "contenders": [
     [
      "Angelman syndrome",
      "Maternal deletion."
     ],
     [
      "Prader-Willi syndrome",
      "Paternal deletion."
     ],
     [
      "Rett syndrome",
      "MECP2, girls."
     ],
     [
      "DiGeorge syndrome",
      "22q11."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ]
    ]
   }
  ],
  "n": 22
 },
 {
  "title": "A yellow newborn",
  "who": "Baby boy, 1 day",
  "tag": "Maternity",
  "vit": [
   [
    "HR",
    "150"
   ],
   [
    "BP",
    "—"
   ],
   [
    "RR",
    "44"
   ],
   [
    "SpO₂",
    "97%"
   ],
   [
    "T",
    "36.9"
   ]
  ],
  "line": "Jaundiced in the first 24 hours. His mother is Rhesus negative; this is her second baby. She received no anti-D after the first.",
  "dx": "Haemolytic disease of the newborn (Rhesus)",
  "outcome": "Phototherapy and an exchange transfusion. Anti-D will be given after her future deliveries.",
  "takeaways": [
   "Jaundice in the first day is haemolysis until proven otherwise.",
   "Maternal IgG crosses the placenta.",
   "The first pregnancy makes IgM, which does not cross.",
   "Anti-D after delivery prevents it."
  ],
  "stages": [
   {
    "id": "j",
    "label": "Jaundice",
    "list": "jaund",
    "q": "Which type of jaundice?",
    "ev": "Urine is pale and stools are normal.",
    "hints": [
     "Bilirubin is unconjugated.",
     "Urine is not dark.",
     "Stools are coloured.",
     "Red cells are breaking down.",
     "Too much bilirubin for the liver to handle."
    ],
    "answer": "Haemolytic jaundice",
    "key": 3,
    "why": "Unconjugated jaundice with normal urine and stools: haemolysis.",
    "contenders": [
     [
      "Haemolytic jaundice",
      "Unconjugated."
     ],
     [
      "Cholestatic jaundice",
      "Dark urine, pale stools."
     ],
     [
      "Hepatocellular jaundice",
      "Mixed, dark urine."
     ],
     [
      "Carotenaemia",
      "Normal bilirubin."
     ]
    ],
    "src": [
     [
      "hemato1-rbc",
      "Red blood cells and erythropoiesis",
      1
     ]
    ]
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Haemoglobin 11 g/dL, reticulocytes high. What is happening?",
    "ev": "His red cells are being destroyed.",
    "hints": [
     "Red cells break early.",
     "The marrow makes more (reticulocytes).",
     "Bilirubin rises.",
     "Antibodies coat the cells.",
     "Haemolysis."
    ],
    "answer": "Haemolytic anaemia",
    "key": 4,
    "why": "Anaemia with high reticulocytes and unconjugated bilirubin: haemolytic anaemia.",
    "contenders": [
     [
      "Haemolytic anaemia",
      "Cells destroyed."
     ],
     [
      "Iron-deficiency anaemia",
      "Small cells, low reticulocytes."
     ],
     [
      "Hereditary spherocytosis",
      "Inherited membrane defect."
     ],
     [
      "Immune thrombocytopenia",
      "Platelets."
     ]
    ],
    "src": [
     [
      "hemato1-anaemias",
      "Anaemias",
      1
     ]
    ]
   },
   {
    "id": "i",
    "label": "Antibody",
    "list": "ig",
    "q": "Which antibody crossed the placenta?",
    "ev": "The mother's antibody coats his red cells.",
    "hints": [
     "It is a monomer.",
     "The placenta has a receptor for it.",
     "It is the main antibody of a second response.",
     "It opsonises.",
     "The only class that crosses."
    ],
    "answer": "IgG",
    "key": 4,
    "why": "Only IgG crosses the placenta (FcRn).",
    "contenders": [
     [
      "IgG",
      "Crosses."
     ],
     [
      "IgM",
      "Too large."
     ],
     [
      "IgA",
      "In milk."
     ],
     [
      "IgE",
      "Allergy."
     ]
    ],
    "src": [
     [
      "immuno1-immunoglobulins",
      "Immunoglobulins and antibody functions",
      1
     ]
    ]
   },
   {
    "id": "f",
    "label": "First",
    "list": "ig",
    "q": "Which class did she make first, when she met Rh+ cells at the first birth?",
    "ev": "Her first baby was fine.",
    "hints": [
     "A pentamer.",
     "Made first in any response.",
     "Too big to cross the placenta.",
     "That is why the first baby is safe.",
     "Then class switching."
    ],
    "answer": "IgM",
    "key": 3,
    "why": "The primary response is IgM, which cannot cross; the IgG of the second response harms the next Rh+ baby.",
    "contenders": [
     [
      "IgM",
      "Primary response."
     ],
     [
      "IgG",
      "Secondary."
     ],
     [
      "IgD",
      "On B cells."
     ],
     [
      "IgA",
      "Mucosa."
     ]
    ],
    "src": [
     [
      "immuno1-dynamics",
      "Dynamics of the immune response",
      1
     ]
    ]
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test follows his anaemia?",
    "ev": "You check him every few hours.",
    "hints": [
     "Haemoglobin.",
     "Reticulocytes.",
     "Platelets too.",
     "A routine blood test.",
     "Full blood count."
    ],
    "answer": "Blood count",
    "key": 4,
    "why": "The blood count follows the haemoglobin and reticulocytes.",
    "contenders": [
     [
      "Blood count",
      "Haemoglobin."
     ],
     [
      "Liver tests",
      "Bilirubin, not haemoglobin."
     ],
     [
      "Blood cultures",
      "Infection."
     ],
     [
      "Arterial blood gas",
      "Oxygen and pH."
     ]
    ],
    "src": [
     [
      "hemato1-cbc",
      "The complete blood count",
      1
     ]
    ]
   }
  ],
  "n": 23
 },
 {
  "title": "Fell on his shoulder from his bike",
  "who": "Man, 24",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "90"
   ],
   [
    "BP",
    "126/78"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.7"
   ]
  ],
  "line": "Fell on the point of his shoulder. He holds his arm against his chest. A bump in the middle of the collarbone.",
  "dx": "Fracture of the middle third of the clavicle",
  "outcome": "Sling for six weeks; it healed. The pulse and nerves were intact.",
  "takeaways": [
   "The middle third is the weakest part.",
   "The medial fragment is pulled up by sternocleidomastoid.",
   "The arm's weight and pectoralis major pull the lateral fragment down and in.",
   "The subclavian vessels and plexus run just behind."
  ],
  "stages": [
   {
    "id": "b",
    "label": "Bone",
    "list": "bone",
    "q": "Which bone is broken?",
    "ev": "You feel a step under the skin.",
    "hints": [
     "It joins the sternum and the acromion.",
     "It is the only bony link of the arm to the trunk.",
     "Its middle third is weakest.",
     "It is S-shaped.",
     "The collarbone."
    ],
    "answer": "Clavicle",
    "key": 4,
    "why": "A fall on the shoulder fractures the clavicle, usually in its middle third.",
    "contenders": [
     [
      "Clavicle",
      "Middle third."
     ],
     [
      "Acromion",
      "Scapula."
     ],
     [
      "Surgical neck of humerus",
      "Below the shoulder."
     ],
     [
      "Coracoid process",
      "Rarely broken."
     ]
    ],
    "src": [
     [
      "anat1-upper-skeleton",
      "The skeleton of the upper limb",
      1
     ]
    ]
   },
   {
    "id": "m",
    "label": "Muscle",
    "list": "muscle",
    "q": "Which muscle pulls the lateral fragment inward?",
    "ev": "The shoulder looks narrower.",
    "hints": [
     "It attaches to the humerus.",
     "It forms the anterior axillary fold.",
     "It adducts the arm.",
     "Its clavicular head is near the break.",
     "The big chest muscle."
    ],
    "answer": "Pectoralis major",
    "key": 4,
    "why": "Pectoralis major pulls the lateral fragment medially while the arm's weight drags it down.",
    "contenders": [
     [
      "Pectoralis major",
      "Adducts, pulls in."
     ],
     [
      "Deltoid",
      "Abducts."
     ],
     [
      "Trapezius",
      "Lifts the shoulder."
     ],
     [
      "Serratus anterior",
      "Protracts the scapula."
     ]
    ],
    "src": [
     [
      "anat1-shoulder",
      "The shoulder: pectoral region and axilla",
      1
     ]
    ]
   },
   {
    "id": "a",
    "label": "Artery",
    "list": "uartery",
    "q": "Which artery behind the clavicle must you check?",
    "ev": "You feel the radial pulse.",
    "hints": [
     "It arches over the first rib.",
     "Behind the clavicle.",
     "It becomes the axillary artery.",
     "On the right it comes from the brachiocephalic trunk.",
     "Under the clavicle."
    ],
    "answer": "Subclavian artery",
    "key": 4,
    "why": "The subclavian artery crosses the first rib just behind the middle of the clavicle.",
    "contenders": [
     [
      "Subclavian artery",
      "Behind the clavicle."
     ],
     [
      "Axillary artery",
      "Below, in the axilla."
     ],
     [
      "Thoracoacromial artery",
      "Small branch in front."
     ],
     [
      "Brachial artery",
      "In the arm."
     ]
    ],
    "src": [
     [
      "anat1-shoulder",
      "The shoulder: pectoral region and axilla",
      1
     ]
    ]
   },
   {
    "id": "w",
    "label": "Passage",
    "list": "axwall",
    "q": "Vessels and plexus pass into the axilla through which part?",
    "ev": "The vessels and the brachial plexus pass right behind the fracture on their way to the arm.",
    "hints": [
     "It is the top of the axilla.",
     "Bounded by the clavicle in front.",
     "And the first rib medially.",
     "Also called the cervico-axillary canal.",
     "The apex."
    ],
    "answer": "Apex of the axilla",
    "key": 4,
    "why": "The apex (cervico-axillary canal) between clavicle, first rib and scapula lets the vessels and plexus into the axilla.",
    "contenders": [
     [
      "Apex of the axilla",
      "Top opening."
     ],
     [
      "Base of the axilla",
      "Skin of the armpit."
     ],
     [
      "Anterior wall of the axilla",
      "Pectorals."
     ],
     [
      "Medial wall of the axilla",
      "Serratus anterior and ribs."
     ]
    ],
    "src": [
     [
      "anat1-shoulder",
      "The shoulder: pectoral region and axilla",
      1
     ]
    ]
   },
   {
    "id": "n",
    "label": "Nerve",
    "list": "nerve",
    "q": "Which nerves supply the muscle you named?",
    "ev": "You test the muscle against resistance.",
    "hints": [
     "There are two.",
     "Lateral and medial.",
     "From the cords of the same names.",
     "They pierce the clavipectoral fascia.",
     "Named after the chest."
    ],
    "answer": "Pectoral nerves",
    "key": 4,
    "why": "Pectoralis major is supplied by the lateral and medial pectoral nerves.",
    "contenders": [
     [
      "Pectoral nerves",
      "Lateral and medial."
     ],
     [
      "Long thoracic nerve",
      "Serratus anterior."
     ],
     [
      "Thoracodorsal nerve",
      "Latissimus dorsi."
     ],
     [
      "Axillary nerve",
      "Deltoid."
     ]
    ],
    "src": [
     [
      "anat1-shoulder",
      "The shoulder: pectoral region and axilla",
      1
     ]
    ]
   }
  ],
  "n": 24
 },
 {
  "title": "Can't start lifting her arm",
  "who": "Woman, 58",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "76"
   ],
   [
    "BP",
    "132/84"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Fell on her outstretched arm two weeks ago. Pain on the outer shoulder, worse at night. Reaching up to a shelf is a struggle.",
  "dx": "Tear of the supraspinatus tendon at the greater tubercle",
  "outcome": "Physiotherapy first; a surgical repair of the tendon was planned when it did not improve.",
  "takeaways": [
   "Supraspinatus starts abduction; the deltoid carries it on.",
   "Supraspinatus inserts on the top of the greater tubercle.",
   "Supraspinatus and infraspinatus: suprascapular nerve. Deltoid: axillary nerve."
  ],
  "stages": [
   {
    "id": "m",
    "label": "Movement",
    "list": "move",
    "q": "Which movement is weak?",
    "ev": "She cannot start moving her arm away from her side. If you lift it past the first 15 degrees, she can carry on by herself.",
    "hints": [
     "The movement takes the arm away from the body.",
     "In the plane of the scapula, out to the side.",
     "Only the first part is lost.",
     "Once started, another muscle takes over.",
     "The opposite of adduction."
    ],
    "answer": "Shoulder abduction",
    "key": 2,
    "why": "Moving the arm away from the side is abduction. Losing only its first 15 degrees points to the muscle that starts it.",
    "contenders": [
     [
      "Shoulder abduction",
      "Arm away from the side."
     ],
     [
      "Shoulder lateral rotation",
      "Turning the arm outward."
     ],
     [
      "Shoulder medial rotation",
      "Turning the arm inward."
     ],
     [
      "Scapular protraction",
      "Pushing the shoulder blade forward."
     ]
    ],
    "src": [
     [
      "anat1-scapular",
      "The scapular region and deltoid",
      1
     ]
    ]
   },
   {
    "id": "u",
    "label": "Muscle",
    "list": "muscle",
    "q": "Which muscle is torn?",
    "ev": "An ultrasound shows a torn rotator cuff tendon.",
    "hints": [
     "It belongs to the rotator cuff.",
     "It lies above the spine of the scapula.",
     "It starts abduction, the first 15 degrees.",
     "Its tendon passes under the acromion.",
     "It fills the supraspinous fossa."
    ],
    "answer": "Supraspinatus",
    "key": 2,
    "why": "Supraspinatus starts abduction; the deltoid continues it. A torn supraspinatus leaves her unable to start the movement, though she can hold the arm up once it is lifted.",
    "contenders": [
     [
      "Supraspinatus",
      "Starts abduction."
     ],
     [
      "Deltoid",
      "Its loss would weaken the whole range, not only the start."
     ],
     [
      "Infraspinatus",
      "Lateral rotation."
     ],
     [
      "Teres major",
      "Adduction and medial rotation."
     ]
    ],
    "src": [
     [
      "anat1-scapular",
      "The scapular region and deltoid",
      1
     ]
    ]
   },
   {
    "id": "b",
    "label": "Insertion",
    "list": "bone",
    "q": "Where does the torn tendon attach?",
    "ev": "The tear is at the tendon's insertion on the humerus.",
    "hints": [
     "On the upper end of the humerus.",
     "On its lateral side.",
     "Infraspinatus and teres minor insert on the same prominence.",
     "Supraspinatus takes its top facet.",
     "The larger of the two tubercles."
    ],
    "answer": "Greater tubercle",
    "key": 2,
    "why": "Supraspinatus runs from the supraspinous fossa to the top of the greater tubercle; infraspinatus and teres minor insert just below it.",
    "contenders": [
     [
      "Greater tubercle",
      "Supraspinatus, infraspinatus, teres minor."
     ],
     [
      "Anatomical neck of humerus",
      "The joint capsule attaches here."
     ],
     [
      "Acromion",
      "The roof over the tendon, not its insertion."
     ],
     [
      "Coracoid process",
      "Pectoralis minor, coracobrachialis, short head of biceps."
     ]
    ],
    "src": [
     [
      "anat1-scapular",
      "The scapular region and deltoid",
      1
     ],
     [
      "anat1-upper-skeleton",
      "The skeleton of the upper limb",
      1
     ]
    ]
   },
   {
    "id": "n",
    "label": "Nerve",
    "list": "nerve",
    "q": "Which nerve supplies the torn muscle?",
    "ev": "You check that the weakness is not from a nerve injury.",
    "hints": [
     "It supplies two rotator cuff muscles.",
     "The other one rotates the arm laterally.",
     "It is not the axillary nerve, which supplies the deltoid and teres minor.",
     "It reaches the scapula from above.",
     "Named after the region above the scapula."
    ],
    "answer": "Suprascapular nerve",
    "key": 1,
    "why": "The suprascapular nerve supplies supraspinatus and infraspinatus. Testing lateral rotation checks the nerve: it is normal here, so the problem is the tendon.",
    "contenders": [
     [
      "Suprascapular nerve",
      "Supraspinatus and infraspinatus."
     ],
     [
      "Axillary nerve",
      "Deltoid and teres minor."
     ],
     [
      "Dorsal scapular nerve",
      "Rhomboids and levator scapulae."
     ],
     [
      "Long thoracic nerve",
      "Serratus anterior."
     ]
    ],
    "src": [
     [
      "anat1-scapular",
      "The scapular region and deltoid",
      1
     ]
    ]
   },
   {
    "id": "d",
    "label": "Takes over",
    "list": "muscle",
    "q": "Which muscle holds her arm up once it is past 15 degrees?",
    "ev": "That is why she can keep the arm up once it has been lifted for her.",
    "hints": [
     "It covers the shoulder like a cap.",
     "It is supplied by the axillary nerve.",
     "It goes from the clavicle, acromion and scapular spine to the humerus.",
     "Its middle fibres abduct the arm.",
     "Named after a Greek letter."
    ],
    "answer": "Deltoid",
    "key": 3,
    "why": "Once supraspinatus has started the movement, the deltoid's middle fibres carry on abducting the arm.",
    "contenders": [
     [
      "Deltoid",
      "Continues abduction."
     ],
     [
      "Trapezius",
      "Elevates and retracts the scapula."
     ],
     [
      "Serratus anterior",
      "Rotates the scapula to raise the arm above the head."
     ],
     [
      "Teres minor",
      "Lateral rotation."
     ]
    ],
    "src": [
     [
      "anat1-scapular",
      "The scapular region and deltoid",
      1
     ]
    ]
   }
  ],
  "n": 25
 },
 {
  "title": "Brown patches on his skin",
  "who": "Boy, 9",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "86"
   ],
   [
    "BP",
    "104/64"
   ],
   [
    "RR",
    "18"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.7"
   ]
  ],
  "line": "Six flat coffee-coloured patches, each wider than 1.5 cm, and freckles in both armpits. His father has soft lumps on his skin but feels well.",
  "dx": "Neurofibromatosis type 1, inherited from his father",
  "outcome": "Yearly checks of his skin, eyes, blood pressure and growth. The family was offered genetic counselling.",
  "takeaways": [
   "NF1: café-au-lait spots, neurofibromas, Lisch nodules; autosomal dominant.",
   "Same variant, different severity: variable expressivity.",
   "Affected parent with an unaffected partner: 50% risk for each child."
  ],
  "stages": [
   {
    "id": "g",
    "label": "Diagnosis",
    "list": "gdx",
    "q": "Which genetic disease?",
    "ev": "Looking closely at his eyes, you see tiny brown spots on the iris.",
    "hints": [
     "The patches are café-au-lait spots.",
     "Freckles in the armpits.",
     "His father has soft skin tumours: neurofibromas.",
     "Pigmented spots on the iris: Lisch nodules.",
     "An autosomal dominant disease of the skin and nerves."
    ],
    "answer": "Neurofibromatosis type 1",
    "key": 2,
    "why": "Café-au-lait spots, neurofibromas and Lisch nodules: neurofibromatosis type 1, one of the lecture's autosomal dominant examples.",
    "contenders": [
     [
      "Neurofibromatosis type 1",
      "Café-au-lait spots and neurofibromas."
     ],
     [
      "Marfan syndrome",
      "Tall, lens and aortic problems."
     ],
     [
      "Albinism",
      "Too little pigment, not patches."
     ],
     [
      "Osteogenesis imperfecta",
      "Fragile bones, blue sclerae."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ]
    ],
    "enrich": "Freckling in the armpits or groin is one of the diagnostic criteria for NF1."
   },
   {
    "id": "i",
    "label": "Inheritance",
    "list": "inh",
    "q": "How is it inherited?",
    "ev": "His father, his grandmother and an aunt are affected, men and women alike.",
    "hints": [
     "Every generation is affected.",
     "Both sexes are affected.",
     "An affected father passed it to his son.",
     "One faulty copy is enough.",
     "A vertical pedigree."
    ],
    "answer": "Autosomal dominant",
    "key": 2,
    "why": "Vertical, both sexes, and father-to-son transmission, which rules out X-linked inheritance: autosomal dominant.",
    "contenders": [
     [
      "Autosomal dominant",
      "Vertical, both sexes, father to son."
     ],
     [
      "X-linked dominant",
      "An affected father passes it to all his daughters and none of his sons."
     ],
     [
      "Autosomal recessive",
      "Horizontal, healthy carrier parents."
     ],
     [
      "Mitochondrial",
      "From the mother only."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ]
    ]
   },
   {
    "id": "c",
    "label": "Severity",
    "list": "gconcept",
    "q": "Same variant, but the boy has many patches and his father mainly lumps. What explains it?",
    "ev": "The genetic test finds the same NF1 variant in both.",
    "hints": [
     "Both carry the same variant.",
     "Both show signs of the disease.",
     "The signs and their severity differ.",
     "It is about how much the disease shows, not whether it shows.",
     "Incomplete penetrance would mean a carrier with no signs at all."
    ],
    "answer": "Variable expressivity",
    "key": 3,
    "why": "The same genotype giving different features or severity in different people is variable expressivity. Penetrance is whether a carrier shows any sign at all.",
    "contenders": [
     [
      "Variable expressivity",
      "Same variant, different severity."
     ],
     [
      "Incomplete penetrance",
      "A carrier with no signs."
     ],
     [
      "Pleiotropy",
      "One gene, several traits: true of NF1, but it doesn't explain the difference."
     ],
     [
      "Germline mosaicism",
      "Several affected children of unaffected parents."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ]
    ]
   },
   {
    "id": "r",
    "label": "Risk",
    "list": "risk",
    "q": "When he grows up and has a child with an unaffected partner, what is the risk the child is affected?",
    "ev": "He asks you at his last paediatric visit, aged 17.",
    "hints": [
     "He has one faulty copy and one normal copy.",
     "His partner has two normal copies.",
     "Each child gets one of his two copies.",
     "One faulty copy is enough to be affected.",
     "A coin toss for each pregnancy."
    ],
    "answer": "50%",
    "key": 2,
    "why": "Aa × aa: half the children get the faulty copy, and in a dominant disease one copy is enough. The risk is 50% for every pregnancy.",
    "contenders": [
     [
      "50%",
      "Aa × aa."
     ],
     [
      "25%",
      "Two carrier parents, recessive."
     ],
     [
      "100%",
      "Only if he had two faulty copies."
     ],
     [
      "Low, not zero",
      "For a de novo case with unaffected parents."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ]
    ]
   },
   {
    "id": "t",
    "label": "Test",
    "list": "gtest",
    "q": "Which test found the variant in the NF1 gene?",
    "ev": "The variant is a small change inside one exon of a large gene.",
    "hints": [
     "It reads the DNA sequence.",
     "A karyotype is far too coarse.",
     "MLPA counts exon copies but misses small changes in the sequence.",
     "It can read a whole gene, or many genes, at once.",
     "Next-generation sequencing."
    ],
    "answer": "NGS",
    "key": 2,
    "why": "A small change inside a gene needs sequencing; NGS reads large genes quickly. Karyotype and FISH look at chromosomes, and MLPA at exon copy number.",
    "contenders": [
     [
      "NGS",
      "Reads the sequence."
     ],
     [
      "MLPA",
      "Exon deletions and duplications."
     ],
     [
      "Karyotype",
      "Whole chromosomes."
     ],
     [
      "FISH",
      "One targeted chromosome region."
     ]
    ],
    "src": [
     [
      "genetics1-chromosomal",
      "Chromosomal anomalies: detection and diagnosis",
      1
     ]
    ]
   }
  ],
  "n": 26
 },
 {
  "title": "Diarrhoea for a week",
  "who": "Man, 22",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "112"
   ],
   [
    "BP",
    "98/60"
   ],
   [
    "RR",
    "28"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "37.4"
   ]
  ],
  "line": "Profuse watery diarrhoea for a week after a trip. Weak and thirsty. Breathing fast and deep.",
  "dx": "Metabolic acidosis from bicarbonate lost in diarrhoea, with respiratory compensation",
  "outcome": "IV fluids and potassium. His blood gas was normal within three days.",
  "takeaways": [
   "Diarrhoea loses HCO₃⁻: metabolic acidosis. Vomiting loses acid: metabolic alkalosis.",
   "The lungs compensate in minutes by blowing off CO₂.",
   "The kidneys excrete H⁺ with phosphate and ammonia and regenerate HCO₃⁻, over days."
  ],
  "stages": [
   {
    "id": "g",
    "label": "Blood gas",
    "list": "gas",
    "q": "How do you read this gas?",
    "slip": "diar",
    "ev": "Arterial gas, room air.",
    "hints": [
     "pH 7.28 is low.",
     "Bicarbonate 13 mmol/L is low.",
     "PaCO₂ 28 mmHg is low too.",
     "A low bicarbonate with a low pH: the primary problem is metabolic.",
     "The low PaCO₂ is the body's response."
    ],
    "answer": "Metabolic acidosis with respiratory compensation",
    "key": 3,
    "why": "Low pH with low HCO₃⁻ is a metabolic acidosis; the low PCO₂ is respiratory compensation by hyperventilation.",
    "contenders": [
     [
      "Metabolic acidosis with respiratory compensation",
      "pH, HCO₃⁻ and PCO₂ all low."
     ],
     [
      "Metabolic acidosis",
      "Uncompensated: PCO₂ would be normal."
     ],
     [
      "Compensated respiratory alkalosis",
      "pH would be near normal or high."
     ],
     [
      "Mixed acidosis",
      "PCO₂ would be high."
     ]
    ],
    "src": [
     [
      "physics1-acid-base",
      "Acid-base balance",
      1
     ]
    ]
   },
   {
    "id": "b",
    "label": "Loss",
    "list": "buffer",
    "q": "Which buffer base has he been losing in his stool?",
    "ev": "Gut secretions below the stomach are alkaline.",
    "hints": [
     "Pancreatic and intestinal juices are rich in it.",
     "It is the main buffer of plasma.",
     "Its loss is the lecture's example of a metabolic acidosis.",
     "pKa 6.1, an open system.",
     "HCO₃⁻."
    ],
    "answer": "Bicarbonate",
    "key": 2,
    "why": "Diarrhoea loses bicarbonate-rich gut fluid, so plasma HCO₃⁻ falls: a metabolic acidosis.",
    "contenders": [
     [
      "Bicarbonate",
      "Lost in diarrhoea."
     ],
     [
      "Phosphate",
      "Mainly a cell and urine buffer."
     ],
     [
      "Haemoglobin",
      "The main red-cell buffer."
     ],
     [
      "Plasma proteins",
      "Not lost in diarrhoea."
     ]
    ],
    "src": [
     [
      "physics1-acid-base",
      "Acid-base balance",
      1
     ]
    ]
   },
   {
    "id": "l",
    "label": "Response",
    "list": "organ",
    "q": "Which organ is lowering his PaCO₂?",
    "ev": "He is breathing 28 times a minute, deeply.",
    "hints": [
     "It acts within minutes.",
     "It controls the acid side of the ratio.",
     "He is breathing fast and deep.",
     "Blowing off CO₂ brings the pH back toward normal.",
     "Compensation acts on the other term of the ratio."
    ],
    "answer": "Lungs",
    "key": 3,
    "why": "The lungs compensate within minutes: hyperventilation lowers PCO₂, so the ratio and the pH move back toward normal.",
    "contenders": [
     [
      "Lungs",
      "Minutes, through PCO₂."
     ],
     [
      "Kidneys",
      "Hours to days."
     ],
     [
      "Blood buffers",
      "Seconds, but they don't change PCO₂."
     ],
     [
      "Liver",
      "Minor role."
     ]
    ],
    "src": [
     [
      "physics1-acid-base",
      "Acid-base balance",
      1
     ]
    ]
   },
   {
    "id": "k",
    "label": "Correction",
    "list": "organ",
    "q": "Which organ restores the bicarbonate itself, over days?",
    "ev": "Once he is rehydrated, his gas improves over the next few days.",
    "hints": [
     "It acts over hours to days.",
     "It excretes H⁺ in the urine.",
     "It reabsorbs and regenerates HCO₃⁻.",
     "It needs a good blood flow, so rehydration helps it.",
     "It makes urine."
    ],
    "answer": "Kidneys",
    "key": 2,
    "why": "The kidneys excrete H⁺ and reabsorb or regenerate HCO₃⁻ over hours to days; they correct the cause of a metabolic acidosis, while the lungs only compensate.",
    "contenders": [
     [
      "Kidneys",
      "Hours to days, through H⁺ and HCO₃⁻."
     ],
     [
      "Lungs",
      "Compensate, but can't restore HCO₃⁻."
     ],
     [
      "Bone",
      "Slow, minor buffer."
     ],
     [
      "Liver",
      "Minor role."
     ]
    ],
    "src": [
     [
      "physics1-acid-base",
      "Acid-base balance",
      1
     ]
    ]
   },
   {
    "id": "a",
    "label": "Urine",
    "list": "buffer",
    "q": "In the urine, which buffer lets the kidney excrete most of the extra acid?",
    "ev": "His urine pH is 5.0 and he is still excreting acid.",
    "hints": [
     "It is a urinary buffer.",
     "The kidney can make more of it when acid builds up.",
     "It takes up H⁺ to form an ion that stays in the urine.",
     "Its pKa is about 9.2.",
     "It leaves as ammonium, NH₄⁺."
    ],
    "answer": "Ammonia",
    "key": 2,
    "why": "The kidneys excrete H⁺ bound to phosphate and to ammonia, as ammonium. Ammonia production rises in acidosis, so it carries most of the extra acid.",
    "contenders": [
     [
      "Ammonia",
      "Leaves as ammonium."
     ],
     [
      "Phosphate",
      "A urinary buffer too, but limited by how much is filtered."
     ],
     [
      "Bicarbonate",
      "Reabsorbed, not excreted, in acidosis."
     ],
     [
      "Haemoglobin",
      "Stays in red cells."
     ]
    ],
    "src": [
     [
      "physics1-acid-base",
      "Acid-base balance",
      1
     ]
    ],
    "enrich": "Tubule cells make ammonia from glutamine and raise its production over several days of acidosis; phosphate excretion can't rise much."
   }
  ],
  "n": 27
 },
 {
  "title": "Yellow after the bean dinner",
  "who": "Boy, 6",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "124"
   ],
   [
    "BP",
    "98/60"
   ],
   [
    "RR",
    "24"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "37.0"
   ]
  ],
  "line": "Pale, tired and yellow, two days after eating fresh fava beans at a family dinner. He was well before.",
  "dx": "Acute haemolysis from G6PD deficiency, triggered by fava beans",
  "outcome": "One transfusion; he recovered within a week. The family was given a list of beans and drugs to avoid.",
  "takeaways": [
   "G6PD makes NADPH to keep glutathione reduced; without it, oxidants damage the red cell.",
   "Fava beans, some drugs and infections trigger the haemolysis.",
   "X-linked recessive: a carrier mother has a 50% risk for each son; an affected father never passes it to his sons."
  ],
  "stages": [
   {
    "id": "h",
    "label": "Blood",
    "list": "dx",
    "q": "Hb 7.8 g/dL, reticulocytes high, haptoglobin low. What is happening?",
    "ev": "His blood count and smear are back.",
    "hints": [
     "He is anaemic.",
     "The marrow is responding: reticulocytes are high.",
     "Haptoglobin is used up mopping free haemoglobin.",
     "LDH and unconjugated bilirubin are high.",
     "Red cells are destroyed early."
    ],
    "answer": "Haemolytic anaemia",
    "key": 2,
    "why": "Anaemia with high reticulocytes, low haptoglobin and high LDH and unconjugated bilirubin: haemolytic anaemia.",
    "contenders": [
     [
      "Haemolytic anaemia",
      "Destroyed red cells, marrow responding."
     ],
     [
      "Iron-deficiency anaemia",
      "Low reticulocytes, small cells."
     ],
     [
      "Pernicious anaemia",
      "Large cells, low reticulocytes."
     ],
     [
      "Immune thrombocytopenia",
      "Low platelets, not red cells."
     ]
    ],
    "src": [
     [
      "hemato1-anaemias",
      "Anaemias",
      1
     ]
    ]
   },
   {
    "id": "g",
    "label": "Cause",
    "list": "gdx",
    "q": "Which inherited disease?",
    "ev": "The smear shows bite cells, and a special stain shows small dark clumps inside the red cells.",
    "hints": [
     "It started after fava beans.",
     "The clumps are Heinz bodies: oxidised haemoglobin.",
     "An enzyme of the hexose monophosphate shunt is missing.",
     "Without it, the cell can't make NADPH to keep glutathione reduced.",
     "The commonest red-cell enzyme deficiency."
    ],
    "answer": "G6PD deficiency",
    "key": 2,
    "why": "G6PD makes NADPH, which keeps glutathione reduced and protects haemoglobin from oxidation. Oxidants from fava beans overwhelm cells that lack it: Heinz bodies, bite cells and haemolysis.",
    "contenders": [
     [
      "G6PD deficiency",
      "Oxidant trigger, Heinz bodies."
     ],
     [
      "Sickle cell disease",
      "Sickled cells, painful crises."
     ],
     [
      "Beta-thalassaemia",
      "Small cells, lifelong anaemia."
     ],
     [
      "Haemophilia A",
      "Bleeding, not haemolysis."
     ]
    ],
    "src": [
     [
      "hemato1-rbc",
      "Red blood cells and erythropoiesis",
      1
     ]
    ]
   },
   {
    "id": "i",
    "label": "Inheritance",
    "list": "inh",
    "q": "How is it inherited?",
    "ev": "His maternal uncle had the same reaction as a child. His parents and sister are well.",
    "hints": [
     "Mostly boys are affected.",
     "An affected uncle on the mother's side.",
     "His mother is healthy.",
     "It skips generations through women.",
     "The gene is on the X chromosome."
    ],
    "answer": "X-linked recessive",
    "key": 1,
    "why": "Affected males related through healthy women: X-linked recessive. The mother is a carrier.",
    "contenders": [
     [
      "X-linked recessive",
      "Boys, through carrier mothers."
     ],
     [
      "Autosomal recessive",
      "Both sexes equally, carrier parents."
     ],
     [
      "X-linked dominant",
      "Affected women too, often milder."
     ],
     [
      "Autosomal dominant",
      "Vertical, affected parent."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ]
    ],
    "enrich": "The G6PD gene is on the X chromosome, so G6PD deficiency is X-linked recessive."
   },
   {
    "id": "r",
    "label": "Risk",
    "list": "risk",
    "q": "His mother is a carrier. What is the risk that her next son is affected?",
    "ev": "His parents are planning another child.",
    "hints": [
     "She has one normal and one faulty X.",
     "A son gets his only X from his mother.",
     "His father gives him a Y.",
     "Either of her two X chromosomes, equally likely.",
     "A coin toss for each son."
    ],
    "answer": "50%",
    "key": 1,
    "why": "A son gets one of his mother's two X chromosomes, so a carrier mother has a 50% risk for each son. Daughters have a 50% chance of being carriers.",
    "contenders": [
     [
      "50%",
      "One of her two X chromosomes."
     ],
     [
      "25%",
      "Risk for any child, before you know the sex."
     ],
     [
      "100%",
      "Only if she had two faulty copies."
     ],
     [
      "0%",
      "Only for a non-carrier mother."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ]
    ]
   },
   {
    "id": "f",
    "label": "His sons",
    "list": "risk",
    "q": "When he grows up, what is the risk that his own sons are affected, with a non-carrier partner?",
    "ev": "His father asks whether the boy will pass it on.",
    "hints": [
     "He has one X, and it carries the faulty gene.",
     "He gives his X to all his daughters.",
     "He gives his Y to all his sons.",
     "There is no father-to-son transmission in X-linked disease.",
     "His sons get their only X from their mother."
    ],
    "answer": "0%",
    "key": 3,
    "why": "A father gives his Y, not his X, to his sons, so an affected man can't pass an X-linked disease to them. All his daughters will be carriers.",
    "contenders": [
     [
      "0%",
      "Sons get his Y."
     ],
     [
      "50%",
      "The risk for a carrier mother's sons."
     ],
     [
      "100%",
      "The chance his daughters are carriers."
     ],
     [
      "25%",
      "Two carrier parents, autosomal recessive."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ]
    ]
   }
  ],
  "n": 28
 },
 {
  "title": "Weak arm after breast surgery",
  "who": "Woman, 47",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "72"
   ],
   [
    "BP",
    "124/78"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.6"
   ]
  ],
  "line": "Three weeks after breast cancer surgery with removal of the lymph nodes of her armpit. She can no longer pull herself out of the pool or reach into her back pocket.",
  "dx": "Thoracodorsal nerve injury during axillary lymph node clearance",
  "outcome": "Physiotherapy built up her other adductors; she was swimming again within four months.",
  "takeaways": [
   "Latissimus dorsi: thoracodorsal nerve; adduction, medial rotation and extension.",
   "Posterior wall of the axilla: subscapularis, teres major, latissimus.",
   "Teres major works alongside latissimus dorsi."
  ],
  "stages": [
   {
    "id": "n",
    "label": "Nerve",
    "list": "nerve",
    "q": "Which nerve was most likely injured?",
    "ev": "Her shoulder blade lies flat against her chest wall, and she can lift her arm normally.",
    "hints": [
     "It runs in the axilla, where the nodes were cleared.",
     "It is not the long thoracic nerve: there is no winging.",
     "It supplies a large flat muscle of the back.",
     "That muscle adducts and medially rotates the arm.",
     "Named after the back of the thorax."
    ],
    "answer": "Thoracodorsal nerve",
    "key": 3,
    "why": "Weak pulling and reaching behind, with no winging, point to latissimus dorsi, whose nerve is the thoracodorsal nerve.",
    "contenders": [
     [
      "Thoracodorsal nerve",
      "Latissimus dorsi."
     ],
     [
      "Long thoracic nerve",
      "Serratus anterior: winging."
     ],
     [
      "Axillary nerve",
      "Deltoid: abduction."
     ],
     [
      "Musculocutaneous nerve",
      "Elbow flexion."
     ]
    ],
    "src": [
     [
      "anat1-scapular",
      "The scapular region and deltoid",
      1
     ]
    ],
    "enrich": "The thoracodorsal and long thoracic nerves both run in the axilla, so surgeons look for them during a node clearance."
   },
   {
    "id": "m",
    "label": "Muscle",
    "list": "muscle",
    "q": "Which muscle is weak?",
    "ev": "The back below her shoulder blade looks flatter on that side.",
    "hints": [
     "A large, flat muscle of the back.",
     "From the thoracolumbar fascia and iliac crest.",
     "It inserts into the bicipital groove of the humerus.",
     "Adduction and medial rotation.",
     "The climbing muscle."
    ],
    "answer": "Latissimus dorsi",
    "key": 2,
    "why": "Latissimus dorsi runs from the thoracolumbar fascia and iliac crest to the bicipital groove; it adducts and medially rotates the arm, and pulls the body up when climbing.",
    "contenders": [
     [
      "Latissimus dorsi",
      "Thoracodorsal nerve."
     ],
     [
      "Trapezius",
      "Spinal accessory nerve."
     ],
     [
      "Teres major",
      "Same actions, but a different nerve."
     ],
     [
      "Serratus anterior",
      "Holds the scapula to the chest wall."
     ]
    ],
    "src": [
     [
      "anat1-scapular",
      "The scapular region and deltoid",
      1
     ]
    ]
   },
   {
    "id": "v",
    "label": "Movement",
    "list": "move",
    "q": "Which movement of the arm is weaker against resistance?",
    "ev": "You test her arm with the elbow bent at 90 degrees, pressing her hand toward her belly.",
    "hints": [
     "The hand moves toward the belly.",
     "The arm turns around its long axis.",
     "Its opposite is done by infraspinatus and teres minor.",
     "Subscapularis does it too.",
     "Inward rotation."
    ],
    "answer": "Shoulder medial rotation",
    "key": 2,
    "why": "Pressing the hand toward the belly with the elbow bent is medial rotation, an action of latissimus dorsi along with subscapularis, teres major and pectoralis major.",
    "contenders": [
     [
      "Shoulder medial rotation",
      "Hand toward the belly."
     ],
     [
      "Shoulder lateral rotation",
      "Infraspinatus and teres minor."
     ],
     [
      "Shoulder abduction",
      "Deltoid and supraspinatus."
     ],
     [
      "Elbow flexion",
      "Biceps and brachialis."
     ]
    ],
    "src": [
     [
      "anat1-scapular",
      "The scapular region and deltoid",
      1
     ]
    ]
   },
   {
    "id": "w",
    "label": "Axilla",
    "list": "axwall",
    "q": "The tendon of this muscle helps to form which wall of the axilla?",
    "ev": "You picture the axilla as a pyramid with four walls.",
    "hints": [
     "It lies behind the axillary vessels.",
     "Subscapularis forms most of it.",
     "Teres major lies at its lower edge.",
     "It is opposite the pectoral muscles.",
     "At the back."
    ],
    "answer": "Posterior wall of the axilla",
    "key": 1,
    "why": "The posterior wall is subscapularis, teres major and latissimus dorsi; the anterior wall is the pectoral muscles, the medial wall serratus anterior.",
    "contenders": [
     [
      "Posterior wall of the axilla",
      "Subscapularis, teres major, latissimus."
     ],
     [
      "Anterior wall of the axilla",
      "Pectoralis major and minor."
     ],
     [
      "Medial wall of the axilla",
      "Serratus anterior."
     ],
     [
      "Lateral wall of the axilla",
      "Coracobrachialis and biceps, at the bicipital groove."
     ]
    ],
    "src": [
     [
      "anat1-shoulder",
      "The shoulder: pectoral region and axilla",
      1
     ]
    ]
   },
   {
    "id": "t",
    "label": "Partner",
    "list": "muscle",
    "q": "Which muscle does the same job and still works, so she keeps some strength?",
    "ev": "She can still rotate her arm inward, only more weakly.",
    "hints": [
     "It also adducts and medially rotates the arm.",
     "It runs from the lower angle of the scapula.",
     "It forms the lower border of the quadrangular space.",
     "Its tendon lies beside the latissimus tendon.",
     "The big round muscle."
    ],
    "answer": "Teres major",
    "key": 2,
    "why": "Teres major adducts and medially rotates the arm with latissimus dorsi, and its nerve was spared, so some strength remains.",
    "contenders": [
     [
      "Teres major",
      "Same actions, nerve spared."
     ],
     [
      "Teres minor",
      "Lateral rotation."
     ],
     [
      "Infraspinatus",
      "Lateral rotation."
     ],
     [
      "Deltoid",
      "Abduction."
     ]
    ],
    "src": [
     [
      "anat1-scapular",
      "The scapular region and deltoid",
      1
     ]
    ]
   }
  ],
  "n": 29
 }
]);
SINA.wardle.tracks.y2.cases = SINA.wardle.tracks.y2.cases.concat([
 {
  "title": "Pain from loin to groin",
  "who": "Man, 38",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "104"
   ],
   [
    "BP",
    "142/86"
   ],
   [
    "RR",
    "18"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "38.6"
   ]
  ],
  "line": "Waves of severe right loin pain spreading to the groin since this morning. He cannot keep still. Now feverish and shivering.",
  "dx": "Obstructed infected kidney stone from primary hyperparathyroidism",
  "outcome": "Urgent drainage and antibiotics. Calcium 2.9 mmol/L with a high PTH: a parathyroid adenoma was removed.",
  "takeaways": [
   "Renal colic: restless, colicky loin-to-groin pain.",
   "CT without contrast finds the stone.",
   "Fever with an obstructed kidney is an emergency: drain it.",
   "Recurrent calcium stones: check calcium and PTH."
  ],
  "stages": [
   {
    "id": "c",
    "label": "Pain",
    "list": "dx",
    "q": "What causes the pain?",
    "ev": "There is blood on the dipstick.",
    "hints": [
     "The pain comes in waves.",
     "From the loin to the groin.",
     "He cannot find a comfortable position.",
     "Haematuria.",
     "A stone in the ureter."
    ],
    "answer": "Renal colic",
    "key": 4,
    "why": "Colicky loin-to-groin pain, restlessness and haematuria: renal colic from a ureteric stone.",
    "contenders": [
     [
      "Renal colic",
      "Ureteric stone."
     ],
     [
      "Appendicitis",
      "Right iliac fossa, still."
     ],
     [
      "Pyelonephritis",
      "Fever, constant loin pain."
     ],
     [
      "Abdominal aortic aneurysm",
      "Older; think of it at 60."
     ]
    ],
    "src": [
     [
      "semio-endo-parathyroid",
      "Parathyroid semiology",
      2
     ]
    ]
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test shows the stone?",
    "ev": "Ultrasound shows a dilated kidney.",
    "hints": [
     "It sees almost every stone.",
     "No contrast is needed.",
     "Low-dose is enough.",
     "It shows the level of the block.",
     "Cross-sectional X-ray of the abdomen."
    ],
    "answer": "Abdominal CT",
    "key": 4,
    "why": "A non-contrast CT is the reference test for urinary stones.",
    "contenders": [
     [
      "Abdominal CT",
      "Sees the stone."
     ],
     [
      "Abdominal ultrasound",
      "Dilatation; misses ureteric stones."
     ],
     [
      "Colonoscopy",
      "Bowel."
     ],
     [
      "Urine dipstick for ketones",
      "Ketones, not stones."
     ]
    ],
    "src": [
     [
      "semio-endo-parathyroid",
      "Parathyroid semiology",
      2
     ]
    ]
   },
   {
    "id": "i",
    "label": "Fever",
    "list": "dx",
    "q": "With fever and chills, what has happened?",
    "ev": "Temperature 38.6, shivering.",
    "hints": [
     "Urine above the stone is infected.",
     "The kidney itself.",
     "Loin tenderness.",
     "Can lead to sepsis.",
     "Upper urinary tract infection."
    ],
    "answer": "Pyelonephritis",
    "key": 4,
    "why": "Fever in an obstructed kidney is pyelonephritis behind the stone: drainage is urgent.",
    "contenders": [
     [
      "Pyelonephritis",
      "Infected kidney."
     ],
     [
      "Sepsis",
      "A possible next step."
     ],
     [
      "Acute cholecystitis",
      "Right upper quadrant."
     ],
     [
      "Pneumonia",
      "Chest."
     ]
    ],
    "src": [
     [
      "semio-endo-parathyroid",
      "Parathyroid semiology",
      2
     ]
    ]
   },
   {
    "id": "a",
    "label": "Antibiotic",
    "list": "abx",
    "q": "Which antibiotic do you start after blood and urine cultures?",
    "ev": "He needs it IV, now.",
    "hints": [
     "A third-generation cephalosporin.",
     "Once a day.",
     "Covers E. coli well.",
     "Also used for meningitis.",
     "Ceftriaxone."
    ],
    "answer": "IV ceftriaxone",
    "key": 4,
    "why": "IV ceftriaxone covers the usual urinary Gram-negative bacteria; the kidney must also be drained.",
    "contenders": [
     [
      "IV ceftriaxone",
      "Gram-negatives."
     ],
     [
      "Oral amoxicillin",
      "Too weak, oral."
     ],
     [
      "Oral metronidazole",
      "Anaerobes, amoebae."
     ],
     [
      "No antibiotic until cultures return",
      "Unsafe in sepsis."
     ]
    ],
    "src": [
     [
      "semio-endo-parathyroid",
      "Parathyroid semiology",
      2
     ]
    ]
   },
   {
    "id": "p",
    "label": "Cause",
    "list": "dx",
    "q": "Calcium 2.9 mmol/L, PTH high. What made the stones?",
    "ev": "It is his third stone in two years.",
    "hints": [
     "Calcium is high.",
     "PTH is not suppressed.",
     "Stones, bones, groans.",
     "Often a single adenoma.",
     "Too much parathyroid hormone."
    ],
    "answer": "Primary hyperparathyroidism",
    "key": 4,
    "why": "High calcium with a high PTH is primary hyperparathyroidism, a classic cause of recurrent calcium stones.",
    "contenders": [
     [
      "Primary hyperparathyroidism",
      "High calcium and PTH."
     ],
     [
      "Hypoparathyroidism",
      "Low calcium."
     ],
     [
      "Gout",
      "Uric acid stones."
     ],
     [
      "Multiple myeloma",
      "High calcium, low PTH."
     ]
    ],
    "src": [
     [
      "semio-endo-parathyroid",
      "Parathyroid semiology",
      2
     ]
    ]
   }
  ],
  "n": 23
 },
 {
  "title": "Weight on the face, not the legs",
  "who": "Woman, 34",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "84"
   ],
   [
    "BP",
    "162/98"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "36.7"
   ]
  ],
  "line": "Gained 12 kg on her face and trunk, purple stretch marks, bruises easily, weak thighs. Blood glucose is high.",
  "dx": "Cushing disease (pituitary ACTH adenoma)",
  "outcome": "ACTH was high and an MRI showed a pituitary microadenoma, removed by transsphenoidal surgery.",
  "takeaways": [
   "Central obesity, purple striae, proximal weakness: hypercortisolism.",
   "24-h urinary free cortisol and ACTH.",
   "ACTH high: pituitary or ectopic; low: adrenal.",
   "Cortisol comes from the zona fasciculata."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Which syndrome?",
    "ev": "She struggles to get up from a chair.",
    "hints": [
     "Fat on the face and trunk.",
     "Thin limbs.",
     "Wide purple stretch marks.",
     "High blood pressure and glucose.",
     "Too much cortisol."
    ],
    "answer": "Cushing's syndrome",
    "key": 4,
    "why": "Central obesity, purple striae, proximal myopathy, hypertension and diabetes: Cushing's syndrome.",
    "contenders": [
     [
      "Cushing's syndrome",
      "Cortisol excess."
     ],
     [
      "Type 2 diabetes",
      "No striae or myopathy."
     ],
     [
      "Hashimoto's thyroiditis",
      "Weight gain, no striae."
     ],
     [
      "Conn's syndrome",
      "Hypertension, low potassium."
     ]
    ],
    "src": [
     [
      "semio-endo-adrenal",
      "Adrenal semiology",
      2
     ],
     [
      "biochem-tutorial-3",
      "Tutorial 3: steroid hormones",
      2
     ]
    ]
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which blood test tells where it comes from?",
    "ev": "Urinary free cortisol is three times normal.",
    "hints": [
     "Cortisol is confirmed high.",
     "Now ask: is it driven by the pituitary?",
     "Measure the hormone that drives the cortex.",
     "High means pituitary or ectopic.",
     "Low means the adrenal itself."
    ],
    "answer": "Cortisol and ACTH",
    "key": 4,
    "why": "ACTH separates ACTH-dependent (pituitary, ectopic) from adrenal causes.",
    "contenders": [
     [
      "Cortisol and ACTH",
      "Finds the level."
     ],
     [
      "TSH and FT4",
      "Thyroid."
     ],
     [
      "IGF-1",
      "Acromegaly."
     ],
     [
      "Prolactin",
      "Prolactinoma."
     ]
    ],
    "src": [
     [
      "semio-endo-adrenal",
      "Adrenal semiology",
      2
     ],
     [
      "biochem-tutorial-3",
      "Tutorial 3: steroid hormones",
      2
     ]
    ]
   },
   {
    "id": "z",
    "label": "Zone",
    "list": "zone",
    "q": "Which zone of the adrenal makes cortisol?",
    "ev": "You picture the cortex under the microscope.",
    "hints": [
     "The middle zone.",
     "The widest zone.",
     "Cells in columns.",
     "Driven by ACTH.",
     "Fasciculata: bundles."
    ],
    "answer": "Zona fasciculata",
    "key": 4,
    "why": "Cortisol comes from the zona fasciculata, under ACTH control.",
    "contenders": [
     [
      "Zona fasciculata",
      "Cortisol."
     ],
     [
      "Zona glomerulosa",
      "Aldosterone."
     ],
     [
      "Zona reticularis",
      "Androgens."
     ],
     [
      "Adrenal medulla",
      "Catecholamines."
     ]
    ],
    "src": [
     [
      "biochem-steroids",
      "Steroid hormones",
      2
     ]
    ]
   },
   {
    "id": "m",
    "label": "Imaging",
    "list": "test",
    "q": "ACTH is high and the suppression tests point to the pituitary. Which imaging?",
    "ev": "You look for a small tumour.",
    "hints": [
     "It images the sella turcica.",
     "No radiation.",
     "Best for small adenomas.",
     "With gadolinium.",
     "Magnetic resonance of the pituitary."
    ],
    "answer": "Pituitary MRI",
    "key": 4,
    "why": "A pituitary MRI looks for the ACTH-secreting microadenoma (Cushing disease).",
    "contenders": [
     [
      "Pituitary MRI",
      "Sella."
     ],
     [
      "Abdominal CT",
      "Adrenal cause."
     ],
     [
      "Chest CT",
      "Ectopic ACTH."
     ],
     [
      "Thyroid ultrasound",
      "Thyroid."
     ]
    ],
    "src": [
     [
      "semio-endo-pituitary",
      "Pituitary semiology",
      2
     ]
    ]
   },
   {
    "id": "g",
    "label": "Glucose",
    "list": "dx",
    "q": "Why is her blood glucose high?",
    "ev": "Fasting glucose 1.40 g/L.",
    "hints": [
     "Cortisol drives gluconeogenesis.",
     "It also causes insulin resistance.",
     "The lecture lists diabetes among the metabolic signs of Cushing's.",
     "It often improves once cortisol falls.",
     "Diabetes caused by another disease."
    ],
    "answer": "Secondary diabetes",
    "key": 2,
    "why": "Cortisol drives gluconeogenesis and insulin resistance, so Cushing's raises the glucose: a secondary diabetes that often improves once the cortisol is brought down.",
    "contenders": [
     [
      "Secondary diabetes",
      "Caused by the cortisol excess."
     ],
     [
      "Type 2 diabetes",
      "A disease of its own, not explained by the cortisol."
     ],
     [
      "Type 1 diabetes",
      "Autoimmune loss of insulin, usually in thin young people."
     ],
     [
      "Hyperosmolar state",
      "An emergency with very high glucose and dehydration."
     ]
    ],
    "src": [
     [
      "semio-endo-adrenal",
      "Adrenal semiology",
      2
     ]
    ],
    "enrich": "Strictly this is diabetes secondary to Cushing's; it often resolves after surgery."
   }
  ],
  "n": 24
 },
 {
  "title": "Breathless after the flight",
  "who": "Woman, 31",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "124"
   ],
   [
    "BP",
    "92/60"
   ],
   [
    "RR",
    "28"
   ],
   [
    "SpO₂",
    "89%"
   ],
   [
    "T",
    "37.4"
   ]
  ],
  "line": "Sudden breathlessness and sharp chest pain on breathing, two days after a 12-hour flight. She takes the combined pill. Her left calf is swollen.",
  "dx": "Pulmonary embolism from a deep vein thrombosis, with obstructive shock",
  "outcome": "Thrombolysis for low blood pressure, then anticoagulation. Pill stopped.",
  "takeaways": [
   "Sudden dyspnoea, pleuritic pain, tachycardia: think PE.",
   "CT pulmonary angiography confirms it.",
   "The clot usually comes from a leg vein.",
   "Low blood pressure: obstructive shock, high-risk PE."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Which diagnosis?",
    "ev": "Her chest X-ray is almost normal.",
    "hints": [
     "It started suddenly.",
     "Pain on breathing in.",
     "Low oxygen, near-normal X-ray.",
     "Long flight and the pill.",
     "A clot in the lung arteries."
    ],
    "answer": "Pulmonary embolism",
    "key": 2,
    "why": "Sudden dyspnoea, pleuritic pain, hypoxia with a clear X-ray and risk factors: pulmonary embolism.",
    "contenders": [
     [
      "Pulmonary embolism",
      "Clot in the lung."
     ],
     [
      "Pneumothorax",
      "Visible on X-ray."
     ],
     [
      "Pneumonia",
      "Fever, consolidation."
     ],
     [
      "Panic attack",
      "Normal oxygen."
     ]
    ],
    "src": [
     [
      "semio-resp-symptoms",
      "Respiratory clinical symptoms",
      2
     ],
     [
      "semio-cv-rhf",
      "Right heart failure",
      2
     ]
    ]
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test confirms it?",
    "ev": "Her kidneys are normal.",
    "hints": [
     "Imaging.",
     "With IV contrast.",
     "Shows clots in the pulmonary arteries.",
     "Of the chest.",
     "CT pulmonary angiography."
    ],
    "answer": "Chest CT",
    "key": 4,
    "why": "A contrast CT of the chest (CT pulmonary angiography) shows the clots.",
    "contenders": [
     [
      "Chest CT",
      "Shows the clot."
     ],
     [
      "Chest X-ray",
      "Often normal."
     ],
     [
      "Bronchoalveolar lavage",
      "Infections."
     ],
     [
      "Troponin",
      "Strain, not diagnosis."
     ]
    ],
    "src": [
     [
      "semio-resp-exam",
      "Respiratory clinical examination",
      2
     ]
    ]
   },
   {
    "id": "s",
    "label": "Source",
    "list": "dx",
    "q": "Where did the clot come from?",
    "ev": "Her left calf is swollen and tender.",
    "hints": [
     "The leg is swollen.",
     "Long immobility.",
     "Oestrogen raises clotting.",
     "Deep veins of the leg.",
     "Doppler ultrasound shows it."
    ],
    "answer": "Deep vein thrombosis",
    "key": 4,
    "why": "Most pulmonary emboli come from a deep vein thrombosis of the leg.",
    "contenders": [
     [
      "Deep vein thrombosis",
      "Leg veins."
     ],
     [
      "Peripheral artery disease",
      "Arteries, cold leg."
     ],
     [
      "Infective endocarditis",
      "Right-sided vegetations, rarely."
     ],
     [
      "Atrial fibrillation",
      "Left heart clots go to the brain."
     ]
    ],
    "src": [
     [
      "semio-cv-rhf",
      "Right heart failure",
      2
     ]
    ]
   },
   {
    "id": "r",
    "label": "Rhythm",
    "list": "rhythm",
    "q": "Which rhythm does her ECG show?",
    "ev": "Rate 124, regular, a P wave before each QRS.",
    "hints": [
     "Regular.",
     "P waves are normal.",
     "Fast.",
     "The commonest ECG finding in PE.",
     "From the sinus node."
    ],
    "answer": "Sinus tachycardia",
    "key": 4,
    "why": "Sinus tachycardia is the commonest ECG finding in pulmonary embolism.",
    "contenders": [
     [
      "Sinus tachycardia",
      "Regular, normal P."
     ],
     [
      "Atrial fibrillation",
      "Irregular, no P."
     ],
     [
      "Ventricular tachycardia",
      "Broad complexes."
     ],
     [
      "Sinus rhythm",
      "Rate under 100."
     ]
    ],
    "src": [
     [
      "semio-cv-arrhythmia",
      "Arrhythmias",
      2
     ]
    ]
   },
   {
    "id": "k",
    "label": "Shock",
    "list": "shock",
    "q": "BP 92/60 and distended neck veins. Which shock?",
    "ev": "Her right ventricle is dilated on echo.",
    "hints": [
     "The neck veins are full.",
     "The pump is fine but blood cannot get through.",
     "Blocked flow.",
     "Same family as tamponade.",
     "Obstruction of the pulmonary circulation."
    ],
    "answer": "Obstructive shock",
    "key": 4,
    "why": "A massive PE blocks flow out of the right ventricle: obstructive shock, with distended neck veins.",
    "contenders": [
     [
      "Obstructive shock",
      "Blocked flow."
     ],
     [
      "Cardiogenic shock",
      "Pump failure."
     ],
     [
      "Hypovolaemic shock",
      "Flat neck veins."
     ],
     [
      "Septic shock",
      "Infection, warm."
     ]
    ],
    "src": [
     [
      "fa-cardiovascular",
      "Cardiovascular function: shock",
      2
     ]
    ]
   }
  ],
  "n": 25
 },
 {
  "title": "Belly pain after the wedding",
  "who": "Woman, 52",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "118"
   ],
   [
    "BP",
    "96/58"
   ],
   [
    "RR",
    "24"
   ],
   [
    "SpO₂",
    "93%"
   ],
   [
    "T",
    "37.9"
   ]
  ],
  "line": "Severe upper abdominal pain going through to the back, with vomiting, after a large meal. Known gallstones.",
  "dx": "Acute biliary pancreatitis",
  "outcome": "Fluids and pain relief in intensive care; ERCP removed a duct stone, then cholecystectomy.",
  "takeaways": [
   "Epigastric pain radiating to the back with vomiting: think pancreatitis.",
   "Gallstones and alcohol are the main causes.",
   "Ultrasound looks for stones.",
   "Large fluid losses cause hypovolaemic shock."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Which diagnosis?",
    "ev": "Lipase is 12 times normal.",
    "hints": [
     "Epigastric pain.",
     "It goes through to the back.",
     "She leans forward.",
     "Vomiting.",
     "Lipase very high."
    ],
    "answer": "Acute pancreatitis",
    "key": 4,
    "why": "Epigastric pain radiating to the back with a lipase over 3 times normal: acute pancreatitis.",
    "contenders": [
     [
      "Acute pancreatitis",
      "High lipase."
     ],
     [
      "Biliary colic",
      "No lipase rise."
     ],
     [
      "Bleeding peptic ulcer",
      "Bleeding."
     ],
     [
      "Acute coronary syndrome",
      "Check the ECG anyway."
     ]
    ],
    "src": [
     [
      "semio-gi-exam",
      "Digestive physical examination",
      2
     ]
    ]
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which first test looks for the cause?",
    "ev": "She has known gallstones.",
    "hints": [
     "It shows gallstones well.",
     "No radiation.",
     "Cheap and at the bedside.",
     "Also shows a dilated duct.",
     "Sound waves."
    ],
    "answer": "Abdominal ultrasound",
    "key": 4,
    "why": "Ultrasound looks for gallstones and a dilated bile duct, the commonest cause.",
    "contenders": [
     [
      "Abdominal ultrasound",
      "Gallstones."
     ],
     [
      "Abdominal CT",
      "Severity, later."
     ],
     [
      "Upper GI endoscopy",
      "Stomach."
     ],
     [
      "Colonoscopy",
      "Colon."
     ]
    ],
    "src": [
     [
      "semio-gi-jaundice",
      "Jaundice",
      2
     ]
    ]
   },
   {
    "id": "c",
    "label": "Cause",
    "list": "dx",
    "q": "Bilirubin is rising and the duct is wide. What blocks it?",
    "ev": "Her eyes turn yellow on day two.",
    "hints": [
     "A stone has left the gallbladder.",
     "It sits low in the duct.",
     "Near the ampulla.",
     "It blocks the pancreatic duct too.",
     "In the common bile duct."
    ],
    "answer": "Common bile duct stone",
    "key": 4,
    "why": "A stone in the common bile duct, near the ampulla, blocks both ducts.",
    "contenders": [
     [
      "Common bile duct stone",
      "Blocks the ampulla."
     ],
     [
      "Pancreatic head cancer",
      "Painless jaundice."
     ],
     [
      "Acute cholecystitis",
      "No duct block."
     ],
     [
      "Cholangiocarcinoma",
      "Slow, painless."
     ]
    ],
    "src": [
     [
      "semio-gi-jaundice",
      "Jaundice",
      2
     ]
    ]
   },
   {
    "id": "s",
    "label": "Shock",
    "list": "shock",
    "q": "BP 96/58, flat neck veins, dry tongue. Which shock?",
    "ev": "She has vomited all day and fluid pools around the pancreas.",
    "hints": [
     "The neck veins are flat.",
     "Fluid lost to vomiting.",
     "And into the tissues around the pancreas.",
     "Not bleeding.",
     "Not enough volume."
    ],
    "answer": "Hypovolaemic shock",
    "key": 4,
    "why": "Fluid lost by vomiting and into the retroperitoneum: hypovolaemic shock.",
    "contenders": [
     [
      "Hypovolaemic shock",
      "Volume loss."
     ],
     [
      "Haemorrhagic shock",
      "Blood loss."
     ],
     [
      "Cardiogenic shock",
      "Distended veins."
     ],
     [
      "Anaphylactic shock",
      "Allergen."
     ]
    ],
    "src": [
     [
      "fa-cardiovascular",
      "Cardiovascular function: shock",
      2
     ]
    ]
   },
   {
    "id": "a",
    "label": "Lungs",
    "list": "dx",
    "q": "On day three her oxygen falls with white lungs on both sides. What is it?",
    "ev": "PaO₂/FiO₂ is 150.",
    "hints": [
     "Both lungs.",
     "Not from the heart.",
     "Inflammation leaks fluid into the alveoli.",
     "A complication of severe pancreatitis.",
     "Acute respiratory distress syndrome."
    ],
    "answer": "ARDS",
    "key": 4,
    "why": "Inflammatory mediators from severe pancreatitis can cause ARDS.",
    "contenders": [
     [
      "ARDS",
      "Inflammatory lung leak."
     ],
     [
      "Acute left heart failure",
      "Cardiac cause."
     ],
     [
      "Pneumonia",
      "Usually one area."
     ],
     [
      "Pulmonary embolism",
      "Clear X-ray."
     ]
    ],
    "src": [
     [
      "fa-respiratory",
      "Respiratory function: hypoxaemia and hypercapnia",
      2
     ]
    ]
   }
  ],
  "n": 26
 },
 {
  "title": "Stabbed in the chest",
  "who": "Man, 27",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "136"
   ],
   [
    "BP",
    "78/50"
   ],
   [
    "RR",
    "34"
   ],
   [
    "SpO₂",
    "84%"
   ],
   [
    "T",
    "36.5"
   ]
  ],
  "line": "A knife wound on the right chest. Very breathless, trachea pushed to the left, neck veins distended.",
  "dx": "Tension pneumothorax",
  "outcome": "Needle decompression then a chest drain; blood pressure recovered within minutes.",
  "takeaways": [
   "Tension pneumothorax is a clinical diagnosis: do not wait for an X-ray.",
   "Hyperresonance, absent breath sounds, deviated trachea.",
   "It causes obstructive shock.",
   "Decompress at once."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Which diagnosis?",
    "ev": "The right chest does not move.",
    "hints": [
     "Air in the pleura.",
     "Under pressure.",
     "The trachea is pushed away.",
     "Low blood pressure and full neck veins.",
     "It gets worse with every breath."
    ],
    "answer": "Tension pneumothorax",
    "key": 3,
    "why": "Hypoxia, shock, tracheal deviation and distended neck veins after chest trauma: tension pneumothorax.",
    "contenders": [
     [
      "Tension pneumothorax",
      "Air under pressure."
     ],
     [
      "Pneumothorax",
      "No shock."
     ],
     [
      "Cardiac tamponade",
      "Trachea central."
     ],
     [
      "Haemorrhagic shock",
      "Flat neck veins."
     ]
    ],
    "src": [
     [
      "fa-respiratory",
      "Respiratory function: hypoxaemia and hypercapnia",
      2
     ],
     [
      "semio-resp-syndromes",
      "Thoracic syndromes",
      2
     ]
    ]
   },
   {
    "id": "s",
    "label": "Syndrome",
    "list": "syn",
    "q": "What do you find on the right side?",
    "ev": "You percuss and listen.",
    "hints": [
     "Percussion is hyperresonant.",
     "Fremitus is decreased.",
     "Breath sounds are absent.",
     "Air, not fluid.",
     "Pleural air syndrome."
    ],
    "answer": "Pneumothorax",
    "key": 0,
    "why": "Hyperresonance, absent fremitus and absent breath sounds: the pneumothorax syndrome.",
    "contenders": [
     [
      "Pneumothorax",
      "Hyperresonant."
     ],
     [
      "Pleural effusion",
      "Dull."
     ],
     [
      "Hydropneumothorax",
      "Mixed, with a fluid level."
     ],
     [
      "Consolidation",
      "Bronchial breathing."
     ]
    ],
    "src": [
     [
      "semio-resp-syndromes",
      "Thoracic syndromes",
      2
     ]
    ]
   },
   {
    "id": "k",
    "label": "Shock",
    "list": "shock",
    "q": "Which shock is he in?",
    "ev": "Neck veins distended, BP 78/50.",
    "hints": [
     "The neck veins are full.",
     "The heart is not damaged.",
     "Blood cannot return to the heart.",
     "Same family as massive PE and tamponade.",
     "Obstruction."
    ],
    "answer": "Obstructive shock",
    "key": 4,
    "why": "The pressure in the chest blocks venous return: obstructive shock.",
    "contenders": [
     [
      "Obstructive shock",
      "Blocked return."
     ],
     [
      "Haemorrhagic shock",
      "Flat veins."
     ],
     [
      "Cardiogenic shock",
      "Pump failure."
     ],
     [
      "Spinal shock",
      "Cord injury."
     ]
    ],
    "src": [
     [
      "fa-cardiovascular",
      "Cardiovascular function: shock",
      2
     ]
    ]
   },
   {
    "id": "r",
    "label": "Rhythm",
    "list": "rhythm",
    "q": "His monitor shows a regular rhythm at 136 with normal P waves. Which rhythm?",
    "ev": "The heart is compensating.",
    "hints": [
     "Regular.",
     "Normal P waves.",
     "Fast.",
     "A response to shock.",
     "From the sinus node."
    ],
    "answer": "Sinus tachycardia",
    "key": 4,
    "why": "Shock drives a sinus tachycardia.",
    "contenders": [
     [
      "Sinus tachycardia",
      "Regular, normal P."
     ],
     [
      "Atrial flutter",
      "Sawtooth."
     ],
     [
      "Ventricular tachycardia",
      "Broad QRS."
     ],
     [
      "Complete heart block",
      "Slow."
     ]
    ],
    "src": [
     [
      "semio-cv-arrhythmia",
      "Arrhythmias",
      2
     ]
    ]
   },
   {
    "id": "g",
    "label": "Gas",
    "list": "gas",
    "q": "Before decompression: pH 7.24, PaCO₂ 62 mmHg, HCO₃⁻ 25 mmol/L. Which disorder?",
    "ev": "The right lung is collapsed.",
    "hints": [
     "pH is low.",
     "PaCO₂ is high.",
     "HCO₃⁻ is normal.",
     "He cannot ventilate.",
     "Acute."
    ],
    "answer": "Acute respiratory acidosis",
    "key": 4,
    "why": "Low pH, high PaCO₂, normal HCO₃⁻: acute respiratory acidosis from failed ventilation.",
    "contenders": [
     [
      "Acute respiratory acidosis",
      "High CO₂, acute."
     ],
     [
      "Metabolic acidosis",
      "Low HCO₃⁻."
     ],
     [
      "Acute respiratory alkalosis",
      "Low CO₂."
     ],
     [
      "Compensated respiratory acidosis",
      "High HCO₃⁻."
     ]
    ],
    "src": [
     [
      "fa-respiratory",
      "Respiratory function: hypoxaemia and hypercapnia",
      2
     ]
    ]
   }
  ],
  "n": 27
 },
 {
  "title": "Shaking hands before the exam",
  "who": "Woman, 26",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "124"
   ],
   [
    "BP",
    "146/70"
   ],
   [
    "RR",
    "18"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "37.6"
   ]
  ],
  "line": "Lost 7 kg in two months, hot all the time, shaking hands. Her eyes look prominent and gritty. A smooth goitre with a bruit.",
  "dx": "Graves' disease",
  "outcome": "TRAb positive. Carbimazole and propranolol; she later chose radioiodine.",
  "takeaways": [
   "Low TSH, high FT4: primary hyperthyroidism.",
   "Eye signs and a diffuse goitre: Graves.",
   "Anti-TSH receptor antibodies confirm it.",
   "Beta-blockers calm the adrenergic symptoms quickly."
  ],
  "stages": [
   {
    "id": "t",
    "label": "Pattern",
    "list": "thy",
    "q": "TSH < 0.01 mU/L, FT4 48 pmol/L. Which pattern?",
    "ev": "Her blood tests are back.",
    "hints": [
     "TSH is suppressed.",
     "FT4 is high.",
     "Negative feedback works.",
     "The thyroid itself is overactive.",
     "Primary."
    ],
    "answer": "Primary hyperthyroidism",
    "key": 4,
    "why": "Suppressed TSH with high FT4: primary hyperthyroidism.",
    "contenders": [
     [
      "Primary hyperthyroidism",
      "Low TSH, high FT4."
     ],
     [
      "TSH-secreting adenoma",
      "TSH not suppressed."
     ],
     [
      "Subclinical hyperthyroidism",
      "FT4 normal."
     ],
     [
      "Primary hypothyroidism",
      "High TSH."
     ]
    ],
    "src": [
     [
      "semio-endo-thyroid",
      "Thyroid semiology",
      2
     ],
     [
      "biochem-tutorial-2",
      "Tutorial 2: thyroid hormones",
      2
     ]
    ]
   },
   {
    "id": "d",
    "label": "Cause",
    "list": "dx",
    "q": "Which cause?",
    "ev": "Her eyes bulge.",
    "hints": [
     "Young woman.",
     "Diffuse, smooth goitre.",
     "A bruit over it.",
     "Exophthalmos.",
     "Autoimmune."
    ],
    "answer": "Graves' disease",
    "key": 3,
    "why": "Hyperthyroidism with a diffuse goitre and exophthalmos in a young woman: Graves' disease.",
    "contenders": [
     [
      "Graves' disease",
      "Eye signs."
     ],
     [
      "Toxic multinodular goitre",
      "Older, nodular, no eye signs."
     ],
     [
      "Toxic adenoma",
      "Single nodule."
     ],
     [
      "Thyroiditis",
      "Painful or postpartum, transient."
     ]
    ],
    "src": [
     [
      "semio-endo-thyroid",
      "Thyroid semiology",
      2
     ]
    ]
   },
   {
    "id": "s",
    "label": "Scan",
    "list": "test",
    "q": "If the antibodies were negative, which test would show the gland's uptake?",
    "ev": "You want to see how the gland takes up tracer.",
    "hints": [
     "Nuclear medicine.",
     "Technetium or iodine.",
     "Graves: diffuse high uptake.",
     "Thyroiditis: no uptake.",
     "Scintigraphy."
    ],
    "answer": "Thyroid scintigraphy",
    "key": 4,
    "why": "Scintigraphy shows diffuse uptake in Graves, a hot nodule in an adenoma, and low uptake in thyroiditis.",
    "contenders": [
     [
      "Thyroid scintigraphy",
      "Uptake."
     ],
     [
      "Thyroid ultrasound",
      "Shape and nodules."
     ],
     [
      "Fine-needle aspiration",
      "Nodules, cancer."
     ],
     [
      "Pituitary MRI",
      "Central causes."
     ]
    ],
    "src": [
     [
      "semio-endo-thyroid",
      "Thyroid semiology",
      2
     ]
    ]
   },
   {
    "id": "x",
    "label": "Crisis",
    "list": "dx",
    "q": "Two weeks after stopping her tablets she catches a chest infection: 41 °C, AF at 160, confused. What is it?",
    "ev": "Her flatmate brings her in.",
    "hints": [
     "High fever.",
     "Very fast heart.",
     "Confusion.",
     "Triggered by infection or stopping treatment.",
     "Life-threatening hyperthyroidism."
    ],
    "answer": "Thyroid storm",
    "key": 4,
    "why": "Fever, tachyarrhythmia and confusion in a hyperthyroid patient: thyroid storm.",
    "contenders": [
     [
      "Thyroid storm",
      "Decompensated."
     ],
     [
      "Sepsis",
      "Possible trigger, not the whole picture."
     ],
     [
      "Meningitis",
      "Neck stiffness."
     ],
     [
      "Myxoedema coma",
      "Hypothyroid, cold."
     ]
    ],
    "src": [
     [
      "semio-endo-thyroid",
      "Thyroid semiology",
      2
     ]
    ]
   },
   {
    "id": "b",
    "label": "Calm",
    "list": "edrug",
    "q": "Which drug quickly controls the tremor and heart rate?",
    "ev": "You want relief within hours.",
    "hints": [
     "It blocks adrenergic effects.",
     "Propranolol is used.",
     "It slows the heart.",
     "Avoid in asthma.",
     "Beta-blockade."
    ],
    "answer": "Beta-blocker",
    "key": 4,
    "why": "Beta-blockers control tremor, palpitations and tachycardia while antithyroid drugs take weeks.",
    "contenders": [
     [
      "Beta-blocker",
      "Fast relief."
     ],
     [
      "IV hydrocortisone",
      "Used in storm, not for tremor."
     ],
     [
      "IV adrenaline",
      "Worse."
     ],
     [
      "H1 antihistamine",
      "No effect."
     ]
    ],
    "src": [
     [
      "pharma-dynamics",
      "Pharmacodynamics",
      2
     ]
    ]
   }
  ],
  "n": 28
 },
 {
  "title": "Vomiting blood, yellow eyes",
  "who": "Man, 56",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "120"
   ],
   [
    "BP",
    "88/54"
   ],
   [
    "RR",
    "22"
   ],
   [
    "SpO₂",
    "96%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Vomited a large amount of bright red blood. Heavy drinker for 30 years. Spider naevi, a swollen belly, palm redness.",
  "dx": "Bleeding oesophageal varices from cirrhosis",
  "outcome": "Resuscitation, terlipressin, antibiotics and band ligation; bleeding stopped. Lactulose for confusion on day 2.",
  "takeaways": [
   "Haematemesis in a cirrhotic: varices until proven otherwise.",
   "Portal hypertension opens oesophageal collaterals.",
   "Endoscopy with band ligation.",
   "Bleeding can trigger hepatic encephalopathy."
  ],
  "stages": [
   {
    "id": "b",
    "label": "Bleeding",
    "list": "bleed",
    "q": "Where does the blood come from?",
    "ev": "Bright red vomit.",
    "hints": [
     "It was vomited.",
     "Above the ligament of Treitz.",
     "Not from the lungs: no cough.",
     "Not from the nose.",
     "From the upper gut."
    ],
    "answer": "Upper GI bleeding",
    "key": 1,
    "why": "Vomited blood (haematemesis) comes from above the ligament of Treitz.",
    "contenders": [
     [
      "Upper GI bleeding",
      "Haematemesis."
     ],
     [
      "Haemoptysis",
      "Coughed, frothy."
     ],
     [
      "Swallowed epistaxis",
      "Nose first."
     ],
     [
      "Lower GI bleeding",
      "Per rectum."
     ]
    ],
    "src": [
     [
      "semio-gi-bleeding",
      "Gastrointestinal bleeding",
      2
     ]
    ]
   },
   {
    "id": "l",
    "label": "Liver",
    "list": "dx",
    "q": "What underlying disease do his signs show?",
    "ev": "Spider naevi, palmar erythema, ascites.",
    "hints": [
     "Signs of chronic liver disease.",
     "Alcohol for 30 years.",
     "Ascites.",
     "A small, hard liver.",
     "Scarring with nodules."
    ],
    "answer": "Cirrhosis",
    "key": 4,
    "why": "Spider naevi, palmar erythema and ascites in a heavy drinker: cirrhosis.",
    "contenders": [
     [
      "Cirrhosis",
      "Chronic liver disease."
     ],
     [
      "Alcoholic hepatitis",
      "Acute, fever, tender liver."
     ],
     [
      "Budd-Chiari syndrome",
      "Blocked hepatic veins."
     ],
     [
      "Hepatic steatosis",
      "No portal hypertension."
     ]
    ],
    "src": [
     [
      "semio-gi-ascites",
      "Ascites",
      2
     ],
     [
      "semio-gi-hepatomegaly",
      "Hepatomegaly",
      2
     ]
    ]
   },
   {
    "id": "v",
    "label": "Source",
    "list": "dx",
    "q": "What is bleeding?",
    "ev": "Portal pressure is high.",
    "hints": [
     "Portal hypertension.",
     "Collaterals open to the systemic veins.",
     "In the lower oesophagus.",
     "Dilated veins.",
     "Varices."
    ],
    "answer": "Oesophageal varices",
    "key": 4,
    "why": "Portal hypertension opens collaterals in the lower oesophagus; varices bleed massively.",
    "contenders": [
     [
      "Oesophageal varices",
      "Portal hypertension."
     ],
     [
      "Bleeding peptic ulcer",
      "Commonest overall."
     ],
     [
      "Mallory-Weiss tear",
      "After retching, small."
     ],
     [
      "Oesophageal cancer",
      "Dysphagia, slow."
     ]
    ],
    "src": [
     [
      "semio-gi-bleeding",
      "Gastrointestinal bleeding",
      2
     ]
    ]
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Once resuscitated, which test diagnoses and treats it?",
    "ev": "Within 12 hours.",
    "hints": [
     "A camera.",
     "Through the mouth.",
     "Bands can be placed on the veins.",
     "Oesophagus, stomach, duodenum.",
     "Gastroscopy."
    ],
    "answer": "Upper GI endoscopy",
    "key": 4,
    "why": "Upper GI endoscopy confirms varices and treats them with band ligation.",
    "contenders": [
     [
      "Upper GI endoscopy",
      "Diagnose and band."
     ],
     [
      "Abdominal CT",
      "Not first."
     ],
     [
      "Colonoscopy",
      "Lower gut."
     ],
     [
      "Barium swallow",
      "No role in bleeding."
     ]
    ],
    "src": [
     [
      "semio-gi-bleeding",
      "Gastrointestinal bleeding",
      2
     ]
    ]
   },
   {
    "id": "e",
    "label": "Confusion",
    "list": "dx",
    "q": "On day 2 he is confused, with a flapping tremor. What is it?",
    "ev": "His bowels have not opened.",
    "hints": [
     "Blood in the gut is a protein load.",
     "Ammonia rises.",
     "The liver cannot clear it.",
     "Flapping tremor (asterixis).",
     "Brain dysfunction from liver failure."
    ],
    "answer": "Hepatic encephalopathy",
    "key": 4,
    "why": "Digested blood raises ammonia in a failing liver: hepatic encephalopathy, treated with lactulose.",
    "contenders": [
     [
      "Hepatic encephalopathy",
      "Ammonia."
     ],
     [
      "Alcohol withdrawal",
      "Tremor, sweating, day 2 to 3; consider it too."
     ],
     [
      "Subdural haematoma",
      "Falls, focal signs."
     ],
     [
      "Hypoglycaemia",
      "Check the glucose."
     ]
    ],
    "src": [
     [
      "semio-gi-ascites",
      "Ascites",
      2
     ]
    ]
   }
  ],
  "n": 29
 }
]);
