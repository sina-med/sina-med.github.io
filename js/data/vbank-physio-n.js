/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "physio-v-datura-seeds-dry-skin",
  "subject": "physio",
  "lecs": [
   "physio-intro-neuro"
  ],
  "title": "Seeds boiled in milk",
  "stem": "A 32-year-old man is brought to the emergency department 3 to 4 hours after ingesting jimson weed seeds boiled in milk. He is confused, delirious, agitated and unable to communicate, with a Glasgow Coma Scale of 10/15. His heart rate is 118/min, his temperature 36.6°C and his blood pressure 149/85 mmHg. His skin is dry and flushed and his pupils are dilated.",
  "qs": [
   {
    "q": "The plant's toxins block acetylcholine at the receptors of the organs they act on. Why is his skin dry?",
    "options": [
     "Sweat glands are supplied by parasympathetic postganglionic neurons that release acetylcholine",
     "Sweat glands are reached by sympathetic preganglionic fibres that skip the ganglion and release acetylcholine",
     "Sweat glands are reached by parasympathetic preganglionic fibres that skip the ganglion and release acetylcholine",
     "Sweat glands are supplied by sympathetic postganglionic neurons that release acetylcholine"
    ],
    "why": "The lecture lists sweat glands as an exception in the sympathetic system: the postganglionic sympathetic neurons involved with sweating release acetylcholine, and are called sympathetic cholinergic neurons. A toxin that blocks acetylcholine at its target organs therefore silences sweating even though sweating is a sympathetic response, which leaves his skin dry. The same block removes the parasympathetic slowing of his heart and narrowing of his pupils shown in the lecture's table, fitting his fast pulse and wide pupils. The receptor type the plant blocks is beyond the course.",
    "notes": [
     "The lecture places the sweat gland fibres in the sympathetic system, as sympathetic cholinergic neurons. Its table of parasympathetic responses gives no sweating role.",
     "Preganglionic fibres that act directly without synapsing in a paravertebral ganglion are the lecture's exception for the adrenal gland, not for sweat glands. Sweat glands get postganglionic sympathetic fibres.",
     "The lecture gives sweating to sympathetic cholinergic postganglionic neurons, and its table of parasympathetic responses has no sweating role. Direct preganglionic supply is the lecture's exception for the adrenal gland.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-intro-neuro/39.webp",
      "lec": "Introduction to neurophysiology",
      "n": 39
     },
     {
      "src": "files/slides/physio-intro-neuro/40.webp",
      "lec": "Introduction to neurophysiology",
      "n": 40
     },
     {
      "src": "files/slides/physio-intro-neuro/31.webp",
      "lec": "Introduction to neurophysiology",
      "n": 31
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Acute Poisoning With Datura stramonium Plant Seeds in Qatar",
   "j": "Shebani A et al. Cureus, 2021",
   "pub": "Cureus, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8723786"
  },
  "dx": "Anticholinergic poisoning from Datura stramonium, jimson weed, seeds. With supportive care and benzodiazepines he returned to his baseline after two days in intensive care."
 },
 {
  "id": "physio-v-toes-up-b12",
  "subject": "physio",
  "lecs": [
   "physio-myotatic"
  ],
  "title": "Bedridden with tingling toes",
  "stem": "An 86-year-old woman has had anaemia that has not responded to treatment for two months, with paraesthesia in her fingers and toes. She has been bedridden for about six months and has lost 10 kg over five months. Her biceps, triceps, patellar and Achilles reflexes are brisk, with clonus, vibration sense is impaired up to the knees and joint position sense is absent. Her vitamin B12 is 137 pg/mL, against 232 to 1245. Stroking the outer edge of each sole makes the great toe extend.",
  "qs": [
   {
    "q": "The same toe response is normal in a 1-year-old child. What best explains why it is normal in the infant but abnormal in her?",
    "options": [
     "In the infant the spinal reflex arc is not yet mature, and in her the two-neuron reflex arc is damaged",
     "In the infant corticospinal fibres are not fully myelinated, and in her the corticospinal tract is interrupted",
     "In the infant corticospinal fibres are not fully myelinated, and in her the two-neuron reflex arc is damaged",
     "In the infant the spinal reflex arc is not yet mature, and in her the corticospinal tract is interrupted"
    ],
    "why": "The lecture explains that an extending great toe on stroking the sole, a positive Babinski sign, is normal under about 1.5 years because the corticospinal fibres are not yet fully myelinated. After that age it indicates an interruption of the corticospinal tract. Her brisk reflexes with clonus point the same way: hyperreflexia usually means a lesion above the level of the reflex arc, while disease of the two-neuron arc itself weakens or abolishes reflexes. How vitamin B12 deficiency damages the spinal cord is beyond the course.",
    "notes": [
     "The lecture blames incomplete corticospinal myelination for the infant response, and a damaged arc would leave her with weak or absent reflexes, not brisk ones.",
     "",
     "A damaged two-neuron arc gives weak or absent reflexes, yet hers are brisk with clonus, which the lecture links to a lesion above the arc.",
     "The lecture explains the normal infant response by incomplete myelination of the corticospinal tract, not by an immature reflex arc."
    ],
    "slides": [
     {
      "src": "files/slides/physio-myotatic/35.webp",
      "lec": "The myotatic reflexes",
      "n": 35
     },
     {
      "src": "files/slides/physio-myotatic/17.webp",
      "lec": "The myotatic reflexes",
      "n": 17
     },
     {
      "src": "files/slides/physio-myotatic/21.webp",
      "lec": "The myotatic reflexes",
      "n": 21
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Elderly Patient With Hematological and Neurological Manifestations of Undetermined Origin: A Diagnostic Dilemma of Pernicious Anemia",
   "j": "Ibraheem A et al. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10480558"
  },
  "dx": "Pernicious anaemia with subacute combined degeneration of the spinal cord. On intramuscular vitamin B12 her anaemia and paraesthesia improved, but she remained bedridden with spastic limbs."
 },
 {
  "id": "physio-v-drawing-pin-teach",
  "subject": "physio",
  "lecs": [
   "physio-myotatic"
  ],
  "title": "A drawing pin on the kitchen floor",
  "stem": "A 30-year-old woman walking barefoot in her kitchen steps on a drawing pin with her right foot. Her right leg lifts sharply off the floor at once.",
  "qs": [
   {
    "q": "Her left leg straightens to take her weight. What drives this?",
    "options": [
     "Spindle afferents of her flexing right leg that cross the cord and excite left extensor motor neurons",
     "Pain neurons from her right foot that cross the cord and synapse directly on left extensor motor neurons",
     "A voluntary command from her motor cortex to her left extensor motor neurons",
     "Interneurons that cross the spinal cord and excite her left extensor motor neurons"
    ],
    "why": "The lecture's crossed extensor reflex starts exactly like this: stepping on a tack excites a pain sensory neuron, and within the spinal cord this neuron activates several interneurons. On the same side, flexor motor neurons are excited and the right leg withdraws, which is the flexor reflex. Interneurons crossing to the other side excite extensor motor neurons, so the left leg extends to support the body weight. Both responses are integrated in the spinal cord, like other somatic reflexes that protect the body from injury.",
    "notes": [
     "The lecture's crossed extensor reflex starts at the pain receptor in the right foot. Muscle spindles signal changes in muscle length, which drive the myotatic reflex, not the support of the opposite leg.",
     "In the lecture's figure the pain sensory neuron activates several interneurons within the cord, and interneurons from the other side excite the left extensor motor neurons. The sensory neuron does not synapse on them directly.",
     "The lecture shows the support of the opposite leg as part of a spinal reflex, integrated by interneurons in the cord, not as a cortical command.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-myotatic/34.webp",
      "lec": "The myotatic reflexes",
      "n": 34
     },
     {
      "src": "files/slides/physio-myotatic/06.webp",
      "lec": "The myotatic reflexes",
      "n": 6
     },
     {
      "src": "files/slides/physio-myotatic/28.webp",
      "lec": "The myotatic reflexes",
      "n": 28
     }
    ],
    "answer": 3
   }
  ],
  "teach": true
 },
 {
  "id": "physio-v-addison-pressor-fails",
  "subject": "physio",
  "lecs": [
   "physio-stress"
  ],
  "title": "A pressure the drip would not raise",
  "stem": "A 26-year-old man with Hashimoto's thyroiditis on levothyroxine has had 6 months of worsening breathlessness on exertion, about 20 kg of weight loss over a year, anorexia, abdominal pain, nausea and vomiting, and a craving for salt and lemon juice. He is admitted after weakness and dizziness progress to loss of consciousness, with a blood pressure of 80/40 mmHg and a pulse of 117/min. Despite intravenous fluids, inotropes and a norepinephrine infusion, his hypotension persists. His cortisol is 0.23 µg/dl, against 5 to 25, and his ACTH is 736 pg/ml, against 7.1 to 56.",
  "qs": [
   {
    "q": "What best explains why the norepinephrine infusion failed to raise his blood pressure?",
    "options": [
     "Without cortisol, his arterioles lose a direct constriction that norepinephrine cannot replace",
     "Without cortisol, his very high ACTH blocks the α receptors that norepinephrine acts on",
     "Without cortisol, the fast first phase of stress is lost, and norepinephrine needs it to act on vessels",
     "Without cortisol, his vessels have fewer α receptors, so norepinephrine acts on them poorly"
    ],
    "why": "The lecture lists a permissive action of cortisol on vessels: it increases α receptors so that catecholamines can act, and it maintains responsiveness to their pressor effects. Without cortisol, infused norepinephrine constricts his vessels poorly, so his pressure stays low. His very high ACTH fits the lecture's feedback: circulating cortisol is the major inhibitor of CRH and ACTH, and with no cortisol that brake is gone.",
    "notes": [
     "The lecture lists arteriolar constriction among the sympathetic and adrenomedullary responses. Cortisol's vascular role is permissive, letting catecholamines act, not a direct constriction.",
     "The lecture gives ACTH no action on vessel receptors. His ACTH is high because cortisol, the major inhibitor of CRH and ACTH secretion, is missing.",
     "The fast first phase of stress is the sympathetic and adrenomedullary response, which does not depend on cortisol. The lecture calls the HPA axis, which releases cortisol, the sluggish second phase.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-stress/20.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 20
     },
     {
      "src": "files/slides/physio-stress/10.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 10
     },
     {
      "src": "files/slides/physio-stress/18.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 18
     },
     {
      "src": "files/slides/physio-stress/15.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 15
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Acute Heart Failure as a First Manifestation of Primary Adrenal Insufficiency: Highly Lethal If Not Diagnosed!",
   "j": "Heidarpour M et al. Case Reports in Endocrinology, 2024",
   "pub": "Case Reports in Endocrinology, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11223903"
  },
  "dx": "Primary adrenal insufficiency, Addison's disease, presenting as an adrenal crisis with cardiogenic shock. After 100 mg of intravenous hydrocortisone his condition and haemodynamics greatly improved, and his ejection fraction rose from 20% to 55% by discharge."
 },
 {
  "id": "physio-v-scald-duodenal-ulcer",
  "subject": "physio",
  "lecs": [
   "physio-stress"
  ],
  "title": "Bleeding three weeks after a scald",
  "stem": "A 62-year-old man is being treated for scald burns covering 49% of his body. Three weeks later he shows signs of probable bleeding from the upper gastrointestinal tract, and endoscopy finds a duodenal ulcer.",
  "qs": [
   {
    "q": "Hans Selye described ulcers like his as one of a triad of changes in the alarm reaction to a severe stressor. Which other change belongs to that triad?",
    "options": [
     "Enlargement of the adrenal cortex, which discharges its lipid secretory granules",
     "Shrinkage of the adrenal cortex, with enlargement of the thymus and spleen",
     "Shrinkage of the adrenal medulla as its stores of epinephrine run out",
     "Enlargement of the thymus, spleen and lymph nodes as their lymphocytes multiply"
    ],
    "why": "Selye's typical triad of the general alarm reaction was an enlarged adrenal cortex that discharged lipid secretory granules, severe involution of the thymus, spleen, lymph nodes and other lymphatic structures, and deep bleeding ulcers in the stomach and duodenum. A large burn is a physical stressor in the lecture's sense, an actual disturbance of the physiological status, like haemorrhage or infection. Whether a stress ulcer in a burned patient comes from this mechanism is beyond the course.",
    "notes": [
     "",
     "Both halves are reversed: in the alarm reaction the adrenal cortex enlarged while the thymus and spleen involuted.",
     "Selye's triad concerned the adrenal cortex, the lymphatic structures and the stomach and duodenum. It did not include a shrunken adrenal medulla.",
     "Selye found the opposite in lymphatic organs: the thymus, spleen and lymph nodes showed severe involution, not enlargement."
    ],
    "slides": [
     {
      "src": "files/slides/physio-stress/05.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 5
     },
     {
      "src": "files/slides/physio-stress/09.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 9
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Curling ulcer in scalded patient: a case report",
   "j": "Sosa Sánchez O et al. International Journal of Research in Medical Sciences, 2025",
   "pub": "International Journal of Research in Medical Sciences, 2025",
   "u": "https://www.msjonline.org/index.php/ijrms/article/view/15075"
  },
  "dx": "A Curling ulcer, a stress ulcer of the duodenum after extensive burns, classed Forrest III at endoscopy. With conservative management it resolved completely."
 },
 {
  "id": "physio-v-vhit-left-neuritis",
  "subject": "physio",
  "lecs": [
   "physio-vestibular"
  ],
  "title": "Vertigo in an otherwise healthy man",
  "stem": "An otherwise healthy 47-year-old man has an attack of isolated spontaneous vertigo with nausea and vomiting. He has a right-beating nystagmus of 3°/s that is suppressed by visual fixation. Video head impulse testing of his left labyrinth gives vestibulo-ocular reflex gains of 0.33 for the lateral canal, 0.02 for the anterior canal and 0.53 for the posterior canal.",
  "qs": [
   {
    "q": "Which division of his left vestibular nerve is most likely inflamed, and which other receptor does that division supply?",
    "options": [
     "The superior division, which also supplies most of the utricular macula",
     "The inferior division, which also supplies the crest of the posterior canal",
     "The superior division, which also supplies the crest of the posterior canal",
     "The inferior division, which also supplies most of the macula of the utricle"
    ],
    "why": "His anterior and lateral canals respond worst, while the posterior canal keeps the most function. The lecture explains that the superior division of the vestibular nerve supplies the ampullary crests of the lateral and anterior canals, and also the utricle, most of whose macula is innervated by the utricular nerve, a branch of this division. The inferior division supplies the rest of the saccule and the posterior ampullary crest. The head impulse test and the direction of his nystagmus are beyond the course.",
    "notes": [
     "",
     "The inferior division does supply the posterior crest, but his posterior canal is the least affected, so this division fits his results least.",
     "The posterior canal crest is supplied by the inferior division, through the singular branch, not by the superior division.",
     "The inferior division supplies the posterior crest, his least affected canal, and the utricle belongs to the superior division."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vestibular/19.webp",
      "lec": "The vestibular system",
      "n": 19
     },
     {
      "src": "files/slides/physio-vestibular/21.webp",
      "lec": "The vestibular system",
      "n": 21
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Spontaneous Recovery of the Vestibulo-Ocular Reflex After Vestibular Neuritis: Long-Term Monitoring With the Video Head Impulse Test in a Single Patient",
   "j": "McGarvie LA et al. Frontiers in Neurology, 2020",
   "pub": "Frontiers in Neurology, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7399092"
  },
  "dx": "Left superior vestibular neuritis. About 2.5 years later he had a right superior vestibular neuritis, and his reflex recovery was followed with repeated head impulse tests."
 },
 {
  "id": "physio-v-cold-water-ears-teach",
  "subject": "physio",
  "lecs": [
   "physio-vestibular"
  ],
  "title": "Cold water in each ear",
  "stem": "A 55-year-old man has had weeks of unsteadiness after a bout of severe vertigo. In the clinic each ear canal in turn is irrigated with water below body temperature. Irrigating his right ear provokes a brisk nystagmus, while irrigating his left ear provokes almost none.",
  "qs": [
   {
    "q": "Which receptor does this test stimulate on the left side, and what does that receptor normally sense?",
    "options": [
     "The left lateral canal crista, which normally senses rotation of the head",
     "The left utricular macula, which normally senses rotation of the head",
     "The left utricular macula, which normally senses tilt relative to gravity",
     "The left lateral canal crista, which normally senses tilt relative to gravity"
    ],
    "why": "The lecture describes the caloric test: syringing the external acoustic meatus with water above or below body temperature appears to stimulate the crista of the lateral semicircular canal directly, producing nystagmus. A weak response on one side points to that side's lateral canal or its pathway. The cristae of the semicircular canals detect angular acceleration, rotation of the head, while the maculae of the utricle and saccule detect linear acceleration and tilt relative to gravity.",
    "notes": [
     "",
     "The lecture says the caloric test stimulates the crista of the lateral canal, and rotation is sensed by cristae, not maculae.",
     "The utricular macula does sense tilt relative to gravity, but the caloric test stimulates the crista of the lateral canal.",
     "The crista of the lateral canal detects angular acceleration from rotation. Tilt relative to gravity is sensed by the maculae."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vestibular/23.webp",
      "lec": "The vestibular system",
      "n": 23
     },
     {
      "src": "files/slides/physio-vestibular/09.webp",
      "lec": "The vestibular system",
      "n": 9
     },
     {
      "src": "files/slides/physio-vestibular/11.webp",
      "lec": "The vestibular system",
      "n": 11
     }
    ],
    "answer": 0
   }
  ],
  "teach": true
 },
 {
  "id": "physio-v-no-flavour-after-crash",
  "subject": "physio",
  "lecs": [
   "physio-taste-smell"
  ],
  "title": "Food without flavour after a crash",
  "stem": "A 38-year-old man is in a severe car accident with multiple fractures of the central face. He stays more than two weeks in intensive care and then several weeks in hospital. He notices a complete loss of his sense of smell: he cannot smell smoke or gas. He also finds that he can no longer taste the flavour of food or drink.",
  "qs": [
   {
    "q": "Which idea from the lecture best explains why food has lost its flavour along with his smell?",
    "options": [
     "Perception of taste draws on odour information, which his injury has cut off",
     "His anosmia is a qualitative disorder, so flavours are now perceived as wrong ones",
     "Taste signals from the tongue reach the brain through the olfactory nerve fibres",
     "Taste cells need odorants to bind before their selective Na+ channels can open"
    ],
    "why": "The lecture states that the perception of taste is influenced by information from other receptors, especially odour, as well as by temperature and texture. Losing smell therefore strips food of much of its flavour even when the tongue still works. The lecture shows that head injury can tear the olfactory nerve fibres, which is the mechanism the authors suspect at his cribriform plate.",
    "notes": [
     "",
     "Anosmia is a quantitative disorder in the lecture. Distorted perception of odours is parosmia, a qualitative disorder.",
     "The olfactory fibres carry smell. Taste is detected in taste buds of the tongue, palate and pharynx, and the lecture does not route it through the olfactory nerve.",
     "Salty taste enters taste cells through a selective Na+ channel without any odorant. Smell and taste meet in perception, not at the taste cell."
    ],
    "slides": [
     {
      "src": "files/slides/physio-taste-smell/14.webp",
      "lec": "Taste and olfaction",
      "n": 14
     },
     {
      "src": "files/slides/physio-taste-smell/22.webp",
      "lec": "Taste and olfaction",
      "n": 22
     },
     {
      "src": "files/slides/physio-taste-smell/23.webp",
      "lec": "Taste and olfaction",
      "n": 23
     },
     {
      "src": "files/slides/physio-taste-smell/12.webp",
      "lec": "Taste and olfaction",
      "n": 12
     },
     {
      "src": "files/slides/physio-taste-smell/09.webp",
      "lec": "Taste and olfaction",
      "n": 9
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Recovery of olfactory function after nine years of post-traumatic anosmia: a case report",
   "j": "Mueller CA, Hummel T. Journal of Medical Case Reports, 2009",
   "pub": "the Journal of Medical Case Reports, 2009",
   "u": "https://jmedicalcasereports.biomedcentral.com/articles/10.4076/1752-1947-3-9283"
  },
  "dx": "Post-traumatic anosmia, probably from shearing of the olfactory nerve fibres at the cribriform plate. About nine years after the accident his smell began to return, and he later reported normal flavour perception."
 },
 {
  "id": "physio-v-no-olfactory-bulbs",
  "subject": "physio",
  "lecs": [
   "physio-taste-smell"
  ],
  "title": "Referred for a poor sense of smell",
  "stem": "A woman in her thirties is referred for a reduced sense of smell. She can smell only ammonia, acetone, hand sanitiser, strong bleach and ammonium bicarbonate, and on a 12-item smell identification test she recognises only peppermint. She had primary amenorrhoea and arrested breast development. Her FSH is 0.4 IU/l, against 1.2 to 21.0, and her oestradiol is below 50 pmol/l, against 150 to 1,399. A repeat MRI shows that the olfactory sulcus and olfactory bulb are absent on both sides.",
  "qs": [
   {
    "q": "How is her smell disorder classified, and what does the structure missing on her MRI normally do?",
    "options": [
     "Parosmia, and the bulb normally supplies new receptor neurons to the nasal epithelium",
     "Anosmia, and the bulb normally receives the axons of the olfactory receptor neurons",
     "Anosmia, and the bulb normally supplies new receptor neurons to the nasal epithelium",
     "Parosmia, and the bulb normally receives the axons of the olfactory receptor neurons"
    ],
    "why": "The lecture lists anosmia as a quantitative olfactory disorder, an inability to detect odours, that can be acquired or congenital. The authors note that the odours she still notices have strong trigeminal components, a point beyond the course, and her test was scored as anosmia. Olfactory receptor cells are neurons whose axons cross the cribriform plate to the olfactory bulb, so without bulbs their signals have no relay. New receptor neurons come from the basal stem cells of the olfactory epithelium. The link between her missing bulbs and her absent puberty is beyond the course.",
    "notes": [
     "Her test was scored as anosmia, a loss of detection, not a distortion of odours she can smell. New receptor neurons come from basal stem cells in the epithelium, not from the bulb.",
     "",
     "New olfactory receptor neurons develop from basal stem cells in the epithelium. The bulb receives the receptor axons rather than supplying new receptors.",
     "Parosmia is a distorted perception of odours that she can detect. Her test was scored as anosmia, a loss of detection, not a distortion of odours she can smell."
    ],
    "slides": [
     {
      "src": "files/slides/physio-taste-smell/22.webp",
      "lec": "Taste and olfaction",
      "n": 22
     },
     {
      "src": "files/slides/physio-taste-smell/19.webp",
      "lec": "Taste and olfaction",
      "n": 19
     },
     {
      "src": "files/slides/physio-taste-smell/17.webp",
      "lec": "Taste and olfaction",
      "n": 17
     },
     {
      "src": "files/slides/physio-taste-smell/25.webp",
      "lec": "Taste and olfaction",
      "n": 25
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Kallmann syndrome",
   "j": "Alnæs M, Melle KO. Tidsskrift for Den norske legeforening, 2019",
   "pub": "Tidsskrift for Den norske legeforening, 2019",
   "u": "https://tidsskriftet.no/en/2019/11/kort-kasuistikk/kallmann-syndrome"
  },
  "dx": "Kallmann syndrome, with total anosmia, absent puberty and low sex hormones. Genetic testing found no cause, and she was treated with oestrogen and progestogen replacement."
 },
 {
  "id": "physio-v-enalapril-both-arteries",
  "subject": "physio",
  "lecs": [
   "physio-renal-gfr"
  ],
  "title": "High pressure found at a school check",
  "stem": "A 9-year-old girl weighing 25 kg is found to be hypertensive at a school screening, with a blood pressure of 180/110 mmHg in the arms. Full doses of other antihypertensives fail, so enalapril 0.1 mg/kg/day is started, and her blood pressure comes under control. Her serum creatinine then rises from 0.54 to 6.4 mg/dl and her BUN from 18 to 114 mg/dl, and within 7 days of stopping enalapril both return to their earlier values. CT angiography shows severe stenosis of the proximal renal arteries on both sides.",
  "qs": [
   {
    "q": "Enalapril lowers her angiotensin II. Using the lecture's model of glomerular blood flow, which change best explains the collapse of her filtration?",
    "options": [
     "Her efferent arterioles widened, so glomerular capillary pressure fell",
     "Her afferent arterioles widened, so glomerular pressure rose and burst capillaries",
     "Her efferent arterioles widened, so glomerular pressure rose and burst capillaries",
     "Her afferent arterioles widened, so glomerular capillary pressure fell"
    ],
    "why": "The lecture shows that dilating the efferent arteriole lowers the glomerular capillary pressure and so decreases GFR, while dilating the afferent arteriole raises that pressure and increases GFR. With both renal arteries narrowed, her glomerular pressure depends heavily on efferent tone, and the fall in angiotensin II relaxes it. That angiotensin II mainly constricts the efferent arteriole is beyond the course. Her full recovery within a week argues against capillary rupture and scarring.",
    "notes": [
     "",
     "High glomerular pressure from afferent dilation would raise GFR, and the scarring the lecture links to ruptured capillaries would not reverse within 7 days.",
     "Widening the efferent arteriole lets blood leave the glomerulus more easily, so glomerular pressure falls rather than rises. Rupture and scarring would also not reverse within 7 days.",
     "The lecture shows that dilating the afferent arteriole raises glomerular capillary pressure and increases GFR, so it cannot explain a fall."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-gfr/20.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 20
     },
     {
      "src": "files/slides/physio-renal-gfr/18.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 18
     },
     {
      "src": "files/slides/physio-renal-gfr/15.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 15
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Enalapril induced reversible acute renal failure detected by 99mTc-DMSA renal scan in a patient with bilateral renal artery stenosis: a case report",
   "j": "Ansari Gilani K et al. Cases Journal, 2009",
   "pub": "Cases Journal, 2009",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2769358/"
  },
  "dx": "Reversible acute renal failure caused by enalapril in a girl with severe bilateral renal artery stenosis. Her blood pressure returned to normal after angioplasty of both renal arteries."
 },
 {
  "id": "physio-v-kendo-dark-urine",
  "subject": "physio",
  "lecs": [
   "physio-renal-gfr"
  ],
  "title": "Malaise after two days of kendo",
  "stem": "A previously healthy 15-year-old boy has malaise and nausea after 2 days of intense kendo practice. His urine dipstick is positive for occult blood, yet microscopy shows only 1 to 4 red cells per high-power field, and urine protein is below 0.15 g/g creatinine. His LDH is 313 IU/L, against 124 to 222, and his bilirubin is raised, mostly indirect.",
  "qs": [
   {
    "q": "His urine carries a blood pigment but almost no red cells. Which layer of the filtration barrier normally keeps whole red cells out of the filtrate?",
    "options": [
     "The mesangial cells, which engulf the red cells caught in the glomerular capillaries",
     "The fenestrated endothelium, whose 70 to 90 nm pores exclude blood cells",
     "The podocyte slits, which hold back anything wider than 3 nm",
     "The basement membrane, whose negative charge repels the red cells"
    ],
    "why": "The first barrier is the fenestrated endothelium of the glomerular capillaries, whose 70 to 90 nm pores are small enough to exclude blood cells. Pigment freed from broken red cells is dissolved in plasma, so it can reach the urine while the cells themselves stay in the capillaries. The lecture also notes that prolonged, strenuous exercise reduces kidney perfusion and can cause temporary haematuria or proteinuria. How much free haemoglobin crosses the barrier is beyond the course.",
    "notes": [
     "Mesangial cells regulate glomerular flow and engulf macromolecules caught in filtration. The barrier that keeps blood cells out is the fenestrated endothelium.",
     "",
     "The filtration slits are about 30 nm wide. Molecules smaller than 3 nm pass freely through the whole membrane, so 3 nm is not the slits' limit.",
     "The basement membrane's negative charge repels albumin, and it excludes molecules larger than 8 nm. Blood cells are already held back by the endothelial pores before reaching it."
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
      "src": "files/slides/physio-renal-gfr/11.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 11
     },
     {
      "src": "files/slides/physio-renal-gfr/13.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 13
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "March hemoglobinuria progressed to acute kidney injury after kendo practice: a case report",
   "j": "Yoshida M et al. BMC Nephrology, 2022",
   "pub": "BMC Nephrology, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9670421/"
  },
  "dx": "March haemoglobinuria, red cells broken during repeated foot stamping, progressing to acute kidney injury with iron deposited in the proximal tubules. He recovered with rest and fluids and returned to kendo."
 },
 {
  "id": "physio-v-creatine-tablets",
  "subject": "physio",
  "lecs": [
   "physio-renal-intro"
  ],
  "title": "A high creatinine in a strength trainer",
  "stem": "A 42-year-old driving instructor who does regular strength training sees his doctor for a swollen left leg with a rash. He eats a high-protein diet and for 4 months has taken creatine ethyl ester, 32 g on each training day, with collagen and protein supplements. His serum creatinine is 198 µmol/L, against 60 to 120, with an eGFR of 33 mL/min, and his urine shows no protein.",
  "qs": [
   {
    "q": "His kidneys are later found to be normal. Which fact from the lecture best explains his raised creatinine?",
    "options": [
     "Creatinine comes from creatine phosphate catabolism, so his supplement raised its production",
     "Creatinine comes from collagen breakdown, so his daily collagen supplement raised its production",
     "Creatinine is made by the liver from ammonia, so his high-protein diet raised its production",
     "Creatinine comes from nucleic acid catabolism, so his growing muscles raised its production"
    ],
    "why": "The lecture lists three nitrogenous wastes: urea, formed when the liver converts ammonia from amino acids, uric acid from nucleic acid catabolism, and creatinine from creatine phosphate catabolism. Taking large amounts of creatine raises the creatinine his body makes, and the kidneys filter it from plasma. A raised creatinine can thus reflect more production rather than less filtration. How creatine ethyl ester turns into creatinine is beyond the course.",
    "notes": [
     "",
     "The lecture traces creatinine to creatine phosphate, not to collagen or other proteins.",
     "The liver turns ammonia from amino acids into urea, not creatinine.",
     "Nucleic acid catabolism produces uric acid, not creatinine."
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
    "answer": 0
   }
  ],
  "source": {
   "t": "How the use of creatine supplements can elevate serum creatinine in the absence of underlying kidney pathology",
   "j": "Williamson L, New D. BMJ Case Reports, 2014",
   "pub": "BMJ Case Reports, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4170516"
  },
  "dx": "A falsely raised creatinine, pseudo renal failure, from creatine ethyl ester supplements. About 2 weeks after he stopped them his creatinine was 104 µmol/L, and his kidney function was concluded to be normal."
 },
 {
  "id": "physio-v-dialysis-low-glucose",
  "subject": "physio",
  "lecs": [
   "physio-renal-intro"
  ],
  "title": "Low sugar after a fall",
  "stem": "A 51-year-old woman with HIV and hypertensive nephropathy, on haemodialysis and with no history of diabetes, is admitted with a cervical spine fracture after a fall. Her blood glucose repeatedly falls to 37 to 50 mg/dl, and she needs intermittent dextrose infusions.",
  "qs": [
   {
    "q": "Which two functions of healthy kidneys, lost in her, could each help explain her low blood glucose?",
    "options": [
     "Reabsorbing filtered glucose by SGLT symport, and making glucose from amino acids in starvation",
     "Clearing hormones such as insulin from blood, and storing glucose as glycogen for release",
     "Reabsorbing filtered glucose by SGLT symport, and storing glucose as glycogen for later release",
     "Clearing hormones such as insulin, and making glucose from amino acids in starvation"
    ],
    "why": "The lecture lists among the kidney's functions filtering endogenous hormones out of plasma and, in starvation, synthesizing glucose from amino acids. With both lost, insulin lingers longer in her blood and her kidneys add no new glucose, so her glucose falls, especially when she is ill and eating poorly. The authors give these two explanations, and the other factors they add are beyond the course.",
    "notes": [
     "Losing glucose in urine needs glucose to be filtered, and her failed kidneys filter very little. Gluconeogenesis is the right second half.",
     "The lecture stores glycogen in skeletal muscle and liver, not in the kidney, so its loss is not a kidney function she has lost.",
     "Her failed kidneys filter little glucose to lose, and the lecture stores glycogen in muscle and liver, not kidney.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-intro/05.webp",
      "lec": "Renal physiology 1: introduction",
      "n": 5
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
     },
     {
      "src": "files/slides/physio-bioen-regulation/36.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 36
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "The use of diazoxide in the management of spontaneous hypoglycemia in patients with ESRD",
   "j": "Mesmar B et al. CEN Case Reports, 2020",
   "pub": "CEN Case Reports, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7320103"
  },
  "dx": "Spontaneous hypoglycaemia in end-stage renal disease, one of six such patients in this series. The authors linked it to poor renal clearance of insulin and less renal gluconeogenesis, worsened by acute illness, and her glucose improved on diazoxide, which is beyond the course."
 },
 {
  "id": "physio-v-uric-acid-before-chemo",
  "subject": "physio",
  "lecs": [
   "physio-renal-intro"
  ],
  "title": "Fevers, axillary lumps and confusion",
  "stem": "A 62-year-old woman has several weeks of malaise and several months of intermittent fevers. In the 48 to 72 hours before admission she develops anorexia and an acute metabolic encephalopathy. She is jaundiced and tachycardic, with axillary masses. Before any chemotherapy, her uric acid is 20.7 mg/dL and her creatinine 7.09 mg/dL.",
  "qs": [
   {
    "q": "Her tumour cells are breaking down on their own. From what does her excess uric acid come, and which organ normally rids the body of it?",
    "options": [
     "From breakdown of proteins, and the kidneys normally excrete it in urine",
     "From breakdown of proteins, and the liver normally excretes it in bile",
     "From breakdown of nucleic acids, and the liver normally excretes it in bile",
     "From breakdown of nucleic acids, and the kidneys normally excrete it in urine"
    ],
    "why": "The lecture names uric acid as a nitrogenous waste produced by nucleic acid catabolism, so dying tumour cells release a large load of it. The kidneys filter metabolic wastes from blood plasma and excrete them in the urine. Her kidney failure, shown by her creatinine, means this load cannot be cleared. How uric acid itself injures the kidney is beyond the course.",
    "notes": [
     "Protein breakdown gives amino acids whose NH2 groups become ammonia and then urea in the liver. Uric acid comes from nucleic acids.",
     "Protein breakdown leads to urea, not uric acid, and the lecture gives the kidneys, not the liver, the task of excreting wastes.",
     "The lecture gives excretion of metabolic wastes in urine as a kidney function. It does not route uric acid through the bile.",
     ""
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
    "answer": 3
   }
  ],
  "source": {
   "t": "Spontaneous Tumor Lysis Syndrome: A Case Report and Critical Evaluation of Current Diagnostic Criteria and Optimal Treatment Regimens",
   "j": "Weeks AC, Kimple ME. Journal of Investigative Medicine High Impact Case Reports, 2015",
   "pub": "Journal of Investigative Medicine High Impact Case Reports, 2015",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4748506/"
  },
  "dx": "Spontaneous tumour lysis syndrome from a diffuse aggressive large B cell non-Hodgkin lymphoma with central nervous system involvement. She needed haemodialysis for oliguric renal failure, then developed respiratory failure with a pulmonary haemorrhage syndrome, and she died after her family chose palliative care."
 },
 {
  "id": "physio-v-litres-after-sellar-surgery",
  "subject": "physio",
  "lecs": [
   "physio-renal-nephron"
  ],
  "title": "Litres of urine after a sellar operation",
  "stem": "A 64-year-old woman undergoes transsphenoidal resection of a 4 by 3.1 by 3.1 cm sellar mass, a pituitary macroadenoma with apoplexy. About 1.5 hours into surgery, 1 L of clear urine has been collected. On the second day after surgery she has polyuria with urine volumes up to 23 L.",
  "qs": [
   {
    "q": "Loss of which hormone source best explains her urine output, and where in the nephron does that hormone act?",
    "options": [
     "ADH released by the anterior pituitary, acting on the collecting duct",
     "ADH released by the anterior pituitary, acting on the proximal tubule",
     "ADH from the posterior pituitary, acting on the proximal tubule",
     "ADH from the posterior pituitary, acting on the collecting duct"
    ],
    "why": "The lecture shows ADH coming from the posterior pituitary and acting on the collecting duct, where it binds a receptor, raises cAMP and inserts aquaporin-2 pores so water leaves by osmosis. With ADH absent, the lecture's figures fall from 119 to 105 mL/min of water reabsorbed and urine rises to 15 mL/min, about 21,600 mL a day, close to her output. Hormonal control acts on the final 15% of filtered water, reclaimed late in the nephron.",
    "notes": [
     "The lecture draws ADH, vasopressin, from the posterior pituitary, not the anterior.",
     "ADH is released from the posterior pituitary, and it acts on the collecting duct rather than the proximal tubule.",
     "The lecture puts the hormonal control of water on the final 15%, reclaimed late in the nephron. ADH acts on the collecting duct, not the proximal tubule.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-nephron/17.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 17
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
     },
     {
      "src": "files/slides/physio-renal-reabs/16.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 16
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Intraoperative Diagnosis and Management of Arginine Vasopressin Disorder During Pituitary Tumor Resection via Transsphenoidal Endoscopic Navigation",
   "j": "Coleman DM et al. Cureus, 2025",
   "pub": "Cureus, 2025",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12066150"
  },
  "dx": "Arginine vasopressin deficiency, central diabetes insipidus, beginning during resection of a pituitary macroadenoma with apoplexy. Desmopressin raised her urine specific gravity from 1.003 to 1.013."
 },
 {
  "id": "physio-v-24h-urine-teach",
  "subject": "physio",
  "lecs": [
   "physio-renal-nephron"
  ],
  "title": "A 24-hour urine collection",
  "stem": "A healthy 25-year-old man collects all his urine for 24 hours as part of a check-up. The volume is 1,440 mL, and his glomerular filtration rate is 120 mL/min.",
  "qs": [
   {
    "q": "How much filtered water do his tubules reclaim each minute, and which hormone sets the final part of that reclaiming?",
    "options": [
     "About 119 mL/min, with renin setting how much of the last part is reclaimed",
     "About 105 mL/min, with ADH setting how much of the last part is reclaimed",
     "About 119 mL/min, with ADH setting how much of the last part is reclaimed",
     "About 105 mL/min, with renin setting how much of the last part is reclaimed"
    ],
    "why": "A day has 1,440 minutes, so 1,440 mL of urine a day is 1 mL/min. From 120 mL/min of filtrate, 120 minus 1 leaves 119 mL/min reabsorbed, the lecture's normal figures. The lecture shows ADH, from the posterior pituitary, controlling water reabsorption in the collecting duct. Without ADH, reabsorption falls to 105 mL/min and urine rises to 15 mL/min.",
    "notes": [
     "The arithmetic is right, but renin is an enzyme of the renin angiotensin system. The lecture gives ADH control of water reabsorption in the collecting duct.",
     "A reabsorption of 105 mL/min leaves 15 mL/min of urine, the lecture's figure without ADH. His 1,440 mL a day is 1 mL/min.",
     "",
     "A reabsorption of 105 mL/min fits absent ADH, not his 1 mL/min of urine, and renin does not set water reabsorption in the collecting duct."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-nephron/13.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 13
     },
     {
      "src": "files/slides/physio-renal-nephron/15.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 15
     },
     {
      "src": "files/slides/physio-renal-nephron/21.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 21
     },
     {
      "src": "files/slides/physio-renal-nephron/23.webp",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 23
     }
    ],
    "answer": 2
   }
  ],
  "teach": true
 },
 {
  "id": "physio-v-mito-deletion-tubule",
  "subject": "physio",
  "lecs": [
   "physio-renal-reabs",
   "physio-bioen-atp"
  ],
  "title": "Short, with drooping lids and a slow heart",
  "stem": "An 18-year-old man failed to thrive in his first 3 to 4 years and is short. He has had drooping eyelids since at least age 7 and chronic progressive external ophthalmoplegia since age 9, with pigmentary degeneration of the retina and a second-degree atrioventricular block. His urine shows hyperphosphaturia and hyperaminoaciduria, and later glucosuria. Genetic testing finds a deletion in his mitochondrial DNA.",
  "qs": [
   {
    "q": "His mitochondria make too little ATP. Why does his kidney disease show up as losses of phosphate, amino acids and glucose?",
    "options": [
     "The glomerulus spends ATP to hold them back, so they now pass into the filtrate",
     "The descending limb pumps them out actively, and its pumps have run short of ATP",
     "The proximal tubule reclaims them using Na+ gradients made by ATP-using basal pumps",
     "The collecting duct reclaims them under ADH, whose action on its cells needs ATP"
    ],
    "why": "The proximal convoluted tubule reabsorbs about two thirds of the filtrate. Its apical symports are secondary active transport, driven by the Na+ gradient that basal Na+/K+ pumps build using ATP. Rich in mitochondria, the PCT alone uses about 6% of resting ATP, so a mitochondrial defect starves exactly the cells that reclaim glucose, amino acids and phosphate. His eye and heart features belong to the syndrome and are beyond the course.",
    "notes": [
     "Small molecules such as glucose and amino acids pass freely through the filtration membrane anyway. Keeping them in the body is the job of tubular reabsorption.",
     "The descending limb is impermeable to solutes and only lets water out. It does not pump glucose or amino acids.",
     "",
     "ADH controls water reabsorption in the collecting duct. Glucose and amino acids are reclaimed earlier, in the proximal tubule."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-reabs/13.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 13
     },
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
      "src": "files/slides/physio-renal-gfr/11.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 11
     },
     {
      "src": "files/slides/physio-renal-reabs/37.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 37
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "De Toni-Debré-Fanconi syndrome in a patient with Kearns-Sayre syndrome: a case report",
   "j": "Mihai CM et al. Journal of Medical Case Reports, 2009",
   "pub": "the Journal of Medical Case Reports, 2009",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2783042/"
  },
  "dx": "Kearns-Sayre syndrome, from a mitochondrial DNA deletion, with De Toni-Debré-Fanconi syndrome of the proximal tubule. He later developed diabetes and progressive kidney failure."
 },
 {
  "id": "physio-v-long-loops-teach",
  "subject": "physio",
  "lecs": [
   "physio-renal-reabs"
  ],
  "title": "Lost on a hot hike",
  "stem": "A 30-year-old hiker is lost for two days in hot, dry hills with little water. When he is found, he has passed only small volumes of very concentrated urine.",
  "qs": [
   {
    "q": "Which nephrons do most to let his kidneys concentrate urine this much, and why?",
    "options": [
     "Juxtamedullary nephrons, whose long loops keep the medulla salty",
     "Cortical nephrons, which make up about 85% of the nephrons in each kidney",
     "Cortical nephrons, whose long loops keep the medullary interstitium salty",
     "Juxtamedullary nephrons, which make up about 85% of the nephrons"
    ],
    "why": "The lecture describes two types of nephron. Cortical nephrons are 85% of the total, with short loops and peritubular capillaries around the PCT and DCT. Juxtamedullary nephrons are only 15%, but their very long loops maintain the salinity gradient in the medulla and help conserve water, and the lecture calls them better at making concentrated urine. That gradient lets water leave the collecting duct by osmosis.",
    "notes": [
     "",
     "Cortical nephrons are indeed 85% of nephrons, but their short loops do little for the medullary gradient that concentrates urine.",
     "Cortical nephrons have short loops. The long loops that maintain the medullary salt gradient belong to juxtamedullary nephrons.",
     "Juxtamedullary nephrons are the right type, but they are only 15% of nephrons. Their value lies in their long loops, not their number."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-reabs/07.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 7
     },
     {
      "src": "files/slides/physio-renal-reabs/09.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 9
     }
    ],
    "answer": 0
   }
  ],
  "teach": true
 },
 {
  "id": "physio-v-dry-mouth-alkaline-urine",
  "subject": "physio",
  "lecs": [
   "physio-renal-acidbase"
  ],
  "title": "Weak, tired and dry-mouthed",
  "stem": "A 57-year-old woman has had 2 years of severe muscle weakness, fatigue and weight loss, with repeated emergency visits for low potassium, and 5 months of dry eyes and dry mouth. Her arterial blood gas shows a pH of 7.29 and a PaCO2 of 26 mmHg. Her serum bicarbonate is low, her potassium 2.5 mEq/L and her chloride 122 mEq/L. Her urine pH is 7.0.",
  "qs": [
   {
    "q": "Her blood is acidic, yet her urine is not. Failure of which process best explains both findings?",
    "options": [
     "Distal tubule H+ secretion by H+-ATPase, which also returns HCO3- to the blood",
     "Removal of CO2 by her lungs, whose failure leaves carbonic acid for the kidneys to clear",
     "Urine buffering by phosphate and ammonia, so H+ secretion stalls at a urine pH of 4.5",
     "Glomerular filtration of HCO3-, so less base reaches her tubules to be reabsorbed"
    ],
    "why": "The lecture shows distal tubule cells secreting H+ into the tubule through a hydrogen ATPase, and for each H+ secreted an HCO3- is reabsorbed into the blood. Urine acidification is therefore blood alkalinization. If this step fails, her urine stays near neutral while acid builds up in her blood and her bicarbonate falls. Her low PaCO2 shows her lungs compensating, as acidosis drives ventilation. How Sjögren syndrome damages the tubule and why she loses potassium are beyond the course.",
    "notes": [
     "",
     "Her PaCO2 is low, so her lungs are blowing off CO2 to compensate. The lecture also gives the kidneys, not the lungs, the job of removing acids other than carbonic acid.",
     "The lecture's floor of urine pH is 4.5, and her urine is at 7.0, far from that limit. Her problem is a failure to secrete H+, not a lack of buffer.",
     "Filtered HCO3- is reclaimed in the tubule, and a smaller filtered load would not keep her urine pH at 7.0 while her blood is acidic."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-acidbase/23.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 23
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
      "src": "files/slides/physio-renal-acidbase/15.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 15
     },
     {
      "src": "files/slides/physio-renal-acidbase/14.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 14
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Distal renal tubular acidosis and severe hypokalemia: a case report and review of the literature",
   "j": "Vasquez-Rios G et al. Journal of Medical Case Reports, 2019",
   "pub": "the Journal of Medical Case Reports, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6485144"
  },
  "dx": "Distal renal tubular acidosis with severe hypokalaemia from primary Sjögren syndrome with tubulointerstitial nephritis. Her potassium stabilised on high-dose supplements and bicarbonate, but she developed chronic kidney disease."
 },
 {
  "id": "physio-v-lipid-free-feeding",
  "subject": "physio",
  "lecs": [
   "physio-bioen-intro"
  ],
  "title": "Skin lesions on a special formula",
  "stem": "A baby boy with severe congenital diarrhoea is put on a fat-free infant formula at 16 weeks of age, supplemented with caprylic acid medium chain triglyceride oil, about 1 mL per kg a day. On this diet he gains weight and length, and he also develops multiple skin lesions. His serum linoleic acid is 6.3%, against 10.3 to 21.8%.",
  "qs": [
   {
    "q": "His oil supplies caprylic acid, a fatty acid. Why could his body still not make the linoleic acid he lacks from his feeds?",
    "options": [
     "Linoleic acid is made by lengthening shorter fatty acids, and caprylic acid is too short to start from",
     "Linoleic acid is an essential nutrient the body cannot synthesize, so it must come from the diet",
     "Linoleic acid is a micronutrient needed in such small amounts that his feeds cannot meet the need",
     "Linoleic acid is made in the liver from glucose, and an infant liver is too immature for that step"
    ],
    "why": "The lecture lists linoleic acid, an omega-6 fatty acid, and alpha-linolenic acid, an omega-3, among the essential nutrients, which cannot be synthesized in the body and must be consumed in the diet. A fat-free formula with caprylic acid oil therefore leaves him without a source, and his skin lesions follow the deficiency. The genetic cause of his diarrhoea and how the deficiency damages skin are beyond the course.",
    "notes": [
     "The lecture lists linoleic acid among the essential nutrients, which cannot be synthesized in the body from other fatty acids or from anything else.",
     "",
     "Lipids are macronutrients in the lecture, and the defining point is that the body cannot synthesize linoleic acid at all, not that his feeds give too little of it.",
     "Glucose 6-phosphate can be converted to fat, but not to linoleic acid. Being essential, it must come from the diet at any age."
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
     },
     {
      "src": "files/slides/physio-bioen-regulation/32.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 32
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "DGAT-1 deficiency: Congenital diarrhea and dietary treatment",
   "j": "Gardemann C et al. JPGN Reports, 2025",
   "pub": "JPGN Reports, 2025",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12078034/"
  },
  "dx": "DGAT-1 deficiency, a congenital diarrhoea treated with a fat-free formula and medium chain triglyceride oil, which led to essential fatty acid deficiency with skin lesions. An omega-3 and omega-6 supplement was then added, and his gastrointestinal problems went into full remission."
 },
 {
  "id": "physio-v-iron-in-pregnancy-teach",
  "subject": "physio",
  "lecs": [
   "physio-bioen-intro"
  ],
  "title": "Iron advice in pregnancy",
  "stem": "A 28-year-old woman, 12 weeks pregnant, discusses her iron intake with her midwife. She asks whether iron is an essential nutrient for everyone or only during pregnancy.",
  "qs": [
   {
    "q": "The midwife answers with the lecture's description of essential nutrients. Which description is it?",
    "options": [
     "They are a biological concept, and the list varies with age, sex and pregnancy",
     "They are a biological concept, and they are the same for all humans",
     "They are a public health guideline, and the list varies with age, sex and pregnancy",
     "They are a public health guideline, and they are the same for all humans"
    ],
    "why": "The lecture contrasts the two ideas. Essential nutrients are a biological concept: they define which nutrients are necessary, and they are the same for all humans. Recommended Dietary Allowances are a public health guideline: they define how much of a nutrient is needed, and the amounts vary by age, sex, pregnancy and other factors. Iron is a mineral, which the lecture lists among the essential nutrients, so it is essential for everyone, and what pregnancy changes is the recommended amount.",
    "notes": [
     "The lecture gives the same essential nutrients for all humans. What varies with age, sex and pregnancy is the RDA amount.",
     "",
     "The lecture calls essential nutrients a biological concept, the same for all humans. The RDA is the guideline whose amounts vary with age, sex and pregnancy.",
     "The lecture calls essential nutrients a biological concept. The public health guideline is the RDA, which defines how much of a nutrient is needed."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-intro/17.webp",
      "lec": "Bioenergetics 1: introduction",
      "n": 17
     },
     {
      "src": "files/slides/physio-bioen-intro/15.webp",
      "lec": "Bioenergetics 1: introduction",
      "n": 15
     }
    ],
    "answer": 1
   }
  ],
  "teach": true
 },
 {
  "id": "physio-v-rice-milk-oedema",
  "subject": "physio",
  "lecs": [
   "physio-bioen-intro"
  ],
  "title": "A swollen baby on rice milk",
  "stem": "An infant boy with atopic dermatitis since 4 months is put on a restricted diet by a naturopath at 6 months: rice milk, fruit, rice, poultry and vegetable broth. About 2 months later he refuses solids and has a hoarse voice and difficulty swallowing from laryngeal oedema, and he is given only rice milk. A few days later oedema of his feet, legs and arms appears, and his urine output falls. His total protein is 3 g/dl, his albumin 1.365 g/dl and his haemoglobin 5.7 g/dl.",
  "qs": [
   {
    "q": "Which description fits the nutrient class he lacked most?",
    "options": [
     "A macronutrient that the lecture links to repair and maintenance of body functions",
     "A micronutrient that the lecture links to repair and maintenance of body functions",
     "A macronutrient that the lecture links to the growth of new body components",
     "A micronutrient that the lecture links to the growth of new body components"
    ],
    "why": "His very low total protein and albumin point to a lack of protein. The lecture lists proteins among the macronutrients, needed in relatively large quantities, and describes them as substances that repair or maintain body functions, with amino acids used to make proteins. It links the growth of new body components to vitamins, which are micronutrients. Why low albumin causes oedema is beyond the course.",
    "notes": [
     "",
     "Proteins are macronutrients, needed in relatively large quantities. Micronutrients are the vitamins and minerals.",
     "The lecture links growth of new body components to vitamins, which are micronutrients. His very low protein and albumin point to proteins, which repair and maintain body functions.",
     "Vitamins, which are micronutrients, help growth of new body components. His low protein and albumin point to proteins, a macronutrient that repairs and maintains body functions."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-intro/07.webp",
      "lec": "Bioenergetics 1: introduction",
      "n": 7
     },
     {
      "src": "files/slides/physio-bioen-intro/14.webp",
      "lec": "Bioenergetics 1: introduction",
      "n": 14
     },
     {
      "src": "files/slides/physio-bioen-intro/06.webp",
      "lec": "Bioenergetics 1: introduction",
      "n": 6
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "A kwashiorkor case due to the use of an exclusive rice milk diet to treat atopic dermatitis",
   "j": "Mori F et al. Nutrition Journal, 2015",
   "pub": "Nutrition Journal, 2015",
   "u": "https://nutritionj.biomedcentral.com/articles/10.1186/s12937-015-0071-7"
  },
  "dx": "Kwashiorkor from an exclusive rice milk diet. After albumin, transfusion and the return of cow's milk his oedema resolved, and his protein, albumin and clotting tests were normal by day 10."
 },
 {
  "id": "physio-v-galactose-in-urine",
  "subject": "physio",
  "lecs": [
   "physio-bioen-regulation"
  ],
  "title": "Yellow and drowsy at three weeks",
  "stem": "A breastfed girl is brought in at three weeks of age with lethargy, intense jaundice and dehydration. Her liver is 4 cm and her spleen 3 cm below the costal margin, she has ascites and petechiae, and an eye examination shows an oil drop cataract. Her urine galactose is 79,839 mmol/mol creatinine.",
  "qs": [
   {
    "q": "Which step of carbohydrate handling is most likely failing in her?",
    "options": [
     "Conversion of fructose to glucose, also done by the small intestine and liver",
     "Release of glucose from glycogen in the liver by glucose 6-phosphatase",
     "Splitting of lactose into glucose and galactose by the lactase of the gut",
     "Conversion of galactose to glucose, done by the small intestine and liver"
    ],
    "why": "Milk sugar is lactose, which lactase splits into glucose and galactose. Her urine is full of galactose, so that split happened and galactose was absorbed. The lecture states that the small intestine and liver convert galactose and fructose to glucose, so that all carbohydrate digestion ultimately generates glucose. Galactose building up while milk feeding continues points to a failure of that conversion. The missing enzyme is beyond the course.",
    "notes": [
     "Fructose comes from table sugar and fruit, not milk, and it is galactose that is piling up in her urine.",
     "Glucose 6-phosphatase releases glucose from glycogen in liver, kidney and gut. Its failure would not make galactose pile up.",
     "If lactose were not split, galactose would not be absorbed into her blood and urine. Her high urine galactose shows the split took place.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-regulation/06.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 6
     },
     {
      "src": "files/slides/physio-bioen-regulation/10.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 10
     },
     {
      "src": "files/slides/physio-bioen-regulation/40.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 40
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Novel Mutation in GALT Gene in Galactosemia Patient with Group B Streptococcus Meningitis and Acute Liver Failure",
   "j": "Grama A et al. Medicina (Kaunas), 2019",
   "pub": "Medicina (Kaunas), 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6524007"
  },
  "dx": "Classic galactosaemia with group B streptococcal meningitis and acute liver failure. On a lactose-free diet she recovered, and at two years her development was normal with no cataract."
 },
 {
  "id": "physio-v-no-hdl-neuropathy",
  "subject": "physio",
  "lecs": [
   "physio-bioen-lipids"
  ],
  "title": "Weak legs and scarred corneas",
  "stem": "A 55-year-old woman, whose tonsils were removed at age 5, has reduced strength in her lower limbs. Nerve studies show a demyelinating neuropathy with secondary axonal loss, and she has two corneal leucomas in her right eye. On statin therapy her total cholesterol is 60 mg/dl, LDL 38 mg/dl and triglycerides 93 mg/dl, and her HDL is not detectable.",
  "qs": [
   {
    "q": "Which normal step of lipoprotein processing is she missing?",
    "options": [
     "The liver turning HDL into LDL, which then carries cholesterol to tissues",
     "HDL shells picking up cholesterol from tissues and returning it to the liver",
     "Cells taking up HDL by receptor-mediated endocytosis to get cholesterol",
     "Lipoprotein lipase removing cholesterol from HDL so it can be stored in adipocytes"
    ],
    "why": "In the lecture's HDL pathway, the liver produces empty HDL shells, which pick up cholesterol and phospholipids from the tissues, and the filled HDLs return to the liver, which excretes excess cholesterol and bile acids. A high HDL indicates cholesterol being removed from arteries to the liver. With no HDL, cholesterol stays in her tissues. The gene that loads cholesterol onto HDL is beyond the course.",
    "notes": [
     "In the lecture VLDLs become LDLs. HDL is a separate pathway that brings cholesterol back to the liver.",
     "",
     "Receptor-mediated endocytosis is how cells take up LDL, the lipoprotein that delivers cholesterol to cells. HDL carries cholesterol away from them.",
     "Lipoprotein lipase removes lipids from chylomicrons for storage in adipocytes. It is not the step that clears tissue cholesterol."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-lipids/14.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 14
     },
     {
      "src": "files/slides/physio-bioen-lipids/12.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 12
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "A Novel Mutation in ABCA1 Gene Causing Tangier Disease in an Italian Family with Uncommon Neurological Presentation",
   "j": "Ceccanti M et al. Frontiers in Neurology, 2016",
   "pub": "Frontiers in Neurology, 2016",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5089975"
  },
  "dx": "Tangier disease from a homozygous nonsense mutation in the ABCA1 gene, with a syringomyelic-like demyelinating neuropathy. Two of her siblings carry the same homozygous mutation."
 },
 {
  "id": "physio-v-milky-pleural-fluid",
  "subject": "physio",
  "lecs": [
   "physio-bioen-lipids"
  ],
  "title": "Milky fluid after a lung operation",
  "stem": "A previously healthy 60-year-old woman develops large pleural effusions after a pneumonectomy with removal of mediastinal lymph nodes. The fluid drained through her chest tube is milky white, with a triglyceride level of 1729 mg/dL.",
  "qs": [
   {
    "q": "The fluid is leaking lymph. Which particle makes it milky and rich in triglyceride, and where does that particle enter the lymph?",
    "options": [
     "VLDLs, which are absorbed into lymph from the small intestine",
     "VLDLs, which are made by the liver and released into lymph",
     "Chylomicrons, absorbed into lymph from the small intestine",
     "Chylomicrons, made by the liver and released into the lymph"
    ],
    "why": "In the lecture's chylomicron pathway, lymph absorbs chylomicrons from the small intestine and drains them into the bloodstream. Chylomicrons are the largest lipoproteins and are about 90% triglyceride, which makes lymph after a meal milky. The liver produces VLDLs, which carry about 55% triglyceride, into the blood. The surgical leak and her treatment are beyond the course.",
    "notes": [
     "The particles the small intestine sends into lymph are chylomicrons, not VLDLs.",
     "The liver does produce VLDLs, but into the blood, and with about 55% triglyceride they are not the lymph particle that comes from the gut.",
     "",
     "Chylomicrons come from the small intestine. The liver produces VLDLs and HDL shells, and the liver disposes of chylomicron remnants."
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
     },
     {
      "src": "files/slides/physio-bioen-lipids/09.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 9
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Tension chylothorax following pneumonectomy",
   "j": "Yadav H et al. Respiratory Medicine Case Reports, 2014",
   "pub": "Respiratory Medicine Case Reports, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4356031"
  },
  "dx": "Tension chylothorax after pneumonectomy, from lymphatic leakage after mediastinal lymph node removal. After drainage, parenteral nutrition and a medium chain triglyceride diet she recovered without surgery."
 },
 {
  "id": "physio-v-fat-store-teach",
  "subject": "physio",
  "lecs": [
   "physio-bioen-lipids"
  ],
  "title": "Why the reserve is fat",
  "stem": "A 35-year-old man weighing 70 kg, with the average male body fat of 15%, is training for a long trek. He asks why his body stores most of its energy reserve as fat rather than as glycogen.",
  "qs": [
   {
    "q": "Which pair of reasons from the lecture explains this?",
    "options": [
     "Fat holds about half the energy per gram, but being hydrophobic it packs compactly",
     "Fat holds over twice the energy per gram, and being hydrophilic it binds water to stay in place",
     "Fat holds over twice the energy per gram, and being hydrophobic it packs compactly",
     "Fat holds about half the energy per gram, but being hydrophilic it binds water to stay in place"
    ],
    "why": "The lecture gives two reasons why fat is superior to carbohydrate for energy storage. Fat contains over twice as much energy, 9 kcal/g against 4 kcal/g for carbohydrate. Carbohydrates are hydrophilic, absorb water and expand to occupy more space, while fat is hydrophobic and a more compact storage substance.",
    "notes": [
     "Fat holds 9 kcal/g against 4 for carbohydrate, more than twice as much, not half.",
     "The energy figure is right, but it is carbohydrate that is hydrophilic and swells with water. Fat is hydrophobic.",
     "",
     "Both halves are reversed: fat holds more than twice the energy per gram, and it is hydrophobic."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-lipids/02.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 2
     }
    ],
    "answer": 2
   }
  ],
  "teach": true
 },
 {
  "id": "physio-v-atp-synthase-variant",
  "subject": "physio",
  "lecs": [
   "physio-bioen-atp"
  ],
  "title": "Weak muscles and a high lactate at rest",
  "stem": "A 33-year-old man has cognitive impairment, exercise intolerance and progressive muscle weakness, with global hypotonia and proximal weakness of all four limbs. His serum lactate is 2.95 mmol/L at rest, against 0.95 to 2.30. Genetic testing finds a homoplasmic m.9185T>C variant in MT-ATP6, a mitochondrial gene for part of ATP synthase.",
  "qs": [
   {
    "q": "His electron transport chain still pumps H+ out of the matrix. What becomes of the energy in that proton gradient, given his faulty enzyme?",
    "options": [
     "Less of it is used, so oxygen stops being the final electron acceptor",
     "More of it leaks back around ATP synthase as heat, as with an uncoupler",
     "Less of it drives H+ back through ATP synthase to make ATP from ADP",
     "More of it is passed to NAD+, which is reduced to NADH in the matrix"
    ],
    "why": "In the lecture's chemiosmotic mechanism, electron transport pumps H+ from the matrix into the intermembrane space, and H+ flowing back through ATP synthase drives ATP formation from ADP and phosphate. Respiration relies on electron transport, a proton gradient and ATP synthase, so a faulty ATP synthase cuts ATP output even with an intact chain. How a fall in mitochondrial ATP raises lactate is beyond the course.",
    "notes": [
     "Oxygen remains the final electron acceptor at the end of the transport chain. The gradient's energy is used by ATP synthase, not by oxygen.",
     "An uncoupler such as DNP opens a proton leak that bypasses ATP synthase. His problem is the enzyme itself, not an extra leak.",
     "",
     "NAD+ is reduced to NADH by enzymes that remove electrons from glucose metabolites. The proton gradient does not feed NAD+."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-atp/09.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 9
     },
     {
      "src": "files/slides/physio-bioen-regulation/29.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 29
     },
     {
      "src": "files/slides/physio-bioen-balance/03.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 3
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Motor Neuron Syndrome as a New Phenotypic Manifestation of Mutation 9185T>C in Gene MTATP6",
   "j": "Brum M et al. Case Reports in Neurological Medicine, 2014",
   "pub": "Case Reports in Neurological Medicine, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4274829"
  },
  "dx": "A motor neuron syndrome from the homoplasmic m.9185T>C mutation in MT-ATP6, which his sister also carries. He improved slightly after a year of thiamine, coenzyme Q10 and L-carnitine."
 },
 {
  "id": "physio-v-hunger-after-craniopharyngioma",
  "subject": "physio",
  "lecs": [
   "physio-bioen-balance"
  ],
  "title": "Constant hunger after a tumour operation",
  "stem": "A 19-year-old woman has a craniopharyngioma, a tumour lying just above the pituitary gland, removed. Afterwards she needs replacement of her pituitary hormones. Over the following year she is hungry most of the day, and her weight climbs until her BMI is 41 kg/m2.",
  "qs": [
   {
    "q": "Why does her growing fat mass fail to curb her appetite?",
    "options": [
     "Surgery removed the pituitary cells that secrete leptin, so her fat stores send no signal",
     "Her fat stores have grown so large that her adipocytes have stopped secreting leptin",
     "Surgery cut the nerves that carry the leptin signal from her fat stores to her brain",
     "Surgery damaged her arcuate nucleus, which holds the receptors that read leptin"
    ],
    "why": "Leptin is secreted by adipocytes in proportion to fat stores and informs the brain how much fat the body has. The lecture places receptors for all five appetite signals, leptin, insulin, ghrelin, PYY and CCK, in the arcuate nucleus of the hypothalamus, whose melanocortin neurons inhibit eating when leptin stimulates them. Surgery near the base of the hypothalamus can damage the place where the satiety signal is read. Where a craniopharyngioma lies is anatomy, beyond this lecture.",
    "notes": [
     "Leptin is secreted by adipocytes throughout the body, in proportion to fat stores, not by the pituitary.",
     "Leptin levels are proportionate to fat stores, so her growing stores raise her leptin rather than stop it.",
     "Leptin is a hormone that adipocytes release into the blood. The lecture shows it reaching the arcuate nucleus at the median eminence, where the blood brain barrier is permeable.",
     ""
    ],
    "slides": [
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
      "src": "files/slides/physio-bioen-balance/25.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 25
     }
    ],
    "answer": 3
   }
  ],
  "teach": true
 },
 {
  "id": "physio-v-thirsty-thinner-leptin",
  "subject": "physio",
  "lecs": [
   "physio-bioen-revision"
  ],
  "title": "Thirsty and thinner within a month",
  "stem": "A previously healthy 16-year-old girl has had polyuria and polydipsia for 2 weeks and has lost 8 to 10 kg over the past month. She is found lying on her hotel bathroom floor with altered mental status. Her glucose is 472 mg/dL and her pH 6.75, with glucose and ketones in her urine.",
  "qs": [
   {
    "q": "Her diabetes has left her without insulin. According to the revision lecture, what happens to her leptin secretion, and why?",
    "options": [
     "It rises, because leptin normally inhibits the secretion of insulin by the β cells",
     "It rises, because insulin normally inhibits the secretion of leptin by adipose tissue",
     "It falls, because insulin normally stimulates leptin secretion by adipose tissue",
     "It falls, because leptin normally inhibits the secretion of insulin by the β cells"
    ],
    "why": "The revision lecture states that in healthy individuals insulin stimulates leptin secretion from adipose tissue, while leptin inhibits insulin biosynthesis and secretion from pancreatic β cells. With no insulin, that stimulus to leptin is gone, and her shrinking fat stores lower leptin further, since leptin is proportional to fat. Her leptin was not measured in the report.",
    "notes": [
     "Leptin does inhibit insulin, but that arrow runs from leptin to the β cell. It says nothing about what losing insulin does to leptin.",
     "The lecture gives the opposite: insulin stimulates leptin secretion from adipose tissue.",
     "",
     "The direction is right, but the reason is wrong. Leptin's brake on β cells cannot explain a change in leptin itself."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-revision/16.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 16
     },
     {
      "src": "files/slides/physio-bioen-revision/14.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 14
     },
     {
      "src": "files/slides/physio-bioen-balance/14.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 14
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Central Pontine Myelinolysis in Pediatric Diabetic Ketoacidosis",
   "j": "Kinoshita H et al. Case Reports in Critical Care, 2018",
   "pub": "Case Reports in Critical Care, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6008881/"
  },
  "dx": "Diabetic ketoacidosis, complicated by cerebral oedema and central pontine myelinolysis. She was discharged after 14 days, walking with a walker."
 },
 {
  "id": "physio-v-lipodystrophy-leptin",
  "subject": "physio",
  "lecs": [
   "physio-bioen-revision",
   "physio-bioen-balance"
  ],
  "title": "Appetite after the injections stopped",
  "stem": "A 6-year-old boy has congenital generalized lipodystrophy type 4. His leptin is 1.3 ng/mL and his triglycerides 449 mg/dL when daily recombinant leptin, metreleptin, is started. After about 4 months it is stopped because of breathlessness suggesting anaphylaxis, and his appetite then increases and his weight rises by 3 kg.",
  "qs": [
   {
    "q": "Why is his own leptin so low, and why does his appetite rise once the treatment stops?",
    "options": [
     "The gastric fundus makes leptin when empty, so his small meals leave him with little satiety",
     "Pancreatic β cells make leptin alongside insulin, so his insulin resistance keeps his leptin low",
     "Adipocytes make leptin in proportion to fat stores, so with little fat he lacks a satiety signal",
     "Adipocytes make leptin as a short-term signal ending each meal, so his meals simply last longer"
    ],
    "why": "The lecture says leptin is secreted by adipocytes, in proportion to one's own fat stores, and informs the brain how much body fat there is. It is the long-term satiety hormone, like the recombinant leptin given to the ob gene mutation boy in the lecture. With little adipose tissue his leptin is low, so once the recombinant leptin is gone his hunger rises. His triglyceride changes are beyond the course.",
    "notes": [
     "The fundus of the empty stomach secretes ghrelin, a hunger signal. Leptin comes from adipocytes.",
     "Pancreatic β cells secrete insulin. Leptin is secreted by adipocytes throughout the body.",
     "",
     "Leptin comes from adipocytes, but the lecture makes it a long-term regulator of intake over weeks to years, not a short-term signal for each meal."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-revision/04.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 4
     },
     {
      "src": "files/slides/physio-bioen-balance/14.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 14
     },
     {
      "src": "files/slides/physio-bioen-balance/11.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 11
     },
     {
      "src": "files/slides/physio-bioen-revision/06.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 6
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Metreleptin treatment for congenital generalized lipodystrophy type 4 (CGL4): a case report",
   "j": "Takeyari S et al. Clinical Pediatric Endocrinology, 2019",
   "pub": "Clinical Pediatric Endocrinology, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6356095"
  },
  "dx": "Congenital generalized lipodystrophy type 4 from a homozygous PTRF mutation. Metreleptin lowered his triglycerides from 449 to 193 mg/dL in 2 months, and after it was stopped they rose to 1357 mg/dL."
 },
 {
  "id": "physio-v-skipped-breakfast-teach",
  "subject": "physio",
  "lecs": [
   "physio-bioen-revision",
   "physio-bioen-balance"
  ],
  "title": "Ravenous before lunch",
  "stem": "A 20-year-old student skips breakfast before a long morning of lectures. By late morning, with his stomach empty, he feels intensely hungry.",
  "qs": [
   {
    "q": "Which hormone signals his hunger, and what does it do in his arcuate nucleus?",
    "options": [
     "Ghrelin, which stimulates POMC neurons to release more α-MSH onto MC4 receptors",
     "Leptin, which stimulates POMC neurons to release more α-MSH onto MC4 receptors",
     "Ghrelin, which stimulates NPY and AgRP neurons, and AgRP inhibits melanocortins",
     "Leptin, which stimulates NPY and AgRP neurons, and AgRP inhibits melanocortins"
    ],
    "why": "Ghrelin is secreted by the fundus of the empty stomach and produces the sensation of hunger. In the arcuate nucleus, ghrelin stimulates the neurons that secrete NPY and AgRP, two potent appetite stimulants, and AgRP inhibits melanocortin secretion by the other network. Leptin does the reverse: it inhibits NPY and AgRP and stimulates the melanocortins, such as α-MSH, which inhibit eating.",
    "notes": [
     "POMC neurons releasing α-MSH form the satiety network. Ghrelin stimulates the opposite network, NPY and AgRP.",
     "Leptin does stimulate the melanocortins, but that inhibits eating. The hunger of an empty stomach comes from ghrelin.",
     "",
     "Leptin is a satiety hormone from adipocytes, and it inhibits NPY and AgRP secretion rather than stimulating it."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-balance/32.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 32
     },
     {
      "src": "files/slides/physio-bioen-balance/18.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 18
     },
     {
      "src": "files/slides/physio-bioen-revision/13.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 13
     },
     {
      "src": "files/slides/physio-bioen-revision/04.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 4
     }
    ],
    "answer": 2
   }
  ],
  "teach": true
 },
 {
  "id": "physio-v-sleeps-in-a-chair",
  "subject": "physio",
  "lecs": [
   "physio-bioen-revision"
  ],
  "title": "Sleeping in a chair",
  "stem": "A 39-year-old woman has chronic breathlessness on exertion, worse over 3 months, and can walk only about 50 yards. She sleeps in a chair, and her family report loud snoring and daytime sleepiness. She weighs 132 kg and is 1.67 m tall, and her oxygen saturation is 70% on room air.",
  "qs": [
   {
    "q": "Using the lecture's formula, what is her body mass index and how does the lecture classify it?",
    "options": [
     "About 47 kg/m2, in the lecture's obese range above 30",
     "About 79 kg/m2, in the lecture's obese range above 30",
     "About 47 kg/m2, in the lecture's overweight range of 25 to 50",
     "About 79 kg/m2, in the lecture's morbid range above 60"
    ],
    "why": "The lecture defines BMI as weight in kilograms divided by the square of height in metres. Her height squared is about 2.79 m2, and 132 divided by 2.79 is about 47. The lecture calls 20 to 25 optimal, over 25 overweight and above 30 obese, so she is obese. Dividing by height without squaring it gives the wrong figure of about 79.",
    "notes": [
     "",
     "Dividing 132 by 1.67 without squaring the height gives 79. The formula divides by height squared.",
     "The lecture's obese range starts above 30, so a BMI of 47 is obese, not overweight.",
     "The figure forgets to square the height, and the lecture has no range above 60, only optimal, overweight and obese."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-revision/03.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 3
     },
     {
      "src": "files/slides/physio-bioen-revision/02.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 2
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Lesson of the month 1: Obesity hypoventilation (Pickwickian) syndrome: a reversible cause of severe pulmonary hypertension",
   "j": "Warricker F et al. Clinical Medicine, 2017",
   "pub": "Clinical Medicine, 2017",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6297698"
  },
  "dx": "Obesity hypoventilation syndrome with untreated obstructive sleep apnoea, causing severe pulmonary hypertension that resolved on nocturnal non-invasive ventilation within about 4 months."
 },
 {
  "id": "physio-v-cramps-adrenal-mass",
  "subject": "physio",
  "lecs": [
   "physio-renal-onsite"
  ],
  "title": "Cramps, weakness and night-time urine",
  "stem": "A 37-year-old woman has muscle cramps and weakness, then polyuria, nocturia and headache, with low potassium severe enough for several admissions. Her blood pressure stays between 120/70 and 140/95 mmHg. Just before surgery her potassium is 3.0 mEq/L, her plasma aldosterone 25 ng/dL, against 2 to 18, and her plasma renin activity 0.6 ng/mL/h, against 0.2 to 1.6. CT shows a 21 by 17 mm left adrenal mass.",
  "qs": [
   {
    "q": "Her adrenal mass secretes aldosterone on its own. Why is her renin not raised?",
    "options": [
     "Her low potassium blocks renin release, as potassium is the main stimulus for renin secretion",
     "The aldosterone expands her blood volume, which inhibits renin release by granular cells",
     "The aldosterone blocks the ACE in her lungs, so the renin she makes has nothing to act on",
     "The aldosterone lowers her blood volume, which inhibits renin release by granular cells"
    ],
    "why": "The lecture shows aldosterone increasing sodium and water reabsorption in the cortical collecting ducts. A larger blood volume inhibits the renal baroreceptors and brings more Na+ to the macula densa, both of which inhibit renin release from the granular cells. So aldosterone made without renin's drive keeps renin low. How aldosterone lowers potassium is beyond the course.",
    "notes": [
     "The lecture's stimuli for renin are a fall in blood volume and pressure, sympathetic activity and less NaCl at the macula densa, not potassium.",
     "",
     "ACE converts angiotensin I to angiotensin II. Renin acts earlier, on angiotensinogen, and aldosterone does not block ACE.",
     "Aldosterone retains sodium and water, so it raises blood volume. A low blood volume would stimulate renin release, not inhibit it."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-onsite/18.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 18
     },
     {
      "src": "files/slides/physio-renal-onsite/11.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 11
     },
     {
      "src": "files/slides/physio-renal-onsite/09.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 9
     },
     {
      "src": "files/slides/physio-renal-onsite/07.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 7
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Primary Hyperaldosteronism in a Normotensive Patient: A Case Report",
   "j": "Ghanooni AH et al. International Journal of Endocrinology and Metabolism, 2023",
   "pub": "International Journal of Endocrinology and Metabolism, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11041995"
  },
  "dx": "Primary hyperaldosteronism from a left adrenal adenoma in a woman whose blood pressure stayed normal. After laparoscopic adrenalectomy her potassium stayed normal without treatment for about 3 years."
 },
 {
  "id": "physio-v-sodium-110-former-smoker",
  "subject": "physio",
  "lecs": [
   "physio-renal-onsite"
  ],
  "title": "Three days of nausea in a former smoker",
  "stem": "A 64-year-old man with a 20 pack-year smoking history, who quit 3 months earlier, has had nausea and vomiting for 3 days. He appears euvolaemic. His serum sodium is 110 mEq/L and his serum osmolality 227 mOsm/kg, while his urine osmolality is 579 mOsm/kg.",
  "qs": [
   {
    "q": "Which reading of his results fits the lecture's control of AVP release?",
    "options": [
     "AVP is absent, so his kidneys cannot concentrate his urine and he loses salt",
     "AVP release is appropriate, since a low plasma osmolality is a stimulus for AVP",
     "AVP is still being released although his dilute plasma should switch it off",
     "AVP release is appropriate, since thirst and AVP both rise whenever sodium falls"
    ],
    "why": "The lecture shows AVP release driven by increased blood osmolarity or decreased vascular volume, sensed by osmoreceptors and baroreceptors. His plasma is very dilute and his volume normal, so neither stimulus is present, yet his urine is far more concentrated than his plasma, which means AVP is acting on his kidneys. AVP release without its stimuli is inappropriate. Why a lung tumour can cause this is beyond the course.",
    "notes": [
     "His urine osmolality of 579 is far above his plasma 227, which shows his kidneys are concentrating urine under AVP.",
     "The lecture gives increased, not decreased, osmolarity as the stimulus for AVP. A low osmolality should suppress it.",
     "",
     "The lecture links thirst and AVP to high osmolarity or low volume. His sodium and osmolality are low, which should switch both off."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-onsite/15.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 15
     },
     {
      "src": "files/slides/physio-renal-onsite/16.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 16
     },
     {
      "src": "files/slides/physio-renal-reabs/40.webp",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 40
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Paraneoplastic syndrome as the presentation of limited stage small cell carcinoma",
   "j": "Nikoomanesh K et al. BMC Pulmonary Medicine, 2018",
   "pub": "BMC Pulmonary Medicine, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6236949"
  },
  "dx": "Syndrome of inappropriate antidiuretic hormone secretion, a paraneoplastic syndrome of limited stage small cell lung cancer. With fluid restriction his sodium rose to 130 by day 6, and after chemotherapy he was in remission at 4 months."
 },
 {
  "id": "physio-v-ace-tablet-teach",
  "subject": "physio",
  "lecs": [
   "physio-renal-onsite"
  ],
  "title": "A new tablet for high pressure",
  "stem": "A 58-year-old man with high blood pressure starts a drug that blocks angiotensin-converting enzyme.",
  "qs": [
   {
    "q": "Where does the blocked step normally happen, and which effect on his adrenal glands should follow?",
    "options": [
     "On vascular endothelium in lungs and kidneys, so his adrenal cortex releases less aldosterone",
     "On vascular endothelium in lungs and kidneys, so his adrenal cortex releases more aldosterone",
     "In the liver, where angiotensinogen is made, so his adrenal cortex releases less aldosterone",
     "In the liver, where angiotensinogen is made, so his adrenal cortex releases more aldosterone"
    ],
    "why": "The liver makes angiotensinogen, which renin from the kidney's granular cells converts into angiotensin I. Angiotensin-converting enzyme, on the vascular endothelium in the lungs and kidneys, converts angiotensin I to angiotensin II. Angiotensin II acting on its receptor stimulates aldosterone synthesis by the adrenal cortex, so blocking ACE lowers aldosterone along with vasoconstriction.",
    "notes": [
     "",
     "Renin may rise, but without ACE little angiotensin II is formed, and angiotensin II is what stimulates aldosterone. Aldosterone therefore falls.",
     "The liver makes angiotensinogen, but the conversion of angiotensin I to II by ACE happens on the endothelium of the lungs and kidneys.",
     "ACE acts on the endothelium in lungs and kidneys, not in the liver, and without angiotensin II aldosterone falls rather than rises."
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
  "teach": true
 },
 {
  "id": "physio-v-silence-second-stroke",
  "subject": "physio",
  "lecs": [
   "physio-hearing"
  ],
  "title": "Sudden silence while watching TV",
  "stem": "A 42-year-old right-handed man suddenly loses all hearing while watching television. CT shows a new ischaemic stroke in his left temporal lobe and an older infarct in his right temporal lobe, both involving the transverse temporal gyrus of Heschl. He had never noticed a hearing problem before, and the right infarct was unknown to him. Three months later his auditory brainstem responses are normal on both sides, and otoacoustic emissions are present.",
  "qs": [
   {
    "q": "Why had the older right infarct caused no hearing loss that he noticed, while the new left one made him deaf?",
    "options": [
     "Above the cochlear nuclei each ear projects to both sides, so one cortex still hears both ears",
     "The left cortex holds the frequency map in right-handed people, so it is where pitch is recognised",
     "Each cortex maps a different range of pitches, and losing one range went by without him noticing",
     "Each ear projects to the opposite cortex, and one working ear was enough for him not to notice"
    ],
    "why": "The lecture traces sound from hair cell to spiral ganglion, cochlear nerve, cochlear nuclei and relays to the auditory cortex, and notes that the pathways are bilateral above the cochlear nuclei. Each auditory cortex therefore receives input from both ears, and losing one leaves hearing in both ears. Only when both are destroyed does sound stop being heard, while his cochleas and brainstem relays still work. Otoacoustic emissions are beyond the course.",
    "notes": [
     "",
     "The lecture says the cortex holds its own frequency map, with no side holding pitch alone. Hearing needs both cortices destroyed because the pathways are bilateral.",
     "Tonotopy is preserved at every relay up to the cortex, which holds its own frequency map of the whole range. Losing one cortex does not remove a range of pitches.",
     "Above the cochlear nuclei the pathways are bilateral, so each cortex receives both ears. A single cortical stroke does not deafen the opposite ear."
    ],
    "slides": [
     {
      "src": "files/slides/physio-hearing/13.webp",
      "lec": "Physiology of hearing",
      "n": 13
     },
     {
      "src": "files/slides/physio-hearing/14.webp",
      "lec": "Physiology of hearing",
      "n": 14
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Cortical Deafness Due to Ischaemic Strokes in Both Temporal Lobes",
   "j": "Lachowska M et al. Journal of Audiology & Otology, 2020",
   "pub": "the Journal of Audiology & Otology, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8311059"
  },
  "dx": "Cortical deafness from ischaemic infarcts in both temporal lobes. Over 10 months his tone thresholds improved, but he still could not understand words, a word deafness."
 },
 {
  "id": "physio-v-deaf-with-fever",
  "subject": "physio",
  "lecs": [
   "physio-hearing"
  ],
  "title": "Hearing that fades with fever",
  "stem": "A 7-year-old boy, whose newborn otoacoustic emission screening was normal, has had episodes of transient deafness since age 2, after exertion or fever. He struggles to follow television and conversation in noisy places. Otoacoustic emissions are recorded, but auditory brainstem responses are absent on the left, with no clear wave V on the right even to a 95 dB click. Genetic testing finds two variants in the OTOF gene.",
  "qs": [
   {
    "q": "OTOF hearing loss arises at the synapse between hair cells and auditory nerve fibres. Which hair cells' synapses matter most for what he hears, and why?",
    "options": [
     "Inner hair cells, which mainly amplify and sharpen basilar membrane movement",
     "Outer hair cells, which mainly amplify and sharpen basilar membrane movement",
     "Inner hair cells, which send about 95% of the afferent signal to the brain",
     "Outer hair cells, which send about 95% of the afferent signal to the brain"
    ],
    "why": "The lecture describes one row of inner hair cells, which provide about 95% of the afferent signal, and three rows of outer hair cells, which amplify and sharpen. Bending of the stereocilia opens K+ channels, the depolarisation lets Ca2+ in, and glutamate is released onto the auditory nerve. A failure at the inner hair cell synapse silences most of the signal even though the cochlea moves normally. That otoacoustic emissions reflect working outer hair cells is beyond the course.",
    "notes": [
     "Amplifying and sharpening is the role of the three rows of outer hair cells. The single row of inner hair cells sends most of the afferent signal.",
     "Outer hair cells do amplify and sharpen, but they send little of the afferent signal, so their synapses matter least for what he hears.",
     "",
     "About 95% of the afferent signal comes from the single row of inner hair cells, not from the outer hair cells."
    ],
    "slides": [
     {
      "src": "files/slides/physio-hearing/10.webp",
      "lec": "Physiology of hearing",
      "n": 10
     },
     {
      "src": "files/slides/physio-hearing/11.webp",
      "lec": "Physiology of hearing",
      "n": 11
     },
     {
      "src": "files/slides/physio-hearing/13.webp",
      "lec": "Physiology of hearing",
      "n": 13
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Temperature-Sensitive Auditory Neuropathy: Report of a Novel Variant of OTOF Gene and Review of Current Literature",
   "j": "Forli F et al. Medicina, 2023",
   "pub": "Medicina, 2023",
   "u": "https://mdpi.com/1648-9144/59/2/352"
  },
  "dx": "Temperature-sensitive auditory neuropathy from two OTOF variants. During a fever of 38.7°C his hearing worsened to a moderate-to-severe loss and returned to baseline a few hours after his temperature fell."
 },
 {
  "id": "physio-v-slap-torn-eardrum",
  "subject": "physio",
  "lecs": [
   "physio-hearing"
  ],
  "title": "A slap and a bleeding ear",
  "stem": "A 57-year-old woman was slapped on the left side of her face the day before. Since then she has had bleeding from the left ear, reduced hearing and tinnitus. Her left eardrum has a postero-inferior perforation with ragged edges, and tuning fork tests show a mild left conductive hearing loss.",
  "qs": [
   {
    "q": "Which job of the ear, as taught in the lecture, does the torn eardrum most directly weaken?",
    "options": [
     "Resonating in the ear canal to boost the 1 to 4 kHz range that carries speech",
     "Keeping the K+-rich endolymph that drives transduction in the hair cells",
     "Stiffening the ossicular chain behind the eardrum through tensor tympani and stapedius",
     "Gathering sound on the large eardrum and focusing it onto the small oval window"
    ],
    "why": "Sound must pass from air into cochlear fluid, and most of it would be reflected. The middle ear solves this by impedance matching: the ossicles act as a lever, and the area ratio of the large eardrum to the small oval window raises pressure about 20 times. A torn eardrum transmits sound less well to the ossicles, so less pressure reaches the oval window. The exact mechanism of hearing loss from a perforation is beyond the course.",
    "notes": [
     "Canal resonance boosting 1 to 4 kHz is a job of the outer ear, in front of the eardrum, and the lecture does not tie it to the eardrum.",
     "K+-rich endolymph belongs to the cochlea, the inner ear, and does not depend on the eardrum.",
     "Stiffening the chain is the attenuation reflex, which damps loud sound. A perforation lowers the sound reaching the cochlea rather than weakening this reflex.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-hearing/05.webp",
      "lec": "Physiology of hearing",
      "n": 5
     },
     {
      "src": "files/slides/physio-hearing/06.webp",
      "lec": "Physiology of hearing",
      "n": 6
     },
     {
      "src": "files/slides/physio-hearing/07.webp",
      "lec": "Physiology of hearing",
      "n": 7
     },
     {
      "src": "files/slides/physio-hearing/08.webp",
      "lec": "Physiology of hearing",
      "n": 8
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Sudden-onset of hearing loss after a slap",
   "j": "Jaafar R, Mohamad I. Malaysian Family Physician, 2013",
   "pub": "Malaysian Family Physician, 2013",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4170455"
  },
  "dx": "Traumatic perforation of the left tympanic membrane from a slap, with a mild conductive hearing loss. The article notes that about 80% of such perforations heal on their own."
 },
 {
  "id": "physio-v-giant-phytobezoar",
  "subject": "physio",
  "lecs": [
   "physio-bioen-onsite"
  ],
  "title": "A hard mass filling the stomach",
  "stem": "A 24-year-old woman has had colicky abdominal pain and non-bilious vomiting for 3 days, after months of mild dyspepsia, early satiety and weight loss. A firm, mobile mass of about 20 by 10 cm is palpable in the left upper abdomen, extending to the epigastric region. Endoscopy finds two giant, hard bezoars, the larger filling the stomach from fundus to pylorus, and they are classed as phytobezoars, masses of plant material.",
  "qs": [
   {
    "q": "Her bezoars are made of a glucose polymer from plants that her gut could not break down. Which polymer is it, and why?",
    "options": [
     "Cellulose, because the human enzyme for it works further down, in the colon",
     "Starch, because the human enzyme for it works further down, in the colon",
     "Cellulose, because humans lack the enzyme to digest it",
     "Starch, because humans lack the enzyme to digest it"
    ],
    "why": "The lecture notes that starch, cellulose and glycogen are all polymers of glucose. Cellulose is a non-digestible carbohydrate because humans lack the enzyme to digest it. It fills the stomach, slows digestion and prevents constipation. Starch, sucrose and maltose are digestible. How a fibre mass grows into a bezoar is beyond the course.",
    "notes": [
     "The lecture says the enzyme to digest cellulose is lacking in humans, not that it works in the colon.",
     "Starch is digestible by humans, as the lecture's revision question lists, and the polymer with no human enzyme is cellulose, not starch.",
     "",
     "Starch is a glucose polymer that humans digest, as the lecture's revision question lists. The glucose polymer that humans have no enzyme for is cellulose."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-onsite/50.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 50
     },
     {
      "src": "files/slides/physio-bioen-onsite/51.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 51
     },
     {
      "src": "files/slides/physio-bioen-onsite/52.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 52
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Giant phytobezoar, an unusual cause of gastric outlet obstruction: A case report with literature review",
   "j": "Mahir S et al. International Journal of Surgery Case Reports, 2020",
   "pub": "International Journal of Surgery Case Reports, 2020",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7021519/"
  },
  "dx": "Gastric outlet obstruction from two giant phytobezoars, removed through a gastrotomy at laparotomy. She was discharged on day 5 without complications."
 },
 {
  "id": "physio-v-twenty-stools-a-day",
  "subject": "physio",
  "lecs": [
   "physio-bioen-onsite",
   "physio-bioen-regulation"
  ],
  "title": "Twenty loose stools a day",
  "stem": "A previously healthy 9-month-old girl develops up to 20 loose stools a day one day into a 10-day course of cefdinir. The diarrhoea continues through changes to soy and then protein hydrolysate formulas, stops when oral feeds are held, and returns on an elemental formula. Her stool pH is 5 and contains reducing substances. In a small intestinal biopsy her sucrase activity is 0.6, against a reference of 45.1, and her maltase 20.3, against 182.3 µmol/min/g protein.",
  "qs": [
   {
    "q": "By the lecture's list of enzymes and foods, which of these should her gut still digest normally?",
    "options": [
     "Wheat",
     "Candy",
     "Cake",
     "Milk"
    ],
    "why": "The lecture pairs each disaccharidase with its foods: sucrase for table sugar, candy and cake, lactase for milk, and maltase for wheat, peaches and pears. Her biopsy shows sucrase and maltase very low, while her lactase, the report adds, was normal, so milk sugar can still be digested. Candy and cake are both sucrose foods, so both need the sucrase she lacks.",
    "notes": [
     "The lecture pairs wheat with maltase, and her maltase activity is about a ninth of the reference.",
     "The lecture pairs candy with sucrase, the enzyme her biopsy shows is almost absent.",
     "The lecture pairs cake with sucrase, and her sucrase activity is almost absent.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-onsite/49.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 49
     },
     {
      "src": "files/slides/physio-bioen-regulation/10.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 10
     },
     {
      "src": "files/slides/physio-bioen-onsite/51.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 51
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "A 9-Month-Old Girl With Chronic Diarrhea",
   "j": "de Zoeten EF et al. The Medscape Journal of Medicine, 2008",
   "pub": "The Medscape Journal of Medicine, 2008",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2562142"
  },
  "dx": "Congenital sucrase-isomaltase deficiency. Her lactase activity was normal, and a lactose-containing formula free of sucrose and isomaltose resolved her symptoms."
 }
]);
