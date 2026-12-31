/* Clinical cases, each built on a published case report. */
SINA.cases = (SINA.cases || []).concat([
 {
  "id": "anat3-case-nosebleed-crossover",
  "subject": "anat3",
  "lecs": [
   "anat3-nasal-cavity",
   "anat3-blood-supply",
   "anat3-ocular-clinical"
  ],
  "title": "The nosebleed that would not stop",
  "stem": "A 70-year-old woman with hypertension comes in with bleeding from the left side of her nose. Four years earlier, a left-sided nosebleed was treated by endoscopic ligation of her left sphenopalatine artery, and when it came back her left external carotid artery and left anterior ethmoid artery were tied. Her blood pressure is 160/80 mmHg and her clotting tests, biochemistry and full blood count are normal. Endoscopy finds a bleeding point in the left sphenopalatine region, but after packing she keeps bleeding on and off. Angiography shows that her left external carotid artery is completely occluded.",
  "source": {
   "t": "Sphenopalatine-sphenopalatine anastomosis: a unique cause of intractable epistaxis, safely treated with microcatheter embolization: a case report",
   "j": "Kamani T et al. Journal of Medical Case Reports, 2007",
   "pub": "the Journal of Medical Case Reports, 2007",
   "u": "https://jmedicalcasereports.biomedcentral.com/articles/10.1186/1752-1947-1-125"
  },
  "dx": "Recurrent intractable left epistaxis fed by an anastomosis between the right and left sphenopalatine arteries, stopped by embolising the right sphenopalatine artery through a microcatheter. Embolisation is beyond the course.",
  "qs": [
   {
    "q": "Four years earlier, why did her surgeons tie the left anterior ethmoidal artery separately instead of relying on the external carotid ligation alone?",
    "options": [
     "It supplies the posteroinferior quadrant of the lateral wall, so it lies in a territory the sphenopalatine artery does not reach",
     "It is the only artery of the nasal septum, so it had to be tied whatever the source of the bleeding was",
     "It comes from the ophthalmic artery, so it is in the internal carotid system and stays open after that ligation",
     "It is a branch of the maxillary artery, so it lies too high in the nose for an external carotid ligature to stop it"
    ],
    "why": "The nasal cavity is fed by both carotid systems. The sphenopalatine and greater palatine arteries come from the maxillary artery and the superior labial from the facial artery, and both of those are branches of the external carotid. The anterior and posterior ethmoidal arteries come from the ophthalmic artery, the first branch of the internal carotid, so tying the external carotid leaves them open. This combines the nasal cavity slides with the blood supply and orbit slides.",
    "notes": [
     "The anterior ethmoidal artery supplies the anterosuperior quadrant. The posteroinferior quadrant belongs to the greater palatine artery.",
     "The septum receives five septal branches, from the anterior and posterior ethmoidal, sphenopalatine, greater palatine and superior labial arteries.",
     "",
     "The maxillary artery gives the sphenopalatine and greater palatine arteries. The ethmoidal arteries come from the ophthalmic artery."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-nasal-cavity/36.webp",
      "lec": "Anatomy of the nasal cavity",
      "n": 36
     },
     {
      "src": "files/slides/anat3-nasal-cavity/37.webp",
      "lec": "Anatomy of the nasal cavity",
      "n": 37
     },
     {
      "src": "files/slides/anat3-ocular-clinical/03.webp",
      "lec": "Clinical and applied anatomy of ocular muscles and eyeball",
      "n": 3
     },
     {
      "src": "files/slides/anat3-blood-supply/16.webp",
      "lec": "Blood supply of the facio-maxillary region",
      "n": 16
     }
    ],
    "answer": 2
   },
   {
    "q": "Her bleeding point lay in the sphenopalatine region. Which statements about the sphenopalatine artery are correct?",
    "options": [
     "It supplies the posterosuperior quadrant of the lateral wall",
     "It is a terminal branch of the superficial temporal artery",
     "It is a branch of the maxillary artery",
     "It sends a septal branch to the nasal septum"
    ],
    "why": "The lecture lists the sphenopalatine artery as a branch of the maxillary artery that supplies the posterosuperior quadrant of the lateral wall, and gives a septal branch to the septum. It is the main external carotid vessel of the back of the nose, which is why it was the first artery tied.",
    "notes": [
     "",
     "The lecture gives the sphenopalatine artery as a branch of the maxillary artery.",
     "",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-nasal-cavity/36.webp",
      "lec": "Anatomy of the nasal cavity",
      "n": 36
     },
     {
      "src": "files/slides/anat3-nasal-cavity/37.webp",
      "lec": "Anatomy of the nasal cavity",
      "n": 37
     }
    ],
    "answers": [
     0,
     2,
     3
    ],
    "multi": true
   },
   {
    "q": "Angiography showed her left external carotid artery completely occluded. Which statements about the external carotid artery are correct?",
    "options": [
     "Its first branch is the lingual artery, given off before the superior thyroid artery",
     "It begins at the level of the upper border of the thyroid cartilage",
     "Its branches include the facial artery, which gives the superior labial artery",
     "It ends in the parotid gland, dividing into the superficial temporal and maxillary arteries"
    ],
    "why": "The external carotid artery begins at the level of the upper border of the thyroid cartilage and ends in the parotid gland behind the neck of the mandible by dividing into the superficial temporal and maxillary arteries. Its first branch is the superior thyroid artery, followed by the ascending pharyngeal, lingual and facial arteries among others. The facial artery gives the superior labial artery to the nose, and the maxillary artery gives the sphenopalatine and greater palatine arteries. How her left nose kept bleeding despite this occlusion is the subject of the report and is beyond the course.",
    "notes": [
     "The lecture lists the superior thyroid artery as the first branch of the external carotid, before the lingual artery.",
     "",
     "",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply/10.webp",
      "lec": "Blood supply of the facio-maxillary region",
      "n": 10
     },
     {
      "src": "files/slides/anat3-blood-supply/16.webp",
      "lec": "Blood supply of the facio-maxillary region",
      "n": 16
     },
     {
      "src": "files/slides/anat3-nasal-cavity/36.webp",
      "lec": "Anatomy of the nasal cavity",
      "n": 36
     }
    ],
    "answers": [
     1,
     2,
     3
    ],
    "multi": true
   },
   {
    "q": "Most nosebleeds in children and young adults come from a different place than hers. Which statement about Little's area is correct?",
    "options": [
     "It lies in the anteroinferior septum, just above the vestibule, where several septal arteries anastomose",
     "It lies on the posterior end of the inferior turbinate, where branches of the sphenopalatine artery anastomose",
     "It lies in the roof of the nasal cavity under the cribriform plate, where the two ethmoidal arteries anastomose",
     "It lies in the anteroinferior part of the septum, but it is formed only by branches of the internal carotid system"
    ],
    "why": "Little's area is in the anteroinferior septum just above the vestibule. Septal branches of the anterior ethmoidal, sphenopalatine, greater palatine and superior labial arteries meet there as Kiesselbach's plexus, which makes it the commonest site of epistaxis in children and young adults, usually from nail trauma. Her bleed came from the sphenopalatine region further back.",
    "notes": [
     "",
     "Little's area is on the anteroinferior part of the nasal septum, not on a turbinate.",
     "Little's area is low and anterior on the septum, just above the vestibule, not in the roof.",
     "Septal branches of the sphenopalatine, greater palatine and superior labial arteries also join the plexus, and they come from the maxillary and facial arteries, not the ophthalmic artery."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-nasal-cavity/56.webp",
      "lec": "Anatomy of the nasal cavity",
      "n": 56
     },
     {
      "src": "files/slides/anat3-nasal-cavity/36.webp",
      "lec": "Anatomy of the nasal cavity",
      "n": 36
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "anat3-case-blue-eardrum",
  "subject": "anat3",
  "lecs": [
   "anat3-ear-1"
  ],
  "title": "A blue shadow behind the eardrum",
  "stem": "A 26-year-old woman with beta thalassaemia has a 2-month history of intermittent nosebleeds, runny nose and fullness in her right ear. She has no tinnitus, vertigo, ear pain or ear discharge, and nasal endoscopy is unremarkable. On the right, otoscopy shows a pulsatile red-bluish mass behind an intact tympanic membrane, occupying its posterior inferior quadrant. The left tympanic membrane looks dull. Pure tone audiometry shows a mild conductive hearing loss of 10 to 20 dB on the right and a normal left ear, and tympanometry is type A on both sides. MRI also shows a lesion that is bright on T1 in the left mastoid and hypotympanum.",
  "source": {
   "t": "Dual retrotympanic aural mass",
   "j": "Che Ab Rahim NA et al. BMJ Case Reports, 2021",
   "pub": "BMJ Case Reports, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8047985/"
  },
  "dx": "Right dehiscent high-riding jugular bulb protruding into the middle ear, and a left cholesterol granuloma found by chance. Both were managed conservatively with follow-up. Cholesterol granuloma is beyond the course.",
  "qs": [
   {
    "q": "CT showed that the bone between her right jugular bulb and the middle ear was missing. Through which wall of the tympanic cavity does a jugular bulb normally come into contact with the middle ear?",
    "options": [
     "The medial wall, the bony lateral wall of the internal ear, with the promontory",
     "The roof or tegmen tympani, a thin plate of bone at the upper limit of the cavity",
     "The floor, a thin plate of bone at the lower limit of the tympanic cavity",
     "The anterior wall, a thin plate of bone whose upper part carries two canals"
    ],
    "why": "The floor is a thin plate of bone between the tympanic cavity and the jugular bulb. The lecture notes that it is sometimes congenitally deficient, so the bulb bulges into the middle ear covered only by mucosa. A bulge from below fits the lower, posterior part of the drum where her mass was seen.",
    "notes": [
     "The medial wall separates the cavity from the internal ear and carries the promontory and the two windows.",
     "The tegmen separates the cavity from the middle cranial fossa and the temporal lobe above, not from the jugular bulb.",
     "",
     "The upper part of the anterior wall has the canals for the tensor tympani and the auditory tube, and its lower part separates the cavity from the internal carotid artery, not the jugular bulb."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ear-1/41.webp",
      "lec": "Anatomy of the ear, part 1: external and middle ear",
      "n": 41
     },
     {
      "src": "files/slides/anat3-ear-1/39.webp",
      "lec": "Anatomy of the ear, part 1: external and middle ear",
      "n": 39
     },
     {
      "src": "files/slides/anat3-ear-1/42.webp",
      "lec": "Anatomy of the ear, part 1: external and middle ear",
      "n": 42
     },
     {
      "src": "files/slides/anat3-ear-1/40.webp",
      "lec": "Anatomy of the ear, part 1: external and middle ear",
      "n": 40
     }
    ],
    "answer": 2
   },
   {
    "q": "She also had fullness in her right ear and a runny nose, and the auditory tube links the middle ear to the nasopharynx. Which statements about the auditory tube are correct?",
    "options": [
     "It also drains the middle ear and protects it",
     "It helps keep the air pressure in the middle ear in balance",
     "Its cartilaginous part lies next to the tympanic cavity and its bony part at the pharynx",
     "It has a bony part near the tympanic cavity and a cartilaginous part toward the pharynx"
    ],
    "why": "The auditory tube is made of a superior and posterior bony part, at the tympanic end, and an anterior cartilaginous part that reaches the pharyngeal opening. It is about 31 to 38 mm long and 2 mm wide. Its functions are to keep the air pressure in balance, to protect the middle ear and to drain it.",
    "notes": [
     "",
     "",
     "It is the other way round. The bony part is superior and posterior, at the tympanic end, and the cartilaginous part is anterior, toward the pharynx.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ear-1/54.webp",
      "lec": "Anatomy of the ear, part 1: external and middle ear",
      "n": 54
     }
    ],
    "answers": [
     0,
     1,
     3
    ],
    "multi": true
   },
   {
    "q": "Her mass was seen through an intact eardrum. Which statements about the tympanic membrane are correct?",
    "options": [
     "Its inner mucosal layer is continuous with the lining of the middle ear",
     "The pars flaccida has a thick fibrous middle layer, so it is the firmest part of the drum",
     "Its middle fibrous layer encloses the handle of the malleus",
     "Its outer cuticular layer is continuous with the skin lining the external auditory meatus"
    ],
    "why": "The membrane has three layers from lateral to medial: cuticular, fibrous and mucosal. The fibrous layer holds the handle of the malleus. The small pars flaccida above the lateral process of the malleus is thin and lax, because its fibrous layer is replaced by loose areolar tissue.",
    "notes": [
     "",
     "In the pars flaccida the fibrous layer is replaced by loose areolar tissue, so this part is thin and lax.",
     "",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ear-1/36.webp",
      "lec": "Anatomy of the ear, part 1: external and middle ear",
      "n": 36
     },
     {
      "src": "files/slides/anat3-ear-1/38.webp",
      "lec": "Anatomy of the ear, part 1: external and middle ear",
      "n": 38
     }
    ],
    "answers": [
     0,
     2,
     3
    ],
    "multi": true
   },
   {
    "q": "On the left, one lesion filled both the mastoid and the hypotympanum. Which anatomical fact makes it possible for a single lesion to occupy both spaces?",
    "options": [
     "The mastoid cells reach the tympanic cavity through the oval window, which lies in the medial wall",
     "The mastoid cells open into each other and into the tympanic cavity, through the aditus ad antrum",
     "The mastoid cells are part of the inner ear, so they share its fluid with the tympanic cavity",
     "The mastoid cells open into the nasopharynx through the auditory tube, which also drains the tympanic cavity"
    ],
    "why": "The mastoid cells are a component of the middle ear. They all communicate with each other and with the lumen of the tympanic cavity, and the aditus ad antrum on the posterior wall joins the cavity to the mastoid. A lesion can therefore spread from the mastoid into the tympanic cavity.",
    "notes": [
     "The mastoid cells reach the tympanic cavity through the aditus ad antrum in the posterior wall. The oval window is on the medial wall, which faces the internal ear.",
     "",
     "The mastoid cells are air cells and a component of the middle ear, not of the inner ear.",
     "The canal for the auditory tube opens in the anterior wall of the tympanic cavity. The mastoid cells open into the cavity through the posterior wall."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ear-1/43.webp",
      "lec": "Anatomy of the ear, part 1: external and middle ear",
      "n": 43
     },
     {
      "src": "files/slides/anat3-ear-1/52.webp",
      "lec": "Anatomy of the ear, part 1: external and middle ear",
      "n": 52
     },
     {
      "src": "files/slides/anat3-ear-1/42.webp",
      "lec": "Anatomy of the ear, part 1: external and middle ear",
      "n": 42
     },
     {
      "src": "files/slides/anat3-ear-1/40.webp",
      "lec": "Anatomy of the ear, part 1: external and middle ear",
      "n": 40
     }
    ],
    "answer": 1
   }
  ]
 },
 {
  "id": "anat3-case-sudden-deaf-vertigo",
  "subject": "anat3",
  "lecs": [
   "anat3-ear-2"
  ],
  "title": "The room spins and one ear goes quiet",
  "stem": "A 67-year-old man has acute spontaneous vertigo with hearing loss and tinnitus in his left ear. His medical history is irrelevant and he can stand unaided. He has a spontaneous nystagmus toward the right, the head impulse test is positive on the left, and caloric testing shows a left caloric paresis of 20.1%. Pure tone audiometry gives 37 dB on the right and 80 dB on the left, and vestibular evoked myogenic potentials are diminished on the left. MRI shows multifocal acute infarcts in the left inferior cerebellum and tiny infarcts along the left vestibulocochlear nerve and in the cochlea, with no narrowing of the major vessels on MR angiography.",
  "source": {
   "t": "Acute vertigo and sensorineural hearing loss from infarction of the vestibulocochlear nerve: A case report",
   "j": "Byun S et al. Medicine, 2018",
   "pub": "Medicine, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6203587/"
  },
  "dx": "Infarction in the territory of the left anterior inferior cerebellar artery involving the vestibulocochlear nerve and the labyrinth. His symptoms improved over 3 to 5 days on aspirin and clopidogrel.",
  "qs": [
   {
    "q": "One vessel can explain infarcts in the inner ear and the inferior cerebellum at once. From which artery does the labyrinthine artery usually arise?",
    "options": [
     "The anterior inferior cerebellar artery, the middle cerebellar artery or the basilar trunk",
     "The posterior cerebral artery, the superior cerebellar artery or the internal carotid artery",
     "The vertebral artery, the posterior inferior cerebellar artery or the anterior spinal artery",
     "The middle meningeal artery, the maxillary artery or the external carotid artery"
    ],
    "why": "The lecture gives the labyrinthine artery as the vessel of the labyrinth, born from the anterior inferior cerebellar artery, the middle cerebellar artery or straight from the basilar trunk. A blocked anterior inferior cerebellar artery can therefore starve the cochlea, the vestibule and part of the cerebellum together, as in this man.",
    "notes": [
     "",
     "None of these is among the sources of the labyrinthine artery given in the lecture, which are the anterior inferior cerebellar artery, the middle cerebellar artery and the basilar trunk.",
     "None of these is among the sources of the labyrinthine artery given in the lecture, which are the anterior inferior cerebellar artery, the middle cerebellar artery and the basilar trunk.",
     "None of these is among the sources of the labyrinthine artery given in the lecture, which are the anterior inferior cerebellar artery, the middle cerebellar artery and the basilar trunk."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ear-2/35.webp",
      "lec": "Anatomy of the ear, part 2: the inner ear",
      "n": 35
     }
    ],
    "answer": 0
   },
   {
    "q": "His left hearing fell to 80 dB. Which cells, if lost, would most directly cut the auditory message to the cochlear nerve?",
    "options": [
     "The hair cells of the maculae of the utricle and saccule, which sense static balance",
     "The inner hair cells, which transduce the vibrations and connect to most cochlear nerve fibres",
     "The cells of the cristae ampullares, which sense kinetic balance in the semicircular ducts",
     "The outer hair cells, which transduce the vibrations and connect to most cochlear nerve fibres"
    ],
    "why": "The inner hair cells transduce the vibration of the tectorial membrane and are joined by about 45,000 afferent fibres, 90 to 95% of the cochlear nerve. The outer hair cells are contractile cells that sharpen frequency selectivity. The maculae and cristae serve balance and send their signals in the vestibular nerve.",
    "notes": [
     "The maculae sense static balance and send their signals in the vestibular nerve, not the cochlear nerve.",
     "",
     "The cristae sense kinetic balance and send their signals in the vestibular nerve, not the cochlear nerve.",
     "The outer hair cells are not true sensory receptors. They are contractile cells that increase frequency selectivity, and 90 to 95% of the cochlear nerve fibres come from the inner hair cells."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ear-2/33.webp",
      "lec": "Anatomy of the ear, part 2: the inner ear",
      "n": 33
     },
     {
      "src": "files/slides/anat3-ear-2/22.webp",
      "lec": "Anatomy of the ear, part 2: the inner ear",
      "n": 22
     }
    ],
    "answer": 1
   },
   {
    "q": "His tests pointed to a weak vestibular response on the left, and MRI showed infarcts along the vestibulocochlear nerve. Which statement about the branches of the vestibular nerve is correct?",
    "options": [
     "The posterior ampullary nerve is a branch of the cochlear nerve, given off in the internal auditory canal",
     "The inferior vestibular nerve gives the saccular nerve and the nerve to the crista of the lateral canal",
     "The superior vestibular nerve gives the saccular, the utricular and the superior ampullary nerves",
     "The superior vestibular nerve gives the utricular, the superior ampullary and the lateral ampullary nerves"
    ],
    "why": "The vestibular nerve quickly divides into three branches. The superior vestibular nerve gives the utricular nerve to the utricular macula, the superior ampullary nerve to the crista of the superior canal and the lateral ampullary nerve to the crista of the lateral canal. The inferior vestibular nerve forms the saccular nerve, and the posterior ampullary nerve is the third branch.",
    "notes": [
     "The posterior ampullary nerve is one of the three branches of the vestibular nerve, not of the cochlear nerve.",
     "The crista of the lateral canal is supplied by the lateral ampullary nerve, a branch of the superior vestibular nerve.",
     "The saccular nerve is formed by the inferior vestibular nerve, not the superior one.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ear-2/34.webp",
      "lec": "Anatomy of the ear, part 2: the inner ear",
      "n": 34
     }
    ],
    "answer": 3
   },
   {
    "q": "MRI showed tiny infarcts in his cochlea. Which statements about the cochlea are correct?",
    "options": [
     "It spirals around a central bony stem called the modiolus",
     "It lies just behind the vestibule, in the petrous part of the temporal bone",
     "Its basal turn bulges into the tympanic cavity as the promontory",
     "Its scala vestibuli and scala tympani meet at the apex through the helicotrema"
    ],
    "why": "The bony cochlea lies just in front of the vestibule and is shaped like a snail shell. Its cochlear canal spirals around a central bony stem, the modiolus, and its basal turn bulges into the tympanic cavity as the promontory on the medial wall. The spiral lamina partly divides the canal into the scala vestibuli above and the scala tympani below, which communicate at the apex through the helicotrema. The cochlear nerve fibres pierce the base of the modiolus in the internal acoustic meatus.",
    "notes": [
     "",
     "The lecture places the bony cochlea just in front of the vestibule, not behind it.",
     "",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ear-2/09.webp",
      "lec": "Anatomy of the ear, part 2: the inner ear",
      "n": 9
     },
     {
      "src": "files/slides/anat3-ear-2/11.webp",
      "lec": "Anatomy of the ear, part 2: the inner ear",
      "n": 11
     },
     {
      "src": "files/slides/anat3-ear-1/40.webp",
      "lec": "Anatomy of the ear, part 1: external and middle ear",
      "n": 40
     }
    ],
    "answers": [
     0,
     2,
     3
    ],
    "multi": true
   }
  ]
 },
 {
  "id": "anat3-case-hoarse-six-years",
  "subject": "anat3",
  "lecs": [
   "anat3-larynx",
   "anat3-thyroid"
  ],
  "title": "Six years of a hoarse voice",
  "stem": "A 70-year-old man, a non-smoker, comes in with left-sided chest pain, cough with blood-tinged sputum, loss of appetite and weakness for two months. His voice has been hoarse for six years. Vital signs are normal and he has no cervical lymph nodes. Fibreoptic laryngoscopy shows a paralysed left vocal cord in the paramedian position, with no mass in the larynx, and a normal right cord. His chest radiograph shows a large bulging contour overlying the aorta and an elevated left hemidiaphragm. Contrast CT shows a partially thrombosed saccular aneurysm of the aortic arch just distal to the origin of the left subclavian artery, measuring 8.2 x 7.8 x 9.5 cm.",
  "source": {
   "t": "Combined Left Recurrent Laryngeal Nerve and Phrenic Nerve Palsy: A Rare Presentation of Thoracic Aortic Aneurysm",
   "j": "Sarangi PK et al. Journal of Clinical and Diagnostic Research, 2017",
   "pub": "the Journal of Clinical and Diagnostic Research, 2017",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5483778/"
  },
  "dx": "Ortner syndrome, or cardiovocal syndrome: left recurrent laryngeal nerve palsy, with left phrenic nerve palsy, from compression by a thoracic aortic aneurysm. He declined surgery. The phrenic nerve is beyond these lectures.",
  "qs": [
   {
    "q": "Why can an aneurysm of the aortic arch paralyse the left vocal cord but not the right one?",
    "options": [
     "Both nerves leave the vagus below the aortic arch and hook under it, but the left one is thinner and so more easily compressed",
     "The left nerve arises from the external branch of the superior laryngeal nerve, which crosses the aortic arch on its way to the larynx",
     "The left vocal cord is supplied by the phrenic nerve, which runs on the aortic arch, while the right cord is supplied by the vagus",
     "The left nerve leaves the vagus below the arch and runs between the arch and the trachea, while the right leaves it at the subclavian artery"
    ],
    "why": "On the right, the inferior laryngeal nerve leaves the vagus at the level of the right subclavian artery. On the left, it leaves the vagus below the aortic arch and has a mediastinal course between the arch and the trachea before climbing in the oesotracheal angle. Only the left nerve lies against the arch, so only the left cord is at risk from an arch aneurysm.",
    "notes": [
     "Only the left nerve leaves the vagus below the arch. The right one leaves it at the level of the right subclavian artery.",
     "The external branch of the superior laryngeal nerve goes to the cricothyroid muscle. The left inferior laryngeal nerve comes from the vagus itself.",
     "The larynx is supplied by branches of the vagus on both sides, not by the phrenic nerve.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-thyroid/32.webp",
      "lec": "Anatomy of the thyroid gland",
      "n": 32
     },
     {
      "src": "files/slides/anat3-thyroid/31.webp",
      "lec": "Anatomy of the thyroid gland",
      "n": 31
     },
     {
      "src": "files/slides/anat3-larynx/55.webp",
      "lec": "Anatomy of the larynx",
      "n": 55
     }
    ],
    "answer": 3
   },
   {
    "q": "Laryngoscopy found his left cord fixed in the paramedian position. What does the lecture say about a unilateral recurrent laryngeal nerve injury?",
    "options": [
     "Both cords lie paramedian and do not vibrate, so there is loss of voice and difficulty in breathing",
     "The cord lies fully abducted in the cadaveric position, and the other cord cannot cross the midline to compensate",
     "The cord lies paramedian and still, but the other cord often compensates so the voice is not much affected",
     "The cord stays in the midline and vibrates normally, because the cricothyroid still tenses it"
    ],
    "why": "A unilateral recurrent nerve lesion leaves the cord paramedian and still, and the healthy cord can move across the midline to meet it, so phonation is partly preserved. Bilateral lesions leave both cords paramedian with loss of voice and breathing difficulty. The cadaveric position needs both the recurrent and the external laryngeal nerves to be lost on both sides.",
    "notes": [
     "That is the bilateral picture. His right cord was normal.",
     "The cadaveric position follows loss of both the recurrent and external laryngeal nerves on both sides. After a unilateral recurrent lesion the cord is paramedian and the other cord can cross the midline.",
     "",
     "The paralysed cord does not vibrate. The cricothyroid tenses the cord, but it does not keep a paralysed cord vibrating."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-larynx/37.webp",
      "lec": "Anatomy of the larynx",
      "n": 37
     }
    ],
    "answer": 2
   },
   {
    "q": "With his left recurrent laryngeal nerve out of action, which statements about the left half of his larynx are correct?",
    "options": [
     "The posterior cricoarytenoid, the only abductor of the vocal cord, is paralysed",
     "Sensation of the mucosa below the vocal fold may be affected",
     "The cricothyroid still contracts, because the external branch of the superior laryngeal nerve supplies it",
     "Sensation of the mucosa above the vocal fold is lost, because the recurrent nerve supplies it"
    ],
    "why": "The recurrent laryngeal nerve is motor to every intrinsic muscle except the cricothyroid, and sensory to the mucosa below the vocal folds. The cricothyroid is supplied by the external branch of the superior laryngeal nerve. Sensation above the vocal folds comes from the internal branch of the superior laryngeal nerve, which is intact here.",
    "notes": [
     "",
     "",
     "",
     "The mucosa above the vocal folds is supplied by the internal branch of the superior laryngeal nerve."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-larynx/55.webp",
      "lec": "Anatomy of the larynx",
      "n": 55
     },
     {
      "src": "files/slides/anat3-larynx/37.webp",
      "lec": "Anatomy of the larynx",
      "n": 37
     }
    ],
    "answers": [
     0,
     1,
     2
    ],
    "multi": true
   },
   {
    "q": "His left vocal cord no longer moved. Which joint normally swings the arytenoid to open and close the cord?",
    "options": [
     "The cricoarytenoid joint, whose rotation about a vertical axis abducts or adducts the vocal cord",
     "The joint between the arytenoid and the corniculate cartilage, whose gliding opens or closes the glottis",
     "The thyroepiglottic ligament, which pulls the arytenoid forward and so closes the back of the glottis",
     "The cricothyroid joint, whose tilting about a transverse axis abducts or adducts the vocal cord"
    ],
    "why": "The cricoarytenoid joint is the most important joint functionally. Rotation of the arytenoid around a vertical axis swings the vocal process outward or inward, and gliding opens or closes the back of the glottis. The posterior and lateral cricoarytenoids pull on the muscular process to drive it, so when they lose their nerve the arytenoid no longer moves normally.",
    "notes": [
     "",
     "Both the rotation and the gliding of the arytenoid happen at the cricoarytenoid joint, between its base and the upper edge of the cricoid lamina.",
     "A ligament is not a joint. The arytenoid swings at the cricoarytenoid joint.",
     "The cricothyroid joint tilts the cricoid about a transverse axis, which tenses the vocal cords. The arytenoid rotates at the cricoarytenoid joint."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-larynx/25.webp",
      "lec": "Anatomy of the larynx",
      "n": 25
     },
     {
      "src": "files/slides/anat3-larynx/26.webp",
      "lec": "Anatomy of the larynx",
      "n": 26
     },
     {
      "src": "files/slides/anat3-larynx/22.webp",
      "lec": "Anatomy of the larynx",
      "n": 22
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "anat3-case-fishbone-fistula",
  "subject": "anat3",
  "lecs": [
   "anat3-pharynx",
   "anat3-neck-triangles"
  ],
  "title": "A neck wound two years after dinner",
  "stem": "An 81-year-old woman with hypertension, multinodular goitre and dyslipidaemia once ate snapper and felt stinging and a foreign body sensation in her throat, but rigid laryngoscopy found nothing. The stinging on swallowing lasted about 5 months and frequent choking on swallowing continued. Two years after that meal, a painless round 1 cm fistula draining pus appeared on the posterior border of her left sternocleidomastoid, about 4 cm above the clavicle. A repeat rigid laryngoscopy was again normal. Contrast CT of the neck showed a 2.7 cm linear bony density foreign body, with its lateral tip at the depth of the fistula and its deepest part lying under the mucosa of the left hypopharynx, just above the upper oesophageal sphincter.",
  "source": {
   "t": "Migrating fish bone presenting as a neck fistula",
   "j": "Custódio SF et al. BMJ Case Reports, 2021",
   "pub": "BMJ Case Reports, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8317125/"
  },
  "dx": "An ingested fish bone that migrated from the hypopharynx into the neck and presented as a cervical fistula. It was removed through a left lateral cervicotomy and her choking resolved.",
  "qs": [
   {
    "q": "The deepest part of the bone sat in the hypopharynx. Which statement about this part of the pharynx is correct?",
    "options": [
     "It is the oropharynx, which lies behind the oral cavity and is the middle of the three parts of the pharynx",
     "It is the nasopharynx, which lies behind the nose and is the uppermost of the three parts of the pharynx",
     "It is the laryngopharynx, which lies behind the larynx and joins the oesophagus at the level of the hyoid bone",
     "It is the laryngopharynx, which lies behind the larynx and joins the oesophagus at the lower border of the cricoid cartilage"
    ],
    "why": "The pharynx has three parts from above down: nasopharynx behind the nose, oropharynx behind the mouth and laryngopharynx behind the larynx. Its lower limit is the junction with the oesophagus at the lower border of the cricoid cartilage anteriorly and the lower border of C6 posteriorly. A bone just above the upper oesophageal sphincter is therefore at the bottom of the laryngopharynx.",
    "notes": [
     "The oropharynx lies higher, behind the mouth, and does not reach the oesophagus.",
     "The nasopharynx is the uppermost part, behind the nose, far from the oesophagus.",
     "The pharynx continues below the hyoid, down to the lower border of the cricoid cartilage and C6.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pharynx/10.webp",
      "lec": "Anatomy of the pharynx",
      "n": 10
     },
     {
      "src": "files/slides/anat3-pharynx/12.webp",
      "lec": "Anatomy of the pharynx",
      "n": 12
     }
    ],
    "answer": 3
   },
   {
    "q": "The bone lay just above the upper oesophageal sphincter, formed by the cricopharyngeus. Which statements about the two parts of the inferior constrictor are correct?",
    "options": [
     "Both parts are supplied by the glossopharyngeal nerve, like the stylopharyngeus",
     "The thyropharyngeus is supplied by the pharyngeal plexus and external laryngeal nerve",
     "The cricopharyngeus is supplied by the recurrent laryngeal nerve",
     "The cricopharyngeus arises from the cricoid cartilage"
    ],
    "why": "The inferior constrictor has a thyropharyngeus part from the oblique line of the thyroid cartilage, supplied by the pharyngeal plexus and the external laryngeal nerve, and a cricopharyngeus part from the cricoid cartilage, supplied by the recurrent laryngeal nerve. The only pharyngeal muscle supplied by the glossopharyngeal nerve is the stylopharyngeus.",
    "notes": [
     "The glossopharyngeal nerve supplies only the stylopharyngeus. The two parts of the inferior constrictor get the pharyngeal plexus with the external laryngeal nerve, and the recurrent laryngeal nerve.",
     "",
     "",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pharynx/20.webp",
      "lec": "Anatomy of the pharynx",
      "n": 20
     },
     {
      "src": "files/slides/anat3-pharynx/21.webp",
      "lec": "Anatomy of the pharynx",
      "n": 21
     },
     {
      "src": "files/slides/anat3-pharynx/33.webp",
      "lec": "Anatomy of the pharynx",
      "n": 34
     }
    ],
    "answers": [
     1,
     2,
     3
    ],
    "multi": true
   },
   {
    "q": "A bone at this level is right where the bolus must pass during swallowing. What happens at the cricopharyngeus in the third stage of deglutition?",
    "options": [
     "The thyropharyngeus and the cricopharyngeus contract together, which pushes the bolus into the oesophagus",
     "Nothing happens there, since it already relaxed in the first stage while the tongue pressed the bolus on the palate",
     "The thyropharyngeus contracts and then the cricopharyngeus relaxes, which lets the bolus pass into the oesophagus",
     "The cricopharyngeus contracts with the soft palate and Passavant's ridge, which closes the nasopharyngeal isthmus"
    ],
    "why": "In the third, involuntary stage, the thyropharyngeus contracts and the cricopharyngeus relaxes, so food passes from the laryngopharynx into the oesophagus. The second stage closes the nasopharyngeal isthmus with the soft palate and Passavant's ridge, and the first stage is the voluntary oral phase.",
    "notes": [
     "The thyropharyngeus contracts but the cricopharyngeus relaxes, so the bolus can enter the oesophagus.",
     "The first stage is the voluntary oral phase. The cricopharyngeus relaxes in the third stage.",
     "",
     "The soft palate and Passavant's ridge close the nasopharyngeal isthmus in the second stage. The cricopharyngeus is not part of that closure."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pharynx/38.webp",
      "lec": "Anatomy of the pharynx",
      "n": 40
     }
    ],
    "answer": 2
   },
   {
    "q": "At surgery the bone lay behind the sternocleidomastoid, above the clavicle and below the omohyoid. In which triangle of the neck was it?",
    "options": [
     "The submental triangle, an unpaired triangle below the chin between the anterior bellies of digastric",
     "The carotid triangle, bounded by the superior belly of omohyoid, the posterior belly of digastric and sternocleidomastoid",
     "The subclavian or omoclavicular triangle, one of the two subdivisions of the posterior triangle",
     "The submandibular triangle, between the two bellies of digastric and the lower border of the mandible"
    ],
    "why": "The posterior triangle lies between the posterior border of sternocleidomastoid, the anterior border of trapezius and the clavicle, and is split into the occipital and the subclavian or omoclavicular triangles. A bone behind sternocleidomastoid and just above the clavicle is in the posterior triangle, and the carotid, submandibular and submental triangles all belong to the anterior triangle. That the omohyoid separates the occipital part from the subclavian part is beyond the course.",
    "notes": [
     "The submental triangle is a midline triangle under the chin, part of the anterior triangle.",
     "The carotid triangle is a subdivision of the anterior triangle, in front of sternocleidomastoid.",
     "",
     "The submandibular triangle is high in the anterior triangle, under the mandible."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-neck-triangles/01.webp",
      "lec": "The forgotten triangles of the neck",
      "n": 1
     },
     {
      "src": "files/slides/anat3-neck-triangles/02.webp",
      "lec": "The forgotten triangles of the neck",
      "n": 2
     }
    ],
    "answer": 2
   },
   {
    "q": "The bone travelled from the pharyngeal wall out to the side of the neck. What lies lateral to the pharynx?",
    "options": [
     "The prevertebral fascia in front of the cervical spine, separated from it by loose areolar tissue",
     "The neck's neurovascular bundle and the styloid process with its muscles and ligaments",
     "The nasal cavities, the mouth and the larynx, into which the pharynx opens on this side",
     "The posterior part of the body of the sphenoid and the basilar part of the occipital bone"
    ],
    "why": "The lecture gives the lateral relation of the pharynx as the neurovascular bundle of the neck and the styloid process with its muscles and ligaments. Behind it lie the prevertebral fascia and the spine, in front it opens into the nose, mouth and larynx, and above it is the skull base. A sharp bone working laterally passes close to the great vessels of the neck.",
    "notes": [
     "That is the posterior relation.",
     "",
     "Those are the anterior openings of the pharynx.",
     "That is the superior boundary, the base of the skull."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pharynx/10.webp",
      "lec": "Anatomy of the pharynx",
      "n": 10
     }
    ],
    "answer": 1
   }
  ]
 },
 {
  "id": "anat3-case-missing-nerve",
  "subject": "anat3",
  "lecs": [
   "anat3-thyroid"
  ],
  "title": "The nerve that was not in its groove",
  "stem": "A 48-year-old woman has a bilateral multinodular goitre that has grown over two years and causes mild compression at the front of her neck. She is euthyroid and has no difficulty breathing or swallowing, and ultrasound shows multiple nodules in both lobes, the largest on the right. A cervicothoracic CT before surgery shows that her right subclavian artery arises from the left side of the aortic arch, with no brachiocephalic trunk, and passes behind the trachea and oesophagus. She has a total thyroidectomy through a Kocher collar incision with nerve monitoring, and the left recurrent laryngeal nerve is found and preserved first. On the right, the nerve is not in the tracheoesophageal groove, and the surgeons find a branch coming straight off the vagus in the neck and running transversely to the larynx.",
  "source": {
   "t": "Intraoperative Identification of a Non-recurrent Laryngeal Nerve Associated With an Aberrant Right Subclavian Artery During Thyroidectomy: A Case Report",
   "j": "Pais Moreira H et al. Cureus, 2025",
   "pub": "Cureus, 2025",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12425169/"
  },
  "dx": "A right non-recurrent inferior laryngeal nerve associated with an aberrant right subclavian artery. The nerve was preserved and she had no voice change or hypocalcaemia. The embryology of this variant is beyond the course.",
  "qs": [
   {
    "q": "Why could the right inferior laryngeal nerve not take its usual recurrent course in this patient?",
    "options": [
     "It normally leaves the vagus at the level of the right subclavian artery, which in her arose from the left side of the arch",
     "It normally arises from the external branch of the superior laryngeal nerve, and descends to the subclavian artery",
     "It normally leaves the vagus to hook under the brachiocephalic trunk, and that trunk was missing from her arch",
     "It normally hooks under the inferior thyroid artery, a branch of the thyrocervical trunk of the subclavian artery"
    ],
    "why": "The lecture states that the right inferior laryngeal nerve originates from the vagus at the level of the right subclavian artery and then climbs toward the oesophageal angle. In her, the right subclavian artery did not come from a brachiocephalic trunk on the right but from the left side of the arch behind the oesophagus, so the nerve ran straight from the vagus to the larynx. This links a slide fact to the CT finding.",
    "notes": [
     "",
     "The inferior laryngeal nerve comes from the vagus. The external branch of the superior laryngeal nerve goes to the cricothyroid.",
     "The lecture places the origin of the right nerve at the level of the right subclavian artery, not the brachiocephalic trunk.",
     "The right nerve leaves the vagus at the level of the right subclavian artery and then passes in front of the branches of the inferior thyroid artery."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-thyroid/31.webp",
      "lec": "Anatomy of the thyroid gland",
      "n": 31
     },
     {
      "src": "files/slides/anat3-larynx/55.webp",
      "lec": "Anatomy of the larynx",
      "n": 55
     },
     {
      "src": "files/slides/anat3-thyroid/38.webp",
      "lec": "Anatomy of the thyroid gland",
      "n": 38
     }
    ],
    "answer": 0
   },
   {
    "q": "Her left nerve was dissected first and had a normal course. Which statements describe the normal left inferior laryngeal nerve?",
    "options": [
     "It runs along the oesotracheal angle in front of the left edge of the oesophagus",
     "It passes in front of the branches of the inferior thyroid artery, like the right nerve",
     "It arises from the vagus below the aortic arch",
     "It passes behind the branches of the inferior thyroid artery and the left inferior parathyroid"
    ],
    "why": "The left nerve leaves the vagus below the aortic arch, has a mediastinal course between the arch and the trachea, then runs in the oesotracheal angle. It passes behind the branches of the inferior thyroid artery and the left inferior parathyroid before going under the inferior constrictor. The right nerve, by contrast, passes in front of the inferior thyroid artery branches.",
    "notes": [
     "",
     "That is the course on the right. On the left the nerve passes behind the branches of the inferior thyroid artery.",
     "",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-thyroid/32.webp",
      "lec": "Anatomy of the thyroid gland",
      "n": 32
     },
     {
      "src": "files/slides/anat3-thyroid/31.webp",
      "lec": "Anatomy of the thyroid gland",
      "n": 31
     }
    ],
    "answers": [
     0,
     2,
     3
    ],
    "multi": true
   },
   {
    "q": "A total thyroidectomy puts the parathyroid glands at risk. Where does the inferior parathyroid gland usually lie?",
    "options": [
     "On the posteromedial border of the lateral lobe, above the end of the inferior thyroid artery",
     "In the isthmus, along its lower border where the inferior thyroid veins begin",
     "On the posteromedial border of the lateral lobe, below the end of the inferior thyroid artery",
     "At the upper pole of the lateral lobe, inside the superior thyroid pedicle with its artery and veins"
    ],
    "why": "Both parathyroids lie in the fat of the thyroid space on the posteromedial border of the lateral lobe. The inferior one is outside the inferior laryngeal nerve and below the end of the inferior thyroid artery. Keeping them and their blood supply protects calcium, because parathyroid hormone is hypercalcaemic.",
    "notes": [
     "The inferior parathyroid lies on that border but below the termination of the inferior thyroid artery, not above it.",
     "Both parathyroids lie on the posteromedial border of the lateral lobe, not in the isthmus.",
     "",
     "The superior pedicle carries the superior thyroid vessels to the upper pole. The inferior parathyroid lies on the posteromedial border of the lateral lobe."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-thyroid/34.webp",
      "lec": "Anatomy of the thyroid gland",
      "n": 34
     },
     {
      "src": "files/slides/anat3-thyroid/36.webp",
      "lec": "Anatomy of the thyroid gland",
      "n": 36
     },
     {
      "src": "files/slides/anat3-thyroid/46.webp",
      "lec": "Anatomy of the thyroid gland",
      "n": 46
     }
    ],
    "answer": 2
   },
   {
    "q": "Which statement about the vessels met during her total thyroidectomy is correct?",
    "options": [
     "The superior thyroid artery, a branch of the internal carotid, reaches the lobe at its posteromedial border",
     "The superior thyroid artery, first branch of the external carotid, forms the only true pedicle of the lobe",
     "The inferior thyroid artery, a branch of the thyrocervical trunk, forms the only true pedicle of the lobe",
     "The middle thyroid veins leave the posteromedial border of the lobe and drain into the external jugular vein"
    ],
    "why": "The superior thyroid artery is the first branch of the external carotid artery and, with its veins, makes the superior thyroid pedicle, the only true pedicle of each lobe, at the upper pole. The inferior thyroid artery comes from the thyrocervical trunk of the subclavian artery and reaches the posteromedial border of the lobe, close to the inferior laryngeal nerve. The middle thyroid veins leave the posterolateral border and drain into the internal jugular vein.",
    "notes": [
     "The superior thyroid artery is the first branch of the external carotid and approaches the upper pole of the lobe.",
     "",
     "The inferior thyroid artery does come from the thyrocervical trunk, but the only true pedicle is the superior one.",
     "The middle thyroid veins arise from the posterolateral border of the lobe and drain into the internal jugular vein."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-thyroid/36.webp",
      "lec": "Anatomy of the thyroid gland",
      "n": 36
     },
     {
      "src": "files/slides/anat3-thyroid/37.webp",
      "lec": "Anatomy of the thyroid gland",
      "n": 37
     },
     {
      "src": "files/slides/anat3-thyroid/38.webp",
      "lec": "Anatomy of the thyroid gland",
      "n": 38
     }
    ],
    "answer": 1
   }
  ]
 },
 {
  "id": "anat3-case-pulsing-neck-lump",
  "subject": "anat3",
  "lecs": [
   "anat3-neck-triangles"
  ],
  "title": "A lump that beats under the jaw",
  "stem": "A 42-year-old woman has had a painless, pulsatile, firm swelling in her neck for about 1 year, with no pressure symptoms. It is a mass of about 4 x 3 cm on the left side of the neck near the angle of the mandible, in the left jugulo carotid region. It moves more from side to side than up and down, pulsation is felt on deep palpation and a faint bruit is heard. Doppler ultrasound shows a well-defined hypoechoic mass with increased vascularity at the left carotid bifurcation that splays the internal and external carotid arteries. On CT it measures 4.5 x 4 x 3 cm and abuts the anterior wall of the left internal jugular vein.",
  "source": {
   "t": "Carotid body tumor: a case report and literature review",
   "j": "Hoang VT et al. Journal of Radiology Case Reports, 2019",
   "pub": "the Journal of Radiology Case Reports, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6738487/"
  },
  "dx": "Carotid body tumour, a paraganglioma of the carotid bifurcation, Shamblin grade II, removed surgically with an uneventful recovery. The tumour itself is beyond the course.",
  "qs": [
   {
    "q": "The mass lies at the carotid bifurcation, near the angle of the mandible. Which major triangle of the neck contains it, and what are its boundaries?",
    "options": [
     "The posterior triangle, bounded by the anterior border of sternocleidomastoid, the midline and the mandible",
     "The anterior triangle, bounded by the posterior border of sternocleidomastoid, the trapezius and the clavicle",
     "The anterior triangle, bounded by the anterior border of sternocleidomastoid, the midline and the mandible",
     "The posterior triangle, bounded by the posterior border of sternocleidomastoid, the trapezius and the clavicle"
    ],
    "why": "The anterior triangle lies between the anterior border of sternocleidomastoid laterally, the midline medially and the lower border of the mandible above. The posterior triangle lies behind sternocleidomastoid, in front of trapezius and above the clavicle. The carotid bifurcation lies in Farabeuf's triangle, inside the carotid triangle, which is a subdivision of the anterior triangle.",
    "notes": [
     "These are the boundaries of the anterior triangle, not the posterior one, and the bifurcation lies in the anterior triangle.",
     "These are the boundaries of the posterior triangle, not the anterior one.",
     "",
     "These are the boundaries of the posterior triangle, but the carotid bifurcation lies in the carotid triangle, a subdivision of the anterior triangle."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-neck-triangles/01.webp",
      "lec": "The forgotten triangles of the neck",
      "n": 1
     },
     {
      "src": "files/slides/anat3-neck-triangles/02.webp",
      "lec": "The forgotten triangles of the neck",
      "n": 2
     }
    ],
    "answer": 2
   },
   {
    "q": "Surgeons look for the carotid bifurcation in the carotid triangle. What are its boundaries?",
    "options": [
     "The superior belly of omohyoid above, sternocleidomastoid behind, and the midline of the neck in front",
     "The superior belly of omohyoid below, stylohyoid and posterior belly of digastric above, and sternocleidomastoid behind",
     "The anterior bellies of the two digastric muscles on either side, below the chin in the midline",
     "The anterior and posterior bellies of digastric below, and the lower border of the mandible above"
    ],
    "why": "The carotid triangle is bounded below and in front by the superior belly of omohyoid, above by the stylohyoid and posterior belly of digastric, and behind by sternocleidomastoid. It is the part of the anterior triangle where the carotid bifurcation, and this tumour, are found.",
    "notes": [
     "The carotid triangle has the superior belly of omohyoid below it, and the stylohyoid with the posterior belly of digastric above it.",
     "",
     "That is the submental triangle.",
     "That is the submandibular triangle."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-neck-triangles/02.webp",
      "lec": "The forgotten triangles of the neck",
      "n": 2
     },
     {
      "src": "files/slides/anat3-neck-triangles/01.webp",
      "lec": "The forgotten triangles of the neck",
      "n": 1
     }
    ],
    "answer": 1
   },
   {
    "q": "Surgeons use the triangle of Farabeuf as a landmark for the carotid bifurcation. Which structures bound it?",
    "options": [
     "The internal jugular vein behind, the common facial vein in front and below, and the hypoglossal nerve above",
     "The greater cornu of the hyoid below, the posterior belly of digastric above and the hyoglossus behind",
     "The hypoglossal nerve above, the intermediate tendon of digastric below and the mylohyoid behind",
     "The hypoglossal nerve above, and the anterior and posterior bellies of digastric with their tendon below"
    ],
    "why": "Farabeuf's triangle lies inside the carotid triangle. It is bounded posteriorly by the internal jugular vein, anteroinferiorly by the common facial vein and superiorly by the hypoglossal nerve. It contains the carotid bifurcation and the jugulodigastric node, so it is a reliable landmark for the bifurcation.",
    "notes": [
     "",
     "That is Beclard's triangle.",
     "That is Pirogoff's triangle, the posterior continuation of Lesser's triangle.",
     "That is Lesser's triangle, inside the submandibular triangle."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-neck-triangles/02.webp",
      "lec": "The forgotten triangles of the neck",
      "n": 2
     }
    ],
    "answer": 0
   },
   {
    "q": "Doppler showed the mass splaying the internal and external carotid arteries apart. Which statement about the external carotid artery near its origin is correct?",
    "options": [
     "It begins at the level of the cricoid cartilage, with the internal jugular vein at first medial to it",
     "It begins behind the neck of the mandible, inside the substance of the parotid gland",
     "It begins at the upper border of the thyroid cartilage, at first medial to the internal carotid",
     "It begins at the level of the hyoid bone, at first lateral to the internal carotid artery"
    ],
    "why": "The external carotid artery begins at the level of the upper border of the thyroid cartilage. At first it lies medial to the internal carotid artery, then it passes backward and lateral to it as it ascends. The internal jugular vein lies first lateral and then posterior to it, and the artery ends in the parotid gland behind the neck of the mandible. A mass at the bifurcation sits between the two carotids and pushes them apart.",
    "notes": [
     "It begins at the upper border of the thyroid cartilage, and the internal jugular vein lies first lateral, then posterior to it.",
     "That is where the external carotid ends, dividing into the superficial temporal and maxillary arteries, not where it begins.",
     "",
     "The lecture gives the upper border of the thyroid cartilage as its origin, and it lies medial to the internal carotid at first."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply/10.webp",
      "lec": "Blood supply of the facio-maxillary region",
      "n": 10
     },
     {
      "src": "files/slides/anat3-blood-supply/13.webp",
      "lec": "Blood supply of the facio-maxillary region",
      "n": 13
     },
     {
      "src": "files/slides/anat3-blood-supply/15.webp",
      "lec": "Blood supply of the facio-maxillary region",
      "n": 15
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "anat3-case-no-folic-acid",
  "subject": "anat3",
  "lecs": [
   "anat3-neuro-intro"
  ],
  "title": "A first pregnancy with no checkups",
  "stem": "A 22-year-old woman from a rural area in Nepal is in her first pregnancy and has had no antenatal checkups. She did not take folic acid before or after conception, nor any iron or calcium. Her periods stopped 6 months ago and she confirmed the pregnancy with a home urine test 2 months after they stopped, and her fundal height corresponds to 24 weeks. Ultrasound shows absence of the cranial vault above the orbits, with brain tissue covered by a membrane, herniated posteriorly and floating in the amniotic fluid, and no fetal cardiac activity. After induction she delivers a stillborn female fetus of about 850 grams with Apgar scores of 0 at 1 and 5 minutes, who also has a lumbar defect involving the skin and vertebrae of about 1.9 x 1.3 cm.",
  "source": {
   "t": "Acrania with exencephaly and spinal Myeloschisis in a young pregnant woman from Rural Nepal: A curious case report",
   "j": "Katwal S et al. Radiology Case Reports, 2024",
   "pub": "Radiology Case Reports, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11647122/"
  },
  "dx": "Acrania with exencephaly together with a lumbar spinal myeloschisis, two neural tube defects in one fetus. Exencephaly as a step toward anencephaly and the role of folic acid are beyond the course.",
  "qs": [
   {
    "q": "From which germ layer, and through which sequence, does the tissue that failed here normally form?",
    "options": [
     "Mesoderm, which forms the neural groove, then the neural plate, then the closed neural tube",
     "Endoderm, which forms the neural plate, then the closed neural tube, then the neural groove",
     "Ectoderm, which forms the neural plate, then the neural groove, then the closed neural tube",
     "Ectoderm, which forms the neural groove, then the neural plate, then the closed neural tube"
    ],
    "why": "The whole nervous system comes from ectoderm, apart from its blood vessels and some elements. During neurulation the ectoderm thickens into the neural plate, which folds into the neural groove, which closes into the neural tube between day 18 and day 28.",
    "notes": [
     "The whole nervous system comes from ectoderm, apart from its blood vessels and some elements, and the plate comes before the groove.",
     "The whole nervous system comes from ectoderm, and the groove comes before the closed tube.",
     "",
     "The layer is right, but the order is plate, then groove, then tube."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-neuro-intro/24.webp",
      "lec": "Introduction and embryological development of the CNS",
      "n": 24
     },
     {
      "src": "files/slides/anat3-neuro-intro/23.webp",
      "lec": "Introduction and embryological development of the CNS",
      "n": 23
     }
    ],
    "answer": 2
   },
   {
    "q": "This fetus had an open defect at the head end and another in the lumbar region. Which statement best matches the two sites?",
    "options": [
     "The head defect fits the anterior neuropore, closing about day 25, and the lumbar one the posterior neuropore, about day 27",
     "Both defects fit the anterior neuropore, which closes about day 25, after the posterior neuropore has closed",
     "The head defect fits the posterior neuropore, closing about day 27, and the lumbar one the anterior neuropore, about day 25",
     "Both defects arise in the fifth week, when the secondary vesicles form after the neural tube has closed"
    ],
    "why": "The neural tube closes between day 18 and day 28 and its two ends stay open longest as neuropores. The anterior neuropore at the head end closes around day 25 and the posterior neuropore at the tail end around day 27. A failure at the head end gives a cranial defect such as anencephaly, and a failure at the tail end gives spina bifida.",
    "notes": [
     "",
     "The lumbar region is the tail end, closed by the posterior neuropore around day 27, after the anterior one.",
     "The two neuropores are the other way round. The anterior one is at the head end.",
     "Closure of the neural tube is over by day 28, so a failure of closure happens before the secondary vesicles of week 5."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-neuro-intro/23.webp",
      "lec": "Introduction and embryological development of the CNS",
      "n": 23
     },
     {
      "src": "files/slides/anat3-neuro-intro/29.webp",
      "lec": "Introduction and embryological development of the CNS",
      "n": 29
     }
    ],
    "answer": 0
   },
   {
    "q": "In this fetus the cranial vault was absent, and the lumbar defect involved the skin and vertebrae. How does the lecture describe the normal protection of the central nervous system?",
    "options": [
     "It is encased in the skull and spine, reinforced by neuroglia and cushioned by CSF",
     "It is encased in the skull and spine, reinforced by meninges and cushioned by CSF",
     "It is encased in the skull and spine, reinforced by neuroglia and cushioned by perilymph",
     "It is encased in the skull and spine, reinforced by meninges and cushioned by perilymph"
    ],
    "why": "The central nervous system is the brain and the spinal cord. It is encased in the bony skull and vertebral column, reinforced by the meninges and cushioned by cerebrospinal fluid. In this fetus the bony cover was missing over the brain and over the lumbar cord, leaving nervous tissue exposed.",
    "notes": [
     "The CNS is reinforced by the meninges. Neuroglia are supportive cells inside nervous tissue.",
     "",
     "The CNS is reinforced by the meninges and cushioned by CSF. Neuroglia are supportive cells inside nervous tissue, and perilymph is the fluid of the bony labyrinth of the ear.",
     "The CNS is cushioned by CSF. Perilymph is the fluid of the bony labyrinth of the ear."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-neuro-intro/14.webp",
      "lec": "Introduction and embryological development of the CNS",
      "n": 14
     },
     {
      "src": "files/slides/anat3-neuro-intro/15.webp",
      "lec": "Introduction and embryological development of the CNS",
      "n": 15
     },
     {
      "src": "files/slides/anat3-neuro-intro/19.webp",
      "lec": "Introduction and embryological development of the CNS",
      "n": 19
     },
     {
      "src": "files/slides/anat3-ear-2/04.webp",
      "lec": "Anatomy of the ear, part 2: the inner ear",
      "n": 4
     }
    ],
    "answer": 1
   },
   {
    "q": "The brain tissue herniating above the orbits belongs mainly to the future cerebral hemispheres. From which vesicles do they develop?",
    "options": [
     "The rhombencephalon, through the metencephalon",
     "The mesencephalon, which stays a single vesicle",
     "The diencephalon, around the third ventricle",
     "The prosencephalon, through the telencephalon"
    ],
    "why": "Three primary vesicles appear first: prosencephalon, mesencephalon and rhombencephalon. The prosencephalon then splits into the telencephalon, the future cerebrum, and the diencephalon. The mesencephalon stays single, and the rhombencephalon gives the metencephalon and the myelencephalon.",
    "notes": [
     "The metencephalon gives the pons and the cerebellum, not the hemispheres.",
     "The mesencephalon remains the mesencephalon and becomes the midbrain.",
     "The diencephalon is the other part of the prosencephalon and holds the third ventricle. The hemispheres come from the telencephalon.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-neuro-intro/26.webp",
      "lec": "Introduction and embryological development of the CNS",
      "n": 26
     },
     {
      "src": "files/slides/anat3-neuro-intro/23.webp",
      "lec": "Introduction and embryological development of the CNS",
      "n": 23
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "anat3-case-lost-words",
  "subject": "anat3",
  "lecs": [
   "anat3-cerebrum"
  ],
  "title": "She could write the answer but not say it",
  "stem": "A 76-year-old right-handed woman with alcohol abuse, hyperlipidaemia, hypertension and asthma had stopped drinking 5 days earlier, after a fall in which she hit her head. She is brought in with confusion and slurred speech. She has difficulty finding words, but she follows basic commands and answers basic questions in writing. Strength is 5/5 and equal in all four limbs, and her NIH Stroke Scale score is 4. MRI shows a recent infarct in the left frontal and occipital lobes.",
  "source": {
   "t": "Confusion vs Broca Aphasia: A Case Report",
   "j": "Wang R et al. The Permanente Journal, 2019",
   "pub": "the Permanente Journal, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6907899/"
  },
  "dx": "Ischaemic stroke of the left frontal and occipital lobes presenting as Broca aphasia, first mistaken for confusion. Her speech was back to baseline within 2 weeks.",
  "qs": [
   {
    "q": "Her main problem was producing words. Where does the lecture place the area for speaking and writing?",
    "options": [
     "In the posterior superior temporal lobe, as Wernicke's area",
     "In the parietal lobe, where words are interpreted",
     "In the insula, as the centre of language comprehension",
     "In the frontal lobe, as Broca's area"
    ],
    "why": "The functional anatomy slide puts speech production, speaking and writing, in the frontal lobe as Broca's area. Wernicke's area, for understanding language, is in the posterior superior temporal lobe and is linked to Broca's area by a pathway. Her infarct involved the left frontal lobe. The report notes that she could answer basic questions in writing while struggling to answer verbally, and she communicated by writing until her speech recovered. The slide groups speaking and writing under Broca's area as a simplification, so a frontal lesion does not always abolish writing, and how much writing is spared in Broca aphasia is beyond the course.",
    "notes": [
     "Wernicke's area serves understanding of language, which she kept.",
     "The parietal lobe interprets language and words, but speaking and writing belong to Broca's area in the frontal lobe.",
     "The insula has roles in speech articulation and swallowing, but language comprehension is Wernicke's area.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-cerebrum/54.webp",
      "lec": "Anatomy of the cerebrum",
      "n": 54
     },
     {
      "src": "files/slides/anat3-cerebrum/58.webp",
      "lec": "Anatomy of the cerebrum",
      "n": 58
     }
    ],
    "answer": 3
   },
   {
    "q": "Why does a left-sided lesion matter so much for language in a right-handed woman?",
    "options": [
     "The left hemisphere is dominant for hand use and language in about 92% of people",
     "The left hemisphere controls spatial, artistic and musical skills, on which speech depends",
     "Both hemispheres share language equally, so a lesion on either side gives aphasia",
     "The right hemisphere controls speech and writing in most right-handed people"
    ],
    "why": "The lecture states that the left hemisphere controls speech, comprehension, arithmetic and writing, and is dominant for hand use and language in about 92% of people. The right hemisphere leans toward spatial, artistic and musical skills.",
    "notes": [
     "",
     "Spatial, artistic and musical skills belong to the right hemisphere. The left one controls speech, comprehension, arithmetic and writing.",
     "Not all functions of the hemispheres are shared, and language is lateralised to the left.",
     "In most people, including right-handers, speech and writing are controlled by the left hemisphere."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-cerebrum/52.webp",
      "lec": "Anatomy of the cerebrum",
      "n": 52
     }
    ],
    "answer": 0
   },
   {
    "q": "Her MRI also showed an infarct in the left occipital lobe. Which function does the lecture give to that lobe?",
    "options": [
     "It interprets vision, including colour, light and movement",
     "It handles hearing and memory, and the understanding of language",
     "It handles touch, pain and temperature through the sensory strip",
     "It handles taste, visceral sensation and the perception of pain"
    ],
    "why": "The functional anatomy slide gives the occipital lobe the interpretation of vision, colour, light and movement. Touch, pain and temperature belong to the sensory strip of the parietal lobe, hearing, memory and the understanding of language to the temporal lobe, and taste and visceral sensation to the insula. Whether her occipital infarct affected her vision is not given in the case.",
    "notes": [
     "",
     "Hearing, memory and the understanding of language belong to the temporal lobe.",
     "Touch, pain and temperature belong to the sensory strip of the parietal lobe.",
     "Taste, visceral sensation and pain perception are listed for the insular lobe."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-cerebrum/54.webp",
      "lec": "Anatomy of the cerebrum",
      "n": 54
     }
    ],
    "answer": 0
   },
   {
    "q": "Her strength was normal on both sides. Which statement about the motor pathway explains this best?",
    "options": [
     "The infarct spared the basal ganglia, which carry the voluntary motor command down to the spinal cord",
     "The infarct spared the postcentral gyrus, where the corticospinal tract starts before crossing in the medulla",
     "The infarct was on the left, and the left hemisphere moves the left side because the tract does not cross",
     "The infarct spared the precentral gyrus, where the corticospinal tract starts before crossing in the medulla"
    ],
    "why": "The corticospinal tract starts mainly in the primary motor cortex, which occupies the precentral gyrus of the frontal lobe, in front of the central sulcus. It descends through the internal capsule and cerebral peduncles before most fibres cross in the medulla. A left lesion that reached it would weaken the right side. Her normal strength means the infarct missed the motor strip and its fibres.",
    "notes": [
     "The basal ganglia fine-tune movement and send their output to the thalamus and back to the cortex. The corticospinal tract carries the command.",
     "The postcentral gyrus is behind the central sulcus, in the parietal lobe, and holds the sensory strip. The voluntary motor cortex occupies the precentral gyrus.",
     "Most corticospinal fibres cross in the medulla, and each hemisphere controls the opposite side of the body.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-cerebrum/55.webp",
      "lec": "Anatomy of the cerebrum",
      "n": 55
     },
     {
      "src": "files/slides/anat3-descending-tracts/25.webp",
      "lec": "Functional anatomy: the descending tracts",
      "n": 27
     },
     {
      "src": "files/slides/anat3-cerebrum/23.webp",
      "lec": "Anatomy of the cerebrum",
      "n": 23
     },
     {
      "src": "files/slides/anat3-cerebrum/18.webp",
      "lec": "Anatomy of the cerebrum",
      "n": 18
     },
     {
      "src": "files/slides/anat3-cerebrum/54.webp",
      "lec": "Anatomy of the cerebrum",
      "n": 54
     },
     {
      "src": "files/slides/anat3-cerebrum/51.webp",
      "lec": "Anatomy of the cerebrum",
      "n": 51
     },
     {
      "src": "files/slides/anat3-cerebrum/49.webp",
      "lec": "Anatomy of the cerebrum",
      "n": 49
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "anat3-case-flinging-leg",
  "subject": "anat3",
  "lecs": [
   "anat3-diencephalon",
   "anat3-cerebrum"
  ],
  "title": "A leg that would not keep still",
  "stem": "A 53-year-old woman is admitted with sudden abnormal movements of her left side. They began in her left leg 3 days before admission and grew worse over those 3 days, and they are jerky, irregular and involuntary. She has no history of hypertension, diabetes, headache, parkinsonism or other neurological disease. Her sensorium is normal and her deep tendon reflexes are symmetrically hypoactive. Her blood glucose on admission is 242 mg/dL, her HbA1c is 11.7% and her urine is negative for ketones. CT on day 1 is normal, and MRI 4 days later shows high signal in the right subthalamic nucleus, with a normal caudate and putamen.",
  "source": {
   "t": "Subthalamic Lesion on MR Imaging in a Patient with Nonketotic Hyperglycemia-Induced Hemiballism",
   "j": "Kim HJ et al. American Journal of Neuroradiology, 2008",
   "pub": "the American Journal of Neuroradiology, 2008",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8118868/"
  },
  "dx": "Left hemiballism caused by a right subthalamic nucleus lesion in nonketotic hyperglycaemia. It settled with clonazepam and insulin. The link with hyperglycaemia is beyond the course.",
  "qs": [
   {
    "q": "Where is the subthalamus, which holds the lesion?",
    "options": [
     "Below the thalamus and above the midbrain, with the hypothalamus as its lateral boundary",
     "Above the thalamus, under the body of the fornix and the choroid plexus of the third ventricle",
     "Behind the thalamus, in the posterior part of the roof of the third ventricle with the pineal gland",
     "Below the thalamus and above the midbrain, with the hypothalamus as its medial boundary"
    ],
    "why": "The subthalamus is the part of the diencephalon between the thalamus and the midbrain, with the hypothalamus as its medial boundary. The diencephalon slides add the internal capsule laterally and the red nucleus and substantia nigra behind it, and place the subthalamic nucleus medial to the internal capsule. Cerebrum slide 46 states these relations differently, with the substantia nigra in front and the internal capsule medial to the nucleus. The site flags that slide, so follow the diencephalon slides for those relations. This question does not depend on them.",
    "notes": [
     "The hypothalamus is the medial boundary of the subthalamus. Its lateral boundary is the internal capsule.",
     "The body of the fornix and the choroid plexus of the third ventricle are superior relations of the thalamus, not the site of the subthalamus.",
     "That describes the epithalamus, related to the posterior part of the roof of the third ventricle.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-diencephalon/26.webp",
      "lec": "Anatomy of the diencephalon",
      "n": 26
     },
     {
      "src": "files/slides/anat3-diencephalon/27.webp",
      "lec": "Anatomy of the diencephalon",
      "n": 27
     },
     {
      "src": "files/slides/anat3-diencephalon/11.webp",
      "lec": "Anatomy of the diencephalon",
      "n": 11
     },
     {
      "src": "files/slides/anat3-diencephalon/21.webp",
      "lec": "Anatomy of the diencephalon",
      "n": 21
     },
     {
      "src": "files/slides/anat3-cerebrum/46.webp",
      "lec": "Anatomy of the cerebrum",
      "n": 46
     }
    ],
    "answer": 3
   },
   {
    "q": "How does loss of the subthalamic nucleus produce violent, flinging movements?",
    "options": [
     "Its glutamatergic neurons excite the internal globus pallidus, which inhibits the thalamus, so a lesion releases movement",
     "It is a sensory relay to the cortex, so a lesion causes abnormal movement through a loss of sensation",
     "Its glutamatergic neurons excite the thalamus directly, so a lesion silences the thalamus and paralyses the opposite limbs",
     "Its GABAergic neurons inhibit the internal globus pallidus, which excites the thalamus, so a lesion releases movement"
    ],
    "why": "The subthalamic nucleus sends glutamatergic projections to the internal globus pallidus. The pallidal GABAergic neurons in turn decrease the activity of the thalamus and inhibit movement. A lesion lowers pallidal output, the thalamus is released, and the result is hemiballismus, as the lecture states.",
    "notes": [
     "",
     "It is part of the basal ganglia circuit and regulates movement through the globus pallidus.",
     "It projects to the internal globus pallidus, and a lesion causes excess movement, not paralysis.",
     "Its neurons are glutamatergic and excite the internal globus pallidus, whose GABAergic neurons inhibit the thalamus."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-diencephalon/28.webp",
      "lec": "Anatomy of the diencephalon",
      "n": 28
     },
     {
      "src": "files/slides/anat3-diencephalon/27.webp",
      "lec": "Anatomy of the diencephalon",
      "n": 27
     }
    ],
    "answer": 0
   },
   {
    "q": "Her lesion was on the right but her movements were on the left. Which explanation fits the lectures?",
    "options": [
     "Fibres from the subthalamic nucleus cross directly to the left spinal cord, without relaying through the thalamus or cortex",
     "The basal ganglia act through the thalamus on the cortex, and most corticospinal fibres then cross in the midbrain",
     "The basal ganglia act through the thalamus on the cortex of the opposite side, and each hemisphere controls its own side",
     "The basal ganglia act via the thalamus on the cortex of their own side, and each hemisphere controls the opposite side"
    ],
    "why": "The basal ganglia send their instructions to the thalamus, which relays them back to the cortex, and the command leaves through the pyramidal tract. Each hemisphere controls the opposite side because most corticospinal fibres cross in the medulla. A right-sided basal ganglia lesion therefore shows on the left.",
    "notes": [
     "The circuit returns to the cortex through the thalamus, and the command leaves through the pyramidal tract.",
     "Most corticospinal fibres cross in the medulla, not the midbrain.",
     "The thalamus relays the information back to the cortex, and the lecture states each hemisphere controls the opposite side.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-cerebrum/49.webp",
      "lec": "Anatomy of the cerebrum",
      "n": 49
     },
     {
      "src": "files/slides/anat3-cerebrum/51.webp",
      "lec": "Anatomy of the cerebrum",
      "n": 51
     },
     {
      "src": "files/slides/anat3-cerebrum/55.webp",
      "lec": "Anatomy of the cerebrum",
      "n": 55
     }
    ],
    "answer": 3
   },
   {
    "q": "Which statements about the subthalamic nucleus are correct?",
    "options": [
     "It is also known as the body of Luys",
     "It is a target of deep brain stimulation",
     "It belongs to the diencephalon but works as part of the basal ganglia circuit",
     "It is part of the dorsal striatum, together with the caudate and putamen"
    ],
    "why": "The subthalamic nucleus lies in the subthalamus, one of the four parts of the diencephalon, but is counted among the basal ganglia nuclei because of its connections. The paired nuclei are also called Luys' bodies, and they are a deep brain stimulation target in Parkinson disease. The dorsal striatum is the caudate nucleus with the putamen.",
    "notes": [
     "",
     "",
     "",
     "The dorsal striatum is the caudate and the putamen only."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-diencephalon/28.webp",
      "lec": "Anatomy of the diencephalon",
      "n": 28
     },
     {
      "src": "files/slides/anat3-diencephalon/04.webp",
      "lec": "Anatomy of the diencephalon",
      "n": 4
     },
     {
      "src": "files/slides/anat3-cerebrum/41.webp",
      "lec": "Anatomy of the cerebrum",
      "n": 41
     },
     {
      "src": "files/slides/anat3-cerebrum/46.webp",
      "lec": "Anatomy of the cerebrum",
      "n": 46
     }
    ],
    "answers": [
     0,
     1,
     2
    ],
    "multi": true
   }
  ]
 },
 {
  "id": "anat3-case-droop-and-weak",
  "subject": "anat3",
  "lecs": [
   "anat3-brainstem",
   "anat3-cerebrum",
   "anat3-eye-innervation"
  ],
  "title": "A drooping lid and a weak arm on opposite sides",
  "stem": "A 35-year-old woman comes to the emergency department with cognitive impairment, weakness of the right side of her body, double vision, a drooping left eyelid and her left eye turned outward. On evaluation she is mildly disoriented. Both pupils are equal and react to light. MRI shows a lesion in the left paramedian region of the midbrain with restricted diffusion, and MR angiography is normal.",
  "source": {
   "t": "Clinico-Radiological Correlation of Weber's Syndrome",
   "j": "Hatgaonkar A et al. Cureus, 2024",
   "pub": "Cureus, 2024",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10839420/"
  },
  "dx": "Weber syndrome, an acute ischaemic stroke of the left paramedian midbrain, treated with intravenous alteplase. Her symptoms reversed within a few days.",
  "qs": [
   {
    "q": "A drooping left lid and a left eye turned outward point to one cranial nerve. Where does it leave the brainstem?",
    "options": [
     "The oculomotor nerve leaves the midbrain between the two cerebral peduncles",
     "The abducens nerve leaves the anterior pons, beside the trigeminal nerve",
     "The oculomotor nerve leaves the anterior pons, beside the trigeminal nerve",
     "The trochlear nerve leaves the dorsal midbrain, then crosses to the ventral side"
    ],
    "why": "The oculomotor nerve supplies the medial rectus and the levator palpebrae superioris, so its loss leaves the eye turned outward and the lid drooping. Cranial nerve III emerges on the anterior surface of the midbrain, between the two cerebral peduncles, and a lesion in the paramedian midbrain can catch its fibres on their way out.",
    "notes": [
     "",
     "The abducens supplies the lateral rectus, so its loss would turn the eye inward, and it leaves at the bulbopontine groove. The trigeminal is the nerve that leaves the pons.",
     "Nerve III leaves the midbrain between the cerebral peduncles. The trigeminal is the nerve that leaves the pons.",
     "The trochlear nerve supplies only the superior oblique, so it cannot explain the ptosis or the outward eye."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-brainstem/12.webp",
      "lec": "Anatomy of the brainstem",
      "n": 12
     },
     {
      "src": "files/slides/anat3-brainstem/21.webp",
      "lec": "Anatomy of the brainstem",
      "n": 21
     },
     {
      "src": "files/slides/anat3-eye-innervation/16.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 16
     },
     {
      "src": "files/slides/anat3-pns/18.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 18
     }
    ],
    "answer": 0
   },
   {
    "q": "Why is her weakness on the right when the lesion is on the left?",
    "options": [
     "The corticospinal fibres in the left peduncle have already crossed, as they decussate in the upper midbrain",
     "The left oculomotor nerve carries motor fibres to the right limbs as well as to the eye muscles",
     "The corticospinal fibres do not cross, so the right weakness needs a second lesion on the right",
     "The corticospinal fibres in the left peduncle have not yet crossed, as they decussate in the lower medulla"
    ],
    "why": "The corticospinal tract runs through the internal capsule and cerebral peduncles and most of its fibres decussate in the lower medulla, at the pyramids. A left midbrain lesion damages them before they cross, so the weakness appears on the right, while the oculomotor nerve is hit on the left.",
    "notes": [
     "The decussation is in the lower medulla, below the midbrain.",
     "The oculomotor nerve supplies eye muscles and the levator palpebrae only.",
     "Most corticospinal fibres do cross, in the lower medulla.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-brainstem/16.webp",
      "lec": "Anatomy of the brainstem",
      "n": 16
     },
     {
      "src": "files/slides/anat3-cerebrum/55.webp",
      "lec": "Anatomy of the cerebrum",
      "n": 55
     },
     {
      "src": "files/slides/anat3-pns/18.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 18
     }
    ],
    "answer": 3
   },
   {
    "q": "Her picture is a cranial nerve palsy on one side with hemiplegia on the other. How does the lecture use this pattern?",
    "options": [
     "It is a cortical syndrome, and the side of the weakness gives the hemisphere holding the lesion",
     "It is an alternating syndrome, and the nerve involved gives the brainstem level of the lesion",
     "It is a spinal cord syndrome, and the level of the weakness gives the segment of the lesion",
     "It is a double lesion, one in each hemisphere, each one causing one of the two signs"
    ],
    "why": "The lecture defines an alternating syndrome as peripheral involvement of a cranial nerve with a hemiplegia, and says it locates the level of the lesion in the brainstem. Nerve III points to the midbrain, while nerves VI and VII leave at the bulbopontine groove and nerve XII leaves the medulla opposite the olive.",
    "notes": [
     "The lecture uses this association to locate a lesion in the brainstem, not the cortex.",
     "",
     "The lecture uses this association to locate a lesion in the brainstem, not the spinal cord.",
     "One brainstem lesion explains both signs, as an alternating syndrome."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-brainstem/36.webp",
      "lec": "Anatomy of the brainstem",
      "n": 36
     },
     {
      "src": "files/slides/anat3-brainstem/21.webp",
      "lec": "Anatomy of the brainstem",
      "n": 21
     }
    ],
    "answer": 1
   },
   {
    "q": "Which vessels does the lecture list for the blood supply of the brainstem, relevant to her midbrain infarct?",
    "options": [
     "The superior cerebellar artery",
     "The posterior cerebral artery and its peduncular branch",
     "The interpeduncular branches of the basilar artery",
     "The middle cerebral artery and its deep branches"
    ],
    "why": "The brainstem is supplied by the basilar artery and its branches. The lecture names the posterior cerebral artery and its peduncular branch, the superior cerebellar artery, the posterior choroidal artery and the interpeduncular branches of the basilar artery. Paramedian midbrain infarcts come from the small branches that enter around the interpeduncular fossa, which is beyond the course.",
    "notes": [
     "",
     "",
     "",
     "The middle cerebral artery is not among the vessels the lecture lists for the brainstem, which is supplied by the basilar artery and its branches."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-brainstem/34.webp",
      "lec": "Anatomy of the brainstem",
      "n": 34
     }
    ],
    "answers": [
     0,
     1,
     2
    ],
    "multi": true
   }
  ]
 }
]);
