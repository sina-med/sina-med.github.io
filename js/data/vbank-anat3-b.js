/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "anat3-v-mr-after-sinus-surgery",
  "subject": "anat3",
  "lecs": [
   "anat3-ocular-muscles"
  ],
  "title": "Double vision after nose surgery",
  "stem": "A 61-year-old woman with asthma and chronic rhinosinusitis with nasal polyps has endoscopic sinus surgery. In the recovery room she has severe pain in her left eye and cannot open it, and she is taken back to theatre at once for a bleed behind the eye. Double vision begins the same day. The next day her left eye is turned outward and its movement toward the nose is severely limited, while her right eye moves fully. Her pupils are round and reactive, and her vision is 20/30 in both eyes. CT shows a blood collection inside one of the left extraocular muscles.",
  "qs": [
   {
    "q": "Which muscle is most likely injured, and which nerve supplies it?",
    "options": [
     "The medial rectus, supplied by the abducens nerve",
     "The lateral rectus, supplied by the abducens nerve",
     "The medial rectus, supplied by the inferior branch of the oculomotor nerve",
     "The lateral rectus, supplied by the inferior branch of the oculomotor nerve"
    ],
    "why": "The left eye drifts outward and cannot turn in, so the muscle that adducts the eye has failed. The medial rectus arises from the common tendinous ring, inserts on the medial surface of the eyeball and only adducts, and it is supplied by the inferior branch of the oculomotor nerve, CN III. Her pupils are normal, so the parasympathetic fibres in the same branch are working, which fits damage to the muscle itself.",
    "notes": [
     "The medial rectus is the injured muscle, but the abducens nerve supplies only the lateral rectus. The medial rectus is supplied by the inferior branch of CN III.",
     "The lateral rectus abducts the eye. It is the muscle still pulling the eye outward here, not the injured one.",
     "",
     "The lateral rectus is supplied by the abducens nerve, not by CN III, and its loss would turn the eye inward, not outward."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ocular-muscles/09.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 9
     },
     {
      "src": "files/slides/anat3-ocular-muscles/12.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 12
     },
     {
      "src": "files/slides/anat3-ocular-muscles/19.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 19
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Medial Rectus Muscle Injuries After Functional Endoscopic Sinus Surgery: A Case Study",
   "j": "Alhashim MA et al. Cureus, 2024",
   "pub": "Cureus, 2024",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11238528/"
  },
  "dx": "Injury of the left medial rectus, with a blood collection inside the muscle, after endoscopic sinus surgery complicated by a bleed behind the eye. Six months later the thinned muscle was repaired surgically, which is beyond the course, and the double vision resolved."
 },
 {
  "id": "anat3-v-blind-spot-pressure",
  "subject": "anat3",
  "lecs": [
   "anat3-ocular-muscles",
   "anat3-eye-innervation",
   "anat3-ocular-clinical"
  ],
  "title": "Headaches and brief blackouts of vision",
  "stem": "A previously healthy 20-year-old woman has had headaches for 6 weeks, much worse over the past week, and blurred vision in her right eye for 3 days. She has blackouts of vision lasting seconds when she changes position and a pulsing noise in her ears, and she has gained 9 kg in 2 months. Her visual acuity is normal, and the fundus shows severe papilloedema in both eyes. Visual field testing shows that the blind spot is enlarged in both eyes, and a lumbar puncture gives an opening pressure above 60 cm of water.",
  "qs": [
   {
    "q": "The blind spot on her visual field corresponds to which part of the retina, and why does that part give no vision?",
    "options": [
     "The optic disc, where the optic nerve fibres leave and there are no photoreceptors",
     "The macula, whose centre has no retinal vessels to keep its photoreceptors alive",
     "The ora serrata, where the light receptive neural layer of the retina ends",
     "The fovea, where the cones are packed so tightly that there is no room for rods"
    ],
    "why": "The blind spot is the optic disc, the place in the fundus where the axons of the ganglion cells gather and leave the eyeball as the optic nerve. The disc has no photoreceptors, so light falling on it is not detected. Papilloedema is swelling of the disc from raised intracranial pressure, which reaches the disc through the cerebrospinal fluid in the subarachnoid space around the optic nerve, so the swollen disc and the blind spot both grow.",
    "notes": [
     "",
     "The centre of the macula, the fovea, has no retinal blood vessels, but it contains the special cones for visual acuity, so it sees well. Beyond the course: it is fed from the choroid behind it.",
     "The neural layer does end along the ora serrata, but that is at the front of the retina, while the blind spot lies in the fundus where the optic nerve leaves.",
     "The fovea is densely packed with cones and gives the sharpest, high acuity vision. It is not a blind spot."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ocular-muscles/21.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 21
     },
     {
      "src": "files/slides/anat3-ocular-muscles/22.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 22
     },
     {
      "src": "files/slides/anat3-ocular-muscles/23.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 23
     },
     {
      "src": "files/slides/anat3-eye-innervation/06.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 6
     },
     {
      "src": "files/slides/anat3-ocular-clinical/30.webp",
      "lec": "Clinical and applied anatomy of ocular muscles and eyeball",
      "n": 30
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Recovery of vision in fulminant idiopathic intracranial hypertension",
   "j": "Micieli A et al. CMAJ, 2019",
   "pub": "CMAJ, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6565394"
  },
  "dx": "Idiopathic intracranial hypertension with severe swelling of both optic discs. Her vision recovered after a ventriculoperitoneal shunt, which is beyond the course."
 },
 {
  "id": "anat3-v-occipital-stroke-field",
  "subject": "anat3",
  "lecs": [
   "anat3-ocular-muscles"
  ],
  "title": "Flashing lights after lifting a heavy load",
  "stem": "A 61-year-old man had dizziness and a headache right after lifting a heavy object. Since then he has been unable to see to one side and has noticed flashing lights on that side, and four days later he comes to an eye clinic. MRI 6 days after the onset shows a patchy acute infarct in the left occipital cortex, and MR angiography shows no lesion in the large arteries of the head and neck.",
  "qs": [
   {
    "q": "Which visual field loss is expected from this infarct?",
    "options": [
     "Loss of the left half of the visual field in both eyes",
     "Loss of the temporal half of the field in both eyes",
     "Loss of the whole visual field of the left eye",
     "Loss of the right half of the visual field in both eyes"
    ],
    "why": "The left occipital cortex is the primary visual cortex at the end of the left optic tract and optic radiation. The left optic tract carries the uncrossed fibres of the left temporal retina and the crossed fibres of the right nasal retina, and together these see the right half of the visual field. Damage behind the chiasm, from the optic tract to the cortex, therefore takes away the right half of the field in both eyes.",
    "notes": [
     "The left half of the visual field is carried to the right occipital cortex. The left cortex receives the right half.",
     "Loss of both temporal fields comes from damage to the crossing fibres in the optic chiasm.",
     "Loss of all vision in one eye comes from cutting that eye's optic nerve, in front of the chiasm, not from damage to the cortex.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ocular-muscles/27.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 27
     },
     {
      "src": "files/slides/anat3-ocular-muscles/28.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 28
     },
     {
      "src": "files/slides/anat3-ocular-muscles/29.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 29
     },
     {
      "src": "files/slides/anat3-ocular-muscles/32.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 32
     },
     {
      "src": "files/slides/anat3-ocular-muscles/33.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 33
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Late emergence of macular sparing in a stroke patient: Clinical Case Report",
   "j": "Shin HY et al. Medicine (Baltimore), 2017",
   "pub": "Medicine (Baltimore), 2017",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5521927"
  },
  "dx": "Left occipital infarct with a right homonymous hemianopia, put down to untreated atrial fibrillation. Over the following months a central part of the field came back, called macular sparing, which is beyond the course."
 },
 {
  "id": "anat3-v-lid-and-upgaze",
  "subject": "anat3",
  "lecs": [
   "anat3-ocular-muscles",
   "anat3-eye-innervation"
  ],
  "title": "A droopy lid and trouble looking up",
  "stem": "A 74-year-old woman with hypertension wakes up with a drooping right upper eyelid and double vision. Upward movement of her right eye is limited and the vertical double vision is worse when she looks up, while depression, abduction and adduction of the right eye are normal. Her pupils react normally, her vision is 20/30 in both eyes, and the rest of her neurological examination is normal.",
  "qs": [
   {
    "q": "The weak muscles share their nerve supply from which nerve or branch?",
    "options": [
     "The superior branch of the oculomotor nerve",
     "The sympathetic fibres of the carotid plexus",
     "The trochlear nerve, CN IV",
     "The inferior branch of the oculomotor nerve"
    ],
    "why": "A drooping lid with weak elevation of the eye points to the levator palpebrae superioris and the superior rectus. Both are supplied by the superior branch of the oculomotor nerve. The inferior branch supplies the medial and inferior recti, the inferior oblique and the parasympathetic fibres to the pupil, and adduction, depression and the pupils are all normal here.",
    "notes": [
     "",
     "Of these muscles, the sympathetic fibres supply the deep layer of the levator, the superior tarsal muscle, but not the superior rectus, so they cannot explain weak elevation of the eye.",
     "The trochlear nerve supplies only the superior oblique, which depresses the eye. It cannot explain a drooping lid.",
     "The inferior branch supplies the medial and inferior recti and the pupil, which all work here, and it does not reach the levator, so it cannot explain the drooping lid."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ocular-muscles/09.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 9
     },
     {
      "src": "files/slides/anat3-ocular-muscles/12.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 12
     },
     {
      "src": "files/slides/anat3-ocular-muscles/14.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 14
     },
     {
      "src": "files/slides/anat3-eye-innervation/10.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 10
     },
     {
      "src": "files/slides/anat3-eye-innervation/11.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 11
     },
     {
      "src": "files/slides/anat3-eye-innervation/31.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 31
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Clinical Reasoning: A 74-Year-Old Woman Presenting With Monocular Ptosis and Binocular Diplopia",
   "j": "Liu Z et al. Neurology, 2023",
   "pub": "Neurology, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10624488"
  },
  "dx": "A small infarct in the medial right cerebral peduncle of the midbrain, damaging the oculomotor fibres bound for the superior rectus and levator palpebrae superioris. The cause, disease at the origin of the right posterior cerebral artery, is beyond the course, and she improved within a month."
 },
 {
  "id": "anat3-v-teen-central-spot",
  "subject": "anat3",
  "lecs": [
   "anat3-ocular-muscles",
   "anat3-eye-innervation"
  ],
  "title": "A dark spot in the middle of his view",
  "stem": "A 15-year-old boy has painless, gradual loss of vision that began in his right eye with a dark spot in the centre of his view and washed out colours around it. His left eye was affected within 3 months, and he can now only perceive light with either eye. Funduscopy shows optic atrophy in both eyes, and MRI of the brain and orbits and the cerebrospinal fluid are normal. Optical coherence tomography at 5 months shows a severe loss of one type of retinal cell in both eyes, with thinning of the macula.",
  "qs": [
   {
    "q": "Loss of which retinal cells best explains the atrophy of both optic nerves?",
    "options": [
     "Pigmented epithelial cells",
     "Bipolar cells",
     "Cone photoreceptors",
     "Ganglion cells"
    ],
    "why": "Light passes through the retina to the photoreceptors, whose signal goes back through the bipolar cells to the ganglion cells. The axons of the ganglion cells join together at the optic disc and form the optic nerve. When the ganglion cells die, their axons are lost, so the optic nerve wastes away.",
    "notes": [
     "The pigmented cell layer absorbs light to reduce scattering inside the eye. It sends no fibres into the optic nerve.",
     "Bipolar cells link the photoreceptors to the ganglion cells, but they stay inside the retina and do not form the optic nerve.",
     "Cones serve visual acuity and colour, but they pass their signal on through other cells and send no axons into the optic nerve.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ocular-muscles/21.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 21
     },
     {
      "src": "files/slides/anat3-ocular-muscles/23.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 23
     },
     {
      "src": "files/slides/anat3-ocular-muscles/25.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 25
     },
     {
      "src": "files/slides/anat3-ocular-muscles/26.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 26
     },
     {
      "src": "files/slides/anat3-eye-innervation/03.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 3
     },
     {
      "src": "files/slides/anat3-eye-innervation/05.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 5
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "The first genetically authenticated case of Leber hereditary optic neuropathy in Sri Lanka: a case report and review of the literature",
   "j": "Gunawardena K et al. Journal of Medical Case Reports, 2023",
   "pub": "the Journal of Medical Case Reports, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9898959"
  },
  "dx": "Leber hereditary optic neuropathy, confirmed by the mitochondrial DNA variant m.14484T>C, which his mother and two sisters also carry without symptoms. The genetics is beyond the course."
 },
 {
  "id": "anat3-v-front-floor-fracture",
  "subject": "anat3",
  "lecs": [
   "anat3-ocular-muscles"
  ],
  "title": "A ball to the cheek",
  "stem": "A 30-year-old man is hit on the cheek by a ball. CT shows a small fracture at the front of the orbital floor, on the maxilla just behind the lacrimal fossa, and the only extraocular muscle that arises from this spot is swollen.",
  "qs": [
   {
    "q": "Which movement does the injured muscle normally help produce, and which nerve supplies it?",
    "options": [
     "Elevation of the eye, through the trochlear nerve",
     "Depression of the eye, through the inferior branch of the oculomotor nerve",
     "Depression of the eye, through the trochlear nerve",
     "Elevation of the eye, through the inferior branch of the oculomotor nerve"
    ],
    "why": "The inferior oblique is the only extraocular muscle that arises at the front of the orbit, from the anterior floor on the maxilla behind the lacrimal fossa. It inserts on the posterior temporoinferior quadrant of the eyeball, and from there it elevates, abducts and extorts the eye. It is supplied by the inferior branch of the oculomotor nerve.",
    "notes": [
     "The inferior oblique does elevate the eye, but the trochlear nerve supplies only the superior oblique.",
     "The inferior branch also supplies the inferior rectus, which depresses the eye, but the inferior rectus arises from the common tendinous ring at the apex.",
     "This pairing describes the superior oblique, which arises from the body of the sphenoid at the back of the orbit, not from the orbital floor.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ocular-muscles/03.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 3
     },
     {
      "src": "files/slides/anat3-ocular-muscles/09.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 9
     },
     {
      "src": "files/slides/anat3-ocular-muscles/12.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 12
     },
     {
      "src": "files/slides/anat3-ocular-muscles/13.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 13
     },
     {
      "src": "files/slides/anat3-ocular-muscles/15.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 15
     }
    ],
    "answer": 3
   }
  ],
  "teach": true
 },
 {
  "id": "anat3-v-blind-eye-bike",
  "subject": "anat3",
  "lecs": [
   "anat3-eye-innervation",
   "anat3-ocular-muscles"
  ],
  "title": "Hit by a bike, blind in one eye",
  "stem": "A 17-year-old boy is struck by a speeding bike and falls on his face. Five days later, once the swelling around his eye has gone down, he notices that he cannot see with his right eye. His right eye has no perception of light and his left eye sees 6/6, the fundus looks normal and his eye movements are normal. CT shows a fracture along the right optic canal.",
  "qs": [
   {
    "q": "When a light is shone into his right eye, what happens to his pupils?",
    "options": [
     "The right pupil constricts but not the left, as the consensual pathway is cut",
     "Both pupils constrict, as each pretectal nucleus serves both sides",
     "The left pupil constricts but not the right, as the right oculomotor nerve is cut",
     "Neither pupil constricts, since no signal reaches the pretectal nuclei"
    ],
    "why": "The light reflex begins in the retina and runs in the optic nerve, chiasm and tract to the pretectal nuclei, which project to both Edinger Westphal nuclei, so light in one eye normally constricts both pupils. A cut right optic nerve stops the signal from the right eye before it reaches the pretectal nuclei, so neither pupil constricts, direct or consensual. The efferent side through the oculomotor nerves is intact, as his normal eye movements show.",
    "notes": [
     "With no signal leaving the right eye, nothing starts the reflex, so neither the direct nor the consensual response can occur.",
     "The pretectal nuclei do serve both sides, but only once the signal reaches them, and the right optic nerve cannot carry it.",
     "His eye movements are normal, so the oculomotor nerve is intact. The fracture is along the optic canal, which carries the optic nerve.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-eye-innervation/26.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 26
     },
     {
      "src": "files/slides/anat3-eye-innervation/29.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 29
     },
     {
      "src": "files/slides/anat3-eye-innervation/33.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 33
     },
     {
      "src": "files/slides/anat3-ocular-muscles/32.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 32
     },
     {
      "src": "files/slides/anat3-ocular-muscles/33.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 33
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Reversal of vision loss after traumatic optic neuropathy",
   "j": "Mehta A et al. BMJ Case Reports, 2020",
   "pub": "BMJ Case Reports, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7757461"
  },
  "dx": "Right traumatic optic neuropathy with a fracture along the right optic canal. Vision in the right eye partly recovered after high dose steroids, which is beyond the course."
 },
 {
  "id": "anat3-v-midbrain-eye-out",
  "subject": "anat3",
  "lecs": [
   "anat3-eye-innervation",
   "anat3-ocular-muscles"
  ],
  "title": "A drooping lid and a weak right side",
  "stem": "A 35-year-old woman comes to the emergency department with weakness of the right side of her body, double vision, a drooping left upper eyelid and her left eye turned outward. She is mildly disoriented. Both pupils are equal and react to light. MRI shows an acute infarct in the left paramedian midbrain.",
  "qs": [
   {
    "q": "Which muscle is pulling her left eye outward, and why does it still work?",
    "options": [
     "The inferior oblique, as its oculomotor branch escaped the infarct",
     "The lateral rectus, as its abducens nerve comes from the pons",
     "The inferior oblique, as its nerve, the abducens, comes from the pons",
     "The lateral rectus, as its oculomotor branch escaped the infarct"
    ],
    "why": "The infarct damages the oculomotor fibres in the left midbrain, so the levator and the medial, superior and inferior recti weaken. The lateral rectus is supplied by the abducens nerve, whose nucleus lies in the pons, so it keeps working. With the medial rectus weak, nothing opposes it, and the eye turns outward. The inferior oblique also helps abduct, but it shares the inferior branch of the oculomotor nerve with the medial rectus, so it is weak too.",
    "notes": [
     "The inferior oblique does help abduct, but it is supplied by the inferior branch of the oculomotor nerve, which also supplies the medial rectus. The eye turned outward shows that this branch is not working.",
     "",
     "The inferior oblique does help abduct, but it is supplied by the inferior branch of the oculomotor nerve, not the abducens.",
     "The lateral rectus is the right muscle, but it is supplied by the abducens nerve, not by any branch of the oculomotor nerve."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-eye-innervation/10.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 10
     },
     {
      "src": "files/slides/anat3-eye-innervation/14.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 14
     },
     {
      "src": "files/slides/anat3-eye-innervation/16.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 16
     },
     {
      "src": "files/slides/anat3-ocular-muscles/09.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 9
     },
     {
      "src": "files/slides/anat3-ocular-muscles/12.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 12
     },
     {
      "src": "files/slides/anat3-ocular-muscles/14.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 14
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Clinico-Radiological Correlation of Weber's Syndrome",
   "j": "Hatgaonkar A et al. Cureus, 2024",
   "pub": "Cureus, 2024",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10839420/"
  },
  "dx": "Weber syndrome, an acute infarct of the left paramedian midbrain involving the oculomotor nucleus and the cerebral peduncle. Her symptoms reversed within a few days after intravenous thrombolysis, which is beyond the course."
 },
 {
  "id": "anat3-v-pons-gaze-left",
  "subject": "anat3",
  "lecs": [
   "anat3-eye-innervation"
  ],
  "title": "Both eyes stuck when looking left",
  "stem": "A 65-year-old man with hypertension, diabetes and hyperlipidaemia has sudden double vision and weakness of his right side. His left eye cannot abduct, and when he tries to look to the left, neither eye moves fully to the left. He has weakness of the right lower face, and his right limbs are paralysed, with power 0/5, while his pupils and eyelid lift are normal. MRI shows a paramedian pontine infarct.",
  "qs": [
   {
    "q": "A single lesion of which structure best explains his eye findings?",
    "options": [
     "The left abducens nucleus",
     "The right abducens nerve",
     "The right abducens nucleus",
     "The left abducens nerve"
    ],
    "why": "The abducens nucleus contains motor neurons for the lateral rectus on the same side and interneurons that cross the midline to the opposite oculomotor nucleus, which drives the medial rectus of the other eye. Damage to the left nucleus therefore stops the left eye abducting and the right eye adducting. Both eyes fail to look to the left, a gaze palsy, not just a weak left eye.",
    "notes": [
     "",
     "The right abducens nerve supplies only the right lateral rectus, which turns the right eye to the right, not to the left.",
     "The right abducens nucleus drives gaze to the right, through the right lateral rectus and the left medial rectus.",
     "Damage to the left abducens nerve would weaken only the left lateral rectus, and the right eye could still turn to the left."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-eye-innervation/14.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 14
     },
     {
      "src": "files/slides/anat3-eye-innervation/15.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 15
     },
     {
      "src": "files/slides/anat3-eye-innervation/23.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 23
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Raymond syndrome and conjugate gaze palsy from a paramedian pontine infarct",
   "j": "Man BL et al. BMJ Case Reports, 2015",
   "pub": "BMJ Case Reports, 2015",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4521556"
  },
  "dx": "Raymond syndrome with a conjugate gaze palsy, from a paramedian infarct of the left pons that the authors place at the abducens nucleus. He improved significantly with aspirin and rehabilitation."
 },
 {
  "id": "anat3-v-left-eye-stuck-midline",
  "subject": "anat3",
  "lecs": [
   "anat3-eye-innervation"
  ],
  "title": "Vertigo and one eye that stops halfway",
  "stem": "A 40-year-old woman has sudden vertigo, unsteadiness, nausea and intermittent double vision. When she looks to the right, her left eye does not move past the midline, while her right eye turns outward with a horizontal nystagmus. Her pupils are equal and reactive, there is no ptosis, and her strength and sensation are normal. MRI shows an acute infarct in the dorsal pons.",
  "qs": [
   {
    "q": "A lesion of which structure best explains her eye findings?",
    "options": [
     "The left medial longitudinal fasciculus",
     "The right abducens nucleus",
     "The right medial longitudinal fasciculus",
     "The left abducens nucleus"
    ],
    "why": "Looking to the right needs the right lateral rectus and the left medial rectus. The right abducens nucleus drives its own lateral rectus, and its interneurons cross the midline and run in the medial longitudinal fasciculus to the left oculomotor nucleus, which drives the left medial rectus. Her right eye abducts, so the right nucleus works, and her left eye fails to adduct with a normal lid and pupil, so the crossed fibres are cut on the left, in the left medial longitudinal fasciculus.",
    "notes": [
     "",
     "Damage to the right abducens nucleus would also stop the right eye abducting, but her right eye turns outward.",
     "The right medial longitudinal fasciculus carries crossed fibres from the left abducens nucleus to the right medial rectus. Its damage would stop the right eye adducting on looking to the left.",
     "The left abducens nucleus drives gaze to the left, through the left lateral rectus and the right medial rectus. Her problem is on looking to the right."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-eye-innervation/14.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 14
     },
     {
      "src": "files/slides/anat3-eye-innervation/15.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 15
     },
     {
      "src": "files/slides/anat3-eye-innervation/23.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 23
     },
     {
      "src": "files/slides/anat3-eye-innervation/16.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 16
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "The Clue is in the Eyes. A Case Report of Internuclear Ophthalmoplegia",
   "j": "Nickels C et al. Journal of Education and Teaching in Emergency Medicine, 2024",
   "pub": "the Journal of Education and Teaching in Emergency Medicine, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10854879"
  },
  "dx": "Left internuclear ophthalmoplegia from an acute infarct of the left dorsal pons involving the medial longitudinal fasciculus. No cause was found."
 },
 {
  "id": "anat3-v-big-pupil-after-covid",
  "subject": "anat3",
  "lecs": [
   "anat3-eye-innervation"
  ],
  "title": "A large pupil after a chest infection",
  "stem": "A previously healthy 36-year-old woman was treated for COVID-19 pneumonia two months ago. For three weeks she has had light sensitivity and blurred vision in her left eye, and she has noticed that her left pupil looks large. Visual acuity is 20/20 in both eyes, her visual fields and fundi are normal, and her eye movements are normal. The left pupil is enlarged and does not react to light, and its near response is impaired. Her tendon reflexes are absent in all four limbs, and MRI of the brain and orbits is normal.",
  "qs": [
   {
    "q": "Damage at which point best explains her left pupil?",
    "options": [
     "The left ciliary ganglion and short ciliary nerves",
     "The left optic nerve on its way to the chiasm",
     "The left pretectal nucleus in the dorsal midbrain",
     "The left oculomotor nerve, before it gives off branches"
    ],
    "why": "The pupil fails both to light and to a near object, so the damage lies on the final pathway the two reflexes share: the Edinger Westphal nucleus, the oculomotor nerve, the ciliary ganglion and the short ciliary nerves to the pupillary constrictor and ciliary muscle. Her eye movements are normal, so the oculomotor nerve trunk, which also carries the fibres to the extraocular muscles, is spared. That leaves the ciliary ganglion and its short ciliary nerves.",
    "notes": [
     "",
     "Her vision and visual fields are normal, and optic nerve damage would not stop the pupil constricting to a near object.",
     "The pretectal nucleus lies on the light reflex pathway only. The near response runs through the visual cortex, so it would be kept.",
     "The oculomotor nerve trunk also carries the fibres to the levator, the medial, superior and inferior recti and the inferior oblique, and her eye movements are normal."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-eye-innervation/11.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 11
     },
     {
      "src": "files/slides/anat3-eye-innervation/25.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 25
     },
     {
      "src": "files/slides/anat3-eye-innervation/27.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 27
     },
     {
      "src": "files/slides/anat3-eye-innervation/29.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 29
     },
     {
      "src": "files/slides/anat3-eye-innervation/33.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 33
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Adie-Holmes syndrome associated with COVID-19 infection: A case report",
   "j": "Kaya Tutar N et al. Indian Journal of Ophthalmology, 2021",
   "pub": "the Indian Journal of Ophthalmology, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7942102"
  },
  "dx": "Holmes Adie syndrome, a left tonic pupil with absent tendon reflexes, possibly related to COVID-19. Dilute pilocarpine made the left pupil constrict, a sign of denervation hypersensitivity that is beyond the course."
 },
 {
  "id": "anat3-v-face-droop-cornea",
  "subject": "anat3",
  "lecs": [
   "anat3-eye-innervation"
  ],
  "title": "Pain behind the ear, then a droopy face",
  "stem": "A 68-year-old man had 2 to 3 days of sharp pain behind his right ear and reduced taste on the right side of his tongue. He then had 5 days of right facial droop, inability to fully close his right eye and slurred speech. Head CT is negative, his eye movements are full, and his pupils are normal. Electromyography shows no motor unit potentials in the right orbicularis oculi.",
  "qs": [
   {
    "q": "If a wisp of cotton touches his right cornea, what response is expected?",
    "options": [
     "Only the left eye blinks, as the right facial nerve cannot respond",
     "Both eyes blink, as the touch is carried by the intact trigeminal nerve",
     "Neither eye blinks, as the touch is carried by the right facial nerve",
     "Only the right eye blinks, as each cornea is linked to its own eyelid only"
    ],
    "why": "Touch on the cornea is carried by the ophthalmic branch of the trigeminal nerve to the spinal nucleus of the trigeminal, which connects to the facial motor nuclei on both sides. The orbicularis oculi is supplied by the facial nerve, through its temporal and zygomatic branches. With the right facial nerve paralysed, the left facial nucleus still closes the left eye, but the right eye cannot blink.",
    "notes": [
     "",
     "The touch does reach the brainstem, but the right orbicularis oculi has no working nerve, so the right eye cannot close.",
     "The touch is carried by the ophthalmic branch of the trigeminal nerve, which is intact, so the left facial nucleus is still triggered.",
     "The spinal nucleus of the trigeminal connects to the facial motor nuclei on both sides, and the right orbicularis oculi is paralysed here."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-eye-innervation/34.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 34
     },
     {
      "src": "files/slides/anat3-eye-innervation/35.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 35
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Bell's Palsy Treated with Facial Nerve Decompression",
   "j": "Andresen NS et al. EyeRounds.org, University of Iowa, 2017",
   "pub": "EyeRounds.org, University of Iowa, 2017",
   "u": "https://eyerounds.org/cases/256-Bells-Palsy.htm"
  },
  "dx": "Right Bell's palsy with complete paralysis of the facial nerve. He had surgical decompression of the nerve, which is beyond the course, and recovered a full reflex blink by 18 months."
 },
 {
  "id": "anat3-v-light-left-eye-aneurysm",
  "subject": "anat3",
  "lecs": [
   "anat3-eye-innervation"
  ],
  "title": "A stabbing headache, then a drooping lid",
  "stem": "A 64-year-old woman with diabetes and a history of smoking has had a sudden, stabbing right frontal headache that recurs every 5 hours, starting five days ago. Three days after it began she developed double vision and a drooping right eyelid, and she has vomited. She has a right third cranial nerve palsy with a dilated right pupil, and no other definite focal deficit. CT angiography shows a 1 cm saccular aneurysm of the right posterior communicating artery.",
  "qs": [
   {
    "q": "When a light is shone into her left eye, what response is expected?",
    "options": [
     "Only the right pupil constricts, as the light reflex crosses to the other side",
     "Both pupils constrict, as the signal from the left eye reaches both sides",
     "Only the left pupil constricts, as the right oculomotor nerve cannot respond",
     "Neither pupil constricts, as the right oculomotor nerve carries the light signal"
    ],
    "why": "Light in the left eye travels in the left optic nerve to the pretectal nuclei, which project to both Edinger Westphal nuclei, so it normally constricts both pupils. The constricting command leaves through each oculomotor nerve and ciliary ganglion. Her afferent side is intact, so the left pupil constricts directly, but the right oculomotor nerve is compressed by the aneurysm, so the right pupil cannot respond, the efferent pupillary defect shown in the lecture.",
    "notes": [
     "The pretectal nuclei feed both sides, so the left pupil constricts directly, and the right pupil cannot respond through its damaged nerve.",
     "The signal does reach both Edinger Westphal nuclei, but the right pupil can only obey through the right oculomotor nerve, which is compressed.",
     "",
     "The light signal is carried by the optic nerve to the pretectum. The oculomotor nerve only carries the command back to the pupil, and the left one is intact."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-eye-innervation/08.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 8
     },
     {
      "src": "files/slides/anat3-eye-innervation/10.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 10
     },
     {
      "src": "files/slides/anat3-eye-innervation/26.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 26
     },
     {
      "src": "files/slides/anat3-eye-innervation/33.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 33
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Third cranial nerve palsy and posterior communicating artery aneurysm",
   "j": "Kim JY et al. Clinical and Experimental Emergency Medicine, 2014",
   "pub": "Clinical and Experimental Emergency Medicine, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5052823"
  },
  "dx": "Right oculomotor nerve palsy with a dilated pupil, caused by a 1 cm aneurysm of the right posterior communicating artery. It was treated by coil embolization, which is beyond the course, and her symptoms resolved by three months."
 },
 {
  "id": "anat3-v-small-pupil-after-fall",
  "subject": "anat3",
  "lecs": [
   "anat3-eye-innervation",
   "anat3-ocular-muscles"
  ],
  "title": "Eye pain and a small pupil after a fall",
  "stem": "A 61-year-old woman with recent transient ischaemic attacks, hypertension and high cholesterol has had pain around her right eye for 3 days and new right-sided headaches for a week. A week ago she fell backward and hit the back of her head. Her right upper eyelid droops slightly. Her right pupil is 2 mm in bright light and 2.5 mm in dim light, while her left pupil is 2 mm in bright light and 4 mm in dim light. Her eye movements are full and her visual acuity is 20/20 in both eyes.",
  "qs": [
   {
    "q": "Damage to which fibres, running along which route, best explains her right eye findings?",
    "options": [
     "Parasympathetic fibres running within the oculomotor nerve",
     "Parasympathetic fibres running in the plexus on the internal carotid artery",
     "Sympathetic fibres running within the oculomotor nerve",
     "Sympathetic fibres running in the plexus on the internal carotid artery"
    ],
    "why": "The right pupil stays small in dim light and the lid droops only slightly, like loss of the superior tarsal muscle, the deep layer of the levator that is supplied by sympathetic fibres. The sympathetic fibres to the eye leave the upper thoracic cord, climb the cervical sympathetic trunk to the superior cervical ganglion and reach the orbit on the carotid plexus around the internal carotid artery. Loss of the parasympathetic fibres in the oculomotor nerve would do the opposite and leave a large pupil.",
    "notes": [
     "Loss of these fibres would leave a large pupil that fails to constrict, but her right pupil is the smaller one.",
     "Parasympathetic fibres constrict the pupil, so their loss would leave a large pupil, and they travel in the oculomotor nerve, not on the carotid artery.",
     "Sympathetic fibres reach the eye on the carotid plexus, not inside the oculomotor nerve, and her eye movements are normal.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-eye-innervation/26.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 26
     },
     {
      "src": "files/slides/anat3-eye-innervation/31.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 31
     },
     {
      "src": "files/slides/anat3-eye-innervation/37.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 37
     },
     {
      "src": "files/slides/anat3-ocular-muscles/09.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 9
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Acute Painful Horner Syndrome as the First Presenting Sign of Carotid Artery Dissection",
   "j": "Walburg ZG et al. Federal Practitioner, 2023",
   "pub": "Federal Practitioner, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10506494"
  },
  "dx": "Right Horner syndrome caused by a dissection of the right internal carotid artery. She was treated with antiplatelet drugs, which is beyond the course."
 },
 {
  "id": "anat3-v-dark-driving",
  "subject": "anat3",
  "lecs": [
   "anat3-eye-innervation",
   "anat3-ocular-muscles"
  ],
  "title": "Bumping into things after dark",
  "stem": "A 55-year-old woman with Crohn's disease, who has had three bowel resections leaving her with short bowel syndrome, has had progressive night blindness for two years. She sees normally in daylight but is almost blind in the dark. She finds driving difficult unless conditions are clear and bright, and when walking after dark she bumps into street furniture and parked cars. Her corrected visual acuity is 6/5 in both eyes, and her pupils and visual fields are normal. Her serum vitamin A is 0.3 micromol/l, against a normal range of 1.5 to 4.2.",
  "qs": [
   {
    "q": "Failure of which photoreceptors best explains her symptoms?",
    "options": [
     "Rods, which need bright light but give high acuity and colour",
     "Cones, which need bright light but give high acuity and colour",
     "Cones, which are very sensitive to light but give low acuity",
     "Rods, which are very sensitive to light but give low acuity"
    ],
    "why": "Vision in dim light, scotopic vision, is served by rods, which are very sensitive to light, with a low threshold, but give low acuity without colours or details. Vision in bright light, photopic vision, is served by cones, which give high acuity, colours and details but need a high threshold to be stimulated. She fails only in the dark while her daylight acuity is excellent, so her rods are failing and her cones work.",
    "notes": [
     "Rods are the right cells, but they are the sensitive, low threshold receptors for dim light, and they give low acuity without colour.",
     "This describes the cones correctly, but they serve daylight vision, and her daylight acuity is excellent.",
     "Great sensitivity to light and low acuity describe rods. Cones have low sensitivity and need bright light.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-eye-innervation/19.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 19
     },
     {
      "src": "files/slides/anat3-ocular-muscles/23.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 23
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Reversible night blindness: A reminder of the increasing importance of vitamin A deficiency in the developed world",
   "j": "Clifford LJ et al. Journal of Optometry, 2013",
   "pub": "the Journal of Optometry, 2013",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3880510"
  },
  "dx": "Night blindness from vitamin A deficiency due to malabsorption after bowel resections for Crohn's disease. Her night vision improved over 18 months with injected vitamin A, and the role of vitamin A in the rods is beyond the course."
 },
 {
  "id": "anat3-v-dark-eyes-bright-pupils",
  "subject": "anat3",
  "lecs": [
   "anat3-eye-innervation",
   "anat3-ocular-muscles"
  ],
  "title": "Both eyes go dark after a collapse",
  "stem": "A 19-year-old woman, 16 weeks after giving birth and taking the combined oral contraceptive pill, feels unwell and collapses with loss of consciousness. When she wakes, both eyes go dark. In the emergency department her Glasgow Coma Scale is 15/15 and she perceives only light with either eye, yet both pupils react to light. CT of the head is normal, and MRI later shows infarcts in both occipital lobes.",
  "qs": [
   {
    "q": "Why do her pupils still react to light although she can barely see?",
    "options": [
     "The reflex is carried by the trigeminal nerve, which the infarcts do not reach",
     "The pupils are driven by sympathetic fibres, which do not need the visual cortex",
     "The reflex fibres pass through the lateral geniculate body, short of the cortex",
     "The reflex fibres leave the optic tract for the pretectum, short of the cortex"
    ],
    "why": "The visual pathway runs from the retina through the optic nerve, chiasm and tract to the lateral geniculate body, then by the optic radiation to the visual cortex in the occipital lobe, so infarcts in both occipital lobes leave her nearly blind. The fibres of the light reflex leave the optic tract for the pretectal nuclei in the midbrain, which drive both Edinger Westphal nuclei and, through the oculomotor nerves and ciliary ganglia, the pupillary constrictors. This loop never reaches the occipital cortex, so the pupils still react.",
    "notes": [
     "The trigeminal nerve carries touch from the cornea for the corneal reflex. Light is carried by the optic nerve.",
     "Pupillary constriction to light is parasympathetic, through the Edinger Westphal nuclei, the oculomotor nerves and the ciliary ganglia.",
     "The light reflex does not relay in the lateral geniculate body. Its fibres leave the optic tract for the pretectal nuclei.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-eye-innervation/03.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 3
     },
     {
      "src": "files/slides/anat3-eye-innervation/29.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 29
     },
     {
      "src": "files/slides/anat3-eye-innervation/33.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 33
     },
     {
      "src": "files/slides/anat3-ocular-muscles/31.webp",
      "lec": "Anatomy of the eyeball II",
      "n": 31
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Bilateral Homonymous Hemianopia with Sparing of the Vertical Meridian",
   "j": "Panesar H et al. Neuro-Ophthalmology, 2011",
   "pub": "Neuro-Ophthalmology, 2011",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5145277/"
  },
  "dx": "Infarcts in both occipital lobes, most likely from a clot that crossed a patent foramen ovale and broke up in the basilar circulation, which is beyond the course. Her central vision returned, leaving a field loss on both sides with vision kept just to the left of the vertical midline."
 },
 {
  "id": "anat3-v-near-blur-teach",
  "subject": "anat3",
  "lecs": [
   "anat3-eye-innervation"
  ],
  "title": "Clear far, blurred near",
  "stem": "A 25-year-old man has damage to the parasympathetic fibres that reach the ciliary muscle of his right eye. With his right eye he can read a sign across the street clearly, but print held close to that eye is blurred.",
  "qs": [
   {
    "q": "What best explains the blurred near vision in his right eye?",
    "options": [
     "The lens stays flat, so light from a near object focuses behind the retina",
     "The lens stays too convex, so light from a near object focuses behind the retina",
     "The lens stays flat, so light from a near object focuses in front of the retina",
     "The lens stays too convex, so light from a near object focuses in front of the retina"
    ],
    "why": "For a near object the ciliary muscle contracts, which relaxes the suspensory ligament and lets the elastic lens become more convex, increasing the dioptric power of the eye. Without its parasympathetic supply the ciliary muscle stays relaxed, the ligament stays taut and the lens stays flat, the setting for far vision. Rays from a near object then focus behind the retina, which blurs near vision.",
    "notes": [
     "",
     "A ciliary muscle that cannot contract leaves the ligament taut and the lens flat, not convex.",
     "The lens does stay flat, but the slides teach that near rays then focus behind the retina, not in front of it.",
     "The lens becomes more convex only when the ciliary muscle contracts, and here it cannot."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-eye-innervation/20.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 20
     },
     {
      "src": "files/slides/anat3-eye-innervation/22.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 22
     },
     {
      "src": "files/slides/anat3-eye-innervation/24.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 24
     },
     {
      "src": "files/slides/anat3-eye-innervation/25.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 25
     }
    ],
    "answer": 0
   }
  ],
  "teach": true
 },
 {
  "id": "anat3-v-numb-cornea-block",
  "subject": "anat3",
  "lecs": [
   "anat3-eye-innervation"
  ],
  "title": "A red eye after a nerve block for pain",
  "stem": "A 75-year-old woman with postherpetic neuralgia for 8 years has a right Gasserian ganglion block, the trigeminal ganglion, with alcohol and radiofrequency heat, and loss of sensation in the ophthalmic and maxillary divisions is confirmed. The next day her right eye becomes red and its vision falls suddenly. Five days after the block, corneal sensation measures below 10 mm on the right and 60 mm on the left, and the right cornea has an epithelial defect of about 3 by 4 mm.",
  "qs": [
   {
    "q": "At this time, what is expected when a wisp of cotton touches her right cornea?",
    "options": [
     "Neither eye blinks, as the right trigeminal nerve cannot carry the touch",
     "The left eye blinks but not the right, as the right facial nerve cannot close it",
     "The right eye stays open, the left blinks, as the trigeminal nerve closes the lids",
     "Both eyes blink, as the touch is carried by the intact facial nerve"
    ],
    "why": "The afferent limb of the corneal reflex is the ophthalmic branch of the trigeminal nerve, which carries the touch to the spinal nucleus of the trigeminal. From there the signal reaches the facial motor nuclei on both sides, and the facial nerves close both eyes through the orbicularis oculi. With the right trigeminal ganglion blocked, the touch on the right cornea does not reach the brainstem, so neither eye blinks, while a touch on the left cornea would still close both.",
    "notes": [
     "",
     "Her facial nerves are not damaged. The problem is that the touch never reaches the brainstem, so the left eye gets no signal either.",
     "The trigeminal nerve carries the sensation, and the eyelids are closed by the orbicularis oculi, supplied by the facial nerve.",
     "The facial nerve is the efferent limb that closes the eye. Touch from the cornea is carried by the ophthalmic branch of the trigeminal nerve."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-eye-innervation/34.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 34
     },
     {
      "src": "files/slides/anat3-eye-innervation/35.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 35
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Neurotrophic Keratopathy after Trigeminal Nerve Block for Treatment of Postherpetic Neuralgia",
   "j": "Kodama-Takahashi A et al. Case Reports in Ophthalmological Medicine, 2018",
   "pub": "Case Reports in Ophthalmological Medicine, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6000878"
  },
  "dx": "Neurotrophic keratopathy, a breakdown of the cornea after it lost its sensation from the trigeminal ganglion block. It healed over about 6 months as the corneal nerves regrew, which is beyond the course."
 }
]);
