/* Clinidle cases with a pathology slide stage: a stage with "slide" shows real photomicrographs (Wikimedia Commons, credited per image).
   Images are revealed as the player makes wrong guesses. Added after the main set; case 18 is the first of these. */

/* Answers added for the longer slide cases (7 December 2026). */
(function (W) {
  W.lists.test.push(["Anti-TPO antibodies", ["anti-TPO", "TPO antibodies", "thyroid peroxidase antibodies", "antithyroid antibodies"], "Blood"], ["CT chest, abdomen and pelvis", ["CT CAP", "CT TAP", "staging CT", "thoraco-abdomino-pelvic CT", "body CT"], "Imaging"]);
  W.attr.test.v["Anti-TPO antibodies"] = ["Blood", "No", "Thyroid"];
  W.attr.test.v["CT chest, abdomen and pelvis"] = ["Imaging", "No", "Whole body"];
  W.attr.test.near.push(["Abdomen", "Whole body"], ["Chest", "Whole body"]);
  W.lists.edrug.push(["Levothyroxine", ["L-thyroxine", "thyroxine", "T4", "Levothyrox", "Euthyrox"], "Hormone"]);
  W.attr.edrug.v["Levothyroxine"] = ["Hormone", "Oral", "No"];
  W.attr.edrug.near.push(["IM", "Oral"]);
  W.lists.dx.push(["Anal fistula", ["perianal fistula", "fistula in ano", "fistula"], "Digestive"], ["Vitamin B12 deficiency", ["B12 deficiency", "cobalamin deficiency", "low B12"], "Blood"]);
  W.attr.dx.v["Anal fistula"] = ["Digestive", "Inflammatory", "Chronic"];
  W.attr.dx.v["Vitamin B12 deficiency"] = ["Blood", "Deficiency", "Chronic"];
  W.added.push("Anal fistula");
})(SINA.wardle);
SINA.wardle.tracks.y2.cases = SINA.wardle.tracks.y2.cases.concat([
 {
  "title": "Tired and cold",
  "who": "Woman, 41",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "54"
   ],
   [
    "BP",
    "128/82"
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
    "36.2"
   ]
  ],
  "line": "Tired for eight months, gained 6 kg, constipated, always cold. Her mother has a thyroid disease.",
  "dx": "Primary hypothyroidism from Hashimoto's thyroiditis",
  "outcome": "Anti-TPO antibodies were strongly positive. Levothyroxine was started and TSH was normal at three months.",
  "takeaways": [
   "High TSH with low free T4 is primary hypothyroidism.",
   "In iodine-sufficient countries, Hashimoto's is the commonest cause.",
   "Histology: lymphoid follicles with germinal centres and Hürthle cells.",
   "Anti-TPO antibodies give the cause; levothyroxine replaces T4, adjusted on TSH."
  ],
  "stages": [
   {
    "id": "a",
    "label": "Thyroid tests",
    "list": "thy",
    "q": "Which thyroid pattern?",
    "ev": "Her blood tests are back: TSH 18 mU/L (0.4 to 4.0), free T4 6 pmol/L (10 to 22).",
    "hints": [
     "TSH is above the range.",
     "Free T4 is below the range.",
     "The two move in opposite directions.",
     "The fault is in the gland, not in the pituitary.",
     "High TSH, low free T4."
    ],
    "answer": "Primary hypothyroidism",
    "key": 4,
    "why": "A failing gland makes too little T4, so the pituitary pushes out more TSH. In central hypothyroidism TSH is low or normal.",
    "contenders": [
     [
      "Primary hypothyroidism",
      "TSH high, FT4 low."
     ],
     [
      "Central hypothyroidism",
      "TSH low or normal with low FT4."
     ],
     [
      "Subclinical hypothyroidism",
      "TSH high but FT4 normal."
     ],
     [
      "Primary hyperthyroidism",
      "TSH low, FT4 high."
     ]
    ],
    "src": [
     [
      "pathanat",
      "Pathological anatomy",
      2
     ]
    ]
   },
   {
    "id": "d",
    "label": "Cause",
    "list": "test",
    "q": "Which blood test points to the cause?",
    "ev": "Primary hypothyroidism is confirmed. She has had no neck surgery and no radioactive iodine, and she takes no amiodarone or lithium.",
    "hints": [
     "It is a blood test.",
     "It looks for antibodies, not hormones.",
     "The antibodies attack an enzyme the gland needs to make its hormones.",
     "Your lecture pairs it with anti-thyroglobulin as the test for the cause of hypothyroidism.",
     "Antibodies against thyroid peroxidase."
    ],
    "answer": "Anti-TPO antibodies",
    "key": 2,
    "why": "Anti-TPO and anti-thyroglobulin antibodies are the tests for the cause of hypothyroidism; strongly positive anti-TPO points to Hashimoto's. TSH receptor antibodies are the marker of Graves' disease instead.",
    "contenders": [
     [
      "Anti-TPO antibodies",
      "Autoimmune attack on the gland."
     ],
     [
      "TSH and FT4",
      "Already done: they show the pattern, not the cause."
     ],
     [
      "Thyroid scintigraphy",
      "Maps uptake, mainly for hyperthyroidism."
     ],
     [
      "Fine-needle aspiration",
      "For a suspicious nodule."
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
    "label": "Imaging",
    "list": "test",
    "q": "Which test shows the size and texture of the gland?",
    "ev": "The thyroid feels firm, smooth and diffusely enlarged, and it does not hurt.",
    "hints": [
     "It uses sound waves, with no radiation.",
     "It is non-invasive and quick.",
     "It looks at the whole gland, not one nodule.",
     "The gland is enlarged with a patchy, dark texture.",
     "It is the first imaging for thyroid disease."
    ],
    "answer": "Thyroid ultrasound",
    "key": 3,
    "why": "Ultrasound shows a diffusely enlarged, heterogeneous, hypoechoic gland. Scintigraphy maps uptake in hyperthyroidism, and fine-needle aspiration is for a nodule.",
    "contenders": [
     [
      "Thyroid ultrasound",
      "Size, texture and nodules."
     ],
     [
      "Thyroid scintigraphy",
      "Uptake map, for hyperthyroidism."
     ],
     [
      "Fine-needle aspiration",
      "For a suspicious nodule."
     ],
     [
      "ECG",
      "Heart, not thyroid."
     ]
    ],
    "src": [
     [
      "pathanat",
      "Pathological anatomy",
      2
     ]
    ]
   },
   {
    "id": "c",
    "label": "Biopsy",
    "list": "dx",
    "q": "What does the biopsy show?",
    "ev": "A needle biopsy of the gland, seen under the microscope (H&E). Drag to move, zoom to look closer.",
    "hints": [
     "The tissue is thyroid: round follicles filled with pink colloid.",
     "Lymphocytes crowd between the follicles.",
     "The lymphocytes form follicles with germinal centres.",
     "Some follicular cells are large, pink and granular (Hürthle cells).",
     "An autoimmune disease with anti-TPO antibodies."
    ],
    "answer": "Hashimoto's thyroiditis",
    "key": 3,
    "why": "Hashimoto's thyroiditis is autoimmune destruction of the gland: a dense lymphoplasmacytic infiltrate with germinal centres, atrophic follicles and Hürthle cells. Subacute (de Quervain) thyroiditis shows granulomas and giant cells.",
    "contenders": [
     [
      "Hashimoto's thyroiditis",
      "Lymphoid follicles and Hürthle cells."
     ],
     [
      "Thyroiditis",
      "Subacute forms show granulomas and giant cells."
     ],
     [
      "Thyroid cancer",
      "Atypical cells, not a diffuse infiltrate."
     ],
     [
      "Hodgkin lymphoma",
      "A lymph node disease."
     ]
    ],
    "src": [
     [
      "pathanat",
      "Pathological anatomy",
      2
     ]
    ],
    "slide": {
     "stain": "H&E",
     "images": [
      {
       "src": "files/histo/hashimoto-1.webp",
       "mag": "Very low power",
       "by": "Librepath",
       "lic": "CC BY-SA 3.0",
       "page": "https://commons.wikimedia.org/wiki/File:Hashimoto_thyroiditis_--_very_low_mag.jpg"
      },
      {
       "src": "files/histo/hashimoto-2.webp",
       "mag": "Intermediate power",
       "by": "Librepath",
       "lic": "CC BY-SA 3.0",
       "page": "https://commons.wikimedia.org/wiki/File:Hashimoto_thyroiditis_--_intermed_mag.jpg"
      },
      {
       "src": "files/histo/hashimoto-3.webp",
       "mag": "High power",
       "by": "Librepath",
       "lic": "CC BY-SA 3.0",
       "page": "https://commons.wikimedia.org/wiki/File:Hashimoto_thyroiditis_--_high_mag.jpg"
      }
     ]
    }
   },
   {
    "id": "e",
    "label": "Treatment",
    "list": "edrug",
    "q": "Which treatment?",
    "ev": "The diagnosis is confirmed. She asks whether the treatment will be for life.",
    "hints": [
     "It is taken by mouth, once a day.",
     "It is a hormone.",
     "It replaces what the gland can no longer make.",
     "The dose is adjusted on the TSH.",
     "Synthetic T4."
    ],
    "answer": "Levothyroxine",
    "key": 2,
    "why": "Levothyroxine replaces the missing T4, usually for life, and the dose is adjusted until TSH is back in range.",
    "contenders": [
     [
      "Levothyroxine",
      "Replaces T4."
     ],
     [
      "IV hydrocortisone",
      "For adrenal insufficiency."
     ],
     [
      "Beta-blocker",
      "Eases the symptoms of hyperthyroidism, not hypothyroidism."
     ],
     [
      "IV insulin",
      "For diabetic emergencies."
     ]
    ],
    "src": [
     [
      "semio-endo-thyroid",
      "Thyroid semiology",
      2
     ]
    ],
    "enrich": "TSH is rechecked 6 to 8 weeks after each dose change, because T4 lasts about a week in the blood and takes weeks to settle."
   }
  ],
  "n": 18
 },
 {
  "title": "Swollen belly",
  "who": "Man, 56",
  "tag": "Ward",
  "vit": [
   [
    "HR",
    "92"
   ],
   [
    "BP",
    "108/66"
   ],
   [
    "RR",
    "16"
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
  "line": "Belly swelling for three months. About a litre of wine a day for 25 years. Spider naevi on the chest.",
  "dx": "Alcoholic cirrhosis with ascites, then infected ascites and hepatocellular carcinoma",
  "outcome": "The tap showed a clear transudate with a SAAG of 19 g/L. He stopped drinking and started diuretics, the infection was treated with antibiotics, and six-monthly ultrasound surveillance later found the liver cancer.",
  "takeaways": [
   "Cirrhosis is diffuse fibrosis with regenerative nodules; trichrome stains collagen blue.",
   "New ascites: always tap. SAAG of 11 g/L or more means portal hypertension.",
   "Ascitic neutrophils over 250/mm³ mean infection.",
   "Cirrhosis of any cause is the main risk for hepatocellular carcinoma."
  ],
  "stages": [
   {
    "id": "a",
    "label": "Imaging",
    "list": "test",
    "q": "Which test first for the liver and the fluid?",
    "ev": "His abdomen is distended with shifting dullness.",
    "hints": [
     "It uses sound waves, with no radiation.",
     "It shows free fluid in the abdomen.",
     "The liver surface is irregular and nodular.",
     "The spleen is enlarged.",
     "It is the first imaging in liver disease."
    ],
    "answer": "Abdominal ultrasound",
    "key": 2,
    "why": "Ultrasound shows ascites, a nodular liver surface, splenomegaly and a dilated portal vein. CT is second line.",
    "contenders": [
     [
      "Abdominal ultrasound",
      "Quick, no radiation."
     ],
     [
      "Abdominal CT",
      "Second line, with radiation."
     ],
     [
      "Liver tests",
      "Blood, not images."
     ],
     [
      "Upper GI endoscopy",
      "Looks for varices."
     ]
    ],
    "src": [
     [
      "pathanat",
      "Pathological anatomy",
      2
     ]
    ]
   },
   {
    "id": "b",
    "label": "Biopsy",
    "list": "dx",
    "q": "What does the biopsy show?",
    "ev": "A liver biopsy stained with Masson trichrome. Collagen is blue. Drag to move, zoom to look closer.",
    "hints": [
     "Red hepatocytes arranged in round nodules.",
     "Blue bands of collagen wrap each nodule.",
     "The normal lobule, with its central vein and portal tracts, is lost.",
     "The change is diffuse, not one focus.",
     "Regenerative nodules surrounded by fibrosis."
    ],
    "answer": "Cirrhosis",
    "key": 2,
    "why": "Cirrhosis is diffuse fibrosis that splits the liver into regenerative nodules. Steatosis keeps the architecture, and alcoholic hepatitis shows ballooned cells and neutrophils.",
    "contenders": [
     [
      "Cirrhosis",
      "Nodules wrapped in fibrosis."
     ],
     [
      "Alcoholic hepatitis",
      "Ballooning, Mallory bodies, neutrophils."
     ],
     [
      "Hepatic steatosis",
      "Fat droplets, normal architecture."
     ],
     [
      "Hepatocellular carcinoma",
      "A mass of atypical hepatocytes."
     ]
    ],
    "src": [
     [
      "pathanat",
      "Pathological anatomy",
      2
     ]
    ],
    "slide": {
     "stain": "Masson trichrome, then H&E",
     "images": [
      {
       "src": "files/histo/cirrhosis-1.webp",
       "mag": "Low power",
       "by": "Mikael Häggström, M.D.",
       "lic": "CC0",
       "page": "https://commons.wikimedia.org/wiki/File:Trichrome_stain_of_chronic_alcoholic_cirrhosis.jpg"
      },
      {
       "src": "files/histo/cirrhosis-2.webp",
       "mag": "High power, H&E",
       "by": "Mikael Häggström, M.D.",
       "lic": "CC0",
       "page": "https://commons.wikimedia.org/wiki/File:Histopathology_of_chronic_alcoholic_cirrhosis.jpg"
      }
     ]
    }
   },
   {
    "id": "d",
    "label": "Tap",
    "list": "test",
    "q": "Which test tells you what the fluid is?",
    "ev": "This is his first episode of ascites, and nobody has sampled the fluid yet.",
    "hints": [
     "It samples the fluid itself.",
     "A needle goes into the abdomen.",
     "In the left lower quadrant, above and medial to the anterior superior iliac spine.",
     "It measures protein, cells and the serum-ascites albumin gradient (SAAG).",
     "A diagnostic paracentesis."
    ],
    "answer": "Diagnostic paracentesis",
    "key": 3,
    "why": "Every new ascites is tapped. Protein under 25 g/L is a transudate, a SAAG of 11 g/L or more means portal hypertension, and neutrophils over 250/mm³ mean infection.",
    "contenders": [
     [
      "Diagnostic paracentesis",
      "Samples the fluid."
     ],
     [
      "Abdominal ultrasound",
      "Already done: shows the fluid, not what it is."
     ],
     [
      "Abdominal CT",
      "Not routine; for a suspected cancer."
     ],
     [
      "Liver tests",
      "Blood, not ascitic fluid."
     ]
    ],
    "src": [
     [
      "semio-gi-ascites",
      "Ascites",
      2
     ]
    ]
   },
   {
    "id": "e",
    "label": "Fever",
    "list": "dx",
    "q": "What has happened to the fluid?",
    "ev": "A month later he has a fever and a tender belly. A new tap is cloudy, with 620 neutrophils/mm³.",
    "hints": [
     "He has a fever.",
     "The whole belly is tender.",
     "The fluid is cloudy.",
     "Neutrophils are over 250/mm³.",
     "No perforation or abscess is found: the fluid was infected on its own."
    ],
    "answer": "Spontaneous bacterial peritonitis",
    "key": 3,
    "why": "Over 250 neutrophils/mm³ in ascitic fluid means infection. With no surgical source, it is spontaneous bacterial peritonitis, a common and dangerous complication of cirrhotic ascites.",
    "contenders": [
     [
      "Spontaneous bacterial peritonitis",
      "Infected ascites, no surgical source."
     ],
     [
      "Peritonitis",
      "Secondary peritonitis has a source, such as a perforation."
     ],
     [
      "Hepatic encephalopathy",
      "Confusion, not a tender belly."
     ],
     [
      "Acute pancreatitis",
      "Pain to the back, high lipase."
     ]
    ],
    "src": [
     [
      "semio-gi-ascites",
      "Ascites",
      2
     ]
    ],
    "enrich": "Spontaneous bacterial peritonitis is usually caused by gut bacteria crossing into the fluid, most often E. coli."
   },
   {
    "id": "c",
    "label": "Complication",
    "list": "dx",
    "q": "Which cancer is he most at risk of?",
    "ev": "On surveillance, a new 4 cm liver mass appears.",
    "hints": [
     "It arises in a liver that is already damaged.",
     "Alpha-fetoprotein is raised.",
     "On CT it enhances early and washes out.",
     "Cirrhosis of any cause is the main risk.",
     "The commonest primary liver cancer."
    ],
    "answer": "Hepatocellular carcinoma",
    "key": 3,
    "why": "Most hepatocellular carcinomas arise in cirrhosis. Metastases are usually multiple, and cholangiocarcinoma starts in the bile ducts.",
    "contenders": [
     [
      "Hepatocellular carcinoma",
      "Arises in cirrhosis."
     ],
     [
      "Liver metastases",
      "Usually multiple, with a known primary."
     ],
     [
      "Cholangiocarcinoma",
      "Bile duct origin."
     ],
     [
      "Hepatic encephalopathy",
      "A complication, not a mass."
     ]
    ],
    "src": [
     [
      "pathanat",
      "Pathological anatomy",
      2
     ],
     [
      "pathanat-carcinogenesis",
      "Carcinogenesis and the hallmarks of cancer",
      2
     ]
    ]
   }
  ],
  "n": 19
 },
 {
  "title": "Cramps and diarrhoea",
  "who": "Man, 24",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "88"
   ],
   [
    "BP",
    "118/74"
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
    "37.6"
   ]
  ],
  "line": "Eight months of diarrhoea, cramping pain in the right lower abdomen and 7 kg weight loss. An anal fissure last year.",
  "dx": "Crohn's disease, with a perianal fistula and, after surgery, vitamin B12 deficiency",
  "outcome": "Ileocolonic Crohn's disease. He started induction therapy and stopped smoking. The fistula was drained, and after an ileal resection years later he needs B12 injections for life.",
  "takeaways": [
   "Crohn's is patchy and transmural, from mouth to anus.",
   "Non-caseating granulomas are the classic finding.",
   "Transmural disease gives fistulas; terminal ileum disease or resection leads to B12 deficiency.",
   "Ulcerative colitis is continuous, and it is limited to the mucosa."
  ],
  "stages": [
   {
    "id": "c",
    "label": "Stools",
    "list": "dmech",
    "q": "Which type of diarrhoea?",
    "ev": "His stools are bulky, pale and greasy, and hard to flush away.",
    "hints": [
     "The stools leave an oily film in the toilet.",
     "He loses weight even though he eats normally.",
     "Food reaches the bowel but is not taken up.",
     "Your lecture lists coeliac disease, Crohn's disease and pancreatic insufficiency as causes.",
     "Steatorrhoea."
    ],
    "answer": "Malabsorptive diarrhoea",
    "key": 2,
    "why": "Bulky, pale, greasy stools with weight loss mean malabsorption. In Crohn's disease the diseased terminal ileum no longer takes up bile acids, so fat is poorly absorbed.",
    "contenders": [
     [
      "Malabsorptive diarrhoea",
      "Greasy, pale stools and weight loss."
     ],
     [
      "Invasive diarrhoea",
      "Blood, mucus and fever."
     ],
     [
      "Secretory diarrhoea",
      "Profuse and watery, continues when fasting."
     ],
     [
      "Motor diarrhoea",
      "Food debris after meals, no weight loss."
     ]
    ],
    "src": [
     [
      "semio-gi-diarrhoea",
      "Diarrhoea",
      2
     ]
    ],
    "enrich": "Bile acids are reabsorbed in the terminal ileum; when it is diseased or removed, fat absorption fails."
   },
   {
    "id": "a",
    "label": "Endoscopy",
    "list": "test",
    "q": "Which test lets you see the lining and take biopsies?",
    "ev": "The pain, weight loss and anal fissure point to an inflammatory bowel disease.",
    "hints": [
     "It allows biopsies.",
     "It can reach the terminal ileum.",
     "Deep, linear ulcers are separated by normal mucosa.",
     "The disease comes in patches: skip lesions.",
     "A flexible camera is passed through the anus."
    ],
    "answer": "Colonoscopy",
    "key": 3,
    "why": "Colonoscopy with ileal intubation shows skip lesions and deep linear ulcers, and biopsies give the diagnosis. CT shows the wall but cannot sample it.",
    "contenders": [
     [
      "Colonoscopy",
      "Direct view and biopsies."
     ],
     [
      "Abdominal CT",
      "Wall thickening, no biopsy."
     ],
     [
      "Stool microscopy",
      "Parasites, not structure."
     ],
     [
      "Faecal occult blood test",
      "Only detects blood."
     ]
    ],
    "src": [
     [
      "pathanat",
      "Pathological anatomy",
      2
     ]
    ]
   },
   {
    "id": "b",
    "label": "Biopsy",
    "list": "dx",
    "q": "What does the colon biopsy show?",
    "ev": "A colonic biopsy under the microscope (H&E). Drag to move, zoom to look closer.",
    "hints": [
     "Colonic crypts with chronic inflammation around them.",
     "The crypts are distorted, not straight.",
     "A rounded cluster of pale epithelioid cells sits in the mucosa.",
     "The cluster has no caseating necrosis: a non-caseating granuloma.",
     "Patchy, transmural disease that can affect any part of the gut."
    ],
    "answer": "Inflammatory bowel disease",
    "key": 3,
    "why": "A non-caseating granuloma with chronic inflammation and distorted crypts is typical of Crohn's disease. Ulcerative colitis has crypt abscesses and no granulomas.",
    "contenders": [
     [
      "Inflammatory bowel disease",
      "Granuloma, distorted crypts."
     ],
     [
      "Gastroenteritis",
      "Short illness, no granulomas."
     ],
     [
      "Colorectal cancer",
      "Malignant glands."
     ],
     [
      "Clostridioides difficile colitis",
      "Pseudomembranes."
     ]
    ],
    "src": [
     [
      "pathanat",
      "Pathological anatomy",
      2
     ]
    ],
    "show": "Inflammatory bowel disease (Crohn's disease)",
    "slide": {
     "stain": "H&E",
     "images": [
      {
       "src": "files/histo/crohn-1.webp",
       "mag": "Low power",
       "by": "Nephron",
       "lic": "CC BY-SA 3.0",
       "page": "https://commons.wikimedia.org/wiki/File:Crohn's_disease_-_colon_-_intermed_mag.jpg"
      },
      {
       "src": "files/histo/crohn-2.webp",
       "mag": "Intermediate power",
       "by": "Nephron",
       "lic": "CC BY-SA 3.0",
       "page": "https://commons.wikimedia.org/wiki/File:Crohn's_disease_-_colon_-_high_mag.jpg"
      }
     ]
    }
   },
   {
    "id": "d",
    "label": "Complication",
    "list": "dx",
    "q": "What is this new problem?",
    "ev": "A year later he has a painful, red swelling beside the anus that now discharges pus onto his underwear.",
    "hints": [
     "His disease goes through the whole thickness of the bowel wall.",
     "Deep ulcers can burrow out of the bowel.",
     "An abnormal channel has formed.",
     "It links the anal canal to the skin around the anus.",
     "It often starts as a perianal abscess."
    ],
    "answer": "Anal fistula",
    "key": 2,
    "why": "Crohn's inflammation is transmural, so deep ulcers can tunnel through the wall and open onto the skin: a perianal fistula, often after an abscess. Ulcerative colitis stays in the mucosa and rarely does this.",
    "contenders": [
     [
      "Anal fistula",
      "A track from the anal canal to the skin."
     ],
     [
      "Anal fissure",
      "A tear in the lining, with no pus track."
     ],
     [
      "Haemorrhoids",
      "Swollen vascular cushions that bleed, without pus."
     ],
     [
      "Colorectal cancer",
      "A mass, not an infected track."
     ]
    ],
    "src": [
     [
      "semio-gi-bleeding",
      "Gastrointestinal bleeding",
      2
     ]
    ],
    "enrich": "Transmural inflammation explains the fistulas, abscesses and strictures of Crohn's disease."
   },
   {
    "id": "e",
    "label": "Years later",
    "list": "dx",
    "q": "Why is he anaemic now?",
    "ev": "Ten years on, 60 cm of his terminal ileum has been removed. He is tired and pale, with pins and needles in both feet. MCV 112 fL.",
    "hints": [
     "The red cells are large.",
     "His nerves are affected too.",
     "A vitamin is no longer absorbed.",
     "It binds intrinsic factor and is taken up in the terminal ileum.",
     "It is replaced by injection."
    ],
    "answer": "Vitamin B12 deficiency",
    "key": 3,
    "why": "B12 bound to intrinsic factor is absorbed in the terminal ileum; without that segment, B12 falls, giving a large-cell anaemia and nerve damage. Pernicious anaemia is the same deficiency from autoimmune loss of intrinsic factor, with a normal ileum.",
    "contenders": [
     [
      "Vitamin B12 deficiency",
      "Ileum removed, so B12 is not absorbed."
     ],
     [
      "Pernicious anaemia",
      "Same deficiency, but from autoimmune gastritis."
     ],
     [
      "Iron-deficiency anaemia",
      "Small red cells, not large."
     ],
     [
      "Haemolytic anaemia",
      "Red cells destroyed; no nerve damage."
     ]
    ],
    "src": [
     [
      "physio1-gastric-secretion",
      "Gastric secretion",
      1
     ]
    ]
   }
  ],
  "n": 20
 },
 {
  "title": "Blood in the stool",
  "who": "Man, 67",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "86"
   ],
   [
    "BP",
    "132/80"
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
    "36.8"
   ]
  ],
  "line": "Four months of a change in bowel habit with blood mixed into the stool. He is tired and his haemoglobin is 9 g/dL.",
  "dx": "Colorectal adenocarcinoma",
  "outcome": "A sigmoid tumour was resected, and the staging scan showed no metastases.",
  "takeaways": [
   "Iron-deficiency anaemia in an older man needs a colonoscopy.",
   "Most colorectal cancers arise from adenomas.",
   "Histology: crowded, irregular malignant glands.",
   "Stage with CT of the chest, abdomen and pelvis before surgery."
  ],
  "stages": [
   {
    "id": "c",
    "label": "Bleeding",
    "list": "bleed",
    "q": "Where is the bleeding from?",
    "ev": "The blood is dark red and mixed into the stool. He has not vomited blood, and his stools are never black.",
    "hints": [
     "No haematemesis.",
     "No melaena.",
     "The blood is still red, so it has not travelled far.",
     "It is mixed into the stool, not just on the paper.",
     "Below the angle of Treitz."
    ],
    "answer": "Lower GI bleeding",
    "key": 2,
    "why": "Red blood per anus without haematemesis or melaena points to the colon, rectum or anus. A massive upper bleed with fast transit can look the same, but he is stable.",
    "contenders": [
     [
      "Lower GI bleeding",
      "Red blood, no melaena."
     ],
     [
      "Upper GI bleeding",
      "Haematemesis or melaena."
     ],
     [
      "Small bowel bleeding",
      "Usually occult or dark."
     ],
     [
      "Swallowed epistaxis",
      "Blood from the nose."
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
    "id": "d",
    "label": "Blood count",
    "list": "dx",
    "q": "What kind of anaemia?",
    "ev": "Haemoglobin 9 g/dL, MCV 71 fL, ferritin 6 µg/L.",
    "hints": [
     "The haemoglobin is low.",
     "The red cells are small.",
     "The iron stores are empty.",
     "Slow, chronic blood loss drains iron.",
     "A microcytic anaemia with a low ferritin."
    ],
    "answer": "Iron-deficiency anaemia",
    "key": 2,
    "why": "Chronic blood loss empties the iron stores, giving a microcytic anaemia with a low ferritin. In an older man it means a bowel source until proven otherwise.",
    "contenders": [
     [
      "Iron-deficiency anaemia",
      "Small cells, low ferritin."
     ],
     [
      "Vitamin B12 deficiency",
      "Large cells."
     ],
     [
      "Haemolytic anaemia",
      "Red cells destroyed, not lost."
     ],
     [
      "Pernicious anaemia",
      "Large cells, autoimmune."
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
    "id": "a",
    "label": "Endoscopy",
    "list": "test",
    "q": "Which test examines the whole colon and allows a biopsy?",
    "ev": "He has anaemia, a change in bowel habit and visible blood.",
    "hints": [
     "It looks directly at the lining.",
     "A biopsy can be taken during it.",
     "The whole colon should be examined.",
     "It shows a mass in the sigmoid colon.",
     "A flexible camera is passed through the anus."
    ],
    "answer": "Colonoscopy",
    "key": 3,
    "why": "Colonoscopy sees the tumour, finds synchronous polyps and gives tissue. Faecal occult blood only screens.",
    "contenders": [
     [
      "Colonoscopy",
      "Direct view and biopsy."
     ],
     [
      "Faecal occult blood test",
      "A screening test only."
     ],
     [
      "Abdominal ultrasound",
      "Poor for the colon."
     ],
     [
      "Barium swallow",
      "Examines the oesophagus."
     ]
    ],
    "src": [
     [
      "pathanat",
      "Pathological anatomy",
      2
     ]
    ]
   },
   {
    "id": "b",
    "label": "Biopsy",
    "list": "dx",
    "q": "What does the biopsy show?",
    "ev": "A biopsy from the sigmoid mass (H&E). Normal crypts are on the left. Drag to move, zoom to look closer.",
    "hints": [
     "The tissue is colonic mucosa.",
     "On the right the glands are crowded and irregular.",
     "The glands stack back to back with little stroma between them.",
     "The nuclei are dark and enlarged.",
     "Malignant glands: an adenocarcinoma."
    ],
    "answer": "Colorectal cancer",
    "key": 2,
    "why": "Colorectal adenocarcinoma shows crowded, back-to-back glands with enlarged, hyperchromatic nuclei invading the wall. Colitis shows inflammation without glandular crowding.",
    "contenders": [
     [
      "Colorectal cancer",
      "Crowded, irregular malignant glands."
     ],
     [
      "Inflammatory bowel disease",
      "Inflammation, not crowding."
     ],
     [
      "Irritable bowel syndrome",
      "Normal histology."
     ],
     [
      "Ischaemic colitis",
      "Ghost crypts, no tumour."
     ]
    ],
    "src": [
     [
      "pathanat",
      "Pathological anatomy",
      2
     ],
     [
      "pathanat-carcinogenesis",
      "Carcinogenesis and the hallmarks of cancer",
      2
     ]
    ],
    "slide": {
     "stain": "H&E",
     "images": [
      {
       "src": "files/histo/crc-1.webp",
       "mag": "Low power",
       "by": "Nephron",
       "lic": "CC BY-SA 3.0",
       "page": "https://commons.wikimedia.org/wiki/File:Colorectal_adenocarcinoma_--_low_mag.jpg"
      }
     ]
    }
   },
   {
    "id": "e",
    "label": "Staging",
    "list": "test",
    "q": "Which scan looks for spread before surgery?",
    "ev": "The cancer is confirmed. Before the operation, the team needs to know whether it has spread.",
    "hints": [
     "It is imaging, not a blood test.",
     "It must cover the liver, the commonest site of spread.",
     "It must cover the lungs too.",
     "It uses X-rays and contrast.",
     "One scan of three body regions."
    ],
    "answer": "CT chest, abdomen and pelvis",
    "key": 2,
    "why": "Staging needs the liver, lungs and nodes, so CT of the chest, abdomen and pelvis. Metastasis is the only indisputable criterion of malignancy, and finding it changes the plan.",
    "contenders": [
     [
      "CT chest, abdomen and pelvis",
      "Liver, lungs and nodes in one scan."
     ],
     [
      "Abdominal CT",
      "Misses the lungs."
     ],
     [
      "Chest X-ray",
      "Misses small lung metastases and the liver."
     ],
     [
      "Faecal occult blood test",
      "Screening, not staging."
     ]
    ],
    "src": [
     [
      "pathanat-onco-intro",
      "Neoplasia: introduction to tumours",
      2
     ]
    ],
    "enrich": "The colon drains to the portal vein, which is why the liver is the first place colorectal cancer spreads to."
   }
  ],
  "n": 21
 },
 {
  "title": "Crushing chest pain",
  "who": "Man, 63",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "104"
   ],
   [
    "BP",
    "100/62"
   ],
   [
    "RR",
    "20"
   ],
   [
    "SpO₂",
    "95%"
   ],
   [
    "T",
    "37.0"
   ]
  ],
  "line": "Crushing central chest pain for 40 minutes, with sweating and nausea. He smokes 30 a day.",
  "dx": "Anterior STEMI from the left anterior descending artery, then a free-wall rupture with tamponade",
  "outcome": "He died on day 3 from a ventricular rupture. The autopsy confirmed a three-day-old infarct.",
  "takeaways": [
   "ST elevation in V1 to V5: anterior wall, left anterior descending artery.",
   "Troponin rises 3 to 6 hours after the infarct.",
   "Histology dates the infarct: neutrophils at day 1 to 3.",
   "Collapse with full neck veins around day 3 to 7: rupture and tamponade."
  ],
  "stages": [
   {
    "id": "e",
    "label": "ECG",
    "list": "wall",
    "ecg": true,
    "q": "Which wall of the heart is involved?",
    "ev": "12-lead ECG, recorded 10 minutes after arrival.",
    "hints": [
     "Find the leads where the ST segment is raised.",
     "Five chest leads share the raised ST: V1 to V5.",
     "aVF shows the opposite: ST depression.",
     "DI, aVL and V6 are not raised, so it is not the lateral wall.",
     "Your ECG lecture gives V1 to V5 as this territory."
    ],
    "answer": "Anterior",
    "key": 1,
    "why": "ST raised in V1 to V5 is the anterior territory. V1 to V3 alone would be anteroseptal, and V3 to V4 alone apical. The depression in the inferior leads is the mirror image.",
    "contenders": [
     [
      "Anterior",
      "V1 to V5 raised."
     ],
     [
      "Anteroseptal",
      "Only V1 to V3."
     ],
     [
      "Apical",
      "Only V3 and V4."
     ],
     [
      "Inferior",
      "DII, DIII and aVF would be raised; they are depressed."
     ]
    ],
    "src": [
     [
      "physio1-ecg",
      "Electrocardiography (ECG)",
      1
     ]
    ]
   },
   {
    "id": "r",
    "label": "Artery",
    "list": "artery",
    "q": "Which artery is most likely blocked?",
    "ev": "He is grey and sweating, and his pressure is 100/62.",
    "hints": [
     "It supplies the front of the left ventricle and most of the septum.",
     "It is a branch of the left coronary artery.",
     "It runs in the anterior interventricular groove.",
     "It gives diagonal and septal branches.",
     "It is nicknamed the widow-maker."
    ],
    "answer": "Left anterior descending",
    "key": 2,
    "why": "The left anterior descending artery runs in the anterior interventricular groove and supplies the anterior wall and most of the septum, the area seen by V1 to V5.",
    "contenders": [
     [
      "Left anterior descending",
      "Anterior wall and septum."
     ],
     [
      "Right coronary artery",
      "Inferior wall: DII, DIII, aVF."
     ],
     [
      "Circumflex artery",
      "Lateral wall: DI, aVL, V5, V6."
     ],
     [
      "Left main stem",
      "Anterior and lateral walls together, often with shock."
     ]
    ],
    "src": [
     [
      "anat1-heart",
      "Thorax part 5: the heart",
      1
     ]
    ],
    "enrich": "A blocked proximal LAD puts a large share of the left ventricle at risk."
   },
   {
    "id": "t",
    "label": "Blood test",
    "list": "test",
    "q": "Which test confirms myocardial injury?",
    "ev": "Before he leaves for the cath lab, blood is taken to confirm that heart muscle is dying.",
    "hints": [
     "It is a blood test.",
     "It is released from damaged heart muscle.",
     "It rises three to six hours after the pain starts.",
     "It stays high for several days.",
     "A cardiac-specific protein."
    ],
    "answer": "Troponin",
    "key": 2,
    "why": "Troponin is the preferred marker of myocardial necrosis. The ECG shows the pattern, and the troponin confirms the necrosis.",
    "contenders": [
     [
      "Troponin",
      "Specific for heart muscle."
     ],
     [
      "ECG",
      "Shows the pattern, not necrosis."
     ],
     [
      "Echocardiography",
      "Shows wall motion."
     ],
     [
      "Chest X-ray",
      "Shows the lungs and heart size."
     ]
    ],
    "src": [
     [
      "pathanat",
      "Pathological anatomy",
      2
     ]
    ]
   },
   {
    "id": "d",
    "label": "Day 3",
    "list": "dx",
    "q": "Why has he collapsed?",
    "ev": "On day 3 he suddenly collapses. BP 70/40, his neck veins are full and his heart sounds are muffled. The monitor still shows a rhythm.",
    "hints": [
     "The pressure is low but the neck veins are full.",
     "The heart sounds are distant.",
     "Something is squeezing the heart from outside.",
     "Blood fills the pericardial sac.",
     "The softened, dead wall has torn."
    ],
    "answer": "Cardiac tamponade",
    "key": 2,
    "why": "Around days 3 to 7 the dead wall is at its weakest: neutrophils are digesting it and no scar has formed yet. A free-wall rupture fills the pericardium with blood and stops the heart from filling.",
    "contenders": [
     [
      "Cardiac tamponade",
      "Low pressure, full neck veins, muffled sounds."
     ],
     [
      "Cardiogenic shock",
      "Pump failure, with crackles in the lungs; heart sounds not muffled."
     ],
     [
      "Pulmonary embolism",
      "Possible after bed rest, but heart sounds stay clear."
     ],
     [
      "Acute pericarditis",
      "Pain and a rub, without collapse."
     ]
    ],
    "src": [
     [
      "pathanat-cell-death",
      "Cell death: necrosis and apoptosis",
      2
     ]
    ],
    "enrich": "Beck's triad of tamponade: low blood pressure, raised jugular venous pressure and muffled heart sounds."
   },
   {
    "id": "b",
    "label": "Autopsy",
    "list": "dx",
    "q": "What does the heart muscle show?",
    "ev": "At autopsy, the infarcted wall under the microscope (H&E). Drag to move, zoom to look closer.",
    "hints": [
     "Pink, striated heart muscle fibres.",
     "Many fibres have lost their nuclei.",
     "The dead fibres have dense pink cytoplasm: coagulative necrosis.",
     "Neutrophils and nuclear debris lie between the fibres.",
     "The change is about three days old."
    ],
    "answer": "Acute coronary syndrome",
    "key": 3,
    "why": "Coagulative necrosis with a neutrophil infiltrate dates an infarct to day 1 to 3. Macrophages follow, then granulation tissue and then a scar.",
    "contenders": [
     [
      "Acute coronary syndrome",
      "Necrosis and neutrophils."
     ],
     [
      "Acute pericarditis",
      "Inflammation of the pericardium."
     ],
     [
      "Infective endocarditis",
      "A disease of the valves."
     ],
     [
      "Aortic stenosis",
      "Hypertrophy, not necrosis."
     ]
    ],
    "src": [
     [
      "pathanat",
      "Pathological anatomy",
      2
     ]
    ],
    "show": "Acute coronary syndrome (myocardial infarction)",
    "slide": {
     "stain": "H&E",
     "images": [
      {
       "src": "files/histo/mi-2.webp",
       "mag": "Intermediate power",
       "by": "Mikael Häggström, M.D.",
       "lic": "CC0",
       "page": "https://commons.wikimedia.org/wiki/File:Histopathology_of_myocardial_infarction_with_karyorrhexis_and_few_lymphocytes.jpg"
      },
      {
       "src": "files/histo/mi-1.webp",
       "mag": "High power",
       "by": "Mikael Häggström, M.D.",
       "lic": "CC0",
       "page": "https://commons.wikimedia.org/wiki/File:Histopathology_of_neutrophil_infiltration_in_myocardial_infarction.jpg"
      }
     ]
    }
   }
  ],
  "n": 22,
  "ecg": {
   "leads": [
    [
     "V1",
     8,
     8
    ],
    [
     "V2",
     16,
     12
    ],
    [
     "V3",
     16,
     18
    ],
    [
     "V4",
     12,
     24
    ],
    [
     "V5",
     6,
     26
    ],
    [
     "aVF",
     -4,
     18
    ]
   ],
   "notes": {
    "V1": [
     "ST ↑ 2 mm",
     "up"
    ],
    "V2": [
     "ST ↑ 4 mm",
     "up"
    ],
    "V3": [
     "ST ↑ 4 mm",
     "up"
    ],
    "V4": [
     "ST ↑ 3 mm",
     "up"
    ],
    "V5": [
     "ST ↑ 1.5 mm",
     "up"
    ],
    "aVF": [
     "ST ↓ 1 mm",
     "down"
    ]
   },
   "caption": "Sinus 104/min · narrow QRS · DII and DIII like aVF · DI, aVL and V6 normal · illustrative trace"
  }
 }
]);
