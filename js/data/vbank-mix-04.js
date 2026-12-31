/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "mix04-tonsil-stone-earache",
  "subject": "anat3",
  "lecs": [
   "anat3-ear-1",
   "physio-pain"
  ],
  "title": "Earache with a normal eardrum",
  "stem": "A previously healthy 35-year-old woman has had a dull, continuous, moderate pain in her left ear for 4 hours. The pain is worse with chewing and swallowing, and she has no tinnitus, hearing loss or vertigo. Her ear canal, eardrum and middle ear look normal. A large, hard stone is lodged in the upper pole of her left palatine tonsil, and her ear pain settles promptly once it is removed. Her palatine tonsil is supplied by the glossopharyngeal nerve.",
  "qs": [
   {
    "q": "Which explanation fits why the stone in her tonsil was felt as pain in her ear?",
    "options": [
     "The glossopharyngeal nerve also gives the chorda tympani across the inner surface of the eardrum, and slow pain from the tonsil is localised poorly, to a broad region of the head",
     "The glossopharyngeal nerve also forms the tympanic plexus on the promontory of the middle ear, and slow pain from the tonsil is localised poorly, to a broad region of the head",
     "The glossopharyngeal nerve also gives the chorda tympani across the inner surface of the eardrum, and pain fibres from both sites reach the same second order neurons",
     "The glossopharyngeal nerve also forms the tympanic plexus on the promontory of the middle ear, and pain fibres from both sites reach the same second order neurons"
    ],
    "why": "From the anatomy of the ear lecture: the tympanic plexus on the promontory of the medial wall of the middle ear is formed by the tympanic branch of the glossopharyngeal nerve, Jacobson's nerve, and the clinical box warns that ear pain is often referred to and from other areas supplied by the same nerves, including the tonsil and pharynx. The chorda tympani that crosses the eardrum is a facial nerve branch. From the physiology of pain lecture: referred pain happens because fibres from one structure synapse on the same second order neurons as fibres from another area, so the brain reads the signal as coming from that other area. Her stone irritated glossopharyngeal endings in the tonsil, and the shared pathway made the brain place the pain in her ear.",
    "notes": [
     "The glossopharyngeal nerve reaches the middle ear through its tympanic branch to the plexus on the promontory, not through the chorda tympani, a facial nerve branch. Poor localisation of slow pain spreads it over a region, it does not move it to another site.",
     "The plexus is right, but the pain lecture says poorly localised slow pain is placed in a whole region such as one arm, not moved to a different, well defined site. Referral to a distant site is explained by convergence on shared second order neurons.",
     "The pain mechanism is right, but the ear lecture gives the glossopharyngeal nerve to the middle ear through its tympanic branch to the plexus on the promontory. The chorda tympani crossing the eardrum belongs to the facial nerve, as the oral cavity lecture lists it under CN VII.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ear-1/56.webp",
      "lec": "Anatomy of the ear, part 1: external and middle ear",
      "n": 56
     },
     {
      "src": "files/slides/anat3-ear-1/39.webp",
      "lec": "Anatomy of the ear, part 1: external and middle ear",
      "n": 39
     },
     {
      "src": "files/slides/anat3-oral-cavity/15.webp",
      "lec": "Oral cavity proper, tongue and palate",
      "n": 15
     },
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
      "src": "files/slides/physio-pain/34.webp",
      "lec": "Physiology of pain",
      "n": 34
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Referred Otalgia Induced by a Large Tonsillolith",
   "j": "Kim KS. Korean Journal of Family Medicine, 2013",
   "pub": "the Korean Journal of Family Medicine, 2013",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3667230"
  },
  "dx": "Referred otalgia from a large tonsillolith in the upper pole of the left palatine tonsil. Removing the stone relieved the ear pain at once."
 },
 {
  "id": "mix04-vertigo-normal-calorics",
  "subject": "anat3",
  "lecs": [
   "anat3-ear-2",
   "physio-vestibular"
  ],
  "title": "Vertigo with a normal caloric test",
  "stem": "A 64-year-old woman has had vertigo, nausea and headache for 2 days. Otoscopy, audiometry and brain MRI are normal. Caloric testing shows no significant asymmetry between her ears. Her vestibular evoked myogenic potential, VEMP, is barely identifiable on the left.",
  "qs": [
   {
    "q": "Her caloric test is normal, yet one division of her left vestibular nerve is failing. Which receptor organ lies in the territory of the failing division?",
    "options": [
     "The larger sac that receives the semicircular ducts through five openings, its hair bundles set in an otolithic membrane",
     "The small sac joined to the cochlear duct by the ductus reuniens, its hair bundles set in a gel cupula",
     "The larger sac that receives the semicircular ducts through five openings, its hair bundles set in a gel cupula",
     "The small sac joined to the cochlear duct by the ductus reuniens, its hair bundles set in an otolithic membrane"
    ],
    "why": "From the vestibular physiology lecture: the caloric test stimulates the cristae of the lateral semicircular canal, and the lateral canal and most of the utricle are supplied by the superior division of the vestibular nerve, while the inferior division supplies the saccule. A normal caloric test therefore spares the superior division and the utricle, leaving the inferior division and the saccule. The same lecture says the hair bundles of the utricle and saccule sit in an otolithic membrane, while those of the canals sit in a cupula. From the inner ear anatomy lecture: the saccule is the small sac joined in front to the basal turn of the cochlear duct by the ductus reuniens, while the larger utricle receives the three semicircular ducts through five openings. Her failing receptor organ is the saccule. That the VEMP test probes the saccule is beyond the course.",
    "notes": [
     "The sac that receives the semicircular ducts through five openings is the utricle. It belongs with the lateral canal to the superior division, which a normal caloric test shows is working.",
     "The sac is right, but the vestibular lecture sets the hair bundles of the utricle and saccule in an otolithic membrane. The gel cupula caps the cristae of the semicircular canals.",
     "This describes the utricle, which shares the superior division with the lateral canal tested by calorics, and a cupula belongs to the canals, not the sacs.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ear-2/21.webp",
      "lec": "Anatomy of the ear, part 2: the inner ear",
      "n": 21
     },
     {
      "src": "files/slides/anat3-ear-2/34.webp",
      "lec": "Anatomy of the ear, part 2: the inner ear",
      "n": 34
     },
     {
      "src": "files/slides/physio-vestibular/09.webp",
      "lec": "The vestibular system",
      "n": 9
     },
     {
      "src": "files/slides/physio-vestibular/19.webp",
      "lec": "The vestibular system",
      "n": 19
     },
     {
      "src": "files/slides/physio-vestibular/23.webp",
      "lec": "The vestibular system",
      "n": 23
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Inferior vestibular neuritis: 3 cases with clinical features of acute vestibular neuritis, normal calorics but indications of saccular failure",
   "j": "Monstad P et al. BMC Neurology, 2006",
   "pub": "BMC Neurology, 2006",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC1716761"
  },
  "dx": "Inferior vestibular neuritis: the inferior division of the vestibular nerve, which supplies the saccule, was affected, while the superior division tested by calorics was spared."
 },
 {
  "id": "mix04-garden-rod-orbit",
  "subject": "anat3",
  "lecs": [
   "anat3-orbit",
   "physio-vision"
  ],
  "title": "A garden tool in the orbit",
  "stem": "A 21-year-old man injures himself with a metal gardening device: a thin metal rod with a blunt end penetrates his right orbit, causing only minimal trauma to the eye itself. His right eye has no light perception and the right pupil is dilated, with a relative afferent pupillary defect. His left eye is normal. CT shows no fracture and no foreign body.",
  "qs": [
   {
    "q": "Which opening does the injured nerve run through on its way back from the eye, and how does that nerve serve the light reflex?",
    "options": [
     "The opening it shares with the ophthalmic artery, and its signals pass directly to the Edinger Westphal nucleus of the same side",
     "The opening it shares with the oculomotor, trochlear and abducens nerves, and its signals pass directly to the Edinger Westphal nucleus of the same side",
     "The opening it shares with the oculomotor, trochlear and abducens nerves, and its signals reach the pretectal area, which drives the Edinger Westphal nuclei of both sides",
     "The opening it shares with the ophthalmic artery, and its signals reach the pretectal area, which drives the Edinger Westphal nuclei of both sides"
    ],
    "why": "From the orbit lecture: the optic nerve leaves the orbit through the optic canal, which it shares with the ophthalmic artery, while the superior orbital fissure carries the oculomotor, trochlear, ophthalmic and abducens nerves with the superior ophthalmic vein. From the physiology of vision lecture: light signals in the optic nerve reach the pretectal area, which connects with the parasympathetic Edinger Westphal nucleus of the oculomotor nerve, and because of the crossing of the pathways light in one eye constricts both pupils, the direct and consensual responses. His blind right eye has lost this incoming limb, which is why light in that eye fails to drive the pupils. The diffusion MRI finding that proved the damage is beyond the course.",
    "notes": [
     "The opening is right, but the vision lecture says light signals reach the pretectal area and, through the crossing of the pathways, constrict both pupils. A direct route to one side could not give a consensual response.",
     "The orbit lecture places the optic nerve in the optic canal with the ophthalmic artery, and the vision lecture sends its light signals to the pretectal area, which drives both pupils.",
     "The light reflex half is right, but the orbit lecture sends the oculomotor, trochlear and abducens nerves through the superior orbital fissure. The optic nerve uses the optic canal with the ophthalmic artery.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-orbit/17.webp",
      "lec": "The orbit: osteology and myology",
      "n": 17
     },
     {
      "src": "files/slides/anat3-orbit/25.webp",
      "lec": "The orbit: osteology and myology",
      "n": 25
     },
     {
      "src": "files/slides/physio-vision/14.webp",
      "lec": "Physiology of vision",
      "n": 14
     },
     {
      "src": "files/slides/physio-vision/15.webp",
      "lec": "Physiology of vision",
      "n": 15
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Trauma to the Eye: Diffusion Restriction on MRI as a Surrogate Marker for Blindness",
   "j": "Stahl A, Hosten N. Tomography, 2023",
   "pub": "Tomography, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9968198"
  },
  "dx": "Traumatic injury of the right optic nerve from a penetrating orbital rod, with permanent loss of vision in the right eye."
 },
 {
  "id": "mix04-cornea-after-tumour",
  "subject": "anat3",
  "lecs": [
   "anat3-facial-muscles",
   "physio-vision"
  ],
  "title": "A scarred cornea after skull base surgery",
  "stem": "A 45-year-old woman developed a right facial palsy after removal of a right eighth cranial nerve tumour. She cannot close her right eye. Aesthesiometry finds no sensation in any quadrant of her right cornea, which shows scarring, an abscess and visual acuity below 20/200.",
  "qs": [
   {
    "q": "Her corneal reflex is lost. Which pair describes the reflex limbs that the surgery damaged?",
    "options": [
     "Touch on the cornea travels in sensory fibres of the facial nerve, which answers through the orbital part of orbicularis oculi",
     "Touch on the cornea travels in the trigeminal nerve, and the facial nerve answers through the palpebral part of orbicularis oculi",
     "Touch on the cornea travels in sensory fibres of the facial nerve, which answers through the palpebral part of orbicularis oculi",
     "Touch on the cornea travels in the trigeminal nerve, and the facial nerve answers through the orbital part of orbicularis oculi"
    ],
    "why": "From the physiology of vision lecture: touch on the cornea is sensed by the trigeminal nerve and relayed to the facial motor nucleus, and the facial nerve closes the eye as a reflex and drives tearing. From the facial muscles lecture: orbicularis oculi is the sphincter of the eyelids. Its palpebral portion acts involuntarily and closes the lids gently, as in sleep or blinking, while its orbital portion is under conscious control and closes the eye forcefully. The reflex blink is therefore the work of the palpebral part. Her insensitive cornea shows the trigeminal limb is gone and her open eye shows the facial limb is gone, so nothing protects the cornea.",
    "notes": [
     "The vision lecture puts corneal touch in the trigeminal nerve, and the facial muscles lecture gives involuntary blinking to the palpebral part. The orbital part closes the eye forcefully under conscious control.",
     "",
     "The palpebral part is right, but the vision lecture says corneal touch is sensed by the trigeminal nerve and relayed to the facial motor nucleus. The facial nerve is the outgoing limb, not the incoming one.",
     "The trigeminal limb is right, but the facial muscles lecture puts the orbital part of orbicularis oculi under conscious control for forceful closure. The involuntary, gentle closure of a blink is the palpebral part."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-facial-muscles/05.webp",
      "lec": "Muscles of the facio-maxillary region",
      "n": 5
     },
     {
      "src": "files/slides/anat3-facial-muscles/16.webp",
      "lec": "Muscles of the facio-maxillary region",
      "n": 16
     },
     {
      "src": "files/slides/physio-vision/09.webp",
      "lec": "Physiology of vision",
      "n": 9
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Eyelid reanimation, neurotisation, and transplantation of the cornea in a patient with facial palsy",
   "j": "Allevi F et al. BMJ Case Reports, 2014",
   "pub": "BMJ Case Reports, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4139547"
  },
  "dx": "Right facial palsy with loss of corneal sensation after removal of an eighth nerve tumour, giving exposure and neurotrophic damage of the cornea."
 },
 {
  "id": "mix04-cramps-years-after-thyroid",
  "subject": "anat3",
  "lecs": [
   "anat3-thyroid",
   "physio-muscle-2"
  ],
  "title": "Cramps ten years after neck surgery",
  "stem": "A 59-year-old woman had a total thyroidectomy for papillary thyroid cancer about 10 years ago and has taken a calcium based drug since. For 4 months she has had muscle cramps and pain in both arms and legs, without weakness. Trousseau and Chvostek signs are equivocal. Her parathyroid hormone is 1.20 pg/mL (reference 15 to 65), total calcium 7.1 mg/dL and phosphorus 5.1 mg/dL.",
  "qs": [
   {
    "q": "Which chain best explains her cramps?",
    "options": [
     "Glands on the posteromedial border of the thyroid lobes were lost, and low calcium outside her nerve and muscle cells lets them fire on their own",
     "Glands on the posteromedial border of the thyroid lobes were lost, and low calcium inside her sarcoplasmic reticulum keeps cross bridges attached",
     "Glands in front of the thyroid isthmus were lost, and low calcium inside her sarcoplasmic reticulum keeps cross bridges attached",
     "Glands in front of the thyroid isthmus were lost, and low calcium outside her nerve and muscle cells lets them fire on their own"
    ],
    "why": "From the thyroid anatomy lecture: the parathyroid glands sit on the posteromedial border of each lateral lobe, inside the thyroid space, and the relations with the parathyroids are a major risk in thyroidectomy. Her very low hormone shows they were lost. From the muscle physiology lecture: hypocalcaemic tetany comes from a fall in extracellular calcium, which opens sodium channels in excitable membranes and makes them depolarise and fire action potentials on their own. The calcium used for contraction comes from the sarcoplasmic reticulum and is a separate store.",
    "notes": [
     "",
     "The glands are placed right, but the muscle lecture stresses that tetany is caused by low extracellular calcium acting on the plasma membrane, not by the sarcoplasmic reticulum store.",
     "The parathyroids lie on the posteromedial border of the lateral lobes, and tetany comes from low extracellular calcium acting on the membrane.",
     "The mechanism is right, but the thyroid lecture places the parathyroid glands on the posteromedial border of the lateral lobes, not in front of the isthmus."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-thyroid/34.webp",
      "lec": "Anatomy of the thyroid gland",
      "n": 34
     },
     {
      "src": "files/slides/anat3-thyroid/28.webp",
      "lec": "Anatomy of the thyroid gland",
      "n": 28
     },
     {
      "src": "files/slides/physio-muscle-2/15.webp",
      "lec": "Muscle physiology, part II",
      "n": 15
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Electromyographic changes in a patient with hypocalcemia after thyroidectomy: A case report",
   "j": "Min H, Lee CH. Turkish Journal of Physical Medicine and Rehabilitation, 2022",
   "pub": "the Turkish Journal of Physical Medicine and Rehabilitation, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9706799"
  },
  "dx": "Hypocalcaemia from hypoparathyroidism after total thyroidectomy, with muscle cramps and spontaneous discharges on electromyography."
 },
 {
  "id": "mix04-neck-cracking-weak-side",
  "subject": "anat3",
  "lecs": [
   "anat3-descending-tracts",
   "physio-pain"
  ],
  "title": "Weakness after cracking his own neck",
  "stem": "A 29-year-old man who repeatedly cracks his own neck develops weakness of his right side. Vibration sense is reduced on the right from C4 downward, and pinprick sensation is reduced on the left from C5 downward. MRI shows large disc herniations at C4 to C5 and C5 to C6 compressing the cord, with the C4 to C5 rupture toward the right.",
  "qs": [
   {
    "q": "Where did the fibres for his weakness and for his pinprick loss cross?",
    "options": [
     "Motor fibres at the junction of the medulla and cord, pinprick fibres in the posterior commissure of the cord near their entry segment",
     "Motor fibres at the junction of the medulla and cord, pinprick fibres in the anterior commissure of the cord near their entry segment",
     "Motor fibres in the midbrain, pinprick fibres in the posterior commissure of the cord near their entry segment",
     "Motor fibres in the midbrain, pinprick fibres in the anterior commissure of the cord near their entry segment"
    ],
    "why": "From the descending tracts lecture: the corticospinal tract passes through the midbrain in the cerebral peduncle without crossing, and about 90 percent of its fibres decussate at the bulbospinal junction, the junction of the medulla and spinal cord, before descending in the lateral corticospinal tract. A right sided cord lesion therefore weakens the right side. From the physiology of pain lecture: pinprick is fast, sharp pain carried by A delta fibres, and the second order neurons of the neospinothalamic tract cross immediately through the anterior commissure of the cord, so the tract on the right carries the left side of the body. A right sided compression therefore weakens the right side and dulls pinprick on the left.",
    "notes": [
     "The motor crossing is right, but the pain lecture says the second order pain fibres cross immediately through the anterior commissure of the cord, not the posterior commissure.",
     "",
     "The descending tracts lecture places the corticospinal decussation at the junction of the medulla and spinal cord, not the midbrain, and the pain lecture sends pain fibres across in the anterior commissure.",
     "The pain crossing is right, but the descending tracts lecture says the corticospinal tract only passes through the midbrain, in the cerebral peduncle, and decussates at the junction of the medulla and spinal cord."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-descending-tracts/28.webp",
      "lec": "Functional anatomy: the descending tracts",
      "n": 28
     },
     {
      "src": "files/slides/anat3-descending-tracts/29.webp",
      "lec": "Functional anatomy: the descending tracts",
      "n": 29
     },
     {
      "src": "files/slides/physio-pain/08.webp",
      "lec": "Physiology of pain",
      "n": 8
     },
     {
      "src": "files/slides/physio-pain/27.webp",
      "lec": "Physiology of pain",
      "n": 27
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Brown-Sequard syndrome after manual manipulation of the cervical spine: case report",
   "j": "Walker C et al. Spinal Cord Series and Cases, 2022",
   "pub": "Spinal Cord Series and Cases, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8924239"
  },
  "dx": "Brown Sequard syndrome from large cervical disc herniations at C4 to C5 and C5 to C6 after repeated self manipulation of the neck."
 },
 {
  "id": "mix04-lancinating-hand-face",
  "subject": "anat3",
  "lecs": [
   "anat3-diencephalon",
   "physio-pain"
  ],
  "title": "Stabbing pain in the hand and face",
  "stem": "A 66-year-old woman has severe, intermittent, lancinating pain in her right hand and right face, rated 7 to 10 out of 10. Warm and cold perception are impaired in her right hand and face. Brain MRI shows an old infarct in the left thalamus, and her earlier stroke also involved both basal ganglia. About 2 years of amitriptyline, pregabalin and gabapentin have given poor control.",
  "qs": [
   {
    "q": "Which statement best fits where the injured relay sits and where it normally sends these signals?",
    "options": [
     "In the lateral wall of the third ventricle, relaying pain signals through its ventral posterior nuclei to the cingulate and insular cortex",
     "In the floor of the third ventricle, relaying pain signals through its ventral posterior nuclei to the cingulate and insular cortex",
     "In the lateral wall of the third ventricle, relaying pain signals through its ventral posterior nuclei to the primary somatosensory cortex",
     "In the floor of the third ventricle, relaying pain signals through its ventral posterior nuclei to the primary somatosensory cortex"
    ],
    "why": "From the diencephalon lecture: the medial wall of each thalamus forms the lateral wall of the third ventricle, while the hypothalamus forms its floor. The thalamus processes all sensory input except smell before it reaches the cortex. From the physiology of pain lecture: the discriminative pathway for pain runs in the spinothalamic tract to the ventral posterior lateral nucleus of the thalamus and on to the primary somatosensory cortex, while the affective pathway reaches the anterior cingulate and insular cortex through the midline thalamic nuclei. The ventral posterior lateral nucleus relays the body, and beyond the course, the face relays in the neighbouring ventral posterior medial nucleus. Her left thalamic infarct sits on the pathway for the right side of her body and face.",
    "notes": [
     "The site is right, but the pain lecture sends the ventral posterior nuclei to the primary somatosensory cortex. The anterior cingulate and insular cortex are reached through the midline thalamic nuclei.",
     "The floor of the third ventricle is the hypothalamus, and the pain lecture sends the ventral posterior nuclei to the primary somatosensory cortex, not the cingulate and insula.",
     "",
     "The projection is right, but the diencephalon lecture makes the hypothalamus the floor of the third ventricle. The thalamus forms its lateral walls."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-diencephalon/10.webp",
      "lec": "Anatomy of the diencephalon",
      "n": 10
     },
     {
      "src": "files/slides/anat3-diencephalon/14.webp",
      "lec": "Anatomy of the diencephalon",
      "n": 14
     },
     {
      "src": "files/slides/anat3-diencephalon/16.webp",
      "lec": "Anatomy of the diencephalon",
      "n": 16
     },
     {
      "src": "files/slides/physio-pain/46.webp",
      "lec": "Physiology of pain",
      "n": 46
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Thalamic pain alleviated by stellate ganglion block",
   "j": "Liao C et al. Medicine, 2017",
   "pub": "Medicine, 2017",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5293481"
  },
  "dx": "Central post stroke thalamic pain after a left thalamic infarct, relieved by stellate ganglion blocks."
 },
 {
  "id": "mix04-boy-neck-flexion-medulla",
  "subject": "anat3",
  "lecs": [
   "anat3-blood-supply-cns",
   "physio-pain"
  ],
  "title": "Hiccups and a numb face after a neck injury",
  "stem": "A previously healthy 17-year-old boy has a flexion injury of his neck after diving into shallow water and has surgery for a C5 fracture. On day 2 after surgery he has reduced sensation and tingling over the left side of his face with a reduced left corneal reflex, reduced pain sensation in his right arm and leg, weak left palatal elevation and gag, hoarseness and left sided dysmetria. Later that day he develops persistent hiccups, and he goes on to have persistent dysphagia. MRI shows an infarct in the left lateral medulla and inferomedial cerebellum.",
  "qs": [
   {
    "q": "Which vessel was most likely occluded, and where did the pain fibres from his right body cross?",
    "options": [
     "The basilar artery through its left anterior inferior cerebellar branch, while body pain fibres crossed in the medulla",
     "The left vertebral artery through its posterior inferior cerebellar branch, while body pain fibres crossed in the cord",
     "The basilar artery through its left anterior inferior cerebellar branch, while body pain fibres crossed in the cord",
     "The left vertebral artery through its posterior inferior cerebellar branch, while body pain fibres crossed in the medulla"
    ],
    "why": "From the blood supply of the CNS lecture: each vertebral artery gives off the posterior inferior cerebellar artery and the medullary arteries that perfuse the medulla oblongata, before joining the other at the pontomedullary junction to form the basilar artery, whose anterior inferior cerebellar branch belongs to the pons and cerebellum. One left vertebral occlusion, with its posterior inferior cerebellar branch, explains both the lateral medullary and the cerebellar infarct. From the physiology of pain lecture: second order pain neurons cross immediately through the anterior commissure of the cord, so the spinothalamic fibres in the left medulla already carry the right side of the body.",
    "notes": [
     "The blood supply lecture makes the medulla a vertebral territory, through the posterior inferior cerebellar and medullary arteries, and the pain lecture crosses pain fibres in the cord.",
     "",
     "The pain crossing is right, but the blood supply lecture lists the posterior inferior cerebellar and medullary arteries as vertebral branches that perfuse the medulla. The anterior inferior cerebellar artery is a basilar branch for the pons and cerebellum, above his infarct.",
     "The vessel is right, but the pain lecture says second order pain fibres cross immediately through the anterior commissure of the spinal cord, close to where they enter, not in the medulla."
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
      "src": "files/slides/anat3-blood-supply-cns/40.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 40
     },
     {
      "src": "files/slides/physio-pain/27.webp",
      "lec": "Physiology of pain",
      "n": 27
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Lateral Medullary Syndrome Due to Left Vertebral Artery Occlusion in a Boy Postflexion Neck Injury",
   "j": "Alawadhi A et al. Child Neurology Open, 2019",
   "pub": "Child Neurology Open, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6852355"
  },
  "dx": "Left lateral medullary syndrome from left vertebral artery and posterior inferior cerebellar artery occlusion after a neck flexion injury."
 },
 {
  "id": "mix04-cyst-beside-flocculus",
  "subject": "anat3",
  "lecs": [
   "anat3-cerebellum",
   "physio-vestibular"
  ],
  "title": "Three weeks of vertigo and imbalance",
  "stem": "A 46-year-old man has had 3 weeks of progressive spontaneous vertigo and imbalance. He has left beating spontaneous nystagmus, falls to the left on Romberg testing and has left sided dysmetria. The horizontal head impulse test, a quick passive turn of the head to each side, shows reduced gain in both directions with catch up saccades, while caloric and rotatory chair tests are normal. MRI shows a round lesion in the left inferior cerebellum, next to the cerebellar tonsil and the inferior cerebellar peduncle.",
  "qs": [
   {
    "q": "Which statement best fits the receptors that start the reflex tested by his head impulse test and the cerebellar division that tunes this reflex?",
    "options": [
     "The reflex starts in hair cells under an otolithic membrane, and the paleocerebellum tunes it",
     "The reflex starts in hair cells under an otolithic membrane, and the archicerebellum tunes it",
     "The reflex starts in hair cells capped by a cupula, and the archicerebellum tunes it",
     "The reflex starts in hair cells capped by a cupula, and the paleocerebellum tunes it"
    ],
    "why": "From the vestibular physiology lecture: the semicircular canals detect angular acceleration of the head through cristae whose hair bundles are capped by a cupula, while the maculae under an otolithic membrane sense linear acceleration and tilt. A head impulse is a rotation, and the vestibulo ocular reflex rotates the eyes opposite to a head rotation. Its long term adaptation is driven by the flocculus. From the cerebellum lecture: the flocculus belongs to the flocculonodular lobe, the vestibulocerebellum or archicerebellum, which is involved in vestibular reflexes such as the vestibulo ocular reflex and sends its output to the vestibular nuclei. The paleocerebellum, the spinocerebellum of the vermis and intermediate zones, regulates tone, posture and limb coordination. His lesion lies next to the flocculus, so it can disturb a rotational reflex even though his labyrinths test normally.",
    "notes": [
     "Head rotation is sensed by cupula capped hair cells of the canals, and the cerebellum lecture gives vestibular reflexes to the archicerebellum, not the paleocerebellum of the vermis and intermediate zones.",
     "The cerebellar division is right, but a head impulse is a quick rotation. The vestibular lecture assigns rotation to the canal cristae capped by a cupula, while hair cells under an otolithic membrane sense linear acceleration and tilt.",
     "",
     "The receptor is right, but the cerebellum lecture makes the paleocerebellum the spinocerebellum of the vermis and intermediate zones, for tone, posture and limb coordination. Vestibular reflexes belong to the archicerebellum, the flocculonodular lobe."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-cerebellum/29.webp",
      "lec": "Anatomy of the cerebellum",
      "n": 29
     },
     {
      "src": "files/slides/anat3-cerebellum/30.webp",
      "lec": "Anatomy of the cerebellum",
      "n": 30
     },
     {
      "src": "files/slides/physio-vestibular/09.webp",
      "lec": "The vestibular system",
      "n": 9
     },
     {
      "src": "files/slides/physio-vestibular/25.webp",
      "lec": "The vestibular system",
      "n": 25
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Abnormal Head Impulse Test in a Unilateral Cerebellar Lesion",
   "j": "Baek SH et al. Journal of Clinical Neurology, 2015",
   "pub": "the Journal of Clinical Neurology, 2015",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4507384"
  },
  "dx": "A cystic lesion of the left inferior cerebellum next to the flocculus, presumed progressive multifocal leukoencephalopathy, impairing the vestibulo ocular reflex."
 },
 {
  "id": "mix04-tears-at-mealtime",
  "subject": "anat3",
  "lecs": [
   "anat3-orbital-appendages",
   "physio-taste-smell"
  ],
  "title": "Tears at every meal",
  "stem": "A 19-year-old man has had headaches for 6 years and, for about 3 years, tearing of his right eye whenever he eats, without redness or pain. His facial movement, corneal sensation and eyelid position are normal, and he has fine right beating nystagmus. MRI shows an infiltrating lesion from the right brachium pontis down to the right inferior cerebellar peduncle and lateral medulla.",
  "qs": [
   {
    "q": "Which statement best describes the outflow that makes his tears and the receptor cells that set it off at a meal?",
    "options": [
     "Lesser petrosal fibres relay in the otic ganglion, and taste cells release transmitter onto afferent fibres",
     "Lesser petrosal fibres relay in the otic ganglion, and taste cells are neurons that send their own axons inward",
     "Greater petrosal fibres relay in the pterygopalatine ganglion, and taste cells release transmitter onto afferent fibres",
     "Greater petrosal fibres relay in the pterygopalatine ganglion, and taste cells are neurons that send their own axons inward"
    ],
    "why": "From the orbital appendages lecture: parasympathetic preganglionic fibres for the lacrimal gland travel in the greater petrosal nerve, a branch of the facial nerve, and the nerve of the pterygoid canal, synapse in the pterygopalatine ganglion, and reach the gland with the maxillary and zygomatic nerves. From the taste and olfaction lecture: to be tasted a chemical must dissolve in saliva and reach the taste cells, whose depolarisation releases neurotransmitter onto the afferent fibres. Unlike olfactory receptor cells, taste cells are not neurons. His tumour lets food in the mouth drive the facial nerve tear pathway. The otic ganglion route belongs to the parotid gland and is beyond the course.",
    "notes": [
     "The taste half is right, but the orbital appendages lecture routes tear secretion through the greater petrosal nerve and the pterygopalatine ganglion.",
     "Tears use the greater petrosal nerve and the pterygopalatine ganglion, and taste cells pass their signal to separate afferent fibres.",
     "",
     "The tear pathway is right, but the taste lecture says taste receptor cells release transmitter onto afferent fibres. Receptor cells that are themselves neurons describe olfaction."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-orbital-appendages/25.webp",
      "lec": "Anatomy of the orbital appendages",
      "n": 25
     },
     {
      "src": "files/slides/physio-taste-smell/10.webp",
      "lec": "Taste and olfaction",
      "n": 10
     },
     {
      "src": "files/slides/physio-taste-smell/17.webp",
      "lec": "Taste and olfaction",
      "n": 17
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Isolated acquired primary gusto-lacrimal reflex from a brainstem glioma",
   "j": "Klein A, Miller NR. Neurology, 2013",
   "pub": "Neurology, 2013",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3821713/"
  },
  "dx": "An acquired gusto lacrimal reflex, tearing while eating, from a low grade pilocytic astrocytoma of the right brachium pontis, inferior cerebellar peduncle and lateral medulla."
 },
 {
  "id": "mix04-shocks-in-upper-gum",
  "subject": "anat3",
  "lecs": [
   "anat3-skull-tutorial",
   "physio-pain"
  ],
  "title": "Shocks from the upper gum",
  "stem": "A 47-year-old woman has had about 3 months of sharp, shooting pain in her left upper posterior gum, spreading to her upper lip, maxillary sinus and nostril. It comes as electric shock like episodes 20 to 25 times a day, set off by light touch, drinking water, rinsing, brushing or touching her left upper lip. Extraction of two upper left molars did not help. MRI shows the left trigeminal nerve root caught between the superior cerebellar and anterior inferior cerebellar arteries.",
  "qs": [
   {
    "q": "Through which opening does the division carrying her pain leave the skull, and which kind of pain in the lecture's classification does she describe?",
    "options": [
     "The foramen rotundum, and the pain carried by C fibres releasing glutamate and substance P",
     "The foramen ovale, and the pain carried by A delta fibres releasing glutamate",
     "The foramen rotundum, and the pain carried by A delta fibres releasing glutamate",
     "The foramen ovale, and the pain carried by C fibres releasing glutamate and substance P"
    ],
    "why": "From the skull tutorial: of the foramina beside the body of the sphenoid, the foramen rotundum carries the maxillary nerve, V2, and the foramen ovale carries the mandibular nerve, V3. Her upper gum, lip and nostril lie in the maxillary territory. From the physiology of pain lecture: fast pain is described as sharp, pricking or electric pain and is carried by A delta fibres that release glutamate, while slow pain is burning, aching or throbbing and is carried by C fibres that release glutamate and substance P. The cause of trigeminal neuralgia, vessel contact with the nerve root, is beyond the course.",
    "notes": [
     "The opening is right, but the pain lecture calls sharp, electric pain fast pain carried by A delta fibres. Slow C fibre pain is burning and aching.",
     "The pain type is right, but the skull tutorial gives the foramen ovale to the mandibular nerve, which serves the lower jaw. Her upper gum and lip belong to the maxillary nerve.",
     "",
     "Her pain lies in the maxillary territory, which leaves through the foramen rotundum, and its sharp, electric quality is fast pain."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-skull-tutorial/12.webp",
      "lec": "Neuroanatomy tutorial: osteology of the skull",
      "n": 12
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
      "src": "files/slides/physio-pain/16.webp",
      "lec": "Physiology of pain",
      "n": 16
     },
     {
      "src": "files/slides/physio-pain/23.webp",
      "lec": "Physiology of pain",
      "n": 23
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Trigeminal Neuralgia Due to Neurovascular Conflict: A Case Report",
   "j": "Shinde S et al. Cureus, 2024",
   "pub": "Cureus, 2024",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10948954/"
  },
  "dx": "Left maxillary trigeminal neuralgia from neurovascular conflict, brought into remission with carbamazepine and gabapentin."
 }
]);
