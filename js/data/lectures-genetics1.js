/* genetics1: 10 lectures, merged for upload. Edit the source files, not this one. */
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["genetics1-intro"] = {
 "id": "genetics1-intro",
 "subject": "genetics1",
 "group": "Molecular genetics",
 "title": "Introduction to molecular genetics: nucleic acids",
 "sourceFile": "Chapter 1 Introduction to molecular Genetics.pdf (Molecular Genetics, Pr. Amal Oudghiri)",
 "sourceUrl": "https://drive.google.com/file/d/1Eu-X8s7WNdoc3_jelmvabKt2Nu-VnwFn/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Genetics: genes, heredity, variation",
   "html": "<p><strong>Genetics</strong> studies <strong>genes</strong> (DNA segments carrying instructions for traits and functions), <strong>heredity</strong> (transmission from parents to offspring) and <strong>variation</strong> (DNA differences between individuals that give diversity). Applications: inherited diseases, forensics, agriculture, personalised medicine. DNA's base sequence codes for proteins, which determine the <strong>phenotype</strong> (set of observed traits); a non-functional protein gives a pathology, e.g. <strong>albinism</strong> (melanin) or <strong>diabetes</strong> (insulin). A human nucleus holds <strong>23 pairs of chromosomes (46)</strong>, best seen as a butterfly shape just before division; each is one very long DNA strand whose sections are genes.</p>\n<table><tr><th>Year</th><th>Milestone</th></tr>\n<tr><td>1865</td><td>Mendel: heredity patterns in peas</td></tr>\n<tr><td>1869</td><td>Miescher first identifies DNA (nuclein)</td></tr>\n<tr><td>1902 / 1915</td><td>Sutton and Boveri propose, Morgan confirms the chromosome theory</td></tr>\n<tr><td>1927</td><td>Muller: X-rays induce mutations</td></tr>\n<tr><td>1928</td><td>Griffith: transformation of bacteria</td></tr>\n<tr><td>1941</td><td>Beadle and Tatum: one gene-one enzyme</td></tr>\n<tr><td>1944</td><td>Avery, McLeod, McCarty: DNA is the transforming principle</td></tr>\n<tr><td>1950</td><td>Chargaff: A = T and C = G</td></tr>\n<tr><td>1952</td><td>Hershey and Chase: radioactive labelling shows DNA is responsible for heredity</td></tr>\n<tr><td>1953</td><td>Watson and Crick: double helix</td></tr>\n<tr><td>1961</td><td>Jacob and Monod: existence of mRNA</td></tr></table>"
  },
  {
   "id": "s1",
   "title": "DNA, RNA and the central dogma",
   "html": "<p><strong>DNA</strong> is the hereditary molecule passed from parents to offspring and holds the information to make proteins. It lies mainly in the <strong>nucleus</strong> (main genome) and also in <strong>mitochondria</strong>. <strong>Central dogma</strong>: DNA is copied by <strong>replication</strong> (DNA to DNA), transcribed into <strong>RNA</strong> (DNA to RNA), and RNA is translated into protein in the cytoplasm (<strong>translation</strong>). <strong>RNA</strong> (mRNA, tRNA, rRNA) is the intermediate molecule between DNA and protein. It is made from DNA, is usually single-stranded, has a ribose-phosphate backbone and uses uracil. Only mRNA is coding; <strong>rRNA</strong> with proteins forms the ribosome and tRNA carries amino acids.</p>"
  },
  {
   "id": "s2",
   "title": "The nucleotide",
   "html": "<p>Nucleic acids are linear polymers of <strong>nucleotides</strong> = <strong>phosphate</strong> + <strong>pentose sugar</strong> + <strong>nitrogenous base</strong>. The sugar connects phosphate and base and gives structural stability.</p>\n<table><tr><th>Sugar</th><th>Formula</th><th>Found in</th><th>Carbons 2′ and 3′</th></tr>\n<tr><td>Ribose</td><td>C5H10O5</td><td>RNA</td><td>OH at 2′ and 3′</td></tr>\n<tr><td>Deoxyribose</td><td>C5H10O4</td><td>DNA</td><td>H at 2′, OH at 3′</td></tr></table>\n<p><strong>Bases</strong>: purines <strong>A, G</strong> (six plus five-membered rings); pyrimidines <strong>C, T, U</strong> (one six-membered ring). <strong>Thymine = uracil with a methyl group at position 5.</strong> Purines pair with pyrimidines, <strong>A with T (or U), G with C</strong>, which gives a uniform helix width. Hydrogen bond donors and acceptors dictate specific pairing:</p>\n<table><tr><th>Base</th><th>Donors</th><th>Acceptors</th><th>Pair</th></tr>\n<tr><td>Adenine</td><td>1</td><td>1</td><td>with T or U: 2 bonds</td></tr>\n<tr><td>Guanine</td><td>2</td><td>1</td><td>with C: 3 bonds</td></tr>\n<tr><td>Cytosine</td><td>1</td><td>2</td><td>with G</td></tr></table>\n<p><strong>Phosphate groups</strong> link the sugars into the backbone and give DNA its <strong>negative charge</strong>. The <strong>N-glycosidic bond</strong> joins the sugar's <strong>C1′</strong> (reducing, hemiacetal carbon) to <strong>N1 of pyrimidines</strong> or <strong>N9 of purines</strong>; it is present in nucleosides and nucleotides alike. In a nucleotide the phosphate sits on the 3′ or 5′ hydroxyl.</p>\n<p><strong>Nucleoside</strong> = base + sugar; <strong>nucleotide</strong> = nucleoside + 1, 2 or 3 phosphates (mono-, di-, triphosphate).</p>\n<table><tr><th>Base</th><th>DNA nucleoside</th><th>RNA nucleoside</th><th>Nucleotide</th></tr>\n<tr><td>Adenine</td><td>Deoxyadenosine</td><td>Adenosine</td><td>dAMP/dATP; AMP/ATP</td></tr>\n<tr><td>Guanine</td><td>Deoxyguanosine</td><td>Guanosine</td><td>dGMP/dGTP; GMP/GTP</td></tr>\n<tr><td>Cytosine</td><td>Deoxycytidine</td><td>Cytidine</td><td>dCMP/dCTP; CMP/CTP</td></tr>\n<tr><td>Thymine / Uracil</td><td>Deoxythymidine</td><td>Uridine</td><td>dTMP/dTTP; UMP/UTP</td></tr></table>\n<p>Nucleotide names end in -ylate (deoxyadenylate, uridylate).</p>"
  },
  {
   "id": "s3",
   "title": "Polymerisation",
   "html": "<p>A nucleic acid sequence is defined <strong>only by the order of its bases</strong>; sugar and phosphate do not vary. Synthesis and sequence notation both run <strong>5′ to 3′</strong>: the <strong>3′-OH</strong> of the chain bonds with the incoming <strong>5′-phosphate</strong>, forming a <strong>3′-5′ phosphodiester bond</strong>. A polynucleotide has a 5′ phosphoryl end and a 3′ hydroxyl end. DNA is a double helix of two <strong>antiparallel</strong> strands (5′-3′ paired with 3′-5′), e.g. ATGAGTCCAAG over TACTCAGGTTCA read 3′ to 5′.</p>"
  }
 ],
 "exam": [
  "Genetics = genes, heredity, variation.",
  "Protein defect → phenotype/pathology (albinism, diabetes).",
  "DNA: nucleus and mitochondria.",
  "Central dogma: replication (DNA→DNA), transcription (DNA→RNA), translation (RNA→protein).",
  "Nucleotide = phosphate + pentose + base; nucleoside = sugar + base.",
  "Purines A, G; pyrimidines C, T, U. A-T/U, G-C.",
  "Thymine = uracil + methyl at C5.",
  "Phosphate backbone gives DNA its negative charge.",
  "N-glycosidic bond: C1′ to N1 (pyrimidines) or N9 (purines).",
  "Synthesis 5′→3′ via 3′-5′ phosphodiester bonds at the 3′-OH."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "The nucleotide and the central dogma",
   "caption": "Building blocks of DNA and the flow of genetic information. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"200\" y1=\"70\" x2=\"215\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"375\" y1=\"70\" x2=\"390\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"250\" y1=\"210\" x2=\"315\" y2=\"210\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"475\" y1=\"210\" x2=\"540\" y2=\"210\"/>",
   "parts": {
    "phos": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"40\" y=\"40\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Phosphate",
      "(backbone, − charge)"
     ],
     "lx": 120,
     "ly": 68
    },
    "sugar": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"215\" y=\"40\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Pentose: deoxyribose",
      "(DNA), ribose (RNA)"
     ],
     "lx": 295,
     "ly": 68
    },
    "base": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"390\" y=\"40\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Base: purines A, G;",
      "pyrimidines C, T, U"
     ],
     "lx": 470,
     "ly": 68
    },
    "bond": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"565\" y=\"40\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "N-glycosidic bond:",
      "C1′ to N9 / N1"
     ],
     "lx": 645,
     "ly": 68
    },
    "dna": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"90\" y=\"180\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "DNA",
      "(replication)"
     ],
     "lx": 170,
     "ly": 208
    },
    "rna": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"315\" y=\"180\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "RNA",
      "(transcription)"
     ],
     "lx": 395,
     "ly": 208
    },
    "prot": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d9ecec\" x=\"540\" y=\"180\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Protein",
      "(translation)"
     ],
     "lx": 620,
     "ly": 208
    }
   },
   "arrows": {
    "phos": [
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
    "sugar": [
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
    "base": [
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
    "bond": [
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
    "dna": [
     {
      "t": [
       90,
       188
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "rna": [
     {
      "t": [
       315,
       188
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "prot": [
     {
      "t": [
       540,
       188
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
   "q": "In genetics, the term variation means:",
   "options": [
    "Differences in DNA among individuals that lead to diverse traits",
    "Transmission of genetic information from parents to offspring",
    "Segments of DNA carrying instructions for traits and functions",
    "Changes in a protein's shape after it has been translated"
   ],
   "answer": 0,
   "why": "Genetics studies genes, heredity and variation. A gene is a DNA segment carrying instructions, heredity is transmission from parents to offspring, and variation is the DNA differences among individuals that give diversity in traits.",
   "notes": [
    "",
    "That is heredity, the transmission of genetic information between generations.",
    "That is the definition of a gene.",
    "Variation is defined at the DNA level, as differences between individuals' DNA."
   ],
   "tags": [
    "genetics - definitions"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    null,
    "variation-heredity",
    "variation-gene",
    "variation-protein"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-intro/08.webp",
     "lec": "Introduction to molecular genetics: nucleic acids",
     "n": 8
    }
   ],
   "followUps": {}
  },
  {
   "q": "In a human cell, DNA is found in the:",
   "options": [
    "Lysosomes",
    "Mitochondria",
    "Ribosomes",
    "Golgi apparatus",
    "Nucleus"
   ],
   "answers": [
    1,
    4
   ],
   "multi": true,
   "why": "The main genome lies in the nucleus, and mitochondria carry their own small DNA. The other organelles have none.",
   "notes": [
    "Lysosomes are digestive vesicles with no genome.",
    "",
    "Ribosomes are made of rRNA and protein; they read mRNA but hold no DNA.",
    "The Golgi processes and sorts proteins; it holds no genome.",
    ""
   ],
   "tags": [
    "DNA - localization"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "dna-lysosome",
    null,
    "dna-ribosome",
    "dna-golgi",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-intro/13.webp",
     "lec": "Introduction to molecular genetics: nucleic acids",
     "n": 13
    }
   ],
   "followUps": {}
  },
  {
   "q": "According to the central dogma of molecular biology:",
   "options": [
    "RNA acts as an intermediate molecule",
    "Transcription copies DNA into RNA",
    "Translation takes place in the nucleus",
    "Transcription turns RNA into protein",
    "Replication copies DNA into DNA"
   ],
   "answers": [
    0,
    1,
    4
   ],
   "multi": true,
   "why": "Information flows DNA to DNA by replication, DNA to RNA by transcription and RNA to protein by translation. RNA, as mRNA, tRNA and rRNA, is the intermediate, and proteins are made in the cytoplasm.",
   "notes": [
    "",
    "",
    "Protein synthesis takes place in the cytoplasm.",
    "Turning RNA into protein is translation; transcription makes RNA from DNA.",
    ""
   ],
   "tags": [
    "central dogma"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    null,
    "translation-site",
    "transcription-translation",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-intro/13.webp",
     "lec": "Introduction to molecular genetics: nucleic acids",
     "n": 13
    }
   ],
   "followUps": {}
  },
  {
   "q": "A nucleoside differs from a nucleotide in that it lacks:",
   "options": [
    "The nitrogenous base",
    "The N-glycosidic bond",
    "The phosphate group",
    "The pentose sugar"
   ],
   "answer": 2,
   "why": "Nucleoside = base + sugar, joined by the N-glycosidic bond. Adding one, two or three phosphates to the sugar's 5′ or 3′ hydroxyl gives a nucleotide: nucleoside mono-, di- or triphosphate.",
   "notes": [
    "A nucleoside keeps its base: nucleoside = base + sugar.",
    "The N-glycosidic bond joins base and sugar in nucleosides and nucleotides alike.",
    "",
    "A nucleoside keeps its sugar: nucleoside = base + sugar."
   ],
   "tags": [
    "nucleoside vs nucleotide"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "nucleoside-no-base",
    "nucleoside-no-glycosidic",
    null,
    "nucleoside-no-sugar"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-intro/20.webp",
     "lec": "Introduction to molecular genetics: nucleic acids",
     "n": 20
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which of these bases are pyrimidines?",
   "options": [
    "Cytosine",
    "Guanine",
    "Adenine",
    "Uracil",
    "Thymine"
   ],
   "answers": [
    0,
    3,
    4
   ],
   "multi": true,
   "why": "Pyrimidines, cytosine, thymine and uracil, have a single six-membered ring. Purines, adenine and guanine, have a six-membered ring fused to a five-membered ring.",
   "notes": [
    "",
    "Guanine is a purine, with fused six- and five-membered rings.",
    "Adenine is a purine, with fused six- and five-membered rings.",
    "",
    ""
   ],
   "tags": [
    "bases - purines and pyrimidines"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "guanine-pyrimidine",
    "adenine-pyrimidine",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-intro/17.webp",
     "lec": "Introduction to molecular genetics: nucleic acids",
     "n": 17
    }
   ],
   "followUps": {}
  },
  {
   "q": "Base pairing in the DNA double helix:",
   "options": [
    "Pairs cytosine with thymine",
    "Pairs adenine with guanine",
    "Depends on hydrogen bond donors and acceptors",
    "Keeps the width of the helix uniform",
    "Joins a two-ring base to a one-ring base"
   ],
   "answers": [
    2,
    3,
    4
   ],
   "multi": true,
   "why": "A pairs with T, or U in RNA, and G with C: each pair joins a two-ring purine to a one-ring pyrimidine, so the helix has the same width all along. Hydrogen bond donors and acceptors on the bases dictate which partner fits.",
   "notes": [
    "Cytosine and thymine are both pyrimidines; cytosine pairs with guanine.",
    "Adenine and guanine are both purines; adenine pairs with thymine, guanine with cytosine.",
    "",
    "",
    ""
   ],
   "tags": [
    "base pairing - helix width"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "pair-two-pyrimidines",
    "pair-two-purines",
    null,
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-intro/17.webp",
     "lec": "Introduction to molecular genetics: nucleic acids",
     "n": 17
    }
   ],
   "followUps": {}
  },
  {
   "q": "Thymine is uracil with an added:",
   "options": [
    "Fused five-membered ring",
    "Amino group at position 4",
    "Hydroxyl group at position 2",
    "Methyl group at position 5"
   ],
   "answer": 3,
   "why": "Thymine is 5-methyluracil: uracil with a methyl group, -CH3, at position 5. DNA uses thymine and RNA uses uracil in its place.",
   "notes": [
    "A fused five-membered ring defines purines; thymine is a pyrimidine.",
    "An amino group at position 4 is what cytosine carries.",
    "Position 2 carries a keto oxygen in all three pyrimidines; the difference is a methyl at 5.",
    ""
   ],
   "tags": [
    "thymine vs uracil"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "thymine-purine",
    "thymine-amino",
    "thymine-hydroxyl",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-intro/17.webp",
     "lec": "Introduction to molecular genetics: nucleic acids",
     "n": 17
    }
   ],
   "followUps": {}
  },
  {
   "q": "From the hydrogen bond donors and acceptors on each base, how many hydrogen bonds hold an A-T pair and a G-C pair?",
   "options": [
    "3 for both pairs",
    "2 for A-T and 3 for G-C",
    "3 for A-T and 2 for G-C",
    "2 for both pairs"
   ],
   "answer": 1,
   "why": "Adenine has 1 donor and 1 acceptor, matching thymine's 1 and 1: two hydrogen bonds. Guanine has 2 donors and 1 acceptor, matching cytosine's 1 donor and 2 acceptors: three hydrogen bonds.",
   "notes": [
    "A-T has two: adenine and thymine each carry one donor and one acceptor.",
    "",
    "Reversed: G-C has the extra bond, which makes GC-rich DNA more stable.",
    "G-C has three: guanine's 2 donors and 1 acceptor face cytosine's 1 donor and 2 acceptors."
   ],
   "tags": [
    "base pairing - hydrogen bonds"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "hbond-equal",
    null,
    "hbond-reversed",
    "hbond-equal"
   ],
   "followUps": {}
  },
  {
   "q": "The negative charge of DNA comes from its:",
   "options": [
    "Phosphate groups",
    "Nitrogenous bases",
    "Deoxyribose sugars",
    "Hydrogen bonds"
   ],
   "answer": 0,
   "why": "Phosphate groups link the sugars into the DNA backbone, and each carries a negative charge, which makes DNA a polyanion.",
   "notes": [
    "",
    "The bases are joined by hydrogen bonds inside the helix and carry no net negative charge.",
    "The sugar is neutral; it links the phosphate to the base.",
    "Hydrogen bonds hold the two strands together; they carry no charge."
   ],
   "tags": [
    "phosphate - negative charge"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "charge-bases",
    "charge-sugar",
    "charge-hbonds"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-intro/19.webp",
     "lec": "Introduction to molecular genetics: nucleic acids",
     "n": 19
    }
   ],
   "followUps": {}
  },
  {
   "q": "The N-glycosidic bond:",
   "options": [
    "Links the sugar's C1′ to N9 of a purine",
    "Links the sugar's C5′ to N1 of a pyrimidine",
    "Joins the phosphate to the sugar's 5′ carbon",
    "Links the sugar's C1′ to N1 of a pyrimidine",
    "Is found in nucleosides but not in nucleotides"
   ],
   "answers": [
    0,
    3
   ],
   "multi": true,
   "why": "The base attaches to C1′ of the pentose, its reducing or hemiacetal carbon, through N9 of a purine or N1 of a pyrimidine. The same bond is present in nucleosides and nucleotides.",
   "notes": [
    "",
    "It starts from C1′, the reducing carbon, not C5′, which carries the phosphate.",
    "The phosphate is joined to the sugar by a phosphoester bond, not a glycosidic one.",
    "",
    "Nucleotides keep the same N-glycosidic bond as nucleosides."
   ],
   "tags": [
    "N-glycosidic bond"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    "glycosidic-c5",
    "glycosidic-phosphate",
    null,
    "glycosidic-nucleotide"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-intro/20.webp",
     "lec": "Introduction to molecular genetics: nucleic acids",
     "n": 20
    }
   ],
   "followUps": {}
  },
  {
   "q": "Deoxyribose differs from ribose by having:",
   "options": [
    "A methyl group on carbon 5′",
    "Six carbons instead of five",
    "An H instead of an OH at carbon 2′",
    "An H instead of an OH at carbon 3′"
   ],
   "answer": 2,
   "why": "Ribose, C5H10O5, carries OH at 2′ and 3′; deoxyribose, C5H10O4, has H at 2′ and keeps the 3′-OH. Ribose is the RNA sugar, deoxyribose the DNA sugar.",
   "notes": [
    "Carbon 5′ is a CH2OH in both sugars; the methyl group difference is thymine versus uracil.",
    "Both are pentoses, five carbons each: C5H10O4 and C5H10O5.",
    "",
    "Both sugars keep the 3′-OH, which chain growth needs."
   ],
   "tags": [
    "ribose vs deoxyribose"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "deoxy-methyl",
    "deoxy-hexose",
    null,
    "deoxy-3prime"
   ],
   "followUps": {}
  },
  {
   "q": "Which of these are nucleosides?",
   "options": [
    "Deoxythymidine triphosphate",
    "Deoxyadenosine",
    "Uridine",
    "Cytidylate",
    "Deoxyguanylate"
   ],
   "answers": [
    1,
    2
   ],
   "multi": true,
   "why": "Nucleosides end in -osine or -idine: adenosine, guanosine, cytidine, uridine and their deoxy forms. Nucleotides end in -ylate or carry phosphate in the name: deoxyadenylate is dAMP, cytidylate CMP.",
   "notes": [
    "dTTP is a nucleotide, a nucleoside triphosphate.",
    "",
    "",
    "Cytidylate is CMP, a nucleotide: cytidine plus one phosphate.",
    "Deoxyguanylate is dGMP, a nucleotide: deoxyguanosine plus one phosphate."
   ],
   "tags": [
    "nucleoside and nucleotide names"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "nucleotide-name",
    null,
    null,
    "nucleotide-name",
    "nucleotide-name"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-intro/22.webp",
     "lec": "Introduction to molecular genetics: nucleic acids",
     "n": 22
    }
   ],
   "followUps": {}
  },
  {
   "q": "What sets the sequence of one nucleic acid apart from another?",
   "options": [
    "The type of pentose along the strand",
    "The order of its nitrogenous bases",
    "The kind of bond between the units",
    "The number of phosphates per unit"
   ],
   "answer": 1,
   "why": "Pentose and phosphate do not vary along a strand, so a nucleic acid sequence is defined only by the order of its bases, written 5′ to 3′.",
   "notes": [
    "The pentose is the same all along a strand: deoxyribose in DNA, ribose in RNA.",
    "",
    "All units are joined by the same 3′-5′ phosphodiester bond.",
    "Each unit in the chain carries one phosphate in the backbone."
   ],
   "tags": [
    "sequence - order of bases"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "sequence-sugar",
    null,
    "sequence-bond",
    "sequence-phosphate"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-intro/23.webp",
     "lec": "Introduction to molecular genetics: nucleic acids",
     "n": 23
    }
   ],
   "followUps": {}
  },
  {
   "q": "During the polymerization of a nucleic acid:",
   "options": [
    "Peptide bonds join adjacent nucleotides",
    "Each nucleotide is added to the 3′-OH of the chain",
    "The incoming nucleotide's 3′-OH bonds to the chain's 5′-phosphate",
    "The chain grows in the 5′ to 3′ direction",
    "A 3′-5′ phosphodiester bond is formed"
   ],
   "answers": [
    1,
    3,
    4
   ],
   "multi": true,
   "why": "The 3′-OH at the end of the growing chain bonds with the 5′-phosphate of the incoming nucleotide, forming a 3′-5′ phosphodiester bond, so synthesis runs 5′ to 3′. Sequences are written in the same direction.",
   "notes": [
    "Peptide bonds join amino acids; nucleotides are joined by phosphodiester bonds.",
    "",
    "Reversed: the chain's 3′-OH attacks the incoming nucleotide's 5′-phosphate.",
    "",
    ""
   ],
   "tags": [
    "polymerization - 5′ to 3′"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "polymerization-peptide",
    null,
    "polymerization-reversed",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-intro/23.webp",
     "lec": "Introduction to molecular genetics: nucleic acids",
     "n": 23
    },
    {
     "src": "files/slides/genetics1-intro/24.webp",
     "lec": "Introduction to molecular genetics: nucleic acids",
     "n": 24
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which strand pairs with 5′-ATGAGTCC-3′ in double-stranded DNA?",
   "options": [
    "5′-TACTCAGG-3′",
    "3′-UACUCAGG-5′",
    "3′-ATGAGTCC-5′",
    "3′-TACTCAGG-5′"
   ],
   "answer": 3,
   "why": "Each base faces its complement, A with T and G with C, and the two strands run antiparallel: under 5′-ATGAGTCC-3′ lies 3′-TACTCAGG-5′, read 5′-GGACTCAT-3′ when written in the usual direction.",
   "notes": [
    "The bases are right but the polarity is wrong: the partner strand is antiparallel.",
    "Uracil belongs to RNA; in DNA adenine pairs with thymine.",
    "That repeats the same bases; each base must face its complement, A with T and G with C.",
    ""
   ],
   "tags": [
    "complementary strand - antiparallel"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "strand-parallel",
    "strand-uracil",
    "strand-identical",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-intro/23.webp",
     "lec": "Introduction to molecular genetics: nucleic acids",
     "n": 23
    }
   ],
   "followUps": {}
  },
  {
   "q": "A double-stranded DNA sample contains 30% adenine. What percentage of its bases is guanine?",
   "options": [
    "20%",
    "30%",
    "70%",
    "40%"
   ],
   "answer": 0,
   "why": "By Chargaff's rules A = T and G = C. A = 30% gives T = 30%, so A + T = 60% and G + C = 40%, so G = 20%.",
   "notes": [
    "",
    "30% is the adenine, and so the thymine, content; guanine shares the remaining 40% with cytosine.",
    "70% is everything except adenine, which still includes thymine and cytosine.",
    "40% is guanine plus cytosine together; guanine is half of that."
   ],
   "tags": [
    "Chargaff's rules - calculation"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    null,
    "chargaff-calc-same",
    "chargaff-calc-rest",
    "chargaff-calc-gc"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-genome/07.webp",
     "lec": "The human genome",
     "n": 7
    }
   ]
  },
  {
   "q": "Hershey and Chase, in 1952, used radioactive labelling to show that:",
   "options": [
    "Hereditary information lies in the nucleus",
    "DNA is responsible for heredity",
    "Harmless bacteria can become pathogenic",
    "X-rays can induce mutations"
   ],
   "answer": 1,
   "why": "Hershey and Chase labelled phage DNA and protein with different radioactive isotopes and found that DNA, not protein, carries heredity, confirming Avery, MacLeod and McCarty's 1944 finding that DNA is the transforming principle.",
   "notes": [
    "Hammerling showed in the 1930s that hereditary information is held in the nucleus of eukaryotic cells.",
    "",
    "Griffith's 1928 transformation experiments turned non-pathogenic strains pathogenic.",
    "Muller showed in 1927 that X-rays induce mutations."
   ],
   "tags": [
    "history - Hershey and Chase"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    "history-hammerling",
    null,
    "history-griffith",
    "history-muller"
   ],
   "followUps": {}
  },
  {
   "q": "Which scientists are correctly matched with their contribution?",
   "options": [
    "Mendel: one gene-one enzyme hypothesis",
    "Miescher: first identified DNA as nuclein",
    "Jacob and Monod: existence of messenger RNA",
    "Watson and Crick: double helix structure",
    "Morgan: DNA as the transforming principle"
   ],
   "answers": [
    1,
    2,
    3
   ],
   "multi": true,
   "why": "Miescher identified nuclein in 1869, Watson and Crick proposed the double helix in 1953, and Jacob and Monod proposed mRNA in 1961. Mendel founded heredity patterns, Beadle and Tatum proposed one gene-one enzyme, and Morgan's group confirmed the chromosome theory.",
   "notes": [
    "Mendel described patterns of heredity in pea plants in 1865; one gene-one enzyme is Beadle and Tatum, 1941.",
    "",
    "",
    "",
    "Morgan's fly room confirmed the chromosome theory of heredity; the transforming principle is Avery, MacLeod and McCarty, 1944."
   ],
   "tags": [
    "history - timeline"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    "history-mendel",
    null,
    null,
    null,
    "history-morgan"
   ],
   "followUps": {}
  },
  {
   "q": "The nucleus of a human body cell holds:",
   "options": [
    "46 pairs of chromosomes",
    "23 chromosomes in all",
    "22 chromosomes in all",
    "23 pairs of chromosomes"
   ],
   "answer": 3,
   "why": "Each nucleus holds 23 pairs of chromosomes, 46 in all, each a very long DNA strand of which genes are sections. Their butterfly shape is best seen just before the cell divides.",
   "notes": [
    "46 is the total number of chromosomes, not the number of pairs.",
    "23 is the number of pairs, or the count in a gamete; body cells hold 46.",
    "22 is the number of autosome pairs; the total is 46.",
    ""
   ],
   "tags": [
    "chromosome number"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    "chromosome-count-doubled",
    "chromosome-count-haploid",
    "chromosome-count-autosomes",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-intro/08.webp",
     "lec": "Introduction to molecular genetics: nucleic acids",
     "n": 8
    }
   ],
   "followUps": {}
  },
  {
   "q": "DNA is made of :",
   "options": [
    "nitrogenous bases",
    "amino-acids",
    "proteins",
    "phosphate",
    "deoxyribose"
   ],
   "answers": [
    0,
    3,
    4
   ],
   "multi": true,
   "why": "DNA is a linear polymer of nucleotides, and each nucleotide is a pentose sugar, deoxyribose in DNA, plus a phosphate group plus a nitrogenous base.",
   "notes": [
    "",
    "Amino acids are the monomers of proteins; DNA's monomers are nucleotides.",
    "DNA is a nucleic acid, a polymer of nucleotides; histones package it but are not part of the molecule.",
    "",
    ""
   ],
   "tags": [
    "DNA - chemical composition"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "dna-amino-acids",
    "dna-protein",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-intro/15.webp",
     "lec": "Introduction to molecular genetics: nucleic acids",
     "n": 15
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-molbio-jan23",
    "label": "Molecular biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "Erwin Chargaff rule consists of :",
   "options": [
    "Uracil = Adenine",
    "A=G, C=T",
    "Purine = pyrimidine",
    "A=T and C=G",
    "The amount of Adenine, thymine, guanine and cytosine are not equal"
   ],
   "answers": [
    2,
    3
   ],
   "multi": true,
   "why": "Chargaff, 1950, found that in DNA the amount of adenine equals thymine and cytosine equals guanine. Since A and G are purines and T and C pyrimidines, total purines equal total pyrimidines, which fits purine-pyrimidine pairing in the double helix.",
   "notes": [
    "Uracil is an RNA base; Chargaff's rule concerns double-stranded DNA, where adenine equals thymine.",
    "Adenine and guanine are not present in equal amounts, and neither are cytosine and thymine; Chargaff found A = T and C = G.",
    "",
    "",
    "Chargaff's rule is about equalities: A = T and C = G in double-stranded DNA."
   ],
   "tags": [
    "Chargaff's rules"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "chargaff-uracil",
    "chargaff-swapped",
    null,
    null,
    "chargaff-unequal"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-intro/17.webp",
     "lec": "Introduction to molecular genetics: nucleic acids",
     "n": 17
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-molbio-jan23",
    "label": "Molecular biology exam 2023"
   },
   "followUps": {},
   "clip": {
    "url": "https://www.youtube.com/watch?v=Top20VxcN1U",
    "start": 0,
    "end": 267,
    "caption": "Chargaff's rule: A pairs with T and G with C, so purines equal pyrimidines."
   }
  },
  {
   "q": "RNA",
   "options": [
    "doesn’t have a backbone",
    "Made from DNA",
    "There are many kinds",
    "Doesn’t have Uracil",
    "Is double strand"
   ],
   "answers": [
    1,
    2
   ],
   "multi": true,
   "why": "RNA is made from a DNA template by transcription and is an intermediate between DNA and protein. There are several kinds, mRNA, tRNA and rRNA among them. It is usually single-stranded, has a ribose-phosphate backbone and uses uracil instead of thymine.",
   "notes": [
    "RNA has a sugar-phosphate backbone too: ribose units joined by 3′-5′ phosphodiester bonds.",
    "",
    "",
    "Uracil is RNA's own base, taking the place of thymine.",
    "RNA is usually a single strand; the double helix is DNA."
   ],
   "tags": [
    "RNA - general features"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "rna-no-backbone",
    null,
    null,
    "rna-no-uracil",
    "rna-double-strand"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-intro/13.webp",
     "lec": "Introduction to molecular genetics: nucleic acids",
     "n": 13
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-molbio-jan23",
    "label": "Molecular biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "Which carbon molecules in the deoxyribose is/are linked to the phosphate molecule?",
   "options": [
    "5’",
    "1’",
    "4’",
    "2’",
    "3’"
   ],
   "answers": [
    0,
    4
   ],
   "multi": true,
   "why": "In a nucleotide the phosphate is esterified to the 5′ or 3′ hydroxyl of the pentose. In the strand, the 3′-OH of one sugar bonds to the 5′-phosphate of the next, forming a 3′-5′ phosphodiester bond, so each deoxyribose is linked to phosphate at C3′ and C5′.",
   "notes": [
    "",
    "C1′ carries the nitrogenous base through the N-glycosidic bond.",
    "C4′ is a ring carbon bonded to the ring oxygen; it carries no phosphate.",
    "C2′ carries only a hydrogen in deoxyribose, where ribose has an OH.",
    ""
   ],
   "tags": [
    "phosphodiester bond - sugar carbons"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    "c1-phosphate",
    "c4-phosphate",
    "c2-phosphate",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-intro/20.webp",
     "lec": "Introduction to molecular genetics: nucleic acids",
     "n": 20
    },
    {
     "src": "files/slides/genetics1-intro/24.webp",
     "lec": "Introduction to molecular genetics: nucleic acids",
     "n": 24
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-molbio-jan23",
    "label": "Molecular biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "r-RNA",
   "options": [
    "Is a coding RNA",
    "Does the same function as the tRNA",
    "Found only in the cytoplasm",
    "Makes up the ribosomes structure",
    "Constitute 35% of the total RNA in the cell"
   ],
   "answers": [
    3
   ],
   "multi": true,
   "why": "Ribosomal RNA, with proteins, makes up the ribosome, where translation takes place. It is non-coding and is made in the nucleus, then assembled into ribosome subunits that work in the cytoplasm.",
   "notes": [
    "rRNA is a non-coding RNA: only mRNA carries codons that are translated into protein.",
    "tRNA brings amino acids to the ribosome; rRNA forms the ribosome itself.",
    "rRNA is made in the nucleus and assembled into ribosomes, so it is not found only in the cytoplasm; mitochondria have their own rRNA as well.",
    "",
    "rRNA is the most abundant RNA in the cell, but the 35% figure is wrong; the slides give no such share."
   ],
   "tags": [
    "rRNA - function"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "rrna-coding",
    "rrna-trna",
    "rrna-location",
    null,
    "rrna-share"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-intro/13.webp",
     "lec": "Introduction to molecular genetics: nucleic acids",
     "n": 13
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-molbio-jan23",
    "label": "Molecular biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "Which nucleotide component does the arrow mark?",
   "target": "phos",
   "options": [
    "N-glycosidic bond",
    "Phosphate group",
    "Nitrogenous bases",
    "Pentose sugar"
   ],
   "answer": 1,
   "why": "Phosphate group. Links sugars into the backbone and gives DNA its negative charge.",
   "notes": [
    "The N-glycosidic bond box joins the sugar's C1′ to N9 of a purine or N1 of a pyrimidine.",
    "",
    "The base box holds the purines A and G and the pyrimidines C, T and U.",
    "The pentose box is deoxyribose in DNA and ribose in RNA, joined to both phosphate and base."
   ],
   "tags": [
    "nucleotide and central dogma - diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "diagram-label",
    null,
    "diagram-label",
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "Name the component at the arrow.",
   "target": "sugar",
   "options": [
    "Phosphate group",
    "Pentose sugar",
    "N-glycosidic bond",
    "DNA"
   ],
   "answer": 1,
   "why": "Pentose sugar. Links to phosphate and base; deoxyribose in DNA, ribose in RNA.",
   "notes": [
    "The phosphate box links sugars into the backbone and gives DNA its negative charge.",
    "",
    "The N-glycosidic bond box joins the sugar's C1′ to N9 of a purine or N1 of a pyrimidine.",
    "The DNA box is the hereditary molecule, copied by replication."
   ],
   "tags": [
    "nucleotide and central dogma - diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "diagram-label",
    null,
    "diagram-label",
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "What does the arrowed box stand for?",
   "target": "base",
   "options": [
    "Pentose sugar",
    "Protein",
    "Nitrogenous bases",
    "N-glycosidic bond"
   ],
   "answer": 2,
   "why": "Nitrogenous bases. Purines (A, G) pair with pyrimidines (T/U, C): A-T/U, G-C, giving a uniform helix width.",
   "notes": [
    "The pentose box is deoxyribose in DNA and ribose in RNA, joined to both phosphate and base.",
    "The protein box is the product of translation in the cytoplasm.",
    "",
    "The N-glycosidic bond box joins the sugar's C1′ to N9 of a purine or N1 of a pyrimidine."
   ],
   "tags": [
    "nucleotide and central dogma - diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "diagram-label",
    "diagram-label",
    null,
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "Which link in the nucleotide is the arrow pointing to?",
   "target": "bond",
   "options": [
    "RNA",
    "DNA",
    "Nitrogenous bases",
    "N-glycosidic bond"
   ],
   "answer": 3,
   "why": "N-glycosidic bond. Joins the sugar's C1′ to N1 of pyrimidines or N9 of purines.",
   "notes": [
    "The RNA box is the intermediate made by transcription: mRNA, tRNA, rRNA.",
    "The DNA box is the hereditary molecule, copied by replication.",
    "The base box holds the purines A and G and the pyrimidines C, T and U.",
    ""
   ],
   "tags": [
    "nucleotide and central dogma - diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "diagram-label",
    "diagram-label",
    "diagram-label",
    null
   ],
   "followUps": {}
  },
  {
   "q": "Which molecule of the central dogma is at the arrow?",
   "target": "dna",
   "options": [
    "DNA",
    "N-glycosidic bond",
    "Nitrogenous bases",
    "Phosphate group"
   ],
   "answer": 0,
   "why": "DNA. Hereditary molecule in the nucleus and mitochondria; copied by replication.",
   "notes": [
    "",
    "The N-glycosidic bond box joins the sugar's C1′ to N9 of a purine or N1 of a pyrimidine.",
    "The base box holds the purines A and G and the pyrimidines C, T and U.",
    "The phosphate box links sugars into the backbone and gives DNA its negative charge."
   ],
   "tags": [
    "nucleotide and central dogma - diagram"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "diagram-label",
    "diagram-label",
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "Identify the molecule marked by the arrow.",
   "target": "rna",
   "options": [
    "Phosphate group",
    "DNA",
    "RNA",
    "Pentose sugar"
   ],
   "answer": 2,
   "why": "RNA. Intermediate molecule (mRNA, tRNA, rRNA) made by transcription.",
   "notes": [
    "The phosphate box links sugars into the backbone and gives DNA its negative charge.",
    "The DNA box is the hereditary molecule, copied by replication.",
    "",
    "The pentose box is deoxyribose in DNA and ribose in RNA, joined to both phosphate and base."
   ],
   "tags": [
    "nucleotide and central dogma - diagram"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "diagram-label",
    "diagram-label",
    null,
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "Which label belongs in the arrowed box?",
   "target": "prot",
   "options": [
    "Protein",
    "N-glycosidic bond",
    "RNA",
    "Pentose sugar"
   ],
   "answer": 0,
   "why": "Protein. Made by translation in the cytoplasm; determines the phenotype.",
   "notes": [
    "",
    "The N-glycosidic bond box joins the sugar's C1′ to N9 of a purine or N1 of a pyrimidine.",
    "The RNA box is the intermediate made by transcription: mRNA, tRNA, rRNA.",
    "The pentose box is deoxyribose in DNA and ribose in RNA, joined to both phosphate and base."
   ],
   "tags": [
    "nucleotide and central dogma - diagram"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "diagram-label",
    "diagram-label",
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "A boy with albinism has no melanin in his skin, hair and eyes. His DNA carries a change in a gene needed to make melanin. Which chain best links his DNA change to what is seen?",
   "options": [
    "DNA change, then altered protein by transcription, then altered mRNA by translation, no melanin",
    "DNA change, then altered mRNA by transcription, then a non-functional protein by translation",
    "DNA change, then altered mRNA by replication, which itself fails to make the melanin pigment",
    "DNA change in his mitochondria only, since the main genome lies in the mitochondria",
    "DNA change, which itself should have acted as the catalyst making melanin, so none is made"
   ],
   "answer": 1,
   "why": "The base sequence of DNA codes for proteins, and proteins determine the phenotype. The central dogma runs DNA → RNA by transcription, then RNA → protein by translation in the cytoplasm. A change in the gene gives an altered mRNA and then a non-functional protein, here one needed for melanin; that is how albinism arises.",
   "notes": [
    "The order is swapped: transcription makes RNA from DNA, and translation makes protein from RNA.",
    "",
    "Replication copies DNA into DNA; RNA is made by transcription, and it is a protein, not the mRNA, that does the work.",
    "The main genome is in the nucleus; mitochondria hold a small extra genome.",
    "DNA holds the information; proteins, made from it, do the work in the cell."
   ],
   "miss": [
    "transcription-translation-swapped",
    null,
    "replication-makes-rna",
    "main-genome-mitochondria",
    "dna-as-catalyst"
   ],
   "tags": [
    "clinical-case",
    "Central dogma - genotype to phenotype"
   ],
   "level": "application",
   "sec": "s1",
   "followUps": {
    "0": [
     {
      "q": "Which process makes RNA from DNA, and which makes protein from RNA?",
      "options": [
       "Translation, then transcription",
       "Replication, then translation",
       "Transcription, then replication",
       "Transcription, then translation"
      ],
      "answer": 3,
      "why": "Transcription copies DNA into RNA; translation reads the RNA to make protein, in the cytoplasm. Replication copies DNA into DNA.",
      "notes": [
       "This is the reverse order.",
       "Replication makes DNA from DNA, not RNA.",
       "Replication makes DNA, not protein.",
       ""
      ],
      "tags": [
       "Transcription and translation"
      ],
      "level": "application"
     }
    ]
   }
  },
  {
   "q": "A laboratory reads one strand of a patient's gene as 5′-ATGCCGAA-3′. The report must give the paired strand, also written from 5′ to 3′. Which is it?",
   "options": [
    "5′-TACGGCTT-3′",
    "5′-AAGCCGTA-3′",
    "5′-TTCGGCAT-3′",
    "5′-UACGGCUU-3′",
    "5′-ATGCCGAA-3′"
   ],
   "answer": 2,
   "why": "The two strands are complementary, A with T and G with C, and antiparallel: the partner of 5′-ATGCCGAA-3′ runs 3′-TACGGCTT-5′. Written from its own 5′ end, that is 5′-TTCGGCAT-3′. Writing the complement without reversing it gives the wrong direction.",
   "notes": [
    "These are the right bases, but read 3′ to 5′; written 5′ to 3′ the order must be reversed.",
    "This only reverses the strand without pairing the bases.",
    "",
    "Uracil belongs to RNA; a DNA strand pairs A with T.",
    "This is the original strand itself, not its partner."
   ],
   "miss": [
    "complement-not-reversed",
    "reversed-not-complemented",
    null,
    "uracil-in-dna",
    "same-strand"
   ],
   "tags": [
    "clinical-case",
    "Antiparallel strands - complement written 5′ to 3′"
   ],
   "level": "application",
   "sec": "s3",
   "followUps": {
    "0": [
     {
      "q": "In double-stranded DNA, how do the two strands run?",
      "options": [
       "Antiparallel, one 5′→3′ facing the other 3′→5′",
       "Parallel, both from 5′ to 3′ in the same direction",
       "Antiparallel, with A paired to G and C paired to T",
       "Parallel, with each strand made of identical bases"
      ],
      "answer": 0,
      "why": "DNA is a double helix of two antiparallel strands: 5′→3′ paired with 3′→5′, with A opposite T and G opposite C. To write the partner strand 5′ to 3′, take the complement and reverse it.",
      "notes": [
       "",
       "The strands run in opposite directions, not the same one.",
       "The strands are antiparallel, but A pairs with T and G with C.",
       "The strands are complementary, not identical."
      ],
      "tags": [
       "DNA - antiparallel strands"
      ],
      "level": "application"
     }
    ]
   }
  },
  {
   "q": "A genetic test uses a 10-nucleotide DNA probe, 5′-GCATGCCTAG-3′, that pairs fully with a patient's DNA. How many hydrogen bonds hold the probe on its target, and would a probe of the same length but richer in A and T hold by more or fewer?",
   "options": [
    "24; fewer",
    "26; more",
    "20; the same",
    "26; fewer",
    "30; fewer"
   ],
   "answer": 3,
   "why": "The probe has 6 G or C and 4 A or T. From their hydrogen bond donors and acceptors, a G-C pair holds by 3 hydrogen bonds and an A-T pair by 2: 6 × 3 + 4 × 2 = 18 + 8 = 26. A probe richer in A and T swaps 3-bond pairs for 2-bond pairs, so it holds by fewer.",
   "notes": [
    "24 comes from swapping the counts, 2 bonds per G-C and 3 per A-T; it is the other way round.",
    "26 is right, but A-T pairs hold by 2 bonds, fewer than G-C pairs, so more A and T means fewer bonds.",
    "Pairs do not all hold by 2 bonds: G-C pairs hold by 3.",
    "",
    "30 counts 3 bonds for every pair; A-T pairs hold by only 2."
   ],
   "miss": [
    "at3-gc2",
    "at-more-bonds",
    "all-pairs-two",
    null,
    "all-pairs-three"
   ],
   "tags": [
    "clinical-case",
    "Hydrogen bonds - A-T versus G-C"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "0": [
     {
      "q": "Guanine offers 2 hydrogen bond donors and 1 acceptor; cytosine offers 1 donor and 2 acceptors. How many hydrogen bonds join them?",
      "options": [
       "2",
       "4",
       "3",
       "1"
      ],
      "answer": 2,
      "why": "Each donor on one base faces an acceptor on the other: guanine's 2 donors meet 2 of cytosine's acceptors, and cytosine's 1 donor meets guanine's 1 acceptor, giving 3 hydrogen bonds. Adenine, with 1 donor and 1 acceptor, forms 2 with thymine.",
      "notes": [
       "2 is the A-T pair, whose bases have 1 donor and 1 acceptor each.",
       "There are only 3 donor-acceptor matches between the two bases.",
       "",
       "Each base offers more than one match."
      ],
      "tags": [
       "G-C pairing - hydrogen bonds"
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
   "html": "<strong>Nucleoside against nucleotide</strong>: <strong>nucleoside = base + sugar</strong>; <strong>nucleotide = nucleoside + one, two or three phosphates</strong>. The <strong>phosphates give DNA its negative charge</strong>, and the <strong>N-glycosidic bond</strong> joins the sugar's <strong>C1′</strong> to <strong>N1 of a pyrimidine or N9 of a purine</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Purines against pyrimidines</strong>: <strong>A and G are purines</strong> (two rings), <strong>C, T and U pyrimidines</strong> (one ring). <strong>A pairs with T or U by 2 hydrogen bonds, G with C by 3</strong> — and a purine always facing a pyrimidine is what gives the helix its <strong>uniform width</strong>. <strong>Thymine is uracil with a methyl at position 5</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Ribose against deoxyribose</strong>: ribose carries <strong>OH at both 2′ and 3′</strong>; deoxyribose has <strong>H at 2′</strong>. That missing 2′-OH is exactly why <strong>DNA is the more stable of the two</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Polymerisation runs 5′ → 3′</strong>, always: the chain's <strong>3′-OH</strong> attacks the incoming nucleotide's <strong>5′-phosphate</strong>, making a <strong>3′-5′ phosphodiester bond</strong>. A polynucleotide has a <strong>5′ phosphoryl end and a 3′ hydroxyl end</strong>, and the two strands are <strong>antiparallel</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The dates that come up</strong>: <strong>1865</strong> Mendel · <strong>1869</strong> Miescher isolates nuclein · <strong>1928</strong> Griffith's transformation · <strong>1944</strong> Avery, MacLeod and McCarty — DNA is the transforming principle · <strong>1950</strong> Chargaff · <strong>1952</strong> Hershey and Chase · <strong>1953</strong> Watson and Crick · <strong>1961</strong> Jacob and Monod."
  },
  {
   "t": "note",
   "html": "<strong>The central dogma, with the three verbs</strong>: <strong>replication</strong> DNA → DNA · <strong>transcription</strong> DNA → RNA · <strong>translation</strong> RNA → protein, in the cytoplasm. Of the RNAs, <strong>only mRNA is coding</strong>."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Define genetics, gene, heredity, variation.",
   "back": "Genetics: study of genes, heredity and variation. Gene: DNA segment with instructions. Heredity: transmission to offspring. Variation: DNA differences between individuals."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Central dogma?",
   "back": "DNA → (replication) DNA; DNA → (transcription) RNA; RNA → (translation) protein."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Components of a nucleotide?",
   "back": "Phosphate group, pentose sugar (deoxyribose/ribose), nitrogenous base."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Purines, pyrimidines and pairing?",
   "back": "Purines A, G; pyrimidines C, T (DNA), U (RNA); A-T/U and G-C, uniform helix width."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Nucleoside vs nucleotide?",
   "back": "Nucleoside: base + sugar (deoxyadenosine). Nucleotide: nucleoside + phosphate (dAMP, dATP)."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "N-glycosidic bond?",
   "back": "Links the sugar's C1′ to N1 of pyrimidines or N9 of purines."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "How are nucleotides joined?",
   "back": "The 3′-OH of the chain bonds the 5′-phosphate of the next nucleotide: 3′-5′ phosphodiester bond; synthesis 5′→3′."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Thymine vs uracil?",
   "back": "Thymine is uracil with a methyl group at C5; T in DNA, U in RNA."
  },
  {
   "id": "img-phos",
   "type": "image",
   "target": "phos",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Phosphate group. Links sugars into the backbone and gives DNA its negative charge."
  },
  {
   "id": "img-sugar",
   "type": "image",
   "target": "sugar",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Pentose sugar. Links to phosphate and base; deoxyribose in DNA, ribose in RNA."
  },
  {
   "id": "img-base",
   "type": "image",
   "target": "base",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Nitrogenous bases. Purines (A, G) pair with pyrimidines (T/U, C): A-T/U, G-C, giving a uniform helix width."
  },
  {
   "id": "img-bond",
   "type": "image",
   "target": "bond",
   "front": "What is at the arrow, and why does it matter?",
   "back": "N-glycosidic bond. Joins the sugar's C1′ to N1 of pyrimidines or N9 of purines."
  },
  {
   "id": "img-dna",
   "type": "image",
   "target": "dna",
   "front": "What is at the arrow, and why does it matter?",
   "back": "DNA. Hereditary molecule in the nucleus and mitochondria; copied by replication."
  },
  {
   "id": "img-rna",
   "type": "image",
   "target": "rna",
   "front": "What is at the arrow, and why does it matter?",
   "back": "RNA. Intermediate molecule (mRNA, tRNA, rRNA) made by transcription."
  },
  {
   "id": "img-prot",
   "type": "image",
   "target": "prot",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Protein. Made by translation in the cytoplasm; determines the phenotype."
  }
 ],
 "deeper": [
  {
   "title": "Why purines always pair with pyrimidines",
   "html": "<p>A purine has two rings and a pyrimidine one. Pairing a large base with a small one keeps the distance between the two backbones constant all along the helix, so DNA has a uniform width. The specific hydrogen-bond patterns then make A pair only with T (or U) and G only with C, which is what makes copying accurate.</p><p class='src'>Source: the lecture's nitrogen bases slide.</p>"
  },
  {
   "title": "Why DNA grows only 5′ to 3′",
   "html": "<p>Polymerases can only attach a new nucleotide to a free 3′-OH, using the energy of the incoming nucleotide's triphosphate. That is why chains grow 5′→3′ and why sequences are written in that direction; it also explains why one strand must be copied in pieces during replication, the subject of the next chapter.</p><p class='src'>Source: the lecture's polymerisation slides.</p>"
  }
 ],
 "resources": [
  {
   "title": "Deoxyribonucleic acid (DNA) fact sheet (NHGRI)",
   "url": "https://www.genome.gov/about-genomics/fact-sheets/Deoxyribonucleic-Acid-Fact-Sheet",
   "kind": "Article",
   "why": "Structure and function of DNA.",
   "note": ""
  },
  {
   "title": "Central dogma (Khan Academy)",
   "url": "https://www.khanacademy.org/science/ap-biology/gene-expression-and-regulation",
   "kind": "Website",
   "why": "Replication, transcription and translation lessons.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Deoxyribonucleic acid (DNA) fact sheet (NHGRI)",
   "url": "https://www.genome.gov/about-genomics/fact-sheets/Deoxyribonucleic-Acid-Fact-Sheet"
  },
  {
   "name": "Central dogma (Khan Academy)",
   "url": "https://www.khanacademy.org/science/ap-biology/gene-expression-and-regulation"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 0.2,
  "target": 31,
  "styleNote": "Molecular biology exam, January 2023, 5 items on this lecture: a short stem ending in ' :' or a bare topic word ('RNA', 'r-RNA'), five options, choose all, one to three right. Wrong lines swap Chargaff's pairs (A=G, C=T), deny RNA a backbone or uracil, call RNA double-stranded, give rRNA a coding role or the wrong share of cellular RNA, or link the phosphate to the wrong deoxyribose carbon. Also asked: what DNA is made of."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["genetics1-genome"] = {
 "id": "genetics1-genome",
 "subject": "genetics1",
 "group": "Molecular genetics",
 "title": "The human genome: DNA structure and organisation",
 "sourceFile": "Chapter 2 - Human genome.pdf (Molecular Genetics, Pr. Amal Oudghiri)",
 "sourceUrl": "https://drive.google.com/file/d/1nmUGbP0h8wHzhS6Ktc6K4xOhu2raP1Fr/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "History, Chargaff and where DNA lies",
   "html": "<p><strong>Watson and Crick</strong> published the double helix in 1953 (<em>Nature</em>, 171, 737-738). Wilkins and <strong>Rosalind Franklin</strong> contributed the X-ray diffraction Photo 51, which Franklin had set aside to pursue her research. Crick's Nobel medal was later auctioned (opening bid $250,000) to help fund the Francis Crick Institute (London, 2015).</p>\n<p><strong>Chargaff's rules</strong> (1949-1950): DNA is two strands in a right-handed double helix with complementary pairing <strong>A = T, G = C</strong>. Hence <strong>(A+G)/(T+C) = 1</strong>, purines equal pyrimidines, while <strong>(C+G)/(A+T) is not 1</strong> and the <strong>GC content is characteristic of a species</strong>. Pairing explains the rules structurally.</p>\n<p>Eukaryotic DNA lies mainly in the <strong>nucleus</strong> and also in <strong>mitochondria</strong>. <strong>Prokaryotic DNA</strong> lies in the cytoplasm as a naked circular molecule, without histones, and its genes have no introns.</p>"
  },
  {
   "id": "s1",
   "title": "Structure of DNA",
   "html": "<p>The two strands are <strong>complementary</strong> and held by weak <strong>hydrogen bonds</strong>; the sequence of one strand can be deduced from the other. Heat or alkaline conditions separate them (<strong>denaturation</strong>, reversible); they rejoin by <strong>renaturation or hybridisation</strong>.</p>\n<table><tr><th>Pair</th><th>Hydrogen bonds</th><th>Energy</th></tr><tr><td>A=T</td><td>2</td><td>about -21 kJ</td></tr><tr><td>G≡C</td><td>3</td><td>about -63 kJ</td></tr></table>\n<p>A G+C-rich stretch has more hydrogen bonds and so needs more heat to denature. The helix is stable because a two-ring purine always faces a one-ring pyrimidine and A-T and G-C pairs have the same geometry, giving uniform width and symmetry; base stacking also helps (beyond the slides).</p>\n<p>The helical form depends on sequence and ionic environment; A-DNA and B-DNA are the most common, Z-DNA is rare. Other factors: sugar puckering, base orientation, bp per turn, groove width and depth, diameter and handedness.</p>\n<table><tr><th>Feature</th><th>B-DNA</th><th>A-DNA</th><th>Z-DNA</th></tr>\n<tr><td>Handedness</td><td>Right</td><td>Right</td><td><strong>Left</strong></td></tr>\n<tr><td>Diameter</td><td>~2.0 nm</td><td>~2.3 nm</td><td>~1.8 nm</td></tr>\n<tr><td>bp per turn</td><td>~10</td><td>~11</td><td>~12</td></tr>\n<tr><td>Grooves</td><td>Wide major, narrow minor</td><td>Deep major, shallow minor</td><td>Flattened major, narrow minor</td></tr>\n<tr><td>Sugar pucker</td><td>C2′-endo</td><td>C3′-endo</td><td>Alternating C2′-endo (pyrimidines) and C3′-endo (purines)</td></tr>\n<tr><td>Conditions</td><td>Most common, physiological</td><td>Dehydrated, or RNA-DNA hybrids</td><td>High salt, negative supercoiling, alternating purine-pyrimidine</td></tr>\n<tr><td>Base tilt</td><td>~6°</td><td>~20°</td><td>Bases zigzag along the backbone</td></tr></table>\n<p><strong>B-DNA size</strong>: one turn = 10 bp = <strong>3.4 nm</strong>; 0.34 nm between consecutive nucleotides. Length is given in bp, kb (1 kb = 1,000 bp), daltons or nm: <strong>1 kb = 6.6 × 10⁵ Da = 340 nm</strong>, so 5 kb = 1,700 nm = 1.7 µm.</p>"
  },
  {
   "id": "s2",
   "title": "The human genome and its composition",
   "html": "<p>The <strong>genome</strong> is the complete genetic material of an individual or species (RNA in some viruses): <strong>coding</strong> sequences (transcribed, translated) and <strong>non-coding</strong> ones (not transcribed, or transcribed but not translated).</p>\n<table><tr><th>Milestone</th><th>Fact</th></tr>\n<tr><td>Human Genome Project</td><td>Began in <strong>1990</strong>; the slide says late 1988</td></tr>\n<tr><td>2001</td><td>Celera Genomics and the International Consortium publish drafts, ~92% complete</td></tr>\n<tr><td>2022</td><td><strong>T2T consortium</strong>: first truly complete genome, 3.055 billion bp; corrected earlier errors; ~200 million bp of new DNA (2,226 paralogous copies, 115 protein-coding); all centromeric satellite arrays and the short arms of the five acrocentric chromosomes</td></tr></table>\n<p><strong>In numbers</strong>: 3.055 billion bp, about 2.3 m per haploid genome; <strong>1-5% coding</strong> (19,969 genes); <strong>~45% repeated sequences</strong> (transposable elements SINE, LINE, LTR), which are substrates for homologous recombination (repair, restart of blocked forks, segregation) and so a source of genetic instability. Non-coding DNA is ~98-99%: introns, regulatory sequences, repeats, pseudogenes (\"junk DNA\", though many sequences have regulatory or structural roles). About 5% codes for proteins and ~0.5% is pseudogenes. Chromosomes 17, 19, 22 are gene-rich; 4, 8, 13, 18, Y gene-poor.</p>\n<p><strong>Gene</strong>: DNA sequence coding for functional RNAs and/or proteins; two copies in autosomes, one per parent; alternative splicing gives several isoforms. Genes are discontinuous: <strong>exons</strong> stay in the mature RNA, <strong>introns</strong> are removed in processing. The <strong>promoter</strong> lies upstream (5′) and controls transcription; <strong>enhancers and silencers</strong> act from a distance; <strong>UTRs</strong> regulate translation and mRNA stability but are not translated. <strong>Gene density</strong>: humans ~11 genes per 100,000 bp, yeast ~479; gene-poor regions are often near centromeres, gene-rich ones near telomeres.</p>\n<table><tr><th>Element</th><th>Features</th></tr>\n<tr><td>Pseudogene (12,000-20,000)</td><td>Resembles a gene but lost transcription or translation through mutations; \"non-expressed gene\"</td></tr>\n<tr><td>Single-copy genes</td><td>~15% of the genome; two copies per cell; e.g. ACTB, GAPDH, COL1A1, HK1</td></tr>\n<tr><td>Gene family (cluster)</td><td>~15%; duplicated from a common ancestor, 5-50 kb apart; e.g. alpha- and beta-globin</td></tr></table>\n<p><strong>Allele</strong> = version of a gene; <strong>locus</strong> = its position; homozygous (same alleles) or heterozygous (different). SNVs have two alleles at one nucleotide. At an STR locus each repeat number is an allele: 5 repeats from mother and 7 from father is heterozygous; 6 and 6 is homozygous.</p>\n<table><tr><th>Repeat class</th><th>Features</th></tr>\n<tr><td>Tandem repeats (~3%)</td><td>Short units of 5-500 bp repeated in tandem; repeat unit conserved, number variable</td></tr>\n<tr><td>Microsatellites (STRs)</td><td>1-6 bp units, highly variable number; markers for mapping, forensics, paternity tests</td></tr>\n<tr><td>Minisatellites (VNTRs)</td><td>Variable number of units: multiallelic polymorphism; DNA fingerprinting, paternity</td></tr>\n<tr><td>Satellite DNA</td><td>Structural (centromeres, heterochromatin); number conserved, so little polymorphism</td></tr></table>\n<p><strong>Dispersed repeats</strong> are scattered, not in tandem:</p>\n<table><tr><th>Type</th><th>Mechanism</th><th>Example</th><th>Share</th></tr>\n<tr><td>DNA transposons</td><td>Cut and paste with transposase, no RNA</td><td>hAT, Tc1/mariner</td><td>~3%, inactive</td></tr>\n<tr><td>LINEs</td><td>Copy via RNA; autonomous, ~6-7 kb, encode reverse transcriptase</td><td>L1</td><td>~21%</td></tr>\n<tr><td>SINEs</td><td>Copy via RNA; non-autonomous, under 500 bp, need LINE machinery</td><td>Alu</td><td>~13%</td></tr>\n<tr><td>LTR retrotransposons</td><td>Viral-like, gag and pol genes</td><td>HERVs</td><td>~8%</td></tr></table>\n<p><strong>Mitochondrial DNA</strong>: naked, circular, double-stranded (heavy and light strands), no histones, no repair system; mutation rate ~10 times that of nuclear DNA; encodes 13 oxidative phosphorylation proteins, 22 tRNAs, 2 rRNAs. Mutations: mitochondrial myopathies, Leber hereditary optic neuropathy, MELAS.</p>\n<table><tr><th>Feature</th><th>Nuclear DNA</th><th>mtDNA</th></tr>\n<tr><td>Structure</td><td>Linear, in chromosomes</td><td>Circular</td></tr>\n<tr><td>Replication</td><td>Polymerases α, δ, ε; cell-cycle regulated</td><td>Polymerase γ; independent of the cell cycle</td></tr>\n<tr><td>Transcription</td><td>RNA polymerase I, II, III</td><td>POLRMT with TFAM, TFB2M</td></tr>\n<tr><td>Processing</td><td>Capping, splicing, polyadenylation</td><td>Polycistronic, almost no introns</td></tr>\n<tr><td>Code</td><td>Standard</td><td>Slightly different (UGA = Trp)</td></tr>\n<tr><td>Inheritance</td><td>Biparental</td><td><strong>Maternal</strong>: an affected father transmits to no child</td></tr></table>"
  },
  {
   "id": "s3",
   "title": "Chromatin, chromosomes and compaction",
   "html": "<p>A cell cycle lasts about 24 hours: G1, S (DNA doubles), G2, then mitosis, where chromosomes condense.</p>\n<p><strong>Histones</strong>: the octamer has two each of <strong>H2A, H2B, H3, H4</strong> (11-15 kDa each); <strong>H1</strong> is the linker histone, outside the core.</p>\n<table><tr><th>Level</th><th>Fibre</th><th>Compaction</th><th>Features</th></tr>\n<tr><td>1 Nucleosome</td><td>10-11 nm</td><td>~6-7x</td><td>~146 bp wrapped about twice around the octamer; linker ~55 bp; beads on a string; stabilised by H1</td></tr>\n<tr><td>2 Solenoid</td><td>30 nm</td><td>~40x</td><td>6 nucleosomes per turn; organised by H1 and topoisomerase II, scaffold protein SC2, lamins, cohesin</td></tr>\n<tr><td>3 Looped domains</td><td>300 nm</td><td>~300x</td><td></td></tr>\n<tr><td>4 Chromatid</td><td>700 nm</td><td>~700-1,000x</td><td></td></tr>\n<tr><td>Metaphase chromosome</td><td></td><td>~10,000x</td><td>Fully condensed</td></tr></table>\n<p><strong>Epigenetics</strong>: methylation (of DNA and histones), acetylation and phosphorylation regulate gene activity <strong>without altering the DNA sequence</strong>; condensed DNA is less accessible to the enzymes that express it.</p>\n<table><tr><th>Feature</th><th>Euchromatin</th><th>Heterochromatin</th></tr>\n<tr><td>Packing</td><td>Loose, open</td><td>Dense, compact</td></tr>\n<tr><td>Gene activity</td><td>Active</td><td>Inactive</td></tr>\n<tr><td>Staining</td><td>Light</td><td>Dark</td></tr>\n<tr><td>Replication</td><td>Early S phase</td><td>Late S phase</td></tr>\n<tr><td>Location</td><td>More central</td><td>Nuclear periphery or nucleolus</td></tr>\n<tr><td>Examples</td><td>Most coding regions</td><td>Centromeres, telomeres, repeats</td></tr>\n<tr><td>Histone acetylation</td><td>High, opens chromatin</td><td>Low, compacts</td></tr>\n<tr><td>Histone methylation</td><td>Activating, e.g. H3K4me3</td><td>Repressive, e.g. H3K9me3, H3K27me3</td></tr>\n<tr><td>DNA methylation</td><td>Low</td><td>High, silences genes</td></tr></table>\n<p>Heterochromatin takes Giemsa as the dark G-bands do; these are AT-rich and gene-poor (beyond the slides).</p>\n<p><strong>Chromatin</strong> = DNA with histone and non-histone proteins. A <strong>chromatid</strong> is one DNA molecule with its proteins; a <strong>chromosome</strong> carries genes and ensures their transmission at division. Interphase chromatin: ~30-40% DNA, 50-65% protein, 1-10% RNA; metaphase chromosome: ~15-20% DNA, 65-70% protein, 10-15% RNA.</p>\n<p>History: Strasburger described chromosomes in 1875; Flemming saw chromatin in 1880; Waldeyer coined \"chromosome\" in 1888 (Greek chromo = colour, soma = body); Tjio and Levan fixed the human number at 46 in 1956; Lejeune linked trisomy 21 to Down syndrome in 1959. The slide dates Waldeyer's description of the centromere to 1930; Waldeyer died in 1921 and introduced the term in 1903.</p>\n<p><strong>Karyotype</strong>: ordered chromosomes in descending size, centromeres aligned; 23 pairs. Chromosome 1 is nearly five times larger than the smallest, chromosome 21. Groups A-G: A large metacentric; B large submetacentric; C medium submetacentric; D large acrocentric; E small submetacentric; F small metacentric; G small acrocentric.</p>\n<p><strong>Telomeres</strong>: ends of each chromosome; tandem <strong>5′-TTAGGG</strong> repeats, ~1,000 copies; a G-rich 3′ single-stranded overhang binds proteins into a protective cap and forms a loop. They shorten with each replication; after 40-60 cycles the cell enters apoptosis. <strong>Centromeres</strong>: built of satellite DNA; attach chromatids to the kinetochore (microtubules), align chromosomes on the metaphase plate and ensure even segregation at anaphase; loss gives chromosomal instability.</p>"
  },
  {
   "id": "s4",
   "title": "RNA types",
   "html": "<table><tr><th>RNA</th><th>Role</th><th>Share of cell RNA</th></tr>\n<tr><td>rRNA</td><td>Forms the ribosome with proteins</td><td>~80%</td></tr>\n<tr><td>tRNA</td><td>Carries amino acids (aminoacyl-tRNA)</td><td>~15%</td></tr>\n<tr><td>mRNA</td><td>Template for translation; the only coding RNA</td><td>~5%</td></tr></table>\n<p>Ribosomes: prokaryotic 30S (16S rRNA + 21 proteins) and 50S (5S, 23S + 34 proteins); eukaryotic 40S (18S + 33 proteins) and 60S (5S, 5.8S, 28S + 50 proteins). Non-coding RNAs: miRNA (~22 nt, regulate translation), snoRNA (~100 nt, rRNA modification), siRNA (guide degradation of complementary RNA), snRNA (100-190 nt, splicing), piRNA (24-31 nt, silence transposable elements in germ cells).</p>\n<table><tr><th>Feature</th><th>DNA</th><th>RNA</th></tr>\n<tr><td>Sugar</td><td>Deoxyribose, no 2′-OH</td><td>Ribose, 2′-OH</td></tr>\n<tr><td>Strands</td><td>Usually double</td><td>Usually single</td></tr>\n<tr><td>Bases</td><td>A, T, C, G</td><td>A, U, C, G</td></tr>\n<tr><td>Stability</td><td>More stable</td><td>Less stable: the 2′-OH favours hydrolysis</td></tr>\n<tr><td>Mutation rate</td><td>Lower</td><td>Higher, transient</td></tr></table>"
  }
 ],
 "exam": [
  "Watson and Crick 1953; Franklin's Photo 51.",
  "Chargaff: A = T, G = C; (A+G)/(T+C) = 1.",
  "A=T 2 hydrogen bonds; G≡C 3.",
  "Denaturation and renaturation (hybridisation).",
  "B-DNA: right-handed, 10 bp/turn, 3.4 nm/turn. A-DNA: 11 bp. Z-DNA: left-handed, 12 bp.",
  "Genome ≈ 3.055 billion bp; 1-5% coding (~20,000 genes); ~45% repeats (SINE, LINE, LTR).",
  "T2T consortium: first complete genome in 2022.",
  "Histone octamer: 2 × (H2A, H2B, H3, H4); H1 is the linker histone.",
  "Nucleosome ≈ 146 bp (11 nm) → solenoid 30 nm → loops 300 nm → chromatid 700 nm.",
  "Epigenetics: histone/DNA modifications change activity, not sequence.",
  "Euchromatin active and loose; heterochromatin silent and dense."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Levels of DNA compaction",
   "caption": "From double helix to metaphase chromosome. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"150\" y1=\"70\" x2=\"165\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"335\" y1=\"70\" x2=\"350\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"520\" y1=\"70\" x2=\"535\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"610\" y1=\"100\" x2=\"620\" y2=\"170\"/>",
   "parts": {
    "dna": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"20\" y=\"40\" width=\"130\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Double helix",
      "2 nm"
     ],
     "lx": 85,
     "ly": 68
    },
    "nuc": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"165\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Nucleosome: 146 bp",
      "on histone octamer (11 nm)"
     ],
     "lx": 250,
     "ly": 68
    },
    "sol": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"350\" y=\"40\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Solenoid: 6 nucleosomes",
      "per turn, H1 (30 nm)"
     ],
     "lx": 435,
     "ly": 68
    },
    "loop": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"535\" y=\"40\" width=\"150\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Looped domains",
      "(300 nm)"
     ],
     "lx": 610,
     "ly": 68
    },
    "chrom": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"535\" y=\"170\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Metaphase chromosome",
      "(700 nm chromatid)"
     ],
     "lx": 620,
     "ly": 198
    },
    "eu": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"200\" y=\"170\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Euchromatin (active) vs",
      "heterochromatin (silent)"
     ],
     "lx": 310,
     "ly": 198
    }
   },
   "arrows": {
    "dna": [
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
    "nuc": [
     {
      "t": [
       165,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "sol": [
     {
      "t": [
       350,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "loop": [
     {
      "t": [
       535,
       48
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "chrom": [
     {
      "t": [
       535,
       178
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "eu": [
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
    ]
   }
  },
  "mindmap": {
   "root": "The human genome",
   "branches": [
    [
     "History",
     [
      "Watson & Crick 1953",
      "Franklin: Photo 51",
      "Chargaff: A=T, G=C"
     ]
    ],
    [
     "DNA structure",
     [
      "Complementary strands",
      "A=T (2 H), G≡C (3 H)",
      "B, A, Z forms",
      "10 bp = 3.4 nm"
     ]
    ],
    [
     "Genome",
     [
      "3.055 billion bp",
      "1-5% coding (~20,000 genes)",
      "45% repeats",
      "T2T 2022"
     ]
    ],
    [
     "Compaction",
     [
      "Nucleosome 11 nm",
      "Solenoid 30 nm",
      "Loops 300 nm",
      "Chromatid 700 nm"
     ]
    ],
    [
     "Chromatin",
     [
      "Euchromatin: active",
      "Heterochromatin: silent",
      "Epigenetics"
     ]
    ]
   ]
  }
 },
 "mcqs": [
  {
   "q": "For double-stranded DNA, Chargaff's base ratios state that:",
   "options": [
    "The ratio A+G to T+C equals 1",
    "The ratio G+C to A+T equals 1 in every species",
    "Purines equal pyrimidines in number",
    "The GC content is characteristic of a species",
    "A + T always equals G + C"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "A = T and G = C, so purines equal pyrimidines and (A+G)/(T+C) = 1. The ratio (G+C)/(A+T) is not 1: it varies and is characteristic of each species. Complementary pairing in the double helix explains these rules.",
   "notes": [
    "",
    "The ratio G+C to A+T is not equal to 1: the GC content varies and is characteristic of each species.",
    "",
    "",
    "A equals T and G equals C, but the A+T and G+C totals differ between species."
   ],
   "tags": [
    "Chargaff's rules - base ratios"
   ],
   "level": "understanding",
   "sec": "s0",
   "miss": [
    null,
    "chargaff-gc-ratio",
    null,
    null,
    "chargaff-at-gc"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-genome/07.webp",
     "lec": "The human genome",
     "n": 7
    }
   ],
   "followUps": {}
  },
  {
   "q": "Four 1 kb DNA fragments are heated. Which one needs the highest temperature to separate its strands?",
   "options": [
    "One with 50% G+C",
    "One with 60% A+T",
    "One with 70% G+C",
    "One with 30% G+C"
   ],
   "answer": 2,
   "why": "A-T pairs are held by 2 hydrogen bonds, about −21 kJ, and G-C pairs by 3, about −63 kJ. The fragment richest in G+C has the most hydrogen bonds to break, so it needs the most heat to denature.",
   "notes": [
    "Midway: it has fewer three-bond G-C pairs than the 70% G+C fragment.",
    "60% A+T leaves only 40% G+C, so fewer three-bond pairs than the 70% G+C fragment.",
    "",
    "Only 30% G-C pairs: it separates more easily than any fragment richer in G+C."
   ],
   "tags": [
    "denaturation - GC content"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "denaturation-gc",
    "denaturation-at",
    null,
    "denaturation-gc"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-genome/13.webp",
     "lec": "The human genome",
     "n": 13
    }
   ],
   "followUps": {}
  },
  {
   "q": "The two strands of a DNA double helix:",
   "options": [
    "Are held together by weak hydrogen bonds",
    "Are held together by phosphodiester bonds",
    "Can rejoin by hybridisation",
    "Cannot pair again once they have been separated",
    "Can be separated by heat or alkaline conditions"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "The strands are complementary, A with T and C with G, and held by weak hydrogen bonds. Heat or alkaline conditions separate them, which is denaturation, and the change is reversible: complementary strands rejoin by renaturation, also called hybridisation.",
   "notes": [
    "",
    "Phosphodiester bonds join nucleotides within one strand; the two strands are held by hydrogen bonds between bases.",
    "",
    "Denaturation is reversible: separated strands pair again, which is renaturation.",
    ""
   ],
   "tags": [
    "denaturation and renaturation"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    "strands-phosphodiester",
    null,
    "denaturation-irreversible",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-genome/13.webp",
     "lec": "The human genome",
     "n": 13
    }
   ],
   "followUps": {}
  },
  {
   "q": "Z-DNA:",
   "options": [
    "Is a left-handed helix",
    "Is wider than B-DNA, about 2.3 nm",
    "Is the most common form in physiological conditions",
    "Is favoured by alternating purine-pyrimidine sequences",
    "Has about 12 bp per turn"
   ],
   "answers": [
    0,
    3,
    4
   ],
   "multi": true,
   "why": "Z-DNA is a rare left-handed helix, about 1.8 nm wide with about 12 bp per turn and a zigzag backbone. It appears with high salt, negative supercoiling or alternating purine-pyrimidine sequences. B-DNA, right-handed with about 10 bp per turn, is the physiological form.",
   "notes": [
    "",
    "Z-DNA is the narrowest form, about 1.8 nm; 2.3 nm is A-DNA.",
    "The common physiological form is B-DNA; Z-DNA is rare.",
    "",
    ""
   ],
   "tags": [
    "DNA helical forms - Z-DNA"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "zdna-diameter",
    "zdna-common",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-genome/15.webp",
     "lec": "The human genome",
     "n": 15
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which pair of values describes one full turn of the B-DNA helix?",
   "options": [
    "100 bp and 3.4 nm",
    "10 bp and 3.4 nm",
    "10 bp and 0.34 nm",
    "34 bp and 10 nm"
   ],
   "answer": 1,
   "why": "One turn of B-DNA holds 10 base pairs and is 3.4 nm long, so each base pair adds 0.34 nm along the axis.",
   "notes": [
    "A full turn holds 10 bp, not 100.",
    "",
    "0.34 nm is the rise of a single base pair, not the length of a full turn.",
    "A full turn is 10 bp over 3.4 nm; 34 and 10 are swapped and wrong."
   ],
   "tags": [
    "B-DNA - one turn"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "bdna-turn-bp",
    null,
    "bdna-turn-length",
    "bdna-turn-swapped"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-genome/18.webp",
     "lec": "The human genome",
     "n": 18
    }
   ],
   "followUps": {}
  },
  {
   "q": "How long is a 5 kb fragment of B-DNA?",
   "options": [
    "0.34 µm",
    "17 µm",
    "170 nm",
    "1.7 µm"
   ],
   "answer": 3,
   "why": "Each base pair adds 0.34 nm, so 1 kb = 340 nm. 5 kb = 5 × 340 nm = 1,700 nm = 1.7 µm.",
   "notes": [
    "0.34 µm, 340 nm, is the length of 1 kb, not 5 kb.",
    "Ten times too long: 5,000 bp × 0.34 nm = 1,700 nm.",
    "Ten times too short: 1 kb alone is 340 nm.",
    ""
   ],
   "tags": [
    "DNA size - calculation"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "dna-length-calc",
    "dna-length-calc",
    "dna-length-calc",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-genome/18.webp",
     "lec": "The human genome",
     "n": 18
    }
   ],
   "followUps": {}
  },
  {
   "q": "The Telomere-to-Telomere consortium, in 2022:",
   "options": [
    "Sequenced the short arms of the five acrocentric chromosomes",
    "Produced the first truly complete human genome",
    "Launched the Human Genome Project",
    "Published the first draft, about 92% complete",
    "Sequenced all the centromeric satellite arrays"
   ],
   "answers": [
    0,
    1,
    4
   ],
   "multi": true,
   "why": "The T2T consortium produced the first truly complete human genome in 2022, 3.055 billion bp, correcting earlier errors and adding about 200 million bp of new sequence, including all centromeric satellite arrays and the short arms of the five acrocentric chromosomes.",
   "notes": [
    "",
    "",
    "The Human Genome Project began in 1990, well before T2T; the slide dates its launch to late 1988.",
    "The first drafts, about 92% complete, came in 2001 from Celera Genomics and the international consortium.",
    ""
   ],
   "tags": [
    "human genome sequencing - T2T"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    null,
    "t2t-hgp",
    "t2t-draft",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-genome/20.webp",
     "lec": "The human genome",
     "n": 20
    }
   ],
   "followUps": {}
  },
  {
   "q": "In the human genome:",
   "options": [
    "About 45% of the DNA is coding sequence",
    "About 1 to 5% of the DNA is coding sequence",
    "About 45% of the DNA is repeated sequence",
    "There are about 20,000 protein-coding genes",
    "A haploid genome holds about 3 million bp"
   ],
   "answers": [
    1,
    2,
    3
   ],
   "multi": true,
   "why": "The haploid human genome is about 3.055 billion bp, about 2.3 m of DNA. Only about 1 to 5% is coding sequence, 19,969 genes, while about 45% is repeated sequence, mostly transposable elements: SINEs, LINEs and LTR elements.",
   "notes": [
    "About 45% is repeated sequence; coding DNA is only about 1 to 5%.",
    "",
    "",
    "",
    "A haploid genome holds about 3.055 billion bp, a thousand times more."
   ],
   "tags": [
    "human genome - numbers"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "genome-coding-share",
    null,
    null,
    null,
    "genome-size"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-genome/21.webp",
     "lec": "The human genome",
     "n": 21
    },
    {
     "src": "files/slides/genetics1-genome/47.webp",
     "lec": "The human genome",
     "n": 47
    }
   ],
   "followUps": {}
  },
  {
   "q": "The histone octamer of the nucleosome core contains two copies each of:",
   "options": [
    "H2A, H2B, H3 and H4",
    "H1, H2A, H2B and H3",
    "H1, H2B, H3 and H4",
    "H1, H2A, H3 and H4"
   ],
   "answer": 0,
   "why": "The core is an octamer of two copies each of H2A, H2B, H3 and H4, each 11 to 15 kDa. H1, the linker histone, binds the linker DNA outside the core.",
   "notes": [
    "",
    "H1 is the linker histone, outside the core; H4 belongs to the octamer.",
    "H1 is the linker histone, outside the core; H2A belongs to the octamer.",
    "H1 is the linker histone, outside the core; H2B belongs to the octamer."
   ],
   "tags": [
    "histone octamer"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "octamer-h1",
    "octamer-h1",
    "octamer-h1"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-genome/pg28.webp",
     "lec": "The human genome",
     "n": 28
    }
   ]
  },
  {
   "q": "The nucleosome:",
   "options": [
    "Wraps DNA about ten times around the octamer",
    "Wraps about 55 bp of DNA around the octamer",
    "Wraps about 146 bp of DNA around the octamer",
    "Is the first level of DNA compaction",
    "Gives the 11 nm beads-on-a-string fibre"
   ],
   "answers": [
    2,
    3,
    4
   ],
   "multi": true,
   "why": "About 146 bp of DNA wrap about twice around the histone octamer; with about 55 bp of linker DNA between beads, this gives the 11 nm beads-on-a-string fibre, the first level of compaction, stabilised by H1.",
   "notes": [
    "DNA wraps about twice around the octamer.",
    "About 55 bp is the linker DNA between nucleosomes; the core wraps about 146 bp.",
    "",
    "",
    ""
   ],
   "tags": [
    "nucleosome - structure"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "nucleosome-turns",
    "nucleosome-linker",
    null,
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-genome/29.webp",
     "lec": "The human genome",
     "n": 29
    },
    {
     "src": "files/slides/genetics1-genome/30.webp",
     "lec": "The human genome",
     "n": 30
    }
   ],
   "followUps": {}
  },
  {
   "q": "The 30 nm solenoid:",
   "options": [
    "Is organised by histone H1",
    "Is the fully condensed mitotic form",
    "Is further organised by non-histone proteins",
    "Is the first level of DNA compaction",
    "Has about 6 nucleosomes per turn"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "Nucleosomes coil into a 30 nm fibre with about 6 per turn, organised by H1, giving about 40-fold compaction. Non-histone proteins such as topoisomerase II, scaffold protein SC2, lamins and cohesin organise it further into loops.",
   "notes": [
    "",
    "The fully condensed form is the metaphase chromosome, about 10,000-fold; the solenoid is about 40-fold.",
    "",
    "The first level is the nucleosome, the 11 nm fibre; the solenoid is the second.",
    ""
   ],
   "tags": [
    "solenoid - 30 nm fibre"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    "solenoid-mitotic",
    null,
    "solenoid-first-level",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-genome/31.webp",
     "lec": "The human genome",
     "n": 31
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which list gives the levels of DNA folding in order of increasing diameter?",
   "options": [
    "Solenoid, nucleosome fibre, looped domains, chromatid",
    "Nucleosome fibre, looped domains, solenoid, chromatid",
    "Nucleosome fibre, solenoid, looped domains, chromatid",
    "Nucleosome fibre, solenoid, chromatid, looped domains"
   ],
   "answer": 2,
   "why": "Primary: nucleosomes, 10 to 11 nm. Secondary: solenoid, 30 nm. Tertiary: looped domains, 300 nm. Quaternary: the metaphase chromatid, 700 nm, in the fully condensed mitotic chromosome.",
   "notes": [
    "The nucleosome fibre, 10 to 11 nm, comes before the 30 nm solenoid.",
    "The solenoid, 30 nm, comes before the 300 nm looped domains.",
    "",
    "The chromatid, 700 nm, is the last level; the looped domains are 300 nm."
   ],
   "tags": [
    "compaction levels - order"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "compaction-order",
    "compaction-order",
    null,
    "compaction-order"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-genome/33.webp",
     "lec": "The human genome",
     "n": 33
    }
   ]
  },
  {
   "q": "The metaphase chromosome compacts DNA about:",
   "options": [
    "6- to 7-fold",
    "10,000-fold",
    "40-fold",
    "300-fold"
   ],
   "answer": 1,
   "why": "Compaction rises level by level: about 6 to 7-fold in the nucleosome fibre, 40-fold in the solenoid, 300-fold in looped domains, 700 to 1,000-fold in the chromatid, and about 10,000-fold in the metaphase chromosome.",
   "notes": [
    "6- to 7-fold is the nucleosome fibre.",
    "",
    "About 40-fold is the solenoid.",
    "About 300-fold is the looped domains."
   ],
   "tags": [
    "compaction - fold"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "compaction-fold",
    null,
    "compaction-fold",
    "compaction-fold"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-genome/pg33.webp",
     "lec": "The human genome",
     "n": 33
    }
   ]
  },
  {
   "q": "Epigenetic regulation of genes:",
   "options": [
    "Changes gene activity without altering the DNA sequence",
    "Includes methylation of DNA",
    "Includes methylation and phosphorylation of histones",
    "Works by substituting one base for another",
    "Opens DNA most when the chromatin is most condensed"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "Epigenetic mechanisms, modifications of DNA and of histones such as methylation, acetylation and phosphorylation, regulate gene activity without changing the DNA sequence. More condensed DNA is less accessible to the enzymes that express it.",
   "notes": [
    "",
    "",
    "",
    "A base substitution changes the sequence, which makes it a mutation, not an epigenetic change.",
    "Condensed DNA is less accessible to the enzymes that express it."
   ],
   "tags": [
    "epigenetics"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    null,
    null,
    "epigenetics-mutation",
    "epigenetics-condensed"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-genome/29.webp",
     "lec": "The human genome",
     "n": 29
    }
   ],
   "followUps": {}
  },
  {
   "q": "Compared with heterochromatin, euchromatin:",
   "options": [
    "Lies near the nuclear periphery",
    "Is replicated early in S phase",
    "Makes up centromeres and telomeres",
    "Holds most of the coding regions",
    "Lies more centrally in the nucleus"
   ],
   "answers": [
    1,
    3,
    4
   ],
   "multi": true,
   "why": "Euchromatin lies more centrally, holds most coding regions and is replicated early in S phase. Heterochromatin lies near the nuclear periphery or nucleolus, is replicated late and sits at centromeres, telomeres and repetitive sequences.",
   "notes": [
    "Heterochromatin lies near the nuclear periphery or nucleolus; euchromatin is more central.",
    "",
    "Centromeres, telomeres and repetitive sequences are heterochromatin; euchromatin holds most coding regions.",
    "",
    ""
   ],
   "tags": [
    "euchromatin vs heterochromatin"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "euchromatin-periphery",
    null,
    "euchromatin-centromere",
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-genome/pg35.webp",
     "lec": "The human genome",
     "n": 35
    }
   ]
  },
  {
   "q": "Which histone mark goes with open, transcriptionally active chromatin?",
   "options": [
    "H3K9me3",
    "H3K27me3",
    "High CpG methylation",
    "H3K4me3"
   ],
   "answer": 3,
   "why": "Trimethylation of lysine 4 on histone H3, H3K4me3, is an activating mark that opens chromatin. H3K9me3 and H3K27me3 are repressive marks that compact it, and high DNA methylation silences genes.",
   "notes": [
    "H3K9me3 is a repressive mark that compacts chromatin.",
    "H3K27me3 is a repressive mark that compacts chromatin.",
    "High DNA methylation silences genes; it is also not a histone mark.",
    ""
   ],
   "tags": [
    "histone methylation marks"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "histone-mark",
    "histone-mark",
    "histone-mark-dna",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-genome/pg35.webp",
     "lec": "The human genome",
     "n": 35
    }
   ]
  },
  {
   "q": "Telomeres:",
   "options": [
    "Are tandem repeats of 5′-TTAGGG",
    "Lengthen with each replication cycle",
    "Are the attachment site of kinetochore microtubules",
    "Protect the chromosome end by forming a loop",
    "End in a guanine-rich 3′ single-stranded overhang"
   ],
   "answers": [
    0,
    3,
    4
   ],
   "multi": true,
   "why": "Telomeres sit at both ends of each chromosome: about 1,000 tandem repeats of 5′-TTAGGG ending in a G-rich 3′ single-stranded overhang, which binds proteins into a protective cap and forms a loop. They shorten with each replication; after 40 to 60 cycles the cell dies by apoptosis.",
   "notes": [
    "",
    "Telomeres shorten with each cycle; after about 40 to 60 cycles the cell enters apoptosis.",
    "Kinetochore microtubules attach at the centromere.",
    "",
    ""
   ],
   "tags": [
    "telomeres"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "telomere-lengthen",
    "telomere-centromere",
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-genome/pg41.webp",
     "lec": "The human genome",
     "n": 41
    }
   ]
  },
  {
   "q": "Centromeres:",
   "options": [
    "Are built of satellite DNA",
    "Are made of TTAGGG repeats",
    "Attach the chromatids to the kinetochore",
    "Cause chromosomal instability when lost",
    "Form a protective cap with a G-rich overhang"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "The centromere attaches the chromatids to the kinetochore, where microtubules bind, so chromosomes line up on the metaphase plate and separate evenly at anaphase. It is built of repeated satellite DNA, and its loss causes chromosomal instability.",
   "notes": [
    "",
    "TTAGGG repeats make up telomeres, at the chromosome ends.",
    "",
    "",
    "A protective cap on a G-rich 3′ overhang belongs to telomeres, not centromeres."
   ],
   "tags": [
    "centromeres"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    "centromere-telomere",
    null,
    null,
    "centromere-cap"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-genome/pg42.webp",
     "lec": "The human genome",
     "n": 42
    }
   ]
  },
  {
   "q": "In the human karyotype, group G holds:",
   "options": [
    "Small submetacentric chromosomes",
    "Large acrocentric chromosomes",
    "Small acrocentric chromosomes",
    "Small metacentric chromosomes"
   ],
   "answer": 2,
   "why": "The karyotype sorts chromosomes into 7 groups, A to G, by size and centromere position: A large metacentric, B large submetacentric, C medium submetacentric, D large acrocentric, E small submetacentric, F small metacentric, G small acrocentric.",
   "notes": [
    "Small submetacentric chromosomes form group E.",
    "Large acrocentric chromosomes form group D.",
    "",
    "Small metacentric chromosomes form group F."
   ],
   "tags": [
    "karyotype groups"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "karyotype-group",
    "karyotype-group",
    null,
    "karyotype-group"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-genome/pg44.webp",
     "lec": "The human genome",
     "n": 44
    }
   ]
  },
  {
   "q": "In a eukaryotic protein-coding gene:",
   "options": [
    "Exons are kept in the mature RNA",
    "The promoter lies upstream, on the 5′ side",
    "Enhancers act only from inside the promoter",
    "UTRs are translated into the protein's ends",
    "Introns are removed during RNA processing"
   ],
   "answers": [
    0,
    1,
    4
   ],
   "multi": true,
   "why": "Genes are discontinuous: exons are kept in the mature RNA and introns are removed during processing. The promoter lies upstream, on the 5′ side; enhancers and silencers act from a distance; UTRs regulate translation and stability but code for no protein.",
   "notes": [
    "",
    "",
    "Enhancers and silencers are distant regulatory sequences.",
    "UTRs regulate translation and mRNA stability but are not translated.",
    ""
   ],
   "tags": [
    "gene structure"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    null,
    "gene-enhancer",
    "gene-utr",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-genome/pg50.webp",
     "lec": "The human genome",
     "n": 50
    }
   ]
  },
  {
   "q": "A DNA sequence that resembles a functional gene but, after mutations, can no longer give a functional protein is a:",
   "options": [
    "Pseudogene",
    "Satellite",
    "Transposon",
    "Intron"
   ],
   "answer": 0,
   "why": "Pseudogenes, 12,000 to 20,000 in humans, resemble functional genes but have lost the ability to be transcribed or translated into a functional protein; they are called non-expressed genes and make up about 0.5% of the genome.",
   "notes": [
    "",
    "Satellite DNA is a tandem repeat, mostly at centromeres, not a gene copy.",
    "A transposon is a mobile element that moves by cut-and-paste or through an RNA copy.",
    "An intron is a non-coding part of a working gene, removed during RNA processing."
   ],
   "tags": [
    "pseudogenes"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "pseudogene-satellite",
    "pseudogene-transposon",
    "pseudogene-intron"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-genome/pg52.webp",
     "lec": "The human genome",
     "n": 52
    }
   ]
  },
  {
   "q": "At an STR locus, a person inherited 6 repeats from the mother and 8 repeats from the father. At this locus the person is:",
   "options": [
    "Homozygous, as both alleles are STRs",
    "Heterozygous",
    "Homozygous for the paternal allele",
    "Hemizygous, as the repeat lengths differ"
   ],
   "answer": 1,
   "why": "Each repeat number at an STR locus is a distinct allele. One allele comes from each parent; two different alleles, 6 and 8 repeats, make the person heterozygous, while 6 and 6 would make them homozygous.",
   "notes": [
    "Zygosity compares the two alleles: 6 and 8 repeats are different alleles.",
    "",
    "The maternal 6-repeat allele is still present; the person carries two different alleles.",
    "Hemizygous means a single copy, as for X genes in a male; this person has two."
   ],
   "tags": [
    "alleles - STR genotype"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "zygosity-str",
    null,
    "zygosity-dominant",
    "zygosity-hemizygous"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-genome/55.webp",
     "lec": "The human genome",
     "n": 55
    }
   ]
  },
  {
   "q": "Microsatellites, or STRs:",
   "options": [
    "Vary widely in repeat number between people",
    "Have very short repeat units of 1 to 6 bp",
    "Are used in paternity tests and forensics",
    "Move around the genome by cut-and-paste",
    "Keep a conserved repeat number at centromeres"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "Microsatellites are tandem repeats of 1 to 6 bp units whose number varies greatly; each repeat number is an allele, so they serve as genetic markers for mapping, forensics, paternity tests and diversity studies.",
   "notes": [
    "",
    "",
    "",
    "Cut-and-paste movement belongs to DNA transposons, a dispersed repeat.",
    "A conserved repeat number at centromeres describes satellite DNA, which rarely creates polymorphism."
   ],
   "tags": [
    "microsatellites - STRs"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    null,
    null,
    "str-transposon",
    "str-satellite"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-genome/pg60.webp",
     "lec": "The human genome",
     "n": 60
    }
   ]
  },
  {
   "q": "Alu elements:",
   "options": [
    "Spread by copying through an RNA intermediate",
    "Move by cut-and-paste with a transposase",
    "Are SINEs, shorter than 500 bp",
    "Encode their own reverse transcriptase",
    "Depend on LINE machinery to move"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "Alu elements are SINEs, under 500 bp. They are retrotransposons that copy through RNA, but they are non-autonomous and rely on the reverse transcriptase made by LINEs to transpose.",
   "notes": [
    "",
    "Cut-and-paste with a transposase is the mechanism of DNA transposons.",
    "",
    "LINEs such as L1 are autonomous and encode reverse transcriptase; SINEs do not.",
    ""
   ],
   "tags": [
    "dispersed repeats - SINEs"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    "alu-transposase",
    null,
    "alu-rt",
    null
   ],
   "followUps": {}
  },
  {
   "q": "Mitochondrial DNA:",
   "options": [
    "Mutates about ten times faster than nuclear DNA",
    "Is copied only in S phase by polymerase δ",
    "Is a circular double-stranded molecule",
    "Encodes 13 proteins, 22 tRNAs and 2 rRNAs",
    "Is wrapped around histones"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "mtDNA is a circular double-stranded molecule with no histones and no repair system, mutating about ten times faster than nuclear DNA. It encodes 13 oxidative phosphorylation proteins, 22 tRNAs and 2 rRNAs, and is copied by polymerase γ independently of the cell cycle.",
   "notes": [
    "",
    "mtDNA is copied by polymerase γ, independently of the cell cycle.",
    "",
    "",
    "mtDNA has no histones."
   ],
   "tags": [
    "mitochondrial DNA"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "mtdna-polymerase",
    null,
    null,
    "mtdna-histones"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-genome/68.webp",
     "lec": "The human genome",
     "n": 68
    }
   ],
   "followUps": {}
  },
  {
   "q": "A man carries a mitochondrial DNA mutation causing Leber hereditary optic neuropathy; his wife does not. Which of their children inherit the mutation?",
   "options": [
    "All of the children",
    "Only the sons",
    "Half of the children",
    "None of the children"
   ],
   "answer": 3,
   "why": "Mitochondrial DNA is inherited maternally: children receive their mitochondria from the egg. An affected father passes the mutation to none of his children; an affected mother can pass it to all of them.",
   "notes": [
    "Mitochondria are passed on through the egg, so a father's mtDNA is not transmitted.",
    "mtDNA follows no sex-linked pattern; the father transmits it to no child.",
    "A one-in-two risk belongs to a dominant nuclear allele; mtDNA comes only from the mother.",
    ""
   ],
   "tags": [
    "mitochondrial inheritance - case"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "mito-paternal",
    "mito-sex-linked",
    "mito-mendelian",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-genome/68.webp",
     "lec": "The human genome",
     "n": 68
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which order ranks the main RNAs by share of the cell's total RNA, from most to least?",
   "options": [
    "mRNA, rRNA, tRNA",
    "rRNA, mRNA, tRNA",
    "rRNA, tRNA, mRNA",
    "tRNA, rRNA, mRNA"
   ],
   "answer": 2,
   "why": "rRNA makes up about 80% of cellular RNA, tRNA about 15% and mRNA about 5%.",
   "notes": [
    "mRNA is the least abundant, about 5%.",
    "tRNA, about 15%, outnumbers mRNA, about 5%.",
    "",
    "rRNA is the most abundant, about 80%; tRNA is about 15%."
   ],
   "tags": [
    "RNA types - abundance"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "rna-abundance",
    "rna-abundance",
    null,
    "rna-abundance"
   ],
   "followUps": {}
  },
  {
   "q": "RNA is chemically less stable than DNA mainly because:",
   "options": [
    "Its ribose carries a 2′-OH group",
    "Its uracil lacks a methyl group",
    "Its sugar lacks a 3′-OH group",
    "Its nucleotides use peptide bonds"
   ],
   "answer": 0,
   "why": "Ribose has an OH at C2′, which deoxyribose lacks. This 2′-OH makes RNA prone to hydrolysis, so RNA is less stable and more transient, while DNA is resistant and suited to long-term storage.",
   "notes": [
    "",
    "The methyl group of thymine plays no part in backbone hydrolysis; the 2′-OH of ribose does.",
    "Ribose keeps its 3′-OH, as deoxyribose does; the extra group is at 2′.",
    "RNA nucleotides are joined by 3′-5′ phosphodiester bonds, as in DNA."
   ],
   "tags": [
    "DNA vs RNA - stability"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    "rna-stability-uracil",
    "rna-stability-3oh",
    "rna-stability-bond"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-genome/78.webp",
     "lec": "The human genome",
     "n": 78
    }
   ],
   "followUps": {}
  },
  {
   "q": "The double helix is stabilized because :",
   "options": [
    "The presence of single strand banding proteins",
    "Bases stacking",
    "The geometry of CG or GC and for AT or TA is similar allowing symetry",
    "The presence of histones",
    "Always purine facing a pyrimidine"
   ],
   "answers": [
    1,
    2,
    4
   ],
   "multi": true,
   "why": "Each pair joins a two-ring purine to a one-ring pyrimidine, and the A-T and G-C pairs have the same overall size, so the helix keeps a regular width. Hydrogen bonds join the paired bases, and stacking between neighbouring flat base pairs, a standard fact beyond the slides, adds to the stability.",
   "notes": [
    "Single-strand binding proteins coat separated strands during replication and keep them apart, the opposite of stabilising the duplex.",
    "",
    "",
    "Histones package DNA into nucleosomes; the helix itself is held by base pairing and stacking, and naked DNA is still a double helix.",
    ""
   ],
   "tags": [
    "double helix - stabilising forces"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "helix-ssb",
    null,
    null,
    "helix-histones",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-genome/13.webp",
     "lec": "The human genome",
     "n": 13
    },
    {
     "src": "files/slides/genetics1-genome/14.webp",
     "lec": "The human genome",
     "n": 14
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-molbio-jan23",
    "label": "Molecular biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "Prokaryotes DNA",
   "options": [
    "Are linear molecules",
    "Nacked molecules",
    "Bounds to proteins",
    "Has intron",
    "Has no intron"
   ],
   "answers": [
    1,
    4
   ],
   "multi": true,
   "why": "Prokaryotic DNA lies free in the cytoplasm as a circular molecule, without histones or nucleosomes, which is why it is called naked, and its genes have no introns.",
   "notes": [
    "The bacterial chromosome is a single circular molecule; linear chromosomes are eukaryotic.",
    "",
    "Not in the sense asked: prokaryotic DNA has no histones or nucleosomes and is called naked in this course. (A few nucleoid proteins coat it, but that is not histone-bound chromatin.)",
    "Prokaryotic genes are continuous: introns and splicing belong to eukaryotic genes.",
    ""
   ],
   "tags": [
    "prokaryotic DNA"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    "prokaryote-linear",
    null,
    "prokaryote-histones",
    "prokaryote-introns",
    null
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-molbio-jan23",
    "label": "Molecular biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "Nucleosomes are",
   "options": [
    "RNA + DNA",
    "RNA + Proteins",
    "DNA + Proteins",
    "RNA + histones",
    "Histones + DNA"
   ],
   "answers": [
    2,
    4
   ],
   "multi": true,
   "why": "A nucleosome is about 146 bp of DNA wrapped about twice around a histone octamer, two each of H2A, H2B, H3 and H4. Histones are proteins, so DNA + proteins and histones + DNA both describe it.",
   "notes": [
    "A nucleosome holds no RNA: it is DNA wrapped around a histone octamer.",
    "RNA plus proteins describes a ribosome; a nucleosome is DNA plus histones.",
    "",
    "The histone octamer wraps DNA, not RNA.",
    ""
   ],
   "tags": [
    "nucleosome - composition"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "nucleosome-rna",
    "nucleosome-ribosome",
    null,
    "nucleosome-rna",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-genome/30.webp",
     "lec": "The human genome",
     "n": 30
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-molbio-jan23",
    "label": "Molecular biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "Linker histones",
   "options": [
    "Are specific to mammals",
    "Are part of the nucleosomes",
    "Have a substantial role in transcription",
    "Are proteins",
    "Are RNAs’ proteins"
   ],
   "answers": [
    2,
    3
   ],
   "multi": true,
   "why": "Histone H1 is a protein that binds the linker DNA between nucleosomes, outside the octamer core, stabilises the beads-on-a-string fibre and organises the 30 nm solenoid. Packing chromatin tighter makes DNA less accessible to the transcription machinery, so H1 weighs on gene expression.",
   "notes": [
    "Linker histones are found throughout eukaryotes, not only in mammals.",
    "The nucleosome core is the octamer; H1 sits on the linker DNA outside it (some texts add H1 in the chromatosome).",
    "",
    "",
    "H1 binds DNA, the linker between nucleosomes, not RNA."
   ],
   "tags": [
    "histone H1 - linker histone"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "h1-mammals",
    "h1-core",
    null,
    null,
    "h1-rna"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-genome/29.webp",
     "lec": "The human genome",
     "n": 29
    },
    {
     "src": "files/slides/genetics1-genome/30.webp",
     "lec": "The human genome",
     "n": 30
    },
    {
     "src": "files/slides/genetics1-genome/31.webp",
     "lec": "The human genome",
     "n": 31
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-molbio-jan23",
    "label": "Molecular biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "Heterochromatin",
   "options": [
    "Transcriptionally active",
    "AT rich",
    "Incorporates Giemsa",
    "Transcriptionally inactive",
    "Is highly condensed"
   ],
   "answers": [
    1,
    2,
    3,
    4
   ],
   "multi": true,
   "why": "Heterochromatin is densely packed, transcriptionally inactive and replicated late in S phase. It stains darkly, taking up Giemsa as the dark G-bands do, and those dark bands are AT-rich and gene-poor. It is found at centromeres, telomeres and repetitive sequences.",
   "notes": [
    "Active, open chromatin is euchromatin; heterochromatin is silent.",
    "",
    "",
    "",
    ""
   ],
   "tags": [
    "heterochromatin"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "heterochromatin-active",
    null,
    null,
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-genome/34.webp",
     "lec": "The human genome",
     "n": 34
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-molbio-jan23",
    "label": "Molecular biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "Acetylation of histones",
   "options": [
    "Make up the chromatine fiber",
    "activate gene transcription",
    "Helps in DNA packaging",
    "Improve chromatin accessibility",
    "Increases genes expression"
   ],
   "answers": [
    1,
    3,
    4
   ],
   "multi": true,
   "why": "High histone acetylation opens chromatin, as in euchromatin, so DNA is more accessible and genes are transcribed more. Low acetylation favours the compact, silent structure of heterochromatin.",
   "notes": [
    "Acetyl groups are modifications on histone tails, not a structural part of the fibre.",
    "",
    "Acetylation opens chromatin; low acetylation favours the compact form.",
    "",
    ""
   ],
   "tags": [
    "histone acetylation"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "acetylation-structural",
    null,
    "acetylation-packaging",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-genome/29.webp",
     "lec": "The human genome",
     "n": 29
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-molbio-jan23",
    "label": "Molecular biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "Which level of DNA packaging does the arrow mark?",
   "target": "dna",
   "options": [
    "Nucleosome",
    "Looped domains",
    "B-DNA",
    "Solenoid"
   ],
   "answer": 2,
   "why": "B-DNA. Right-handed double helix, about 2 nm wide, 10 bp per 3.4 nm turn.",
   "notes": [
    "The nucleosome box is about 146 bp wrapped twice around the histone octamer, the 11 nm first level.",
    "The looped domains box is the 300 nm fibre anchored to a protein scaffold.",
    "",
    "The solenoid box is the 30 nm fibre of 6 nucleosomes per turn, organised by H1."
   ],
   "tags": [
    "DNA compaction levels - diagram"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "diagram-label",
    "diagram-label",
    null,
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "Name the compaction level at the arrow.",
   "target": "nuc",
   "options": [
    "Looped domains",
    "Nucleosome",
    "B-DNA",
    "Mitotic chromosome"
   ],
   "answer": 1,
   "why": "Nucleosome. About 146 bp wrapped twice around an octamer of two each of H2A, H2B, H3, H4: first level of compaction.",
   "notes": [
    "The looped domains box is the 300 nm fibre anchored to a protein scaffold.",
    "",
    "The B-DNA box is the bare double helix, about 2 nm wide with 10 bp per 3.4 nm turn.",
    "The mitotic chromosome box is the fully condensed form, about 10,000-fold compaction."
   ],
   "tags": [
    "DNA compaction levels - diagram"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "diagram-label",
    null,
    "diagram-label",
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "What does the arrowed box stand for?",
   "target": "sol",
   "options": [
    "Mitotic chromosome",
    "Solenoid",
    "Nucleosome",
    "Looped domains"
   ],
   "answer": 1,
   "why": "Solenoid. 30-nm fibre of 6 nucleosomes per turn organised by H1; linker DNA about 55 bp; scaffold proteins.",
   "notes": [
    "The mitotic chromosome box is the fully condensed form, about 10,000-fold compaction.",
    "",
    "The nucleosome box is about 146 bp wrapped twice around the histone octamer, the 11 nm first level.",
    "The looped domains box is the 300 nm fibre anchored to a protein scaffold."
   ],
   "tags": [
    "DNA compaction levels - diagram"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "diagram-label",
    null,
    "diagram-label",
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "Which stage of chromatin folding is the arrow pointing to?",
   "target": "loop",
   "options": [
    "Looped domains",
    "Nucleosome",
    "Mitotic chromosome",
    "Solenoid"
   ],
   "answer": 0,
   "why": "Looped domains. 300-nm fibre attached to a protein scaffold (topoisomerase II, SC2, lamins, cohesin).",
   "notes": [
    "",
    "The nucleosome box is about 146 bp wrapped twice around the histone octamer, the 11 nm first level.",
    "The mitotic chromosome box is the fully condensed form, about 10,000-fold compaction.",
    "The solenoid box is the 30 nm fibre of 6 nucleosomes per turn, organised by H1."
   ],
   "tags": [
    "DNA compaction levels - diagram"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "diagram-label",
    "diagram-label",
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "Identify the structure marked by the arrow.",
   "target": "chrom",
   "options": [
    "Mitotic chromosome",
    "Chromatin states",
    "Solenoid",
    "Looped domains"
   ],
   "answer": 0,
   "why": "Mitotic chromosome. Fully condensed, about 10,000-fold compaction.",
   "notes": [
    "",
    "The chromatin states box contrasts loose, active euchromatin with dense, silent heterochromatin.",
    "The solenoid box is the 30 nm fibre of 6 nucleosomes per turn, organised by H1.",
    "The looped domains box is the 300 nm fibre anchored to a protein scaffold."
   ],
   "tags": [
    "DNA compaction levels - diagram"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "diagram-label",
    "diagram-label",
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "Which label belongs in the arrowed box?",
   "target": "eu",
   "options": [
    "B-DNA",
    "Solenoid",
    "Chromatin states",
    "Looped domains"
   ],
   "answer": 2,
   "why": "Chromatin states. Euchromatin: loose, accessible, active. Heterochromatin: dense, inactive, structural or regulatory.",
   "notes": [
    "The B-DNA box is the bare double helix, about 2 nm wide with 10 bp per 3.4 nm turn.",
    "The solenoid box is the 30 nm fibre of 6 nucleosomes per turn, organised by H1.",
    "",
    "The looped domains box is the 300 nm fibre anchored to a protein scaffold."
   ],
   "tags": [
    "DNA compaction levels - diagram"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "diagram-label",
    "diagram-label",
    null,
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "In a paternity test, one STR locus gives the child 5 and 7 repeats, the mother 5 and 9 repeats, and the alleged father 6 and 8 repeats. What does this locus show?",
   "options": [
    "Either of the child's alleles could be the paternal one, so he cannot be excluded at this locus",
    "He fits, since his 6 and 8 repeats differ from the child's 7 by only one repeat",
    "The child's 7-repeat allele must be paternal, and he has none, so this locus excludes him",
    "STRs vary too much between people to be used for paternity"
   ],
   "answer": 2,
   "why": "At an STR locus each repeat number is an allele, one inherited from each parent. The mother has 5 and 9, so she gave the child the 5; the 7 must have come from the father. The alleged father carries 6 and 8 and no 7, so at this locus he cannot be the father. The high variability of STRs is exactly what makes them useful in paternity tests. In practice a laboratory tests many loci and excludes a man only on more than one mismatch, since an STR can occasionally mutate.",
   "notes": [
    "The mother carries 5 but no 7, so the 7 cannot be maternal and must be the father's.",
    "Each repeat number is a separate allele; 6 and 8 are different alleles from 7, not near matches.",
    "",
    "Their wide variation in repeat number is what makes STRs markers for paternity tests and forensics."
   ],
   "miss": [
    "paternal-allele-not-deduced",
    "near-repeat-matches",
    null,
    "str-not-for-paternity"
   ],
   "tags": [
    "clinical-case",
    "STR - paternity testing"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "0": [
     {
      "q": "At an STR locus, a child has 4 and 11 repeats and the mother has 4 and 6. Which allele must the father have given?",
      "options": [
       "The 11-repeat allele",
       "The 4-repeat allele",
       "The 6-repeat allele",
       "Either the 4 or the 11"
      ],
      "answer": 0,
      "why": "Each parent gives one allele. The mother has no 11, so the child's 11 must be paternal and the 4 maternal.",
      "notes": [
       "",
       "The mother has a 4 and gave it; the 11 is the allele she cannot have given.",
       "The child does not carry a 6 at all.",
       "Only the 4 can be maternal, so the 11 must come from the father."
      ],
      "tags": [
       "STR - deducing the paternal allele"
      ],
      "level": "application"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/genetics1-genome/60.webp",
     "lec": "The human genome",
     "n": 60
    }
   ]
  },
  {
   "q": "The DNA of a virus from a patient contains deoxyribose and thymine. Its base composition is A 29%, T 21%, G 21% and C 29%. What does this composition show?",
   "options": [
    "It is double-stranded DNA, as purines equal pyrimidines at 50% each",
    "It is RNA, as A and T are unequal",
    "It is double-stranded DNA with a G+C content of 50%",
    "It is not a paired double helix, as A differs from T and G from C"
   ],
   "answer": 3,
   "why": "In double-stranded DNA every A faces a T and every G a C, so A = T and G = C; purines equal pyrimidines follows from that. Here A is 29% against T 21%, and G 21% against C 29%, so the bases are not paired in a double helix: the DNA is single-stranded. Purines happen to equal pyrimidines, 50% each, but that alone does not prove pairing. Deoxyribose and thymine mark it as DNA, not RNA.",
   "notes": [
    "Purines do equal pyrimidines here, but pairing requires A = T and G = C, which fail.",
    "Deoxyribose and thymine are features of DNA; RNA has ribose and uracil.",
    "G + C is 50%, but A ≠ T and G ≠ C, so the strands are not paired.",
    ""
   ],
   "miss": [
    "purine-pyrimidine-proves-ds",
    "unequal-means-rna",
    "gc-content-proves-ds",
    null
   ],
   "tags": [
    "clinical-case",
    "Chargaff's rules - single-stranded DNA"
   ],
   "level": "application",
   "sec": "s0",
   "followUps": {
    "0": [
     {
      "q": "Which equalities must hold for the bases of any double-stranded DNA?",
      "options": [
       "A = G and T = C",
       "A + T = G + C",
       "A = T and G = C",
       "A = C and G = T"
      ],
      "answer": 2,
      "why": "Pairing puts every A against a T and every G against a C, so A = T and G = C, and (A+G)/(T+C) = 1. The ratio (C+G)/(A+T) is not 1; it varies and is characteristic of a species.",
      "notes": [
       "A and G are both purines; they do not pair with each other.",
       "(A+T) and (G+C) differ between species; their ratio is not 1.",
       "",
       "A pairs with T and G with C, not A with C."
      ],
      "tags": [
       "Chargaff's rules"
      ],
      "level": "application"
     }
    ]
   }
  },
  {
   "q": "A 30-year-old woman has MELAS, caused by a mutation in her mitochondrial DNA; her husband is unaffected. She asks about their future children. Which statements are right?",
   "options": [
    "Only her daughters can inherit the mutation, as it follows the X",
    "Both her sons and her daughters can inherit the mutation",
    "Each child receives half of its mitochondrial DNA from each parent",
    "Her sons who inherit it will not pass it to their own children",
    "Her mutation lies in a linear DNA packed on histones"
   ],
   "answers": [
    1,
    3
   ],
   "multi": true,
   "why": "Mitochondrial DNA is inherited from the mother only: an affected mother can pass it to children of both sexes, while an affected father transmits it to no child. Her sons can therefore inherit it, but cannot hand it on. Mitochondrial DNA is a naked, circular, double-stranded molecule without histones.",
   "notes": [
    "Mitochondrial DNA is not on the X; it passes from the mother to sons and daughters alike.",
    "",
    "Inheritance of mitochondrial DNA is maternal, not biparental like the nuclear genome.",
    "",
    "Mitochondrial DNA is circular and naked, with no histones."
   ],
   "miss": [
    "mtdna-x-linked",
    null,
    "mtdna-biparental",
    null,
    "mtdna-linear-histones"
   ],
   "tags": [
    "clinical-case",
    "Mitochondrial DNA - maternal inheritance"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "2": [
     {
      "q": "From whom does a child receive its mitochondrial DNA?",
      "options": [
       "From both parents, half each",
       "From the father only",
       "From the mother only",
       "From the parent of the same sex"
      ],
      "answer": 2,
      "why": "Nuclear DNA is biparental, but mitochondrial DNA is maternal: an affected father transmits a mitochondrial mutation to no child.",
      "notes": [
       "Half from each parent describes the nuclear genome.",
       "Fathers do not transmit mitochondrial DNA.",
       "",
       "Sex plays no part: sons and daughters both get their mother's mitochondrial DNA."
      ],
      "tags": [
       "Mitochondrial inheritance"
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
   "html": "<strong>Chargaff, and what it does and does not say</strong>: <strong>A = T and G = C</strong>, so <strong>(A+G)/(T+C) = 1</strong> — purines equal pyrimidines. But <strong>(C+G)/(A+T) is not 1</strong>: the <strong>GC content is characteristic of a species</strong>."
  },
  {
   "t": "note",
   "html": "<strong>A GC-rich stretch is harder to melt</strong>: <strong>G≡C has 3 hydrogen bonds (≈ −63 kJ) against A=T's 2 (≈ −21 kJ)</strong>, so it needs more heat to denature. Denaturation is <strong>reversible</strong> — renaturation or hybridisation."
  },
  {
   "t": "note",
   "html": "<strong>B-DNA by the numbers</strong>: <strong>right-handed</strong>, <strong>~2.0 nm</strong> wide, <strong>10 bp per turn = 3.4 nm</strong>, so <strong>0.34 nm between consecutive nucleotides</strong>. <strong>A-DNA</strong> is right-handed and dehydrated; <strong>Z-DNA</strong> is the <strong>left-handed</strong> rarity, at high salt with alternating purine-pyrimidine."
  },
  {
   "t": "note",
   "html": "<strong>The genome in numbers</strong>: <strong>3.055 billion bp</strong>, <strong>about 2.3 m per haploid genome</strong>, <strong>19,969 genes</strong> in only <strong>1 to 5% coding</strong> DNA, and <strong>about 45% repeated sequences</strong>. The <strong>T2T consortium (2022)</strong> gave the first truly complete genome."
  },
  {
   "t": "note",
   "html": "<strong>The dispersed repeats, by share</strong>: <strong>LINEs ≈ 21%</strong> — autonomous, <strong>encode reverse transcriptase</strong> · <strong>SINEs (Alu) ≈ 13%</strong> — <strong>non-autonomous, under 500 bp, borrow the LINE machinery</strong> · <strong>LTR retrotransposons ≈ 8%</strong> · <strong>DNA transposons ≈ 3%</strong>, cut-and-paste and now inactive."
  },
  {
   "t": "note",
   "html": "<strong>The tandem repeats and what each is used for</strong>: <strong>microsatellites (STRs)</strong> — <strong>1–6 bp</strong> units, <strong>forensics and paternity</strong> · <strong>minisatellites (VNTRs)</strong> — DNA fingerprinting · <strong>satellite DNA</strong> — <strong>structural</strong> (centromeres), <strong>so hardly polymorphic</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>Mitochondrial DNA is different on every count</strong>: <strong>circular, naked, no histones, no repair system</strong>, so its <strong>mutation rate is about ten times the nuclear one</strong>; <strong>polymerase γ</strong>; <strong>UGA codes tryptophan</strong>; and it is <strong>maternally inherited — an affected father transmits to no child</strong>. It encodes <strong>13 oxidative phosphorylation proteins, 22 tRNAs and 2 rRNAs</strong> — hence mitochondrial myopathies, <strong>Leber</strong> and <strong>MELAS</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The compaction ladder</strong>: <strong>nucleosome 10–11 nm (×6–7)</strong> — <strong>146 bp wrapped twice</strong> round the octamer, <strong>55 bp linker</strong>, H1 outside → <strong>solenoid 30 nm (×40)</strong> → <strong>looped domains 300 nm</strong> → <strong>chromatid 700 nm</strong> → <strong>metaphase chromosome ×10,000</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Euchromatin against heterochromatin</strong>: <strong>open, active, light-staining, early-replicating, central</strong> against <strong>dense, silent, dark, late-replicating, at the periphery</strong>. The marks: <strong>high acetylation and H3K4me3</strong> open it; <strong>H3K9me3, H3K27me3 and DNA methylation</strong> close it — <strong>all without altering the sequence</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Telomeres and centromeres</strong>: telomeres are <strong>TTAGGG</strong> tandem repeats, about <strong>1,000 copies</strong>, with a <strong>G-rich 3′ overhang</strong> forming a protective loop; they shorten each replication and after <strong>40 to 60 cycles</strong> the cell goes to apoptosis. <strong>Centromeres</strong> are <strong>satellite DNA</strong> and carry the <strong>kinetochore</strong>."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Key historical figures of DNA structure?",
   "back": "Watson and Crick (1953 model), Wilkins, Rosalind Franklin (X-ray Photo 51), Chargaff (base ratios)."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Chargaff's rules?",
   "back": "A = T, G = C; (A+G)/(T+C) = 1; (G+C)/(A+T) varies between species."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Base pairing bonds?",
   "back": "A=T two hydrogen bonds; G≡C three hydrogen bonds."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "A-, B-, Z-DNA?",
   "back": "B: right-handed, ~10 bp/turn, physiological. A: right-handed, ~11 bp, dehydrated/RNA-DNA hybrids. Z: left-handed, ~12 bp, rare."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "B-DNA dimensions?",
   "back": "~2 nm diameter; 10 bp per turn = 3.4 nm; 0.34 nm between nucleotides."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Human genome in numbers?",
   "back": "~3.055 billion bp; 1-5% coding (~20,000 genes); ~45% repeats (SINE, LINE, LTR)."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Human Genome Project milestones?",
   "back": "Launched late 1980s; drafts 2001; completion 2003; T2T complete genome 2022."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Levels of chromatin compaction?",
   "back": "Nucleosome 11 nm (146 bp + octamer), solenoid 30 nm (6 nucleosomes/turn, H1), loops 300 nm, chromatid 700 nm, mitotic chromosome."
  },
  {
   "id": "x8",
   "type": "text",
   "front": "Euchromatin vs heterochromatin?",
   "back": "Euchromatin: loose, accessible, active, acetylated. Heterochromatin: dense, inactive, deacetylated, methylated."
  },
  {
   "id": "img-dna",
   "type": "image",
   "target": "dna",
   "front": "What is at the arrow, and why does it matter?",
   "back": "B-DNA. Right-handed double helix, about 2 nm wide, 10 bp per 3.4 nm turn."
  },
  {
   "id": "img-nuc",
   "type": "image",
   "target": "nuc",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Nucleosome. About 146 bp wrapped twice around an octamer of two each of H2A, H2B, H3, H4: first level of compaction."
  },
  {
   "id": "img-sol",
   "type": "image",
   "target": "sol",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Solenoid. 30-nm fibre of 6 nucleosomes per turn organised by H1; linker DNA about 55 bp; scaffold proteins."
  },
  {
   "id": "img-loop",
   "type": "image",
   "target": "loop",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Looped domains. 300-nm fibre attached to a protein scaffold (topoisomerase II, SC2, lamins, cohesin)."
  },
  {
   "id": "img-chrom",
   "type": "image",
   "target": "chrom",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Mitotic chromosome. Fully condensed, about 10,000-fold compaction."
  },
  {
   "id": "img-eu",
   "type": "image",
   "target": "eu",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Chromatin states. Euchromatin: loose, accessible, active. Heterochromatin: dense, inactive, structural or regulatory."
  }
 ],
 "deeper": [
  {
   "title": "Why G-C rich DNA is harder to separate",
   "html": "<p>A G-C pair is held by three hydrogen bonds and an A-T pair by two, so regions rich in G and C need more energy (higher temperature) to melt. Laboratory techniques like PCR use this: the melting temperature of a DNA fragment depends on its G-C content.</p><p class='src'>Source: the lecture's strand complementarity slide.</p>"
  },
  {
   "title": "Why only a few percent of the genome codes for proteins",
   "html": "<p>Most human DNA is non-coding: regulatory regions, introns, structural elements at centromeres and telomeres, and repeated transposable elements. These are not 'junk': repeats provide substrates for recombination and repair, and non-coding regions control when and where genes are switched on.</p><p class='src'>Source: the lecture's human genome in numbers slide.</p>"
  }
 ],
 "resources": [
  {
   "title": "Human Genome Project fact sheet (NHGRI)",
   "url": "https://www.genome.gov/about-genomics/educational-resources/fact-sheets/human-genome-project",
   "kind": "Article",
   "why": "History and results of the project.",
   "note": ""
  },
  {
   "title": "Chromatin and nucleosomes (NHGRI glossary)",
   "url": "https://www.genome.gov/genetics-glossary/Chromatin",
   "kind": "Website",
   "why": "Short definitions with illustrations.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Human Genome Project fact sheet (NHGRI)",
   "url": "https://www.genome.gov/about-genomics/educational-resources/fact-sheets/human-genome-project"
  },
  {
   "name": "Chromatin and nucleosomes (NHGRI glossary)",
   "url": "https://www.genome.gov/genetics-glossary/Chromatin"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 0.25,
  "target": 40,
  "styleNote": "Molecular biology exam, January 2023, 6 items on this lecture: a short stem or bare topic word ('Nucleosomes are', 'Heterochromatin', 'Acetylation of histones'), five options, choose all, two to four right. Wrong lines put histones or single-strand binding proteins among the forces that stabilise the helix, give prokaryotic DNA introns or a linear shape, put RNA in the nucleosome, make linker histones specific to mammals or part of the core, or call heterochromatin active."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["genetics1-replication"] = {
 "id": "genetics1-replication",
 "subject": "genetics1",
 "group": "Molecular genetics",
 "title": "DNA replication",
 "sourceFile": "Chapter 3 DNA Replication.pdf (Molecular Genetics, Pr. Amal Oudghiri)",
 "sourceUrl": "https://drive.google.com/file/d/1_dPNJNKuz9_og_nsBcW6lM5EUQjayaRs/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Replication: models and requirements",
   "html": "<p><strong>Replication</strong> is the process by which a cell duplicates its entire DNA, producing two identical molecules. It is <strong>semi-conservative</strong>: each daughter keeps one parental strand and gets one new strand. Meselson and Stahl showed that after one cycle, density-gradient centrifugation gave all DNA as a hybrid of heavy and light nitrogen, which rules out the conservative model (parental duplex kept intact) and the dispersive model (patchwork of old and new segments).</p>\n<table><tr><th>Process</th><th>Needs</th></tr>\n<tr><td>Replication (DNA to DNA)</td><td>DNA template, DNA polymerase, replication proteins, dNTPs, ATP, Mg²⁺; continuous and discontinuous synthesis</td></tr>\n<tr><td>Transcription (DNA to RNA)</td><td>DNA template (the antisense strand; the slide says sense strand), RNA polymerase, transcription factors, NTPs, Mg²⁺</td></tr>\n<tr><td>Translation (RNA to protein)</td><td>mRNA, ribosomes, translation factors, tRNA, amino acids, synthases, ATP, GTP, Mg²⁺</td></tr></table>\n<p>Strands are antiparallel; synthesis always runs <strong>5′ → 3′</strong>, forming phosphodiester bonds. Three phases: <strong>initiation, elongation, termination</strong>. PCR copies DNA in a tube with the same ingredients: template DNA, a DNA polymerase, dNTPs, DNA primers and Mg²⁺.</p>"
  },
  {
   "id": "s1",
   "title": "Initiation",
   "html": "<p>Replication starts at an <strong>origin (Ori)</strong>, recognised by the <strong>origin recognition complex (ORC)</strong>; ORC and licensing factors load the <strong>MCM</strong> helicase, opening the double helix into a <strong>replication bubble</strong>, and ensure replication occurs <strong>once per cell cycle</strong>. Viruses and most bacteria have <strong>one origin</strong> per chromosome; eukaryotic chromosomes have <strong>many</strong>, about <strong>40 kb</strong> apart (typically AT-rich, which is easier to open). Each origin forms <strong>two forks moving in opposite directions</strong> (bidirectional), and bubbles fuse where they meet. The forks carry multiprotein <strong>replisomes</strong>. No DNA polymerase acts during initiation. Example: origins 40 kb apart, all firing together, forks at 2 kb/min: each fork copies 20 kb, so 10 minutes.</p>\n<table><tr><th>Factor</th><th>Role</th></tr>\n<tr><td>Helicase (MCM, in CMG)</td><td>ATP-dependent unwinding; breaks hydrogen bonds between bases; makes single-stranded templates and the fork</td></tr>\n<tr><td>Primase</td><td>Lays RNA-DNA primers; helicase + primase = <strong>primosome</strong></td></tr>\n<tr><td>RPA (RF-A), single-strand binding protein</td><td>Binds ssDNA; stabilises it, prevents reannealing, protects from nucleases; recruits Pol α-primase</td></tr>\n<tr><td>Topoisomerase I</td><td>Cuts one strand, no ATP; relieves mild supercoiling ahead of the fork, then reseals</td></tr>\n<tr><td>Topoisomerase II (gyrase in bacteria)</td><td>Cuts both strands, needs ATP; relieves severe supercoiling</td></tr></table>\n<p>Major replication proteins: helicase, topoisomerase, primase, polymerases and ligase. RNA primers are removed by RNase H with FEN1, not by DNase.</p>"
  },
  {
   "id": "s2",
   "title": "Eukaryotic DNA polymerases",
   "html": "<table><tr><th>Polymerase</th><th>Function</th><th>3′→5′ exonuclease</th><th>Notes</th></tr>\n<tr><td>Pol α</td><td>With primase, starts synthesis (primer), Okazaki fragments</td><td>None</td><td>Low processivity</td></tr>\n<tr><td>Pol δ</td><td>Lagging strand; second call fills the gaps</td><td>Yes</td><td>High fidelity; needs PCNA</td></tr>\n<tr><td>Pol ε</td><td>Leading strand</td><td>Yes</td><td>High fidelity; needs PCNA</td></tr>\n<tr><td>Pol β</td><td>Base excision repair only, not replication</td><td>None</td><td></td></tr>\n<tr><td>Pol γ</td><td>Mitochondrial DNA, both strands</td><td>Yes</td><td>Only polymerase in mitochondria</td></tr></table>\n<p>The <strong>3′→5′ exonuclease</strong> is the 'eraser' at the end of the sentence, removing a wrong nucleotide before synthesis continues (proofreading); a 5′→3′ exonuclease is the 'editor' removing old text ahead. <strong>PCNA</strong> (proliferating cell nuclear antigen) is a protein ring that encircles DNA, the <strong>sliding clamp</strong>; loaded by <strong>replication factor C</strong>, it holds Pol δ or Pol ε on the DNA and raises processivity so thousands of nucleotides are added without falling off.</p>"
  },
  {
   "id": "s3",
   "title": "Elongation and telomeres",
   "html": "<p>Because strands are antiparallel and synthesis is only 5′→3′, two kinds of synthesis occur.</p>\n<table><tr><th>Feature</th><th>Leading strand</th><th>Lagging strand</th></tr>\n<tr><td>Direction</td><td>Toward the fork</td><td>Away from the fork</td></tr>\n<tr><td>Template</td><td>Parental strand read 3′→5′</td><td>Parental strand oriented 5′→3′</td></tr>\n<tr><td>Mode</td><td>Continuous, one long strand</td><td>Discontinuous Okazaki fragments</td></tr>\n<tr><td>Polymerase</td><td>Pol ε</td><td>Pol δ</td></tr>\n<tr><td>Priming</td><td>One RNA-DNA primer (10-20 nt) per fork, by Pol α-primase</td><td>One primer per fragment</td></tr>\n<tr><td>Clamp</td><td>PCNA</td><td>PCNA</td></tr>\n<tr><td>Joining</td><td>Not required</td><td>RNase H and FEN1, Pol δ, DNA ligase I</td></tr></table>\n<p><strong>Okazaki fragment maturation</strong>, in order: Pol δ extends the fragment (first call, thousands of nt); RNase H removes the RNA primer and FEN1 clears remaining nucleotides; Pol δ fills the gap (second call); DNA ligase I seals the nick with a phosphodiester bond. In the <strong>trombone model</strong>, the lagging-strand template bends back into a loop that grows as the fork unwinds, so the polymerase can synthesise 5′→3′ while moving with the fork.</p>\n<p><strong>End-replication problem</strong>: the lagging strand cannot copy chromosome ends fully; removing the last RNA primer leaves a gap, so telomeres shorten with each division. <strong>Telomerase</strong> is a reverse transcriptase, an RNA-dependent DNA polymerase; it extends the 3′ end with <strong>TTAGGG</strong> repeats, ensuring lagging strand completion and chromosome stability.</p>"
  },
  {
   "id": "s4",
   "title": "Termination; prokaryotes vs eukaryotes",
   "html": "<p>Termination, in order: (1) forks from adjacent origins converge; (2) the last Okazaki fragments are processed and ligated; (3) telomerase extends chromosome ends; (4) the replisome is disassembled (helicases, polymerases and factors removed; chromatin restored); (5) <strong>topoisomerase II decatenates</strong> interlinked daughter molecules, especially circular DNA; (6) DNA damage checkpoints keep the genome stable. <strong>CMG</strong> = Cdc45-MCM-GINS, the replicative helicase.</p>\n<table><tr><th>Feature</th><th>Prokaryotes (E. coli)</th><th>Eukaryotes</th></tr>\n<tr><td>Main polymerase</td><td>Pol III</td><td>Pol δ and Pol ε</td></tr>\n<tr><td>Primer removal, gap filling</td><td>Pol I</td><td>RNase H + FEN1 + Pol δ</td></tr>\n<tr><td>Other polymerases</td><td>Pol II (repair); Pol IV and V (translesion synthesis)</td><td>Pol α (priming), Pol β</td></tr>\n<tr><td>Helicase</td><td>DnaB</td><td>CMG complex</td></tr>\n<tr><td>Single-strand protein</td><td>SSB</td><td>RPA</td></tr>\n<tr><td>Primase</td><td>DnaG</td><td>Primase-Pol α</td></tr>\n<tr><td>Clamp</td><td>β-clamp</td><td>PCNA</td></tr>\n<tr><td>Ligase</td><td>DNA ligase</td><td>DNA ligase I</td></tr>\n<tr><td>Decatenation</td><td>Topoisomerase II (gyrase)</td><td>Topoisomerase II</td></tr></table>"
  }
 ],
 "exam": [
  "Replication is semi-conservative (Meselson-Stahl).",
  "Needs template, polymerases, dNTPs, ATP, Mg²⁺; synthesis 5′→3′.",
  "ORC recognises origins; MCM helicase; once per cell cycle.",
  "Bacteria: one origin; eukaryotes: many, ~40 kb apart, bidirectional.",
  "Helicase unwinds (ATP); RPA protects ssDNA; topoisomerase I (no ATP) and II (ATP) relieve supercoiling.",
  "Pol α primes; Pol ε leading; Pol δ lagging; Pol β repair; Pol γ mitochondria.",
  "PCNA sliding clamp increases processivity.",
  "Leading: continuous, one primer. Lagging: Okazaki fragments, many primers.",
  "RNase H + FEN1 remove primers; ligase I seals.",
  "Telomerase adds TTAGGG to solve the end-replication problem.",
  "E. coli: Pol III, Pol I, DnaB, SSB, DnaG, β-clamp."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "The eukaryotic replication fork",
   "caption": "Leading and lagging strands and their enzymes. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"240\" y1=\"57\" x2=\"280\" y2=\"57\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"480\" y1=\"57\" x2=\"520\" y2=\"57\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"480\" y1=\"180\" x2=\"40\" y2=\"180\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"480\" y1=\"180\" x2=\"520\" y2=\"180\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"720\" y1=\"180\" x2=\"280\" y2=\"297\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"480\" y1=\"297\" x2=\"520\" y2=\"297\"/>",
   "parts": {
    "topo": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"40\" y=\"30\" width=\"200\" height=\"55\" rx=\"10\"/>",
     "label": [
      "Topoisomerase: relieves",
      "supercoiling ahead"
     ],
     "lx": 140,
     "ly": 55.5
    },
    "heli": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"280\" y=\"30\" width=\"200\" height=\"55\" rx=\"10\"/>",
     "label": [
      "Helicase (MCM/CMG):",
      "unwinds, ATP"
     ],
     "lx": 380,
     "ly": 55.5
    },
    "rpa": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"520\" y=\"30\" width=\"200\" height=\"55\" rx=\"10\"/>",
     "label": [
      "RPA: binds and",
      "protects ssDNA"
     ],
     "lx": 620,
     "ly": 55.5
    },
    "lead": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"40\" y=\"150\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Leading strand: Pol ε,",
      "continuous, 1 primer"
     ],
     "lx": 140,
     "ly": 178
    },
    "prim": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"280\" y=\"150\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Primase-Pol α:",
      "RNA-DNA primers"
     ],
     "lx": 380,
     "ly": 178
    },
    "lag": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"520\" y=\"150\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Lagging strand: Pol δ,",
      "Okazaki fragments"
     ],
     "lx": 620,
     "ly": 178
    },
    "pcna": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d9ecec\" x=\"40\" y=\"270\" width=\"200\" height=\"55\" rx=\"10\"/>",
     "label": [
      "PCNA clamp: keeps",
      "Pol δ/ε attached"
     ],
     "lx": 140,
     "ly": 295.5
    },
    "rnase": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f0d0e0\" x=\"280\" y=\"270\" width=\"200\" height=\"55\" rx=\"10\"/>",
     "label": [
      "RNase H + FEN1 remove",
      "primers; Pol δ fills"
     ],
     "lx": 380,
     "ly": 295.5
    },
    "lig": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"520\" y=\"270\" width=\"200\" height=\"55\" rx=\"10\"/>",
     "label": [
      "DNA ligase I",
      "seals fragments"
     ],
     "lx": 620,
     "ly": 295.5
    }
   },
   "arrows": {
    "topo": [
     {
      "t": [
       40,
       38
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "heli": [
     {
      "t": [
       280,
       38
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "rpa": [
     {
      "t": [
       520,
       38
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "lead": [
     {
      "t": [
       40,
       158
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "prim": [
     {
      "t": [
       280,
       158
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "lag": [
     {
      "t": [
       520,
       158
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "pcna": [
     {
      "t": [
       40,
       278
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "rnase": [
     {
      "t": [
       280,
       278
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "lig": [
     {
      "t": [
       520,
       278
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
   "root": "DNA replication",
   "branches": [
    [
     "Principles",
     [
      "Semi-conservative",
      "5′ → 3′",
      "dNTPs, ATP, Mg²⁺"
     ]
    ],
    [
     "Initiation",
     [
      "ORC, MCM licensing",
      "Many origins (~40 kb)",
      "Helicase, RPA, topoisomerases"
     ]
    ],
    [
     "Polymerases",
     [
      "α: primer",
      "ε: leading",
      "δ: lagging",
      "β: repair; γ: mitochondria"
     ]
    ],
    [
     "Elongation",
     [
      "Leading: continuous",
      "Lagging: Okazaki fragments",
      "PCNA clamp",
      "RNase H + FEN1, ligase I"
     ]
    ],
    [
     "Termination",
     [
      "Fork convergence",
      "Telomerase TTAGGG",
      "Topo II decatenation"
     ]
    ],
    [
     "E. coli",
     [
      "Pol III, Pol I",
      "DnaB, SSB, DnaG",
      "β-clamp"
     ]
    ]
   ]
  }
 },
 "mcqs": [
  {
   "q": "Semi-conservative replication means that:",
   "options": [
    "One daughter keeps both parental strands",
    "The two daughter molecules differ in sequence",
    "Each daughter molecule has one newly made strand",
    "Each daughter molecule keeps one parental strand",
    "Each strand is a patchwork of old and new segments"
   ],
   "answers": [
    2,
    3
   ],
   "multi": true,
   "why": "Each daughter duplex is one parental strand paired with one new strand, and the two daughters are identical. Meselson and Stahl found that after one cycle all DNA had hybrid heavy-light density, as this model predicts.",
   "notes": [
    "Keeping the parental duplex intact in one daughter is the conservative model, ruled out by Meselson and Stahl.",
    "Replication produces two identical molecules.",
    "",
    "",
    "A patchwork of old and new segments is the dispersive model."
   ],
   "tags": [
    "semi-conservative replication"
   ],
   "level": "understanding",
   "sec": "s0",
   "miss": [
    "replication-conservative",
    "replication-identical",
    null,
    null,
    "replication-dispersive"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-replication/05.webp",
     "lec": "DNA replication",
     "n": 5
    }
   ],
   "followUps": {}
  },
  {
   "q": "DNA replication in the cell requires:",
   "options": [
    "Transfer RNAs",
    "Mg2+ as a cofactor",
    "dNTPs",
    "Ribosomes",
    "A DNA template"
   ],
   "answers": [
    1,
    2,
    4
   ],
   "multi": true,
   "why": "Replication needs a DNA template, DNA polymerases and other replication proteins, the four dNTPs, ATP and Mg2+ as cofactor. Ribosomes, tRNAs and amino acids belong to translation.",
   "notes": [
    "tRNAs carry amino acids during translation.",
    "",
    "",
    "Ribosomes are needed for translation, not replication.",
    ""
   ],
   "tags": [
    "replication - requirements"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    "replication-trna",
    null,
    null,
    "replication-ribosomes",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-replication/03.webp",
     "lec": "DNA replication",
     "n": 3
    }
   ]
  },
  {
   "q": "Origins of replication in eukaryotes:",
   "options": [
    "Are recognised by the origin recognition complex",
    "Are opened by DNA polymerase activity",
    "Each give rise to two forks moving apart",
    "Lie about 40 kb apart along each chromosome",
    "Fire several times in one cell cycle"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "ORC recognises each origin and, with licensing factors, loads the MCM helicase, which opens a bubble with two forks moving in opposite directions. Licensing allows one firing per cell cycle, and no polymerase acts during initiation. Neighbouring bubbles, about 40 kb apart, fuse.",
   "notes": [
    "",
    "No polymerase activity occurs during initiation; the MCM helicase opens the duplex.",
    "",
    "",
    "Origin licensing ensures each origin fires only once per cell cycle."
   ],
   "tags": [
    "origin of replication - eukaryotes"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    "origin-polymerase",
    null,
    null,
    "origin-refire"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-replication/07.webp",
     "lec": "DNA replication",
     "n": 7
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which enzyme uses ATP to break the hydrogen bonds between paired bases and open the replication fork?",
   "options": [
    "Helicase",
    "Primase",
    "Topoisomerase I",
    "DNA ligase I"
   ],
   "answer": 0,
   "why": "Helicase, the MCM complex within the CMG helicase in eukaryotes, unwinds the double helix in an ATP-dependent way, breaking the hydrogen bonds between bases and producing single-stranded templates.",
   "notes": [
    "",
    "Primase lays down RNA primers once the strands are open.",
    "Topoisomerase I relieves supercoiling ahead of the fork, without ATP; it does not separate the strands.",
    "Ligase I seals nicks between Okazaki fragments."
   ],
   "tags": [
    "helicase"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "helicase-primase",
    "helicase-topo",
    "helicase-ligase"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-replication/12.webp",
     "lec": "DNA replication",
     "n": 12
    }
   ],
   "followUps": {}
  },
  {
   "q": "Replication protein A, RPA:",
   "options": [
    "Prevents separated strands from reannealing",
    "Seals the nicks between Okazaki fragments",
    "Relieves supercoiling ahead of the fork",
    "Binds single-stranded DNA",
    "Protects single strands from nucleases"
   ],
   "answers": [
    0,
    3,
    4
   ],
   "multi": true,
   "why": "RPA, the eukaryotic single-strand binding protein, coats unwound DNA after helicase, stabilising it, preventing reannealing and protecting it from nucleases; it also helps recruit Pol α-primase.",
   "notes": [
    "",
    "Sealing nicks is the job of DNA ligase I.",
    "Relieving supercoiling is the job of topoisomerases.",
    "",
    ""
   ],
   "tags": [
    "single-strand binding protein - RPA"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    "rpa-ligase",
    "rpa-topo",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-replication/13.webp",
     "lec": "DNA replication",
     "n": 13
    }
   ],
   "followUps": {}
  },
  {
   "q": "Type I topoisomerase:",
   "options": [
    "Cuts one DNA strand",
    "Needs ATP to work",
    "Relieves mild supercoiling",
    "Is called DNA gyrase in bacteria",
    "Reseals the strand it has cut"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "Type I cuts one strand, lets the DNA rotate and reseals it, relieving mild supercoiling without ATP. Type II, gyrase in bacteria, cuts both strands with ATP to relieve severe supercoiling.",
   "notes": [
    "",
    "Type II uses ATP; type I does not.",
    "",
    "DNA gyrase is the bacterial type II topoisomerase.",
    ""
   ],
   "tags": [
    "topoisomerase I vs II"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    "topo1-atp",
    null,
    "topo1-gyrase",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-replication/14.webp",
     "lec": "DNA replication",
     "n": 14
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which eukaryotic DNA polymerases have 3′→5′ proofreading exonuclease activity?",
   "options": [
    "Pol α",
    "Pol γ",
    "Pol β",
    "Pol δ",
    "Pol ε"
   ],
   "answers": [
    1,
    3,
    4
   ],
   "multi": true,
   "why": "Pol δ, lagging strand, Pol ε, leading strand, and Pol γ, mitochondrial DNA, proofread with a 3′→5′ exonuclease, the eraser that removes a wrong nucleotide before going on. Pol α, the primer starter, has none, and neither has Pol β, which serves only base excision repair, not replication.",
   "notes": [
    "Pol α, with primase, starts synthesis and has no exonuclease activity.",
    "",
    "Pol β works in base excision repair and has no exonuclease activity.",
    "",
    ""
   ],
   "tags": [
    "DNA polymerases - proofreading"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "pol-alpha-proofread",
    null,
    "pol-beta-proofread",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-replication/17.webp",
     "lec": "DNA replication",
     "n": 17
    }
   ],
   "followUps": {}
  },
  {
   "q": "In eukaryotes, the leading strand is extended mainly by:",
   "options": [
    "Pol γ",
    "Pol ε",
    "Pol δ",
    "Pol α"
   ],
   "answer": 1,
   "why": "Pol α-primase lays one RNA-DNA primer, then Pol ε, held by PCNA, extends the leading strand continuously toward the fork, proofreading as it goes.",
   "notes": [
    "Pol γ works in mitochondria.",
    "",
    "Pol δ extends the lagging strand.",
    "Pol α only lays the RNA-DNA primer."
   ],
   "tags": [
    "leading strand - polymerase"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "leading-pol",
    null,
    "leading-pol",
    "leading-pol"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-replication/21.webp",
     "lec": "DNA replication",
     "n": 21
    }
   ]
  },
  {
   "q": "PCNA:",
   "options": [
    "Is a protein ring that encircles DNA",
    "Is loaded onto DNA by replication factor C",
    "Removes RNA primers with FEN1",
    "Lays down the RNA-DNA primers",
    "Keeps Pol δ and Pol ε attached to the template"
   ],
   "answers": [
    0,
    1,
    4
   ],
   "multi": true,
   "why": "PCNA, proliferating cell nuclear antigen, is the sliding clamp: a ring loaded by replication factor C that holds Pol δ or Pol ε on the DNA, so the polymerase adds thousands of nucleotides without falling off.",
   "notes": [
    "",
    "",
    "RNA primers are removed by RNase H with FEN1.",
    "Primers are laid by primase with Pol α.",
    ""
   ],
   "tags": [
    "PCNA - sliding clamp"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    null,
    "pcna-rnase",
    "pcna-primase",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-replication/17.webp",
     "lec": "DNA replication",
     "n": 17
    },
    {
     "src": "files/slides/genetics1-replication/18.webp",
     "lec": "DNA replication",
     "n": 18
    }
   ],
   "followUps": {}
  },
  {
   "q": "The lagging strand:",
   "options": [
    "Needs a new primer for each fragment",
    "Is extended mainly by Pol ε",
    "Grows away from the replication fork",
    "Is made discontinuously as Okazaki fragments",
    "Is synthesised in the 3′→5′ direction"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "Because the strands are antiparallel and synthesis runs only 5′→3′, one strand is made continuously toward the fork and the other, the lagging strand, discontinuously away from it as Okazaki fragments, each with its own primer, extended by Pol δ.",
   "notes": [
    "",
    "Pol ε extends the leading strand; Pol δ extends the lagging strand.",
    "",
    "",
    "All DNA synthesis runs 5′→3′; that is why the lagging strand is made in pieces."
   ],
   "tags": [
    "leading vs lagging strand"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    "lagging-pol",
    null,
    null,
    "lagging-direction"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-replication/20.webp",
     "lec": "DNA replication",
     "n": 20
    },
    {
     "src": "files/slides/genetics1-replication/22.webp",
     "lec": "DNA replication",
     "n": 22
    },
    {
     "src": "files/slides/genetics1-replication/26.webp",
     "lec": "DNA replication",
     "n": 26
    }
   ],
   "followUps": {}
  },
  {
   "q": "A parental strand runs 3′→5′ in the direction the fork is moving. It serves as template for:",
   "options": [
    "The lagging strand, made in fragments",
    "The leading strand, made in fragments",
    "The lagging strand, made continuously",
    "The leading strand, made continuously"
   ],
   "answer": 3,
   "why": "The new strand runs antiparallel to its template and grows 5′→3′. On a template read 3′→5′ toward the fork, the new strand grows toward the fork continuously: the leading strand.",
   "notes": [
    "The lagging strand template runs 5′→3′ toward the fork, so its new strand must grow away from the fork.",
    "The leading strand is made continuously from a single primer.",
    "The lagging strand is never made continuously; it is built as Okazaki fragments.",
    ""
   ],
   "tags": [
    "template polarity - leading strand"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "polarity-lagging",
    "polarity-fragments",
    "polarity-lagging",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-replication/20.webp",
     "lec": "DNA replication",
     "n": 20
    },
    {
     "src": "files/slides/genetics1-replication/26.webp",
     "lec": "DNA replication",
     "n": 26
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which order gives the steps of Okazaki fragment maturation?",
   "options": [
    "Ligase I seals, RNase H and FEN1 remove the primer, Pol δ fills the gap",
    "RNase H and FEN1 remove the primer, ligase I seals, Pol δ fills the gap",
    "RNase H and FEN1 remove the primer, Pol δ fills the gap, ligase I seals",
    "Pol δ fills the gap, RNase H and FEN1 remove the primer, ligase I seals"
   ],
   "answer": 2,
   "why": "RNase H removes the RNA primer and FEN1 clears the remaining nucleotides; Pol δ, on its second call, fills the gap; DNA ligase I then forms the last phosphodiester bond, sealing the nick.",
   "notes": [
    "Sealing is the last step, once primer removal and gap filling are done.",
    "Ligase can seal only a nick, after Pol δ has filled the gap.",
    "",
    "The gap appears only once the primer is gone; removal comes first."
   ],
   "tags": [
    "Okazaki fragments - maturation"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "okazaki-order",
    "okazaki-order",
    null,
    "okazaki-order"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-replication/22.webp",
     "lec": "DNA replication",
     "n": 22
    }
   ],
   "followUps": {}
  },
  {
   "q": "In the trombone model, the lagging-strand template loops back so that:",
   "options": [
    "The polymerase can copy it 5′→3′ while moving with the fork",
    "The polymerase can copy it 3′→5′ while moving with the fork",
    "Telomerase can extend its 3′ end at each loop",
    "The helicase can unwind it from the opposite side"
   ],
   "answer": 0,
   "why": "The lagging-strand template bends back into a loop that grows as the fork unwinds, which lets the lagging-strand polymerase synthesise 5′→3′ while travelling with the replisome.",
   "notes": [
    "",
    "No DNA polymerase synthesises 3′→5′; the loop exists to keep synthesis 5′→3′.",
    "Telomerase acts at chromosome ends, not at the fork.",
    "Helicase works at the fork; the loop concerns the lagging-strand polymerase."
   ],
   "tags": [
    "trombone model"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    "trombone-direction",
    "trombone-telomerase",
    "trombone-helicase"
   ],
   "followUps": {}
  },
  {
   "q": "Matched correctly, an E. coli replication protein and its eukaryotic counterpart:",
   "options": [
    "DnaG and DNA ligase I",
    "β-clamp and PCNA",
    "DnaB and the CMG complex",
    "DNA Pol I and Pol ε",
    "SSB and RPA"
   ],
   "answers": [
    1,
    2,
    4
   ],
   "multi": true,
   "why": "E. coli to eukaryote: helicase DnaB to CMG; SSB to RPA; primase DnaG to primase-Pol α; β-clamp to PCNA; Pol III to Pol δ and Pol ε; Pol I to RNase H, FEN1 and Pol δ; ligase to ligase I; topoisomerase II, gyrase, in both.",
   "notes": [
    "DnaG is the bacterial primase, matched by primase-Pol α.",
    "",
    "",
    "Pol I removes primers and fills gaps, the job of RNase H, FEN1 and Pol δ in eukaryotes; Pol ε matches Pol III.",
    ""
   ],
   "tags": [
    "prokaryotes vs eukaryotes - replication"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    "prok-euk-dnag",
    null,
    null,
    "prok-euk-pol1",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-replication/36.webp",
     "lec": "DNA replication",
     "n": 36
    }
   ],
   "followUps": {}
  },
  {
   "q": "In E. coli, most of the DNA at the replication fork is synthesised by:",
   "options": [
    "DNA Pol II",
    "DNA Pol III",
    "DNA Pol IV",
    "DNA Pol I"
   ],
   "answer": 1,
   "why": "Pol III is the main replicative polymerase of E. coli, equivalent to Pol δ and Pol ε. Pol I processes Okazaki fragments, Pol II repairs, and Pol IV and V carry out translesion synthesis.",
   "notes": [
    "Pol II works in repair.",
    "",
    "Pol IV, like Pol V, does translesion synthesis.",
    "Pol I removes primers and fills the gaps."
   ],
   "tags": [
    "E. coli DNA polymerases"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "ecoli-pol",
    null,
    "ecoli-pol",
    "ecoli-pol"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-replication/36.webp",
     "lec": "DNA replication",
     "n": 36
    }
   ],
   "followUps": {}
  },
  {
   "q": "At the ends of a linear chromosome:",
   "options": [
    "The lagging strand cannot be completed",
    "Removing the last RNA primer leaves a gap",
    "The leading strand stops short of the end",
    "Telomeres shorten with each division",
    "Telomerase adds repeats to the 5′ end"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "The lagging strand cannot be finished at the chromosome end: once the last RNA primer is removed, no polymerase can fill the gap, so telomeres shorten with each division. Telomerase extends the 3′ end with TTAGGG repeats to compensate.",
   "notes": [
    "",
    "",
    "It is the lagging strand that cannot be finished, because its last primer cannot be replaced.",
    "",
    "Telomerase extends the 3′ end with TTAGGG repeats."
   ],
   "tags": [
    "end-replication problem"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    null,
    "end-problem-leading",
    null,
    "end-problem-5prime"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-replication/28.webp",
     "lec": "DNA replication",
     "n": 28
    }
   ]
  },
  {
   "q": "During the termination of eukaryotic replication:",
   "options": [
    "The replisome is disassembled",
    "Replication forks from adjacent origins converge",
    "ORC loads the MCM helicase onto the origins",
    "Primase lays the first primer of the leading strand",
    "DNA ligase I seals the last Okazaki fragments"
   ],
   "answers": [
    0,
    1,
    4
   ],
   "multi": true,
   "why": "At termination, forks from neighbouring origins meet, the last Okazaki fragments are processed and ligated, telomerase finishes the ends, the replisome, including the CMG helicase, is taken apart, and topoisomerase II decatenates interlinked daughter molecules under checkpoint surveillance.",
   "notes": [
    "",
    "",
    "Loading the helicase at origins is part of initiation.",
    "Laying the first leading-strand primer begins elongation.",
    ""
   ],
   "tags": [
    "termination of replication"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    null,
    null,
    "termination-initiation",
    "termination-priming",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-replication/32.webp",
     "lec": "DNA replication",
     "n": 32
    }
   ],
   "followUps": {}
  },
  {
   "q": "Two daughter DNA molecules that remain interlinked after replication are separated by:",
   "options": [
    "DNA ligase I",
    "Helicase",
    "RNase H",
    "Topoisomerase II"
   ],
   "answer": 3,
   "why": "Decatenation, the separation of two interlinked DNA molecules, is done by topoisomerase II, which cuts both strands of one molecule, passes the other through and reseals, especially for circular DNA.",
   "notes": [
    "Ligase joins DNA ends; it does not unlink molecules.",
    "Helicase separates the two strands of one duplex, not two interlinked molecules.",
    "RNase H removes RNA primers.",
    ""
   ],
   "tags": [
    "decatenation"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "decatenation-ligase",
    "decatenation-helicase",
    "decatenation-rnase",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-replication/36.webp",
     "lec": "DNA replication",
     "n": 36
    }
   ],
   "followUps": {}
  },
  {
   "q": "The primosome is formed by:",
   "options": [
    "Helicase and primase",
    "RNase H and FEN1",
    "Pol δ and PCNA",
    "ORC and licensing factors"
   ],
   "answer": 0,
   "why": "Helicase and primase together form the primosome, which opens the DNA and lays the RNA-DNA primers at the fork.",
   "notes": [
    "",
    "RNase H with FEN1 removes primers.",
    "Pol δ with PCNA is the lagging-strand polymerase on its clamp.",
    "ORC with licensing factors marks and licenses origins."
   ],
   "tags": [
    "primosome"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "primosome-rnase",
    "primosome-pcna",
    "primosome-orc"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-replication/11.webp",
     "lec": "DNA replication",
     "n": 11
    }
   ]
  },
  {
   "q": "A 400 kb stretch of DNA has origins every 40 kb that all fire together, and each fork moves at 2 kb per minute. About how long does the stretch take to replicate?",
   "options": [
    "200 minutes",
    "20 minutes",
    "10 minutes",
    "5 minutes"
   ],
   "answer": 2,
   "why": "Each origin sends two forks in opposite directions, and each fork meets the fork from the next origin halfway, so each fork copies 40 ÷ 2 = 20 kb. At 2 kb per minute that takes 20 ÷ 2 = 10 minutes, whatever the length of the stretch.",
   "notes": [
    "200 minutes is one fork copying all 400 kb from a single origin.",
    "That would be one fork covering the full 40 kb; each origin sends two forks out, so each covers only 20 kb.",
    "",
    "Too short: each fork covers 20 kb at 2 kb per minute."
   ],
   "tags": [
    "bidirectional replication - calculation"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "bidirectional-calc",
    "bidirectional-calc",
    null,
    "bidirectional-calc"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-replication/07.webp",
     "lec": "DNA replication",
     "n": 7
    }
   ],
   "followUps": {}
  },
  {
   "q": "Telomerase is an enzyme that",
   "options": [
    "Help DNA replicate",
    "creates the Telomeres",
    "adds specific repeating sequences",
    "consist of the same sequence of bases repeated many times",
    "Is located at the end of DNA"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "Telomerase is a reverse transcriptase, an RNA-dependent DNA polymerase, that extends the 3′ end of chromosomes with TTAGGG repeats. This builds and maintains the telomeres and solves the end-replication problem, so the lagging strand is completed.",
   "notes": [
    "",
    "",
    "",
    "Tandem TTAGGG repeats describe the telomere itself, not the enzyme.",
    "Telomerase acts at the chromosome end but is an enzyme; the telomere is the end region."
   ],
   "tags": [
    "telomerase - function"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    null,
    null,
    "telomerase-telomere",
    "telomerase-telomere"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-replication/29.webp",
     "lec": "DNA replication",
     "n": 29
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-molbio-jan23",
    "label": "Molecular biology exam 2023"
   },
   "followUps": {},
   "clip": {
    "url": "https://www.youtube.com/watch?v=DtSMHTKq4zc",
    "start": 0,
    "end": 116,
    "caption": "Telomeres and how telomerase extends the chromosome ends."
   }
  },
  {
   "q": "Some PCR experiment reagents are :",
   "options": [
    "dNTPs and primers",
    "RNA primers",
    "Template DNA",
    "NaCl2",
    "Water"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "PCR copies DNA in a tube using what replication needs: template DNA, a DNA polymerase, the four dNTPs, DNA primers and Mg2+ as cofactor, in water.",
   "notes": [
    "",
    "PCR uses short synthetic DNA primers; RNA primers are made by primase in the cell.",
    "",
    "NaCl2 does not exist; the salt PCR needs is magnesium chloride, MgCl2, for the Mg2+ cofactor.",
    ""
   ],
   "tags": [
    "PCR - reagents"
   ],
   "level": "understanding",
   "sec": "s0",
   "miss": [
    null,
    "pcr-rna-primer",
    null,
    "pcr-salt",
    null
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-molbio-jan23",
    "label": "Molecular biology exam 2023"
   },
   "followUps": {},
   "clip": {
    "url": "https://www.youtube.com/watch?v=Q2847XA-Rfk",
    "start": 0,
    "end": 126,
    "caption": "PCR animation: denaturation, primer annealing and extension with dNTPs."
   },
   "slides": [
    {
     "src": "files/slides/genetics1-replication/03.webp",
     "lec": "DNA replication",
     "n": 3
    }
   ]
  },
  {
   "q": "Major enzymes and proteins in DNA replication",
   "options": [
    "Helicase, topoisomerase, primase, DNase and reverse transcriptase",
    "Helicase, topoisomerase, primase and ligase",
    "All the above",
    "Helicase, topoisomerase, primase, ligase and DNase"
   ],
   "answers": [
    1
   ],
   "multi": true,
   "why": "Helicase unwinds the duplex, topoisomerase relieves supercoiling ahead of the fork, primase lays RNA primers, the DNA polymerases extend them, and ligase seals the nicks between Okazaki fragments.",
   "notes": [
    "DNase degrades DNA and reverse transcriptase copies RNA into DNA; neither is part of the replication fork, and ligase is missing.",
    "",
    "The lists that include DNase or reverse transcriptase are wrong, so not every list holds.",
    "DNase degrades DNA; RNA primers are removed by RNase H with FEN1."
   ],
   "tags": [
    "replication enzymes"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "replication-enzymes-dnase",
    null,
    "replication-enzymes-all",
    "replication-enzymes-dnase"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-replication/12.webp",
     "lec": "DNA replication",
     "n": 12
    },
    {
     "src": "files/slides/genetics1-replication/14.webp",
     "lec": "DNA replication",
     "n": 14
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-molbio-jan23",
    "label": "Molecular biology exam 2023"
   },
   "followUps": {},
   "clip": {
    "url": "https://www.youtube.com/watch?v=ESQepJ-On-U",
    "start": 0,
    "end": 86,
    "caption": "The main enzymes of DNA replication and what each one does."
   }
  },
  {
   "q": "Replication origin",
   "options": [
    "Are unique in Eukaryotes",
    "Are found in the centromere",
    "Are unique in prokaryotes",
    "Are CG rich region",
    "Are AT rich regions"
   ],
   "answers": [
    2,
    4
   ],
   "multi": true,
   "why": "Bacteria and most viruses have a single origin per chromosome, while each eukaryotic chromosome has many, about 40 kb apart. Origins are typically AT-rich, a standard fact beyond the slides: A-T pairs have only two hydrogen bonds and are easier to open.",
   "notes": [
    "Each eukaryotic chromosome has many origins, about 40 kb apart.",
    "Origins are spread along the chromosome arms, about every 40 kb, not gathered at the centromere.",
    "",
    "G-C pairs hold three hydrogen bonds, which makes them harder to open; origins are AT-rich.",
    ""
   ],
   "tags": [
    "origin of replication"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "origin-unique-eukaryote",
    "origin-centromere",
    null,
    "origin-gc",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-replication/07.webp",
     "lec": "DNA replication",
     "n": 7
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-molbio-jan23",
    "label": "Molecular biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "Which fork component does the arrow mark?",
   "target": "topo",
   "options": [
    "Topoisomerase",
    "Leading strand",
    "RPA",
    "Helicase"
   ],
   "answer": 0,
   "why": "Topoisomerase. Type I cuts one strand (no ATP); type II cuts both (ATP; gyrase in bacteria) to relieve supercoiling.",
   "notes": [
    "",
    "The leading strand box is made continuously toward the fork by Pol ε, from one primer.",
    "The RPA box coats single-stranded DNA so it cannot reanneal or be degraded.",
    "The helicase box unwinds the duplex with ATP, breaking the hydrogen bonds between bases."
   ],
   "tags": [
    "replication fork - diagram"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "diagram-label",
    "diagram-label",
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "Name the factor at the arrow.",
   "target": "heli",
   "options": [
    "Lagging strand",
    "Helicase",
    "PCNA",
    "Primer removal"
   ],
   "answer": 1,
   "why": "Helicase. ATP-dependent unwinding that breaks base-pair hydrogen bonds and opens the fork (MCM, part of the CMG complex).",
   "notes": [
    "The lagging strand box is made away from the fork as Okazaki fragments by Pol δ.",
    "",
    "The PCNA box is the ring-shaped sliding clamp that keeps Pol δ and Pol ε on the DNA.",
    "The primer removal box is RNase H with FEN1 clearing RNA primers before Pol δ fills the gaps."
   ],
   "tags": [
    "replication fork - diagram"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "diagram-label",
    null,
    "diagram-label",
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "What does the arrowed box stand for?",
   "target": "rpa",
   "options": [
    "Primase-Pol α",
    "Leading strand",
    "RPA",
    "Helicase"
   ],
   "answer": 2,
   "why": "RPA, the eukaryotic single-strand binding protein, stabilises unwound DNA, prevents reannealing and protects it from nucleases.",
   "notes": [
    "The primase-Pol α box lays the short RNA-DNA primers that start synthesis.",
    "The leading strand box is made continuously toward the fork by Pol ε, from one primer.",
    "",
    "The helicase box unwinds the duplex with ATP, breaking the hydrogen bonds between bases."
   ],
   "tags": [
    "replication fork - diagram"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "diagram-label",
    "diagram-label",
    null,
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "Which part of the replication fork is the arrow pointing to?",
   "target": "lead",
   "options": [
    "Primer removal",
    "Topoisomerase",
    "Leading strand",
    "PCNA"
   ],
   "answer": 2,
   "why": "Leading strand. Synthesised continuously toward the fork by Pol ε, needing only one primer.",
   "notes": [
    "The primer removal box is RNase H with FEN1 clearing RNA primers before Pol δ fills the gaps.",
    "The topoisomerase box sits ahead of the fork and relieves supercoiling by cutting and resealing DNA.",
    "",
    "The PCNA box is the ring-shaped sliding clamp that keeps Pol δ and Pol ε on the DNA."
   ],
   "tags": [
    "replication fork - diagram"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "diagram-label",
    "diagram-label",
    null,
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "Identify the factor marked by the arrow.",
   "target": "prim",
   "options": [
    "Topoisomerase",
    "Primase-Pol α",
    "Lagging strand",
    "Ligation"
   ],
   "answer": 1,
   "why": "Primase-Pol α. Lays down short RNA-DNA primers (10-20 nt); Pol α has no proofreading.",
   "notes": [
    "The topoisomerase box sits ahead of the fork and relieves supercoiling by cutting and resealing DNA.",
    "",
    "The lagging strand box is made away from the fork as Okazaki fragments by Pol δ.",
    "The ligation box is DNA ligase I sealing the nicks between Okazaki fragments."
   ],
   "tags": [
    "replication fork - diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "diagram-label",
    null,
    "diagram-label",
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "Which label belongs in the arrowed box?",
   "target": "lag",
   "options": [
    "Leading strand",
    "Lagging strand",
    "Helicase",
    "RPA"
   ],
   "answer": 1,
   "why": "Lagging strand. Made discontinuously away from the fork as Okazaki fragments by Pol δ.",
   "notes": [
    "The leading strand box is made continuously toward the fork by Pol ε, from one primer.",
    "",
    "The helicase box unwinds the duplex with ATP, breaking the hydrogen bonds between bases.",
    "The RPA box coats single-stranded DNA so it cannot reanneal or be degraded."
   ],
   "tags": [
    "replication fork - diagram"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "diagram-label",
    null,
    "diagram-label",
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "Which protein is shown at the arrow?",
   "target": "pcna",
   "options": [
    "Primase-Pol α",
    "RPA",
    "PCNA",
    "Leading strand"
   ],
   "answer": 2,
   "why": "PCNA. Sliding clamp loaded by replication factor C; boosts processivity.",
   "notes": [
    "The primase-Pol α box lays the short RNA-DNA primers that start synthesis.",
    "The RPA box coats single-stranded DNA so it cannot reanneal or be degraded.",
    "",
    "The leading strand box is made continuously toward the fork by Pol ε, from one primer."
   ],
   "tags": [
    "replication fork - diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "diagram-label",
    "diagram-label",
    null,
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "Which step of lagging-strand maturation is at the arrow?",
   "target": "rnase",
   "options": [
    "Lagging strand",
    "Ligation",
    "Leading strand",
    "Primer removal"
   ],
   "answer": 3,
   "why": "Primer removal. RNase H and FEN1 remove RNA primers; Pol δ fills the gaps.",
   "notes": [
    "The lagging strand box is made away from the fork as Okazaki fragments by Pol δ.",
    "The ligation box is DNA ligase I sealing the nicks between Okazaki fragments.",
    "The leading strand box is made continuously toward the fork by Pol ε, from one primer.",
    ""
   ],
   "tags": [
    "replication fork - diagram"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "diagram-label",
    "diagram-label",
    "diagram-label",
    null
   ],
   "followUps": {}
  },
  {
   "q": "What happens in the box the arrow points to?",
   "target": "lig",
   "options": [
    "Lagging strand",
    "Ligation",
    "RPA",
    "Leading strand"
   ],
   "answer": 1,
   "why": "Ligation. DNA ligase I joins Okazaki fragments into a continuous strand.",
   "notes": [
    "The lagging strand box is made away from the fork as Okazaki fragments by Pol δ.",
    "",
    "The RPA box coats single-stranded DNA so it cannot reanneal or be degraded.",
    "The leading strand box is made continuously toward the fork by Pol ε, from one primer."
   ],
   "tags": [
    "replication fork - diagram"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "diagram-label",
    null,
    "diagram-label",
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "Normal fibroblasts from a 50-year-old woman lose telomere length at each division, while her tumour cells keep their telomeres the same length however often they divide. Which activity in the tumour cells best explains this?",
   "options": [
    "Pol δ filling the gap left at the chromosome end by the last primer",
    "DNA ligase I sealing the final Okazaki fragment onto the telomere",
    "A reverse transcriptase adding TTAGGG repeats to the 3′ end from its own RNA",
    "Primase laying down extra RNA primers at the very end of the chromosome",
    "A DNA polymerase extending the shortened 5′ end directly, building in the 3′→5′ direction"
   ],
   "answer": 2,
   "why": "The lagging strand cannot copy a chromosome end fully: removing the last RNA primer leaves a gap, so telomeres shorten with each division. Telomerase, a reverse transcriptase or RNA-dependent DNA polymerase, extends the 3′ end with TTAGGG repeats, which lets the lagging strand be completed. Tumour cells that keep their telomere length, as most cancers do, are therefore using telomerase.",
   "notes": [
    "The gap at the very end has no upstream DNA for Pol δ to extend from; that is the end-replication problem itself.",
    "Ligase seals nicks between fragments; it cannot add the missing sequence at the end.",
    "",
    "A primer at the very end still has to be removed, leaving the same gap.",
    "No DNA polymerase builds 3′→5′; synthesis always runs 5′→3′."
   ],
   "miss": [
    "pol-delta-fills-end",
    "ligase-fills-end",
    null,
    "extra-primer",
    "synthesis-3-to-5"
   ],
   "tags": [
    "clinical-case",
    "Telomerase - end-replication problem"
   ],
   "level": "application",
   "sec": "s3",
   "followUps": {
    "0": [
     {
      "q": "Why does the lagging strand leave the end of a linear chromosome incomplete?",
      "options": [
       "Removing the last RNA primer leaves a gap that cannot be filled",
       "Pol ε cannot copy the last few thousand nucleotides of the chromosome",
       "Helicase cannot unwind the TTAGGG repeats at the end",
       "Ligase I seals the final fragment before it is finished"
      ],
      "answer": 0,
      "why": "Each Okazaki fragment starts from an RNA primer that is later removed and filled from the fragment behind it. At the very end there is no fragment behind, so the gap left by the last primer stays, and telomeres shorten with each division.",
      "notes": [
       "",
       "Pol ε makes the leading strand, which is not the problem at the ends.",
       "Helicase opens the whole molecule; the problem is the lagging strand's last primer.",
       "Ligase seals nicks between finished fragments; the issue is the gap left by the primer."
      ],
      "tags": [
       "End-replication problem"
      ],
      "level": "application"
     }
    ]
   }
  },
  {
   "q": "A 45-year-old man on a long-term antiviral drug develops muscle weakness. The drug turns out to inhibit DNA polymerase γ. Which statements are right?",
   "options": [
    "Copying of his mitochondrial DNA is impaired",
    "Replication of his nuclear chromosomes stops, as Pol γ makes the leading strand",
    "No other polymerase copies DNA inside his mitochondria to replace it",
    "Pol β takes over, as it also copies mitochondrial DNA",
    "His nuclear DNA is still copied by Pol α, δ and ε"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "Pol γ copies both strands of mitochondrial DNA and is the only polymerase in mitochondria, so blocking it impairs mitochondrial DNA copying with nothing to stand in. Nuclear replication uses other enzymes: Pol α with primase starts synthesis, Pol ε makes the leading strand and Pol δ the lagging strand. Pol β works only in base excision repair, not in replication.",
   "notes": [
    "",
    "In the nucleus Pol ε makes the leading strand and Pol δ the lagging strand; Pol γ works only in mitochondria.",
    "",
    "Pol β serves base excision repair; Pol γ is the only polymerase in mitochondria.",
    ""
   ],
   "miss": [
    null,
    "pol-gamma-nuclear",
    null,
    "pol-beta-mito",
    null
   ],
   "tags": [
    "clinical-case",
    "Pol γ - mitochondrial DNA"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "1": [
     {
      "q": "In the nucleus, which polymerase makes each strand at the fork?",
      "options": [
       "Pol δ the leading strand, Pol ε the lagging strand",
       "Pol γ the leading strand, Pol α the lagging strand",
       "Pol ε the leading strand, Pol δ the lagging strand",
       "Pol β both strands, with Pol α"
      ],
      "answer": 2,
      "why": "Pol ε extends the leading strand continuously and Pol δ the Okazaki fragments of the lagging strand, both held on by PCNA; Pol α with primase lays the primers.",
      "notes": [
       "The two are swapped: Pol ε leads and Pol δ lags.",
       "Pol γ copies mitochondrial DNA, and Pol α only starts synthesis with primase.",
       "",
       "Pol β is a repair enzyme, not a replicative one."
      ],
      "tags": [
       "Nuclear replicative polymerases"
      ],
      "level": "application"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/genetics1-replication/17.webp",
     "lec": "DNA replication",
     "n": 17
    }
   ]
  },
  {
   "q": "Tumour cells from a 57-year-old man carry a mutation that abolishes the 3′→5′ exonuclease of DNA polymerase ε, while its polymerase activity is intact. What is the main consequence for replication?",
   "options": [
    "The leading strand can no longer be made continuously toward the fork",
    "RNA primers on the lagging strand are no longer removed",
    "The leading strand is still made, but wrong nucleotides stay in it",
    "Pol ε falls off the DNA, as PCNA no longer holds it",
    "Okazaki fragments are no longer sealed by ligase"
   ],
   "answer": 2,
   "why": "The 3′→5′ exonuclease is the eraser: it removes a wrong nucleotide just added before synthesis goes on, which is proofreading and gives Pol δ and Pol ε their high fidelity. Pol ε makes the leading strand. With its polymerase intact but its proofreading lost, the strand is still made, but mispaired nucleotides are left in it.",
   "notes": [
    "Synthesis itself is intact; continuous copying of the leading strand needs the polymerase, not the exonuclease.",
    "Primers are removed by RNase H and FEN1, not by the exonuclease of Pol ε.",
    "",
    "PCNA, the sliding clamp, holds the polymerase; the exonuclease plays no part in that.",
    "Ligase I seals the fragments, and Pol ε does not work on the lagging strand."
   ],
   "miss": [
    "exonuclease-for-continuity",
    "exonuclease-removes-primers",
    null,
    "exonuclease-clamp",
    "exonuclease-ligation"
   ],
   "tags": [
    "clinical-case",
    "Proofreading - 3′→5′ exonuclease"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "1": [
     {
      "q": "In eukaryotes, which enzymes remove the RNA primers of Okazaki fragments?",
      "options": [
       "RNase H and FEN1",
       "Pol ε and its 3′→5′ exonuclease",
       "DNA ligase I",
       "DNase and Pol I"
      ],
      "answer": 0,
      "why": "In eukaryotes RNase H removes the RNA primer and FEN1 clears the remaining nucleotides; Pol δ then fills the gap and ligase I seals the nick. Pol I does this job in E. coli.",
      "notes": [
       "",
       "The 3′→5′ exonuclease proofreads newly added nucleotides; it does not remove primers.",
       "Ligase seals the nick after the primer has been removed and the gap filled.",
       "RNA primers are removed by RNase H, not DNase; Pol I removes primers in bacteria, not in eukaryotes."
      ],
      "tags": [
       "Primer removal - eukaryotes"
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
   "html": "<strong>Semi-conservative, and how it was proved</strong>: each daughter keeps <strong>one parental and one new strand</strong>. <strong>Meselson and Stahl</strong>: after <strong>one cycle all the DNA was a single hybrid band</strong> — which kills the <strong>conservative</strong> model at once, and the <strong>dispersive</strong> one at the second cycle."
  },
  {
   "t": "note",
   "html": "<strong>Initiation, with no polymerase in it</strong>: the <strong>ORC</strong> recognises the <strong>origin</strong>, licensing factors load the <strong>MCM helicase</strong>, the bubble opens and <strong>each origin gives two forks</strong>. Eukaryotes have <strong>many origins, about 40 kb apart</strong>, typically <strong>AT-rich because they open more easily</strong> — and licensing ensures <strong>one replication per cell cycle</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Who does what at the fork</strong>: <strong>helicase</strong> unwinds (ATP) · <strong>primase</strong> lays the RNA-DNA primer — helicase + primase = <strong>primosome</strong> · <strong>RPA</strong> coats and stabilises the single strands · <strong>topoisomerase I</strong> cuts <strong>one</strong> strand, <strong>no ATP</strong> · <strong>topoisomerase II</strong> cuts <strong>both</strong>, <strong>needs ATP</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The polymerases to keep straight</strong>: <strong>Pol α</strong> primes, <strong>no proofreading</strong> · <strong>Pol ε</strong> the <strong>leading</strong> strand · <strong>Pol δ</strong> the <strong>lagging</strong> strand and the gap filling · <strong>Pol β</strong> base excision repair only · <strong>Pol γ</strong> mitochondria, both strands. <strong>All but α and β proofread with a 3′→5′ exonuclease</strong>."
  },
  {
   "t": "note",
   "html": "<strong>PCNA is the sliding clamp</strong>: a protein ring loaded by <strong>replication factor C</strong> that encircles the DNA and <strong>holds Pol δ or ε on it</strong>, raising <strong>processivity</strong> so thousands of nucleotides go in without the enzyme falling off."
  },
  {
   "t": "note",
   "html": "<strong>Okazaki maturation, in order</strong>: <strong>Pol δ extends</strong> the fragment → <strong>RNase H removes the RNA primer and FEN1 clears the rest</strong> → <strong>Pol δ fills the gap</strong> → <strong>DNA ligase I seals the nick</strong>. <strong>The primer is not removed by DNase</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The end-replication problem</strong>: the lagging strand <strong>cannot copy the chromosome end</strong> — removing the last primer leaves a gap, so <strong>telomeres shorten every division</strong>. <strong>Telomerase</strong> answers it: a <strong>reverse transcriptase</strong>, an <strong>RNA-dependent DNA polymerase</strong>, adding TTAGGG repeats to the 3′ end."
  },
  {
   "t": "note",
   "html": "<strong>Prokaryote against eukaryote, term for term</strong>: <strong>Pol III against Pol δ/ε</strong> · <strong>Pol I against RNase H + FEN1 + Pol δ</strong> for primer removal · <strong>DnaB against CMG</strong> · <strong>SSB against RPA</strong> · <strong>DnaG against primase-Pol α</strong> · <strong>β-clamp against PCNA</strong>. <strong>Topoisomerase II decatenates in both</strong>."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "What does semi-conservative mean?",
   "back": "Each new DNA molecule has one parental and one new strand (Meselson-Stahl)."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Requirements for replication?",
   "back": "DNA template, DNA polymerases, replication proteins, dNTPs, ATP, Mg²⁺."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Origins in prokaryotes vs eukaryotes?",
   "back": "Prokaryotes: one origin per chromosome. Eukaryotes: many, ~40 kb apart, recognised by ORC, licensed once per cycle, bidirectional forks."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Roles of helicase, RPA and topoisomerases?",
   "back": "Helicase unwinds (ATP). RPA stabilises ssDNA. Topo I cuts one strand (no ATP); topo II cuts both (ATP) to relieve supercoiling."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Eukaryotic polymerases?",
   "back": "α: priming, no proofreading. δ: lagging. ε: leading. β: repair. γ: mitochondrial."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Leading vs lagging strand?",
   "back": "Leading: continuous toward the fork, one primer, Pol ε. Lagging: Okazaki fragments away from the fork, many primers, Pol δ, ligase I."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Lagging-strand maturation?",
   "back": "RNase H + FEN1 remove primers; Pol δ fills gaps; DNA ligase I seals."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "End-replication problem?",
   "back": "Removing the last primer leaves a gap so telomeres shorten; telomerase adds TTAGGG repeats."
  },
  {
   "id": "x8",
   "type": "text",
   "front": "E. coli vs eukaryotic replication machinery?",
   "back": "Pol III vs Pol δ/ε; Pol I vs RNase H/FEN1; DnaB vs CMG; SSB vs RPA; DnaG vs primase-Pol α; β-clamp vs PCNA."
  },
  {
   "id": "img-topo",
   "type": "image",
   "target": "topo",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Topoisomerase. Type I cuts one strand (no ATP); type II cuts both (ATP; gyrase in bacteria) to relieve supercoiling."
  },
  {
   "id": "img-heli",
   "type": "image",
   "target": "heli",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Helicase. ATP-dependent unwinding that breaks base-pair hydrogen bonds and opens the fork (MCM, part of the CMG complex)."
  },
  {
   "id": "img-rpa",
   "type": "image",
   "target": "rpa",
   "front": "What is at the arrow, and why does it matter?",
   "back": "RPA (SSB). Single-strand binding protein that stabilises unwound DNA, prevents reannealing and protects from nucleases."
  },
  {
   "id": "img-lead",
   "type": "image",
   "target": "lead",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Leading strand. Synthesised continuously toward the fork by Pol ε, needing only one primer."
  },
  {
   "id": "img-prim",
   "type": "image",
   "target": "prim",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Primase-Pol α. Lays down short RNA-DNA primers (10-20 nt); Pol α has no proofreading."
  },
  {
   "id": "img-lag",
   "type": "image",
   "target": "lag",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Lagging strand. Made discontinuously away from the fork as Okazaki fragments by Pol δ."
  },
  {
   "id": "img-pcna",
   "type": "image",
   "target": "pcna",
   "front": "What is at the arrow, and why does it matter?",
   "back": "PCNA. Sliding clamp loaded by replication factor C; boosts processivity."
  },
  {
   "id": "img-rnase",
   "type": "image",
   "target": "rnase",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Primer removal. RNase H and FEN1 remove RNA primers; Pol δ fills the gaps."
  },
  {
   "id": "img-lig",
   "type": "image",
   "target": "lig",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Ligation. DNA ligase I joins Okazaki fragments into a continuous strand."
  }
 ],
 "deeper": [
  {
   "title": "Why one strand is made in pieces",
   "html": "<p>Polymerases only add nucleotides to a 3′-OH, so they can only build 5′→3′. At a fork, one template lets the new strand grow continuously in the direction the fork moves; the other points the opposite way, so the new strand must be started again and again as the fork opens, giving Okazaki fragments that are later joined.</p><p class='src'>Source: the lecture's leading vs lagging strand slides.</p>"
  },
  {
   "title": "Why telomeres shorten and why it matters",
   "html": "<p>At the very end of a chromosome there is no DNA beyond the last primer to fill the gap once that primer is removed, so each division trims a little telomere. Telomerase re-extends the ends in stem and germ cells; in most body cells telomeres shorten over time, a limit on cell divisions linked to ageing, while cancer cells often reactivate telomerase.</p><p class='src'>Source: the lecture's telomere replication slide.</p>"
  }
 ],
 "resources": [
  {
   "title": "DNA replication (NHGRI glossary)",
   "url": "https://www.genome.gov/genetics-glossary/DNA-Replication",
   "kind": "Website",
   "why": "Short illustrated definition.",
   "note": ""
  },
  {
   "title": "DNA replication (Khan Academy)",
   "url": "https://www.khanacademy.org/science/ap-biology/gene-expression-and-regulation/replication/a/molecular-mechanism-of-dna-replication",
   "kind": "Article",
   "why": "Step-by-step mechanism of replication.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "DNA replication (NHGRI glossary)",
   "url": "https://www.genome.gov/genetics-glossary/DNA-Replication"
  },
  {
   "name": "DNA replication (Khan Academy)",
   "url": "https://www.khanacademy.org/science/ap-biology/gene-expression-and-regulation/replication/a/molecular-mechanism-of-dna-replication"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 0.17,
  "target": 35,
  "styleNote": "Molecular biology exam, January 2023, 4 items on this lecture: a bare topic word or short stem ('Replication origin', 'Telomerase is an enzyme that'), four or five options, choose all, one to three right. Wrong lines make origins unique in eukaryotes or GC-rich, confuse telomerase with the telomere it builds, put RNA primers or a made-up salt among PCR reagents, or add DNase and reverse transcriptase to the replication enzymes."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["genetics1-transcription"] = {
 "id": "genetics1-transcription",
 "subject": "genetics1",
 "group": "Molecular genetics",
 "title": "DNA transcription",
 "sourceFile": "Chapter 4 DNA Transcription.pdf (Molecular Genetics, Pr. Amal Oudghiri)",
 "sourceUrl": "https://drive.google.com/file/d/1Q3G_zPr4N8zPnmSYGXbDGI3Dh9841-ST/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "From gene to RNA: where transcription happens",
   "html": "<p><strong>Gene expression</strong> reads the genetic information in DNA to produce functional RNA and proteins. In eukaryotes <strong>transcription</strong> (DNA to RNA, by RNA polymerase) and RNA processing occur in the <strong>nucleus</strong>; <strong>translation</strong> occurs in the cytoplasm. The product is a <strong>primary transcript</strong> that is processed into functional RNA. Transcription needs a DNA template, RNA polymerase, transcription factors, NTPs and Mg²⁺; it is unidirectional and gives coding or non-coding RNA. The central-dogma slide calls the template the \"sense strand\"; the template is the antisense strand, as the template-orientation slides state.</p>"
  },
  {
   "id": "s1",
   "title": "DNA stability, denaturation and Tm",
   "html": "<p>Double-stranded DNA is stabilised by <strong>hydrogen bonds</strong> (A-T: 2; G-C: 3), <strong>base stacking</strong> (hydrophobic interactions) and <strong>electrostatic interactions</strong> with the phosphate backbone and ions. <strong>Denaturation</strong> separates the strands by breaking hydrogen bonds (heat, high pH, chemical denaturants); <strong>renaturation (annealing)</strong> re-forms them, depending on length, GC content and temperature; it matters for replication, transcription and hybridisation.</p>\n<p>Single-stranded DNA absorbs more UV at 260 nm (<strong>hyperchromic effect</strong>), so absorbance rises as strands separate. <strong>Tm</strong> = the temperature at which 50% of base pairs have separated; it <strong>rises with GC content, DNA length and cation concentration</strong> (cations shield the phosphate repulsion). Uses: PCR, hybridisation, DNA stability studies.</p>"
  },
  {
   "id": "s2",
   "title": "Template strand, direction and RNA structure",
   "html": "<table><tr><th>Strand</th><th>Names</th><th>Role</th></tr>\n<tr><td>Sense</td><td>Non-template, coding, 5′→3′</td><td>Same sequence as the mRNA (T for U); not copied</td></tr>\n<tr><td>Antisense</td><td>Template, non-coding, 3′→5′</td><td>Read by RNA polymerase; mRNA is complementary to it</td></tr></table>\n<p>Example: sense 5′-CCCTCCACTACGTTGAT-3′, template 3′-GGGAGGTGATGCAACTA-5′, mRNA 5′-CCCUCCACUACGUUGAU-3′. <strong>RNA polymerase reads the template 3′→5′ and builds RNA 5′→3′</strong>, adding nucleotides to the 3′-OH of the growing chain; only one strand is the template. Genes can lie on either strand: adjacent apoA-I and apoC-III are transcribed from different strands, always 5′→3′.</p>\n<p><strong>RNA</strong> is single-stranded, with ribose, bases A, C, G, <strong>U replacing T</strong> (U pairs with A), shorter and less stable than DNA, and flexible enough to fold.</p>\n<table><tr><th>Secondary structure</th><th>Description</th><th>Function</th></tr>\n<tr><td>Hairpin (stem-loop)</td><td>Complementary sequences form a stem topped by a loop (tRNA, rRNA, regulatory mRNAs)</td><td>Pauses RNA polymerase for termination; helps splice-site recognition; regulates translation initiation in the 5′ UTR; protects RNA from degradation; influences miRNA binding in 3′ UTRs</td></tr>\n<tr><td>Internal loops and bulges</td><td>Unpaired nucleotides in a stem</td><td>Give snRNPs access to splice sites; binding sites for regulatory proteins; ribonucleoprotein assembly</td></tr>\n<tr><td>Multi-branched junctions</td><td>Connect several stems (rRNAs, ribozymes)</td><td>Essential for rRNA folding and ribozyme catalysis; stabilise tertiary structure</td></tr></table>"
  },
  {
   "id": "s3",
   "title": "RNA polymerases and RNA types",
   "html": "<table><tr><th>Polymerase</th><th>Location</th><th>Products</th><th>Features</th></tr>\n<tr><td>Pol I</td><td>Nucleolus</td><td>47S pre-rRNA, cleaved to 18S, 5.8S, 28S rRNA (not 5S)</td><td>Tandem genes on acrocentric chromosomes 13, 14, 15, 21, 22 (nucleolar organiser regions); needs UBF and SL1</td></tr>\n<tr><td>Pol II</td><td>Nucleoplasm</td><td>mRNAs, regulatory RNAs (lncRNA, snRNA)</td><td>Main polymerase for protein-coding genes; couples transcription to capping, splicing, polyadenylation; has the CTD</td></tr>\n<tr><td>Pol III</td><td>Nucleoplasm</td><td>tRNAs, 5S rRNA, U6 snRNA, 7SL, 7SK</td><td>tRNA genes have internal promoters (A and B boxes); 5S needs TFIIIA, TFIIIC, TFIIIB (TBP and BRF1); repressed by Maf1 under stress</td></tr></table>\n<p><strong>CTD</strong>: the C-terminal end of RPB1, the largest Pol II subunit; <strong>52 repeats</strong> of heptapeptide <strong>Tyr-Ser-Pro-Thr-Ser-Pro-Ser</strong> in humans; absent from Pol I and Pol III. Phosphorylation of its serines drives initiation, elongation and termination; it is a platform for capping, splicing and polyadenylation factors.</p>\n<table><tr><th>RNA</th><th>Polymerase</th><th>Features</th></tr>\n<tr><td>mRNA</td><td>Pol II</td><td>5′ cap, coding sequence between UTRs, 3′ poly(A) tail; alternative splicing gives isoforms; half-life set by UTRs and RNA-binding proteins</td></tr>\n<tr><td>tRNA</td><td>Pol III</td><td>Cloverleaf, anticodon loop; modified nucleotides (pseudouridine, inosine); brings amino acids</td></tr>\n<tr><td>rRNA</td><td>Pol I (18S, 5.8S, 28S), Pol III (5S)</td><td>Structural and catalytic core of ribosomes (ribozyme); forms peptide bonds; with proteins gives two subunits</td></tr>\n<tr><td>snRNA, miRNA</td><td>Pol II (snRNA, some miRNAs), Pol III (some small RNAs)</td><td>snRNA in snRNPs: splicing and intron removal; miRNA: post-transcriptional silencing or degradation of mRNAs</td></tr></table>\n<p>Other regulatory RNAs: lncRNAs, snoRNAs, siRNAs.</p>"
  },
  {
   "id": "s4",
   "title": "Promoters, transcription factors and the three phases",
   "html": "<table><tr><th>Promoter element</th><th>Position and factor</th></tr>\n<tr><td>TATA box</td><td>~25-30 bp upstream of +1; bound by TBP, a subunit of TFIID</td></tr>\n<tr><td>CAAT box</td><td>Bound by CTF; common in strongly expressed genes</td></tr>\n<tr><td>Initiator (Inr)</td><td>Spans the +1 start site</td></tr>\n<tr><td>DPE</td><td>+28 to +32 downstream; in TATA-less promoters</td></tr>\n<tr><td>GC box</td><td>Proximal promoter; bound by Sp1; raises efficiency</td></tr></table>\n<p>Pol II cannot recognise promoters alone and needs <strong>general transcription factors</strong>:</p>\n<table><tr><th>Factor</th><th>Role</th></tr>\n<tr><td>TFIID</td><td>First to bind; TBP + 13 TAFs; defines the start site; bends the DNA</td></tr>\n<tr><td>TFIIA</td><td>Stabilises the TBP-DNA interaction</td></tr>\n<tr><td>TFIIB</td><td>Bridges TFIID and Pol II; positions Pol II at +1</td></tr>\n<tr><td>TFIIF</td><td>Escorts Pol II to the promoter; stabilises binding (preformed TFIIF-Pol II complex)</td></tr>\n<tr><td>TFIIE</td><td>Creates the binding site for, and recruits, TFIIH</td></tr>\n<tr><td>TFIIH</td><td>Helicase unwinds DNA with ATP (open complex); kinase phosphorylates the CTD</td></tr></table>\n<p><strong>Initiation, in order</strong>: TBP binds the TATA box; TFIIB; TFIIF with Pol II; TFIIE then TFIIH, completing the pre-initiation complex; TFIIH helicase opens the DNA; Pol II starts on the template; CTD phosphorylation triggers <strong>promoter clearance</strong> and partial dissociation of the complex.</p>\n<p><strong>Elongation</strong>: the pre-initiation complex is disassembled; Pol II moves 3′→5′ along the antisense template, making RNA 5′→3′ through phosphodiester bonds, with a bubble of about 12-17 bp; nucleosomes loosen transiently (chromatin remodelling).</p>\n<p><strong>Termination</strong>: not sequence-defined, unlike bacteria. CPSF and CstF bind the <strong>AAUAAA</strong> signal and cut the RNA downstream; poly(A) polymerase adds the tail; <strong>XRN2</strong>, the torpedo exonuclease, degrades the RNA still attached to Pol II and on reaching it makes the polymerase dissociate.</p>\n<table><tr><th>Regulators</th><th>Activators</th><th>Repressors</th></tr>\n<tr><td>Bind</td><td>Enhancers</td><td>Silencers</td></tr>\n<tr><td>Recruit</td><td>Coactivators, HATs (open chromatin)</td><td>Corepressors, HDACs (condense chromatin)</td></tr>\n<tr><td>Effect</td><td>More Pol II recruitment</td><td>Less or blocked Pol II recruitment</td></tr></table>\n<p>Enhancers and silencers act from far away through DNA looping. <strong>DNA-binding motifs</strong> (the basis for classifying transcription factors): helix-loop-helix (dimerisation domain of two α helices; MyoD), zinc finger (Zn²⁺; steroid hormone receptors), leucine zipper (leucine every 7 amino acids; Fos/Jun, AP-1).</p>\n<p>Constitutive (housekeeping) genes are expressed continuously because their products (e.g. actin, GAPDH) are vital for basic cell functions; regulated genes are induced or repressed as conditions change. In the lac operon (standard teaching beyond the slides), allolactose formed from lactose binds the repressor.</p>"
  }
 ],
 "exam": [
  "Transcription: DNA → primary RNA transcript in the nucleus.",
  "Tm = 50% of pairs separated; rises with GC, length, cations; hyperchromic effect at 260 nm.",
  "Template (antisense) read 3′→5′; RNA made 5′→3′; RNA = sense strand with U.",
  "Pol I: 28S, 18S, 5.8S rRNA (nucleolus). Pol II: mRNA (CTD). Pol III: tRNA, 5S rRNA.",
  "CTD: YSPTSPS repeats (52 in humans); phosphorylation drives the transcription cycle.",
  "TATA box ~ −25/−30 (TBP); Inr at +1; DPE downstream; GC box (Sp1); CAAT box.",
  "TFIID first (TBP), TFIIB positions Pol II, TFIIH helicase + CTD kinase.",
  "Activators: enhancers, HATs. Repressors: silencers, HDACs.",
  "Motifs: helix-loop-helix, zinc finger, leucine zipper.",
  "Termination: AAUAAA, CPSF + CstF cleavage, poly(A) polymerase, XRN2 torpedo."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Assembling the pre-initiation complex",
   "caption": "General transcription factors at a Pol II promoter. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"240\" y1=\"70\" x2=\"280\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"480\" y1=\"70\" x2=\"520\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"620\" y1=\"100\" x2=\"620\" y2=\"170\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"720\" y1=\"200\" x2=\"280\" y2=\"200\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"480\" y1=\"200\" x2=\"40\" y2=\"200\"/>",
   "parts": {
    "tata": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"40\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "TATA box: −25 to −30",
      "(core promoter)"
     ],
     "lx": 140,
     "ly": 68
    },
    "tfiid": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"280\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "TFIID (TBP + TAFs)",
      "binds and bends DNA"
     ],
     "lx": 380,
     "ly": 68
    },
    "tfiib": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"520\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "TFIIB: positions",
      "Pol II at +1"
     ],
     "lx": 620,
     "ly": 68
    },
    "pol": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"520\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "TFIIF escorts",
      "RNA Pol II"
     ],
     "lx": 620,
     "ly": 198
    },
    "tfiih": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"280\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "TFIIE recruits TFIIH:",
      "helicase + CTD kinase"
     ],
     "lx": 380,
     "ly": 198
    },
    "elong": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"40\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "CTD phosphorylated →",
      "promoter clearance"
     ],
     "lx": 140,
     "ly": 198
    }
   },
   "arrows": {
    "tata": [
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
    "tfiid": [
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
    "tfiib": [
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
    "pol": [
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
    ],
    "tfiih": [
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
    "elong": [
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
    ]
   }
  },
  "mindmap": {
   "root": "Transcription",
   "branches": [
    [
     "DNA physics",
     [
      "Denaturation / renaturation",
      "Hyperchromic 260 nm",
      "Tm: GC, length, cations"
     ]
    ],
    [
     "Strands",
     [
      "Template read 3′→5′",
      "RNA made 5′→3′",
      "mRNA = sense strand (U)"
     ]
    ],
    [
     "Polymerases",
     [
      "Pol I: 28S, 18S, 5.8S",
      "Pol II: mRNA (CTD)",
      "Pol III: tRNA, 5S"
     ]
    ],
    [
     "Promoter & factors",
     [
      "TATA, Inr, DPE, CAAT, GC",
      "TFIID, B, F, E, H",
      "Activators vs repressors"
     ]
    ],
    [
     "Phases",
     [
      "Initiation: PIC",
      "Elongation: bubble",
      "Termination: AAUAAA, XRN2"
     ]
    ]
   ]
  }
 },
 "mcqs": [
  {
   "q": "The melting temperature, Tm, of a DNA molecule rises with:",
   "options": [
    "Its GC content",
    "Its AT content",
    "A lower cation concentration",
    "The cation concentration",
    "Its length"
   ],
   "answers": [
    0,
    3,
    4
   ],
   "multi": true,
   "why": "Tm rises with GC content, since G-C pairs have three hydrogen bonds, with DNA length, and with cations, which neutralise the repulsion between phosphate backbones.",
   "notes": [
    "",
    "A-T pairs hold only two hydrogen bonds, so more A+T lowers Tm.",
    "Cations shield the negative phosphates and stabilise the duplex: Tm rises with them.",
    "",
    ""
   ],
   "tags": [
    "melting temperature - factors"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    "tm-at",
    "tm-cations",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/10.webp",
     "lec": "Transcription",
     "n": 10
    }
   ],
   "followUps": {}
  },
  {
   "q": "The melting temperature of DNA is the temperature at which:",
   "options": [
    "Half of the base pairs have separated",
    "All base pairs have just separated",
    "Separated strands begin to anneal again",
    "The first base pairs begin to separate"
   ],
   "answer": 0,
   "why": "Tm is the temperature at which 50% of the base pairs are separated, the midpoint of the rise in absorbance at 260 nm.",
   "notes": [
    "",
    "Tm marks the midpoint of the transition, not its end.",
    "Annealing happens on cooling; Tm is defined by strand separation.",
    "Tm marks the midpoint of the transition, not its start."
   ],
   "tags": [
    "melting temperature - definition"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "tm-definition",
    "tm-annealing",
    "tm-definition"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/10.webp",
     "lec": "Transcription",
     "n": 10
    }
   ],
   "followUps": {}
  },
  {
   "q": "As a DNA solution is heated through its Tm, its absorbance at 260 nm:",
   "options": [
    "Falls, as the strands separate",
    "Shifts to a peak at 280 nm",
    "Stays the same, as no bonds in the bases change",
    "Rises, as the strands separate"
   ],
   "answer": 3,
   "why": "Single-stranded DNA absorbs more UV at 260 nm than double-stranded DNA, the hyperchromic effect, so absorbance climbs as the strands separate on heating.",
   "notes": [
    "Single-stranded DNA absorbs more UV, not less.",
    "DNA absorbs maximally at 260 nm; 280 nm is the protein peak.",
    "Unstacked bases in single strands absorb more UV at 260 nm.",
    ""
   ],
   "tags": [
    "hyperchromic effect"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "hyperchromic-falls",
    "hyperchromic-280",
    "hyperchromic-same",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/09.webp",
     "lec": "Transcription",
     "n": 9
    },
    {
     "src": "files/slides/genetics1-transcription/10.webp",
     "lec": "Transcription",
     "n": 10
    }
   ],
   "followUps": {}
  },
  {
   "q": "A template strand reads 3′-TACGGATC-5′. What is the RNA transcribed from it?",
   "options": [
    "5′-UACGGAUC-3′",
    "3′-AUGCCUAG-5′",
    "5′-AUGCCUAG-3′",
    "5′-ATGCCTAG-3′"
   ],
   "answer": 2,
   "why": "RNA is complementary and antiparallel to the template strand, with U where DNA would have T. Under 3′-TACGGATC-5′ it reads 5′-AUGCCUAG-3′, the coding strand's sequence with U for T.",
   "notes": [
    "That copies the template itself with U for T; the RNA is complementary to the template.",
    "The bases are right but the polarity is wrong: RNA runs antiparallel to its template.",
    "",
    "That is the coding strand of DNA; RNA has U, not T."
   ],
   "tags": [
    "template strand - mRNA sequence"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "transcript-copy",
    "transcript-polarity",
    null,
    "transcript-thymine"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/11.webp",
     "lec": "Transcription",
     "n": 11
    },
    {
     "src": "files/slides/genetics1-transcription/13.webp",
     "lec": "Transcription",
     "n": 13
    }
   ],
   "followUps": {}
  },
  {
   "q": "The sense strand of a gene, also called the coding strand:",
   "options": [
    "Is the strand read by RNA polymerase",
    "Has the same sequence as the mRNA, with T for U",
    "Is also called the antisense strand",
    "Does not serve as a template",
    "Is complementary to the mRNA"
   ],
   "answers": [
    1,
    3
   ],
   "multi": true,
   "why": "The sense, coding or non-template strand has the mRNA's sequence, with T in place of U, and is not copied. The antisense, template or non-coding strand is read 3′→5′, and the mRNA is complementary to it.",
   "notes": [
    "RNA polymerase reads the antisense, template strand.",
    "",
    "The template strand is the antisense, non-coding strand.",
    "",
    "The mRNA is complementary to the template strand, and identical to the sense strand except for U."
   ],
   "tags": [
    "sense vs antisense strand"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "sense-template",
    null,
    "sense-antisense",
    null,
    "sense-complementary"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/11.webp",
     "lec": "Transcription",
     "n": 11
    }
   ],
   "followUps": {}
  },
  {
   "q": "During transcription:",
   "options": [
    "The RNA chain grows in the 5′→3′ direction",
    "The template strand is read 3′→5′",
    "The template strand is read 5′→3′",
    "Each ribonucleotide is added to the 3′-OH of the chain",
    "Both strands of a gene serve as templates"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "RNA polymerase reads the template 3′→5′ and adds each ribonucleotide to the 3′-OH of the growing chain, so RNA is made 5′→3′. Only one strand of a gene is the template.",
   "notes": [
    "",
    "",
    "RNA polymerase reads the template 3′→5′, so the RNA can grow 5′→3′.",
    "",
    "Only one strand of a given gene is used as template."
   ],
   "tags": [
    "direction of transcription"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    null,
    "transcription-read-direction",
    null,
    "transcription-both-strands"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/13.webp",
     "lec": "Transcription",
     "n": 13
    }
   ],
   "followUps": {}
  },
  {
   "q": "The neighbouring apoA-I and apoC-III genes are transcribed from different DNA strands. This shows that:",
   "options": [
    "Genes can lie on either DNA strand",
    "Both strands of each gene are copied",
    "RNA can also be synthesised 3′→5′",
    "One of the two genes must be inactive"
   ],
   "answer": 0,
   "why": "Transcription always runs 5′→3′ on a single template strand, but which strand is the template differs from gene to gene, so adjacent genes such as apoA-I and apoC-III can be transcribed from opposite strands.",
   "notes": [
    "",
    "Each gene still uses a single template strand.",
    "Transcription always runs 5′→3′; genes on opposite strands simply point in opposite directions.",
    "Both genes are expressed; their orientation does not silence them."
   ],
   "tags": [
    "gene orientation"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    "orientation-both",
    "orientation-direction",
    "orientation-inactive"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/14.webp",
     "lec": "Transcription",
     "n": 14
    }
   ]
  },
  {
   "q": "Compared with DNA, RNA:",
   "options": [
    "Is single-stranded",
    "Contains ribose instead of deoxyribose",
    "Is longer and more stable",
    "Contains thymine in place of uracil",
    "Can fold into varied structures"
   ],
   "answers": [
    0,
    1,
    4
   ],
   "multi": true,
   "why": "RNA is single-stranded, with ribose and the bases A, G, C and U, uracil replacing thymine and pairing with A. It is shorter and less stable than DNA, and flexible enough to fold into various structures.",
   "notes": [
    "",
    "",
    "RNA is shorter and less stable than DNA.",
    "Uracil replaces thymine in RNA.",
    ""
   ],
   "tags": [
    "RNA - nature"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    null,
    "rna-stable",
    "rna-thymine",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/17.webp",
     "lec": "Transcription",
     "n": 17
    }
   ]
  },
  {
   "q": "Which RNA secondary structure can pause RNA polymerase for termination and, in a 5′ UTR, regulate translation initiation?",
   "options": [
    "An internal loop",
    "A hairpin",
    "A bulge",
    "A multi-branched junction"
   ],
   "answer": 1,
   "why": "A hairpin, or stem-loop, forms when complementary sequences pair into a stem topped by a loop. It can pause the polymerase for termination, help splice-site recognition, regulate translation initiation in the 5′ UTR and protect RNA from degradation.",
   "notes": [
    "Internal loops give flexible regions that let snRNPs reach splice sites and regulatory proteins bind.",
    "",
    "Bulges, like internal loops, give flexible regions for snRNP access and protein binding.",
    "Junctions connect several stems, essential for rRNA folding and ribozyme activity."
   ],
   "tags": [
    "RNA secondary structures"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "rna-structure",
    null,
    "rna-structure",
    "rna-structure"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/20.webp",
     "lec": "Transcription",
     "n": 20
    }
   ]
  },
  {
   "q": "RNA polymerase I:",
   "options": [
    "Transcribes the 5S rRNA gene",
    "Works in the nucleolus",
    "Makes a 47S pre-rRNA in humans",
    "Transcribes genes on the acrocentric chromosomes",
    "Needs TFIIIA, TFIIIC and TFIIIB to start"
   ],
   "answers": [
    1,
    2,
    3
   ],
   "multi": true,
   "why": "Pol I, in the nucleolus, transcribes tandem rRNA genes in the nucleolar organiser regions of acrocentric chromosomes 13, 14, 15, 21 and 22 into a 47S pre-rRNA, cleaved into 18S, 5.8S and 28S rRNA. It needs UBF and SL1.",
   "notes": [
    "5S rRNA is made by Pol III.",
    "",
    "",
    "",
    "TFIIIA, TFIIIB and TFIIIC are the Pol III factors for 5S rRNA genes; Pol I needs UBF and SL1."
   ],
   "tags": [
    "RNA polymerase I"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "pol1-5s",
    null,
    null,
    null,
    "pol1-pol3-factors"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/23.webp",
     "lec": "Transcription",
     "n": 23
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which polymerase transcribes tRNAs, 5S rRNA and U6 snRNA?",
   "options": [
    "Mitochondrial RNA polymerase",
    "RNA Pol II",
    "RNA Pol I",
    "RNA Pol III"
   ],
   "answer": 3,
   "why": "Pol III, in the nucleoplasm, makes tRNAs, 5S rRNA and small non-coding RNAs such as U6 snRNA, 7SL and 7SK RNA, the products of the translation machinery.",
   "notes": [
    "The mitochondrial polymerase transcribes only the small mitochondrial genome.",
    "Pol II makes mRNAs and some regulatory RNAs.",
    "Pol I makes the 47S pre-rRNA for 18S, 5.8S and 28S rRNA.",
    ""
   ],
   "tags": [
    "RNA polymerase III"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "pol-products",
    "pol-products",
    "pol-products",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/26.webp",
     "lec": "Transcription",
     "n": 26
    }
   ],
   "followUps": {}
  },
  {
   "q": "The promoters of tRNA genes:",
   "options": [
    "Are bound by UBF and SL1",
    "Lie 25-30 bp upstream, as a TATA box",
    "Lie inside the gene, as A and B boxes",
    "Lie downstream, as a DPE at +28 to +32"
   ],
   "answer": 2,
   "why": "tRNA genes, transcribed by Pol III, have internal promoters, the A and B boxes inside the transcribed region. 5S rRNA genes need TFIIIA, TFIIIC and TFIIIB, which contains TBP and BRF1.",
   "notes": [
    "UBF and SL1 are the Pol I factors for rRNA genes.",
    "The TATA box is a Pol II core promoter element.",
    "",
    "The DPE is found in TATA-less Pol II promoters."
   ],
   "tags": [
    "Pol III promoters"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "trna-promoter-pol1",
    "trna-promoter-tata",
    null,
    "trna-promoter-dpe"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/26.webp",
     "lec": "Transcription",
     "n": 26
    },
    {
     "src": "files/slides/genetics1-transcription/34.webp",
     "lec": "Transcription",
     "n": 34
    }
   ],
   "followUps": {}
  },
  {
   "q": "The C-terminal domain, CTD, of RNA polymerase II:",
   "options": [
    "Is made of YSPTSPS heptapeptide repeats",
    "Is also present in Pol I and Pol III",
    "Recruits capping, splicing and polyadenylation factors",
    "Is phosphorylated on serines as transcription moves on",
    "Recognises the TATA box of the promoter"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "The CTD, at the end of RPB1, the largest Pol II subunit, has 52 repeats of Tyr-Ser-Pro-Thr-Ser-Pro-Ser in humans. Serine phosphorylation drives initiation to elongation to termination, and the CTD acts as a platform for capping, splicing and polyadenylation factors.",
   "notes": [
    "",
    "Pol I and Pol III have no such repeats; the CTD is unique to Pol II.",
    "",
    "",
    "TBP, a subunit of TFIID, recognises the TATA box."
   ],
   "tags": [
    "Pol II CTD"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    "ctd-all-pols",
    null,
    null,
    "ctd-tata"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/24.webp",
     "lec": "Transcription",
     "n": 24
    }
   ],
   "followUps": {}
  },
  {
   "q": "A mature messenger RNA:",
   "options": [
    "Folds into a cloverleaf with an anticodon loop",
    "Ends in a 3′ poly-A tail",
    "Carries a 5′ cap",
    "Is synthesised by RNA Pol III",
    "Has a coding sequence between its UTRs"
   ],
   "answers": [
    1,
    2,
    4
   ],
   "multi": true,
   "why": "mRNA, made by Pol II, has a 5′ cap, a coding sequence flanked by UTRs and a 3′ poly-A tail. It carries the information from DNA to the ribosome; alternative splicing lets one gene give several protein isoforms.",
   "notes": [
    "The cloverleaf with an anticodon loop is tRNA.",
    "",
    "",
    "mRNA is made by Pol II; Pol III makes tRNA and 5S rRNA.",
    ""
   ],
   "tags": [
    "mRNA - structure"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "mrna-cloverleaf",
    null,
    null,
    "mrna-pol3",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/32.webp",
     "lec": "Transcription",
     "n": 32
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which RNA has a cloverleaf structure, an anticodon loop and modified nucleotides such as pseudouridine?",
   "options": [
    "tRNA",
    "miRNA",
    "rRNA",
    "snRNA"
   ],
   "answer": 0,
   "why": "tRNA, made by Pol III, folds into a cloverleaf with an anticodon loop that matches mRNA codons, and carries modified nucleotides such as pseudouridine and inosine; it brings amino acids to the ribosome.",
   "notes": [
    "",
    "miRNA silences or degrades target mRNAs.",
    "rRNA forms the structural and catalytic core of the ribosome.",
    "snRNA works within snRNPs in pre-mRNA splicing."
   ],
   "tags": [
    "tRNA - structure"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "rna-type",
    "rna-type",
    "rna-type"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/32.webp",
     "lec": "Transcription",
     "n": 32
    }
   ],
   "followUps": {}
  },
  {
   "q": "Small nuclear RNAs, within snRNPs, are needed for:",
   "options": [
    "Forming peptide bonds in the ribosome",
    "Silencing target mRNAs after transcription",
    "Bringing amino acids to the ribosome",
    "Removing introns from pre-mRNA"
   ],
   "answer": 3,
   "why": "snRNAs, part of snRNP complexes, are essential for pre-mRNA splicing and intron removal. miRNAs silence or degrade target mRNAs; rRNA forms peptide bonds; tRNA carries amino acids.",
   "notes": [
    "Peptide bonds are formed by rRNA, a ribozyme.",
    "Post-transcriptional silencing is the job of miRNAs.",
    "Amino acids are carried by tRNAs.",
    ""
   ],
   "tags": [
    "snRNA - function"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "snrna-rrna",
    "snrna-mirna",
    "snrna-trna",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/32.webp",
     "lec": "Transcription",
     "n": 32
    }
   ],
   "followUps": {}
  },
  {
   "q": "Ribosomal RNA:",
   "options": [
    "Carries codons that are translated",
    "Is made entirely by RNA Pol I",
    "Combines with proteins into two subunits",
    "Includes 5S rRNA, made by Pol III",
    "Catalyses peptide bond formation"
   ],
   "answers": [
    2,
    3,
    4
   ],
   "multi": true,
   "why": "rRNA forms the structural and catalytic core of ribosomes and catalyses peptide bond formation, a ribozyme. 18S, 5.8S and 28S come from Pol I in the nucleolus; 5S from Pol III. It combines with ribosomal proteins into the small and large subunits.",
   "notes": [
    "Codons are carried by mRNA; rRNA is non-coding.",
    "5S rRNA is made by Pol III; Pol I makes 18S, 5.8S and 28S.",
    "",
    "",
    ""
   ],
   "tags": [
    "rRNA - synthesis and function"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "rrna-codons",
    "rrna-pol1-all",
    null,
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/30.webp",
     "lec": "Transcription",
     "n": 30
    },
    {
     "src": "files/slides/genetics1-transcription/32.webp",
     "lec": "Transcription",
     "n": 32
    }
   ],
   "followUps": {}
  },
  {
   "q": "Matched correctly, a promoter element and its position or binding factor:",
   "options": [
    "TATA box: 25-30 bp upstream, bound by TBP",
    "CAAT box: spans the +1 start site",
    "DPE: +28 to +32, in TATA-less promoters",
    "Inr: bound by CTF in strong genes",
    "GC box: bound by Sp1"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "TATA box: about 25-30 bp upstream of +1, bound by TBP. Inr: spans +1. DPE: +28 to +32, in TATA-less promoters. CAAT box: binds CTF, common in strongly expressed genes. GC box: binds Sp1, raising transcription efficiency.",
   "notes": [
    "",
    "The element spanning +1 is the initiator, Inr; the CAAT box binds CTF.",
    "",
    "CTF binds the CAAT box; the Inr spans the +1 start site.",
    ""
   ],
   "tags": [
    "promoter elements"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    null,
    "promoter-caat",
    null,
    "promoter-inr",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/34.webp",
     "lec": "Transcription",
     "n": 34
    }
   ],
   "followUps": {}
  },
  {
   "q": "General transcription factors matched with their role:",
   "options": [
    "TFIIB positions Pol II at +1",
    "TFIIF escorts Pol II to the promoter",
    "TFIIA stabilises the TBP-DNA interaction",
    "TFIID unwinds the DNA at the promoter",
    "TFIIE phosphorylates the CTD of Pol II"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "TFIID, TBP plus 13 TAFs, binds first; TFIIA stabilises TBP on DNA; TFIIB positions Pol II at +1; TFIIF escorts Pol II; TFIIE recruits TFIIH; TFIIH unwinds DNA as a helicase and phosphorylates the CTD as a kinase.",
   "notes": [
    "",
    "",
    "",
    "Unwinding is done by the helicase of TFIIH; TFIID binds first and defines the start site.",
    "The CTD kinase is part of TFIIH; TFIIE recruits TFIIH."
   ],
   "tags": [
    "general transcription factors"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    null,
    null,
    null,
    "gtf-tfiid",
    "gtf-tfiie"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/35.webp",
     "lec": "Transcription",
     "n": 35
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which general factor creates the binding site that brings TFIIH into the pre-initiation complex?",
   "options": [
    "TFIIB",
    "TFIIE",
    "TFIIF",
    "TFIIA"
   ],
   "answer": 1,
   "why": "After TFIID, TFIIB and the TFIIF-Pol II complex are in place, TFIIE binds and creates a site for TFIIH; TFIIH binding completes the pre-initiation complex.",
   "notes": [
    "TFIIB bridges TFIID and Pol II.",
    "",
    "TFIIF escorts Pol II to the promoter.",
    "TFIIA stabilises TBP on the DNA."
   ],
   "tags": [
    "TFIIE"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "gtf-role",
    null,
    "gtf-role",
    "gtf-role"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/35.webp",
     "lec": "Transcription",
     "n": 35
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which order gives the assembly of the pre-initiation complex at a TATA promoter?",
   "options": [
    "TFIIB, TFIID, TFIIF with Pol II, TFIIE, TFIIH",
    "TFIID, TFIIF with Pol II, TFIIB, TFIIE, TFIIH",
    "TFIID, TFIIB, TFIIF with Pol II, TFIIE, TFIIH",
    "TFIID, TFIIB, TFIIF with Pol II, TFIIH, TFIIE"
   ],
   "answer": 2,
   "why": "TBP in TFIID binds and bends the TATA box; TFIIB bridges TFIID and Pol II; the preformed TFIIF-Pol II complex binds; TFIIE then recruits TFIIH, completing the pre-initiation complex.",
   "notes": [
    "TFIID, through TBP, is the first factor to bind the TATA box.",
    "TFIIB must bind before Pol II, since it bridges TFIID and the polymerase.",
    "",
    "TFIIE creates the binding site for TFIIH, so it comes first."
   ],
   "tags": [
    "pre-initiation complex - order"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    "pic-order",
    "pic-order",
    null,
    "pic-order"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/41.webp",
     "lec": "Transcription",
     "n": 41
    }
   ],
   "followUps": {}
  },
  {
   "q": "RNA polymerase II needs general transcription factors mainly because it:",
   "options": [
    "Cannot recognise promoters on its own",
    "Cannot read the template strand 3′→5′",
    "Cannot use ribonucleotides as substrates",
    "Cannot form phosphodiester bonds alone"
   ],
   "answer": 0,
   "why": "RNA Pol II cannot recognise promoters by itself, so the general transcription factors, TFIIA, B, D, E, F and H, assemble on the promoter, place the polymerase at +1 and open the DNA.",
   "notes": [
    "",
    "Pol II reads the template 3′→5′ by itself during elongation.",
    "NTPs are Pol II's normal substrates.",
    "Pol II itself joins ribonucleotides; the factors help it find and open the promoter."
   ],
   "tags": [
    "general transcription factors - need"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    null,
    "gtf-need",
    "gtf-need",
    "gtf-need"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/35.webp",
     "lec": "Transcription",
     "n": 35
    }
   ],
   "followUps": {}
  },
  {
   "q": "Transcriptional activators:",
   "options": [
    "Recruit coactivators",
    "Help open chromatin through HATs",
    "Recruit HDACs to condense chromatin",
    "Bind enhancers",
    "Bind silencers to block Pol II"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "Activators bind enhancers, recruit coactivators and histone acetyltransferases that open chromatin, and increase Pol II recruitment. Repressors bind silencers, recruit corepressors and HDACs, and condense chromatin. Both act from far away through DNA looping.",
   "notes": [
    "",
    "",
    "Recruiting HDACs to condense chromatin is how repressors act.",
    "",
    "Silencers are bound by repressors."
   ],
   "tags": [
    "activators vs repressors"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    null,
    null,
    "activator-hdac",
    null,
    "activator-silencer"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/36.webp",
     "lec": "Transcription",
     "n": 36
    }
   ],
   "followUps": {}
  },
  {
   "q": "Matched correctly, a DNA-binding motif and an example of a factor that uses it:",
   "options": [
    "Leucine zipper: Fos/Jun",
    "Zinc finger: MyoD",
    "Leucine zipper: steroid hormone receptors",
    "Helix-loop-helix: MyoD",
    "Zinc finger: steroid hormone receptors"
   ],
   "answers": [
    0,
    3,
    4
   ],
   "multi": true,
   "why": "Helix-loop-helix, two α helices forming a dimerisation domain, is found in developmental regulators such as MyoD. Zinc fingers, stabilised by Zn2+, are common in human factors such as steroid hormone receptors. Leucine zippers, a leucine every 7 amino acids, dimerise as in Fos/Jun, AP-1.",
   "notes": [
    "",
    "MyoD, a developmental regulator, uses a helix-loop-helix.",
    "Steroid hormone receptors use zinc fingers.",
    "",
    ""
   ],
   "tags": [
    "DNA-binding motifs"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    null,
    "motif-example",
    "motif-example",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/37.webp",
     "lec": "Transcription",
     "n": 37
    }
   ],
   "followUps": {}
  },
  {
   "q": "During elongation by RNA polymerase II:",
   "options": [
    "The sense strand serves as template",
    "A transcription bubble of about 12-17 bp moves with the polymerase",
    "The RNA grows 5′→3′ through phosphodiester bonds",
    "Nucleosomes loosen transiently to let Pol II pass",
    "The pre-initiation complex stays fully bound at the promoter"
   ],
   "answers": [
    1,
    2,
    3
   ],
   "multi": true,
   "why": "After promoter clearance the pre-initiation complex is disassembled. Pol II moves 3′→5′ along the antisense template, keeping a bubble of about 12-17 bp, adding nucleotides 5′→3′ through phosphodiester bonds, while chromatin remodelling loosens nucleosomes ahead.",
   "notes": [
    "The template is the antisense strand, read 3′→5′.",
    "",
    "",
    "",
    "The pre-initiation complex is disassembled once Pol II clears the promoter."
   ],
   "tags": [
    "elongation"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    "elongation-template",
    null,
    null,
    null,
    "elongation-pic"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/43.webp",
     "lec": "Transcription",
     "n": 43
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which order gives the termination of transcription by RNA polymerase II?",
   "options": [
    "Poly-A polymerase adds the tail, CPSF and CstF cut the RNA, XRN2 degrades the rest",
    "XRN2 degrades the RNA, CPSF and CstF cut it, poly-A polymerase adds the tail",
    "CPSF and CstF cut the RNA, XRN2 degrades the rest, Pol II stays bound",
    "CPSF and CstF cut the RNA, poly-A polymerase adds the tail, XRN2 degrades the rest"
   ],
   "answer": 3,
   "why": "CPSF and CstF bind the AAUAAA signal and cut the RNA downstream; poly-A polymerase adds the tail to the released transcript; XRN2 degrades the RNA still attached to Pol II and, on reaching it, makes the polymerase dissociate.",
   "notes": [
    "The tail is added to the new 3′ end, so cleavage must come first.",
    "XRN2 attacks only the downstream RNA left after cleavage.",
    "XRN2 reaching Pol II makes it dissociate, which ends transcription.",
    ""
   ],
   "tags": [
    "termination - Pol II"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    "termination-order",
    "termination-order",
    "termination-order",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/45.webp",
     "lec": "Transcription",
     "n": 45
    }
   ],
   "followUps": {}
  },
  {
   "q": "TFIIH, the last factor to join the pre-initiation complex:",
   "options": [
    "Escorts Pol II to the promoter with TFIIF",
    "Phosphorylates the Pol II CTD with a kinase subunit",
    "Binds the TATA box first and bends the DNA",
    "Is recruited through the binding site made by TFIIE",
    "Unwinds the promoter DNA with its helicase subunit"
   ],
   "answers": [
    1,
    3,
    4
   ],
   "multi": true,
   "why": "TFIIE creates the binding site for TFIIH, whose binding completes the pre-initiation complex. One TFIIH subunit is a helicase that uses ATP to unwind the promoter into an open complex; another is a kinase that phosphorylates the CTD of Pol II, triggering promoter clearance.",
   "notes": [
    "TFIIF, with Pol II, is the factor that escorts the polymerase to the promoter.",
    "",
    "TBP, in TFIID, is the first protein to bind the TATA box and bends the DNA.",
    "",
    ""
   ],
   "tags": [
    "TFIIH - helicase and kinase"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    "tfiih-tfiif",
    null,
    "tfiih-tfiid",
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/35.webp",
     "lec": "Transcription",
     "n": 35
    }
   ]
  },
  {
   "q": "Constitutive genes",
   "options": [
    "Are vital for cell functions",
    "Necessary for other gene expression and regulation",
    "called housekeeping genes",
    "They are repressible",
    "Similar to regulated genes"
   ],
   "answers": [
    0,
    2
   ],
   "multi": true,
   "why": "Constitutive, or housekeeping, genes are expressed continuously in almost all cells because their products, such as actin or GAPDH, are vital for basic cell functions. Regulated genes, by contrast, are induced or repressed as conditions change.",
   "notes": [
    "",
    "That describes regulatory genes, such as those for transcription factors; constitutive genes are defined by steady expression, not by controlling other genes.",
    "",
    "Constitutive genes are expressed all the time; repressible genes belong to the regulated class.",
    "Regulated genes are switched on or off by signals; constitutive genes are expressed continuously."
   ],
   "tags": [
    "constitutive genes"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    null,
    "constitutive-regulatory",
    null,
    "constitutive-repressible",
    "constitutive-regulated"
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-molbio-jan23",
    "label": "Molecular biology exam 2023"
   },
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-genome/53.webp",
     "lec": "The human genome",
     "n": 53
    }
   ]
  },
  {
   "q": "In the lac operon, the inducer :",
   "options": [
    "Is the lactose",
    "Is the allolactose",
    "Needs glucose to be present",
    "Binds to the repressor",
    "Produced only when there is no lactose in the environment of the cell"
   ],
   "answers": [
    1,
    3
   ],
   "multi": true,
   "why": "In E. coli, lactose entering the cell is partly converted to allolactose, which binds the lac repressor and changes its shape so that it leaves the operator; RNA polymerase can then transcribe the lac genes.",
   "notes": [
    "Lactose is the substrate; the inducer that binds the repressor is allolactose, made from lactose inside the cell.",
    "",
    "Glucose lowers lac operon expression; the operon is most active when lactose is present and glucose is absent.",
    "",
    "Allolactose is formed from lactose, so it appears only when lactose is present."
   ],
   "tags": [
    "lac operon - inducer"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    "lac-inducer-lactose",
    null,
    "lac-inducer-glucose",
    null,
    "lac-inducer-no-lactose"
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-molbio-jan23",
    "label": "Molecular biology exam 2023"
   },
   "followUps": {},
   "clip": {
    "url": "https://www.youtube.com/watch?v=2uka13By3mk",
    "start": 0,
    "end": 181,
    "caption": "Lac operon animation: allolactose binds the repressor and switches the genes on."
   }
  },
  {
   "q": "Transcription factors are often classified based on the tertiary structure of",
   "options": [
    "The RNA-binding domains",
    "Their DNA-binding domains",
    "The mechanism they use",
    "The role they play",
    "The amount of nucleic acid they have"
   ],
   "answers": [
    1
   ],
   "multi": true,
   "why": "Transcription factors are grouped by the 3D shape of their DNA-binding domain: helix-loop-helix as in MyoD, zinc finger as in steroid hormone receptors, and leucine zipper as in Fos/Jun, AP-1.",
   "notes": [
    "Transcription factors bind DNA, at promoters, enhancers and silencers, not RNA.",
    "",
    "Mechanisms such as recruiting HATs or HDACs vary within one structural class.",
    "Activators and repressors are grouped by role, but the structural classes come from the DNA-binding domain.",
    "Transcription factors are proteins; their classes rest on the shape of the domain that contacts DNA."
   ],
   "tags": [
    "transcription factors - DNA-binding motifs"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "tf-class-rna",
    null,
    "tf-class-mechanism",
    "tf-class-role",
    "tf-class-nucleic"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/37.webp",
     "lec": "Transcription",
     "n": 37
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-molbio-jan23",
    "label": "Molecular biology exam 2023"
   },
   "followUps": {}
  },
  {
   "q": "Which promoter component does the arrow mark?",
   "target": "tata",
   "options": [
    "TFIID",
    "TFIIB",
    "TATA box",
    "TFIIF + Pol II"
   ],
   "answer": 2,
   "why": "TATA box. Core promoter element about 25-30 bp upstream of +1; other elements: Inr at +1, DPE at +28 to +32, CAAT and GC boxes.",
   "notes": [
    "TFIID, TBP plus TAFs, is the first factor to bind, bending the DNA at the TATA box.",
    "TFIIB bridges TFIID and Pol II, positioning the polymerase at +1.",
    "",
    "TFIIF escorts RNA Pol II to the promoter and stabilises its binding."
   ],
   "tags": [
    "transcription initiation - diagram"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "diagram-label",
    "diagram-label",
    null,
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "Name the factor at the arrow.",
   "target": "tfiid",
   "options": [
    "TATA box",
    "TFIID",
    "TFIIE and TFIIH",
    "TFIIF + Pol II"
   ],
   "answer": 1,
   "why": "TFIID. First factor to bind; its TBP subunit recognises the TATA box and bends DNA; with 13 TAFs; TFIIA stabilises it.",
   "notes": [
    "The TATA box is the core promoter element about 25-30 bp upstream of +1, bound by TBP.",
    "",
    "TFIIE recruits TFIIH, whose helicase opens the DNA to complete the open complex.",
    "TFIIF escorts RNA Pol II to the promoter and stabilises its binding."
   ],
   "tags": [
    "transcription initiation - diagram"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "diagram-label",
    null,
    "diagram-label",
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "What does the arrowed box stand for?",
   "target": "tfiib",
   "options": [
    "TFIIE and TFIIH",
    "TFIIB",
    "TFIID",
    "TFIIF + Pol II"
   ],
   "answer": 1,
   "why": "TFIIB. Bridges TFIID and Pol II, positioning the polymerase at the +1 start site.",
   "notes": [
    "TFIIE recruits TFIIH, whose helicase opens the DNA to complete the open complex.",
    "",
    "TFIID, TBP plus TAFs, is the first factor to bind, bending the DNA at the TATA box.",
    "TFIIF escorts RNA Pol II to the promoter and stabilises its binding."
   ],
   "tags": [
    "transcription initiation - diagram"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "diagram-label",
    null,
    "diagram-label",
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "Which part of the initiation complex is the arrow pointing to?",
   "target": "pol",
   "options": [
    "TFIIF + Pol II",
    "TFIID",
    "TFIIE and TFIIH",
    "TFIIB"
   ],
   "answer": 0,
   "why": "TFIIF + Pol II. TFIIF escorts RNA Pol II to the promoter and stabilises its binding.",
   "notes": [
    "",
    "TFIID, TBP plus TAFs, is the first factor to bind, bending the DNA at the TATA box.",
    "TFIIE recruits TFIIH, whose helicase opens the DNA to complete the open complex.",
    "TFIIB bridges TFIID and Pol II, positioning the polymerase at +1."
   ],
   "tags": [
    "transcription initiation - diagram"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    null,
    "diagram-label",
    "diagram-label",
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "Identify the factors marked by the arrow.",
   "target": "tfiih",
   "options": [
    "TFIIE and TFIIH",
    "Promoter clearance",
    "TFIIF + Pol II",
    "TFIIB"
   ],
   "answer": 0,
   "why": "TFIIE and TFIIH. TFIIE recruits TFIIH, completing the PIC; TFIIH helicase unwinds DNA (ATP) to form the open complex.",
   "notes": [
    "",
    "Promoter clearance follows CTD phosphorylation by TFIIH, as Pol II leaves to elongate.",
    "TFIIF escorts RNA Pol II to the promoter and stabilises its binding.",
    "TFIIB bridges TFIID and Pol II, positioning the polymerase at +1."
   ],
   "tags": [
    "transcription initiation - diagram"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    null,
    "diagram-label",
    "diagram-label",
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "Which step of initiation is shown in the arrowed box?",
   "target": "elong",
   "options": [
    "TATA box",
    "TFIIF + Pol II",
    "Promoter clearance",
    "TFIIB"
   ],
   "answer": 2,
   "why": "Promoter clearance. TFIIH kinase phosphorylates the Pol II CTD, which changes shape and leaves the promoter to elongate.",
   "notes": [
    "The TATA box is the core promoter element about 25-30 bp upstream of +1, bound by TBP.",
    "TFIIF escorts RNA Pol II to the promoter and stabilises its binding.",
    "",
    "TFIIB bridges TFIID and Pol II, positioning the polymerase at +1."
   ],
   "tags": [
    "transcription initiation - diagram"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "diagram-label",
    "diagram-label",
    null,
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "A child's gene has a single-base substitution inside its TATA box, about 28 bp upstream of the start site; the coding sequence is normal. What is the main expected consequence?",
   "options": [
    "Normal amounts of mRNA are made, but they now code a protein with one wrong amino acid",
    "TFIIH binds the promoter first in place of TFIID, so transcription starts elsewhere",
    "Transcription starts normally but cannot terminate, giving overlong RNAs",
    "TBP binds poorly, so fewer pre-initiation complexes form and less normal mRNA is made",
    "RNA polymerase III takes the gene over, as it needs no TATA box"
   ],
   "answer": 3,
   "why": "The TATA box, about 25-30 bp upstream of +1, is bound by TBP, the subunit of TFIID that binds first and starts assembly of the pre-initiation complex: TFIIB, TFIIF with Pol II, TFIIE, then TFIIH. Pol II cannot recognise promoters on its own. If TBP binds poorly, fewer complexes form and the gene is transcribed less; the coding sequence is normal, so the mRNA that is made codes a normal protein.",
   "notes": [
    "A promoter lies outside the coding sequence; changing it alters how much mRNA is made, not which amino acids it codes.",
    "TFIIH joins last, through the binding site made by TFIIE; TFIID binds first.",
    "Pol II termination depends on the AAUAAA signal and CPSF, CstF and XRN2, not on the TATA box.",
    "",
    "Pol III transcribes tRNAs, 5S rRNA and other small RNAs; it does not take over a Pol II gene."
   ],
   "miss": [
    "promoter-changes-protein",
    "tfiih-binds-first",
    "tata-termination",
    null,
    "pol3-takes-over"
   ],
   "tags": [
    "clinical-case",
    "TATA box - TBP and initiation"
   ],
   "level": "application",
   "sec": "s4",
   "followUps": {
    "0": [
     {
      "q": "A mutation lies in the promoter of a gene, not in its coding sequence. What does it usually change?",
      "options": [
       "The amino acid sequence of the protein",
       "How much of the mRNA is made",
       "The reading frame of the mRNA",
       "The genetic code used for translation"
      ],
      "answer": 1,
      "why": "The promoter is where the general transcription factors and Pol II assemble, so a change there alters how much, or when, the gene is transcribed. The amino acid sequence is set by the coding sequence, which is untouched.",
      "notes": [
       "The amino acids are coded in the exons; the promoter is not translated.",
       "",
       "The reading frame belongs to the coding sequence of the mRNA, not to the promoter.",
       "The genetic code is the same for every gene; a promoter does not change it."
      ],
      "tags": [
       "Promoter - expression level"
      ],
      "level": "application"
     }
    ]
   }
  },
  {
   "q": "A genetic report gives the sense strand of a patient's gene as 5′-ATGGCTTAC-3′. Which mRNA is transcribed from this stretch?",
   "options": [
    "5′-UACCGAAUG-3′",
    "5′-GUAAGCCAU-3′",
    "5′-ATGGCTTAC-3′",
    "3′-AUGGCUUAC-5′",
    "5′-AUGGCUUAC-3′"
   ],
   "answer": 4,
   "why": "The sense, or coding, strand is not copied; RNA polymerase reads the antisense template strand 3′→5′ and builds the RNA 5′→3′, complementary to the template. The mRNA therefore has the same sequence as the sense strand, with U in place of T: 5′-AUGGCUUAC-3′.",
   "notes": [
    "This pairs each base of the sense strand, as if the sense strand were the template, and keeps the wrong direction.",
    "This is what the sense strand would give if it were the template; it is the antisense strand that is read.",
    "This is the sense strand itself, still with T; RNA uses U.",
    "These are the right bases, but RNA is made 5′→3′, so the sequence starting AUG runs from the 5′ end.",
    ""
   ],
   "miss": [
    "sense-complement",
    "sense-as-template",
    "t-in-rna",
    "rna-direction",
    null
   ],
   "tags": [
    "clinical-case",
    "Sense strand - same sequence as mRNA"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "1": [
     {
      "q": "Which strand of a gene does RNA polymerase read, and in which direction?",
      "options": [
       "The sense strand, read 5′→3′",
       "The antisense strand, read 3′→5′",
       "The sense strand, read 3′→5′",
       "Both strands at once, each read 5′→3′"
      ],
      "answer": 1,
      "why": "RNA polymerase reads the antisense, template strand 3′→5′ and builds the RNA 5′→3′. Only one strand is the template; the sense strand has the same sequence as the RNA, with T for U.",
      "notes": [
       "The sense strand is not copied; it matches the RNA instead.",
       "",
       "The sense strand is never the template.",
       "Only one strand of a gene serves as template."
      ],
      "tags": [
       "Template strand"
      ],
      "level": "application"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/11.webp",
     "lec": "Transcription",
     "n": 11
    }
   ]
  },
  {
   "q": "An experimental drug blocks RNA polymerase III in cultured human cells. Which RNAs will soon be made in smaller amounts?",
   "options": [
    "tRNAs",
    "The 18S, 5.8S and 28S rRNAs",
    "5S rRNA",
    "The mRNAs of protein-coding genes",
    "U6 snRNA"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "Pol III, in the nucleoplasm, makes tRNAs, 5S rRNA, U6 snRNA, 7SL and 7SK RNA. Pol I, in the nucleolus, makes the 47S pre-rRNA that is cut into 18S, 5.8S and 28S rRNA, so these are spared. Pol II makes the mRNAs and most snRNAs.",
   "notes": [
    "",
    "These three come from the 47S pre-rRNA made by Pol I in the nucleolus; only 5S rRNA comes from Pol III.",
    "",
    "mRNAs are made by Pol II.",
    ""
   ],
   "miss": [
    null,
    "all-rrna-pol3",
    null,
    "mrna-pol3",
    null
   ],
   "tags": [
    "clinical-case",
    "RNA polymerase III - products"
   ],
   "level": "application",
   "sec": "s3",
   "followUps": {
    "1": [
     {
      "q": "Which polymerase makes the 47S pre-rRNA, and where?",
      "options": [
       "Pol II, in the nucleoplasm",
       "Pol III, in the nucleoplasm",
       "Pol III, in the nucleolus",
       "Pol I, in the nucleolus"
      ],
      "answer": 3,
      "why": "Pol I works in the nucleolus on tandem rRNA genes of the acrocentric chromosomes and makes the 47S pre-rRNA, cut into 18S, 5.8S and 28S rRNA. 5S rRNA is the one rRNA made by Pol III.",
      "notes": [
       "Pol II makes mRNAs and regulatory RNAs, not the large rRNAs.",
       "Pol III makes 5S rRNA, not the 47S precursor.",
       "Pol III works in the nucleoplasm; the nucleolus is the site of Pol I.",
       ""
      ],
      "tags": [
       "RNA polymerase I"
      ],
      "level": "application"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/genetics1-transcription/26.webp",
     "lec": "Transcription",
     "n": 26
    }
   ]
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>Which strand is which</strong>: the <strong>sense (coding, non-template)</strong> strand has <strong>the same sequence as the mRNA</strong>, with T for U, and is <strong>not copied</strong>; the <strong>antisense (template)</strong> strand is the one <strong>read 3′→5′</strong>, and the mRNA is <strong>complementary</strong> to it. <strong>RNA is always built 5′→3′</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Tm</strong> is the temperature at which <strong>50% of the base pairs have separated</strong>, and it <strong>rises with GC content, length and cation concentration</strong> — cations shielding the phosphate repulsion. Separation is read off the <strong>hyperchromic effect</strong>: <strong>single-stranded DNA absorbs more UV at 260 nm</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The three polymerases and their products</strong>: <strong>Pol I</strong> — in the <strong>nucleolus</strong>, the <strong>47S pre-rRNA</strong> giving <strong>18S, 5.8S and 28S</strong>, from the acrocentric chromosomes <strong>13, 14, 15, 21, 22</strong> · <strong>Pol II</strong> — <strong>mRNA</strong> and regulatory RNAs · <strong>Pol III</strong> — <strong>tRNA, 5S rRNA, U6</strong>. <strong>5S rRNA is the odd one out: Pol III, not Pol I</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The CTD is why Pol II can do more than transcribe</strong>: <strong>52 heptapeptide repeats</strong> on RPB1, <strong>absent from Pol I and Pol III</strong>. <strong>Phosphorylating its serines</strong> drives initiation, elongation and termination and makes it the <strong>platform for capping, splicing and polyadenylation</strong>."
  },
  {
   "t": "note",
   "html": "<strong>What stabilises the double helix</strong>, in three terms: <strong>hydrogen bonds</strong> (2 for A-T, 3 for G-C), <strong>base stacking</strong> (hydrophobic), and <strong>electrostatic interactions</strong> with the phosphate backbone and ions."
  },
  {
   "t": "note",
   "html": "<strong>The hairpin (stem-loop) earns its place</strong>: it <strong>pauses RNA polymerase for termination</strong>, helps <strong>splice-site recognition</strong>, regulates <strong>translation initiation from the 5′ UTR</strong>, and <strong>protects the RNA from degradation</strong>."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Factors stabilising DNA?",
   "back": "Hydrogen bonds (A-T 2, G-C 3), base stacking (hydrophobic), electrostatic interactions with ions."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Define Tm and its determinants.",
   "back": "Temperature at which 50% of base pairs separate; increased by GC content, length and cation concentration."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Template vs sense strand?",
   "back": "Template (antisense) is read 3′→5′; sense (coding) has the same sequence as mRNA (T→U)."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Three eukaryotic RNA polymerases?",
   "back": "Pol I: 28S, 18S, 5.8S rRNA (nucleolus). Pol II: mRNA, snRNA, lncRNA. Pol III: tRNA, 5S rRNA, U6, 7SL."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "What is the Pol II CTD?",
   "back": "C-terminal repeats of YSPTSPS (52 in humans) on RPB1; phosphorylation coordinates capping, splicing, polyadenylation and phase transitions."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Core promoter elements?",
   "back": "TATA box (−25/−30, TBP), Inr (+1), DPE (+28/+32), CAAT box (CTF), GC box (Sp1)."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Roles of the general transcription factors?",
   "back": "TFIID: binds TATA (TBP). TFIIA: stabilises. TFIIB: positions Pol II. TFIIF: escorts Pol II. TFIIE: recruits TFIIH. TFIIH: helicase + CTD kinase."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Activators vs repressors?",
   "back": "Activators: enhancers, coactivators, HATs, more Pol II. Repressors: silencers, corepressors, HDACs, less Pol II."
  },
  {
   "id": "x8",
   "type": "text",
   "front": "Eukaryotic termination?",
   "back": "AAUAAA → CPSF + CstF cleave → poly(A) polymerase adds tail → XRN2 degrades the remaining RNA → Pol II released."
  },
  {
   "id": "img-tata",
   "type": "image",
   "target": "tata",
   "front": "What is at the arrow, and why does it matter?",
   "back": "TATA box. Core promoter element about 25-30 bp upstream of +1; other elements: Inr at +1, DPE at +28 to +32, CAAT and GC boxes."
  },
  {
   "id": "img-tfiid",
   "type": "image",
   "target": "tfiid",
   "front": "What is at the arrow, and why does it matter?",
   "back": "TFIID. First factor to bind; its TBP subunit recognises the TATA box and bends DNA; with 13 TAFs; TFIIA stabilises it."
  },
  {
   "id": "img-tfiib",
   "type": "image",
   "target": "tfiib",
   "front": "What is at the arrow, and why does it matter?",
   "back": "TFIIB. Bridges TFIID and Pol II, positioning the polymerase at the +1 start site."
  },
  {
   "id": "img-pol",
   "type": "image",
   "target": "pol",
   "front": "What is at the arrow, and why does it matter?",
   "back": "TFIIF + Pol II. TFIIF escorts RNA Pol II to the promoter and stabilises its binding."
  },
  {
   "id": "img-tfiih",
   "type": "image",
   "target": "tfiih",
   "front": "What is at the arrow, and why does it matter?",
   "back": "TFIIE and TFIIH. TFIIE recruits TFIIH, completing the PIC; TFIIH helicase unwinds DNA (ATP) to form the open complex."
  },
  {
   "id": "img-elong",
   "type": "image",
   "target": "elong",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Promoter clearance. TFIIH kinase phosphorylates the Pol II CTD, which changes shape and leaves the promoter to elongate."
  }
 ],
 "deeper": [
  {
   "title": "Why TFIIH is the switch from start to go",
   "html": "<p>TFIIH does two jobs at the right moment: its helicase opens the DNA so the template is exposed, and its kinase phosphorylates the Pol II tail. The phosphorylated CTD loosens the polymerase's grip on the initiation factors so it can leave the promoter, and becomes a landing pad for the enzymes that cap and splice the new RNA.</p><p class='src'>Source: the lecture's initiation phase slides.</p>"
  },
  {
   "title": "Why eukaryotic termination is 'torpedo'-driven",
   "html": "<p>Bacterial genes end with sequences that directly stop the polymerase. In eukaryotes, Pol II keeps going past the polyadenylation site; once the RNA is cut there, an exonuclease (XRN2) chews the leftover RNA still attached to Pol II and catches up with it, knocking it off. Termination is thus linked to making the poly(A) tail.</p><p class='src'>Source: the lecture's termination slide.</p>"
  }
 ],
 "resources": [
  {
   "title": "Transcription (NHGRI glossary)",
   "url": "https://www.genome.gov/genetics-glossary/Transcription",
   "kind": "Website",
   "why": "Short illustrated definition.",
   "note": ""
  },
  {
   "title": "Stages of transcription (Khan Academy)",
   "url": "https://www.khanacademy.org/science/ap-biology/gene-expression-and-regulation/transcription-and-rna-processing/a/stages-of-transcription",
   "kind": "Article",
   "why": "Initiation, elongation, termination.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Transcription (NHGRI glossary)",
   "url": "https://www.genome.gov/genetics-glossary/Transcription"
  },
  {
   "name": "Stages of transcription (Khan Academy)",
   "url": "https://www.khanacademy.org/science/ap-biology/gene-expression-and-regulation/transcription-and-rna-processing/a/stages-of-transcription"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 0.13,
  "target": 37,
  "styleNote": "Molecular biology exam, January 2023, 3 items on this lecture: a bare topic word or short stem ('Constitutive genes', 'In the lac operon, the inducer :'), five options, choose all, one or two right. Wrong lines make constitutive genes repressible or like regulated genes, have the lac inducer made without lactose or needing glucose, or classify transcription factors by RNA-binding domains or by role instead of their DNA-binding domains."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["genetics1-rna-processing"] = {
 "id": "genetics1-rna-processing",
 "subject": "genetics1",
 "group": "Molecular genetics",
 "title": "Post-transcriptional RNA processing",
 "sourceFile": "Chapter 5 Post transcriptional RNA processing.pdf (Molecular Genetics, Pr. Amal Oudghiri)",
 "sourceUrl": "https://drive.google.com/file/d/1itbbjSFXRzfNTozOQ1U-edZLAFbZU4lA/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Processing steps and prokaryotes",
   "html": "<p>In eukaryotes, transcription makes a <strong>primary transcript (pre-mRNA)</strong> that is processed in the nucleus before export, in this order of topics: <strong>5′ capping</strong> (co-transcriptional), <strong>polyadenylation</strong> (cleavage then tail), <strong>splicing</strong> (spliceosome, mechanism, alternative splicing), <strong>RNA editing</strong> and <strong>mRNA export</strong>. Incorrectly spliced or capped RNAs are degraded, so processing is also a level of post-transcriptional regulation. (The central-dogma slide labels the transcription template \"sense strand\"; it is the antisense strand.)</p>\n<table><tr><th>Stage</th><th>5′ cap</th><th>Splicing</th><th>Poly(A) tail</th><th>Introns</th></tr>\n<tr><td>Primary transcript (pre-mRNA)</td><td>None</td><td>None</td><td>None</td><td>All present</td></tr>\n<tr><td>Partially processed RNA</td><td>Added</td><td>Ongoing</td><td>May be added</td><td>Partial</td></tr>\n<tr><td>Fully processed (mature mRNA)</td><td>Present</td><td>All introns removed</td><td>Added</td><td>None</td></tr></table>\n<p>Prokaryotes: no introns, no 5′ cap, rarely a poly(A) tail; transcription in the cytoplasm is coupled to translation, with no maturation.</p>"
  },
  {
   "id": "s1",
   "title": "5′ cap and poly(A) tail",
   "html": "<p><strong>Cap</strong>: a <strong>7-methylguanosine (m⁷G)</strong> joined to the 5′ end by a unique <strong>5′-5′ triphosphate</strong> bond, added co-transcriptionally very early, when the RNA is ~20-30 nt. Steps in order: <strong>RNA triphosphatase</strong> removes the γ-phosphate; <strong>guanylyltransferase</strong> transfers GMP from GTP, forming the 5′-5′ bond; <strong>methyltransferase</strong> adds a methyl at position 7 of the guanine. Functions: protects from 5′→3′ exonucleases, required for nuclear export, helps ribosome binding (translation initiation), helps splicing of the first intron.</p>\n<p><strong>Poly(A) tail</strong>: the pre-mRNA is cleaved downstream of the polyadenylation signal <strong>AAUAAA</strong> and a tail of ~<strong>200 adenines</strong> is added to the new 3′ end, co-transcriptionally or shortly after. Functions: protects from 3′→5′ exonucleases, helps nuclear export, enhances translation efficiency, adds to mRNA stability and lifespan.</p>\n<table><tr><th>Factor</th><th>Role</th></tr>\n<tr><td>CPSF</td><td>Binds the AAUAAA signal</td></tr>\n<tr><td>CstF</td><td>Binds downstream GU-rich sequences</td></tr>\n\n<tr><td>Poly(A) polymerase (PAP)</td><td>Adds adenines without a template</td></tr>\n<tr><td>PABP</td><td>Binds the tail, stabilises it, regulates its length</td></tr></table>\n<p><strong>Alternative polyadenylation</strong>: genes with several AAUAAA signals or GU-rich regions can be cleaved upstream (short mRNA) or downstream (longer mRNA). Consequences: different 3′ UTR lengths, stability and translation efficiency, and sometimes a different protein if cleavage falls inside the last exon.</p>"
  },
  {
   "id": "s2",
   "title": "Splicing",
   "html": "<p>Splicing removes <strong>introns</strong> from pre-mRNA and joins the <strong>exons</strong> (coding sequences) into mature mRNA; it is essential for accurate gene expression. The <strong>spliceosome</strong> is a large RNA-protein complex: snRNAs + proteins form the <strong>snRNPs U1, U2, U4/U6 and U5</strong>, which recognise consensus sequences at the <strong>5′ splice site, 3′ splice site and branch point</strong>.</p>\n<table><tr><th>Step</th><th>What happens</th></tr>\n<tr><td>Branch-point recognition</td><td>An adenine inside the intron is recognised by the <strong>U2 snRNP</strong></td></tr>\n<tr><td>Lariat formation (first transesterification)</td><td>The <strong>2′-OH of the branch-point adenine</strong> attacks the 5′ splice site, forming a looped lariat</td></tr>\n<tr><td>Exon ligation (second)</td><td>The <strong>3′-OH of the upstream exon</strong> attacks the 3′ splice site; exons are joined and the intron is released and degraded</td></tr></table>\n<p><strong>Alternative splicing</strong>: a single pre-mRNA gives several mRNA isoforms, with exons included or skipped. Mechanisms: <strong>exon skipping, alternative 5′ or 3′ splice sites, intron retention, mutually exclusive exons</strong>. It gives protein diversity and tissue-specific expression, regulated by SR proteins and hnRNPs.</p>\n<table><tr><th>Gene</th><th>Isoforms</th><th>Context and function</th></tr>\n<tr><td>Fibronectin (FN1)</td><td>Plasma and tissue</td><td>Adhesion, wound healing</td></tr>\n<tr><td>Calcitonin / CGRP (CALC1)</td><td>Calcitonin or CGRP</td><td>Thyroid: calcium regulation; nervous system: vasodilation and pain signalling</td></tr>\n<tr><td>Tropomyosin (TPM1, TPM2)</td><td>Cardiac, smooth, skeletal</td><td>Muscle type</td></tr>\n<tr><td>Bcl-x (BCL2L1)</td><td>Bcl-xL anti-apoptotic; Bcl-xS pro-apoptotic</td><td>Cell survival and apoptosis</td></tr>\n<tr><td>CD44</td><td>More than 20</td><td>Adhesion, metastasis</td></tr>\n<tr><td>Dscam</td><td>Thousands</td><td>Neurons</td></tr>\n<tr><td>SMN1 / SMN2</td><td>Functional SMN1; partially functional SMN2</td><td>Spinal muscular atrophy</td></tr></table>"
  },
  {
   "id": "s3",
   "title": "RNA editing, export and pseudogenes",
   "html": "<p><strong>RNA editing</strong> changes individual nucleotides after transcription; two main types in humans: <strong>adenosine to inosine</strong> (inosine = hypoxanthine; enzyme <strong>ADAR</strong>) and <strong>cytidine to uridine</strong> (enzyme <strong>APOBEC</strong>).</p>\n<table><tr><th>Feature</th><th>Alternative splicing</th><th>RNA editing</th></tr>\n<tr><td>What happens</td><td>Exons in pre-mRNA included or skipped</td><td>Single nucleotides in RNA changed</td></tr>\n<tr><td>Effect</td><td>One gene, several proteins</td><td>Slightly modified protein: one or a few amino acids</td></tr>\n\n<tr><td>Example</td><td>Fibronectin plasma vs tissue</td><td>Glutamate receptor: A→I alters ion channel properties</td></tr></table>\n<p><strong>Export</strong>: only fully processed mRNA (cap, no introns, poly(A) tail) leaves the nucleus. <strong>Processed pseudogenes</strong>: resemble genes but are non-functional, with no introns or regulatory sequences; formed by retrotransposition of mRNA (or tRNA, snRNA), with LINE ORF1/ORF2 proteins helping insertion.</p>"
  }
 ],
 "exam": [
  "Processing: capping, polyadenylation, splicing, editing, export.",
  "Cap = m⁷G via 5′-5′ triphosphate, added at ~20-30 nt.",
  "Cap enzymes: triphosphatase, guanylyltransferase, methyltransferase.",
  "Cap: protection from 5′ exonucleases, export, translation start.",
  "Poly(A): CPSF (AAUAAA) + CstF (GU-rich) cleave; PAP adds ~200 A; PABP binds.",
  "Spliceosome snRNPs: U1, U2, U4/U6, U5; U2 binds branch point.",
  "Branch-point A 2′-OH attacks 5′ site → lariat; exon 3′-OH attacks 3′ site.",
  "Alternative splicing: calcitonin/CGRP, Bcl-xL/xS, SMN1/SMN2.",
  "Editing: A→I (ADAR), C→U (APOBEC).",
  "Processed pseudogenes: intronless copies by retrotransposition.",
  "Prokaryotes: no introns, no cap, coupled transcription-translation."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "From pre-mRNA to mature mRNA",
   "caption": "The processing steps. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"240\" y1=\"70\" x2=\"280\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"480\" y1=\"70\" x2=\"520\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"620\" y1=\"100\" x2=\"620\" y2=\"170\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"720\" y1=\"200\" x2=\"280\" y2=\"200\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"480\" y1=\"200\" x2=\"40\" y2=\"200\"/>",
   "parts": {
    "pre": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"40\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Pre-mRNA: exons",
      "+ introns"
     ],
     "lx": 140,
     "ly": 68
    },
    "cap": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"280\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "5′ cap: m⁷G,",
      "5′-5′ triphosphate"
     ],
     "lx": 380,
     "ly": 68
    },
    "splice": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"520\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Splicing: spliceosome",
      "(U1, U2, U4/U6, U5)"
     ],
     "lx": 620,
     "ly": 68
    },
    "polya": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"520\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "3′ cleavage at AAUAAA,",
      "poly(A) tail ~200 A"
     ],
     "lx": 620,
     "ly": 198
    },
    "edit": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"280\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Editing: A→I (ADAR),",
      "C→U (APOBEC)"
     ],
     "lx": 380,
     "ly": 198
    },
    "export": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"40\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Mature mRNA exported",
      "to the cytoplasm"
     ],
     "lx": 140,
     "ly": 198
    }
   },
   "arrows": {
    "pre": [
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
    "cap": [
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
    "splice": [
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
    "polya": [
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
    ],
    "edit": [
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
    "export": [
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
    ]
   }
  }
 },
 "mcqs": [
  {
   "q": "The 5′ cap of a eukaryotic mRNA:",
   "options": [
    "Is a 7-methylguanosine",
    "Is joined by a 5′-5′ triphosphate linkage",
    "Is joined by a 3′-5′ phosphodiester bond",
    "Is added in the cytoplasm after export",
    "Is added when the RNA is about 20-30 nt long"
   ],
   "answers": [
    0,
    1,
    4
   ],
   "multi": true,
   "why": "A 7-methylguanosine, m7G, is joined to the 5′ end of the pre-mRNA by a unique 5′-5′ triphosphate linkage. It is added co-transcriptionally, very early, when the RNA is about 20-30 nt long.",
   "notes": [
    "",
    "",
    "The cap is joined by an unusual 5′-5′ triphosphate linkage.",
    "The cap is added in the nucleus, co-transcriptionally, and is needed for export.",
    ""
   ],
   "tags": [
    "5′ cap - structure"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    null,
    "cap-bond",
    "cap-timing",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-rna-processing/06.webp",
     "lec": "Post-transcriptional RNA processing",
     "n": 6
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which order gives the steps of 5′ capping?",
   "options": [
    "Guanylyltransferase adds GMP, triphosphatase removes the γ-phosphate, methyltransferase methylates",
    "Triphosphatase removes the γ-phosphate, guanylyltransferase adds GMP, methyltransferase methylates",
    "Methyltransferase methylates, triphosphatase removes the γ-phosphate, guanylyltransferase adds GMP",
    "Triphosphatase removes the γ-phosphate, methyltransferase methylates, guanylyltransferase adds GMP"
   ],
   "answer": 1,
   "why": "RNA triphosphatase removes the γ-phosphate from the 5′ end; guanylyltransferase transfers GMP from GTP, forming the 5′-5′ triphosphate bond; methyltransferase adds a methyl at position 7 of the guanine, giving the m7G cap.",
   "notes": [
    "The γ-phosphate must go first, leaving the diphosphate end that receives GMP.",
    "",
    "Methylation at N7 of the guanine is the last step, once the GMP is in place.",
    "The guanine must be added before it can be methylated."
   ],
   "tags": [
    "5′ cap - mechanism"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "capping-order",
    null,
    "capping-order",
    "capping-order"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-rna-processing/07.webp",
     "lec": "Post-transcriptional RNA processing",
     "n": 7
    }
   ],
   "followUps": {}
  },
  {
   "q": "The 5′ cap:",
   "options": [
    "Is required for nuclear export",
    "Protects mRNA from 3′→5′ exonucleases",
    "Protects mRNA from 5′→3′ exonucleases",
    "Helps the ribosome bind to start translation",
    "Serves as the template for the poly-A tail"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "The cap protects the 5′ end from 5′→3′ exonucleases, is needed for nuclear export, helps ribosome binding at translation initiation, marks the RNA and helps splicing of the first intron.",
   "notes": [
    "",
    "Protection from 3′→5′ exonucleases comes from the poly-A tail, at the other end.",
    "",
    "",
    "Poly-A polymerase adds adenines without any template."
   ],
   "tags": [
    "5′ cap - functions"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    "cap-exonuclease",
    null,
    null,
    "cap-template"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-rna-processing/06.webp",
     "lec": "Post-transcriptional RNA processing",
     "n": 6
    }
   ],
   "followUps": {}
  },
  {
   "q": "During 3′-end processing of a pre-mRNA:",
   "options": [
    "CstF binds a GU-rich sequence downstream",
    "CPSF binds the AAUAAA signal",
    "Poly-A polymerase copies a run of thymines in the DNA",
    "Poly-A polymerase adds adenines without a template",
    "CstF binds the AAUAAA signal"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "CPSF binds AAUAAA and CstF the downstream GU-rich sequence, helped by CFIm and CFIIm; the RNA is cut downstream of the signal, and poly-A polymerase adds about 200 adenines without a template. PABP binds the tail, stabilises it and regulates its length.",
   "notes": [
    "",
    "",
    "The tail is not encoded in the gene: PAP adds it without a template.",
    "",
    "AAUAAA is bound by CPSF; CstF binds the downstream GU-rich region."
   ],
   "tags": [
    "polyadenylation - factors"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    null,
    "polya-template",
    null,
    "polya-cstf"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-rna-processing/08.webp",
     "lec": "Post-transcriptional RNA processing",
     "n": 8
    },
    {
     "src": "files/slides/genetics1-rna-processing/09.webp",
     "lec": "Post-transcriptional RNA processing",
     "n": 9
    }
   ],
   "followUps": {}
  },
  {
   "q": "The poly-A tail added to a typical mRNA is about:",
   "options": [
    "200 adenines",
    "2,000 adenines",
    "20 adenines",
    "6 adenines"
   ],
   "answer": 0,
   "why": "After cleavage downstream of AAUAAA, poly-A polymerase adds about 200 adenines to the new 3′ end.",
   "notes": [
    "",
    "Ten times too long: the tail is about 200 adenines.",
    "Ten times too short: the tail is about 200 adenines.",
    "Six bases is the length of the AAUAAA signal, not the tail."
   ],
   "tags": [
    "poly-A tail - length"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "polya-length",
    "polya-length",
    "polya-signal-length"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-rna-processing/08.webp",
     "lec": "Post-transcriptional RNA processing",
     "n": 8
    }
   ],
   "followUps": {}
  },
  {
   "q": "The poly-A tail:",
   "options": [
    "Enhances translation efficiency",
    "Protects mRNA from 5′→3′ exonucleases",
    "Helps splice out the first intron",
    "Protects mRNA from 3′→5′ exonucleases",
    "Helps nuclear export"
   ],
   "answers": [
    0,
    3,
    4
   ],
   "multi": true,
   "why": "The poly-A tail protects the 3′ end from 3′→5′ exonucleases, helps nuclear export, enhances translation and lengthens mRNA lifespan.",
   "notes": [
    "",
    "The 5′ end is guarded by the cap.",
    "Splicing of the first intron is helped by the 5′ cap.",
    "",
    ""
   ],
   "tags": [
    "poly-A tail - functions"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    "tail-exonuclease",
    "tail-first-intron",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-rna-processing/08.webp",
     "lec": "Post-transcriptional RNA processing",
     "n": 8
    }
   ],
   "followUps": {}
  },
  {
   "q": "A gene has two AAUAAA signals in the 3′ UTR of its last exon. If the upstream signal is used, the mRNA will:",
   "options": [
    "Lack the 5′ cap",
    "Keep its introns",
    "Be shorter, with a shorter 3′ UTR",
    "Be longer, with a longer 3′ UTR"
   ],
   "answer": 2,
   "why": "Alternative polyadenylation: cleaving at the upstream signal gives a shorter mRNA, cleaving downstream a longer one. Different 3′ UTR lengths change stability and translation, and the protein only if cleavage falls inside the coding part of the last exon.",
   "notes": [
    "Capping happens at the 5′ end, independently of which 3′ site is used.",
    "Choice of polyadenylation site does not stop splicing.",
    "",
    "Cleaving after the downstream signal gives the longer mRNA."
   ],
   "tags": [
    "alternative polyadenylation"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "apa-cap",
    "apa-introns",
    null,
    "apa-length"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-rna-processing/10.webp",
     "lec": "Post-transcriptional RNA processing",
     "n": 10
    }
   ],
   "followUps": {}
  },
  {
   "q": "The spliceosome:",
   "options": [
    "Is built around transfer RNAs",
    "Recognises the 5′ and 3′ splice sites and the branch point",
    "Contains the snRNPs U1, U2, U4/U6 and U5",
    "Is a large complex of snRNAs and proteins",
    "Works in the cytoplasm after export"
   ],
   "answers": [
    1,
    2,
    3
   ],
   "multi": true,
   "why": "The spliceosome is a large RNA-protein complex: snRNAs with proteins form the snRNPs U1, U2, U4/U6 and U5. It recognises consensus sequences at the 5′ splice site, the 3′ splice site and the branch point.",
   "notes": [
    "The spliceosome is built from snRNAs in snRNPs; tRNAs work in translation.",
    "",
    "",
    "",
    "Splicing is completed in the nucleus; only mature mRNA is exported."
   ],
   "tags": [
    "spliceosome"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "spliceosome-trna",
    null,
    null,
    null,
    "spliceosome-location"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-rna-processing/11.webp",
     "lec": "Post-transcriptional RNA processing",
     "n": 11
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which snRNP recognises the branch-point adenine in the intron?",
   "options": [
    "U6",
    "U5",
    "U1",
    "U2"
   ],
   "answer": 3,
   "why": "The branch point is an adenine within the intron, recognised by the U2 snRNP; its 2′-OH launches the first step of splicing.",
   "notes": [
    "U6, paired with U4 at first, joins the catalytic core.",
    "U5 holds the two exons for ligation.",
    "U1 pairs with the 5′ splice site.",
    ""
   ],
   "tags": [
    "branch point - U2"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "branch-snrnp",
    "branch-snrnp",
    "branch-snrnp",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-rna-processing/12.webp",
     "lec": "Post-transcriptional RNA processing",
     "n": 12
    }
   ],
   "followUps": {}
  },
  {
   "q": "In the first transesterification of splicing:",
   "options": [
    "The 2′-OH of the upstream exon attacks the 5′ splice site",
    "The 2′-OH of the branch-point adenine attacks the 5′ splice site",
    "The 3′-OH of the upstream exon attacks the 3′ splice site",
    "The 3′-OH of the branch-point adenine attacks the 3′ splice site"
   ],
   "answer": 1,
   "why": "Step one: the 2′-OH of the branch-point adenine attacks the 5′ splice site, forming the lariat. Step two: the freed 3′-OH of the upstream exon attacks the 3′ splice site, joining the exons and releasing the intron, which is degraded.",
   "notes": [
    "The upstream exon acts in the second step, through its 3′-OH.",
    "",
    "That is the second step, which joins the exons.",
    "The branch-point adenine uses its 2′-OH, and it attacks the 5′ splice site."
   ],
   "tags": [
    "splicing mechanism - lariat"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "splicing-step",
    null,
    "splicing-step",
    "splicing-step"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-rna-processing/12.webp",
     "lec": "Post-transcriptional RNA processing",
     "n": 12
    }
   ],
   "followUps": {}
  },
  {
   "q": "Alternative splicing can work by:",
   "options": [
    "Intron retention",
    "Choosing between two AAUAAA signals",
    "Exon skipping",
    "Converting adenosine to inosine",
    "Mutually exclusive exons"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "Alternative splicing makes several mRNA isoforms from one pre-mRNA by exon skipping, alternative 5′ or 3′ splice sites, intron retention or mutually exclusive exons. It is regulated by SR proteins and hnRNPs and gives tissue-specific protein diversity.",
   "notes": [
    "",
    "Choosing between polyadenylation signals is alternative polyadenylation.",
    "",
    "A-to-I conversion is RNA editing, which changes single bases, not exon combinations.",
    ""
   ],
   "tags": [
    "alternative splicing - mechanisms"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    "as-apa",
    null,
    "as-editing",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-rna-processing/15.webp",
     "lec": "Post-transcriptional RNA processing",
     "n": 15
    }
   ]
  },
  {
   "q": "One gene gives calcitonin in the thyroid and CGRP in the nervous system. This is an example of:",
   "options": [
    "Alternative splicing",
    "A processed pseudogene",
    "Two genes at one locus",
    "RNA editing"
   ],
   "answer": 0,
   "why": "The CALC1 pre-mRNA is spliced differently by tissue: the thyroid makes calcitonin, for calcium regulation, and neurons make CGRP, for vasodilation and pain signalling.",
   "notes": [
    "",
    "A processed pseudogene is a non-functional intronless copy and makes no protein.",
    "Calcitonin and CGRP come from a single gene, CALC1.",
    "Editing changes one or a few bases, giving a slightly modified protein, not two distinct hormones."
   ],
   "tags": [
    "alternative splicing - calcitonin/CGRP"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    null,
    "calc-pseudogene",
    "calc-two-genes",
    "calc-editing"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-rna-processing/17.webp",
     "lec": "Post-transcriptional RNA processing",
     "n": 17
    }
   ],
   "followUps": {}
  },
  {
   "q": "Matched correctly, a gene and its alternative splicing products:",
   "options": [
    "Fibronectin: plasma and tissue isoforms",
    "Dscam: thousands of neuronal isoforms",
    "Bcl-x: pro-apoptotic Bcl-xL, anti-apoptotic Bcl-xS",
    "SMN1 and SMN2: spinal muscular atrophy",
    "CD44: cardiac, smooth and skeletal muscle forms"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "Fibronectin has plasma and tissue isoforms; Bcl-x gives anti-apoptotic Bcl-xL or pro-apoptotic Bcl-xS; tropomyosin has cardiac, smooth and skeletal forms; CD44 more than 20; Dscam thousands in neurons; SMN1 and SMN2 are involved in spinal muscular atrophy.",
   "notes": [
    "",
    "",
    "The roles are reversed: Bcl-xL is anti-apoptotic and Bcl-xS pro-apoptotic.",
    "",
    "Muscle-type isoforms belong to tropomyosin; CD44 has more than 20 isoforms in leukocytes and epithelium."
   ],
   "tags": [
    "alternative splicing - examples"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    null,
    "bclx-swap",
    null,
    "cd44-tropomyosin"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-rna-processing/17.webp",
     "lec": "Post-transcriptional RNA processing",
     "n": 17
    }
   ],
   "followUps": {}
  },
  {
   "q": "RNA editing in humans:",
   "options": [
    "Converts adenosine to inosine through ADAR",
    "Converts cytidine to uridine through APOBEC",
    "Changes one or a few amino acids in the protein",
    "Changes the DNA sequence of the gene",
    "Includes or skips whole exons"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "RNA editing chemically changes individual bases after transcription: A to I by ADAR and C to U by APOBEC. Unlike alternative splicing, it gives a slightly modified protein, with one or a few amino acids changed.",
   "notes": [
    "",
    "",
    "",
    "Editing changes the RNA after transcription; the gene is unchanged.",
    "Including or skipping exons is alternative splicing."
   ],
   "tags": [
    "RNA editing"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    null,
    null,
    "editing-dna",
    "editing-splicing"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-rna-processing/19.webp",
     "lec": "Post-transcriptional RNA processing",
     "n": 19
    }
   ],
   "followUps": {}
  },
  {
   "q": "A glutamate receptor mRNA differs from its gene at a single base, which changes one amino acid and the ion channel's properties. Which process explains this?",
   "options": [
    "Alternative polyadenylation",
    "5′ capping",
    "Alternative splicing",
    "RNA editing"
   ],
   "answer": 3,
   "why": "A-to-I editing by ADAR changes a single base in the glutamate receptor mRNA, altering one amino acid and the channel's ion properties; the gene itself is unchanged.",
   "notes": [
    "Alternative polyadenylation changes the 3′ end and UTR length.",
    "Capping adds m7G at the 5′ end and changes no internal base.",
    "Alternative splicing swaps whole exons, not a single base.",
    ""
   ],
   "tags": [
    "RNA editing - glutamate receptor"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "glur-apa",
    "glur-cap",
    "glur-splicing",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-rna-processing/19.webp",
     "lec": "Post-transcriptional RNA processing",
     "n": 19
    }
   ],
   "followUps": {}
  },
  {
   "q": "A mature mRNA ready for export from the nucleus:",
   "options": [
    "Keeps its introns for splicing in the cytoplasm",
    "Has no introns left",
    "Has lost its cap, removed before export",
    "Has a poly-A tail",
    "Has a 5′ cap"
   ],
   "answers": [
    1,
    3,
    4
   ],
   "multi": true,
   "why": "The primary transcript, pre-mRNA, has no cap, no tail and all its introns. A partially processed RNA has a cap with splicing under way. The mature mRNA has a cap, a poly-A tail and no introns, and only it is exported.",
   "notes": [
    "All introns are removed before export.",
    "",
    "The cap stays on and is needed for export and translation.",
    "",
    ""
   ],
   "tags": [
    "mRNA processing stages"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "mature-introns",
    null,
    "mature-cap",
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-rna-processing/21.webp",
     "lec": "Post-transcriptional RNA processing",
     "n": 21
    }
   ]
  },
  {
   "q": "Processed pseudogenes:",
   "options": [
    "Code for a functional protein",
    "Are inserted with help from LINE proteins",
    "Lack introns",
    "Arise by retrotransposition of an RNA",
    "Keep the promoter of the parent gene"
   ],
   "answers": [
    1,
    2,
    3
   ],
   "multi": true,
   "why": "Processed pseudogenes are non-functional gene copies without introns or regulatory sequences. An mRNA, tRNA or snRNA is reverse-transcribed and inserted with the help of LINE ORF1 and ORF2 proteins.",
   "notes": [
    "They resemble genes but are non-functional.",
    "",
    "",
    "",
    "Processed pseudogenes lack regulatory sequences as well as introns."
   ],
   "tags": [
    "processed pseudogenes"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "pseudogene-functional",
    null,
    null,
    null,
    "pseudogene-promoter"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-rna-processing/22.webp",
     "lec": "Post-transcriptional RNA processing",
     "n": 22
    }
   ],
   "followUps": {}
  },
  {
   "q": "Compared with eukaryotic mRNA, prokaryotic mRNA:",
   "options": [
    "Always carries a long poly-A tail",
    "Can be translated while still being transcribed",
    "Has no 5′ cap",
    "Is processed in the nucleus before translation",
    "Has no introns"
   ],
   "answers": [
    1,
    2,
    4
   ],
   "multi": true,
   "why": "Prokaryotic transcription takes place in the cytoplasm and is coupled to translation, with no maturation: no introns, no cap and rarely a poly-A tail. Eukaryotic pre-mRNA is capped, spliced and polyadenylated in the nucleus.",
   "notes": [
    "A poly-A tail is rare in prokaryotes.",
    "",
    "",
    "Prokaryotes have no nucleus; transcription and translation share the cytoplasm.",
    ""
   ],
   "tags": [
    "prokaryotes vs eukaryotes - mRNA"
   ],
   "level": "understanding",
   "sec": "s0",
   "miss": [
    "prok-polya",
    null,
    null,
    "prok-nucleus",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-rna-processing/25.webp",
     "lec": "Post-transcriptional RNA processing",
     "n": 25
    }
   ],
   "followUps": {}
  },
  {
   "q": "A pre-mRNA of 8,000 nt contains three introns totalling 5,000 nt. After splicing and the addition of a 200-nt poly-A tail, about how long is the mature mRNA?",
   "options": [
    "8,200 nt",
    "5,200 nt",
    "3,200 nt",
    "3,000 nt"
   ],
   "answer": 2,
   "why": "Splicing removes the 5,000 nt of introns: 8,000 − 5,000 = 3,000 nt of exons. Adding the poly-A tail of 200 nt gives about 3,200 nt.",
   "notes": [
    "That keeps the introns, which splicing removes.",
    "That keeps the introns and drops the exons; the introns are the part removed.",
    "",
    "That leaves out the tail: the 200 adenines are added after cleavage."
   ],
   "tags": [
    "splicing - length calculation"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "length-calc",
    "length-calc",
    null,
    "length-calc"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-rna-processing/11.webp",
     "lec": "Post-transcriptional RNA processing",
     "n": 11
    },
    {
     "src": "files/slides/genetics1-rna-processing/08.webp",
     "lec": "Post-transcriptional RNA processing",
     "n": 8
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which stage of mRNA processing does the arrow mark?",
   "target": "pre",
   "options": [
    "Polyadenylation",
    "Splicing",
    "Primary transcript",
    "5′ capping"
   ],
   "answer": 2,
   "why": "Primary transcript. Pre-mRNA with no cap, no tail and all introns.",
   "notes": [
    "The polyadenylation box is cleavage after AAUAAA and addition of about 200 A.",
    "The splicing box is the spliceosome removing introns as lariats and joining exons.",
    "",
    "The 5′ capping box adds m7G through a 5′-5′ triphosphate bond at about 20-30 nt."
   ],
   "tags": [
    "mRNA processing steps - diagram"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    "diagram-label",
    "diagram-label",
    null,
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "Name the processing step at the arrow.",
   "target": "cap",
   "options": [
    "Polyadenylation",
    "5′ capping",
    "RNA editing",
    "Primary transcript"
   ],
   "answer": 1,
   "why": "5′ capping. Added at ~20-30 nt: triphosphatase, guanylyltransferase, methyltransferase give m⁷G; protects, exports, starts translation.",
   "notes": [
    "The polyadenylation box is cleavage after AAUAAA and addition of about 200 A.",
    "",
    "The RNA editing box changes single bases after transcription, A to I or C to U.",
    "The primary transcript box is the pre-mRNA, with no cap, no tail and all its introns."
   ],
   "tags": [
    "mRNA processing steps - diagram"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "diagram-label",
    null,
    "diagram-label",
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "What does the arrowed box stand for?",
   "target": "splice",
   "options": [
    "RNA editing",
    "Splicing",
    "Polyadenylation",
    "5′ capping"
   ],
   "answer": 1,
   "why": "Splicing. Spliceosome of snRNPs removes introns by two transesterifications, forming a lariat, and joins exons.",
   "notes": [
    "The RNA editing box changes single bases after transcription, A to I or C to U.",
    "",
    "The polyadenylation box is cleavage after AAUAAA and addition of about 200 A.",
    "The 5′ capping box adds m7G through a 5′-5′ triphosphate bond at about 20-30 nt."
   ],
   "tags": [
    "mRNA processing steps - diagram"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "diagram-label",
    null,
    "diagram-label",
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "Which 3′-end event is the arrow pointing to?",
   "target": "polya",
   "options": [
    "Polyadenylation",
    "Splicing",
    "RNA editing",
    "5′ capping"
   ],
   "answer": 0,
   "why": "Polyadenylation. CPSF binds AAUAAA, CstF binds the GU-rich region; cleavage then poly(A) polymerase adds ~200 A; PABP binds.",
   "notes": [
    "",
    "The splicing box is the spliceosome removing introns as lariats and joining exons.",
    "The RNA editing box changes single bases after transcription, A to I or C to U.",
    "The 5′ capping box adds m7G through a 5′-5′ triphosphate bond at about 20-30 nt."
   ],
   "tags": [
    "mRNA processing steps - diagram"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "diagram-label",
    "diagram-label",
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "Identify the step marked by the arrow.",
   "target": "edit",
   "options": [
    "RNA editing",
    "Polyadenylation",
    "Export",
    "Splicing"
   ],
   "answer": 0,
   "why": "RNA editing. Individual bases are chemically changed after transcription, e.g. A→I in glutamate receptor mRNA.",
   "notes": [
    "",
    "The polyadenylation box is cleavage after AAUAAA and addition of about 200 A.",
    "The export box is the fully processed mRNA leaving the nucleus for the cytoplasm.",
    "The splicing box is the spliceosome removing introns as lariats and joining exons."
   ],
   "tags": [
    "mRNA processing steps - diagram"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "diagram-label",
    "diagram-label",
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "Which label belongs in the arrowed box?",
   "target": "export",
   "options": [
    "Splicing",
    "Primary transcript",
    "Export",
    "Polyadenylation"
   ],
   "answer": 2,
   "why": "Export. Only fully processed mRNA leaves the nucleus; faulty RNAs are degraded.",
   "notes": [
    "The splicing box is the spliceosome removing introns as lariats and joining exons.",
    "The primary transcript box is the pre-mRNA, with no cap, no tail and all its introns.",
    "",
    "The polyadenylation box is cleavage after AAUAAA and addition of about 200 A."
   ],
   "tags": [
    "mRNA processing steps - diagram"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "diagram-label",
    "diagram-label",
    null,
    "diagram-label"
   ],
   "followUps": {}
  },
  {
   "q": "In a patient's gene, the polyadenylation signal AAUAAA of the pre-mRNA is changed to AAGAAA, and no other signal lies nearby. Which consequences are expected?",
   "options": [
    "CPSF binds the altered signal poorly, so the pre-mRNA is not cut there",
    "The 5′ cap is lost as well, since capping depends on the poly-A tail",
    "Little poly-A tail is added, leaving the mRNA open to 3′→5′ exonucleases",
    "Poly-A polymerase copies the missing tail from the DNA template instead",
    "Less of the mRNA is exported and translated, so less protein is made"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "CPSF binds the AAUAAA signal and, with CstF on the GU-rich sequence downstream, the pre-mRNA is cut there; poly-A polymerase then adds about 200 adenines without a template. The tail protects against 3′→5′ exonucleases, helps nuclear export and enhances translation, and only fully processed mRNA leaves the nucleus. A damaged signal means poor cleavage and little tail, so less stable mRNA reaches the ribosomes.",
   "notes": [
    "",
    "The cap is added very early, at about 20-30 nt, long before the 3′ end is processed; it does not depend on the tail.",
    "",
    "Poly-A polymerase adds adenines without any template; the tail is not coded in the DNA.",
    ""
   ],
   "miss": [
    null,
    "cap-needs-tail",
    null,
    "polya-templated",
    null
   ],
   "tags": [
    "clinical-case",
    "Polyadenylation signal - mutation"
   ],
   "level": "application",
   "sec": "s1",
   "followUps": {
    "3": [
     {
      "q": "Where does poly-A polymerase take the sequence of the tail it adds?",
      "options": [
       "From the DNA of the gene's last exon",
       "From the AAUAAA signal, copied repeatedly",
       "From a short RNA template carried by CPSF",
       "From no template: it adds adenines alone"
      ],
      "answer": 3,
      "why": "Poly-A polymerase adds adenines to the new 3′ end without a template; the about 200 adenines are not coded in the gene.",
      "notes": [
       "The tail is not in the DNA; it is added after cleavage.",
       "AAUAAA is only the signal that CPSF binds; it is not copied.",
       "CPSF binds the signal; it does not carry a template.",
       ""
      ],
      "tags": [
       "Poly-A polymerase - no template"
      ],
      "level": "application"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/genetics1-rna-processing/09.webp",
     "lec": "Post-transcriptional RNA processing",
     "n": 9
    }
   ]
  },
  {
   "q": "In a patient's pre-mRNA, the branch-point adenine of one intron is replaced, while the 5′ and 3′ splice sites of that intron are normal. Which step of its splicing fails first?",
   "options": [
    "The second transesterification, in which the exon's 3′-OH attacks the 3′ splice site",
    "Recognition by U2 and the first transesterification, which forms the lariat",
    "Addition of the 5′ cap, which needs the branch point",
    "Cleavage of the pre-mRNA after the AAUAAA signal"
   ],
   "answer": 1,
   "why": "Splicing starts when the U2 snRNP recognises the branch-point adenine inside the intron. In the first transesterification, the 2′-OH of that adenine attacks the 5′ splice site and forms the lariat; only then, in the second, does the 3′-OH of the upstream exon attack the 3′ splice site and join the exons. Without the adenine, the very first step cannot happen.",
   "notes": [
    "The second step does fail too, but only because the first, which needs the branch-point adenine, never happens.",
    "",
    "Capping happens at the 5′ end very early and does not involve the intron's branch point.",
    "Cleavage after AAUAAA is 3′-end processing by CPSF and CstF, not splicing."
   ],
   "miss": [
    "second-step-first",
    null,
    "cap-needs-branch-point",
    "polya-is-splicing"
   ],
   "tags": [
    "clinical-case",
    "Branch point - lariat formation"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "0": [
     {
      "q": "In the first transesterification of splicing, which group attacks the 5′ splice site?",
      "options": [
       "The 3′-OH of the upstream exon",
       "The 2′-OH of the branch-point adenine",
       "The 5′ cap at the start of the pre-mRNA",
       "The 3′-OH of the poly-A tail"
      ],
      "answer": 1,
      "why": "The 2′-OH of the branch-point adenine, recognised by U2, attacks the 5′ splice site and forms the lariat. The 3′-OH of the upstream exon acts in the second step, at the 3′ splice site.",
      "notes": [
       "The exon's 3′-OH attacks in the second step, at the 3′ splice site.",
       "",
       "The cap protects the 5′ end and helps splice the first intron, but it is not the attacking group.",
       "The tail plays no chemical part in splicing."
      ],
      "tags": [
       "Splicing - first transesterification"
      ],
      "level": "application"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/genetics1-rna-processing/12.webp",
     "lec": "Post-transcriptional RNA processing",
     "n": 12
    }
   ]
  },
  {
   "q": "Tumour cells from a 60-year-old man resist apoptosis. Their BCL2L1 gene carries no mutation, but its pre-mRNA is spliced differently from that of his normal cells. Which change best explains the tumour cells' survival?",
   "options": [
    "More Bcl-xS, the pro-apoptotic isoform, and less Bcl-xL",
    "More Bcl-xL, the anti-apoptotic isoform, and less Bcl-xS",
    "Editing of adenosine to inosine in the Bcl-x messenger RNA",
    "A frameshift in BCL2L1 that truncates its protein",
    "A longer poly-A tail on the same Bcl-x mRNA"
   ],
   "answer": 1,
   "why": "Alternative splicing of one pre-mRNA can give several isoforms. From Bcl-x it gives Bcl-xL, which is anti-apoptotic, and Bcl-xS, which is pro-apoptotic. A shift toward Bcl-xL helps cells survive and resist apoptosis. The gene is normal and the change is in splicing, which rules out a mutation and points away from editing or tail length.",
   "notes": [
    "Bcl-xS promotes apoptosis; more of it would kill cells, not protect them.",
    "",
    "RNA editing changes single nucleotides; the finding here is a different splicing pattern.",
    "The gene carries no mutation, so a frameshift is ruled out.",
    "Tail length affects stability and translation, but it would not turn a pro-apoptotic protein into an anti-apoptotic one."
   ],
   "miss": [
    "bclxs-protective",
    null,
    "editing-vs-splicing",
    "frameshift-without-mutation",
    "tail-changes-isoform"
   ],
   "tags": [
    "clinical-case",
    "Alternative splicing - Bcl-x isoforms"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "0": [
     {
      "q": "Which Bcl-x isoform protects a cell from apoptosis?",
      "options": [
       "Bcl-xS",
       "Neither: both isoforms promote apoptosis",
       "Bcl-xL",
       "Both isoforms equally"
      ],
      "answer": 2,
      "why": "Alternative splicing of BCL2L1 gives Bcl-xL, anti-apoptotic, and Bcl-xS, pro-apoptotic; the balance between them helps decide cell survival.",
      "notes": [
       "Bcl-xS is the pro-apoptotic isoform.",
       "Only Bcl-xS promotes apoptosis; Bcl-xL opposes it.",
       "",
       "The two isoforms have opposite effects."
      ],
      "tags": [
       "Bcl-x isoforms"
      ],
      "level": "application"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/genetics1-rna-processing/17.webp",
     "lec": "Post-transcriptional RNA processing",
     "n": 17
    }
   ]
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>The cap is unique in chemistry</strong>: a <strong>7-methylguanosine</strong> joined by a <strong>5′-5′ triphosphate bond</strong> — the only such link in the cell — added <strong>co-transcriptionally at about 20 to 30 nt</strong>. Order: <strong>triphosphatase → guanylyltransferase → methyltransferase</strong>."
  },
  {
   "t": "note",
   "html": "<strong>What the cap and the tail each do</strong>: the <strong>cap</strong> protects from <strong>5′→3′</strong> exonucleases, is <strong>required for export</strong>, helps ribosome binding and the splicing of the first intron; the <strong>poly(A) tail</strong> (about <strong>200 adenines</strong>) protects from <strong>3′→5′</strong> exonucleases, aids export and raises translation efficiency and lifespan."
  },
  {
   "t": "note",
   "html": "<strong>Polyadenylation needs four players</strong>: <strong>CPSF</strong> binds the <strong>AAUAAA</strong> signal, <strong>CstF</strong> the downstream GU-rich region, <strong>poly(A) polymerase</strong> adds the adenines <strong>without a template</strong>, and <strong>PABP</strong> binds and stabilises the tail."
  },
  {
   "t": "note",
   "html": "<strong>Splicing is two transesterifications</strong>: the <strong>2′-OH of the branch-point adenine</strong> attacks the <strong>5′ splice site</strong>, making the <strong>lariat</strong>; then the <strong>3′-OH of the upstream exon</strong> attacks the <strong>3′ splice site</strong>, joining the exons and releasing the intron. The snRNPs: <strong>U1, U2, U4/U6 and U5</strong>, with <strong>U2 recognising the branch point</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The five mechanisms of alternative splicing</strong>: <strong>exon skipping</strong>, <strong>alternative 5′ or 3′ splice sites</strong>, <strong>intron retention</strong> and <strong>mutually exclusive exons</strong> — regulated by <strong>SR proteins and hnRNPs</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>The isoform examples</strong>: <strong>calcitonin in the thyroid, CGRP in the nervous system</strong>, from one gene · <strong>Bcl-xL anti-apoptotic against Bcl-xS pro-apoptotic</strong> · <strong>CD44</strong>, over 20 isoforms in adhesion and metastasis · <strong>SMN1 functional, SMN2 only partially</strong> — spinal muscular atrophy."
  },
  {
   "t": "note",
   "html": "<strong>Editing against alternative splicing</strong>: editing changes <strong>single nucleotides</strong>, giving <strong>one or a few amino acids</strong> different — <strong>ADAR</strong> does <strong>A to I</strong>, <strong>APOBEC</strong> does <strong>C to U</strong>; splicing includes or skips <strong>exons</strong>, giving <strong>whole different proteins</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Only fully processed mRNA leaves the nucleus</strong> — capped, spliced and polyadenylated. So <strong>processing is itself a level of regulation</strong>: badly spliced or uncapped transcripts are degraded, never exported."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Steps of eukaryotic mRNA processing?",
   "back": "5′ capping, polyadenylation, splicing, RNA editing, nuclear export."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Cap structure, enzymes and functions?",
   "back": "m⁷G via 5′-5′ triphosphate; triphosphatase, guanylyltransferase, methyltransferase; protects, exports, starts translation, helps first-intron splicing."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Polyadenylation machinery?",
   "back": "CPSF (AAUAAA), CstF (GU-rich), CFIm/CFIIm cleave; poly(A) polymerase adds ~200 A; PABP stabilises."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Spliceosome composition?",
   "back": "snRNAs + proteins forming snRNPs U1, U2, U4/U6, U5; recognise 5′ site, 3′ site, branch point."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Splicing chemistry?",
   "back": "Two transesterifications: branch-point A 2′-OH attacks 5′ site (lariat); exon 3′-OH attacks 3′ site (exons joined)."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Mechanisms of alternative splicing?",
   "back": "Exon skipping, alternative 5′/3′ sites, intron retention, mutually exclusive exons; regulated by SR proteins and hnRNPs."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Examples of alternative splicing?",
   "back": "Fibronectin, calcitonin/CGRP, tropomyosin, Bcl-xL/Bcl-xS, CD44, Dscam, SMN1/SMN2."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "RNA editing vs alternative splicing?",
   "back": "Editing: single bases changed (A→I by ADAR, C→U by APOBEC). Splicing: exon combinations change."
  },
  {
   "id": "x8",
   "type": "text",
   "front": "Prokaryotic vs eukaryotic mRNA?",
   "back": "Prokaryotes: no introns, no cap, rare poly(A), cytoplasm, coupled translation. Eukaryotes: all processing, nucleus, separate translation."
  },
  {
   "id": "img-pre",
   "type": "image",
   "target": "pre",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Primary transcript. Pre-mRNA with no cap, no tail and all introns."
  },
  {
   "id": "img-cap",
   "type": "image",
   "target": "cap",
   "front": "What is at the arrow, and why does it matter?",
   "back": "5′ capping. Added at ~20-30 nt: triphosphatase, guanylyltransferase, methyltransferase give m⁷G; protects, exports, starts translation."
  },
  {
   "id": "img-splice",
   "type": "image",
   "target": "splice",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Splicing. Spliceosome of snRNPs removes introns by two transesterifications, forming a lariat, and joins exons."
  },
  {
   "id": "img-polya",
   "type": "image",
   "target": "polya",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Polyadenylation. CPSF binds AAUAAA, CstF binds the GU-rich region; cleavage then poly(A) polymerase adds ~200 A; PABP binds."
  },
  {
   "id": "img-edit",
   "type": "image",
   "target": "edit",
   "front": "What is at the arrow, and why does it matter?",
   "back": "RNA editing. Individual bases are chemically changed after transcription, e.g. A→I in glutamate receptor mRNA."
  },
  {
   "id": "img-export",
   "type": "image",
   "target": "export",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Export. Only fully processed mRNA leaves the nucleus; faulty RNAs are degraded."
  }
 ],
 "deeper": [
  {
   "title": "Why one gene can make several proteins",
   "html": "<p>About 20,000 human genes produce far more distinct proteins than that, largely because alternative splicing mixes and matches exons. The same calcitonin gene gives a calcium-regulating hormone in the thyroid and a pain-signalling peptide in neurons; the Bcl-x gene gives either a survival or a death signal. Which isoform is made depends on splicing factors present in each tissue.</p><p class='src'>Source: the lecture's alternative splicing table.</p>"
  },
  {
   "title": "Why the cap and tail protect mRNA",
   "html": "<p>Cells are full of exonucleases that chew RNA from either end. The inverted 5′-5′ cap and the long poly(A) tail with its binding proteins shield both ends, so an mRNA survives long enough to be translated many times. As the tail shortens with time, the mRNA becomes vulnerable and is degraded, which sets its lifespan.</p><p class='src'>Source: the lecture's cap and polyadenylation slides.</p>"
  }
 ],
 "resources": [
  {
   "title": "RNA splicing (NHGRI glossary)",
   "url": "https://www.genome.gov/genetics-glossary/RNA-Splicing",
   "kind": "Website",
   "why": "Short illustrated definition.",
   "note": ""
  },
  {
   "title": "Eukaryotic pre-mRNA processing (Khan Academy)",
   "url": "https://www.khanacademy.org/science/ap-biology/gene-expression-and-regulation/transcription-and-rna-processing/a/eukaryotic-pre-mrna-processing",
   "kind": "Article",
   "why": "Capping, tailing and splicing.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "RNA splicing (NHGRI glossary)",
   "url": "https://www.genome.gov/genetics-glossary/RNA-Splicing"
  },
  {
   "name": "Eukaryotic pre-mRNA processing (Khan Academy)",
   "url": "https://www.khanacademy.org/science/ap-biology/gene-expression-and-regulation/transcription-and-rna-processing/a/eukaryotic-pre-mrna-processing"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 0.05,
  "target": 26,
  "styleNote": "No past-paper item maps to this lecture. Style follows the Molecular biology exam, January 2023: a short stem or bare topic word, four or five options, choose all with one to three right. Expect wrong lines that swap cap and tail functions or their exonuclease direction, give U1 the branch point, make the exon's 3′-OH start splicing, confuse editing with alternative splicing, or give prokaryotic mRNA a cap or introns."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["genetics1-translation"] = {
 "id": "genetics1-translation",
 "subject": "genetics1",
 "group": "Molecular genetics",
 "title": "Gene expression: translation",
 "sourceFile": "Chapter 6 Gene expression - Translation.pdf (Molecular Genetics, Pr. Amal Oudghiri)",
 "sourceUrl": "https://drive.google.com/file/d/17Nao7oL435j-6mOwyaMxW5LZJVX2n12T/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Genetic information and codon arithmetic",
   "html": "<p>DNA stores information in coded form: the base sequence determines the protein sequence, and the <strong>genetic code</strong> links <strong>codons</strong> (3 nucleotides) to amino acids. 4 bases read in threes give 4 × 4 × 4 = <strong>64 codons</strong> for <strong>20 amino acids</strong> plus stop signals. Translation is the unidirectional step of the central dogma (DNA → RNA → protein): it reads an mRNA template on ribosomes with tRNAs as adapters.</p><p>Requirements: mRNA, ribosomes, tRNAs, amino acids, aminoacyl-tRNA synthetases, translation factors, ATP, GTP and Mg²⁺.</p>"
  },
  {
   "id": "s1",
   "title": "The genetic code and mRNA",
   "html": "<p>Properties: <strong>triplet</strong>, <strong>universal</strong> with exceptions, <strong>degenerate</strong> (several codons per amino acid), <strong>non-overlapping</strong>, with <strong>stop codons</strong> that end translation.</p><table><thead><tr><th>Exception</th><th>Codon</th><th>Universal meaning</th><th>Modified meaning</th></tr></thead><tbody><tr><td>Human mitochondria</td><td>UGA</td><td>Stop</td><td>Tryptophan</td></tr><tr><td>Human mitochondria</td><td>AUA</td><td>Isoleucine</td><td>Methionine (can also start translation)</td></tr><tr><td>Ciliates (protozoa)</td><td>UAA, UAG</td><td>Stop</td><td>Glutamine</td></tr></tbody></table><p><strong>Reading frame</strong>: mRNA is read in groups of 3, so each strand has <strong>3 possible frames</strong>; the start point sets the frame. An <strong>open reading frame (ORF)</strong> is continuous codons from start to stop. A <strong>frameshift</strong> (insertion or deletion of 1-2 nt) alters every downstream codon and gives an abnormal protein (cystic fibrosis, Tay-Sachs disease).</p><table><thead><tr><th>mRNA element</th><th>Role</th></tr></thead><tbody><tr><td>5′ cap</td><td>Protects the mRNA, aids ribosome binding</td></tr><tr><td>5′ UTR</td><td>Regulates translation initiation</td></tr><tr><td>Coding sequence (CDS)</td><td>Series of codons specifying amino acids</td></tr><tr><td>3′ UTR</td><td>Stability, localisation, translation efficiency</td></tr><tr><td>Poly(A) tail</td><td>Protects the mRNA, aids export and translation</td></tr></tbody></table>"
  },
  {
   "id": "s2",
   "title": "tRNA, synthetases, ribosomes and wobble",
   "html": "<p><strong>tRNA</strong> is the adaptor between codon and amino acid: 70-95 nt with many modified bases, about 50% paired. Its 2D <strong>cloverleaf</strong> has a 5′ phosphate, DHU loop, <strong>anticodon loop</strong>, TΨC loop and the <strong>CCA 3′ end</strong> where the amino acid attaches; in 3D it is <strong>L-shaped</strong>. Each tRNA has a unique anticodon and carries only its cognate amino acid. The mRNA codon (5′→3′) pairs antiparallel with the anticodon (3′→5′).</p><p><strong>Aminoacyl-tRNA synthetases</strong> charge tRNAs, each enzyme specific for one amino acid and its tRNA: amino acid + ATP → <strong>aminoacyl-adenylate</strong>, then transfer to the 3′ end of the tRNA. This ensures the correct amino acid is incorporated.</p><table><thead><tr><th>Ribosome feature</th><th>Detail</th></tr></thead><tbody><tr><td>Subunits</td><td>40S (small) + 60S (large) = 80S</td></tr><tr><td>Composition</td><td>About 60% rRNA, 40% protein; rRNA catalyses, decodes and forms the backbone, proteins stabilise and help assembly</td></tr><tr><td>Location and assembly</td><td>Free in the cytosol or on the RER; subunits assembled in the nucleolus and exported</td></tr><tr><td>Small subunit rRNA</td><td>Accurate decoding of codons at the A site</td></tr><tr><td>Large subunit rRNA</td><td>Peptidyl transferase, a ribozyme (not a protein)</td></tr><tr><td>A site (aminoacyl)</td><td>Entry of the charged tRNA</td></tr><tr><td>P site (peptidyl)</td><td>Holds the tRNA with the growing chain</td></tr><tr><td>E site (exit)</td><td>Holds the empty tRNA before it leaves</td></tr></tbody></table><p><strong>Wobble</strong>: flexibility at the <strong>third codon base</strong> (for example G-U pairing) lets one tRNA read several codons and explains the degeneracy of the code.</p>"
  },
  {
   "id": "s3",
   "title": "Initiation, elongation, termination",
   "html": "<p><strong>Initiation</strong> (eIF = eukaryotic initiation factor):</p><ol><li><strong>43S complex</strong>: eIF1, 1A, 3 and 5 bind the 40S and block premature tRNA and 60S binding; <strong>eIF2-GTP</strong> delivers the initiator <strong>Met-tRNAi</strong> to the P site.</li><li><strong>mRNA activation</strong>: <strong>eIF4E</strong> binds the cap, <strong>eIF4G</strong> scaffolds eIF4E, eIF4A and the mRNA, <strong>eIF4A/B</strong> helicase unwinds 5′ UTR structure; eIF4G-eIF3 contact recruits the 43S, giving the <strong>48S</strong>.</li><li><strong>Scanning</strong> 5′→3′ to the first <strong>AUG</strong> in a <strong>Kozak</strong> context; correct pairing changes conformation, eIF1 is released, eIF2 hydrolyses GTP and leaves as eIF2-GDP.</li><li><strong>eIF5B-GTP</strong> promotes 60S joining; its GTP hydrolysis releases the remaining factors, leaving the <strong>80S</strong> complex with Met-tRNAi in the P site.</li></ol><table><thead><tr><th>Elongation step</th><th>What happens</th></tr></thead><tbody><tr><td>aa-tRNA delivery</td><td><strong>eEF1A-GTP</strong>-aa-tRNA docks in the A site; correct codon pairing triggers GTP hydrolysis, eEF1A-GDP leaves; a major fidelity checkpoint</td></tr><tr><td>Peptidyl transferase</td><td>In the large subunit (rRNA ribozyme), the A-site amino group attacks the P-site ester bond; the chain passes to the A-site tRNA and the P-site tRNA is deacylated</td></tr><tr><td>Translocation</td><td>Driven by <strong>eEF2-GTP</strong>: ribosome advances one codon (3 nt); A-site tRNA to P site, P-site tRNA to E site, via hybrid states that keep the frame</td></tr></tbody></table><p><strong>Termination</strong>: stop codons <strong>UAA, UAG, UGA</strong>, all recognised by <strong>eRF1</strong>; <strong>eRF3-GTP</strong> escorts eRF1 and hydrolyses GTP on recognition; the <strong>GGQ</strong> motif of eRF1 enters the peptidyl transferase centre and releases the peptide; eRF1 with <strong>Rli1</strong> stimulates subunit dissociation and release of tRNA and mRNA.</p><p><strong>Polysomes</strong>: many ribosomes translate one mRNA at once, giving many protein copies quickly.</p>"
  },
  {
   "id": "s4",
   "title": "Localisation and regulation",
   "html": "<p><strong>Free ribosomes</strong> make cytosolic, nuclear and mitochondrial proteins. <strong>ER-bound ribosomes</strong> make <strong>secreted and membrane</strong> proteins: the <strong>signal peptide</strong> is recognised by the <strong>signal recognition particle (SRP)</strong>, which guides the ribosome to the RER for co-translational translocation into the lumen or membrane.</p><p>Gene expression is regulated at four levels: transcriptional (DNA-binding proteins), post-transcriptional (RNA-binding proteins), translational and post-translational. <strong>Translational control</strong> acts at initiation (eIF2 phosphorylation, eIF4E availability); eIF2 phosphorylation is global, other controls are specific to individual mRNAs. <strong>RNA interference</strong> uses small RNAs: <strong>miRNA</strong> has partial complementarity and represses or destabilises; <strong>siRNA</strong> has perfect complementarity and cleaves the mRNA. <strong>Post-translational control</strong> includes chaperones (folding, stability, membrane targeting), modifications for degradation and localisation, chemical groups (activity, interactions, stability) and proteolytic cleavage that activates precursors.</p>"
  }
 ],
 "exam": [
  "Codon = 3 nt; 64 codons → 20 amino acids.",
  "Code: triplet, universal (not mitochondria, ciliates), degenerate, non-overlapping.",
  "Mitochondria: UGA = Trp, AUA = Met.",
  "Frameshift (1-2 nt indel) alters all downstream codons.",
  "tRNA: cloverleaf, anticodon, CCA 3′ end; L-shape in 3D.",
  "Aminoacyl-tRNA synthetases charge tRNAs using ATP.",
  "Ribosome 80S = 40S + 60S; rRNA is the peptidyl transferase.",
  "A (aminoacyl), P (peptidyl), E (exit) sites.",
  "Wobble at the 3rd codon base explains degeneracy.",
  "Initiation: eIF2-GTP + Met-tRNAi, eIF4E cap, scanning to AUG (Kozak), eIF5B joins 60S.",
  "Elongation: eEF1A-GTP delivers, eEF2-GTP translocates.",
  "Termination: UAA, UAG, UGA; eRF1 (GGQ) + eRF3.",
  "SRP targets signal peptides to the RER."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "The ribosome during elongation",
   "caption": "A, P and E sites and one elongation cycle. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"720\" y1=\"70\" x2=\"280\" y2=\"200\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"380\" y1=\"100\" x2=\"380\" y2=\"170\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"480\" y1=\"200\" x2=\"520\" y2=\"200\"/>",
   "parts": {
    "a": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"520\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "A site: incoming",
      "aminoacyl-tRNA (eEF1A-GTP)"
     ],
     "lx": 620,
     "ly": 68
    },
    "p": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"280\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "P site: tRNA with",
      "growing peptide"
     ],
     "lx": 380,
     "ly": 68
    },
    "e": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"40\" y=\"40\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "E site: empty",
      "tRNA exits"
     ],
     "lx": 140,
     "ly": 68
    },
    "ptc": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"280\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Peptidyl transferase",
      "(60S rRNA ribozyme)"
     ],
     "lx": 380,
     "ly": 198
    },
    "tl": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"520\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Translocation by",
      "eEF2-GTP: 1 codon"
     ],
     "lx": 620,
     "ly": 198
    },
    "stop": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"40\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Stop codon: eRF1",
      "(GGQ) + eRF3-GTP"
     ],
     "lx": 140,
     "ly": 198
    }
   },
   "arrows": {
    "a": [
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
    "p": [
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
    "e": [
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
    "ptc": [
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
    "tl": [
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
    ],
    "stop": [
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
    ]
   }
  },
  "mindmap": {
   "root": "Translation",
   "branches": [
    [
     "Genetic code",
     [
      "Triplet, 64 codons",
      "Degenerate, universal*",
      "Mitochondria: UGA = Trp",
      "Frameshift"
     ]
    ],
    [
     "Players",
     [
      "mRNA: cap, UTRs, CDS, tail",
      "tRNA: anticodon, CCA",
      "Synthetases (ATP)",
      "Ribosome 80S: A, P, E"
     ]
    ],
    [
     "Initiation",
     [
      "eIF2-GTP + Met-tRNAi",
      "eIF4E cap, scanning",
      "Kozak AUG",
      "eIF5B → 80S"
     ]
    ],
    [
     "Elongation",
     [
      "eEF1A-GTP delivery",
      "Peptidyl transferase (rRNA)",
      "eEF2-GTP translocation"
     ]
    ],
    [
     "Termination",
     [
      "UAA, UAG, UGA",
      "eRF1 (GGQ) + eRF3"
     ]
    ],
    [
     "Localisation",
     [
      "Free ribosomes",
      "SRP → RER"
     ]
    ]
   ]
  }
 },
 "mcqs": [
  {
   "q": "With 4 different bases read in groups of three, how many different codons can be formed?",
   "options": [
    "12",
    "20",
    "64",
    "16"
   ],
   "answer": 2,
   "why": "Each of the 3 positions can hold any of 4 bases, so 4 x 4 x 4 = 64 codons, which encode 20 amino acids plus stop signals.",
   "notes": [
    "12 is 4 times 3; the number of triplets is 4 to the power 3.",
    "20 is the number of amino acids, not of codons; several codons share one amino acid.",
    "",
    "16 is 4 squared, the number of two-base words, too few for 20 amino acids."
   ],
   "tags": [
    "genetic code - number of codons"
   ],
   "level": "application",
   "sec": "s0",
   "miss": [
    "add-not-power",
    "codons-equal-aa",
    null,
    "doublet-count"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-translation/05.webp",
     "lec": "Gene expression: translation",
     "n": 5
    }
   ],
   "followUps": {}
  },
  {
   "q": "The genetic code is:",
   "options": [
    "Identical in human mitochondria",
    "Degenerate",
    "Overlapping",
    "Ended by stop codons",
    "Read in triplets"
   ],
   "answers": [
    1,
    3,
    4
   ],
   "multi": true,
   "why": "The code is a triplet code, universal with exceptions in mitochondria and protozoa, degenerate, non-overlapping, and ends translation at stop codons.",
   "notes": [
    "Human mitochondria read UGA as tryptophan and AUA as methionine.",
    "",
    "The code is non-overlapping: each base belongs to one codon only.",
    "",
    ""
   ],
   "tags": [
    "genetic code - properties"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "code-strictly-universal",
    null,
    "code-overlapping",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-translation/06.webp",
     "lec": "Gene expression: translation",
     "n": 6
    }
   ],
   "followUps": {}
  },
  {
   "q": "The genetic code is called degenerate because:",
   "options": [
    "Its meaning differs between some species",
    "One codon specifies several amino acids",
    "Neighbouring codons share some bases",
    "Several codons specify one amino acid"
   ],
   "answer": 3,
   "why": "Degeneracy means redundancy: 64 codons for 20 amino acids, so most amino acids have several codons. Wobble at the third codon base explains it.",
   "notes": [
    "Differences in mitochondria and ciliates are exceptions to universality, not degeneracy.",
    "Each codon has one meaning; it is the amino acids that have several codons.",
    "Codons do not share bases: the code is non-overlapping.",
    ""
   ],
   "tags": [
    "genetic code - degeneracy"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "degeneracy-universality",
    "degeneracy-reversed",
    "degeneracy-overlap",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-translation/06.webp",
     "lec": "Gene expression: translation",
     "n": 6
    },
    {
     "src": "files/slides/genetics1-translation/19.webp",
     "lec": "Gene expression: translation",
     "n": 19
    }
   ],
   "followUps": {}
  },
  {
   "q": "In a ciliate gene, an in-frame UAG codon inside the coding sequence is read as:",
   "options": [
    "Glutamine",
    "Tryptophan",
    "Methionine",
    "A stop signal"
   ],
   "answer": 0,
   "why": "Ciliates, which are protozoa, use a modified code in which the universal stop codons UAA and UAG code for glutamine.",
   "notes": [
    "",
    "Tryptophan is the mitochondrial reading of UGA, not the ciliate reading of UAG.",
    "Methionine is the mitochondrial reading of AUA.",
    "UAG is a stop codon in the universal code, but ciliates read UAA and UAG as glutamine."
   ],
   "tags": [
    "genetic code - ciliate exception"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    null,
    "ciliate-trp",
    "ciliate-met",
    "ciliate-stop"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-translation/07.webp",
     "lec": "Gene expression: translation",
     "n": 7
    }
   ],
   "followUps": {}
  },
  {
   "q": "In human mitochondria:",
   "options": [
    "UGA codes for tryptophan",
    "UGA stops translation",
    "UAA codes for glutamine",
    "AUA can serve as a start codon",
    "AUA codes for methionine"
   ],
   "answers": [
    0,
    3,
    4
   ],
   "multi": true,
   "why": "The human mitochondrial code reassigns UGA from stop to tryptophan and AUA from isoleucine to methionine, so AUA can also start translation.",
   "notes": [
    "",
    "UGA is a stop codon in the universal code, but mitochondria read it as tryptophan.",
    "UAA read as glutamine is the ciliate exception, not the mitochondrial one.",
    "",
    ""
   ],
   "tags": [
    "genetic code - mitochondrial exception"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    "mito-uga-stop",
    "mito-ciliate-swap",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-translation/07.webp",
     "lec": "Gene expression: translation",
     "n": 7
    }
   ],
   "followUps": {}
  },
  {
   "q": "How many reading frames are possible on one strand of mRNA?",
   "options": [
    "2",
    "3",
    "1",
    "6"
   ],
   "answer": 1,
   "why": "Codons are read in groups of 3, so reading can start at the first, second or third base, giving 3 frames per strand; a fourth start point repeats the first frame.",
   "notes": [
    "There are three frames per strand, one for each possible start position within a codon.",
    "",
    "Starting at base 1, 2 or 3 gives three different frames; the start point sets which one is used.",
    "Six frames count both strands of a DNA duplex; one mRNA strand has three."
   ],
   "tags": [
    "reading frame - number"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "two-frames",
    null,
    "one-frame",
    "six-frames-strand"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-translation/08.webp",
     "lec": "Gene expression: translation",
     "n": 8
    }
   ]
  },
  {
   "q": "An mRNA reads 5'-AUG GCA UUC GAA-3'. One G is inserted right after the AUG. The second codon now reads:",
   "options": [
    "GCA",
    "GGG",
    "CAU",
    "GGC"
   ],
   "answer": 3,
   "why": "The new sequence is AUG G GC AUU CGA A, read as AUG GGC AUU CGA: a 1-nucleotide insertion shifts the reading frame, so every codon downstream changes.",
   "notes": [
    "GCA is the original second codon; the insertion pushes every base after it one place along.",
    "GGG would need two extra Gs; the new frame reads the inserted G followed by G and C.",
    "CAU is what a deletion of the first G of GCA would give, not an insertion.",
    ""
   ],
   "tags": [
    "frameshift - insertion effect on codons"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "insertion-no-shift",
    "insertion-two-bases",
    "insertion-vs-deletion",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-translation/11.webp",
     "lec": "Gene expression: translation",
     "n": 11
    }
   ],
   "followUps": {}
  },
  {
   "q": "In a mature eukaryotic mRNA:",
   "options": [
    "The 5' cap aids ribosome binding",
    "The 3' UTR regulates stability and localisation",
    "The poly-A tail encodes the last amino acids",
    "The 5' UTR regulates translation initiation",
    "The coding sequence lies before the 5' UTR"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "The mRNA runs 5' cap, 5' UTR, coding sequence, 3' UTR, poly-A tail. The cap protects and aids ribosome binding; the 5' UTR regulates initiation; the 3' UTR regulates stability, localisation and efficiency; the tail protects and aids export and translation.",
   "notes": [
    "",
    "",
    "The poly-A tail is not translated; it protects the mRNA and aids export and translation.",
    "",
    "The order is 5' cap, 5' UTR, coding sequence, 3' UTR, poly-A tail."
   ],
   "tags": [
    "mRNA structure - regions and roles"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    null,
    "polya-coding",
    null,
    "cds-position"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-translation/10.webp",
     "lec": "Gene expression: translation",
     "n": 10
    }
   ]
  },
  {
   "q": "The amino acid is attached to the tRNA at the:",
   "options": [
    "Anticodon loop",
    "5' phosphate",
    "CCA 3' end",
    "DHU loop"
   ],
   "answer": 2,
   "why": "The CCA sequence at the 3' end of every tRNA is the amino acid attachment site; the aminoacyl-tRNA synthetase transfers the amino acid there.",
   "notes": [
    "The anticodon loop pairs with the codon; the amino acid sits at the opposite end.",
    "The amino acid is linked to the 3' end, not the 5' phosphate.",
    "",
    "The DHU loop is a structural loop of the cloverleaf, not the attachment site."
   ],
   "tags": [
    "tRNA - amino acid attachment site"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "aa-at-anticodon",
    "aa-at-5prime",
    null,
    "aa-at-dhu"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-translation/12.webp",
     "lec": "Gene expression: translation",
     "n": 12
    }
   ],
   "followUps": {}
  },
  {
   "q": "An aminoacyl-tRNA synthetase first activates its amino acid by forming:",
   "options": [
    "An aminoacyl-adenylate from ATP",
    "A peptidyl-tRNA from GTP",
    "An aminoacyl-guanylate from GTP",
    "A free amino acid ester on mRNA"
   ],
   "answer": 0,
   "why": "Amino acid + ATP gives aminoacyl-adenylate; the enzyme then transfers the amino acid to the 3' end of its specific tRNA, which ensures the correct amino acid is incorporated.",
   "notes": [
    "",
    "A peptidyl-tRNA forms on the ribosome after peptide bond formation, not during charging.",
    "Charging uses ATP; GTP is used by the initiation, elongation and release factors.",
    "The amino acid is transferred to the 3' end of the tRNA, never to the mRNA."
   ],
   "tags": [
    "aminoacyl-tRNA synthetase - activation"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "charging-peptidyl",
    "charging-gtp",
    "charging-mrna"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-translation/14.webp",
     "lec": "Gene expression: translation",
     "n": 14
    }
   ],
   "followUps": {}
  },
  {
   "q": "A codon reads 5'-GCA-3'. The anticodon that pairs with it, written 5' to 3', is:",
   "options": [
    "TGC",
    "UGC",
    "GCA",
    "CGU"
   ],
   "answer": 1,
   "why": "Codon 5' to 3' pairs antiparallel with anticodon 3' to 5': G-C, C-G, A-U gives 3'-CGU-5', which written 5' to 3' is UGC.",
   "notes": [
    "tRNA is RNA and uses uracil, not thymine.",
    "",
    "The anticodon is complementary to the codon, not identical to it.",
    "CGU is the anticodon read 3' to 5'; written 5' to 3' it is UGC."
   ],
   "tags": [
    "codon-anticodon pairing - antiparallel"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "anticodon-thymine",
    null,
    "anticodon-identical",
    "anticodon-direction"
   ],
   "followUps": {}
  },
  {
   "q": "The eukaryotic ribosome is built from:",
   "options": [
    "A 30S and a 60S subunit forming 80S",
    "A 30S and a 50S subunit forming 70S",
    "A 40S and a 60S subunit forming 100S",
    "A 40S and a 60S subunit forming 80S"
   ],
   "answer": 3,
   "why": "Eukaryotic ribosomes have a small 40S subunit and a large 60S subunit that form the 80S ribosome.",
   "notes": [
    "The eukaryotic small subunit is 40S, not 30S.",
    "30S + 50S = 70S is the bacterial ribosome, not the eukaryotic one.",
    "Svedberg units are not additive: 40S + 60S give an 80S ribosome.",
    ""
   ],
   "tags": [
    "ribosome - subunits"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "ribosome-mixed",
    "ribosome-bacterial",
    "ribosome-s-additive",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-translation/16.webp",
     "lec": "Gene expression: translation",
     "n": 16
    }
   ],
   "followUps": {}
  },
  {
   "q": "Eukaryotic ribosomes:",
   "options": [
    "Have subunits assembled in the nucleolus",
    "Use ribosomal proteins to catalyse peptide bonds",
    "Are free in the cytosol or bound to the RER",
    "Are about 60% rRNA and 40% protein",
    "Are about 40% rRNA and 60% protein"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "Ribosomes are about 60% rRNA and 40% protein; rRNA catalyses, decodes and forms the backbone, proteins stabilise. Subunits are assembled in the nucleolus, exported, and work free in the cytosol or on the RER.",
   "notes": [
    "",
    "Peptide bonds are catalysed by large-subunit rRNA, a ribozyme; ribosomal proteins stabilise and support.",
    "",
    "",
    "The proportions are reversed: about 60% rRNA and 40% protein."
   ],
   "tags": [
    "ribosome - composition and location"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "ribosome-protein-catalysis",
    null,
    null,
    "ribosome-composition"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-translation/16.webp",
     "lec": "Gene expression: translation",
     "n": 16
    },
    {
     "src": "files/slides/genetics1-translation/17.webp",
     "lec": "Gene expression: translation",
     "n": 17
    }
   ],
   "followUps": {}
  },
  {
   "q": "The wobble hypothesis states that:",
   "options": [
    "Pairing at the third codon base is flexible",
    "Pairing at the first codon base is flexible",
    "Pairing at the second codon base is flexible",
    "Each codon can carry several amino acids"
   ],
   "answer": 0,
   "why": "Wobble is flexibility at the third codon base, for example G-U pairing, so one tRNA can recognise several codons; this explains the degeneracy of the code.",
   "notes": [
    "",
    "The first two codon bases pair strictly; flexibility is at the third.",
    "The second base pairs strictly; flexibility is at the third.",
    "Wobble lets one tRNA read several codons; it does not give a codon several meanings."
   ],
   "tags": [
    "wobble - position"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "wobble-first",
    "wobble-second",
    "wobble-ambiguity"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-translation/19.webp",
     "lec": "Gene expression: translation",
     "n": 19
    }
   ],
   "followUps": {}
  },
  {
   "q": "The 43S pre-initiation complex contains:",
   "options": [
    "eIF1, eIF1A, eIF3 and eIF5",
    "eIF5B-GTP",
    "eIF2-GTP carrying Met-tRNAi",
    "The 60S subunit",
    "The 40S subunit"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "eIF1, eIF1A, eIF3 and eIF5 bind the 40S and block premature 60S binding; eIF2-GTP delivers the initiator Met-tRNAi to the P site, forming the 43S pre-initiation complex.",
   "notes": [
    "",
    "eIF5B-GTP acts at the last step, bringing in the 60S to form the 80S.",
    "",
    "The 60S joins only after start-codon recognition; eIF1, 1A, 3 and 5 block its early binding.",
    ""
   ],
   "tags": [
    "initiation - 43S complex"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "43s-eif5b",
    null,
    "43s-60s",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-translation/20.webp",
     "lec": "Gene expression: translation",
     "n": 20
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which initiation factor binds the 5' cap of the mRNA?",
   "options": [
    "eIF2",
    "eIF4G",
    "eIF4E",
    "eIF4A"
   ],
   "answer": 2,
   "why": "eIF4E binds the 5' cap; eIF4G scaffolds eIF4E, eIF4A and the mRNA, and its contact with eIF3 recruits the 43S complex to form the 48S.",
   "notes": [
    "eIF2-GTP delivers the initiator Met-tRNAi to the 40S.",
    "eIF4G is the scaffold linking eIF4E, eIF4A and the mRNA, and binds eIF3.",
    "",
    "eIF4A, with eIF4B, is the helicase that unwinds the 5' UTR."
   ],
   "tags": [
    "initiation - cap binding"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "eif2-cap",
    "eif4g-cap",
    null,
    "eif4a-cap"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-translation/20.webp",
     "lec": "Gene expression: translation",
     "n": 20
    }
   ],
   "followUps": {}
  },
  {
   "q": "During start-codon selection in eukaryotes:",
   "options": [
    "Correct pairing leads eIF2 to hydrolyse its GTP",
    "The AUG is recognised in a Kozak context",
    "The 40S binds a Shine-Dalgarno sequence",
    "The 48S complex scans 3' to 5' from the tail",
    "The 48S complex scans 5' to 3' for the first AUG"
   ],
   "answers": [
    0,
    1,
    4
   ],
   "multi": true,
   "why": "The 48S complex scans 5' to 3' for the first AUG in a Kozak context; correct codon-anticodon pairing changes its conformation, eIF1 is released, eIF2 hydrolyses GTP and leaves as eIF2-GDP.",
   "notes": [
    "",
    "",
    "Shine-Dalgarno is the bacterial ribosome-binding sequence; eukaryotic 48S complexes scan from the cap.",
    "Scanning starts at the cap and runs 5' to 3'.",
    ""
   ],
   "tags": [
    "initiation - scanning and AUG recognition"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    null,
    "shine-dalgarno-euk",
    "scan-direction",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-translation/21.webp",
     "lec": "Gene expression: translation",
     "n": 21
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which factor promotes joining of the 60S subunit to complete the 80S initiation complex?",
   "options": [
    "eIF2-GTP",
    "eIF5B-GTP",
    "eEF2-GTP",
    "eRF3-GTP"
   ],
   "answer": 1,
   "why": "eIF5B-GTP binds and promotes 60S association; its GTP hydrolysis releases the remaining factors, leaving the 80S complex with Met-tRNAi in the P site.",
   "notes": [
    "eIF2-GTP delivers Met-tRNAi and leaves as eIF2-GDP before the 60S joins.",
    "",
    "eEF2-GTP drives translocation during elongation.",
    "eRF3-GTP escorts eRF1 at termination."
   ],
   "tags": [
    "initiation - 60S joining"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "eif2-joining",
    null,
    "eef2-joining",
    "erf3-joining"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-translation/21.webp",
     "lec": "Gene expression: translation",
     "n": 21
    }
   ],
   "followUps": {}
  },
  {
   "q": "In elongation, each aminoacyl-tRNA reaches the A site as a ternary complex with:",
   "options": [
    "eIF2-GTP",
    "eEF2-GTP",
    "eRF3-GTP",
    "eEF1A-GTP"
   ],
   "answer": 3,
   "why": "eEF1A-GTP-aa-tRNA docks in the A site; correct codon-anticodon pairing triggers GTP hydrolysis, eEF1A-GDP leaves and the tRNA is accommodated: a major fidelity checkpoint.",
   "notes": [
    "eIF2-GTP brings only the initiator Met-tRNAi, to the P site.",
    "eEF2-GTP moves the ribosome one codon; it does not bring tRNAs.",
    "eRF3-GTP escorts the release factor eRF1 at a stop codon.",
    ""
   ],
   "tags": [
    "elongation - aminoacyl-tRNA delivery"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "eif2-delivery",
    "eef2-delivery",
    "erf3-delivery",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-translation/22.webp",
     "lec": "Gene expression: translation",
     "n": 22
    }
   ]
  },
  {
   "q": "The peptidyl transferase reaction:",
   "options": [
    "Takes place in the large subunit",
    "Is catalysed by rRNA acting as a ribozyme",
    "Moves the chain onto the tRNA in the A site",
    "Moves the chain onto the tRNA in the E site",
    "Is powered by eEF2-GTP hydrolysis"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "In the large subunit, rRNA catalyses the attack of the A-site amino group on the P-site ester bond; the chain passes to the A-site tRNA and the P-site tRNA is left deacylated.",
   "notes": [
    "",
    "",
    "",
    "The chain goes onto the A-site tRNA; the E site holds the empty tRNA leaving.",
    "eEF2-GTP powers translocation, the step after peptide bond formation."
   ],
   "tags": [
    "elongation - peptidyl transferase"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    null,
    null,
    "ptc-e-site",
    "ptc-eef2"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-translation/17.webp",
     "lec": "Gene expression: translation",
     "n": 17
    },
    {
     "src": "files/slides/genetics1-translation/23.webp",
     "lec": "Gene expression: translation",
     "n": 23
    }
   ],
   "followUps": {}
  },
  {
   "q": "During translocation:",
   "options": [
    "The ribosome advances by one codon",
    "The ribosome advances by one nucleotide",
    "The movement is driven by eEF2-GTP",
    "The P-site tRNA moves to the E site",
    "The A-site tRNA moves to the E site"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "The ribosome moves one codon, which is 3 nucleotides of mRNA: the A-site tRNA with the peptide goes to the P site and the deacylated P-site tRNA to the E site, through hybrid states that keep the frame. The step is driven by eEF2-GTP.",
   "notes": [
    "",
    "Moving one nucleotide would change the reading frame; the ribosome moves 3 nucleotides.",
    "",
    "",
    "The A-site tRNA, carrying the nascent peptide, moves to the P site."
   ],
   "tags": [
    "elongation - translocation"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    "translocation-step",
    null,
    null,
    "translocation-skip"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-translation/23.webp",
     "lec": "Gene expression: translation",
     "n": 23
    }
   ],
   "followUps": {}
  },
  {
   "q": "A toxin inactivates eEF2. Which step of protein synthesis stops?",
   "options": [
    "Translocation of the ribosome",
    "Delivery of aminoacyl-tRNA",
    "Recognition of the stop codon",
    "Binding of the 5' cap"
   ],
   "answer": 0,
   "why": "eEF2-GTP drives translocation; without it the ribosome cannot advance to the next codon, so elongation halts after the first peptide bond.",
   "notes": [
    "",
    "Aminoacyl-tRNA delivery depends on eEF1A-GTP.",
    "Stop codons are recognised by eRF1, escorted by eRF3-GTP.",
    "The cap is bound by eIF4E during initiation."
   ],
   "tags": [
    "elongation - eEF2 role"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    null,
    "eef2-delivery-step",
    "eef2-termination",
    "eef2-cap"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-translation/23.webp",
     "lec": "Gene expression: translation",
     "n": 23
    }
   ],
   "followUps": {}
  },
  {
   "q": "An mRNA coding sequence reads 5'-AUG UUU GGC UAG CCA-3'. How many amino acids does the peptide contain?",
   "options": [
    "2",
    "4",
    "3",
    "5"
   ],
   "answer": 2,
   "why": "AUG, UUU and GGC give 3 amino acids; UAG is one of the three stop codons, UAA, UAG and UGA, so translation ends there and CCA is not read.",
   "notes": [
    "The start codon AUG codes methionine, the first amino acid.",
    "UAG is a stop codon: it codes no amino acid.",
    "",
    "Translation ends at UAG; the codon after it is never read."
   ],
   "tags": [
    "stop codons - peptide length"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "met-not-counted",
    "stop-as-aa",
    null,
    "read-past-stop"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-translation/24.webp",
     "lec": "Gene expression: translation",
     "n": 24
    }
   ],
   "followUps": {}
  },
  {
   "q": "Translation termination in eukaryotes involves:",
   "options": [
    "A tRNA whose anticodon pairs with the stop codon",
    "The GGQ motif of eRF1 entering the PTC",
    "eRF3-GTP escorting eRF1 to the ribosome",
    "eIF5B-GTP releasing the finished peptide",
    "eRF1 recognising all three stop codons"
   ],
   "answers": [
    1,
    2,
    4
   ],
   "multi": true,
   "why": "eRF1 recognises UAA, UAG and UGA; eRF3-GTP escorts it and hydrolyses GTP on recognition; eRF1's GGQ motif enters the peptidyl transferase centre and releases the peptide; eRF1 with Rli1 then dissociates the subunits.",
   "notes": [
    "No tRNA reads stop codons; a protein release factor, eRF1, recognises them.",
    "",
    "",
    "eIF5B-GTP joins the 60S at initiation; the peptide is released by eRF1.",
    ""
   ],
   "tags": [
    "termination - release factors"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "stop-trna",
    null,
    null,
    "release-eif5b",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-translation/24.webp",
     "lec": "Gene expression: translation",
     "n": 24
    }
   ],
   "followUps": {}
  },
  {
   "q": "A polysome is:",
   "options": [
    "One ribosome translating several mRNAs",
    "Several tRNAs sharing one anticodon",
    "Several mRNAs joined by their poly-A tails",
    "Several ribosomes translating one mRNA"
   ],
   "answer": 3,
   "why": "Polysomes, or polyribosomes, are many ribosomes translating one mRNA at the same time, producing many copies of the protein quickly.",
   "notes": [
    "Each ribosome reads one mRNA; a polysome is many ribosomes on the same mRNA.",
    "A polysome is defined by ribosomes on one mRNA, not by tRNAs.",
    "The name refers to many ribosomes, not to linked mRNAs.",
    ""
   ],
   "tags": [
    "polysome - definition"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "polysome-reversed",
    "polysome-trna",
    "polysome-polya",
    null
   ],
   "followUps": {}
  },
  {
   "q": "Ribosomes bound to the rough ER synthesise:",
   "options": [
    "Membrane proteins",
    "Nuclear proteins",
    "Mitochondrial proteins",
    "Cytosolic proteins",
    "Secreted proteins"
   ],
   "answers": [
    0,
    4
   ],
   "multi": true,
   "why": "ER-bound ribosomes make secreted and membrane proteins by co-translational translocation; free ribosomes make cytosolic, nuclear and mitochondrial proteins.",
   "notes": [
    "",
    "Nuclear proteins are made on free ribosomes and imported after synthesis.",
    "Proteins sent to mitochondria are made on free ribosomes and targeted after translation.",
    "Cytosolic proteins are made on free ribosomes.",
    ""
   ],
   "tags": [
    "protein localisation - free vs ER-bound ribosomes"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    null,
    "rer-nuclear",
    "rer-mito",
    "rer-cytosolic",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-translation/28.webp",
     "lec": "Gene expression: translation",
     "n": 28
    }
   ],
   "followUps": {}
  },
  {
   "q": "Co-translational translocation of a protein into the ER depends on:",
   "options": [
    "The cap-binding factor eIF4E",
    "The signal recognition particle",
    "An aminoacyl-tRNA synthetase",
    "A molecular chaperone"
   ],
   "answer": 1,
   "why": "The signal peptide of a secreted or membrane protein is recognised by the SRP, which guides the ribosome to the RER, so the protein enters the ER lumen or membrane while it is being made.",
   "notes": [
    "eIF4E binds the mRNA cap during initiation, not the nascent peptide.",
    "",
    "Synthetases charge tRNAs; they play no part in targeting.",
    "Chaperones act on folding and stability; recognition of the signal peptide is by SRP."
   ],
   "tags": [
    "protein localisation - SRP"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    "srp-eif4e",
    null,
    "srp-synthetase",
    "srp-chaperone"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-translation/28.webp",
     "lec": "Gene expression: translation",
     "n": 28
    }
   ],
   "followUps": {}
  },
  {
   "q": "Regarding RNA interference:",
   "options": [
    "miRNA pairs with its target by partial complementarity",
    "Both act by phosphorylating eIF2",
    "miRNA pairs with its target by perfect complementarity",
    "siRNA pairs with its target by perfect complementarity",
    "siRNA leads to cleavage of the target mRNA"
   ],
   "answers": [
    0,
    3,
    4
   ],
   "multi": true,
   "why": "Small RNAs bind mRNAs to inhibit translation or cause degradation: miRNA with partial complementarity represses or destabilises; siRNA with perfect complementarity cleaves the mRNA.",
   "notes": [
    "",
    "eIF2 phosphorylation is a separate, global control of initiation.",
    "miRNA pairing is partial, leading to repression or destabilisation.",
    "",
    ""
   ],
   "tags": [
    "translational control - miRNA vs siRNA"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    null,
    "rnai-eif2",
    "mirna-perfect",
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-translation/30.webp",
     "lec": "Gene expression: translation",
     "n": 30
    }
   ]
  },
  {
   "q": "Post-translational control includes:",
   "options": [
    "Splicing of the pre-mRNA",
    "Phosphorylation of eIF2",
    "Folding by chaperones",
    "Proteolytic activation of precursors",
    "Addition of chemical groups"
   ],
   "answers": [
    2,
    3,
    4
   ],
   "multi": true,
   "why": "After synthesis, proteins are regulated by chaperones for folding and targeting, chemical groups for activity and stability, modifications for degradation and localisation, and cleavage that activates precursors.",
   "notes": [
    "Splicing acts on RNA before translation: post-transcriptional control.",
    "eIF2 phosphorylation regulates initiation itself: translational control.",
    "",
    "",
    ""
   ],
   "tags": [
    "regulation - post-translational control"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    "ptc-splicing",
    "ptc-eif2",
    null,
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-translation/31.webp",
     "lec": "Gene expression: translation",
     "n": 31
    }
   ]
  },
  {
   "q": "Name the element the arrow marks.",
   "target": "a",
   "options": [
    "E site",
    "Peptidyl transferase",
    "A site",
    "P site"
   ],
   "answer": 2,
   "why": "A site. Aminoacyl site: the charged tRNA arrives as eEF1A-GTP-aa-tRNA; correct pairing triggers GTP hydrolysis (fidelity checkpoint).",
   "notes": [
    "The E site is where the empty tRNA leaves.",
    "Peptidyl transferase is the catalytic step in the large subunit.",
    "",
    "The P site holds the tRNA with the growing chain."
   ],
   "tags": [
    "ribosome - A site"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "diagram-element",
    "diagram-element",
    null,
    "diagram-element"
   ],
   "followUps": {}
  },
  {
   "q": "Which ribosomal element does the arrow indicate?",
   "target": "p",
   "options": [
    "A site",
    "P site",
    "Translocation",
    "Peptidyl transferase"
   ],
   "answer": 1,
   "why": "P site. Peptidyl site: holds the tRNA carrying the growing chain; the initiator Met-tRNAi starts here.",
   "notes": [
    "The A site receives the incoming aminoacyl-tRNA.",
    "",
    "Translocation is the eEF2-driven shift of one codon.",
    "Peptidyl transferase is the catalytic step in the large subunit."
   ],
   "tags": [
    "ribosome - P site"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "diagram-element",
    null,
    "diagram-element",
    "diagram-element"
   ],
   "followUps": {}
  },
  {
   "q": "Identify the site the arrow points to.",
   "target": "e",
   "options": [
    "Peptidyl transferase",
    "E site",
    "Translocation",
    "P site"
   ],
   "answer": 1,
   "why": "E site. Exit site: the deacylated tRNA leaves.",
   "notes": [
    "Peptidyl transferase is the catalytic step in the large subunit.",
    "",
    "Translocation is the eEF2-driven shift of one codon.",
    "The P site holds the tRNA with the growing chain."
   ],
   "tags": [
    "ribosome - E site"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "diagram-element",
    null,
    "diagram-element",
    "diagram-element"
   ],
   "followUps": {}
  },
  {
   "q": "The arrow marks which step of the elongation cycle?",
   "target": "ptc",
   "options": [
    "Peptidyl transferase",
    "P site",
    "Translocation",
    "E site"
   ],
   "answer": 0,
   "why": "Peptidyl transferase. The A-site amino group attacks the P-site ester bond; the chain moves onto the A-site tRNA. Catalysed by rRNA.",
   "notes": [
    "",
    "The P site is a tRNA-binding site, not a catalytic step.",
    "Translocation is the eEF2-driven shift of one codon.",
    "The E site is where the empty tRNA leaves."
   ],
   "tags": [
    "elongation - peptidyl transferase"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "diagram-element",
    "diagram-element",
    "diagram-element"
   ],
   "followUps": {}
  },
  {
   "q": "What does the arrow point to in this diagram?",
   "target": "tl",
   "options": [
    "Translocation",
    "Termination",
    "Peptidyl transferase",
    "E site"
   ],
   "answer": 0,
   "why": "Translocation. eEF2-GTP moves the ribosome 3 nucleotides: A→P, P→E.",
   "notes": [
    "",
    "Termination is release of the peptide at a stop codon.",
    "Peptidyl transferase is the catalytic step in the large subunit.",
    "The E site is where the empty tRNA leaves."
   ],
   "tags": [
    "elongation - translocation"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "diagram-element",
    "diagram-element",
    "diagram-element"
   ],
   "followUps": {}
  },
  {
   "q": "Which event of translation is shown at the arrow?",
   "target": "stop",
   "options": [
    "A site",
    "Peptidyl transferase",
    "Termination",
    "E site"
   ],
   "answer": 2,
   "why": "Termination. eRF1 recognises UAA, UAG, UGA; its GGQ motif releases the peptide; eRF3-GTP escorts it; ribosome recycled.",
   "notes": [
    "The A site receives the incoming aminoacyl-tRNA.",
    "Peptidyl transferase is the catalytic step in the large subunit.",
    "",
    "The E site is where the empty tRNA leaves."
   ],
   "tags": [
    "termination - release factors"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "diagram-element",
    "diagram-element",
    null,
    "diagram-element"
   ],
   "followUps": {}
  },
  {
   "q": "A child makes a secreted protein whose signal peptide carries a mutation that stops it from being recognised; the rest of the protein is normal. Where does most of the protein end up?",
   "options": [
    "Secreted as usual, since the signal peptide is only a tag cut off later",
    "In the nucleus, since free ribosomes make the nuclear proteins",
    "In the cytosol, since SRP never brings its ribosome to the rough ER",
    "In the ER lumen, since all ribosomes are bound to the rough ER"
   ],
   "answer": 2,
   "why": "Secreted and membrane proteins are made by ribosomes bound to the rough ER. The signal peptide is recognised by the signal recognition particle, SRP, which guides the ribosome to the RER for co-translational translocation into the lumen. If SRP cannot recognise the signal, translation finishes on a free ribosome and the protein stays in the cytosol.",
   "notes": [
    "The signal peptide is what sends the protein into the secretory route; without recognition it never enters the ER.",
    "Free ribosomes do make nuclear proteins, but this protein is built for secretion; when its signal peptide is not recognised, it simply stays in the cytosol.",
    "",
    "Ribosomes are free in the cytosol or bound to the RER; they reach the ER only when SRP brings them."
   ],
   "miss": [
    "signal-peptide-dispensable",
    "free-ribosome-nucleus",
    null,
    "all-ribosomes-rer"
   ],
   "tags": [
    "clinical-case",
    "Signal peptide - SRP and the rough ER"
   ],
   "level": "application",
   "sec": "s4",
   "followUps": {
    "0": [
     {
      "q": "What does SRP do during translation?",
      "options": [
       "It recognises the stop codon in the A site and releases the finished peptide",
       "It binds the 5′ cap and recruits the small subunit",
       "It recognises the signal peptide and guides the ribosome to the rough ER",
       "It folds the finished protein in the cytosol"
      ],
      "answer": 2,
      "why": "SRP recognises the signal peptide of a protein being made and brings the ribosome to the rough ER, where the protein enters the lumen or membrane as it is translated.",
      "notes": [
       "Stop codons are recognised by eRF1.",
       "The cap is bound by eIF4E.",
       "",
       "Folding is the work of chaperones, a post-translational control."
      ],
      "tags": [
       "Signal recognition particle"
      ],
      "level": "application"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/genetics1-translation/28.webp",
     "lec": "Gene expression: translation",
     "n": 28
    }
   ]
  },
  {
   "q": "In an experiment, a mutant aminoacyl-tRNA synthetase attaches alanine to a tRNA whose anticodon pairs with cysteine codons. When this charged tRNA reaches the ribosome, what happens at the cysteine codons?",
   "options": [
    "Cysteine is built in, since the ribosome checks the amino acid as well as the anticodon",
    "The tRNA is turned away, since eEF1A checks the amino acid it carries",
    "Translation stops there, since eRF1 detects the wrong amino acid",
    "Alanine is built in, since the ribosome checks only codon-anticodon pairing",
    "Alanine is built in, then removed by the peptidyl transferase"
   ],
   "answer": 3,
   "why": "Each aminoacyl-tRNA synthetase is specific for one amino acid and its tRNA, and that is what ensures the correct amino acid is incorporated. At the ribosome, decoding is codon-anticodon pairing: the small subunit rRNA checks the pairing at the A site, and correct pairing triggers GTP hydrolysis by eEF1A. Neither checks which amino acid the tRNA carries, so alanine is built in wherever a cysteine codon is read.",
   "notes": [
    "The ribosome reads the anticodon, not the amino acid; the synthetase is the step that matches amino acid to tRNA.",
    "eEF1A's checkpoint is correct codon pairing, which this tRNA passes.",
    "eRF1 recognises the three stop codons, not wrong amino acids.",
    "",
    "The peptidyl transferase forms peptide bonds; it does not remove wrong amino acids."
   ],
   "miss": [
    "ribosome-reads-amino-acid",
    "eef1a-checks-amino-acid",
    "erf1-checks-amino-acid",
    null,
    "ptc-proofreads"
   ],
   "tags": [
    "clinical-case",
    "Aminoacyl-tRNA synthetase - fidelity"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "1": [
     {
      "q": "During elongation, what makes eEF1A hydrolyse its GTP and leave the A site?",
      "options": [
       "Correct pairing of the codon with the tRNA's anticodon",
       "The arrival of a stop codon in the A site",
       "Recognition of the amino acid carried on the tRNA's 3′ end",
       "Formation of the peptide bond by the large subunit"
      ],
      "answer": 0,
      "why": "eEF1A-GTP brings the aminoacyl-tRNA to the A site; correct codon pairing triggers GTP hydrolysis and eEF1A-GDP leaves. This is a major fidelity checkpoint, but it checks pairing, not the amino acid.",
      "notes": [
       "",
       "A stop codon is met by eRF1 and eRF3, not by eEF1A.",
       "The amino acid is matched to the tRNA earlier, by the synthetase.",
       "The peptide bond forms after eEF1A has left."
      ],
      "tags": [
       "eEF1A - codon pairing checkpoint"
      ],
      "level": "application"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/genetics1-translation/18.webp",
     "lec": "Gene expression: translation",
     "n": 18
    }
   ]
  },
  {
   "q": "A laboratory copies a gene from human mitochondrial DNA and has bacteria, which use the universal code, translate it. The protein comes out much shorter than the one made in human mitochondria. What best explains this?",
   "options": [
    "AUA codons mean isoleucine in bacteria but methionine in mitochondria, which shifts the frame",
    "UGA codons inside the gene mean tryptophan in mitochondria but stop in the bacteria",
    "UAA and UAG mean glutamine in the bacteria, so translation runs past them",
    "Bacteria read mRNA in overlapping triplets, so they reach a stop sooner"
   ],
   "answer": 1,
   "why": "The code is universal with exceptions. In human mitochondria UGA codes tryptophan instead of stop, and AUA codes methionine instead of isoleucine. Read with the universal code, each in-frame UGA becomes a stop codon, so the bacterial protein ends early. A different amino acid at AUA would change one residue, not the length.",
   "notes": [
    "AUA does differ, but a changed amino acid leaves the frame and the length as they are.",
    "",
    "UAA and UAG mean glutamine in ciliates; in the universal code they are stops, and running past them would lengthen, not shorten.",
    "The code is non-overlapping in all organisms."
   ],
   "miss": [
    "aua-shortens",
    null,
    "ciliate-code-bacteria",
    "overlapping-code"
   ],
   "tags": [
    "clinical-case",
    "Mitochondrial code - UGA"
   ],
   "level": "application",
   "sec": "s1",
   "followUps": {
    "0": [
     {
      "q": "What does the codon AUA mean in human mitochondria?",
      "options": [
       "Stop",
       "Isoleucine, exactly as in the universal code",
       "Tryptophan",
       "Methionine, and it can start translation"
      ],
      "answer": 3,
      "why": "In human mitochondria AUA codes methionine, not isoleucine, and can serve as a start codon; UGA codes tryptophan instead of stop.",
      "notes": [
       "AUA is a sense codon in both codes.",
       "Isoleucine is its meaning in the universal code.",
       "Tryptophan is the mitochondrial meaning of UGA.",
       ""
      ],
      "tags": [
       "Mitochondrial code - AUA"
      ],
      "level": "application"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/genetics1-translation/07.webp",
     "lec": "Gene expression: translation",
     "n": 7
    }
   ]
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>Why 64</strong>: <strong>4 bases read in threes = 4³ = 64 codons</strong> for 20 amino acids plus stops — hence the code is <strong>degenerate</strong>. Its other properties: <strong>triplet, non-overlapping, universal with exceptions</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The exceptions to universality</strong>: in <strong>human mitochondria</strong>, <strong>UGA is tryptophan instead of stop</strong> and <strong>AUA is methionine instead of isoleucine</strong>; in <strong>ciliates</strong>, <strong>UAA and UAG code glutamine</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Frameshift against in-frame</strong>: an insertion or deletion that is <strong>not a multiple of 3</strong> shifts the reading frame and <strong>changes every codon downstream</strong>; one that <strong>is a multiple of 3</strong> only adds or removes amino acids. Each strand has <strong>three possible reading frames</strong>."
  },
  {
   "t": "note",
   "html": "<strong>tRNA by its landmarks</strong>: <strong>cloverleaf</strong> in 2D, <strong>L-shaped</strong> in 3D, with the <strong>anticodon loop</strong> and the <strong>CCA 3′ end</strong> where the amino acid attaches. The codon read <strong>5′→3′</strong> pairs <strong>antiparallel</strong> with the anticodon."
  },
  {
   "t": "note",
   "html": "<strong>Aminoacyl-tRNA synthetases are the real guarantors of the code</strong>: one enzyme per amino acid, <strong>amino acid + ATP → aminoacyl-adenylate</strong>, then transfer to the tRNA's 3′ end. <strong>The ribosome reads the anticodon, not the amino acid</strong>, so a mischarged tRNA inserts the wrong residue."
  },
  {
   "t": "note",
   "html": "<strong>The three ribosome sites</strong>: <strong>A</strong> — entry of the charged tRNA · <strong>P</strong> — holds the growing chain · <strong>E</strong> — the empty tRNA on its way out. <strong>Peptidyl transferase is in the large subunit and is a ribozyme — rRNA, not protein</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Elongation in three steps</strong>: <strong>eEF1A-GTP</strong> delivers the aa-tRNA to the A site, and correct pairing triggers GTP hydrolysis — <strong>the main fidelity checkpoint</strong> · <strong>peptidyl transfer</strong> · <strong>translocation driven by eEF2-GTP</strong>, moving the ribosome <strong>one codon</strong> on."
  },
  {
   "t": "note",
   "html": "<strong>Termination</strong>: <strong>all three stop codons — UAA, UAG, UGA — are recognised by the single factor eRF1</strong>, escorted by eRF3-GTP; eRF1's <strong>GGQ motif</strong> enters the peptidyl transferase centre and releases the peptide."
  },
  {
   "t": "note",
   "html": "<strong>Wobble</strong> is flexibility at the <strong>third codon base</strong> (G-U, for instance), which lets <strong>one tRNA read several codons</strong> — the structural explanation of the code's degeneracy."
  },
  {
   "t": "note",
   "html": "<strong>Where a protein is made decides where it goes</strong>: <strong>free</strong> ribosomes make cytosolic, nuclear and mitochondrial proteins; <strong>ER-bound</strong> ones make secreted and membrane proteins, the <strong>signal peptide</strong> being caught by the <strong>SRP</strong> for co-translational translocation. And <strong>miRNA</strong> is <strong>partially</strong> complementary and represses, while <strong>siRNA</strong> is <strong>perfectly</strong> complementary and cleaves."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Properties of the genetic code?",
   "back": "Triplet, universal (exceptions: mitochondria, ciliates), degenerate, non-overlapping, with stop codons; 64 codons for 20 amino acids."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Mitochondrial and ciliate code exceptions?",
   "back": "Mitochondria: UGA = Trp, AUA = Met. Ciliates: UAA, UAG = Gln."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "ORF and frameshift?",
   "back": "ORF: continuous codons from start to stop. Frameshift: 1-2 nt insertion/deletion changes all downstream codons (CF, Tay-Sachs)."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "tRNA structure?",
   "back": "70-95 nt; cloverleaf with DHU loop, anticodon loop, TΨC loop, CCA 3′ end; L-shaped in 3D; modified bases."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Role of aminoacyl-tRNA synthetases?",
   "back": "Charge each tRNA with its amino acid: aa + ATP → aminoacyl-adenylate → transfer to tRNA 3′ end."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Ribosome composition and sites?",
   "back": "80S = 40S (decoding) + 60S (peptidyl transferase rRNA); ~60% rRNA; A, P, E sites."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "What is wobble?",
   "back": "Flexible pairing at the codon's 3rd base (e.g. G-U), letting one tRNA read several codons."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Eukaryotic initiation steps?",
   "back": "43S (40S + eIF1/1A/3/5 + eIF2-GTP-Met-tRNAi) → eIF4E/4G/4A bind cap → 48S scans to AUG (Kozak) → eIF2 GTP hydrolysis → eIF5B joins 60S → 80S."
  },
  {
   "id": "x8",
   "type": "text",
   "front": "Elongation cycle?",
   "back": "eEF1A-GTP delivers aa-tRNA to A site → peptidyl transfer → eEF2-GTP translocation (A→P, P→E)."
  },
  {
   "id": "x9",
   "type": "text",
   "front": "Termination?",
   "back": "Stop codon (UAA/UAG/UGA) → eRF1 (GGQ) with eRF3-GTP releases peptide → Rli1 recycles subunits."
  },
  {
   "id": "x10",
   "type": "text",
   "front": "Free vs ER-bound ribosomes?",
   "back": "Free: cytosolic, nuclear, mitochondrial proteins. ER-bound: secreted and membrane proteins, targeted by SRP."
  },
  {
   "id": "img-a",
   "type": "image",
   "target": "a",
   "front": "What is at the arrow, and why does it matter?",
   "back": "A site. Aminoacyl site: the charged tRNA arrives as eEF1A-GTP-aa-tRNA; correct pairing triggers GTP hydrolysis (fidelity checkpoint)."
  },
  {
   "id": "img-p",
   "type": "image",
   "target": "p",
   "front": "What is at the arrow, and why does it matter?",
   "back": "P site. Peptidyl site: holds the tRNA carrying the growing chain; the initiator Met-tRNAi starts here."
  },
  {
   "id": "img-e",
   "type": "image",
   "target": "e",
   "front": "What is at the arrow, and why does it matter?",
   "back": "E site. Exit site: the deacylated tRNA leaves."
  },
  {
   "id": "img-ptc",
   "type": "image",
   "target": "ptc",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Peptidyl transferase. The A-site amino group attacks the P-site ester bond; the chain moves onto the A-site tRNA. Catalysed by rRNA."
  },
  {
   "id": "img-tl",
   "type": "image",
   "target": "tl",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Translocation. eEF2-GTP moves the ribosome 3 nucleotides: A→P, P→E."
  },
  {
   "id": "img-stop",
   "type": "image",
   "target": "stop",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Termination. eRF1 recognises UAA, UAG, UGA; its GGQ motif releases the peptide; eRF3-GTP escorts it; ribosome recycled."
  }
 ],
 "deeper": [
  {
   "title": "Why wobble saves tRNAs",
   "html": "<p>There are 61 sense codons, but cells need far fewer tRNAs because the third codon base pairs loosely. A tRNA with G at the matching position can read codons ending in C or U, for example. This flexibility is why many amino acids are encoded by codons differing only in the third base, and why many third-base mutations are silent.</p><p class='src'>Source: the lecture's wobble hypothesis slide.</p>"
  },
  {
   "title": "Why rRNA, not protein, makes peptide bonds",
   "html": "<p>The peptidyl transferase centre of the large subunit is built of rRNA, with no protein close enough to catalyse the reaction. The ribosome is therefore a ribozyme, which supports the idea that RNA both stored information and catalysed reactions before proteins evolved.</p><p class='src'>Source: the lecture's rRNA function slide.</p>"
  }
 ],
 "resources": [
  {
   "title": "Genetic code (NHGRI glossary)",
   "url": "https://www.genome.gov/genetics-glossary/Genetic-Code",
   "kind": "Website",
   "why": "Codons and the code table.",
   "note": ""
  },
  {
   "title": "Stages of translation (Khan Academy)",
   "url": "https://www.khanacademy.org/science/ap-biology/gene-expression-and-regulation/translation/a/the-stages-of-translation",
   "kind": "Article",
   "why": "Initiation, elongation and termination.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Genetic code (NHGRI glossary)",
   "url": "https://www.genome.gov/genetics-glossary/Genetic-Code"
  },
  {
   "name": "Stages of translation (Khan Academy)",
   "url": "https://www.khanacademy.org/science/ap-biology/gene-expression-and-regulation/translation/a/the-stages-of-translation"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 0.5,
  "target": 35,
  "styleNote": "Molecular biology exam, January 2023: a short stem ending in a colon, five options, choose all with one to three right; no item of that exam was on translation. Wrong options here swap a factor for its neighbour (eIF2 or eIF5B for eEF1A or eEF2, eIF4G or eIF4A for eIF4E), move a tRNA to the wrong ribosomal site, give a mitochondrial code exception to ciliates, or reverse a direction. Short cases give a sequence in the stem: count amino acids up to a stop codon, find the anticodon, or read the frame after an insertion."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["genetics1-mutation"] = {
 "id": "genetics1-mutation",
 "subject": "genetics1",
 "group": "Molecular genetics",
 "title": "Gene mutations",
 "sourceFile": "Chapter 7 Gene mutation.pdf (Molecular Genetics, Pr. Amal Oudghiri)",
 "sourceUrl": "https://drive.google.com/file/d/1G-7TDtGHjjqzSchmJ2hsUiaRGCFLD248/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Gene mutations, scale and frequency",
   "html": "<p><strong>Gene mutations</strong> are permanent changes in the DNA sequence of a cell that leave chromosome structure and the karyotype normal. Scale: single nucleotides to about 1 kb belong to molecular genetics; hundreds of kb to 2-5 Mb to molecular cytogenetics; whole chromosomes to cytogenetics (genome about 3 × 10⁹ bp, chromosome about 2 × 10⁸, sub-band about 2 × 10⁶, average gene about 2 × 10⁴, exon 50-1,000 bp).</p><p>Human mutation frequency is <strong>10⁻⁴ to 10⁻⁸ per gene per generation</strong>, average about <strong>10⁻⁶</strong>. The rate is higher for <strong>larger genes</strong> (more coding targets) and at <strong>hot spots</strong> such as the <strong>CpG</strong> sequence in the achondroplasia gene.</p><p><strong>Spontaneous</strong> mutations are replication errors, about <strong>1 error per 100 000 nucleotides</strong> copied: a human cell copying 3 × 10⁹ nucleotides makes about 3 × 10⁴ errors that repair must correct. <strong>Induced</strong> mutations come from physical or chemical mutagens, during or outside replication.</p>"
  },
  {
   "id": "s1",
   "title": "Germline, somatic and mosaicism",
   "html": "<table><thead><tr><th></th><th>Germline</th><th>Somatic</th></tr></thead><tbody><tr><td>Where</td><td>In gametes</td><td>In any body cell except germ cells</td></tr><tr><td>Transmission</td><td>To offspring through gametes; present in all cells of the descendant</td><td>Not inherited; affects only the individual</td></tr><tr><td>Fate</td><td>Hereditary mutation</td><td>Restricted to the mutated cell and its descendants: apoptosis, or a clone carrying the mutation</td></tr></tbody></table><p><strong>Mosaicism</strong>: cells with different genotypes coexist in one individual, from a mutation during development. Its timing sets the type: <strong>somatic mosaicism</strong> arises early in embryogenesis; <strong>germline mosaicism</strong> arises during development of the gonads.</p>"
  },
  {
   "id": "s2",
   "title": "Types of change and variants",
   "html": "<p>Genome anomalies range from <strong>gene (sequence) mutations</strong> through <strong>chromosomal</strong> structural rearrangements (deletions, duplications, inversions, translocations) to <strong>genomic</strong> changes in chromosome number. Gene mutations include deletion, duplication, insertion, substitution and interruption by rearrangement. <strong>Point mutations</strong> change one base pair; <strong>extended mutations</strong> follow major rearrangements.</p><p><strong>Substitutions</strong>: a <strong>transition</strong> swaps purine for purine (A, G) or pyrimidine for pyrimidine (C, T); a <strong>transversion</strong> swaps a purine for a pyrimidine or the reverse. Transitions are about <strong>twice as common</strong> as transversions.</p><table><thead><tr><th>Variant</th><th>Definition</th><th>Notes</th></tr></thead><tbody><tr><td>SNV / SNP</td><td>Single nucleotide substitution; SNP if above 1% frequency</td><td>May be silent, missense or nonsense</td></tr><tr><td>STR (microsatellite)</td><td>Tandem repeats of 1-4 nucleotides</td><td>Forensics, linkage, population genetics</td></tr><tr><td>VNTR (minisatellite)</td><td>Tandem repeats of 10-60 nucleotides</td><td>Highly polymorphic; historical DNA fingerprinting</td></tr><tr><td>CNV</td><td>Variation in copies of a DNA segment</td><td>Can change gene dosage</td></tr><tr><td>Hot spot</td><td>Region with higher chance of mutation</td><td>CpG islands prone to C to T transitions</td></tr></tbody></table><p>Polymorphisms are mostly non-pathogenic; a point mutation can be pathogenic or neutral depending on its location and effect on the protein.</p>"
  },
  {
   "id": "s3",
   "title": "Consequences of mutations",
   "html": "<table><thead><tr><th>Gene region</th><th>Effect</th><th>Consequence</th></tr></thead><tbody><tr><td>Coding exons</td><td>Frameshift gives a premature stop codon</td><td>Truncated, unstable or degraded protein, or dominant-negative effect</td></tr><tr><td>Promoter, regulatory</td><td>Transcription defects</td><td>Altered expression level or timing</td></tr><tr><td>Splice sites</td><td>Aberrant splicing</td><td>Exon skipping or intron retention; nonfunctional or altered protein</td></tr><tr><td>3′ UTR</td><td>mRNA instability</td><td>Lower transcript stability and less protein</td></tr></tbody></table><table><thead><tr><th>Functional class</th><th>Meaning</th></tr></thead><tbody><tr><td>Loss of function</td><td>Activity reduced or abolished</td></tr><tr><td>Gain of function</td><td>New or enhanced activity</td></tr><tr><td>Hypomorphic / hypermorphic</td><td>Partial loss / increased normal function</td></tr><tr><td>Conditional</td><td>Effect only under restrictive conditions</td></tr><tr><td>Lethal</td><td>Death of the organism, often when homozygous</td></tr><tr><td>Dominant-negative</td><td>Mutant protein interferes with the normal one, typically in multimers</td></tr><tr><td>Neutral / silent</td><td>No detectable effect</td></tr></tbody></table><table><thead><tr><th>Coding substitution</th><th>Effect</th><th>Example</th></tr></thead><tbody><tr><td>Synonymous (silent)</td><td>Same amino acid, by degeneracy; usually neutral, may alter splicing or regulation</td><td>NOD2 in Crohn disease</td></tr><tr><td>Missense</td><td>Different amino acid; conservative keeps chemistry, non-conservative may disrupt folding or active sites</td><td>HBB Glu to Val in sickle cell disease</td></tr><tr><td>Nonsense</td><td>Codon becomes a stop (TAA, TGA, TAG); truncated, often degraded protein</td><td>DMD in Duchenne; beta-globin codon 39 C to U, Gln to stop, in beta-thalassaemia</td></tr><tr><td>Readthrough</td><td>Stop codon becomes a sense codon; C-terminally extended protein</td><td>Alpha-globin stop UAA to CAA at codon 142 is Hb Constant Spring (slide 30 says Hb Wayne, which is a different variant)</td></tr><tr><td>Frameshift</td><td>Insertion or deletion not a multiple of 3 shifts the frame; a multiple of 3 only adds or removes amino acids</td><td>HEXA in Tay-Sachs</td></tr><tr><td>Regulatory</td><td>Promoter, enhancer, splicing or UTR change</td><td>Some beta-thalassaemias</td></tr><tr><td>Dominant-negative</td><td>Mutant protein disrupts the normal one</td><td>FBN1 in Marfan syndrome</td></tr></tbody></table><p><strong>Splice sites</strong>: the intron starts with the donor <strong>GT</strong> (5′) and ends with the acceptor <strong>AG</strong> (3′). Substitutions there, at other splice signals or at the branch point, cause <strong>exon skipping</strong>, <strong>intron retention</strong> or use of <strong>cryptic splice sites</strong>. Donor mutations typically give intron retention (beta-thalassaemia, some cystic fibrosis variants); acceptor mutations give exon skipping (beta-thalassaemia, familial dysautonomia IKBKAP); SMN1 in spinal muscular atrophy is another splice defect.</p>"
  },
  {
   "id": "s4",
   "title": "Mutation nomenclature",
   "html": "<p>Variants are written to a standard notation that starts with a prefix naming the reference sequence.</p><table><thead><tr><th>Prefix</th><th>Reference</th><th>Example</th></tr></thead><tbody><tr><td>c.</td><td>Coding DNA</td><td>c.76A>T: base 76 changes from A to T</td></tr><tr><td>g.</td><td>Genomic DNA</td><td>g.76A>T</td></tr><tr><td>m.</td><td>Mitochondrial DNA</td><td>m.8933T>C</td></tr><tr><td>r.</td><td>RNA, in lower case</td><td>r.76a>t</td></tr><tr><td>p.</td><td>Protein</td><td>p.Thr26Pro: threonine 26 becomes proline</td></tr></tbody></table><p>The prefix is not a base. In c.546dupT the T at position 546 of the coding sequence is duplicated.</p>"
  },
  {
   "id": "s5",
   "title": "Mutagens and spontaneous DNA damage",
   "html": "<table><thead><tr><th>Agent</th><th>Mechanism</th></tr></thead><tbody><tr><td>Alpha and beta radiation</td><td>Reactive oxygen species oxidise DNA bases</td></tr><tr><td>Gamma radiation</td><td>Can cause double-strand breaks</td></tr><tr><td>UV light, 260 nm</td><td>Thymine dimers: covalent bonds between adjacent thymines on one strand; distort DNA and block replication, raising skin and melanoma risk</td></tr><tr><td>Alkylating agents (nitrogen mustards, nitrosoureas, platinum salts)</td><td>6-O-methylguanine pairs with T instead of C, so G-C becomes A-T</td></tr><tr><td>Reactive oxygen species</td><td>Rare; 8-oxoguanine can pair with A or C</td></tr><tr><td>Intercalating agents (benzopyrene, acridine, psoralen)</td><td>Insert between base pairs and block helix unwinding</td></tr></tbody></table><table><thead><tr><th>Spontaneous lesion</th><th>Mechanism</th><th>Frequency per cell per generation</th></tr></thead><tbody><tr><td>Depurination</td><td>Water hydrolyses the N-glycosidic bond, a purine is lost and an AP site remains</td><td>About 10 000, the most frequent</td></tr><tr><td>Depyrimidination</td><td>Same mechanism for a pyrimidine</td><td>About 20</td></tr><tr><td>Cytosine deamination</td><td>Water converts C to U, which pairs with A; after replication C-G becomes T-A, a transition</td><td>About 500-600</td></tr></tbody></table><p>Slide 40 gives deamination as about 1 per 100 000 mitoses, whereas slide 45 gives 500-600 per cell per generation; depurination is the most frequent on either figure.</p>"
  },
  {
   "id": "s6",
   "title": "DNA repair mechanisms",
   "html": "<table><thead><tr><th>Pathway</th><th>Key proteins</th><th>Action</th></tr></thead><tbody><tr><td>Direct repair</td><td>Photolyase in some organisms, MGMT</td><td>Reverses specific lesions without removing bases; proofreading by DNA polymerase also counts</td></tr><tr><td>Base excision (BER)</td><td>DNA glycosylase, AP endonuclease, polymerase beta, ligase</td><td>Glycosylase removes a single damaged base, AP endonuclease cuts, polymerase beta fills in, ligase seals</td></tr><tr><td>Nucleotide excision (NER)</td><td>XPC, TFIIH, XPB and XPD helicases, XPA, RPA, polymerase delta or epsilon, ligase</td><td>Removes bulky lesions such as thymine dimers</td></tr><tr><td>Mismatch repair (MMR)</td><td>MutS, MutL, exonuclease, polymerase delta or epsilon, ligase</td><td>Corrects mispaired bases and small insertions or deletions after replication</td></tr><tr><td>Homologous recombination</td><td>Rad51, BRCA1/2, RPA, polymerase delta or epsilon, ligase</td><td>Repairs double-strand breaks accurately, using the sister chromatid as template</td></tr><tr><td>Non-homologous end joining</td><td>Ku70/80, XRCC4, DNA-PKcs, Artemis, DNA ligase IV</td><td>Ligates broken ends directly: fast but error-prone</td></tr><tr><td>Suicide gene, apoptosis</td><td>p53, caspases</td><td>Programmed cell death when damage is too severe</td></tr></tbody></table>"
  }
 ],
 "exam": [
  "Gene mutation: permanent sequence change, normal karyotype.",
  "Frequency 10⁻⁴-10⁻⁸ per gene per generation (~10⁻⁶); CpG hot spots.",
  "Germline: in gametes, inherited. Somatic: body cells, not inherited.",
  "Mosaicism: somatic (embryo) or germline (gonads).",
  "Spontaneous (replication errors) vs induced (mutagens).",
  "Transition (same base class) ≈ 2× more common than transversion.",
  "SNP > 1%; STR 1-4 nt repeats; VNTR 10-60 nt; CNV copy number.",
  "Silent, missense (sickle cell Glu→Val), nonsense (DMD), readthrough.",
  "Frameshift: Tay-Sachs (HEXA).",
  "Dominant-negative: Marfan (FBN1).",
  "Loss vs gain of function; hypo-/hypermorphic."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Point substitutions and their effects",
   "caption": "One base changed, four possible outcomes. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"480\" y1=\"50\" x2=\"20\" y2=\"180\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"380\" y1=\"80\" x2=\"290\" y2=\"150\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"380\" y1=\"80\" x2=\"475\" y2=\"150\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"480\" y1=\"50\" x2=\"570\" y2=\"180\"/>",
   "parts": {
    "sub": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"280\" y=\"20\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Base substitution",
      "(transition or transversion)"
     ],
     "lx": 380,
     "ly": 48
    },
    "silent": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"20\" y=\"150\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Silent: same",
      "amino acid"
     ],
     "lx": 105,
     "ly": 178
    },
    "mis": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"200\" y=\"150\" width=\"180\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Missense: new amino acid",
      "(sickle cell: Glu→Val)"
     ],
     "lx": 290,
     "ly": 178
    },
    "non": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"390\" y=\"150\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Nonsense: premature",
      "stop (DMD)"
     ],
     "lx": 475,
     "ly": 178
    },
    "read": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"570\" y=\"150\" width=\"170\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Readthrough: stop →",
      "sense, longer protein"
     ],
     "lx": 655,
     "ly": 178
    },
    "fs": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"280\" y=\"280\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Indel of 1-2 nt:",
      "frameshift (Tay-Sachs)"
     ],
     "lx": 380,
     "ly": 308
    }
   },
   "arrows": {
    "sub": [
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
    "silent": [
     {
      "t": [
       20,
       158
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "mis": [
     {
      "t": [
       200,
       158
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "non": [
     {
      "t": [
       390,
       158
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "read": [
     {
      "t": [
       570,
       158
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "fs": [
     {
      "t": [
       280,
       288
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
   "q": "The following expression (c.546dupT) means",
   "options": [
    "The nucleotides C and T are duplicated in the position 546",
    "The nucleotide T is duplicated in the position 546 in the complementary DNA",
    "The nucleotide T is duplicated in the position 546 in the mitochondria DNA",
    "The nucleotide C is duplicated in the position 546",
    "All the above"
   ],
   "answers": [
    1
   ],
   "multi": true,
   "why": "In mutation nomenclature the prefix gives the reference sequence: c. for coding DNA, the cDNA copy of the mRNA; g. genomic, m. mitochondrial, r. RNA, p. protein. c.546dupT is a duplication of the T at position 546 of the coding sequence.",
   "notes": [
    "Only T is duplicated; the c. before the number is the reference-sequence prefix, not a nucleotide.",
    "",
    "A variant in mitochondrial DNA is written with the m. prefix, as in m.8933T>C.",
    "The c. prefix names the reference sequence, coding DNA; the base duplicated is the T written after dup.",
    "Only the coding-DNA reading is correct: c. is not a base and does not mean mitochondrial DNA."
   ],
   "tags": [
    "mutation nomenclature - c. prefix"
   ],
   "level": "application",
   "sec": "s4",
   "miss": [
    "c-prefix-as-base",
    null,
    "c-vs-m-prefix",
    "c-prefix-as-base",
    "all-above"
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-molbio-jan23",
    "label": "Molecular biology exam 2023"
   },
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/18.webp",
     "lec": "Gene mutations",
     "n": 18
    }
   ]
  },
  {
   "q": "A gene mutation, by definition:",
   "options": [
    "Changes the chromosome number and leaves the sequence normal",
    "Changes the DNA sequence and is lost at the next division",
    "Changes the DNA sequence and is visible on the karyotype",
    "Changes the DNA sequence and leaves the karyotype normal"
   ],
   "answer": 3,
   "why": "Gene mutations are permanent changes in the DNA sequence of a cell that do not affect chromosome structure, so the karyotype is normal.",
   "notes": [
    "A change in chromosome number is a genomic anomaly, not a gene mutation.",
    "A mutation is a permanent change, passed to the cell's descendants.",
    "Gene mutations are too small to see: the karyotype stays normal.",
    ""
   ],
   "tags": [
    "gene mutation - definition"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    "gene-vs-genomic",
    "mutation-reversible",
    "gene-mutation-karyotype",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/06.webp",
     "lec": "Gene mutations",
     "n": 6
    }
   ],
   "followUps": {}
  },
  {
   "q": "The average human mutation frequency per gene per generation is about:",
   "options": [
    "10⁻¹²",
    "10⁻⁶",
    "10⁻²",
    "10⁻¹"
   ],
   "answer": 1,
   "why": "Human mutation frequency ranges from 10⁻⁴ to 10⁻⁸ per gene per generation, with an average of about 10⁻⁶.",
   "notes": [
    "Far too low: the range is 10⁻⁴ to 10⁻⁸, average about 10⁻⁶.",
    "",
    "Far too high: the range is 10⁻⁴ to 10⁻⁸ per gene per generation.",
    "That would mutate one gene copy in ten each generation; the average is about 10⁻⁶."
   ],
   "tags": [
    "mutation rate - per gene per generation"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    "mutation-rate-low",
    null,
    "mutation-rate-high",
    "mutation-rate-high"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/06.webp",
     "lec": "Gene mutations",
     "n": 6
    }
   ],
   "followUps": {}
  },
  {
   "q": "The mutation rate of a human gene is higher when the gene:",
   "options": [
    "Lacks any CpG sequences",
    "Has a small coding region",
    "Contains hot spots such as CpG sites",
    "Has a large coding region"
   ],
   "answers": [
    2,
    3
   ],
   "multi": true,
   "why": "The mutation rate rises with gene size, because a larger coding region offers more targets, and with hot spots inside the gene, such as the CpG sequence in the achondroplasia gene.",
   "notes": [
    "CpG sequences are hot spots: their absence lowers, not raises, the rate.",
    "Larger, not smaller, coding regions give a higher probability of mutation.",
    "",
    ""
   ],
   "tags": [
    "mutation rate - gene size and hot spots"
   ],
   "level": "understanding",
   "sec": "s0",
   "miss": [
    "cpg-protective",
    "gene-size-rate",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/06.webp",
     "lec": "Gene mutations",
     "n": 6
    }
   ],
   "followUps": {}
  },
  {
   "q": "A germline mutation:",
   "options": [
    "Occurs in gametes",
    "Can be transmitted to offspring",
    "Can be present in all cells of the descendant",
    "Affects only the individual who carries it",
    "Occurs in any body cell except germ cells"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "Germline mutations occur in gametes, are transmitted through them, and can be expressed in all cells of the descendant; somatic mutations stay in the individual.",
   "notes": [
    "",
    "",
    "",
    "Being confined to the individual describes a somatic mutation.",
    "That is the definition of a somatic mutation."
   ],
   "tags": [
    "germline vs somatic mutation"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    null,
    null,
    "germline-as-somatic",
    "germline-as-somatic"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/07.webp",
     "lec": "Gene mutations",
     "n": 7
    }
   ],
   "followUps": {}
  },
  {
   "q": "UV light causes a mutation in one skin cell of an adult. The affected cell may:",
   "options": [
    "Pass the mutation to the person's children",
    "Spread the mutation to all body cells",
    "Die by apoptosis or give a mutant clone",
    "Turn the mutation into a germline one"
   ],
   "answer": 2,
   "why": "A somatic mutation is restricted to the mutated cell and its descendants: the cell either dies by apoptosis or gives a clone carrying the mutation, and nothing is passed to children.",
   "notes": [
    "A somatic mutation is not transmitted to future generations.",
    "Only the mutated cell's own descendants carry it.",
    "",
    "A mutation in a body cell cannot reach the gametes."
   ],
   "tags": [
    "somatic mutation - fate"
   ],
   "level": "vignette",
   "sec": "s1",
   "miss": [
    "somatic-inherited",
    "somatic-everywhere",
    null,
    "somatic-to-germline"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/07.webp",
     "lec": "Gene mutations",
     "n": 7
    }
   ],
   "followUps": {}
  },
  {
   "q": "Mosaicism:",
   "options": [
    "Is germline when the mutation appears during gonad development",
    "Results from a mutation during the organism's development",
    "Is somatic when it appears during gonad development",
    "Is the coexistence of cells with different genotypes in one person",
    "Is always inherited from one parent"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "Mosaicism is the coexistence of genetically different cells in one individual, from a mutation during development; its timing sets the type: early embryogenesis gives somatic mosaicism, gonad development gives germline mosaicism.",
   "notes": [
    "",
    "",
    "A mutation in the developing gonads gives germline mosaicism; somatic mosaicism arises early in embryogenesis.",
    "",
    "Mosaicism arises from a mutation during the person's own development."
   ],
   "tags": [
    "mosaicism - definition and types"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    null,
    "mosaic-type-swap",
    null,
    "mosaic-inherited"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/08.webp",
     "lec": "Gene mutations",
     "n": 8
    }
   ],
   "followUps": {}
  },
  {
   "q": "A DNA polymerase makes 1 error per 100 000 nucleotides copied. How many errors are expected when 3 × 10⁹ nucleotides are copied?",
   "options": [
    "30 000",
    "3 000",
    "3 000 000",
    "300 000"
   ],
   "answer": 0,
   "why": "Errors = nucleotides copied x error rate = 3 × 10⁹ / 10⁵ = 3 × 10⁴, that is 30 000 replication errors, most of which repair must then correct.",
   "notes": [
    "",
    "3 000 is ten times too few: 3 × 10⁹ divided by 10⁵ is 3 × 10⁴.",
    "This divides by 1 000 instead of 100 000.",
    "300 000 is ten times too many: 3 × 10⁹ divided by 10⁵ is 3 × 10⁴."
   ],
   "tags": [
    "replication errors - calculation"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    null,
    "power-slip",
    "power-slip",
    "power-slip"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/49.webp",
     "lec": "Gene mutations",
     "n": 49
    }
   ]
  },
  {
   "q": "A transition is the replacement of:",
   "options": [
    "A purine by a pyrimidine, or a pyrimidine by a purine",
    "A sense codon by one of the three stop codons",
    "A single base pair by an extra inserted base pair",
    "A purine by a purine, or a pyrimidine by a pyrimidine"
   ],
   "answer": 3,
   "why": "Substitutions are transitions, purine to purine or pyrimidine to pyrimidine, or transversions, purine to pyrimidine or the reverse. Transitions are about twice as common as transversions.",
   "notes": [
    "A purine-pyrimidine exchange is a transversion.",
    "Creating a stop codon is a nonsense mutation, defined by its effect, not by the base class.",
    "Adding a base pair is an insertion, not a substitution.",
    ""
   ],
   "tags": [
    "substitution - transition"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "transition-transversion-swap",
    "transition-nonsense",
    "transition-indel",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/17.webp",
     "lec": "Gene mutations",
     "n": 17
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which base substitution is a transversion?",
   "options": [
    "A to G",
    "G to T",
    "C to T",
    "T to C"
   ],
   "answer": 1,
   "why": "G is a purine and T a pyrimidine, so G to T crosses base classes: a transversion. A-G and C-T exchanges stay within a class and are transitions.",
   "notes": [
    "A and G are both purines: a transition.",
    "",
    "C and T are both pyrimidines: a transition.",
    "T and C are both pyrimidines: a transition."
   ],
   "tags": [
    "substitution - transversion"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "transversion-purine-purine",
    null,
    "transversion-pyr-pyr",
    "transversion-pyr-pyr"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/17.webp",
     "lec": "Gene mutations",
     "n": 17
    }
   ],
   "followUps": {}
  },
  {
   "q": "Regarding non-pathogenic sequence variants:",
   "options": [
    "STRs are tandem repeats of 10 to 60 nucleotides",
    "An SNP is an SNV with a frequency above 1%",
    "STRs are tandem repeats of 1 to 4 nucleotides",
    "Most polymorphisms are pathogenic",
    "VNTRs are tandem repeats of 10 to 60 nucleotides"
   ],
   "answers": [
    1,
    2,
    4
   ],
   "multi": true,
   "why": "SNPs are single nucleotide variants above 1% frequency; STRs or microsatellites repeat 1 to 4 nucleotides and serve forensics and linkage; VNTRs or minisatellites repeat 10 to 60 nucleotides and were used for DNA fingerprinting.",
   "notes": [
    "10 to 60 nucleotide repeats are VNTRs, the minisatellites; STRs repeat 1 to 4 nucleotides.",
    "",
    "",
    "SNVs, STRs and VNTRs are mostly non-pathogenic and make up normal genetic diversity.",
    ""
   ],
   "tags": [
    "polymorphisms - SNP, STR, VNTR"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "str-vntr-swap",
    null,
    null,
    "polymorphism-pathogenic",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/18.webp",
     "lec": "Gene mutations",
     "n": 18
    }
   ],
   "followUps": {}
  },
  {
   "q": "CpG islands are mutation hot spots that are prone to:",
   "options": [
    "C to T transitions",
    "C to G transversions",
    "Single-base insertions",
    "Whole-exon deletions"
   ],
   "answer": 0,
   "why": "A mutational hot spot is a region with a higher chance of mutation; CpG islands are prone to C to T transitions, as in the achondroplasia gene.",
   "notes": [
    "",
    "The typical CpG change is C to T, a transition, not a transversion.",
    "CpG hot spots favour substitutions, not insertions.",
    "CpG hot spots favour point substitutions, not large deletions."
   ],
   "tags": [
    "mutational hot spot - CpG"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "cpg-transversion",
    "cpg-insertion",
    "cpg-deletion"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/18.webp",
     "lec": "Gene mutations",
     "n": 18
    }
   ],
   "followUps": {}
  },
  {
   "q": "A synonymous mutation:",
   "options": [
    "Relies on the degeneracy of the genetic code",
    "Shifts the reading frame downstream",
    "Leaves the encoded amino acid unchanged",
    "Replaces a sense codon with a stop codon",
    "Can occasionally affect splicing or mRNA stability"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "A synonymous, silent or isosemantic mutation changes a codon without changing the amino acid, thanks to degeneracy. It is usually neutral and forms most natural polymorphisms, but can affect splicing, stability or regulation, as NOD2 variants in Crohn's disease.",
   "notes": [
    "",
    "A frameshift needs an insertion or deletion; a synonymous change is a single substitution.",
    "",
    "Creating a stop codon is a nonsense mutation.",
    ""
   ],
   "tags": [
    "synonymous mutation"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    "silent-vs-frameshift",
    null,
    "silent-vs-nonsense",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/24.webp",
     "lec": "Gene mutations",
     "n": 24
    }
   ],
   "followUps": {}
  },
  {
   "q": "A codon CAG for glutamine becomes UAG. This mutation is:",
   "options": [
    "Readthrough",
    "Missense",
    "Nonsense",
    "Synonymous"
   ],
   "answer": 2,
   "why": "UAG is a stop codon, so replacing a glutamine codon with it is a nonsense mutation and ends translation early: this is the beta-thalassaemia change at codon 39 of the beta-globin gene, giving a severely truncated chain.",
   "notes": [
    "Readthrough turns a stop into a sense codon, the reverse change.",
    "No new amino acid is put in: UAG is a stop codon.",
    "",
    "The codon no longer codes glutamine, so the change is not silent."
   ],
   "tags": [
    "nonsense mutation - codon change"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "nonsense-as-readthrough",
    "nonsense-as-missense",
    null,
    "nonsense-as-silent"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/26.webp",
     "lec": "Gene mutations",
     "n": 26
    }
   ],
   "followUps": {}
  },
  {
   "q": "In the alpha-globin gene, the stop codon UAA at position 142 mutates to CAA. The alpha-globin chain will be:",
   "options": [
    "Altered from its first codon",
    "Unchanged in length",
    "Shorter at its C-terminal end",
    "Longer at its C-terminal end"
   ],
   "answer": 3,
   "why": "A readthrough mutation turns a stop codon into a sense codon, so translation continues to the next in-frame stop and the protein is extended at its C-terminus. The U to C change at alpha-globin codon 142 gives the elongated variant Hb Constant Spring; the slide names it Hb Wayne.",
   "notes": [
    "A substitution at the stop codon leaves the earlier codons and the frame intact.",
    "CAA is a sense codon, so the ribosome no longer stops at position 142.",
    "A premature stop shortens a protein; here the normal stop is lost.",
    ""
   ],
   "tags": [
    "readthrough mutation - alpha-globin"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "readthrough-frameshift",
    "readthrough-silent",
    "readthrough-truncated",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/29.webp",
     "lec": "Gene mutations",
     "n": 29
    }
   ],
   "followUps": {}
  },
  {
   "q": "A nonsense mutation can lead to:",
   "options": [
    "An unchanged amino acid sequence",
    "A dominant-negative effect",
    "A truncated protein",
    "An unstable protein that is degraded",
    "A C-terminally extended protein"
   ],
   "answers": [
    1,
    2,
    3
   ],
   "multi": true,
   "why": "A nonsense mutation replaces an amino acid codon with a stop codon, TAA, TGA or TAG, and terminates translation early: the truncated protein is often unstable and degraded, or may act as a dominant negative.",
   "notes": [
    "An unchanged sequence is the result of a synonymous mutation.",
    "",
    "",
    "",
    "An extended protein results from a readthrough mutation at the stop codon."
   ],
   "tags": [
    "nonsense mutation - consequences"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "nonsense-vs-silent",
    null,
    null,
    null,
    "nonsense-vs-readthrough"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/26.webp",
     "lec": "Gene mutations",
     "n": 26
    }
   ],
   "followUps": {}
  },
  {
   "q": "Correctly paired disease and type of mutation:",
   "options": [
    "Duchenne muscular dystrophy and nonsense",
    "Sickle cell disease and missense",
    "Tay-Sachs disease and frameshift",
    "Crohn's disease and nonsense",
    "Marfan syndrome and readthrough"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "Sickle cell disease: HBB missense, Glu to Val. Duchenne: DMD nonsense, nonfunctional dystrophin. Tay-Sachs: HEXA frameshift, truncated hexosaminidase A. Marfan: FBN1 dominant negative. Crohn's risk alleles: NOD2 synonymous.",
   "notes": [
    "",
    "",
    "",
    "The Crohn's example, NOD2, is a synonymous change that may affect splicing or regulation.",
    "Marfan syndrome is the example of a dominant-negative mutation in FBN1."
   ],
   "tags": [
    "mutation types - disease examples"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    null,
    null,
    "crohn-mechanism",
    "marfan-mechanism"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/24.webp",
     "lec": "Gene mutations",
     "n": 24
    }
   ],
   "followUps": {}
  },
  {
   "q": "A mutant subunit of a multimeric protein blocks the function of the normal subunits made from the other allele. This is a:",
   "options": [
    "Dominant-negative mutation",
    "Hypomorphic mutation",
    "Hypermorphic mutation",
    "Conditional mutation"
   ],
   "answer": 0,
   "why": "In a dominant-negative mutation the mutant protein interferes with the normal protein, typically in multimers; Marfan syndrome is the example, where mutant fibrillin-1 disrupts the extracellular matrix.",
   "notes": [
    "",
    "A hypomorphic mutation only partly reduces the mutant protein's own function.",
    "A hypermorphic mutation increases normal function.",
    "A conditional mutation shows only under restrictive conditions."
   ],
   "tags": [
    "functional class - dominant negative"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    null,
    "dn-hypomorph",
    "dn-hypermorph",
    "dn-conditional"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/24.webp",
     "lec": "Gene mutations",
     "n": 24
    }
   ]
  },
  {
   "q": "Regarding the functional classes of mutations:",
   "options": [
    "A conditional mutation shows only under restrictive conditions",
    "A neutral mutation abolishes protein activity",
    "A gain-of-function mutation abolishes protein activity",
    "A hypermorphic mutation increases normal function",
    "A hypomorphic mutation causes a partial loss of function"
   ],
   "answers": [
    0,
    3,
    4
   ],
   "multi": true,
   "why": "Loss of function reduces or abolishes activity; gain of function adds new or enhanced activity; hypomorphic means partial loss, hypermorphic increased normal function; conditional effects appear only under restrictive conditions; neutral mutations have no detectable effect.",
   "notes": [
    "",
    "A neutral or silent mutation has no detectable effect on function or phenotype.",
    "Abolished activity is loss of function; gain of function adds new or enhanced activity.",
    "",
    ""
   ],
   "tags": [
    "functional classes of mutations"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "neutral-lof",
    "gof-lof-swap",
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/22.webp",
     "lec": "Gene mutations",
     "n": 22
    }
   ]
  },
  {
   "q": "Substitutions at intron splice sites can cause:",
   "options": [
    "Loss of the 5' cap",
    "Use of cryptic splice sites",
    "Readthrough of the stop codon",
    "Intron retention",
    "Exon skipping"
   ],
   "answers": [
    1,
    3,
    4
   ],
   "multi": true,
   "why": "Changes at the donor GT or acceptor AG sites, other splice signals or the branch point cause aberrant splicing: exon skipping, intron retention, or activation of cryptic exonic or intronic splice sites, as in some beta-thalassaemias.",
   "notes": [
    "The cap is added to the 5' end of the transcript and does not depend on the intron splice-site bases.",
    "",
    "Readthrough needs a change in the stop codon itself, in the coding sequence.",
    "",
    ""
   ],
   "tags": [
    "splice-site mutation - consequences"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "splice-cap",
    null,
    "splice-readthrough",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/21.webp",
     "lec": "Gene mutations",
     "n": 21
    }
   ],
   "followUps": {}
  },
  {
   "q": "The consensus splice sites at the ends of an intron are:",
   "options": [
    "GT at the donor site and GT at the acceptor site",
    "GT at the donor site and AG at the acceptor site",
    "AG at the donor site and GT at the acceptor site",
    "AG at the donor site and AG at the acceptor site"
   ],
   "answer": 1,
   "why": "Introns begin with the donor site GT at their 5' end and finish with the acceptor site AG at their 3' end; substitutions there disturb splicing.",
   "notes": [
    "The acceptor site at the 3' end of the intron is AG.",
    "",
    "The donor site starts the intron with GT; the acceptor ends it with AG.",
    "The donor site at the 5' end of the intron is GT."
   ],
   "tags": [
    "splice sites - consensus GT-AG"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "splice-acceptor",
    null,
    "splice-sites-swapped",
    "splice-donor"
   ],
   "followUps": {}
  },
  {
   "q": "A mutation in the 3' UTR of a gene most likely causes:",
   "options": [
    "Skipping of an exon",
    "A truncated protein",
    "An extended protein",
    "Reduced mRNA stability"
   ],
   "answer": 3,
   "why": "The 3' UTR controls mRNA stability: mutations there reduce transcript stability and lower protein production; promoter mutations alter expression, splice-site mutations alter splicing, and exon mutations alter the protein.",
   "notes": [
    "Exon skipping comes from splice-site mutations.",
    "Truncation needs a premature stop or frameshift in the coding exons.",
    "Extension comes from loss of the stop codon, which lies upstream of the 3' UTR.",
    ""
   ],
   "tags": [
    "gene regions - 3' UTR mutation"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "3utr-splicing",
    "3utr-truncation",
    "3utr-readthrough",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/21.webp",
     "lec": "Gene mutations",
     "n": 21
    },
    {
     "src": "files/slides/genetics1-mutation/36.webp",
     "lec": "Gene mutations",
     "n": 36
    }
   ],
   "followUps": {}
  },
  {
   "q": "A deletion removes 6 nucleotides from an exon. The expected result is:",
   "options": [
    "Gain of two amino acids, frame kept",
    "A frameshift and premature stop codon",
    "Loss of two amino acids, frame kept",
    "Loss of six amino acids, frame kept"
   ],
   "answer": 2,
   "why": "When an insertion or deletion is a multiple of 3, amino acids are lost or added without changing the frame: 6 / 3 = 2 amino acids lost. If it is not a multiple of 3, it causes a frameshift and usually a premature stop.",
   "notes": [
    "A deletion removes amino acids; it cannot add them.",
    "6 is a multiple of 3, so the reading frame is preserved.",
    "",
    "Each amino acid takes 3 nucleotides: 6 nucleotides are 2 amino acids."
   ],
   "tags": [
    "in-frame deletion"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "deletion-as-insertion",
    "inframe-as-frameshift",
    null,
    "nt-vs-aa"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/36.webp",
     "lec": "Gene mutations",
     "n": 36
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which notation describes a variant in mitochondrial DNA?",
   "options": [
    "m.8933T>C",
    "g.8933T>C",
    "c.8933T>C",
    "r.8933u>c"
   ],
   "answer": 0,
   "why": "The prefix names the reference sequence: c. coding DNA, g. genomic DNA, m. mitochondrial DNA, r. RNA in lower case, p. protein, as in p.Thr26Pro.",
   "notes": [
    "",
    "g. marks a variant relative to genomic DNA.",
    "c. marks a variant relative to coding DNA.",
    "r. marks a variant at the RNA level, written in lower case."
   ],
   "tags": [
    "mutation nomenclature - prefixes"
   ],
   "level": "recall",
   "sec": "s4",
   "miss": [
    null,
    "nomenclature-g",
    "nomenclature-c",
    "nomenclature-r"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/37.webp",
     "lec": "Gene mutations",
     "n": 37
    }
   ]
  },
  {
   "q": "The notation c.76A>T means that:",
   "options": [
    "A at codon 76 is replaced by T",
    "A at coding DNA position 76 is replaced by T",
    "T at coding DNA position 76 is replaced by A",
    "A at genomic DNA position 76 is replaced by T"
   ],
   "answer": 1,
   "why": "In c.76A>T, c. means the coding DNA reference, 76 the nucleotide position, and A>T the substitution of the original A by T.",
   "notes": [
    "The number gives a nucleotide position in the coding sequence, not a codon number.",
    "",
    "The reference base comes first: A is the original, T the new base.",
    "Genomic positions use the g. prefix."
   ],
   "tags": [
    "mutation nomenclature - substitution"
   ],
   "level": "understanding",
   "sec": "s4",
   "miss": [
    "nucleotide-vs-codon",
    null,
    "nomenclature-direction",
    "nomenclature-c-g"
   ],
   "followUps": {}
  },
  {
   "q": "UV radiation:",
   "options": [
    "Inserts itself between base pairs",
    "Mainly causes double-strand breaks",
    "Forms covalent bonds between adjacent thymines",
    "Blocks DNA replication if the lesion is not repaired",
    "Raises the risk of melanoma"
   ],
   "answers": [
    2,
    3,
    4
   ],
   "multi": true,
   "why": "UV at about 260 nm forms thymine dimers, covalent bonds between adjacent thymines on the same strand, which distort DNA and block replication if unrepaired; in skin cells this raises melanoma risk.",
   "notes": [
    "Insertion between base pairs is the action of intercalating agents such as acridine.",
    "Double-strand breaks are the typical lesion of gamma radiation.",
    "",
    "",
    ""
   ],
   "tags": [
    "physical mutagens - UV thymine dimers"
   ],
   "level": "recall",
   "sec": "s5",
   "miss": [
    "uv-vs-intercalator",
    "uv-vs-gamma",
    null,
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/41.webp",
     "lec": "Gene mutations",
     "n": 41
    }
   ]
  },
  {
   "q": "Which mutagen typically causes double-strand breaks?",
   "options": [
    "Nitrogen mustards",
    "Acridine",
    "UV radiation",
    "Gamma radiation"
   ],
   "answer": 3,
   "why": "Gamma rays can break both strands; alpha and beta radiation act mainly through reactive oxygen species that oxidise bases; UV forms thymine dimers.",
   "notes": [
    "Nitrogen mustards are alkylating agents that modify bases.",
    "Acridine intercalates between base pairs.",
    "UV forms thymine dimers.",
    ""
   ],
   "tags": [
    "physical mutagens - ionising radiation"
   ],
   "level": "recall",
   "sec": "s5",
   "miss": [
    "dsb-alkylating",
    "dsb-acridine",
    "dsb-uv",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/39.webp",
     "lec": "Gene mutations",
     "n": 39
    }
   ]
  },
  {
   "q": "After exposure to an alkylating agent, O6-methylguanine pairs with:",
   "options": [
    "Thymine",
    "Cytosine",
    "Uracil",
    "Adenine"
   ],
   "answer": 0,
   "why": "Alkylating agents such as nitrogen mustards, nitrosoureas and platinum salts make 6-O-methylguanine, which pairs with T instead of C, so a G-C pair becomes A-T after replication.",
   "notes": [
    "",
    "Cytosine is the normal partner of guanine; methylation makes it pair with T.",
    "Uracil pairs with adenine and arises from cytosine deamination.",
    "Pairing with A, or C, is the behaviour of 8-oxo-guanine."
   ],
   "tags": [
    "chemical mutagens - alkylation"
   ],
   "level": "recall",
   "sec": "s5",
   "miss": [
    null,
    "methylg-cytosine",
    "methylg-uracil",
    "methylg-oxog"
   ],
   "followUps": {}
  },
  {
   "q": "A cytosine is deaminated and left unrepaired. After replication, the result is:",
   "options": [
    "Loss of the base at an AP site",
    "A C-G to G-C transversion",
    "A C-G to T-A transition",
    "A thymine dimer on the same strand"
   ],
   "answer": 2,
   "why": "Deamination in the presence of water converts cytosine to uracil, which pairs with adenine; after replication the C-G pair becomes T-A, a transition.",
   "notes": [
    "An AP site comes from hydrolysis of the N-glycosidic bond, depurination or depyrimidination.",
    "The uracil formed pairs with adenine, giving a transition, not a transversion.",
    "",
    "Thymine dimers are made by UV light."
   ],
   "tags": [
    "spontaneous damage - cytosine deamination"
   ],
   "level": "application",
   "sec": "s5",
   "miss": [
    "deamination-vs-depurination",
    "deamination-transversion",
    null,
    "deamination-vs-uv"
   ],
   "followUps": {}
  },
  {
   "q": "Which spontaneous DNA lesion is the most frequent per cell per generation?",
   "options": [
    "Cytosine deamination",
    "Depurination",
    "Depyrimidination"
   ],
   "answer": 1,
   "why": "Water hydrolyses the N-glycosidic bond and frees a base, leaving an AP site: about 10 000 purines are lost per cell per generation, against about 20 pyrimidines; deamination occurs about 500 to 600 times.",
   "notes": [
    "About 500 to 600 deaminations occur per cell per generation, far fewer than depurinations.",
    "",
    "Only about 20 pyrimidines are lost per cell per generation."
   ],
   "tags": [
    "spontaneous damage - depurination"
   ],
   "level": "understanding",
   "sec": "s5",
   "miss": [
    "deamination-frequency",
    null,
    "depyr-frequency"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/43.webp",
     "lec": "Gene mutations",
     "n": 43
    }
   ]
  },
  {
   "q": "Nucleotide excision repair:",
   "options": [
    "Starts with a glycosylase removing one damaged base",
    "Removes bulky lesions such as thymine dimers",
    "Involves XP proteins and TFIIH",
    "Fills the gap with DNA polymerase delta or epsilon",
    "Repairs double-strand breaks from the sister chromatid"
   ],
   "answers": [
    1,
    2,
    3
   ],
   "multi": true,
   "why": "NER removes bulky lesions such as thymine dimers using XPC, TFIIH, the XPB and XPD helicases, XPA and RPA; DNA polymerase delta or epsilon fills the gap and ligase seals it.",
   "notes": [
    "A DNA glycosylase starts base excision repair.",
    "",
    "",
    "",
    "Using the sister chromatid as a template is homologous recombination."
   ],
   "tags": [
    "DNA repair - nucleotide excision repair"
   ],
   "level": "recall",
   "sec": "s6",
   "miss": [
    "ner-vs-ber",
    null,
    null,
    null,
    "ner-vs-hr"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/49.webp",
     "lec": "Gene mutations",
     "n": 49
    }
   ]
  },
  {
   "q": "Which double-strand break repair pathway needs no template, is fast and is error-prone?",
   "options": [
    "Mismatch repair",
    "Nucleotide excision repair",
    "Homologous recombination",
    "Non-homologous end joining"
   ],
   "answer": 3,
   "why": "Non-homologous end joining, with Ku70/80, XRCC4, DNA-PKcs, Artemis and DNA ligase IV, ligates double-strand break ends directly: fast but error-prone.",
   "notes": [
    "Mismatch repair corrects mispaired bases and small indels after replication.",
    "Nucleotide excision repair removes bulky lesions such as thymine dimers.",
    "Homologous recombination is accurate because it copies the sister chromatid.",
    ""
   ],
   "tags": [
    "DNA repair - NHEJ"
   ],
   "level": "recall",
   "sec": "s6",
   "miss": [
    "nhej-vs-mmr",
    "nhej-vs-ner",
    "nhej-vs-hr",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/49.webp",
     "lec": "Gene mutations",
     "n": 49
    }
   ]
  },
  {
   "q": "A DNA glycosylase that removes a single damaged base is the first step of:",
   "options": [
    "Base excision repair",
    "Direct repair",
    "Mismatch repair",
    "Homologous recombination"
   ],
   "answer": 0,
   "why": "Base excision repair: a glycosylase removes the damaged base, AP endonuclease cuts the backbone, DNA polymerase beta inserts the correct nucleotide and ligase seals.",
   "notes": [
    "",
    "Direct repair, as by MGMT, reverses a lesion without removing the base.",
    "Mismatch repair uses MutS and MutL to correct mispaired bases.",
    "Homologous recombination repairs double-strand breaks with Rad51 and BRCA1/2."
   ],
   "tags": [
    "DNA repair - base excision repair"
   ],
   "level": "recall",
   "sec": "s6",
   "miss": [
    null,
    "ber-vs-direct",
    "ber-vs-mmr",
    "ber-vs-hr"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/49.webp",
     "lec": "Gene mutations",
     "n": 49
    }
   ]
  },
  {
   "q": "Which kind of change does the arrow mark?",
   "target": "sub",
   "options": [
    "Missense",
    "Nonsense",
    "Synonymous",
    "Substitution"
   ],
   "answer": 3,
   "why": "Substitution. Transition: purine↔purine or pyrimidine↔pyrimidine (twice as common). Transversion: purine↔pyrimidine.",
   "notes": [
    "Missense is the box where one new amino acid is put in.",
    "Nonsense is the box where a premature stop codon appears.",
    "Synonymous is the box where the amino acid stays the same.",
    ""
   ],
   "tags": [
    "substitution - transition and transversion"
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
   "q": "Name the outcome shown at the arrow.",
   "target": "silent",
   "options": [
    "Nonsense",
    "Readthrough",
    "Synonymous",
    "Substitution"
   ],
   "answer": 2,
   "why": "Synonymous (silent). Uses code degeneracy, often the 3rd base; usually neutral, occasionally affects splicing or regulation (e.g. NOD2, Crohn's).",
   "notes": [
    "Nonsense is the box where a premature stop codon appears.",
    "Readthrough is the box where a stop becomes a sense codon.",
    "",
    "Substitution is the box for the starting change of one base."
   ],
   "tags": [
    "synonymous mutation"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "diagram-box",
    "diagram-box",
    null,
    "diagram-box"
   ],
   "followUps": {}
  },
  {
   "q": "Which outcome of a base change is indicated by the arrow?",
   "target": "mis",
   "options": [
    "Nonsense",
    "Missense",
    "Readthrough",
    "Synonymous"
   ],
   "answer": 1,
   "why": "Missense. Changes one amino acid; conservative or non-conservative. Sickle cell disease: HBB Glu→Val.",
   "notes": [
    "Nonsense is the box where a premature stop codon appears.",
    "",
    "Readthrough is the box where a stop becomes a sense codon.",
    "Synonymous is the box where the amino acid stays the same."
   ],
   "tags": [
    "missense mutation"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "diagram-box",
    null,
    "diagram-box",
    "diagram-box"
   ],
   "followUps": {}
  },
  {
   "q": "Identify the outcome the arrow points to.",
   "target": "non",
   "options": [
    "Readthrough",
    "Nonsense",
    "Missense",
    "Synonymous"
   ],
   "answer": 1,
   "why": "Nonsense. Creates a stop codon: truncated, often degraded protein. Duchenne (DMD); β-thalassaemia codon 39 (Gln→stop).",
   "notes": [
    "Readthrough is the box where a stop becomes a sense codon.",
    "",
    "Missense is the box where one new amino acid is put in.",
    "Synonymous is the box where the amino acid stays the same."
   ],
   "tags": [
    "nonsense mutation"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "diagram-box",
    null,
    "diagram-box",
    "diagram-box"
   ],
   "followUps": {}
  },
  {
   "q": "What does the arrow point to in this diagram?",
   "target": "read",
   "options": [
    "Readthrough",
    "Nonsense",
    "Missense",
    "Frameshift"
   ],
   "answer": 0,
   "why": "Readthrough. A stop codon becomes a sense codon, giving a C-terminally extended protein.",
   "notes": [
    "",
    "Nonsense is the box where a premature stop codon appears.",
    "Missense is the box where one new amino acid is put in.",
    "Frameshift is the box for an insertion or deletion of 1 or 2 nucleotides."
   ],
   "tags": [
    "readthrough mutation"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "diagram-box",
    "diagram-box",
    "diagram-box"
   ],
   "followUps": {}
  },
  {
   "q": "The arrow marks which type of mutation?",
   "target": "fs",
   "options": [
    "Substitution",
    "Missense",
    "Frameshift",
    "Nonsense"
   ],
   "answer": 2,
   "why": "Frameshift. Insertion or deletion not multiple of 3 shifts the reading frame; e.g. Tay-Sachs (HEXA).",
   "notes": [
    "Substitution is the box for the starting change of one base.",
    "Missense is the box where one new amino acid is put in.",
    "",
    "Nonsense is the box where a premature stop codon appears."
   ],
   "tags": [
    "frameshift"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "diagram-box",
    "diagram-box",
    null,
    "diagram-box"
   ],
   "followUps": {}
  },
  {
   "q": "A child with Tay-Sachs disease carries an insertion of 4 nucleotides in an exon of his HEXA gene. What does this do to the protein the gene encodes?",
   "options": [
    "One extra amino acid is added, plus a single spare base, and the reading frame is kept intact",
    "Every codon after the insertion changes, and a premature stop codon usually follows",
    "Only the codon at the insertion changes, as in a missense mutation",
    "The chain runs past its normal end and is extended at its C-terminal end",
    "Nothing changes, since an insertion inside an exon is synonymous"
   ],
   "answer": 1,
   "why": "An insertion or deletion that is not a multiple of 3 shifts the reading frame: every codon after it is read differently, and a premature stop codon usually appears, giving a truncated, unstable or degraded protein. 4 = 3 + 1, so the frame shifts; Tay-Sachs disease from HEXA frameshifts is the lecture's example. Only multiples of 3 add or remove whole amino acids and keep the frame.",
   "notes": [
    "Only a multiple of 3 keeps the frame; the extra base shifts every codon downstream.",
    "",
    "A missense change alters one codon; a frameshift alters all codons after it.",
    "A C-terminal extension comes from a stop codon turned into a sense codon, readthrough; a frameshift usually brings a stop early.",
    "Synonymous changes are single substitutions that keep the amino acid; an insertion of 4 nucleotides shifts the frame."
   ],
   "miss": [
    "frame-kept",
    null,
    "frameshift-as-missense",
    "frameshift-as-readthrough",
    "insertion-synonymous"
   ],
   "tags": [
    "clinical-case",
    "Frameshift - Tay-Sachs"
   ],
   "level": "application",
   "sec": "s3",
   "followUps": {
    "0": [
     {
      "q": "Which insertion into an exon keeps the reading frame?",
      "options": [
       "One of 4 nucleotides",
       "One of 6 nucleotides",
       "One of 2 nucleotides",
       "One of 1 nucleotide"
      ],
      "answer": 1,
      "why": "Codons are read in threes, so an insertion or deletion keeps the frame only when it is a multiple of 3; 6 nucleotides add exactly two amino acids. Any other size shifts the frame.",
      "notes": [
       "4 is one more than 3, so the frame shifts by one base.",
       "",
       "2 is not a multiple of 3, so the frame shifts.",
       "A single base shifts every codon after it."
      ],
      "tags": [
       "Reading frame - multiples of 3"
      ],
      "level": "application"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/24.webp",
     "lec": "Gene mutations",
     "n": 24
    }
   ]
  },
  {
   "q": "A 6-year-old boy burns after a few minutes in the sun and already has several skin tumours. His skin cells cannot remove the thymine dimers that UV light forms. Which repair pathway is most likely defective?",
   "options": [
    "Base excision repair, which starts with a DNA glycosylase",
    "Mismatch repair, with MutS and MutL",
    "Non-homologous end joining, with Ku70/80",
    "Nucleotide excision repair, with XP proteins and TFIIH",
    "Homologous recombination, with BRCA1/2 and Rad51"
   ],
   "answer": 3,
   "why": "UV light at 260 nm joins adjacent thymines on one strand into dimers that distort the DNA, block replication and raise the risk of skin cancer and melanoma. Such bulky lesions are removed by nucleotide excision repair: XPC, TFIIH with the XPB and XPD helicases, XPA and RPA cut out the stretch, Pol δ or ε fills it and ligase seals it. A child who cannot remove the dimers has a defect in this pathway.",
   "notes": [
    "Base excision repair removes a single damaged base; a thymine dimer is a bulky lesion spanning two bases.",
    "Mismatch repair corrects mispaired bases and small insertions or deletions after replication.",
    "Non-homologous end joining ligates double-strand breaks, the lesion of gamma rays, not UV dimers.",
    "",
    "Homologous recombination repairs double-strand breaks using the sister chromatid."
   ],
   "miss": [
    "ber-for-dimers",
    "mmr-for-dimers",
    "nhej-for-dimers",
    null,
    "hr-for-dimers"
   ],
   "tags": [
    "clinical-case",
    "Nucleotide excision repair - thymine dimers"
   ],
   "level": "application",
   "sec": "s6",
   "followUps": {
    "0": [
     {
      "q": "Which lesion is base excision repair suited to?",
      "options": [
       "A single damaged base, removed by a glycosylase",
       "A thymine dimer distorting the helix",
       "A double-strand break from gamma rays",
       "A whole chromosome lost at cell division, as in monosomy"
      ],
      "answer": 0,
      "why": "In base excision repair a DNA glycosylase removes a single damaged base, AP endonuclease cuts, Pol β fills the gap and ligase seals it. Bulky lesions such as thymine dimers go to nucleotide excision repair.",
      "notes": [
       "",
       "Thymine dimers are bulky lesions, removed by nucleotide excision repair.",
       "Double-strand breaks go to homologous recombination or non-homologous end joining.",
       "A lost chromosome is a numerical anomaly, not a lesion that DNA repair fixes."
      ],
      "tags": [
       "Base excision repair"
      ],
      "level": "application"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/49.webp",
     "lec": "Gene mutations",
     "n": 49
    }
   ]
  },
  {
   "q": "A 45-year-old woman is treated with a nitrosourea, an alkylating drug. In one of her healthy cells a guanine becomes O6-methylguanine and is not repaired before replication. Which base-pair change results, and which kind of repair could have reversed the lesion without removing the base?",
   "options": [
    "G-C becomes A-T; direct repair by MGMT",
    "G-C becomes T-A; base excision by a glycosylase",
    "G-C becomes C-G; direct repair by MGMT",
    "A-T becomes G-C; direct repair by MGMT",
    "G-C becomes A-T; non-homologous end joining"
   ],
   "answer": 0,
   "why": "Alkylating agents, such as nitrogen mustards, nitrosoureas and platinum salts, make O6-methylguanine, which pairs with T instead of C. After replication the T pairs with A, so G-C becomes A-T, a transition. Direct repair, by MGMT, reverses specific lesions without removing bases, unlike base excision, which takes the damaged base out.",
   "notes": [
    "",
    "O6-methylguanine pairs with T, and that T then pairs with A, giving A-T; base excision also removes the base rather than reversing the lesion.",
    "O6-methylguanine pairs with T, not G; the result is A-T.",
    "The lesion starts on a G-C pair, which becomes A-T, not the reverse.",
    "End joining repairs double-strand breaks; this lesion is a single altered base."
   ],
   "miss": [
    null,
    "wrong-partner-for-o6meg",
    "o6meg-pairs-g",
    "direction-reversed",
    "nhej-for-base-lesion"
   ],
   "tags": [
    "clinical-case",
    "Alkylating agents - O6-methylguanine"
   ],
   "level": "application",
   "sec": "s5",
   "followUps": {
    "1": [
     {
      "q": "A G-C pair becomes A-T. How is this substitution classed?",
      "options": [
       "A transversion, purine for pyrimidine",
       "A transition, purine for purine and pyrimidine for pyrimidine",
       "A frameshift, as one base is replaced by another",
       "A transversion, pyrimidine for purine"
      ],
      "answer": 1,
      "why": "G and A are both purines, and C and T both pyrimidines, so G-C to A-T swaps like for like: a transition. A transversion swaps a purine for a pyrimidine or the reverse. Transitions are about twice as common.",
      "notes": [
       "G is replaced by A, a purine by a purine, not by a pyrimidine.",
       "",
       "A substitution replaces one base without shifting the frame.",
       "C is replaced by T, a pyrimidine by a pyrimidine, not by a purine."
      ],
      "tags": [
       "Transition versus transversion"
      ],
      "level": "application"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/genetics1-mutation/49.webp",
     "lec": "Gene mutations",
     "n": 49
    }
   ]
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>The scale decides the discipline</strong>: up to about <strong>1 kb</strong> is <strong>molecular genetics</strong>; <strong>hundreds of kb to 2–5 Mb</strong> is <strong>molecular cytogenetics</strong>; whole chromosomes are <strong>cytogenetics</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Germline against somatic</strong>: a <strong>germline</strong> mutation is in the gametes, is <strong>transmitted</strong>, and is then <strong>present in every cell of the descendant</strong>; a <strong>somatic</strong> one is <strong>not inherited</strong> and is confined to the mutated cell and its clone. <strong>Mosaicism</strong> is dated by its timing — <strong>somatic mosaicism early in embryogenesis, germline mosaicism during gonadal development</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Transition against transversion</strong>: a <strong>transition</strong> swaps <strong>like for like</strong> (purine for purine, pyrimidine for pyrimidine); a <strong>transversion</strong> swaps <strong>purine for pyrimidine</strong>. <strong>Transitions are about twice as common</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The substitution types and their examples</strong>: <strong>synonymous</strong> — same amino acid, usually neutral · <strong>missense</strong> — <strong>HBB Glu to Val in sickle cell disease</strong> · <strong>nonsense</strong> — a stop codon, <strong>DMD in Duchenne</strong>, β-globin codon 39 in β-thalassaemia · <strong>readthrough</strong> — a longer protein · <strong>frameshift</strong> — <strong>HEXA in Tay-Sachs</strong> · <strong>dominant-negative</strong> — <strong>FBN1 in Marfan</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The splice-site rule</strong>: an intron <strong>starts with GT (donor, 5′) and ends with AG (acceptor, 3′)</strong>. <strong>Donor</strong> mutations typically give <strong>intron retention</strong>; <strong>acceptor</strong> mutations give <strong>exon skipping</strong>; cryptic sites may also be used."
  },
  {
   "t": "note",
   "html": "<strong>The nomenclature prefixes</strong>: <strong>c.</strong> coding DNA · <strong>g.</strong> genomic · <strong>m.</strong> mitochondrial · <strong>r.</strong> RNA, in lower case · <strong>p.</strong> protein. <strong>The prefix is not a base</strong> — c.76A>T means <strong>position 76 of the coding sequence</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Spontaneous damage, by frequency per cell per generation</strong>: <strong>depurination about 10,000 — the most frequent</strong>, leaving an <strong>AP site</strong> · <strong>cytosine deamination 500–600</strong>, <strong>C → U</strong> which pairs with A, so <strong>C-G becomes T-A</strong> · <strong>depyrimidination about 20</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The mutagens, by lesion</strong>: <strong>UV at 260 nm</strong> → <strong>thymine dimers</strong> · <strong>gamma</strong> → <strong>double-strand breaks</strong> · <strong>alkylating agents</strong> → <strong>6-O-methylguanine pairs with T</strong>, so <strong>G-C becomes A-T</strong> · <strong>ROS</strong> → 8-oxoguanine · <strong>intercalators</strong> → blocked unwinding."
  },
  {
   "t": "note",
   "html": "<strong>Matching the repair pathway to the lesion</strong>: <strong>BER</strong> — <strong>a single damaged base</strong> (glycosylase, AP endonuclease, Pol β) · <strong>NER</strong> — <strong>bulky lesions such as thymine dimers</strong> · <strong>MMR</strong> — <strong>mispairs and small indels after replication</strong> · <strong>homologous recombination</strong> — double-strand breaks, <strong>accurate, uses the sister chromatid</strong> · <strong>non-homologous end joining</strong> — <strong>fast but error-prone</strong>."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Define gene mutation and its frequency.",
   "back": "Permanent DNA sequence change with a normal karyotype; 10⁻⁴-10⁻⁸ per gene per generation (~10⁻⁶), higher in large genes and at CpG hot spots."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Germline vs somatic mutation?",
   "back": "Germline: in gametes, inherited, in all offspring cells. Somatic: in body cells, limited to the individual and the mutant clone."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "What is mosaicism?",
   "back": "Coexistence of cells with different genotypes in one individual: somatic (early embryo) or germline (gonads)."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Transition vs transversion?",
   "back": "Transition: purine↔purine or pyrimidine↔pyrimidine (≈2× more common). Transversion: purine↔pyrimidine."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Non-pathogenic variants?",
   "back": "SNV/SNP (> 1%), STR (1-4 nt), VNTR (10-60 nt), CNV (copy number)."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Coding substitution types with examples?",
   "back": "Silent (NOD2), missense (sickle cell HBB Glu→Val), nonsense (DMD; β-thal codon 39), readthrough (extended protein)."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Consequences by gene region?",
   "back": "Exon: truncated/dominant-negative protein. Promoter: altered expression. Splice site: exon skipping, intron retention. 3′ UTR: mRNA instability."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Functional classes of mutations?",
   "back": "Loss-of-function, gain-of-function, hypomorphic, hypermorphic, conditional, lethal, dominant-negative, neutral."
  },
  {
   "id": "img-sub",
   "type": "image",
   "target": "sub",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Substitution. Transition: purine↔purine or pyrimidine↔pyrimidine (twice as common). Transversion: purine↔pyrimidine."
  },
  {
   "id": "img-silent",
   "type": "image",
   "target": "silent",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Synonymous (silent). Uses code degeneracy, often the 3rd base; usually neutral, occasionally affects splicing or regulation (e.g. NOD2, Crohn's)."
  },
  {
   "id": "img-mis",
   "type": "image",
   "target": "mis",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Missense. Changes one amino acid; conservative or non-conservative. Sickle cell disease: HBB Glu→Val."
  },
  {
   "id": "img-non",
   "type": "image",
   "target": "non",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Nonsense. Creates a stop codon: truncated, often degraded protein. Duchenne (DMD); β-thalassaemia codon 39 (Gln→stop)."
  },
  {
   "id": "img-read",
   "type": "image",
   "target": "read",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Readthrough. A stop codon becomes a sense codon, giving a C-terminally extended protein."
  },
  {
   "id": "img-fs",
   "type": "image",
   "target": "fs",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Frameshift. Insertion or deletion not multiple of 3 shifts the reading frame; e.g. Tay-Sachs (HEXA)."
  }
 ],
 "deeper": [
  {
   "title": "Why CpG sites mutate so often",
   "html": "<p>Cytosines in CpG pairs are often methylated. When a methylated cytosine loses its amino group spontaneously it becomes thymine, a normal DNA base that repair enzymes can miss, so a C→T transition is fixed. That is why CpG sites are mutation hot spots in many disease genes.</p><p class='src'>Source: the lecture's mutation frequency and hot-spot slides.</p>"
  },
  {
   "title": "Why one amino acid can cause sickle cell disease",
   "html": "<p>Replacing glutamic acid (charged) with valine (hydrophobic) at one position of β-globin creates a sticky patch on haemoglobin. When oxygen is low, the molecules stick together into long polymers that deform red cells into sickles, which block small vessels and are destroyed early. A single missense change thus explains a whole disease.</p><p class='src'>Source: the lecture's sickle cell example.</p>"
  }
 ],
 "resources": [
  {
   "title": "Mutation (NHGRI glossary)",
   "url": "https://www.genome.gov/genetics-glossary/Mutation",
   "kind": "Website",
   "why": "Short definition with examples.",
   "note": ""
  },
  {
   "title": "Sickle cell disease (NHS)",
   "url": "https://www.nhs.uk/conditions/sickle-cell-disease/",
   "kind": "Article",
   "why": "The classic missense-mutation disease.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Mutation (NHGRI glossary)",
   "url": "https://www.genome.gov/genetics-glossary/Mutation"
  },
  {
   "name": "Sickle cell disease (NHS)",
   "url": "https://www.nhs.uk/conditions/sickle-cell-disease/"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 0.5,
  "target": 39,
  "styleNote": "Molecular biology exam, January 2023: a short stem, five options, choose all; its one item here asked what a nomenclature string such as c.546dupT means. Wrong options here read the c. prefix as a base or as mitochondrial DNA, swap transitions and transversions or STRs and VNTRs, give a nonsense mutation the readthrough result, or pair a disease with the wrong mutation type. Short cases give a codon change, an in-frame deletion or an error-rate calculation with clean numbers in the stem."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["genetics1-chromosomal"] = {
 "id": "genetics1-chromosomal",
 "subject": "genetics1",
 "group": "Molecular genetics",
 "title": "Chromosomal anomalies: detection and characterisation",
 "sourceFile": "Chapter 8 Chromosomal Anomalies - Techniques for Detection and Characterization.pdf (Molecular Genetics, Pr. Amal Oudghiri)",
 "sourceUrl": "https://drive.google.com/file/d/1LaZv0ZE2foOZymy9-w7xPYQKAiqIA59I/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Classification by origin and distribution",
   "html": "<p>Chromosomal anomalies are classified by <strong>origin</strong>, by <strong>cellular distribution</strong> and by <strong>type</strong> (numerical or structural). Scale: gene-level lesions (a few bp up to hundreds of kb) belong to molecular genetics; chromosome-level lesions (about 2-5 Mb and above) to cytogenetics and molecular cytogenetics; the genome is about 3 × 10⁹ bp.</p><table><thead><tr><th>Class</th><th>Definition</th></tr></thead><tbody><tr><td>Constitutional</td><td>Present in all organs; the accident occurred in a gamete before fertilisation, or shortly after, de novo, in a zygote cell</td></tr><tr><td>Acquired</td><td>Affects a single organ, others normal; arose during the person's life; may go with a cancerous process in that organ</td></tr><tr><td>Homogeneous</td><td>All cells of the examined tissue carry the anomaly</td></tr><tr><td>Mosaic</td><td>Only some cells carry it, others are normal; from post-zygotic nondisjunction; rarer than homogeneous numerical anomalies but common for sex chromosomes</td></tr></tbody></table>"
  },
  {
   "id": "s1",
   "title": "Numerical anomalies",
   "html": "<p><strong>Aneuploidy</strong>: loss of a whole chromosome (<strong>monosomy</strong>) or gain of one or more (<strong>trisomy</strong>), from <strong>nondisjunction</strong> in meiosis. It can affect autosomes or sex chromosomes and causes developmental delay, congenital anomalies and infertility. Nondisjunction of homologues in meiosis I gives gametes n+1, n+1, n-1, n-1; nondisjunction of sister chromatids in meiosis II gives n+1, n-1, n, n.</p><table><thead><tr><th>Trisomy</th><th>Syndrome</th><th>Prevalence</th><th>Viability</th><th>Features</th></tr></thead><tbody><tr><td>13</td><td>Patau</td><td>About 1:10 000-1:20 000</td><td>Usually non-viable, most die within 1 year</td><td>Microphthalmia, cleft lip and palate, polydactyly, heart defects</td></tr><tr><td>18</td><td>Edwards</td><td>About 1:5 000</td><td>Usually non-viable, high neonatal mortality</td><td>Growth retardation, microcephaly, rocker-bottom feet, overlapping fingers</td></tr><tr><td>21</td><td>Down</td><td>About 1:700</td><td>Viable, survival into adulthood common</td><td>Mild to moderate intellectual disability, hypotonia, typical face, AV canal defects</td></tr></tbody></table><table><thead><tr><th>Karyotype</th><th>Syndrome</th><th>Prevalence</th><th>Features</th></tr></thead><tbody><tr><td>47,XXY</td><td>Klinefelter</td><td>About 1:500 male births</td><td>Tall, small testes, infertility, mild underdevelopment of secondary sexual traits; normal cognition, possible language delay or dyslexia</td></tr><tr><td>47,XXX</td><td>Triple X</td><td>About 1:1 000 female births</td><td>Tall, mostly normal; only about 10% diagnosed</td></tr><tr><td>47,XYY</td><td>Double Y</td><td>About 1:840 male births</td><td>Tall, normal fertility, usually normal phenotype; some behavioural issues</td></tr><tr><td>45,X</td><td>Turner</td><td>About 1:2 000 female births</td><td>Short stature, gonadal dysgenesis, primary amenorrhoea, cardiovascular anomalies; usually normal cognition</td></tr></tbody></table><p><strong>Polyploidy</strong>: gain of complete haploid sets (n = 23); rare and usually lethal. The commonest is <strong>triploidy</strong>, 3n = 69, ending in spontaneous abortion; tetraploidy is 4n = 92. It arises from fertilisation of one egg by two sperm or from failure of the zygote to divide. Terminology: euploidy covers monoploidy, diploidy and polyploidy; aneuploidy covers hypoploidy (monosomy 2n-1, nullisomy 2n-2) and hyperploidy (trisomy).</p><table><thead><tr><th>Mechanism</th><th>Origin</th><th>Detail</th></tr></thead><tbody><tr><td>Digyny</td><td>Maternal</td><td>Diploid egg plus a normal sperm; digyny I from meiosis I and digyny II from meiosis II nondisjunction in the oocyte</td></tr><tr><td>Diandry, dispermy</td><td>Paternal</td><td>Normal egg fertilised by two sperm</td></tr><tr><td>Diandry, diplospermy</td><td>Paternal</td><td>Normal egg fertilised by a diploid sperm; diplospermy I is meiosis I and diplospermy II is meiosis II nondisjunction in the sperm</td></tr></tbody></table><p>Examples: 69,XMXPY is diplospermy I because X and Y separate in meiosis I; 69,XMXPX and 69,XMYY are diplospermy II.</p>"
  },
  {
   "id": "s2",
   "title": "Structural anomalies",
   "html": "<p>Structural anomalies come from chromosome breaks followed by abnormal rejoining and can involve one or two chromosomes. <strong>Balanced</strong> rearrangements gain or lose no material; the carrier is usually normal but can produce unbalanced gametes, causing spontaneous abortion or congenital anomalies. <strong>Unbalanced</strong> ones gain or lose material (partial trisomy or monosomy), de novo or from a parent's balanced rearrangement.</p><table><thead><tr><th>Anomaly</th><th>Mechanism</th><th>Notes</th></tr></thead><tbody><tr><td>Terminal deletion</td><td>One break, distal segment lost</td><td>Needs a neotelomere to be stable</td></tr><tr><td>Interstitial deletion</td><td>Two breaks in one arm, middle segment lost</td><td>Partial monosomy; 46,XY,4p- gives dysmorphia and intellectual disability; del(7)(p14.2p15.1) is the region between those bands on 7p</td></tr><tr><td>Isochromosome</td><td>One arm lost, the other duplicated</td><td>Unbalanced; 46,X,i(Xq) resembles Turner syndrome, as 45,X; i(12p)</td></tr><tr><td>Ring chromosome</td><td>One break on each arm, ends fuse</td><td>Telomeric fragments lost, partial monosomy; 46,XX,r(13) with multiple malformations</td></tr><tr><td>Inversion</td><td>Two breaks, segment turned 180 degrees and reinserted</td><td>Paracentric excludes the centromere, pericentric includes it</td></tr><tr><td>Duplication</td><td>Fragment duplicated: tandem, reverse tandem, terminal tandem</td><td>Partial trisomy, three copies of the genes, unbalanced</td></tr><tr><td>Insertion</td><td>Fragment moves into another chromosome</td><td>Usually balanced; carrier normal, gametes unbalanced</td></tr><tr><td>Robertsonian translocation</td><td>Two acrocentric chromosomes (13, 14, 15, 21, 22) fuse at the centromeres</td><td>Short arms lost, one centromere inactivated; carrier has 45 chromosomes and is often normal; common ones t(13;14), t(14;22), t(14;21)</td></tr><tr><td>Reciprocal translocation</td><td>Segments exchanged between two non-homologous chromosomes</td><td>Carriers balanced and asymptomatic; offspring may get partial trisomy or monosomy</td></tr></tbody></table><p>A Robertsonian carrier makes 6 types of conception: normal, balanced carrier, trisomy 21, monosomy 21, trisomy 14 and monosomy 14. Only three are viable, so with t(14;21) the chance of Down syndrome among live births is 1/3; the others end in miscarriage.</p>"
  },
  {
   "id": "s3",
   "title": "Detection techniques",
   "html": "<table><thead><tr><th>Technique</th><th>Scope and resolution</th><th>Detects</th><th>Limits</th></tr></thead><tbody><tr><td>Karyotype</td><td>Whole genome; low, 5-10 Mb; conventional and high-resolution banding, 550-850 bands</td><td>Large numerical and structural anomalies, including balanced translocations and inversions</td><td>Misses changes under 5 Mb; needs dividing metaphase cells; Trypsin-Giemsa banding</td></tr><tr><td>FISH</td><td>Targeted probe; medium, 100 kb-1 Mb</td><td>Aneuploidy rapidly in interphase cells, microdeletions and duplications, confirms rearrangements</td><td>Needs a prior hypothesis and probe choice; only probed regions</td></tr><tr><td>Chromosomal microarray (CMA)</td><td>Genome-wide; high, 10-50 kb</td><td>CNVs, deletions and duplications; regions of homozygosity on SNP arrays</td><td>Cannot detect balanced rearrangements; low-level mosaicism may be missed</td></tr><tr><td>MLPA</td><td>Gene or exon level; single exons</td><td>Exonic deletions and duplications, as in DMD, MSH2, BRCA1; rapid and inexpensive</td><td>Probe-dependent; misses novel rearrangements</td></tr><tr><td>NGS</td><td>Sequence level; 1 bp</td><td>SNVs, small indels, small CNVs; exome or panels</td><td>Limited for large structural anomalies, balanced translocations and whole-chromosome aneuploidy</td></tr></tbody></table><p>CMA is the first-line test for developmental delay, autism spectrum disorder and intellectual disability. It labels patient and reference DNA differently and compares copy number per spot: 2 against 2 is normal, 3 against 2 a gain, 1 against 2 a loss. NGS workflow: DNA extraction, library preparation, sequencing, then read alignment and variant calling; it complements CMA and the karyotype.</p>"
  }
 ],
 "exam": [
  "Constitutional (all tissues) vs acquired (one organ, e.g. cancer).",
  "Homogeneous vs mosaic (post-zygotic nondisjunction).",
  "Aneuploidy from meiotic nondisjunction: monosomy, trisomy.",
  "Trisomy 21 ~1:700 (viable); 18 ~1:5,000; 13 usually non-viable.",
  "47,XXY Klinefelter; 45,X Turner; 47,XXX; 47,XYY.",
  "Triploidy (69): digyny or diandry (dispermy, diplospermy).",
  "Balanced carriers are normal but make unbalanced gametes.",
  "Deletions, isochromosome, ring, inversion (para-/pericentric), duplication.",
  "Robertsonian: two acrocentrics (13, 14, 15, 21, 22), 45 chromosomes; t(14;21) → Down risk.",
  "Karyotype 5-10 Mb; FISH 100 kb-1 Mb; CMA 10-50 kb (not balanced); MLPA exons; NGS nucleotides."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Detecting chromosomal anomalies: resolution ladder",
   "caption": "From whole karyotype to single nucleotides. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"180\" y1=\"70\" x2=\"195\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"355\" y1=\"70\" x2=\"370\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"530\" y1=\"70\" x2=\"545\" y2=\"70\"/><line stroke=\"#8a8a8a\" stroke-width=\"2\" marker-end=\"url(#ah)\" x1=\"705\" y1=\"70\" x2=\"280\" y2=\"200\"/>",
   "parts": {
    "kar": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"20\" y=\"40\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Karyotype:",
      "5-10 Mb, whole genome"
     ],
     "lx": 100,
     "ly": 68
    },
    "fish": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"195\" y=\"40\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "FISH: 100 kb-1 Mb,",
      "targeted probe"
     ],
     "lx": 275,
     "ly": 68
    },
    "cma": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"370\" y=\"40\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Microarray (CMA):",
      "10-50 kb, CNVs"
     ],
     "lx": 450,
     "ly": 68
    },
    "mlpa": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"545\" y=\"40\" width=\"160\" height=\"60\" rx=\"10\"/>",
     "label": [
      "MLPA: exon-level",
      "copy number"
     ],
     "lx": 625,
     "ly": 68
    },
    "ngs": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"280\" y=\"170\" width=\"200\" height=\"60\" rx=\"10\"/>",
     "label": [
      "NGS: nucleotide",
      "level (SNVs, indels)"
     ],
     "lx": 380,
     "ly": 198
    }
   },
   "arrows": {
    "kar": [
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
    "fish": [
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
    "cma": [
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
    "mlpa": [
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
    "ngs": [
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
    ]
   }
  },
  "mindmap": {
   "root": "Chromosomal anomalies",
   "branches": [
    [
     "Classification",
     [
      "Constitutional vs acquired",
      "Homogeneous vs mosaic",
      "Numerical vs structural"
     ]
    ],
    [
     "Aneuploidy",
     [
      "Nondisjunction",
      "T13, T18, T21",
      "XXY, XXX, XYY, 45,X"
     ]
    ],
    [
     "Polyploidy",
     [
      "Triploidy 69",
      "Digyny, diandry"
     ]
    ],
    [
     "Structural",
     [
      "Deletion, ring, isochromosome",
      "Inversion: para/peri",
      "Duplication",
      "Robertsonian, reciprocal"
     ]
    ],
    [
     "Techniques",
     [
      "Karyotype 5-10 Mb",
      "FISH 100 kb-1 Mb",
      "CMA 10-50 kb",
      "MLPA",
      "NGS"
     ]
    ]
   ]
  }
 },
 "mcqs": [
  {
   "q": "Triploidy is :",
   "options": [
    "Structural chromosomal aberration",
    "Numerical chromosomal aberration",
    "An euploidy",
    "An aneuploidy",
    "Caused by chromosomal nondisjunction"
   ],
   "answers": [
    1,
    2,
    4
   ],
   "multi": true,
   "why": "Triploidy, 3n = 69, is a polyploidy: a numerical anomaly in which whole haploid sets are gained, so it belongs to euploidy, unlike aneuploidies such as monosomy or trisomy. It arises from dispermy or from a diploid gamete, a diploid egg (digyny) or a diploid sperm (diplospermy), the latter two by meiotic nondisjunction of the whole set. The printed key left out nondisjunction, but slides 20-21 give it as a mechanism. It usually ends in spontaneous abortion.",
   "notes": [
    "Structural aberrations come from chromosome breaks and abnormal rejoining; triploidy changes the number of whole sets.",
    "",
    "",
    "Aneuploidy is the gain or loss of single chromosomes, as in trisomy or monosomy; triploidy adds a whole set.",
    "True for digyny and diplospermy: a diploid gamete forms when meiosis I or II fails to separate the whole set (slides 20-21). Dispermy is the other route."
   ],
   "tags": [
    "triploidy - classification"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    "triploidy-structural",
    null,
    null,
    "triploidy-aneuploidy",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/19.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 19
    }
   ],
   "origin": {
    "kind": "past",
    "paper": "y1-molbio-jan23",
    "label": "Molecular biology exam 2023"
   },
   "followUps": {},
   "clip": {
    "url": "https://www.youtube.com/watch?v=Ehzf_LuhTvk",
    "start": 0,
    "end": 143,
    "caption": "Triploidy compared with trisomy: whole extra set of chromosomes versus one extra chromosome."
   }
  },
  {
   "q": "A constitutional chromosomal anomaly:",
   "options": [
    "Can arise in a gamete before fertilisation",
    "Is present in all organs",
    "Arises during the individual's adult life",
    "Affects only a single organ",
    "Can arise de novo shortly after fertilisation"
   ],
   "answers": [
    0,
    1,
    4
   ],
   "multi": true,
   "why": "A constitutional anomaly is found in all organs: the accident happened before fertilisation in one of the gametes, or shortly after, de novo, in a cell of the zygote. An acquired anomaly arises during life and affects one organ.",
   "notes": [
    "",
    "",
    "An accident during the individual's lifetime gives an acquired anomaly, as in a cancer.",
    "Involvement of a single organ defines an acquired anomaly.",
    ""
   ],
   "tags": [
    "chromosomal anomaly - constitutional"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    null,
    null,
    "constitutional-vs-acquired",
    "constitutional-vs-acquired",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/05.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 5
    }
   ],
   "followUps": {}
  },
  {
   "q": "A 60-year-old man with leukaemia has a translocation in his bone marrow cells, while his skin fibroblasts have a normal karyotype. The anomaly is:",
   "options": [
    "Constitutional",
    "Inherited",
    "Acquired",
    "Present since conception"
   ],
   "answer": 2,
   "why": "An acquired anomaly affects one organ, here the marrow, while the others are normal; it arose during the person's lifetime and may go with a cancerous process in that organ.",
   "notes": [
    "A constitutional anomaly would be found in all organs, including the skin.",
    "An inherited anomaly would be present from conception in every tissue.",
    "",
    "Normal fibroblasts show that the anomaly arose later, in the marrow only."
   ],
   "tags": [
    "chromosomal anomaly - acquired"
   ],
   "level": "vignette",
   "sec": "s0",
   "miss": [
    "acquired-as-constitutional",
    "acquired-as-inherited",
    null,
    "acquired-as-constitutional"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/05.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 5
    }
   ],
   "followUps": {}
  },
  {
   "q": "Mosaic numerical chromosomal anomalies result from:",
   "options": [
    "Nondisjunction in maternal meiosis I",
    "Post-zygotic nondisjunction",
    "A reciprocal translocation in a parent",
    "Fertilisation of one egg by two sperm"
   ],
   "answer": 1,
   "why": "In a mosaic, only some cells of the tissue carry the anomaly and the others are normal; this comes from nondisjunction after the zygote has formed. Mosaics are rarer than homogeneous numerical anomalies but common for sex chromosomes.",
   "notes": [
    "A meiotic error is carried by the gamete into every cell of the zygote, giving a homogeneous anomaly.",
    "",
    "A parental translocation gives unbalanced gametes, not a mixture of cell lines.",
    "Dispermy gives triploidy in the zygote, not a mixture of normal and abnormal cells."
   ],
   "tags": [
    "mosaic anomaly - mechanism"
   ],
   "level": "understanding",
   "sec": "s0",
   "miss": [
    "mosaic-meiotic",
    null,
    "mosaic-translocation",
    "mosaic-dispermy"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/07.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 7
    }
   ],
   "followUps": {}
  },
  {
   "q": "Nondisjunction of a pair of homologous chromosomes in meiosis I gives which set of four gametes?",
   "options": [
    "n+1, n+1, n+1, n-1",
    "n, n, n, n",
    "n+1, n-1, n, n",
    "n+1, n+1, n-1, n-1"
   ],
   "answer": 3,
   "why": "In meiosis I both homologues go to one cell, so both of its gametes are n+1 and both from the other cell are n-1. In meiosis II only one cell's sister chromatids fail to separate, giving n+1, n-1, n and n.",
   "notes": [
    "Chromosomes are conserved: every extra copy in one gamete is missing from another.",
    "Nondisjunction always leaves gametes with a wrong chromosome number.",
    "Two normal gametes result from nondisjunction in meiosis II, where only one of the two cells is affected.",
    ""
   ],
   "tags": [
    "nondisjunction - meiosis I gametes"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "nondisjunction-count",
    "nondisjunction-no-effect",
    "mi-vs-mii",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/10.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 10
    }
   ],
   "followUps": {}
  },
  {
   "q": "Trisomy 21:",
   "options": [
    "Typically causes rocker-bottom feet",
    "Usually causes death within the first year",
    "Affects about 1 in 700 live births",
    "Allows survival into adulthood",
    "Is associated with AV canal defects"
   ],
   "answers": [
    2,
    3,
    4
   ],
   "multi": true,
   "why": "Down syndrome affects about 1 in 700 live births, is viable with survival into adulthood common, and causes mild to moderate intellectual disability, hypotonia, typical facial features and AV canal defects.",
   "notes": [
    "Rocker-bottom feet and overlapping fingers are features of trisomy 18.",
    "Death within a year is typical of trisomy 13; trisomy 21 is viable.",
    "",
    "",
    ""
   ],
   "tags": [
    "trisomy 21 - features"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "down-vs-edwards",
    "down-vs-patau",
    null,
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/12.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 12
    }
   ],
   "followUps": {}
  },
  {
   "q": "A newborn has microphthalmia, cleft lip and palate, polydactyly and a congenital heart defect. The most likely karyotype is:",
   "options": [
    "47,XX,+13",
    "47,XX,+18",
    "47,XX,+21",
    "45,X"
   ],
   "answer": 0,
   "why": "Patau syndrome, trisomy 13, combines microphthalmia, cleft lip or palate, polydactyly and heart defects; it is usually non-viable, with most children dying within a year.",
   "notes": [
    "",
    "Trisomy 18 gives growth retardation, microcephaly, rocker-bottom feet and overlapping fingers.",
    "Trisomy 21 gives hypotonia, typical facies and AV canal defects, without polydactyly.",
    "Turner syndrome gives short stature and gonadal dysgenesis, not this neonatal picture."
   ],
   "tags": [
    "trisomy 13 - Patau syndrome"
   ],
   "level": "vignette",
   "sec": "s1",
   "miss": [
    null,
    "patau-vs-edwards",
    "patau-vs-down",
    "patau-vs-turner"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/12.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 12
    }
   ],
   "followUps": {}
  },
  {
   "q": "A newborn has growth retardation, microcephaly, rocker-bottom feet and overlapping fingers. The most likely diagnosis is:",
   "options": [
    "Down syndrome",
    "Patau syndrome",
    "Edwards syndrome",
    "Turner syndrome"
   ],
   "answer": 2,
   "why": "Edwards syndrome, trisomy 18, about 1 in 5 000 live births, gives growth retardation, microcephaly, rocker-bottom feet and overlapping fingers, with high neonatal mortality.",
   "notes": [
    "Down syndrome is marked by hypotonia, typical facies and AV canal defects.",
    "Patau syndrome is marked by microphthalmia, cleft lip or palate and polydactyly.",
    "",
    "Turner syndrome is a 45,X monosomy with short stature and gonadal dysgenesis."
   ],
   "tags": [
    "trisomy 18 - Edwards syndrome"
   ],
   "level": "vignette",
   "sec": "s1",
   "miss": [
    "edwards-vs-down",
    "edwards-vs-patau",
    null,
    "edwards-vs-turner"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/12.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 12
    }
   ],
   "followUps": {}
  },
  {
   "q": "A tall 25-year-old man is investigated for infertility. He has small testes and normal cognition. His karyotype is most likely:",
   "options": [
    "45,X",
    "47,XXY",
    "47,XY,+21",
    "47,XYY"
   ],
   "answer": 1,
   "why": "Klinefelter syndrome, an extra X in a male, about 1 in 500 male births: tall stature, small testes, infertility and mild underdevelopment of secondary sexual traits, with normal cognition, sometimes language delay or dyslexia.",
   "notes": [
    "45,X is Turner syndrome, in females of short stature.",
    "",
    "Trisomy 21 causes intellectual disability and typical facies, not this picture.",
    "47,XYY men are tall but usually have normal fertility."
   ],
   "tags": [
    "Klinefelter syndrome"
   ],
   "level": "vignette",
   "sec": "s1",
   "miss": [
    "klinefelter-vs-turner",
    null,
    "klinefelter-vs-down",
    "klinefelter-vs-xyy"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/14.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 14
    }
   ],
   "followUps": {}
  },
  {
   "q": "A 16-year-old girl of short stature is seen for primary amenorrhoea. Her karyotype is most likely:",
   "options": [
    "47,XXY",
    "47,XX,+18",
    "47,XXX",
    "45,X"
   ],
   "answer": 3,
   "why": "Turner syndrome, 45,X, about 1 in 2 000 female births: short stature, gonadal dysgenesis, primary amenorrhoea and cardiovascular anomalies, usually with normal cognition.",
   "notes": [
    "Klinefelter syndrome gives a tall male with small testes.",
    "Trisomy 18 is usually lethal in infancy.",
    "Triple X females are tall with a mostly normal phenotype.",
    ""
   ],
   "tags": [
    "Turner syndrome"
   ],
   "level": "vignette",
   "sec": "s1",
   "miss": [
    "turner-vs-klinefelter",
    "turner-vs-edwards",
    "turner-vs-triplex",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/14.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 14
    }
   ],
   "followUps": {}
  },
  {
   "q": "Regarding sex chromosome aneuploidies:",
   "options": [
    "47,XYY males are usually tall with normal fertility",
    "47,XXX females are tall with a mostly normal phenotype",
    "Only about 10% of triple X cases are diagnosed",
    "Klinefelter syndrome causes severe intellectual disability",
    "Turner syndrome is a trisomy of the X chromosome"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "Double Y: about 1 in 840 male births, tall, fertile, usually normal. Triple X: about 1 in 1 000 female births, tall, mostly normal, only about 10% diagnosed. Klinefelter: tall, infertile, normal cognition. Turner, 45,X: short, gonadal dysgenesis.",
   "notes": [
    "",
    "",
    "",
    "Cognition is normal in Klinefelter syndrome, with possible language delay or dyslexia.",
    "Turner syndrome, 45,X, is a monosomy."
   ],
   "tags": [
    "sex chromosome aneuploidies"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    null,
    null,
    "klinefelter-cognition",
    "turner-monosomy"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/14.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 14
    }
   ],
   "followUps": {}
  },
  {
   "q": "Polyploidy is defined as the gain of:",
   "options": [
    "A second centromere on one chromosome",
    "One extra copy of a single chromosome",
    "One or more complete sets of chromosomes",
    "A duplicated segment of one chromosome"
   ],
   "answer": 2,
   "why": "Polyploidy adds whole haploid sets of 23 chromosomes; it is rare and usually lethal in humans, the most common form being triploidy, which ends in spontaneous abortion.",
   "notes": [
    "A second centromere describes a dicentric chromosome, a structural anomaly.",
    "Gaining one chromosome is a trisomy, an aneuploidy.",
    "",
    "A duplicated segment is a structural anomaly, a partial trisomy."
   ],
   "tags": [
    "polyploidy - definition"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    "polyploidy-vs-dicentric",
    "polyploidy-vs-trisomy",
    null,
    "polyploidy-vs-duplication"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/19.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 19
    }
   ],
   "followUps": {}
  },
  {
   "q": "How many chromosomes does a tetraploid human cell contain?",
   "options": [
    "92",
    "47",
    "46",
    "69"
   ],
   "answer": 0,
   "why": "The haploid set is n = 23, so 4n = 4 x 23 = 92; triploidy is 3n = 69 and diploidy 2n = 46.",
   "notes": [
    "",
    "47 is 2n + 1, a trisomy.",
    "46 is the normal diploid number, 2n.",
    "69 is 3 x 23, triploidy."
   ],
   "tags": [
    "polyploidy - chromosome counts"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    null,
    "polyploid-vs-trisomy",
    "polyploid-vs-diploid",
    "tetraploid-vs-triploid"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/19.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 19
    }
   ],
   "followUps": {}
  },
  {
   "q": "Triploidy can result from fertilisation of:",
   "options": [
    "A diploid egg by a normal sperm",
    "An egg carrying a Robertsonian translocation",
    "An egg carrying an extra chromosome 21",
    "A normal egg by two sperm",
    "A normal egg by a diploid sperm"
   ],
   "answers": [
    0,
    3,
    4
   ],
   "multi": true,
   "why": "Triploidy arises by diandry, two paternal sets from dispermy or a diploid sperm, or by digyny, a diploid egg fertilised by a normal haploid sperm.",
   "notes": [
    "",
    "A Robertsonian translocation gives unbalanced gametes for single chromosomes, not an extra set.",
    "One extra chromosome gives trisomy 21, an aneuploidy, not a third set.",
    "",
    ""
   ],
   "tags": [
    "triploidy - mechanisms"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    "triploidy-vs-robertsonian",
    "triploidy-vs-trisomy",
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/20.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 20
    },
    {
     "src": "files/slides/genetics1-chromosomal/21.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 21
    }
   ],
   "followUps": {}
  },
  {
   "q": "A triploid fetus is 69,XXY, with one X from the mother and an X and a Y from a single diploid sperm. That sperm arose from nondisjunction in:",
   "options": [
    "Meiosis II of the father",
    "Meiosis I of the father",
    "Meiosis I of the mother",
    "Meiosis II of the mother"
   ],
   "answer": 1,
   "why": "X and Y are a homologous pair that separate in meiosis I, so a sperm carrying both comes from failure of meiosis I: 69,XMXPY is diplospermy I, while 69,XMXPXP and 69,XMYY are diplospermy II.",
   "notes": [
    "Failure of meiosis II keeps sister chromatids together, giving sperm with two X or two Y chromosomes, not one of each.",
    "",
    "The extra set here is paternal: both X and Y came from the sperm.",
    "The mother gave only one X; the extra set is paternal."
   ],
   "tags": [
    "triploidy - diplospermy"
   ],
   "level": "application",
   "sec": "s1",
   "miss": [
    "diplospermy-ii",
    null,
    "digyny-vs-diandry",
    "digyny-vs-diandry"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/21.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 21
    }
   ],
   "followUps": {}
  },
  {
   "q": "Balanced structural rearrangements:",
   "options": [
    "Can produce unbalanced gametes",
    "Cause partial trisomies in the carrier",
    "Involve no gain or loss of chromosomal material",
    "Usually have no phenotypic effect in the carrier",
    "Cannot be passed on to children"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "Structural anomalies come from breaks and abnormal rejoining. Balanced ones lose or gain nothing and usually leave the carrier normal, but can give unbalanced gametes, causing spontaneous abortion or congenital anomalies.",
   "notes": [
    "",
    "Partial trisomies and monosomies are the result of unbalanced rearrangements.",
    "",
    "",
    "Carriers can transmit them, balanced or as unbalanced gametes."
   ],
   "tags": [
    "structural anomalies - balanced"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    null,
    "balanced-vs-unbalanced",
    null,
    null,
    "balanced-not-inherited"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/pg23.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 23
    }
   ]
  },
  {
   "q": "A terminal deletion results from:",
   "options": [
    "Two breaks in one arm with loss of the middle",
    "One break on each arm with fusion of the ends",
    "Two breaks with a 180 degree turn of the segment",
    "One break with loss of the distal segment"
   ],
   "answer": 3,
   "why": "A terminal deletion is a single break with loss of the distal segment; the chromosome needs a new telomere, a neotelomere, to be stable.",
   "notes": [
    "Two breaks in one arm with loss of the middle segment is an interstitial deletion.",
    "Breaks on both arms with fusion of the ends form a ring chromosome.",
    "A segment turned 180 degrees is an inversion.",
    ""
   ],
   "tags": [
    "terminal deletion"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "terminal-vs-interstitial",
    "terminal-vs-ring",
    "terminal-vs-inversion",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/24.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 24
    }
   ],
   "followUps": {}
  },
  {
   "q": "Breaks occur once on each arm and the broken ends fuse. The result is:",
   "options": [
    "An isochromosome",
    "An interstitial deletion",
    "A ring chromosome",
    "A pericentric inversion"
   ],
   "answer": 2,
   "why": "A ring chromosome forms when the ends left by one break on each arm fuse into a circle; the telomeric fragments are lost, giving partial monosomy, as in the ring chromosome 13 of a girl with multiple malformations.",
   "notes": [
    "An isochromosome has two identical arms after loss of one arm and duplication of the other.",
    "An interstitial deletion needs two breaks in the same arm.",
    "",
    "In a pericentric inversion the segment between the two breaks is turned 180 degrees and reinserted, not fused into a circle."
   ],
   "tags": [
    "ring chromosome"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "ring-vs-iso",
    "ring-vs-interstitial",
    null,
    "ring-vs-pericentric"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/pg26.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 26
    }
   ]
  },
  {
   "q": "An isochromosome is a chromosome with:",
   "options": [
    "Two identical arms",
    "An inverted segment",
    "Arms fused into a circle",
    "Two active centromeres"
   ],
   "answer": 0,
   "why": "An isochromosome has lost one arm and duplicated the other, an unbalanced rearrangement; examples are i(Xq) in Turner syndrome and i(12p).",
   "notes": [
    "",
    "A segment turned 180 degrees defines an inversion.",
    "A circular chromosome is a ring chromosome.",
    "Two centromeres describe a dicentric chromosome, as briefly formed in a Robertsonian fusion."
   ],
   "tags": [
    "isochromosome"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "iso-vs-inversion",
    "iso-vs-ring",
    "iso-vs-dicentric"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/24.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 24
    }
   ],
   "followUps": {}
  },
  {
   "q": "A girl with the karyotype 46,X,i(Xq) has a phenotype resembling:",
   "options": [
    "Klinefelter syndrome",
    "Down syndrome",
    "Triple X syndrome",
    "Turner syndrome"
   ],
   "answer": 3,
   "why": "In i(Xq) the short arm of one X is lost and the long arm duplicated, so Xp genes are present only once, as in 45,X: the phenotype is close to Turner syndrome.",
   "notes": [
    "Klinefelter syndrome is an extra X chromosome in a male.",
    "Down syndrome is trisomy 21, unrelated to the X chromosome.",
    "Triple X is a gain of a whole X; i(Xq) loses the short arm.",
    ""
   ],
   "tags": [
    "isochromosome Xq - Turner"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "ixq-klinefelter",
    "ixq-down",
    "ixq-triplex",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/24.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 24
    }
   ],
   "followUps": {}
  },
  {
   "q": "In a paracentric inversion, the inverted segment:",
   "options": [
    "Includes the centromere",
    "Does not include the centromere",
    "Is lost from the chromosome",
    "Moves to another chromosome"
   ],
   "answer": 1,
   "why": "An inversion has 2 breaks; the segment turns 180 degrees and reintegrates into the same chromosome. Paracentric inversions exclude the centromere, pericentric inversions include it.",
   "notes": [
    "An inversion including the centromere is pericentric.",
    "",
    "Losing a segment is a deletion; an inversion reintegrates it.",
    "Moving a fragment to another chromosome is an insertion."
   ],
   "tags": [
    "inversion - paracentric vs pericentric"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "para-vs-peri",
    null,
    "inversion-vs-deletion",
    "inversion-vs-insertion"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/27.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 27
    }
   ],
   "followUps": {}
  },
  {
   "q": "A duplication of a chromosome segment is considered:",
   "options": [
    "A partial monosomy",
    "A polyploidy",
    "A partial trisomy",
    "A balanced rearrangement"
   ],
   "answer": 2,
   "why": "A duplication gives 3 copies of the genes in the segment, so it is a partial trisomy and an unbalanced rearrangement that can cause malformations and developmental disorders.",
   "notes": [
    "Partial monosomy is the result of a deletion.",
    "Polyploidy adds whole chromosome sets, not one segment.",
    "",
    "Extra material makes a duplication unbalanced."
   ],
   "tags": [
    "duplication"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "dup-vs-del",
    "dup-vs-polyploidy",
    null,
    "dup-balanced"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/pg28.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 28
    }
   ]
  },
  {
   "q": "The notation del(7)(p14.2p15.1) describes a deletion:",
   "options": [
    "Between bands p14.2 and p15.1 of the short arm of chromosome 7",
    "Between bands 14 and 15 of the short arm of chromosome 1",
    "Between bands p14.2 and p15.1 of the long arm of chromosome 7",
    "Of the whole short arm of chromosome 7 from band p14.2"
   ],
   "answer": 0,
   "why": "del(7) names chromosome 7, and (p14.2p15.1) the two limits on the short arm p: the region between band p14.2 and p15.1 is lost, an interstitial deletion.",
   "notes": [
    "",
    "The chromosome is given in the first brackets: 7.",
    "p is the short arm; the long arm is q.",
    "Two band limits are given, so only the region between them is lost: an interstitial deletion."
   ],
   "tags": [
    "interstitial deletion - notation"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    null,
    "iscn-chromosome",
    "p-vs-q-arm",
    "interstitial-vs-terminal"
   ],
   "followUps": {}
  },
  {
   "q": "Robertsonian translocations:",
   "options": [
    "Exchange segments between any two chromosomes",
    "Leave a balanced carrier with 45 chromosomes",
    "Fuse two acrocentric chromosomes at their centromeres",
    "Involve chromosomes 13, 14, 15, 21 or 22",
    "Leave a balanced carrier with 47 chromosomes"
   ],
   "answers": [
    1,
    2,
    3
   ],
   "multi": true,
   "why": "Two acrocentric chromosomes, 13, 14, 15, 21 or 22, fuse after centromeric breakage; the short arms are lost and one centromere is usually inactivated, so the balanced carrier has 45 chromosomes and is often normal.",
   "notes": [
    "Exchange of segments between any two non-homologous chromosomes is a reciprocal translocation.",
    "",
    "",
    "",
    "Two chromosomes fuse into one, so the carrier has 45."
   ],
   "tags": [
    "Robertsonian translocation"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "robertsonian-vs-reciprocal",
    null,
    null,
    null,
    "robertsonian-count"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/30.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 30
    }
   ],
   "followUps": {}
  },
  {
   "q": "A balanced t(14;21) carrier can have six types of conception: normal, balanced carrier, trisomy 21, monosomy 21, trisomy 14 and monosomy 14. If the monosomies and trisomy 14 end in miscarriage and the others are equally likely, what is the chance that a liveborn child has Down syndrome?",
   "options": [
    "1/6",
    "1/2",
    "2/3",
    "1/3"
   ],
   "answer": 3,
   "why": "Three of the six outcomes survive: normal, balanced carrier and trisomy 21, so the chance of Down syndrome among live births is 1/3; the other three end in miscarriage.",
   "notes": [
    "1/6 counts all six conceptions; the question asks only about liveborn children.",
    "Three outcomes survive, not two: normal, balanced carrier and trisomy 21.",
    "The balanced carrier is phenotypically normal, like the parent.",
    ""
   ],
   "tags": [
    "Robertsonian translocation - recurrence risk"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "denominator-all-six",
    "denominator-two",
    "carrier-counted-as-affected",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/31.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 31
    }
   ],
   "followUps": {}
  },
  {
   "q": "A reciprocal translocation is:",
   "options": [
    "An integration of a fragment into another chromosome",
    "A fusion of two acrocentric chromosomes at their centromeres",
    "An exchange of segments between two non-homologous chromosomes",
    "A rotation of a segment within one chromosome"
   ],
   "answer": 2,
   "why": "Reciprocal translocations exchange segments between two non-homologous chromosomes; carriers are usually balanced and asymptomatic, but offspring may inherit a partial trisomy or monosomy.",
   "notes": [
    "A one-way transfer of a fragment is an insertion.",
    "Centromeric fusion of acrocentrics is a Robertsonian translocation.",
    "",
    "Rotation within one chromosome is an inversion."
   ],
   "tags": [
    "reciprocal translocation"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "reciprocal-vs-insertion",
    "reciprocal-vs-robertsonian",
    null,
    "reciprocal-vs-inversion"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/32.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 32
    }
   ],
   "followUps": {}
  },
  {
   "q": "A standard karyotype:",
   "options": [
    "Has a resolution of about 5 to 10 Mb",
    "Requires dividing cells in metaphase",
    "Gives a whole-genome overview",
    "Detects microdeletions of about 100 kb",
    "Works on non-dividing interphase cells"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "The karyotype gives a low-resolution, 5 to 10 Mb, view of the whole genome; it detects large numerical and structural anomalies, including balanced ones, but needs dividing metaphase cells, prepared with Trypsin-Giemsa banding.",
   "notes": [
    "",
    "",
    "",
    "Changes under 5 Mb are below karyotype resolution; FISH or a microarray is needed.",
    "Interphase analysis is an advantage of FISH; the karyotype needs metaphases."
   ],
   "tags": [
    "karyotype - features"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    null,
    null,
    "karyotype-resolution",
    "karyotype-vs-fish"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/36.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 36
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which technique detects aneuploidy rapidly in interphase cells, but only for the regions it targets?",
   "options": [
    "FISH",
    "Chromosomal microarray",
    "Next-generation sequencing",
    "Karyotype"
   ],
   "answer": 0,
   "why": "FISH uses a chosen probe, so it needs a prior hypothesis; its resolution is about 100 kb to 1 Mb, it works on interphase cells and gives rapid results, but only for the probed regions.",
   "notes": [
    "",
    "Microarray analysis is genome-wide and needs no prior hypothesis.",
    "NGS reads sequence and is not optimal for whole-chromosome aneuploidy.",
    "The karyotype needs dividing cells and is genome-wide."
   ],
   "tags": [
    "FISH - features"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "fish-vs-cma",
    "fish-vs-ngs",
    "fish-vs-karyotype"
   ],
   "followUps": {}
  },
  {
   "q": "Chromosomal microarray analysis:",
   "options": [
    "Needs a prior hypothesis to choose a probe",
    "Detects balanced reciprocal translocations",
    "Detects deletions and duplications across the genome",
    "Detects regions of homozygosity with SNP arrays",
    "Is first-line for developmental delay and intellectual disability"
   ],
   "answers": [
    2,
    3,
    4
   ],
   "multi": true,
   "why": "CMA is genome-wide, with 10 to 50 kb resolution: it finds CNVs and, on SNP arrays, regions of homozygosity, and is the first-line test for developmental delay, autism and intellectual disability, but it cannot detect balanced rearrangements.",
   "notes": [
    "The need for a chosen probe is a limit of FISH; the microarray is genome-wide.",
    "A microarray measures copy number, so balanced rearrangements are missed.",
    "",
    "",
    ""
   ],
   "tags": [
    "chromosomal microarray - features"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "cma-vs-fish",
    "cma-balanced",
    null,
    null,
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/38.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 38
    }
   ],
   "followUps": {}
  },
  {
   "q": "On a microarray, a spot shows 3 copies in the patient's DNA against 2 copies in the control. This indicates:",
   "options": [
    "A balanced translocation",
    "A duplication",
    "A normal copy number",
    "A deletion"
   ],
   "answer": 1,
   "why": "The microarray compares patient and reference DNA: 3 copies against 2 is a gain, a duplication; 1 against 2 is a loss, a deletion; 2 against 2 is normal.",
   "notes": [
    "Balanced rearrangements do not change copy number and are invisible on a microarray.",
    "",
    "Normal is 2 copies against 2.",
    "A deletion would show 1 copy against 2."
   ],
   "tags": [
    "chromosomal microarray - reading copy number"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "cma-balanced",
    null,
    "cma-normal",
    "cma-loss"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/38.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 38
    }
   ],
   "followUps": {}
  },
  {
   "q": "A boy with suspected Duchenne muscular dystrophy needs a fast and inexpensive test for exon deletions in the DMD gene. The best choice is:",
   "options": [
    "Karyotype",
    "Whole-genome sequencing",
    "FISH",
    "MLPA"
   ],
   "answer": 3,
   "why": "MLPA measures copy number at the exon level: rapid, inexpensive and highly sensitive for targeted genes such as DMD, MSH2 or BRCA1, but it cannot detect changes outside its probe set.",
   "notes": [
    "At 5 to 10 Mb, the karyotype cannot see single-exon deletions.",
    "Sequencing is aimed at SNVs and indels and is neither the fastest nor the cheapest choice for exon copy number.",
    "FISH resolves about 100 kb to 1 Mb, too coarse for single exons.",
    ""
   ],
   "tags": [
    "MLPA - indication"
   ],
   "level": "vignette",
   "sec": "s3",
   "miss": [
    "mlpa-vs-karyotype",
    "mlpa-vs-ngs",
    "mlpa-vs-fish",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/39.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 39
    }
   ],
   "followUps": {}
  },
  {
   "q": "A couple with recurrent miscarriages is investigated for a balanced reciprocal translocation. Which test can detect it across the whole genome?",
   "options": [
    "Karyotype",
    "Chromosomal microarray",
    "MLPA",
    "NGS gene panel"
   ],
   "answer": 0,
   "why": "Of these tests, only the karyotype gives a whole-genome view that detects balanced rearrangements; CMA, MLPA and NGS rely on copy number or sequence and miss them.",
   "notes": [
    "",
    "A microarray sees only copy-number changes, so balanced rearrangements are missed.",
    "MLPA measures copy number of targeted exons only.",
    "NGS is not optimal for balanced translocations, and a panel covers only chosen genes."
   ],
   "tags": [
    "technique choice - balanced translocation"
   ],
   "level": "vignette",
   "sec": "s3",
   "miss": [
    null,
    "balanced-cma",
    "balanced-mlpa",
    "balanced-ngs"
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/41.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 41
    }
   ],
   "followUps": {}
  },
  {
   "q": "Next-generation sequencing:",
   "options": [
    "Can detect small CNVs depending on coverage",
    "Has nucleotide-level resolution",
    "Is the best test for whole-chromosome aneuploidy",
    "Is optimal for balanced translocations",
    "Detects SNVs and small indels"
   ],
   "answers": [
    0,
    1,
    4
   ],
   "multi": true,
   "why": "NGS, by exome or targeted panels, reads sequence at 1 bp resolution: SNVs, small indels and some small CNVs; it is limited for large structural anomalies and complements CMA and the karyotype.",
   "notes": [
    "",
    "",
    "Whole-chromosome aneuploidy is a limit of NGS; karyotype or FISH suit it.",
    "Large structural rearrangements and balanced translocations are limits of NGS.",
    ""
   ],
   "tags": [
    "NGS - features"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    null,
    "ngs-aneuploidy",
    "ngs-balanced",
    null
   ],
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/41.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 41
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which technique does the arrow mark?",
   "target": "kar",
   "options": [
    "MLPA",
    "FISH",
    "Karyotype",
    "Chromosomal microarray"
   ],
   "answer": 2,
   "why": "Karyotype. Low resolution; detects aneuploidies and large rearrangements; needs dividing (metaphase) cells; banding 550-850 bands.",
   "notes": [
    "MLPA is the box with exon-level copy number.",
    "FISH is the box with a targeted probe, 100 kb to 1 Mb.",
    "",
    "The microarray is the box with 10 to 50 kb and CNVs."
   ],
   "tags": [
    "karyotype - features"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "diagram-box",
    "diagram-box",
    null,
    "diagram-box"
   ],
   "followUps": {}
  },
  {
   "q": "Name the method the arrow points to.",
   "target": "fish",
   "options": [
    "Next-generation sequencing",
    "MLPA",
    "FISH",
    "Karyotype"
   ],
   "answer": 2,
   "why": "FISH. Fluorescent probe for a chosen region; fast interphase aneuploidy screening, microdeletions; needs a hypothesis.",
   "notes": [
    "NGS is the box with nucleotide-level SNVs and indels.",
    "MLPA is the box with exon-level copy number.",
    "",
    "Karyotype is the box with whole-genome, 5 to 10 Mb resolution."
   ],
   "tags": [
    "FISH - features"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "diagram-box",
    "diagram-box",
    null,
    "diagram-box"
   ],
   "followUps": {}
  },
  {
   "q": "Identify the test indicated by the arrow.",
   "target": "cma",
   "options": [
    "Karyotype",
    "Next-generation sequencing",
    "FISH",
    "Chromosomal microarray"
   ],
   "answer": 3,
   "why": "Chromosomal microarray. Genome-wide CNVs and regions of homozygosity; misses balanced rearrangements; first-line for developmental delay, autism, ID.",
   "notes": [
    "Karyotype is the box with whole-genome, 5 to 10 Mb resolution.",
    "NGS is the box with nucleotide-level SNVs and indels.",
    "FISH is the box with a targeted probe, 100 kb to 1 Mb.",
    ""
   ],
   "tags": [
    "chromosomal microarray - features"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "diagram-box",
    "diagram-box",
    "diagram-box",
    null
   ],
   "followUps": {}
  },
  {
   "q": "The arrow marks which detection method?",
   "target": "mlpa",
   "options": [
    "Karyotype",
    "FISH",
    "MLPA",
    "Chromosomal microarray"
   ],
   "answer": 2,
   "why": "MLPA. Targeted, rapid, cheap test for exon deletions/duplications (DMD, BRCA1, MSH2).",
   "notes": [
    "Karyotype is the box with whole-genome, 5 to 10 Mb resolution.",
    "FISH is the box with a targeted probe, 100 kb to 1 Mb.",
    "",
    "The microarray is the box with 10 to 50 kb and CNVs."
   ],
   "tags": [
    "MLPA - indication"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "diagram-box",
    "diagram-box",
    null,
    "diagram-box"
   ],
   "followUps": {}
  },
  {
   "q": "What does the arrow point to in this diagram?",
   "target": "ngs",
   "options": [
    "MLPA",
    "FISH",
    "Next-generation sequencing",
    "Chromosomal microarray"
   ],
   "answer": 2,
   "why": "Next-generation sequencing. Exome or panels; detects SNVs and indels, some small CNVs; weak for large structural anomalies.",
   "notes": [
    "MLPA is the box with exon-level copy number.",
    "FISH is the box with a targeted probe, 100 kb to 1 Mb.",
    "",
    "The microarray is the box with 10 to 50 kb and CNVs."
   ],
   "tags": [
    "NGS - features"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "diagram-box",
    "diagram-box",
    null,
    "diagram-box"
   ],
   "followUps": {}
  },
  {
   "q": "A newborn girl has the features of Down syndrome, yet her chromosome count is 46: an extra chromosome 21 is fused at the centromere with a chromosome 14. Her parents ask about the risk for their next child. Which test should come first, and why?",
   "options": [
    "A chromosomal microarray of both parents, as it is the first-line genome-wide test",
    "No test, since Down syndrome comes from a fresh nondisjunction that rarely recurs",
    "A karyotype of both parents, to look for a balanced carrier with 45 chromosomes",
    "FISH on the baby with a chromosome 21 probe, to count her copies of 21",
    "NGS of both parents, since it reads the genome at the finest resolution"
   ],
   "answer": 2,
   "why": "Two acrocentric chromosomes fused at their centromeres make a Robertsonian translocation. A parent may carry it balanced, with 45 chromosomes and a normal phenotype, and still make unbalanced gametes; with t(14;21), the lecture's theoretical figure is that 1 in 3 liveborn children has Down syndrome (the risk actually observed is lower, about 10 to 15% if the mother is the carrier and about 1% if the father is). The karyotype is the whole-genome test that detects balanced translocations. A microarray cannot see a balanced rearrangement, NGS is limited for balanced translocations, and FISH answers a question already answered.",
   "notes": [
    "A microarray measures copy number, and a balanced carrier has nothing gained or lost, so it would look normal.",
    "With 46 chromosomes and a fused 21, this is a translocation, which a parent may carry and pass on again.",
    "",
    "Her extra 21 is already seen on the karyotype; the question is whether a parent carries the translocation.",
    "NGS reads sequence well but is limited for balanced translocations."
   ],
   "miss": [
    "cma-detects-balanced",
    "translocation-as-free-trisomy",
    null,
    "fish-already-answered",
    "ngs-detects-balanced"
   ],
   "tags": [
    "clinical-case",
    "Robertsonian translocation - parental karyotype"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "0": [
     {
      "q": "Why does a chromosomal microarray miss a balanced translocation?",
      "options": [
       "Its resolution of 5 to 10 Mb is far too coarse to see the break points",
       "No material is gained or lost, so every copy number reads 2 against 2",
       "It needs dividing cells in metaphase, which the sample lacks",
       "It only tests the region chosen by the probe"
      ],
      "answer": 1,
      "why": "A microarray compares copy number with a reference spot by spot: 3 against 2 is a gain, 1 against 2 a loss. A balanced rearrangement moves material without gaining or losing any, so every spot reads 2 against 2.",
      "notes": [
       "5 to 10 Mb is the karyotype's resolution; a microarray reaches 10 to 50 kb, and the problem is not size.",
       "",
       "Needing metaphase cells is a limit of the karyotype, not of the microarray.",
       "Testing only the probed region is the limit of FISH; a microarray covers the whole genome."
      ],
      "tags": [
       "Microarray - balanced rearrangements"
      ],
      "level": "application"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/genetics1-chromosomal/30.webp",
     "lec": "Chromosomal anomalies: detection and characterisation",
     "n": 30
    }
   ]
  },
  {
   "q": "A 4-year-old boy has developmental delay and intellectual disability. A chromosomal microarray is done, and one region of his chromosome 7 gives 1 copy in his DNA against 2 in the reference. Which statements are right?",
   "options": [
    "The region is deleted on one of his two chromosomes 7",
    "A result of 1 against 2 means a duplication of the region",
    "A standard karyotype could have missed it if it is smaller than about 5 Mb",
    "A balanced translocation, had he carried one, would have shown on the array the same way",
    "FISH would have been the better first test, as it screens the whole genome"
   ],
   "answers": [
    0,
    2
   ],
   "multi": true,
   "why": "A microarray compares the patient's DNA with a reference: 2 against 2 is normal, 3 against 2 a gain, 1 against 2 a loss, here a deletion on one chromosome 7. It is the first-line test for developmental delay, autism spectrum disorder and intellectual disability, with a resolution of 10-50 kb, while the karyotype misses changes under 5-10 Mb. It cannot detect balanced rearrangements, and FISH looks only at the region its probe targets.",
   "notes": [
    "",
    "A duplication gives 3 against 2; 1 against 2 is a loss.",
    "",
    "A microarray reads copy number, and a balanced translocation changes none, so it would be missed.",
    "FISH needs a prior hypothesis and sees only the probed region; the microarray is the genome-wide first-line test here."
   ],
   "miss": [
    null,
    "loss-as-gain",
    null,
    "cma-detects-balanced",
    "fish-genome-wide"
   ],
   "tags": [
    "clinical-case",
    "Chromosomal microarray - reading a loss"
   ],
   "level": "application",
   "sec": "s3",
   "followUps": {
    "4": [
     {
      "q": "What does FISH need before it can be used?",
      "options": [
       "Dividing cells in metaphase",
       "A sequencing library",
       "A prior hypothesis, to choose the probe",
       "A reference DNA labelled in another colour"
      ],
      "answer": 2,
      "why": "FISH uses a targeted probe, so the clinician must suspect a region in advance; it sees only what it probes. In return it works on interphase cells and gives a fast answer.",
      "notes": [
       "FISH works on interphase cells; metaphase cells are what the karyotype needs.",
       "Library preparation is a step of NGS.",
       "",
       "Patient and reference DNA labelled in two colours is how a microarray works."
      ],
      "tags": [
       "FISH - targeted test"
      ],
      "level": "application"
     }
    ]
   }
  },
  {
   "q": "A newborn boy has hypotonia and a face suggesting Down syndrome, and his parents need an answer within two days. FISH with a chromosome 21 probe on his interphase blood cells shows three signals in each nucleus. Which statements are right?",
   "options": [
    "His cells carry an extra copy of the region the chromosome 21 probe targets",
    "The test worked without dividing cells, which is why the answer came fast",
    "The result also shows whether the extra 21 is free or translocated",
    "The same test has also screened his other chromosomes for anomalies",
    "A karyotype is still useful, to see how the extra 21 is carried"
   ],
   "answers": [
    0,
    1,
    4
   ],
   "multi": true,
   "why": "FISH detects aneuploidy rapidly in interphase cells, with no need for dividing cells, but only in the region its probe targets: three signals mean three copies of that chromosome 21 region. It does not show the arrangement of the chromosomes, so it cannot tell a free trisomy 21 from a Robertsonian translocation, and it says nothing about other chromosomes. The karyotype, which sees whole chromosomes, including translocations, answers that.",
   "notes": [
    "",
    "",
    "FISH counts the probed region; a free trisomy and a translocated extra 21 both give three signals.",
    "FISH sees only the probed regions; it is not a genome-wide test.",
    ""
   ],
   "miss": [
    null,
    null,
    "fish-shows-arrangement",
    "fish-genome-wide",
    null
   ],
   "tags": [
    "clinical-case",
    "FISH - rapid aneuploidy test"
   ],
   "level": "application",
   "sec": "s3",
   "followUps": {
    "2": [
     {
      "q": "Which test shows whether an extra chromosome 21 is free or fused to another chromosome?",
      "options": [
       "Interphase FISH with a chromosome 21 probe",
       "A karyotype",
       "A chromosomal microarray",
       "MLPA"
      ],
      "answer": 1,
      "why": "The karyotype shows each chromosome whole, so it shows whether the extra 21 stands alone or is fused at the centromere with another acrocentric chromosome. Interphase FISH, microarray and MLPA count copies but do not show this arrangement.",
      "notes": [
       "On interphase nuclei FISH counts copies of the probed region; it does not show where the extra copy sits.",
       "",
       "A microarray measures copy number only, so both forms read as a gain of 21.",
       "MLPA tests exons of single genes."
      ],
      "tags": [
       "Karyotype - free versus translocated trisomy"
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
   "html": "<strong>Constitutional against acquired</strong>: <strong>constitutional</strong> anomalies are <strong>in all organs</strong> — the accident was in a gamete or just after fertilisation; <strong>acquired</strong> ones affect <strong>one organ</strong>, arose during life, and often go with <strong>a cancer in that organ</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Where the nondisjunction happened shows in the gametes</strong>: in <strong>meiosis I</strong> (homologues) you get <strong>n+1, n+1, n−1, n−1</strong>; in <strong>meiosis II</strong> (sister chromatids) you get <strong>n+1, n−1, n, n</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>The three autosomal trisomies</strong>: <strong>13 Patau</strong> — about <strong>1:10,000 to 1:20,000</strong>, <strong>microphthalmia, cleft lip and palate, polydactyly</strong>, most die within a year · <strong>18 Edwards</strong> — about <strong>1:5,000</strong>, <strong>rocker-bottom feet, overlapping fingers</strong> · <strong>21 Down</strong> — about <strong>1:700</strong>, <strong>hypotonia and AV canal defects</strong>, survival into adulthood common."
  },
  {
   "t": "clinic",
   "html": "<strong>The sex-chromosome aneuploidies</strong>: <strong>47,XXY Klinefelter</strong> — 1:500 males, <strong>tall, small testes, infertile</strong> · <strong>47,XXX</strong> — 1:1,000, <strong>only about 10% ever diagnosed</strong> · <strong>47,XYY</strong> — 1:840, <strong>normal fertility</strong> · <strong>45,X Turner</strong> — 1:2,000 females, <strong>short stature, gonadal dysgenesis, primary amenorrhoea</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Polyploidy</strong>: <strong>triploidy (3n = 69) is the commonest</strong> and ends in spontaneous abortion. It comes from <strong>digyny</strong> (a diploid egg, maternal) or <strong>diandry</strong> — either <strong>dispermy</strong> (two sperm) or <strong>diplospermy</strong> (one diploid sperm). <strong>69,XXY with an X and a Y from the father means meiosis I</strong>, since X and Y separate then."
  },
  {
   "t": "note",
   "html": "<strong>Balanced against unbalanced</strong>: a <strong>balanced</strong> rearrangement loses no material and the <strong>carrier is usually normal</strong> — but can make <strong>unbalanced gametes</strong>, so miscarriage or a malformed child; an <strong>unbalanced</strong> one is a <strong>partial trisomy or monosomy</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The structural anomalies, by mechanism</strong>: <strong>terminal deletion</strong> — one break · <strong>interstitial deletion</strong> — two breaks in one arm · <strong>isochromosome</strong> — one arm lost, the other duplicated (<strong>i(Xq) resembles Turner</strong>) · <strong>ring</strong> — a break on each arm, ends fused, <strong>telomeric fragments lost</strong> · <strong>inversion</strong> — <strong>paracentric excludes the centromere, pericentric includes it</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>Robertsonian translocation</strong>: two <strong>acrocentric</strong> chromosomes (<strong>13, 14, 15, 21, 22</strong>) fuse at the centromeres, so <strong>the carrier has 45 chromosomes and is normal</strong>. Of the <strong>six</strong> possible conceptions <strong>only three are viable</strong> — which is why with <strong>t(14;21)</strong> the risk of Down syndrome <strong>among live births is about 1/3</strong>, the rest miscarrying."
  },
  {
   "t": "note",
   "html": "<strong>Which test finds what</strong>: <strong>karyotype</strong> — genome-wide but only <strong>5–10 Mb</strong>, <strong>the only one that sees balanced translocations and inversions</strong>, and it <strong>needs dividing cells</strong> · <strong>FISH</strong> — <strong>100 kb to 1 Mb</strong>, <strong>needs a prior hypothesis</strong> · <strong>CMA</strong> — <strong>10 to 50 kb</strong>, the <strong>first-line test for developmental delay, autism and intellectual disability</strong>, but <strong>blind to balanced rearrangements</strong> · <strong>MLPA</strong> — single exons · <strong>NGS</strong> — <strong>1 bp</strong>, weak on large structural anomalies."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Classify chromosomal anomalies.",
   "back": "By origin (constitutional vs acquired), distribution (homogeneous vs mosaic), type (numerical: aneuploidy, polyploidy; structural)."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "How do aneuploidies arise?",
   "back": "Nondisjunction of homologues (meiosis I) or sister chromatids (meiosis II) → gametes n+1 or n−1."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Autosomal trisomies?",
   "back": "13 Patau (non-viable, cleft, polydactyly), 18 Edwards (~1:5,000, rocker-bottom feet), 21 Down (~1:700, viable, ID, AV canal)."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Sex chromosome aneuploidies?",
   "back": "47,XXY Klinefelter (~1:500), 47,XXX (~1:1,000), 47,XYY (~1:840), 45,X Turner (~1:2,000)."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Mechanisms of triploidy?",
   "back": "Digyny (diploid egg) and diandry (dispermy or diplospermy)."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Balanced vs unbalanced rearrangements?",
   "back": "Balanced: no net gain/loss, normal carrier, unbalanced gametes. Unbalanced: partial trisomy/monosomy."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "Single-chromosome structural anomalies?",
   "back": "Terminal and interstitial deletions, isochromosome, ring, inversion (paracentric/pericentric), duplication."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Robertsonian vs reciprocal translocation?",
   "back": "Robertsonian: fusion of two acrocentrics, 45 chromosomes, trisomy risk. Reciprocal: segment exchange between non-homologous chromosomes."
  },
  {
   "id": "x8",
   "type": "text",
   "front": "Resolution of detection techniques?",
   "back": "Karyotype 5-10 Mb; FISH 100 kb-1 Mb; CMA 10-50 kb; MLPA exon level; NGS nucleotide level."
  },
  {
   "id": "x9",
   "type": "text",
   "front": "Limits of CMA and NGS?",
   "back": "CMA misses balanced rearrangements; NGS is limited for large structural anomalies."
  },
  {
   "id": "img-kar",
   "type": "image",
   "target": "kar",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Karyotype. Low resolution; detects aneuploidies and large rearrangements; needs dividing (metaphase) cells; banding 550-850 bands."
  },
  {
   "id": "img-fish",
   "type": "image",
   "target": "fish",
   "front": "What is at the arrow, and why does it matter?",
   "back": "FISH. Fluorescent probe for a chosen region; fast interphase aneuploidy screening, microdeletions; needs a hypothesis."
  },
  {
   "id": "img-cma",
   "type": "image",
   "target": "cma",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Chromosomal microarray. Genome-wide CNVs and regions of homozygosity; misses balanced rearrangements; first-line for developmental delay, autism, ID."
  },
  {
   "id": "img-mlpa",
   "type": "image",
   "target": "mlpa",
   "front": "What is at the arrow, and why does it matter?",
   "back": "MLPA. Targeted, rapid, cheap test for exon deletions/duplications (DMD, BRCA1, MSH2)."
  },
  {
   "id": "img-ngs",
   "type": "image",
   "target": "ngs",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Next-generation sequencing. Exome or panels; detects SNVs and indels, some small CNVs; weak for large structural anomalies."
  }
 ],
 "deeper": [
  {
   "title": "Why a healthy parent can have a child with Down syndrome by translocation",
   "html": "<p>A parent carrying a balanced Robertsonian translocation t(14;21) has all the genetic material, just arranged differently, so they are healthy. At meiosis, however, the fused chromosome can go into a gamete together with a normal 21, and the child then has three copies of chromosome 21 material. This is why karyotyping parents matters when a child has translocation Down syndrome.</p><p class='src'>Source: the lecture's Robertsonian translocation slides.</p>"
  },
  {
   "title": "Why test choice follows the question",
   "html": "<p>Each technique sees a different scale: a karyotype sees whole chromosomes but misses anything under a few megabases; FISH only looks where you place the probe; microarrays count copies genome-wide but cannot see balanced swaps; sequencing reads letters but struggles with large rearrangements. Clinicians choose, and often combine, tests according to the anomaly they suspect.</p><p class='src'>Source: the lecture's technologies section.</p>"
  }
 ],
 "resources": [
  {
   "title": "Chromosome abnormalities fact sheet (NHGRI)",
   "url": "https://www.genome.gov/about-genomics/fact-sheets/Chromosome-Abnormalities-Fact-Sheet",
   "kind": "Article",
   "why": "Numerical and structural anomalies.",
   "note": ""
  },
  {
   "title": "Down's syndrome (NHS)",
   "url": "https://www.nhs.uk/conditions/downs-syndrome/",
   "kind": "Article",
   "why": "The most common viable trisomy.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Chromosome abnormalities fact sheet (NHGRI)",
   "url": "https://www.genome.gov/about-genomics/fact-sheets/Chromosome-Abnormalities-Fact-Sheet"
  },
  {
   "name": "Down's syndrome (NHS)",
   "url": "https://www.nhs.uk/conditions/downs-syndrome/"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 0.5,
  "target": 38,
  "styleNote": "Molecular biology exam, January 2023: a short stem ending in ' :' ('Triploidy is :'), five options, choose all with two or three right. Wrong options here put a whole-set gain under aneuploidy or nondisjunction, swap paracentric and pericentric or Robertsonian and reciprocal, give a microarray the power to see balanced rearrangements, or match a trisomy to the wrong features. Cases give a karyotype or the clinical picture in the stem, a translocation risk with clean fractions, or ask for the test that fits."
 }
};
window.SINA = window.SINA || {subjects:[], lectures:{}};
SINA.lectures["genetics1-diagnostic-techniques"] = {
 "id": "genetics1-diagnostic-techniques",
 "subject": "genetics1",
 "group": "Molecular genetics",
 "title": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
 "sourceFile": "Chapter 9 Techniques for Detection & Characterization.pdf (Molecular Genetics, Pr. Amal Oudghiri)",
 "sourceUrl": "https://drive.google.com/file/d/1rDGTLbwBxCuAhLX9Bn2Td0I1CTE6vMMA/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Cytogenetics and why we test",
   "html": "<p><strong>Cytogenetics</strong> is the study of chromosomes: their <strong>structure</strong>, <strong>function</strong> and <strong>number</strong>. It is used to diagnose and manage <strong>genetic disorders</strong>, <strong>birth defects</strong> and <strong>cancers</strong>. A karyotype is asked for to identify chromosomal abnormalities in genetic disorders, to diagnose certain cancers, to find chromosomal abnormalities during pregnancy, and to investigate <strong>miscarriages or infertility</strong>.</p><table><tr><th>Era</th><th>Landmarks on the slide</th></tr><tr><td>Pre-banding (1879 to 1970)</td><td>1956: human cells have 46 chromosomes. 1959: first numerical anomalies, Down, Turner and Klinefelter syndromes. 1960: Philadelphia chromosome in CML, first human chromosome nomenclature</td></tr><tr><td>Banding (from 1970)</td><td>1970: Q and C banding. 1975: DNA sequencing by dideoxy chain termination. 1976: high-resolution G-banding</td></tr><tr><td>Molecular cytogenetics (from 1986, ongoing)</td><td>1986: interphase FISH. 1990: translocations found by interphase FISH. 1992: CGH. 1996: multicolour FISH. 1998: array CGH, with BAC clones. 2005: whole-genome oligonucleotide array CGH. 2008: next-generation sequencing</td></tr></table><p>The five techniques of the lecture go from the whole chromosome to the single base: <strong>karyotype</strong>, <strong>FISH</strong>, <strong>chromosomal microarray (CMA)</strong>, <strong>MLPA</strong> and <strong>next-generation sequencing (NGS)</strong>.</p>"
  },
  {
   "id": "s1",
   "title": "Biological samples",
   "html": "<table><tr><th>Technique</th><th>Common samples</th><th>Prenatal samples</th></tr><tr><td>Karyotype</td><td>Peripheral blood (lymphocytes), <strong>bone marrow</strong>, tissue</td><td rowspan='5'>Amniotic fluid (amniocentesis) and chorionic villi, for every technique</td></tr><tr><td>FISH</td><td>Peripheral blood, <strong>bone marrow</strong>, tissue, tumour cells</td></tr><tr><td>CMA</td><td>DNA extracted from peripheral blood or tissue</td></tr><tr><td>MLPA</td><td>DNA extracted from peripheral blood or other tissues</td></tr><tr><td>NGS</td><td>DNA from peripheral blood, <strong>saliva</strong>, <strong>buccal cells</strong> or tissue, depending on the test</td></tr></table><p>Karyotype and FISH work on <strong>cells</strong>. CMA, MLPA and NGS work on <strong>extracted DNA</strong>. In hemato-oncology, a heparinised <strong>bone marrow aspirate</strong> is centrifuged and its buffy coat (nuclear cells) is cultured for 24, 48 or 72 hours, unstimulated or with B- or T-cell stimulation. Metaphase spreads are karyotyped on <strong>20 to 30 cells</strong> (conventional cytogenetics). Interphase FISH counts about <strong>200 cells</strong> and also works on bone marrow smears and on tissue imprints or paraffin sections (molecular cytogenetics).</p>"
  },
  {
   "id": "s2",
   "title": "Karyotype",
   "html": "<ul><li><strong>Low resolution, 5 to 10 Mb</strong>, but a view of the whole genome.</li><li>Detects <strong>numerical</strong> anomalies (trisomies, monosomies, e.g. trisomy 21) and large <strong>structural</strong> ones: inversions, translocations, deletions, duplications. It detects <strong>balanced</strong> rearrangements.</li><li><strong>Requires viable dividing cells</strong> in metaphase, so usually a cell culture.</li><li>Conventional banding gives about <strong>400 to 550</strong> bands per haploid set, high-resolution banding about <strong>550 to 850</strong>.</li></ul><p><strong>Blood karyotype, step by step:</strong> blood with an anticoagulant, culture with a <strong>mitogen for 72 hours at 37 °C</strong>, <strong>colcemid</strong> to arrest division at metaphase, centrifuge, <strong>hypotonic solution</strong> to burst red cells and swell white cells, centrifuge, <strong>methanol and acetic acid</strong> to fix, centrifuge, drops on a slide, dry, stain, then analyse. In the lab: sample reception, processing and Trypsin-Giemsa banding, image capture and analysis, report with genetic counselling recommendations.</p><table><tr><th>Banding</th><th>Principle</th></tr><tr><td>G-banding</td><td>Giemsa, the standard method for routine karyotyping</td></tr><tr><td>Q-banding</td><td>Fluorescent quinacrine, fluorescent bands</td></tr><tr><td>R-banding</td><td>Pattern opposite to G-banding, useful for chromosome ends</td></tr><tr><td>C-banding</td><td>Constitutive heterochromatin, especially centromeric regions</td></tr><tr><td>NOR staining</td><td>Nucleolar organiser regions on certain acrocentric chromosomes</td></tr></table><p><strong>Limits:</strong> misses small alterations under about 5 Mb, usually needs culture, may miss <strong>low-level mosaicism</strong>. <strong>Strength:</strong> finds unexpected abnormalities anywhere in the genome.</p>"
  },
  {
   "id": "s3",
   "title": "Fluorescence in situ hybridisation (FISH)",
   "html": "<ul><li><strong>Targeted</strong>: fluorescently labelled DNA probes chosen in advance for a region, so it needs a hypothesis.</li><li><strong>Medium resolution, 100 kb to 1 Mb</strong>, set by the probe design.</li><li>Detects <strong>microdeletions and microduplications</strong>, specific rearrangements such as <strong>gene fusions</strong>, and aneuploidies <strong>rapidly in interphase nuclei</strong>, without culture.</li></ul><p>Steps: prepare the target and denature it, label and denature the probe, <strong>hybridise</strong>, wash, read under the fluorescence microscope. Probes can paint a whole chromosome or a single locus.</p><table><tr><th>Probe</th><th>Example</th><th>Cut-off</th></tr><tr><td>Dual colour</td><td>del(17)(p13), TP53 loss</td><td>15 to 20%</td></tr><tr><td>Dual colour</td><td>Gain of 1q</td><td>3 to 5%</td></tr><tr><td>Break-apart</td><td>MYC rearrangement, t(8;14)</td><td>3 to 5%</td></tr><tr><td>Dual fusion</td><td>t(11;14), CCND1-IGH</td><td>2 to 3%</td></tr></table><p><strong>Limits:</strong> needs specific probes, is not genome-wide, misses everything outside the probed regions, and cannot detect most <strong>point mutations</strong>.</p>"
  },
  {
   "id": "s4",
   "title": "Chromosomal microarray (CMA)",
   "html": "<ul><li><strong>Genome-wide</strong> analysis of <strong>copy-number variants (CNVs)</strong>: it measures DNA dosage across the genome.</li><li><strong>High resolution, 10 to 50 kb</strong>, depending on the platform and the region.</li><li>Detects <strong>submicroscopic deletions and duplications</strong>, and with SNP arrays <strong>regions of homozygosity</strong>, which may suggest <strong>uniparental disomy</strong>.</li><li><strong>First-line test</strong> for developmental delay, autism spectrum disorder and intellectual disability.</li><li>Does <strong>not</strong> need dividing cells.</li></ul><p>Patient DNA (green) and reference DNA (red) are fragmented, labelled and hybridised to probes fixed on the array. 2 copies against 2 is normal, 3 against 2 a gain, 1 against 2 a loss, shown as a rise or fall of the log2 ratio along the chromosome.</p><p><strong>Limits:</strong> no balanced translocations or inversions, as the amount of DNA is unchanged. Misses most point mutations, may miss low-level mosaicism, and <strong>cannot tell where a duplicated segment sits</strong>.</p>"
  },
  {
   "id": "s5",
   "title": "MLPA",
   "html": "<ul><li><strong>Multiplex ligation-dependent probe amplification</strong>: <strong>targeted</strong> analysis of copy-number changes in selected genes or regions.</li><li>High sensitivity for <strong>exon-level deletions and duplications</strong>.</li><li><strong>Multiplex</strong>: many target sequences in one reaction.</li><li><strong>Rapid and cost-effective</strong>, needs only small amounts of DNA, no cell culture.</li><li>Used in single-gene disorders: copy-number variants of <strong>DMD</strong>, <strong>BRCA1/BRCA2</strong> and <strong>MSH2</strong>. On the slide, exon deletions in a Duchenne muscular dystrophy patient appear as missing peaks.</li></ul><p><strong>Limits:</strong> restricted to probe-covered regions, so it needs prior knowledge of the gene. Does not detect most balanced rearrangements or point mutations. <strong>Variants at probe-binding sites can give false positives.</strong> Cannot define the exact size or location of a deletion or duplication.</p>"
  },
  {
   "id": "s6",
   "title": "Next-generation sequencing (NGS)",
   "html": "<ul><li>Detects <strong>single nucleotide variants (SNVs)</strong> and small <strong>indels</strong>, and small CNVs depending on coverage.</li><li><strong>Nucleotide-level</strong> resolution, as targeted panels, whole exome or whole genome.</li><li>Many genes at once, high throughput and sensitivity: helps in <strong>genetically heterogeneous</strong> disorders and can find unsuspected variants.</li><li><strong>Complements</strong> CMA and the karyotype.</li></ul><p>Workflow: DNA extraction, library preparation, sequencing, then analysis (aligning reads and calling variants).</p><p><strong>Limits:</strong> limited for large structural anomalies, structural variant detection depends on the method and pipeline, <strong>variants of uncertain significance (VUS)</strong> complicate interpretation, <strong>repeat expansions</strong> and complex regions are hard, specialised bioinformatics is needed, and it can produce <strong>incidental or secondary findings</strong>, e.g. a hereditary cancer variant found while testing for a neurological disorder.</p>"
  },
  {
   "id": "s7",
   "title": "Choosing the right test",
   "html": "<table><tr><th>Technique</th><th>Scope</th><th>Resolution</th><th>Detects</th><th>Misses</th></tr><tr><td>Karyotype</td><td>Whole genome</td><td>Low, 5 to 10 Mb</td><td>Aneuploidy, large rearrangements, balanced ones included</td><td>Changes under 5 Mb, needs dividing cells</td></tr><tr><td>FISH</td><td>Targeted loci</td><td>About 100 kb to 1 Mb</td><td>Aneuploidy, microdeletions, translocations, gene rearrangements, fast on interphase cells</td><td>Anything not probed</td></tr><tr><td>CMA</td><td>Genome-wide</td><td>About 10 to 50 kb</td><td>CNVs, regions of homozygosity</td><td>Balanced rearrangements, low-level mosaicism</td></tr><tr><td>MLPA</td><td>Gene or exon</td><td>Single exons</td><td>Exonic deletions and duplications, fast and cheap</td><td>Novel or genome-wide anomalies</td></tr><tr><td>NGS</td><td>Panel, exome, genome</td><td>1 bp</td><td>SNVs, small indels, small CNVs</td><td>Large rearrangements, balanced translocations, whole-chromosome aneuploidy</td></tr></table><p>The test follows the question: suspected aneuploidy or balanced rearrangement, karyotype. A known region or a fast answer, FISH. Developmental delay or intellectual disability, CMA first. Exon deletions in a known gene, MLPA. Point mutations or many candidate genes, NGS.</p>"
  }
 ],
 "exam": [
  "Cytogenetics: chromosome structure, function and number, for genetic disorders, birth defects and cancers.",
  "Prenatal samples for all five techniques: amniotic fluid and chorionic villi.",
  "Bone marrow for karyotype and FISH. Saliva and buccal cells for NGS.",
  "Karyotype 5-10 Mb, whole genome, needs metaphase cells, sees balanced rearrangements.",
  "Culture with mitogen 72 h at 37 °C, colcemid, hypotonic, methanol-acetic acid fixative.",
  "G-banding routine, Q fluorescent, R opposite of G, C centromeric heterochromatin, NOR acrocentrics.",
  "FISH 100 kb-1 Mb, targeted, interphase without culture, no point mutations.",
  "CMA 10-50 kb, genome-wide CNVs, ROH, first line in developmental delay. No balanced rearrangements, no position of a duplication.",
  "MLPA exon-level, multiplex, cheap. DMD, BRCA1/2, MSH2. Probe-site variants give false positives.",
  "NGS 1 bp: SNVs, indels. VUS, incidental findings, poor on repeat expansions."
 ],
 "mcqs": [
  {
   "q": "Cytogenetics :",
   "options": [
    "Studies the structure, function and number of chromosomes",
    "Is used to diagnose and manage cancers",
    "Only studies the nucleotide sequence of single genes",
    "Is used to investigate miscarriages and infertility",
    "Became molecular with the arrival of interphase FISH in the 1980s"
   ],
   "answers": [
    0,
    1,
    3,
    4
   ],
   "multi": true,
   "why": "Cytogenetics is the study of chromosomes, their structure, function and number, used to diagnose and manage genetic disorders, birth defects and cancers. Karyotypes are asked for in pregnancy, cancers, genetic disorders, miscarriages and infertility. The molecular cytogenetics era starts in 1986 with interphase FISH. Reading single-gene sequences is the job of sequencing, not chromosome analysis.",
   "notes": [
    "Slide 3 gives exactly these three.",
    "Slide 3: genetic disorders, birth defects and cancers. Slide 4 adds the diagnosis of certain cancers.",
    "Base-by-base reading of genes is sequencing, NGS or Sanger, not chromosome study.",
    "Slide 4 lists investigating miscarriages or infertility as a reason for a karyotype.",
    "On the timeline the molecular cytogenetics era starts in 1986 with interphase FISH."
   ],
   "tags": [
    "cytogenetics - definition and uses"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/03.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 3
    },
    {
     "src": "files/slides/genetics1-diagnostic-techniques/04.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 4
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which event on the timeline came FIRST?",
   "options": [
    "The Philadelphia chromosome in chronic myeloid leukaemia",
    "Interphase FISH",
    "Array CGH",
    "Next-generation sequencing"
   ],
   "answer": 0,
   "why": "The pre-banding era gave the first big findings: 46 chromosomes in 1956, Down, Turner and Klinefelter syndromes in 1959, the Philadelphia chromosome in CML in 1960. Interphase FISH followed in 1986, array CGH in 1998 and NGS in 2008.",
   "notes": [
    "1960, in the pre-banding era.",
    "1986, the start of the molecular cytogenetics era.",
    "1998, with BAC clones.",
    "2008, the most recent landmark on the slide."
   ],
   "tags": [
    "cytogenetics - timeline"
   ],
   "level": "recall",
   "sec": "s0",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/03.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 3
    }
   ],
   "followUps": {}
  },
  {
   "q": "For prenatal diagnosis, the samples listed in the lecture are :",
   "options": [
    "Amniotic fluid",
    "Chorionic villi",
    "Maternal saliva",
    "Buccal cells of the mother",
    "The same for karyotype, FISH, CMA, MLPA and NGS"
   ],
   "answers": [
    0,
    1,
    4
   ],
   "multi": true,
   "why": "The samples table gives amniotic fluid and chorionic villi as prenatal samples for every one of the five techniques. Fetal cells come from amniocentesis or a chorionic villus biopsy. Saliva and buccal cells sample the mother herself, not the fetus.",
   "notes": [
    "Taken by amniocentesis, picture 2 on slide 6.",
    "Taken by chorionic villus sampling, picture 3 on slide 6.",
    "Saliva would test the mother's own DNA, not the fetus.",
    "Buccal cells are listed for NGS on the patient, not as a prenatal sample.",
    "Slide 7: the prenatal column is the same on every row."
   ],
   "tags": [
    "samples - prenatal"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/06.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 6
    },
    {
     "src": "files/slides/genetics1-diagnostic-techniques/07.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 7
    }
   ],
   "followUps": {}
  },
  {
   "q": "Saliva or buccal cells are listed as a possible sample for which technique?",
   "options": [
    "Next-generation sequencing",
    "Karyotype",
    "FISH",
    "Bone marrow cytogenetics"
   ],
   "answer": 0,
   "why": "Sequencing only needs DNA, and saliva or a cheek swab gives enough of it. A karyotype needs living cells that can divide in culture, and FISH in the lecture is done on blood, bone marrow, tissue or tumour cells.",
   "notes": [
    "Slide 7 highlights saliva and buccal cells on the NGS row.",
    "Needs dividing lymphocytes or marrow cells, not saliva.",
    "Listed on blood, bone marrow, tissue and tumour cells.",
    "Bone marrow is a sample, not a test, and it is used for karyotype and FISH."
   ],
   "tags": [
    "samples - NGS"
   ],
   "level": "recall",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/07.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 7
    }
   ],
   "followUps": {}
  },
  {
   "q": "In a patient with a haematological cancer, a bone marrow aspirate :",
   "options": [
    "Can be used for a karyotype",
    "Can be used for FISH",
    "Gives metaphase spreads after culture",
    "Is karyotyped on about 200 metaphases",
    "Is analysed by interphase FISH on about 200 nuclei"
   ],
   "answers": [
    0,
    1,
    2,
    4
   ],
   "multi": true,
   "why": "Bone marrow is highlighted as a sample for both karyotype and FISH. On the workflow slide the buffy coat is cultured, metaphase spreads are karyotyped on 20 to 30 cells, and interphase FISH counts about 200 nuclei, also on smears or paraffin sections.",
   "notes": [
    "Slide 7, karyotype row.",
    "Slide 7, FISH row.",
    "Slide 5: cell culture, harvest, fixation and spreading give the metaphases.",
    "Metaphase analysis is 20 to 30 cells. 200 is the interphase FISH count.",
    "Slide 5: interphase FISH analysis, 200 cells."
   ],
   "tags": [
    "samples - bone marrow"
   ],
   "level": "understanding",
   "sec": "s1",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/05.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 5
    },
    {
     "src": "files/slides/genetics1-diagnostic-techniques/07.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 7
    }
   ],
   "followUps": {}
  },
  {
   "q": "A conventional karyotype :",
   "options": [
    "Has a resolution of about 5 to 10 Mb",
    "Usually needs a cell culture",
    "Can miss low-level mosaicism",
    "Is a targeted test that needs a hypothesis",
    "Can identify an unexpected abnormality anywhere in the genome"
   ],
   "answers": [
    0,
    1,
    2,
    4
   ],
   "multi": true,
   "why": "The karyotype looks at all chromosomes, so it can find something nobody suspected, but only large changes, from about 5 to 10 Mb. Metaphases come from dividing cells, so it usually needs culture, and with 20 to 30 cells counted a small abnormal clone can be missed.",
   "notes": [
    "Slides 9 and 14.",
    "Slide 14, limitations.",
    "Slide 14: may miss low-level mosaicism, because only a limited number of cells is counted.",
    "That describes FISH or MLPA. The karyotype is genome-wide.",
    "Slide 14, advantages."
   ],
   "tags": [
    "karyotype - advantages and limits"
   ],
   "level": "understanding",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/09.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 9
    },
    {
     "src": "files/slides/genetics1-diagnostic-techniques/14.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 14
    }
   ],
   "followUps": {}
  },
  {
   "q": "In a blood karyotype, colcemid is added to :",
   "options": [
    "Stop cell division at metaphase",
    "Stimulate lymphocytes to divide",
    "Burst the red blood cells",
    "Fix the cells before spreading"
   ],
   "answer": 0,
   "why": "The order on the slide: a mitogen makes lymphocytes divide over 72 hours at 37 °C, colcemid then blocks them in metaphase when chromosomes are most condensed, a hypotonic solution bursts red cells and swells white cells, and methanol with acetic acid fixes them.",
   "notes": [
    "Colcemid blocks the spindle so cells pile up in metaphase.",
    "That is the mitogen in the culture medium.",
    "That is the hypotonic solution.",
    "That is methanol and acetic acid."
   ],
   "tags": [
    "karyotype - workflow"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/11.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 11
    }
   ],
   "followUps": {}
  },
  {
   "q": "In a blood karyotype, a hypotonic solution is used to :",
   "options": [
    "Rupture red cells and swell white cells so the chromosomes spread",
    "Arrest the cells at metaphase",
    "Stain the chromosome bands",
    "Make lymphocytes divide"
   ],
   "answer": 0,
   "why": "Water enters the cells in a hypotonic medium. Red cells burst and white cells swell, which spreads their chromosomes apart when the drops hit the slide. Colcemid arrests metaphase, the mitogen drives division, and Giemsa stains the bands.",
   "notes": [
    "Slide 11.",
    "That is colcemid.",
    "That is the stain, Giemsa for G-banding.",
    "That is the mitogen during the 72 hours of culture."
   ],
   "tags": [
    "karyotype - workflow"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/11.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 11
    }
   ],
   "followUps": {}
  },
  {
   "q": "Before a blood karyotype, lymphocytes are cultured with a mitogen for about :",
   "options": [
    "72 hours at 37 °C",
    "10 minutes at room temperature",
    "24 days at 4 °C",
    "2 hours at 56 °C"
   ],
   "answer": 0,
   "why": "Circulating lymphocytes do not divide by themselves. A mitogen stimulates them for about 72 hours at body temperature, 37 °C, so that enough cells reach metaphase.",
   "notes": [
    "Slide 11.",
    "Far too short for cells to enter division.",
    "Cells do not divide in the cold.",
    "56 °C would kill the cells."
   ],
   "tags": [
    "karyotype - workflow"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/11.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 11
    }
   ],
   "followUps": {}
  },
  {
   "q": "The standard banding method for routine karyotyping is :",
   "options": [
    "G-banding",
    "Q-banding",
    "C-banding",
    "NOR staining"
   ],
   "answer": 0,
   "why": "G-banding with Giemsa, after trypsin treatment, is the routine method. Q-banding uses fluorescent quinacrine, C-banding stains centromeric heterochromatin, and NOR staining shows the nucleolar organiser regions.",
   "notes": [
    "Slide 12: the standard method for routine karyotyping.",
    "Fluorescent quinacrine bands, not the routine method.",
    "Only constitutive heterochromatin, mostly centromeric.",
    "Only nucleolar organiser regions on some acrocentrics."
   ],
   "tags": [
    "karyotype - banding"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/12.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 12
    }
   ],
   "followUps": {}
  },
  {
   "q": "A banding pattern opposite to G-banding, useful to study the ends of chromosomes, is :",
   "options": [
    "R-banding",
    "Q-banding",
    "C-banding",
    "NOR staining"
   ],
   "answer": 0,
   "why": "R stands for reverse: bands that are dark in G-banding are light in R-banding. This makes the usually pale chromosome ends easier to see.",
   "notes": [
    "Slide 12.",
    "Quinacrine fluorescence, similar to G-bands.",
    "Stains centromeric heterochromatin.",
    "Stains nucleolar organiser regions."
   ],
   "tags": [
    "karyotype - banding"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/12.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 12
    }
   ],
   "followUps": {}
  },
  {
   "q": "Regarding banding techniques :",
   "options": [
    "C-banding stains constitutive heterochromatin, especially at centromeres",
    "NOR staining highlights nucleolar organiser regions on certain acrocentric chromosomes",
    "Q-banding uses fluorescent quinacrine",
    "Conventional banding gives about 550 to 850 bands per haploid set",
    "High-resolution banding gives about 550 to 850 bands per haploid set"
   ],
   "answers": [
    0,
    1,
    2,
    4
   ],
   "multi": true,
   "why": "C-banding, NOR and Q-banding are matched to their principle on slide 12. The band count rises with resolution: about 400 to 550 bands with conventional banding, 550 to 850 with high-resolution banding.",
   "notes": [
    "Slide 12.",
    "Slide 12. The acrocentrics are 13, 14, 15, 21 and 22.",
    "Slide 12.",
    "Conventional banding is about 400 to 550 bands. 550 to 850 is high resolution.",
    "Slide 9."
   ],
   "tags": [
    "karyotype - banding"
   ],
   "level": "recall",
   "sec": "s2",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/09.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 9
    },
    {
     "src": "files/slides/genetics1-diagnostic-techniques/12.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 12
    }
   ],
   "followUps": {}
  },
  {
   "q": "FISH :",
   "options": [
    "Uses fluorescently labelled DNA probes",
    "Has a resolution of about 100 kb to 1 Mb, set by the probe",
    "Can be done on interphase nuclei without culture",
    "Analyses the whole genome in one test",
    "Can detect most point mutations"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "FISH hybridises a labelled probe to a chosen region, so its resolution depends on the probe, about 100 kb to 1 Mb. Because the probe binds DNA in any cell, interphase nuclei can be read without culture. It only sees the region probed, and a single changed base is far too small for it.",
   "notes": [
    "Slide 15.",
    "Slide 15.",
    "Slides 15 and 17: interphase FISH, no cell culture.",
    "Slide 17: does not provide genome-wide analysis.",
    "Slide 17: cannot detect most point mutations."
   ],
   "tags": [
    "FISH - principle and limits"
   ],
   "level": "understanding",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/15.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 15
    },
    {
     "src": "files/slides/genetics1-diagnostic-techniques/17.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 17
    }
   ],
   "followUps": {}
  },
  {
   "q": "Why can FISH give an answer faster than a karyotype?",
   "options": [
    "It can read nuclei in interphase, so no cell culture is needed",
    "It analyses the whole genome at once",
    "It uses a cheaper stain",
    "It does not need a microscope"
   ],
   "answer": 0,
   "why": "A karyotype has to wait days for cells to divide in culture. FISH probes bind DNA in non-dividing interphase nuclei, so a sample can be read the same day or the next.",
   "notes": [
    "Slides 15 and 17.",
    "FISH is targeted, not genome-wide.",
    "Speed comes from skipping culture, not from the stain.",
    "It needs a fluorescence microscope."
   ],
   "tags": [
    "FISH - interphase"
   ],
   "level": "understanding",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/15.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 15
    },
    {
     "src": "files/slides/genetics1-diagnostic-techniques/17.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 17
    }
   ],
   "followUps": {}
  },
  {
   "q": "On the FISH slide, which probe design detects a MYC rearrangement such as t(8;14)?",
   "options": [
    "Break-apart probe",
    "Whole chromosome painting probe",
    "A single colour centromeric probe",
    "A microarray probe"
   ],
   "answer": 0,
   "why": "A break-apart probe has two colours on either side of one gene. When the gene is rearranged, the two signals split apart in the nucleus, whatever the partner chromosome. Slide 16 uses it for MYC.",
   "notes": [
    "Slide 16, break apart DCBA, cut-off 3 to 5%.",
    "Paints a whole chromosome, not a break in one gene.",
    "Counts a chromosome, does not show a break inside a gene.",
    "Not a FISH probe."
   ],
   "tags": [
    "FISH - probe types"
   ],
   "level": "understanding",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/16.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 16
    }
   ],
   "followUps": {}
  },
  {
   "q": "On the FISH slide, which aberration has the HIGHEST cut-off for a positive result?",
   "options": [
    "TP53 deletion on 17p, 15 to 20%",
    "Gain of 1q, 3 to 5%",
    "MYC break-apart, 3 to 5%",
    "CCND1-IGH dual fusion, 2 to 3%"
   ],
   "answer": 0,
   "why": "With a deletion, some normal nuclei also show a missing signal by chance, because of overlapping or weak spots, so the cut-off must be high. A fusion signal almost never appears by chance, so its cut-off is the lowest.",
   "notes": [
    "Slide 16.",
    "Slide 16, 3 to 5%.",
    "Slide 16, 3 to 5%.",
    "Slide 16, the lowest at 2 to 3%."
   ],
   "tags": [
    "FISH - detection limits"
   ],
   "level": "application",
   "sec": "s3",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/16.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 16
    }
   ],
   "followUps": {}
  },
  {
   "q": "Chromosomal microarray :",
   "options": [
    "Analyses copy-number variants across the whole genome",
    "Has a resolution of about 10 to 50 kb",
    "Needs dividing cells in metaphase",
    "Can show regions of homozygosity with SNP arrays",
    "Can locate where a duplicated segment has been inserted"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "CMA measures DNA dosage genome-wide at 10 to 50 kb, on extracted DNA, so no dividing cells are needed. SNP arrays also show regions of homozygosity, which may suggest uniparental disomy. It counts copies but does not say where an extra copy sits.",
   "notes": [
    "Slide 18.",
    "Slide 18.",
    "Slide 20: does not require dividing cells.",
    "Slide 18.",
    "Slide 20: cannot determine the physical location of duplicated DNA."
   ],
   "tags": [
    "CMA - principle and limits"
   ],
   "level": "understanding",
   "sec": "s4",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/18.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 18
    },
    {
     "src": "files/slides/genetics1-diagnostic-techniques/20.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 20
    }
   ],
   "followUps": {}
  },
  {
   "q": "A long region of homozygosity on a SNP array may suggest :",
   "options": [
    "Uniparental disomy",
    "A balanced translocation",
    "A point mutation",
    "A trisomy seen as a gain of 3 against 2"
   ],
   "answer": 0,
   "why": "When both copies of a region come from the same parent, the SNPs along it are all homozygous. The slide says such regions may suggest uniparental disomy.",
   "notes": [
    "Slide 18.",
    "Balanced rearrangements do not change dosage or genotype and are not seen.",
    "A single changed base is beyond array resolution.",
    "A gain is a dosage change, not a run of homozygosity."
   ],
   "tags": [
    "CMA - homozygosity"
   ],
   "level": "understanding",
   "sec": "s4",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/18.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 18
    }
   ],
   "followUps": {}
  },
  {
   "q": "CMA cannot detect a balanced reciprocal translocation because :",
   "options": [
    "The amount of DNA is unchanged",
    "The resolution is too low",
    "It needs dividing cells",
    "It only reads exons"
   ],
   "answer": 0,
   "why": "An array measures how much DNA of each region there is. In a balanced translocation, pieces swap places without gain or loss, so every region still gives 2 against 2.",
   "notes": [
    "Slides 18 and 20.",
    "Its resolution, 10 to 50 kb, is high.",
    "It does not need dividing cells.",
    "That is MLPA. CMA is genome-wide."
   ],
   "tags": [
    "CMA - balanced rearrangements"
   ],
   "level": "understanding",
   "sec": "s4",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/18.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 18
    },
    {
     "src": "files/slides/genetics1-diagnostic-techniques/20.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 20
    }
   ],
   "followUps": {}
  },
  {
   "q": "The first-line genetic test for a child with developmental delay, autism spectrum disorder or intellectual disability is :",
   "options": [
    "Chromosomal microarray",
    "MLPA",
    "FISH",
    "A standard karyotype only"
   ],
   "answer": 0,
   "why": "These children most often carry submicroscopic deletions or duplications anywhere in the genome. CMA sees them genome-wide at 10 to 50 kb, which the karyotype cannot, and needs no hypothesis, unlike FISH or MLPA.",
   "notes": [
    "Slide 18.",
    "Needs a known gene to target.",
    "Needs a hypothesis and a chosen probe.",
    "Misses changes under 5 to 10 Mb."
   ],
   "tags": [
    "CMA - indications"
   ],
   "level": "application",
   "sec": "s4",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/18.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 18
    }
   ],
   "followUps": {}
  },
  {
   "q": "MLPA :",
   "options": [
    "Detects exon-level deletions and duplications",
    "Tests many target sequences in one reaction",
    "Needs only small amounts of DNA and no culture",
    "Screens the whole genome without a hypothesis",
    "Reliably detects point mutations"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "MLPA is a targeted, multiplex copy-number test. Many probe pairs, each specific for an exon, are ligated and amplified together, so it is rapid, cheap and works on small amounts of DNA. It only sees probe-covered regions and usually misses point mutations.",
   "notes": [
    "Slides 21 and 23.",
    "Slide 21: multiplex testing.",
    "Slide 23.",
    "Slide 23: requires prior knowledge of the target gene or region.",
    "Slide 23: usually does not detect point mutations reliably."
   ],
   "tags": [
    "MLPA - principle and limits"
   ],
   "level": "understanding",
   "sec": "s5",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/21.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 21
    },
    {
     "src": "files/slides/genetics1-diagnostic-techniques/23.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 23
    }
   ],
   "followUps": {}
  },
  {
   "q": "In MLPA, a sequence variant where a probe binds can :",
   "options": [
    "Give a false-positive deletion",
    "Reveal a balanced translocation",
    "Show the exact size of a deletion",
    "Make the test genome-wide"
   ],
   "answer": 0,
   "why": "If a probe cannot bind because the patient has a variant under it, no product is made and the exon looks deleted although it is there. This is why an MLPA deletion of a single exon is usually confirmed by another method.",
   "notes": [
    "Slide 23.",
    "MLPA does not detect most balanced rearrangements.",
    "Slide 23: cannot reliably define the exact size or location.",
    "It is restricted to probe-covered regions."
   ],
   "tags": [
    "MLPA - false positives"
   ],
   "level": "understanding",
   "sec": "s5",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/23.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 23
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which gene does the lecture NOT list as a classic MLPA target?",
   "options": [
    "CFTR",
    "DMD",
    "BRCA1",
    "MSH2"
   ],
   "answer": 0,
   "why": "The slide gives DMD, BRCA1/BRCA2 and MSH2 copy-number variants as single-gene examples. CFTR is not on it.",
   "notes": [
    "Not on the slide.",
    "Slide 21, with an example in a Duchenne patient on slide 22.",
    "Slide 21.",
    "Slide 21."
   ],
   "tags": [
    "MLPA - examples"
   ],
   "level": "recall",
   "sec": "s5",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/21.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 21
    },
    {
     "src": "files/slides/genetics1-diagnostic-techniques/22.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 22
    }
   ],
   "followUps": {}
  },
  {
   "q": "Next-generation sequencing :",
   "options": [
    "Detects single nucleotide variants and small indels",
    "Can be a targeted panel, a whole exome or a whole genome",
    "Is the best test for whole-chromosome aneuploidy",
    "May produce variants of uncertain significance",
    "May have difficulty with repeat expansions"
   ],
   "answers": [
    0,
    1,
    3,
    4
   ],
   "multi": true,
   "why": "NGS reads DNA base by base, so it excels at small variants across many genes. That also means VUS it cannot classify, difficult repeat expansions, and the need for bioinformatics. Aneuploidy and large rearrangements are better seen with a karyotype or CMA.",
   "notes": [
    "Slide 24.",
    "Slide 24 and the summary.",
    "Summary: not optimal for whole-chromosome aneuploidy.",
    "Slide 25.",
    "Slide 25."
   ],
   "tags": [
    "NGS - principle and limits"
   ],
   "level": "understanding",
   "sec": "s6",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/24.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 24
    },
    {
     "src": "files/slides/genetics1-diagnostic-techniques/25.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 25
    },
    {
     "src": "files/slides/genetics1-diagnostic-techniques/26.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 26
    }
   ],
   "followUps": {}
  },
  {
   "q": "Sequencing a child for a neurological disorder reveals a pathogenic variant linked to hereditary cancer. This is :",
   "options": [
    "An incidental or secondary finding",
    "A variant of uncertain significance",
    "A false positive due to a probe-binding variant",
    "A low-level mosaicism"
   ],
   "answer": 0,
   "why": "The variant is clearly pathogenic but unrelated to the reason for the test. Slide 25 gives exactly this example of an incidental or secondary finding, which raises consent and counselling questions.",
   "notes": [
    "Slide 25.",
    "A VUS is a variant whose effect is not known. Here it is known to be pathogenic.",
    "That is an MLPA problem.",
    "Mosaicism concerns a fraction of cells, not the reason for the test."
   ],
   "tags": [
    "NGS - incidental findings"
   ],
   "level": "application",
   "sec": "s6",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/25.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 25
    }
   ],
   "followUps": {}
  },
  {
   "q": "Put the NGS workflow in order :",
   "options": [
    "DNA extraction, library preparation, sequencing, analysis",
    "Library preparation, DNA extraction, analysis, sequencing",
    "Sequencing, DNA extraction, library preparation, analysis",
    "DNA extraction, sequencing, library preparation, analysis"
   ],
   "answer": 0,
   "why": "DNA is extracted, cut and given adapters to make a library, the library is sequenced, then reads are aligned and variants called.",
   "notes": [
    "Slide 24.",
    "The library is made from extracted DNA.",
    "Nothing can be sequenced before extraction.",
    "Sequencing reads the prepared library."
   ],
   "tags": [
    "NGS - workflow"
   ],
   "level": "recall",
   "sec": "s6",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/24.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 24
    }
   ],
   "followUps": {}
  },
  {
   "q": "Which techniques can detect a BALANCED reciprocal translocation in the lecture?",
   "options": [
    "Karyotype",
    "FISH, with a probe for the right region",
    "Chromosomal microarray",
    "MLPA",
    "Whole-exome NGS as a routine method"
   ],
   "answers": [
    0,
    1
   ],
   "multi": true,
   "why": "A balanced translocation changes position, not dosage. The karyotype sees it in all chromosomes, and FISH sees it when the probes span the breakpoint, as with dual fusion probes. CMA and MLPA measure dosage, and NGS is not optimal for balanced translocations.",
   "notes": [
    "Summary: detects balanced rearrangements.",
    "Slides 15 and 16: specific rearrangements such as gene fusions.",
    "Slide 20: cannot detect balanced translocations or inversions.",
    "Slide 23: does not detect most balanced rearrangements.",
    "Summary: not optimal for balanced translocations."
   ],
   "tags": [
    "choosing - balanced rearrangements"
   ],
   "level": "application",
   "sec": "s7",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/16.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 16
    },
    {
     "src": "files/slides/genetics1-diagnostic-techniques/20.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 20
    },
    {
     "src": "files/slides/genetics1-diagnostic-techniques/23.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 23
    },
    {
     "src": "files/slides/genetics1-diagnostic-techniques/26.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 26
    }
   ],
   "followUps": {}
  },
  {
   "q": "A boy with Duchenne muscular dystrophy is checked for deletions of whole exons of the DMD gene. The fastest and cheapest test is :",
   "options": [
    "MLPA",
    "Karyotype",
    "Chromosomal microarray",
    "Whole-genome sequencing"
   ],
   "answer": 0,
   "why": "Exon deletions are too small for a karyotype, and a genome-wide array or genome sequencing is slower and dearer for a single known gene. MLPA tests all DMD exons at once, quickly and cheaply, as on slide 22.",
   "notes": [
    "Slides 21 and 22.",
    "Resolution 5 to 10 Mb, far too low.",
    "Genome-wide, and exon resolution is not guaranteed.",
    "Possible, but slower and dearer for one known gene."
   ],
   "tags": [
    "choosing - DMD"
   ],
   "level": "vignette",
   "sec": "s7",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/21.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 21
    },
    {
     "src": "files/slides/genetics1-diagnostic-techniques/22.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 22
    }
   ],
   "followUps": {}
  },
  {
   "q": "A newborn with suspected trisomy 18 needs a quick answer, then a full description. Which statements are right?",
   "options": [
    "Interphase FISH with a chromosome 18 probe can answer within a day or two",
    "FISH also screens the other chromosomes",
    "A karyotype is still needed to see whether the extra 18 is free or translocated",
    "CMA could not show any gain of chromosome 18",
    "NGS is the best test for whole-chromosome aneuploidy"
   ],
   "answers": [
    0,
    2
   ],
   "multi": true,
   "why": "Interphase FISH counts signals without culture, so it is fast, but only for the probed chromosome. The karyotype then shows how the extra chromosome is carried. A CMA would show a gain, but not its position. NGS is not optimal for whole-chromosome aneuploidy.",
   "notes": [
    "Slides 15 and 17: rapid detection of aneuploidies.",
    "FISH is targeted, not genome-wide.",
    "Only the karyotype shows the chromosome physically.",
    "CMA does detect copy-number gains, though not where the extra copy sits.",
    "Summary: not optimal for whole-chromosome aneuploidy."
   ],
   "tags": [
    "choosing - aneuploidy"
   ],
   "level": "vignette",
   "sec": "s7",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/15.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 15
    },
    {
     "src": "files/slides/genetics1-diagnostic-techniques/17.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 17
    },
    {
     "src": "files/slides/genetics1-diagnostic-techniques/26.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 26
    }
   ],
   "followUps": {}
  },
  {
   "q": "A family suspects a disorder that can be caused by many different genes, and no single gene stands out. The best first approach among these is :",
   "options": [
    "An NGS gene panel or exome",
    "MLPA of one gene",
    "FISH with one probe",
    "A karyotype alone"
   ],
   "answer": 0,
   "why": "Genetically heterogeneous disorders need many genes read at once. NGS panels or the exome do this, and the slide lists supporting their diagnosis as an advantage. MLPA and FISH test one chosen target, and a karyotype misses small variants.",
   "notes": [
    "Slide 25.",
    "Requires knowing the gene first.",
    "Requires a hypothesis and one region.",
    "Too low resolution for gene variants."
   ],
   "tags": [
    "choosing - heterogeneous disorders"
   ],
   "level": "vignette",
   "sec": "s7",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/25.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 25
    }
   ],
   "followUps": {}
  },
  {
   "q": "Rank the techniques from LOWEST to HIGHEST resolution :",
   "options": [
    "Karyotype, FISH, CMA, MLPA, NGS",
    "FISH, karyotype, MLPA, CMA, NGS",
    "Karyotype, CMA, FISH, NGS, MLPA",
    "NGS, MLPA, CMA, FISH, karyotype"
   ],
   "answer": 0,
   "why": "5 to 10 Mb for the karyotype, 100 kb to 1 Mb for FISH, 10 to 50 kb for CMA, single exons for MLPA and 1 bp for NGS.",
   "notes": [
    "Summary slide.",
    "The karyotype is the lowest.",
    "FISH is coarser than CMA.",
    "That is highest to lowest."
   ],
   "tags": [
    "choosing - resolution"
   ],
   "level": "recall",
   "sec": "s7",
   "slides": [
    {
     "src": "files/slides/genetics1-diagnostic-techniques/26.webp",
     "lec": "Genetic diagnostic techniques: cytogenetic and molecular approaches",
     "n": 26
    }
   ],
   "followUps": {}
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>Which techniques need living cells</strong>: <strong>karyotype and FISH work on cells</strong>; <strong>CMA, MLPA and NGS work on extracted DNA</strong>. Only the <strong>karyotype needs dividing cells in metaphase</strong>, so it needs a culture."
  },
  {
   "t": "note",
   "html": "<strong>Resolution from coarsest to finest</strong>: <strong>karyotype 5–10 Mb</strong> → <strong>FISH 100 kb to 1 Mb</strong> → <strong>CMA 10–50 kb</strong> → <strong>MLPA single exons</strong> → <strong>NGS 1 bp</strong>. Resolution rises as <strong>scope narrows</strong> — except CMA, which is both genome-wide and fine."
  },
  {
   "t": "clinic",
   "html": "<strong>The karyotype's one irreplaceable strength</strong>: it is the <strong>only technique that detects balanced translocations and inversions</strong>, because they change <strong>no amount of DNA</strong> — which is exactly why CMA and MLPA are blind to them. It also <strong>finds the unexpected anywhere in the genome</strong>, needing no hypothesis."
  },
  {
   "t": "note",
   "html": "<strong>The blood karyotype, step by step</strong>: anticoagulated blood → <strong>culture with a mitogen, 72 h at 37 °C</strong> → <strong>colcemid</strong> to arrest at metaphase → <strong>hypotonic solution</strong> to burst red cells and swell white ones → <strong>methanol and acetic acid</strong> to fix → drops on a slide → <strong>Trypsin-Giemsa banding</strong> → analysis. Banding gives <strong>400–550 bands routinely, 550–850 at high resolution</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The bandings</strong>: <strong>G</strong> — Giemsa, the routine standard · <strong>Q</strong> — fluorescent quinacrine · <strong>R</strong> — the <strong>opposite pattern to G</strong>, good for chromosome ends · <strong>C</strong> — <strong>constitutive heterochromatin</strong>, centromeric · <strong>NOR</strong> — nucleolar organiser regions on the acrocentrics."
  },
  {
   "t": "note",
   "html": "<strong>FISH is fast because it reads interphase nuclei</strong> — <strong>no culture needed</strong>. But it is <strong>targeted: it needs a hypothesis and the right probe</strong>, sees nothing outside the probed region, and <strong>cannot detect point mutations</strong>. Probe types: <strong>dual colour, break-apart, dual fusion</strong>."
  },
  {
   "t": "note",
   "html": "<strong>How CMA actually reads out</strong>: patient and reference DNA are labelled differently and hybridised, then copy number is compared per spot — <strong>2 against 2 normal, 3 against 2 a gain, 1 against 2 a loss</strong>, as a shift in the log2 ratio. It is <strong>first-line for developmental delay, autism and intellectual disability</strong>, and an <strong>SNP array also shows regions of homozygosity</strong>, hinting at uniparental disomy."
  },
  {
   "t": "note",
   "html": "<strong>MLPA's niche</strong>: <strong>exon-level deletions and duplications in a known gene</strong> — <strong>DMD, BRCA1/2, MSH2</strong> — <strong>rapid, cheap, no culture, little DNA</strong>. But it needs <strong>prior knowledge of the gene</strong>, sees no point mutations, and <strong>cannot give the exact size or location</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Pick the test from the question</strong>: suspected <strong>aneuploidy or a balanced rearrangement → karyotype</strong> · a <strong>known region or a fast answer → FISH</strong> · <strong>developmental delay or intellectual disability → CMA first</strong> · <strong>exon deletions in a known gene → MLPA</strong> · <strong>point mutations or many candidate genes → NGS</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>NGS brings a problem the others don't</strong>: <strong>variants of uncertain significance</strong> and <strong>incidental or secondary findings</strong> — a hereditary cancer variant turning up while testing for a neurological disorder — which is why consent and counselling are part of the test."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "What is cytogenetics, and what is it used for?",
   "back": "The study of chromosome structure, function and number. Used to diagnose and manage genetic disorders, birth defects and cancers."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Prenatal samples for genetic tests?",
   "back": "Amniotic fluid and chorionic villi, for karyotype, FISH, CMA, MLPA and NGS alike."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Which tests use bone marrow? Which can use saliva?",
   "back": "Bone marrow: karyotype and FISH. Saliva or buccal cells: NGS."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "Bone marrow cytogenetics: how many cells?",
   "back": "Metaphase karyotyping 20 to 30 cells. Interphase FISH about 200 nuclei."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "Karyotype resolution and key requirement?",
   "back": "5 to 10 Mb, whole genome. Needs viable dividing cells in metaphase."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "Blood karyotype steps?",
   "back": "Mitogen 72 h at 37 °C, colcemid, hypotonic solution, methanol and acetic acid fixative, slide, stain, analysis."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "G, Q, R, C banding and NOR?",
   "back": "G: Giemsa, routine. Q: quinacrine fluorescence. R: opposite of G, chromosome ends. C: centromeric heterochromatin. NOR: nucleolar organiser regions of acrocentrics."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "Bands per haploid set?",
   "back": "Conventional about 400 to 550. High resolution about 550 to 850."
  },
  {
   "id": "x8",
   "type": "text",
   "front": "FISH: resolution, strength, limits?",
   "back": "100 kb to 1 Mb. Fast on interphase nuclei without culture. Needs a probe, not genome-wide, no point mutations."
  },
  {
   "id": "x9",
   "type": "text",
   "front": "FISH probe types on the slide?",
   "back": "Dual colour (deletion, gain), break-apart (MYC), dual fusion (CCND1-IGH). Cut-offs 2 to 20%."
  },
  {
   "id": "x10",
   "type": "text",
   "front": "CMA: what it sees, what it misses?",
   "back": "CNVs genome-wide at 10 to 50 kb, regions of homozygosity. Misses balanced rearrangements, low-level mosaicism, and where a duplication sits."
  },
  {
   "id": "x11",
   "type": "text",
   "front": "First-line test for developmental delay or intellectual disability?",
   "back": "Chromosomal microarray."
  },
  {
   "id": "x12",
   "type": "text",
   "front": "MLPA: what and when?",
   "back": "Targeted, multiplex exon-level copy-number test, fast and cheap. DMD, BRCA1/2, MSH2."
  },
  {
   "id": "x13",
   "type": "text",
   "front": "MLPA pitfall?",
   "back": "A variant at a probe-binding site can mimic a deletion: false positive."
  },
  {
   "id": "x14",
   "type": "text",
   "front": "NGS: strengths and limits?",
   "back": "SNVs and indels at 1 bp, many genes at once. VUS, incidental findings, repeat expansions, large rearrangements."
  }
 ],
 "deeper": [
  {
   "title": "Why the karyotype still matters next to sequencing",
   "html": "<p>Every newer test answers a narrower question better: FISH one region, CMA dosage, MLPA exons, NGS bases. The karyotype is the only one of the five that shows whole chromosomes and their arrangement, so it is still the test that sees balanced translocations and shows whether an extra chromosome is free or attached to another. This is why the lecture calls NGS a complement to CMA and the karyotype, not a replacement.</p><p class='src'>Source: the lecture's summary and NGS slides.</p>"
  },
  {
   "title": "Why cut-offs differ between FISH probes",
   "html": "<p>In any normal sample a few nuclei look abnormal by chance: two spots overlap and one seems missing, or two colours lie close and seem fused. A missing signal happens often by chance, so a deletion needs a high cut-off, 15 to 20% on the slide. A true fusion of two colours is rare by chance, so 2 to 3% is enough. The lab sets each cut-off from normal controls.</p><p class='src'>The cut-offs are from the lecture's FISH probe slide. The reasoning goes beyond the slide.</p>"
  }
 ],
 "resources": [
  {
   "title": "Karyotype (NHGRI glossary)",
   "url": "https://www.genome.gov/genetics-glossary/Karyotype",
   "kind": "Article",
   "why": "What a karyotype shows.",
   "note": ""
  },
  {
   "title": "Fluorescence in situ hybridization (NHGRI fact sheet)",
   "url": "https://www.genome.gov/about-genomics/fact-sheets/Fluorescence-In-Situ-Hybridization",
   "kind": "Article",
   "why": "How FISH probes work.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "Karyotype (NHGRI glossary)",
   "url": "https://www.genome.gov/genetics-glossary/Karyotype"
  },
  {
   "name": "Fluorescence in situ hybridization (NHGRI fact sheet)",
   "url": "https://www.genome.gov/about-genomics/fact-sheets/Fluorescence-In-Situ-Hybridization"
  }
 ],
 "verified": "15 Dec 2026",
 "examProfile": {
  "weight": 0.5,
  "target": 30,
  "styleNote": "Molecular biology exam: a short stem ending in ' :', four or five options, choose all with two or three right. Wrong options swap the resolution of two techniques, give a dosage test the power to see balanced rearrangements, or give a targeted test a genome-wide reach. Cases ask for the test that fits."
 }
};
SINA.lectures["genetics1-heredity"] = {
 "id": "genetics1-heredity",
 "subject": "genetics1",
 "group": "Molecular genetics",
 "title": "Hereditary disease transmission",
 "sourceFile": "Chapter 9 Hereditary Disease Transmission.pdf (Medical Genetics, Pr. Amal Oudghiri)",
 "sourceUrl": "https://drive.google.com/file/d/1jDeOmiuz2pq9dRHkQTFvnIp6b5Fp3XLz/view?usp=drivesdk",
 "buildNote": "<strong>Built from the lecture slides.</strong> Slides that only show pictures are covered in outline. If your professor says something different, trust your professor.",
 "summary": [
  {
   "id": "s0",
   "title": "Medical genetics, counselling and burden",
   "html": "<p>Medical genetics studies heredity in individuals and the genetic causes of disease: diagnosis and management, <strong>genetic counselling</strong>, prenatal diagnosis and newborn screening. About <strong>6-8% of births</strong> worldwide involve a genetic or partly genetic anomaly; chromosomal anomalies explain about 11% of recurrent pregnancy loss in Moroccan couples. Common adult diseases such as heart disease and type 2 diabetes have genetic and multifactorial contributions.</p><table><thead><tr><th>Mode in Morocco</th><th>Share of genetic disorders</th></tr></thead><tbody><tr><td>Autosomal recessive</td><td>About 74%</td></tr><tr><td>Autosomal dominant</td><td>About 17%</td></tr><tr><td>X-linked</td><td>About 5%</td></tr><tr><td>Mitochondrial</td><td>About 0.4%</td></tr><tr><td>Y-linked</td><td>About 0.4%</td></tr></tbody></table><p><strong>Genetic counselling</strong> helps patients and relatives understand the nature, cause and consequences of a disease, the probability of developing or transmitting it, and prevention, screening, treatment and reproductive options. Process: information and education, risk assessment, laboratory testing, written summary. Inputs: clinical or molecular diagnosis, prenatal diagnosis (PND), preimplantation genetic diagnosis (PGD) and presymptomatic diagnosis (PSD). Cytogenetic tools are karyotype, FISH and microarrays; molecular tools are gene sequencing and NGS.</p>"
  },
  {
   "id": "s1",
   "title": "Key terms, allelic expression and pedigrees",
   "html": "<table><thead><tr><th>Term</th><th>Meaning</th></tr></thead><tbody><tr><td>Gene</td><td>Unit of information associated with a function</td></tr><tr><td>Locus</td><td>Specific location of an allele of a gene</td></tr><tr><td>Allele</td><td>A version of a gene; one maternal and one paternal per locus</td></tr><tr><td>Genotype</td><td>The alleles present in a cell or individual</td></tr><tr><td>Phenotype</td><td>The characteristics of the individual, reduced to the trait under study</td></tr><tr><td>Homozygote / heterozygote</td><td>Two identical / two different alleles</td></tr><tr><td>Dominance</td><td>An allele giving the same phenotype in heterozygous and homozygous state</td></tr><tr><td>Recessivity</td><td>An allele not expressed in the heterozygote</td></tr><tr><td>Congenital</td><td>Present at birth, genetic or not (congenital rubella, fetal alcohol syndrome)</td></tr><tr><td>Sporadic / de novo</td><td>Occurs for the first time, not inherited from the parents</td></tr><tr><td>Syndrome</td><td>Set of signs linked to one cause, known or suspected</td></tr></tbody></table><p>Acquired diseases develop after birth from infection, intoxication or trauma, though genetic susceptibility may play a part: congenital is not always genetic and acquired is not always non-genetic. <strong>Monogenic</strong> diseases (cystic fibrosis, sickle cell disease) come from one gene; <strong>polygenic or multifactorial</strong> ones (type 2 diabetes, congenital heart defects) from several genes with or without environment.</p><table><thead><tr><th>Allelic expression</th><th>Result</th></tr></thead><tbody><tr><td>Dominant</td><td>Expressed in homozygous or heterozygous state</td></tr><tr><td>Semi-dominance, incomplete dominance</td><td>Intermediate phenotype</td></tr><tr><td>Co-dominance</td><td>Both alleles expressed equally, as A and B in the ABO blood groups</td></tr></tbody></table><p>Modes of transmission: <strong>Mendelian</strong> are autosomal dominant, autosomal recessive, X-linked recessive and X-linked dominant; <strong>non-Mendelian</strong> are Y-linked, mitochondrial, multifactorial and imprinting. The <strong>pedigree</strong> is a family tree drawn over as many generations as possible with standard symbols (proband, carrier, deceased, consanguineous marriage); it shows the mode of transmission, dominant or recessive, autosomal or sex-linked. OMIM catalogues genes and phenotypes.</p>"
  },
  {
   "id": "s2",
   "title": "Autosomal dominant and recessive inheritance",
   "html": "<p><strong>Autosomal dominant (AD)</strong>: one mutated allele is enough; both sexes equally affected; heterozygotes A/a are affected, homozygotes A/A more severely when viable. Cross a/a × A/a gives 50% affected and a <strong>50% recurrence risk</strong> per pregnancy; Aa × Aa gives 3/4 affected. Transmission is <strong>vertical</strong> across generations.</p><table><thead><tr><th>Pitfall</th><th>Meaning</th></tr></thead><tbody><tr><td>De novo mutation</td><td>Variant absent in both parents, arising in a gamete or early embryo; more frequent in the paternal germline with age; common in sporadic AD disease such as achondroplasia</td></tr><tr><td>Germline (gonadal) mosaicism</td><td>Parent is clinically normal, the mutation sits only in gonadal cells; recurrence risk 2-10%; repeated AD cases in siblings; negative parental testing is not zero risk</td></tr><tr><td>Incomplete penetrance</td><td>Penetrance R = affected carriers / all carriers × 100%; below 100% some carriers stay healthy and a generation seems skipped; depends on age, modifier genes, environment; retinoblastoma about 90%, so 10% of carriers never develop tumours</td></tr><tr><td>Variable expressivity</td><td>Same mutation, different features or severity between individuals and families; not every sign in each person</td></tr><tr><td>Pleiotropy</td><td>One gene affects several traits or tissues; cleidocranial dysostosis (90insC) gives dental anomalies, delayed fontanel closure, hypoplastic clavicles</td></tr></tbody></table><table><thead><tr><th>AD disease</th><th>Gene</th><th>Features</th></tr></thead><tbody><tr><td>Achondroplasia</td><td>FGFR3, 4p16.3</td><td>Short stature, limb shortening; often de novo</td></tr><tr><td>Polydactyly</td><td>Various loci</td><td>Extra fingers or toes, isolated or syndromic</td></tr><tr><td>Hereditary angioedema</td><td>C1-INH, SERPING1</td><td>Recurrent swelling, increased bradykinin</td></tr><tr><td>Neurofibromatosis 1</td><td>NF1, 17q11.2</td><td>Café-au-lait spots, neurofibromas, Lisch nodules</td></tr><tr><td>Marfan syndrome</td><td>FBN1, 15q21</td><td>Skeletal signs, aortic root dilation, ectopia lentis; variable expressivity, pleiotropy</td></tr><tr><td>Osteogenesis imperfecta</td><td>COL1A1, COL1A2</td><td>Fragile bones, fractures; mostly AD</td></tr><tr><td>ADPKD</td><td>PKD1, PKD2</td><td>Renal cysts, kidney enlargement</td></tr><tr><td>Charcot-Marie-Tooth 1</td><td>PMP22 duplication, 17p11.2</td><td>Demyelinating neuropathy, distal weakness</td></tr></tbody></table><p><strong>Autosomal recessive (AR)</strong>: affected individuals are a/a with two pathogenic alleles; parents are usually healthy heterozygous <strong>carriers</strong>. Aa × Aa gives 25% affected, 50% carriers and 25% non-carriers, a <strong>25% risk</strong> in every pregnancy; a healthy child of two carriers has a 2/3 chance of being a carrier. Pattern is <strong>horizontal</strong> (siblings of one generation), both sexes, often skipping generations. <strong>Consanguinity</strong> (parents share a common ancestor: first cousins have common grandparents) raises homozygote and lowers heterozygote frequencies; the child is consanguineous, not the marriage.</p><table><thead><tr><th>AR disease</th><th>Gene</th><th>Features</th></tr></thead><tbody><tr><td>Thalassaemias</td><td>Alpha- or beta-globin</td><td>Anaemia of variable severity</td></tr><tr><td>Albinism</td><td>OCA1 chromosome 11, OCA2 chromosome 15</td><td>No pigment in skin, hair, eyes</td></tr><tr><td>Cystic fibrosis</td><td>CFTR</td><td>Lungs, pancreas, other organs</td></tr><tr><td>Haemochromatosis</td><td>HFE, 6p22.2</td><td>Iron overload of liver, heart, pancreas</td></tr><tr><td>Wilson disease</td><td>ATP7B</td><td>Hepatolenticular degeneration</td></tr><tr><td>Xeroderma pigmentosum</td><td>8 groups by gene</td><td>Extreme UV sensitivity</td></tr><tr><td>Spinal muscular atrophy</td><td>SMN1</td><td>Weakness and atrophy of trunk and respiratory muscles</td></tr></tbody></table>"
  },
  {
   "id": "s3",
   "title": "X-linked and non-Mendelian inheritance",
   "html": "<p><strong>X-linked</strong>: males are hemizygous (one X, so a mutation means disease); females are heterozygous and the second X may mask it. Appears mainly in maternal lineages; <strong>no father-to-son transmission</strong>.</p><p><strong>X-linked recessive</strong>: mostly males XaY; carrier females XAXa usually healthy; affected females XaXa are rare. Typical skipping: affected grandfather, carrier daughter, affected grandson. Healthy father with carrier mother: 50% of sons affected, 50% of daughters carriers, so an affected boy has probability 1/4. Affected father with a non-carrier mother: all daughters carriers, no son affected (the slide text writes carrier mother, but its figure shows an unaffected mother, which is what gives these results).</p><table><thead><tr><th>X-linked recessive disease</th><th>Notes</th></tr></thead><tbody><tr><td>Haemophilia A (classic)</td><td>Factor VIII deficiency; 80-85% of haemophilia</td></tr><tr><td>Haemophilia B (Christmas disease)</td><td>Factor IX deficiency; 15-20%; rarer</td></tr><tr><td>Duchenne and Becker dystrophy</td><td>About 1 in 3 500-5 000 live male births</td></tr><tr><td>Colour blindness (daltonism)</td><td>About 8% of men</td></tr><tr><td>Lesch-Nyhan, choroideremia, adrenoleukodystrophy, Emery-Dreifuss, X-linked diabetes insipidus</td><td>Rare classic examples</td></tr></tbody></table><p><strong>X-linked dominant</strong>: hemizygous males and heterozygous females affected; both sexes; no father-to-son transmission; often more severe in males, sometimes lethal; incomplete penetrance and variable expressivity possible. Affected father: all daughters affected, no sons. Affected mother: 50% of children affected whatever the sex (the slide lists only the unaffected daughters and omits the affected ones).</p><table><thead><tr><th>X-linked dominant disorder</th><th>Notes</th></tr></thead><tbody><tr><td>Fragile X</td><td>FMR1, Xq27.3; leading inherited cause of intellectual disability</td></tr><tr><td>X-linked hypophosphataemic rickets</td><td>PHEX; hypophosphataemia, bone deformities</td></tr><tr><td>Incontinentia pigmenti</td><td>IKBKG or NEMO; skin, teeth, hair, eyes; often lethal in males</td></tr><tr><td>OTC deficiency</td><td>Urea cycle defect, hyperammonaemia</td></tr><tr><td>Aicardi syndrome</td><td>Almost only girls; callosal agenesis, chorioretinal lacunae, infantile spasms</td></tr></tbody></table><p><strong>Y-linked (holandric)</strong>: father to every son, only males affected; the Y has 45-73 protein-coding genes, including SRY for sex determination and the AZF regions for spermatogenesis.</p><p><strong>Mitochondrial</strong>: mtDNA is 16 569 bp with 37 genes; transmitted by the <strong>mother only</strong>, fathers never transmit, both sexes affected, males often more severely (no oestrogen protection, higher energy demand, no second X); <strong>heteroplasmy</strong> sets severity, which varies among siblings. Respiratory chain defects lower ATP and cause chronic multi-organ disease of muscle, nerve, brain, heart and eye; prevalence 10-15 per 100 000.</p><p><strong>Multifactorial</strong>: many common risk alleles with additive or synergistic effects plus environment; disease appears when a risk threshold is exceeded (<strong>liability-threshold model</strong>); familial aggregation without Mendelian ratios. Examples: cleft lip and palate, pyloric stenosis, clubfoot, schizophrenia, epilepsy, type 1 and 2 diabetes, obesity, asthma, hypertension, coronary disease.</p><p><strong>Genomic imprinting</strong>: about 100-200 human genes (about 2%) are expressed from only one parental allele; the mark is epigenetic, independent of sequence, set by the sex of the transmitting parent and reset in each generation's germline. Maternal imprinting silences the maternal allele; paternal imprinting silences the paternal one.</p><table><thead><tr><th>Syndrome</th><th>15q11-q13 gene</th><th>Cause</th><th>Features</th></tr></thead><tbody><tr><td>Prader-Willi</td><td>PW gene, maternally imprinted so only the paternal allele works</td><td>Loss of the paternal contribution: paternal deletion, maternal uniparental disomy, imprinting defect</td><td>Hypotonia, hyperphagia, early obesity, cognitive and endocrine problems</td></tr><tr><td>Angelman</td><td>UBE3A, paternally imprinted so only the maternal allele works</td><td>Loss of the maternal contribution: maternal deletion, paternal disomy (rare), imprinting defect, UBE3A mutation</td><td>Severe developmental delay, absent speech, tremulous movements, happy demeanour, seizures, microcephaly</td></tr></tbody></table><p>A deletion is silent in the parent who carries it on the chromosome that is silenced anyway; what matters is the parent of origin in the child, because imprints are reset in the germline.</p>"
  }
 ],
 "exam": [
  "6-8% of births have a genetic anomaly; Morocco: 74% of genetic disorders AR.",
  "Congenital ≠ always genetic.",
  "Co-dominance: ABO; incomplete dominance: intermediate phenotype.",
  "AD: vertical, 50%, both sexes; de novo, germline mosaicism, incomplete penetrance (retinoblastoma ~90%).",
  "AD examples: achondroplasia, NF1, Marfan, ADPKD, osteogenesis imperfecta.",
  "AR: horizontal, carrier parents, 25% risk, consanguinity; CF, thalassaemia, Wilson, SMA.",
  "XR: males, no father→son; haemophilia A/B, DMD, colour blindness.",
  "XD: affected father → all daughters; fragile X, hypophosphataemic rickets.",
  "Y-linked: father → all sons.",
  "Mitochondrial: maternal; heteroplasmy.",
  "Multifactorial: liability threshold; imprinting: parent-of-origin expression."
 ],
 "visual": {
  "kind": "model",
  "intro": "",
  "figure": {
   "viewBox": "0 0 760 420",
   "alt": "Recognising the mode of inheritance on a pedigree",
   "caption": "Key clues for each pattern. Schematic drawn for this site.",
   "base": "<defs><marker id=\"ah\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L10,4 L0,8 Z\" fill=\"#8a8a8a\"/></marker></defs>",
   "parts": {
    "ad": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2d7cf\" x=\"20\" y=\"40\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Autosomal dominant: vertical,",
      "50% risk, both sexes"
     ],
     "lx": 130,
     "ly": 68
    },
    "ar": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#cfe3f2\" x=\"260\" y=\"40\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Autosomal recessive: horizontal,",
      "25% risk, consanguinity"
     ],
     "lx": 370,
     "ly": 68
    },
    "xr": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#d7edd2\" x=\"500\" y=\"40\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "X-linked recessive: males,",
      "no father→son"
     ],
     "lx": 610,
     "ly": 68
    },
    "xd": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f2e2a8\" x=\"20\" y=\"170\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "X-linked dominant: all daughters",
      "of affected father"
     ],
     "lx": 130,
     "ly": 198
    },
    "y": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#e3d5f0\" x=\"260\" y=\"170\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Y-linked: father →",
      "all sons only"
     ],
     "lx": 370,
     "ly": 198
    },
    "mt": {
     "shape": "<rect class=\"sh\" stroke=\"#8a8a8a\" fill=\"#f7d9b8\" x=\"500\" y=\"170\" width=\"220\" height=\"60\" rx=\"10\"/>",
     "label": [
      "Mitochondrial: mother →",
      "all children"
     ],
     "lx": 610,
     "ly": 198
    }
   },
   "arrows": {
    "ad": [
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
    "ar": [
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
    "xr": [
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
    "xd": [
     {
      "t": [
       20,
       178
      ],
      "d": [
       -70,
       -60
      ],
      "gap": 6
     }
    ],
    "y": [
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
    ],
    "mt": [
     {
      "t": [
       500,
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
   "root": "Hereditary transmission",
   "branches": [
    [
     "Autosomal dominant",
     [
      "Vertical, 50%",
      "De novo, germline mosaicism",
      "Penetrance, expressivity, pleiotropy",
      "Marfan, NF1, achondroplasia"
     ]
    ],
    [
     "Autosomal recessive",
     [
      "Horizontal, 25%",
      "Carriers, consanguinity",
      "CF, thalassaemia, Wilson, SMA"
     ]
    ],
    [
     "X-linked",
     [
      [
       "Recessive",
       [
        "Males, no father→son",
        "Haemophilia, DMD"
       ]
      ],
      [
       "Dominant",
       [
        "Father → all daughters",
        "Fragile X"
       ]
      ]
     ]
    ],
    [
     "Non-Mendelian",
     [
      "Y-linked",
      "Mitochondrial (maternal)",
      "Multifactorial",
      "Imprinting"
     ]
    ],
    [
     "Tools",
     [
      "Pedigree",
      "Genetic counselling",
      "OMIM"
     ]
    ]
   ]
  }
 },
 "mcqs": [
  {
   "q": "In Morocco, the most frequent mode of inheritance among genetic disorders is:",
   "options": [
    "Autosomal recessive",
    "Autosomal dominant",
    "X-linked",
    "Mitochondrial"
   ],
   "answer": 0,
   "why": "About 74% of genetic disorders in Morocco are autosomal recessive, 17% autosomal dominant, 5% X-linked, and about 0.4% each mitochondrial and Y-linked.",
   "notes": [
    "",
    "Autosomal dominant disorders make up about 17%, far fewer than recessive ones.",
    "X-linked disorders make up about 5%.",
    "Mitochondrial disorders make up only about 0.4%."
   ],
   "tags": [
    "epidemiology - Morocco inheritance modes"
   ],
   "level": "recall",
   "sec": "s0",
   "miss": [
    null,
    "morocco-ad",
    "morocco-xl",
    "morocco-mito"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/05.webp",
     "lec": "Hereditary disease transmission",
     "n": 5
    }
   ]
  },
  {
   "q": "Correct definitions in genetics:",
   "options": [
    "An allele is one possible version of a gene",
    "The genotype is the allelic composition linked to the studied phenotype",
    "A heterozygote has two identical alleles of a gene",
    "The genome is the set of alleles present at one locus",
    "A locus is the specific location of an allele of a gene"
   ],
   "answers": [
    0,
    1,
    4
   ],
   "multi": true,
   "why": "A gene is a unit of information with a function; the locus is its place; alleles are its versions, one maternal and one paternal per locus; the genotype is the set of alleles and the phenotype the traits studied; the genome is the complete set of genes.",
   "notes": [
    "",
    "",
    "Two identical alleles define a homozygote; a heterozygote has two different alleles.",
    "The genome is the complete set of genes of a cell or individual.",
    ""
   ],
   "tags": [
    "terminology - locus, allele, genotype"
   ],
   "level": "recall",
   "sec": "s1",
   "miss": [
    null,
    null,
    "hetero-homo-swap",
    "genome-definition",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/08.webp",
     "lec": "Hereditary disease transmission",
     "n": 8
    }
   ]
  },
  {
   "q": "Regarding allelic expression:",
   "options": [
    "Incomplete dominance gives an intermediate phenotype",
    "The A and B alleles of the ABO system are co-dominant",
    "In co-dominance both alleles are fully expressed",
    "In co-dominance the heterozygote is an intermediate blend",
    "A dominant allele is expressed only in homozygotes"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "A dominant allele is expressed in the homozygous or heterozygous state; semi-dominance or incomplete dominance gives an intermediate phenotype; in co-dominance both alleles are expressed and the phenotype shows both traits, as A and B in the ABO system.",
   "notes": [
    "",
    "",
    "",
    "An intermediate phenotype defines incomplete dominance; in co-dominance both traits appear.",
    "A dominant allele is expressed in both the homozygous and the heterozygous state."
   ],
   "tags": [
    "allelic expression - dominance types"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    null,
    null,
    "codominance-vs-incomplete",
    "dominant-homozygote-only"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/10.webp",
     "lec": "Hereditary disease transmission",
     "n": 10
    }
   ]
  },
  {
   "q": "A congenital disease:",
   "options": [
    "Can have an infectious cause such as rubella",
    "Develops later in life",
    "Can result from alcohol exposure in pregnancy",
    "Is present at birth",
    "Is by definition genetic"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "multi": true,
   "why": "Congenital means present at birth, whatever the cause: genetic or non-genetic, such as congenital rubella or fetal alcohol syndrome. Congenital is not always genetic, and acquired is not always non-genetic.",
   "notes": [
    "",
    "Developing after birth defines an acquired disease.",
    "",
    "",
    "Congenital means present at birth; congenital rubella and fetal alcohol syndrome are not genetic."
   ],
   "tags": [
    "congenital vs genetic"
   ],
   "level": "understanding",
   "sec": "s1",
   "miss": [
    null,
    "congenital-vs-acquired",
    null,
    null,
    "congenital-genetic"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/11.webp",
     "lec": "Hereditary disease transmission",
     "n": 11
    }
   ]
  },
  {
   "q": "Two heterozygous parents, Aa x Aa, are both affected by the same autosomal dominant disease. Assuming homozygotes are viable, what is the probability that a child is affected?",
   "options": [
    "1/2",
    "1",
    "1/4",
    "3/4"
   ],
   "answer": 3,
   "why": "Aa x Aa gives 1/4 AA, 1/2 Aa and 1/4 aa. With a dominant allele, AA and Aa are affected: 1/4 + 1/2 = 3/4. AA homozygotes usually have a more severe phenotype, when viable.",
   "notes": [
    "1/2 is the risk when only one parent is heterozygous, Aa x aa.",
    "A quarter of children are aa and unaffected.",
    "1/4 is the chance of AA here, or of aa in a recessive cross; any child carrying A is affected.",
    ""
   ],
   "tags": [
    "autosomal dominant - Aa x Aa risk"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "ad-cross-confusion",
    "ad-all-affected",
    "ad-as-ar",
    null
   ],
   "followUps": {}
  },
  {
   "q": "In a family, 20 people carry the pathogenic allele of an autosomal dominant disease and 16 of them show the disease. The penetrance is:",
   "options": [
    "100%",
    "80%",
    "64%",
    "20%"
   ],
   "answer": 1,
   "why": "Penetrance R = affected carriers / all carriers x 100% = 16 / 20 x 100% = 80%: incomplete penetrance, which can mimic a skipped generation.",
   "notes": [
    "Complete penetrance would need all 20 carriers to be affected.",
    "",
    "Penetrance is a simple ratio: 16 / 20, not a product.",
    "20% is the share of carriers who stay healthy, 4 out of 20."
   ],
   "tags": [
    "penetrance - calculation"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "penetrance-complete",
    null,
    "penetrance-squared",
    "penetrance-inverted"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/19.webp",
     "lec": "Hereditary disease transmission",
     "n": 19
    }
   ]
  },
  {
   "q": "A man heterozygous for a retinoblastoma allele with 90% penetrance has a child with an unaffected non-carrier woman. What is the risk that the child develops retinoblastoma?",
   "options": [
    "50%",
    "90%",
    "45%",
    "5%"
   ],
   "answer": 2,
   "why": "Risk = chance of inheriting the allele x penetrance = 50% x 90% = 45%. Retinoblastoma is autosomal dominant with about 90% penetrance: 10% of carriers never develop tumours.",
   "notes": [
    "50% is the chance of inheriting the allele; only 90% of carriers develop tumours.",
    "90% is the penetrance among carriers; the child first has a 50% chance of being a carrier.",
    "",
    "5% is the chance of being a carrier who stays healthy, 50% x 10%."
   ],
   "tags": [
    "penetrance - recurrence risk"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "penetrance-ignored",
    "transmission-ignored",
    null,
    "penetrance-misused"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/19.webp",
     "lec": "Hereditary disease transmission",
     "n": 19
    }
   ]
  },
  {
   "q": "Two healthy parents, whose blood tests show no mutation, have two children with the same autosomal dominant disease. The most likely explanation is:",
   "options": [
    "Germline mosaicism in one parent",
    "Two independent de novo mutations",
    "Consanguinity between the parents",
    "Uniparental disomy in each child"
   ],
   "answer": 0,
   "why": "In germline mosaicism the mutation is present only in a parent's gonadal cells, so the parent is clinically normal and blood testing is negative, yet recurrence risk is about 2 to 10%: a negative parental test does not mean zero risk.",
   "notes": [
    "",
    "Two separate new mutations in the same gene are far less likely than one parent's mosaic gonads.",
    "Consanguinity raises the risk of recessive, not dominant, disease.",
    "Uniparental disomy explains imprinting disorders, not repeated dominant disease in siblings."
   ],
   "tags": [
    "germline mosaicism - recurrence"
   ],
   "level": "vignette",
   "sec": "s2",
   "miss": [
    null,
    "two-de-novo",
    "consanguinity-ad",
    "upd-ad"
   ],
   "followUps": {}
  },
  {
   "q": "De novo mutations:",
   "options": [
    "Are always inherited from a mosaic parent",
    "Are absent in both parents",
    "Are more frequent in the paternal germline with age",
    "Arise in a gamete or in the early embryo",
    "Are more frequent in the maternal germline with age"
   ],
   "answers": [
    1,
    2,
    3
   ],
   "multi": true,
   "why": "A de novo, or sporadic, variant is absent in both parents and arises in a gamete or early embryo; it is more frequent in the paternal germline with age and common in sporadic autosomal dominant disorders such as achondroplasia.",
   "notes": [
    "A de novo variant is new; germline mosaicism is a separate explanation for recurrence.",
    "",
    "",
    "",
    "The age effect for de novo point mutations is paternal."
   ],
   "tags": [
    "de novo mutation"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "de-novo-vs-mosaic",
    null,
    null,
    null,
    "de-novo-maternal"
   ],
   "followUps": {}
  },
  {
   "q": "In one family, the same mutation causes severe disease in one member and only mild signs in another. This is:",
   "options": [
    "Incomplete penetrance",
    "Co-dominance",
    "Germline mosaicism",
    "Variable expressivity"
   ],
   "answer": 3,
   "why": "Variable expressivity: the same mutation gives different clinical features or severity between individuals and families, and not all typical signs appear in each person; all carriers are still affected.",
   "notes": [
    "Incomplete penetrance means some carriers show no disease at all.",
    "Co-dominance is the full expression of two different alleles in one person.",
    "Germline mosaicism is a mutation confined to a parent's gonads.",
    ""
   ],
   "tags": [
    "variable expressivity"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "expressivity-vs-penetrance",
    "expressivity-vs-codominance",
    "expressivity-vs-mosaicism",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/20.webp",
     "lec": "Hereditary disease transmission",
     "n": 20
    }
   ]
  },
  {
   "q": "In cleidocranial dysostosis, one mutation causes dental anomalies, delayed closure of the fontanel and hypoplastic clavicles. This illustrates:",
   "options": [
    "Co-dominance",
    "Incomplete penetrance",
    "Pleiotropy",
    "Germline mosaicism"
   ],
   "answer": 2,
   "why": "Pleiotropy is a single gene affecting several traits or tissues, giving seemingly unrelated signs from one mutation, here the 90insC variant in cleidocranial dysostosis; Marfan syndrome is another example.",
   "notes": [
    "Co-dominance is the joint expression of two alleles.",
    "Incomplete penetrance means some carriers are healthy.",
    "",
    "Germline mosaicism is a mutation present only in a parent's gonads."
   ],
   "tags": [
    "pleiotropy"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "pleiotropy-vs-codominance",
    "pleiotropy-vs-penetrance",
    null,
    "pleiotropy-vs-mosaicism"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/20.webp",
     "lec": "Hereditary disease transmission",
     "n": 20
    }
   ]
  },
  {
   "q": "Autosomal dominant diseases include:",
   "options": [
    "Cystic fibrosis",
    "Neurofibromatosis type 1",
    "Wilson disease",
    "Achondroplasia",
    "Marfan syndrome"
   ],
   "answers": [
    1,
    3,
    4
   ],
   "multi": true,
   "why": "Autosomal dominant examples: achondroplasia, polydactyly, hereditary angioedema, NF1, Marfan syndrome, osteogenesis imperfecta, ADPKD and Charcot-Marie-Tooth 1. Cystic fibrosis and Wilson disease are autosomal recessive.",
   "notes": [
    "Cystic fibrosis, CFTR, is autosomal recessive.",
    "",
    "Wilson disease, ATP7B, is autosomal recessive.",
    "",
    ""
   ],
   "tags": [
    "autosomal dominant - examples"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    "ad-list-cf",
    null,
    "ad-list-wilson",
    null,
    null
   ],
   "followUps": {}
  },
  {
   "q": "Correct pairs of disease and gene:",
   "options": [
    "Achondroplasia and FGFR3",
    "Hereditary angioedema and SERPING1",
    "Wilson disease and CFTR",
    "Marfan syndrome and FBN1",
    "Neurofibromatosis type 1 and PMP22"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "Marfan: FBN1, 15q21. Achondroplasia: FGFR3, 4p16.3. Hereditary angioedema: SERPING1, the C1 inhibitor. NF1: NF1, 17q11.2. CMT1: PMP22 duplication. Wilson: ATP7B. Cystic fibrosis: CFTR.",
   "notes": [
    "",
    "",
    "Wilson disease is due to ATP7B; CFTR is the cystic fibrosis gene.",
    "",
    "NF1 is caused by the NF1 gene at 17q11.2; PMP22 duplication causes Charcot-Marie-Tooth 1."
   ],
   "tags": [
    "disease genes - matching"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    null,
    "gene-wilson",
    null,
    "gene-nf1"
   ],
   "followUps": {}
  },
  {
   "q": "Two healthy carriers of an autosomal recessive disease have a healthy child. What is the probability that this child is a carrier?",
   "options": [
    "2/3",
    "1/2",
    "1/4",
    "3/4"
   ],
   "answer": 0,
   "why": "Aa x Aa gives 1 AA : 2 Aa : 1 aa. A healthy child cannot be aa, so the remaining outcomes are 1 AA and 2 Aa: the carrier probability is 2/3.",
   "notes": [
    "",
    "1/2 is the carrier chance before knowing the child is healthy; the aa outcome must be removed.",
    "1/4 is the chance of an affected child, aa.",
    "3/4 is the chance of being healthy, AA or Aa, not of being a carrier."
   ],
   "tags": [
    "autosomal recessive - carrier probability"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    null,
    "carrier-prior",
    "carrier-vs-affected",
    "carrier-healthy-confusion"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/23.webp",
     "lec": "Hereditary disease transmission",
     "n": 23
    }
   ]
  },
  {
   "q": "Two carriers of an autosomal recessive disease have three children. What is the probability that none of the three is affected?",
   "options": [
    "3/4",
    "27/64",
    "1/64",
    "9/16"
   ],
   "answer": 1,
   "why": "Each child has an independent 3/4 chance of being unaffected, so all three are unaffected with probability 3/4 x 3/4 x 3/4 = 27/64. The 25% risk applies to each pregnancy.",
   "notes": [
    "3/4 is the chance for one child; independent births must be multiplied.",
    "",
    "1/64 is the chance that all three are affected, 1/4 x 1/4 x 1/4.",
    "9/16 is the chance for two unaffected children, not three."
   ],
   "tags": [
    "autosomal recessive - independent pregnancies"
   ],
   "level": "application",
   "sec": "s2",
   "miss": [
    "independent-not-multiplied",
    null,
    "affected-cubed",
    "two-children"
   ],
   "followUps": {}
  },
  {
   "q": "Autosomal recessive inheritance:",
   "options": [
    "Usually affects children of healthy carrier parents",
    "Affects both sexes equally",
    "Gives a horizontal pattern in the pedigree",
    "Shows vertical transmission across generations",
    "Needs only one mutated allele to cause disease"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "Affected individuals are a/a, usually born to healthy heterozygous parents; both sexes are affected, and cases cluster among siblings of one generation, a horizontal pattern, often skipping generations.",
   "notes": [
    "",
    "",
    "",
    "Vertical transmission over several generations is typical of autosomal dominant disease.",
    "One mutated allele suffices in dominant disease; recessive disease needs two, a/a."
   ],
   "tags": [
    "autosomal recessive - features"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    null,
    null,
    "ar-vertical",
    "ar-one-allele"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/24.webp",
     "lec": "Hereditary disease transmission",
     "n": 24
    }
   ]
  },
  {
   "q": "Consanguinity raises the risk of autosomal recessive disease because it increases:",
   "options": [
    "The mutation rate in the gametes",
    "Heterozygosity for recessive alleles",
    "The penetrance of dominant alleles",
    "Homozygosity for recessive alleles"
   ],
   "answer": 3,
   "why": "Parents who share a common ancestor are more likely to carry the same recessive allele, so their child is more often homozygous a/a; homozygote frequencies rise and heterozygote frequencies fall.",
   "notes": [
    "Parents sharing an ancestor share alleles; their mutation rate is unchanged.",
    "Consanguinity lowers heterozygote frequency and raises homozygote frequency.",
    "Consanguinity acts on recessive homozygosity, not on dominant penetrance.",
    ""
   ],
   "tags": [
    "consanguinity"
   ],
   "level": "understanding",
   "sec": "s2",
   "miss": [
    "consanguinity-mutation-rate",
    "consanguinity-heterozygosity",
    "consanguinity-penetrance",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/pg24.webp",
     "lec": "Hereditary disease transmission",
     "n": 24
    }
   ]
  },
  {
   "q": "Autosomal recessive diseases include:",
   "options": [
    "Xeroderma pigmentosum",
    "Osteogenesis imperfecta",
    "Charcot-Marie-Tooth disease type 1",
    "Haemochromatosis",
    "Spinal muscular atrophy"
   ],
   "answers": [
    0,
    3,
    4
   ],
   "multi": true,
   "why": "Autosomal recessive examples: thalassaemias, albinism, cystic fibrosis, haemochromatosis with HFE, Wilson disease, xeroderma pigmentosum and spinal muscular atrophy with SMN1. Osteogenesis imperfecta and Charcot-Marie-Tooth type 1 are autosomal dominant.",
   "notes": [
    "",
    "Osteogenesis imperfecta, COL1A1 and COL1A2, is mostly autosomal dominant.",
    "CMT1, with a PMP22 duplication, is autosomal dominant.",
    "",
    ""
   ],
   "tags": [
    "autosomal recessive - examples"
   ],
   "level": "recall",
   "sec": "s2",
   "miss": [
    null,
    "ar-list-oi",
    "ar-list-cmt1",
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/pg26.webp",
     "lec": "Hereditary disease transmission",
     "n": 26
    }
   ]
  },
  {
   "q": "X-linked recessive inheritance:",
   "options": [
    "Affects mostly hemizygous males",
    "Affects females as often as males",
    "Shows no father-to-son transmission",
    "Passes from an affected father to all his sons",
    "Can pass from an affected grandfather to a grandson through a carrier daughter"
   ],
   "answers": [
    0,
    2,
    4
   ],
   "multi": true,
   "why": "Males have one X, so one mutated allele makes them affected; carrier females, XAXa, are usually healthy. Sons receive their X from the mother, so there is no father-to-son transmission, and the disease skips generations through carrier daughters.",
   "notes": [
    "",
    "Affected females are rare: they need a mutated X from both parents.",
    "",
    "A father gives his Y, not his X, to his sons.",
    ""
   ],
   "tags": [
    "X-linked recessive - features"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "xlr-sex-ratio",
    null,
    "xlr-father-son",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/28.webp",
     "lec": "Hereditary disease transmission",
     "n": 28
    }
   ]
  },
  {
   "q": "A healthy man and a woman who carries haemophilia A plan a child. What is the probability that their child is an affected boy?",
   "options": [
    "0",
    "1/2",
    "1/4",
    "1/8"
   ],
   "answer": 2,
   "why": "Healthy father and carrier mother: each son has a 50% chance of being affected and each daughter a 50% chance of being a carrier. The chance that a child is an affected boy is 1/2 x 1/2 = 1/4.",
   "notes": [
    "The mother transmits the mutated X even though the father is healthy.",
    "1/2 is the risk for a son; the child must first be a boy, a further 1/2.",
    "",
    "Only two independent halves apply: being a boy and receiving the mutated X."
   ],
   "tags": [
    "X-linked recessive - carrier mother risk"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "father-healthy-no-risk",
    "son-vs-child",
    null,
    "extra-factor"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/29.webp",
     "lec": "Hereditary disease transmission",
     "n": 29
    }
   ]
  },
  {
   "q": "A man with haemophilia A has children with a woman who is not a carrier. Expected outcome:",
   "options": [
    "All daughters carriers and no affected sons",
    "Half of the sons affected",
    "All sons affected",
    "Half of the daughters affected"
   ],
   "answer": 0,
   "why": "The father gives his only X, carrying the mutation, to every daughter and his Y to every son: all daughters are carriers, no son is affected, and transmission stops in the sons. This holds for a mother who is not a carrier; the slide text writes carrier mother, but its figure heading shows an unaffected mother.",
   "notes": [
    "",
    "Sons receive the father's Y and the mother's normal X, so none is affected.",
    "There is no father-to-son transmission of X-linked genes.",
    "Each daughter receives the father's mutated X and a normal maternal X: a healthy carrier."
   ],
   "tags": [
    "X-linked recessive - affected father"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    null,
    "xlr-father-sons",
    "xlr-father-to-son",
    "xlr-daughters"
   ],
   "followUps": {}
  },
  {
   "q": "Compared with haemophilia A, haemophilia B:",
   "options": [
    "Is due to factor VIII deficiency and is more common",
    "Is due to factor IX deficiency and is rarer",
    "Is due to factor IX deficiency and is more common",
    "Is due to factor VIII deficiency and is rarer"
   ],
   "answer": 1,
   "why": "Haemophilia A, classic, is factor VIII deficiency and 80 to 85% of cases; haemophilia B, Christmas disease, is factor IX deficiency and 15 to 20% of cases. Both are X-linked recessive.",
   "notes": [
    "Factor VIII deficiency is haemophilia A, which is the more common form.",
    "",
    "Haemophilia B makes up only 15 to 20% of cases.",
    "Factor VIII deficiency is haemophilia A."
   ],
   "tags": [
    "haemophilia A vs B"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "haemophilia-both",
    null,
    "haemophilia-frequency",
    "haemophilia-factor"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/30.webp",
     "lec": "Hereditary disease transmission",
     "n": 30
    }
   ]
  },
  {
   "q": "A woman heterozygous for an X-linked dominant disease has children with an unaffected man. Expected outcome:",
   "options": [
    "All sons and none of the daughters affected",
    "All daughters and none of the sons affected",
    "Half of the sons and none of the daughters affected",
    "Half of the sons and half of the daughters affected"
   ],
   "answer": 3,
   "why": "An affected heterozygous mother passes her mutated X to half her children, whatever their sex: 50% of children affected. An affected father, by contrast, affects all daughters and no sons.",
   "notes": [
    "Each child receives one of her two X chromosomes, so the risk is 50%.",
    "This is the pattern when the father is the affected parent.",
    "Daughters can be affected: one mutated X suffices in dominant disease.",
    ""
   ],
   "tags": [
    "X-linked dominant - affected mother"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "xld-mother-all-sons",
    "xld-mother-father-swap",
    "xld-as-xlr",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/33.webp",
     "lec": "Hereditary disease transmission",
     "n": 33
    }
   ]
  },
  {
   "q": "Which X-linked dominant disorder is often lethal in males?",
   "options": [
    "Incontinentia pigmenti",
    "Haemophilia A",
    "Lesch-Nyhan syndrome",
    "Duchenne muscular dystrophy"
   ],
   "answer": 0,
   "why": "Incontinentia pigmenti, from IKBKG or NEMO mutations, affects skin, teeth, hair and eyes and is often lethal in males; some X-linked dominant disorders are embryonic lethal in males.",
   "notes": [
    "",
    "Haemophilia A is X-linked recessive and not lethal in males.",
    "Lesch-Nyhan syndrome is an X-linked recessive metabolic disorder.",
    "Duchenne muscular dystrophy is X-linked recessive."
   ],
   "tags": [
    "X-linked dominant - examples"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "xld-vs-xlr-haemophilia",
    "xld-vs-xlr-lesch",
    "xld-vs-xlr-dmd"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/34.webp",
     "lec": "Hereditary disease transmission",
     "n": 34
    }
   ]
  },
  {
   "q": "Holandric inheritance:",
   "options": [
    "Affects only males",
    "Involves genes such as SRY and the AZF regions",
    "Affects the daughters of affected fathers",
    "Can pass from a mother to her sons",
    "Passes from a father to all his sons"
   ],
   "answers": [
    0,
    1,
    4
   ],
   "multi": true,
   "why": "Y-linked traits pass exclusively from father to son and affect only males. The Y carries about 45 to 73 protein-coding genes, including SRY for sex determination and the AZF regions for spermatogenesis.",
   "notes": [
    "",
    "",
    "Daughters receive their father's X, not his Y.",
    "Women have no Y chromosome, so they cannot transmit Y-linked traits.",
    ""
   ],
   "tags": [
    "Y-linked inheritance"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    null,
    "y-daughters",
    "y-maternal",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/pg37.webp",
     "lec": "Hereditary disease transmission",
     "n": 37
    }
   ]
  },
  {
   "q": "Mitochondrial inheritance:",
   "options": [
    "Passes from affected fathers to all their children",
    "Affects both sexes",
    "Is transmitted by the mother only",
    "Affects males only",
    "Has a severity influenced by heteroplasmy"
   ],
   "answers": [
    1,
    2,
    4
   ],
   "multi": true,
   "why": "mtDNA, 16 569 bp with 37 genes, is inherited only from the mother; both sexes are affected, males often more severely, and heteroplasmy, the mix of normal and mutant mtDNA, sets severity, which varies among siblings.",
   "notes": [
    "Fathers never transmit mtDNA.",
    "",
    "",
    "Both sexes are affected, though males are often more severely.",
    ""
   ],
   "tags": [
    "mitochondrial inheritance"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "mito-paternal",
    null,
    null,
    "mito-males-only",
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/38.webp",
     "lec": "Hereditary disease transmission",
     "n": 38
    }
   ]
  },
  {
   "q": "A man with a mitochondrial disease and an unaffected woman have four children. How many are expected to inherit his mitochondrial mutation?",
   "options": [
    "1",
    "2",
    "0",
    "4"
   ],
   "answer": 2,
   "why": "Mitochondrial DNA is transmitted by the mother only: an affected father has unaffected children, while an affected mother transmits the mutation to all her children.",
   "notes": [
    "A one-in-four figure belongs to recessive crosses; mtDNA comes only from the mother.",
    "Half would be the Mendelian expectation for a nuclear dominant allele, not for mtDNA.",
    "",
    "All children inherit mtDNA from an affected mother, not from an affected father."
   ],
   "tags": [
    "mitochondrial inheritance - affected father"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "mito-as-recessive",
    "mito-as-mendelian",
    null,
    "mito-father-all"
   ],
   "followUps": {}
  },
  {
   "q": "Multifactorial diseases:",
   "options": [
    "Are caused by a single rare risk allele",
    "Carry a 25% recurrence risk, as recessive diseases do",
    "Appear when a liability threshold is exceeded",
    "Show familial aggregation without Mendelian ratios",
    "Result from several genes plus environmental factors"
   ],
   "answers": [
    2,
    3,
    4
   ],
   "multi": true,
   "why": "Multifactorial diseases come from many common risk alleles with additive or synergistic effects plus environment; disease appears when a liability threshold is crossed; families cluster but without Mendelian ratios. Examples: cleft lip, pyloric stenosis, clubfoot, diabetes, asthma, hypertension.",
   "notes": [
    "Their risk alleles are common and each only raises susceptibility.",
    "Multifactorial diseases show no Mendelian ratios.",
    "",
    "",
    ""
   ],
   "tags": [
    "multifactorial inheritance"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "multifactorial-single-allele",
    "multifactorial-mendelian",
    null,
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/pg40.webp",
     "lec": "Hereditary disease transmission",
     "n": 40
    }
   ]
  },
  {
   "q": "Genomic imprinting:",
   "options": [
    "Changes the DNA sequence of the silenced allele",
    "Is set by the sex of the transmitting parent",
    "Is set by the sex of the child",
    "Is an epigenetic mark reset at each generation",
    "Leaves only the maternal or the paternal allele active"
   ],
   "answers": [
    1,
    3,
    4
   ],
   "multi": true,
   "why": "About 100 to 200 human genes are imprinted: only one parental allele is expressed. The mark is epigenetic, set by the transmitting parent's sex and reset in each generation's germline.",
   "notes": [
    "Imprinting is epigenetic and sequence-independent.",
    "",
    "The imprint depends on the parent who transmits the allele, not on the child.",
    "",
    ""
   ],
   "tags": [
    "genomic imprinting"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    "imprinting-sequence",
    null,
    "imprinting-child-sex",
    null,
    null
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/42.webp",
     "lec": "Hereditary disease transmission",
     "n": 42
    }
   ]
  },
  {
   "q": "Prader-Willi syndrome can result from:",
   "options": [
    "An imprinting defect at 15q11-q13",
    "Maternal uniparental disomy of chromosome 15",
    "A 15q11-q13 deletion on the paternal chromosome",
    "A 15q11-q13 deletion on the maternal chromosome",
    "Paternal uniparental disomy of chromosome 15"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "multi": true,
   "why": "The PW region is maternally imprinted, so only the paternal allele works; Prader-Willi syndrome follows loss of the paternal contribution by paternal deletion, maternal uniparental disomy or an imprinting defect.",
   "notes": [
    "",
    "",
    "",
    "Losing the maternal 15q11-q13 causes Angelman syndrome.",
    "Paternal disomy leaves no maternal copy, a rare cause of Angelman syndrome."
   ],
   "tags": [
    "Prader-Willi syndrome - mechanisms"
   ],
   "level": "understanding",
   "sec": "s3",
   "miss": [
    null,
    null,
    null,
    "pws-maternal-deletion",
    "pws-paternal-upd"
   ],
   "followUps": {}
  },
  {
   "q": "A child has severe developmental delay, absent speech, seizures, microcephaly and a happy demeanour. A 15q11-q13 deletion is found. It lies on:",
   "options": [
    "Both copies of chromosome 15",
    "The maternal chromosome 15",
    "The paternal chromosome 15",
    "Either copy of chromosome 15"
   ],
   "answer": 1,
   "why": "This is Angelman syndrome: UBE3A is paternally imprinted, so only the maternal allele is expressed, and loss of the maternal copy by deletion, paternal disomy, imprinting defect or UBE3A mutation causes the disease.",
   "notes": [
    "Losing one copy is enough, because only the maternal UBE3A allele is active.",
    "",
    "A paternal 15q11-q13 deletion gives Prader-Willi syndrome.",
    "Which parent's copy is lost matters: imprinted genes are expressed from one parent only."
   ],
   "tags": [
    "Angelman syndrome - parental origin"
   ],
   "level": "vignette",
   "sec": "s3",
   "miss": [
    "as-both",
    null,
    "as-paternal",
    "as-either"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/pg45.webp",
     "lec": "Hereditary disease transmission",
     "n": 45
    }
   ]
  },
  {
   "q": "A healthy man carries a 15q11-q13 deletion on the chromosome 15 he inherited from his mother. If he transmits this chromosome, his child will have:",
   "options": [
    "No disorder, like the father",
    "Angelman syndrome",
    "Both syndromes at once",
    "Prader-Willi syndrome"
   ],
   "answer": 3,
   "why": "Imprints are reset in the germline: the deleted chromosome becomes the child's paternal copy. The PW gene is expressed only from the paternal allele, so the child has Prader-Willi syndrome, while the father, whose deleted copy was maternal, is healthy.",
   "notes": [
    "The father was healthy because his deletion was maternal; the imprint is reset in his germline.",
    "The child receives the deletion from the father; the deleted copy is now paternal, not maternal.",
    "Only the paternal-copy genes are lost, which gives Prader-Willi syndrome alone.",
    ""
   ],
   "tags": [
    "imprinting - parental origin case"
   ],
   "level": "application",
   "sec": "s3",
   "miss": [
    "imprint-copied",
    "imprint-not-reset",
    "imprint-both",
    null
   ],
   "followUps": {}
  },
  {
   "q": "A disease affects males and females in every generation of a pedigree, and an affected father has an affected son. The most likely mode of inheritance is:",
   "options": [
    "Autosomal dominant",
    "X-linked dominant",
    "X-linked recessive",
    "Mitochondrial"
   ],
   "answer": 0,
   "why": "Both sexes in every generation is vertical transmission, typical of autosomal dominant disease, and transmission from father to son excludes X-linked and mitochondrial modes.",
   "notes": [
    "",
    "Father-to-son transmission rules out X-linked inheritance.",
    "Father-to-son transmission rules out X-linked inheritance.",
    "Fathers never transmit mitochondrial disease."
   ],
   "tags": [
    "pedigree analysis - autosomal dominant"
   ],
   "level": "vignette",
   "sec": "s2",
   "miss": [
    null,
    "pedigree-father-son-xld",
    "pedigree-father-son-xlr",
    "pedigree-father-mito"
   ],
   "followUps": {}
  },
  {
   "q": "In a pedigree, only males are affected across three generations, linked through unaffected women, and no affected man has an affected son. The most likely mode of inheritance is:",
   "options": [
    "Mitochondrial",
    "X-linked recessive",
    "Y-linked",
    "Autosomal dominant"
   ],
   "answer": 1,
   "why": "Affected males linked through healthy carrier women, with no father-to-son transmission, is the X-linked recessive pattern: affected grandfather, carrier daughter, affected grandson.",
   "notes": [
    "Mitochondrial disease affects both sexes, through affected mothers.",
    "",
    "Y-linked traits pass directly from father to every son, not through women.",
    "Autosomal dominant disease affects both sexes and is not carried silently through women."
   ],
   "tags": [
    "pedigree analysis - X-linked recessive"
   ],
   "level": "vignette",
   "sec": "s3",
   "miss": [
    "pedigree-mito",
    null,
    "pedigree-y",
    "pedigree-ad"
   ],
   "followUps": {},
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/28.webp",
     "lec": "Hereditary disease transmission",
     "n": 28
    }
   ]
  },
  {
   "q": "Which mode of inheritance does the arrow mark?",
   "target": "ad",
   "options": [
    "X-linked dominant",
    "X-linked recessive",
    "Autosomal dominant",
    "Autosomal recessive"
   ],
   "answer": 2,
   "why": "Autosomal dominant. Every generation affected (vertical); Aa × aa gives 50% risk per pregnancy; watch for incomplete penetrance and de novo cases.",
   "notes": [
    "X-linked dominant is the box where an affected father has all daughters affected.",
    "X-linked recessive is the box with affected males and no father-to-son transmission.",
    "",
    "Autosomal recessive is the box with a horizontal pattern, 25% risk and consanguinity."
   ],
   "tags": [
    "autosomal dominant - features"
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
   "q": "Name the pattern the arrow points to.",
   "target": "ar",
   "options": [
    "X-linked dominant",
    "Autosomal recessive",
    "Y-linked",
    "Autosomal dominant"
   ],
   "answer": 1,
   "why": "Autosomal recessive. Affected siblings in one generation (horizontal); carrier parents Aa × Aa give 25% affected, 50% carriers; consanguinity raises risk.",
   "notes": [
    "X-linked dominant is the box where an affected father has all daughters affected.",
    "",
    "Y-linked is the box with transmission from father to all sons.",
    "Autosomal dominant is the box with vertical transmission and 50% risk."
   ],
   "tags": [
    "autosomal recessive - features"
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
   "q": "Identify the mode of transmission indicated by the arrow.",
   "target": "xr",
   "options": [
    "Y-linked",
    "X-linked recessive",
    "Autosomal recessive",
    "X-linked dominant"
   ],
   "answer": 1,
   "why": "X-linked recessive. Mostly males; transmitted through carrier mothers; no father-to-son transmission; skips generations (grandfather → carrier daughter → grandson).",
   "notes": [
    "Y-linked is the box with transmission from father to all sons.",
    "",
    "Autosomal recessive is the box with a horizontal pattern, 25% risk and consanguinity.",
    "X-linked dominant is the box where an affected father has all daughters affected."
   ],
   "tags": [
    "X-linked recessive - features"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "diagram-box",
    null,
    "diagram-box",
    "diagram-box"
   ],
   "followUps": {}
  },
  {
   "q": "The arrow marks which inheritance pattern?",
   "target": "xd",
   "options": [
    "X-linked dominant",
    "X-linked recessive",
    "Y-linked",
    "Autosomal recessive"
   ],
   "answer": 0,
   "why": "X-linked dominant. Both sexes; affected father transmits to all daughters and no sons; often more severe in males.",
   "notes": [
    "",
    "X-linked recessive is the box with affected males and no father-to-son transmission.",
    "Y-linked is the box with transmission from father to all sons.",
    "Autosomal recessive is the box with a horizontal pattern, 25% risk and consanguinity."
   ],
   "tags": [
    "X-linked dominant - affected father"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "diagram-box",
    "diagram-box",
    "diagram-box"
   ],
   "followUps": {}
  },
  {
   "q": "What does the arrow point to in this diagram?",
   "target": "y",
   "options": [
    "Y-linked",
    "X-linked dominant",
    "Mitochondrial",
    "X-linked recessive"
   ],
   "answer": 0,
   "why": "Y-linked (holandric). Only males; father to every son (e.g. SRY, AZF spermatogenesis genes).",
   "notes": [
    "",
    "X-linked dominant is the box where an affected father has all daughters affected.",
    "Mitochondrial is the box with transmission from the mother to all children.",
    "X-linked recessive is the box with affected males and no father-to-son transmission."
   ],
   "tags": [
    "Y-linked inheritance"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    null,
    "diagram-box",
    "diagram-box",
    "diagram-box"
   ],
   "followUps": {}
  },
  {
   "q": "Which transmission pattern is shown at the arrow?",
   "target": "mt",
   "options": [
    "X-linked recessive",
    "Autosomal dominant",
    "Mitochondrial",
    "X-linked dominant"
   ],
   "answer": 2,
   "why": "Mitochondrial. Maternal only; both sexes affected; heteroplasmy explains variable severity.",
   "notes": [
    "X-linked recessive is the box with affected males and no father-to-son transmission.",
    "Autosomal dominant is the box with vertical transmission and 50% risk.",
    "",
    "X-linked dominant is the box where an affected father has all daughters affected."
   ],
   "tags": [
    "mitochondrial inheritance"
   ],
   "level": "recall",
   "sec": "s3",
   "miss": [
    "diagram-box",
    "diagram-box",
    null,
    "diagram-box"
   ],
   "followUps": {}
  },
  {
   "q": "A healthy 25-year-old man has a sister with cystic fibrosis, an autosomal recessive disease; their parents are healthy. His wife is a known carrier of the same disease. What is the risk that their first child has cystic fibrosis?",
   "options": [
    "1/4",
    "1/8",
    "1/6",
    "1/12",
    "2/3"
   ],
   "answer": 2,
   "why": "His affected sister shows that both parents are carriers, Aa × Aa. Among their children, 1/4 are AA, 1/2 Aa and 1/4 aa; he is healthy, so he is one of the three unaffected quarters, and 2 of those 3 are carriers: his carrier risk is 2/3. A carrier with a carrier has a 1/4 risk of an affected child. 2/3 × 1/4 = 1/6.",
   "notes": [
    "1/4 assumes he is certainly a carrier; being healthy, he is a carrier with probability 2/3, not 1.",
    "1/8 takes his carrier risk as 1/2; once he is known to be healthy, it is 2/3.",
    "",
    "1/12 halves the right answer, as if the child's risk from two carriers were 1/8 instead of 1/4.",
    "2/3 is his own chance of being a carrier, not the child's risk of being affected."
   ],
   "miss": [
    "healthy-sibling-certain-carrier",
    "healthy-sibling-half-carrier",
    null,
    "carrier-cross-one-eighth",
    "carrier-risk-as-child-risk"
   ],
   "tags": [
    "clinical-case",
    "Autosomal recessive - risk for a healthy sibling's child"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "0": [
     {
      "q": "Two healthy carriers of an autosomal recessive disease have a son who is healthy. What is the chance that he is a carrier?",
      "options": [
       "1/2",
       "1/4",
       "1",
       "2/3"
      ],
      "answer": 3,
      "why": "Aa × Aa gives 1/4 AA, 1/2 Aa and 1/4 aa. Being healthy removes the aa quarter, so of the remaining three quarters, two are Aa: 2/3.",
      "notes": [
       "1/2 is the share of carriers among all children, before the affected ones are set aside.",
       "1/4 is the chance of being affected, or of being a non-carrier, among all children.",
       "He could be AA, so it is not certain.",
       ""
      ],
      "tags": [
       "Healthy sibling - carrier probability"
      ],
      "level": "application"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/23.webp",
     "lec": "Hereditary disease transmission",
     "n": 23
    }
   ]
  },
  {
   "q": "A 4-year-old boy has retinoblastoma, as did his paternal grandfather. His father has never had a tumour, yet testing shows he carries the same pathogenic allele. What best explains the father's healthy state?",
   "options": [
    "Variable expressivity, since each carrier shows a different set of signs",
    "Autosomal recessive inheritance, since a generation has been skipped",
    "X-linked recessive inheritance, passed through an unaffected man",
    "Incomplete penetrance, since about 10% of carriers never develop tumours",
    "Germline mosaicism in the grandfather, limited to his gonads"
   ],
   "answer": 3,
   "why": "Penetrance is the share of carriers who are affected. Below 100%, some carriers stay healthy and a generation seems skipped; retinoblastoma has a penetrance of about 90%, so 10% of carriers never develop tumours. The father carries the allele with no sign at all, which is penetrance, not expressivity. The grandfather-to-father-to-son line rules out X-linked inheritance, which never passes from father to son.",
   "notes": [
    "Expressivity describes how severe or varied the disease is in people who show it; the father shows nothing.",
    "The skip comes from a dominant allele that the father carries, not from two recessive alleles.",
    "A man passes his Y, not his X, to his sons, so an X-linked allele cannot go from grandfather to father to grandson in the male line.",
    "",
    "Gonadal mosaicism explains affected children of a healthy, non-carrier parent; this father carries the allele in his own cells."
   ],
   "miss": [
    "expressivity-vs-penetrance",
    "skip-means-recessive",
    "x-linked-father-to-son",
    null,
    "mosaicism-vs-penetrance"
   ],
   "tags": [
    "clinical-case",
    "Incomplete penetrance - retinoblastoma"
   ],
   "level": "application",
   "sec": "s2",
   "followUps": {
    "0": [
     {
      "q": "Twenty carriers of a dominant allele are examined: 16 have the disease, with signs ranging from mild to severe, and 4 have no sign at all. Which statement is right?",
      "options": [
       "Penetrance is 80%, and the range of signs is variable expressivity",
       "Expressivity is 80%, and the 4 healthy carriers show variable penetrance",
       "Penetrance is 20%, as 4 of the 20 carriers stay healthy",
       "Penetrance is 100%, as all 20 carry the allele"
      ],
      "answer": 0,
      "why": "Penetrance = affected carriers / all carriers × 100% = 16/20 = 80%. The difference in severity among the 16 who are affected is variable expressivity.",
      "notes": [
       "",
       "The two terms are swapped: penetrance counts who is affected, expressivity describes how.",
       "Penetrance counts the affected carriers, 16 of 20, not the healthy ones.",
       "Penetrance counts carriers who are affected, not carriers in all."
      ],
      "tags": [
       "Penetrance versus expressivity"
      ],
      "level": "application"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/19.webp",
     "lec": "Hereditary disease transmission",
     "n": 19
    }
   ]
  },
  {
   "q": "A healthy woman's father has haemophilia A, and her mother is not a carrier. She plans children with a healthy man. Which statements about her and her children are right?",
   "options": [
    "She is certainly a carrier, as she received her father's only X",
    "Each of her sons has a 1/2 risk of haemophilia A",
    "Each of her daughters has a 1/2 risk of haemophilia A",
    "Each of her daughters has a 1/2 chance of being a carrier",
    "Her sons cannot be affected, since there is no father-to-son transmission"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "multi": true,
   "why": "Haemophilia A is X-linked recessive. A man passes his only X to every daughter, so all daughters of an affected father and a non-carrier mother are carriers: she is an obligate carrier, X^A X^a. With a healthy man, X^A Y, each son receives either of her X chromosomes, a 1/2 risk of being affected; each daughter receives her father's normal X, so she is not affected, but has a 1/2 chance of being a carrier.",
   "notes": [
    "",
    "",
    "Each daughter gets a normal X from her healthy father, so she can be a carrier but not affected.",
    "",
    "That rule concerns a father passing his Y to his sons; her sons get their X from her, and she is a carrier."
   ],
   "miss": [
    null,
    null,
    "daughters-affected-xlr",
    null,
    "no-father-son-misapplied"
   ],
   "tags": [
    "clinical-case",
    "X-linked recessive - obligate carrier"
   ],
   "level": "application",
   "sec": "s3",
   "followUps": {
    "4": [
     {
      "q": "Why is there no father-to-son transmission in X-linked inheritance?",
      "options": [
       "A father gives his sons his Y and his X only to his daughters",
       "Sons are protected by their mother's second X",
       "The father's X is silenced by imprinting in every son who receives it",
       "A father carries no X-linked genes"
      ],
      "answer": 0,
      "why": "A father passes his Y to every son and his single X to every daughter, so an X-linked allele from the father reaches only his daughters. Sons receive their X from the mother.",
      "notes": [
       "",
       "Sons have a single X, from their mother; they have no second X.",
       "Imprinting depends on the sex of the transmitting parent and concerns some autosomal genes such as those at 15q11-q13; it is not why sons escape their father's X.",
       "A father has one X, which he gives to all his daughters."
      ],
      "tags": [
       "X-linked - no father-to-son transmission"
      ],
      "level": "application"
     }
    ]
   },
   "slides": [
    {
     "src": "files/slides/genetics1-heredity/29.webp",
     "lec": "Hereditary disease transmission",
     "n": 29
    }
   ]
  }
 ],
 "highYield": [
  {
   "t": "note",
   "html": "<strong>The Moroccan breakdown of genetic disorders</strong>: <strong>autosomal recessive about 74%</strong>, <strong>autosomal dominant about 17%</strong>, <strong>X-linked about 5%</strong>, mitochondrial and Y-linked about <strong>0.4%</strong> each. About <strong>6 to 8% of births worldwide</strong> involve a genetic or partly genetic anomaly."
  },
  {
   "t": "note",
   "html": "<strong>Congenital is not the same as genetic</strong>: congenital means <strong>present at birth, genetic or not</strong> — congenital rubella and fetal alcohol syndrome are congenital and <strong>not</strong> genetic. And <strong>acquired is not always non-genetic</strong>: susceptibility may still be inherited."
  },
  {
   "t": "note",
   "html": "<strong>Autosomal dominant</strong>: <strong>one mutated allele is enough</strong>, <strong>both sexes equally</strong>, <strong>vertical</strong> transmission across generations. <strong>a/a × A/a gives a 50% recurrence risk in every pregnancy</strong>."
  },
  {
   "t": "note",
   "html": "<strong>The four AD pitfalls</strong>: <strong>de novo mutation</strong> — absent in both parents, <strong>commoner in the paternal germline with age</strong> (achondroplasia) · <strong>germline mosaicism</strong> — <strong>recurrence risk 2 to 10%, so negative parental testing is not zero risk</strong> · <strong>incomplete penetrance</strong> — R = affected carriers / all carriers, <strong>retinoblastoma about 90%</strong>, so a generation can seem skipped · <strong>variable expressivity</strong> — the same mutation, different severity. <strong>Pleiotropy</strong> is one gene affecting several tissues."
  },
  {
   "t": "note",
   "html": "<strong>Autosomal recessive</strong>: affected are <strong>a/a</strong>, the <strong>parents are healthy carriers</strong>, and the pattern is <strong>horizontal</strong> — siblings in one generation, often skipping generations. <strong>Aa × Aa gives 25% affected</strong> — and <strong>a healthy child of two carriers has a 2/3 chance of being a carrier</strong>, not 1/2."
  },
  {
   "t": "clinic",
   "html": "<strong>Consanguinity</strong> raises the frequency of <strong>homozygotes</strong> and lowers that of heterozygotes — which is why it matters so much for AR disease. <strong>First cousins share a pair of grandparents</strong>, and it is <strong>the child who is consanguineous, not the marriage</strong>."
  },
  {
   "t": "note",
   "html": "<strong>X-linked recessive</strong>: <strong>males are hemizygous</strong>, so one mutation means disease; <strong>there is never father-to-son transmission</strong>. The classic pattern is <strong>affected grandfather → carrier daughter → affected grandson</strong>. Carrier mother and healthy father: <strong>half the sons affected, half the daughters carriers</strong>."
  },
  {
   "t": "note",
   "html": "<strong>X-linked dominant</strong>: <strong>both sexes affected, still no father-to-son transmission</strong>, <strong>often more severe in males and sometimes lethal to them</strong>. An <strong>affected father has all daughters affected and no son affected</strong>; an <strong>affected mother passes it to half her children whatever the sex</strong>."
  },
  {
   "t": "note",
   "html": "<strong>Mitochondrial inheritance</strong>: <strong>16,569 bp, 37 genes</strong>, <strong>transmitted by the mother only — fathers never transmit</strong>, <strong>both sexes affected</strong>, and <strong>heteroplasmy</strong> explains why severity varies between siblings. Males are often more severely affected."
  },
  {
   "t": "note",
   "html": "<strong>The liability-threshold model</strong> is what makes multifactorial disease look non-Mendelian: many risk alleles plus environment, and the <strong>disease appears once a threshold is crossed</strong> — so there is <strong>familial aggregation without Mendelian ratios</strong>."
  },
  {
   "t": "clinic",
   "html": "<strong>Prader-Willi against Angelman</strong>, both at <strong>15q11-q13</strong>: <strong>Prader-Willi</strong> is loss of the <strong>paternal</strong> contribution — hypotonia, hyperphagia, early obesity; <strong>Angelman</strong> is loss of the <strong>maternal</strong> one, at <strong>UBE3A</strong> — absent speech, tremulous movements, seizures. <strong>The deletion is silent in the parent who carries it on the already-silenced chromosome: what matters is the parent of origin in the child</strong>."
  }
 ],
 "cards": [
  {
   "id": "x0",
   "type": "text",
   "front": "Genetic disease burden and Morocco's profile?",
   "back": "6-8% of births worldwide; in Morocco ~74% AR, 17% AD, 5% X-linked, 0.4% mitochondrial, 0.4% Y-linked."
  },
  {
   "id": "x1",
   "type": "text",
   "front": "Aims of genetic counselling?",
   "back": "Explain the disease and its cause, assess recurrence risk, discuss options (prenatal, preimplantation, presymptomatic diagnosis), support decisions."
  },
  {
   "id": "x2",
   "type": "text",
   "front": "Dominance, incomplete dominance, co-dominance?",
   "back": "Dominant: same phenotype hetero/homozygous. Incomplete: intermediate phenotype. Co-dominant: both expressed (ABO)."
  },
  {
   "id": "x3",
   "type": "text",
   "front": "AD inheritance features?",
   "back": "Vertical, both sexes, 50% risk; pitfalls: de novo, germline mosaicism, incomplete penetrance, variable expressivity, pleiotropy."
  },
  {
   "id": "x4",
   "type": "text",
   "front": "AD disease examples?",
   "back": "Achondroplasia (FGFR3), NF1, Marfan (FBN1), osteogenesis imperfecta, ADPKD, CMT1A, hereditary angioedema."
  },
  {
   "id": "x5",
   "type": "text",
   "front": "AR inheritance features?",
   "back": "Horizontal, carrier parents, 25% affected, 50% carriers, consanguinity; CF, thalassaemia, albinism, Wilson, SMA, haemochromatosis."
  },
  {
   "id": "x6",
   "type": "text",
   "front": "X-linked recessive features?",
   "back": "Mostly males, no father-to-son transmission, carrier mothers, skipped generations; haemophilia A/B, DMD, colour blindness."
  },
  {
   "id": "x7",
   "type": "text",
   "front": "X-linked dominant features?",
   "back": "Both sexes; affected father → all daughters, no sons; often severe in males; fragile X, hypophosphataemic rickets."
  },
  {
   "id": "x8",
   "type": "text",
   "front": "Non-Mendelian modes?",
   "back": "Y-linked (father → sons), mitochondrial (maternal, heteroplasmy), multifactorial (liability threshold), imprinting (parent-of-origin expression)."
  },
  {
   "id": "img-ad",
   "type": "image",
   "target": "ad",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Autosomal dominant. Every generation affected (vertical); Aa × aa gives 50% risk per pregnancy; watch for incomplete penetrance and de novo cases."
  },
  {
   "id": "img-ar",
   "type": "image",
   "target": "ar",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Autosomal recessive. Affected siblings in one generation (horizontal); carrier parents Aa × Aa give 25% affected, 50% carriers; consanguinity raises risk."
  },
  {
   "id": "img-xr",
   "type": "image",
   "target": "xr",
   "front": "What is at the arrow, and why does it matter?",
   "back": "X-linked recessive. Mostly males; transmitted through carrier mothers; no father-to-son transmission; skips generations (grandfather → carrier daughter → grandson)."
  },
  {
   "id": "img-xd",
   "type": "image",
   "target": "xd",
   "front": "What is at the arrow, and why does it matter?",
   "back": "X-linked dominant. Both sexes; affected father transmits to all daughters and no sons; often more severe in males."
  },
  {
   "id": "img-y",
   "type": "image",
   "target": "y",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Y-linked (holandric). Only males; father to every son (e.g. SRY, AZF spermatogenesis genes)."
  },
  {
   "id": "img-mt",
   "type": "image",
   "target": "mt",
   "front": "What is at the arrow, and why does it matter?",
   "back": "Mitochondrial. Maternal only; both sexes affected; heteroplasmy explains variable severity."
  }
 ],
 "deeper": [
  {
   "title": "Why consanguinity raises recessive disease",
   "html": "<p>Relatives share a common ancestor and therefore some identical alleles. If that ancestor carried a rare recessive mutation, two cousins are far more likely than two unrelated people to both carry it, so their child has a real chance of inheriting two copies. This is why autosomal recessive disorders dominate Morocco's genetic disease profile.</p><p class='src'>Source: the lecture's consanguinity slide and Moroccan statistics.</p>"
  },
  {
   "title": "Why X-linked recessive diseases skip to grandsons",
   "html": "<p>An affected man passes his X to all his daughters, who become healthy carriers because their second X compensates, and his Y to his sons, who are unaffected. Each carrier daughter then has a 50% chance of passing the mutated X to her sons, who are affected. The disease therefore appears in a grandfather and his grandsons, skipping the middle generation.</p><p class='src'>Source: the lecture's X-linked recessive slides.</p>"
  }
 ],
 "resources": [
  {
   "title": "OMIM: Online Mendelian Inheritance in Man",
   "url": "https://www.omim.org/",
   "kind": "Website",
   "why": "The reference catalogue of genes and genetic disorders.",
   "note": ""
  },
  {
   "title": "Genetic and Rare Diseases Information Center (NIH)",
   "url": "https://rarediseases.info.nih.gov/diseases",
   "kind": "Website",
   "why": "The rare-disease portal cited in the lecture.",
   "note": ""
  }
 ],
 "checks": [],
 "sources": [
  {
   "name": "OMIM: Online Mendelian Inheritance in Man",
   "url": "https://www.omim.org/"
  },
  {
   "name": "Genetic and Rare Diseases Information Center (NIH)",
   "url": "https://rarediseases.info.nih.gov/diseases"
  }
 ],
 "verified": "22 Sep 2026",
 "examProfile": {
  "weight": 0.5,
  "target": 40,
  "styleNote": "Molecular biology exam, January 2023: short stems, five options, choose all; that exam set no item on inheritance. Wrong options here swap autosomal dominant and recessive examples or genes, allow father-to-son X-linked transmission, give mitochondrial traits to fathers, confuse penetrance with expressivity, or put a Prader-Willi deletion on the maternal chromosome. Cases give the cross, the penetrance or the pedigree facts in the stem with clean fractions and percentages, and the working goes in the explanation."
 }
};
