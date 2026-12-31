/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "mix01-pheo-steroid-trigger",
  "subject": "physio",
  "lecs": [
   "physio-stress",
   "biochem-adrenal-medulla"
  ],
  "title": "Headache two days after an elbow injection",
  "stem": "A 45-year-old man has had hypertension since age 44, controlled with lisinopril. He received an intra-articular injection of 2 mg betamethasone into his right elbow for joint pain. Two days later he felt generally fatigued, and two hours after that he developed a sudden, severe headache. His blood pressure is 240/126 mmHg, pulse 120/min, temperature 37.6°C and respiratory rate 25/min, and he is sweating heavily.",
  "qs": [
   {
    "q": "Work-up later finds a catecholamine secreting tumour of his left adrenal medulla. Which pair of actions of the injected glucocorticoid best explains how it could set off this crisis?",
    "options": [
     "It makes the medulla synthesise more adrenaline and noradrenaline, and it is permissive for their action on vessels",
     "It makes the medulla synthesise more adrenaline and noradrenaline, and it raises pituitary ACTH, which drives the tumour",
     "It blocks the alpha 2 receptors that brake noradrenaline release, and it raises pituitary ACTH, which drives the tumour",
     "It blocks the alpha 2 receptors that brake noradrenaline release, and it is permissive for catecholamine action on vessels"
    ],
    "why": "From the adrenal medulla lecture: cortisol stimulates the synthesis of adrenaline and noradrenaline, so a glucocorticoid can raise the output of a tumour made of medullary cells. From the stress lecture: glucocorticoids have a permissive action for catecholamines on the vessels, so the same hormone level constricts arterioles more and pushes the pressure higher. The stress lecture also makes circulating cortisol the main inhibitor of ACTH, so a steroid lowers ACTH rather than raising it. The alpha 2 receptors on axon terminals inhibit noradrenaline release, and the course gives glucocorticoids no action on them.",
    "notes": [
     "",
     "The stress lecture makes circulating cortisol the major inhibitory factor for CRH and ACTH, so a glucocorticoid lowers ACTH instead of raising it.",
     "Neither half fits the course: cortisol stimulates catecholamine synthesis, not alpha 2 blockade, and cortisol inhibits ACTH rather than raising it.",
     "The adrenal medulla lecture describes alpha 2 receptors as brakes on noradrenaline release but gives cortisol no effect on them. It does say cortisol stimulates catecholamine synthesis."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-adrenal-medulla/07.webp",
      "lec": "Adrenal medulla hormones",
      "n": 7
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/09.webp",
      "lec": "Adrenal medulla hormones",
      "n": 9
     },
     {
      "src": "files/slides/physio-stress/20.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 20
     },
     {
      "src": "files/slides/physio-stress/18.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 18
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Pheochromocytoma presenting with severe hyperglycemia and metabolic acidosis following intra-articular glucocorticoid administration: a case report",
   "j": "Tomoyasu M et al. Journal of Medical Case Reports, 2019",
   "pub": "Journal of Medical Case Reports, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6320610"
  },
  "dx": "Pheochromocytoma of the left adrenal gland presenting as a crisis two days after an intra-articular betamethasone injection. It was removed by left adrenalectomy, with no recurrence over 28 months."
 },
 {
  "id": "mix01-pheo-blood-gas",
  "subject": "physio",
  "lecs": [
   "physio-stress",
   "biochem-acid-base"
  ],
  "title": "A blood gas during a hypertensive crisis",
  "stem": "A 45-year-old man with treated hypertension arrives by ambulance with a sudden, severe headache. His blood pressure is 240/126 mmHg, pulse 120/min and respiratory rate 25/min, and he is sweating heavily. Arterial blood shows pH 7.21, PaCO2 30.2 mmHg and bicarbonate 11.8 mmol/L, with an anion gap of 26.2 mEq/L. Work-up later finds an adrenal tumour secreting adrenaline and noradrenaline.",
  "qs": [
   {
    "q": "Which pair best describes his blood gas and the source of the extra acid?",
    "options": [
     "A respiratory acidosis that the kidneys partly offset by keeping bicarbonate, from more glycolysis and less flow to inactive organs",
     "A metabolic acidosis that the lungs partly offset by lowering PaCO2, from more glycolysis and less flow to inactive organs",
     "A metabolic acidosis that the lungs partly offset by lowering PaCO2, from less glycolysis and fat burned into ketone bodies",
     "A respiratory acidosis that the kidneys partly offset by keeping bicarbonate, from less glycolysis and fat burned into ketone bodies"
    ],
    "why": "From the acid-base biochemistry lecture: a low pH with a low bicarbonate is a metabolic acidosis, and the respiratory centres answer it with hyperventilation that lowers PaCO2. His raised anion gap points to an unmeasured acid. From the stress lecture: the sympathetic adrenomedullary response raises cellular metabolic rate and liver and muscle glycolysis, and it constricts arterioles to the gut, kidneys and other inactive organs. More glycolysis with less blood flow fits an acid of glycolytic origin, and the report measured lactate at 11.75 mmol/L with ketone bodies not raised. How poorly perfused tissue turns pyruvate into lactate is beyond the course.",
    "notes": [
     "A respiratory acidosis needs a raised PaCO2. His PaCO2 is below the 37 to 43 mmHg range, which is the lungs offsetting a metabolic acidosis.",
     "",
     "The stress lecture lists increased liver and muscle glycolysis among the fight or flight responses, not a fall in glycolysis.",
     "His PaCO2 is low, so this is not a respiratory acidosis, and the stress lecture says catecholamines increase glycolysis rather than reducing it."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-acid-base/13.webp",
      "lec": "Acid-base balance",
      "n": 13
     },
     {
      "src": "files/slides/biochem-acid-base/24.webp",
      "lec": "Acid-base balance",
      "n": 24
     },
     {
      "src": "files/slides/biochem-acid-base/25.webp",
      "lec": "Acid-base balance",
      "n": 25
     },
     {
      "src": "files/slides/physio-stress/15.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 15
     },
     {
      "src": "files/slides/physio-stress/16.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 16
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Pheochromocytoma presenting with severe hyperglycemia and metabolic acidosis following intra-articular glucocorticoid administration: a case report",
   "j": "Tomoyasu M et al. Journal of Medical Case Reports, 2019",
   "pub": "Journal of Medical Case Reports, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6320610"
  },
  "dx": "Pheochromocytoma presenting with severe hyperglycaemia and lactic acidosis, first treated as diabetic ketoacidosis. Normal insulin secretion and low ketone bodies pointed away from diabetes."
 },
 {
  "id": "mix01-cushing-fractures",
  "subject": "physio",
  "lecs": [
   "physio-stress",
   "biochem-calcium"
  ],
  "title": "Back pain without a fall",
  "stem": "A 47-year-old man with obesity, who has smoked 20 pack-years, has had about a month of left-sided chest pain and mid-back pain without any trauma. Chest CT shows compression fractures of the T4 and T6 vertebrae, and a vertebral biopsy finds no tumour or infection. A dexamethasone suppression test is positive, and imaging confirms a cortisol secreting nodule in the right adrenal gland.",
  "qs": [
   {
    "q": "His team reviews how his cortisol excess acts with other hormones and on his calcium balance. Which pair of cortisol actions is right?",
    "options": [
     "Cortisol blunts the actions of glucagon and catecholamines, and it lowers both bone mineralisation and gut calcium absorption",
     "Cortisol is permissive for the actions of glucagon and catecholamines, and it lowers both bone mineralisation and gut calcium absorption",
     "Cortisol is permissive for the actions of glucagon and catecholamines, and it lowers bone mineralisation but raises gut calcium absorption",
     "Cortisol blunts the actions of glucagon and catecholamines, and it lowers bone mineralisation but raises gut calcium absorption"
    ],
    "why": "From the stress lecture: among the metabolic effects of glucocorticoids, cortisol has anti-insulin effects and a permissive action for glucagon and catecholamines, and on the vessels it is again permissive for catecholamines. It supports these hormones rather than blunting them. From the calcium-phosphate lecture: cortisol is not a regulating hormone of calcium balance, but it decreases bone mineralisation and decreases calcium absorption. Oestrogens are the hormones that lecture credits with raising both. Weaker bone explains vertebral fractures without trauma. His bone density scan was in fact normal, which the authors discuss, and that point is beyond the course.",
    "notes": [
     "The stress lecture gives cortisol a permissive action for glucagon and catecholamines, on metabolism and on the vessels. It does not blunt them.",
     "",
     "The calcium-phosphate lecture lists cortisol as decreasing calcium absorption as well as bone mineralisation. It does not raise gut absorption.",
     "Cortisol is permissive for glucagon and catecholamines rather than blunting them, and it decreases calcium absorption rather than raising it."
    ],
    "slides": [
     {
      "src": "files/slides/physio-stress/20.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 20
     },
     {
      "src": "files/slides/biochem-calcium/19.webp",
      "lec": "Calcium-phosphate balance",
      "n": 19
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Secondary Osteoporosis with Normal Bone Mineral Density: A Case of Compression Fracture and Spinal Cord Injury in Cushing's Disease",
   "j": "Sarraj M et al. Spine Surgery and Related Research, 2023",
   "pub": "Spine Surgery and Related Research, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10447193"
  },
  "dx": "Endogenous hypercortisolism from a cortisol secreting right adrenal adenoma, with osteoporotic T4 and T6 compression fractures despite a normal bone density scan. A later fall caused a complete T6 spinal cord injury."
 },
 {
  "id": "mix01-ganglioneuroblastoma",
  "subject": "physio",
  "lecs": [
   "physio-intro-neuro",
   "biochem-adrenal-medulla"
  ],
  "title": "A boy with a bulging chest wall",
  "stem": "A 3-year-old boy is brought in for a protrusion of the front of his chest. He has severe hypertension, with systolic pressures of 160 to 200 mmHg, and left-sided heart failure with an ejection fraction of 27%. Serum norepinephrine is above 2,000 pg/mL. Abdominal CT shows a 7 by 6.5 cm solid right adrenal mass with internal calcification.",
  "qs": [
   {
    "q": "The tumour proves to belong to the neuroblastoma family, the medullary tumour of early childhood. Which pair is right about how nerves stimulate the normal adrenal medulla and the first line test for this tumour?",
    "options": [
     "Its preganglionic sympathetic fibres release acetylcholine onto nicotinic receptors, and 24 hour urine is assayed for dopamine and vanillylmandelic acid",
     "Its preganglionic sympathetic fibres release acetylcholine onto nicotinic receptors, and plasma is assayed for metanephrine and normetanephrine",
     "Its sympathetic nerve terminals release noradrenaline onto adrenergic receptors, and 24 hour urine is assayed for dopamine and vanillylmandelic acid",
     "Its sympathetic nerve terminals release noradrenaline onto adrenergic receptors, and plasma is assayed for metanephrine and normetanephrine"
    ],
    "why": "From the neurophysiology introduction: the adrenal gland is an exception in the sympathetic system. Its preganglionic neurons do not synapse in the paravertebral ganglion but synapse directly on the gland, release acetylcholine and activate nicotinic receptors, and the gland then releases epinephrine and norepinephrine into the blood. From the adrenal medulla lecture: neuroblastoma is the tumour of early childhood, and its first line test is a 24 hour urine assay of dopamine and vanillylmandelic acid. Plasma metanephrine and normetanephrine are the first line test for pheochromocytoma, the adult tumour. His tumour proved to be a ganglioneuroblastoma, and his baseline urine vanillylmandelic acid was 57.1 mg/day, against a normal below 18.",
    "notes": [
     "",
     "The adrenal medulla lecture gives plasma metanephrine and normetanephrine as the first line test for pheochromocytoma, the tumour of adults aged 20 to 50, not for neuroblastoma in a young child.",
     "The neurophysiology lecture says the preganglionic neurons on the adrenal gland release acetylcholine and activate nicotinic receptors. Noradrenaline is what the gland itself releases into the blood.",
     "Both halves are wrong: the nerve terminals on the medulla release acetylcholine onto nicotinic receptors, and plasma metanephrines are the first line test for pheochromocytoma in adults."
    ],
    "slides": [
     {
      "src": "files/slides/physio-intro-neuro/40.webp",
      "lec": "Introduction to neurophysiology",
      "n": 40
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/17.webp",
      "lec": "Adrenal medulla hormones",
      "n": 17
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/19.webp",
      "lec": "Adrenal medulla hormones",
      "n": 19
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Childhood neuroblastoma masquerading as pheochromocytoma: case report",
   "j": "Moon SB. International Medical Case Reports Journal, 2016",
   "pub": "International Medical Case Reports Journal, 2016",
   "u": "https://www.dovepress.com/childhood-neuroblastoma-masquerading-as-pheochromocytoma-case-report-peer-reviewed-article-IMCRJ"
  },
  "dx": "Ganglioneuroblastoma, intermixed type, INSS stage I, of the right adrenal gland, secreting norepinephrine. His hypertension and heart failure resolved after adrenalectomy."
 },
 {
  "id": "mix01-mi-ear-pain",
  "subject": "physio",
  "lecs": [
   "physio-pain",
   "biochem-cardiac"
  ],
  "title": "Fullness and pain in both ears",
  "stem": "A 47-year-old man with hypertension and coronary artery disease has had two earlier non ST elevation infarctions treated with three stents. Since the morning he has had pain and fullness in both ears, which does not spread elsewhere. He has no chest pain. His ECG shows inferior Q waves and nonspecific lateral ST changes. Troponin is normal on arrival and peaks 24 hours later, and catheterisation finds occlusive disease of two obtuse marginal branches. His ear pain resolves after angioplasty.",
  "qs": [
   {
    "q": "Which pair best explains where he felt the pain and why troponin was the marker used to confirm the infarction?",
    "options": [
     "Heart pain fibres run in the same nerve as ear fibres and excite them directly, and troponin I and T have cardiac specific forms",
     "Heart pain fibres share second order neurons with fibres from a surface area, and troponin rises after ischaemia but not in myocarditis",
     "Heart pain fibres run in the same nerve as ear fibres and excite them directly, and troponin rises after ischaemia but not in myocarditis",
     "Heart pain fibres share second order neurons with fibres from a surface area, and troponin I and T have cardiac specific forms"
    ],
    "why": "From the pain lecture: in referred pain, branches of visceral pain fibres synapse on the same second order neurons that receive pain signals from a body surface area, so the brain feels the pain as coming from that area. Visceral pain itself is less sharp and poorly localised. From the cardiac biochemistry lecture: troponins replaced the older markers, myoglobin, CK, CK-MB, AST and LDH, because these are not specific to the heart, while troponin T and troponin I have cardiac isoforms, cTnT and cTnI. The same lecture lists non ischaemic causes of a troponin rise, such as myocarditis and drug toxicity. Which nerves carry referred pain to the ear in particular is beyond the course.",
    "notes": [
     "The pain lecture places the shared pathway at the second order neurons, where visceral fibres synapse on the same neurons that receive surface pain. It does not describe fibres exciting each other along a nerve.",
     "The cardiac lecture lists myocarditis, drug toxicity and pericarditis among causes of a troponin rise outside coronary syndromes. Its specificity comes from the cardiac isoforms.",
     "Referred pain comes from convergence on shared second order neurons, not from fibres exciting each other in a nerve, and troponin can also rise in myocarditis.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-pain/39.webp",
      "lec": "Physiology of pain",
      "n": 39
     },
     {
      "src": "files/slides/physio-pain/40.webp",
      "lec": "Physiology of pain",
      "n": 40
     },
     {
      "src": "files/slides/physio-pain/42.webp",
      "lec": "Physiology of pain",
      "n": 42
     },
     {
      "src": "files/slides/biochem-cardiac/05.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 5
     },
     {
      "src": "files/slides/biochem-cardiac/07.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 7
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Myocardial Infarction Presenting as Ear Fullness and Pain",
   "j": "Ugalde I et al. Journal of Investigative Medicine High Impact Case Reports, 2018",
   "pub": "Journal of Investigative Medicine High Impact Case Reports, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5846929"
  },
  "dx": "Acute coronary syndrome, a non ST elevation myocardial infarction from occlusive disease of the second and fourth obtuse marginal branches, presenting as bilateral otalgia. Two drug eluting stents relieved the ear pain."
 },
 {
  "id": "mix01-rhabdo-troponin",
  "subject": "physio",
  "lecs": [
   "physio-muscle-1",
   "biochem-cardiac"
  ],
  "title": "Aching muscles and dark urine",
  "stem": "A 22-year-old man with 4 days of upper respiratory symptoms and 2 days of generalised muscle cramps is sent home from the emergency department with supportive care. Three days later he returns with worse generalised muscle pain and darker urine, despite taking ibuprofen for the pain, and his arm and thigh muscles are tender. His creatine kinase is above 40,000 U/L, and his urine is positive for myoglobin. His troponin I is 0.03 ng/mL, at the limit of the normal range of below 0.03 ng/mL.",
  "qs": [
   {
    "q": "His skeletal muscle fibres are breaking down, yet troponin I stays at the normal limit. Which pair is right?",
    "options": [
     "Troponin is a structural filament that spans half of each sarcomere, and cardiac troponin I is a heart isoform",
     "Troponin is a structural filament that spans half of each sarcomere, and troponin is released by ischaemic death, which his fibres lack",
     "Troponin is a regulatory protein that controls the sarcomere through calcium binding, and cardiac troponin I is a heart isoform",
     "Troponin is a regulatory protein that controls the sarcomere through calcium binding, and troponin is released by ischaemic death, which his fibres lack"
    ],
    "why": "From the muscle physiology lecture: tropomyosin and troponin are the regulatory proteins that control sarcomere contraction through calcium binding, while the structural protein that spans half a sarcomere is titin. So skeletal fibres do contain troponin. From the cardiac biochemistry lecture: troponin I has three tissue specific isoforms, including cardiac troponin I of the myocardium, and troponin T has separate skeletal and cardiac forms. A cardiac troponin I assay therefore stays near normal when only skeletal muscle is damaged, while CK, which the lecture calls non specific, climbs. The lecture also lists non ischaemic myocardial causes of a troponin rise, so ischaemia is not required for its release.",
    "notes": [
     "The muscle lecture calls troponin a regulatory protein that works through calcium binding. The structural protein spanning half a sarcomere is titin.",
     "Titin, not troponin, spans half the sarcomere, and the cardiac lecture shows troponin can rise without ischaemia, for example in myocarditis.",
     "",
     "The cardiac lecture lists myocarditis and drug toxicity among non ischaemic causes of a troponin rise, so ischaemia is not what limits its release. The cardiac isoform explains the normal result."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-1/12.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 12
     },
     {
      "src": "files/slides/biochem-cardiac/05.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 5
     },
     {
      "src": "files/slides/biochem-cardiac/07.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 7
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Extremely High Creatine Kinase Activity in Rhabdomyolysis without Acute Kidney Injury",
   "j": "Hansrivijit P et al. American Journal of Case Reports, 2020",
   "pub": "American Journal of Case Reports, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7262479"
  },
  "dx": "Non traumatic rhabdomyolysis, with creatine kinase peaking above 150,000 U/L, without acute kidney injury."
 },
 {
  "id": "mix01-adrenal-nodule-alkalosis",
  "subject": "physio",
  "lecs": [
   "physio-renal-acidbase",
   "biochem-steroids"
  ],
  "title": "Weak limbs in a man on amlodipine",
  "stem": "A 73-year-old man has taken amlodipine for hypertension for about ten years. He now presents with severe weakness of all four limbs. His serum potassium is 1.6 meq/l, and an arterial gas shows pH 7.546 with bicarbonate 37. Abdominal CT shows a 15 mm nodular mass in the left adrenal gland.",
  "qs": [
   {
    "q": "Which pair best explains his low potassium and his high bicarbonate?",
    "options": [
     "Excess aldosterone from the zona glomerulosa, with each H+ the distal tubule secretes returning one bicarbonate to the blood",
     "Excess aldosterone from the zona glomerulosa, with the distal tubule carrying more bicarbonate ions straight across its wall into the blood",
     "Excess cortisol from the zona fasciculata, with each H+ the distal tubule secretes returning one bicarbonate to the blood",
     "Excess cortisol from the zona fasciculata, with the distal tubule carrying more bicarbonate ions straight across its wall into the blood"
    ],
    "why": "From the steroid hormone lecture: aldosterone acts on the distal tubule to retain sodium and eliminate potassium, and primary hyperaldosteronism from a zona glomerulosa adenoma gives raised sodium with low potassium and low H+. Cortisol excess is Cushing syndrome, with adiposity and hyperglycaemia. From the renal acid-base lecture: urine acidification is blood alkalinisation, because for each H+ secreted in the distal tubule by the hydrogen ATPase, one bicarbonate is reabsorbed into the blood. Bicarbonate itself cannot cross the tubule membrane. It must be turned into CO2 and water by carbonic anhydrase and made again inside the cell, so no part of the tubule carries it straight across.",
    "notes": [
     "",
     "The renal acid-base lecture says bicarbonate cannot cross the tubule membrane. In the distal tubule it is made inside the cell from CO2 and water, one for each H+ secreted.",
     "Hypokalaemia with alkalosis and an adrenal nodule is the picture the steroid lecture gives for primary hyperaldosteronism of the zona glomerulosa, not for cortisol excess.",
     "Both halves are wrong: the picture is aldosterone excess, and bicarbonate cannot cross the tubule membrane directly."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-steroids/44.webp",
      "lec": "Steroid hormones",
      "n": 44
     },
     {
      "src": "files/slides/biochem-steroids/61.webp",
      "lec": "Steroid hormones",
      "n": 61
     },
     {
      "src": "files/slides/physio-renal-acidbase/20.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 20
     },
     {
      "src": "files/slides/physio-renal-acidbase/21.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 21
     },
     {
      "src": "files/slides/physio-renal-acidbase/23.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 23
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Hypokalemia induced myopathy as first manifestation of primary hyperaldosteronism: an elderly patient with unilateral adrenal hyperplasia: a case report",
   "j": "Kotsaftis P et al. Cases Journal, 2009",
   "pub": "Cases Journal, 2009",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2740078"
  },
  "dx": "Primary hyperaldosteronism from unilateral adrenal hyperplasia, aldosterone 498 pg/ml with plasma renin activity 0.7 ng/ml/h, revealed by hypokalaemic myopathy. He was normotensive and normokalaemic six months after left adrenalectomy."
 },
 {
  "id": "mix01-addison-hyperkalaemia",
  "subject": "physio",
  "lecs": [
   "physio-renal-onsite",
   "biochem-steroids"
  ],
  "title": "Sudden weakness of all four limbs",
  "stem": "A 60-year-old woman treated for hypothyroidism has had a dry cough and fever for 3 days and has developed severe weakness of all four limbs over 3 hours. For 7 to 8 months she has had brief spells of limb weakness at rest after exertion. Her palmar creases and knuckles are hyperpigmented, and her systolic blood pressure is 86 mmHg. Sodium is 123 mmol/L, potassium 10.4 mmol/L and baseline cortisol 2.87 mcg/dL, barely rising after a short synacthen test.",
  "qs": [
   {
    "q": "Which pair best explains her potassium and names the kidney cells that release renin when her pressure falls?",
    "options": [
     "ACTH, raised by her low cortisol, acts on the kidney to keep potassium, and renin comes from granular cells in the afferent arteriole wall, which sense pressure",
     "ACTH, raised by her low cortisol, acts on the kidney to keep potassium, and renin comes from macula densa cells in the distal tubule wall, which sense pressure",
     "Her adrenal cortex makes too little aldosterone to eliminate potassium, and renin comes from macula densa cells in the distal tubule wall, which sense pressure",
     "Her adrenal cortex makes too little aldosterone to eliminate potassium, and renin comes from granular cells in the afferent arteriole wall, which sense pressure"
    ],
    "why": "From the steroid hormone lecture: aldosterone acts on the distal tubule to retain sodium and eliminate potassium, and Addison disease, primary adrenal insufficiency, lowers both cortisol and aldosterone with hyperkalaemia. ACTH acts on the adrenal cortex, not on the kidney. From the renal revision lecture: the granular cells are modified smooth muscle cells wrapping the afferent arteriole. They hold renin in secretory granules and are mechanoreceptors that sense blood pressure, and sympathetic fibres also trigger their renin release when pressure drops. The macula densa cells are chemoreceptors that respond to the NaCl content of the filtrate. They signal to the granular cells but do not release renin themselves.",
    "notes": [
     "The steroid lecture has ACTH bind the adrenal cortex to drive cortisol and adrenal androgens. It does not act on the kidney, and her potassium comes from missing aldosterone.",
     "ACTH acts on the adrenal cortex, not the kidney, and renin comes from the granular cells of the afferent arteriole, not from the macula densa.",
     "The renal revision lecture makes the macula densa cells chemoreceptors for filtrate NaCl that act on the granular cells. Renin is stored in and released by the granular cells, which sense pressure.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-steroids/44.webp",
      "lec": "Steroid hormones",
      "n": 44
     },
     {
      "src": "files/slides/biochem-steroids/52.webp",
      "lec": "Steroid hormones",
      "n": 52
     },
     {
      "src": "files/slides/biochem-steroids/58.webp",
      "lec": "Steroid hormones",
      "n": 58
     },
     {
      "src": "files/slides/physio-renal-onsite/05.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 5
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
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Hyperkalemic paralysis in primary adrenal insufficiency",
   "j": "Mishra A et al. Indian Journal of Critical Care Medicine, 2014",
   "pub": "Indian Journal of Critical Care Medicine, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4134627"
  },
  "dx": "Adrenal crisis from long-standing primary adrenal insufficiency presenting as hyperkalaemic paralysis. She recovered with saline, treatment of the hyperkalaemia and intravenous hydrocortisone."
 },
 {
  "id": "mix01-central-di",
  "subject": "physio",
  "lecs": [
   "physio-renal-reabs",
   "biochem-water"
  ],
  "title": "Ten litres of urine a day",
  "stem": "A 22-year-old woman with type 2 diabetes passed up to 10 L of urine a day during an admission for a hyperosmolar hyperglycaemic state. At a later admission her sodium is still high and she feels no thirst. During a water deprivation test her plasma osmolality rises from 306.06 to 330.08 mOsm/kg while her urine osmolality rises only from 19 to 86 mOsm/kg. After desmopressin, a synthetic ADH, her urine osmolality reaches 388 mOsm/kg. MRI shows no posterior pituitary bright spot.",
  "qs": [
   {
    "q": "Which pair best explains her dilute urine and classifies her water disorder?",
    "options": [
     "Without ADH she cannot reabsorb the 35% of filtered water left after the proximal tubule, the share under hormonal control, causing intracellular dehydration",
     "Without ADH she cannot reabsorb the final 15% of filtered water, the share under hormonal control, causing intracellular dehydration",
     "Without ADH she cannot reabsorb the final 15% of filtered water, the share under hormonal control, causing extracellular dehydration",
     "Without ADH she cannot reabsorb the 35% of filtered water left after the proximal tubule, the share under hormonal control, causing extracellular dehydration"
    ],
    "why": "From the tubular reabsorption lecture: the proximal tubule takes back about 65% of filtered water and the descending limb of the loop another 20%, continuously and without regulation. Only the final 15% is reabsorbed later in the nephron under hormonal control. From the hydro-electrolytic lecture: diabetes insipidus, an inability to retain free water from ADH deficiency, is a renal cause of intracellular dehydration. Extracellular dehydration is a loss of isotonic fluid, water with sodium. Her response to desmopressin shows the kidney can concentrate once ADH is supplied.",
    "notes": [
     "The reabsorption lecture says the descending limb takes another 20% of filtered water continuously and without regulation, so only the final 15% is under hormonal control.",
     "",
     "The hydro-electrolytic lecture defines extracellular dehydration as loss of isotonic fluid, water and sodium, and lists diabetes insipidus under intracellular dehydration.",
     "Both halves are wrong: of the water left after the proximal tubule, 20% goes back unregulated in the descending limb, and free water loss in diabetes insipidus causes intracellular dehydration."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-reabs/15.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 15
     },
     {
      "src": "files/slides/physio-renal-reabs/16.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 16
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
   "t": "SGLT2 inhibitor in a type 2 diabetes mellitus patient coexisted with central diabetes insipidus following hyperosmolar hyperglycemic state",
   "j": "Liu S et al. BMC Endocrine Disorders, 2025",
   "pub": "BMC Endocrine Disorders, 2025",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12013166"
  },
  "dx": "Central diabetes insipidus after a hyperosmolar hyperglycaemic state in a young woman with type 2 diabetes, masked by dapagliflozin. Oral desmopressin improved her urine output and osmolality."
 },
 {
  "id": "mix01-alport-proteinuria",
  "subject": "physio",
  "lecs": [
   "physio-renal-gfr",
   "biochem-renal"
  ],
  "title": "Protein and blood found at a check-up",
  "stem": "A 27-year-old man is found at a routine physical examination to have protein and occult blood in his urine. His urine shows occult blood +++, and his 24-hour urine protein is 4,679.1 mg. Serum albumin is 31.1 g/L, total protein 49.9 g/L and creatinine 96.5 μmol/L, which is about 10.9 mg/L.",
  "qs": [
   {
    "q": "Which pair best explains how albumin now reaches his urine and how to read his serum creatinine?",
    "options": [
     "His charged basement membrane, which normally repels albumin, is damaged, and his creatinine lies above the male reference range, showing filtration has already fallen",
     "His charged basement membrane, which normally repels albumin, is damaged, and his creatinine lies within the male reference range, giving no sign yet of reduced filtration",
     "His endothelial pores, which normally keep albumin out by size, are widened, and his creatinine lies above the male reference range, showing filtration has already fallen",
     "His endothelial pores, which normally keep albumin out by size, are widened, and his creatinine lies within the male reference range, giving no sign yet of reduced filtration"
    ],
    "why": "From the glomerular filtration lecture: the fenestrated endothelium has 70 to 90 nm pores that exclude blood cells and are highly permeable, while the basement membrane is a negatively charged proteoglycan gel that repels albumin, which is also negatively charged. The podocyte slits add a further charge barrier. From the renal biochemistry lecture: serum creatinine reflects the glomerular filtration rate, and its reference values are 9 to 12 mg/L in men. His 10.9 mg/L lies inside that range, so his creatinine gives no sign yet of reduced filtration while the barrier leaks protein. Converting μmol/L to mg/L uses the molar mass of creatinine, about 113 g/mol, which is beyond the course.",
    "notes": [
     "The renal biochemistry lecture gives 9 to 12 mg/L as the male reference range for creatinine. His 10.9 mg/L lies inside it.",
     "",
     "The endothelial pores do not hold back albumin, and his 10.9 mg/L lies inside the male creatinine range of 9 to 12 mg/L.",
     "The filtration lecture says the endothelial pores exclude blood cells and are highly permeable. Albumin is held back mainly by the charged basement membrane."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-gfr/08.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 8
     },
     {
      "src": "files/slides/physio-renal-gfr/10.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 10
     },
     {
      "src": "files/slides/biochem-renal/05.webp",
      "lec": "Renal biochemical exploration",
      "n": 5
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Case report: A case report of Alport syndrome caused by a novel mutation of COL4A5",
   "j": "Pan S et al. Frontiers in Genetics, 2023",
   "pub": "Frontiers in Genetics, 2023",
   "u": "https://frontiersin.org/journals/genetics/articles/10.3389/fgene.2023.1216809/full"
  },
  "dx": "X-linked Alport syndrome from a de novo COL4A5 variant, with a thickened and partly torn glomerular basement membrane on electron microscopy."
 },
 {
  "id": "mix01-cll-pseudohyperkalaemia",
  "subject": "physio",
  "lecs": [
   "physio-bioen-atp",
   "biochem-preanalytical"
  ],
  "title": "Four potassium results in a man with leukaemia",
  "stem": "A 71-year-old man with chronic lymphocytic leukaemia is treated in the emergency department for preseptal cellulitis of his right face. His white cell count is 499.5 K/μl, all lymphocytes, and his platelets are 55 K/μl. Four blood samples over seven hours report potassium of 7.6, 7.8, 7.6 and then 10.4 mmol/l, against 3.5 to 5.1.",
  "qs": [
   {
    "q": "Which pair best explains his potassium results?",
    "options": [
     "Cells hold K+ inside by K+ channels that stay shut at rest, and his fragile white cells broke during sampling, so the results are falsely high",
     "Cells hold K+ inside by the Na+/K+ ATPase, which pumps it in, and his leukaemic cells release it into his blood, so the results are true",
     "Cells hold K+ inside by K+ channels that stay shut at rest, and his leukaemic cells release it into his blood, so the results are true",
     "Cells hold K+ inside by the Na+/K+ ATPase, which pumps it in, and his fragile white cells broke during sampling, so the results are falsely high"
    ],
    "why": "From the ATP lecture: the Na+/K+ ATPase pumps 3 Na+ out and 2 K+ in, so cells keep far more potassium than plasma, while the Na+/Ca2+ exchanger moves only Na+ and Ca2+. From the preanalytical lecture: cell lysis during sampling, from a tight tourniquet, turbulent flow through a syringe or difficult veins, falsely raises potassium and intracellular enzymes, and delay lets intracellular potassium diffuse into the serum. His huge number of fragile lymphocytes made lysis likely. In the report his ECGs stayed normal and a gentle redraw gave 3.4 mmol/l.",
    "notes": [
     "The ATP lecture credits the Na+/K+ ATPase, pumping 2 K+ in for 3 Na+ out, with keeping potassium inside cells, not closed channels.",
     "The preanalytical lecture names cell lysis during sampling as a cause of falsely high potassium, and his huge count of fragile white cells makes lysis likely. In the report a gentle redraw was normal.",
     "Neither half fits: the Na+/K+ ATPase keeps K+ in cells, and the high values came from cells broken during sampling, not a true rise.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-atp/19.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 19
     },
     {
      "src": "files/slides/biochem-preanalytical/54.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 54
     },
     {
      "src": "files/slides/biochem-preanalytical/58.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 58
     },
     {
      "src": "files/slides/biochem-preanalytical/59.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 59
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Pseudohyperkalemia without reported haemolysis in a patient with chronic lymphocytic leukaemia",
   "j": "Chan JS et al. BMJ Case Reports, 2012",
   "pub": "BMJ Case Reports, 2012",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4543161"
  },
  "dx": "Pseudohyperkalaemia from lysis of white cells during phlebotomy in chronic lymphocytic leukaemia, without haemolysis flagged by the laboratory. A gentle redraw into a heparinised tube gave 3.4 mmol/l."
 },
 {
  "id": "mix01-cyanide-gas",
  "subject": "physio",
  "lecs": [
   "physio-bioen-balance",
   "biochem-acid-base"
  ],
  "title": "Unconscious in a plating shop",
  "stem": "A 44-year-old man is found unconscious in a metal chrome plating shop, together with a coworker, and is intubated in the field. On arrival his pulse is 111/min, blood pressure 134/80 mmHg and oxygen saturation 99% on the ventilator. Arterial gas shows pH 7.09, pCO2 32 mmHg, pO2 342 mmHg and bicarbonate 9.0 mEq/L. Sodium is 137, potassium 3.5 and chloride 99 mEq/L.",
  "qs": [
   {
    "q": "Cyanide poisoning is suspected. Which pair best explains his acid-base result?",
    "options": [
     "Cyanide stops electron transfer to oxygen at complex IV, cytochrome c oxidase, and his anion gap is raised by an acid anion the lab does not measure",
     "Cyanide stops electron transfer to oxygen at complex IV, cytochrome c oxidase, and his anion gap is normal, with chloride replacing bicarbonate",
     "Cyanide lets protons leak back into the matrix past ATP synthase, and his anion gap is normal, with chloride replacing bicarbonate",
     "Cyanide lets protons leak back into the matrix past ATP synthase, and his anion gap is raised by an acid anion the lab does not measure"
    ],
    "why": "From the energy balance lecture: cyanide inhibits complex IV, cytochrome c oxidase, so electron transport stops, oxygen consumption falls and ATP synthesis collapses. The protonophore that lets H+ leak back past ATP synthase is DNP, an uncoupler. His pO2 of 342 mmHg on the ventilator shows oxygen is reaching his blood. The problem is that his cells cannot use it. From the acid-base biochemistry lecture: the anion gap measures unmeasured anions. With the lecture formula, sodium plus potassium minus chloride and bicarbonate, his is 140.5 minus 108, about 32, and without potassium about 29, far above the usual 16 or 12. His low pCO2 is the lungs offsetting the metabolic acidosis. The report measured lactate at 16.3 mmol/L. Why blocked oxidation leads to lactate is beyond the course.",
    "notes": [
     "",
     "With his values the anion gap is about 32, or 29 without potassium, far above normal, so an unmeasured anion is present. His chloride is not raised.",
     "Both halves are wrong: the proton leak is DNP, not cyanide, and his anion gap is about 32, not normal.",
     "The energy balance lecture gives the proton leak past ATP synthase to DNP, an uncoupler that raises oxygen use. Cyanide blocks complex IV."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-balance/03.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 3
     },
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
      "src": "files/slides/biochem-acid-base/13.webp",
      "lec": "Acid-base balance",
      "n": 13
     },
     {
      "src": "files/slides/biochem-acid-base/24.webp",
      "lec": "Acid-base balance",
      "n": 24
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Acute Cyanide Poisoning: Hydroxocobalamin and Sodium Thiosulfate Treatments with Two Outcomes following One Exposure Event",
   "j": "Meillier A, Heller C. Case Reports in Medicine, 2015",
   "pub": "Case Reports in Medicine, 2015",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4620268"
  },
  "dx": "Acute cyanide poisoning in a chrome plating shop, one of two workers exposed in the same event. Given hydroxocobalamin 5 g, he was extubated within 24 hours and went home without neurological findings."
 },
 {
  "id": "mix01-insulinoma-confusion",
  "subject": "physio",
  "lecs": [
   "physio-bioen-lipids",
   "biochem-insulin"
  ],
  "title": "Confused at the wheel",
  "stem": "A 55-year-old man became sweaty, confused and disoriented while driving and was found unresponsive by a bystander. He had had two similar episodes in the past year, one of which settled after he ate. His fingerstick glucose was 36 mg/dL. In a supervised fast, tremor, shaking and confusion begin after about 4 hours, with serum glucose 44 mg/dL, insulin 106 μIU/mL and C-peptide 10.8 ng/mL.",
  "qs": [
   {
    "q": "Which pair is right about fuel use in a well-nourished adult and about his C-peptide result?",
    "options": [
     "Fat meets 80 to 90% of resting energy needs, sparing glucose for neurons, which cannot use fat, and his C-peptide shows the insulin came from injections",
     "Fat meets 20 to 30% of resting energy needs, sparing glucose for neurons, which cannot use fat, and his C-peptide shows his own beta cells released the insulin",
     "Fat meets 80 to 90% of resting energy needs, sparing glucose for neurons, which cannot use fat, and his C-peptide shows his own beta cells released the insulin",
     "Fat meets 20 to 30% of resting energy needs, sparing glucose for neurons, which cannot use fat, and his C-peptide shows the insulin came from injections"
    ],
    "why": "From the bioenergetics lipid lecture: a well-nourished adult meets 80 to 90% of resting energy needs from fat, and fat has a glucose sparing effect, because glucose is kept for cells that cannot use fat, like neurons. When glucose falls, the neurons are the cells left without fuel, hence his confusion. From the insulin lecture: pro-insulin is cleaved inside the beta cell to release the C part, C-peptide, and the beta cell secretes insulin and C-peptide together. A high C-peptide alongside high insulin therefore shows the insulin is his own. That injected insulin carries no C-peptide follows from this but is not stated on the slides.",
    "notes": [
     "The insulin lecture shows C-peptide released by the beta cell together with insulin when pro-insulin is cleaved. A high C-peptide points to his own secretion.",
     "The lipid lecture says a well-nourished adult meets 80 to 90% of resting energy needs from fat, not 20 to 30%.",
     "",
     "Fat covers 80 to 90% of resting energy needs, not 20 to 30%, and a high C-peptide shows insulin secreted by his own beta cells, not injected insulin."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-lipids/02.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 2
     },
     {
      "src": "files/slides/physio-bioen-lipids/03.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 3
     },
     {
      "src": "files/slides/biochem-insulin/06.webp",
      "lec": "Insulin",
      "n": 6
     },
     {
      "src": "files/slides/biochem-insulin/07.webp",
      "lec": "Insulin",
      "n": 7
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Insulinoma With Concomitant Insulin Antibodies",
   "j": "Iqbal A et al. AACE Clinical Case Reports, 2021",
   "pub": "AACE Clinical Case Reports, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8282515"
  },
  "dx": "Insulinoma, a 16 by 11 mm neuroendocrine tumour of the pancreatic body found on endoscopic ultrasound, with concomitant insulin antibodies. It was treated by radiofrequency ablation."
 },
 {
  "id": "mix01-insulinoma-fast",
  "subject": "physio",
  "lecs": [
   "physio-bioen-regulation",
   "biochem-insulin"
  ],
  "title": "Hypoglycaemia four hours into a fast",
  "stem": "A 55-year-old man has had three episodes of sweating and confusion over a year, one while driving. He is admitted for a supervised 72-hour fast. After only about 4 hours without food he develops tremor, shaking and confusion, with serum glucose 44 mg/dL, insulin 106 μIU/mL and C-peptide 10.8 ng/mL.",
  "qs": [
   {
    "q": "A healthy adult keeps a normal glucose for far longer than 4 hours of fasting. Which pair best explains why his glucose fell so fast?",
    "options": [
     "His insulin blocks glycogenolysis in his liver while gluconeogenesis carries on, and his muscle, which holds most of his glycogen, cannot release free glucose",
     "His insulin blocks both glycogenolysis and gluconeogenesis in his liver, and his muscle, which holds a small share of his glycogen, adds too little free glucose",
     "His insulin blocks glycogenolysis in his liver while gluconeogenesis carries on, and his muscle, which holds a small share of his glycogen, adds too little free glucose",
     "His insulin blocks both glycogenolysis and gluconeogenesis in his liver, and his muscle, which holds most of his glycogen, cannot release free glucose"
    ],
    "why": "From the insulin lecture: insulin inhibits gluconeogenesis in the liver, glycogenolysis in liver and muscle, and the exit of free glucose from the liver, and it represses the genes of gluconeogenesis. His tumour keeps insulin high during the fast, so both liver sources are shut off. From the regulation of energy metabolism lecture: the body stores about 500 g of glycogen, 75% of it in skeletal muscle and the rest in the liver. Only liver, kidney and intestinal cells have glucose 6-phosphatase, which frees glucose to leave for the blood, so the large muscle store cannot support blood glucose. Gluconeogenesis otherwise runs on a large scale during fasting.",
    "notes": [
     "The insulin lecture lists gluconeogenesis in the liver among the processes insulin inhibits, so it does not carry on under his high insulin.",
     "The regulation lecture puts 75% of the glycogen store in skeletal muscle, and muscle lacks glucose 6-phosphatase, so it releases no free glucose at all.",
     "Insulin inhibits liver gluconeogenesis as well as glycogenolysis, and muscle holds 75% of the glycogen store but has no glucose 6-phosphatase to release it.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-regulation/36.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 36
     },
     {
      "src": "files/slides/physio-bioen-regulation/40.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 40
     },
     {
      "src": "files/slides/biochem-insulin/10.webp",
      "lec": "Insulin",
      "n": 10
     },
     {
      "src": "files/slides/biochem-insulin/13.webp",
      "lec": "Insulin",
      "n": 13
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Insulinoma With Concomitant Insulin Antibodies",
   "j": "Iqbal A et al. AACE Clinical Case Reports, 2021",
   "pub": "AACE Clinical Case Reports, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8282515"
  },
  "dx": "Insulinoma of the pancreatic body with concomitant insulin antibodies, diagnosed after hypoglycaemia about 4 hours into a supervised fast."
 },
 {
  "id": "mix01-gsd1a-lipids",
  "subject": "physio",
  "lecs": [
   "physio-bioen-regulation",
   "biochem-lipids"
  ],
  "title": "Seizures as a baby, a big liver as a man",
  "stem": "A 33-year-old man had a hypoglycaemic seizure on day 3 of life with a glucose of 1.27 mmol/L, and more seizures at 4 and 5 months. At 5 months his liver edge lay 13 cm below the costal margin, his liver enzymes were about six times the upper limit, and he had lactic acidosis and a uric acid of 523 μmol/L. A liver biopsy in childhood showed absent activity of an enzyme of glucose metabolism. At age 20 his total cholesterol was above 10 mmol/L and his triglycerides above 21 mmol/L.",
  "qs": [
   {
    "q": "Which pair is right about his fasting hypoglycaemia and about how the LDL cholesterol of his lipid profile at age 20 should be obtained?",
    "options": [
     "His liver cannot strip the phosphate from glucose 6-phosphate, and LDL must be measured or found by Planella formula",
     "His liver cannot add phosphate to glucose by hexokinase, and LDL can still be calculated by Friedewald formula",
     "His liver cannot strip the phosphate from glucose 6-phosphate, and LDL can still be calculated by Friedewald formula",
     "His liver cannot add phosphate to glucose by hexokinase, and LDL must be measured or found by Planella formula"
    ],
    "why": "From the regulation of energy metabolism lecture: glycogen is broken down to glucose 1-phosphate and then glucose 6-phosphate, and only glucose 6-phosphatase, present in liver, kidney and intestinal cells, frees glucose to leave for the blood. Without it the liver cannot release glucose in a fast. Hexokinase, present in all cells, works the other way, trapping glucose inside. From the lipid exploration lecture: Friedewald formula may only be used when triglycerides are below 4 mmol/L, or 3.5 g/L. Above that, LDL is measured on an automaton or calculated with Planella formula, which uses apolipoprotein B. His triglycerides are above 21 mmol/L, so Friedewald cannot be used.",
    "notes": [
     "",
     "The missing step is glucose 6-phosphatase, not hexokinase, and Friedewald formula is not valid with triglycerides above 4 mmol/L.",
     "The lipid lecture limits Friedewald formula to triglycerides below 4 mmol/L. His are above 21 mmol/L.",
     "Hexokinase phosphorylates glucose on entry and is present in all cells. The step that frees glucose for the blood is glucose 6-phosphatase."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-regulation/40.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 40
     },
     {
      "src": "files/slides/physio-bioen-regulation/37.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 37
     },
     {
      "src": "files/slides/biochem-lipids/26.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 26
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Glycogen Storage Disease type 1a: a secondary cause for hyperlipidemia: report of five cases",
   "j": "Carvalho PMS et al. Journal of Diabetes and Metabolic Disorders, 2013",
   "pub": "Journal of Diabetes and Metabolic Disorders, 2013",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3937210"
  },
  "dx": "Glycogen storage disease type 1a, absent hepatic glucose 6-phosphatase alpha activity with a homozygous IVS4-3C>G mutation, causing secondary hyperlipidaemia. First of a series of five adult patients."
 },
 {
  "id": "mix01-hypothyroid-lipids",
  "subject": "physio",
  "lecs": [
   "physio-bioen-revision",
   "biochem-lipids"
  ],
  "title": "A thyroid check asked for by the patient",
  "stem": "A 19-year-old woman asks for thyroid tests because of a strong family history of hypothyroidism. On questioning she sleeps more than 14 hours a day and reports low mood, weight gain, constipation and hair loss. Her TSH is 1,099 mIU/L and free T4 0.7 pmol/L, with anti-TPO antibodies. Her total cholesterol is 6.50 mmol/L and HDL cholesterol 1.69 mmol/L.",
  "qs": [
   {
    "q": "Which pair best describes her cholesterol profile?",
    "options": [
     "On the course chart her total cholesterol is high and her HDL desirable, and her total to HDL ratio is above the limit for women",
     "On the course chart her total cholesterol is high and her HDL desirable, and her total to HDL ratio is below the limit for women",
     "On the course chart her total cholesterol is borderline and her HDL too low, and her total to HDL ratio is above the limit for women",
     "On the course chart her total cholesterol is borderline and her HDL too low, and her total to HDL ratio is below the limit for women"
    ],
    "why": "From the bioenergetics revision lecture: on the cholesterol chart in mmol/L, total cholesterol is desirable up to 5.0, borderline to 6.2 and high above that, and HDL is too low below 1.2 for a woman and desirable above 1.6. Her 6.50 is high and her 1.69 desirable. From the lipid exploration lecture: the ratio of total to HDL cholesterol is a cardiovascular risk factor and must stay below 4.9 in men and 4.2 in women. Hers is 6.50 over 1.69, about 3.8, below 4.2. Her raised cholesterol came with a disease, severe hypothyroidism, which the lecture would class as a secondary hyperlipoproteinaemia. How thyroid hormone lowers cholesterol is beyond the course.",
    "notes": [
     "Her ratio is 6.50 over 1.69, about 3.8, which is below the 4.2 limit the lipid lecture sets for women.",
     "",
     "Her 6.50 is in the high band and her 1.69 in the desirable band, and her ratio of about 3.8 is below the 4.2 limit for women.",
     "On the revision chart a total cholesterol above 6.2 mmol/L is high, and an HDL above 1.6 mmol/L is desirable, not too low."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-revision/20.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 20
     },
     {
      "src": "files/slides/biochem-lipids/26.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 26
     },
     {
      "src": "files/slides/biochem-lipids/29.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 29
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Severe primary hypothyroidism in an apparently asymptomatic 19-year-old woman: a case report",
   "j": "Dannan R et al. Journal of Medical Case Reports, 2021",
   "pub": "Journal of Medical Case Reports, 2021",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7927371/"
  },
  "dx": "Severe primary hypothyroidism from thyroiditis, TSH 1099 mIU/L, in a young woman who first reported no complaints. She was euthyroid after six months of levothyroxine."
 }
]);
