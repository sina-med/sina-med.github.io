/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "mix07-amiodarone-storm",
  "subject": "firstaid",
  "lecs": [
   "fa-endocrine",
   "biochem-thyroid"
  ],
  "title": "Fever and confusion after years on a heart drug",
  "stem": "A 52-year-old bedridden woman with Friedreich ataxia, a cardiomyopathy and atrial fibrillation has taken amiodarone 200 mg a day for four years. She presents with low-grade fever, palpitations, swelling of the face and limbs and an altered sensorium. Her temperature is 99.8°F, heart rate 112/min and blood pressure 86/49 mmHg. TSH is 0.11 uIU/mL, reference 0.35 to 5.5, and free T4 is 2.44 ng/dL, reference 0.9 to 2.3. The team gives a single dose of methimazole.",
  "qs": [
   {
    "q": "Which pair gives the feature of her drug that the thyroid biochemistry lecture links to hyperthyroidism, and what the methimazole was given to do?",
    "options": [
     "Amiodarone mimics TSH on its receptor, and methimazole blocks the synthesis of new thyroid hormone",
     "Amiodarone carries iodine in its structure, and methimazole blocks the synthesis of new thyroid hormone",
     "Amiodarone carries iodine in its structure, and methimazole blocks the conversion of T4 into T3 in tissues",
     "Amiodarone mimics TSH on its receptor, and methimazole blocks the conversion of T4 into T3 in tissues"
    ],
    "why": "From the thyroid hormones biochemistry lecture: amiodarone is an anti-arrhythmic whose structure includes iodine, and it is listed as a cause of iatrogenic hyperthyroidism. A molecule that binds the TSH receptor and stimulates it like TSH is the anti-TSH receptor antibody of Graves disease, not a drug. From the endocrine crises lecture: in a thyroid storm propylthiouracil or methimazole inhibit further hormone synthesis, while the peripheral conversion of T4 into T3 is blocked with dexamethasone and the release of hormone is blocked with iodine. Beyond the course: the authors classed her case as type II amiodarone induced thyrotoxicosis, a destructive thyroiditis from a direct toxic effect of the drug on thyroid cells. The iodine load mainly drives type I, where the gland makes too much hormone.",
    "notes": [
     "The thyroid biochemistry lecture explains amiodarone by the iodine in its structure. The TSH-like stimulation of the receptor is the antibody of Graves disease.",
     "",
     "The endocrine crises lecture gives methimazole the job of stopping new hormone synthesis. Blocking the conversion of T4 into T3 is the job it gives to dexamethasone.",
     "Neither half fits: amiodarone acts through its iodine, and the endocrine crises lecture gives dexamethasone, not methimazole, the job of blocking T4 to T3 conversion."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-thyroid/32.webp",
      "lec": "Thyroid hormones",
      "n": 32
     },
     {
      "src": "files/slides/biochem-thyroid/30.webp",
      "lec": "Thyroid hormones",
      "n": 30
     },
     {
      "src": "files/slides/fa-endocrine/42.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 42
     },
     {
      "src": "files/slides/fa-endocrine/41.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 41
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Thyroid Storm in a Patient on Chronic Amiodarone Treatment",
   "j": "Raza MA et al. Cureus, 2022",
   "pub": "Cureus, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9107913"
  },
  "dx": "Thyroid storm, Burch-Wartofsky score 60, in a woman on long-term amiodarone, complicated by shock, rapid atrial fibrillation and anuric kidney injury. Care was redirected to comfort and she died."
 },
 {
  "id": "mix07-pickle-craving-sodium",
  "subject": "firstaid",
  "lecs": [
   "fa-endocrine",
   "biochem-water"
  ],
  "title": "A craving for pickles and a sodium of 109",
  "stem": "A 58-year-old woman has had nausea, vomiting and fatigue for 3 to 4 days, with lightheadedness and palpitations. Over the past month she lost her appetite and weight, had leg cramps, and has craved pickles for several weeks. Her blood pressure is 103/63 mmHg and heart rate 79/min. Sodium is 109 mmol/L, plasma osmolality 230 mOsm/kg and urine osmolality 705 mOsm/kg. Work-up later shows a failed ACTH stimulation test with an ACTH of 1286 pg/mL.",
  "qs": [
   {
    "q": "Which pair best explains the water retention behind her sodium of 109 and the state of her body water?",
    "options": [
     "Potassium excess, as a high potassium increases ADH secretion, with an intracellular dehydration",
     "Cortisol deficiency, as a lack of cortisol increases ADH secretion, with an intracellular hyperhydration",
     "Cortisol deficiency, as a lack of cortisol increases ADH secretion, with an intracellular dehydration",
     "Potassium excess, as a high potassium increases ADH secretion, with an intracellular hyperhydration"
    ],
    "why": "From the endocrine crises lecture: in adrenal insufficiency the lack of cortisol leads to increased ADH secretion and more free water absorption, which worsens the hyponatraemia. The lecture links high potassium to the lack of aldosterone, not to ADH. From the hydro-electrolytic balance lecture: an intracellular hyperhydration is a fall in plasma osmolarity from loss or dilution of sodium, as her osmolality of 230 shows. An intracellular dehydration is a water deficit in the plasma, as in diabetes insipidus, which raises the osmolality.",
    "notes": [
     "Neither half fits: the endocrine crises lecture links the ADH rise to cortisol lack, and her very low osmolality is an intracellular hyperhydration, not a dehydration.",
     "",
     "An osmolality of 230 is a hypotonic state, so water moves into the cells, an intracellular hyperhydration. The water balance lecture gives intracellular dehydration to a water deficit, as in diabetes insipidus.",
     "The endocrine crises lecture links high potassium to aldosterone lack, and it links the ADH rise to cortisol lack."
    ],
    "slides": [
     {
      "src": "files/slides/fa-endocrine/24.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 24
     },
     {
      "src": "files/slides/fa-endocrine/18.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 18
     },
     {
      "src": "files/slides/biochem-water/30.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 30
     },
     {
      "src": "files/slides/biochem-water/29.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 29
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "A Case of Severe Hyponatremia in a Patient With Primary Adrenal Insufficiency",
   "j": "Shanthosh Kumar S et al. Cureus, 2021",
   "pub": "Cureus, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8514201"
  },
  "dx": "Primary adrenal insufficiency with severe hypotonic hyponatraemia attributed to inappropriate ADH secretion. She recovered on hydrocortisone, fludrocortisone and salt after careful sodium correction."
 },
 {
  "id": "mix07-triglyceride-pancreas",
  "subject": "firstaid",
  "lecs": [
   "fa-digestive",
   "biochem-lipids"
  ],
  "title": "Back-boring pain in a 22-year-old",
  "stem": "A 22-year-old woman with severe familial hypertriglyceridaemia, type 2 diabetes and obesity takes fenofibrate 145 mg daily. On the night of admission she develops sudden, sharp, severe epigastric pain radiating to the back and left flank, with nausea, chills and diarrhoea. Lipase is 722 U/L, reference 11 to 82. Triglycerides are above 3,000 mg/dL and total cholesterol 578 mg/dL.",
  "qs": [
   {
    "q": "Which pair best gives the particles that carry most of her triglycerides and a true statement about amylase in her attack?",
    "options": [
     "LDL and HDL carry them, and amylase stays raised for longer than lipase, so it catches late cases",
     "LDL and HDL carry them, and amylase can stay normal when triglycerides cause the pancreatitis",
     "Chylomicrons and VLDL carry them, and amylase can stay normal when triglycerides cause the pancreatitis",
     "Chylomicrons and VLDL carry them, and amylase stays raised for longer than lipase, so it catches late cases"
    ],
    "why": "From the lipid anomaly biochemistry lecture: the lipoproteins richest in triglycerides are the chylomicrons, then the VLDL, while LDL are high in esterified cholesterol and HDL rich in phospholipids. From the digestive function lecture: amylase may be normal in hypertriglyceridaemia-induced pancreatitis, and it returns to normal within 3 to 5 days, while lipase persists longer, 8 to 14 days, with a higher sensitivity and specificity.",
    "notes": [
     "Neither half fits: triglycerides travel mainly in chylomicrons and VLDL, and lipase, not amylase, stays raised longer.",
     "The lipid lecture puts most triglycerides in chylomicrons and VLDL. LDL carry mainly esterified cholesterol and HDL mainly phospholipids.",
     "",
     "The digestive lecture has amylase back to normal in 3 to 5 days and lipase in 8 to 14 days, so lipase persists longer. Amylase may also be normal in hypertriglyceridaemia-induced pancreatitis."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-lipids/11.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 11
     },
     {
      "src": "files/slides/biochem-lipids/16.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 16
     },
     {
      "src": "files/slides/fa-digestive/22.webp",
      "lec": "Digestive and nutrition function",
      "n": 22
     },
     {
      "src": "files/slides/fa-digestive/41.webp",
      "lec": "Digestive and nutrition function",
      "n": 41
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "A Case of Recurrent Acute Pancreatitis Secondary to Hypertriglyceridemia",
   "j": "Iqbal K et al. Cureus, 2022",
   "pub": "Cureus, 2022",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9113948/"
  },
  "dx": "Recurrent acute pancreatitis caused by severe hypertriglyceridaemia, complicated by SIRS and ARDS. Triglycerides fell on an insulin infusion and she recovered without plasmapheresis."
 },
 {
  "id": "mix07-spinning-class-urine",
  "subject": "firstaid",
  "lecs": [
   "fa-renal",
   "biochem-hepatic"
  ],
  "title": "Tea-coloured urine after a first spinning class",
  "stem": "A healthy 24-year-old woman took her first one-hour indoor cycling class yesterday morning, then walked for a long time, and drank little. She now has painful, swollen, weak thighs that are firm and tender, and her urine is tea-coloured. Creatine kinase is 53,601 IU/L, creatinine 0.64 mg/dL and LDH 857 U/L. She is started on intravenous normal saline at 250 mL/h.",
  "qs": [
   {
    "q": "Which pair best names the aminotransferase her muscle injury raises most and what the saline protects her kidneys from?",
    "options": [
     "AST is the aminotransferase her muscle injury raises most, and muscle pigment can damage the tubules directly as an intrinsic injury",
     "ALT is the aminotransferase her muscle injury raises most, and muscle pigment can plug both ureters and cause a postrenal obstruction",
     "AST is the aminotransferase her muscle injury raises most, and muscle pigment can plug both ureters and cause a postrenal obstruction",
     "ALT is the aminotransferase her muscle injury raises most, and muscle pigment can damage the tubules directly as an intrinsic injury"
    ],
    "why": "From the hepatic biochemical exploration lecture: AST is not specific to the liver, being found mainly in heart and muscle, and AST on its own rises in skeletal muscle damage, while ALT is the more liver specific enzyme. In her case the AST was 777 U/L against an ALT of 114 U/L. From the renal function lecture: free circulating myoglobin is an endogenous toxin of the tubulointerstitium, a cause of intrinsic acute kidney injury, and maintaining renal perfusion by volume expansion is how ischaemic injury is prevented. The postrenal causes it lists inside the ureters are stones, blood clots and sloughed papillae.",
    "notes": [
     "",
     "Neither half fits: AST, not ALT, rises with skeletal muscle damage, and myoglobin injures the tubules rather than blocking the ureters.",
     "The renal lecture lists myoglobin among the endogenous toxins of the tubulointerstitium, an intrinsic cause. Its intraluminal ureteric causes are stones, clots and sloughed papillae.",
     "The hepatic lecture calls ALT the more liver specific enzyme and says AST, found mainly in heart and muscle, is the one that rises in skeletal muscle damage."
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
      "src": "files/slides/fa-renal/36.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 36
     },
     {
      "src": "files/slides/fa-renal/39.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 39
     },
     {
      "src": "files/slides/fa-renal/58.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 58
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Severe Exertional Rhabdomyolysis in a Healthy 24-Year-Old Woman: A Case Report and Review of Literature",
   "j": "Willard J et al. Cureus, 2024",
   "pub": "Cureus, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11638380"
  },
  "dx": "Exertional rhabdomyolysis after a first spinning class, with creatine kinase peaking at 175,294 IU/L. She received IV saline, developed no kidney injury and was discharged on day 7."
 },
 {
  "id": "mix07-three-hematemeses",
  "subject": "firstaid",
  "lecs": [
   "fa-case-gi-bleeding",
   "semio-gi-bleeding"
  ],
  "title": "Three bouts of vomited blood in six hours",
  "stem": "A 59-year-old man with diabetes, a heavy smoker, has taken a daily herbal remedy for muscle pain for 5 months. Starting six hours before admission he vomited blood three times and passed black, tarry stools. His blood pressure is 125/75 mmHg, heart rate 96/min and respiratory rate 20/min, his extremities are warm with a capillary refill under 2 seconds, and his conjunctivae are pale. Haemoglobin is 8.3 g/dL.",
  "qs": [
   {
    "q": "Which pair best judges how much he has bled and how hard his circulation is working?",
    "options": [
     "Melena without bright red rectal blood marks a limited bleed, and his shock index is about 0.77, above normal but under 1",
     "Vomited blood with melena marks an abundant bleed, and his shock index is about 0.77, above normal but under 1",
     "Vomited blood with melena marks an abundant bleed, and his shock index is about 1.3, above 1, a significant loss",
     "Melena without bright red rectal blood marks a limited bleed, and his shock index is about 1.3, above 1, a significant loss"
    ],
    "why": "From the gastrointestinal bleeding semiology lecture: hematemesis together with melena or rectal bleeding means an abundant bleed, so his vomited blood with black stools is already an abundant bleed without any red rectal blood. From the massive GI bleeding case: the shock index is heart rate divided by systolic pressure, normal 0.5 to 0.7, and above 1 means significant blood loss even with a normal systolic pressure. Here 96 divided by 125 is about 0.77. The figure 1.3 comes from dividing the pressure by the heart rate.",
    "notes": [
     "The GI bleeding semiology lecture counts hematemesis plus melena, or plus rectal bleeding, as an abundant bleed. Red rectal blood is not needed.",
     "",
     "The GI bleeding case defines the shock index as heart rate divided by systolic pressure. 96 divided by 125 is about 0.77. 1.3 is the ratio turned upside down.",
     "Neither half fits: hematemesis with melena marks an abundant bleed, and the shock index is heart rate over systolic pressure, about 0.77."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-bleeding/10.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 10
     },
     {
      "src": "files/slides/semio-gi-bleeding/07.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 7
     },
     {
      "src": "files/slides/fa-case-gi-bleeding/09.webp",
      "lec": "Case study: massive upper GI bleeding",
      "n": 9
     },
     {
      "src": "files/slides/fa-case-gi-bleeding/11.webp",
      "lec": "Case study: massive upper GI bleeding",
      "n": 11
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Double Pylorus in Upper Gastrointestinal Bleeding",
   "j": "Oktaricha H et al. Case Reports in Gastroenterology, 2021",
   "pub": "Case Reports in Gastroenterology, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7989772"
  },
  "dx": "Upper gastrointestinal bleeding from a giant gastric ulcer with a double pylorus, Forrest IIb, probably from an NSAID-containing herbal remedy. He was transfused, given a high-dose proton pump inhibitor and recovered."
 }
]);
