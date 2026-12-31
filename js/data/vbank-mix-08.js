/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "mix08-aqueduct-diplopia",
  "subject": "anat3",
  "lecs": [
   "anat3-ventricles",
   "fa-neural"
  ],
  "title": "Double vision in a teenager",
  "stem": "A 16-year-old girl with no relevant medical history has had double vision for one week. Visual acuity is 20/20 in the right eye and 20/25 in the left. She has a mild esotropia at near, neither eye abducts fully, and both optic discs are swollen, with enlarged blind spots on visual field testing. MRI shows marked dilatation of the lateral and third ventricles, a fourth ventricle that is not dilated, and indistinct cerebral sulci.",
  "qs": [
   {
    "q": "Where is the flow of cerebrospinal fluid blocked, and which change in her vital signs would warn that the rising pressure has begun to compress the brainstem?",
    "options": [
     "In the cerebral aqueduct, and a rising blood pressure with a racing pulse and fast regular breathing",
     "At the foramina of Magendie and Luschka, and a rising blood pressure with a racing pulse and fast regular breathing",
     "At the foramina of Magendie and Luschka, and a rising blood pressure with a slowing pulse and irregular breathing",
     "In the cerebral aqueduct, and a rising blood pressure with a slowing pulse and irregular breathing"
    ],
    "why": "From the ventricles lecture: CSF made in the lateral ventricles passes through the foramina of Monro into the third ventricle, then through the cerebral aqueduct in the midbrain into the fourth ventricle, which empties through the foramina of Magendie and Luschka. Large lateral and third ventricles with a normal fourth ventricle put the block in the aqueduct, which the lecture names as a common site of obstruction in non communicating hydrocephalus. From the neural function lecture: papilledema and an abducens palsy are the eye signs of raised intracranial pressure, and the Cushing triad, a high blood pressure with bradycardia and irregular respiration, is the sign of brainstem compression. The report found a membrane closing the aqueduct, treated by endoscopic third ventriculostomy.",
    "notes": [
     "The aqueduct half is right, but the neural function lecture gives the Cushing triad as high blood pressure with bradycardia and irregular respiration, not a fast pulse with fast regular breathing.",
     "Neither half fits: a block at the outlets would dilate the fourth ventricle as well, and the Cushing triad brings a slow pulse with irregular breathing.",
     "A block at the outlets of the fourth ventricle would dilate the fourth ventricle too, since CSF enters it through the aqueduct before leaving by these foramina. Here the fourth ventricle is normal.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ventricles/24.webp",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 24
     },
     {
      "src": "files/slides/anat3-ventricles/28.webp",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 28
     },
     {
      "src": "files/slides/anat3-ventricles/34.webp",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 34
     },
     {
      "src": "files/slides/anat3-ventricles/48.webp",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 48
     },
     {
      "src": "files/slides/fa-neural-26/37.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 37
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "A Case of Aqueductal Stenosis with Bilateral Papilledema and Abducens Nerve Palsies without Headache",
   "j": "Nakata D et al. Case Reports in Ophthalmology, 2024",
   "pub": "Case Reports in Ophthalmology, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11842021/"
  },
  "dx": "Obstructive hydrocephalus from a membrane occluding the cerebral aqueduct, presenting with bilateral papilledema and abducens palsies without headache. Endoscopic third ventriculostomy relieved the diplopia and the papilledema."
 },
 {
  "id": "mix08-mca-swelling",
  "subject": "anat3",
  "lecs": [
   "anat3-blood-supply-cns",
   "fa-neural"
  ],
  "title": "Worse on day five after a stroke",
  "stem": "A previously healthy 14-year-old girl lost consciousness for about 45 minutes and then developed weakness of her right side. She has a right hemiplegia with absent light touch sensation on the right, and MRI shows an acute infarct involving the left insula, without haemorrhage. On day 5 she develops a worsening headache and vomiting, then becomes unresponsive with unequal pupils, and CT shows severe swelling of the infarct with a midline shift.",
  "qs": [
   {
    "q": "Which artery supplies the infarcted region, and which type of brain edema does the neural function lecture attribute to this cause?",
    "options": [
     "The left middle cerebral artery, and vasogenic edema, as a leaking blood brain barrier lets plasma into the tissue",
     "The left anterior cerebral artery, and vasogenic edema, as a leaking blood brain barrier lets plasma into the tissue",
     "The left anterior cerebral artery, and cytotoxic edema, as failing sodium potassium pumps let water into the cells",
     "The left middle cerebral artery, and cytotoxic edema, as failing sodium potassium pumps let water into the cells"
    ],
    "why": "From the blood supply of the CNS lecture: the middle cerebral artery runs in the lateral fissure on the insula and supplies the insula and the lateral surface of the hemisphere, with the face and upper limb areas, while the anterior cerebral artery supplies the medial surface with the leg and foot areas. From the neural function lecture: cytotoxic edema follows a loss of energy that stops the sodium potassium pump, so sodium and then water enter the cells, and cerebral ischemia heads its list of causes. The lecture keeps vasogenic edema for a leaking blood brain barrier and lists tumours, brain injury, infection and inflammation as its causes. Beyond the course: after a few days an infarct also damages the barrier, which adds vasogenic fluid to the swelling.",
    "notes": [
     "The artery is right, but the neural function lecture links ischemia to cytotoxic edema. It lists vasogenic edema for tumours, injury, infection and inflammation.",
     "Neither half fits: the insula is middle cerebral territory, and the lecture links ischemia to cytotoxic, not vasogenic, edema.",
     "The anterior cerebral artery supplies the medial surface with the leg area. The insula and the face and arm areas belong to the middle cerebral artery.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/16.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 16
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/40.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 40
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
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Decompressive Hemicraniectomy and Favorable Outcome in a Pediatric Patient with Malignant Middle Cerebral Artery Infarction",
   "j": "Barrientos R et al. Case Reports in Pediatrics, 2022",
   "pub": "Case Reports in Pediatrics, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9489348/"
  },
  "dx": "Malignant left middle cerebral artery infarction from an M1 occlusion, with edema, midline shift, uncal and subfalcine herniation on day 5. Emergency decompressive hemicraniectomy led to a good recovery."
 },
 {
  "id": "mix08-vertebral-hypoventilation",
  "subject": "anat3",
  "lecs": [
   "anat3-blood-supply-cns",
   "fa-respiratory"
  ],
  "title": "Apnoeas after an aneurysm operation",
  "stem": "A 62-year-old woman has an intracranial aneurysm clipped. During surgery, bleeding leads to a cardiac arrest, and the left vertebral artery has to be sacrificed. Afterwards she has left ptosis and miosis and left-sided ataxia, and MRI shows new lesions in the left inferior cerebellum and the medulla. She stays on the ventilator because of prolonged apnoeas, mostly during sleep. Asleep on the same ventilator settings she does not start her own breaths and her PaCO2 reaches 76 mmHg, while awake her PaCO2 is normal.",
  "qs": [
   {
    "q": "Which artery's territory explains these lesions, and what would the A-a oxygen gradient show while her PaCO2 is high?",
    "options": [
     "The posterior inferior cerebellar artery, and an A-a gradient that stays normal",
     "The anterior inferior cerebellar artery, and an A-a gradient that is widened",
     "The posterior inferior cerebellar artery, and an A-a gradient that is widened",
     "The anterior inferior cerebellar artery, and an A-a gradient that stays normal"
    ],
    "why": "From the blood supply of the CNS lecture: each vertebral artery gives off the posterior inferior cerebellar artery and medullary arteries before the two vertebrals unite at the pontomedullary junction to form the basilar artery, whose branches include the anterior inferior cerebellar artery. Losing the left vertebral artery leaves the basilar artery fed by the right one, but removes the left PICA and medullary branches, which fits lesions of the left inferior cerebellum and medulla. From the respiratory function lecture: a depressed respiratory centre lowers alveolar ventilation, so PaCO2 rises while the A-a gradient stays normal. A widened gradient points instead to V/Q mismatch, shunt or a diffusion problem in the lungs.",
    "notes": [
     "",
     "Neither half fits: the lost vessel feeds the posterior inferior cerebellar artery, and failed drive gives a normal A-a gradient.",
     "The artery is right, but the respiratory function lecture keeps a normal A-a gradient for hypoventilation from failed drive. A widened gradient means a problem of gas exchange in the lungs.",
     "The anterior inferior cerebellar artery comes from the basilar artery, which the right vertebral artery still feeds. The vertebral artery itself gives the posterior inferior cerebellar and medullary arteries."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/23.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 23
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/24.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 24
     },
     {
      "src": "files/slides/fa-respiratory/30.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 30
     },
     {
      "src": "files/slides/fa-respiratory/44.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 44
     },
     {
      "src": "files/slides/fa-respiratory/56.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 56
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Central Hypoventilation: A Rare Complication of Wallenberg Syndrome",
   "j": "Sivakumar K et al. Case Reports in Neurological Medicine, 2018",
   "pub": "Case Reports in Neurological Medicine, 2018",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5884277/"
  },
  "dx": "Left lateral medullary infarction in the posterior inferior cerebellar artery territory after clipping of a PICA aneurysm with sacrifice of the left vertebral artery, causing central hypoventilation during sleep. Breathing recovered gradually without a diaphragm pacemaker."
 },
 {
  "id": "mix08-ligature-storm",
  "subject": "anat3",
  "lecs": [
   "anat3-thyroid",
   "fa-endocrine"
  ],
  "title": "Fever and a racing heart after a neck injury",
  "stem": "A 19-year-old woman is found pulseless after hanging by a scarf for up to 10 minutes. Circulation returns after 10 minutes of CPR and one shock, and she is cooled to 33°C for 24 hours. She has tachycardia and hypertension that persist despite the cooling, sedation and paralysis, and after rewarming she develops severe agitation and hyperthermia. Her anterior neck is reddened, with no proptosis and no palpable goitre. TSH is below 0.01 mIU/L, and on day 14 her free T4 is 54.4 pmol/L, with a normal range of 10 to 25. CT shows a diffusely enlarged thyroid with a markedly thickened isthmus, consistent with trauma.",
  "qs": [
   {
    "q": "Which part of the airway lies directly behind the injured isthmus, and which drug in the endocrine lecture's plan for this crisis is given to block conversion of T4 to T3 in the tissues?",
    "options": [
     "The cricoid cartilage and 1st tracheal ring, and dexamethasone",
     "The 2nd to 4th tracheal rings, and dexamethasone",
     "The cricoid cartilage and 1st tracheal ring, and iodine",
     "The 2nd to 4th tracheal rings, and iodine"
    ],
    "why": "From the thyroid lecture: the posterior surface of the isthmus covers the 2nd, 3rd and 4th tracheal rings and is tied to the trachea by the ligament of Berry, while the lateral lobes, not the isthmus, reach up to the cricoid. From the endocrine function lecture: trauma, especially neck trauma, is a precipitant of thyroid storm, and the critical plan uses beta blockade for the peripheral effects, propylthiouracil or methimazole against synthesis, dexamethasone to prevent peripheral conversion of T4 to T3, and iodine to inhibit hormone release. The report treated her with propranolol and methimazole.",
    "notes": [
     "The thyroid lecture places the isthmus over the 2nd to 4th tracheal rings. The cricoid lies higher and is covered by the lateral lobes.",
     "",
     "Neither half fits: the isthmus covers the 2nd to 4th rings, and iodine blocks release rather than conversion.",
     "The airway half is right, but the endocrine lecture gives iodine to inhibit release of hormone from the gland. Dexamethasone is the drug it lists against peripheral conversion of T4 to T3."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-thyroid/27.webp",
      "lec": "Anatomy of the thyroid gland",
      "n": 27
     },
     {
      "src": "files/slides/anat3-thyroid/28.webp",
      "lec": "Anatomy of the thyroid gland",
      "n": 28
     },
     {
      "src": "files/slides/fa-endocrine/40.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 40
     },
     {
      "src": "files/slides/fa-endocrine/42.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 42
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Thyroid storm following suicide attempt by hanging",
   "j": "Shrum JM, Byers B, Parhar K. BMJ Case Reports, 2014",
   "pub": "BMJ Case Reports, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4091303/"
  },
  "dx": "Thyroid storm from traumatic thyroiditis after a hanging injury to the neck, with negative TSH receptor antibodies. Propranolol and methimazole controlled it, and she recovered neurologically."
 },
 {
  "id": "mix08-otogenic-abscess",
  "subject": "anat3",
  "lecs": [
   "anat3-ear-1",
   "fa-neural"
  ],
  "title": "Years of ear discharge, then headache",
  "stem": "A 55-year-old man has had discharge from his right ear for six years. For one month he has had right-sided hearing loss and headache. The right ear canal is congested, with a large amount of pus near the eardrum. CT shows an area of low density in the right middle ear and mastoid, defects of the ossicles, and a thin, less continuous wall of the right middle ear cavity and posterior wall of the mastoid. MRI shows a lesion in the right temporal lobe with a low-signal centre surrounded by high signal.",
  "qs": [
   {
    "q": "Through which structure did the infection most likely pass from the middle ear into the cranial cavity, and what type of edema does the neural function lecture link to a lesion of this kind?",
    "options": [
     "Through the tegmen tympani, and vasogenic edema from a leaking, damaged blood brain barrier",
     "Through the aditus ad antrum, and cytotoxic edema from failing sodium potassium pumps",
     "Through the tegmen tympani, and cytotoxic edema from failing sodium potassium pumps",
     "Through the aditus ad antrum, and vasogenic edema from a leaking, damaged blood brain barrier"
    ],
    "why": "From the ear lecture: the roof of the tympanic cavity, the tegmen tympani, is a thin plate of bone that separates the cavity from the middle cranial fossa, while the aditus ad antrum, in the posterior wall, connects the cavity with the mastoid antrum and air cells. Beyond these slides: the temporal lobe rests in the middle cranial fossa, so a temporal lobe abscess points to spread through the thinned tegmen tympani. From the neural function lecture: vasogenic edema comes from an abnormally permeable blood brain barrier, with plasma ultrafiltrate collecting in the extracellular spaces, and infection is one of its listed causes, while brain abscess is listed among the causes of raised intracranial pressure. The report drained the abscess and then performed a modified radical mastoidectomy.",
    "notes": [
     "",
     "Neither half fits: the aditus leads back into the mastoid while the tegmen tympani borders the middle cranial fossa, and infection causes vasogenic rather than cytotoxic edema.",
     "The route is right, but the neural function lecture lists infection among the causes of vasogenic edema. It links cytotoxic edema to ischemia, trauma and haemorrhage.",
     "The ear lecture has the aditus ad antrum joining the tympanic cavity to the mastoid antrum and air cells, not to the cranial cavity. The tegmen tympani is the thin roof that separates the cavity from the middle cranial fossa."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ear-1/41.webp",
      "lec": "Anatomy of the ear, part 1: external and middle ear",
      "n": 41
     },
     {
      "src": "files/slides/anat3-ear-1/43.webp",
      "lec": "Anatomy of the ear, part 1: external and middle ear",
      "n": 43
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
      "src": "files/slides/fa-neural-26/34.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 34
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Potential otogenic complications caused by cholesteatoma of the contralateral ear in patients with otogenic abscess secondary to middle ear cholesteatoma of one ear: A case report",
   "j": "Zhang L et al. World Journal of Clinical Cases, 2022",
   "pub": "World Journal of Clinical Cases, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9561596/"
  },
  "dx": "Right temporal lobe abscess secondary to right middle ear cholesteatoma, treated by abscess drainage and modified radical mastoidectomy. A cholesteatoma of the other ear later needed the same operation."
 },
 {
  "id": "mix08-dental-abscess",
  "subject": "anat3",
  "lecs": [
   "anat3-skull-tutorial",
   "fa-neural"
  ],
  "title": "Trismus, fever and drowsiness",
  "stem": "A 53-year-old woman has been treated for two weeks for headache and trismus without improvement. On her first hospital day her temperature is 38.9°C and then rises to 39.3°C, and she becomes drowsy. Her upper right second molar shows severe alveolar bone loss, with chronic periodontitis of the right posterior maxilla. CT shows a 1.5 by 1.5 cm perforation of the right sphenoid bone, and MRI shows a 1.3 by 1.8 cm encapsulated lesion with irregular edema in the right temporal lobe.",
  "qs": [
   {
    "q": "Which part of the sphenoid did the infection most likely cross to reach this lobe, and which intracranial contents does the neural function lecture say shift first to make room for the growing lesion?",
    "options": [
     "The lesser wing, and the cerebrospinal fluid and arterial blood",
     "The greater wing, and the cerebrospinal fluid and arterial blood",
     "The lesser wing, and the cerebrospinal fluid and venous blood",
     "The greater wing, and the cerebrospinal fluid and venous blood"
    ],
    "why": "From the skull tutorial: the anterior cranial fossa is bounded behind by the lesser wings of the sphenoid, while the middle, spheno-temporal, fossa is formed laterally by the greater wings of the sphenoid and the squamous temporal bones. Beyond these slides: the temporal lobe rests in the middle cranial fossa, so an abscess there points to spread through the greater wing. From the neural function lecture: in the fixed volume of the skull, CSF and the venous blood have the greatest ability to change their volume and compensate for a mass, and only when they are exhausted does the pressure climb steeply. The report drained the abscess through a decompressive craniotomy and later removed the tooth.",
    "notes": [
     "Neither half fits: the temporal lobe lies in the middle fossa formed by the greater wing, and the lecture names venous rather than arterial blood.",
     "The bone is right, but the neural function lecture names CSF and the venous blood, not the arterial blood, as the volumes that shift first to compensate.",
     "The skull tutorial puts the lesser wing at the back edge of the anterior cranial fossa. The middle cranial fossa, which holds the temporal lobe, is formed laterally by the greater wing.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-skull-tutorial/12.webp",
      "lec": "Neuroanatomy tutorial: osteology of the skull",
      "n": 12
     },
     {
      "src": "files/slides/fa-neural-26/17.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 17
     },
     {
      "src": "files/slides/fa-neural-26/24.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 24
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Brain abscess due to odontogenic infection: a case report",
   "j": "Park SY et al. Journal of the Korean Association of Oral and Maxillofacial Surgeons, 2014",
   "pub": "Journal of the Korean Association of Oral and Maxillofacial Surgeons, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4095813/"
  },
  "dx": "Right temporal lobe abscess from an odontogenic infection of the upper right second molar, spreading through a perforation of the sphenoid bone. It was treated with craniotomy and aspiration, antibiotics and extraction, without neurological sequelae."
 }
]);
