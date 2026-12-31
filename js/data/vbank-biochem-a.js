/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "biochem-v-drip-arm-magnesium",
  "subject": "biochem",
  "lecs": [
   "biochem-preanalytical"
  ],
  "title": "Critical values in a calm patient",
  "stem": "A 57-year-old woman is in intensive care for acute decompensated heart failure and atrial fibrillation. She is receiving magnesium sulfate, 2 g in 100 mL of 5% glucose, through a venous catheter in her arm. A sample received by the laboratory at noon shows magnesium 21.52 mmol/L (reference 0.65 to 1.05), sodium 108 mmol/L (137 to 146), potassium 2.5 mmol/L (3.9 to 5.1), chloride 73 mmol/L (97 to 108) and calcium 2.38 mmol/L (2.14 to 2.53), and glucose on the same sample is 55.4 mmol/L. The ward reports that she is clinically stable with no sign of magnesium toxicity.",
  "qs": [
   {
    "q": "Before accepting these results, what should the biologist ask the ward first?",
    "options": [
     "Whether the tube waited several hours before reaching the lab",
     "Whether the tube was left in daylight before it was analysed",
     "Whether the magnesium was infused faster than prescribed",
     "Whether the blood was drawn from the arm receiving the infusion"
    ],
    "why": "A huge magnesium and glucose, the two contents of her drip, with sodium and chloride pulled far down as if diluted, are the signature of a sample contaminated by the infusion. The course strongly advises against sampling from the perfused vein and recommends the opposite arm, and the request must say that the patient is infused and with which fluid. A correctly drawn repeat at 13:30 gave magnesium 0.98, sodium 139, chloride 97 and calcium 2.43 mmol/L. Her potassium was still low at 2.9 mmol/L, so her low potassium was largely real, not an effect of the drip.",
    "notes": [
     "A long delay makes glucose fall, because blood cells consume it in the tube. Here glucose is extremely high, and a delay would not raise magnesium either.",
     "Daylight degrades bilirubin, the light sensitive analyte of the course. It cannot raise magnesium and glucose or lower sodium and chloride.",
     "A true magnesium overdose would not drop her sodium to 108 and her chloride to 73 mmol/L or bring glucose to 55.4 mmol/L, and she shows no sign of toxicity. The magnesium and glucose together point to the drip fluid itself.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-preanalytical/28.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 28
     },
     {
      "src": "files/slides/biochem-preanalytical/48.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 48
     },
     {
      "src": "files/slides/biochem-preanalytical/54.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 54
     },
     {
      "src": "files/slides/biochem-preanalytical/56.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 56
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Spurious life-threatening hypermagnesemia caused by a preanalytical error in an intensive care unit: a case report",
   "j": "Rolić T et al. Biochemia Medica, 2026",
   "pub": "Biochemia Medica, 2026",
   "u": "https://www.biochemia-medica.com/en/journal/36/3/10.11613/BM.2026.031001"
  },
  "dx": "Spurious hypermagnesaemia with false sodium and chloride results, caused by drawing blood through the arm and catheter carrying a magnesium sulfate in 5% glucose infusion that was still running. A correctly drawn repeat sample had normal magnesium, sodium, chloride and calcium, while potassium stayed low at 2.9 mmol/L."
 },
 {
  "id": "biochem-v-reticulocyte-glucose",
  "subject": "biochem",
  "lecs": [
   "biochem-preanalytical"
  ],
  "title": "Low sugar without symptoms",
  "stem": "A 53-year-old woman with homozygous sickle cell disease is referred because routine fasting venous blood tests over the past year have shown glucose between 2.6 and 3.4 mmol/L. She has never had symptoms of low blood sugar, she does not have diabetes and she takes no glucose-lowering drug. In those earlier venous samples, taken before her exchange transfusions, her reticulocyte count was as high as 401.5 × 10⁹/L (reference 22 to 92). Twice daily fingerstick glucose at home for two weeks ranges from 3.9 to 5.1 mmol/L.",
  "qs": [
   {
    "q": "What best explains the low venous results, and how should her glucose be measured?",
    "options": [
     "Cells in the tube used up glucose, so use a tube with an antiglycolytic",
     "Daylight degraded glucose in the tube, so protect the tube from light",
     "Haemolysis in the tube lowered glucose, so draw with a vacuum system",
     "Her glucose truly falls when fasting, so sample her after a meal"
    ],
    "why": "Normal fingerstick values and no symptoms mean the low venous glucose was created after sampling. The course explains that blood cells keep consuming glucose in the tube, so its level falls when analysis is delayed, and its order of tubes includes a tube with an antiglycolytic. In this report her many metabolically active reticulocytes consumed the glucose, and fasting glucose was normal in a fluoride tube and on a rapid blood gas analysis.",
    "notes": [
     "",
     "Sensitivity to daylight is the precaution for bilirubin, which degrades in light. The course does not describe it for glucose.",
     "The course lists potassium and intracellular enzymes as the results haemolysis distorts, not glucose. Haemolysis would not explain her normal fingerstick values either.",
     "Her fingerstick values are normal and she has never had symptoms, so the fall happens in the tube. Sampling after a meal would also break the fasting rule."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-preanalytical/45.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 45
     },
     {
      "src": "files/slides/biochem-preanalytical/54.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 54
     },
     {
      "src": "files/slides/biochem-preanalytical/44.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 44
     },
     {
      "src": "files/slides/biochem-preanalytical/56.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 56
     },
     {
      "src": "files/slides/biochem-preanalytical/59.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 59
     },
     {
      "src": "files/slides/biochem-preanalytical/34.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 34
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Artifactual hypoglycemia in a patient with sickle cell anemia",
   "j": "Wang LR et al. CMAJ, 2021",
   "pub": "CMAJ, 2021",
   "u": "https://www.cmaj.ca/content/193/43/E1660"
  },
  "dx": "Artifactual hypoglycaemia: reticulocytes in the sample tube consumed glucose before analysis, at the peak of her reticulocytosis. Capillary, rapid blood gas and fluoride tube glucose were normal, and no further tests were needed."
 },
 {
  "id": "biochem-v-winter-van-potassium",
  "subject": "biochem",
  "lecs": [
   "biochem-preanalytical"
  ],
  "title": "A frightening potassium in a cold spell",
  "stem": "A 72-year-old man on lisinopril for hypertension, whose previous potassium values were about 4.5 to 5.0 mmol/l, has a blood test at his general practice during a winter cold spell. The practice is 28 miles from the laboratory, and its samples travel in a metal box in a van while early evening temperatures fall to minus 3°C. His serum potassium of 7.2 mmol/l is phoned out of hours and he is sent to hospital, where a repeat is 4.8 mmol/l. That month, during the cold spell, the practice's average serum potassium is 0.5 mmol/l above the laboratory's average for general practices and 0.3 mmol/l above its own average of the previous three months.",
  "qs": [
   {
    "q": "What best explains his first potassium result?",
    "options": [
     "Jolting on the van journey haemolysed red cells and freed potassium",
     "A long tourniquet time concentrated potassium in his sample",
     "The storage temperature in transit let potassium leave the cells",
     "True hyperkalaemia from his drug settled before the repeat"
    ],
    "why": "Potassium is mainly intracellular, and the course explains that it moves from the blood cells into the serum when analysis is delayed. Its temperature graph shows potassium rising fastest in samples kept at 4°C, the reverse of glucose, so a long, freezing journey raised the potassium of every sample from this practice. After an insulated box was introduced, the practice average fell to 0.1 mmol/l above the laboratory average.",
    "notes": [
     "Haemolysis can raise potassium, but jolting on the journey would not explain a rise confined to the cold spell, 0.3 mmol/l above the practice's previous three months. The change points to temperature.",
     "A badly applied tourniquet raises results by up to about 10 percent. His result fell from 7.2 to 4.8 mmol/l, a far larger gap, and one draw cannot lift a whole practice's average.",
     "",
     "Beyond the course, his drug can raise potassium, but his previous values were 4.5 to 5.0 mmol/l, the hospital repeat was normal and the whole practice's average was high."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-preanalytical/54.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 54
     },
     {
      "src": "files/slides/biochem-preanalytical/55.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 55
     },
     {
      "src": "files/slides/biochem-preanalytical/45.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 45
     },
     {
      "src": "files/slides/biochem-preanalytical/42.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 42
     },
     {
      "src": "files/slides/biochem-preanalytical/59.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 59
     }
    ],
    "answer": 2
   }
  ],
  "teach": true
 },
 {
  "id": "biochem-v-jog-to-lab",
  "subject": "biochem",
  "lecs": [
   "biochem-preanalytical"
  ],
  "title": "A sprint to beat the opening hours",
  "stem": "A 25-year-old man with no complaints has a routine blood test before joining a sports club. Yesterday evening he played a two hour football match. This morning he had a light breakfast, then ran most of the way to the laboratory so as not to miss its opening hours. He says he is nervous about needles, and the nurse needs a second attempt, with the tourniquet on, to find a vein a few minutes after he arrives. His creatine kinase comes back at about three times the upper limit of normal, while his other results are close to normal.",
  "qs": [
   {
    "q": "What best explains his result, and what should he be told?",
    "options": [
     "Stress at the lab raised a muscle enzyme, so repeat it in a calm room",
     "The tourniquet raised a muscle enzyme, so repeat it with a looser one",
     "His exercise raised a muscle enzyme, so repeat it after 12 hours of rest",
     "Not fasting raised a muscle enzyme, so repeat it after an 8 hour fast"
    ],
    "why": "Creatine kinase is a muscle enzyme, and the course shows it multiplied by about 4 after a jog. Even moderate exercise, such as running to the laboratory, changes some results, so the patient must be told to rest 12 hours after physical activity before sampling. Beyond the course, creatine kinase from exercised muscle rises over several hours, so last night's match and this morning's run together fit his result. A rise of this size is far beyond the 10 percent or so that a tourniquet can cause.",
    "notes": [
     "The course links stress to hormones such as prolactin, adrenaline and cortisol, not to the muscle enzyme creatine kinase.",
     "A badly applied tourniquet raises results by up to about 10 percent, far from a rise of this size after exercise.",
     "",
     "His breakfast matters for results such as the lipid profile, which the course says can rise when the fast is not respected. It gives exercise, not meals, as the cause of a large creatine kinase rise."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-preanalytical/32.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 32
     },
     {
      "src": "files/slides/biochem-preanalytical/33.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 33
     },
     {
      "src": "files/slides/biochem-preanalytical/36.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 36
     },
     {
      "src": "files/slides/biochem-preanalytical/35.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 35
     },
     {
      "src": "files/slides/biochem-preanalytical/42.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 42
     }
    ],
    "answer": 2
   }
  ],
  "teach": true
 },
 {
  "id": "biochem-v-ducts-or-bone",
  "subject": "biochem",
  "lecs": [
   "biochem-hepatic",
   "biochem-tutorial-6"
  ],
  "title": "Yellow eyes, itching and dark urine",
  "stem": "A 49-year-old woman has had intermittent abdominal pain for two months, worse after eating, with progressive yellowing of her skin and eyes, itching, dark urine and weight loss. Her total bilirubin is 4.2 mg/dL (0.2 to 1.2), direct bilirubin 2.8 mg/dL (below 0.2) and alkaline phosphatase 320 IU/L (40 to 150). ALT is 45 IU/L (7 to 56) and AST 38 IU/L (below 40).",
  "qs": [
   {
    "q": "Alkaline phosphatase is also made in bone. Which additional result would best confirm that hers comes from the bile ducts?",
    "options": [
     "A raised blood ammonium level",
     "A raised serum lactate dehydrogenase",
     "A raised serum alpha-fetoprotein",
     "A raised gamma-glutamyl transferase"
    ],
    "why": "Conjugated bilirubin and ALP are raised while the transaminases are normal, which is a cholestasis syndrome. GGT is a membrane enzyme whose circulating form is of hepatic origin, and in cholestasis it rises together with ALP, so a raised GGT confirms the biliary origin, as in the tutorial. CT showed a pancreatic head mass with dilated bile and pancreatic ducts.",
    "notes": [
     "Ammonium rises in severe hepatocellular insufficiency or inherited urea cycle defects. It says nothing about where her ALP comes from.",
     "LDH is a cytoplasmic enzyme found in many tissues, so the course limits its value for liver disease. It marks cell damage, not bile retention.",
     "Alpha-fetoprotein is used to screen for hepatocellular carcinoma in cirrhosis or chronic hepatitis. It does not separate liver ALP from bone ALP.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-hepatic/25.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 25
     },
     {
      "src": "files/slides/biochem-hepatic/27.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 27
     },
     {
      "src": "files/slides/biochem-hepatic/30.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 30
     },
     {
      "src": "files/slides/biochem-hepatic/33.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 33
     },
     {
      "src": "files/slides/biochem-hepatic/34.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 34
     },
     {
      "src": "files/slides/biochem-tutorial-6/13.webp",
      "lec": "Tutorial 6: liver and kidney exploration",
      "n": 13
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Type 1 Autoimmune Pancreatitis Masquerading as Pancreatic Head Carcinoma",
   "j": "Agboola AA et al. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10662655"
  },
  "dx": "Type 1 autoimmune pancreatitis with a pancreatic head mass and bile duct stricture, first mistaken for pancreatic cancer. IgG4 was 780 mg/dL, and she improved with a biliary stent and prednisone. Autoimmune pancreatitis is beyond the course."
 },
 {
  "id": "biochem-v-tan-stools-hepatitis",
  "subject": "biochem",
  "lecs": [
   "biochem-hepatic",
   "biochem-tutorial-6"
  ],
  "title": "Tan stools and yellow skin",
  "stem": "A man in his early 30s has had five days of progressive fatigue, flu-like symptoms, subjective fevers, nausea, tan stools and dark urine, and he now has jaundice and scleral icterus. AST is 2238 U/L (5 to 30), ALT 3806 U/L (5 to 30) and alkaline phosphatase 484 U/L (50 to 100). Total bilirubin is 9.20 mg/dL (0.1 to 1.2) with direct bilirubin 7.78 mg/dL (below 0.3), and the INR is 1.54 (0.9 to 1.2).",
  "qs": [
   {
    "q": "Which syndrome dominates his liver tests, and which enzyme is best used to follow it?",
    "options": [
     "Cholestasis, followed with ALP",
     "Cytolysis, followed with ALT",
     "Cytolysis, followed with LDH",
     "Cholestasis, followed with GGT"
    ],
    "why": "His ALT, more than 100 times the upper limit, and his AST, about 75 times, show the significant rise that the course links to acute hepatitis, viral, toxic or ischaemic, so cytolysis dominates. ALT is more liver specific than AST, which is also found in heart and muscle, and the tutorial follows a cytolysis syndrome with repeated ALT. His raised INR fits a lengthened prothrombin time, which the course links to hepatocellular insufficiency or cholestasis. Anti-HAV IgM was positive.",
    "notes": [
     "His ALP is raised about fivefold, but transaminases about 75 to 127 times the upper limit dominate. The course notes that ALP can rise moderately during cytolytic hepatitis.",
     "",
     "Cytolysis is right, but LDH is found in heart, red cells, kidney and muscle as well as liver, so the course limits its use in liver disease.",
     "GGT is a cholestasis marker, and his profile is dominated by a massive transaminase rise, the mark of cytolysis."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-hepatic/20.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 20
     },
     {
      "src": "files/slides/biochem-hepatic/22.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 22
     },
     {
      "src": "files/slides/biochem-hepatic/23.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 23
     },
     {
      "src": "files/slides/biochem-hepatic/24.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 24
     },
     {
      "src": "files/slides/biochem-hepatic/32.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 32
     },
     {
      "src": "files/slides/biochem-tutorial-6/17.webp",
      "lec": "Tutorial 6: liver and kidney exploration",
      "n": 17
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Hepatitis A: A Case Report Example of a Growing Epidemiological Threat",
   "j": "Foster A, Hernandez S. Spartan Medical Research Journal, 2019",
   "pub": "the Spartan Medical Research Journal, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7746049"
  },
  "dx": "Acute hepatitis A, with anti-HAV IgM positive and no gallstones or biliary dilatation on MRCP. New-onset diabetes was also found."
 },
 {
  "id": "biochem-v-enzymes-after-exercise",
  "subject": "biochem",
  "lecs": [
   "biochem-hepatic"
  ],
  "title": "Liver tests that rise after exercise",
  "stem": "A 27-year-old man comes to establish primary care. His raised liver enzymes were first found at age 16, and he reports diffuse muscle aches and mild nausea after strenuous aerobic exercise. His AST is 295 U/l and ALT 100 U/l, while alkaline phosphatase is 55 U/l, total bilirubin 0.6 mg/dl and albumin 4.1 g/dl. He has no muscle tenderness and his strength is normal.",
  "qs": [
   {
    "q": "Where do his raised enzymes most likely come from, and which test supports it?",
    "options": [
     "Skeletal muscle, confirmed by a raised CK",
     "Lysed red cells, confirmed by a fresh sample",
     "Heart muscle, confirmed by a raised troponin",
     "Liver cells, confirmed by a raised GGT"
    ],
    "why": "AST rising far more than ALT, with normal ALP, bilirubin and albumin, fits liver disease poorly. The course says AST is mainly located in heart and muscle and rises on its own in skeletal muscle damage, and his aches follow exercise. Creatine kinase, a muscle enzyme, settled it: it was 11,778 U/l and rose again on an exercise rechallenge. Gene testing found a limb girdle muscular dystrophy, which is beyond the course.",
    "notes": [
     "",
     "Red cells hold about 20 times more AST than plasma, so haemolysis can raise it, but it would not explain years of raised results on separate samples.",
     "AST does rise in myocardial infarction, but his complaints follow exercise and involve his muscles, not his chest, and they recur over years.",
     "GGT marks liver and bile duct disease, but his ALP, bilirubin and albumin are normal and his AST is three times his ALT. The course says AST rises alone mainly in heart and skeletal muscle damage."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-hepatic/20.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 20
     },
     {
      "src": "files/slides/biochem-hepatic/21.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 21
     },
     {
      "src": "files/slides/biochem-hepatic/22.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 22
     },
     {
      "src": "files/slides/biochem-preanalytical/33.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 33
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Elevated Liver Enzymes Indicating a Diagnosis of Limb-Girdle Muscular Dystrophy",
   "j": "Lash T, Kraemer RR. Journal of General Internal Medicine, 2014",
   "pub": "the Journal of General Internal Medicine, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4000340"
  },
  "dx": "Autosomal dominant limb girdle muscular dystrophy type 1C, a caveolinopathy found by gene sequencing. His raised AST and ALT came from muscle, with CK 11,778 U/l."
 },
 {
  "id": "biochem-v-axillary-bruise-baby",
  "subject": "biochem",
  "lecs": [
   "biochem-hepatic"
  ],
  "title": "A bruise in the armpit at four weeks",
  "stem": "A 4-week-old girl born at term and exclusively breastfed is referred for a painful bluish swelling of 10 by 7 cm in her right axilla, with no history of trauma, and ultrasound shows a recent haematoma. She has had clay-coloured, fatty stools since birth. She is pale and only slightly jaundiced, with petechiae on the palate and a liver 4 cm below the costal margin. Blood tests show a severe coagulation disorder, slightly raised liver enzymes and clear hyperbilirubinaemia.",
  "qs": [
   {
    "q": "Which mechanism best links her stools to her bleeding?",
    "options": [
     "Bilirubin missing from her gut stops her flora making vitamin K",
     "Bile acids backing up into her blood stop clotting factors working",
     "Bile acids missing from her gut stop vitamin K being absorbed",
     "Bilirubin backing up into her blood stops clotting factors working"
    ],
    "why": "Pale, fatty stools from birth mean bile is not reaching the gut, a cholestasis. Without bile acids, fats and the fat soluble vitamins A, D, E and K are poorly absorbed, and the course links this to bleeding because vitamin K is needed for coagulation, so the prothrombin time lengthens. Her PT and aPTT normalised with intravenous vitamin K. Biliary atresia, a course cause of conjugated neonatal jaundice, was confirmed.",
    "notes": [
     "Missing bilirubin explains the pale stools, but the course links the bleeding to vitamin K malabsorption from missing bile acids.",
     "Bile acids that flow back into the blood cause itching in the course, not bleeding.",
     "",
     "Conjugated bilirubin flowing back into the blood causes jaundice. The course does not link it to clotting."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-hepatic/26.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 26
     },
     {
      "src": "files/slides/biochem-hepatic/27.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 27
     },
     {
      "src": "files/slides/biochem-hepatic/38.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 38
     },
     {
      "src": "files/slides/biochem-hepatic/42.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 42
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Hemorrhagic Diathesis as the Presenting Symptom of Neonatal Cholestasis",
   "j": "Faverey LC, Vandenplas Y. Pediatric Gastroenterology, Hepatology and Nutrition, 2014",
   "pub": "Pediatric Gastroenterology, Hepatology and Nutrition, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4209325"
  },
  "dx": "Biliary atresia with secondary vitamin K deficiency and an axillary haematoma. Coagulation normalised with intravenous vitamin K, and she had a Kasai operation at 5 weeks, which is beyond the course."
 },
 {
  "id": "biochem-v-tremor-ceruloplasmin",
  "subject": "biochem",
  "lecs": [
   "biochem-hepatic"
  ],
  "title": "A tremor that was not essential",
  "stem": "A 20-year-old woman has had about 12 months of slowed movements and worsening handwriting, with a postural tremor worse on the right, blurred vision, slurred speech and involuntary hand movements, and she was first diagnosed with essential tremor. Her AST is 25 (15 to 41) and ALT 20 (14 to 54), and liver ultrasound shows a normal sized liver with diffuse parenchymal disease. Her serum ceruloplasmin is below 2.00 mg/dL (22.00 to 58.00).",
  "qs": [
   {
    "q": "Which course explanation of her collapsed ceruloplasmin fits her picture best?",
    "options": [
     "An inherited disorder of copper metabolism",
     "Cholestasis blocking its release into the blood",
     "An acute inflammatory reaction consuming it",
     "An intravascular haemolysis consuming it"
    ],
    "why": "Ceruloplasmin is made by the liver to carry copper in the blood. The course gives two causes of a collapsed level: Wilson's disease, a hereditary disorder of copper metabolism with copper building up in tissues, and liver failure, where it is no longer made. A young woman with a progressive movement disorder and a collapsed ceruloplasmin fits Wilson's disease, the inherited copper disorder. Low serum copper, high urine copper and Kayser Fleischer rings confirmed it.",
    "notes": [
     "",
     "The course gives two causes of a collapsed ceruloplasmin, Wilson's disease and liver failure. Cholestasis is not one of them.",
     "Ceruloplasmin is an acute phase protein of inflammation in the course, so inflammation raises it rather than lowering it.",
     "The course ties intravascular haemolysis to a fall in haptoglobin, in the alpha 2 fraction. It gives Wilson's disease and liver failure as the causes of a collapsed ceruloplasmin."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-hepatic/46.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 46
     },
     {
      "src": "files/slides/biochem-hepatic/11.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 11
     },
     {
      "src": "files/slides/biochem-spe/24.webp",
      "lec": "Serum protein electrophoresis",
      "n": 24
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Neurologic Wilson disease: case series on a diagnostic and therapeutic emergency",
   "j": "Porlas RV Jr et al. Dialogues in Clinical Neuroscience, 2018",
   "pub": "Dialogues in Clinical Neuroscience, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6436958"
  },
  "dx": "Neurological Wilson disease, with Kayser Fleischer rings, low serum copper, high 24 hour urine copper and basal ganglia changes on MRI."
 },
 {
  "id": "biochem-v-coma-after-sushi",
  "subject": "biochem",
  "lecs": [
   "biochem-hepatic"
  ],
  "title": "Coma after a holiday of sushi and meat",
  "stem": "A 52-year-old woman who is mostly vegetarian develops fatigue and nausea after eating raw fish, sushi and meat while travelling, then vomiting and confusion. On admission her blood ammonia is 310 µg/dL, with AST 16 IU/L, ALT 20 IU/L, albumin 4.2 g/dL, PT-INR 1.13 and creatinine 0.45 mg/dL. Her consciousness rapidly worsens and she falls into deep coma, and the next morning her ammonia reaches 684 µg/dL. Imaging shows a normal liver with no portosystemic shunt. Two of her cousins died of acute liver failure at age 16.",
  "qs": [
   {
    "q": "Which cause of her hyperammonaemia fits these results best?",
    "options": [
     "A large protein meal simply overwhelming a normal liver",
     "Kidney failure leaving ammonium unexcreted in the urine",
     "Severe hepatocellular insufficiency leaving ammonium unconverted",
     "An inherited lack of an enzyme that turns ammonium into urea"
    ],
    "why": "Ammonium is toxic for the brain, and the liver turns it into urea through the urea cycle. The course gives two main causes of hyperammonaemia: severe hepatic insufficiency, and inherited deficiencies of urea cycle enzymes. Her normal albumin and INR show that liver synthesis is intact, and the protein meal only unmasked the defect. Genetic testing confirmed ornithine transcarbamylase deficiency.",
    "notes": [
     "Dietary protein adds ammonium through intestinal bacteria, but the course gives severe hepatic insufficiency and inherited urea cycle defects as the main causes. A normal urea cycle converts the extra load to urea.",
     "The renal lecture shows the tubules secreting ammonium, but her creatinine of 0.45 mg/dL shows normal kidney function, and the course gives liver failure and urea cycle defects as the main causes.",
     "Severe liver failure is the acquired cause, but her albumin and INR are normal, so her liver cells still synthesise normally.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-hepatic/40.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 40
     },
     {
      "src": "files/slides/biochem-hepatic/10.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 10
     },
     {
      "src": "files/slides/biochem-hepatic/41.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 41
     },
     {
      "src": "files/slides/biochem-hepatic/42.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 42
     },
     {
      "src": "files/slides/biochem-renal/05.webp",
      "lec": "Renal biochemical exploration",
      "n": 5
     },
     {
      "src": "files/slides/biochem-renal/24.webp",
      "lec": "Renal biochemical exploration",
      "n": 24
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Hyperammonemia in a Woman with Late-onset Ornithine Transcarbamylase Deficiency",
   "j": "Koya Y et al. Internal Medicine, 2019",
   "pub": "Internal Medicine, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6478997"
  },
  "dx": "Late-onset ornithine transcarbamylase deficiency, a urea cycle enzyme defect, in a heterozygous woman. Glutamine was high, citrulline low and urinary orotic acid markedly raised, and she recovered with arginine and protein restriction."
 },
 {
  "id": "biochem-v-teen-alp",
  "subject": "biochem",
  "lecs": [
   "biochem-hepatic"
  ],
  "title": "A high ALP at fourteen",
  "stem": "A 14-year-old boy who has grown 9 cm in the past year has blood tests before a school sports programme. He feels well, has had no fractures and takes no medicines. His alkaline phosphatase is above the adult reference range, while his GGT, bilirubin, AST and ALT are all normal.",
  "qs": [
   {
    "q": "What best explains his alkaline phosphatase result?",
    "options": [
     "A physiological bone fraction, needing no further work-up",
     "A liver tumour secreting ALP, needing an alpha-fetoprotein",
     "An intrahepatic cholestasis, needing imaging of the bile ducts",
     "A cytolytic hepatitis, needing repeated ALT measurements"
    ],
    "why": "ALP is a membrane enzyme found mainly in liver and bone. During growth, its serum level is higher in children and adolescents than in adults, because the bone fraction predominates and can reach 90% of the total. In cholestasis GGT rises together with ALP, and here GGT, bilirubin and transaminases are normal, so his result is the bone fraction of a growing adolescent.",
    "notes": [
     "",
     "The course notes that some cancers secrete ALP, but a well adolescent with normal GGT, bilirubin and transaminases fits normal growth far better.",
     "In cholestasis GGT rises together with ALP, and conjugated bilirubin often rises too. His GGT and bilirubin are normal.",
     "Cytolytic hepatitis is shown by raised transaminases, and his AST and ALT are normal."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-hepatic/31.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 31
     },
     {
      "src": "files/slides/biochem-hepatic/30.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 30
     },
     {
      "src": "files/slides/biochem-hepatic/33.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 33
     },
     {
      "src": "files/slides/biochem-hepatic/34.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 34
     },
     {
      "src": "files/slides/biochem-hepatic/32.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 32
     }
    ],
    "answer": 0
   }
  ],
  "teach": true
 },
 {
  "id": "biochem-v-ckd-pth-chain",
  "subject": "biochem",
  "lecs": [
   "biochem-renal"
  ],
  "title": "Weak, pale and losing weight",
  "stem": "A 27-year-old man with long-standing uncontrolled hypertension, who stopped his treatment a year ago, presents with fatigue, weakness, a lip cut that has oozed for a week and 25 to 30 lb of weight loss. His creatinine is above 37 mg/dL and his estimated GFR below 1.5 mL/min/1.73 m², and ultrasound shows increased echogenicity and cortical thinning of both kidneys. His phosphorus is 11.7 mg/dL, his corrected calcium 7 mg/dL and his parathyroid hormone 1,008 pg/mL.",
  "qs": [
   {
    "q": "Which sequence best explains his calcium, phosphorus and PTH?",
    "options": [
     "His kidneys still activate vitamin D, while a parathyroid adenoma raises PTH on its own",
     "His kidneys activate less vitamin D, while a parathyroid adenoma raises PTH on its own",
     "His kidneys activate less vitamin D and retain phosphorus, so calcium falls and PTH rises in response",
     "His kidneys still activate vitamin D, but retained phosphorus lowers calcium and PTH responds"
    ],
    "why": "The normal kidney activates vitamin D, which takes part in the phosphocalcic balance, and this activation fails in renal failure, while the failing kidney also retains phosphorus. In chronic renal failure the course describes calcium falling, phosphorus rising and PTH rising, a secondary hyperparathyroidism with renal osteodystrophy. His estimated GFR below 1.5 mL/min/1.73 m² shows end stage disease.",
    "notes": [
     "His failing kidneys cannot keep activating vitamin D, and the course calls his PTH rise a secondary hyperparathyroidism, a response rather than an autonomous adenoma.",
     "Reduced activation is right, but the course calls the PTH rise of chronic renal failure a secondary hyperparathyroidism, a response to the falling calcium, not an autonomous tumour.",
     "",
     "Retained phosphorus is part of the picture, but the course ties vitamin D activation to the normal kidney, and with a GFR below 1.5 his kidneys can no longer keep activating it."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-renal/04.webp",
      "lec": "Renal biochemical exploration",
      "n": 4
     },
     {
      "src": "files/slides/biochem-renal/11.webp",
      "lec": "Renal biochemical exploration",
      "n": 11
     },
     {
      "src": "files/slides/biochem-renal/16.webp",
      "lec": "Renal biochemical exploration",
      "n": 16
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Extraordinary Creatinine Level: A Case Report",
   "j": "Asif AA et al. Cureus, 2020",
   "pub": "Cureus, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7357312"
  },
  "dx": "Acute on chronic kidney failure from long-standing uncontrolled hypertension, with anion gap metabolic acidosis, hyperphosphataemia, secondary hyperparathyroidism, severe anaemia and uraemic bleeding. He needed emergency haemodialysis, then peritoneal dialysis."
 },
 {
  "id": "biochem-v-ckd-stage-dialysis",
  "subject": "biochem",
  "lecs": [
   "biochem-renal"
  ],
  "title": "A creatinine beyond the analyser",
  "stem": "A 27-year-old man with obesity and hypertension since age 13 comes in pale and lethargic, with a week of oozing from a lip cut. His creatinine is above 37 mg/dL, the highest value the laboratory can report, and his BUN is 228 mg/dL, with bicarbonate 9 mmol/L and haemoglobin 4.7 g/dL. His estimated GFR is below 1.5 mL/min/1.73 m².",
  "qs": [
   {
    "q": "According to the lecture, below what creatinine clearance can the kidney no longer ensure blood homeostasis, so that haemodialysis or transplantation is needed?",
    "options": [
     "Below 2 mL/min",
     "Below 20 mL/min",
     "Below 5 mL/min",
     "Below 10 mL/min"
    ],
    "why": "Glomerular filtration rate is the best overall index of kidney function, and the renal lecture grades chronic renal failure by creatinine clearance: moderate 50 to 70, significant 20 to 50, severe 20 to 5 mL/min. Below 5 mL/min the kidney can no longer ensure blood homeostasis, and haemodialysis or renal transplantation is needed. His GFR below 1.5 is far under that threshold. He had emergency haemodialysis and later moved to peritoneal dialysis. The tutorial names the grades differently, so this question follows the lecture.",
    "notes": [
     "The lecture sets the threshold higher, at 5 mL/min. Any clearance below 5 mL/min already needs haemodialysis or transplantation.",
     "At 20 mL/min the lecture places the border between significant and severe failure. Severe failure, 20 to 5 mL/min, brings most biological disorders, but the kidney still ensures homeostasis.",
     "",
     "A clearance of 10 mL/min lies within the lecture's severe failure, 20 to 5 mL/min, where most biological disorders are present but homeostasis is still ensured."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-renal/18.webp",
      "lec": "Renal biochemical exploration",
      "n": 18
     },
     {
      "src": "files/slides/biochem-renal/21.webp",
      "lec": "Renal biochemical exploration",
      "n": 21
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Extraordinary Creatinine Level: A Case Report",
   "j": "Asif AA et al. Cureus, 2020",
   "pub": "Cureus, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7357312"
  },
  "dx": "Acute on chronic kidney failure from long-standing uncontrolled hypertension, with anion gap metabolic acidosis, hyperphosphataemia, secondary hyperparathyroidism, severe anaemia and uraemic bleeding. He needed emergency haemodialysis, then peritoneal dialysis."
 },
 {
  "id": "biochem-v-cystatin-centenarian",
  "subject": "biochem",
  "lecs": [
   "biochem-renal"
  ],
  "title": "A normal creatinine at 102",
  "stem": "A 102-year-old woman with peripheral artery disease takes part in a study of kidney function in older adults. She is 156 cm tall and weighs 42 kg, a BMI of 17 kg/m². Her serum creatinine is 0.45 mg/dl, within the normal range, but her cystatin C is 1.55 mg/l, above the study's upper limit of 0.96 mg/l. Her albumin is 30.2 g/l.",
  "qs": [
   {
    "q": "Which marker better reflects her glomerular filtration, and why?",
    "options": [
     "Cystatin C, because it depends far less on muscle mass",
     "Creatinine, because it is the routine first line test",
     "Creatinine, because it depends little on protein intake",
     "Cystatin C, because it is cheaper and used routinely"
    ],
    "why": "Creatinine comes from muscle creatine and reflects muscle mass, so in a very old, very thin woman it stays low even when filtration falls. The course calls cystatin C a more accurate marker, less influenced by age, sex and muscle mass, and useful in elderly or malnourished subjects. Her cystatin based or combined estimates were 34 to 53 mL/min/1.73 m², against 76 to 128 from creatinine based equations.",
    "notes": [
     "",
     "Creatinine is the routine first line test, but the course names low muscle mass and old age as the situations where cystatin C is more useful.",
     "Creatinine depends far less on protein intake than urea, but it reflects muscle mass. In a 42 kg woman of 102, a normal creatinine can hide a reduced filtration.",
     "Cystatin C costs more than creatinine and is used only as a second intention test, so cost is not its advantage."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-renal/05.webp",
      "lec": "Renal biochemical exploration",
      "n": 5
     },
     {
      "src": "files/slides/biochem-renal/07.webp",
      "lec": "Renal biochemical exploration",
      "n": 7
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Two elderly patients with normal creatinine and elevated cystatin C: a case report",
   "j": "Loesment-Wendelmuth A et al. BMC Nephrology, 2017",
   "pub": "BMC Nephrology, 2017",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5351264"
  },
  "dx": "Normal creatinine with raised cystatin C in a very old, underweight woman, so creatinine based equations overestimated her kidney function. Her estimates ranged from 34 to 128 mL/min/1.73 m² depending on the equation, and no measured GFR was done."
 },
 {
  "id": "biochem-v-potassium-heart-block",
  "subject": "biochem",
  "lecs": [
   "biochem-renal"
  ],
  "title": "A heart rate of 22 after heart surgery",
  "stem": "A 69-year-old woman with insulin-treated diabetes, discharged 7 days earlier after coronary bypass and mitral valve repair, is found barely responsive on her floor. Her heart rate is 22 per minute and her blood pressure 40/20 mm Hg, and in the emergency department her ECG shows a third-degree AV block. A venous blood gas shows potassium 9.0 mEq/L, pH 7.019, lactate 13.9 mEq/L and glucose 691 mg/dL, and her creatinine is 2.01 mg/dL with acute kidney injury.",
  "qs": [
   {
    "q": "How does the course explain a potassium this high in acute renal failure?",
    "options": [
     "Failing kidneys stop making erythropoietin, so fragile red cells release potassium",
     "Failing kidneys stop activating vitamin D, which lets potassium leave the cells",
     "Failing kidneys cannot excrete potassium, and low pressure shifts it out of cells",
     "Failing kidneys cannot excrete potassium, and acidosis shifts it out of cells"
    ],
    "why": "Hyperkalaemia is common in acute renal failure because the kidney can no longer excrete potassium, and the course adds that potassium leaves the cells under the influence of acidosis, here a pH of 7.019. Above 6.5 mmol/L the vital prognosis is engaged, and her 9.0 mEq/L, the same as 9.0 mmol/L, caused a near fatal heart block. Beyond the course: infection and several drugs contributed, and she recovered with calcium, insulin, bicarbonate and temporary pacing.",
    "notes": [
     "Erythropoietin regulates red cell production. The course explains hyperkalaemia in renal failure by failed excretion and acidosis, not by red cell lysis.",
     "The kidney activates vitamin D for the phosphocalcic balance. The course does not link it to potassium, which it ties to failed excretion and acidosis.",
     "The course does not give low blood pressure as the driver. Potassium leaves the cells under the influence of acidosis, and her pH of 7.019 shows a marked acidosis.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-renal/09.webp",
      "lec": "Renal biochemical exploration",
      "n": 9
     },
     {
      "src": "files/slides/biochem-renal/10.webp",
      "lec": "Renal biochemical exploration",
      "n": 10
     },
     {
      "src": "files/slides/biochem-renal/04.webp",
      "lec": "Renal biochemical exploration",
      "n": 4
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Hyperkalemia: A persisting risk. A case report and update on current management",
   "j": "Schnaubelt S et al. Clinical Case Reports, 2020",
   "pub": "Clinical Case Reports, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7495804"
  },
  "dx": "Severe hyperkalaemia with bradycardia and complete heart block, with lactic acidosis, diabetic ketoacidosis and cardiorenal acute kidney injury, triggered by erysipelas and polypharmacy. She was discharged after two weeks without deficits."
 },
 {
  "id": "biochem-v-polyuria-restriction",
  "subject": "biochem",
  "lecs": [
   "biochem-renal"
  ],
  "title": "Thirsty for three months",
  "stem": "A 41-year-old man with hypertension has had dry mouth, heavy water drinking and large urine volumes for 3 months, with a maximum urine output of 8000 ml per day. His serum sodium is 147.79 mmol/L (137 to 147) and his urine specific gravity is low at 1.005. When his fluids are restricted his urine output does not fall, but after desmopressin, a synthetic ADH, it falls clearly and his urine osmolality rises.",
  "qs": [
   {
    "q": "What urine osmolality does the course expect in a normal subject after water restriction, and which course cause of polyuria fits him?",
    "options": [
     "Close to 100 mOsm/kg, and polyuria from chronic kidney failure",
     "Close to 100 mOsm/kg, and polyuria from ADH dysfunction",
     "Above 800 mOsm/kg, and polyuria from ADH dysfunction",
     "Above 800 mOsm/kg, and polyuria from chronic kidney failure"
    ],
    "why": "More than 2.5 litres a day is polyuria, and the course lists acute and chronic renal failure and diabetes insipidus, an ADH dysfunction, as its main causes. After overnight water restriction normal urine should exceed 800 mOsm/kg, and his output did not even fall. Desmopressin, a synthetic ADH, corrected it, so his kidneys can respond and the defect lies in ADH. His ADH was below 1.4 pmol/L.",
    "notes": [
     "Close to 100 mOsm/kg belongs to the dilution test, and his clear response to desmopressin, a synthetic ADH, points to ADH rather than to failing kidneys.",
     "Close to 100 mOsm/kg is the target of the dilution test after a water load. After water restriction a normal kidney concentrates urine above 800 mOsm/kg.",
     "",
     "Above 800 mOsm/kg is right, but his kidneys responded to desmopressin, a synthetic ADH, which points to a lack of ADH rather than failing kidneys."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-renal/12.webp",
      "lec": "Renal biochemical exploration",
      "n": 12
     },
     {
      "src": "files/slides/biochem-renal/23.webp",
      "lec": "Renal biochemical exploration",
      "n": 23
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Rapid-onset hypernatremia induced by central diabetes insipidus leading to osmotic demyelination syndrome: a case report",
   "j": "Zhang Y et al. Frontiers in Medicine, 2025",
   "pub": "Frontiers in Medicine, 2025",
   "u": "https://www.frontiersin.org/journals/medicine/articles/10.3389/fmed.2025.1498731/full"
  },
  "dx": "Central diabetes insipidus with a thickened pituitary stalk, complicated by rapid-onset hypernatraemia and osmotic demyelination syndrome. He recovered with controlled sodium correction and desmopressin."
 },
 {
  "id": "biochem-v-standing-proteinuria",
  "subject": "biochem",
  "lecs": [
   "biochem-renal"
  ],
  "title": "Protein in the urine of a waiter",
  "stem": "A 22-year-old waiter who stands for long hours at work has a urine dipstick positive for protein at a routine work check-up. He feels well and his blood pressure is normal. Two 24-hour urine protein measurements on different days are moderately raised after a long working day and back within the physiological range after a day of rest. His kidney ultrasound, creatinine and urine sediment are normal.",
  "qs": [
   {
    "q": "How should his proteinuria be classified, and why?",
    "options": [
     "Microalbuminuria, because a small loss marks early glomerular damage",
     "Pathological, because it was confirmed by a 24-hour assay",
     "Functional, as it is moderate, intermittent and tied to standing",
     "Physiological, because it returns to normal after a day of rest"
    ],
    "why": "The course separates physiological proteinuria, 50 to 150 mg per 24 hours, from functional and pathological proteinuria. Functional proteinuria is a moderate, intermittent rise with no renal lesion, caused by prolonged standing, heavy effort or hypertension. Pathological proteinuria is above 150 mg per 24 hours and permanent. A dipstick only screens, and the 24-hour assay confirms and quantifies.",
    "notes": [
     "Microalbuminuria is a urinary albumin of 30 to 300 mg per 24 hours that predicts nephropathy, for example in diabetes. His protein loss is intermittent, follows standing and comes with no kidney lesion.",
     "Pathological proteinuria is above 150 mg per 24 hours and permanent. His returns to the physiological range on rest days.",
     "",
     "Physiological proteinuria stays within 50 to 150 mg per 24 hours at all times. His rises above it on working days."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-renal/13.webp",
      "lec": "Renal biochemical exploration",
      "n": 13
     },
     {
      "src": "files/slides/biochem-renal/14.webp",
      "lec": "Renal biochemical exploration",
      "n": 14
     }
    ],
    "answer": 2
   }
  ],
  "teach": true
 },
 {
  "id": "biochem-v-leaning-forward-troponin",
  "subject": "biochem",
  "lecs": [
   "biochem-cardiac"
  ],
  "title": "Pain eased by leaning forward",
  "stem": "A 24-year-old man had a flu-like illness 10 days ago. He now has six hours of severe stabbing retrosternal pain that began in his sleep, worse lying flat and eased by sitting up or leaning forward, and a mild apical rub is heard. His ECG shows widespread concave ST elevation with some PR depression. Troponin I is 13,564 ng/L at 0 h and 15,129 ng/L at 3 h (below 19.8 ng/L). Cardiac MRI later shows subepicardial and mid-wall late gadolinium enhancement with normal ventricular function, and the team decides that coronary angiography is not needed.",
  "qs": [
   {
    "q": "How does the course explain his very high troponin?",
    "options": [
     "Troponin I is the same in heart and skeletal muscle, so his muscles released it",
     "Troponins rise in a viral illness, as the acute phase proteins do",
     "An inflammatory attack on the myocardium releases cardiac troponin",
     "Troponin C from his chest wall muscles was counted as cardiac troponin"
    ],
    "why": "Troponins are structural proteins of the myocyte contractile system, and cardiac troponin I is a myocardium specific isoform, so his result reflects heart muscle damage. The course lists troponin rises outside acute coronary syndrome, in non-ischaemic attacks of the myocardium such as myocarditis and in other heart diseases such as pericarditis. His positional pain, rub and MRI pattern fit myopericarditis after a viral illness, and MRI excluded ischaemic heart disease.",
    "notes": [
     "Troponin I has three tissue specific isoforms, and cardiac troponin I is specific to the myocardium.",
     "Troponins are structural proteins of the heart muscle, not acute phase proteins. The acute phase marker of the cardiac lecture is CRP, made by the liver.",
     "",
     "Troponin C is a single isoform shared by all striated muscles, so the course says it is of no interest in cardiology. His test measured troponin I."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-cardiac/07.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 7
     },
     {
      "src": "files/slides/biochem-cardiac/04.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 4
     },
     {
      "src": "files/slides/biochem-cardiac/11.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 11
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "A Young Male Presenting With Chest Pain, Elevated Troponin Levels, and a Clinical Dilemma: A Case Report",
   "j": "Omodara AB et al. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10783203"
  },
  "dx": "Myopericarditis after a viral illness, with subepicardial and mid-wall late gadolinium enhancement on cardiac MRI and normal ventricular function. He was treated with colchicine and a high dose NSAID."
 },
 {
  "id": "biochem-v-early-negative-troponin",
  "subject": "biochem",
  "lecs": [
   "biochem-cardiac"
  ],
  "title": "A short pain after standing up",
  "stem": "An 82-year-old woman has sudden epigastric and back pain after standing up and taking a few steps, and after 2 minutes of pain she calls an ambulance, which takes her straight to the emergency department. Her symptoms are still present and her blood pressure is 197/92 mmHg, but her ECG, echocardiogram and contrast CT show no obvious abnormality. Blood drawn in the emergency department shows a high-sensitivity troponin below the detection limit, under 10.0 pg/mL, and a CK-MB below 1.0 ng/mL. Her symptoms improve and she is discharged with an analgesic.",
  "qs": [
   {
    "q": "Why was her troponin undetectable, and what should have been done?",
    "options": [
     "It excluded heart damage, so other causes of her pain had to be sought",
     "It was drawn too early, so troponin should be repeated hours later",
     "It needed an older marker, so myoglobin should have been added at once",
     "It reflected an assay error, so a repeat should go to another laboratory"
    ],
    "why": "With the hypersensitive test, troponin rises about 2 hours after the pain, and about 4 hours with the classic test, with a peak around the 14th hour. The authors judged that the time from onset to sampling was too short for the high-sensitivity troponin to rise, and that the ECG and troponin should have been repeated a few hours later. Recalled the next day after a radiologist reviewed her CT, her troponin was 25,098 pg/mL, and angiography showed a complete occlusion of the left anterior descending artery.",
    "notes": [
     "A negative result soon after the pain cannot exclude infarction, because even the hypersensitive test becomes positive only about 2 hours after the pain.",
     "",
     "The course says myoglobin and the other old markers are not specific for infarction, which is why troponin replaced them.",
     "Troponin assays are not standardised, so the course advises following a patient in the same laboratory rather than changing laboratory."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-cardiac/06.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 6
     },
     {
      "src": "files/slides/biochem-cardiac/08.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 8
     },
     {
      "src": "files/slides/biochem-cardiac/05.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 5
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "A Case of Acute Non-ST Elevation Myocardial Infarction Later Revealed by Contrast-Enhanced Computed Tomography",
   "j": "Miyamoto K et al. American Journal of Case Reports, 2022",
   "pub": "the American Journal of Case Reports, 2022",
   "u": "https://doi.org/10.12659/AJCR.936891"
  },
  "dx": "Acute non-ST elevation myocardial infarction from a complete occlusion of the left anterior descending artery, first missed and later suspected on the arrival CT. She was treated with angioplasty and discharged a week later."
 },
 {
  "id": "biochem-v-ntprobnp-kidneys",
  "subject": "biochem",
  "lecs": [
   "biochem-cardiac"
  ],
  "title": "Breathless at 21",
  "stem": "A 21-year-old man has had four months of worsening breathlessness on exertion, orthopnoea, weight loss and malaise, with abdominal swelling. His NT-proBNP is 34,810 ng/L and his troponin T 398 ng/L. His creatinine is 580 µmol/L with an eGFR of 11 mL/min, from severe bilateral hydronephrosis, and echocardiography shows a dilated left ventricle with an ejection fraction of 11%.",
  "qs": [
   {
    "q": "What does the course say limits how his natriuretic peptide is read, and how should it be followed?",
    "options": [
     "His kidney failure also raises these peptides, and BNP and NT-proBNP can be swapped between tests",
     "His young age raises these peptides, and one peptide should be followed in one laboratory",
     "His kidney failure also raises these peptides, and one peptide should be followed in one laboratory",
     "His young age raises these peptides, and BNP and NT-proBNP can be swapped between tests"
    ],
    "why": "BNP and NT-proBNP both come from proBNP, mainly from cardiomyocytes, and rise in heart failure, but the course adds that they also rise in other conditions such as renal insufficiency, so his very high value is less specific for the heart. When following a patient, the course says to always measure the same natriuretic peptide, BNP or NT-proBNP, in the same laboratory.",
    "notes": [
     "Kidney failure is right, but the course says to always follow the same peptide in the same laboratory, not to switch between them.",
     "Natriuretic peptides rise physiologically with age and in women, so a young man is not expected to have raised values for that reason.",
     "",
     "Youth does not raise natriuretic peptides, which rise with age, and the course says to keep the same peptide in the same laboratory."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-cardiac/09.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 9
     },
     {
      "src": "files/slides/biochem-cardiac/10.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 10
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Energy drink-induced cardiomyopathy",
   "j": "Fisk G et al. BMJ Case Reports, 2021",
   "pub": "BMJ Case Reports, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8055125"
  },
  "dx": "Non-ischaemic dilated cardiomyopathy attributed to heavy energy drink consumption, with biventricular thrombi, plus chronic obstructive uropathy needing nephrostomies and temporary dialysis. His ejection fraction recovered to 51% at nine months."
 },
 {
  "id": "biochem-v-crp-after-infection",
  "subject": "biochem",
  "lecs": [
   "biochem-cardiac"
  ],
  "title": "A CRP that never quite settled",
  "stem": "A 55-year-old man had a chest infection that was treated and fully resolved more than two months ago. At a routine check-up he feels well. An ultrasensitive CRP assay finds a CRP between 6 and 10 mg/l, and the same low value is found again a month later.",
  "qs": [
   {
    "q": "How should this persistent low CRP be interpreted?",
    "options": [
     "As the residue of his treated infection",
     "As a normal value needing no further thought",
     "As a marker of his cardiovascular risk",
     "As an early sign of a new acute infection"
    ],
    "why": "CRP is an acute phase protein made by the liver under interleukin 6, and after an inflammatory episode it returns to normal, below 6 mg/l, within about a week. A low CRP that persists, below 10 mg/l, beyond the end of an inflammatory reaction reflects dull, persistent inflammation and is read as a cardiovascular risk. Only the ultrasensitive assay measures such low values precisely, and their exact level grades the risk.",
    "notes": [
     "CRP rises 6 to 7 hours after inflammation starts, peaks at 48 to 72 hours and returns to normal after about a week. Two months after a resolved infection, that infection no longer explains it.",
     "A normal CRP is below 6 mg/l after inflammation settles. A persistent value between 6 and 10 mg/l is a prognostic marker worth knowing.",
     "",
     "In an acute inflammation CRP rises 6 to 7 hours after the start, peaks at 48 to 72 hours and returns to normal after about a week. A value unchanged a month apart does not follow this acute course."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-cardiac/11.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 11
     },
     {
      "src": "files/slides/biochem-cardiac/12.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 12
     },
     {
      "src": "files/slides/biochem-cardiac/04.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 4
     }
    ],
    "answer": 2
   }
  ],
  "teach": true
 },
 {
  "id": "biochem-v-paraprotein-next-step",
  "subject": "biochem",
  "lecs": [
   "biochem-spe",
   "biochem-tutorial-4"
  ],
  "title": "Headache, weight loss and a high protein",
  "stem": "A 47-year-old woman is referred for headache, a 5 kg weight loss over four months and recurrent mild anaemia, with haemoglobin 6.7 mmol/L (7.4 to 9.9). Her sedimentation rate is 43 mm/h (1 to 20), total plasma protein 87 g/L (57 to 82) and total calcium 2.90 mmol/L (2.18 to 2.60). Protein electrophoresis reveals a monoclonal paraprotein at 32 g/L.",
  "qs": [
   {
    "q": "Which test identifies this protein, and which disease does her picture make the course suspect?",
    "options": [
     "A CRP assay, with multiple myeloma suspected",
     "A CRP assay, with an inflammatory syndrome suspected",
     "Immunofixation, with an inflammatory syndrome suspected",
     "Immunofixation, with multiple myeloma suspected"
    ],
    "why": "A monoclonal gammopathy can be malignant, like multiple myeloma, and unexplained high protein, a raised sedimentation rate and hypercalcaemia are among the course reasons to request a PEP and suspect it. PEP cannot tell which immunoglobulin is in excess, so immunofixation follows, and the type matters because diseases and treatments differ. Here it was IgG kappa. Beyond the course: her ionised calcium was normal, because the paraprotein bound calcium.",
    "notes": [
     "Myeloma is the right suspicion, but a CRP assay only checks whether a gamma peak is CRP. Immunofixation types the immunoglobulin.",
     "Inflammation raises alpha 1 and alpha 2 globulins, and a CRP assay cannot type a monoclonal immunoglobulin.",
     "Immunofixation is right, but a monoclonal protein with high protein, a raised sedimentation rate and hypercalcaemia points to myeloma. An inflammatory syndrome raises the alpha 1 and alpha 2 fractions.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-spe/27.webp",
      "lec": "Serum protein electrophoresis",
      "n": 27
     },
     {
      "src": "files/slides/biochem-spe/28.webp",
      "lec": "Serum protein electrophoresis",
      "n": 28
     },
     {
      "src": "files/slides/biochem-spe/29.webp",
      "lec": "Serum protein electrophoresis",
      "n": 29
     },
     {
      "src": "files/slides/biochem-spe/30.webp",
      "lec": "Serum protein electrophoresis",
      "n": 30
     },
     {
      "src": "files/slides/biochem-spe/18.webp",
      "lec": "Serum protein electrophoresis",
      "n": 18
     },
     {
      "src": "files/slides/biochem-spe/23.webp",
      "lec": "Serum protein electrophoresis",
      "n": 23
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Hematologists/Physicians Need to Be Aware of Pseudohypercalcemia in Monoclonal Gammopathy: Lessons from a Case Report",
   "j": "Mennens SFBJ et al. Case Reports in Hematology, 2024",
   "pub": "Case Reports in Hematology, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11347025"
  },
  "dx": "Smouldering multiple myeloma with an IgG kappa paraprotein and about 50% marrow plasma cells, with pseudohypercalcaemia from calcium binding by the paraprotein. She was later treated for myeloma."
 },
 {
  "id": "biochem-v-fading-albumin-split",
  "subject": "biochem",
  "lecs": [
   "biochem-spe"
  ],
  "title": "An extra peak beside the albumin",
  "stem": "A 44-year-old woman has 4+ proteinuria on a dipstick at a routine check-up, with a spot urine protein to creatinine ratio of 5995 mg/g (0 to 150). Her serum albumin is 22 g/L (35 to 48), total protein 45 g/L (66 to 83) and total cholesterol 647 mg/dL (110 to 200). Capillary electrophoresis shows an extra sharp peak between the albumin and alpha 1 bands, and on a repeat test it is still present but less prominent.",
  "qs": [
   {
    "q": "How should the extra peak be interpreted?",
    "options": [
     "A hereditary bisalbumin, two forms of albumin in her blood",
     "Haemoglobin from a haemolysed sample, read as an extra band",
     "An acquired bisalbumin, two forms of albumin in her blood",
     "A monoclonal immunoglobulin, needing immunofixation"
    ],
    "why": "A split albumin peak is a bisalbuminaemia, two albumins of different structure in the blood. The course says the hereditary form is permanent on every PEP with no clinical consequence, while the acquired form appears only temporarily, for example with beta-lactams in renal insufficiency. Her peak was already fading on the repeat test, in a nephrotic syndrome, so the authors called it a transient bisalbuminaemia. They found no causative drug in their patients and suspected the nephrotic syndrome itself.",
    "notes": [
     "The course says hereditary bisalbuminaemia is permanent, present on all the PEPs. A peak that is already less prominent on a repeat test points to an acquired form.",
     "The course says haemoglobin from a haemolysed sample shows as an extra band that splits the alpha 2 globulin fraction, not the albumin peak.",
     "",
     "A monoclonal immunoglobulin gives a narrow peak in the gamma globulin zone, not beside the albumin band. Immunofixation was negative here."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-spe/21.webp",
      "lec": "Serum protein electrophoresis",
      "n": 21
     },
     {
      "src": "files/slides/biochem-spe/22.webp",
      "lec": "Serum protein electrophoresis",
      "n": 22
     },
     {
      "src": "files/slides/biochem-spe/27.webp",
      "lec": "Serum protein electrophoresis",
      "n": 27
     },
     {
      "src": "files/slides/biochem-spe/19.webp",
      "lec": "Serum protein electrophoresis",
      "n": 19
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Stepwise Interpretation of Albumin Fraction Abnormalities on Serum Protein Capillary Electrophoresis in Nephrotic Syndrome: A Case Series",
   "j": "Yurt EF et al. Iranian Journal of Kidney Diseases, 2026",
   "pub": "the Iranian Journal of Kidney Diseases, 2026",
   "u": "https://ijkd.org/index.php/ijkd/article/view/9386"
  },
  "dx": "Nephrotic syndrome with a transient bisalbuminaemia on capillary electrophoresis. Serum and urine immunofixation were negative, and the exact mechanism was unclear."
 },
 {
  "id": "biochem-v-cough-low-gamma",
  "subject": "biochem",
  "lecs": [
   "biochem-spe",
   "biochem-tutorial-4"
  ],
  "title": "Nineteen years of diarrhoea and cough",
  "stem": "A 38-year-old man has had intermittent diarrhoea for about 19 years and a daily productive cough, sometimes with streaks of blood, with respiratory episodes lasting 1 to 3 weeks that are often treated with antibiotics. Tuberculosis has been ruled out. Serum protein electrophoresis shows a gamma globulin fraction of 0.15 g/dL (0.6 to 2) with an albumin of 3.69 g/dL (3 to 5).",
  "qs": [
   {
    "q": "What does his electrophoresis point to?",
    "options": [
     "A failure of antibody production, explaining his repeated infections",
     "A loss of proteins through his gut, draining the gamma globulins with it",
     "A physiologically low gamma level, which is expected at his age",
     "A consumption of complement by infection, lowering the gamma band"
    ],
    "why": "The gamma fraction holds the immunoglobulins, made by lymphoid tissue. Recurrent infections, especially bacterial, are a course reason to request a PEP, because they raise the suspicion of an immune deficiency, which shows as hypogammaglobulinaemia. His albumin is normal, so the fall is selective. His IgG, IgA and IgM were all low, and he had common variable immunodeficiency, a primary immune deficiency.",
    "notes": [
     "",
     "A general protein loss would lower albumin too, as in malnutrition or renal leak. His albumin is normal while only the gamma fraction collapses.",
     "Gamma globulins are physiologically low in infants and the elderly. At 38, a level this low is abnormal.",
     "Complement C3 consumption during infection lowers the beta globulin fraction, not the gamma fraction."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-spe/26.webp",
      "lec": "Serum protein electrophoresis",
      "n": 26
     },
     {
      "src": "files/slides/biochem-spe/30.webp",
      "lec": "Serum protein electrophoresis",
      "n": 30
     },
     {
      "src": "files/slides/biochem-spe/03.webp",
      "lec": "Serum protein electrophoresis",
      "n": 3
     },
     {
      "src": "files/slides/biochem-spe/25.webp",
      "lec": "Serum protein electrophoresis",
      "n": 25
     },
     {
      "src": "files/slides/biochem-spe/16.webp",
      "lec": "Serum protein electrophoresis",
      "n": 16
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Are we forgetting to carry out serum protein electrophoresis as part of diagnosis workup?",
   "j": "Marcondes MB et al. BMC Gastroenterology, 2022",
   "pub": "BMC Gastroenterology, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9441081"
  },
  "dx": "Common variable immunodeficiency, with low IgG, IgA and IgM, diagnosed after electrophoresis. He later developed a gastric adenocarcinoma, which is beyond the course."
 },
 {
  "id": "biochem-v-flat-alpha1",
  "subject": "biochem",
  "lecs": [
   "biochem-spe",
   "biochem-tutorial-4"
  ],
  "title": "COPD in a woman who never smoked",
  "stem": "A 44-year-old woman of Turkish origin who has never smoked has severe breathlessness. She was diagnosed with COPD 9 years ago, and her lung function shows severe obstruction. Capillary electrophoresis shows a marked decrease in the alpha 1 globulin band, 0.18 g/dL or 2.6% of total protein, while her ALT, AST, GGT and alkaline phosphatase are normal and liver ultrasound shows no liver disease.",
  "qs": [
   {
    "q": "Which protein most likely explains her low alpha 1 band, and why?",
    "options": [
     "Alpha-1 antitrypsin, lowered by an acute inflammation",
     "Alpha-1 glycoprotein, lowered by a congenital deficiency",
     "Alpha-1 antitrypsin, lowered by a congenital deficiency",
     "Alpha-1 glycoprotein, lowered by an acute inflammation"
    ],
    "why": "Alpha-1 antitrypsin and alpha-1 glycoprotein migrate in the alpha 1 zone. The course explains a decreased alpha 1 fraction by a congenital alpha-1 antitrypsin deficiency, or by the general causes of low serum protein such as malnutrition, hepatocellular insufficiency or renal leak, which her normal liver tests do not suggest. Her alpha-1 antitrypsin was below 25 mg/dL (120 to 200), from a homozygous null mutation. Her lung disease, and the fact that null variants do not build up in the liver, are beyond the course.",
    "notes": [
     "Alpha-1 antitrypsin is the right protein, but the course says an acute inflammatory syndrome increases the alpha 1 fraction rather than lowering it.",
     "Alpha-1 glycoprotein also migrates in the alpha 1 zone, but the course names alpha-1 antitrypsin deficiency as the congenital cause of a decreased alpha 1 fraction.",
     "",
     "The course says an acute inflammatory syndrome increases the alpha 1 fraction, and it names alpha-1 antitrypsin as the protein of the congenital deficiency."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-spe/23.webp",
      "lec": "Serum protein electrophoresis",
      "n": 23
     },
     {
      "src": "files/slides/biochem-tutorial-4/03.webp",
      "lec": "Tutorial 4: serum proteins",
      "n": 3
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Identification of a novel SERPINA-1 mutation causing alpha-1 antitrypsin deficiency in a patient with severe bronchiectasis and pulmonary embolism",
   "j": "Milger K et al. International Journal of COPD, 2015",
   "pub": "the International Journal of COPD, 2015",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4428364"
  },
  "dx": "Severe alpha-1 antitrypsin deficiency from a new homozygous null mutation, presenting with severe cystic bronchiectasis rather than emphysema, with no sign of liver disease. The lung disease and genetics are beyond the course."
 },
 {
  "id": "biochem-v-nephrotic-alpha2",
  "subject": "biochem",
  "lecs": [
   "biochem-spe"
  ],
  "title": "Swollen legs and foamy urine",
  "stem": "A 30-year-old man has had swollen legs and foamy urine for three weeks. His 24-hour urine shows massive proteinuria and his serum total protein is very low. Serum protein electrophoresis shows a severe fall in the albumin fraction, a large increase in the alpha 2 globulin fraction and a normal alpha 1 fraction.",
  "qs": [
   {
    "q": "Which syndrome does this profile point to, and which protein raises the alpha 2 band?",
    "options": [
     "Nephrotic syndrome, with a rise in alpha-2 macroglobulin",
     "Nephrotic syndrome, with a rise in transferrin",
     "Acute inflammation, with a rise in alpha-2 macroglobulin",
     "Acute inflammation, with a rise in transferrin"
    ],
    "why": "Massive proteinuria with a very low albumin is a nephrotic syndrome, a glomerular lesion letting proteins pass into the urine. On PEP the course shows a collapsed albumin with a large alpha 2 band from increased alpha-2 macroglobulin. An inflammatory syndrome also raises alpha 2, but usually together with alpha 1, which is normal here.",
    "notes": [
     "",
     "Nephrotic syndrome is right, but transferrin migrates in the beta zone, not the alpha 2 zone. The course attributes the alpha 2 rise to alpha-2 macroglobulin.",
     "Acute inflammation raises alpha 2 together with alpha 1, which is normal here, and it does not cause massive proteinuria.",
     "Transferrin migrates in the beta zone, not the alpha 2 zone, and an inflammatory syndrome raises alpha 2 together with alpha 1, which is normal here. It does not explain massive proteinuria with a collapsed albumin either."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-spe/22.webp",
      "lec": "Serum protein electrophoresis",
      "n": 22
     },
     {
      "src": "files/slides/biochem-spe/24.webp",
      "lec": "Serum protein electrophoresis",
      "n": 24
     },
     {
      "src": "files/slides/biochem-spe/23.webp",
      "lec": "Serum protein electrophoresis",
      "n": 23
     },
     {
      "src": "files/slides/biochem-tutorial-4/03.webp",
      "lec": "Tutorial 4: serum proteins",
      "n": 3
     }
    ],
    "answer": 0
   }
  ],
  "teach": true
 }
]);
