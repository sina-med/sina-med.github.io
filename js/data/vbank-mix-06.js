/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "mix06-ibuprofen-vomiting",
  "subject": "firstaid",
  "lecs": [
   "fa-case-gi-bleeding",
   "physio-renal-gfr-reg"
  ],
  "title": "Kidneys that failed after a fracture",
  "stem": "A 17-year-old boy broke his shoulder in a motorcycle accident four days ago and has since taken 4 g of ibuprofen in total for the pain. For the last two days he has had abdominal pain and has been vomiting. His creatinine is 2.4 mg/dL, urea 44 mg/dL and potassium 6.3 mmol/L.",
  "qs": [
   {
    "q": "His vomiting has left him short of volume. Which pair names the vessel effect the ibuprofen took away, and the cells inside his kidney that were already signalling to restore his filtration?",
    "options": [
     "Prostaglandins that dilate the efferent arteriole, and granular cells acting as chemoreceptors for NaCl in the filtrate",
     "Prostaglandins that dilate the afferent arteriole, and granular cells acting as chemoreceptors for NaCl in the filtrate",
     "Prostaglandins that dilate the efferent arteriole, and macula densa cells acting as chemoreceptors for NaCl in the filtrate",
     "Prostaglandins that dilate the afferent arteriole, and macula densa cells acting as chemoreceptors for NaCl in the filtrate"
    ],
    "why": "From the GI bleeding case study: in hypovolaemia, prostaglandins dilate the afferent arteriole to protect the filtration rate, and NSAIDs block them, so the filtration rate collapses into an acute kidney injury. From the regulation of GFR lecture: the macula densa cells are the chemoreceptors that sense the NaCl content of the filtrate, and when the filtration rate falls they relax the afferent arteriole to bring it back. The granular cells are described as mechanoreceptors that sense blood pressure in the afferent arteriole and hold renin. His NSAID removed one dilator of the afferent arteriole while his macula densa was calling for the same dilation.",
    "notes": [
     "Both halves are wrong: the prostaglandins dilate the afferent arteriole, and the NaCl chemoreceptors are the macula densa cells, not the granular cells.",
     "The regulation of GFR lecture calls the granular cells mechanoreceptors that sense blood pressure and release renin. The chemoreceptors for filtrate NaCl are the macula densa cells.",
     "The case study places the protective prostaglandin dilation on the afferent arteriole, the vessel that lets blood into the glomerulus.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-case-gi-bleeding/23.webp",
      "lec": "Case study: massive upper GI bleeding",
      "n": 23
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/15.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 15
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/17.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 17
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/18.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 18
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "The Risk of Nonsteroidal Anti-Inflammatory Drugs in Pediatric Medicine: Listen Carefully to Children with Pain",
   "j": "Mboma O et al. Children, 2021",
   "pub": "Children, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8625835"
  },
  "dx": "Ibuprofen induced acute kidney injury in an adolescent with vomiting, with hyperkalaemia. Creatinine fell to 1.2 mg/dL by discharge on day seven, with full recovery."
 },
 {
  "id": "mix06-venous-gas-fire",
  "subject": "firstaid",
  "lecs": [
   "fa-cardiovascular",
   "physio-bioen-balance"
  ],
  "title": "Trapped in a burning room",
  "stem": "A 45-year-old woman was trapped for about an hour in a closed room of her home while furniture burned. She has black marks around her mouth and nostrils and a Glasgow Coma Scale of 5. Her blood pressure is 90/65 mmHg, heart rate 102/min and respiratory rate 18/min. A venous blood gas shows a PO2 of 79.4 mmHg and an oxygen saturation of 95%.",
  "qs": [
   {
    "q": "Cyanide from the burning furniture is suspected. Which pair best describes what cyanide does in her mitochondria and how her venous saturation compares with normal?",
    "options": [
     "It stops electron transport at complex IV, and her venous saturation is far above the normal 70 to 75%",
     "It lets protons leak back past ATP synthase, and her venous saturation is within the normal range of 90 to 95%",
     "It lets protons leak back past ATP synthase, and her venous saturation is far above the normal 70 to 75%",
     "It stops electron transport at complex IV, and her venous saturation is within the normal range of 90 to 95%"
    ],
    "why": "From the energy balance lecture: cyanide inhibits complex IV, cytochrome c oxidase, so electron transport stops and oxygen consumption falls sharply. Letting protons leak back into the matrix is the action of the uncoupler DNP. From the cardiovascular lecture: normal venous saturation is 70 to 75%, and when cells cannot use oxygen the venous saturation may be normal or high despite shock, because by the Fick principle a low consumption leaves the venous content close to the arterial content. Her venous saturation of 95% is therefore far above normal, the sign of cells that have stopped taking up oxygen.",
    "notes": [
     "",
     "Both halves are wrong: cyanide blocks complex IV rather than uncoupling, and normal venous saturation is 70 to 75%, not 90 to 95%.",
     "Letting protons leak back into the matrix is how the energy balance lecture describes DNP, an uncoupler that raises oxygen consumption. Cyanide blocks complex IV.",
     "The cardiovascular lecture gives a normal venous saturation of 70 to 75%. A value of 95% is what arterial blood carries, not normal venous blood."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-balance/04.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 4
     },
     {
      "src": "files/slides/physio-bioen-balance/05.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 5
     },
     {
      "src": "files/slides/fa-cardiovascular-26/19.webp",
      "lec": "Cardiovascular function: shock",
      "n": 19
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Long-Term Neuropsychiatric Sequelae in a Survivor of Cyanide Toxicity Patient With Arterialization",
   "j": "Alqahtani RM et al. Cureus, 2020",
   "pub": "Cureus, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7270887"
  },
  "dx": "Cyanide toxicity from smoke inhalation in a house fire, with arterialised venous blood, treated with a cyanide antidote kit. She survived with mild memory impairment and focal dystonia of the right hand."
 },
 {
  "id": "mix06-dental-abscesses-headache",
  "subject": "firstaid",
  "lecs": [
   "fa-neural",
   "physio-pain"
  ],
  "title": "Headaches in a girl with bad teeth",
  "stem": "An 8-year-old girl with recurrent dental abscesses has had intermittent headaches for a couple of months and repeated vomiting. She became sleepy, then unresponsive, with a Glasgow Coma Scale of 5 to 6. CT shows several supratentorial lesions with swelling around them, and MRI shows multiple rim-enhancing lesions in all lobes.",
  "qs": [
   {
    "q": "Brain abscesses are diagnosed. Which pair names the swelling around her lesions and the kind of pain her headaches are, with the fibres that carry it?",
    "options": [
     "Vasogenic oedema from a leaky blood brain barrier, with pain of the slow type carried in unmyelinated type C fibres",
     "Vasogenic oedema from a leaky blood brain barrier, with pain of the fast type carried in myelinated type A delta fibres",
     "Cytotoxic oedema from failing sodium pumps, with pain of the slow type carried in unmyelinated type C fibres",
     "Cytotoxic oedema from failing sodium pumps, with pain of the fast type carried in myelinated type A delta fibres"
    ],
    "why": "From the neural function lecture: vasogenic oedema results from an abnormally permeable blood brain barrier, and its causes include infection and neoplastic processes. Brain abscess is listed among the causes of raised intracranial pressure. From the pain lecture: inside the skull the pain endings sit in the falx, the tentorium and the arterial walls, which are deep tissues. Fast sharp pain is not felt in deeper tissues, while slow aching pain can arise in almost any deep tissue, and slow pain is carried by unmyelinated type C fibres, fast pain by type A delta fibres. Her headaches are therefore slow pain carried in type C fibres.",
    "notes": [
     "",
     "The pain lecture says fast sharp pain, carried in A delta fibres, is not felt in deeper tissues. The pain endings inside the skull lie in deep tissues, the falx, tentorium and arterial walls, which give slow pain carried in C fibres.",
     "The neural function lecture gives cytotoxic oedema to ischaemia, trauma and haemorrhage. Oedema around an infection is vasogenic, from a leaky barrier.",
     "Both halves are wrong: oedema around an infection is vasogenic, and pain from the deep tissues inside the skull is slow pain carried in C fibres."
    ],
    "slides": [
     {
      "src": "files/slides/fa-neural-26/29.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 29
     },
     {
      "src": "files/slides/fa-neural-26/30.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 30
     },
     {
      "src": "files/slides/fa-neural-26/34.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 34
     },
     {
      "src": "files/slides/physio-pain/08.webp",
      "lec": "Physiology of pain",
      "n": 8
     },
     {
      "src": "files/slides/physio-pain/09.webp",
      "lec": "Physiology of pain",
      "n": 9
     },
     {
      "src": "files/slides/physio-pain/10.webp",
      "lec": "Physiology of pain",
      "n": 10
     },
     {
      "src": "files/slides/physio-pain/23.webp",
      "lec": "Physiology of pain",
      "n": 23
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "A brain populated with space-occupying lesions: identifying the culprit",
   "j": "AlHarmi RA et al. BMJ Case Reports, 2018",
   "pub": "BMJ Case Reports, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5926558"
  },
  "dx": "Multiple brain abscesses of presumed dental origin with perilesional oedema and transtentorial herniation, treated with antibiotics and craniectomy with drainage. She was discharged with mild left arm weakness."
 },
 {
  "id": "mix06-potassium-9-9",
  "subject": "firstaid",
  "lecs": [
   "fa-renal",
   "physio-neurons"
  ],
  "title": "Too weak to get out of bed",
  "stem": "A 68-year-old woman with a salt wasting tubular disorder takes eplerenone and 300 mEq of potassium a day. Over a week her arms and legs have grown weak, and today she cannot get out of bed. Her limbs are flaccid with diminished reflexes and intact sensation. Her potassium is 9.9 mEq/L and her creatinine 2.1 mg/dL, against a baseline of 1.0 mg/dL.",
  "qs": [
   {
    "q": "Which pair best stages her kidney injury and explains the effect of her potassium on her nerve and muscle membranes?",
    "options": [
     "KDIGO stage 1, and a smaller outward potassium gradient makes the resting membrane potential more negative",
     "KDIGO stage 2, and a smaller outward potassium gradient makes the resting membrane potential less negative",
     "KDIGO stage 1, and a smaller outward potassium gradient makes the resting membrane potential less negative",
     "KDIGO stage 2, and a smaller outward potassium gradient makes the resting membrane potential more negative"
    ],
    "why": "From the renal function lecture: KDIGO stage 2 is a creatinine 2 to 2.9 times baseline, and her 2.1 mg/dL against 1.0 is 2.1 times. Hyperkalaemia is listed among the immediate complications of acute kidney injury. From the neurons lecture: the resting potential of about minus 70 mV comes mainly from potassium leaking out down its concentration gradient. A high outside potassium shrinks that gradient, so less potassium leaves and the membrane becomes less negative. That a persistent depolarisation keeps sodium channels inactivated and leaves the muscle unexcitable is beyond the course.",
    "notes": [
     "Both halves are wrong: 2.1 times baseline is stage 2, and a smaller potassium gradient makes the resting potential less negative.",
     "",
     "KDIGO stage 1 is a creatinine 1.5 to 1.9 times baseline. Hers is 2.1 times, which is stage 2.",
     "The neurons lecture builds the negative resting potential from potassium leaving the cell. A smaller gradient lets less leave, so the inside becomes less negative, not more."
    ],
    "slides": [
     {
      "src": "files/slides/fa-renal/28.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 28
     },
     {
      "src": "files/slides/fa-renal/54.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 54
     },
     {
      "src": "files/slides/physio-neurons/48.webp",
      "lec": "Neurons and electrical communication",
      "n": 48
     },
     {
      "src": "files/slides/physio-neurons/51.webp",
      "lec": "Neurons and electrical communication",
      "n": 51
     },
     {
      "src": "files/slides/physio-neurons/52.webp",
      "lec": "Neurons and electrical communication",
      "n": 52
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Acute hyperkalemia leading to flaccid paralysis: a review of hyperkalemic manifestations",
   "j": "Karmacharya P et al. Journal of Community Hospital Internal Medicine Perspectives, 2015",
   "pub": "Journal of Community Hospital Internal Medicine Perspectives, 2015",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4475259"
  },
  "dx": "Severe hyperkalaemia with flaccid paralysis and acute kidney injury in a woman with Gitelman syndrome on potassium supplements and eplerenone. Weakness and ECG changes resolved after emergency dialysis."
 },
 {
  "id": "mix06-glucose-142-ketones",
  "subject": "firstaid",
  "lecs": [
   "fa-endocrine",
   "physio-bioen-atp"
  ],
  "title": "Ketoacidosis with a normal sugar",
  "stem": "A 45-year-old woman with poorly controlled type 2 diabetes was started on empagliflozin five days ago. She has had two days of increasing lethargy and weakness. Her pulse is 106/min and respiratory rate 22/min. Her random glucose is 142 mg/dL, arterial pH 7.03, anion gap 36 and serum ketones above 10 mmol/L.",
  "qs": [
   {
    "q": "Empagliflozin is an SGLT2 inhibitor. Which pair best explains where her ketones come from and why her glucose is not higher?",
    "options": [
     "Fatty acids oxidised when insulin is lacking, and the drug blocks sodium glucose cotransport on the luminal membrane of tubule cells",
     "Glucose that cannot enter cells without insulin, and the drug blocks sodium glucose cotransport on the luminal membrane of tubule cells",
     "Glucose that cannot enter cells without insulin, and the drug blocks sodium glucose cotransport on the basolateral membrane of tubule cells",
     "Fatty acids oxidised when insulin is lacking, and the drug blocks sodium glucose cotransport on the basolateral membrane of tubule cells"
    ],
    "why": "From the endocrine function lecture: in ketoacidosis the cells starve for lack of insulin, so fatty acids are used to produce ketones. Insulin normally inhibits hormone sensitive lipase and fatty acid oxidation in the liver, which keeps keto acid formation down. From the ATP lecture: in the proximal tubule cell, glucose enters from the tubular fluid across the luminal membrane together with sodium through the SGLTs, and the SGLT2 inhibitor blocks this step. On the basolateral, blood side, the cell uses the Na+/K+ ATPase to pump sodium out and GLUTs to let glucose out, with no sodium glucose cotransport. With luminal reabsorption blocked, glucose is lost in her urine, which holds her blood glucose near normal despite the ketoacidosis.",
    "notes": [
     "",
     "The endocrine lecture makes ketones from fatty acids, which insulin normally keeps from being broken down and oxidised. Ketones are not made from glucose.",
     "Both halves are wrong: ketones come from fatty acids, and the sodium glucose cotransport the drug blocks lies on the luminal membrane, while glucose leaves on the basolateral side through GLUTs.",
     "The ATP lecture draws the sodium glucose cotransporters on the luminal side of the proximal tubule cell, facing the tubular fluid. Glucose leaves on the basolateral side through GLUTs, while the Na+/K+ ATPase pumps sodium out there."
    ],
    "slides": [
     {
      "src": "files/slides/fa-endocrine/29.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 29
     },
     {
      "src": "files/slides/fa-endocrine/31.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 31
     },
     {
      "src": "files/slides/physio-bioen-atp/18.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 18
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "SGLT-2 Inhibitor-Associated Euglycemic Diabetic Ketoacidosis: A Case Report and a Literature Review",
   "j": "Mahfooz RS et al. Cureus, 2022",
   "pub": "Cureus, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9313009"
  },
  "dx": "Euglycaemic diabetic ketoacidosis five days after starting empagliflozin, treated with fluids, insulin and potassium, with full recovery."
 },
 {
  "id": "mix06-valve-epigastric-pain",
  "subject": "firstaid",
  "lecs": [
   "fa-digestive",
   "physio-pain"
  ],
  "title": "Sudden epigastric pain with a mechanical valve",
  "stem": "A 60-year-old woman with a mechanical mitral valve on warfarin has sudden severe epigastric pain, vomiting and a small amount of dark red rectal blood. She is in a new atrial fibrillation. Her abdomen is soft, tender only in the epigastrium, and her lactate is 4.1 mmol/L.",
  "qs": [
   {
    "q": "An embolus has blocked her superior mesenteric artery. Which pair names the bowel this artery threatens and the fibres carrying her early pain?",
    "options": [
     "The left colon and the rectum, with pain carried by fast myelinated A delta fibres",
     "The small intestine and right colon, with pain carried by fast myelinated A delta fibres",
     "The small intestine and right colon, with pain carried by slow unmyelinated C fibres",
     "The left colon and the rectum, with pain carried by slow unmyelinated C fibres"
    ],
    "why": "From the digestive function lecture: acute mesenteric ischaemia is a sudden hypoperfusion of the small intestine and the right side of the colon, and superior mesenteric occlusion first causes crampy visceral pain with minimal tenderness, before transmural ischaemia brings peritoneal signs. From the pain lecture: ischaemia of viscera excites pain endings, and essentially all visceral pain from the abdomen travels in small type C fibres, which carry slow, poorly localised, aching pain. Fast A delta pain is sharp and is not felt in deep tissues.",
    "notes": [
     "Both halves are wrong: the superior mesenteric territory is the small intestine and right colon, and visceral pain travels in C fibres.",
     "The pain lecture sends essentially all abdominal visceral pain through type C fibres. Fast sharp pain from A delta fibres is not felt in deep tissues.",
     "",
     "The digestive lecture defines acute mesenteric ischaemia as hypoperfusion of the small intestine and the right side of the colon."
    ],
    "slides": [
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
      "src": "files/slides/physio-pain/08.webp",
      "lec": "Physiology of pain",
      "n": 8
     },
     {
      "src": "files/slides/physio-pain/41.webp",
      "lec": "Physiology of pain",
      "n": 41
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Lessons of the month 1: Mesenteric ischaemia secondary to infective endocarditis",
   "j": "Quek E et al. Clinical Medicine, 2022",
   "pub": "Clinical Medicine, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9135078"
  },
  "dx": "Small bowel infarction from an embolic superior mesenteric artery occlusion due to infective endocarditis of a prosthetic mitral valve, missed on the first CT. She died."
 },
 {
  "id": "mix06-pale-after-a-fall",
  "subject": "firstaid",
  "lecs": [
   "fa-cardiovascular",
   "physio-renal-onsite"
  ],
  "title": "Pale and dizzy nine hours after a fall",
  "stem": "A 71-year-old man on apixaban for atrial fibrillation fell at home. Nine hours after a first emergency visit he returns with a blood pressure of 69/48 mmHg, pallor and dizziness that worsens when he changes position. His haemoglobin has fallen to 6.0 g/dL, and CT shows a large subcapsular haematoma of the spleen with active venous bleeding.",
  "qs": [
   {
    "q": "Which pair best describes his circulation and the kidney cells that release renin in response?",
    "options": [
     "A low systemic vascular resistance with a low central venous pressure, and granular cells in the afferent arteriole",
     "A low systemic vascular resistance with a low central venous pressure, and macula densa cells in the nephron loop",
     "A high systemic vascular resistance with a low central venous pressure, and granular cells in the afferent arteriole",
     "A high systemic vascular resistance with a low central venous pressure, and macula densa cells in the nephron loop"
    ],
    "why": "From the cardiovascular lecture: in hypovolaemic shock the preload and central venous pressure are low, and the systemic vascular resistance rises as the body compensates. Only distributive shock has a low resistance. From the renal on-site revision: the granular cells wrapped around the afferent arteriole hold renin in their granules and sense blood pressure, and sympathetic fibres trigger its release when pressure drops. The macula densa senses the NaCl of the filtrate and signals to the granular cells, but it does not itself release renin.",
    "notes": [
     "The cardiovascular lecture gives a low systemic vascular resistance only to distributive shock. In bleeding, resistance rises to compensate.",
     "Both halves are wrong: resistance rises in hypovolaemic shock, and renin comes from the granular cells, not from the macula densa.",
     "",
     "The renal revision places renin in the granules of the granular cells of the afferent arteriole. The macula densa senses filtrate NaCl and signals to them."
    ],
    "slides": [
     {
      "src": "files/slides/fa-cardiovascular-26/32.webp",
      "lec": "Cardiovascular function: shock",
      "n": 32
     },
     {
      "src": "files/slides/fa-cardiovascular-26/33.webp",
      "lec": "Cardiovascular function: shock",
      "n": 33
     },
     {
      "src": "files/slides/physio-renal-onsite/07.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 7
     },
     {
      "src": "files/slides/physio-renal-onsite/09.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 9
     },
     {
      "src": "files/slides/physio-renal-onsite/11.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 11
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Close Call After a Fall: Understanding Traumatic and Atraumatic Splenic Rupture and Its Life-Threatening Consequences",
   "j": "Lotfi CL et al. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10586229"
  },
  "dx": "Delayed splenic rupture with a subcapsular haematoma and active bleeding after a fall in an anticoagulated man, transfused and flown for emergency surgery."
 }
]);
