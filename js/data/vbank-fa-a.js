/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "fa-v-steak-restaurant",
  "subject": "firstaid",
  "lecs": [
   "fa-protection"
  ],
  "title": "A restaurant meal that went wrong",
  "stem": "An 84-year-old man shows signs of choking while eating at a restaurant. A bystander gives him abdominal thrusts several times without success, and his family later say more than ten thrusts were given while he was seated. When the ambulance crew arrives he is unresponsive.",
  "qs": [
   {
    "q": "Once a choking victim like him becomes unconscious, what does the lecture tell the rescuer to do?",
    "options": [
     "Keep giving abdominal thrusts with him seated until the food comes out",
     "Lay him down and start CPR, as a blocked airway ends in hypoxic arrest",
     "Sweep deep into his throat with two fingers to hook out the hidden food",
     "Turn him into the recovery position so the food can drain from his mouth"
    ],
    "why": "The lecture splits choking by severity: an ineffective cough means severe obstruction, treated with back blows and abdominal thrusts while the victim is conscious, and with CPR once he is unconscious. Failure to relieve a complete obstruction leads to hypoxia-induced cardiac arrest, which is where this man ended up. In the report the crew found him unresponsive, apnoeic and pulseless, and CPR brought back a pulse after two minutes.",
    "notes": [
     "Abdominal thrusts are for the conscious victim with a severe obstruction. The lecture's algorithm switches to CPR once he is unconscious.",
     "",
     "The lecture sweeps only visible material, with care not to force it deeper. A blind deep sweep can push the food farther in.",
     "The recovery position is for an unconscious victim who is still breathing adequately. The lecture's choking algorithm sends the unconscious victim with a severe obstruction straight to CPR."
    ],
    "slides": [
     {
      "src": "files/slides/fa-protection/38.webp",
      "lec": "Protection and alert",
      "n": 38
     },
     {
      "src": "files/slides/fa-protection/40.webp",
      "lec": "Protection and alert",
      "n": 40
     },
     {
      "src": "files/slides/fa-protection/41.webp",
      "lec": "Protection and alert",
      "n": 41
     },
     {
      "src": "files/slides/fa-protection/22.webp",
      "lec": "Protection and alert",
      "n": 22
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Food Particle Aspiration Associated with Hemorrhagic Shock: A Diagnostic Dilemma",
   "j": "Tashtoush B et al. Case Reports in Emergency Medicine, 2015",
   "pub": "Case Reports in Emergency Medicine, 2015",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4452298"
  },
  "dx": "Complete airway obstruction by a piece of steak lodged in the distal trachea and right main bronchus, with cardiac arrest, removed by rigid bronchoscopy. The abdominal thrusts caused a liver laceration with a subcapsular haematoma and haemorrhagic shock, managed with blood products. He was discharged to rehabilitation three weeks later."
 },
 {
  "id": "fa-v-manure-pit",
  "subject": "firstaid",
  "lecs": [
   "fa-protection"
  ],
  "title": "Two men and a drained pit",
  "stem": "On a warm spring day, a 52-year-old farmer climbs into an underground manure pit at a swine facility. The pit has been drained. He quickly loses consciousness. A 23-year-old man working with him goes for help, and the emergency number is called.",
  "qs": [
   {
    "q": "The younger man now stands at the edge of the pit. What should he do, according to the lecture?",
    "options": [
     "Stay out and fan fresh air into the pit, then go in once it smells clear",
     "Stay out and wait for rescuers with protective breathing equipment",
     "Climb in at once, holding his breath, and drag the farmer out quickly",
     "Climb in with a wet cloth over his mouth and nose to filter the fumes"
    ],
    "why": "The rescuer's first priority is the safety of himself, his team and the victim, and he must not rush in before looking for hazards. A confined space with dangerous fumes is on the lecture's list of hazards, and a man who collapses quickly inside one points to such a hazard. He cannot remove that danger himself, so he protects himself and waits for equipped rescuers. In the report the younger man went back in, also lost consciousness, and both men died of anoxic brain injury.",
    "notes": [
     "A smell is no guide to whether the fumes are gone, and fanning does not make the space safe. The lecture asks the rescuer to eliminate a danger before acting, and he cannot.",
     "",
     "Holding his breath does not make the space safe. He would become a second victim, which is what happened in the report.",
     "A wet cloth does not make the air in the pit breathable. He would become a second victim, which is what happened in the report."
    ],
    "slides": [
     {
      "src": "files/slides/fa-protection/07.webp",
      "lec": "Protection and alert",
      "n": 7
     },
     {
      "src": "files/slides/fa-protection/08.webp",
      "lec": "Protection and alert",
      "n": 8
     },
     {
      "src": "files/slides/fa-protection/10.webp",
      "lec": "Protection and alert",
      "n": 10
     },
     {
      "src": "files/slides/fa-protection/11.webp",
      "lec": "Protection and alert",
      "n": 11
     },
     {
      "src": "files/slides/fa-protection/06.webp",
      "lec": "Protection and alert",
      "n": 6
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Manure pit injuries: Rare, deadly, and preventable",
   "j": "Hallam DM et al. Journal of Emergencies, Trauma, and Shock, 2012",
   "pub": "the Journal of Emergencies, Trauma, and Shock, 2012",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3440894"
  },
  "dx": "Loss of consciousness in an underground manure pit, consistent with toxic gas inhalation, in both the worker and the man who went in to rescue him. Both developed anoxic brain injury and died, on hospital days 4 and 14. Manure gases such as hydrogen sulfide are beyond the course."
 },
 {
  "id": "fa-v-loose-bridge",
  "subject": "firstaid",
  "lecs": [
   "fa-protection"
  ],
  "title": "A dental bridge slips while eating",
  "stem": "An 83-year-old woman with Alzheimer disease lives in a long-term care hospital. Her dental bridge dislodges while she is eating, and a doctor at the facility tries to remove it and fails. She is not cyanotic, does not complain of dyspnoea, and has no stridor or suprasternal retraction. She can communicate in whispers, and her SpO2 is 95%.",
  "qs": [
   {
    "q": "How does the lecture classify her airway obstruction, and what should the first aider do while help is coming?",
    "options": [
     "Partial obstruction, so give back blows and then abdominal thrusts",
     "Complete obstruction, so give back blows and then abdominal thrusts",
     "Partial obstruction, so encourage her to cough and monitor her closely",
     "Complete obstruction, so encourage her to cough and monitor her closely"
    ],
    "why": "A victim who can phonate or cough has a partial obstruction, and if air exchange is adequate the lecture says to encourage forceful coughing and monitor closely. She whispers, is not cyanosed and has a normal saturation, so air is still moving. Back blows and thrusts belong to the severe obstruction with an ineffective cough, in which the victim cannot speak, breathe or cough.",
    "notes": [
     "Back blows and abdominal thrusts are for a severe obstruction with an ineffective cough. She can still whisper and move air.",
     "Complete obstruction means she could not speak, exchange air or cough. She communicates in whispers with a saturation of 95%.",
     "",
     "Coughing and monitoring are right for her, but because her obstruction is partial. A complete obstruction would need back blows and thrusts."
    ],
    "slides": [
     {
      "src": "files/slides/fa-protection/37.webp",
      "lec": "Protection and alert",
      "n": 37
     },
     {
      "src": "files/slides/fa-protection/39.webp",
      "lec": "Protection and alert",
      "n": 39
     },
     {
      "src": "files/slides/fa-protection/40.webp",
      "lec": "Protection and alert",
      "n": 40
     },
     {
      "src": "files/slides/fa-protection/21.webp",
      "lec": "Protection and alert",
      "n": 21
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Dislocated dental bridge covering the larynx: usefulness of tracheal tube guides under video-assisted laryngoscopy for induction of general anesthesia, thus avoiding tracheostomy",
   "j": "Hidaka H et al. Head & Face Medicine, 2014",
   "pub": "Head & Face Medicine, 2014",
   "u": "https://head-face-med.biomedcentral.com/articles/10.1186/1746-160X-10-23"
  },
  "dx": "A dislodged dental bridge lying over the supraglottic larynx, a partial upper airway obstruction. It was removed through the mouth under general anaesthesia after awake video laryngoscopic intubation, and she recovered without dyspnoea or dysphagia. The airway techniques are beyond the course."
 },
 {
  "id": "fa-v-roadside-airway",
  "subject": "firstaid",
  "lecs": [
   "fa-protection"
  ],
  "title": "A high-speed motorcycle crash",
  "stem": "A 31-year-old man is brought in after a high-speed motorcycle collision. He is tachycardic and hypotensive, with a Glasgow Coma Scale score of 11.",
  "qs": [
   {
    "q": "At the scene, how does the lecture's first aid algorithm have a first responder position him while his airway and breathing are checked?",
    "options": [
     "Turn him onto his side in the recovery position so that his airway stays clear",
     "Sit him up so that he can breathe more easily and protect his own airway",
     "Roll him onto his side while a second rescuer holds his head in line with his body",
     "Keep him lying on his back and hold his head and neck still with both hands"
    ],
    "why": "A road traffic accident is one of the mechanisms that should make you suspect a cervical spine injury. For the airway, the lecture says to consider a cervical spine injury after major trauma, not to move the person unless the place is unsafe, and to restrict spinal motion. Its first aid algorithm then splits on signs of trauma: without them the person goes into the recovery position, and with them the rescuer considers manual cervical stabilisation and keeps the person supine. Beyond the course: if his airway needs opening, the jaw thrust is preferred after a possible neck injury because it does not tilt the head back.",
    "notes": [
     "The lecture's algorithm uses the recovery position when there are no signs of trauma. With trauma it keeps the person supine with manual cervical stabilisation.",
     "Sitting him up moves the spine, and the lecture says not to move a trauma victim unless the scene is unsafe. With trauma it keeps the person supine.",
     "Holding the head in line does not change the algorithm: with signs of trauma the person stays supine, and the lecture says not to move him unless the place is unsafe.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-protection/19.webp",
      "lec": "Protection and alert",
      "n": 19
     },
     {
      "src": "files/slides/fa-protection/20.webp",
      "lec": "Protection and alert",
      "n": 20
     },
     {
      "src": "files/slides/fa-trauma-burns/06.webp",
      "lec": "Trauma injuries and burns",
      "n": 6
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Open Book Pelvic Fracture",
   "j": "Assaf S, Ghanem G. Journal of Education and Teaching in Emergency Medicine, 2017",
   "pub": "the Journal of Education and Teaching in Emergency Medicine, 2017",
   "u": "https://jetem.org/open_book_pelvic_fracture/"
  },
  "dx": "Open book pelvic fracture with pubic symphysis dislocation and sacroiliac diastasis after a high-speed motorcycle collision. A pelvic binder improved the widening of the symphysis, and he later had fixation of the posterior ring and of the symphysis."
 },
 {
  "id": "fa-v-river-rescue",
  "subject": "firstaid",
  "lecs": [
   "fa-protection"
  ],
  "title": "Pulled from the river",
  "stem": "A 13-year-old boy dives headfirst into a shallow river and strikes a rock in about 1.5 m of water. He cannot move his limbs, and his friends pull him out of the water. He never loses consciousness.",
  "qs": [
   {
    "q": "A possible neck injury was present when his friends moved him. How does the lecture judge their decision?",
    "options": [
     "Right, because the lecture moves a trauma victim only when the place he is in is unsafe",
     "Right, because any trauma victim should be moved promptly to where he can be examined",
     "Wrong, because a suspected neck injury means he should never be moved before help arrives",
     "Wrong, because he should have been moved only once a collar was fitted to his neck"
    ],
    "why": "Diving into shallow water is a mechanism that should make you suspect a cervical spine injury, so movement must be kept to a minimum. But the lecture says not to move the person unless they are in an unsafe situation, and rising or fast water and submersion are on its list of hazards. A boy who cannot move his limbs in water would drown, so taking him out was justified.",
    "notes": [
     "",
     "The lecture says the opposite for trauma: do not move the person unless they are in an unsafe situation.",
     "The lecture does not forbid all movement. It says not to move the person unless the situation is unsafe, and water that can submerge him is such a hazard.",
     "Waiting for a collar would have left a boy who could not move his limbs in the water. The unsafe place is the reason to move him."
    ],
    "slides": [
     {
      "src": "files/slides/fa-protection/20.webp",
      "lec": "Protection and alert",
      "n": 20
     },
     {
      "src": "files/slides/fa-protection/10.webp",
      "lec": "Protection and alert",
      "n": 10
     },
     {
      "src": "files/slides/fa-trauma-burns/06.webp",
      "lec": "Trauma injuries and burns",
      "n": 6
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Bilateral Cervical Facet Dislocation Due to Catastrophic Shallow Water Diving: A Case Report",
   "j": "Norisyam Y et al. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10722344/"
  },
  "dx": "Bilateral C4/C5 facet dislocation with cord oedema and spinal shock after diving into shallow water, evolving to an incomplete central cord syndrome. After traction and C4 to C7 fusion he walked independently at six months. Spinal shock and cord syndromes are beyond the course."
 },
 {
  "id": "fa-v-infant-silent",
  "subject": "firstaid",
  "lecs": [
   "fa-protection"
  ],
  "title": "A baby who goes silent at lunch",
  "stem": "An 8-month-old girl is eating small pieces of food in her high chair when she suddenly stops making any sound. She cannot cry or cough, her lips are turning blue, and she is still awake and looking at her mother.",
  "qs": [
   {
    "q": "Which technique does the lecture teach her mother to use?",
    "options": [
     "Face down along her forearm with the head lower, five back blows, then five abdominal thrusts",
     "Face down along her forearm with the head lower, five back blows, then five chest thrusts",
     "Upright on her lap with the head higher, five back blows, then five chest thrusts",
     "Upright on her lap with the head higher, five back blows, then five abdominal thrusts"
    ],
    "why": "An infant who cannot cry or cough and is turning blue has a severe obstruction, with signs of hypoxia, and she is still conscious. For an infant the lecture places her face down on the rescuer's forearm with the head lower than the body and supported, gives five quick back blows, then turns her over and gives five quick chest thrusts.",
    "notes": [
     "The infant position is right, but the lecture turns the infant over for chest thrusts, not abdominal thrusts.",
     "",
     "Chest thrusts are right, but the lecture places the infant face down with the head lower than the body, so gravity helps.",
     "The lecture places the infant face down with the head lower, and it uses chest thrusts, not abdominal thrusts, in an infant."
    ],
    "slides": [
     {
      "src": "files/slides/fa-protection/44.webp",
      "lec": "Protection and alert",
      "n": 44
     },
     {
      "src": "files/slides/fa-protection/39.webp",
      "lec": "Protection and alert",
      "n": 39
     },
     {
      "src": "files/slides/fa-protection/21.webp",
      "lec": "Protection and alert",
      "n": 21
     }
    ],
    "answer": 1
   }
  ],
  "teach": true
 },
 {
  "id": "fa-v-new-year-gasps",
  "subject": "firstaid",
  "lecs": [
   "fa-cardiac-arrest"
  ],
  "title": "Gasping on New Year's night",
  "stem": "At about 01:48 on New Year's night, a 49-year-old man at home says he can no longer feel his heartbeat, then loses consciousness in front of his wife. His wife reports that his breathing stopped at once, with no other sign of life. She calls the emergency number and starts chest compressions. For most of the next 26 minutes he gasps and moans between her compressions.",
  "qs": [
   {
    "q": "How should she interpret the gasping, and what should she do?",
    "options": [
     "It is agonal breathing, so she should stop compressions and check his pulse for a minute",
     "It shows his airway is open, so she should switch to giving rescue breaths",
     "It is normal breathing coming back, so she should stop and place him on his side",
     "It is agonal breathing, a sign of cardiac arrest, so she should keep compressing"
    ],
    "why": "Slow, irregular gasping is agonal breathing, and the lecture counts it, with other abnormal patterns, as a sign of cardiac arrest. CPR continues until the person becomes responsive or normal breathing returns, and gasping is neither. In the report the gasping stopped twice and came back when compressions resumed.",
    "notes": [
     "Agonal breathing is right, but it means arrest, so compressions continue with as few interruptions as possible. The pulse check is for health care providers and lasts no more than 10 seconds.",
     "Gasping is a sign of arrest, so he needs chest compressions. Rescue breaths without compressions do not circulate blood.",
     "Gasping and moaning are abnormal breathing, not normal breathing. The recovery position is for an unconscious victim who breathes adequately.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-cardiac-arrest/11.webp",
      "lec": "Cardiac arrest",
      "n": 11
     },
     {
      "src": "files/slides/fa-cardiac-arrest/13.webp",
      "lec": "Cardiac arrest",
      "n": 13
     },
     {
      "src": "files/slides/fa-cardiac-arrest/14.webp",
      "lec": "Cardiac arrest",
      "n": 14
     },
     {
      "src": "files/slides/fa-protection/18.webp",
      "lec": "Protection and alert",
      "n": 18
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Favourable outcome after 26 minutes of 'Compression only' resuscitation: a case report",
   "j": "Steen-Hansen JE. Scandinavian Journal of Trauma, Resuscitation and Emergency Medicine, 2010",
   "pub": "the Scandinavian Journal of Trauma, Resuscitation and Emergency Medicine, 2010",
   "u": "https://sjtrem.biomedcentral.com/articles/10.1186/1757-7241-18-19"
  },
  "dx": "Ventricular fibrillation from an ST elevation myocardial infarction. His wife, helped for a time by his mother-in-law, gave 26 minutes of dispatcher-guided compression-only CPR, then family gave standard CPR until the ambulance arrived. After four shocks, circulation returned at 49 minutes and he recovered without apparent brain damage."
 },
 {
  "id": "fa-v-mountain-wife",
  "subject": "firstaid",
  "lecs": [
   "fa-cardiac-arrest"
  ],
  "title": "A remote house at night",
  "stem": "A 49-year-old man collapses at home in a remote mountain area, about 21 km from the nearest ambulance station, on snowy, icy roads. He loses consciousness in front of his wife, with no breathing and no other sign of life, and she calls the emergency number.",
  "qs": [
   {
    "q": "For a rescuer who has not been trained to give rescue breaths, what does the lecture tell her to do until help arrives?",
    "options": [
     "Compress in cycles of 30, with a 10-second pause to check his breathing after each one",
     "Give continuous chest compressions at 100 to 120 a minute, with as few pauses as possible",
     "Compress at 60 to 80 a minute, so that she can keep going until the crew arrives",
     "Wait for the dispatcher to confirm cardiac arrest before she starts touching him"
    ],
    "why": "An unresponsive person with absent or abnormal breathing is in cardiac arrest, so CPR starts at once. The lecture gives 30 compressions to 2 breaths for those trained to give breaths, and continuous chest compressions for anyone unable or unwilling to ventilate, at 100 to 120 a minute with as few interruptions as possible. In the report she and, for a time, his mother-in-law gave 26 minutes of compression-only CPR guided by the dispatcher, and he recovered without apparent brain damage.",
    "notes": [
     "The lecture asks for as few interruptions as possible. Continuous compressions have no pauses for breathing checks.",
     "",
     "The lecture sets the rate at 100 to 120 a minute. Slower compressions move less blood.",
     "The lecture says that if there is any doubt she should assume cardiac arrest and start CPR. The call-taker can help her, but she does not wait for a confirmation before she starts compressions."
    ],
    "slides": [
     {
      "src": "files/slides/fa-cardiac-arrest/22.webp",
      "lec": "Cardiac arrest",
      "n": 22
     },
     {
      "src": "files/slides/fa-cardiac-arrest/14.webp",
      "lec": "Cardiac arrest",
      "n": 14
     },
     {
      "src": "files/slides/fa-cardiac-arrest/13.webp",
      "lec": "Cardiac arrest",
      "n": 13
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Favourable outcome after 26 minutes of 'Compression only' resuscitation: a case report",
   "j": "Steen-Hansen JE. Scandinavian Journal of Trauma, Resuscitation and Emergency Medicine, 2010",
   "pub": "the Scandinavian Journal of Trauma, Resuscitation and Emergency Medicine, 2010",
   "u": "https://sjtrem.biomedcentral.com/articles/10.1186/1757-7241-18-19"
  },
  "dx": "Ventricular fibrillation from an ST elevation myocardial infarction. His wife, helped for a time by his mother-in-law, gave 26 minutes of dispatcher-guided compression-only CPR, then family gave standard CPR until the ambulance arrived. After four shocks, circulation returned at 49 minutes and he recovered without apparent brain damage."
 },
 {
  "id": "fa-v-basketball-shock",
  "subject": "firstaid",
  "lecs": [
   "fa-cardiac-arrest"
  ],
  "title": "Collapse on the basketball court",
  "stem": "An 18-year-old varsity basketball player collapses while playing. Emergency technicians arrive within 10 minutes. He is defibrillated, and his circulation returns.",
  "qs": [
   {
    "q": "Which rhythm did the shock treat, and which causes does the lecture name as the most common in young athletes like him?",
    "options": [
     "Asystole or pulseless electrical activity, and coronary artery disease from atherosclerosis",
     "Ventricular fibrillation or pulseless VT, and hypertrophic cardiomyopathy or an anomalous coronary origin",
     "Ventricular fibrillation or pulseless VT, and coronary artery disease from atherosclerosis",
     "Asystole or pulseless electrical activity, and hypertrophic cardiomyopathy or an anomalous coronary origin"
    ],
    "why": "The AED shocks only ventricular fibrillation and pulseless ventricular tachycardia, while asystole and pulseless electrical activity are treated by CPR alone. For causes, the lecture gives hypertrophic cardiomyopathy and an anomalous origin of the coronary arteries as the most common causes of sudden cardiac arrest in young athletes in the US. His imaging showed both: apical hypertrophic cardiomyopathy and an anomalous right coronary artery.",
    "notes": [
     "Asystole and pulseless electrical activity are not shocked, and coronary artery disease is the leading cause in the elderly.",
     "",
     "The rhythm is right, but the lecture gives coronary artery disease as the most common cause in the elderly, not in young athletes.",
     "Asystole and pulseless electrical activity are non-shockable rhythms. He was defibrillated, and a shock is given only for a shockable rhythm."
    ],
    "slides": [
     {
      "src": "files/slides/fa-cardiac-arrest/06.webp",
      "lec": "Cardiac arrest",
      "n": 6
     },
     {
      "src": "files/slides/fa-cardiac-arrest/26.webp",
      "lec": "Cardiac arrest",
      "n": 26
     },
     {
      "src": "files/slides/fa-cardiac-arrest/27.webp",
      "lec": "Cardiac arrest",
      "n": 27
     },
     {
      "src": "files/slides/fa-cardiac-arrest/02.webp",
      "lec": "Cardiac arrest",
      "n": 2
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Multimodal Imaging after Sudden Cardiac Arrest in an 18-Year-Old Athlete",
   "j": "Afari ME et al. Texas Heart Institute Journal, 2015",
   "pub": "the Texas Heart Institute Journal, 2015",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4665282"
  },
  "dx": "Ventricular fibrillation arrest during basketball, from apical hypertrophic cardiomyopathy with an anomalous origin of the right coronary artery. He recovered without neurological deficit and received an implantable defibrillator, which is beyond the course."
 },
 {
  "id": "fa-v-airport-flatline",
  "subject": "firstaid",
  "lecs": [
   "fa-cardiac-arrest"
  ],
  "title": "Collapse at the airport",
  "stem": "A 44-year-old woman goes into cardiac arrest at an airport. Bystanders give CPR for about 10 minutes before the emergency team arrives. Her husband says she has a history of arrhythmias of an unknown type, and that she had been advised to get an implantable defibrillator. The first rhythm recorded is asystole.",
  "qs": [
   {
    "q": "The analysis shows asystole. What does the lecture's algorithm call for next?",
    "options": [
     "Repeated shocks until the line moves, with CPR given between the shocks",
     "No shock, then CPR for 2 minutes and a new rhythm check",
     "No shock, then stop CPR, since asystole means she cannot be saved",
     "One shock at once, then CPR for 2 minutes before the next check"
    ],
    "why": "The lecture splits rhythms into shockable ones, ventricular fibrillation and pulseless ventricular tachycardia, and non-shockable ones, asystole and pulseless electrical activity. For asystole or pulseless electrical activity the algorithm goes straight to CPR for 2 minutes, and the rhythm is checked again every 2 minutes. In the report she received no shock, and after 14 minutes of CPR in total she survived and made a complete neurological recovery.",
    "notes": [
     "Asystole is non-shockable, so it is never treated by shocks. The algorithm gives CPR during 2 minutes.",
     "",
     "The lecture does not stop CPR for asystole. It gives 2 minutes of CPR and rechecks the rhythm, and she survived.",
     "A shock followed by 2 minutes of CPR is the path for ventricular fibrillation or pulseless VT. Asystole is non-shockable."
    ],
    "slides": [
     {
      "src": "files/slides/fa-cardiac-arrest/26.webp",
      "lec": "Cardiac arrest",
      "n": 26
     },
     {
      "src": "files/slides/fa-cardiac-arrest/27.webp",
      "lec": "Cardiac arrest",
      "n": 27
     },
     {
      "src": "files/slides/fa-cardiac-arrest/28.webp",
      "lec": "Cardiac arrest",
      "n": 28
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Reversible hypoxic-ischemic encephalopathy post prolonged out-of-hospital cardiac arrest: A case series",
   "j": "Ata F et al. Clinical Case Reports, 2021",
   "pub": "Clinical Case Reports, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7981696"
  },
  "dx": "Out-of-hospital cardiac arrest with asystole as the first rhythm and no shock, case 3 of the series. She had hypoxic ischaemic encephalopathy on MRI but made a complete neurological recovery by day 80. The cause of the arrest was never found."
 },
 {
  "id": "fa-v-sleeping-seizure",
  "subject": "firstaid",
  "lecs": [
   "fa-cardiac-arrest"
  ],
  "title": "A seizure in her sleep",
  "stem": "A 42-year-old woman was earlier diagnosed with epilepsy after an episode of loss of consciousness, upward eye-rolling and arm convulsions. One night, during sleep, she has a witnessed grand mal seizure lasting six minutes, during which she is unresponsive.",
  "qs": [
   {
    "q": "For the person who finds her during such an episode, what does the lecture teach?",
    "options": [
     "Seizure-like movements can occur at the onset of a cardiac arrest, so the rescuer presses on the chest at once",
     "Seizure-like movements point to epilepsy, so once they stop the rescuer turns her onto her side to sleep it off",
     "Seizure-like movements can occur at the onset of a cardiac arrest, so once they stop the rescuer checks breathing",
     "Seizure-like movements point to epilepsy, so the rescuer waits for them to pass before calling for help"
    ],
    "why": "The lecture warns that a short period of seizure-like activity may occur at the onset of cardiac arrest, and that once it stops you assess breathing. Anyone unresponsive with abnormal breathing is assumed to be in cardiac arrest, and in doubt you start CPR. Her event monitor recorded six minutes of polymorphic ventricular tachycardia during this episode, and a bystander gave CPR.",
    "notes": [
     "The lecture assesses breathing once the seizure-like activity stops, then starts CPR if breathing is absent or abnormal.",
     "Turning her on her side without checking breathing misses an arrest. The lecture says to assess breathing once the movements stop.",
     "",
     "The lecture says to call the emergency number without delay for anyone who is unresponsive. Waiting delays both the call and CPR."
    ],
    "slides": [
     {
      "src": "files/slides/fa-cardiac-arrest/13.webp",
      "lec": "Cardiac arrest",
      "n": 13
     },
     {
      "src": "files/slides/fa-cardiac-arrest/11.webp",
      "lec": "Cardiac arrest",
      "n": 11
     },
     {
      "src": "files/slides/fa-cardiac-arrest/08.webp",
      "lec": "Cardiac arrest",
      "n": 8
     },
     {
      "src": "files/slides/fa-cardiac-arrest/09.webp",
      "lec": "Cardiac arrest",
      "n": 9
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Sudden death in a patient with long QT syndrome presenting with an epileptic phenotype",
   "j": "Sharma E et al. Annals of Noninvasive Electrocardiology, 2020",
   "pub": "the Annals of Noninvasive Electrocardiology, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7679841"
  },
  "dx": "Long QT syndrome type 1, first misdiagnosed as epilepsy. Her event monitor recorded six minutes of polymorphic ventricular tachycardia during the witnessed seizure, and she received an implantable defibrillator. Long QT syndrome is beyond the course."
 },
 {
  "id": "fa-v-soft-bed",
  "subject": "firstaid",
  "lecs": [
   "fa-cardiac-arrest"
  ],
  "title": "Compressions on a soft bed",
  "stem": "A 60-year-old man collapses onto his bed at home. His son finds him unresponsive with slow, irregular gasps, and calls the emergency number. The son kneels beside him on the soft mattress and starts pressing on the middle of his chest, but each push sinks only about 2 to 3 cm.",
  "qs": [
   {
    "q": "What does the lecture tell the son to change?",
    "options": [
     "Move him onto the floor and keep compressing about 2 to 3 cm deep, as now",
     "Keep him on the bed and compress at least 5 cm but not more than 6 cm deep",
     "Move him onto the floor and compress at least 5 cm but not more than 6 cm deep",
     "Keep him on the bed and keep compressing about 2 to 3 cm deep, as now"
    ],
    "why": "Slow, irregular gasping in an unresponsive person is agonal breathing, so he is in cardiac arrest and needs high-quality compressions. The lecture asks for compressions on the lower half of the sternum, at least 5 cm but not more than 6 cm deep, at 100 to 120 a minute, on a firm surface whenever feasible. A soft mattress absorbs much of each push.",
    "notes": [
     "A firm surface is right, but 2 to 3 cm is too shallow. The lecture asks for at least 5 cm.",
     "The depth target is right, but the lecture asks for a firm surface whenever feasible, and a soft mattress absorbs the push.",
     "",
     "Both are wrong. The lecture asks for a firm surface and a depth of at least 5 cm but not more than 6 cm."
    ],
    "slides": [
     {
      "src": "files/slides/fa-cardiac-arrest/14.webp",
      "lec": "Cardiac arrest",
      "n": 14
     },
     {
      "src": "files/slides/fa-cardiac-arrest/11.webp",
      "lec": "Cardiac arrest",
      "n": 11
     },
     {
      "src": "files/slides/fa-cardiac-arrest/16.webp",
      "lec": "Cardiac arrest",
      "n": 16
     }
    ],
    "answer": 2
   }
  ],
  "teach": true
 },
 {
  "id": "fa-v-ward-pulse",
  "subject": "firstaid",
  "lecs": [
   "fa-cardiac-arrest"
  ],
  "title": "A patient slumped in the waiting room",
  "stem": "A nurse finds a 70-year-old man slumped in a hospital waiting room. He does not respond when she taps his shoulders and calls him, and he is taking slow, irregular gasps. She shouts for help and feels for his carotid pulse, but she cannot be sure she feels one.",
  "qs": [
   {
    "q": "What does the lecture tell her to do?",
    "options": [
     "Turn him into the recovery position, since he is still taking breaths on his own",
     "Give two rescue breaths first, then feel the pulse again before starting compressions",
     "Keep feeling for a full minute, since a weak pulse is easily missed in the neck",
     "Feel for no more than 10 seconds, and start CPR if no definite pulse is found"
    ],
    "why": "An unresponsive person with abnormal breathing, such as agonal gasps, is assumed to be in cardiac arrest. Health care providers may check the pulse, but for no more than 10 seconds, and they presume cardiac arrest if no definite pulse is detected. If there is any doubt, the lecture says to assume arrest and start CPR.",
    "notes": [
     "His gasps are agonal breathing, a sign of cardiac arrest. The recovery position is for someone breathing normally.",
     "The lecture does not delay compressions for breaths. A rescuer gives 30 compressions first, then 2 breaths.",
     "A minute without compressions costs blood flow to the brain. The lecture limits the pulse check to 10 seconds.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-cardiac-arrest/12.webp",
      "lec": "Cardiac arrest",
      "n": 12
     },
     {
      "src": "files/slides/fa-cardiac-arrest/11.webp",
      "lec": "Cardiac arrest",
      "n": 11
     },
     {
      "src": "files/slides/fa-cardiac-arrest/13.webp",
      "lec": "Cardiac arrest",
      "n": 13
     },
     {
      "src": "files/slides/fa-cardiac-arrest/08.webp",
      "lec": "Cardiac arrest",
      "n": 8
     }
    ],
    "answer": 3
   }
  ],
  "teach": true
 },
 {
  "id": "fa-v-fall-day-four",
  "subject": "firstaid",
  "lecs": [
   "fa-bleeding"
  ],
  "title": "Four days after slipping",
  "stem": "A 53-year-old man slips on the floor and lands on his back. Over the next few days he has worsening sharp pain in the epigastrium, left upper abdomen and back, which his local doctor puts down to gastritis. On the fourth day his systolic blood pressure is 50 to 60 mmHg, his heart rate is 130 a minute, and his consciousness is deteriorating. His abdomen is rigid, with a fixed, non-pulsating mass.",
  "qs": [
   {
    "q": "His doctor saw no bleeding, but the lecture asks you to consider internal bleeding too. From what loss of blood volume does the lecture warn that a victim might suffer from shock?",
    "options": [
     "A loss of more than 40% of the blood volume",
     "A loss of more than half of the blood volume",
     "A loss of more than 25% of the blood volume",
     "A loss of more than 10% of the blood volume"
    ],
    "why": "His low systolic pressure, fast pulse and failing consciousness are signs of shock, although no bleeding could be seen. The lecture's bleeding check asks you to consider internal as well as external bleeding, and warns that a victim who has lost more than 25% of the blood volume might suffer from shock. At surgery he had a huge retroperitoneal blood collection and needed 15 units of blood.",
    "notes": [
     "The lecture warns of shock from a loss of more than 25% of the blood volume. A loss of more than 40% is well past that point.",
     "The lecture warns of shock from a loss of more than 25% of the blood volume, well before half is lost.",
     "",
     "The lecture puts the threshold at a loss of more than 25% of the blood volume. Smaller losses are not where it warns of shock."
    ],
    "slides": [
     {
      "src": "files/slides/fa-bleeding/04.webp",
      "lec": "Bleeding",
      "n": 4
     },
     {
      "src": "files/slides/fa-trauma-burns/05.webp",
      "lec": "Trauma injuries and burns",
      "n": 5
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Delayed presentation of shock due to retroperitoneal hemorrhage following a fall",
   "j": "Naguib NNN. Journal of Emergencies, Trauma, and Shock, 2009",
   "pub": "the Journal of Emergencies, Trauma, and Shock, 2009",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2700595/"
  },
  "dx": "Haemorrhagic shock from a large retroperitoneal haematoma, thought to come from a ruptured lumbar artery after a fall. He needed 15 units of blood and damage control surgery."
 },
 {
  "id": "fa-v-steak-pressure",
  "subject": "firstaid",
  "lecs": [
   "fa-protection"
  ],
  "title": "Thrusts that do not work",
  "stem": "An 84-year-old man shows signs of choking while eating at a restaurant. He cannot stand, so a bystander gives him abdominal thrusts while he is seated. Several attempts fail to dislodge the food, and his family later say more than ten thrusts were given.",
  "qs": [
   {
    "q": "Suppose that, while he is still conscious and the thrusts are failing, his cough is ineffective. What does the lecture's choking algorithm have the rescuer do?",
    "options": [
     "Keep giving abdominal thrusts, with no back blows, until the object comes out",
     "Lay him on the floor and start CPR, since the thrusts have failed to clear the airway",
     "Stop the thrusts and sweep deep into his throat with two fingers to hook the food out",
     "Alternate five back blows with five abdominal thrusts until the object comes out"
    ],
    "why": "An ineffective cough marks a severe obstruction, and he is still conscious. For that, the lecture's algorithm gives 5 back blows and 5 abdominal thrusts, and the back blows go between the shoulder blades, more effective with the victim bent forward. Current guidance gives the same cycle of up to 5 back blows and up to 5 abdominal thrusts. In the report the ambulance crew found him unresponsive, apnoeic and pulseless.",
    "notes": [
     "The algorithm does not repeat thrusts without back blows. It alternates 5 back blows with 5 abdominal thrusts.",
     "The algorithm starts CPR when a severe obstruction leaves the person unconscious. While he is still conscious it gives 5 back blows and 5 abdominal thrusts.",
     "The lecture removes only visible material, with care not to force it deeper. A blind deep sweep can push the food farther in.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-protection/40.webp",
      "lec": "Protection and alert",
      "n": 40
     },
     {
      "src": "files/slides/fa-protection/41.webp",
      "lec": "Protection and alert",
      "n": 41
     },
     {
      "src": "files/slides/fa-protection/42.webp",
      "lec": "Protection and alert",
      "n": 42
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Food Particle Aspiration Associated with Hemorrhagic Shock: A Diagnostic Dilemma",
   "j": "Tashtoush B et al. Case Reports in Emergency Medicine, 2015",
   "pub": "Case Reports in Emergency Medicine, 2015",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4452298"
  },
  "dx": "Complete airway obstruction by a piece of steak lodged in the distal trachea and right main bronchus, with cardiac arrest, removed by rigid bronchoscopy. The abdominal thrusts caused a liver laceration with a subcapsular haematoma and haemorrhagic shock, managed with blood products. He was discharged to rehabilitation three weeks later."
 },
 {
  "id": "fa-v-tourniquet-clock",
  "subject": "firstaid",
  "lecs": [
   "fa-bleeding"
  ],
  "title": "A gunshot wound far from a hospital",
  "stem": "A 38-year-old man is shot in the left thigh at 8:15 pm in a small, remote village. By 8:30 pm the clinic nurse has two improvised tourniquets in place, a leather belt and a seatbelt, and the bleeding has stopped. His transfer is long: he reaches the community hospital at 6:00 am and arrives at the trauma centre by air at 1:00 pm, where the leg is cold, cyanotic and pulseless.",
  "qs": [
   {
    "q": "Which detail does the lecture ask the nurse to record when she applies the tourniquet?",
    "options": [
     "The time the bleeding stopped, so every team knows when the dressing can come off",
     "The time of the injury, so every team knows how long he bled before the band went on",
     "The time it should come off, so the next team knows when to remove it",
     "The time it was applied, so every team knows how long the limb has gone without flow"
    ],
    "why": "A tourniquet stops all blood flow beyond it, so the limb below is without blood for as long as it stays on. The lecture asks you to note the time the tourniquet was applied. His tourniquets stayed on for more than 17 hours, and he lost the leg above the knee. Beyond the course: current guidance, such as the American Red Cross, leaves the tourniquet in place once it is on and never has the first aider loosen it, unlike the lecture's slide on loosening it after 60 minutes: https://www.redcross.org/take-a-class/resources/articles/how-to-apply-a-tourniquet.",
    "notes": [
     "The lecture records the time of application. The bleeding stopping shows the band is tight enough, and it is not the time the lecture asks you to note.",
     "The lecture asks for the time the tourniquet was applied, not the time of the injury. The limb is without flow from the moment the band goes on.",
     "The lecture asks for the time of application, not a removal time. It loosens the band at the end of 60 minutes only when care is more than an hour away, counted from that time.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-bleeding/12.webp",
      "lec": "Bleeding",
      "n": 12
     },
     {
      "src": "files/slides/fa-bleeding/10.webp",
      "lec": "Bleeding",
      "n": 10
     },
     {
      "src": "files/slides/fa-bleeding/11.webp",
      "lec": "Bleeding",
      "n": 11
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Prolonged prehospital tourniquet placement associated with severe complications: a case report",
   "j": "Malo C et al. Canadian Journal of Emergency Medicine, 2015",
   "pub": "the Canadian Journal of Emergency Medicine, 2015",
   "u": "https://doi.org/10.1017/cem.2014.44"
  },
  "dx": "Massive limb haemorrhage from a gunshot wound controlled by improvised tourniquets left in place for more than 17 hours, leading to an above-knee amputation and rhabdomyolysis treated with haemofiltration."
 },
 {
  "id": "fa-v-open-book",
  "subject": "firstaid",
  "lecs": [
   "fa-bleeding"
  ],
  "title": "A pelvis that will not hold",
  "stem": "A 31-year-old man arrives after a high-speed motorcycle collision. He is tachycardic and hypotensive, with a Glasgow Coma Scale score of 11. A pelvic X-ray shows an open book deformity, with dislocation of the pubic symphysis and widening of both sacroiliac joints.",
  "qs": [
   {
    "q": "If only a bed sheet were at hand, how does the lecture tell the team to apply an improvised pelvic sling?",
    "options": [
     "Empty his pockets and take off his belt, then centre the sheet under the waist at the iliac crests",
     "Empty his pockets and take off his belt, then centre the sheet under the greater trochanters",
     "Leave his belt in place to add pressure, then centre the sheet under the greater trochanters",
     "Leave his belt in place to add pressure, then centre the sheet under the waist at the iliac crests"
    ],
    "why": "An open pelvis can bleed heavily, and his pulse and pressure show shock, so the pelvis is closed with a sling. The lecture first removes objects from the pockets and any belt, so the sheet does not press them into the pelvis. The sheet is slid under the buttocks, centred under the greater trochanters, crossed over the front and tightened. In the report a binder improved the widened symphysis.",
    "notes": [
     "Clearing the pockets and belt is right, but the lecture centres the sling on the greater trochanters, the bony prominences of the hips.",
     "",
     "The greater trochanters are right, but the lecture removes the belt so that it is not pressed against the pelvis.",
     "The lecture removes the belt and centres the sling on the greater trochanters, not at the waist."
    ],
    "slides": [
     {
      "src": "files/slides/fa-bleeding/15.webp",
      "lec": "Bleeding",
      "n": 15
     },
     {
      "src": "files/slides/fa-bleeding/16.webp",
      "lec": "Bleeding",
      "n": 16
     },
     {
      "src": "files/slides/fa-trauma-burns/17.webp",
      "lec": "Trauma injuries and burns",
      "n": 17
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Open Book Pelvic Fracture",
   "j": "Assaf S, Ghanem G. Journal of Education and Teaching in Emergency Medicine, 2017",
   "pub": "the Journal of Education and Teaching in Emergency Medicine, 2017",
   "u": "https://jetem.org/open_book_pelvic_fracture/"
  },
  "dx": "Open book pelvic fracture with pubic symphysis dislocation and sacroiliac diastasis after a high-speed motorcycle collision. A pelvic binder improved the widening of the symphysis, and he later had fixation of the posterior ring and of the symphysis."
 },
 {
  "id": "fa-v-belt-seatbelt",
  "subject": "firstaid",
  "lecs": [
   "fa-bleeding"
  ],
  "title": "A belt, then a seatbelt",
  "stem": "A 38-year-old man is shot in the left thigh in a small, remote village. The clinic nurse applies compression and then a dressing. On a physician's advice by phone, she places a leather belt as a tourniquet above the wound, and when that fails she adds a seatbelt, and the bleeding stops.",
  "qs": [
   {
    "q": "Which property makes a belt or a seatbelt usable as an improvised tourniquet, according to the lecture?",
    "options": [
     "They are narrow and stiff, so the pressure is focused on the artery",
     "They are thick and padded, so they can be tied straight over the wound",
     "They are long and smooth, so one turn holds without a knot or a stick",
     "They are flat and do not stretch, so they press without cutting the skin"
    ],
    "why": "The lecture asks for a firm bandage, belt or strap that will not stretch, wide and flat to prevent crushing the tissue, and forbids wire, rope or anything that cuts the skin. The lecture wraps the band snugly several times as close above the wound as possible, and tightens it with a stick tied into a second overhand knot. Current guidance, such as the American Red Cross, applies a tourniquet first for life-threatening limb bleeding, about 5 to 7.5 cm above the wound, and the first aider never loosens it: https://www.redcross.org/take-a-class/resources/articles/how-to-apply-a-tourniquet.",
    "notes": [
     "The lecture wants wide material, 7.5 to 10 cm, to prevent crushing the tissue. A narrow, focused band can cut the skin.",
     "The lecture places the tourniquet close above the wound, not on it.",
     "The lecture wraps the band several times and tightens it with a stick tied into an overhand knot.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-bleeding/11.webp",
      "lec": "Bleeding",
      "n": 11
     },
     {
      "src": "files/slides/fa-bleeding/12.webp",
      "lec": "Bleeding",
      "n": 12
     },
     {
      "src": "files/slides/fa-bleeding/10.webp",
      "lec": "Bleeding",
      "n": 10
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Prolonged prehospital tourniquet placement associated with severe complications: a case report",
   "j": "Malo C et al. Canadian Journal of Emergency Medicine, 2015",
   "pub": "the Canadian Journal of Emergency Medicine, 2015",
   "u": "https://doi.org/10.1017/cem.2014.44"
  },
  "dx": "Massive limb haemorrhage from a gunshot wound controlled by improvised tourniquets left in place for more than 17 hours, leading to an above-knee amputation and rhabdomyolysis treated with haemofiltration."
 },
 {
  "id": "fa-v-winter-jacket",
  "subject": "firstaid",
  "lecs": [
   "fa-bleeding"
  ],
  "title": "No blood on the front",
  "stem": "A 30-year-old motorcyclist lies on his back on the road after a crash. He wears a winter jacket. He is pale and sweaty with a fast pulse, but no blood is visible on his clothing or his face.",
  "qs": [
   {
    "q": "What does the lecture's bleeding check ask the rescuer to do next?",
    "options": [
     "Conclude that the bleeding is probably internal, since no blood can be seen",
     "Open or feel inside his jacket and check underneath him for signs of bleeding",
     "Treat him for shock first and look for the bleeding once help has arrived",
     "Leave his jacket closed until help arrives, since handling may harm his spine"
    ],
    "why": "Pallor, sweating and a fast pulse after a crash suggest blood loss, so the source must be found. The lecture says to check carefully for profuse bleeding, to feel inside any bulky clothing and to check underneath the patient, since blood can be hidden in clothing or under the body. It also asks you to consider internal bleeding as well as external.",
    "notes": [
     "Internal bleeding must be considered too, but the lecture asks you to feel inside bulky clothing and check underneath the patient before ruling out external bleeding.",
     "",
     "Shock care matters, but the lecture asks you to look for life-threatening bleeding without delay, feeling inside bulky clothing and checking underneath the patient.",
     "The lecture keeps movement of the neck to a minimum, but it still asks you to check for life-threatening bleeding, feeling inside bulky clothing, as part of the primary survey."
    ],
    "slides": [
     {
      "src": "files/slides/fa-bleeding/05.webp",
      "lec": "Bleeding",
      "n": 5
     },
     {
      "src": "files/slides/fa-bleeding/04.webp",
      "lec": "Bleeding",
      "n": 4
     },
     {
      "src": "files/slides/fa-protection/17.webp",
      "lec": "Protection and alert",
      "n": 17
     },
     {
      "src": "files/slides/fa-trauma-burns/04.webp",
      "lec": "Trauma injuries and burns",
      "n": 4
     }
    ],
    "answer": 1
   }
  ],
  "teach": true
 },
 {
  "id": "fa-v-deep-thigh-gash",
  "subject": "firstaid",
  "lecs": [
   "fa-bleeding"
  ],
  "title": "A deep gash in the thigh",
  "stem": "A 40-year-old carpenter slips with a power saw and opens a deep, gaping wound in the side of his thigh. Dark blood keeps welling up from deep in the wound.",
  "qs": [
   {
    "q": "How does the lecture show gauze being used to control this bleeding?",
    "options": [
     "Pushed down into the wound cavity onto the bleeding point, then held under firm pressure",
     "Laid flat over the opening as a thicker pad, then swapped for fresh gauze each time it soaks",
     "Pushed down into the wound cavity, then swapped for fresh gauze each time it soaks through",
     "Laid flat over the opening as a thicker pad, then held under firm pressure from above"
    ],
    "why": "Care for bleeding starts with a dressing and pressure, and a deep, gaping wound may need wound packing. The lecture's drawings show the gauze pushed into the wound cavity down to the bleeding vessel, marked correct, and a pad pressed flat on the surface over a deep bleeding point, marked wrong. Pressure on the surface alone does not reach a vessel bleeding deep in the wound, and the packing must then be held under pressure.",
    "notes": [
     "",
     "A flat pad does not reach the deep bleeding point, as the lecture's drawing marked wrong shows, and swapping it each time it soaks gives no steady pressure.",
     "Packing into the cavity is right, but it works by steady pressure on the bleeding point, as the second drawing on slide 07 shows. Beyond the course: pulling soaked gauze out disturbs the clot and restarts the bleeding.",
     "A flat pad on the surface is the drawing the lecture marks wrong for a deep wound, because the pressure does not reach the bleeding point."
    ],
    "slides": [
     {
      "src": "files/slides/fa-bleeding/07.webp",
      "lec": "Bleeding",
      "n": 7
     },
     {
      "src": "files/slides/fa-bleeding/06.webp",
      "lec": "Bleeding",
      "n": 6
     }
    ],
    "answer": 0
   }
  ],
  "teach": true
 },
 {
  "id": "fa-v-rock-in-river",
  "subject": "firstaid",
  "lecs": [
   "fa-trauma-burns"
  ],
  "title": "Headfirst into the river",
  "stem": "A 13-year-old boy dives headfirst into a shallow river and strikes a rock in about 1.5 m of water. His friends pull him out because he is too weak to move his limbs. He never loses consciousness and is fully awake.",
  "qs": [
   {
    "q": "While they wait for the ambulance, how should his friends manage his neck?",
    "options": [
     "Ask him to keep his neck still in a comfortable position and move him as little as possible",
     "Straighten his neck into line with his body and hold it there until the ambulance arrives",
     "Kneel behind his head and immobilise it with a trapezius squeeze until the ambulance arrives",
     "Turn him onto his side in the recovery position, in case he vomits the river water"
    ],
    "why": "Diving from a height is one of the mechanisms that should make you suspect a cervical spine injury, and he cannot move his limbs. For an awake and alert person, the lecture says to minimise movement of the neck and to encourage him to hold it himself in a comfortable, stable position. It also says never to force an uncooperative person into any position, as this may make the injury worse. Manual in-line stabilisation with a head or trapezius squeeze is kept for unresponsive persons lying on their back.",
    "notes": [
     "",
     "For an awake person, the lecture does not reposition the neck. It encourages him to hold it himself in a comfortable, stable position.",
     "The lecture keeps manual in-line stabilisation with a head or trapezius squeeze for unresponsive persons lying on their back. For an awake person it encourages him to hold his own neck in a comfortable, stable position.",
     "The recovery position is for an unconscious person without signs of trauma. He is conscious and has a suspected spinal injury."
    ],
    "slides": [
     {
      "src": "files/slides/fa-trauma-burns/06.webp",
      "lec": "Trauma injuries and burns",
      "n": 6
     },
     {
      "src": "files/slides/fa-trauma-burns/07.webp",
      "lec": "Trauma injuries and burns",
      "n": 7
     },
     {
      "src": "files/slides/fa-trauma-burns/04.webp",
      "lec": "Trauma injuries and burns",
      "n": 4
     },
     {
      "src": "files/slides/fa-protection/19.webp",
      "lec": "Protection and alert",
      "n": 19
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Bilateral Cervical Facet Dislocation Due to Catastrophic Shallow Water Diving: A Case Report",
   "j": "Norisyam Y et al. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10722344/"
  },
  "dx": "Bilateral C4/C5 facet dislocation with cord oedema and spinal shock after diving into shallow water, evolving to an incomplete central cord syndrome. After traction and C4 to C7 fusion he walked independently at six months. Spinal shock and cord syndromes are beyond the course."
 },
 {
  "id": "fa-v-thumb-ice",
  "subject": "firstaid",
  "lecs": [
   "fa-trauma-burns"
  ],
  "title": "A thumb in a bag of ice",
  "stem": "A 42-year-old woman is attacked with a machete and her left thumb is completely cut off at the base. A passerby rinses the thumb under tap water and puts it straight into a plastic bag of ice cubes. About two hours later, when she reaches the emergency unit, the ice has melted and the thumb is fully immersed in ice water.",
  "qs": [
   {
    "q": "How does the lecture tell a first aider to store the amputated thumb?",
    "options": [
     "Wrap it in a moist clean cloth, then bury it directly in ice so it gets as cold as possible",
     "Leave it unwrapped and dry, then bury it directly in ice so it gets as cold as possible",
     "Leave it unwrapped and dry, seal it in a bag, and put that bag inside another bag of ice",
     "Wrap it in a moist clean cloth, seal it in a bag, and put that bag in another bag of ice"
    ],
    "why": "After severe bleeding has been controlled, the part is retrieved and kept cold without freezing. The lecture wraps it in a sterile dressing or clean cloth moistened with saline or water, places it in a clean watertight bag, and puts that bag inside another bag containing ice or ice water, so the part never touches the ice. Her thumb was luckily neither macerated nor frostbitten.",
    "notes": [
     "The moist cloth is right, but the lecture keeps the part in a sealed bag inside a second bag of ice, so it is cold without freezing.",
     "The lecture wraps the part in a moistened cloth and keeps it from direct contact with ice, so it is cold without freezing.",
     "The double bag is right, but the lecture wraps the part in a cloth or dressing moistened with saline or water.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-trauma-burns/24.webp",
      "lec": "Trauma injuries and burns",
      "n": 24
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Successful Replantation Despite Improper Storage of Amputated Thumb: A Case Report",
   "j": "Gunasagaran J et al. Malaysian Orthopaedic Journal, 2022",
   "pub": "the Malaysian Orthopaedic Journal, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9017923/"
  },
  "dx": "Traumatic amputation of the left thumb at the base of the proximal phalanx. The thumb was neither macerated nor frostbitten, and replantation succeeded, with good grip and pinch strength at one year. Replantation surgery is beyond the course."
 },
 {
  "id": "fa-v-beach-stone",
  "subject": "firstaid",
  "lecs": [
   "fa-trauma-burns"
  ],
  "title": "A stone from the beach",
  "stem": "A 40-year-old woman and her 7-year-old daughter collect stones on a beach. At home, the daughter rinses them under the tap and wraps one in a paper towel. When the mother unwraps it, the stone gives off white smoke and bursts into flame, burning her hands. She drops it, and it burns her right calf and sets fire to her sock. The stone is later found to carry white phosphorus.",
  "qs": [
   {
    "q": "How should any phosphorus particles left on her skin be handled, according to the lecture?",
    "options": [
     "Brushed off while dry, then the skin rinsed",
     "Kept covered with water until they are removed",
     "Neutralised with an alkali to stop the reaction",
     "Covered with a dry dressing to keep the air off"
    ],
    "why": "The lecture says phosphorus ignites on contact with air, so any phosphorus still in contact with the skin is kept covered with water, and embedded particles can be found with ultraviolet light. It also warns against neutralising agents, which can generate heat and worsen the injury. Her stone had stayed inert while wrapped in a wet towel and ignited once it met the air.",
    "notes": [
     "Dry particles exposed to air can reignite while being brushed. The lecture keeps them covered with water.",
     "",
     "The lecture forbids neutralising agents in chemical burns, because the reaction may generate heat and worsen the injury.",
     "A dry dressing lets air reach particles and does not keep them wet. The lecture keeps phosphorus covered with water."
    ],
    "slides": [
     {
      "src": "files/slides/fa-trauma-burns/26.webp",
      "lec": "Trauma injuries and burns",
      "n": 26
     },
     {
      "src": "files/slides/fa-trauma-burns/25.webp",
      "lec": "Trauma injuries and burns",
      "n": 25
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "The burning issue of white phosphorus: a case report and review of the literature",
   "j": "Aviv U et al. Disaster and Military Medicine, 2017",
   "pub": "Disaster and Military Medicine, 2017",
   "u": "https://link.springer.com/article/10.1186/s40696-017-0034-y"
  },
  "dx": "White phosphorus burns of about 2% of the body surface: partial thickness on both hands, deep dermal on the right calf and full thickness on the right foot. She was discharged after 22 days, with hypertrophic scarring of the foot."
 },
 {
  "id": "fa-v-fishing-net",
  "subject": "firstaid",
  "lecs": [
   "fa-trauma-burns"
  ],
  "title": "A smoking block in the net",
  "stem": "A 27-year-old fisherman pulls a smoking white block out of a fishing net without gloves, holds it briefly and throws it overboard. He bathes his hands in seawater and then cold tap water for about 30 minutes, and wraps his right hand in a dry dressing. About 16 hours later, in the emergency department, he has a burn of less than 1% of his body surface on the right hand, and the skin pH is 11.",
  "qs": [
   {
    "q": "His skin is strongly alkaline. Should an acid be applied to neutralise it?",
    "options": [
     "No, cooling no longer helps 16 hours after a burn, so a dry dressing is enough now",
     "No, a neutralising agent may generate heat, so the burn is irrigated with plenty of water",
     "Yes, calcium gluconate gel neutralises it, as the lecture uses it after rinsing a chemical burn",
     "Yes, a weak acid brings the skin pH back to 7 faster than water and limits further damage"
    ],
    "why": "For a chemical burn the lecture washes the agent off with large amounts of water, at least 10 minutes of active rinsing. It forbids a specific neutralising agent, such as an alkali on an acid, because the reaction may generate heat and worsen the injury, and the same holds for an acid on an alkali. In theatre his hand needed 14 L of saline to bring the skin pH down to 7.",
    "notes": [
     "An alkali still on the skin keeps burning until it is washed off, however long ago the injury was.",
     "",
     "Calcium gluconate gel is for hydrofluoric acid burns only, applied after copious water. It is not a neutraliser for every chemical burn.",
     "The lecture forbids neutralising agents, because the reaction can generate heat and deepen the burn."
    ],
    "slides": [
     {
      "src": "files/slides/fa-trauma-burns/25.webp",
      "lec": "Trauma injuries and burns",
      "n": 25
     },
     {
      "src": "files/slides/fa-trauma-burns/26.webp",
      "lec": "Trauma injuries and burns",
      "n": 26
     },
     {
      "src": "files/slides/fa-trauma-burns/27.webp",
      "lec": "Trauma injuries and burns",
      "n": 27
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "White phosphorous civilian hand burns: An aid to timely treatment of a rare entity",
   "j": "Phoenix E et al. Trauma Case Reports, 2024",
   "pub": "Trauma Case Reports, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10940903"
  },
  "dx": "Chemical burn of the right hand, less than 1% of the body surface, from a substance suspected to be white phosphorus. Theatre debridement and saline washout needed 14 L of saline to bring the skin pH to 7, and the burn had nearly healed at 6 months."
 },
 {
  "id": "fa-v-pulse-no-cuff",
  "subject": "firstaid",
  "lecs": [
   "fa-trauma-burns"
  ],
  "title": "A gunshot to the thigh, and no cuff",
  "stem": "A 38-year-old man is shot in the left thigh at 8:15 pm in a remote village, and by 8:30 pm improvised tourniquets have stopped the bleeding. At 9:15 pm his blood pressure is 90/50 mmHg and his heart rate is 113, and he is given crystalloids because no blood is available.",
  "qs": [
   {
    "q": "Suppose a rescuer without a cuff had only his pulses to go on. Using the lecture's approximations, which pulses would he expect to feel at this pressure?",
    "options": [
     "Femoral and carotid, but not radial",
     "Neither carotid, femoral nor radial",
     "Radial, femoral and carotid",
     "Carotid, but not radial or femoral"
    ],
    "why": "The lecture assesses pulses first and gives approximate minimum systolic pressures when a pulse can be felt: radial 80 mmHg, femoral 70 mmHg and carotid 60 mmHg. His systolic pressure of 90 is above all three, so by the lecture all three pulses should be palpable, and his heart rate of 113 shows he is compensating for blood loss. Current evidence: these thresholds overestimate blood pressure. In a BMJ study of 20 hypotensive patients the predicted minimum was exceeded in only 4, so a palpable pulse does not rule out severe hypotension: https://pmc.ncbi.nlm.nih.gov/articles/PMC27481.",
    "notes": [
     "By the lecture, a missing radial pulse suggests a systolic pressure below about 80. His is 90.",
     "By the lecture, losing even the carotid pulse suggests a systolic pressure below about 60. His is 90.",
     "",
     "By the lecture, a carotid pulse alone suggests a systolic pressure between about 60 and 70. His is 90."
    ],
    "slides": [
     {
      "src": "files/slides/fa-trauma-burns/05.webp",
      "lec": "Trauma injuries and burns",
      "n": 5
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Prolonged prehospital tourniquet placement associated with severe complications: a case report",
   "j": "Malo C et al. Canadian Journal of Emergency Medicine, 2015",
   "pub": "the Canadian Journal of Emergency Medicine, 2015",
   "u": "https://doi.org/10.1017/cem.2014.44"
  },
  "dx": "Massive limb haemorrhage from a gunshot wound controlled by improvised tourniquets left in place for more than 17 hours, leading to an above-knee amputation and rhabdomyolysis treated with haemofiltration."
 },
 {
  "id": "fa-v-helmet-tingling",
  "subject": "firstaid",
  "lecs": [
   "fa-trauma-burns"
  ],
  "title": "Tingling as the helmet moves",
  "stem": "A 26-year-old motorcyclist lies on his back after a crash, conscious, still wearing a full-face helmet. Two trained rescuers begin to remove it. As the helmet starts to slide, he says that both of his arms have begun to tingle and his neck hurts.",
  "qs": [
   {
    "q": "What does the lecture tell the rescuers to do?",
    "options": [
     "Stop the removal, since this is an absolute contraindication, and keep his head and neck in line",
     "Continue, expanding the helmet sideways to clear his ears while the second rescuer holds his neck in line",
     "Pause until the tingling settles, then finish the removal with his head and neck held in line",
     "Continue, tilting the helmet backward over his nose, since a full-face helmet hides his airway from view"
    ],
    "why": "Motorcycle helmets are normally removed in the prehospital setting, because a full-face guard hides the airway and the head and neck. But the lecture lists neck pain or paresthesias brought on by the procedure as an absolute contraindication to removal. The rescuers stop and keep in-line immobilisation of his head and neck.",
    "notes": [
     "",
     "This is the lecture's technique for a normal removal, but neck pain or paresthesias during the procedure are an absolute contraindication, so the removal must stop.",
     "Neck pain or paresthesias brought on by the procedure are an absolute contraindication to removal, not a reason to pause and try again.",
     "Tilting the helmet backward is how the lecture clears the nose, and the airway is the usual reason to remove it. Here the contraindication means the removal must stop."
    ],
    "slides": [
     {
      "src": "files/slides/fa-trauma-burns/19.webp",
      "lec": "Trauma injuries and burns",
      "n": 19
     },
     {
      "src": "files/slides/fa-trauma-burns/20.webp",
      "lec": "Trauma injuries and burns",
      "n": 20
     },
     {
      "src": "files/slides/fa-trauma-burns/22.webp",
      "lec": "Trauma injuries and burns",
      "n": 22
     },
     {
      "src": "files/slides/fa-trauma-burns/21.webp",
      "lec": "Trauma injuries and burns",
      "n": 21
     },
     {
      "src": "files/slides/fa-trauma-burns/23.webp",
      "lec": "Trauma injuries and burns",
      "n": 23
     }
    ],
    "answer": 0
   }
  ],
  "teach": true
 },
 {
  "id": "fa-v-forearm-splint",
  "subject": "firstaid",
  "lecs": [
   "fa-trauma-burns"
  ],
  "title": "A bent forearm after a fall",
  "stem": "A 22-year-old man falls from his bicycle onto his outstretched hand. His right forearm is visibly bent halfway between the wrist and the elbow, and there is no wound over it. He holds the arm still against his chest.",
  "qs": [
   {
    "q": "How does the lecture tell the rescuer to splint this forearm?",
    "options": [
     "Immobilise the wrist and the elbow, and check nerves and circulation before and after splinting",
     "Immobilise the elbow and the shoulder, and check nerves and circulation once the splint is on",
     "Immobilise the elbow and the shoulder, and check nerves and circulation before and after splinting",
     "Immobilise the wrist and the elbow, and check nerves and circulation once the splint is on"
    ],
    "why": "A deformity halfway along the forearm places the fracture in the shaft, between the wrist below and the elbow above. The lecture immobilises the joint above and the joint below the fracture site, and checks neurovascular status before and after splinting, then reassesses it often. Clothing is removed to see the limb, and the area is cooled and elevated if possible.",
    "notes": [
     "",
     "The joint below the fracture, the wrist, must be immobilised along with the elbow, the joint above, and the lecture checks neurovascular status before and after splinting.",
     "The lecture immobilises the joint above and the joint below the fracture. Here the joint below, the wrist, must be immobilised along with the elbow, the joint above, and the shoulder is not needed.",
     "The joints are right, but the lecture checks neurovascular status before splinting as well, to know whether the splint changed it."
    ],
    "slides": [
     {
      "src": "files/slides/fa-trauma-burns/15.webp",
      "lec": "Trauma injuries and burns",
      "n": 15
     },
     {
      "src": "files/slides/fa-trauma-burns/14.webp",
      "lec": "Trauma injuries and burns",
      "n": 14
     }
    ],
    "answer": 0
   }
  ],
  "teach": true
 }
]);
