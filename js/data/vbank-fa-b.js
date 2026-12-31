/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "fa-v-pregnant-diplopia",
  "subject": "firstaid",
  "lecs": [
   "fa-neural"
  ],
  "title": "Double vision at 17 weeks",
  "stem": "A previously healthy 20-year-old woman, 17 weeks into her first pregnancy, has had one week of intermittent headaches with photophobia, blurred vision and horizontal double vision. Her left eye is deviated nasally and cannot abduct, and both optic discs are mildly raised, more so on the left. A lumbar puncture shows an opening pressure of 31 cmH2O with a normal fluid analysis, and MR venography excludes venous sinus thrombosis. Her symptoms resolve after the lumbar puncture and the palsy by the next day, but they return about two weeks later and improve again after a second lumbar puncture.",
  "qs": [
   {
    "q": "Which drug from the lecture lowers her pressure by acting on the same Monro-Kellie volume that the lumbar punctures removed?",
    "options": [
     "Mannitol",
     "Acetazolamide",
     "Hypertonic saline",
     "Propofol-induced coma"
    ],
    "why": "Raised optic discs and a sixth nerve palsy are eye signs of raised ICP in the lecture, and a high opening pressure with no mass, a normal fluid analysis and no venous thrombosis fits idiopathic intracranial hypertension. Each lumbar puncture helped because removing CSF lowers one of the three volumes of the Monro-Kellie doctrine. Acetazolamide acts on that same compartment: the lecture calls it a diuretic that decreases CSF production. Mannitol and hypertonic saline shrink the brain compartment instead, and propofol lowers metabolic demand.",
    "notes": [
     "Mannitol creates an osmotic gradient that moves fluid from the brain's extracellular space into the vessels, so it shrinks the brain compartment. It does not act on the CSF that the punctures removed.",
     "",
     "Hypertonic saline does lower ICP, but by drawing water from the brain's extracellular space into the vessels. It acts on the brain compartment, not on the CSF that the punctures removed.",
     "Induced coma with propofol reduces sympathetic activity and metabolic demand. It does not act on the CSF compartment that the punctures emptied."
    ],
    "slides": [
     {
      "src": "files/slides/fa-neural-26/17.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 17
     },
     {
      "src": "files/slides/fa-neural-26/37.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 37
     },
     {
      "src": "files/slides/fa-neural-26/40.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 40
     },
     {
      "src": "files/slides/fa-neural-26/42.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 42
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Recurrent Left Abducens Nerve Palsy and Idiopathic Intracranial Hypertension During Pregnancy: A Diagnostic Challenge",
   "j": "Ramlogan TV et al. Cureus, 2026",
   "pub": "Cureus, 2026",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13632791/"
  },
  "dx": "Idiopathic intracranial hypertension in pregnancy with a recurrent left abducens nerve palsy. The opening pressure was 31 cmH2O at 17 weeks and 42 cmH2O at 20 weeks, and acetazolamide was started at 20 weeks. She was well and asymptomatic about six months after a caesarean delivery at 36 weeks."
 },
 {
  "id": "fa-v-first-dialysis",
  "subject": "firstaid",
  "lecs": [
   "fa-neural"
  ],
  "title": "Unresponsive after her first dialysis",
  "stem": "A 64-year-old woman with hypertension and stage 5 chronic kidney disease, not yet on dialysis, presents with three weeks of nausea and vomiting. She is alert and oriented, with a BUN of 164 mg/dL, creatinine 29.30 mg/dL, sodium 141 mEq/L and bicarbonate 3 mEq/L. She has her first haemodialysis session, lasting four hours, and shortly afterwards she becomes unresponsive and disoriented. Her BUN is now 47 mg/dL and her sodium 140 mEq/L. Hypoglycaemia and seizures are ruled out, and brain CT shows diffuse loss of the CSF spaces with blurring of the grey white matter junction.",
  "qs": [
   {
    "q": "Which type of brain oedema does the lecture link to this situation, and how does it form?",
    "options": [
     "Interstitial, because CSF is pushed across the ependyma from enlarged ventricles into the tissue",
     "Osmotic, because the blood has become hypo-osmotic compared with the brain, so water moves in",
     "Cytotoxic, because energy failure stops the sodium potassium pump, so sodium and water enter cells",
     "Vasogenic, because a leaky blood brain barrier lets plasma ultrafiltrate escape into the tissue"
    ],
    "why": "Dialysis cleared a large amount of urea from her blood in four hours, so her plasma osmolality fell faster than that of her brain. The lecture calls this osmotic oedema: a relatively hypo-osmotic plasma drives free water into the comparatively hyperosmotic brain, and it lists haemodialysis among the causes. Her sodium barely changed, which shows the shift came from the urea. The detail that brain urea lags behind blood urea is beyond the course.",
    "notes": [
     "Interstitial oedema is transependymal CSF flow in hydrocephalus. Her CT shows loss of the CSF spaces, not enlarged ventricles.",
     "",
     "Cytotoxic oedema follows ischaemia, trauma or haemorrhage, when the sodium potassium pump fails. Nothing here cut off her brain's energy supply, and the lecture lists haemodialysis under osmotic oedema.",
     "Vasogenic oedema comes from a leaky blood brain barrier in tumours, brain injury, infection or inflammation. None of these is present here."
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
      "src": "files/slides/fa-neural-26/31.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 31
     },
     {
      "src": "files/slides/fa-neural-26/33.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 33
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Dialysis Disequilibrium Syndrome With Cerebral Edema in an Adult Patient Following the Initial Dialysis Session",
   "j": "Patel SM et al. Cureus, 2024",
   "pub": "Cureus, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11424395/"
  },
  "dx": "Dialysis disequilibrium syndrome with cerebral oedema after her first haemodialysis session. She received 250 mL of 3% hypertonic saline, a repeat CT five hours later had improved, and her mentation was back to baseline the next day."
 },
 {
  "id": "fa-v-back-same-evening",
  "subject": "firstaid",
  "lecs": [
   "fa-neural"
  ],
  "title": "Back the same evening, slower and unsteady",
  "stem": "A 31-year-old homeless man has vomited for a week. In the emergency department his blood pressure is 135/87 mmHg, pulse 53/min and respiratory rate 20/min, and he is sent home after IV fluids and an antiemetic. He returns the same evening with dizziness and a wide, unsteady gait, blood pressure 144/88 mmHg and pulse 42/min. CT shows a 5.1 cm left cerebellopontine angle mass with obstructive hydrocephalus and bilateral cerebellar tonsillar herniation. Before he reaches surgery, his blood pressure is 180/100 mmHg, his pulse 39/min and his breathing 10/min and shallow.",
  "qs": [
   {
    "q": "What does this pattern of vital signs mean, according to the lecture?",
    "options": [
     "A depressed respiratory centre letting CO2 build up, as after sedatives",
     "Compensated shock, with reflexes holding his pressure after fluid loss",
     "Hypertensive encephalopathy, as his CPP has risen above 160 mmHg",
     "The Cushing triad, a sign that the brainstem is being compressed"
    ],
    "why": "Rising blood pressure, a falling pulse and slow, shallow breathing match the Cushing triad of elevated blood pressure, bradycardia and irregular respiration, here slow and shallow, which the lecture attributes to brainstem compression. His posterior fossa mass and hydrocephalus have pushed the cerebellar tonsils down onto the brainstem, one of the herniations on the lecture diagram. This is a late, dangerous sign of raised ICP that calls for urgent decompression.",
    "notes": [
     "A depressed respiratory centre explains slow breathing but not a rising blood pressure with a falling pulse. Together the three changes form the Cushing triad.",
     "Compensated shock gives a fast pulse and cool skin while reflexes hold the pressure. His pulse is falling while his pressure rises, the opposite pattern.",
     "His MAP is about 100 + 1/3 x 80, close to 127 mmHg, so his CPP, which is MAP minus ICP, must be lower still and far below 160 mmHg. Encephalopathy also would not explain the slowing pulse.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-neural-26/27.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 27
     },
     {
      "src": "files/slides/fa-neural-26/37.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 37
     },
     {
      "src": "files/slides/fa-neural-26/20.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 20
     },
     {
      "src": "files/slides/fa-neural-26/21.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 21
     },
     {
      "src": "files/slides/fa-cardiovascular-26/23.webp",
      "lec": "Cardiovascular function: shock",
      "n": 23
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Cushing's reflex in a rare case of adult medulloblastoma",
   "j": "Aronovich D et al. World Journal of Emergency Medicine, 2014",
   "pub": "the World Journal of Emergency Medicine, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4129875/"
  },
  "dx": "Grade IV medulloblastoma of the left cerebellopontine angle with obstructive hydrocephalus and tonsillar herniation, presenting with the Cushing reflex. He had an emergent ventriculostomy and posterior fossa craniectomy, and left hospital after 15 days. Medulloblastoma and its treatment are beyond the course."
 },
 {
  "id": "fa-v-stab-stroke-edema",
  "subject": "firstaid",
  "lecs": [
   "fa-neural"
  ],
  "title": "A stab wound, then a weak left leg",
  "stem": "A 16-year-old boy is admitted after a stab wound to the chest with a left pneumothorax and is recovering well after a chest drain. On day 2 he suddenly develops left leg weakness, left hemineglect and urinary incontinence, and his Glasgow Coma Scale falls to 11. CT shows a large right-sided lesion with 10 mm of midline shift and early uncal herniation, and CT angiography confirms a malignant right middle cerebral artery infarction.",
  "qs": [
   {
    "q": "Which type of brain oedema is swelling his infarcted hemisphere, and how does it form?",
    "options": [
     "Cytotoxic, as loss of energy stops the sodium potassium pump and water follows sodium into the cells",
     "Interstitial, as CSF crosses the ependyma from the ventricles and collects in the white matter",
     "Osmotic, as the blood becomes hypo-osmotic and free water passes into the brain along the gradient",
     "Vasogenic, as tight junctions open and plasma ultrafiltrate gathers between the cells of the tissue"
    ],
    "why": "An infarct is brain tissue whose blood supply has been cut off, and the lecture lists cerebral ischaemia as the first cause of cytotoxic oedema. Without energy the sodium potassium pump fails, sodium enters and stays in the cells, and water follows it along the osmotic gradient so the cells swell. In a large territory this swelling raises ICP enough to shift the midline and start herniation.",
    "notes": [
     "",
     "Interstitial oedema is transependymal CSF flow in hydrocephalus. His problem is an infarct, and his CT shows midline shift rather than hydrocephalus.",
     "Osmotic oedema needs a mismatch in osmolality between blood and brain, as with rapid correction of hypernatraemia or dialysis. Nothing in his story changed his blood osmolality.",
     "Vasogenic oedema comes from a leaky blood brain barrier, and the lecture's causes are tumours, brain injury, infection and inflammation. The lecture links ischaemia to cytotoxic oedema, the first oedema to form in an infarct. Beyond the course: vasogenic oedema can add to it later, as the barrier breaks down over the following days."
    ],
    "slides": [
     {
      "src": "files/slides/fa-neural-26/28.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 28
     },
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
      "src": "files/slides/fa-neural-26/31.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 31
     },
     {
      "src": "files/slides/fa-neural-26/33.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 33
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Decompressive craniectomy for malignant middle cerebral artery infarction in a 16-year old boy: a case report",
   "j": "Lammy S et al. Journal of Medical Case Reports, 2016",
   "pub": "the Journal of Medical Case Reports, 2016",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5175374/"
  },
  "dx": "Cryptogenic malignant right middle cerebral artery infarction with severe brain swelling, treated with mannitol and a right decompressive craniectomy within 12 hours. He was fully independent at 3 months and now drives and works full time. Decompressive craniectomy for stroke is beyond the course."
 },
 {
  "id": "fa-v-stab-stroke-cpp",
  "subject": "firstaid",
  "lecs": [
   "fa-neural"
  ],
  "title": "An ICP bolt in a teenager",
  "stem": "A 16-year-old boy with a large right hemisphere lesion and 10 mm of midline shift is intubated and transferred to the neurosurgical ICU. An ICP bolt is inserted. His mean arterial pressure is 95 mmHg and his intracranial pressure 38 mmHg.",
  "qs": [
   {
    "q": "What is his cerebral perfusion pressure, and what does it mean for his brain?",
    "options": [
     "57 mmHg, low but safe, because autoregulation still holds flow steady down to about 20 mmHg",
     "38 mmHg, the same as his ICP, because the pressure inside the skull is what drives blood into it",
     "133 mmHg, within the 60 to 160 range, so autoregulation keeps his cerebral blood flow constant",
     "57 mmHg, below the autoregulation range, so flow falls with pressure and ischaemia threatens"
    ],
    "why": "CPP = MAP minus ICP, so 95 minus 38 gives 57 mmHg. The lecture says autoregulation holds cerebral blood flow constant only between 60 and 160 mmHg, and below that flow falls in step with pressure. The graph on slide 26 is a schematic whose plateau starts lower, but the lecture's number is 60 mmHg, and current head injury guidance also aims for a CPP of 60 to 70 mmHg. A CPP under 60 mmHg can lead to ischaemia, and ischaemia causes more swelling that raises ICP further, the vicious circle in the take home message. He was given mannitol and had an emergency decompressive craniectomy.",
    "notes": [
     "The lecture gives 60 mmHg as the lower limit of autoregulation, not 20. Below 60 mmHg flow follows pressure and ischaemia can follow.",
     "ICP opposes perfusion: the pressure that drives blood into the brain is MAP minus ICP, 95 minus 38, so 57 mmHg.",
     "This adds ICP to MAP. CPP is MAP minus ICP, so it is 57 mmHg, not 133.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-neural-26/19.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 19
     },
     {
      "src": "files/slides/fa-neural-26/20.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 20
     },
     {
      "src": "files/slides/fa-neural-26/21.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 21
     },
     {
      "src": "files/slides/fa-neural-26/49.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 49
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Decompressive craniectomy for malignant middle cerebral artery infarction in a 16-year old boy: a case report",
   "j": "Lammy S et al. Journal of Medical Case Reports, 2016",
   "pub": "the Journal of Medical Case Reports, 2016",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5175374/"
  },
  "dx": "Cryptogenic malignant right middle cerebral artery infarction with severe brain swelling, treated with mannitol and a right decompressive craniectomy within 12 hours. He was fully independent at 3 months and now drives and works full time. Decompressive craniectomy for stroke is beyond the course."
 },
 {
  "id": "fa-v-infant-head-growing",
  "subject": "firstaid",
  "lecs": [
   "fa-neural"
  ],
  "title": "A head that kept growing",
  "stem": "A 16-week-old infant with high fever develops signs of meningitis and is treated with IV antibiotics, and the CSF culture later grows E. coli. Over two weeks the head circumference, measured every day, enlarges gradually, and CT shows enlarged lateral ventricles and an enlarged third ventricle. Despite several taps to remove fluid, the fontanelle keeps bulging and the head stays large.",
  "qs": [
   {
    "q": "Which treatment shown in the lecture deals with the cause of the baby's raised pressure for good?",
    "options": [
     "A shunt, which drains the excess cerebrospinal fluid out of the skull",
     "Skull trephination, which lets out a clot pressing on the brain from the epidural space",
     "Raising the head of the bed above 30 degrees, which promotes venous return",
     "Mannitol, which draws water from the extracellular space of the brain into the vessels"
    ],
    "why": "Enlarged ventricles with a growing head and a bulging fontanelle, the lecture's sign of raised ICP in infants, mean hydrocephalus: too much CSF in the skull. The lecture shows shunts as the treatment of hydrocephalus. By draining CSF out of the skull, a shunt lowers one of the three Monro-Kellie volumes for good. The baby had a ventriculoperitoneal shunt at week 11.",
    "notes": [
     "",
     "Trephination is for an acute epidural haematoma with deteriorating neurology. The CT shows enlarged ventricles, not a clot.",
     "Raising the head helps venous return and is a general measure for any raised ICP. It does not remove the excess CSF that keeps building up in the ventricles, which a shunt does.",
     "Mannitol reduces brain oedema for a short time by pulling water into the vessels. It does not remove the excess CSF that keeps building up in hydrocephalus."
    ],
    "slides": [
     {
      "src": "files/slides/fa-neural-26/17.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 17
     },
     {
      "src": "files/slides/fa-neural-26/32.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 32
     },
     {
      "src": "files/slides/fa-neural-26/38.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 38
     },
     {
      "src": "files/slides/fa-neural-26/40.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 40
     },
     {
      "src": "files/slides/fa-neural-26/44.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 44
     },
     {
      "src": "files/slides/fa-neural-26/47.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 47
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Obstructive Infantile Hydrocephalus Secondary to Meningoventriculitis: A Case Report",
   "j": "Raut R et al. JNMA Journal of the Nepal Medical Association, 2023",
   "pub": "the Journal of the Nepal Medical Association, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10395581/"
  },
  "dx": "Obstructive infantile hydrocephalus after E. coli meningoventriculitis. Repeated CSF taps failed, and a ventriculoperitoneal shunt placed at week 11 brought the head size down. The baby was discharged in the third month with normal neurological examinations at follow up."
 },
 {
  "id": "fa-v-ectopic-pulse-120",
  "subject": "firstaid",
  "lecs": [
   "fa-cardiovascular"
  ],
  "title": "Lower belly pain and a pulse of 120",
  "stem": "A 33-year-old woman whose last menstrual period was five weeks ago is treated for dysmenorrhoea at her clinic. Five days later she arrives at the emergency department with severe generalised abdominal pain, vomiting and abdominal distension. Her heart rate is 120 beats per minute and her other vital signs are normal. Her abdomen is distended and guarded, and transvaginal ultrasound shows an empty uterus, a 5 x 4 cm left adnexal mass and free fluid in the pelvis.",
  "qs": [
   {
    "q": "She is bleeding into her abdomen. How can her blood pressure still be normal?",
    "options": [
     "Aldosterone and ADH replace the lost volume within seconds of the bleed starting",
     "Venoconstriction refills her ventricle, so her stroke volume and output stay normal",
     "Her fast heart rate keeps her cardiac output normal, so her tissues stay well perfused",
     "Reflex vasoconstriction raises SVR and holds MAP up while cardiac output falls"
    ],
    "why": "MAP = CO x SVR. In early haemorrhage cardiac output falls, but the baroreflex raises heart rate and constricts the arterioles within seconds, so SVR rises and the pressure looks normal. The lecture warns that the tissues are already under-perfused at this stage, and that a normal blood pressure does not rule out shock. Her tachycardia with a normal pressure is the compensated stage of shock. She had an emergency laparoscopy and left salpingectomy.",
    "notes": [
     "The hormonal response works over minutes to hours and retains salt and water. The response within seconds comes from the nerves: faster heart rate and arteriolar constriction.",
     "Venoconstriction does push blood back toward the heart, but with blood lost from the circuit preload and cardiac output still fall. What holds the pressure is the rise in SVR.",
     "The lecture says reflexes hide the loss of flow: the pressure looks normal while tissues are already under-perfused. A fast rate cannot make up for a ventricle that fills poorly.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-cardiovascular-26/15.webp",
      "lec": "Cardiovascular function: shock",
      "n": 15
     },
     {
      "src": "files/slides/fa-cardiovascular-26/21.webp",
      "lec": "Cardiovascular function: shock",
      "n": 21
     },
     {
      "src": "files/slides/fa-cardiovascular-26/23.webp",
      "lec": "Cardiovascular function: shock",
      "n": 23
     },
     {
      "src": "files/slides/fa-cardiovascular-26/33.webp",
      "lec": "Cardiovascular function: shock",
      "n": 33
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "A life-threatening condition, ruptured ectopic pregnancy with negative urine pregnancy test: A case report",
   "j": "Mohamad F et al. Malaysian Family Physician, 2021",
   "pub": "Malaysian Family Physician, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8088735/"
  },
  "dx": "Ruptured left tubal ectopic pregnancy with haemoperitoneum, in compensated haemorrhagic shock. Earlier urine pregnancy tests were negative or not done. She had an emergency laparoscopic left salpingectomy and recovered well."
 },
 {
  "id": "fa-v-mi-wet-lungs",
  "subject": "firstaid",
  "lecs": [
   "fa-cardiovascular"
  ],
  "title": "Chest pain, then wet lungs",
  "stem": "A 39-year-old woman has sudden 10/10 retrosternal chest pain at rest, radiating to her left arm, with sweating, nausea and vomiting. Q waves appear in her septal leads about an hour after admission, and she is given tenecteplase. She then develops acute pulmonary oedema with hypotension and progresses to shock. During the shock her PaO2 is 56 mmHg and her troponin I is 23.46 ng/mL.",
  "qs": [
   {
    "q": "Which plan to support her circulation matches the lecture, and why?",
    "options": [
     "Rapid fluid boluses to raise preload, so the Frank Starling law pushes stroke volume back up",
     "Pericardiocentesis first, since a blocked circuit with high venous pressure needs draining",
     "Fluids with noradrenaline as the main support, because her vessels have lost their tone",
     "Dobutamine to raise contractility, with cautious fluids that will not drown a failing pump"
    ],
    "why": "A large infarct weakens the pump: contractility falls, stroke volume and cardiac output fall, and blood backs up into the lungs as pulmonary oedema. The lecture's support for cardiogenic shock is dobutamine, which raises contractility, with cautious fluids, and the fix is to reopen the coronary artery. Its warning: a lot of fluid helps an empty tank but can drown a failing pump. Beyond the course: when the pressure is very low, current guidance usually starts noradrenaline to restore pressure and adds an inotrope such as dobutamine if perfusion stays poor, as was done for her. Routine inotropes are not recommended by the 2021 ESC heart failure guideline, as summarised by Mathew et al., JACC Advances 2022, https://pmc.ncbi.nlm.nih.gov/articles/PMC11198174. She also received CPAP.",
    "notes": [
     "Her ventricle is failing, not empty, and her lungs are already flooded. On a depressed cardiac function curve extra preload adds little stroke volume and worsens the congestion.",
     "Pericardiocentesis treats tamponade, an obstructive shock. Her shock comes from an infarcted, weakened ventricle.",
     "The reasoning is wrong: loss of vessel tone is the distributive picture, and her problem is the pump. Noradrenaline may still be needed to hold her pressure, but the lecture's specific support for a failing pump is dobutamine.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-cardiovascular-26/34.webp",
      "lec": "Cardiovascular function: shock",
      "n": 34
     },
     {
      "src": "files/slides/fa-cardiovascular-26/40.webp",
      "lec": "Cardiovascular function: shock",
      "n": 40
     },
     {
      "src": "files/slides/fa-cardiovascular-26/41.webp",
      "lec": "Cardiovascular function: shock",
      "n": 41
     },
     {
      "src": "files/slides/fa-cardiovascular-26/13.webp",
      "lec": "Cardiovascular function: shock",
      "n": 13
     },
     {
      "src": "files/slides/fa-cardiovascular-26/32.webp",
      "lec": "Cardiovascular function: shock",
      "n": 32
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Cardiogenic Shock (SCAI Stage D) Following Pharmacological Reperfusion of Anterior ST-Segment Elevation Myocardial Infarction in a Young Woman: A Case Report",
   "j": "Torres-Verduzco JI et al. Cureus, 2026",
   "pub": "Cureus, 2026",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13081019/"
  },
  "dx": "Anterior ST elevation myocardial infarction treated with tenecteplase, complicated by acute pulmonary oedema and cardiogenic shock that reached SCAI stage D. She received CPAP, noradrenaline and dobutamine, and died after progressive multiorgan failure, her last ECG being on day 5. The SCAI staging is beyond the course."
 },
 {
  "id": "fa-v-atrial-mass",
  "subject": "firstaid",
  "lecs": [
   "fa-cardiovascular"
  ],
  "title": "Swollen face, quiet heart",
  "stem": "A 54-year-old man who smokes has had two weeks of breathlessness, leg swelling, abdominal bloating and fatigue. He arrives intubated on three vasopressors, with a blood pressure of 75/58 mmHg and mottled, cool extremities with thready pulses. His neck and face are swollen, his heart sounds are barely audible and his lungs are clear. Echocardiography shows a large right atrial mass reaching across the tricuspid valve and an underfilled right ventricle.",
  "qs": [
   {
    "q": "Which type of shock is this, and what will his central venous pressure be?",
    "options": [
     "Obstructive, with a low CVP, as too little blood gets into the right ventricle",
     "Hypovolaemic, with a low CVP, as too little blood returns to the heart",
     "Hypovolaemic, with a high CVP, as the veins constrict to drive blood back",
     "Obstructive, with a high CVP, as blood dams up behind the blocked filling"
    ],
    "why": "A mass across the tricuspid valve mechanically blocks filling of the right ventricle, which is the lecture's obstructive shock: the circuit is blocked. Blood dams up behind the obstacle, so RA pressure and CVP rise, while the underfilled ventricle ejects little and cardiac output falls. SVR rises in compensation, so the skin is cold. His echocardiogram also showed a plethoric inferior vena cava, and at catheterisation his right atrial pressure was 45 mmHg. The treatment is to remove the obstacle.",
    "notes": [
     "The type is right, but the ventricle is underfilled because filling is blocked, not because too little blood comes back. In the lecture's obstructive shock RAP and CVP rise as blood dams up behind the obstacle.",
     "Hypovolaemic shock is an empty tank with low venous return. Here a mass mechanically blocks filling, the lecture's obstructive shock, and blood backs up behind it.",
     "In the lecture's hypovolaemic shock the preload, read as CVP, is low. His problem is a mass that blocks filling, the lecture's obstructive shock.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-cardiovascular-26/31.webp",
      "lec": "Cardiovascular function: shock",
      "n": 31
     },
     {
      "src": "files/slides/fa-cardiovascular-26/32.webp",
      "lec": "Cardiovascular function: shock",
      "n": 32
     },
     {
      "src": "files/slides/fa-cardiovascular-26/38.webp",
      "lec": "Cardiovascular function: shock",
      "n": 38
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "An Unusual Case of Obstructive Shock",
   "j": "Parlow S et al. JACC Case Reports, 2021",
   "pub": "JACC Case Reports, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8693255/"
  },
  "dx": "Obstructive shock from a right atrial mass crossing the tricuspid valve, later shown to be a diffuse large B-cell lymphoma. Percutaneous balloon valvuloplasty and thrombectomy improved his haemodynamics, but he died of presumed recurrent obstructive shock on day 7. Lymphoma is beyond the course."
 },
 {
  "id": "fa-v-warm-hands-sepsis",
  "subject": "firstaid",
  "lecs": [
   "fa-cardiovascular"
  ],
  "title": "Warm hands, low pressure",
  "stem": "A 45-year-old man with pneumonia has a temperature of 39.5°C, a blood pressure of 82/40 mmHg, a bounding pulse and warm hands. His lactate is 4.5 mmol/L, and his venous oxygen saturation is above the normal 70 to 75%.",
  "qs": [
   {
    "q": "Why is his venous oxygen saturation high even though his cells are short of oxygen?",
    "options": [
     "His haemoglobin has fallen, so each litre of arterial blood carries less oxygen to tissues",
     "Extraction fails, as flow is badly distributed and his cells cannot use the oxygen they get",
     "His arterioles constrict and raise SVR, so flow stays high and oxygen is left over in the veins",
     "His fever shifts the dissociation curve left, so haemoglobin keeps its oxygen in tissues"
    ],
    "why": "Fever, a warm skin, a bounding pulse and low pressure in a patient with pneumonia are septic shock, a distributive shock. The lecture explains that in septic shock extraction fails: flow is badly distributed and cells cannot use the O2, so venous saturation may be normal or high despite shock. The raised lactate shows the cells are still starving. In the other shocks, low flow makes tissues extract more and venous saturation falls.",
    "notes": [
     "A fall in haemoglobin lowers arterial oxygen content and delivery, which would push venous saturation down, not up.",
     "",
     "In distributive shock SVR falls, the only shock with a low SVR on the lecture table. High venous saturation here comes from failed extraction, not from constricted vessels.",
     "Fever shifts the curve to the right, so haemoglobin releases oxygen more easily in the tissues. A left shift is caused by alkalosis, cold and CO."
    ],
    "slides": [
     {
      "src": "files/slides/fa-cardiovascular-26/19.webp",
      "lec": "Cardiovascular function: shock",
      "n": 19
     },
     {
      "src": "files/slides/fa-cardiovascular-26/32.webp",
      "lec": "Cardiovascular function: shock",
      "n": 32
     },
     {
      "src": "files/slides/fa-cardiovascular-26/36.webp",
      "lec": "Cardiovascular function: shock",
      "n": 36
     },
     {
      "src": "files/slides/fa-cardiovascular-26/39.webp",
      "lec": "Cardiovascular function: shock",
      "n": 39
     },
     {
      "src": "files/slides/fa-respiratory/42.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 42
     }
    ],
    "answer": 1
   }
  ],
  "teach": true
 },
 {
  "id": "fa-v-fall-weak-limbs",
  "subject": "firstaid",
  "lecs": [
   "fa-cardiovascular"
  ],
  "title": "Weak limbs after a fall",
  "stem": "A 78-year-old woman with hypertension falls and then develops weakness of both legs and difficulty bending and straightening her hands and fingers. Her blood pressure is 80/40 mmHg, heart rate 49 beats per minute and SpO2 96% on room air, and echocardiography shows normal heart movement. Cervical MRI shows a spinal cord injury with anterior spinal haematomas from C2 to T3.",
  "qs": [
   {
    "q": "Which type of shock is she in, and which change drives her low blood pressure?",
    "options": [
     "Distributive shock, from a fall in SVR as her vessels lose their tone",
     "Hypovolaemic shock, from low preload as blood is lost into the haematoma",
     "Obstructive shock, from blood backing up behind a blocked venous return",
     "Cardiogenic shock, from a slow heart rate that lowers her cardiac output"
    ],
    "why": "The lecture lists neurogenic shock after spinal cord injury among the distributive shocks. The vessels lose their tone and dilate, SVR falls, and so MAP = CO x SVR drops. Her normal echocardiogram argues against a pump problem. Beyond the course: the cord injury cuts sympathetic outflow, which dilates the vessels and also slows the heart.",
    "notes": [
     "",
     "Spinal haematomas are small and stay inside the canal. Nothing suggests major blood loss, and the lecture places shock after spinal cord injury among the distributive shocks.",
     "Obstructive shock comes from tamponade, massive pulmonary embolism or tension pneumothorax. None of these appears here, and her heart fills and moves normally.",
     "Her heart moves normally on echocardiography, so the pump has not failed. Beyond the course: the slow rate comes from the same loss of sympathetic tone. The main problem is the fall in SVR."
    ],
    "slides": [
     {
      "src": "files/slides/fa-cardiovascular-26/15.webp",
      "lec": "Cardiovascular function: shock",
      "n": 15
     },
     {
      "src": "files/slides/fa-cardiovascular-26/31.webp",
      "lec": "Cardiovascular function: shock",
      "n": 31
     },
     {
      "src": "files/slides/fa-cardiovascular-26/32.webp",
      "lec": "Cardiovascular function: shock",
      "n": 32
     },
     {
      "src": "files/slides/fa-cardiovascular-26/36.webp",
      "lec": "Cardiovascular function: shock",
      "n": 36
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Vasopressor Effect of Indigo Carmine in the Management of Refractory Neurogenic Shock",
   "j": "Kurozumi N et al. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10371770/"
  },
  "dx": "Neurogenic shock from cervical spinal cord injury with anterior spinal haematomas, refractory to noradrenaline, dopamine, dobutamine and vasopressin. Indigo carmine raised her systolic pressure from 60 to 130 mmHg during decompression surgery, which is beyond the course. She was moved to a rehabilitation hospital on postoperative day 34."
 },
 {
  "id": "fa-v-heart-block-35",
  "subject": "firstaid",
  "lecs": [
   "fa-cardiovascular"
  ],
  "title": "A pulse of 35",
  "stem": "An 83-year-old woman with hypertension and atrial fibrillation is admitted with an inferolateral STEMI extending to the right ventricle and a third degree atrioventricular block. Her systolic blood pressure is 90 mmHg with a pulse of 35 per minute. Echocardiography shows a left ventricular ejection fraction of 80% with a dilated, hypokinetic right ventricle.",
  "qs": [
   {
    "q": "By the lecture, which determinant of cardiac output is the main reason her output has fallen?",
    "options": [
     "Afterload, as the infarct has raised the resistance her right ventricle ejects against",
     "Contractility, as the infarct has weakened the squeeze of her left ventricle",
     "Afterload, as her hypertension makes the left ventricle eject against high pressure",
     "Heart rate, as complete heart block leaves her ventricles too few beats each minute"
    ],
    "why": "CO = HR x SV. The lecture's example of heart rate failing is extreme bradycardia such as complete heart block, which makes cardiac output fall. Her left ventricle squeezes well, with an ejection fraction of 80%, so each beat still ejects well, but at 35 a minute there are too few of them. She was treated with temporary pacing, which restores the rate, and her coronary artery was reopened with a stent. Her systolic pressure rose to 110 mmHg and she returned to sinus rhythm at 70 per minute.",
    "notes": [
     "The lecture's example of afterload failing is a massive pulmonary embolism overloading the right ventricle. Her right ventricle is involved by the infarct, not by a raised resistance in the lungs.",
     "The lecture's example of contractility failing is an infarct that weakens the pump, but her left ventricular ejection fraction is 80%, so her left ventricle still squeezes well.",
     "Afterload is the resistance the ventricle ejects against. Her systolic pressure is only 90 mmHg, so her left ventricle is not ejecting against a high pressure.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-cardiovascular-26/09.webp",
      "lec": "Cardiovascular function: shock",
      "n": 9
     },
     {
      "src": "files/slides/fa-cardiovascular-26/10.webp",
      "lec": "Cardiovascular function: shock",
      "n": 10
     },
     {
      "src": "files/slides/fa-cardiovascular-26/34.webp",
      "lec": "Cardiovascular function: shock",
      "n": 34
     },
     {
      "src": "files/slides/fa-cardiovascular-26/41.webp",
      "lec": "Cardiovascular function: shock",
      "n": 41
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Cardiogenic Shock with Complete Atrio-ventricular Block in an Octogenarian Woman: Are we going too far?",
   "j": "Dahdouh Z et al. Oman Medical Journal, 2014",
   "pub": "the Oman Medical Journal, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4137576/"
  },
  "dx": "Cardiogenic shock from an inferolateral STEMI extending to the right ventricle with complete atrioventricular block. She was treated with temporary pacing, an intra-aortic balloon pump and a stent to the right coronary artery, and was discharged on day six. The balloon pump is beyond the course."
 },
 {
  "id": "fa-v-splenic-lactate",
  "subject": "firstaid",
  "lecs": [
   "fa-cardiovascular"
  ],
  "title": "Collapse without warning",
  "stem": "A 65-year-old man with atrial fibrillation collapses at home with no preceding symptoms. He is shocked, with cool peripheries, a blood pressure of 80/40 mmHg and a venous lactate of 5.4 mmol/L, and 3 litres of 0.9% saline over 2 hours do not improve him. He deteriorates, needs an adrenaline infusion and intubation, and has a brief cardiac arrest before theatre. In theatre his blood pressure is 58/32 mmHg and his heart rate 150, with a pH of 6.527, a base excess of minus 34.2 mmol/L and a lactate of 15.6 mmol/L.",
  "qs": [
   {
    "q": "What does his rising lactate tell you about his cells?",
    "options": [
     "The saline he was given carried lactate in, so the rise reflects the fluid rather than his cells",
     "His cells have switched to burning fat, and lactate is the waste left over from fat breakdown",
     "They receive oxygen but cannot use it, which is the extraction failure the lecture links to septic shock",
     "Too little oxygen reaches them, so glucose ends as lactate and yields about 2 ATP instead of 30 to 36"
    ],
    "why": "Shock means oxygen delivery is below demand. Without oxygen the cell switches to anaerobic metabolism: glucose goes to pyruvate and then lactate, giving about 2 ATP per glucose instead of 30 to 36. Lactate above 2 mmol/L means cellular hypoxia, and his climb from 5.4 to 15.6 with a pH of 6.527 fits decompensation: reflexes are overwhelmed, pressure falls, lactate rises and organs start to fail. His brief arrest and the adrenaline infusion may also have added to it, which is beyond the course. The lecture adds that a falling lactate means treatment is working.",
    "notes": [
     "0.9% saline is sodium chloride in water and contains no lactate. The lecture reads a lactate above 2 mmol/L as cells that are short of oxygen.",
     "Lactate comes from glucose: without oxygen, pyruvate is turned into lactate. It is not a product of fat breakdown.",
     "Extraction failure belongs to septic shock with warm skin. He is cold and shut down after a sudden collapse, which points to low flow, and his source turned out to be bleeding.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-cardiovascular-26/07.webp",
      "lec": "Cardiovascular function: shock",
      "n": 7
     },
     {
      "src": "files/slides/fa-cardiovascular-26/20.webp",
      "lec": "Cardiovascular function: shock",
      "n": 20
     },
     {
      "src": "files/slides/fa-cardiovascular-26/22.webp",
      "lec": "Cardiovascular function: shock",
      "n": 22
     },
     {
      "src": "files/slides/fa-cardiovascular-26/23.webp",
      "lec": "Cardiovascular function: shock",
      "n": 23
     },
     {
      "src": "files/slides/fa-cardiovascular-26/19.webp",
      "lec": "Cardiovascular function: shock",
      "n": 19
     },
     {
      "src": "files/slides/fa-cardiovascular-26/36.webp",
      "lec": "Cardiovascular function: shock",
      "n": 36
     },
     {
      "src": "files/slides/fa-cardiovascular-26/39.webp",
      "lec": "Cardiovascular function: shock",
      "n": 39
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Survival from profound metabolic acidosis due to hypovolaemic shock. A world record?",
   "j": "Di Rollo N et al. BMJ Case Reports, 2013",
   "pub": "BMJ Case Reports, 2013",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3603776/"
  },
  "dx": "Hypovolaemic shock from bleeding of the distal splenic artery, with profound lactic acidosis (pH 6.527). He had a splenectomy and 10 units of red cells, then needed ventilation and renal replacement therapy, and made a full recovery."
 },
 {
  "id": "fa-v-copd-pinpoint",
  "subject": "firstaid",
  "lecs": [
   "fa-respiratory"
  ],
  "title": "Breathing twice a minute on NIV",
  "stem": "A 65-year-old woman with COPD comes in with an exacerbation, wheeze, a respiratory rate of 36/min and normal-sized pupils. On oxygen by mask her pH is 7.28 and PaCO2 8.94 kPa, and an hour later pH 7.26 and PaCO2 9.10 kPa, so non-invasive ventilation is started. About two hours after reaching critical care her pH is 7.45 and PaCO2 5.1 kPa and her wheeze is minimal, but her GCS has fallen from 13 to 3. Her own respiratory rate is 2/min, with the ventilator delivering 12 timed breaths, and her pupils are now pinpoint.",
  "qs": [
   {
    "q": "Which component of respiratory function is failing now, and what is the specific treatment?",
    "options": [
     "The alveoli, filling with fluid, so give a diuretic and more oxygen",
     "Control of breathing, depressed by an opioid, so give IV naloxone",
     "The airways, narrowed by spasm, so give salbutamol and ipratropium",
     "The respiratory pump, with tired muscles, so raise the NIV pressure"
    ],
    "why": "Her CO2 is now normal on the ventilator, yet she barely breathes for herself and has pinpoint pupils, which is the picture of a depressed respiratory centre. The lecture lists opioids, sedatives and alcohol as causes and naloxone as the treatment, as for Patient 1 in the opening puzzle. A single bolus raised her respiratory rate to 16/min and her GCS to 14. She later said she had doubled her dose of slow-release dihydrocodeine.",
    "notes": [
     "Fluid in the alveoli lowers PaO2 and raises the A-a gradient. Nothing here suggests oedema, and it would not cause pinpoint pupils.",
     "",
     "Her wheeze had become minimal and her CO2 had normalised. Bronchospasm does not explain coma, pinpoint pupils and a drive of 2 breaths a minute.",
     "A tired pump gives a rising PaCO2. Hers is now normal, and the problem is that her brain is not asking for breaths, not that the muscles cannot deliver them."
    ],
    "slides": [
     {
      "src": "files/slides/fa-respiratory/03.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 3
     },
     {
      "src": "files/slides/fa-respiratory/44.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 44
     },
     {
      "src": "files/slides/fa-respiratory/59.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 59
     },
     {
      "src": "files/slides/fa-respiratory/66.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 66
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Always Consider the Possibility of Opioid Induced Respiratory Depression in Patients Presenting with Hypercapnic Respiratory Failure Who Fail to Improve as Expected with Appropriate Therapy",
   "j": "Steynor M, MacDuff A. Case Reports in Critical Care, 2015",
   "pub": "Case Reports in Critical Care, 2015",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4393892/"
  },
  "dx": "Opioid-induced respiratory depression from modified-release dihydrocodeine, which she had increased to 240 mg twice daily, unmasked during NIV for a COPD exacerbation. She responded to naloxone boluses and a 27-hour infusion and needed no further NIV."
 },
 {
  "id": "fa-v-copd-mask-99",
  "subject": "firstaid",
  "lecs": [
   "fa-respiratory"
  ],
  "title": "A saturation of 99% on the way in",
  "stem": "A 72-year-old cachectic man with COPD and emphysema is breathless at home with an SpO2 of 81%. Oxygen is started at 10 L/min through a non-rebreathing mask, and his SpO2 reaches 99% within 20 minutes.",
  "qs": [
   {
    "q": "Until a blood gas is available, what oxygen target does the lecture set for a patient like him?",
    "options": [
     "Oxygen held back until his SpO2 falls below 80%, because his breathing depends on a low oxygen level",
     "An SpO2 of 88 to 92%, because too much oxygen can raise PaCO2 in a patient who retains CO2",
     "An SpO2 of 92 to 96%, the same as for most patients, because COPD does not change the target",
     "An SpO2 of 98 to 100%, because a low oxygen level is likely to harm him sooner than CO2"
    ],
    "why": "The lecture sets a target of 92 to 96% for most patients, but 88 to 92% until the blood gas when there is a risk of CO2 retention, as in COPD. Too much oxygen worsens V/Q matching, adds the Haldane effect and reduces drive, so PaCO2 can rise. His 99% is above that target. Beyond the course: the flow was then cut to 4 L/min through the same mask, and about 2 hours later he became unconscious with a pH of 7.1, PaCO2 20.0 kPa and SaO2 89.4%. The authors blamed this narcosis mainly on rebreathing CO2 through a non-rebreathing mask run at too low a flow, not on the high saturation.",
    "notes": [
     "The lecture gives these patients oxygen to a target of 88 to 92%. Waiting until 80% leaves him hypoxaemic.",
     "",
     "The lecture gives 92 to 96% for most patients but lowers it to 88 to 92% when there is a risk of CO2 retention, such as COPD.",
     "An SpO2 of 99% in a CO2 retainer is above the lecture's target. Too much oxygen can raise PaCO2 through worse V/Q matching, the Haldane effect and less drive. His target is 88 to 92%."
    ],
    "slides": [
     {
      "src": "files/slides/fa-respiratory/44.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 44
     },
     {
      "src": "files/slides/fa-respiratory/52.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 52
     },
     {
      "src": "files/slides/fa-respiratory/64.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 64
     },
     {
      "src": "files/slides/fa-respiratory/67.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 67
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Carbon dioxide narcosis due to inappropriate oxygen delivery: a case report",
   "j": "Herren T et al. Journal of Medical Case Reports, 2017",
   "pub": "the Journal of Medical Case Reports, 2017",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5532777/"
  },
  "dx": "CO2 narcosis in severe COPD, which the authors attributed mainly to CO2 rebreathing through a non-rebreathing mask run at 2 to 4 L/min. He needed intubation twice and later a tracheostomy, and died of CO2 narcosis about one month after admission."
 },
 {
  "id": "fa-v-rib-fractures-shallow",
  "subject": "firstaid",
  "lecs": [
   "fa-respiratory"
  ],
  "title": "Too sore to take a deep breath",
  "stem": "A 60-year-old man has several rib fractures after a fall from a ladder. Pain stops him from taking deep breaths, so he breathes 30 times a minute with a tidal volume of about 250 mL. His dead space is the normal 150 mL.",
  "qs": [
   {
    "q": "What is his alveolar ventilation, and what will happen to his PaCO2?",
    "options": [
     "About 7.5 L/min, which is enough to clear his CO2, so his PaCO2 falls",
     "About 7.5 L/min, too little to clear his CO2, so his PaCO2 rises",
     "About 3 L/min, too little to clear his CO2, so his PaCO2 rises",
     "About 3 L/min, which is enough to clear his CO2, so his PaCO2 falls"
    ],
    "why": "Alveolar ventilation counts only the air that reaches the alveoli: rate x (tidal volume minus dead space) = 30 x (250 minus 150) = 3 L/min. His minute ventilation of 30 x 250 = 7.5 L/min looks normal, but most of each small breath stays in the dead space. The lecture calls PaCO2 the mirror of alveolar ventilation: with too little, CO2 accumulates and PaCO2 rises.",
    "notes": [
     "7.5 L/min is his minute ventilation, which includes dead space. His alveolar ventilation is only 3 L/min, so PaCO2 rises.",
     "7.5 L/min is his minute ventilation, 30 x 250 mL. It includes the dead space, which never reaches the alveoli.",
     "",
     "The figure of 3 L/min is right, but it is well below the normal 5.25 L/min. Too little alveolar ventilation lets CO2 build up, so PaCO2 rises."
    ],
    "slides": [
     {
      "src": "files/slides/fa-respiratory/25.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 25
     },
     {
      "src": "files/slides/fa-respiratory/30.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 30
     },
     {
      "src": "files/slides/fa-respiratory/41.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 41
     },
     {
      "src": "files/slides/fa-respiratory/59.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 59
     }
    ],
    "answer": 2
   }
  ],
  "teach": true
 },
 {
  "id": "fa-v-shock-co2-gap",
  "subject": "firstaid",
  "lecs": [
   "fa-respiratory"
  ],
  "title": "Shock with a wide CO2 gap",
  "stem": "A 30-year-old woman arrives in shock with no clear cause: blood pressure 75/50 mmHg, heart rate 123/min, Glasgow Coma Scale 3 and distended jugular veins. Her pH is 6.82 and her lactate 13.1 mmol/L. Her PaCO2 is 83 mmHg while her end-tidal CO2 is only 20 mmHg.",
  "qs": [
   {
    "q": "What does the 63 mmHg gap between her PaCO2 and her end-tidal CO2 point to?",
    "options": [
     "Dead space: alveoli are ventilated but get no blood, so exhaled air holds little CO2",
     "A shunt: alveoli get blood but no air, so the blood passes through them without gas exchange",
     "A diffusion block: a thickened membrane slows CO2 transfer more than it slows O2",
     "Hypoventilation: too little air moves, so CO2 builds up equally in alveoli and blood"
    ],
    "why": "End-tidal CO2 is normally only 2 to 5 mmHg below PaCO2, and the lecture says the gap widens with dead space. When blood cannot reach ventilated alveoli, V/Q is infinite: those alveoli exhale air with almost no CO2, diluting the exhaled sample while CO2 accumulates in the blood. The lecture's example is pulmonary embolism, which with distended neck veins and shock also fits obstructive shock.",
    "notes": [
     "",
     "A shunt causes hypoxaemia that responds poorly to O2. It does not open a large gap between arterial and end-tidal CO2.",
     "CO2 diffuses about 20 times faster than O2, so a diffusion problem causes hypoxaemia first and spares CO2.",
     "Hypoventilation raises CO2 in alveoli and blood together, so end-tidal CO2 would rise with PaCO2 and the gap would stay small."
    ],
    "slides": [
     {
      "src": "files/slides/fa-respiratory/11.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 11
     },
     {
      "src": "files/slides/fa-respiratory/38.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 38
     },
     {
      "src": "files/slides/fa-respiratory/52.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 52
     },
     {
      "src": "files/slides/fa-respiratory/59.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 59
     },
     {
      "src": "files/slides/fa-cardiovascular-26/38.webp",
      "lec": "Cardiovascular function: shock",
      "n": 38
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "CO2 measurement for the early differential diagnosis of pulmonary embolism-related shock at the emergency department: A case series",
   "j": "Van Marcke C et al. Respiratory Medicine Case Reports, 2015",
   "pub": "Respiratory Medicine Case Reports, 2015",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4681977/"
  },
  "dx": "Massive pulmonary embolism confirmed by CT pulmonary angiography, in a series of patients with shock of unclear cause in whom a wide PaCO2 to end-tidal CO2 gradient pointed to embolism. She survived to 30 days."
 },
 {
  "id": "fa-v-anaemia-99",
  "subject": "firstaid",
  "lecs": [
   "fa-respiratory"
  ],
  "title": "Breathless with a saturation of 99%",
  "stem": "A 45-year-old woman has had two months of progressive fatigue, dizziness, palpitations and breathlessness on minimal activity, and two years of long, heavy periods. Her blood pressure is 96/50 mmHg, pulse 98/min, respiratory rate 21/min and SpO2 99% on room air. She is markedly pale with cold extremities, and her haemoglobin is 3.0 g/dL.",
  "qs": [
   {
    "q": "How can her SpO2 be 99% when her tissues are short of oxygen?",
    "options": [
     "Her curve has shifted left, so her haemoglobin holds on to its O2 in the tissues",
     "Her plasma carries less dissolved O2, and that is the main way O2 travels to the tissues",
     "Carbon monoxide is occupying her haemoglobin, and the oximeter reads it as oxyhaemoglobin",
     "SpO2 shows how saturated her haemoglobin is, not how much there is, so her O2 content is low"
    ],
    "why": "Pulse oximetry estimates the percentage of haemoglobin that is saturated. With a haemoglobin of 3.0 g/dL, nearly all of it can be saturated while the total oxygen content is tiny. The lecture's example is anaemia: Hb 7 g/dL halves O2 content while SpO2 stays at 99%. CaO2 = 1.34 x Hb x SaO2, so a low Hb lowers content and delivery. Hypoxaemia, a low PaO2, is not the same as hypoxia, low O2 in the tissues.",
    "notes": [
     "A left shift does make haemoglobin hold O2, but it is caused by alkalosis, a low body temperature or CO, none of which she has. Her cold hands come from poor perfusion. Her problem is too little haemoglobin.",
     "About 98% of O2 content is bound to haemoglobin. Dissolved O2 is a very small part, so it is not the main carrier.",
     "CO does make SpO2 falsely normal, but nothing in her story points to it. Her haemoglobin of 3.0 g/dL alone explains a low O2 content with a normal saturation.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-respiratory/39.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 39
     },
     {
      "src": "files/slides/fa-respiratory/42.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 42
     },
     {
      "src": "files/slides/fa-respiratory/52.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 52
     },
     {
      "src": "files/slides/fa-cardiovascular-26/19.webp",
      "lec": "Cardiovascular function: shock",
      "n": 19
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Iron Deficiency Anemia With a Life-Threatening Low Hemoglobin Level",
   "j": "Alateeq AM et al. Cureus, 2021",
   "pub": "Cureus, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8651153/"
  },
  "dx": "Severe iron deficiency anaemia from heavy menstrual bleeding caused by uterine fibroids. She received 4 units of packed red cells and IV iron, and later had a total hysterectomy."
 },
 {
  "id": "fa-v-preterm-grunting",
  "subject": "firstaid",
  "lecs": [
   "fa-respiratory"
  ],
  "title": "Grunting at 34 weeks",
  "stem": "A baby is born at 34 weeks by emergency caesarean section, weighing 1800 g, with Apgar scores of 4 at 1 minute and 6 at 5 minutes. Straight after birth the baby has tachypnoea, grunting, nasal flaring and retractions. The chest X-ray shows diffuse, bilateral, symmetrical granular opacities with air bronchograms, and the blood gas shows hypoxaemia with respiratory acidosis.",
  "qs": [
   {
    "q": "The baby is treated with CPAP and exogenous surfactant. What problem is the surfactant meant to correct?",
    "options": [
     "Narrowed airways in which halving the radius multiplies the resistance to airflow by sixteen",
     "A thickened alveolar surface membrane that slows the diffusion of CO2 more than that of O2",
     "High surface tension that collapses small alveoli at the end of expiration and lowers compliance",
     "Loss of elastic recoil, so the lungs fill easily but cannot empty and trap air in the alveoli"
    ],
    "why": "Surfactant, made by type II alveolar cells, lowers the surface tension of the fluid lining the alveoli. It raises compliance, lowers the work of breathing and keeps small alveoli open. Premature babies lack it, so alveoli collapse at end expiration, the stiff lungs are hard to inflate and blood passes collapsed alveoli without gas exchange. The lecture names this neonatal respiratory distress syndrome and gives surfactant as its treatment.",
    "notes": [
     "Small radius and high resistance describe asthma. Surfactant acts on the surface tension inside the alveoli, not on the bronchi.",
     "CO2 diffuses about 20 times faster than O2, so a diffusion problem spares CO2. Surfactant does not act on membrane thickness.",
     "",
     "Loss of recoil with high compliance and air trapping describes emphysema. Without surfactant compliance falls, the opposite."
    ],
    "slides": [
     {
      "src": "files/slides/fa-respiratory/14.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 14
     },
     {
      "src": "files/slides/fa-respiratory/18.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 18
     },
     {
      "src": "files/slides/fa-respiratory/19.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 19
     },
     {
      "src": "files/slides/fa-respiratory/24.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 24
     },
     {
      "src": "files/slides/fa-respiratory/32.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 32
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "The Effect of Physical Rehabilitation on Oro-Motor Stimulation, Manual Airway Clearance, Positioning, and Tactile Stimulation (PROMPT) on Neonates With Respiratory Distress Syndrome",
   "j": "Sharath HV et al. Cureus, 2024",
   "pub": "Cureus, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11326758/"
  },
  "dx": "Neonatal respiratory distress syndrome in a 34-week preterm baby, treated with CPAP and exogenous surfactant. The baby left the neonatal unit after 36 days. The report's rehabilitation programme is beyond the course."
 },
 {
  "id": "fa-v-spirometry-reversible",
  "subject": "firstaid",
  "lecs": [
   "fa-respiratory"
  ],
  "title": "Wheeze that comes and goes",
  "stem": "A 22-year-old woman has episodes of wheeze and breathlessness. Spirometry between episodes shows a reduced FEV1/FVC ratio. After an inhaled bronchodilator her FEV1 rises by 15% and by 300 mL.",
  "qs": [
   {
    "q": "What pattern does her spirometry show, and which disorder does it suggest?",
    "options": [
     "An obstructive pattern that is not reversible, as in emphysema",
     "A restrictive pattern from a stiff chest wall, as in obesity",
     "An obstructive pattern that is reversible, which suggests asthma",
     "A restrictive pattern with a low total lung capacity, as in fibrosis"
    ],
    "why": "A reduced FEV1/FVC ratio is the lecture's marker of obstruction. A bronchodilator response of at least 12% and at least 200 mL suggests reversibility, which points to asthma. Her rise of 15% and 300 mL passes both thresholds. Restriction is defined by a low TLC with a normal or high FEV1/FVC ratio.",
    "notes": [
     "Her FEV1 rose by 15% and 300 mL, above both the 12% and the 200 mL thresholds, so the obstruction is reversible.",
     "Chest wall restriction lowers TLC with a normal or raised FEV1/FVC ratio. Her ratio is low, which means obstruction.",
     "",
     "Restriction gives a low TLC with a normal or raised FEV1/FVC ratio. Her ratio is reduced, which means obstruction."
    ],
    "slides": [
     {
      "src": "files/slides/fa-respiratory/60.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 60
     },
     {
      "src": "files/slides/fa-respiratory/62.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 62
     },
     {
      "src": "files/slides/fa-respiratory/67.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 67
     }
    ],
    "answer": 2
   }
  ],
  "teach": true
 },
 {
  "id": "fa-v-tls-uric",
  "subject": "firstaid",
  "lecs": [
   "fa-renal"
  ],
  "title": "Lumps in the neck and little urine",
  "stem": "A 68-year-old farmer has had several months of fatigue, easy bruising and weight loss, with painless neck and armpit swellings for some weeks. For 48 hours he has had generalised weakness, confusion and a markedly reduced urine output. He has never had chemotherapy. His uric acid is 14.5 mg/dL, potassium 6.8 mmol/L, phosphate 8.5 mg/dL, creatinine 4.9 mg/dL and white cell count 148 x 10^9/L.",
  "qs": [
   {
    "q": "His uric acid is very high. How does the lecture say this injures the kidney, and which category of AKI results?",
    "options": [
     "Uric acid sets off allergic interstitial nephritis, an intrinsic AKI",
     "Uric acid crystals form inside the tubules, an intrinsic AKI",
     "Uric acid deposits in the glomeruli and inflames them, a glomerulonephritis",
     "Uric acid constricts the afferent arterioles, a prerenal AKI"
    ],
    "why": "Breakdown of a large mass of tumour cells releases uric acid, potassium and phosphate. The lecture lists uric acid crystals in the tubules from tumour lysis syndrome among the endogenous toxins of the tubulointerstitium, a cause of intrinsic AKI. His urinalysis showed no active sediment, and his renal ultrasound showed normal-sized kidneys with no hydronephrosis.",
    "notes": [
     "Allergic interstitial nephritis is a drug reaction. The lecture lists uric acid crystals separately, among the endogenous toxins.",
     "",
     "The lecture places uric acid crystals in the tubules, among the endogenous toxins of the tubulointerstitium, not in the glomeruli.",
     "Prerenal AKI comes from reduced actual or effective blood volume, with intact parenchyma. The lecture lists uric acid among the toxins that injure the tubules."
    ],
    "slides": [
     {
      "src": "files/slides/fa-renal/29.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 29
     },
     {
      "src": "files/slides/fa-renal/30.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 30
     },
     {
      "src": "files/slides/fa-renal/36.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 36
     },
     {
      "src": "files/slides/fa-renal/38.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 38
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Spontaneous Tumor Lysis Syndrome as the Initial Presentation of Chronic Lymphocytic Leukemia: A Case Report",
   "j": "Asfaw MD et al. Clinical Medicine Insights: Case Reports, 2026",
   "pub": "Clinical Medicine Insights: Case Reports, 2026",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13221598/"
  },
  "dx": "Spontaneous tumour lysis syndrome revealing previously undiagnosed chronic lymphocytic leukaemia, with acute kidney injury. He needed urgent haemodialysis on day 0, after which his potassium fell to 4.8 mmol/L and his urine output rose. His creatinine was 1.4 mg/dL at 6 weeks. Leukaemia and its treatment are beyond the course."
 },
 {
  "id": "fa-v-tls-dialysis",
  "subject": "firstaid",
  "lecs": [
   "fa-renal"
  ],
  "title": "Peaked T waves on day 0",
  "stem": "A 68-year-old man presents with confusion and a urine output of 0.2 mL/kg/hr, and is later found to have chronic lymphocytic leukaemia. His potassium is 6.8 mmol/L with peaked T waves on the ECG, corrected calcium 5.9 mg/dL, phosphate 8.5 mg/dL, bicarbonate 16 mmol/L, BUN 82 mg/dL and creatinine 4.9 mg/dL. He receives intravenous calcium gluconate, insulin with dextrose, nebulised salbutamol and isotonic fluids, but he stays oliguric and his uraemia worsens.",
  "qs": [
   {
    "q": "Which finding, by the lecture's indications, makes renal replacement therapy necessary in him?",
    "options": [
     "His hyperkalaemia with ECG changes, a severe electrolyte disorder",
     "Fluid overload, shown by his low urine output on isotonic fluids",
     "His bicarbonate of 16 mmol/L, a severe acid base disturbance",
     "A creatinine above 4 mg/dL, the threshold for stage 3 of KDIGO"
    ],
    "why": "The lecture gives four indications for renal replacement therapy: refractory fluid overload, uraemic pericarditis, severe electrolyte abnormalities and severe acid base disturbances. Hyperkalaemia is one of the immediate complications of AKI, and a potassium of 6.8 mmol/L with peaked T waves is a severe electrolyte abnormality. With his oliguria and uraemia persisting despite medical treatment, he needed dialysis. He was dialysed on day 0, and his potassium fell to 4.8 mmol/L.",
    "notes": [
     "",
     "Refractory fluid overload is an indication, but a low urine output is not overload. Nothing in the stem shows oedema or a wet chest.",
     "Acid base disturbances are on the list only when severe. A bicarbonate of 16 mmol/L is a metabolic acidosis, but it is not severe.",
     "A creatinine above 4 mg/dL places him in KDIGO stage 3, but the stage is not itself on the lecture's list of indications."
    ],
    "slides": [
     {
      "src": "files/slides/fa-renal/28.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 28
     },
     {
      "src": "files/slides/fa-renal/53.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 53
     },
     {
      "src": "files/slides/fa-renal/54.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 54
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Spontaneous Tumor Lysis Syndrome as the Initial Presentation of Chronic Lymphocytic Leukemia: A Case Report",
   "j": "Asfaw MD et al. Clinical Medicine Insights: Case Reports, 2026",
   "pub": "Clinical Medicine Insights: Case Reports, 2026",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13221598/"
  },
  "dx": "Spontaneous tumour lysis syndrome revealing previously undiagnosed chronic lymphocytic leukaemia, with acute kidney injury. He needed urgent haemodialysis on day 0, after which his potassium fell to 4.8 mmol/L and his urine output rose. His creatinine was 1.4 mg/dL at 6 weeks. Leukaemia and its treatment are beyond the course."
 },
 {
  "id": "fa-v-kidney-bean-stew",
  "subject": "firstaid",
  "lecs": [
   "fa-renal"
  ],
  "title": "A bean stew and a drowsy child",
  "stem": "An 8-year-old girl eats a home-cooked red kidney bean dish, and soon vomits several times and has watery diarrhoea. Within hours she is drowsy and unresponsive, and about 6 hours after the meal she arrives unconscious. Her blood pressure cannot be recorded, she needs brief CPR, and she is clinically oliguric. Her creatinine is 1.2 mg/dL and BUN 40 mg/dL, and urinalysis shows a specific gravity of 1.030 with no protein, blood or casts. She receives rapid saline boluses of 20 mL/kg. Her urine output is normal within 12 hours, and at 24 hours her creatinine is 0.5 mg/dL.",
  "qs": [
   {
    "q": "Why did her kidney function recover within a day?",
    "options": [
     "It was postrenal, urine held in the bladder of an unconscious child, released as she woke",
     "It was prerenal, with intact parenchyma, so restoring perfusion soon reversed it",
     "It was intrinsic, a toxin from the beans injuring her tubules, which fluids then repaired",
     "It was ischaemic acute tubular necrosis from her cardiac arrest, which fluids reversed"
    ],
    "why": "Vomiting and diarrhoea are GI losses that cause true hypovolaemia and kidney hypoperfusion, the most common cause of AKI. The lecture notes that in prerenal AKI the renal parenchyma is intact by definition, so it reverses rapidly once perfusion is restored. Her high BUN to creatinine ratio of about 33 and the absence of casts fit a dry patient with a prerenal picture. Her urine specific gravity of 1.030 supports this, which is beyond the course. The lecture also warns that severe, prolonged hypoperfusion can progress to acute tubular necrosis.",
    "notes": [
     "Nothing suggests a full bladder or an obstruction. She recovered with fluids alone, which fits low perfusion, not a blocked outflow.",
     "",
     "Tubular injury does not recover within a day, and her urine had no casts. Her story is fluid loss followed by fast recovery with fluids alone.",
     "Acute tubular necrosis is damage to the parenchyma, the stage prerenal AKI can reach if hypoperfusion is severe and prolonged. It does not reverse within a day, and it gives muddy brown casts, which she did not have."
    ],
    "slides": [
     {
      "src": "files/slides/fa-renal/27.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 27
     },
     {
      "src": "files/slides/fa-renal/31.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 31
     },
     {
      "src": "files/slides/fa-renal/32.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 32
     },
     {
      "src": "files/slides/fa-renal/41.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 41
     },
     {
      "src": "files/slides/fa-renal/52.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 52
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Severe red kidney beans toxicity in an 8-year-old girl: a rare case of hypovolemic shock and prerenal acute kidney injury",
   "j": "Haile AM et al. International Journal of Emergency Medicine, 2026",
   "pub": "the International Journal of Emergency Medicine, 2026",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12922287/"
  },
  "dx": "Red kidney bean toxicity with hypovolaemic shock and prerenal AKI. After brief CPR and saline boluses she recovered fully and went home on day 2. The bean toxin is beyond the course."
 },
 {
  "id": "fa-v-contrast-stents",
  "subject": "firstaid",
  "lecs": [
   "fa-renal"
  ],
  "title": "Five stents and a lot of contrast",
  "stem": "A 58-year-old woman with hypertension, type 2 diabetes and stage 3 chronic kidney disease has a baseline creatinine of 1.62 mg/dL. She receives saline hydration and has coronary angioplasty with five drug-eluting stents, using 280 mL of iodinated contrast. After the procedure her creatinine rises, reaching 3.69 mg/dL.",
  "qs": [
   {
    "q": "By the KDIGO creatinine criteria, what stage is her AKI, and how did the contrast cause it?",
    "options": [
     "Stage 3, from reduced renal perfusion with intact tubules",
     "Stage 3, from a toxic injury to the tubules",
     "Stage 2, from a toxic injury to the tubules",
     "Stage 2, from reduced renal perfusion with intact tubules"
    ],
    "why": "3.69 divided by 1.62 is about 2.3 times baseline, which falls in KDIGO stage 2 for creatinine, 2 to 2.9 times baseline. Stage 3 needs more than 3 times baseline or a creatinine above 4 mg/dL. The lecture lists IV radiocontrast agents among the drugs that cause tubular toxicity, an intrinsic AKI, and advises limiting them in high-risk patients.",
    "notes": [
     "Her rise is about 2.3 times baseline, so stage 2, and the lecture lists contrast as a tubular toxin rather than a cause of hypoperfusion.",
     "Contrast does injure the tubules, but 3.69 mg/dL is about 2.3 times her baseline and below 4 mg/dL, which is stage 2.",
     "",
     "Stage 2 is right, but the lecture lists radiocontrast among nephrotoxins that injure the tubules, an intrinsic AKI, not a prerenal one."
    ],
    "slides": [
     {
      "src": "files/slides/fa-renal/28.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 28
     },
     {
      "src": "files/slides/fa-renal/30.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 30
     },
     {
      "src": "files/slides/fa-renal/34.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 34
     },
     {
      "src": "files/slides/fa-renal/57.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 57
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Tolvaptan rescue contrast-induced acute kidney injury: A case report",
   "j": "Lee WC et al. Medicine, 2018",
   "pub": "Medicine (Baltimore), 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5944520"
  },
  "dx": "Contrast-induced acute kidney injury with oliguria, fluid overload and hyponatraemia after a five-stent PCI. Furosemide failed, tolvaptan restored the urine output, and her creatinine was 1.38 mg/dL at 12 days. Tolvaptan is beyond the course."
 },
 {
  "id": "fa-v-raas-bleed",
  "subject": "firstaid",
  "lecs": [
   "fa-renal"
  ],
  "title": "What the kidney does when you bleed",
  "stem": "A 30-year-old man loses a large volume of blood from a deep leg wound and his arterial pressure falls. His renal perfusion pressure falls with it.",
  "qs": [
   {
    "q": "His kidneys go on to retain sodium and water. How does his juxtaglomerular apparatus start this response?",
    "options": [
     "More NaCl reaches the macula densa, which signals the granular cells to release renin",
     "Less NaCl reaches the macula densa, which signals the granular cells to release renin",
     "More NaCl reaches the granular cells, which signal the macula densa to release renin",
     "Less NaCl reaches the granular cells, which signal the macula densa to release renin"
    ],
    "why": "A fall in renal perfusion pressure lowers the single nephron GFR and the filtered load of NaCl, so less reaches NKCC2 in the macula densa, which signals the granular cells to release renin. Sympathetic activity adds to the renin release. Angiotensin II constricts the renal arterioles and, with aldosterone and ADH, raises tubular reabsorption, so sodium and water excretion falls. The lecture uses haemorrhage as the model of prerenal AKI.",
    "notes": [
     "The macula densa and the granular cells have the right roles, but the signal is the reverse. A fall in perfusion pressure lowers the single nephron GFR and the filtered load, so less NaCl, not more, reaches NKCC2 in the macula densa, as slide 17 says.",
     "",
     "Both parts are wrong. A fall in perfusion pressure delivers less NaCl, and slide 15 has the macula densa sense it and the granular cells release renin.",
     "Less NaCl is right, but the roles are reversed. The macula densa senses the NaCl through NKCC2, and the granular cells release renin, as slide 15 says."
    ],
    "slides": [
     {
      "src": "files/slides/fa-renal/15.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 15
     },
     {
      "src": "files/slides/fa-renal/17.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 17
     },
     {
      "src": "files/slides/fa-renal/25.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 25
     },
     {
      "src": "files/slides/fa-renal/33.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 33
     }
    ],
    "answer": 1
   }
  ],
  "teach": true
 },
 {
  "id": "fa-v-bilateral-stones",
  "subject": "firstaid",
  "lecs": [
   "fa-renal"
  ],
  "title": "A swollen belly in a care home",
  "stem": "A 49-year-old man living in a care home, with a ventriculoperitoneal shunt and an old stroke, has 2 to 3 days of generalised abdominal pain with increasing distension. He has had two episodes of frank haematuria and has not opened his bowels for 2 days. His pH is 6.96 with a bicarbonate of 3.8 mmol/L, and his creatinine is 1639 µmol/L. CT shows hydronephrosis of both kidneys, with a stone blocking each ureter at the vesicoureteric junction.",
  "qs": [
   {
    "q": "Why did ureteric stones cause AKI in him, and what relieves it?",
    "options": [
     "Because a single blocked ureter is enough, and a Foley catheter in the bladder relieves it",
     "Because both sides are blocked, and nephrostomy tubes or ureteric stents relieve it",
     "Because a single blocked ureter is enough, and nephrostomy tubes or ureteric stents relieve it",
     "Because both sides are blocked, and a Foley catheter in the bladder relieves it"
    ],
    "why": "The lecture says ureteric obstruction causes AKI only if the block is bilateral, or unilateral in a patient with a single working kidney or CKD. With both ureters blocked, the kidneys behind them cannot drain, so this is postrenal AKI. The lecture relieves postrenal AKI with a Foley catheter, nephrostomy tubes or a stent. A Foley catheter drains only the bladder, so stones at the lower end of each ureter need nephrostomy tubes or stents that drain the kidneys above them. He had bilateral nephrostomies, then ureteric stents.",
    "notes": [
     "The lecture says ureteric obstruction causes AKI only if it is bilateral, or unilateral with a solitary functioning kidney or CKD. And a Foley catheter drains only the bladder, below the stones.",
     "",
     "The relief is right, but the lecture says ureteric obstruction causes AKI only if it is bilateral, or unilateral in a patient with a solitary functioning kidney or CKD.",
     "The bilateral block is right, but a Foley catheter drains the bladder, which lies below the stones at the vesicoureteric junctions. The kidneys above them still cannot drain."
    ],
    "slides": [
     {
      "src": "files/slides/fa-renal/38.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 38
     },
     {
      "src": "files/slides/fa-renal/39.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 39
     },
     {
      "src": "files/slides/fa-renal/40.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 40
     },
     {
      "src": "files/slides/fa-renal/52.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 52
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Bilateral ureteric stones: an unusual cause of acute kidney injury",
   "j": "Sumner D et al. BMJ Case Reports, 2016",
   "pub": "BMJ Case Reports, 2016",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4823542/"
  },
  "dx": "Stage 3 AKI from bilateral obstructing ureteric stones, at first mistaken for large bowel obstruction. He had bilateral nephrostomies and haemofiltration, then ureteric stents, and his creatinine returned to baseline."
 }
]);
