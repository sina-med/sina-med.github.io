/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "physio-v-dialysis-epo-before",
  "subject": "physio",
  "lecs": [
   "physio-renal-intro"
  ],
  "title": "Injections that were stopped",
  "stem": "A 67-year-old woman with polycystic kidney disease has been on hemodialysis since the age of 58. In March 2003 her hemoglobin is 8.3 g/dl and her hematocrit 29.2%, and she has been receiving recombinant erythropoietin on and off for anaemia. The injections are stopped in June 2003 because her anaemia has improved.",
  "qs": [
   {
    "q": "Why did her kidney failure leave her needing these injections in the first place?",
    "options": [
     "Her failing kidneys made too little of the hormone that low oxygen normally raises to drive the marrow",
     "Her failing kidneys could no longer make calcitriol, which the marrow needs to produce red blood cells",
     "Her failing kidneys could no longer make glucose from amino acids, so her marrow lacked its fuel",
     "Her failing kidneys could no longer regulate acid-base balance, the signal that drives the marrow to make red cells"
    ],
    "why": "The kidneys secrete erythropoietin, which stimulates red blood cell production in the bone marrow. In anaemia, low oxygen normally makes the kidney raise its erythropoietin output, more than 100-fold over normal in severe cases, so red cell numbers recover. Failed kidneys cannot mount this response, so her anaemia needed recombinant erythropoietin. Why her own erythropoietin later climbed is explained by a tumour, which is beyond the course.",
    "notes": [
     "",
     "Calcitriol is the kidney's contribution to calcium balance. The lecture ties it to calcium absorption from the gut, not to red cell production.",
     "The lecture gives gluconeogenesis as a kidney job in starvation, to support blood glucose. It does not link it to red cell production.",
     "The lecture lists acid-base regulation as a separate kidney function. What drives the marrow is erythropoietin, which the kidney raises when oxygen is low."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-intro/09.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 9
     },
     {
      "src": "files/slides/physio-renal-intro/10.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 10
     },
     {
      "src": "files/slides/physio-renal-intro/15.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 15
     },
     {
      "src": "files/slides/physio-renal-intro/16.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 16
     },
     {
      "src": "files/slides/physio-renal-intro/17.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 17
     },
     {
      "src": "files/slides/physio-renal-intro/20.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 20
     },
     {
      "src": "files/slides/physio-renal-intro/21.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 21
     },
     {
      "src": "files/slides/physio-renal-intro/22.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 22
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Erythropoietin production in renal cell carcinoma and renal cysts in autosomal dominant polycystic kidney disease in a chronic dialysis patient with polycythemia: A case report",
   "j": "Ito K et al. Oncology Letters, 2014",
   "pub": "Oncology Letters, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4186598/"
  },
  "dx": "Later polycythemia from erythropoietin made by a clear cell renal cell carcinoma and by the lining of her renal cysts. After removal of the left kidney she again needed recombinant erythropoietin. Tumours that make hormones are beyond the course."
 },
 {
  "id": "physio-v-rickets-at-39",
  "subject": "physio",
  "lecs": [
   "physio-renal-intro"
  ],
  "title": "Short and bowed at 39",
  "stem": "A 39-year-old man comes in for short stature after a 37-year history of rickets that was treated as calcium deficiency. He had taken calcium carbonate and vitamin D3 by mouth, irregularly. He is 148.0 cm tall, with deformed legs, knock-kneed on the left and bow-legged on the right, pectus carinatum and a rib flare. His calcium is 1.67 mmol/l, normal 2.0 to 2.6, his PTH 115 pg/ml, normal 15 to 65, and his 25-hydroxyvitamin D 18.31 µg/l, just under the normal 20 to 70. One month of 1,25-dihydroxyvitamin D with calcium carbonate brings his calcium to 2.36 mmol/l and his PTH to 38.4 pg/ml.",
  "qs": [
   {
    "q": "Which step of vitamin D activation most likely fails in him, and where does that step normally take place?",
    "options": [
     "25-hydroxylation, in the liver's hepatocytes",
     "1-alpha-hydroxylation, in the kidney's tubule cells",
     "25-hydroxylation, in the kidney's tubule cells",
     "1-alpha-hydroxylation, in the liver's hepatocytes"
    ],
    "why": "In the lecture's pathway, the liver adds the 25-hydroxyl to make 25-hydroxyvitamin D, and the proximal tubule cells of the kidney then add the 1-alpha-hydroxyl to make calcitriol, the active form. His 25-hydroxyvitamin D is only slightly low, far too small a shortfall to explain 37 years of severe rickets while he was taking vitamin D3, so the liver step is working and the block must lie after it. The missing step is therefore the kidney's 1-alpha-hydroxylation, part of how the kidneys help regulate calcium. The gene involved is beyond the course.",
    "notes": [
     "The liver does carry out 25-hydroxylation, but his 25-hydroxyvitamin D is only slightly low, too small a shortfall to explain such severe rickets, so this step is working.",
     "",
     "The lecture places 25-hydroxylation in the liver, and his only slightly low 25-hydroxyvitamin D shows that this first step still works.",
     "The step is right, but the lecture places 1-alpha-hydroxylase in the kidney, in proximal tubule cells, not in the liver."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-intro/09.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 9
     },
     {
      "src": "files/slides/physio-renal-intro/17.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 17
     },
     {
      "src": "files/slides/physio-renal-intro/18.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 18
     },
     {
      "src": "files/slides/physio-renal-intro/19.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 19
     },
     {
      "src": "files/slides/physio-renal-intro/22.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 22
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Lifelong deformities in an adult caused by vitamin D-dependent rickets type 1A: A case report",
   "j": "Yi C et al. Experimental and Therapeutic Medicine, 2022",
   "pub": "Experimental and Therapeutic Medicine, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9748631/"
  },
  "dx": "Vitamin D-dependent rickets type 1A from two variants of CYP27B1, the gene of 1-alpha-hydroxylase, diagnosed only in adulthood. Calcitriol and calcium normalised his calcium and PTH, but his skeletal deformities were irreversible. The genetics are beyond the course."
 },
 {
  "id": "physio-v-pulse-25-digoxin",
  "subject": "physio",
  "lecs": [
   "physio-renal-intro"
  ],
  "title": "Twenty-five beats a minute",
  "stem": "An 81-year-old man with atrial fibrillation treated with apixaban and digoxin, and heart failure with a preserved ejection fraction of 58%, has had a few days of worsening breathlessness on exertion, confusion and abdominal distension. At his doctor's office his heart rate is 25 bpm and his blood pressure 85/38 mmHg. In the emergency department his creatinine is 3.10 mg/dL against a baseline of 0.7, and his digoxin level is 2.7 ng/mL.",
  "qs": [
   {
    "q": "Which kidney function, failing in him, links his rising creatinine to his toxic digoxin level?",
    "options": [
     "Reabsorbing creatinine and digoxin from the filtrate back into the blood",
     "Secreting a hormone that makes the liver break down creatinine and digoxin",
     "Converting creatinine and digoxin to inactive forms, as it converts vitamin D",
     "Filtering creatinine and digoxin from plasma and excreting them in the urine"
    ],
    "why": "Creatinine is a metabolic waste from the breakdown of creatine phosphate, removed from plasma by the kidneys, so a creatinine of 3.10 against 0.7 shows his filtering has fallen. The lecture adds that the kidneys filter exogenous chemicals, including therapeutic medications, from plasma and excrete them in the urine. With that route failing, his digoxin builds up to a toxic level. How digoxin slows the heart is beyond the course.",
    "notes": [
     "Reabsorption returns substances to the blood, so its failure would lower these levels, not raise them. The lecture gives filtration and excretion as the route for wastes and medications.",
     "The kidney hormones of the lecture are erythropoietin and calcitriol, and neither acts on wastes or drugs. The kidney removes these itself, by filtering them from plasma and excreting them in the urine.",
     "The kidney's conversion step in the lecture activates vitamin D. It does not inactivate wastes or drugs, which are filtered from plasma and excreted in the urine.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-intro/05.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 5
     },
     {
      "src": "files/slides/physio-renal-intro/06.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 6
     },
     {
      "src": "files/slides/physio-renal-intro/09.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 9
     },
     {
      "src": "files/slides/physio-renal-intro/22.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 22
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Bradycardia, Renal Failure, Atrioventricular Nodal Blockade, Shock and Hyperkalaemia Syndrome Involving Digoxin Toxicity: A Case Report",
   "j": "Shah M et al. Heart International, 2023",
   "pub": "Heart International, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10339457"
  },
  "dx": "Digoxin toxicity with acute kidney failure, hyperkalaemia and severe bradycardia, the BRASH syndrome, treated with digoxin antibodies and continuous renal replacement therapy. He was discharged to rehabilitation on day 10. The effect of digoxin on the heart is beyond the course."
 },
 {
  "id": "physio-v-thick-stalk-polyuria",
  "subject": "physio",
  "lecs": [
   "physio-renal-nephron"
  ],
  "title": "Eight litres and a thick stalk",
  "stem": "A 41-year-old man has had 3 months of dry mouth and polyuria, passing up to 8.5 L of urine in 24 hours with a urine specific gravity of 1.005. MRI shows a thickened pituitary stalk, 6.8 mm, and absence of the normal bright signal of the posterior pituitary, and his plasma ADH is low. When his fluids are restricted his urine output does not fall, but after desmopressin, a synthetic ADH, it falls significantly and his urine osmolality rises.",
  "qs": [
   {
    "q": "How does desmopressin reduce his urine output?",
    "options": [
     "It binds receptors on descending limb cells, and cAMP opens the water pores of their luminal side",
     "It stimulates the adrenal cortex, and aldosterone makes the distal tubule reclaim sodium and water",
     "It binds receptors on collecting duct cells, and cAMP inserts aquaporin-2 pores at the lumen",
     "It constricts the afferent arterioles, so less filtrate is formed and less urine reaches the bladder"
    ],
    "why": "A low ADH with a large volume of dilute urine that responds to ADH points to a lack of the hormone, not of the kidney's response. ADH binds its receptor on collecting duct cells, the receptor activates the cAMP second messenger system, and stored vesicles insert aquaporin-2 pores into the luminal membrane. Water then moves by osmosis from the tubule into the concentrated medulla and the blood, so urine volume falls.",
    "notes": [
     "The descending limb does let water out through aquaporins, but that reabsorption is continuous and unregulated. The pores that ADH controls are in the collecting duct.",
     "Aldosterone comes from the adrenal cortex under angiotensin II control. ADH acts on the collecting duct directly, not through the adrenal gland.",
     "",
     "ADH works by increasing water reabsorption, not by cutting filtration. The lecture shows that urine output depends on how much of the 120 ml/min of filtrate is reclaimed."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-nephron/17.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 17
     },
     {
      "src": "files/slides/physio-renal-nephron/18.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 18
     },
     {
      "src": "files/slides/physio-renal-nephron/19.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 19
     },
     {
      "src": "files/slides/physio-renal-nephron/20.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 20
     },
     {
      "src": "files/slides/physio-renal-nephron/05.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 5
     },
     {
      "src": "files/slides/physio-renal-nephron/15.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 15
     },
     {
      "src": "files/slides/physio-renal-nephron/23.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 23
     },
     {
      "src": "files/slides/physio-renal-reabs/16.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 16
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
  "dx": "Central diabetes insipidus with a thickened pituitary stalk, complicated by rapidly rising sodium and osmotic demyelination of the pons. He recovered fully on desmopressin with slow correction of his sodium. Osmotic demyelination is beyond the course."
 },
 {
  "id": "physio-v-five-days-alone",
  "subject": "physio",
  "lecs": [
   "physio-renal-nephron"
  ],
  "title": "Five days alone in bed",
  "stem": "A 40-year-old man with Eisenmenger syndrome is bedbound by a severe gout flare, alone and without access to food or water. For 5 days he drinks his own urine until relatives find him, and he reports minimal urine output over those days, with none at presentation. On admission his serum sodium is 160 mmol/L, his urea 48 mmol/L and his creatinine 267.6 µmol/L. On day 1 his serum osmolarity is 343 mOsm/L and his urine osmolarity 542 mOsm/L.",
  "qs": [
   {
    "q": "Which hormonal state best explains why his kidneys passed so little, concentrated urine?",
    "options": [
     "Absent ADH, with the tubules reclaiming over 99% of the filtered water",
     "High ADH, with the tubules reclaiming about 88% of the filtered water",
     "High ADH, with the tubules reclaiming over 99% of the filtered water",
     "Absent ADH, with the tubules reclaiming about 88% of the filtered water"
    ],
    "why": "Water loss raises his plasma osmolarity, which stimulates ADH release. Even on day 1, after a day of fluids, his urine of 542 mOsm/L was still concentrated, though below the lecture's maximum of about 1,200 to 1,400 mOsm. The lecture shows that with maximal ADH about 119.75 of the 120 ml filtered each minute is reabsorbed, leaving only 0.25 ml/min, about 360 ml a day, of concentrated urine. Without ADH only 105 ml/min, about 88%, is reabsorbed and urine rises to 15 ml/min, about 21,600 ml a day. His filtration had also fallen, as his urea and creatinine show, which adds to the small volume, but only ADH can make his urine concentrated.",
    "notes": [
     "Without ADH the tubules reclaim only 105 of 120 ml/min, about 88%. Reclaiming over 99% needs ADH.",
     "ADH is high, and with maximal ADH the lecture gives 119.75 of 120 ml/min reabsorbed, and even normal ADH reclaims 119. Reclaiming only about 88% is the figure for absent ADH.",
     "",
     "Absent ADH gives the opposite picture, a large volume of dilute urine of about 21,600 ml a day. His urine is scant and concentrated."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-nephron/15.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 15
     },
     {
      "src": "files/slides/physio-renal-nephron/16.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 16
     },
     {
      "src": "files/slides/physio-renal-nephron/21.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 21
     },
     {
      "src": "files/slides/physio-renal-nephron/22.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 22
     },
     {
      "src": "files/slides/physio-renal-nephron/23.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 23
     },
     {
      "src": "files/slides/physio-renal-onsite/15.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 15
     },
     {
      "src": "files/slides/physio-renal-reabs/39.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 39
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Case Report: Severe Hypernatremia From Ingestion of One's Own Urine",
   "j": "Kang WH et al. Frontiers in Medicine, 2022",
   "pub": "Frontiers in Medicine, 2022",
   "u": "https://www.frontiersin.org/articles/10.3389/fmed.2022.929180"
  },
  "dx": "Severe hypernatremia from dehydration, with a prerenal rise in urea and creatinine, after 5 days without water while drinking his own urine. Sodium was lowered slowly with intravenous fluids and he was discharged well on day 7. The effect of drinking urine is beyond the course."
 },
 {
  "id": "physio-v-eighty-before-surgery",
  "subject": "physio",
  "lecs": [
   "physio-renal-nephron"
  ],
  "title": "A lower filtration rate at 80",
  "stem": "A healthy 80-year-old woman who takes no medicines has her kidney function checked before a knee operation. Her blood pressure is normal. Her glomerular filtration rate is clearly lower than the value expected in a young adult, and she has no symptoms.",
  "qs": [
   {
    "q": "What best explains her lower filtration rate?",
    "options": [
     "An age-related thickening of her basement membrane that lowers its permeability",
     "A gradual loss of whole nephrons, leaving fewer glomeruli to filter plasma",
     "Constriction of her efferent arterioles, lowering glomerular pressure",
     "Dilation of her afferent arterioles, lowering glomerular pressure"
    ],
    "why": "The nephron, a glomerulus with its renal tubule, is the functional unit of the kidney, and each kidney starts with over 1 million of them. The lecture gives a physiological nephron loss of about 1% a year from the age of 30, so by 80 she has lost a large share of her filtering units. Fewer glomeruli filtering means a lower total filtration rate even in a healthy kidney.",
    "notes": [
     "The lecture's filtration coefficient depends on permeability and surface area, but the age effect the lecture gives is nephron loss, not a change in the membrane, even though real ageing kidneys can show some membrane thickening.",
     "",
     "The lecture shows that constricting the efferent arteriole raises glomerular pressure and GFR, not lowers them.",
     "The lecture shows that dilating the afferent arteriole raises glomerular pressure and GFR. Lowering GFR takes afferent constriction or efferent dilation."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-nephron/02.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 2
     },
     {
      "src": "files/slides/physio-renal-nephron/04.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 4
     },
     {
      "src": "files/slides/physio-renal-gfr/16.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 16
     },
     {
      "src": "files/slides/physio-renal-gfr/17.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 17
     },
     {
      "src": "files/slides/physio-renal-gfr/18.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 18
     },
     {
      "src": "files/slides/physio-renal-gfr/19.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 19
     },
     {
      "src": "files/slides/physio-renal-gfr/20.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 20
     }
    ],
    "answer": 1
   }
  ],
  "teach": true
 },
 {
  "id": "physio-v-blood-after-second-dose",
  "subject": "physio",
  "lecs": [
   "physio-renal-nephron"
  ],
  "title": "Red urine after the second dose",
  "stem": "A 21-year-old woman develops fever and visible blood in her urine 1 day after her second dose of a COVID-19 vaccine. A check-up 2 years earlier had found microscopic blood in her urine without protein. Four weeks later she still has more than 100 red cells per high-power field, many of them dysmorphic, and her creatinine is 0.57 mg/dL. Kidney biopsy shows diffuse IgA and C3 deposits in the region between the glomerular capillaries, with more cells than normal in that region in one glomerulus.",
  "qs": [
   {
    "q": "What do the cells in this region normally do?",
    "options": [
     "They sense the NaCl content of the tubular fluid and secrete ATP when it rises",
     "They wrap the capillaries with foot processes whose clefts form the filtration slits",
     "They contract to adjust glomerular flow and engulf large molecules stuck in the filter",
     "They store renin in granules and release it when afferent arteriole pressure falls"
    ],
    "why": "The cells that sit between the glomerular capillaries are the mesangial cells. The lecture describes them as smooth muscle-like cells that help regulate glomerular blood flow by contracting and that engulf macromolecules hung up during filtration. In her disease, IgA deposits build up in exactly this region. Why IgA deposits there is beyond the course.",
    "notes": [
     "This describes the macula densa, a patch of sensory cells in the wall of the nephron loop at the juxtaglomerular apparatus, not cells inside the glomerular tuft.",
     "This describes podocytes, the inner layer of the glomerular capsule. Their foot processes lie on the outer side of the basement membrane, not between the capillaries.",
     "",
     "This describes the granular, or juxtaglomerular, cells, which wrap around the arterioles near the macula densa, not cells between the glomerular capillaries."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-nephron/09.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 9
     },
     {
      "src": "files/slides/physio-renal-nephron/10.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 10
     },
     {
      "src": "files/slides/physio-renal-nephron/11.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 11
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/13.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 13
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/14.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 14
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/18.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 18
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Gross hematuria can be an impact of severe acute respiratory syndrome coronavirus 2 vaccination on immunoglobulin A nephropathy: a case report",
   "j": "Kanamori H. Journal of Medical Case Reports, 2022",
   "pub": "the Journal of Medical Case Reports, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9272869/"
  },
  "dx": "IgA nephropathy with mesangial IgA and C3 deposits, revealed by gross hematuria after vaccination. Her proteinuria cleared, while microscopic hematuria persisted at 6 weeks. The link with vaccination is beyond the course."
 },
 {
  "id": "physio-v-frothy-morning-urine",
  "subject": "physio",
  "lecs": [
   "physio-renal-gfr"
  ],
  "title": "Swollen eyes and frothy urine",
  "stem": "A 63-year-old man has had 18 days of morning swelling around his eyes that has spread to his ankles, and 7 days of frothy urine. His urine albumin is +++ and his serum creatinine is normal. Kidney biopsy shows no proliferation on light microscopy and no immune deposits, but electron microscopy shows diffuse effacement of the foot processes of the visceral epithelial cells.",
  "qs": [
   {
    "q": "Which part of the filtration barrier has most likely failed, letting his albumin through?",
    "options": [
     "The negatively charged basement membrane, which excludes molecules larger than 8 nm",
     "The negatively charged slits between podocyte pedicels, which hinder large anions",
     "The mesangial cells, which engulf macromolecules hung up during filtration",
     "The fenestrated endothelium, whose 70 to 90 nm pores keep blood cells out"
    ],
    "why": "The visceral epithelial cells of the capsule are the podocytes, whose pedicels wrap around the capillaries and leave 30 nm filtration slits. The lecture says these slits are negatively charged, an extra obstacle for large anions such as albumin, which the basement membrane also repels. His pedicels are effaced, so the podocyte layer of the barrier has failed. Why the pedicels efface is beyond the course.",
    "notes": [
     "The basement membrane does repel albumin by its negative charge, but electron microscopy places his damage in the foot processes of the visceral epithelial cells, the podocytes.",
     "",
     "Mesangial cells sit between the capillaries and clear trapped macromolecules. His biopsy shows damage to the foot processes, not to the mesangium.",
     "The fenestrated endothelium is highly permeable, and its pores are sized to exclude blood cells, not albumin. His electron microscopy places the damage in the foot processes."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-gfr/07.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 7
     },
     {
      "src": "files/slides/physio-renal-gfr/08.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 8
     },
     {
      "src": "files/slides/physio-renal-gfr/09.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 9
     },
     {
      "src": "files/slides/physio-renal-gfr/10.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 10
     },
     {
      "src": "files/slides/physio-renal-gfr/13.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 13
     },
     {
      "src": "files/slides/physio-renal-nephron/09.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 9
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Minimal Change Disease in an Adult: A Case Report",
   "j": "Neupane S et al. JNMA: Journal of the Nepal Medical Association, 2022",
   "pub": "the Journal of the Nepal Medical Association, 2022",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9252239/"
  },
  "dx": "Minimal change disease, a primary podocytopathy, in an adult who had been taking naproxen for rheumatoid arthritis. He was started on prednisolone, and his outcome was not reported. The steroid treatment is beyond the course."
 },
 {
  "id": "physio-v-nine-litres-catheter",
  "subject": "physio",
  "lecs": [
   "physio-renal-gfr"
  ],
  "title": "Nine litres from the bladder",
  "stem": "A 66-year-old man has had 3 weeks of swelling of both legs, a distended abdomen, painful urination and poor appetite after a recent urinary infection. His bladder is distended, his potassium is 7.9 mEq/L, his BUN 148 mg/dL and his creatinine 35.92 mg/dL. A bladder catheter drains about 9 L of urine, his BUN falls to 36 mg/dL within a day and the dialysis that was requested is not needed.",
  "qs": [
   {
    "q": "Which change best explains why his filtration fell and then recovered once he was drained?",
    "options": [
     "Capsule hydrostatic pressure rose as urine backed up, and draining took it away",
     "Blood hydrostatic pressure fell as urine backed up, and draining restored it",
     "The infection cut the filtration coefficient, and draining repaired the filter",
     "Colloid osmotic pressure rose as urine backed up, and draining lowered it"
    ],
    "why": "Net filtration pressure is the blood hydrostatic pressure of 55 mmHg minus the colloid osmotic pressure of 30 mmHg and the capsule hydrostatic pressure of 15 mmHg, about 10 mmHg. Urine dammed back from the bladder raises the pressure in the capsule, which opposes filtration, so the net pressure and GFR collapse and wastes such as urea build up. Draining the bladder lowers capsule pressure, and his BUN falls within a day.",
    "notes": [
     "",
     "Blood hydrostatic pressure is the force pushing filtrate out, but a blocked outflow acts downstream of the glomerulus, in the capsule, not on blood pressure in the capillaries.",
     "The lecture says infection can damage the membrane and let albumin or blood cells through. A damaged filter would not recover within a day of draining the bladder.",
     "Colloid osmotic pressure comes from plasma proteins, which a blocked outflow does not raise. The force that backed-up urine changes is the pressure in the capsule."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-gfr/14.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 14
     },
     {
      "src": "files/slides/physio-renal-gfr/15.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 15
     },
     {
      "src": "files/slides/physio-renal-gfr/16.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 16
     },
     {
      "src": "files/slides/physio-renal-gfr/13.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 13
     },
     {
      "src": "files/slides/physio-renal-gfr/22.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 22
     },
     {
      "src": "files/slides/physio-renal-gfr/23.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 23
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Atypical Causes of Urinary Tract Obstruction",
   "j": "Yap E et al. Case Reports in Nephrology, 2019, patient 2",
   "pub": "Case Reports in Nephrology, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6415304"
  },
  "dx": "Postrenal acute kidney injury from urethral obstruction by prostatic adenocarcinoma, relieved by a bladder catheter. His renal function improved over 30 hours without dialysis. The cancer is beyond the course."
 },
 {
  "id": "physio-v-coughing-blood-180",
  "subject": "physio",
  "lecs": [
   "physio-renal-gfr"
  ],
  "title": "Coughing blood at 27",
  "stem": "A 27-year-old man, a heavy smoker never diagnosed with hypertension, comes in coughing up blood. His blood pressure is 180/100 mm Hg, his creatinine 3.11 mg/dL, and his urine shows microscopic blood and 3+ protein. Fundoscopy shows cotton wool spots and papilloedema, and kidney biopsy shows fibrinoid necrosis and thrombi in small arterioles, with no crescents.",
  "qs": [
   {
    "q": "According to the lecture, how does high blood pressure damage kidneys like his?",
    "options": [
     "High glomerular pressure ruptures capillaries and scars the kidney",
     "High filtration sends fluid through the tubules too fast to be reclaimed",
     "High glomerular pressure raises capsule pressure until filtration stops",
     "High arterial pressure dilates afferent arterioles until the glomerulus bursts"
    ],
    "why": "The lecture warns that high blood pressure in the glomerulus makes the kidneys vulnerable to hypertension. It can rupture glomerular capillaries, scar the kidneys, a nephrosclerosis, and cause atherosclerosis of renal vessels, leading to renal failure. His biopsy shows hypertensive injury to the small arterioles, and blood and protein leak into his urine. Malignant hypertension and the lung bleeding are beyond the course.",
    "notes": [
     "",
     "The lecture links a too high GFR to loss of water and electrolytes, with dehydration, not to the vessel damage and scarring on his biopsy.",
     "Capsule hydrostatic pressure rises when outflow is blocked, not from high blood pressure. Higher glomerular pressure pushes filtration up, not to a stop.",
     "The myogenic mechanism does the opposite. A stretched afferent arteriole constricts when arterial pressure rises."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-gfr/15.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 15
     },
     {
      "src": "files/slides/physio-renal-gfr/14.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 14
     },
     {
      "src": "files/slides/physio-renal-gfr/21.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 21
     },
     {
      "src": "files/slides/physio-renal-gfr/13.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 13
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/06.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 6
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Malignant Hypertension with an Unusual Presentation Mimicking the Immune Mediated Pulmonary Renal Syndrome",
   "j": "Park HS et al. Yonsei Medical Journal, 2012",
   "pub": "the Yonsei Medical Journal, 2012",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3481392"
  },
  "dx": "Malignant hypertension with hypertensive nephrosclerosis and retinopathy, which mimicked an immune pulmonary renal syndrome. With strict blood pressure control his creatinine improved to 1.98 mg/dL at 10 months. The lung bleeding is beyond the course."
 },
 {
  "id": "physio-v-rising-tsh-foamy-urine",
  "subject": "physio",
  "lecs": [
   "physio-renal-gfr"
  ],
  "title": "A thyroid dose that stopped working",
  "stem": "A 54-year-old woman has had no thyroid gland since surgery for papillary thyroid cancer 10 years ago, and on levothyroxine 150 mcg her TSH stayed between 0.45 and 2 for two years. Two months before admission her TSH is 48.14, and it keeps rising after her dose is raised to 175 mcg, although she reports taking it as prescribed. She now has puffy eyes, foamy urine and pitting oedema, with 5854 mg of protein in her 24-hour urine and a creatinine of 1.1 mg/dl.",
  "qs": [
   {
    "q": "Why is her thyroid hormone now being lost through her kidneys?",
    "options": [
     "It is filtered freely, and her damaged tubules no longer reclaim it from the tubular fluid",
     "It is larger than 8 nm, and her damaged basement membrane now lets large molecules through",
     "It is filtered freely, and a high filtration rate now washes it out faster than usual",
     "It travels bound to plasma proteins, and her damaged filter now lets them through"
    ],
    "why": "The lecture says that some substances of low molecular weight, such as calcium, iron and thyroid hormone, are bound to plasma proteins and so cannot get through the filtration membrane. Her heavy proteinuria shows the membrane now lets protein through, carrying the bound hormone with it into the urine. The authors also suggest that her nephrotic state reduced levothyroxine absorption, which is beyond the course.",
    "notes": [
     "In health thyroid hormone is not filtered freely, because it travels bound to plasma proteins that the membrane turns back.",
     "Thyroid hormone is a small molecule. It is held back because it is bound to plasma proteins, not because of its own size.",
     "Her creatinine of 1.1 mg/dl does not suggest a high filtration rate, and the bound hormone is not filtered freely in the first place.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-gfr/11.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 11
     },
     {
      "src": "files/slides/physio-renal-gfr/12.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 12
     },
     {
      "src": "files/slides/physio-renal-gfr/09.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 9
     },
     {
      "src": "files/slides/physio-renal-gfr/08.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 8
     },
     {
      "src": "files/slides/physio-renal-gfr/13.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 13
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Worsening Hypothyroidism in the Setting of New-Onset Nephrotic Syndrome",
   "j": "Wang Q et al. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10493181/"
  },
  "dx": "New-onset nephrotic syndrome from stage I membranous nephropathy, worsening her postoperative hypothyroidism through urinary loss of thyroid hormone and its binding proteins. She needed 300 mcg of levothyroxine and her TSH improved to 17. Membranous nephropathy is beyond the course."
 },
 {
  "id": "physio-v-pressure-swings-steady-gfr",
  "subject": "physio",
  "lecs": [
   "physio-renal-gfr-reg"
  ],
  "title": "Pressure that swings, filtration that does not",
  "stem": "A healthy 30-year-old man takes part in a study in which his mean arterial pressure is recorded through the day. It rises and falls with exercise, rest and changes of posture, staying between about 80 and 130 mmHg. Measurements show that his renal blood flow and glomerular filtration rate stay almost constant throughout.",
  "qs": [
   {
    "q": "His arteriolar walls are stretched each time his pressure rises. Which response holds his filtration steady?",
    "options": [
     "His efferent arterioles dilate when stretched, keeping glomerular flow steady",
     "His afferent arterioles dilate when stretched, keeping glomerular flow steady",
     "His afferent arterioles contract when stretched, keeping glomerular flow steady",
     "His efferent arterioles contract when stretched, keeping glomerular flow steady"
    ],
    "why": "This is the myogenic mechanism, or Bayliss effect, based on the tendency of smooth muscle to contract when stretched. When arterial pressure rises, the afferent arteriole is stretched and constricts, so blood flow into the glomerulus does not change, and when pressure falls it dilates. The lecture shows this autoregulation holding renal blood flow steady between about 70 and 175 mmHg.",
    "notes": [
     "Efferent dilation lowers glomerular pressure, but the myogenic mechanism works through the afferent arteriole, which contracts when stretched.",
     "Afferent dilation is the response to a fall in pressure. With rising pressure it would let more blood in and raise GFR.",
     "",
     "Constricting the efferent arteriole raises glomerular pressure and GFR. The myogenic response acts on the afferent arteriole."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-gfr-reg/04.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 4
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/05.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 5
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/06.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 6
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/07.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 7
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/08.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 8
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/09.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 9
     },
     {
      "src": "files/slides/physio-renal-gfr/18.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 18
     }
    ],
    "answer": 2
   }
  ],
  "teach": true
 },
 {
  "id": "physio-v-salty-meal-gfr",
  "subject": "physio",
  "lecs": [
   "physio-renal-gfr-reg"
  ],
  "title": "Back to normal within minutes",
  "stem": "After a large salty meal and plenty of fluid, a healthy 25-year-old man's glomerular filtration rate rises for a short time, so more NaCl reaches the end of his nephron loops where they touch the afferent and efferent arterioles. Within minutes his filtration rate is back to normal, with no change in his nerve activity.",
  "qs": [
   {
    "q": "Which chain of signals brings his filtration rate back down?",
    "options": [
     "Macula densa cells trigger renin release, and angiotensin II constricts the efferent arteriole",
     "Macula densa ATP becomes adenosine, which makes granular cells constrict the efferent arteriole",
     "Macula densa cells trigger renin release, and angiotensin II constricts the afferent arteriole",
     "Macula densa ATP becomes adenosine, which makes granular cells constrict the afferent arteriole"
    ],
    "why": "This is tubuloglomerular feedback. The macula densa cells sense more NaCl in the filtrate and secrete ATP, which nearby mesangial cells turn into adenosine. Adenosine stimulates the granular cells to contract, constricting the afferent arteriole, and GFR falls back to normal. Mesangial cells may also contract and limit GFR further.",
    "notes": [
     "More NaCl at the macula densa inhibits renin, and angiotensin II constricts the efferent arteriole to raise GFR, the opposite of what he needs.",
     "The signal is right, but the lecture says the granular cells constrict the afferent arteriole. Efferent constriction would raise GFR further.",
     "More NaCl reaching the macula densa inhibits renin release. Renin rises when blood volume or NaCl delivery falls.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-gfr-reg/13.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 13
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/14.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 14
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/15.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 15
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/16.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 16
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/17.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 17
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/25.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 25
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/27.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 27
     }
    ],
    "answer": 3
   }
  ],
  "teach": true
 },
 {
  "id": "physio-v-hip-hypotension-renin",
  "subject": "physio",
  "lecs": [
   "physio-renal-gfr-reg"
  ],
  "title": "Low pressure after a hip replacement",
  "stem": "A 46-year-old man with high blood pressure and mild chronic kidney disease, baseline creatinine 1.21 mg/dL, takes lisinopril and hydrochlorothiazide, and is given celecoxib before surgery. Around the time of an elective right hip replacement he becomes hypotensive and anaemic. Within 36 hours his creatinine has risen to 2.58 mg/dL.",
  "qs": [
   {
    "q": "When his blood pressure fell, which pathway would normally signal his kidneys to release renin?",
    "options": [
     "Atrial cells release ANP, which signals the granular cells of the afferent arteriole",
     "Carotid and aortic baroreceptors drive the posterior pituitary, whose ADH triggers granular cells",
     "Macula densa cells sense a rise in tubular NaCl and signal the nearby granular cells",
     "Carotid and aortic baroreceptors drive sympathetic fibres that trigger the granular cells"
    ],
    "why": "In response to a drop in blood pressure, baroreceptors in the carotid and aorta stimulate the sympathetic nervous system, and sympathetic fibres trigger the release of renin by the kidneys' granular cells. The lecture's table adds that the beta-adrenergic effect stimulates renin secretion directly, while the alpha effect constricts the afferent arterioles. How his medicines blunted his kidneys' defences is beyond the course.",
    "notes": [
     "ANP is released when the heart is distended by a high plasma volume, and it lowers renin. It is not the signal for low pressure.",
     "The lecture links baroreceptor activation to ADH release for water retention, but renin release is triggered by sympathetic fibres, not by ADH.",
     "A fall in pressure and GFR lowers NaCl delivery to the macula densa. More NaCl at the macula densa inhibits renin release.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-gfr-reg/20.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 20
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/22.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 22
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/29.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 29
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/18.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 18
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/24.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 24
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/27.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 27
     },
     {
      "src": "files/slides/physio-renal-onsite/15.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 15
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "\"Quadruple whammy\": a preventable newly described syndrome of post-operative AKI in CKD II and CKD III patients on combination \"triple whammy\" medications. A Mayo Clinic Health System, Eau Claire, Wisconsin experience",
   "j": "Onuigbo MA, Agbasi N. Nigerian Journal of Clinical Practice, 2014, case II",
   "pub": "the Nigerian Journal of Clinical Practice, 2014",
   "u": "https://ajol.info/index.php/njcp/article/view/108671"
  },
  "dx": "Postoperative acute kidney injury in a patient on an ACE inhibitor, a diuretic and an anti-inflammatory drug, with perioperative hypotension. His creatinine was 0.99 mg/dL a month later. How the drugs combine to harm the kidney is beyond the course."
 },
 {
  "id": "physio-v-boy-who-drinks",
  "subject": "physio",
  "lecs": [
   "physio-renal-gfr-reg"
  ],
  "title": "A small boy who drinks and drinks",
  "stem": "A 4-year-old boy has had a year of drinking and passing large amounts of fluid, and 3 weeks of intermittent vomiting. His blood pressure is 230/120 mmHg, his sodium 124 mmol/L and potassium 2.4 mmol/L. His renin is 1745 ng/L, normal 2 to 15, and his aldosterone 92.6 ng/dL, normal 4 to 25. CT angiography shows a high-grade stenosis of his left renal artery with a small left kidney.",
  "qs": [
   {
    "q": "His excess renin raises his angiotensin II. Which action of angiotensin II helps explain his heavy drinking?",
    "options": [
     "Angiotensin II acts on the brain to stimulate thirst, so he drinks more",
     "Angiotensin II dilates the efferent arteriole, so he filters and passes more",
     "Angiotensin II dilates the afferent arteriole, so he filters and passes more",
     "Angiotensin II blocks ADH release, so he loses water and drinks more"
    ],
    "why": "Renin converts angiotensinogen to angiotensin I, which ACE converts to angiotensin II. Among its actions the lecture lists stimulating thirst, alongside vasoconstriction, efferent constriction, aldosterone and ADH secretion. His very high renin, through angiotensin II, can therefore drive his thirst. The authors attribute his polyuria and volume depletion to the stenosis, by a mechanism beyond the course.",
    "notes": [
     "",
     "Angiotensin II constricts the efferent arteriole, raising GFR despite low pressure. It does not dilate it.",
     "Angiotensin II is a potent vasoconstrictor. The lecture gives no afferent dilation by it, and it is ANP that dilates the afferent arteriole.",
     "The lecture says angiotensin II stimulates the posterior pituitary to secrete ADH, which promotes water reabsorption. It does not block it."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-gfr-reg/25.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 25
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/20.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 20
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/21.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 21
     },
     {
      "src": "files/slides/physio-renal-onsite/14.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 14
     },
     {
      "src": "files/slides/physio-renal-onsite/16.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 16
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Unilateral renal artery stenosis presented with hyponatremic-hypertensive syndrome, case report and literature review",
   "j": "Ding JJ et al. BMC Nephrology, 2019",
   "pub": "BMC Nephrology, 2019",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6385391/"
  },
  "dx": "Hyponatremic hypertensive syndrome from a high-grade stenosis of the left renal artery with a hypoplastic left kidney. After left nephrectomy his polyuria, polydipsia and hypertension resolved within two weeks. The syndrome's salt loss is beyond the course."
 },
 {
  "id": "physio-v-ants-sweet-urine",
  "subject": "physio",
  "lecs": [
   "physio-renal-reabs"
  ],
  "title": "Ants where she passes urine",
  "stem": "A 4-year-old girl is brought in for increased thirst, and because ants gather where she passes urine. She has no polyuria and her examination is normal. Her fasting glucose is 82.0 mg/dL and her glucose after a meal 87.0 mg/dL, with a creatinine of 0.6 mg/dL. Her urine glucose is 100 mg/dL on repeated tests, with no protein, blood or pus cells.",
  "qs": [
   {
    "q": "Which transporter is most likely defective, and how does it normally work?",
    "options": [
     "The apical SGLT symport, a secondary active transport using the Na+ gradient",
     "The apical Na+-H+ antiport, a secondary active transport using the Na+ gradient",
     "The apical Na+-H+ antiport, a primary active transport powered directly by ATP",
     "The apical SGLT symport, a primary active transport powered directly by ATP"
    ],
    "why": "Her blood glucose is normal, so a normal load of glucose is filtered but not all of it is taken back, a defect of tubular reabsorption. Glucose is co-transported with Na+ by the sodium glucose transport proteins on the apical surface, and normally all of it is reabsorbed. These symports are secondary active transport: they use no ATP themselves but depend on the Na+ gradient built by the basal Na+-K+ pumps.",
    "notes": [
     "",
     "The Na+-H+ antiport is indeed secondary active, but it moves H+ out in exchange for Na+, not glucose. Its failure would not put glucose in the urine.",
     "The Na+-H+ antiport moves H+ out in exchange for Na+, not glucose, and the lectures call the apical transporters secondary active. Only the basal pumps use ATP directly.",
     "The SGLT is the right transporter, but the lecture calls the apical symports secondary active. Only the basal pumps use ATP directly."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-reabs/13.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 13
     },
     {
      "src": "files/slides/physio-renal-reabs/14.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 14
     },
     {
      "src": "files/slides/physio-renal-reabs/15.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 15
     },
     {
      "src": "files/slides/physio-renal-reabs/11.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 11
     },
     {
      "src": "files/slides/physio-renal-acidbase/18.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 18
     },
     {
      "src": "files/slides/physio-renal-acidbase/19.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 19
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Isolated renal glucosuria due to SLC5A2 gene mutation: a rare presentation",
   "j": "Dua P et al. Brazilian Journal of Nephrology, 2025",
   "pub": "the Brazilian Journal of Nephrology, 2025",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11772041/"
  },
  "dx": "Isolated renal glucosuria caused by variants in SLC5A2, the gene of the sodium glucose transporter SGLT2. The gene name and inheritance are beyond the course."
 },
 {
  "id": "physio-v-fractures-sugar-urine",
  "subject": "physio",
  "lecs": [
   "physio-renal-reabs"
  ],
  "title": "Fractures and sugar in the urine",
  "stem": "A 64-year-old woman has had difficulty standing, a change in gait and loss of teeth since the age of 56. Since then she has had repeated fractures with bone deformities, and since 61 she cannot walk. Her fasting glucose is 5.1 mmol/L and HbA1c 5.2%, yet her urine has contained glucose since 2008. Her phosphorus and uric acid are low and her potassium is 2.9 mmol/L, her urine contains many amino acids, and her bicarbonate is 18.4 mEq/L, yet her urine pH is 7.0.",
  "qs": [
   {
    "q": "Failure of which tubular segment best explains all of these losses?",
    "options": [
     "The collecting duct, which reclaims the last share of water under hormones",
     "The ascending limb, which pumps out NaCl to build the medullary gradient",
     "The descending limb of the loop, which reclaims about a fifth of filtered water",
     "The proximal convoluted tubule, which reclaims about two thirds of filtrate"
    ],
    "why": "She loses glucose, amino acids, phosphate, potassium, uric acid and bicarbonate together, so the segment that reclaims most of these has failed. The proximal convoluted tubule reabsorbs about 65% of the glomerular filtrate, including nutrients and ions, with prominent microvilli and abundant mitochondria for active transport, and adjusts the filtrate's pH. The cause of her tubule failure was not found, and the bone disease is beyond the course.",
    "notes": [
     "The collecting duct reclaims the final share of water under hormonal control, and it is not where glucose and amino acids are reclaimed.",
     "The ascending limb moves Na+ and Cl- to build the medullary gradient. It does not reclaim glucose or amino acids.",
     "The descending limb reclaims water only. It is impermeable to solutes, so it cannot explain her loss of glucose and amino acids.",
     ""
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
      "src": "files/slides/physio-renal-reabs/14.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 14
     },
     {
      "src": "files/slides/physio-renal-nephron/05.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 5
     },
     {
      "src": "files/slides/physio-renal-reabs/37.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 37
     },
     {
      "src": "files/slides/physio-renal-reabs/39.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 39
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Glucosuria without diabetes: key to the diagnosis of fragility fractures due to Fanconi syndrome",
   "j": "Alacapa LF et al. BMJ Case Reports, 2018",
   "pub": "BMJ Case Reports, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5950564"
  },
  "dx": "Fanconi syndrome, a generalised proximal tubule defect, with renal phosphate wasting causing osteomalacia and fractures. Its cause was not found. Phosphate and potassium citrate corrected her levels before orthopaedic surgery. Osteomalacia is beyond the course."
 },
 {
  "id": "physio-v-toddler-dehydration-admissions",
  "subject": "physio",
  "lecs": [
   "physio-renal-reabs"
  ],
  "title": "A toddler who keeps drying out",
  "stem": "An 18-month-old boy has failed to thrive, with repeated admissions for dehydration, and has had increased thirst and frequent urination since about 4 months of age. In hospital he is found to pass large volumes of urine and drink excessively. His blood pressure is normal. His blood pH is 7.739, potassium 2 mmol/L, chloride 70 mmol/L and sodium 125 mmol/L, and his urinary chloride is high. Genetic testing confirms classic Bartter syndrome, in which salt reabsorption by the thick ascending limb fails.",
  "qs": [
   {
    "q": "Why does this defect make him pass such large volumes of urine?",
    "options": [
     "Less NaCl enters the medulla, so less water is pulled out of the collecting ducts",
     "The limb can no longer reclaim water, which normally follows the salt out of it by osmosis",
     "His filtration rate is too high, so fluid moves through the tubules too fast to be reclaimed",
     "The NaCl left in the tubular fluid blocks ADH from binding to the collecting duct cells"
    ],
    "why": "The ascending limb actively transports Na+ out, with Cl- following, while staying impermeable to water. This builds the salty medullary gradient, up to about 1,200 to 1,400 mOsm at the bend. Water cannot be pumped. It leaves the collecting duct only by osmosis into that gradient, so a weak gradient leaves much water in the urine. The gene and his salt and potassium losses are beyond the course.",
    "notes": [
     "",
     "The lecture says the ascending limb is impermeable to water, so it never reclaims water, even when its salt pumping works.",
     "A too high GFR is one cause of high urine output in the lecture, but his defect is in the loop's salt transport, not in filtration.",
     "The lecture describes no effect of tubular NaCl on ADH binding. ADH acts through its receptor on collecting duct cells."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-reabs/17.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 17
     },
     {
      "src": "files/slides/physio-renal-reabs/37.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 37
     },
     {
      "src": "files/slides/physio-renal-reabs/39.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 39
     },
     {
      "src": "files/slides/physio-renal-reabs/26.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 26
     },
     {
      "src": "files/slides/physio-renal-reabs/36.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 36
     },
     {
      "src": "files/slides/physio-renal-nephron/20.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 20
     },
     {
      "src": "files/slides/physio-renal-gfr/21.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 21
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "An Unusual Presentation of Failure to Thrive in a Toddler: Bartter Syndrome",
   "j": "Akshai R et al. Cureus, 2024",
   "pub": "Cureus, 2024",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11411574/"
  },
  "dx": "Classic Bartter syndrome, type III, from a deletion in CLCNKB, a chloride channel gene, with hypokalaemic hypochloraemic metabolic alkalosis. Potassium, salt and indomethacin improved his electrolytes and growth. The gene and treatment are beyond the course."
 },
 {
  "id": "physio-v-hot-day-dark-urine",
  "subject": "physio",
  "lecs": [
   "physio-renal-reabs"
  ],
  "title": "Dark urine after a hot day",
  "stem": "After a long hot day outdoors with little to drink, a healthy 25-year-old man passes a small volume of dark, concentrated urine. In his kidneys, tubular fluid that enters the loop of Henle at about 300 mOsm becomes far more concentrated by the time it reaches the bend of the loop deep in the medulla.",
  "qs": [
   {
    "q": "Which property of the descending limb makes the fluid inside it more concentrated on its way down?",
    "options": [
     "It actively pumps Na+ into the tubule, and Cl- follows to raise the tubular concentration",
     "It is permeable to solutes but not to water, so NaCl enters it from the salty medulla",
     "It carries aquaporin-2 pores inserted by ADH, so its water loss rises with ADH",
     "It lets water out freely but holds solutes in, so water leaves into the salty medulla"
    ],
    "why": "The descending limb is impermeable to solutes and freely permeable to water. As it passes through the increasingly salty medulla, water leaves by osmosis and the fluid inside concentrates until it matches the medulla at the bend. This water loss in the descending limb is continuous and unregulated, unlike the collecting duct's ADH controlled share.",
    "notes": [
     "Active Na+ transport, with Cl- following passively, belongs to the ascending limb, and it moves salt out of the tubule, not into it.",
     "This describes the ascending limb, which is permeable to solutes but not to water. The descending limb is the reverse.",
     "ADH inserts aquaporin-2 pores in the collecting duct. Water loss from the descending limb is continuous and unregulated.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-reabs/37.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 37
     },
     {
      "src": "files/slides/physio-renal-reabs/18.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 18
     },
     {
      "src": "files/slides/physio-renal-reabs/39.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 39
     },
     {
      "src": "files/slides/physio-renal-reabs/16.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 16
     },
     {
      "src": "files/slides/physio-renal-reabs/40.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 40
     },
     {
      "src": "files/slides/physio-renal-nephron/20.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 20
     }
    ],
    "answer": 3
   }
  ],
  "teach": true
 },
 {
  "id": "physio-v-fifteen-litres-lithium",
  "subject": "physio",
  "lecs": [
   "physio-renal-reabs"
  ],
  "title": "Fifteen litres on lithium",
  "stem": "A 37-year-old man with schizophrenia has taken lithium for over 10 years and passes about 15 L of urine a day, with excessive thirst and nocturia about every 2 hours. His serum sodium is 150 mmol/l, reference 133 to 146, and his urine is inappropriately dilute while his serum osmolality is high. An injection of desmopressin, a synthetic ADH, changes neither his urine volume nor his serum osmolality.",
  "qs": [
   {
    "q": "Which share of normal tubular water reabsorption has lithium most likely disabled?",
    "options": [
     "The final 15% or so, reclaimed in the last part of the nephron",
     "The water reclaimed by the ascending limb as it pumps out NaCl",
     "The 20% reclaimed through the descending limb of the loop of Henle",
     "The 65% reclaimed by osmosis in the proximal convoluted tubule"
    ],
    "why": "His kidneys ignore ADH, so the water reabsorption that ADH controls is lost while the rest still works. The lecture splits it: about 65% of the water is reclaimed in the proximal tubule and a further 20% in the descending limb, continuously and without regulation, while the final 15% is reclaimed later in the nephron under hormonal control. How lithium damages the collecting duct is beyond the course.",
    "notes": [
     "",
     "The ascending limb is impermeable to water, so it reclaims none even in health.",
     "Water loss from the descending limb is continuous and unregulated, so it does not depend on ADH.",
     "The proximal tubule's 65% follows actively transported Na+ by osmosis and is not under ADH control, so it still works in him."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-reabs/16.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 16
     },
     {
      "src": "files/slides/physio-renal-reabs/15.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 15
     },
     {
      "src": "files/slides/physio-renal-reabs/03.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 3
     },
     {
      "src": "files/slides/physio-renal-reabs/37.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 37
     },
     {
      "src": "files/slides/physio-renal-nephron/20.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 20
     },
     {
      "src": "files/slides/physio-renal-nephron/23.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 23
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Nephrogenic diabetes insipidus partially responsive to oral desmopressin in a subject with lithium-induced multiple endocrinopathy",
   "j": "Kamath C et al. Clinical Medicine, 2013",
   "pub": "Clinical Medicine, 2013",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4954314"
  },
  "dx": "Nephrogenic diabetes insipidus caused by long-term lithium. Very high doses of oral desmopressin roughly halved his urine output. How lithium damages the collecting duct is beyond the course."
 },
 {
  "id": "physio-v-arrest-after-bicarbonate",
  "subject": "physio",
  "lecs": [
   "physio-renal-acidbase"
  ],
  "title": "An arrest two hours after treatment",
  "stem": "A 23-year-old woman has had 2 weeks of passing large amounts of urine, thirst and weight loss, and arrives dehydrated and drowsy with a GCS of 10/15. She has severe diabetic ketoacidosis, with a pH of 6.90 and a PaCO2 of 21.1 mm Hg, and her potassium is 3.6 mmol/l. She is given saline, insulin, potassium in her fluids and a bolus of 8.4% sodium bicarbonate, and about two hours after the bicarbonate she has a cardiac arrest with a potassium of 1.7 mmol/l.",
  "qs": [
   {
    "q": "Using the lecture's link between acidosis and potassium, how did correcting her acidosis help push her potassium down?",
    "options": [
     "H+ moved further into her cells, and K+ moved back into them",
     "H+ came back out of her cells, and K+ was lost in her urine",
     "H+ came back out of her cells, and K+ moved back into them",
     "H+ moved further into her cells, and K+ was lost in her urine"
    ],
    "why": "The lecture shows that acidosis causes hyperkalaemia by a shift: H+ enters cells, binds to proteins and displaces K+, which leaves the cell. Correcting the acidosis with bicarbonate reverses the shift, so H+ comes out of the cells and K+ moves back in, and her plasma potassium falls. Her low starting potassium hid a body deficit. That insulin also drives K+ into cells is beyond the course.",
    "notes": [
     "H+ moves into cells in acidosis, which pushes K+ out. As her acidosis is corrected, the shift runs the other way.",
     "H+ leaving the cells is right, but the lecture's shift moves K+ between cells and plasma. A fall within two hours fits K+ re-entering cells.",
     "",
     "H+ entering cells belongs to acidosis, and the lecture links that to K+ leaving cells, raising plasma K+, not to urine loss."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-acidbase/06.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 6
     },
     {
      "src": "files/slides/physio-renal-acidbase/02.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 2
     },
     {
      "src": "files/slides/physio-renal-acidbase/07.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 7
     },
     {
      "src": "files/slides/physio-renal-acidbase/12.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 12
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Hypokalaemia and refractory asystole complicating diabetic ketoacidosis, lessons for prevention",
   "j": "Abdulaziz S et al. BMJ Case Reports, 2012",
   "pub": "BMJ Case Reports, 2012",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4544326"
  },
  "dx": "Severe diabetic ketoacidosis with a hidden potassium deficit. Insulin and bicarbonate drove her potassium to 1.7 mmol/l, causing asystole that reversed with a potassium bolus. She recovered fully. Diabetic ketoacidosis is beyond the course."
 },
 {
  "id": "physio-v-fasting-blood-gas",
  "subject": "physio",
  "lecs": [
   "physio-renal-acidbase"
  ],
  "title": "A blood gas after the fast",
  "stem": "A previously healthy 32-year-old woman is admitted drowsy after 16 days of eating one meal a day with little water, and 36 hours with no food at all. Her arterial blood gas shows a pH of 7.324, a PaCO2 of 9.9 mmHg and a bicarbonate of 5.2 mmol/L, with an anion gap of 32 and a lactate of 10.9 mmol/L. Her urine is positive for ketones.",
  "qs": [
   {
    "q": "Why is her PaCO2 so low, and what does that do to her pH?",
    "options": [
     "Her acidosis drives up her ventilation, and the lower CO2 lowers her pH even further",
     "Her bicarbonate buffer uses up CO2, and the lower CO2 brings her pH up",
     "Her bicarbonate buffer uses up CO2, and the lower CO2 lowers her pH even further",
     "Her acidosis drives up her ventilation, and the lower CO2 brings her pH up"
    ],
    "why": "Her bicarbonate of 5.2 mmol/L shows a metabolic acidosis, from acids of starvation. The lecture shows that a falling arterial pH drives alveolar ventilation up, several fold at pH 7.0, so she blows off CO2. In pH = 6.1 + log of HCO3- over 0.03 x pCO2, a lower pCO2 raises the ratio and so the pH, which is why her pH is 7.324 despite so little bicarbonate.",
    "notes": [
     "The breathing response is right, but in the Henderson-Hasselbalch equation a lower pCO2 raises the pH. Blowing off CO2 protects her pH.",
     "Buffering H+ with bicarbonate makes carbonic acid, which gives CO2 and water. It produces CO2 rather than using it up.",
     "Bicarbonate buffering produces CO2 rather than consuming it, and a lower pCO2 raises the pH, not lowers it.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-acidbase/14.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 14
     },
     {
      "src": "files/slides/physio-renal-acidbase/12.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 12
     },
     {
      "src": "files/slides/physio-renal-acidbase/13.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 13
     },
     {
      "src": "files/slides/physio-renal-acidbase/08.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 8
     },
     {
      "src": "files/slides/physio-renal-acidbase/25.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 25
     },
     {
      "src": "files/slides/physio-renal-acidbase/07.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 7
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Starvation Ketoacidosis in a Young Healthy Female After Prolonged Religious Fasting",
   "j": "Ramesh R et al. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10320649/"
  },
  "dx": "Starvation ketoacidosis after prolonged religious fasting, with a high anion gap metabolic acidosis and a raised lactate. She recovered with intravenous dextrose, saline, bicarbonate and thiamine. Ketone metabolism is beyond the course."
 },
 {
  "id": "physio-v-eye-drops-acidosis",
  "subject": "physio",
  "lecs": [
   "physio-renal-acidbase"
  ],
  "title": "Confused after cataract surgery",
  "stem": "A 70-year-old woman with diabetes and advanced kidney failure is given acetazolamide, a carbonic anhydrase inhibitor, after cataract surgery, 500 mg four times daily for 5 days and then 250 mg four times daily, for 20 days in all. She arrives with falling consciousness and a temperature of 34.6°C. In the emergency department, on mechanical ventilation, her arterial blood gas shows a pH of 7.23, a PaCO2 of 26 mmHg and a bicarbonate of 11 mmol/L.",
  "qs": [
   {
    "q": "How does blocking carbonic anhydrase in her tubules lower her blood bicarbonate?",
    "options": [
     "Filtered HCO3- cannot cross the tubule membrane until the enzyme turns it into CO2 and water",
     "The enzyme powers the basal Na+-K+ pumps, and without them no Na+ or HCO3- can be reclaimed",
     "Filtered HCO3- crosses the tubule membrane freely, but the enzyme is needed to pump it into blood",
     "The enzyme makes ammonia in the tubule cells, and without it the urine can no longer be buffered"
    ],
    "why": "Filtered HCO3- cannot cross the tubule membrane. Carbonic anhydrase converts it with secreted H+ to CO2 and water, CO2 enters the cell, and the reaction reverses there to make HCO3- again, which passes to the blood. With the enzyme blocked, filtered HCO3- stays in the urine, and less HCO3- is regenerated from CO2 in the cells, so her blood bicarbonate falls. Her kidney failure made the drug build up, which is beyond the course.",
    "notes": [
     "",
     "The basal Na+-K+ pumps use ATP directly. Carbonic anhydrase converts HCO3- to CO2 and water and does not power the pumps.",
     "The lecture says the reverse. HCO3- cannot cross the tubule membrane, and the enzyme acts by converting it to CO2 and water.",
     "The lecture says ammonia comes from the deamination of amino acids, not from carbonic anhydrase."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-acidbase/21.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 21
     },
     {
      "src": "files/slides/physio-renal-acidbase/11.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 11
     },
     {
      "src": "files/slides/physio-renal-acidbase/17.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 17
     },
     {
      "src": "files/slides/physio-renal-acidbase/20.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 20
     },
     {
      "src": "files/slides/physio-renal-acidbase/24.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 24
     },
     {
      "src": "files/slides/physio-renal-acidbase/19.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 19
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Acetazolamide Intoxication in an Elderly Patient with Diabetes and Chronic Renal Failure after Cataract Surgery",
   "j": "Kerber JM et al. Case Reports in Critical Care, 2020",
   "pub": "Case Reports in Critical Care, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7016476"
  },
  "dx": "Acetazolamide intoxication with severe metabolic acidosis and neurological toxicity in a patient with chronic kidney failure. Bicarbonate alone failed and two sessions of hemodialysis led to full recovery. The drug's nervous system effects are beyond the course."
 },
 {
  "id": "physio-v-silent-chest-gas",
  "subject": "physio",
  "lecs": [
   "physio-renal-acidbase"
  ],
  "title": "When the wheezing went quiet",
  "stem": "A 36-year-old man with asthma for over 10 years arrives after 3 hours of breathlessness and 1.5 hours of unconsciousness, comatose and cyanotic with no carotid pulse. After 2 minutes of chest compressions and ventilation his heart restarts. His first arterial blood gas shows a pH of 6.98 and a PaCO2 of 118 mmHg, and later, with a silent chest despite mechanical ventilation, his pH is 6.82 and his PaCO2 150 mmHg.",
  "qs": [
   {
    "q": "Why has his pH fallen so far, and why have his kidneys not corrected it?",
    "options": [
     "Lost HCO3- lowers the HCO3- to CO2 ratio, and his kidneys are excreting extra HCO3-",
     "Retained CO2 lowers the HCO3- to CO2 ratio, and the kidneys are the slowest defence",
     "Lost HCO3- lowers the HCO3- to CO2 ratio, and the kidneys are the slowest defence",
     "Retained CO2 lowers the HCO3- to CO2 ratio, and his kidneys are excreting extra HCO3-"
    ],
    "why": "His airways are closed, so alveolar ventilation fails and CO2 builds up, a PaCO2 of 118 and then 150 mmHg. In pH = 6.1 + log of HCO3- over 0.03 x pCO2, a rising pCO2 shrinks the ratio and the pH falls. Buffers act at once, but the lecture calls kidney excretion of H+ and reabsorption of HCO3- the slowest mechanism, too slow to rescue him in this short time.",
    "notes": [
     "His very high PaCO2 shows CO2 retention, and kidneys facing acidosis reclaim HCO3- rather than excrete it.",
     "",
     "His PaCO2 is very high, which points to CO2 retention, not to a loss of HCO3- as the first change.",
     "The CO2 part is right, but in acidosis the kidneys secrete H+ and reclaim HCO3-, and they do so slowly."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-acidbase/12.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 12
     },
     {
      "src": "files/slides/physio-renal-acidbase/13.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 13
     },
     {
      "src": "files/slides/physio-renal-acidbase/15.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 15
     },
     {
      "src": "files/slides/physio-renal-acidbase/20.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 20
     },
     {
      "src": "files/slides/physio-renal-acidbase/25.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 25
     },
     {
      "src": "files/slides/physio-renal-acidbase/09.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 9
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Successful treatment of fatal asthma combined with a silent chest: A case report",
   "j": "Guo H et al. Journal of International Medical Research, 2020",
   "pub": "the Journal of International Medical Research, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7263110"
  },
  "dx": "Fatal asthma with a silent chest, hypercapnic respiratory arrest and cardiac arrest. Ventilation, corticosteroids, bronchodilators and vasopressors brought full recovery by day 9. The asthma treatment is beyond the course."
 },
 {
  "id": "physio-v-urine-ph-floor",
  "subject": "physio",
  "lecs": [
   "physio-renal-acidbase"
  ],
  "title": "Urine that cannot get more acid",
  "stem": "A 30-year-old man has a metabolic acidosis with an arterial pH of 7.30. His kidneys respond by secreting more H+, and his urine pH has fallen to 4.5. Over the next days his kidneys go on removing large amounts of acid in his urine.",
  "qs": [
   {
    "q": "How can his tubules keep secreting H+ once his urine has reached this pH?",
    "options": [
     "Phosphate from the filtrate and ammonia from amino acids buffer the H+",
     "Filtered bicarbonate buffers the secreted H+ and is then lost in the urine",
     "Albumin in the filtrate binds the secreted H+, as plasma proteins do in blood",
     "His urine pH can keep falling well below 4.5, so H+ secretion is not limited"
    ],
    "why": "The lecture says nephrons cannot produce urine with a pH below 4.5, so to secrete more H+ the urine must be buffered. Phosphates enter by filtration and ammonia comes from the deamination of amino acids, and they take up H+ as H2PO4- and NH4+. This lets the kidney remove acids other than carbonic acid, which only the kidney can do.",
    "notes": [
     "",
     "Secreted H+ does combine with filtered HCO3-, but the HCO3- is reclaimed into the blood, not lost. This reclaims bicarbonate rather than removing acid.",
     "The filtrate holds only about 0.03% protein, against 7% in plasma, because the filter turns albumin back.",
     "The lecture gives 4.5 as the lowest urine pH that nephrons can produce. That is why the urine needs buffers."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-acidbase/24.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 24
     },
     {
      "src": "files/slides/physio-renal-acidbase/17.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 17
     },
     {
      "src": "files/slides/physio-renal-acidbase/15.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 15
     },
     {
      "src": "files/slides/physio-renal-acidbase/21.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 21
     },
     {
      "src": "files/slides/physio-renal-acidbase/04.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 4
     },
     {
      "src": "files/slides/physio-renal-gfr/08.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 8
     }
    ],
    "answer": 0
   }
  ],
  "teach": true
 },
 {
  "id": "physio-v-stiff-heart-peptide",
  "subject": "physio",
  "lecs": [
   "physio-renal-onsite",
   "physio-renal-gfr-reg"
  ],
  "title": "A stiff heart that sends a message",
  "stem": "A 53-year-old man has had two weeks of progressive breathlessness, NYHA class III. His BNP is 901 pg/mL and his creatinine 0.90 mg/dL. Echocardiography shows mild concentric left ventricular hypertrophy of 12 mm, an ejection fraction of 60% and enlarged atria, with a restrictive filling pattern that indicates high filling pressures.",
  "qs": [
   {
    "q": "His distended heart is releasing natriuretic peptide. What effect does it have on his kidneys?",
    "options": [
     "Afferent constriction and efferent dilation, with less renin and aldosterone",
     "Afferent dilation and efferent constriction, with more renin and aldosterone",
     "Afferent constriction and efferent dilation, with more renin and aldosterone",
     "Afferent dilation and efferent constriction, with less renin and aldosterone"
    ],
    "why": "Cardiac distension releases ANP and BNP. In the kidney they dilate the afferent and constrict the efferent arteriole, raising GFR, and reduce Na+ reabsorption in the tubules. They also lower renin, and so angiotensin II and aldosterone, so more Na+ and water are excreted, blood volume falls and blood pressure follows.",
    "notes": [
     "Less renin and aldosterone is right, but afferent constriction with efferent dilation would lower GFR. The peptide raises it.",
     "The arteriole pattern is right, but the lecture shows the peptide lowering renin, angiotensin II and aldosterone.",
     "This pattern would lower GFR and retain salt. The peptide raises GFR and lowers renin and aldosterone to excrete Na+.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-onsite/12.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 12
     },
     {
      "src": "files/slides/physio-renal-onsite/13.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 13
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/23.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 23
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/24.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 24
     },
     {
      "src": "files/slides/physio-renal-gfr/18.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 18
     },
     {
      "src": "files/slides/physio-renal-gfr/20.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 20
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Amyloid Light-Chain Amyloidosis Manifesting as Heart Failure with Preserved Ejection Fraction in a Patient with Hyper-Immunoglobulin E-emia",
   "j": "Nojima Y et al. American Journal of Case Reports, 2016",
   "pub": "the American Journal of Case Reports, 2016",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4829124"
  },
  "dx": "Heart failure with preserved ejection fraction from primary AL amyloidosis of the heart, in a patient with a high IgE. His symptoms resolved on low-dose diuretics and an ACE inhibitor. Amyloidosis is beyond the course."
 },
 {
  "id": "physio-v-narrow-right-artery",
  "subject": "physio",
  "lecs": [
   "physio-renal-onsite",
   "physio-renal-gfr-reg"
  ],
  "title": "High pressure at 18",
  "stem": "An 18-year-old man has recently diagnosed hypertension, 145/90 mm Hg on amlodipine 10 mg a day, with left ventricular hypertrophy, albuminuria and a potassium of 3.2 mEq/L. His plasma renin activity is 47.96 ng/ml/h, normal 0.48 to 4.88, and his aldosterone 60 ng/dl, normal 3.8 to 31.3. Angiography shows narrowing of his right renal artery near the hilum, with a smaller right kidney. The day after balloon angioplasty of that artery his renin and aldosterone are normal.",
  "qs": [
   {
    "q": "Which cells most likely drove his high renin, and what did they sense?",
    "options": [
     "Carotid and aortic baroreceptors, sensing the stretch of his high systemic pressure",
     "Cardiac atrial cells, sensing stretch from his thickened and pressure-loaded heart",
     "Macula densa cells, sensing a rise in the NaCl reaching the end of the nephron loop",
     "Granular cells of the afferent arteriole, sensing the lower pressure reaching them"
    ],
    "why": "The granular, or juxtaglomerular, cells are modified smooth muscle cells in the afferent arteriole that contain renin and act as mechanoreceptors, sensing blood pressure. Beyond the narrowing, the pressure reaching them is low, so they release renin, and angiotensin II then raises aldosterone. Opening the artery restores their pressure, and his renin falls to normal within a day, even though his systemic pressure was high throughout.",
    "notes": [
     "The lecture has the baroreceptors drive renin through the sympathetic system when blood pressure drops. Stretch from a high systemic pressure would lower sympathetic drive and renin, not raise it.",
     "Cardiac distension releases ANP and BNP, which lower renin. They cannot explain a high renin.",
     "More NaCl at the macula densa inhibits renin release. It cannot explain his high renin.",
     ""
    ],
    "slides": [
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
     },
     {
      "src": "files/slides/physio-renal-onsite/13.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 13
     },
     {
      "src": "files/slides/physio-renal-onsite/18.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 18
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
   "t": "High renin hypertension in focal renal fibromuscular dysplasia",
   "j": "Merla S et al. Acta Biomedica, 2021",
   "pub": "Acta Biomedica, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8142778"
  },
  "dx": "Renovascular hypertension from fibromuscular dysplasia of the right renal artery. After angioplasty his renin, aldosterone and potassium normalised, and he stayed normotensive without drugs. Fibromuscular dysplasia is beyond the course."
 },
 {
  "id": "physio-v-potassium-rich-diet",
  "subject": "physio",
  "lecs": [
   "physio-renal-onsite",
   "physio-renal-gfr-reg"
  ],
  "title": "A diet full of potassium",
  "stem": "A 60-year-old man with a normal blood pressure and a normal blood volume starts eating large amounts of potassium-rich fruit and vegetables every day. His plasma potassium rises a little above its usual level. His heart, kidneys and adrenal glands are healthy.",
  "qs": [
   {
    "q": "What happens to his renin and aldosterone secretion?",
    "options": [
     "Renin and aldosterone are unchanged, as his blood volume and pressure are normal",
     "Renin is unchanged while aldosterone rises, by direct stimulation of the adrenal cortex",
     "Renin rises while aldosterone is unchanged, as K+ acts on the granular cells instead",
     "Renin rises and aldosterone rises, through more angiotensin II reaching the adrenal cortex"
    ],
    "why": "The lecture's table shows that a rise in K+ has no effect on renin secretion, leaves angiotensin II unchanged and increases aldosterone secretion. The mechanism is direct stimulation of the adrenal cortex. His normal blood pressure and volume give no other reason for renin to change.",
    "notes": [
     "Normal volume and pressure leave renin unchanged, but the lecture lists a rise in K+ as a direct stimulus of aldosterone secretion.",
     "",
     "The lecture gives the reverse. K+ has no effect on renin and acts directly on the adrenal cortex to raise aldosterone.",
     "Renin rises with low blood volume or sympathetic activity. The lecture gives no renin change and no angiotensin II change for a rise in K+."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-onsite/19.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 19
     },
     {
      "src": "files/slides/physio-renal-onsite/20.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 20
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/28.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 28
     },
     {
      "src": "files/slides/physio-renal-onsite/10.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 10
     }
    ],
    "answer": 1
   }
  ],
  "teach": true
 }
]);
