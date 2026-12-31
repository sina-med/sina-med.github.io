/* Clinical cases, each built on a published case report. */
SINA.cases = (SINA.cases || []).concat([
 {
  "id": "physio-case-epo-dialysis",
  "subject": "physio",
  "lecs": [
   "physio-renal-intro"
  ],
  "title": "A dialysis patient with too many red cells",
  "stem": "A 67-year-old woman with polycystic kidney disease has been on hemodialysis since the age of 58. She also has a dilated cardiomyopathy with an ejection fraction of 25 to 30%. She used to receive recombinant erythropoietin, which was stopped in June 2003. In September 2003 her hemoglobin is 16.5 g/dl and her serum erythropoietin 372 mU/ml, normal being 8 to 36. In October 2003 she is admitted with redness of the face and hands, a hemoglobin of 17.4 g/dl, a hematocrit of 57.1% and an erythropoietin of 893 mU/ml. CT shows an enhancing lesion of about 3 cm in the lower part of her left kidney.",
  "source": {
   "t": "Erythropoietin production in renal cell carcinoma and renal cysts in autosomal dominant polycystic kidney disease in a chronic dialysis patient with polycythemia: A case report",
   "j": "Ito K et al. Oncology Letters, 2014",
   "pub": "Oncology Letters, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4186598"
  },
  "dx": "Polycythemia from erythropoietin made by a clear cell renal cell carcinoma and by the lining cells of her renal cysts, in a hemodialysis patient with polycystic kidney disease. Tumours making hormones of their own are beyond the course.",
  "qs": [
   {
    "q": "Before this admission she received recombinant erythropoietin. Where does this hormone act, and what does it do?",
    "options": [
     "On the liver, where it releases stored red blood cells into the circulation",
     "On the bone marrow, where it slows red cell production while oxygen is low",
     "On the bone marrow, where it stimulates the production of red blood cells",
     "On the adrenal cortex, where it stimulates aldosterone to expand blood volume"
    ],
    "why": "The kidney secretes erythropoietin, which travels to the bone marrow and stimulates erythropoiesis. Her kidneys, destroyed by polycystic disease, made too little of it, which is why she needed the recombinant hormone.",
    "notes": [
     "The lecture shows erythropoietin travelling from the kidney to the bone marrow, where red cells are made.",
     "Erythropoietin stimulates erythropoiesis in the bone marrow. It does not slow it.",
     "",
     "Angiotensin II is what stimulates the adrenal cortex to secrete aldosterone. Erythropoietin acts on the bone marrow."
    ],
    "slides": [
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
      "src": "files/slides/physio-renal-intro/09.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 9
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/25.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 25
     }
    ],
    "answer": 2
   },
   {
    "q": "Her failed kidneys can no longer clear metabolic wastes from her plasma. Which statement about these nitrogenous wastes is correct?",
    "options": [
     "Urea is made in the liver from ammonia, and uric acid comes from creatine phosphate catabolism",
     "Uric acid is made in the liver from ammonia, and creatinine comes from amino acid catabolism",
     "Creatinine comes from creatine phosphate breakdown, and uric acid from nucleic acid catabolism",
     "Creatinine comes from nucleic acid catabolism, and urea is made in the kidney from ammonia"
    ],
    "why": "The kidney filters metabolic wastes out of plasma and excretes them in the urine. Amino acids lose their NH2 group as ammonia, which the liver converts to urea. Uric acid comes from nucleic acid catabolism and creatinine from creatine phosphate catabolism. Failed kidneys let these wastes build up.",
    "notes": [
     "Uric acid comes from nucleic acid catabolism. Creatine phosphate gives creatinine.",
     "The liver turns ammonia into urea, not uric acid, and creatinine comes from creatine phosphate.",
     "",
     "Creatinine comes from creatine phosphate, and the liver, not the kidney, converts ammonia to urea."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-intro/06.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 6
     },
     {
      "src": "files/slides/physio-renal-intro/05.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 5
     }
    ],
    "answer": 2
   },
   {
    "q": "Why is an erythropoietin of 893 mU/ml so abnormal in her?",
    "options": [
     "Her level is left over from the injections stopped in June, so it should fall back on its own without any treatment",
     "Her hematocrit of 57.1% gives plenty of oxygen, which should switch erythropoietin down, so its source ignores the feedback",
     "Her hematocrit of 57.1% signals tissue hypoxia to the kidney, which should switch erythropoietin up, so the value is expected",
     "Her failed kidneys respond to oxygen more strongly than healthy ones, so a high level is normal in dialysis patients"
    ],
    "why": "In the normal loop, anemia and hypoxia raise erythropoietin and the extra oxygen delivery then lowers it. She has too many red cells, so the loop should keep erythropoietin low. A value that keeps rising, from 372 to 893 mU/ml, points to production that escapes this feedback.",
    "notes": [
     "Her level rose from 372 to 893 mU/ml months after the injections stopped. Leftover hormone would fall, not climb.",
     "",
     "A high hematocrit means more red cells and more oxygen delivered, which lowers erythropoietin in the normal loop. It is anemia that signals hypoxia.",
     "Failed kidneys make too little erythropoietin, which is why she needed injections before. A high level is not the dialysis norm."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-intro/16.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 16
     },
     {
      "src": "files/slides/physio-renal-intro/15.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 15
     },
     {
      "src": "files/slides/physio-renal-intro/09.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 9
     }
    ],
    "answer": 1
   },
   {
    "q": "After her left kidney is removed, her hematocrit falls to 31.7% and her hemoglobin to 9.2 g/dl by March 2004, and recombinant erythropoietin is needed again about three months after surgery. What does this show?",
    "options": [
     "Her remaining kidney tissue now makes too much erythropoietin, which suppresses her marrow and causes the anemia",
     "Most of her erythropoietin came from the removed kidney, and what remains makes too little to prevent anemia",
     "Her liver had taken over erythropoietin production and stopped after the operation, so her marrow lost its signal",
     "Her anemia lowered her tissue oxygen, which switched her erythropoietin off, so her marrow stopped making red cells"
    ],
    "why": "Anemia lowers the oxygen carrying capacity of blood and should make the kidney raise erythropoietin. Her own kidneys failed long ago, so this response is too weak. Once the kidney holding the tumour was gone, she was back to the anemia of failed kidneys and needed the hormone again.",
    "notes": [
     "Erythropoietin stimulates red blood cell production. Too much of it would raise the red cell count, as it did before surgery.",
     "",
     "The lecture names the kidney as the source of erythropoietin. Nothing points to the liver.",
     "Low tissue oxygen raises erythropoietin secretion in the lecture loop. It does not switch it off."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-intro/16.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 16
     },
     {
      "src": "files/slides/physio-renal-intro/15.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 15
     },
     {
      "src": "files/slides/physio-renal-intro/09.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 9
     }
    ],
    "answer": 1
   },
   {
    "q": "Besides erythropoietin, which other hormonal job have her own failed kidneys lost?",
    "options": [
     "The secretion of renin by the granular cells, which converts angiotensin II directly into aldosterone",
     "The synthesis of urea from ammonia in proximal tubule cells, which removes the nitrogen of amino acids",
     "The 25-hydroxylation of cholecalciferol in proximal tubule cells, which makes calcitriol, the active form of vitamin D",
     "The 1-alpha-hydroxylation of 25-hydroxyvitamin D in proximal tubule cells, making calcitriol, the active form"
    ],
    "why": "The kidney helps regulate calcium by taking part in calcitriol synthesis. Its proximal tubule cells carry out the last step, 1-alpha-hydroxylation of 25-hydroxyvitamin D. The first hydroxylation happens in the liver.",
    "notes": [
     "Renin converts angiotensinogen into angiotensin I. It does not turn angiotensin II into aldosterone, which the adrenal cortex secretes.",
     "The lecture states that the liver converts ammonia to urea, not the kidney.",
     "The 25-hydroxylation takes place in liver hepatocytes and makes 25-hydroxyvitamin D. Calcitriol comes from the next step, in the kidney.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-intro/17.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 17
     },
     {
      "src": "files/slides/physio-renal-intro/09.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 9
     },
     {
      "src": "files/slides/physio-renal-intro/06.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 6
     },
     {
      "src": "files/slides/physio-renal-onsite/09.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 9
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "physio-case-lithium-ndi",
  "subject": "physio",
  "lecs": [
   "physio-renal-nephron",
   "physio-renal-reabs",
   "physio-renal-onsite"
  ],
  "title": "Fifteen litres a day",
  "stem": "A 37-year-old man with paranoid schizophrenia has taken lithium for over 10 years. He has a long history of passing large volumes of urine, about 15 L a day, with excessive thirst, heavy fluid intake and nocturia, getting up about every 2 hours at night. His serum sodium is 150 mmol/l, reference 133 to 146. His urine is inappropriately dilute while his serum osmolality is high. An injection of desmopressin, a synthetic form of ADH, changes neither his urine volume nor his serum osmolality.",
  "source": {
   "t": "Nephrogenic diabetes insipidus partially responsive to oral desmopressin in a subject with lithium-induced multiple endocrinopathy",
   "j": "Kamath C et al. Clinical Medicine, 2013",
   "pub": "Clinical Medicine, 2013",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4954314"
  },
  "dx": "Nephrogenic diabetes insipidus caused by long-term lithium. How lithium damages the collecting duct is beyond the course. Lithium also caused high calcium and a thyroiditis in him.",
  "qs": [
   {
    "q": "How does ADH normally reduce urine volume?",
    "options": [
     "It raises cAMP in collecting duct cells, which insert aquaporin-2 pores, so water enters the blood by osmosis",
     "It raises cAMP in collecting duct cells, which pump water out with ATP, so less water reaches the urine",
     "It constricts the afferent arteriole, which lowers glomerular filtration, so less filtrate reaches the tubule",
     "It inserts aquaporin-2 pores in the ascending limb of the loop, so water leaves the tubule into the medulla"
    ],
    "why": "Vasopressin binds its membrane receptor, the receptor activates the cAMP second messenger system, and the cell inserts aquaporin-2 water pores into the apical membrane. Water then moves by osmosis from the 300 mOsm filtrate toward the 600 to 700 mOsm medullary interstitium and the vasa recta.",
    "notes": [
     "",
     "Water cannot be actively pumped out of the tubule. It only moves by osmosis.",
     "The lecture shows ADH acting on collecting duct cells to increase water reabsorption, not on the afferent arteriole or on filtration.",
     "The ascending limb is impermeable to water. ADH inserts its water pores in the collecting duct."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-nephron/20.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 20
     },
     {
      "src": "files/slides/physio-renal-reabs/17.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 17
     },
     {
      "src": "files/slides/physio-renal-reabs/37.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 37
     }
    ],
    "answer": 0
   },
   {
    "q": "What do his dilute urine, high serum sodium and lack of response to desmopressin point to?",
    "options": [
     "Central diabetes insipidus, a lack of vasopressin production or secretion",
     "Nephrogenic diabetes insipidus, a renal resistance to vasopressin",
     "A normal kidney response to the large volume of water that he drinks",
     "Primary polydipsia, in which excessive fluid intake is the first problem"
    ],
    "why": "The lecture separates three causes of excessive hypotonic urine. In central diabetes insipidus vasopressin is missing, so giving it works. In primary polydipsia the person drinks too much, which tends to dilute the plasma rather than concentrate it. His kidneys ignore the hormone while his plasma is concentrated, which is renal resistance to vasopressin.",
    "notes": [
     "Central diabetes insipidus would respond to desmopressin, because the hormone is what is lacking.",
     "",
     "High plasma osmolarity triggers ADH release and water retention by the kidneys, so a normal kidney would concentrate the urine.",
     "Excessive drinking would dilute his plasma, yet his serum sodium is high at 150 mmol/l."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-nephron/23.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 23
     },
     {
      "src": "files/slides/physio-renal-nephron/21.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 21
     },
     {
      "src": "files/slides/physio-renal-onsite/15.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 15
     }
    ],
    "answer": 1
   },
   {
    "q": "The lecture gives about 22,500 ml a day of urine when ADH is absent. Which tubular water reabsorption still works in him?",
    "options": [
     "The proximal tubule and descending limb, about 85% of filtered water, because that reabsorption is not under hormonal control",
     "The ascending limb of the loop, which takes back the water the collecting duct misses, because it is not under hormonal control",
     "No segment at all, because every part of the tubule needs ADH before it can reabsorb any filtered water",
     "The collecting duct, about 15% of filtered water, because its reabsorption continues normally without ADH"
    ],
    "why": "The proximal tubule reabsorbs about 65% of salt and water and the descending limb another 20%. This happens continuously and is unregulated. Only the final 15% is under hormonal control, so losing the ADH effect costs at most this share, about 15 ml/min of a 120 ml/min filtration rate.",
    "notes": [
     "",
     "The ascending limb is permeable to solutes but not to water, so it cannot take back any water.",
     "With no reabsorption he would pass the whole filtrate, about 170 L a day. The lecture gives 22,500 ml a day without ADH, so most water is still reabsorbed.",
     "The final 15% of water is absorbed under hormonal control. Without ADH the collecting duct keeps few water pores, which is why his urine is dilute."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-reabs/16.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 16
     },
     {
      "src": "files/slides/physio-renal-nephron/23.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 23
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
      "src": "files/slides/physio-renal-nephron/13.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 13
     }
    ],
    "answer": 0
   },
   {
    "q": "Why is his serum sodium high at 150 mmol/l?",
    "options": [
     "He drinks so much water that it raises his plasma sodium directly, so his thirst is the cause of his high sodium",
     "His high sodium comes first and pulls water into the urine, so his large urine volume is the result of it",
     "He loses more water than salt in dilute urine, so his plasma concentrates and the osmolarity drives thirst",
     "He retains sodium because ADH normally makes the kidney excrete it, so his plasma concentrates and drives thirst"
    ],
    "why": "Urine without the ADH effect is mostly water. Losing water faster than solute concentrates the plasma, so sodium and osmolarity rise. Increased blood osmolarity is the stimulus for thirst and for ADH release, which explains his heavy drinking.",
    "notes": [
     "Fluid intake adds water and increases fluid volume, which dilutes the plasma rather than concentrating it.",
     "The order is the reverse. Without the ADH effect the kidney loses water first, about 22,500 ml a day, and the plasma concentrates as a result.",
     "",
     "ADH acts on water reabsorption in the collecting duct, not on sodium excretion."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-onsite/15.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 15
     },
     {
      "src": "files/slides/physio-renal-nephron/23.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 23
     },
     {
      "src": "files/slides/physio-renal-nephron/20.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 20
     }
    ],
    "answer": 2
   },
   {
    "q": "What would you expect of his own ADH release?",
    "options": [
     "Normal, because ADH release follows blood pressure rather than osmolarity, and his pressure is not reported low",
     "Absent, because his high plasma osmolarity inhibits osmoreceptors, so his pituitary stops releasing the hormone",
     "Raised, because his high plasma osmolarity stimulates osmoreceptors, but his collecting ducts ignore it",
     "Low, because his heavy fluid intake keeps his vascular volume high, which switches off the release of ADH"
    ],
    "why": "Increased blood osmolarity and decreased vascular volume activate osmoreceptors and baroreceptors, which trigger ADH release and thirst. His plasma is concentrated, so his pituitary should be releasing ADH. The failure is in the kidney response, which is why injected desmopressin did nothing.",
    "notes": [
     "Increased blood osmolarity is itself a stimulus of ADH release, together with decreased vascular volume.",
     "Increased blood osmolarity activates the osmoreceptors and triggers ADH release. It does not inhibit them.",
     "",
     "Whatever his intake, his plasma osmolarity is high, with a serum sodium of 150 mmol/l, and increased blood osmolarity stimulates ADH release."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-onsite/15.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 15
     },
     {
      "src": "files/slides/physio-renal-nephron/17.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 17
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "physio-case-renal-glucosuria",
  "subject": "physio",
  "lecs": [
   "physio-renal-reabs",
   "physio-renal-nephron",
   "physio-bioen-atp"
  ],
  "title": "Ants where she passed urine",
  "stem": "A four-year-old girl is brought in for increased thirst, and because ants gather where she passes urine. She has no polyuria, weakness, muscle cramps, burning on urination or significant weight loss, and her examination is unremarkable. Her blood pressure is 92/56 mm Hg. Her fasting blood glucose is 82.0 mg/dL and her glucose after a meal 87.0 mg/dL. Her urea is 29.6 mg/dL, creatinine 0.6 mg/dL, sodium 142.3 mEq/L and potassium 4.2 mEq/L. Her urine glucose is 100 mg/dL on repeated tests, with no proteinuria, hematuria or pyuria.",
  "source": {
   "t": "Isolated renal glucosuria due to SLC5A2 gene mutation: a rare presentation",
   "j": "Dua P et al. Brazilian Journal of Nephrology, 2025",
   "pub": "the Brazilian Journal of Nephrology, 2025",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11772041/"
  },
  "dx": "Isolated renal glucosuria caused by variants in SLC5A2, the gene of the sodium glucose transporter SGLT2. The gene name and inheritance are beyond the course.",
  "qs": [
   {
    "q": "Glucose is in her urine although her blood glucose is normal. Where is the problem?",
    "options": [
     "In the collecting duct, where ADH normally makes the cells take glucose back together with water",
     "In her glomerular barrier, which leaks glucose that would normally be held back in the blood by the filter",
     "In tubular reabsorption, because a normal filtered load of glucose is not all taken back by her tubule",
     "In tubular secretion, because her tubule cells add glucose from the blood to the urine through the SGLT symport"
    ],
    "why": "The glomerulus filters small solutes from the blood, so glucose is normally present in the filtrate. Sodium glucose transporters then reabsorb it, and normally all of it is reabsorbed. With normal blood glucose the filtered load is normal, so glucose in the urine means reabsorption has failed.",
    "notes": [
     "ADH inserts water pores in the collecting duct. Glucose is taken back by SGLT transporters of the proximal tubule.",
     "The fenestrated glomerular capillaries let solute-rich fluid through, and glucose is normally in the filtrate. The lecture says normally all of it is reabsorbed.",
     "",
     "SGLT proteins co-transport glucose with Na+ from the lumen into the cell, which is reabsorption, not secretion."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-reabs/14.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 14
     },
     {
      "src": "files/slides/physio-renal-nephron/09.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 9
     },
     {
      "src": "files/slides/physio-renal-nephron/20.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 20
     },
     {
      "src": "files/slides/physio-bioen-atp/18.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 18
     }
    ],
    "answer": 2
   },
   {
    "q": "How does the sodium glucose transporter move glucose into the tubule cell?",
    "options": [
     "By simple diffusion, glucose moving down its own gradient through the membrane without any carrier",
     "By secondary active transport, using the Na+ gradient that the basolateral Na+/K+ pump builds with ATP",
     "By antiport, glucose entering the cell in exchange for Na+ that the transporter moves back to the lumen",
     "By primary active transport, splitting ATP itself at the apical membrane to carry glucose in with Na+"
    ],
    "why": "The apical symports do not consume ATP directly. They depend on the Na+/K+ pumps at the base of the cell, which keep intracellular Na+ low. Na+ entering down its gradient drags glucose with it, which is secondary active transport.",
    "notes": [
     "Glucose is carried by the SGLT proteins, co-transported with Na+.",
     "",
     "SGLT is a symport. Na+ and glucose enter the cell together.",
     "The pumps that split ATP sit on the basal surface. The apical symport does not use ATP itself."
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
     }
    ],
    "answer": 1
   },
   {
    "q": "Once glucose is inside a proximal tubule cell, how does it normally reach the blood?",
    "options": [
     "It is pumped out with Na+ by the basolateral Na+/K+ ATPase and is then taken up by the vasa recta",
     "It leaves through GLUT transporters at the base of the cell and is taken up by peritubular capillaries",
     "It is phosphorylated by hexokinase and stored as glycogen in the tubule cell until blood glucose falls",
     "It leaves through SGLT2 at the base of the cell, coupled to Na+, and is taken up by peritubular capillaries"
    ],
    "why": "In the lecture diagram, SGLT carries glucose in across the apical membrane and GLUT transporters let it out across the basolateral side. In the transcellular route substances pass through the cytoplasm and out the base of the cell, and the reabsorbed fluid is taken up by the peritubular capillaries. Normally all filtered glucose returns to the blood this way.",
    "notes": [
     "The Na+/K+ ATPase moves Na+ out and K+ in. Glucose leaves the cell through GLUT transporters.",
     "",
     "Reabsorbed glucose is returned to the blood, normally all of it. The diagram shows it leaving the cell through GLUTs, not being stored.",
     "SGLT sits on the apical side, facing the lumen. The basolateral exit for glucose is GLUT."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-atp/18.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 18
     },
     {
      "src": "files/slides/physio-renal-reabs/10.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 10
     },
     {
      "src": "files/slides/physio-renal-reabs/14.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 14
     }
    ],
    "answer": 1
   },
   {
    "q": "In which segment is most filtered glucose normally reabsorbed?",
    "options": [
     "The thick ascending limb, whose cells are impermeable to water but take back most filtered glucose",
     "The proximal convoluted tubule, whose microvilli and abundant mitochondria support active transport",
     "The collecting duct, whose aquaporin-2 pores inserted under ADH carry glucose back to the blood",
     "The descending limb of the loop, whose cells take back most filtered glucose together with water"
    ],
    "why": "The proximal convoluted tubule reabsorbs about two thirds of the filtrate. Its microvilli and abundant mitochondria provide surface and ATP for active transport. The ATP lecture places the SGLT glucose transporters in the renal proximal tubule.",
    "notes": [
     "The ascending limb actively transports Na+ and Cl-. The SGLT glucose transporters are drawn in the proximal tubule.",
     "",
     "Aquaporin-2 pores are water pores. Glucose is taken back by SGLT proteins in the proximal tubule.",
     "The descending limb is freely permeable to water but impermeable to solutes, so it does not take back glucose."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-reabs/15.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 15
     },
     {
      "src": "files/slides/physio-bioen-atp/18.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 18
     },
     {
      "src": "files/slides/physio-renal-reabs/39.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 39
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
     }
    ],
    "answer": 1
   },
   {
    "q": "Which drug gives a healthy kidney the same urine finding as hers?",
    "options": [
     "A GLUT activator, which speeds glucose exit from tubule cells into the blood",
     "An NHE3 inhibitor, which blocks Na+ and H+ exchange at the apical membrane",
     "An SGLT2 inhibitor, which blocks glucose entry from the tubular lumen",
     "Insulin, which stimulates glucose uptake by cells and so lowers the filtered glucose"
    ],
    "why": "The ATP lecture shows SGLT2 inhibitors acting on the renal proximal tubule. Blocking the transporter stops glucose reabsorption, so glucose appears in the urine although blood glucose is not high, just as in her.",
    "notes": [
     "GLUTs carry reabsorbed glucose out of the cell toward the blood. Speeding them would not leave glucose in the urine.",
     "NHE3 exchanges Na+ for H+ and carries no glucose. The lecture diagram shows the SGLT2 inhibitor alone acting on glucose entry.",
     "",
     "Insulin lowers blood glucose by stimulating its uptake by cells. A lower filtered load is still all reabsorbed, so no glucose reaches the urine."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-atp/18.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 18
     },
     {
      "src": "files/slides/physio-renal-reabs/14.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 14
     },
     {
      "src": "files/slides/physio-bioen-balance/16.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 16
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "physio-case-reninoma",
  "subject": "physio",
  "lecs": [
   "physio-renal-onsite",
   "physio-renal-gfr-reg"
  ],
  "title": "Pressure that would not come down",
  "stem": "A 33-year-old man has had high blood pressure since the age of 28, with severe headaches, intense thirst, frequent urination, nocturia and dizziness. On a calcium channel blocker his blood pressure is 210/120 mmHg. His potassium is 2.4 to 3.0 mEq/L, reference 3.2 to 4.8, and his urine contains 276 mEq of potassium per 24 hours, reference 25 to 125. His creatinine is 0.9 mg/dL. His direct renin is 352 pg/mL, reference 2.7 to 16.5, and his aldosterone 1114 pmol/L, reference 137 to 486. CT angiography shows no narrowing of his renal arteries.",
  "source": {
   "t": "Juxtaglomerular cell tumour of the kidney: a rare cause of resistant hypertension",
   "j": "Skarakis NS et al. Endocrinology, Diabetes & Metabolism Case Reports, 2022",
   "pub": "Endocrinology, Diabetes & Metabolism Case Reports, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8789008"
  },
  "dx": "A juxtaglomerular cell tumour, or reninoma, of the right kidney. After nephrectomy his renin, aldosterone and potassium returned to normal. How aldosterone makes the kidney lose potassium is beyond the course.",
  "qs": [
   {
    "q": "Which cells normally secrete renin, and what do they sense?",
    "options": [
     "Mesangial cells of the glomerulus, smooth muscle-like cells that turn ATP into renin when GFR is high",
     "Granular cells of the afferent arteriole, modified smooth muscle cells that sense blood pressure",
     "Macula densa cells of the distal tubule, sensory cells that secrete renin as NaCl in the filtrate rises",
     "Cells of the adrenal cortex, next to the aldosterone cells, that release renin as plasma K+ rises"
    ],
    "why": "Granular cells wrap around the arterioles close to the macula densa. They contain secretory granules of renin and sense blood pressure in the afferent arteriole.",
    "notes": [
     "Mesangial cells turn ATP into adenosine. Renin is stored in the secretory granules of the granular cells.",
     "",
     "The macula densa senses NaCl, and more Na+ reaching it inhibits renin release from the granular cells.",
     "A rise in K+ stimulates the adrenal cortex to secrete aldosterone directly, with no effect on renin. Renin comes from the kidney."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-onsite/07.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 7
     },
     {
      "src": "files/slides/physio-renal-onsite/05.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 5
     },
     {
      "src": "files/slides/physio-renal-onsite/18.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 18
     },
     {
      "src": "files/slides/physio-renal-onsite/19.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 19
     }
    ],
    "answer": 1
   },
   {
    "q": "Why is a high renin so striking at a pressure of 210/120 mmHg?",
    "options": [
     "High pressure and volume normally inhibit renin release, so a high renin here points to a source ignoring it",
     "Narrowed renal arteries normally stimulate renin release, so a high renin here means his arteries are narrowed",
     "A low GFR normally stimulates renin release, so a high renin here means his filtration has fallen very low",
     "High pressure and volume normally stimulate renin release, so a high renin here is the expected response to them"
    ],
    "why": "Low blood volume stimulates the renal baroreceptors and the granular cells release renin. Increased blood volume inhibits them, and more Na+ reaching the macula densa also inhibits renin release. His pressure should therefore drive renin down, yet it is high.",
    "notes": [
     "",
     "CT angiography showed no narrowing of his renal arteries.",
     "Creatinine reflects the glomerular filtration rate. His 0.9 mg/dL equals 9 mg/l, within the 9 to 12 mg/l reference for men, so his GFR is not low.",
     "The lecture table gives decreased renin secretion when blood volume is increased."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-onsite/18.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 18
     },
     {
      "src": "files/slides/physio-renal-onsite/07.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 7
     },
     {
      "src": "files/slides/physio-renal-onsite/11.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 11
     },
     {
      "src": "files/slides/biochem-renal/05.webp",
      "lec": "Renal biochemical exploration",
      "n": 5
     }
    ],
    "answer": 0
   },
   {
    "q": "How does his excess renin lead to a high aldosterone?",
    "options": [
     "His low potassium stimulates the adrenal cortex directly, while renin and angiotensin II only add to his blood pressure",
     "Renin makes angiotensin II from angiotensinogen, ACE makes angiotensin I, and angiotensin I stimulates the adrenal cortex",
     "Renin makes angiotensin I from angiotensinogen, and renin itself then stimulates the adrenal cortex with no other step",
     "Renin makes angiotensin I from angiotensinogen, ACE makes angiotensin II, and angiotensin II stimulates the adrenal cortex"
    ],
    "why": "Renin is an enzyme acting on angiotensinogen, a blood protein, to make angiotensin I. ACE turns angiotensin I into angiotensin II, and angiotensin II stimulates the adrenal cortex to secrete aldosterone.",
    "notes": [
     "It is a high potassium that stimulates the adrenal cortex directly, and his potassium is low. Angiotensin II does stimulate aldosterone secretion.",
     "The order is swapped. Renin makes angiotensin I, ACE converts it to angiotensin II, and angiotensin II is the hormone that acts on the adrenal cortex.",
     "Renin is an enzyme of the cascade. Angiotensin II, made by ACE, is what stimulates the adrenal cortex.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-onsite/09.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 9
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/25.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 25
     },
     {
      "src": "files/slides/physio-renal-onsite/19.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 19
     },
     {
      "src": "files/slides/physio-renal-onsite/10.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 10
     }
    ],
    "answer": 3
   },
   {
    "q": "How does this cascade raise his blood pressure?",
    "options": [
     "Angiotensin II constricts arterioles throughout the body, and ANP from his atria adds to it by raising renin output",
     "Aldosterone constricts arterioles throughout the body, and angiotensin II makes the collecting ducts excrete Na+ and water",
     "Angiotensin II constricts arterioles throughout the body, and aldosterone makes the collecting ducts retain Na+ and water",
     "Renin constricts arterioles throughout the body, and aldosterone makes the collecting ducts retain Na+ and water"
    ],
    "why": "Angiotensin II is a potent vasoconstrictor that raises pressure throughout the body. It also triggers aldosterone, which promotes Na+ and water reabsorption in the distal tubule and collecting duct. Vasoconstriction plus a larger plasma volume both push pressure up.",
    "notes": [
     "ANP causes vasodilation and natriuresis, and it lowers renin.",
     "The roles are swapped. Angiotensin II constricts, and aldosterone promotes Na+ and water reabsorption.",
     "",
     "Renin is an enzyme. The vasoconstrictor of the system is angiotensin II."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-gfr-reg/25.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 25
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
      "src": "files/slides/physio-renal-onsite/10.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 10
     }
    ],
    "answer": 2
   },
   {
    "q": "Which statement about giving him an ACE inhibitor is correct?",
    "options": [
     "It would lower angiotensin II formation, even though his renin stays high",
     "It would raise his aldosterone, because angiotensin I would build up and stimulate the adrenal cortex",
     "It would stop his granular cells secreting renin, so angiotensin I is no longer formed",
     "It would lower his pressure by turning angiotensin II back into angiotensin I in the lungs"
    ],
    "why": "ACE converts angiotensin I into angiotensin II. Blocking it removes the active hormone downstream of renin, so vasoconstriction and aldosterone secretion fall, whatever the amount of renin.",
    "notes": [
     "",
     "It is angiotensin II that stimulates the adrenal cortex. Less angiotensin II means less aldosterone.",
     "The drug acts on ACE, one step after renin. It does not reach the granular cells.",
     "ACE converts angiotensin I into angiotensin II. Blocking the enzyme stops this step but does not reverse it."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-onsite/09.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 9
     },
     {
      "src": "files/slides/physio-renal-onsite/10.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 10
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/25.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 25
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "physio-case-scurvy",
  "subject": "physio",
  "lecs": [
   "physio-bioen-intro",
   "physio-bioen-lipids",
   "physio-bioen-onsite"
  ],
  "title": "Bleeding gums and corkscrew hairs",
  "stem": "A 35-year-old man, a non-smoker who does not drink alcohol and has no chronic disease, comes with lesions on his legs that he first noticed a month earlier. They are neither painful nor itchy. He also reports headaches and fever. He has a history of oesophageal irritation triggered by certain foods, including citrus fruits, and a recent gastroenterology evaluation found no digestive disease. On examination he has follicular hyperkeratosis, bleeding around the hair follicles and corkscrew hairs on his legs, gums that bleed easily after minor trauma, several hematomas and purpura on the palate. His tests are mostly normal apart from an ESR of 41 mm/hr.",
  "source": {
   "t": "Clinical Diagnosis and Treatment of Scurvy in a Young Adult With Poor Dietary Habits: A Case Report and Literature Review",
   "j": "Saeid L et al. Case Reports in Dermatological Medicine, 2024",
   "pub": "Case Reports in Dermatological Medicine, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11530288/"
  },
  "dx": "Scurvy, vitamin C deficiency, diagnosed clinically. The role of vitamin C in collagen, which explains the bleeding, is beyond the course.",
  "qs": [
   {
    "q": "His doctors diagnose scurvy, a deficiency of vitamin C, from his findings. Why does this illness depend on what he eats?",
    "options": [
     "Vitamin C is a macronutrient needed in large quantities, so a few weeks of poor eating exhausts it",
     "Vitamin C is an essential nutrient that the body cannot synthesize, so it must come from the diet",
     "Vitamin C is a mineral, like iron and zinc, that must be replaced each day from the food he eats",
     "Vitamin C is one of the nine essential amino acids, so it must come from the protein in his diet"
    ],
    "why": "Essential nutrients cannot be synthesized in the body and must be consumed in the diet. The lecture lists most vitamins among them, including vitamin C. Avoiding citrus fruits removed a major source. That citrus fruits are rich in vitamin C is beyond the course.",
    "notes": [
     "Vitamins are micronutrients, needed only in small quantities.",
     "",
     "Vitamins and minerals are listed separately. Iron and zinc are minerals, vitamin C is a vitamin.",
     "The lecture lists the nine amino acids and the vitamins as separate groups of essential nutrients."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-intro/15.webp",
      "lec": "Bioenergetics 1: introduction",
      "n": 15
     },
     {
      "src": "files/slides/physio-bioen-intro/14.webp",
      "lec": "Bioenergetics 1: introduction",
      "n": 14
     }
    ],
    "answer": 1
   },
   {
    "q": "Which statement about micronutrients, the group his vitamin belongs to, is correct?",
    "options": [
     "They include water and fats, which are needed daily in small amounts and are harmless in large quantities",
     "They are needed daily but only in small amounts, and they are harmless whatever quantity is eaten",
     "They are needed in larger amounts than proteins, because vitamins and minerals are the main energy source",
     "They are needed daily but only in small amounts, and they can be harmful if taken in large quantities"
    ],
    "why": "Micronutrients are vitamins and minerals, required only in small quantities. The revision questions add that they can be harmful in large amounts. Water, carbohydrates, lipids and proteins are the macronutrients.",
    "notes": [
     "Water and fats are macronutrients, and the revision states that micronutrients can be harmful in large quantities.",
     "The revision states they can be harmful in large quantities.",
     "Only small quantities of micronutrients are required, and the substances that provide energy are lipids and carbohydrates.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-onsite/44.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 44
     },
     {
      "src": "files/slides/physio-bioen-intro/14.webp",
      "lec": "Bioenergetics 1: introduction",
      "n": 14
     },
     {
      "src": "files/slides/physio-bioen-intro/07.webp",
      "lec": "Bioenergetics 1: introduction",
      "n": 7
     }
    ],
    "answer": 3
   },
   {
    "q": "Which statement about vitamin C and dietary fat is correct?",
    "options": [
     "Vitamin C is made from cholesterol like vitamin D, so a diet low in fat removes the precursor it needs",
     "Vitamin C is not among the fat-soluble vitamins A, D, E and K, so a lack of dietary fat cannot cause it",
     "Eating less than 20 g of fat a day risks deficiency of every vitamin, so a low-fat diet could explain it",
     "Vitamin C is stored in adipose tissue with triglycerides, so his fat stores should protect him for years"
    ],
    "why": "The lecture names A, D, E and K as the fat-soluble vitamins, absorbed with dietary fat, and warns that less than 20 g of fat a day risks their deficiency. Vitamin C is not on this list. His problem is a lack of fruit, not of fat.",
    "notes": [
     "Cholesterol is the precursor of vitamin D only. Vitamin C is an essential nutrient that the body cannot synthesize.",
     "",
     "The 20 g warning concerns the fat-soluble vitamins A, D, E and K, absorbed with dietary fat, not every vitamin.",
     "Adipose tissue stores triglycerides. The vitamins counted among lipids are A, D, E and K, not vitamin C."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-lipids/03.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 3
     },
     {
      "src": "files/slides/physio-bioen-lipids/04.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 4
     },
     {
      "src": "files/slides/physio-bioen-lipids/13.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 13
     },
     {
      "src": "files/slides/physio-bioen-intro/15.webp",
      "lec": "Bioenergetics 1: introduction",
      "n": 15
     }
    ],
    "answer": 1
   },
   {
    "q": "As he recovers, his body must build new tissue in his skin and gums. Which statement about that kind of metabolism is correct?",
    "options": [
     "Anabolism, an endergonic process consuming more energy than it releases, supplied through ATP",
     "Catabolism, an exergonic process that builds new tissue from the energy and heat it liberates",
     "Oxidative metabolism, which turns glucose into CO2 and water and so builds new body components",
     "Glycogenesis, the storage pathway that turns glucose into new skin and gum components"
    ],
    "why": "Anabolism builds larger molecules from smaller ones and is endergonic, consuming more energy than it produces. Catabolism breaks larger molecules down and releases energy and heat. ATP carries the energy from catabolic reactions to the anabolic reactions that need it. How vitamin C helps build tissue is beyond the course.",
    "notes": [
     "",
     "Catabolism breaks larger molecules into smaller ones. Building them up is anabolism.",
     "Oxidation of glucose to CO2 and water is catabolic. Its function is to transfer energy from glucose to ATP.",
     "Glycogenesis links glucose molecules into glycogen, the stored form of carbohydrate, not tissue components."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-intro/04.webp",
      "lec": "Bioenergetics 1: introduction",
      "n": 4
     },
     {
      "src": "files/slides/physio-bioen-intro/08.webp",
      "lec": "Bioenergetics 1: introduction",
      "n": 8
     },
     {
      "src": "files/slides/physio-bioen-intro/11.webp",
      "lec": "Bioenergetics 1: introduction",
      "n": 11
     },
     {
      "src": "files/slides/physio-bioen-regulation/36.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 36
     },
     {
      "src": "files/slides/physio-bioen-regulation/13.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 13
     }
    ],
    "answer": 0
   },
   {
    "q": "He is given vitamin C 500 mg twice daily and improves markedly within 10 days. Which statement about recommended daily allowances, RDAs, is correct?",
    "options": [
     "An RDA defines which nutrients are essential, as opposed to how much of them is needed",
     "An RDA is the highest daily intake that is safe, so a treatment dose must stay below it",
     "An RDA is a safe estimate of daily intake that meets the needs of most healthy people",
     "An RDA is the same for every person, because it does not vary with age, sex or pregnancy"
    ],
    "why": "The RDA is a public health guideline that says how much of a nutrient most healthy people need, and the amount varies with age, sex and pregnancy. Which nutrients are essential is a separate, biological concept. His treatment dose is a therapeutic choice, not an RDA.",
    "notes": [
     "The RDA says how much is needed. Which nutrients are essential is the biological concept of essential nutrients.",
     "The RDA meets the needs of most healthy people. It is not a ceiling.",
     "",
     "RDA amounts vary by age, sex, pregnancy and other factors."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-intro/15.webp",
      "lec": "Bioenergetics 1: introduction",
      "n": 15
     },
     {
      "src": "files/slides/physio-bioen-intro/17.webp",
      "lec": "Bioenergetics 1: introduction",
      "n": 17
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "physio-case-von-gierke",
  "subject": "physio",
  "lecs": [
   "physio-bioen-regulation"
  ],
  "title": "A baby with a swollen belly",
  "stem": "A seven-month-old girl, born of a consanguineous marriage, has had four months of progressive abdominal distention, vomiting and lethargy, with one earlier admission for the same complaints. Her weight is below the 10th percentile and her length below the 5th. Her liver span is 14 cm, and her spleen and kidneys are not palpable. Her blood shows low hemoglobin, low glucose, high lactic acid, hyperlipidemia, hyperuricemia and a mild rise of liver enzymes, with a normal creatine kinase and a high anion gap metabolic acidosis. A liver biopsy shows a mosaic of enlarged hepatocytes with glycogen and lipid vacuoles.",
  "source": {
   "t": "Dietary Therapy for Von Gierke's Disease: A Case Report",
   "j": "Raza M et al. Cureus, 2017",
   "pub": "Cureus, 2017",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5630462/"
  },
  "dx": "Von Gierke disease, glycogen storage disease type I, from a lack of glucose-6-phosphatase. Why it also raises lactate, lipids and uric acid is beyond the course.",
  "qs": [
   {
    "q": "Her liver is packed with glycogen, yet her blood glucose is low. Which enzyme defect explains both?",
    "options": [
     "Glycogen synthase, which builds glycogen from glucose 6-phosphate inside her liver cells",
     "Lactase, which splits the milk sugar lactose in her gut so that glucose can be absorbed",
     "Hexokinase, which phosphorylates glucose so that it can leave liver cells as free glucose",
     "Glucose-6-phosphatase, which removes the phosphate so free glucose can leave liver cells"
    ],
    "why": "Glucose 6-phosphate is the crossroads of glucose storage and use. Glucose-6-phosphatase turns it back into free glucose for the blood. Without it the liver keeps storing glycogen but cannot export glucose.",
    "notes": [
     "Without glycogen synthase her liver would hold less glycogen, not more.",
     "A lack of lactase gives lactose intolerance in the gut. It would not fill her liver with glycogen.",
     "Hexokinase adds the phosphate. It is glucose-6-phosphatase that removes it so glucose can leave.",
     ""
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
      "src": "files/slides/physio-bioen-regulation/10.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 10
     }
    ],
    "answer": 3
   },
   {
    "q": "Why does hexokinase trap the glucose that enters her liver cells?",
    "options": [
     "It makes glucose 6-phosphate, and phosphorylated compounds cannot pass through the cell membrane",
     "It makes two pyruvate in one step, and pyruvate is held inside the cell by the mitochondrial membrane",
     "It makes glucose 6-phosphate, and insulin opens the membrane to let that compound out again",
     "It makes glycogen directly, and glycogen is too large a polymer to pass through the cell membrane"
    ],
    "why": "Hexokinase transfers a phosphate from ATP to glucose. This keeps the cell glucose concentration low, favouring further entry, and stops the sugar leaving, because phosphorylated compounds cannot cross the membrane. Only glucose-6-phosphatase can undo it.",
    "notes": [
     "",
     "Glycolysis turns glucose into pyruvate in 10 steps, and hexokinase carries out only the first, phosphorylation.",
     "Glucose 6-phosphate cannot cross the membrane at all. The phosphate must be removed by glucose-6-phosphatase before glucose can leave.",
     "Hexokinase makes glucose 6-phosphate. Glycogen synthase builds glycogen, a later step."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-regulation/32.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 32
     },
     {
      "src": "files/slides/physio-bioen-regulation/40.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 40
     },
     {
      "src": "files/slides/physio-bioen-regulation/17.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 17
     }
    ],
    "answer": 0
   },
   {
    "q": "Why is her muscle spared, with a normal creatine kinase?",
    "options": [
     "Muscle has no glucose-6-phosphatase anyway, so its glycogen serves its own glycolysis, not the blood",
     "Muscle holds only a small share of body glycogen, so losing the enzyme there would hardly be noticed",
     "Muscle lacks hexokinase and takes up no glucose, so it does not depend on glucose 6-phosphate",
     "Muscle has its own glucose-6-phosphatase, so it keeps releasing glucose to the blood despite her defect"
    ],
    "why": "The lecture places glucose-6-phosphatase in liver, kidney and intestinal cells only, while hexokinase is in all cells. Muscle glycogen is broken down for the fibre's own glycolysis, not exported. Losing the enzyme therefore hits the organs that feed blood glucose, not muscle.",
    "notes": [
     "",
     "About 75% of body glycogen is in skeletal muscle fibres.",
     "Hexokinase is present in all cells, so muscle does phosphorylate glucose.",
     "The lecture places glucose-6-phosphatase in liver, kidney and intestinal cells, not in muscle."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-regulation/40.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 40
     },
     {
      "src": "files/slides/physio-bioen-regulation/36.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 36
     }
    ],
    "answer": 0
   },
   {
    "q": "Why can gluconeogenesis not protect her from hypoglycemia between feeds?",
    "options": [
     "Glycogenolysis and gluconeogenesis both pass through glucose 6-phosphate, so both need the missing last step",
     "Gluconeogenesis builds glycogen from glucose, so it stores sugar rather than raising her blood glucose",
     "Gluconeogenesis makes glucose from dietary starch, so between feeds it has nothing left to work from",
     "Gluconeogenesis is switched off between feeds and starts after long fasts, so it adds no glucose then"
    ],
    "why": "Between meals, glycogenolysis and gluconeogenesis keep blood glucose up. Gluconeogenesis forms new glucose from lactic acid, amino acids and glycerol and is always taking place. The lecture diagram of making glucose shows new glucose passing through glucose 6-phosphate before it becomes free glucose, so both routes need the enzyme she lacks.",
    "notes": [
     "",
     "Building glycogen is glycogenesis. Gluconeogenesis forms new glucose from non-carbohydrate sources.",
     "Gluconeogenesis uses non-carbohydrate sources, lactic acid, amino acids and glycerol, not starch.",
     "Gluconeogenesis is always taking place, on a large scale during fasting."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-regulation/39.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 39
     },
     {
      "src": "files/slides/physio-bioen-regulation/37.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 37
     },
     {
      "src": "files/slides/physio-bioen-regulation/40.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 40
     },
     {
      "src": "files/slides/physio-bioen-regulation/36.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 36
     }
    ],
    "answer": 0
   },
   {
    "q": "She is given frequent high-carbohydrate meals with uncooked cornstarch, and told to limit sucrose, fructose and galactose. Why does this make sense?",
    "options": [
     "Cellulose digestion releases glucose into the blood, so it would work even better for her than starch does",
     "Cornstarch is turned into fat, which neurons burn in place of glucose, so her brain no longer needs glucose",
     "Starch digestion releases glucose into the blood, while fructose and galactose need conversion by intestine and liver",
     "Fructose and galactose enter the blood already as glucose, so they bypass the liver step she cannot finish"
    ],
    "why": "Starch, cellulose and glycogen are all glucose polymers, but humans lack the enzyme to digest cellulose. Carbohydrate digestion ultimately generates glucose. Galactose and fructose must be converted to glucose in the small intestine and liver, a route her liver cannot finish. Why uncooked cornstarch releases its glucose slowly is beyond the course.",
    "notes": [
     "Humans lack the enzyme to digest cellulose.",
     "Neurons cannot use fat. Fat spares glucose for cells like neurons that need it.",
     "",
     "The small intestine and liver must first convert them to glucose."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-regulation/08.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 8
     },
     {
      "src": "files/slides/physio-bioen-regulation/09.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 9
     },
     {
      "src": "files/slides/physio-bioen-regulation/06.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 6
     },
     {
      "src": "files/slides/physio-bioen-lipids/03.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 3
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "physio-case-abetalipo",
  "subject": "physio",
  "lecs": [
   "physio-bioen-lipids"
  ],
  "title": "A child who did not thrive",
  "stem": "A young girl has episodes of diarrhoea, abdominal pain and failure to thrive, and her diagnosis is confirmed at the age of 4. A fresh blood film shows acanthocytosis in virtually every cell. Her plasma total cholesterol is 1.68 mmol/L, with 1.57 mmol in the high-density lipoprotein fraction, and her plasma triglyceride is less than 0.1 mmol/L. Agarose electrophoresis shows no betalipoprotein band. After a fat load her plasma triglyceride does not rise, and chylomicrons are not seen at any time.",
  "source": {
   "t": "A successful spontaneous pregnancy in abetalipoproteinemia: Amsterdam or the art of vitamin replacement?",
   "j": "Ferreira F et al. BMJ Case Reports, 2014",
   "pub": "BMJ Case Reports, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4265040/"
  },
  "dx": "Abetalipoproteinemia, a rare inherited disorder of lipid absorption, treated with a low-fat diet and high doses of fat-soluble vitamins. As an adult she had a healthy son. Why her red cells become acanthocytes is beyond the course.",
  "qs": [
   {
    "q": "Why does her plasma triglyceride not rise after a fat load, with no chylomicrons ever seen?",
    "options": [
     "Her lipoprotein lipase clears chylomicrons from the blood so fast that they are gone before any sample is taken",
     "Dietary fat reaches the blood as chylomicrons carried by lymph from the small intestine, and she cannot form them",
     "Triglycerides dissolve freely in plasma, so after the fat load they are filtered by the kidney and lost in urine",
     "Dietary fat is absorbed straight into the blood as free triglyceride, which the laboratory test does not detect"
    ],
    "why": "Triglycerides are nonpolar and very hydrophobic, so they travel in blood only inside lipoproteins. In the chylomicron pathway, lymph absorbs chylomicrons from the small intestine and drains into the bloodstream. If no chylomicrons are formed, the fat of a meal never reaches her plasma.",
    "notes": [
     "Lipoprotein lipase acts on chylomicrons already in the blood. Her triglyceride never rises at all after the fat load, so no chylomicrons are reaching the blood.",
     "",
     "Triglycerides are hydrophobic and must be carried in lipoproteins to travel in blood.",
     "Absorbed fat reaches the blood packed in chylomicrons through the lymph, not as free triglyceride."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-lipids/07.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 7
     },
     {
      "src": "files/slides/physio-bioen-lipids/14.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 14
     }
    ],
    "answer": 1
   },
   {
    "q": "She is given high doses of vitamins A, D, E and K by mouth. Why are these four at risk in her?",
    "options": [
     "They are water-soluble vitamins lost in her diarrhoea, so her frequent stools risk their deficiency",
     "They are fat-soluble and absorbed with dietary fat, so poor fat absorption risks their deficiency",
     "They are all made from cholesterol in her liver, so her low plasma cholesterol risks their deficiency",
     "They travel in blood mainly inside HDL, so a lack of HDL in her plasma is what risks their deficiency"
    ],
    "why": "The lecture states that the fat-soluble vitamins A, D, E and K are absorbed with dietary fat, and that eating less than 20 g of fat a day risks vitamin deficiency. A child who cannot absorb fat normally cannot absorb these vitamins well either.",
    "notes": [
     "A, D, E and K are the fat-soluble vitamins.",
     "",
     "Cholesterol is the precursor of vitamin D only, not of all four vitamins.",
     "Her HDL fraction holds almost all of her cholesterol, so she does not lack HDL."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-lipids/03.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 3
     },
     {
      "src": "files/slides/physio-bioen-lipids/13.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 13
     }
    ],
    "answer": 1
   },
   {
    "q": "Almost all of her cholesterol is in the HDL fraction. Which part of the lipoprotein processing pathway explains why HDL can still be present?",
    "options": [
     "HDL is mostly triglyceride from the diet, so it forms in the gut and carries dietary fat to the liver",
     "The small intestine makes HDL from chylomicron remnants, so HDL appears whenever fat has been absorbed",
     "The liver makes empty HDL shells that collect cholesterol from tissues, a pathway separate from chylomicrons",
     "LDL turns into HDL as it picks up protein in the blood, so HDL is the last stage of the VLDL pathway"
    ],
    "why": "In the lecture diagram, the liver produces empty HDL shells, which pick up cholesterol and phospholipids from tissues and return filled to the liver. This HDL pathway does not start from chylomicrons or from VLDL, so it can run while those are missing.",
    "notes": [
     "HDL is about 5% triglyceride and 50% protein.",
     "The liver disposes of chylomicron remnants. HDL shells come from the liver.",
     "",
     "In the pathway, VLDL becomes LDL, which cells take up. LDL does not become HDL."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-lipids/14.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 14
     },
     {
      "src": "files/slides/physio-bioen-lipids/10.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 10
     }
    ],
    "answer": 2
   },
   {
    "q": "The missing betalipoprotein band means she has no LDL. Where does LDL normally come from, and what is it for?",
    "options": [
     "Adipocytes make LDL from their stored triglyceride, and it stays inside them as a reserve of cholesterol",
     "Filled HDL turns into LDL on its way back to the liver, which then takes it up as cholesterol for bile",
     "The liver makes VLDL, which loses triglyceride to become cholesterol-rich LDL that cells take up by endocytosis",
     "The small intestine makes LDL, about 90% triglyceride, which carries dietary fat that cells take up by endocytosis"
    ],
    "why": "In the VLDL and LDL pathway, the liver produces VLDL, its triglycerides are removed and stored in adipocytes, and VLDL becomes LDL containing mainly cholesterol, about 53%. Cells absorb LDL by receptor-mediated endocytosis, so LDL delivers cholesterol to cells.",
    "notes": [
     "LDL comes from VLDL made in the liver, circulates in blood and is taken up by body cells.",
     "Filled HDL returns to the liver. It is not converted to LDL.",
     "",
     "The 90% triglyceride particle from the gut is the chylomicron. LDL is 6% triglyceride and comes from VLDL."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-lipids/14.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 14
     },
     {
      "src": "files/slides/physio-bioen-lipids/10.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 10
     }
    ],
    "answer": 2
   },
   {
    "q": "Why does poor absorption of dietary fat weigh so heavily on her energy supply?",
    "options": [
     "Fat holds less than half the energy of carbohydrate, 4 against 9 kcal per gram, so it adds very little energy",
     "Fat is the main fuel of neurons, so without dietary fat her brain has no energy for growth or activity",
     "Fat is hydrophilic and holds water, so losing it causes diarrhoea but takes away little of her energy",
     "Fat holds over twice the energy of carbohydrate, 9 against 4 kcal per gram, and covers most resting needs"
    ],
    "why": "The lecture gives 9 kcal/g for fat against 4 kcal/g for carbohydrate, and states that a well-nourished adult meets 80% to 90% of resting energy needs from fat. Fat also spares glucose and protein. Losing much of the fat in her food removes a dense source of energy, which fits her failure to thrive.",
    "notes": [
     "The values are swapped. Fat gives 9 kcal per gram and carbohydrate 4.",
     "Neurons cannot use fat. Fat spares glucose for them.",
     "Fat is hydrophobic, which makes it a compact energy store. Carbohydrates are the hydrophilic ones.",
     ""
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
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "physio-case-digoxin",
  "subject": "physio",
  "lecs": [
   "physio-bioen-atp",
   "physio-renal-intro"
  ],
  "title": "A pulse of 25 at 81",
  "stem": "An 81-year-old man with atrial fibrillation treated with apixaban and digoxin, and heart failure with a preserved ejection fraction of 58%, has had a few days of worsening breathlessness on exertion, confusion and abdominal distention. At his doctor's office his heart rate is 25 bpm and his blood pressure 85/38 mmHg. In the emergency department his potassium is 6.9 mmol/L, his creatinine 3.10 mg/dL against a baseline of 0.7, and his digoxin level 2.7 ng/mL. His ECG shows a wide complex bradycardia with a ventricular rate of 48 beats per minute.",
  "source": {
   "t": "Bradycardia, Renal Failure, Atrioventricular Nodal Blockade, Shock and Hyperkalaemia Syndrome Involving Digoxin Toxicity: A Case Report",
   "j": "Shah M et al. Heart International, 2023",
   "pub": "Heart International, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10339457"
  },
  "dx": "Digoxin toxicity with acute kidney failure, hyperkalaemia and severe bradycardia, treated with digoxin antibodies and dialysis. The effect of digoxin on the AV node is beyond the course.",
  "qs": [
   {
    "q": "What does digoxin act on?",
    "options": [
     "It inhibits the Na+/K+ ATPase, which uses ATP to move 2 Na+ out of the cell and 3 K+ in",
     "It blocks the Na+/Ca2+ exchanger directly, which moves 3 Na+ into the cell for each Ca2+ out",
     "It inhibits the Na+/K+ ATPase, which uses ATP to move 3 Na+ out of the cell and 2 K+ in",
     "It inhibits ATP synthase in the mitochondria, so cells make less ATP for the Na+/K+ pump"
    ],
    "why": "The lecture shows digitalis blocking the Na+/K+ ATPase of the cardiac cell. This pump moves 3 Na+ out for 2 K+ in, using ATP.",
    "notes": [
     "The pump ratio is 3 Na+ out for 2 K+ in.",
     "The lecture shows digoxin blocking the Na+/K+ ATPase. The exchanger is affected only indirectly, through the Na+ that builds up.",
     "",
     "Digoxin acts on the membrane pump, not on mitochondrial ATP synthesis."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-atp/20.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 20
     },
     {
      "src": "files/slides/physio-bioen-atp/15.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 15
     },
     {
      "src": "files/slides/physio-bioen-atp/19.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 19
     }
    ],
    "answer": 2
   },
   {
    "q": "Why does toxic digoxin raise his plasma potassium?",
    "options": [
     "The pump normally moves K+ out of cells into plasma, so blocking it should lower plasma K+ instead",
     "With the pump blocked, the Na+/Ca2+ exchanger takes over and releases K+ from cells into plasma",
     "With the pump blocked, K+ moves out of cells down its gradient, since plasma K+ is above cell K+",
     "With the pump blocked, less K+ is moved back into cells, so K+ that leaks out builds up in plasma"
    ],
    "why": "Cells hold about 140 mM K+ and the extracellular fluid about 5 mM. K+ constantly leaks out and the Na+/K+ ATPase pumps it back. Blocking the pump leaves more K+ outside, and his failing kidneys excrete less of it.",
    "notes": [
     "The pump moves K+ into the cell and Na+ out.",
     "The exchanger swaps Na+ and Ca2+. It does not carry K+.",
     "Cell K+ is about 140 mM and plasma K+ about 5 mM, so K+ leaks out because cell K+ is higher.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-atp/14.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 14
     },
     {
      "src": "files/slides/physio-bioen-atp/15.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 15
     },
     {
      "src": "files/slides/physio-bioen-atp/19.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 19
     },
     {
      "src": "files/slides/physio-bioen-atp/13.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 13
     }
    ],
    "answer": 3
   },
   {
    "q": "At normal doses, how does digoxin strengthen heart contraction?",
    "options": [
     "Cell ATP rises because the pump uses less of it, so the myosin heads pull harder on actin",
     "Cell Na+ rises, so the Na+/K+ ATPase starts carrying Ca2+ in, and more Ca2+ binds troponin C",
     "Cell Na+ rises, so the Na+/Ca2+ exchanger removes less Ca2+, and more Ca2+ binds troponin C",
     "Cell Ca2+ is unchanged, because the exchanger swaps 1 Na+ for each Ca2+, so troponin C is unaffected"
    ],
    "why": "The Na+/Ca2+ exchanger uses the Na+ gradient to push Ca2+ out, 3 Na+ for 1 Ca2+. When the pump is blocked, cell Na+ rises, the gradient weakens and less Ca2+ leaves. More Ca2+ binds troponin C and inotropy increases.",
    "notes": [
     "The lecture shows inotropy rising through Ca2+ and troponin C binding, not through extra ATP.",
     "The Na+/K+ ATPase carries Na+ and K+ only. Ca2+ is handled by the exchanger and the Ca2+ ATPase.",
     "",
     "The exchanger ratio is 3 Na+ for 1 Ca2+, and the lecture shows cell Ca2+ rising with digoxin."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-atp/20.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 20
     },
     {
      "src": "files/slides/physio-bioen-atp/19.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 19
     }
    ],
    "answer": 2
   },
   {
    "q": "Why did his digoxin level climb as his creatinine rose from 0.7 to 3.10?",
    "options": [
     "The kidneys excrete therapeutic medications in the urine, so the drug builds up when their function falls",
     "The kidneys return filtered drugs to the blood, so failing kidneys should lower the level, not raise it",
     "Creatinine is a breakdown product of digoxin, so the rise in creatinine reflects extra digoxin in his blood",
     "The kidneys clear hormones but not exogenous chemicals, so his digoxin level does not depend on them"
    ],
    "why": "The kidney filters plasma and removes metabolic wastes, hormones and exogenous chemicals, including therapeutic medications, which are excreted in the urine. Creatinine, a waste of creatine phosphate, rises when this filtering fails, and the drug builds up with it.",
    "notes": [
     "",
     "The kidneys remove medications from plasma and excrete them in the urine, so failing kidneys raise drug levels.",
     "Creatinine is the product of creatine phosphate catabolism, not of digoxin.",
     "The kidneys filter exogenous chemicals too, including therapeutic medications."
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
     }
    ],
    "answer": 0
   },
   {
    "q": "His ECG shows a wide complex bradycardia. Which statement about a cell membrane at rest, where his drug acts, is correct?",
    "options": [
     "Voltage-gated K+ channels are all open and carry K+ inward, which sets the resting potential near minus 55 mV",
     "The membrane rests near plus 40 mV, and the Na+/K+ transporter stops working until the next action potential",
     "All voltage-gated Na+ channels and most voltage-gated K+ channels are closed, while the pump keeps working",
     "Voltage-gated Na+ channels stay open to hold the membrane at minus 70 mV, while the K+ channels are closed"
    ],
    "why": "At the resting potential the voltage-gated Na+ channels and most voltage-gated K+ channels are closed, and the Na+/K+ transporter pumps K+ in and Na+ out. The membrane sits near minus 70 mV. Threshold is near minus 55 mV and the peak of the action potential near plus 40 mV. How his toxicity slows the heart is beyond the course.",
    "notes": [
     "Most voltage-gated K+ channels are closed at rest, minus 55 mV is the threshold, and K+ leaves the cell during repolarization.",
     "The resting potential is near minus 70 mV, plus 40 mV is the peak of the action potential, and the transporter keeps pumping at rest.",
     "",
     "At rest all voltage-gated Na+ channels are closed. Na+ enters through them during depolarization."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-atp/13.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 13
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "physio-case-dnp",
  "subject": "physio",
  "lecs": [
   "physio-bioen-balance",
   "physio-bioen-regulation"
  ],
  "title": "A slimming pill that turned up the heat",
  "stem": "A 32-year-old man with hypertension, proteinuria, current anabolic steroid use and earlier cocaine abuse has taken 2,4-dinitrophenol for four days to lose weight, 1.4 g in total, aiming at 200 mg three times daily. About 6 hours after his last dose he arrives with anxiety, breathlessness and a feeling of overheating. He is agitated, sweating, breathing 40 times a minute, with a heart rate of 126 bpm and blood pressure of 185/101 mmHg. After intubation his core temperature peaks at 38.9 °C and his glucose falls to 2.7 mmol/L, while his lactate stays normal. On day 6, sedated and ventilated, his resting energy expenditure is about 3,500 kcal a day.",
  "source": {
   "t": "Runaway uncoupling in 2,4-dinitrophenol poisoning: Clinical and mitochondrial observations from two cases",
   "j": "Lindeman E et al. Toxicology Reports, 2025, case 2",
   "pub": "Toxicology Reports, 2025",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12756549/"
  },
  "dx": "2,4-dinitrophenol poisoning, a mitochondrial uncoupler. He was extubated on day 7 and recovered fully. Why the extra CO2 worsens the poisoning is beyond the course.",
  "qs": [
   {
    "q": "How does 2,4-dinitrophenol act on his mitochondria?",
    "options": [
     "It is a protonophore that lets H+ return to the matrix without passing through ATP synthase",
     "It inhibits complex IV, so electrons can no longer reach oxygen at the end of the chain",
     "It inhibits glycolysis in the cytoplasm, so less pyruvate reaches the mitochondria for oxidation",
     "It blocks ATP synthase, so H+ cannot return to the matrix and the proton gradient keeps growing"
    ],
    "why": "The electron transport chain pumps H+ into the intermembrane space, and ATP synthase uses the H+ flowing back to make ATP. DNP creates a proton leak that lets H+ return without passing through ATP synthase, so respiration is uncoupled from ATP synthesis.",
    "notes": [
     "",
     "Inhibiting complex IV is how cyanide acts.",
     "The target of DNP is the H+ gradient of the inner mitochondrial membrane, and fuel oxidation rises with it.",
     "The comparison table gives DNP a lower proton gradient, not a growing one."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-balance/03.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 3
     },
     {
      "src": "files/slides/physio-bioen-balance/02.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 2
     },
     {
      "src": "files/slides/physio-bioen-balance/05.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 5
     },
     {
      "src": "files/slides/physio-bioen-balance/04.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 4
     }
    ],
    "answer": 0
   },
   {
    "q": "Why does he overheat?",
    "options": [
     "Electron transport stops, and the electrons held back in the chain release their energy as heat",
     "His mitochondria make more ATP than usual, and splitting the extra ATP releases the heat",
     "Energy from fuel oxidation that would be captured in ATP is released as heat instead",
     "Glycolysis speeds up to replace the lost ATP, and the lactate it forms releases the heat"
    ],
    "why": "Glucose catabolism transfers as much energy as possible to ATP, and the rest is released as heat. When H+ bypasses ATP synthase, the energy of the gradient is no longer captured in ATP, so heat production rises sharply.",
    "notes": [
     "Electron transport speeds up with DNP. It stops with cyanide.",
     "ATP synthesis falls with DNP.",
     "",
     "His lactate stays normal. The comparison table links his heat to fuel oxidation running while ATP synthesis falls."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-balance/05.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 5
     },
     {
      "src": "files/slides/physio-bioen-regulation/14.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 14
     }
    ],
    "answer": 2
   },
   {
    "q": "DNP acts on the inner mitochondrial membrane. Which statement about where the steps of cellular respiration take place is correct?",
    "options": [
     "The electron transport chain sits in the inner mitochondrial membrane, and the Krebs cycle runs in the matrix",
     "The electron transport chain pumps H+ into the matrix, and ATP synthase returns it to the intermembrane space",
     "The electron transport chain sits in the outer mitochondrial membrane, and glycolysis runs in the matrix",
     "The Krebs cycle runs in the cytoplasm, while glycolysis takes place on the cristae of the inner membrane"
    ],
    "why": "Glycolysis occurs in the cytoplasm, the Krebs cycle in the mitochondrial matrix, and the cytochromes of the electron transport chain are embedded in the inner mitochondrial membrane. The chain pumps H+ from the matrix into the intermembrane space, and ATP synthase lets it flow back to make ATP. DNP gives H+ a way back that bypasses ATP synthase.",
    "notes": [
     "",
     "The chain pumps H+ out of the matrix into the intermembrane space, and ATP synthase lets it flow back into the matrix.",
     "The chain is embedded in the inner membrane, and glycolysis occurs in the cytoplasm.",
     "The Krebs cycle takes place in the matrix and glycolysis in the cytoplasm."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-regulation/35.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 35
     },
     {
      "src": "files/slides/physio-bioen-balance/02.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 2
     },
     {
      "src": "files/slides/physio-bioen-balance/03.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 3
     }
    ],
    "answer": 0
   },
   {
    "q": "Which statement compares his poisoning with cyanide poisoning correctly?",
    "options": [
     "Both lower ATP synthesis, but cyanide stops O2 consumption while DNP increases it",
     "Both lower ATP synthesis, and both increase O2 consumption and heat production",
     "Both lower ATP synthesis, but cyanide is the uncoupler while DNP inhibits complex IV",
     "Both lower ATP synthesis, but DNP keeps the proton gradient intact while cyanide lowers it"
    ],
    "why": "Cyanide inhibits complex IV, so respiration is inhibited. DNP is a protonophore, so respiration is uncoupled from ATP synthesis. Both cut ATP and both lower the proton gradient, but they move O2 consumption, electron transport and fuel oxidation in opposite directions.",
    "notes": [
     "",
     "Cyanide lowers O2 consumption, and heat is not its defining effect.",
     "The roles are swapped.",
     "DNP lowers the proton gradient. That is how it acts."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-balance/05.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 5
     },
     {
      "src": "files/slides/physio-bioen-balance/04.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 4
     }
    ],
    "answer": 0
   },
   {
    "q": "Why did he expect the drug to make him lose weight?",
    "options": [
     "Weight follows appetite hormones, and the drug raises leptin, the hormone of hunger",
     "Weight follows energy balance, and the drug blocks the absorption of fat from the gut",
     "Weight follows a fixed set point, and the drug works by lowering that set point itself",
     "Weight follows energy balance, and the drug raises energy output above intake"
    ],
    "why": "Weight is stable when energy intake and output are equal, rises when intake exceeds output and falls when output exceeds intake. Uncoupling turns fuel into heat, raising output without any gain in useful work.",
    "notes": [
     "Leptin is the satiety hormone, and DNP is not described as acting on it.",
     "DNP acts on the proton gradient of the mitochondria, not on the gut.",
     "There is a set point, but weight is determined by energy balance, and DNP acts on mitochondria.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-balance/07.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 7
     },
     {
      "src": "files/slides/physio-bioen-balance/08.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 8
     },
     {
      "src": "files/slides/physio-bioen-balance/03.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 3
     },
     {
      "src": "files/slides/physio-bioen-balance/14.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 14
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "physio-case-pomc",
  "subject": "physio",
  "lecs": [
   "physio-bioen-onsite",
   "physio-bioen-balance"
  ],
  "title": "A boy who never felt full",
  "stem": "A boy born to consanguineous parents had bilateral pneumothorax and asymptomatic hypoglycemia after birth. A deficiency of ACTH was diagnosed on day 5, and he has taken hydrocortisone since day 6. He has severe hyperphagia. At 5 years he weighs 82 kg for a height of 142 cm, a BMI of 40.7 kg/m2. His fasting insulin is 20.4 μU/mL, normal being below 5, and his triglycerides 3.8 mmol/L. Both his parents carry the same genetic variant as he does, in one copy.",
  "source": {
   "t": "Beneficial Effects of Setmelanotide in a 5-Year-Old Boy With POMC Deficiency and on His Caregivers",
   "j": "Dubern B et al. JCEM Case Reports, 2023",
   "pub": "JCEM Case Reports, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10580505"
  },
  "dx": "Proopiomelanocortin deficiency from a homozygous POMC variant, c.251G>A, treated with setmelanotide, a melanocortin-4 receptor agonist. The drug is beyond the course.",
  "qs": [
   {
    "q": "A single missing molecule can explain both his ACTH deficiency and his hunger. Which one?",
    "options": [
     "Neuropeptide Y, made in the arcuate nucleus, which is also the precursor cleaved into ACTH",
     "Proopiomelanocortin, the precursor cleaved into ACTH and alpha-melanocyte stimulating hormone",
     "Leptin, the satiety hormone made by adipocytes, which is also the precursor cleaved into ACTH",
     "Ghrelin, the hunger hormone of the stomach, which is also the precursor cleaved into ACTH"
    ],
    "why": "The lecture shows proopiomelanocortin derivatives: gamma-MSH, ACTH, beta-lipotropin and, from ACTH, alpha-MSH. Losing the precursor removes both the hormone that drives the adrenal cortex and the melanocortin that signals satiety.",
    "notes": [
     "ACTH comes from proopiomelanocortin, and losing neuropeptide Y, an appetite stimulant, would not cause hyperphagia.",
     "",
     "The lecture shows ACTH coming from proopiomelanocortin, not from leptin.",
     "ACTH comes from proopiomelanocortin, and losing ghrelin, a hunger hormone, would reduce hunger."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-balance/24.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 24
     },
     {
      "src": "files/slides/physio-bioen-onsite/26.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 26
     },
     {
      "src": "files/slides/physio-bioen-balance/14.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 14
     },
     {
      "src": "files/slides/physio-bioen-balance/18.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 18
     },
     {
      "src": "files/slides/physio-bioen-balance/32.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 32
     }
    ],
    "answer": 1
   },
   {
    "q": "Which signals push him to keep eating?",
    "options": [
     "Alpha-MSH from paraventricular neurons, released by ghrelin on an empty stomach",
     "Neuropeptide Y and AgRP from arcuate neurons, whose secretion ghrelin drives",
     "Leptin from his large fat mass, an orexigenic signal that grows with fat stores",
     "Peptide YY and cholecystokinin from his gut, which signal hunger before a meal"
    ],
    "why": "The arcuate nucleus has two networks. One secretes neuropeptide Y and AgRP, potent appetite stimulants that ghrelin stimulates and that insulin, PYY, CCK and leptin inhibit. The other secretes melanocortins, which inhibit eating. Without a working melanocortin arm, the orexigenic NPY and AgRP signal is left unopposed.",
    "notes": [
     "Alpha-MSH comes from proopiomelanocortin neurons of the arcuate nucleus and is a satiety signal.",
     "",
     "Leptin is the anorexigenic, satiety hormone, and it inhibits NPY and AgRP secretion.",
     "PYY and CCK are short-term satiety signals that end a meal."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-balance/32.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 32
     },
     {
      "src": "files/slides/physio-bioen-balance/27.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 27
     },
     {
      "src": "files/slides/physio-bioen-onsite/08.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 8
     },
     {
      "src": "files/slides/physio-bioen-onsite/26.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 26
     }
    ],
    "answer": 1
   },
   {
    "q": "His large fat mass should give him a high leptin. Why does it not stop his eating?",
    "options": [
     "Leptin stimulates the NPY and AgRP neurons, and without POMC that drive is left unopposed",
     "Leptin is a short-term regulator acting over minutes, so it cannot report a fat mass built over years",
     "Leptin stimulates melanocortin secretion from POMC neurons, and that output is missing in him",
     "Leptin acts through the ghrelin receptor of the arcuate nucleus, which has no target without POMC"
    ],
    "why": "Leptin is secreted by adipocytes in proportion to fat stores and informs the brain how much fat we have, a long-term signal. In the arcuate nucleus it inhibits the NPY and AgRP neurons and stimulates melanocortin secretion. With no POMC, the melanocortin arm of its message has nowhere to go.",
    "notes": [
     "Leptin inhibits NPY and AgRP secretion. It does not stimulate it.",
     "Leptin is drawn as a long-term regulator. Ghrelin is the short-term one.",
     "",
     "Leptin acts on its own receptor, Ob-R. GHS-R is the ghrelin receptor."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-balance/32.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 32
     },
     {
      "src": "files/slides/physio-bioen-onsite/08.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 8
     },
     {
      "src": "files/slides/physio-bioen-onsite/20.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 20
     },
     {
      "src": "files/slides/physio-bioen-balance/23.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 23
     }
    ],
    "answer": 2
   },
   {
    "q": "His fasting insulin is 20.4 μU/mL. Which statement about insulin and appetite is correct?",
    "options": [
     "Insulin has no receptors in the brain, so his high level cannot act on his appetite in any way",
     "Insulin is secreted by adipocytes in proportion to fat, so it gives the same signal as his leptin does",
     "Insulin acts in the brain like leptin, as an index of fat stores, but its effect on appetite is weaker",
     "Insulin acts in the brain as an orexigenic hormone, so his high level is what drives his hunger"
    ],
    "why": "Insulin from pancreatic beta cells has receptors in the brain and, like leptin, works as an index of body fat. It inhibits NPY and AgRP secretion but has a weaker effect on appetite than leptin, so it cannot make up for his missing melanocortin signal.",
    "notes": [
     "Insulin has receptors in the brain.",
     "Insulin comes from pancreatic beta cells. Leptin comes from adipocytes.",
     "",
     "Insulin is a satiety hormone, and it inhibits NPY and AgRP secretion."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-onsite/30.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 30
     },
     {
      "src": "files/slides/physio-bioen-balance/32.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 32
     },
     {
      "src": "files/slides/physio-bioen-balance/16.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 16
     }
    ],
    "answer": 2
   },
   {
    "q": "He is given setmelanotide, an agonist of the melanocortin-4 receptor, and loses 30 kg in 12 months. Which statement explains why it works?",
    "options": [
     "The receptor sits in the fundus of the stomach and stops ghrelin secretion after a meal",
     "The receptor sits on adipocytes and makes them secrete more leptin into the blood",
     "The receptor sits in the paraventricular nucleus and lowers food intake once activated",
     "The receptor sits on NPY and AgRP neurons and makes them release more hunger peptides"
    ],
    "why": "Alpha-MSH from POMC neurons normally acts on melanocortin-3 and -4 receptors in the paraventricular nucleus to reduce food intake. An agonist acting on the melanocortin-4 receptor bypasses the missing hormone. The drug itself is beyond the course.",
    "notes": [
     "Ghrelin comes from parietal cells of the empty stomach fundus. The melanocortin receptors are drawn in the paraventricular nucleus.",
     "Melanocortin receptors are drawn in the paraventricular nucleus. Leptin is secreted by adipocytes in proportion to fat stores.",
     "",
     "Melanocortin-3 and -4 receptors are drawn in the paraventricular nucleus, and melanocortins inhibit eating. More hunger peptides would raise intake."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-onsite/26.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 26
     },
     {
      "src": "files/slides/physio-bioen-balance/25.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 25
     },
     {
      "src": "files/slides/physio-bioen-balance/32.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 32
     },
     {
      "src": "files/slides/physio-bioen-balance/14.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 14
     },
     {
      "src": "files/slides/physio-bioen-onsite/18.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 18
     }
    ],
    "answer": 2
   }
  ]
 }
]);
