/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "fa-v-norepinephrine-days",
  "subject": "firstaid",
  "lecs": [
   "fa-endocrine"
  ],
  "title": "Still on norepinephrine at transfer",
  "stem": "A 27-year-old woman has had 7 days of fever and a productive cough, preceded by nausea, vomiting and watery diarrhoea, with poor appetite and about 10 kg of weight loss over 2 months. During 3 days at another hospital she received 1000 ml of crystalloid, intravenous antibiotics and a norepinephrine infusion, and her nausea, vomiting, weakness and fever did not improve. On transfer her blood pressure is 90/70 mmHg on norepinephrine and her heart rate 108 per minute, with cold, moist extremities.",
  "qs": [
   {
    "q": "Her hypotension still needs norepinephrine after fluids and antibiotics. Which treatment does the lecture point to for her?",
    "options": [
     "Broader antibiotics against her chest infection",
     "A second vasopressor at a higher dose",
     "An inotrope infusion to support a failing heart",
     "An intravenous infusion of hydrocortisone"
    ],
    "why": "Weight loss, vomiting and diarrhoea, then shock that still needs norepinephrine despite fluids and antibiotics, should make you think of adrenal crisis. Slide 22 says the classic finding is refractory hypotension, and that these patients look septic, and may be septic, but cannot respond because they lack cortisol. Slide 25 asks you to consider adrenal crisis when hypotension is refractory to vasopressors and to give hydrocortisone. In the report her morning cortisol was 0.84 µg/dL, and norepinephrine could be stopped 2 days after hydrocortisone was started.",
    "notes": [
     "Slide 25 does consider antibiotic coverage, and she has already had intravenous antibiotics. Slide 22 warns that a septic-looking patient may be unable to respond because of a lack of cortisol.",
     "Slide 25 starts vasopressors as needed, then says to consider adrenal crisis when hypotension is refractory to them. More vasopressor does not replace the missing cortisol.",
     "Slide 25 starts inotropes as needed, but says that hypotension refractory to vasopressors should make you consider adrenal crisis and give hydrocortisone. An inotrope does not replace the missing cortisol.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-endocrine/22.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 22
     },
     {
      "src": "files/slides/fa-endocrine/25.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 25
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Challenging Diagnosis of Addison's Disease Presenting with Adrenal Crisis",
   "j": "Dharmesti NWW et al. Case Reports in Endocrinology, 2021",
   "pub": "Case Reports in Endocrinology, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8523265"
  },
  "dx": "Addison's disease presenting as adrenal crisis, with gingival and skin hyperpigmentation and a morning cortisol of 0.84 µg/dL. Intravenous hydrocortisone 100 mg was started on hospital day 6, norepinephrine was stopped 2 days later, and she recovered. The confirmatory stimulation test was not done."
 },
 {
  "id": "fa-v-pressure-59",
  "subject": "firstaid",
  "lecs": [
   "fa-endocrine"
  ],
  "title": "Unconscious after days of weakness",
  "stem": "A 33-year-old man has severe weakness, dizziness on standing and extreme fatigue, and his intake of food has been insufficient for some time. He loses consciousness after the ambulance arrives, and in the emergency department his blood pressure is 59/18 mmHg with a normal temperature. His sodium is 108 mmol/L and his potassium 5.9 mmol/L.",
  "qs": [
   {
    "q": "Loss of which hormone, made where, best explains his potassium?",
    "options": [
     "Cortisol, made in the zona fasciculata",
     "Catecholamines, made in the adrenal medulla",
     "Aldosterone, made in the zona glomerulosa",
     "Androgens, made in the zona reticularis"
    ],
    "why": "Profound hypotension with a low sodium and a high potassium in a young man who has been weak and dizzy fits adrenal crisis. Slide 24 explains the potassium: hyperkalaemia comes from lack of aldosterone. Slide 11 places aldosterone in the outer zona glomerulosa, and slide 18 says that when the adrenal gland is destroyed it can no longer produce cortisol or aldosterone.",
    "notes": [
     "Slide 24 ties cortisol lack to hypoglycaemia and, through more ADH, to the low sodium. It ties the high potassium to lack of aldosterone, not cortisol.",
     "The adrenal medulla makes catecholamines for the sympathetic stress response, as slide 16 shows. Slide 24 ties hyperkalaemia to lack of aldosterone, a cortical hormone.",
     "",
     "Slide 11 says the zona reticularis makes male sex hormones. The lecture gives them no role in potassium balance."
    ],
    "slides": [
     {
      "src": "files/slides/fa-endocrine/11.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 11
     },
     {
      "src": "files/slides/fa-endocrine/16.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 16
     },
     {
      "src": "files/slides/fa-endocrine/18.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 18
     },
     {
      "src": "files/slides/fa-endocrine/24.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 24
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "A challenging diagnosis that eventually results in a life-threatening condition: Addison's disease and adrenal crisis",
   "j": "Joersjö P, Block L. BMJ Case Reports, 2019",
   "pub": "BMJ Case Reports, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6936478"
  },
  "dx": "Adrenal crisis revealing primary adrenal insufficiency from autoimmune adrenalitis (Addison's disease), with a morning cortisol of 80 nmol/L, ACTH of 194 pmol/L and positive 21-hydroxylase antibodies. He also developed a takotsubo-like cardiomyopathy and needed intensive care, which is beyond the course."
 },
 {
  "id": "fa-v-sodium-112-girl",
  "subject": "firstaid",
  "lecs": [
   "fa-endocrine"
  ],
  "title": "Vomiting since the flu",
  "stem": "A previously healthy 10-year-old girl has had 2 weeks of vomiting, gagging, poor appetite and fatigue, with a 13 lb weight loss, starting after a flu-like illness. On arrival her supine blood pressure is 109/56 mmHg and her heart rate 120 per minute, and later her pressure runs at 81 to 86 over 38 to 44 mmHg. Her sodium is 112 mmol/L, potassium 4.8 mmol/L and glucose 66 mg/dL, and about 12 hours of saline leave her sodium at 111 to 114 mmol/L.",
  "qs": [
   {
    "q": "Which mechanism does the lecture give for her low sodium?",
    "options": [
     "Missing aldosterone, plus more ADH because cortisol is missing",
     "Missing cortisol, plus less ADH because aldosterone is missing",
     "Sodium lost in her vomit, while her adrenal hormones are intact",
     "Excess ADH from her lungs or brain, with normal adrenal hormones"
    ],
    "why": "Weeks of vomiting and weight loss, hypotension with tachycardia, a very low sodium and a low glucose fit adrenal insufficiency, which slide 23 warns can look like gastroenteritis. Slide 24 gives two causes for the hyponatraemia: aldosterone deficiency, and lack of cortisol, which increases ADH secretion and free water absorption. Her normal potassium did not exclude the diagnosis. In the report her aldosterone was below 1.0 ng/dL and her cortisol undetectable.",
    "notes": [
     "",
     "Slide 24 says the reverse: lack of cortisol increases ADH secretion and free water absorption, and aldosterone deficiency lowers sodium in its own right.",
     "Her hypotension and low glucose point to the adrenals, as slides 22 and 24 describe. The report also found a urine sodium of 135 mmol/L, a loss through the kidney, not the gut.",
     "Excess ADH from another organ is what her team first suspected, which is beyond the course. Slide 24 explains her low sodium by the adrenals, and extra ADH alone would not explain her low glucose, which slide 24 ties to missing cortisol, or her hypotension, which slide 22 gives as the classic finding of adrenal crisis."
    ],
    "slides": [
     {
      "src": "files/slides/fa-endocrine/18.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 18
     },
     {
      "src": "files/slides/fa-endocrine/22.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 22
     },
     {
      "src": "files/slides/fa-endocrine/23.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 23
     },
     {
      "src": "files/slides/fa-endocrine/24.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 24
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Severe hyponatraemia with absence of hyperkalaemia in rapidly progressive Addison's disease",
   "j": "Thompson MD et al. BMJ Case Reports, 2015",
   "pub": "BMJ Case Reports, 2015",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4458623"
  },
  "dx": "Isolated autoimmune primary adrenal insufficiency (Addison's disease), first treated as inappropriate ADH secretion: cortisol undetectable, ACTH 3340 pg/mL, aldosterone below 1.0 ng/dL with high renin, and raised antiadrenal antibodies. Her sodium normalised within about 36 hours of hydrocortisone and fludrocortisone."
 },
 {
  "id": "fa-v-potassium-1-3",
  "subject": "firstaid",
  "lecs": [
   "fa-endocrine"
  ],
  "title": "Slurred speech after a month of thirst",
  "stem": "A previously healthy 8-year-old girl weighing 21 kg has had about 4 weeks of fatigue and 15% weight loss, with polyuria and polydipsia noted 2 weeks earlier, then 2 days of abdominal pain and vomiting followed by slurred speech. She is volume depleted, with Kussmaul respirations and a Glasgow Coma Scale of 14. Her venous pH is 6.98, bicarbonate 5 mmol/L, glucose 1112 mg/dL and potassium 1.3 mmol/L, and her ECG shows flattened T waves and upright U waves.",
  "qs": [
   {
    "q": "Her potassium is very low despite severe acidosis. What does this tell the team?",
    "options": [
     "Her acidosis is pulling potassium into her cells, hiding normal stores",
     "Urinary losses have left her whole body severely short of potassium",
     "Vomiting has emptied her potassium, while her kidneys conserve it",
     "Her kidneys are now holding potassium, so the level will soon recover"
    ],
    "why": "Polyuria, polydipsia, weight loss, Kussmaul breathing, a glucose of 1112 mg/dL and a pH of 6.98 make this diabetic ketoacidosis. Slide 31 says the acidosis shifts potassium out of cells, which raises the serum level, while potassium is lost in the urine, depleting whole body potassium. So a level of 1.3 mmol/L in the face of acidosis means her stores are profoundly depleted, and slide 35 lists avoiding hypokalaemia among the treatment goals. In the report insulin was held until potassium had been replaced, and why insulin lowers potassium is beyond the course.",
    "notes": [
     "Slide 31 says acidosis shifts potassium out of the cells, not into them. That raises the serum level, so a low level here means the stores are truly empty.",
     "",
     "Vomiting adds to the loss, but slide 31 says potassium and bicarbonate are lost in the urine during the osmotic diuresis. Her kidneys do not conserve it.",
     "Slide 31 says potassium keeps being lost in the urine during the osmotic diuresis. Slide 35 asks the team to avoid hypokalaemia, not to wait for it to recover."
    ],
    "slides": [
     {
      "src": "files/slides/fa-endocrine/31.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 31
     },
     {
      "src": "files/slides/fa-endocrine/35.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 35
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Profound hypokalemia associated with severe diabetic ketoacidosis",
   "j": "Davis SM et al. Pediatric Diabetes, 2016",
   "pub": "Pediatric Diabetes, 2016",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4896141"
  },
  "dx": "Severe diabetic ketoacidosis at the onset of type 1 diabetes, with profound hypokalaemia of 1.3 mmol/L. Insulin was withheld until potassium had been replaced, and she recovered without cardiac, renal, hepatic or neurological sequelae."
 },
 {
  "id": "fa-v-heart-rate-190",
  "subject": "firstaid",
  "lecs": [
   "fa-endocrine"
  ],
  "title": "Agitated on day five of her admission",
  "stem": "A 62-year-old woman had a total thyroidectomy for follicular thyroid cancer three years ago and takes no levothyroxine. She is admitted with fever, vomiting and abdominal pain, has an abdominal CT with iodinated contrast, and is treated for pneumonia and bacteraemia. On day 5 she becomes markedly agitated and short of breath, with chest pain, fever, hypertension and a heart rate of 180 to 190 per minute, and her TSH is below 0.01 micro IU/mL with a free T4 of 5.2 ng/dL.",
  "qs": [
   {
    "q": "Her team gives metoprolol, a beta-blocker. Which step of the lecture's critical management does it serve?",
    "options": [
     "Blocking the toxic peripheral effects of the excess hormone",
     "Inhibiting further synthesis of hormone by thyroid tissue",
     "Preventing the peripheral conversion of T4 into T3",
     "Inhibiting the release of stored thyroid hormone"
    ],
    "why": "Agitation, fever and a heart rate of 180 to 190 with a suppressed TSH and a high free T4 fit thyroid storm, here after iodinated contrast in a woman with metastatic thyroid cancer. Slide 42 splits the drug treatment into four targets. Beta-blockade inhibits the toxic peripheral effects of excess hormone, which is why metoprolol controls the heart rate. Propylthiouracil and methimazole inhibit synthesis, dexamethasone prevents conversion of T4 into T3, and iodine inhibits release.",
    "notes": [
     "",
     "Slide 42 gives propylthiouracil and methimazole for inhibiting further synthesis. Metoprolol is a beta-blocker.",
     "Slide 42 gives dexamethasone for preventing the peripheral conversion of T4 into T3, not a beta-blocker.",
     "Slide 42 gives iodine for inhibiting hormone release. Beta-blockade acts on the tissues, not on the gland."
    ],
    "slides": [
     {
      "src": "files/slides/fa-endocrine/41.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 41
     },
     {
      "src": "files/slides/fa-endocrine/42.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 42
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Weathering the Storm: Thyroid Storm Precipitated by Radioiodine Contrast in Metastatic Thyroid Carcinoma",
   "j": "Basida B et al. Cureus, 2021",
   "pub": "Cureus, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8086751"
  },
  "dx": "Thyroid storm from metastatic follicular thyroid carcinoma, precipitated by iodinated contrast, with a Burch-Wartofsky score of 75. She was treated with propylthiouracil, then methimazole, hydrocortisone, metoprolol and cholestyramine, and her heart rate and mental state recovered. She later needed a tracheostomy and was discharged to a nursing home."
 },
 {
  "id": "fa-v-seizure-after-stent",
  "subject": "firstaid",
  "lecs": [
   "fa-endocrine"
  ],
  "title": "A seizure two weeks after a stent",
  "stem": "A 37-year-old man with no thyroid history had a primary angioplasty using 300 mL of iodinated contrast for an anterior ST-elevation myocardial infarction, and his free T4 was then 93.02 pmol/L with a TSH of 0.007 mIU/L. Seven days after discharge on thiamazole he returns with dizziness, nausea, vomiting, sweating and a sub-febrile temperature. On readmission his free T4 is 260 pmol/L with an undetectable TSH, and two days later he develops a maculopapular rash and a tonic-clonic seizure.",
  "qs": [
   {
    "q": "If his tonic-clonic seizure is part of the storm, where does the lecture place it?",
    "options": [
     "In severe hypoglycaemia from the endocrine pancreas",
     "In the critical presentation of thyroid storm",
     "In the cerebral oedema of diabetic ketoacidosis",
     "In the classic presentation of thyroid storm, as CNS dysfunction"
    ],
    "why": "A free T4 of 260 pmol/L with an undetectable TSH after a large iodine load fits thyroid storm, and slide 40 lists iodine contrast among its precipitants. Slide 41 separates a classic presentation, with tachycardia, fever, diaphoresis, GI symptoms and agitation or confusion, from a critical one: high-output failure and shock, atrial fibrillation with a rapid response, or a severely obtunded state, coma and seizure. His sweating, vomiting and low-grade fever are classic features, while the seizure sits in the critical list. Electrolytes and serial EEGs were normal, and a large arachnoid cyst on MRI was judged congenital and unrelated, but the authors did not formally attribute the seizure to the storm.",
    "notes": [
     "Slide 26 says severe hypoglycaemia can cause confusion, seizures and coma, but nothing in his story points to low glucose, and his free T4 of 260 pmol/L points to thyroid storm.",
     "",
     "Slide 34 shows cerebral oedema in diabetic ketoacidosis. Nothing in his story suggests ketoacidosis, and his hormone results point to thyroid storm.",
     "Slide 41 does list CNS dysfunction under the classic presentation, but as agitation, confusion and delirium. Seizure and coma are in the critical presentation."
    ],
    "slides": [
     {
      "src": "files/slides/fa-endocrine/26.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 26
     },
     {
      "src": "files/slides/fa-endocrine/34.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 34
     },
     {
      "src": "files/slides/fa-endocrine/40.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 40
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
   "t": "Iodinated contrast media induced thyroid storm and acute coronary syndrome: a case report",
   "j": "Bjekic-Macut J et al. Acta Endocrinologica (Bucharest), 2024",
   "pub": "Acta Endocrinologica (Bucharest), 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12169834"
  },
  "dx": "Thyroid storm induced by iodinated contrast during primary angioplasty, with a Burch-Wartofsky score of 45 and a nodular colloid goitre. He was treated with propylthiouracil, dexamethasone and Lugol solution, then thiamazole, and had a total thyroidectomy on day 97."
 },
 {
  "id": "fa-v-throat-on-infusion",
  "subject": "firstaid",
  "lecs": [
   "fa-immune"
  ],
  "title": "Fifteen minutes into an antibiotic",
  "stem": "A 32-year-old woman with kidney stones and recurrent urinary infections, and no known drug allergies, receives intravenous piperacillin-tazobactam after negative skin tests. About 15 minutes into the infusion she develops shortness of breath, throat tightness, urticaria and tachycardia, and her systolic blood pressure falls to 70 mmHg.",
  "qs": [
   {
    "q": "What is the first treatment the lecture gives for her?",
    "options": [
     "A fluid bolus, keeping adrenaline for a poor response",
     "Intramuscular adrenaline into the thigh, without delay",
     "An intravenous antihistamine and corticosteroid first",
     "Sitting her upright so that she can breathe more easily"
    ],
    "why": "Within minutes of the drug she has skin, respiratory and cardiovascular signs together: this is anaphylaxis, the severe acute allergic reaction of slide 35. Slide 35 calls it a medical emergency and lists intramuscular adrenaline into the thigh, without delay, as the immediate treatment. Antihistamines, corticosteroids, oxygen and fluids come after it, with the patient supine and legs elevated. Current guidance has moved on: the Resuscitation Council UK 2021 update no longer recommends routine corticosteroids and advises against antihistamines in the acute emergency, which still starts with intramuscular adrenaline (https://pubmed.ncbi.nlm.nih.gov/33895231/).",
    "notes": [
     "Slide 35 includes fluid resuscitation, but adrenaline comes first and without delay, not as a fallback.",
     "",
     "Slide 35 lists antihistamines and corticosteroids, but after intramuscular adrenaline, not before it.",
     "Slide 35 asks for the supine position with legs elevated. With a systolic pressure of 70 mmHg, sitting up worsens the fall in pressure."
    ],
    "slides": [
     {
      "src": "files/slides/fa-immune/34.webp",
      "lec": "Immune function",
      "n": 34
     },
     {
      "src": "files/slides/fa-immune/35.webp",
      "lec": "Immune function",
      "n": 35
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Challenging the Efficacy of Routine Antibiotic Skin Testing: Insights From Two Cases of Anaphylaxis",
   "j": "Daniel J et al. Cureus, 2025",
   "pub": "Cureus, 2025",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12185252"
  },
  "dx": "Grade III anaphylaxis to intravenous piperacillin-tazobactam despite negative skin prick and intradermal tests. She received 0.5 mg intramuscular adrenaline, intravenous fluids and corticosteroids, with a brief noradrenaline infusion, and recovered."
 },
 {
  "id": "fa-v-second-sting",
  "subject": "firstaid",
  "lecs": [
   "fa-immune"
  ],
  "title": "The second bee sting",
  "stem": "A 28-year-old gardener was stung by a bee last summer and had only a small, itchy swelling at the site. Today he is stung again on the arm, and within minutes he develops itchy hives all over his body, wheezing and a falling blood pressure.",
  "qs": [
   {
    "q": "Why did this sting cause a reaction that the first one did not?",
    "options": [
     "The first sting left IgG that now forms immune complexes in his vessels",
     "The first sting left memory Th1 cells that now drive a cell-mediated reaction",
     "The first sting led him to make IgE that now sits on his mast cells",
     "The first sting left memory CD8 T cells that now kill his skin and airway cells"
    ],
    "why": "Hives, wheeze and falling pressure within minutes of an allergen are an immediate, type I hypersensitivity reaction, here anaphylaxis. Slide 34 explains the two steps: the first exposure sensitises, with production of IgE antibodies, and the second exposure causes degranulation of mast cells and basophils. Their histamine and leukotrienes cause the vasodilation, bronchospasm, itching and oedema.",
    "notes": [
     "Slide 34 makes immediate hypersensitivity IgE mediated, with mast cells and basophils releasing histamine and leukotrienes within minutes, not IgG immune complexes.",
     "Slide 33 allows allergy by cell-mediated mechanisms, but slide 34 makes the reaction that comes within minutes, with hives, wheeze and falling pressure, IgE and mast cell mediated.",
     "",
     "CD8 cytotoxic T cells kill targets presenting antigen on MHC class I, as slide 38 says. Slide 34 makes type I hypersensitivity an IgE and mast cell reaction, within minutes."
    ],
    "slides": [
     {
      "src": "files/slides/fa-immune/33.webp",
      "lec": "Immune function",
      "n": 33
     },
     {
      "src": "files/slides/fa-immune/34.webp",
      "lec": "Immune function",
      "n": 34
     },
     {
      "src": "files/slides/fa-immune/38.webp",
      "lec": "Immune function",
      "n": 38
     }
    ],
    "answer": 2
   }
  ],
  "teach": true
 },
 {
  "id": "fa-v-thrush-four-months",
  "subject": "firstaid",
  "lecs": [
   "fa-immune"
  ],
  "title": "Three weeks of fever at four months",
  "stem": "A 4-month-old boy born at term has had fever for 3 weeks. His temperature is 38.5°C and has not settled after a completed course of amoxicillin, and he has a dry cough, runny nose and oral thrush. His respiratory culture grows heavy Pseudomonas aeruginosa. His total lymphocyte count is 0.38×10⁹/L, with T cells at 45 cells/μL and B cells at 14 cells/μL, while NK cells number 392 cells/μL.",
  "qs": [
   {
    "q": "Which disorder does this fit, and how does the lecture classify it?",
    "options": [
     "Severe combined immunodeficiency, acquired after an infection or a treatment",
     "IgA deficiency, a genetic disease present from birth",
     "Severe combined immunodeficiency, a genetic disease present from birth",
     "IgA deficiency, acquired after an infection or a treatment"
    ],
    "why": "Severe infections in the first months of life, with almost no T or B lymphocytes and preserved NK cells, fit severe combined immunodeficiency, which slide 30 defines as absence of T and B lymphocytes, with or without NK cells. Slide 30 gives it as one of the main examples of primary immunodeficiency, and slide 29 defines primary immunodeficiencies as genetic diseases present from birth, often detected in early childhood. Slide 31 keeps the term secondary for deficiencies acquired through diseases, treatments or environmental conditions. In the report his parents were consanguineous, and genetic testing found a homozygous FOXN1 variant causing a rare athymic form, nude SCID, for which the report discusses thymus transplantation, which is beyond the course.",
    "notes": [
     "Slide 31 lists HIV, chemotherapy, corticosteroids, immunosuppressive drugs, diabetes, organ failure and blood cancers as causes of acquired deficiency, and an antibiotic course is not among them. Slide 30 places SCID among the primary immunodeficiencies, which slide 29 calls genetic and present from birth.",
     "IgA deficiency is a genetic primary immunodeficiency, but slide 30 describes it as absence of secretory IgA, often asymptomatic. It does not wipe out T and B lymphocytes as his have been.",
     "",
     "Slide 30 places IgA deficiency among the primary immunodeficiencies, which slide 29 calls genetic and present from birth. It also does not remove T and B lymphocytes."
    ],
    "slides": [
     {
      "src": "files/slides/fa-immune/29.webp",
      "lec": "Immune function",
      "n": 29
     },
     {
      "src": "files/slides/fa-immune/30.webp",
      "lec": "Immune function",
      "n": 30
     },
     {
      "src": "files/slides/fa-immune/31.webp",
      "lec": "Immune function",
      "n": 31
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Epstein-Barr virus associated with high-grade B-cell lymphoma in nude severe combined immunodeficiency",
   "j": "Albar R et al. BMJ Case Reports, 2019",
   "pub": "BMJ Case Reports, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6557313/"
  },
  "dx": "Nude severe combined immunodeficiency from a homozygous FOXN1 variant, with thymic aplasia, complicated by EBV-associated high-grade B-cell lymphoma. He died on day 45 of his admission. The genetic subtype and the lymphoma are beyond the course."
 },
 {
  "id": "fa-v-second-kidney",
  "subject": "firstaid",
  "lecs": [
   "fa-immune"
  ],
  "title": "A second kidney that stopped after three hours",
  "stem": "A 59-year-old man with end-stage renal disease receives his second kidney transplant, his first graft having failed after about 10 years from chronic vascular rejection. Before surgery his T-cell crossmatch is negative, but his B-cell crossmatch is positive in two of three tests. The new kidney makes about 150 mL of urine an hour for the first few hours, then output drops suddenly, and the removed graft shows capillaries partly occluded by red cells, granulocytes and platelets.",
  "qs": [
   {
    "q": "Which type of rejection is this, and what drives it?",
    "options": [
     "Hyperacute rejection, driven by preformed antibodies",
     "Hyperacute rejection, driven by T cells against donor MHC",
     "Acute rejection, driven by preformed antibodies",
     "Acute rejection, driven by T cells against donor MHC"
    ],
    "why": "His graft failed within hours of reperfusion, with its small vessels plugged by platelets and blood cells. Slide 42 defines hyperacute rejection as occurring in minutes to hours, from preformed antibodies, with immediate thrombosis. His first transplant had already exposed him to foreign HLA, and his positive B-cell crossmatch showed antibodies present before surgery. Sensitisation by an earlier graft and the crossmatch test are beyond the course.",
    "notes": [
     "",
     "Hours is the right timing for hyperacute rejection, but slide 42 drives it with preformed antibodies, not T cells.",
     "Preformed antibodies drive hyperacute rejection. Slide 42 places acute rejection at days to weeks, not hours.",
     "Slide 42 does drive acute rejection by T cells against donor MHC, but over days to weeks. His graft failed within hours."
    ],
    "slides": [
     {
      "src": "files/slides/fa-immune/42.webp",
      "lec": "Immune function",
      "n": 42
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Hyperacute Rejection of a Living Unrelated Kidney Graft",
   "j": "Tittelbach-Helmrich D et al. Case Reports in Medicine, 2014",
   "pub": "Case Reports in Medicine, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4182006"
  },
  "dx": "Hyperacute rejection of a living unrelated kidney graft, with diffuse C4d along the peritubular capillaries. The graft was removed at immediate relaparotomy and he returned to haemodialysis. Using a positive B-cell crossmatch as a reason not to transplant is beyond the course."
 },
 {
  "id": "fa-v-landscaper-jaw",
  "subject": "firstaid",
  "lecs": [
   "fa-immune"
  ],
  "title": "A landscaper who could not open his mouth",
  "stem": "A 66-year-old landscaper who handles soil and manure without gloves has 3 days of jaw pain and difficulty swallowing. A week later he has progressive trismus, severe spasmodic back pain, risus sardonicus, opisthotonus and board-like abdominal rigidity. He has only superficial scratches on his fingers, and he says he never got any vaccinations after his teen years.",
  "qs": [
   {
    "q": "Which principle from the lecture best explains why he was not protected?",
    "options": [
     "His childhood vaccines formed too little memory to protect him",
     "Vaccines give antibodies, but memory needs a natural infection",
     "Immunity wanes with time and needs booster doses",
     "The pathogen has evolved since his last vaccine dose"
    ],
    "why": "Trismus, risus sardonicus, opisthotonus and abdominal rigidity after soil exposure are tetanus, one of the diseases covered by the DTP vaccine on slide 41. Slide 40 says vaccination forms memory cells that give long-lasting protection, but slide 41 adds that boosters are needed when immunity wanes over time, with DTP as its example. Decades without a booster let his protection wane.",
    "notes": [
     "Slide 40 says vaccination does form memory cells that give long-lasting protection. The problem is not that memory never formed, but that, as slide 41 says, immunity wanes over time and needs boosters.",
     "Slide 40 says vaccination itself activates B and T lymphocytes and forms memory cells, without the disease. That is the principle of vaccination.",
     "",
     "Slide 41 gives influenza as its example of pathogen evolution. DTP is its booster example."
    ],
    "slides": [
     {
      "src": "files/slides/fa-immune/40.webp",
      "lec": "Immune function",
      "n": 40
     },
     {
      "src": "files/slides/fa-immune/41.webp",
      "lec": "Immune function",
      "n": 41
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Generalized tetanus in a landscaper without obvious wounds",
   "j": "Sivasubramanian G. IDCases, 2020",
   "pub": "IDCases, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7649622"
  },
  "dx": "Generalised tetanus without an obvious wound in a landscaper who never got any vaccinations after his teen years. He needed ventilation for several weeks with benzodiazepines, neuromuscular blockade, metronidazole and 500 IU of tetanus immunoglobulin, and recovered after rehabilitation."
 },
 {
  "id": "fa-v-declined-treatment",
  "subject": "firstaid",
  "lecs": [
   "fa-immune"
  ],
  "title": "A diagnosis he chose to ignore",
  "stem": "A 25-year-old man who smokes was diagnosed with HIV a year ago but declined treatment. He now has 3 days of cough, body aches, worsening shortness of breath and chest tightness, with an oxygen saturation of 81% on room air. A sputum PCR is positive for Pneumocystis jirovecii.",
  "qs": [
   {
    "q": "Why could this organism cause disease in him?",
    "options": [
     "Loss of NK cells has removed his defence against viruses",
     "Loss of neutrophils has removed his innate phagocytes",
     "Loss of B lymphocytes has stopped his antibody production",
     "Loss of helper T lymphocytes has collapsed his adaptive immunity"
    ],
    "why": "Pneumocystis is an opportunistic organism, and slide 32 lists unusual or severe infections as the consequence of secondary immunodeficiency. Slide 31 gives the mechanism in HIV: destruction of CD4 T lymphocytes, leading to a collapse of adaptive immunity. In the report his CD4 count was 83 cells/µL, which shows how far it had gone, and slide 32 adds antiretroviral therapy and cotrimoxazole prophylaxis to prevent such infections.",
    "notes": [
     "NK cells kill virus-infected cells in innate immunity, as slide 10 says. Slide 31 names CD4 T lymphocytes as the cells HIV destroys.",
     "Neutrophils are innate phagocytes, as slide 15 says. Slide 31 says HIV destroys CD4 T lymphocytes, not neutrophils.",
     "Slide 31 gives CD4 T lymphocytes as the target of HIV. Antibody help depends on them, but the lecture does not say HIV destroys B cells.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-immune/10.webp",
      "lec": "Immune function",
      "n": 10
     },
     {
      "src": "files/slides/fa-immune/15.webp",
      "lec": "Immune function",
      "n": 15
     },
     {
      "src": "files/slides/fa-immune/31.webp",
      "lec": "Immune function",
      "n": 31
     },
     {
      "src": "files/slides/fa-immune/32.webp",
      "lec": "Immune function",
      "n": 32
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Pneumocystis jirovecii Pneumonia Complicated by Pneumomediastinum: A Case Report",
   "j": "Mada PK, Khan MH. Cureus, 2024",
   "pub": "Cureus, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11089481/"
  },
  "dx": "HIV/AIDS with Pneumocystis jirovecii pneumonia and influenza A coinfection, complicated by pneumomediastinum. He was ventilated and treated with trimethoprim-sulfamethoxazole, a prednisone taper and antiretroviral therapy, and at 6 months his CD4 count was 503 cells/µL."
 },
 {
  "id": "fa-v-seventeen-days-tb",
  "subject": "firstaid",
  "lecs": [
   "fa-digestive"
  ],
  "title": "Drowsy and yellow on his new tablets",
  "stem": "A 65-year-old man who received a kidney transplant 18 years ago is started on isoniazid, rifampicin, pyrazinamide and ethambutol for active pulmonary tuberculosis. Seventeen days later he is readmitted with somnolence, jaundice, nausea, vomiting and poor appetite. His AST is 6377 U/L, ALT 588 U/L, INR 3.5 and glucose 1.9 mmol/L.",
  "qs": [
   {
    "q": "What does the lecture give as the first step to stop this from getting worse?",
    "options": [
     "Start N-acetylcysteine as the specific antidote",
     "List him for urgent liver transplantation",
     "Add corticosteroids to calm the immune attack on the liver",
     "Stop the antituberculosis drugs as quickly as possible"
    ],
    "why": "Jaundice, drowsiness, very high transaminases and an INR of 3.5 a few weeks after starting antituberculosis drugs fit drug-induced acute liver failure, like the case on slide 2 that opens the lecture. Slide 29 lists antituberculosis drugs among the causes and says that recognising and removing the offending agent as quickly as possible can prevent progression to liver failure. In the report the hepatotoxic drugs were stopped and his liver tests improved.",
    "notes": [
     "N-acetylcysteine is not a specific antidote to antituberculosis drugs: slide 45 gives it as the acetaminophen antidote. Beyond the course, the EASL 2017 guideline suggests it early in acute liver failure of any cause, where it helped adults with mild grades of encephalopathy (https://pubmed.ncbi.nlm.nih.gov/28417882/). It may be added, but slides 29 and 48 put removing the offending agent first.",
     "Slide 45 lists liver transplantation, but slide 29 puts removing the offending agent first. Transplant is not the first step.",
     "Slide 31 describes an immune mechanism of drug injury, but the lecture never gives corticosteroids as treatment. Its first step is removing the drug.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-digestive/02.webp",
      "lec": "Digestive and nutrition function",
      "n": 2
     },
     {
      "src": "files/slides/fa-digestive/29.webp",
      "lec": "Digestive and nutrition function",
      "n": 29
     },
     {
      "src": "files/slides/fa-digestive/31.webp",
      "lec": "Digestive and nutrition function",
      "n": 31
     },
     {
      "src": "files/slides/fa-digestive/45.webp",
      "lec": "Digestive and nutrition function",
      "n": 45
     },
     {
      "src": "files/slides/fa-digestive/48.webp",
      "lec": "Digestive and nutrition function",
      "n": 48
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Antituberculosis Therapy-Induced Acute Liver Failure in a Renal Transplant Recipient: A Case Report",
   "j": "Gajić S et al. Cureus, 2024",
   "pub": "Cureus, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11753582"
  },
  "dx": "Acute liver failure from antituberculosis drug-induced liver injury in a renal transplant recipient. His AST, ALT and INR improved by day 20 after the drugs were stopped, but he later died in intensive care from sepsis after perforated diverticulitis."
 },
 {
  "id": "fa-v-isoniazid-labs",
  "subject": "firstaid",
  "lecs": [
   "fa-digestive"
  ],
  "title": "Five months of a preventive tablet",
  "stem": "A 60-year-old woman with no alcohol use has taken isoniazid 300 mg daily for about 5 months for latent tuberculosis. She now has 15 days of upper abdominal pain, nausea, progressive jaundice, fatigue, pale stools and dark urine. Her ALT is 1571 U/L, total bilirubin 15.9 mg/dL, INR 3.33 and albumin 2.6 g/dL.",
  "qs": [
   {
    "q": "Which of her results measure what the lecture calls true liver function?",
    "options": [
     "INR and albumin",
     "ALT and INR",
     "Bilirubin and albumin",
     "ALT and bilirubin"
    ],
    "why": "Slide 21 separates markers of liver damage from true tests of liver function, which are prothrombin time and albumin. Albumin is made only in the liver, and clotting factors are largely made there, so her high INR, which expresses the prothrombin time, and her low albumin show synthetic failure. Her ALT shows hepatocyte damage, and slide 20 puts bilirubin among the markers of biliary disease.",
    "notes": [
     "",
     "Her INR is a true test of function, but slide 21 says ALT only reflects enzymes released by damaged hepatocytes.",
     "Her albumin is a true test of function, but slide 20 puts bilirubin among the parameters of biliary disease.",
     "Slide 20 puts ALT among the parameters of liver damage and bilirubin among those of biliary disease. Slide 21 says they do not measure synthetic activity."
    ],
    "slides": [
     {
      "src": "files/slides/fa-digestive/20.webp",
      "lec": "Digestive and nutrition function",
      "n": 20
     },
     {
      "src": "files/slides/fa-digestive/21.webp",
      "lec": "Digestive and nutrition function",
      "n": 21
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Isoniazid-Induced Acute Liver Failure Requiring Liver Transplantation",
   "j": "Almeida MS et al. Cureus, 2022",
   "pub": "Cureus, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9870068"
  },
  "dx": "Isoniazid-induced acute liver failure with grade III hepatic encephalopathy. Isoniazid was stopped, and she received a liver transplant and recovered."
 },
 {
  "id": "fa-v-isoniazid-confusion",
  "subject": "firstaid",
  "lecs": [
   "fa-digestive"
  ],
  "title": "Worse each day on the liver ward",
  "stem": "A 60-year-old woman who has taken isoniazid for about 5 months for latent tuberculosis is admitted with progressive jaundice, pale stools, dark urine and an INR of 3.33. She is conscious and oriented on admission. Over the following days her neurological state worsens, and she is intubated for airway protection with grade III hepatic encephalopathy.",
  "qs": [
   {
    "q": "Which chain from the lecture best explains her brain getting worse?",
    "options": [
     "Bilirubin crosses into the brain and poisons the neurons directly",
     "Missing clotting factors let blood leak into the brain tissue",
     "Ammonia is not made into urea, so astrocytes gain glutamine and swell",
     "Cerebral vessels constrict, so less blood reaches the brain"
    ],
    "why": "Her liver is failing, as her INR shows. Slide 19 says the liver turns ammonia, a waste product of protein breakdown, into urea. Slide 34 shows what happens when it cannot: hyperammonaemia, glutamine accumulation, astrocyte swelling and cytotoxic oedema, with vasogenic oedema and a rise in cerebral blood flow adding to it. That is why slide 48 asks for monitoring for cerebral oedema in acute liver failure.",
    "notes": [
     "Her bilirubin is high, but slide 34 builds the brain oedema of liver failure on ammonia and glutamine, not bilirubin.",
     "Slide 21 ties a high INR to poor synthesis of clotting factors, but slide 34 explains the encephalopathy by brain oedema, not bleeding.",
     "",
     "Slide 34 shows the opposite: a pro-inflammatory state causes cerebral vasodilation and a higher cerebral blood flow."
    ],
    "slides": [
     {
      "src": "files/slides/fa-digestive/19.webp",
      "lec": "Digestive and nutrition function",
      "n": 19
     },
     {
      "src": "files/slides/fa-digestive/21.webp",
      "lec": "Digestive and nutrition function",
      "n": 21
     },
     {
      "src": "files/slides/fa-digestive/34.webp",
      "lec": "Digestive and nutrition function",
      "n": 34
     },
     {
      "src": "files/slides/fa-digestive/48.webp",
      "lec": "Digestive and nutrition function",
      "n": 48
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Isoniazid-Induced Acute Liver Failure Requiring Liver Transplantation",
   "j": "Almeida MS et al. Cureus, 2022",
   "pub": "Cureus, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9870068"
  },
  "dx": "Isoniazid-induced acute liver failure with grade III hepatic encephalopathy. Her first confusion and hallucinations came 2 days after prednisolone was started for a suspected autoimmune cause and were thought possibly steroid related, but she kept worsening after it was stopped. She received a liver transplant, was extubated the next day and recovered. Ammonia was not reported."
 },
 {
  "id": "fa-v-palpitations-belly",
  "subject": "firstaid",
  "lecs": [
   "fa-digestive"
  ],
  "title": "Pain worse than the examination",
  "stem": "A 65-year-old man with paroxysmal atrial fibrillation, coronary artery disease and a past left upper lobe resection for lung cancer has had diffuse, mainly periumbilical abdominal pain since the previous morning, with nausea, vomiting and palpitations. His pain is far worse than his examination, which finds only periumbilical tenderness. His ECG shows atrial fibrillation with a rate in the 160s, and his lactate is raised.",
  "qs": [
   {
    "q": "Which imaging study does the lecture give as the first choice for him?",
    "options": [
     "Upper GI endoscopy of stomach and duodenum",
     "Ultrasound of the liver and gallbladder",
     "CT angiography of the abdominal arteries",
     "Biliary MRI to look for a duct stone"
    ],
    "why": "Severe abdominal pain with little tenderness in a man in atrial fibrillation suggests acute mesenteric ischaemia: slide 35 describes pain out of proportion to the examination. Slide 37 explains why the abdomen stays soft at first: early ischaemia gives visceral pain with minimal tenderness, focal peritoneal signs appear once the ischaemia becomes transmural, and diffuse peritonitis follows full-thickness necrosis. Slide 39 makes CT angiography the initial imaging study of choice.",
    "notes": [
     "Slide 23 lists upper GI endoscopy for dyspepsia, ulcers or upper GI bleeding. It looks at the mucosa and cannot show a mesenteric artery. In the report it showed only gastritis and duodenitis.",
     "Slide 26 uses ultrasound for liver lesions and gallstones. Slide 39 gives CT angiography for mesenteric ischaemia.",
     "",
     "Slide 26 uses biliary MRI for suspected choledocholithiasis. Nothing here points to the bile duct."
    ],
    "slides": [
     {
      "src": "files/slides/fa-digestive/23.webp",
      "lec": "Digestive and nutrition function",
      "n": 23
     },
     {
      "src": "files/slides/fa-digestive/26.webp",
      "lec": "Digestive and nutrition function",
      "n": 26
     },
     {
      "src": "files/slides/fa-digestive/35.webp",
      "lec": "Digestive and nutrition function",
      "n": 35
     },
     {
      "src": "files/slides/fa-digestive/37.webp",
      "lec": "Digestive and nutrition function",
      "n": 37
     },
     {
      "src": "files/slides/fa-digestive/39.webp",
      "lec": "Digestive and nutrition function",
      "n": 39
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "A Rare Case of Transient Mesenteric Ischemia After Atrial Fibrillation With Rapid Ventricular Response Rate",
   "j": "Maraj D et al. Cureus, 2024",
   "pub": "Cureus, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11090469"
  },
  "dx": "Likely transient mesenteric ischaemia from atrial fibrillation with a rapid ventricular response, attributed to possible embolism, in a man taking apixaban. CT angiography showed 75% narrowing of the superior mesenteric artery. His pain settled with rate control, anticoagulation and fluids, without surgery."
 },
 {
  "id": "fa-v-normal-amylase-week",
  "subject": "firstaid",
  "lecs": [
   "fa-digestive"
  ],
  "title": "A normal amylase after a week of pain",
  "stem": "A 36-year-old woman with type 2 diabetes, who stopped her lipid-lowering drugs 12 months ago, has had a week of epigastric pain radiating to her back, with epigastric tenderness. Her amylase is 31 IU/l, within normal limits, and her lipase is mildly raised at 206 IU/l, rising later to 370 IU/L. Her triglycerides are first reported as 2,329 mg/dl, but a re-assay of the same sample gives a corrected value above 10,000 mg/dl.",
  "qs": [
   {
    "q": "How should her team read her pancreatic enzymes?",
    "options": [
     "Pancreatitis hinges on a repeat amylase, which peaks at 24 hours",
     "Pancreatitis is excluded, as amylase rises within hours of pain",
     "Pancreatitis is unlikely, as amylase is more specific than lipase",
     "Pancreatitis stays likely, and her lipase is the marker to trust"
    ],
    "why": "Epigastric pain radiating to the back with very high triglycerides suggests acute pancreatitis caused by hypertriglyceridaemia. Slide 22 warns that amylase may be normal in hypertriglyceridaemia-induced pancreatitis and returns to normal within 3 to 5 days, while she has had a week of pain. Lipase stays raised for 8 to 14 days and has higher sensitivity and specificity, so it is the marker to trust.",
    "notes": [
     "Slide 22 says amylase peaks around 24 hours after onset and is back to normal within 3 to 5 days. A week in, a repeat amylase cannot settle the question.",
     "Amylase does rise within 2 to 12 hours, but slide 22 says it may be normal in hypertriglyceridaemia and is back to normal within 3 to 5 days. A normal value a week in does not exclude pancreatitis.",
     "Slide 22 says the reverse: lipase has higher sensitivity and specificity, and amylase rises in many non-pancreatic conditions.",
     ""
    ],
    "slides": [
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
    "answer": 3
   }
  ],
  "source": {
   "t": "Hypertriglyceridemic pancreatitis associated with confounding laboratory abnormalities",
   "j": "Melnick S et al. Journal of Community Hospital Internal Medicine Perspectives, 2016",
   "pub": "the Journal of Community Hospital Internal Medicine Perspectives, 2016",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4942506"
  },
  "dx": "Presumed hypertriglyceridaemic pancreatitis with a normal amylase, although her CT showed no definite pancreatitis. Her triglycerides fell with intravenous insulin and two plasmapheresis sessions, and her symptoms improved. Plasmapheresis is beyond the course."
 },
 {
  "id": "fa-v-after-cholecystectomy",
  "subject": "firstaid",
  "lecs": [
   "fa-digestive"
  ],
  "title": "Pain to the back three weeks after surgery",
  "stem": "A 38-year-old woman had an ultrasound showing gallstones with sludge, a 12 mm common bile duct and a filling defect in its distal part, then an MRCP showing no duct stone, and a laparoscopic cholecystectomy. Three weeks later she returns with 2 days of nausea, vomiting and severe abdominal pain radiating to her back, with marked right upper quadrant and epigastric tenderness. Her lipase is above 1,200 U/L, her ALT 457 U/L, alkaline phosphatase 187 U/L and total bilirubin 1.5 mg/dL, and CT shows a mildly oedematous pancreas without a visible duct stone.",
  "qs": [
   {
    "q": "Her team concludes that her common bile duct is still obstructed. Which procedure does the lecture give for her?",
    "options": [
     "An EGD to clear her common bile duct",
     "A transhepatic drain to clear her common bile duct",
     "An echo-endoscopy to clear her common bile duct",
     "An ERCP to clear her common bile duct"
    ],
    "why": "Slide 41 says gallstones and alcohol cause 80% of acute pancreatitis, and slide 43 shows how a stone passing through the ampulla of Vater blocks the pancreatic duct and starts autodigestion. Removing her gallbladder did not remove stones already in the bile duct. Slide 47 gives ERCP for biliary obstruction in acute pancreatitis, and in the report ERCP removed a duct stone and sludge. Beyond the course, the ASGE 2019 guideline keeps ERCP for a stone seen on imaging, cholangitis, or a bilirubin above 4 mg/dL with a dilated duct, and with abnormal liver tests alone it usually checks first with EUS or MRCP (https://pubmed.ncbi.nlm.nih.gov/30979521/).",
    "notes": [
     "Slide 23 uses upper GI endoscopy, EGD, to look at the oesophagus, stomach and duodenum for dyspepsia, ulcers or bleeding. It does not enter the bile duct. Slide 47 gives ERCP for biliary obstruction in acute pancreatitis.",
     "Slide 47 gives ERCP for biliary obstruction in acute pancreatitis. Beyond the course, a drain placed through the skin and liver, a transhepatic drain, can decompress a blocked duct, but it is kept for when ERCP fails or is not possible.",
     "Slide 26 uses echo-endoscopy to diagnose and stage pancreatic cancer and to evaluate biliary strictures and stones. It finds duct stones but does not remove them. Slide 47 gives ERCP for biliary obstruction in acute pancreatitis.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-digestive/23.webp",
      "lec": "Digestive and nutrition function",
      "n": 23
     },
     {
      "src": "files/slides/fa-digestive/26.webp",
      "lec": "Digestive and nutrition function",
      "n": 26
     },
     {
      "src": "files/slides/fa-digestive/41.webp",
      "lec": "Digestive and nutrition function",
      "n": 41
     },
     {
      "src": "files/slides/fa-digestive/43.webp",
      "lec": "Digestive and nutrition function",
      "n": 43
     },
     {
      "src": "files/slides/fa-digestive/47.webp",
      "lec": "Digestive and nutrition function",
      "n": 47
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Gallstone Pancreatitis Post Laparoscopic Cholecystectomy: A Case Report",
   "j": "Hines JH, Pillai S. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10309077"
  },
  "dx": "Gallstone pancreatitis three weeks after laparoscopic cholecystectomy, from retained common bile duct stones with mild papillary stenosis. ERCP with biliary sphincterotomy and balloon extraction cleared the duct, and she went home on day three."
 },
 {
  "id": "fa-v-ibuprofen-black-stools",
  "subject": "firstaid",
  "lecs": [
   "fa-case-gi-bleeding"
  ],
  "title": "Eight weeks of tablets for her joints",
  "stem": "A 31-year-old woman with rheumatoid arthritis has been taking ibuprofen 600 mg twice daily on her own for 8 weeks. She presents with nausea, vomiting, severe abdominal pain and black, tarry stools. Her supine blood pressure is 90/30 mmHg, her heart rate 130 per minute and her haemoglobin 7.21 g/dL.",
  "qs": [
   {
    "q": "Going by her heart rate on the ATLS table in the case study, which class does she fit, and what does the case study expect of that class?",
    "options": [
     "Class III, where fluids give a transient or no response",
     "Class II, where fluids give a transient or no response",
     "Class II, where fluids restore her stability",
     "Class III, where fluids restore her stability"
    ],
    "why": "Melaena with abdominal pain after weeks of NSAIDs points to a bleeding peptic ulcer. Slide 11 gives class II a heart rate of 100 to 120 and class III a heart rate of 120 to 140, about 30 to 40% of the blood volume lost, so her 130 per minute sits in class III. Slide 11 warns that the classes overlap, and her pulse pressure of 60 mmHg is not narrowed, which is why the question goes by her heart rate. Slide 12 says stages I and II still compensate and fluids restore stability, while stage III gives a transient or no response because bleeding continues, so she needs blood and source control. In the report she received a red cell transfusion and an intravenous PPI.",
    "notes": [
     "",
     "Slide 11 gives class II a heart rate of 100 to 120. Her 130 falls in the class III range of 120 to 140. A transient or no response is the stage III pattern.",
     "Slide 11 gives class II a heart rate of 100 to 120, and her 130 falls in the class III range. Fluids restoring stability is the stage I and II pattern.",
     "Class III is right, but slide 12 says stage III gives a transient or no response to fluids because bleeding continues. Restored stability is the stage I and II pattern."
    ],
    "slides": [
     {
      "src": "files/slides/fa-case-gi-bleeding/11.webp",
      "lec": "Case study: massive upper GI bleeding",
      "n": 11
     },
     {
      "src": "files/slides/fa-case-gi-bleeding/12.webp",
      "lec": "Case study: massive upper GI bleeding",
      "n": 12
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Association of CYP2C9*3 and CYP2C8*3 Non-Functional Alleles with Ibuprofen-Induced Upper Gastrointestinal Toxicity in a Saudi Patient",
   "j": "Bagher AM. Case Reports in Medicine, 2023",
   "pub": "Case Reports in Medicine, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10382241"
  },
  "dx": "A bleeding NSAID-induced ulcer of the gastric antrum, 1 x 1 cm with a visible vessel, negative for H. pylori. She received an intravenous PPI and red cell transfusion and went home after 2 days. Her slow ibuprofen metabolism from CYP2C9 and CYP2C8 variants is beyond the course."
 },
 {
  "id": "fa-v-clips-failed",
  "subject": "firstaid",
  "lecs": [
   "fa-case-gi-bleeding"
  ],
  "title": "The ulcer that kept bleeding",
  "stem": "An 87-year-old man taking ibuprofen for chronic back pain has known NSAID-induced duodenal ulcers and is in intensive care for recurrent upper GI bleeding, already treated once with endoclips. The next day his haemoglobin falls again and his blood pressure drops to 80/50 mmHg. After transfusion and fluid boluses, emergency endoscopy shows continuous oozing from a posterior duodenal bulb ulcer, and endoclips and haemostatic spray fail to stop it.",
  "qs": [
   {
    "q": "What does the case study give as the next step?",
    "options": [
     "High-dose intravenous PPI, waiting for the clot to hold",
     "A further adrenaline injection into the ulcer",
     "Angiographic embolization of the bleeding artery",
     "Intravenous tranexamic acid to stabilise the clot"
    ],
    "why": "He is bleeding again with hypotension despite resuscitation, and endoscopic haemostasis has failed. Slide 27 says that if endoscopic haemostasis fails, the next step is embolization or surgery. Of the two, only embolization is offered here. Beyond the course, current guidance prefers it, keeping surgery for when it fails or is not available. In the report angiography found the gastroduodenal artery spurting, and embolization stopped it.",
    "notes": [
     "Slide 28 gives high-dose PPI for 72 hours after haemostasis to protect the clot. It does not replace stopping an active bleed.",
     "Slide 28 combines adrenaline injection with clips or thermal coagulation and says never adrenaline alone. Clips have already failed here.",
     "",
     "Slide 27 says tranexamic acid is not recommended: no benefit on bleeding or death, and more thrombosis in the HALT-IT trial."
    ],
    "slides": [
     {
      "src": "files/slides/fa-case-gi-bleeding/27.webp",
      "lec": "Case study: massive upper GI bleeding",
      "n": 27
     },
     {
      "src": "files/slides/fa-case-gi-bleeding/28.webp",
      "lec": "Case study: massive upper GI bleeding",
      "n": 28
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Recurrent Gastrointestinal Bleeding in an Elderly Patient With Peptic Ulcer Disease",
   "j": "Ahmad H et al. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10404137"
  },
  "dx": "Recurrent bleeding from NSAID-induced duodenal bulb ulcers. Angiography showed active spurting from the gastroduodenal artery, which was embolised with gel and coil. Later rebleeds were controlled endoscopically, and he went home with follow-up."
 },
 {
  "id": "fa-v-knee-pills-kidneys",
  "subject": "firstaid",
  "lecs": [
   "fa-case-gi-bleeding"
  ],
  "title": "Little urine after a large haematemesis",
  "stem": "A 58-year-old man who has taken ibuprofen every day for 3 weeks for knee pain vomits a large amount of blood. He is drowsy, pale and clammy, with a heart rate of 134 per minute and a blood pressure of 88/62 mmHg. Despite resuscitation his urine output stays below 0.5 mL/kg/h, and his team suspects acute kidney injury.",
  "qs": [
   {
    "q": "Why does the ibuprofen make his kidney injury more likely?",
    "options": [
     "It blocks prostaglandins that would dilate his afferent arterioles",
     "It blocks aldosterone, so his kidneys lose sodium and water",
     "It blocks angiotensin II that would constrict his efferent arterioles",
     "It blocks ADH, so his kidneys cannot hold on to water"
    ],
    "why": "He is in decompensated haemorrhagic shock, and slide 23 explains how the kidney defends its filtration. In hypovolaemia, prostaglandins dilate the afferent arteriole to protect the GFR, while angiotensin II constricts the efferent arteriole. NSAIDs block the prostaglandins, so the afferent arteriole is left constricted, the GFR collapses and acute kidney injury follows.",
    "notes": [
     "",
     "Slide 23 says aldosterone increases sodium and water reabsorption in hemorrhage. The NSAID danger on that slide is the loss of prostaglandins.",
     "Slide 23 says angiotensin II constricts the efferent arteriole to keep the GFR. NSAIDs do not block it, and its efferent constriction is what still props up the GFR. It is the loss of prostaglandin afferent dilation that makes the GFR collapse.",
     "Slide 23 says ADH is released when effective volume falls and increases water reabsorption. The case study does not say NSAIDs block it."
    ],
    "slides": [
     {
      "src": "files/slides/fa-case-gi-bleeding/23.webp",
      "lec": "Case study: massive upper GI bleeding",
      "n": 23
     }
    ],
    "answer": 0
   }
  ],
  "teach": true
 },
 {
  "id": "fa-v-low-o2-low-co2",
  "subject": "firstaid",
  "lecs": [
   "fa-case-dyspnea"
  ],
  "title": "Wheezing after a cold",
  "stem": "A 22-year-old woman with asthma since childhood stopped her inhaled corticosteroid months ago and uses only salbutamol when needed. After a cold she has chest tightness and wheeze that her inhaler does not relieve, and she speaks in single words with a respiratory rate of 32 per minute, diffuse expiratory wheeze and no crackles. Her blood gas on room air shows a PaO₂ of 58 mmHg and a PaCO₂ of 32 mmHg.",
  "qs": [
   {
    "q": "What explains a low PaO₂ together with a low PaCO₂ in her?",
    "options": [
     "Flooded alveoli form a shunt, and the stiff lung drives rapid breathing",
     "Thickened alveolar walls slow O₂ diffusion more than CO₂ diffusion",
     "Blood flows past poorly aired alveoli, while healthy units wash out CO₂",
     "Rapid breathing at 32 per minute, which lowers both the PaCO₂ and the PaO₂"
    ],
    "why": "This is a severe asthma attack, and slide 17 explains the blood gas by ventilation perfusion mismatch. Blood still flows past alveoli behind narrowed bronchi, so it leaves poorly oxygenated and the PaO₂ falls. The healthy units hyperventilate and wash out CO₂, but cannot add extra oxygen because their haemoglobin is already saturated, so the PaCO₂ falls too.",
    "notes": [
     "Slide 39 describes flooded alveoli and a stiff lung in pulmonary oedema, with crackles. She has asthma, no crackles and a cold as trigger, and slide 39 sums up the asthma patient as narrowed airways with V/Q mismatch.",
     "Slide 17 explains her gas by V/Q mismatch from narrowed airways, not by a diffusion problem. Nothing in her asthma attack thickens the alveolar wall.",
     "",
     "Slide 17 says the hyperventilating units remove extra CO₂ but cannot add extra O₂. Her rapid breathing does not lower the PaO₂, the poorly aired units do."
    ],
    "slides": [
     {
      "src": "files/slides/fa-case-dyspnea/11.webp",
      "lec": "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)",
      "n": 11
     },
     {
      "src": "files/slides/fa-case-dyspnea/17.webp",
      "lec": "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)",
      "n": 17
     },
     {
      "src": "files/slides/fa-case-dyspnea/39.webp",
      "lec": "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)",
      "n": 39
     }
    ],
    "answer": 2
   }
  ],
  "teach": true
 },
 {
  "id": "fa-v-pressure-230",
  "subject": "firstaid",
  "lecs": [
   "fa-case-dyspnea"
  ],
  "title": "Breathless lying down, pressure 230",
  "stem": "A 43-year-old man with coronary artery disease, hypertension, diabetes and an ejection fraction of 35% has had 6 hours of breathlessness that is worse lying down. His blood pressure is 230/120 mmHg, heart rate 115, respiratory rate 30 and SpO₂ 90% on room air. He has coarse crackles in both lungs, and his chest X-ray shows pulmonary oedema.",
  "qs": [
   {
    "q": "Which first treatment fits the case study's plan for him, and why?",
    "options": [
     "IV nitrates with non-invasive ventilation, lowering preload and afterload",
     "Inotropes or vasopressors, supporting a pump that can no longer cope",
     "Nebulised bronchodilators, opening bronchi narrowed by smooth muscle",
     "High-flow oxygen by mask, since his hypoxaemia comes from V/Q mismatch"
    ],
    "why": "Orthopnoea, crackles and pulmonary oedema with a weak left ventricle and a very high pressure fit hydrostatic pulmonary oedema, wet and warm on slide 43. Slide 41 gives non-invasive ventilation, which re-opens the alveoli and lowers preload and afterload, and IV nitrates when the systolic pressure is above 110 mmHg, which dilate veins and arteries. In the report a nitroglycerin bolus and infusion with bilevel ventilation brought his pressure down and his saturation up within an hour.",
    "notes": [
     "",
     "Slide 43 keeps inotropes and vasopressors for cardiogenic shock, wet and cold with a systolic pressure below 90 mmHg. His pressure is 230/120 mmHg.",
     "Slide 19 uses bronchodilators for the bronchospasm of asthma. His crackles come from water in the alveoli, as slide 39 explains.",
     "Slide 39 says his flooded alveoli make a shunt, not a V/Q mismatch, and oxygen corrects a shunt poorly. The alveoli must be re-opened with positive pressure. In the report he did get high-flow oxygen first, then bilevel ventilation."
    ],
    "slides": [
     {
      "src": "files/slides/fa-case-dyspnea/19.webp",
      "lec": "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)",
      "n": 19
     },
     {
      "src": "files/slides/fa-case-dyspnea/39.webp",
      "lec": "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)",
      "n": 39
     },
     {
      "src": "files/slides/fa-case-dyspnea/41.webp",
      "lec": "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)",
      "n": 41
     },
     {
      "src": "files/slides/fa-case-dyspnea/43.webp",
      "lec": "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)",
      "n": 43
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Managing Patients With Sympathetic Crashing Acute Pulmonary Edema (SCAPE) Using the SCAPE Treatment Protocol: A Case Series",
   "j": "Verma A et al. The Permanente Journal, 2024",
   "pub": "the Permanente Journal, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11249274"
  },
  "dx": "Sympathetic crashing acute pulmonary oedema with an ejection fraction of 25 to 30%. A 1000 mcg nitroglycerin bolus and infusion with bilevel ventilation lowered his pressure to 150/113 mmHg within 60 minutes. Angiography then showed a 90% stenosis of the left anterior descending artery, treated by angioplasty."
 },
 {
  "id": "fa-v-toddler-croup-glucose",
  "subject": "firstaid",
  "lecs": [
   "fa-case-dyspnea"
  ],
  "title": "A breathless toddler",
  "stem": "A 22-month-old girl with a week of upper respiratory symptoms and a barky cough is brought for worsening shortness of breath. She is breathing fast with accessory muscle use and grunting, yet air entry is good on both sides with no added sounds and her oxygen saturation is normal. She is given oxygen and several doses of salbutamol but grows progressively lethargic.",
  "qs": [
   {
    "q": "Using the case study's map of dyspnoea, where does her problem most likely sit?",
    "options": [
     "In the blood, as an acidosis that the lungs try to offset",
     "In the alveoli, flooded by a raised capillary pressure",
     "In the airways, as bronchospasm with V/Q mismatch",
     "In the heart, failing against a raised afterload"
    ],
    "why": "Fast, laboured breathing with good air entry, no added sounds and a normal saturation means the lungs themselves are working. Slide 62 says a normal SpO₂ and a clear chest do not exclude a severe disease, and that rapid breathing with normal lungs should make you think of a metabolic acidosis. Slide 61 places diabetic ketoacidosis in the blood, with clear lungs, a normal saturation and breathing that compensates the acidosis. Her glucose proved profoundly high, and she was treated for DKA.",
    "notes": [
     "",
     "Slide 61 gives pulmonary oedema crackles and a saturation of 84%. Her chest is clear and her saturation normal.",
     "Slide 61 gives asthma expiratory wheezing and a low saturation. She has no added sounds, a normal saturation and no response to salbutamol.",
     "Slides 39 and 61 put left heart failure behind flooded alveoli, with crackles and hypoxaemia. Her chest is clear and her saturation normal."
    ],
    "slides": [
     {
      "src": "files/slides/fa-case-dyspnea/02.webp",
      "lec": "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)",
      "n": 2
     },
     {
      "src": "files/slides/fa-case-dyspnea/61.webp",
      "lec": "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)",
      "n": 61
     },
     {
      "src": "files/slides/fa-case-dyspnea/62.webp",
      "lec": "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)",
      "n": 62
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Diabetic ketoacidosis as first presentation of type 1 diabetes mellitus in a young child: Important differential diagnosis for respiratory distress",
   "j": "Gallagher E, Siu HYH. Canadian Family Physician, 2020",
   "pub": "Canadian Family Physician, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7292523"
  },
  "dx": "Diabetic ketoacidosis as the first presentation of type 1 diabetes, first taken for croup. Her blood glucose was profoundly high, and she was treated with the paediatric DKA protocol and admitted. The report gives no blood gas values."
 }
]);
