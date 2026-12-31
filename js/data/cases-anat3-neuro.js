/* Clinical cases, each built on a published case report. */
SINA.cases = (SINA.cases || []).concat([
 {
  "id": "anat3-case-anterior-cord",
  "subject": "anat3",
  "lecs": [
   "anat3-blood-supply-cns",
   "anat3-spinal-cord",
   "anat3-ascending-tracts",
   "anat3-descending-tracts"
  ],
  "title": "Weak arms after lifting a heavy box",
  "stem": "A 57-year-old man with chronic low back pain felt a sudden neck pain radiating down his arms while lifting a heavy object on a warm summer day. His arms became weak and numb, and a few hours later the weakness spread to his legs. He developed urinary retention, and he had had an episode of diarrhea within 12 hours of admission. His blood pressure was 90/50 mm Hg, against a baseline of roughly 120/80 mm Hg. His grip strength was 1/5 on both sides, hip flexion and extension were 2/5, and reflexes were diminished to 1+ in all four limbs. He had lost pinprick and temperature sensation at the T3-T4 level, but vibration and proprioception were preserved.",
  "source": {
   "t": "Progressive Tetraparesis in a 57-Year-Old Man With Congenital Absence of an Anterior Spinal Artery: A Case of Anterior Spinal Cord Infarction",
   "j": "Selvadurai C et al. The Neurohospitalist, 2020",
   "pub": "The Neurohospitalist, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7495689/"
  },
  "dx": "Anterior spinal cord infarction from C3 to C5 and T1 to T3. Angiography showed that he had no anterior spinal artery, and the drop in blood pressure probably tipped his cord into ischaemia.",
  "qs": [
   {
    "q": "Which arterial territory of the spinal cord best explains his whole picture?",
    "options": [
     "A single radicular artery territory, the roots of one spinal nerve at the level where his sudden neck pain began",
     "The posterior inferior cerebellar artery territory, the lateral medulla with the inferior cerebellar peduncle",
     "The posterior spinal artery territory, the posterior third of the cord with the dorsal columns that carry proprioception",
     "The anterior spinal artery territory, the anterior two thirds of the cord with motor and spinothalamic tracts"
    ],
    "why": "Weakness and loss of pain and temperature with intact vibration and proprioception is the signature of the anterior two thirds of the cord. The slide lists motor pathways and spinothalamic tracts in the anterior spinal artery territory, and dorsal columns in the posterior spinal artery territory.",
    "notes": [
     "Radicular branches supply the roots of spinal nerves. One root would not give a sensory level with weakness of four limbs.",
     "The brainstem slide gives PICA the lateral medulla, inferior cerebellum and inferior cerebellar peduncle, not the cervical and thoracic cord.",
     "A posterior lesion would take away vibration and proprioception, which he kept.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/41.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 41
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/38.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 38
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/37.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 37
     }
    ],
    "answer": 3
   },
   {
    "q": "His grip strength was 1/5 on both sides. Where are the lower motor neurons for the muscles of his hands?",
    "options": [
     "In the lateral part of the ventral horn, within the cervical enlargement from C4 to T1",
     "In the medial part of the ventral horn, within the lumbar enlargement from L1 to S3",
     "In the precentral gyrus, whose pyramidal cells send their axons straight to the hand muscles",
     "In the dorsal horn of the cervical segments, which receives the afferent fibres of the hand"
    ],
    "why": "Ventral horn motor neurons send efferent fibres through the ventral roots to skeletal muscle. The lateral group is destined for the limbs, and laterally placed motor neurons supply distal muscles such as those of the hand. The cervical enlargement, C4 to T1, serves the upper limb. These ventral horns lie in the anterior part of the cord, inside the anterior spinal artery territory.",
    "notes": [
     "",
     "The medial group serves the trunk, head and neck, and the lumbar enlargement serves the lower limbs.",
     "The pyramidal cells are the first, upper motor neurons. They synapse on the lower motor neurons of the ventral horn, which are the ones that reach the muscle.",
     "The dorsal horn receives sensory input from the dorsal roots. It holds no motor neurons."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-spinal-cord/21.webp",
      "lec": "Anatomy of the spinal cord",
      "n": 21
     },
     {
      "src": "files/slides/anat3-spinal-cord/15.webp",
      "lec": "Anatomy of the spinal cord",
      "n": 15
     },
     {
      "src": "files/slides/anat3-spinal-cord/20.webp",
      "lec": "Anatomy of the spinal cord",
      "n": 20
     },
     {
      "src": "files/slides/anat3-descending-tracts/48.webp",
      "lec": "Functional anatomy: the descending tracts",
      "n": 51
     },
     {
      "src": "files/slides/anat3-descending-tracts/21.webp",
      "lec": "Functional anatomy: the descending tracts",
      "n": 23
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/41.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 41
     }
    ],
    "answer": 0
   },
   {
    "q": "In a normal person, where does the anterior spinal artery come from?",
    "options": [
     "From the internal carotid artery, which gives it off as its only collateral branch at the base of the brain",
     "From two branches of the vertebral arteries that converge in the midline in front of the medulla",
     "From the artery of Adamkiewicz, which enters through an intervertebral foramen and runs up the cord",
     "From the basilar artery, which gives it off at the pontomesencephalic sulcus in front of the midbrain"
    ],
    "why": "The vertebral artery gives off the anterior spinal artery, and the two branches converge in the midline anterior to the medulla. Segmental medullary arteries, including the artery of Adamkiewicz, then reinforce it lower down.",
    "notes": [
     "The only collateral branch of the cerebral segment of the internal carotid artery is the ophthalmic artery.",
     "",
     "Adamkiewicz enters through an intervertebral foramen and joins the anterior spinal artery. It reinforces it, it is not its origin.",
     "At the pontomesencephalic sulcus the basilar artery divides into the two posterior cerebral arteries."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/23.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 23
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/22.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 22
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/09.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 9
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/38.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 38
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/39.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 39
     }
    ],
    "answer": 1
   },
   {
    "q": "Pain and temperature were lost on both sides below the lesion. Which fact about the pathway explains why one anterior infarct can do this?",
    "options": [
     "Second order axons stay ipsilateral in the lateral spinothalamic tract up to the thalamus, so each side needs its own lesion",
     "Second order neurons lie in the nucleus gracilis and nucleus cuneatus, and their crossed axons form the medial lemniscus in the medulla",
     "First order pain fibres ascend in the dorsal columns beside the vibration fibres, and both lie in the anterior territory",
     "Second order axons cross in the anterior white commissure and ascend in the anterolateral columns, both in the anterior territory"
    ],
    "why": "The spinothalamic first order neuron synapses in the dorsal horn, and the second order axon crosses straight away in the anterior white commissure and climbs in the anterolateral column. Both anterolateral columns sit inside the anterior spinal artery territory, so one infarct removes pain and temperature on both sides below the level.",
    "notes": [
     "The spinothalamic axons cross immediately in the cord, not at the thalamus.",
     "Gracilis and cuneatus nuclei belong to the dorsal column pathway for fine touch, vibration and proprioception, which he kept.",
     "Pain and temperature use the anterolateral system, and the dorsal columns lie in the posterior third. He lost pain while keeping vibration, so they cannot share one tract.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ascending-tracts/11.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 12
     },
     {
      "src": "files/slides/anat3-ascending-tracts/09.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 10
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/41.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 41
     }
    ],
    "answer": 3
   },
   {
    "q": "His angiogram did not show the artery of Adamkiewicz. Which statement about this artery is correct?",
    "options": [
     "It is a branch of the basilar artery that enters the canal through the foramen magnum to feed the dorsal columns",
     "It is a radicular branch of the deep cervical artery that supplies the roots of the cervical spinal nerves",
     "It is the largest medullary artery, usually left sided between T8 and L2, and it joins the anterior spinal artery",
     "It is a branch of the subclavian artery that climbs through the transverse foramina from C6 to C1 into the skull"
    ],
    "why": "The slide describes Adamkiewicz as the largest medullary artery, usually on the left, between T8 and L2. It enters through an intervertebral foramen, joins the anterior spinal artery and feeds the anterior two thirds of the cord, especially the lumbar enlargement.",
    "notes": [
     "It enters through an intervertebral foramen as a segmental artery and feeds the anterior two thirds. The vessels that enter through the foramen magnum are the vertebral arteries.",
     "Radicular branches of segmental arteries such as the deep cervical artery supply the roots of spinal nerves. Adamkiewicz is a thoracolumbar medullary artery that joins the anterior spinal artery.",
     "",
     "That describes the vertebral artery, which arises from the subclavian artery and runs through the transverse foramina."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/39.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 39
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/21.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 21
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/38.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 38
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "anat3-case-azygous-aca",
  "subject": "anat3",
  "lecs": [
   "anat3-blood-supply-cns",
   "anat3-descending-tracts"
  ],
  "title": "Four weak limbs, legs worst",
  "stem": "A 45-year-old woman suddenly developed weakness in all four limbs, legs more than arms, and was admitted on the second day of the illness. Muscle tone was increased in all four limbs. Strength was 3/5 at the hips, knees and ankles, 3/5 at the shoulders and 4+/5 at the elbows and wrists. Tendon reflexes were brisk in all four limbs and both plantar responses were extensor. Sensation, coordination, cranial nerves, speech and higher functions were normal. A CT scan of the head showed no acute infarction or haemorrhage, and an MR scan of the cervical spine was normal.",
  "source": {
   "t": "Azygous anterior cerebral artery infarction",
   "j": "Fernando N et al. Practical Neurology, 2024",
   "pub": "Practical Neurology, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10958280/"
  },
  "dx": "Infarction in both anterior cerebral artery territories from a single azygous anterior cerebral artery, a rare variant with no anterior communicating artery. The variant itself is beyond the course.",
  "qs": [
   {
    "q": "Brain MRI later showed infarcts in both hemispheres. Which arterial territory, hit on both sides, best explains weakness that predominates in the legs?",
    "options": [
     "The basilar artery, which supplies the pons and midbrain, where the leg fibres of both sides descend together",
     "The middle cerebral artery, which supplies the lateral surface of the hemispheres with the face and upper limb areas",
     "The posterior cerebral artery, which supplies the occipital lobe and the leg and foot areas of the parietal lobe",
     "The anterior cerebral artery, supplying the medial frontal and parietal lobes with the leg and foot motor areas"
    ],
    "why": "The leg and foot areas of the motor cortex sit on the medial surface, in the paracentral lobule, which is anterior cerebral artery territory. The slide states that the cortical branches of the ACA are responsible for the somatosensory and motor cortices of the lower limbs.",
    "notes": [
     "The basilar artery supplies the brainstem, cerebellum and occipital lobes. Her infarcts were in both cerebral hemispheres.",
     "An MCA lesion weakens the face and arm more than the leg and often touches speech. Her speech was normal.",
     "PCA territory is the occipital lobe with the visual cortex and the inferior temporal lobe. The leg and foot areas are on the medial surface, in ACA territory.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/40.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 40
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/14.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 14
     }
    ],
    "answer": 3
   },
   {
    "q": "Normally, where does each anterior cerebral artery begin, and which way does it run?",
    "options": [
     "From the middle cerebral artery, running out of the Sylvian fissure over the insula to the medial surface",
     "From the basilar artery, running forward through the interpeduncular cistern to the longitudinal fissure",
     "From the vertebral artery, running up through the foramen magnum and along the clivus to the frontal lobe",
     "From the terminal internal carotid artery, running anteromedially above the optic nerve to the longitudinal fissure"
    ],
    "why": "The ACA begins at the terminal portion of the internal carotid artery, travels anteromedially above the optic nerve toward the longitudinal fissure, then runs along the genu of the corpus callosum to the medial surface of the hemisphere.",
    "notes": [
     "The MCA is the other terminal branch of the internal carotid artery. It runs in the Sylvian fissure to the lateral surface and does not give the ACA.",
     "The basilar artery ends by dividing into the two posterior cerebral arteries. The ACA is a branch of the internal carotid artery.",
     "The vertebral arteries unite to form the basilar artery and belong to the posterior circulation. The ACA belongs to the carotid system.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/13.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 13
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/16.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 16
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/22.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 22
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/23.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 23
     }
    ],
    "answer": 3
   },
   {
    "q": "On their way down, which part of the internal capsule do the corticospinal fibres from her leg area pass through?",
    "options": [
     "The anterior limb, which is supplied by the recurrent artery of Heubner",
     "The posterior limb, where they are compressed behind the geniculate tract",
     "The retrolenticular part, which carries the optic radiations backward",
     "The genu, where they run with the corticobulbar fibres to the cranial nerve nuclei"
    ],
    "why": "After leaving the upper precentral gyrus and its extension on the medial surface, the corticospinal fibres converge and descend through the posterior limb of the internal capsule, behind the geniculate tract, then through the middle of the cerebral peduncle.",
    "notes": [
     "Heubner does supply the anterior limb, but the corticospinal fibres descend in the posterior limb.",
     "",
     "The retrolenticular part holds the optic radiations. The corticospinal fibres are in the posterior limb.",
     "The genu carries the corticobulbar or geniculate tract, which is why it is named after it. The corticospinal fibres lie behind it."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-descending-tracts/27.webp",
      "lec": "Functional anatomy: the descending tracts",
      "n": 29
     },
     {
      "src": "files/slides/anat3-descending-tracts/31.webp",
      "lec": "Functional anatomy: the descending tracts",
      "n": 33
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/32.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 32
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/19.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 19
     }
    ],
    "answer": 1
   },
   {
    "q": "Her MR angiogram identified an azygous anterior cerebral artery supplying both anterior cerebral artery territories. In this variant the two anterior cerebral arteries are fused into a single trunk and there is no anterior communicating artery. Why could the circle of Willis not protect her?",
    "options": [
     "The vessels that normally let the basilar artery feed both anterior cerebral arteries were absent, so her trunk had no detour",
     "Her fused trunk took the place of the middle cerebral arteries, which normally join the two anterior territories to each other",
     "Her fused trunk arose from the basilar artery instead of the carotids, so the carotid half of the circle could not refill it",
     "The vessel that normally lets one carotid feed the opposite anterior cerebral artery was absent, so her trunk had no detour"
    ],
    "why": "The circle unites the carotid and vertebrobasilar systems and keeps the brain perfused if one artery is blocked. Between the two anterior cerebral arteries, that link is the anterior communicating artery, the anterior bridge of the circle, so blood from one carotid can reach the opposite side. With one fused trunk feeding both territories and no anterior communicating artery, there was no alternative route.",
    "notes": [
     "The anterior cerebral arteries are fed by the internal carotids. The posterior communicating arteries link the posterior cerebral arteries to the carotid system, not the basilar artery to the anterior cerebral arteries.",
     "The middle cerebral arteries run in the Sylvian fissures to the lateral surfaces. The two anterior cerebral arteries are joined by the anterior communicating artery.",
     "The anterior cerebral artery begins at the terminal portion of the internal carotid artery, not from the basilar artery.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/29.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 29
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/28.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 28
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/15.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 15
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/13.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 13
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/27.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 27
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/16.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 16
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "anat3-case-ant-choroidal",
  "subject": "anat3",
  "lecs": [
   "anat3-blood-supply-cns",
   "anat3-descending-tracts",
   "anat3-pns"
  ],
  "title": "A headache and a missing half of the view",
  "stem": "A 41-year-old schoolteacher with diabetes on oral hypoglycaemic drugs and hypertension had a left-sided headache that built up gradually over 2 days, with nausea. On the morning she came in, she noticed a visual disturbance in her right eye. Her blood pressure was 161/120 mm Hg, falling to 142/80 after 1 h. She had a right upper motor neuron facial palsy, a right pronator drift and a right homonymous hemianopia, and her NIHSS was 4. MRI showed an acute infarct involving the left hippocampus, the posterior limb of the left internal capsule, the posterolateral thalamus and the tail of the caudate.",
  "source": {
   "t": "A Case of Anterior Choroidal Artery Occlusion and Stroke Secondary to External Compression",
   "j": "Patro SN et al. Case Reports in Neurology, 2021",
   "pub": "Case Reports in Neurology, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8255703/"
  },
  "dx": "Infarction in the left anterior choroidal artery territory. Angiography showed the artery cut off in the choroidal fissure, which the authors put down to compression by a small bleed, probably a ruptured cavernoma, which is beyond the course.",
  "qs": [
   {
    "q": "Which artery supplies all the structures damaged on her MRI?",
    "options": [
     "The lenticulostriate arteries of the middle cerebral artery",
     "The recurrent artery of Heubner",
     "The anterior choroidal artery",
     "The anterior communicating artery"
    ],
    "why": "The cisternal segment of the anterior choroidal artery supplies the posterior limb of the internal capsule with the optic radiations, the lateral thalamus with the lateral geniculate nucleus, the optic tract, the tail of the caudate and the head of the hippocampus. Her lesion matches that list point by point.",
    "notes": [
     "The lenticulostriate arteries supply the lentiform nucleus and the posterior limb of the internal capsule, but not the hippocampus or the thalamus.",
     "Heubner supplies the head of the caudate and the anterior limb of the internal capsule, the opposite end from her lesion.",
     "",
     "The anterior communicating artery joins the two ACAs. Its central branches go to the chiasm, lamina terminalis and hypothalamus."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/19.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 19
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/32.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 32
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/14.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 14
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/17.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 17
     }
    ],
    "answer": 2
   },
   {
    "q": "Where does this artery arise?",
    "options": [
     "From the posterior cerebral artery, as it wraps around the cerebral peduncle toward the occipital lobe",
     "From the middle cerebral artery, inside the Sylvian fissure together with the lenticulostriate arteries",
     "From the basilar artery, just before it divides into the two posterior cerebral arteries",
     "From the posterior wall of the internal carotid artery, near the posterior communicating artery"
    ],
    "why": "The anterior choroidal artery is a branch of the internal carotid artery, from its posterior wall near the posterior communicating artery. It runs along the optic tract and around the cerebral peduncle to the lateral geniculate body, then enters the choroidal fissure.",
    "notes": [
     "The PCA is a terminal branch of the basilar artery. The anterior choroidal is a branch of the internal carotid artery.",
     "The MCA gives lenticulostriate and cortical branches. The anterior choroidal leaves the carotid before it divides.",
     "The basilar artery gives the anterior inferior cerebellar, superior cerebellar and labyrinthine arteries, not the anterior choroidal.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/18.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 18
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/11.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 11
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/24.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 24
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/25.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 25
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/17.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 17
     }
    ],
    "answer": 3
   },
   {
    "q": "Why is her visual loss a right homonymous hemianopia and not blindness of the right eye?",
    "options": [
     "The left occipital cortex processes the left visual field, and this artery supplies the calcarine cortex of that lobe",
     "The left optic nerve carries the right visual field of both eyes, and this artery supplies that nerve along its course in the optic canal",
     "The left optic tract carries the right visual field of both eyes, and this artery supplies the tract and its geniculate relay",
     "The optic chiasm carries the crossing nasal fibres of both eyes, and this artery supplies the chiasm from just above the pituitary"
    ],
    "why": "Behind the chiasm each optic tract carries the contralateral visual field from both eyes, and a tract lesion gives a contralateral homonymous hemianopia. The anterior choroidal artery supplies the optic tract, the lateral geniculate nucleus and the optic radiations, so a left territory infarct removes the right half field of both eyes.",
    "notes": [
     "Each hemisphere processes the opposite visual field, and the occipital lobe is PCA territory. Her left sided lesion fits a right field defect.",
     "The optic nerve carries the fibres of one eye only, and an optic nerve lesion gives ipsilateral blindness, not a homonymous hemianopia.",
     "",
     "A chiasm lesion gives a bitemporal hemianopia, not a homonymous one."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/15.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 15
     },
     {
      "src": "files/slides/anat3-pns/17.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 17
     },
     {
      "src": "files/slides/anat3-pns/14.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 14
     },
     {
      "src": "files/slides/anat3-pns/16.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 16
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/19.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 19
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/40.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 40
     }
    ],
    "answer": 2
   },
   {
    "q": "Her right pronator drift comes from damage to which fibres in the left posterior limb of the internal capsule?",
    "options": [
     "Corticospinal fibres, which cross to the right at the junction of the medulla and spinal cord",
     "Medial lemniscus fibres, which carry the motor commands for the right arm down to the cord",
     "Corticospinal fibres, which have already crossed in the midbrain before they reach the capsule",
     "Rubrospinal fibres, which leave the left red nucleus and descend on the left side of the cord"
    ],
    "why": "Corticospinal fibres converge and descend through the posterior limb of the internal capsule, pass the cerebral peduncle and pyramid, and about 90% decussate at the lower medulla in the lateral corticospinal tract. So a left capsular lesion weakens the right limbs.",
    "notes": [
     "",
     "The medial lemniscus is an ascending sensory pathway for fine touch, vibration and proprioception, not a motor one.",
     "The decussation is at the bulbospinal junction, below the capsule, not in the midbrain.",
     "The rubrospinal tract starts in the midbrain, below the capsule, and it decussates as the fibres emerge."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-descending-tracts/27.webp",
      "lec": "Functional anatomy: the descending tracts",
      "n": 29
     },
     {
      "src": "files/slides/anat3-descending-tracts/28.webp",
      "lec": "Functional anatomy: the descending tracts",
      "n": 30
     },
     {
      "src": "files/slides/anat3-descending-tracts/29.webp",
      "lec": "Functional anatomy: the descending tracts",
      "n": 31
     },
     {
      "src": "files/slides/anat3-descending-tracts/44.webp",
      "lec": "Functional anatomy: the descending tracts",
      "n": 47
     },
     {
      "src": "files/slides/anat3-ascending-tracts/09.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 10
     }
    ],
    "answer": 0
   },
   {
    "q": "If her facial weakness follows the usual pattern of a lesion above the facial nucleus, which part of her face is weakest?",
    "options": [
     "The lower right face, because the corticobulbar fibres to the facial nucleus cross in the genu of the capsule",
     "The upper right face, because the corticobulbar fibres to the forehead all arise in the left cortex and cross",
     "The lower right face, because the lower face gets upper motor neuron input only from the opposite cortex",
     "The whole right face equally, because the facial nucleus receives only crossed fibres for both halves"
    ],
    "why": "Corticobulbar fibres to the facial nucleus give the upper face bilateral input and the lower face contralateral input only. A left upper motor neuron lesion therefore weakens mainly the lower right face, while the forehead keeps input from the right hemisphere.",
    "notes": [
     "The fibres pass through the genu without crossing there. Corticobulbar fibres cross the midline gradually as they descend through the brainstem.",
     "The upper face receives bilateral input, so it is the part that tends to be spared.",
     "",
     "The upper face receives bilateral input, so the weakness is not equal."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/21.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 21
     },
     {
      "src": "files/slides/anat3-descending-tracts/32.webp",
      "lec": "Functional anatomy: the descending tracts",
      "n": 34
     },
     {
      "src": "files/slides/anat3-descending-tracts/31.webp",
      "lec": "Functional anatomy: the descending tracts",
      "n": 33
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "anat3-case-pcom-third-nerve",
  "subject": "anat3",
  "lecs": [
   "anat3-pns",
   "anat3-blood-supply-cns"
  ],
  "title": "A headache and a drooping eyelid",
  "stem": "A 55-year-old woman came to the emergency department with 2 weeks of an aching right-sided headache and a droopy eyelid. Three days before, her symptoms had worsened and she began to have double vision. She had right-sided ptosis, a dilated pupil with a sluggish light response, and a downward and lateral deviation of the right eye. The rest of the neurological examination was within normal limits. A non-contrast CT of the brain was negative for bleed, mass or acute stroke.",
  "source": {
   "t": "Image Diagnosis: Headache and an Isolated Oculomotor Nerve Palsy",
   "j": "Mebust D. The Permanente Journal, 2013",
   "pub": "The Permanente Journal, 2013",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3783085/"
  },
  "dx": "Right oculomotor nerve palsy from a 3 mm by 7 mm posterior communicating artery aneurysm, treated by endovascular coiling. Her headache resolved but the palsy persisted.",
  "qs": [
   {
    "q": "Which single nerve explains all her eye findings?",
    "options": [
     "The right abducens nerve",
     "The right ophthalmic division of the trigeminal nerve",
     "The right oculomotor nerve",
     "The right trochlear nerve"
    ],
    "why": "The oculomotor nerve lifts the upper eyelid through levator palpebrae superioris, moves the eye through the superior, inferior and medial recti and the inferior oblique, and drives pupillary constriction. Ptosis, a dilated pupil and a deviated eye together fit one nerve.",
    "notes": [
     "An abducens palsy turns the eye inward. It does not cause ptosis or a dilated pupil.",
     "V1 is purely sensory and does not move the eye.",
     "",
     "The trochlear nerve supplies only the superior oblique, with no eyelid or pupil role."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/10.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 10
     },
     {
      "src": "files/slides/anat3-pns/18.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 18
     },
     {
      "src": "files/slides/anat3-pns/20.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 20
     }
    ],
    "answer": 2
   },
   {
    "q": "Why does her right eye rest down and out?",
    "options": [
     "The superior oblique from IV is paralysed along with the muscles of III, so the eye sinks downward and outward",
     "The lateral rectus from VI and the superior oblique from IV still pull, unopposed by the muscles of III",
     "The levator palpebrae superioris from III is paralysed, and its loss drags the globe down and out",
     "The medial rectus from VI still pulls while the muscles of III are paralysed, so the eye is turned outward"
    ],
    "why": "With the oculomotor nerve down, the only working muscles are the lateral rectus from VI, which abducts, and the superior oblique from IV, which moves the eye down and in. Together they leave the eye down and out.",
    "notes": [
     "The superior oblique belongs to the trochlear nerve, so an oculomotor lesion spares it. Its pull is part of the reason the eye is down.",
     "",
     "The levator lifts the upper eyelid. It does not position the globe.",
     "The medial rectus belongs to the oculomotor nerve. Abducens supplies the lateral rectus."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/18.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 18
     },
     {
      "src": "files/slides/anat3-pns/10.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 10
     }
    ],
    "answer": 1
   },
   {
    "q": "Why is her pupil dilated?",
    "options": [
     "The oculomotor nerve carries the parasympathetic fibres that constrict the pupil, so sympathetic dilation is unopposed",
     "The trochlear nerve carries the parasympathetic fibres that constrict the pupil and runs next to the third nerve",
     "The optic nerve carries the light signal that drives constriction, so its compression leaves the pupil wide open",
     "The oculomotor nerve carries the sympathetic fibres that dilate the pupil, so irritation of the nerve widens the pupil"
    ],
    "why": "The oculomotor nerve is one of the cranial nerves with parasympathetic fibres, and they initiate pupillary constriction. The sympathetic system dilates the pupil. Lose the parasympathetic side and the pupil stays wide with a sluggish light response.",
    "notes": [
     "",
     "The trochlear nerve is a motor nerve for the superior oblique. The cranial nerves with parasympathetic fibres are III, VII, IX and X.",
     "An optic nerve lesion gives blindness of that eye. It would not explain the ptosis and the deviated eye.",
     "The oculomotor autonomic fibres are parasympathetic and constrict the pupil. Sympathetic outflow comes from the lateral horns of T1 to L2."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/11.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 11
     },
     {
      "src": "files/slides/anat3-pns/43.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 43
     },
     {
      "src": "files/slides/anat3-pns/45.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 45
     },
     {
      "src": "files/slides/anat3-pns/17.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 17
     },
     {
      "src": "files/slides/anat3-pns/42.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 42
     },
     {
      "src": "files/slides/anat3-pns/18.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 18
     },
     {
      "src": "files/slides/anat3-pns/44.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 44
     }
    ],
    "answer": 0
   },
   {
    "q": "Imaging found a 3 mm by 7 mm aneurysm on the posterior communicating artery. Which statement about this artery is correct?",
    "options": [
     "It joins the two anterior cerebral arteries and lies anterior to the optic chiasm and posteromedial to the olfactory tracts",
     "It arises from the basilar artery and supplies the cerebellum together with the anterior inferior cerebellar artery",
     "It runs in the Sylvian fissure with the middle cerebral artery and gives off the lenticulostriate arteries",
     "It completes the circle of Willis posteriorly and lies medial to the uncus and lateral to the mammillary bodies"
    ],
    "why": "The posterior communicating artery is a long slender vessel that completes the circle of Willis posteriorly, linking the posterior cerebral artery to the carotid system. The oculomotor nerve emerges between the posterior cerebral and superior cerebellar arteries, right next to this junction, so an aneurysm here can press on it.",
    "notes": [
     "That describes the anterior communicating artery.",
     "The posterior communicating artery originates from the posterior cerebral artery and is part of the circle. The basilar artery gives the cerebellar arteries.",
     "The lenticulostriate arteries are central branches of the middle cerebral artery, which runs in the Sylvian fissure.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/27.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 27
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/25.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 25
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/15.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 15
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/24.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 24
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/17.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 17
     }
    ],
    "answer": 3
   },
   {
    "q": "Which statement about aneurysms of the cerebral arteries is correct?",
    "options": [
     "About 90% of cerebral aneurysms form on the circle of Willis, around the optic chiasm",
     "Cerebral aneurysms are abnormal connections between arteries and veins that tend to bleed",
     "About 90% of cerebral aneurysms form on the terminal arteries beyond the circle of Willis",
     "Most cerebral aneurysms form in the dural venous sinuses that drain into the jugular veins"
    ],
    "why": "The circle of Willis, which surrounds the optic chiasm and infundibulum, is the most common site of aneurysmal malformations, with about 90% of cerebral aneurysms forming there. An aneurysm is an abnormal bulge in a vessel with a risk of rupture.",
    "notes": [
     "",
     "Abnormal connections between arteries and veins are arteriovenous malformations. An aneurysm is an abnormal bulge in a vessel.",
     "The slide places 90% on the circle of Willis itself. Beyond the circle the vessels are terminal arteries.",
     "The slide places 90% of cerebral aneurysms on the circle of Willis, which is arterial. The sinuses are venous channels."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/29.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 29
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/45.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 45
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/28.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 28
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "anat3-case-medial-medulla",
  "subject": "anat3",
  "lecs": [
   "anat3-descending-tracts",
   "anat3-ascending-tracts",
   "anat3-blood-supply-cns",
   "anat3-pns"
  ],
  "title": "Vertigo, a weak right side and a crooked tongue",
  "stem": "A 63-year-old man came in several days after the sudden onset of weakness of the right side of his body and vertigo. This had been preceded by 3 episodes of alternating hemiparesis. Examination showed dysarthria, right hemibody paresis, deviation of the tongue to the left and loss of vibration sense on the right side.",
  "source": {
   "t": "Medial Medullary Infarction With Acute Bilateral Vertebral Artery Occlusions",
   "j": "Mirian A et al. The Neurohospitalist, 2021",
   "pub": "The Neurohospitalist, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7958683/"
  },
  "dx": "Infarction of the left medial medulla, Dejerine syndrome, with thrombus in both vertebral arteries. That the tongue deviates toward the side of a hypoglossal lesion is beyond the course.",
  "qs": [
   {
    "q": "His tongue deviated and his speech was dysarthric. Which cranial nerve controls the muscles of the tongue?",
    "options": [
     "The hypoglossal nerve",
     "The facial nerve",
     "The glossopharyngeal nerve",
     "The vagus nerve"
    ],
    "why": "The hypoglossal nerve is a motor nerve that controls the muscles of the lower throat and tongue. Its involvement on the side of the medullary lesion explains the tongue sign. The direction of the deviation is beyond the course.",
    "notes": [
     "",
     "The facial nerve supplies the muscles of facial expression.",
     "The glossopharyngeal nerve controls muscles of the oral cavity and upper throat and carries part of taste, not the tongue muscles.",
     "The vagus nerve contributes to homeostatic control of the thoracic and upper abdominal organs."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/10.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 10
     }
    ],
    "answer": 0
   },
   {
    "q": "MRI showed restricted diffusion in the left medial medulla, indicating ischemic infarction. Why does a lesion there weaken his right limbs?",
    "options": [
     "About 90% of corticospinal fibres cross in the middle part of the cerebral peduncle, in the midbrain",
     "About 90% of corticospinal fibres cross in the lowest part of the medulla, below the pyramids",
     "About 90% of corticospinal fibres cross in the anterior white commissure, at each spinal segment",
     "About 90% of corticospinal fibres cross in the posterior limb of the internal capsule, above the brainstem"
    ],
    "why": "The pyramid is the bulge made by the corticospinal tract on the front of the medulla. The tract decussates at the bulbospinal junction, so a lesion in the pyramid, just above the crossing, gives contralateral weakness.",
    "notes": [
     "The tract occupies the middle part of the cerebral peduncle, but it does not cross there. It decussates at the bulbospinal junction.",
     "",
     "The anterior white commissure is the crossing point of the spinothalamic fibres. Only the small anterior corticospinal tract crosses in the cord.",
     "The internal capsule is above the crossing. The fibres converge and descend through it without crossing."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-descending-tracts/28.webp",
      "lec": "Functional anatomy: the descending tracts",
      "n": 30
     },
     {
      "src": "files/slides/anat3-descending-tracts/29.webp",
      "lec": "Functional anatomy: the descending tracts",
      "n": 31
     },
     {
      "src": "files/slides/anat3-descending-tracts/27.webp",
      "lec": "Functional anatomy: the descending tracts",
      "n": 29
     },
     {
      "src": "files/slides/anat3-descending-tracts/10.webp",
      "lec": "Functional anatomy: the descending tracts",
      "n": 11
     },
     {
      "src": "files/slides/anat3-ascending-tracts/11.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 12
     }
    ],
    "answer": 1
   },
   {
    "q": "Why is his vibration sense lost on the right and not the left?",
    "options": [
     "First order dorsal column fibres cross as they enter the cord, so the left dorsal column serves the right side",
     "Vibration travels in the lateral spinothalamic tract, which crosses in the anterior white commissure to the left",
     "Gracilis and cuneatus axons cross to form the medial lemniscus, so the left lemniscus serves the right side",
     "Vibration travels in the posterior spinocerebellar tract, which carries it from the right side to the left cerebellum"
    ],
    "why": "In the dorsal column medial lemniscus pathway, first order fibres climb on the same side to the nucleus gracilis and cuneatus in the medulla. The second order axons cross there and form the medial lemniscus, so from the medulla upward each lemniscus carries the opposite half of the body.",
    "notes": [
     "Dorsal column fibres ascend ipsilaterally. They cross only in the medulla.",
     "The spinothalamic tract carries pain, temperature and crude touch, not vibration.",
     "",
     "The posterior spinocerebellar tract is ipsilateral and carries unconscious proprioception. Vibration is a conscious modality."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ascending-tracts/09.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 10
     },
     {
      "src": "files/slides/anat3-ascending-tracts/05.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 6
     },
     {
      "src": "files/slides/anat3-ascending-tracts/11.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 12
     },
     {
      "src": "files/slides/anat3-ascending-tracts/14.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 15
     }
    ],
    "answer": 2
   },
   {
    "q": "Which arterial supply does the infarcted region depend on?",
    "options": [
     "The anterior inferior cerebellar artery, which supplies the lateral caudal pons",
     "The superior cerebellar artery, which supplies the rostral pons and caudal midbrain",
     "The posterior inferior cerebellar artery, which supplies the lateral medulla",
     "Paramedian branches of the vertebral artery, which supply the medial medulla"
    ],
    "why": "The slide on brainstem vascularization gives the medial medulla to the paramedian branches of the vertebral artery and the lateral medulla to PICA. The vertebral artery also gives medullary arteries and the anterior spinal artery, which run near the midline in front of the medulla. His CT angiogram showed no flow beyond parts of both vertebral arteries, while the basilar artery still filled.",
    "notes": [
     "AICA arises from the basilar artery and supplies the lateral pons, not the medulla.",
     "SCA arises from the top of the basilar artery, far above the medulla.",
     "PICA territory is lateral. A lateral lesion would spare the pyramid.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/37.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 37
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/23.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 23
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "anat3-case-stab-back",
  "subject": "anat3",
  "lecs": [
   "anat3-ascending-tracts",
   "anat3-descending-tracts",
   "anat3-spinal-cord"
  ],
  "title": "A kitchen knife in the back",
  "stem": "A 38-year-old man with no significant medical history was stabbed once with a 20 cm kitchen knife in the left midthoracic back. His left lower limb was markedly weak, with motor function 1/5, and its patellar and Achilles reflexes were decreased to 1+. Pinprick, temperature and deep touch sensation were decreased in his right lower limb, while vibration, proprioception and touch were decreased on the left. He was unable to void but had preserved rectal continence and sphincter function.",
  "source": {
   "t": "Traumatic Brown-Séquard syndrome: modern reminder of a neurological injury",
   "j": "Rodríguez-Quintero JH et al. BMJ Case Reports, 2020",
   "pub": "BMJ Case Reports, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7705369/"
  },
  "dx": "Brown-Séquard syndrome from a stab injury to the left half of the spinal cord at T11. After removal of the knife he walked with crutches and his left leg strength improved to 4/5 at 3 months.",
  "qs": [
   {
    "q": "He was stabbed in the midthoracic back. Which statement about the thoracic part of the spinal cord is correct?",
    "options": [
     "It is the widest part of the cord, with the most grey matter for the trunk muscles",
     "It holds the cervical enlargement, from which the nerves of the upper limbs arise",
     "It has lateral horns only in its lowest segments, holding the parasympathetic outflow",
     "It runs from the T1 to the T12 vertebra and is narrow, with relatively little grey matter"
    ],
    "why": "The thoracic part extends from the T1 to the T12 vertebra and is a narrower segment with relatively less grey matter. Its lateral horns, from T1 to L2, hold the sympathetic outflow.",
    "notes": [
     "The slide calls the thoracic part narrower, with relatively less grey matter.",
     "The cervical enlargement, C4 to T1, belongs to the cervical part. The thoracic part has no enlargement.",
     "Lateral horns are present from T1 to L2 for sympathetic outflow. The parasympathetic lateral horns are in the sacral segments S2 to S4.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-spinal-cord/15.webp",
      "lec": "Anatomy of the spinal cord",
      "n": 15
     },
     {
      "src": "files/slides/anat3-spinal-cord/20.webp",
      "lec": "Anatomy of the spinal cord",
      "n": 20
     }
    ],
    "answer": 3
   },
   {
    "q": "Why is temperature sensation lost on the side opposite the wound?",
    "options": [
     "Spinothalamic axons cross in the posterior grey commissure behind the central canal, so the left cord carries the left leg",
     "Spinothalamic axons cross in the anterior white commissure near their entry level, so the left cord carries the right leg",
     "Temperature fibres ascend in the left dorsal columns after crossing at their entry level, so the left cord carries the right leg",
     "Third order temperature fibres cross in the internal capsule, so the right leg is perceived by the left cortex"
    ],
    "why": "Pain and temperature fibres synapse in the dorsal horn, and the second order axons cross immediately in the anterior white commissure before climbing in the anterolateral column. A cut through the left anterolateral column therefore removes these sensations from the right side below the level.",
    "notes": [
     "The slide places the crossing in the anterior white commissure, and once crossed the left cord carries the right leg.",
     "",
     "The dorsal columns are ipsilateral and carry fine touch, vibration and proprioception, not temperature.",
     "Third order neurons start in the thalamus and pass through the internal capsule without crossing. The crossing is done by second order axons in the cord."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ascending-tracts/11.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 12
     },
     {
      "src": "files/slides/anat3-ascending-tracts/34.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 35
     },
     {
      "src": "files/slides/anat3-ascending-tracts/09.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 10
     }
    ],
    "answer": 1
   },
   {
    "q": "Why are vibration and proprioception lost on the same side as the wound?",
    "options": [
     "Dorsal column fibres ascend on the side they entered and only cross in the medulla, above the wound",
     "Proprioception travels in the cuneocerebellar tract, which stays on the side of entry up to the cerebellum",
     "Vibration travels in the anterior spinothalamic tract, which stays on the side of entry up to the thalamus",
     "Dorsal column fibres cross in the anterior white commissure at their entry level, below the wound"
    ],
    "why": "First order neurons of the dorsal column medial lemniscus pathway enter the cord and ascend ipsilaterally in the fasciculus gracilis and cuneatus to the medulla. The cut at a thoracic level is below the crossing, so the loss stays on the side of the lesion.",
    "notes": [
     "",
     "The cuneocerebellar tract carries unconscious proprioception from the upper limb. Conscious proprioception from the leg uses the fasciculus gracilis.",
     "The anterior spinothalamic tract carries crude touch and pressure, and its second order axons cross in the cord.",
     "The anterior white commissure is the spinothalamic crossing, not the dorsal column one."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ascending-tracts/09.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 10
     },
     {
      "src": "files/slides/anat3-ascending-tracts/33.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 34
     },
     {
      "src": "files/slides/anat3-ascending-tracts/10.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 11
     },
     {
      "src": "files/slides/anat3-ascending-tracts/11.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 12
     },
     {
      "src": "files/slides/anat3-ascending-tracts/16.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 17
     }
    ],
    "answer": 0
   },
   {
    "q": "Why is his left leg weak and not his right?",
    "options": [
     "The lateral corticospinal tract has already crossed in the medulla, so the left cord serves the left leg",
     "The anterior corticospinal tract carries the leg fibres and stays on the side where it began in the cortex",
     "The lateral corticospinal tract crosses at each spinal segment, just before it reaches the ventral horn of the leg",
     "The left spinothalamic tract carries the motor fibres to the left leg alongside its ascending pain fibres"
    ],
    "why": "About 90% of corticospinal fibres decussate at the lower medulla and descend in the lateral corticospinal tract to the ventral horn of the same side of the cord. Below the crossing, a left cord lesion weakens the left limbs.",
    "notes": [
     "",
     "The anterior corticospinal tract crosses in the cord and ends in cervical and upper thoracic segments for axial muscles. The legs use the lateral tract.",
     "The lateral tract crosses in the medulla, not segment by segment.",
     "The spinothalamic tract is an ascending sensory tract for pain and temperature."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-descending-tracts/29.webp",
      "lec": "Functional anatomy: the descending tracts",
      "n": 31
     },
     {
      "src": "files/slides/anat3-spinal-cord/23.webp",
      "lec": "Anatomy of the spinal cord",
      "n": 23
     },
     {
      "src": "files/slides/anat3-ascending-tracts/11.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 12
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "anat3-case-syrinx",
  "subject": "anat3",
  "lecs": [
   "anat3-ascending-tracts",
   "anat3-spinal-cord",
   "anat3-cerebellum",
   "anat3-descending-tracts"
  ],
  "title": "Pages he could no longer turn",
  "stem": "A 21-year-old right-handed man with no medical history of note had a 5-year history of numbness and pain in his upper limbs. The pain was constant and current-like, tracked down his arms and sometimes over his chest, and frequently disturbed his sleep. The numbness made it difficult to turn the pages of the newspaper, and he had also suffered occipital headaches for a number of years. On examination the thenar and hypothenar eminences of the left hand were wasted, and pain and temperature sensation were lost in the C3-T2 dermatomes on both sides.",
  "source": {
   "t": "Dissociated sensory loss and muscle wasting in a young male with headaches: syringomyelia with type 1 Arnold-Chiari malformation",
   "j": "Waqar M et al. BMJ Case Reports, 2013",
   "pub": "BMJ Case Reports, 2013",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3822245/"
  },
  "dx": "Syringomyelia with a type 1 Arnold-Chiari malformation. MRI showed a long fluid filled central cavity in the cord with descent of the cerebellar tonsils, and he was offered decompressive surgery.",
  "qs": [
   {
    "q": "MRI showed a fluid filled cavity in the centre of the cord. Which fibres does it cut to remove pain and temperature on both sides?",
    "options": [
     "First order pain neurons whose cell bodies lie in the dorsal root ganglia of the cervical nerves",
     "Dorsal column first order axons crossing in the posterior median sulcus, just behind the central canal of the cord",
     "Spinothalamic second order axons crossing in the anterior white commissure in front of the central canal",
     "Lateral corticospinal axons crossing in the anterior white commissure at each cervical segment"
    ],
    "why": "Pain and temperature fibres cross in the anterior white commissure, right next to the central canal. A cavity there cuts the crossing fibres from both sides, which the slide gives as the classic result of syringomyelia.",
    "notes": [
     "The dorsal root ganglia sit outside the cord, and a ganglion lesion would also remove touch and vibration.",
     "Dorsal column fibres ascend ipsilaterally and do not cross in the cord. They cross in the medulla.",
     "",
     "Corticospinal fibres are motor, and the lateral tract crosses in the medulla."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ascending-tracts/34.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 35
     },
     {
      "src": "files/slides/anat3-ascending-tracts/11.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 12
     },
     {
      "src": "files/slides/anat3-ascending-tracts/09.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 10
     },
     {
      "src": "files/slides/anat3-descending-tracts/29.webp",
      "lec": "Functional anatomy: the descending tracts",
      "n": 31
     }
    ],
    "answer": 2
   },
   {
    "q": "Why is the loss limited to a band from C3 to T2 instead of everything below C3?",
    "options": [
     "Only segments C3 to T2 send pain up the spinothalamic tract, while lower segments use the dorsal columns",
     "The spinothalamic tract ends at T2, so pain from lower segments reaches the thalamus by another route",
     "Only segments C3 to T2 cross their pain fibres in the cord, while lower segments cross in the medulla",
     "Only fibres crossing at the levels of the cavity are cut, while fibres from lower segments have already crossed"
    ],
    "why": "Second order spinothalamic axons cross immediately at their own segment, then join the anterolateral column. A central cavity cuts the fibres crossing at its own levels, while fibres from the legs and lower trunk are already in the outer white matter and pass by intact.",
    "notes": [
     "Pain uses the anterolateral system. The dorsal columns carry fine touch, vibration and proprioception.",
     "The tract ascends in the anterolateral column all the way to the thalamus.",
     "Spinothalamic fibres cross immediately at their segment of entry. It is the dorsal column pathway that crosses in the medulla.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ascending-tracts/11.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 12
     },
     {
      "src": "files/slides/anat3-ascending-tracts/09.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 10
     },
     {
      "src": "files/slides/anat3-spinal-cord/23.webp",
      "lec": "Anatomy of the spinal cord",
      "n": 23
     }
    ],
    "answer": 3
   },
   {
    "q": "His left thenar and hypothenar muscles are wasted. Which neurons has the cavity most likely reached?",
    "options": [
     "Preganglionic neurons in the lateral horn, which supply smooth muscle and glands",
     "Medial ventral horn motor neurons, which supply the trunk, head and neck",
     "Sensory neurons in the dorsal horn, which receive the pain fibres from the hand",
     "Motor neurons in the ventral horn, in the lateral group destined for the limbs"
    ],
    "why": "Ventral horn motor neurons send efferent fibres through the ventral roots to skeletal muscle, and the lateral group goes to the limbs. Laterally placed motor neurons supply distal muscles such as those of the hand. Losing them wastes the muscles they supply.",
    "notes": [
     "Lateral horn neurons are autonomic. The autonomic system controls smooth muscle, cardiac muscle and glands, not the skeletal muscles of the hand.",
     "The medial group is destined for the trunk, head and neck, and medial motor neurons supply proximal muscles. The hand muscles are distal limb muscles.",
     "Dorsal horn neurons are sensory. They receive afferent fibres, and their loss causes sensory deficits, not wasting.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-spinal-cord/21.webp",
      "lec": "Anatomy of the spinal cord",
      "n": 21
     },
     {
      "src": "files/slides/anat3-spinal-cord/20.webp",
      "lec": "Anatomy of the spinal cord",
      "n": 20
     },
     {
      "src": "files/slides/anat3-descending-tracts/48.webp",
      "lec": "Functional anatomy: the descending tracts",
      "n": 51
     },
     {
      "src": "files/slides/anat3-pns/37.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 37
     }
    ],
    "answer": 3
   },
   {
    "q": "The MRI also showed his cerebellar tonsils pushed down. Which statement about the tonsils is correct?",
    "options": [
     "They are rounded parts of the inferior hemispheres beside the inferior vermis, and their herniation can compress the medulla",
     "They are rounded parts of the inferior hemispheres beside the inferior vermis, and their herniation can compress the pons",
     "They are rounded parts of the superior surface under the tentorium cerebelli, and their herniation can compress the midbrain",
     "They are parts of the flocculonodular lobe that project into the fourth ventricle, and their herniation can block its outlets"
    ],
    "why": "The cerebellar tonsils are rounded portions of the medial inferior hemispheres on either side of the inferior vermis, above the foramen magnum. Tonsillar herniation compresses the medulla oblongata and threatens vital respiratory and cardiovascular functions.",
    "notes": [
     "",
     "The slide on tonsillar herniation names the medulla oblongata as the structure compressed, not the pons.",
     "The tonsils are on the inferior surface. The superior surface faces the tentorium.",
     "The flocculonodular lobe is separated from the posterior lobe by the posterolateral fissure. The tonsils belong to the hemispheres."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-cerebellum/12.webp",
      "lec": "Anatomy of the cerebellum",
      "n": 12
     },
     {
      "src": "files/slides/anat3-cerebellum/13.webp",
      "lec": "Anatomy of the cerebellum",
      "n": 13
     },
     {
      "src": "files/slides/anat3-cerebellum/27.webp",
      "lec": "Anatomy of the cerebellum",
      "n": 27
     },
     {
      "src": "files/slides/anat3-cerebellum/11.webp",
      "lec": "Anatomy of the cerebellum",
      "n": 11
     },
     {
      "src": "files/slides/anat3-cerebellum/14.webp",
      "lec": "Anatomy of the cerebellum",
      "n": 14
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "anat3-case-pancoast-horner",
  "subject": "anat3",
  "lecs": [
   "anat3-pns",
   "anat3-spinal-cord"
  ],
  "title": "Shoulder pain in a heavy smoker",
  "stem": "A 51-year-old man who had smoked about three packs a day for 40 years had a 4-week history of right shoulder and chest pain radiating to the back, with distal and proximal weakness of the right upper limb. He had lost about 3 kg in the last week. He had ptosis, enophthalmos, narrowing of the palpebral fissure and miosis of the right eye, with anhidrosis of the right half of the face. His fingers were clubbed, power in the right upper limb was grade 3 plus with a weak handgrip, and breath sounds were reduced over the right upper half of the chest.",
  "source": {
   "t": "Shoulder pain in smokers could be a life changer",
   "j": "Sayeed A et al. BMJ Case Reports, 2017",
   "pub": "BMJ Case Reports, 2017",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5535100/"
  },
  "dx": "Pancoast tumour, a squamous cell carcinoma at the right lung apex, with Horner syndrome. How the apical tumour reaches the sympathetic chain is beyond the course.",
  "qs": [
   {
    "q": "His eye and face findings point to a lesion of which system?",
    "options": [
     "The parasympathetic fibres of the vagus nerve",
     "The sympathetic pathway to the head",
     "The oculomotor nerve of the right eye",
     "The facial nerve"
    ],
    "why": "The slide defines Horner syndrome as a lesion of the sympathetic pathway, with ptosis, miosis and anhidrosis. He has all three on the right.",
    "notes": [
     "The vagus targets thoracic and abdominal organs, and losing parasympathetic tone would not make the pupil small.",
     "",
     "An oculomotor lesion causes ptosis with a dilated pupil and a down and out eye. His pupil is small.",
     "The facial nerve closes the eye and moves the face. It does not cause ptosis or miosis."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/48.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 48
     },
     {
      "src": "files/slides/anat3-pns/11.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 11
     },
     {
      "src": "files/slides/anat3-pns/10.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 10
     }
    ],
    "answer": 1
   },
   {
    "q": "Why is his right pupil small?",
    "options": [
     "Oculomotor parasympathetic fibres are stimulated by the tumour, so the constriction they drive is increased",
     "Sympathetic fibres that constrict the pupil are overstimulated by the tumour, so the pupil stays small",
     "Optic nerve fibres that carry light are damaged by the tumour, so the pupil cannot react and stays small",
     "Sympathetic fibres that dilate the pupil are lost, so oculomotor parasympathetic constriction is unopposed"
    ],
    "why": "Sympathetic activity dilates the pupil, causing mydriasis, while oculomotor parasympathetic fibres constrict it. Remove the sympathetic side and the constrictor wins, giving miosis.",
    "notes": [
     "Horner syndrome is a lesion of the sympathetic pathway. Nothing in the case points to the oculomotor nerve, which runs from the midbrain to the orbit.",
     "The sympathetic system dilates the pupil. It does not constrict it.",
     "An optic nerve lesion gives blindness of that eye, not a small pupil with ptosis and anhidrosis.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/43.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 43
     },
     {
      "src": "files/slides/anat3-pns/11.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 11
     },
     {
      "src": "files/slides/anat3-pns/48.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 48
     },
     {
      "src": "files/slides/anat3-pns/17.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 17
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
    "q": "Where are the preganglionic neurons of the sympathetic pathway that has been damaged?",
    "options": [
     "In the lateral horns of spinal cord segments T1 to L2, leaving through the ventral roots to the sympathetic chain",
     "In the brainstem nuclei of cranial nerves III, VII, IX and X, leaving with those nerves to the head ganglia",
     "In the dorsal root ganglia of the cervical nerves, leaving through the dorsal roots to the sympathetic chain",
     "In the lateral horns of spinal cord segments S2 to S4, leaving through the ventral roots to terminal ganglia"
    ],
    "why": "The sympathetic division is thoracolumbar. Its preganglionic neurons sit in the lateral horn of T1 to L2, leave by the ventral roots and enter the paravertebral chain through the white rami communicantes. The lung apex lies next to the upper end of this outflow.",
    "notes": [
     "",
     "These brainstem nuclei form the cranial parasympathetic outflow.",
     "Dorsal root ganglia hold the cell bodies of sensory neurons, and the dorsal roots carry sensory axons into the cord.",
     "S2 to S4 is the sacral parasympathetic outflow, whose long preganglionic fibres end in terminal ganglia."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/42.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 42
     },
     {
      "src": "files/slides/anat3-pns/44.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 44
     },
     {
      "src": "files/slides/anat3-pns/25.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 25
     },
     {
      "src": "files/slides/anat3-pns/34.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 34
     },
     {
      "src": "files/slides/anat3-spinal-cord/20.webp",
      "lec": "Anatomy of the spinal cord",
      "n": 20
     }
    ],
    "answer": 0
   },
   {
    "q": "He also has weakness of the right arm with a weak handgrip. Which structure near the lung apex would explain this if the tumour reached it?",
    "options": [
     "The spinal accessory nerve, which works with the cervical spinal nerves to move the neck and shoulder",
     "The cervical plexus, formed by the spinal nerves C1 to C4, which gives the radial, ulnar and median nerves",
     "The phrenic nerve, arising mainly from C4, which descends across the anterior scalene into the thorax",
     "The brachial plexus, formed by the ventral rami of C5 to T1, which passes from the neck to the axilla"
    ],
    "why": "The brachial plexus is formed by the ventral rami of C5, C6, C7, C8 and T1, passes from the neck toward the axilla and gives the radial, axillary, ulnar and median nerves of the arm. How an apical lung tumour reaches the lowest roots of the plexus is beyond the course.",
    "notes": [
     "The spinal accessory nerve controls muscles of the neck. It does not supply the hand.",
     "The radial, ulnar and median nerves come from the brachial plexus, C5 to T1. The cervical plexus branches into nerves of the posterior neck and head.",
     "The phrenic nerve connects to the diaphragm. Its loss would not weaken the hand.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/29.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 29
     },
     {
      "src": "files/slides/anat3-pns/28.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 28
     },
     {
      "src": "files/slides/anat3-pns/10.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 10
     }
    ],
    "answer": 3
   },
   {
    "q": "Which statement about the sympathetic supply of sweat glands is correct?",
    "options": [
     "Somatic motor neurons supply the sweat glands directly and act on nicotinic receptors without a ganglion",
     "Sympathetic postganglionic fibres to sweat glands use acetylcholine, unlike most other sympathetic ones",
     "Sympathetic postganglionic fibres to sweat glands use norepinephrine, like all other sympathetic postganglionic fibres",
     "Parasympathetic postganglionic fibres of the facial nerve supply the sweat glands and use acetylcholine"
    ],
    "why": "Acetylcholine is used by all preganglionic fibres and by parasympathetic postganglionic fibres. Most sympathetic postganglionic fibres use norepinephrine, except those to sweat glands, which use acetylcholine. The sympathetic system stimulates sweat glands, so his lesion gives anhidrosis.",
    "notes": [
     "Somatic motor neurons supply skeletal muscle, not glands.",
     "",
     "The slide makes sweat glands the exception, since they use acetylcholine.",
     "Stimulating sweat glands is a sympathetic function in the slides. The facial parasympathetic fibres initiate salivation."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/40.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 40
     },
     {
      "src": "files/slides/anat3-pns/43.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 43
     },
     {
      "src": "files/slides/anat3-pns/11.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 11
     },
     {
      "src": "files/slides/anat3-pns/34.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 34
     }
    ],
    "answer": 1
   }
  ]
 },
 {
  "id": "anat3-case-bell-palsy",
  "subject": "anat3",
  "lecs": [
   "anat3-pns"
  ],
  "title": "Soup that tasted like dish soap",
  "stem": "A 28-year-old had 3 days of right-sided pain behind the ear, a right cervicogenic headache and right neck pain. On the third day, soup at dinner had a dish-soap taste. The next day the patient presented to a neurosurgeon with a six-hour history of right-sided facial weakness. The weakness took in all the right facial movements, including the forehead, and right eye closure was severely reduced. Within 48 hours all movement of the right side of the face was lost. Taste was lost on the front right two thirds of the tongue, any loud or high-pitched noise caused significant pain in the right ear, and the right eye no longer produced the tears needed to lubricate it. MRI with and without contrast at two months showed enhancement at the fundus of the right internal auditory canal.",
  "source": {
   "t": "A Detailed Account of Severe Bell's Palsy: An Autobiographical Case Report",
   "j": "Cole KL et al. Cureus, 2021",
   "pub": "Cureus, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8702389/"
  },
  "dx": "Severe idiopathic facial nerve palsy, Bell's palsy, described by the patient in an autobiographical report. The cause of Bell's palsy and its treatment are beyond the course.",
  "qs": [
   {
    "q": "The forehead is paralysed too. What does that tell you about the level of the lesion?",
    "options": [
     "The lesion is in the left motor cortex, since each precentral gyrus controls the whole opposite half of the face",
     "The lesion is in the facial nucleus or nerve, since a lesion above the nucleus spares the forehead, which has bilateral input",
     "The lesion cannot be placed from the forehead, since the upper and lower face receive the same cortical input",
     "The lesion is in the genu of the internal capsule, since a lesion there paralyses the forehead along with the lower face"
    ],
    "why": "Corticobulbar input to the upper face is bilateral, while the lower face gets contralateral input only. A lesion above the nucleus therefore spares the forehead. Paralysis of the whole half face, forehead included, means the final common path, the nucleus or the nerve, is cut.",
    "notes": [
     "The upper face receives bilateral input, so a left cortical lesion would weaken the lower right face and spare the forehead.",
     "",
     "The upper face has bilateral input and the lower face contralateral input only. Forehead sparing is what separates upper from lower motor neuron facial palsy.",
     "The slide says small lesions at the genu cause lower face weakness, since the upper face keeps input from the other side."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/21.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 21
     }
    ],
    "answer": 1
   },
   {
    "q": "Taste is lost on the front two thirds of the tongue. What does that add to the localisation?",
    "options": [
     "The lesion lies in the parotid gland, since the five terminal branches of the parotid plexus carry taste from the tongue",
     "The lesion lies at or above the origin of the chorda tympani in the mastoid segment, since taste leaves the nerve there",
     "The lesion lies in the glossopharyngeal nerve, since that nerve carries the taste from the front of the tongue",
     "The lesion lies in the trigeminal sensory root, since taste from the tongue travels with the mandibular division"
    ],
    "why": "Inside the temporal bone the mastoid segment gives the chorda tympani, carrying taste and parasympathetic fibres. A lesion distal to that point, for example in the parotid, would leave taste intact, since the five terminal branches are purely motor.",
    "notes": [
     "The five terminal branches in the parotid gland are purely motor.",
     "",
     "The glossopharyngeal nerve carries part of taste, but taste from the front of the tongue reaches the facial nerve through the chorda tympani, and a glossopharyngeal lesion would not explain a facial palsy.",
     "Taste from the anterior tongue reaches the facial nerve through the chorda tympani. The trigeminal nerve carries cutaneous sensation of the face."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/22.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 22
     },
     {
      "src": "files/slides/anat3-pns/23.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 23
     },
     {
      "src": "files/slides/anat3-pns/10.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 10
     },
     {
      "src": "files/slides/anat3-pns/20.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 20
     }
    ],
    "answer": 1
   },
   {
    "q": "Loud sounds hurt the right ear. Which branch explains this?",
    "options": [
     "The nerve to stapedius, given off in the mastoid segment",
     "The vestibulocochlear nerve, running in the internal auditory canal",
     "The chorda tympani, also given off in the mastoid segment",
     "The cervical branch, given off in the parotid plexus"
    ],
    "why": "The mastoid segment gives two major branches, the nerve to stapedius and the chorda tympani. The physiology of hearing lecture explains the role of the stapedius: with the tensor tympani it forms the attenuation reflex, in which loud sound stiffens the ossicular chain so the sound is damped. A paralysed stapedius cannot damp loud sound, so it hurts. This again places the lesion at or above the mastoid segment.",
    "notes": [
     "",
     "The vestibulocochlear nerve is sensory, for hearing and balance. It does not supply the muscles that damp sound.",
     "The chorda tympani carries taste and parasympathetic fibres. It does not supply a muscle of the middle ear.",
     "The cervical branch is one of the five purely motor terminal branches of the parotid plexus, given off after the nerve has left the skull, far from the middle ear."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/22.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 22
     },
     {
      "src": "files/slides/physio-hearing/07.webp",
      "lec": "Physiology of hearing",
      "n": 7
     },
     {
      "src": "files/slides/anat3-pns/10.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 10
     },
     {
      "src": "files/slides/anat3-pns/23.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 23
     }
    ],
    "answer": 0
   },
   {
    "q": "The right eye stopped making tears. Which statement best explains it?",
    "options": [
     "The facial nerve carries sympathetic fibres from the spinal cord, and sympathetic activity stimulates lacrimation",
     "The trigeminal nerve carries motor fibres from the pons, and its small motor root drives the lacrimal gland",
     "The facial nerve carries parasympathetic fibres from the brainstem, and parasympathetic activity stimulates lacrimation",
     "The oculomotor nerve carries parasympathetic fibres from the brainstem, and these fibres drive lacrimation"
    ],
    "why": "The parasympathetic outflow arises from brainstem nuclei of cranial nerves III, VII, IX and X and from S2 to S4, and it stimulates salivation, lacrimation and digestive secretions. A facial nerve lesion proximal enough removes this secretory supply.",
    "notes": [
     "Lacrimation is listed as a parasympathetic effect, and the sympathetic outflow comes from the lateral horns of T1 to L2, not from the facial nerve.",
     "The trigeminal motor root controls the muscles of mastication.",
     "",
     "The oculomotor parasympathetic fibres initiate pupillary constriction, not lacrimation."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/44.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 44
     },
     {
      "src": "files/slides/anat3-pns/45.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 45
     },
     {
      "src": "files/slides/anat3-pns/11.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 11
     },
     {
      "src": "files/slides/anat3-pns/42.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 42
     },
     {
      "src": "files/slides/anat3-pns/20.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 20
     }
    ],
    "answer": 2
   },
   {
    "q": "The MRI showed enhancement at the fundus of the internal auditory canal. Which statement about the facial nerve course is correct?",
    "options": [
     "It enters the internal auditory canal with VIII, and its narrow labyrinthine segment reaches the geniculate ganglion",
     "It enters the internal auditory canal with VIII, and its tympanic segment gives the chorda tympani above the oval window",
     "It leaves the skull with IX and X through the jugular foramen, and then enters the parotid gland",
     "It runs with V3 through the foramen ovale, and then enters the parotid gland to form the parotid plexus"
    ],
    "why": "After leaving the brainstem the facial nerve enters the internal auditory canal with VIII, then crosses the temporal bone in three segments, labyrinthine, tympanic and mastoid, and exits through the stylomastoid foramen. The labyrinthine segment is the narrowest part of the facial canal and reaches the geniculate ganglion.",
    "notes": [
     "",
     "The tympanic segment is the horizontal segment above the oval window. The chorda tympani comes from the mastoid segment.",
     "The facial nerve exits the skull through the stylomastoid foramen.",
     "The foramen ovale carries the mandibular division of V. The facial nerve travels with VIII and exits through the stylomastoid foramen."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/22.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 22
     },
     {
      "src": "files/slides/anat3-pns/20.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 20
     },
     {
      "src": "files/slides/anat3-pns/23.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 23
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "anat3-case-cerebellar-pica",
  "subject": "anat3",
  "lecs": [
   "anat3-cerebellum",
   "anat3-blood-supply-cns",
   "anat3-ascending-tracts"
  ],
  "title": "Vertigo and a clumsy left side",
  "stem": "A right-handed woman in her late 60s with diabetes and hypertension came in with intense vertigo and unsteadiness of gait. Her blood pressure was 154/93 mmHg. Examination showed disturbances of balance and motor coordination, ataxia of gait, and dysmetria in her left extremities. MRI showed an infarct in the left cerebellum, in lobules VII and VIII, with a volume of 62.5 mL.",
  "source": {
   "t": "Reduced cerebral blood flow and cognitive dysfunction following isolated cerebellar infarction: two case reports",
   "j": "Liu Q et al. The Journal of International Medical Research, 2024",
   "pub": "the Journal of International Medical Research, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10958817/"
  },
  "dx": "Isolated left cerebellar infarct in the territory of the posterior inferior cerebellar artery, linked to occlusion of the left vertebral artery. This is the first of two patients in the report. Her cognitive changes and the reduced blood flow in the opposite cerebral hemisphere are beyond the course.",
  "qs": [
   {
    "q": "Why is her dysmetria on the left, the same side as the infarct?",
    "options": [
     "The left hemisphere receives pontocerebellar fibres from the left pontine nuclei, which drive the left limbs",
     "Each cerebellar hemisphere controls the same side of the body, so a cerebellar lesion gives ipsilateral signs",
     "The infarct also reached the left pyramid of the medulla, whose fibres go on to serve the left limbs",
     "Each cerebellar hemisphere controls the opposite side of the body, so she must also have a right sided lesion"
    ],
    "why": "The slide states that each cerebellar hemisphere controls the same side of the body, so symptoms of damage occur ipsilaterally. The lecture quiz asks the same thing: a right hemisphere lesion gives right sided dysmetria.",
    "notes": [
     "Pontocerebellar fibres come from the contralateral pontine nuclei, through the middle cerebellar peduncle.",
     "",
     "The pyramid holds corticospinal fibres that cross at the bulbospinal junction, so a left pyramid would weaken the right limbs. Her MRI lesion was in the cerebellum.",
     "Contralateral control is the rule for the cerebral cortex, not the cerebellum."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-cerebellum/40.webp",
      "lec": "Anatomy of the cerebellum",
      "n": 40
     },
     {
      "src": "files/slides/anat3-cerebellum/46.webp",
      "lec": "Anatomy of the cerebellum",
      "n": 46
     },
     {
      "src": "files/slides/anat3-cerebellum/38.webp",
      "lec": "Anatomy of the cerebellum",
      "n": 38
     },
     {
      "src": "files/slides/anat3-descending-tracts/29.webp",
      "lec": "Functional anatomy: the descending tracts",
      "n": 31
     }
    ],
    "answer": 1
   },
   {
    "q": "Her MRI showed the infarct was restricted to the territory of the posterior inferior cerebellar artery. Where does this artery arise?",
    "options": [
     "From the internal carotid artery",
     "From the vertebral artery",
     "From the posterior cerebral artery",
     "From the basilar artery, at its top"
    ],
    "why": "The cerebellum has three paired arteries. SCA and AICA are branches of the basilar artery, and PICA is a branch of the vertebral artery. The report linked her infarct to occlusion of the left vertebral artery.",
    "notes": [
     "The carotid system supplies the anterior circulation, not the cerebellum.",
     "",
     "The PCA is a terminal branch of the basilar artery and supplies occipital and temporal lobes.",
     "The top of the basilar artery gives the SCA. AICA also comes from the basilar."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-cerebellum/28.webp",
      "lec": "Anatomy of the cerebellum",
      "n": 28
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/36.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 36
     }
    ],
    "answer": 1
   },
   {
    "q": "Besides the inferior cerebellum, which structures does this artery supply?",
    "options": [
     "The occipital lobe and the visual cortex around the calcarine sulcus",
     "The rostral pons and the superior cerebellar peduncle",
     "The lateral caudal pons and the middle cerebellar peduncle",
     "The lateral medulla and the inferior cerebellar peduncle"
    ],
    "why": "PICA supplies the lateral medulla, the inferior cerebellum and the inferior cerebellar peduncle. AICA takes the lateral caudal pons and middle peduncle, and SCA the rostral pons, superior peduncle and superior cerebellum.",
    "notes": [
     "That is PCA territory.",
     "That is SCA territory.",
     "That is AICA territory.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/37.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 37
     }
    ],
    "answer": 3
   },
   {
    "q": "Unconscious proprioception from her left leg reaches her damaged left hemisphere mainly through which route?",
    "options": [
     "The fasciculus gracilis, which ascends ipsilaterally and ends in the cerebellar cortex without a synapse",
     "The anterior spinocerebellar tract, which crosses once and ends in the opposite cerebellar hemisphere",
     "The posterior spinocerebellar tract, which ascends ipsilaterally and enters through the inferior cerebellar peduncle",
     "The pontocerebellar fibres, which ascend from the cord and enter through the middle cerebellar peduncle"
    ],
    "why": "The posterior spinocerebellar tract arises in Clarke column from T1 to L2, carries proprioception from the lower limb and ascends on the same side into the inferior cerebellar peduncle. The inferior peduncle carries inputs from the spinal cord and helps maintain balance and posture.",
    "notes": [
     "The fasciculus gracilis ends in the nucleus gracilis of the medulla, for conscious proprioception.",
     "The anterior tract crosses twice, so it also ends in the ipsilateral cerebellum, and it enters through the superior peduncle.",
     "",
     "Pontocerebellar fibres come from the contralateral pontine nuclei, not from the cord, and carry motor plans from the cerebral cortex."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ascending-tracts/14.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 15
     },
     {
      "src": "files/slides/anat3-ascending-tracts/13.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 14
     },
     {
      "src": "files/slides/anat3-ascending-tracts/15.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 16
     },
     {
      "src": "files/slides/anat3-ascending-tracts/09.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 10
     },
     {
      "src": "files/slides/anat3-cerebellum/39.webp",
      "lec": "Anatomy of the cerebellum",
      "n": 39
     },
     {
      "src": "files/slides/anat3-cerebellum/38.webp",
      "lec": "Anatomy of the cerebellum",
      "n": 38
     }
    ],
    "answer": 2
   },
   {
    "q": "Which statement about the output of the infarcted cerebellar cortex is correct?",
    "options": [
     "Granule cells are the only output neurons of the cerebellar cortex, and they excite the thalamus directly",
     "Climbing fibres are the only output of the cerebellar cortex, and they arise in the deep cerebellar nuclei",
     "Purkinje cells are the only output neurons of the cerebellar cortex, and they excite the red nucleus directly",
     "Purkinje cells are the only output neurons of the cerebellar cortex, and they inhibit the deep cerebellar nuclei"
    ],
    "why": "Purkinje cells form a single row and are the only output neurons of the cerebellar cortex. They inhibit the deep nuclei, and the deep nuclei send the output out of the cerebellum, mainly through the superior peduncle to the red nucleus and thalamus.",
    "notes": [
     "Granule cells activate Purkinje cells through their parallel fibres. They do not leave the cortex.",
     "Climbing fibres are inputs. They arise exclusively from the contralateral inferior olivary nucleus.",
     "Purkinje cells send inhibitory signals to the deep nuclei. It is the deep nuclei that reach the red nucleus.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-cerebellum/21.webp",
      "lec": "Anatomy of the cerebellum",
      "n": 21
     },
     {
      "src": "files/slides/anat3-cerebellum/25.webp",
      "lec": "Anatomy of the cerebellum",
      "n": 25
     },
     {
      "src": "files/slides/anat3-cerebellum/22.webp",
      "lec": "Anatomy of the cerebellum",
      "n": 22
     },
     {
      "src": "files/slides/anat3-cerebellum/37.webp",
      "lec": "Anatomy of the cerebellum",
      "n": 37
     },
     {
      "src": "files/slides/anat3-ascending-tracts/19.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 20
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "anat3-case-conus",
  "subject": "anat3",
  "lecs": [
   "anat3-spinal-cord",
   "anat3-pns",
   "anat3-ventricles"
  ],
  "title": "A truck driver who saw the urologist",
  "stem": "A 52-year-old man who had been a truck driver for more than 30 years, with 10 years of lower back pain, saw a urologist for acute-onset dysuria and lower back pain, with no leg symptoms. Neurological examination showed mild perineal anesthesia. Lower limb motor function and sensation were normal except for weakness of left ankle dorsiflexion, graded 4/5 on manual muscle testing, and the deep tendon reflexes were absent. MRI showed compression of the spinal cord by a mass extending from behind the L1/2 intervertebral disc, with severe lower lumbar canal stenosis at L3/4 and L4/5.",
  "source": {
   "t": "Pure Conus Medullaris Syndrome without Lower Extremity Involvement Caused by Intradural Disc Herniation at L1/2: A Case Report",
   "j": "Inoue T. Spine Surgery and Related Research, 2019",
   "pub": "Spine Surgery and Related Research, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6834459/"
  },
  "dx": "Conus medullaris syndrome from an intradural disc herniation at L1/2. After removal of the fragments his urinary disturbance and perineal anesthesia resolved at once. Intradural disc herniation is beyond the course.",
  "qs": [
   {
    "q": "Which part of the spinal cord lies behind the L1/2 disc in an adult?",
    "options": [
     "The thoracic part, the narrowest segment of the cord",
     "The conus medullaris, the tapered end of the cord",
     "The cervical enlargement, which serves the upper limbs",
     "The filum terminale alone, since the cord ends at L3"
    ],
    "why": "In adults the cord terminates at the L1/L2 disc, at the lowest border of the first lumbar vertebra, as the conus medullaris. A mass behind L1/2 compresses the conus.",
    "notes": [
     "The thoracic part extends from T1 to T12 vertebrae.",
     "",
     "The cervical enlargement is at C4 to T1 for the upper limbs.",
     "The cord ends at L3 at birth, but at L1/L2 in adults."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-spinal-cord/09.webp",
      "lec": "Anatomy of the spinal cord",
      "n": 9
     },
     {
      "src": "files/slides/anat3-spinal-cord/12.webp",
      "lec": "Anatomy of the spinal cord",
      "n": 12
     },
     {
      "src": "files/slides/anat3-spinal-cord/15.webp",
      "lec": "Anatomy of the spinal cord",
      "n": 15
     }
    ],
    "answer": 1
   },
   {
    "q": "Why does a lesion of the conus disturb his bladder?",
    "options": [
     "The cervical segments C3 to C5 send the phrenic nerve down the cord to the muscle of the bladder",
     "The sacral segments in the conus hold the gracilis and cuneatus nuclei, which control voiding",
     "The thoracolumbar segments T1 to L2 in the conus hold the sympathetic outflow that contracts the bladder",
     "The sacral segments S2 to S4 in the conus hold the parasympathetic outflow that contracts the bladder"
    ],
    "why": "Lateral horns are present in T1 to L2 for sympathetic outflow and in S2 to S4 for parasympathetic outflow. The parasympathetic system contracts the bladder and relaxes the sphincter for urination, so damage to the sacral segments of the conus disturbs voiding.",
    "notes": [
     "The phrenic nerve arises mainly from C4 and connects to the diaphragm.",
     "The gracilis and cuneatus nuclei are in the medulla, and they relay fine touch, vibration and proprioception.",
     "The thoracolumbar sympathetic outflow sits higher in the cord than the conus, and it is the parasympathetic side that contracts the bladder.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-spinal-cord/20.webp",
      "lec": "Anatomy of the spinal cord",
      "n": 20
     },
     {
      "src": "files/slides/anat3-pns/45.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 45
     },
     {
      "src": "files/slides/anat3-pns/44.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 44
     },
     {
      "src": "files/slides/anat3-pns/28.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 28
     },
     {
      "src": "files/slides/anat3-ascending-tracts/09.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 10
     }
    ],
    "answer": 3
   },
   {
    "q": "Why do the sacral segments of his cord sit as high as the L1/2 disc?",
    "options": [
     "The vertebral column stops growing before the cord does, so the lower end of the cord appears to rise",
     "The cord stops growing much earlier than the vertebral column, so its lower end seems to rise",
     "Long term back pain shortens the cord, pulling its lower end up toward the L1/2 level",
     "The denticulate ligaments pull the cord upward during adult life, lifting up its sacral segments"
    ],
    "why": "The cord finishes growing at about 4 years while the vertebral column grows until 14 to 18. The lower end therefore appears to move up, from S1 at 6 months of fetal life to L3 at birth and L1/L2 in adults, so the sacral segments end up opposite the upper lumbar vertebrae.",
    "notes": [
     "It is the other way round. The cord finishes growing at about 4 years and the vertebral column at 14 to 18.",
     "",
     "The disproportion is normal development, found in everyone.",
     "The denticulate ligaments are lateral pial septa that attach to the dural sheath. They do not cause the level difference."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-spinal-cord/08.webp",
      "lec": "Anatomy of the spinal cord",
      "n": 8
     },
     {
      "src": "files/slides/anat3-spinal-cord/09.webp",
      "lec": "Anatomy of the spinal cord",
      "n": 9
     },
     {
      "src": "files/slides/anat3-spinal-cord/34.webp",
      "lec": "Anatomy of the spinal cord",
      "n": 34
     }
    ],
    "answer": 1
   },
   {
    "q": "He also had severe canal stenosis at L3/4 and L4/5. What lies in the canal at those levels?",
    "options": [
     "The lumbar enlargement, the part of the cord that supplies the lower limbs",
     "The conus medullaris, the tapered end of the cord with its sacral lateral horns",
     "No nerve tissue at all, since the subarachnoid space ends with the cord at L2",
     "The cauda equina, the lumbar, sacral and coccygeal nerve roots below the conus"
    ],
    "why": "Below the conus the roots run vertically and form the cauda equina in the lumbar cistern. This is why a lumbar puncture is done at L3 to L4 or L4 to L5: the subarachnoid space continues below the cord, and the needle meets roots, not cord.",
    "notes": [
     "The lumbar enlargement is part of the cord itself, which ends at L1/L2.",
     "The conus ends at L1/L2.",
     "The lumbar subarachnoid space extends below the end of the cord as the lumbar cistern, which holds the cauda equina and makes lumbar puncture possible.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-spinal-cord/12.webp",
      "lec": "Anatomy of the spinal cord",
      "n": 12
     },
     {
      "src": "files/slides/anat3-spinal-cord/15.webp",
      "lec": "Anatomy of the spinal cord",
      "n": 15
     },
     {
      "src": "files/slides/anat3-ventricles/60.webp",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 60
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "anat3-case-aqueduct-etv",
  "subject": "anat3",
  "lecs": [
   "anat3-ventricles"
  ],
  "title": "A year of worsening headaches",
  "stem": "A 39-year-old man with no significant past medical history had an approximately 1-year history of progressive headaches with nausea and emesis. His neurological examination was intact. A head CT showed enlargement of the lateral ventricles and the third ventricle.",
  "source": {
   "t": "High intracranial pressure following endoscopic third ventriculostomy: illustrative case",
   "j": "Sokol Z et al. Journal of Neurosurgery: Case Lessons, 2024",
   "pub": "the Journal of Neurosurgery: Case Lessons, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11633016/"
  },
  "dx": "Obstructive hydrocephalus from aqueductal stenosis, treated by endoscopic third ventriculostomy. At 2 years he was symptom free and MRI showed a patent ventriculocisternostomy.",
  "qs": [
   {
    "q": "Where is the block most likely to be?",
    "options": [
     "In the arachnoid granulations of the superior sagittal sinus",
     "At the median and lateral apertures of the fourth ventricle",
     "At one foramen of Monro",
     "In the cerebral aqueduct"
    ],
    "why": "CSF flows from the lateral ventricles through the foramina of Monro to the third ventricle, then through the aqueduct to the fourth ventricle. Dilated lateral and third ventricles mean the block sits after the third ventricle and before the fourth, in the aqueduct.",
    "notes": [
     "Poor absorption gives communicating hydrocephalus with all ventricles enlarged.",
     "A block at the fourth ventricle outlets would enlarge the fourth ventricle too.",
     "A block at one foramen of Monro would enlarge only one lateral ventricle, not the third.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ventricles/48.webp",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 48
     },
     {
      "src": "files/slides/anat3-ventricles/28.webp",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 28
     }
    ],
    "answer": 3
   },
   {
    "q": "Which structure produces the CSF that is building up in his ventricles?",
    "options": [
     "The arachnoid granulations of the superior sagittal sinus, at about 150 mL per day",
     "The dural venous sinuses, which filter blood into the subarachnoid space",
     "The choroid plexus lining the ventricles, at about 500 mL per day",
     "The wall of the cerebral aqueduct, which holds the main choroid plexus"
    ],
    "why": "CSF is secreted by the choroid plexus within the ventricles, about 500 mL per day, for a total volume of about 150 mL. The plexus lines all the ventricles except the frontal and occipital horns and the cerebral aqueduct. With the aqueduct blocked, production goes on and the fluid builds up upstream.",
    "notes": [
     "Arachnoid granulations absorb CSF into the dural venous sinuses. About 150 mL is the total volume, not the daily production.",
     "The dural venous sinuses receive CSF through the arachnoid granulations. They do not produce it.",
     "",
     "The cerebral aqueduct does not normally contain a choroid plexus."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ventricles/36.webp",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 36
     },
     {
      "src": "files/slides/anat3-ventricles/48.webp",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 48
     },
     {
      "src": "files/slides/anat3-ventricles/49.webp",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 49
     },
     {
      "src": "files/slides/anat3-ventricles/51.webp",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 51
     },
     {
      "src": "files/slides/anat3-ventricles/28.webp",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 28
     }
    ],
    "answer": 2
   },
   {
    "q": "Which statement about the blocked channel is correct?",
    "options": [
     "It is the median cleft between the two thalami, and it carries a choroid plexus along its roof",
     "It is a narrow channel through the midbrain that joins the third to the fourth ventricle, with no choroid plexus",
     "It is the median opening of the fourth ventricle, and it drains CSF into the cisterna magna",
     "It is a narrow opening on each side that joins a lateral ventricle to the third ventricle of the brain"
    ],
    "why": "The cerebral aqueduct, or aqueduct of Sylvius, passes through the midbrain and connects the third and fourth ventricles. It does not normally contain a choroid plexus, and it is a common site of obstruction.",
    "notes": [
     "The median cleft between the thalami is the third ventricle itself, which the aqueduct leaves from.",
     "",
     "The median aperture of Magendie opens into the cisterna magna.",
     "An opening between a lateral ventricle and the third ventricle is the interventricular foramen of Monro."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ventricles/28.webp",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 28
     },
     {
      "src": "files/slides/anat3-ventricles/24.webp",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 24
     },
     {
      "src": "files/slides/anat3-ventricles/34.webp",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 34
     }
    ],
    "answer": 1
   },
   {
    "q": "He was treated by endoscopic third ventriculostomy. Which structures form the floor that the surgeon opens?",
    "options": [
     "The rhomboid fossa, on the dorsal surface of the pons and the upper medulla",
     "The columns of the fornix, the anterior commissure and the lamina terminalis",
     "The habenular commissure, the pineal gland and the posterior commissure",
     "The optic chiasm, the infundibulum, the tuber cinereum and the mammillary bodies"
    ],
    "why": "The floor of the third ventricle runs from the optic chiasm through the infundibulum and tuber cinereum to the mammillary bodies. The ventriculostomy opens this floor so CSF flows from the third ventricle into the interpeduncular cistern below.",
    "notes": [
     "The rhomboid fossa is the floor of the fourth ventricle.",
     "These form the anterior wall.",
     "These form the posterior wall.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ventricles/26.webp",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 26
     },
     {
      "src": "files/slides/anat3-ventricles/25.webp",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 25
     },
     {
      "src": "files/slides/anat3-ventricles/30.webp",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 30
     },
     {
      "src": "files/slides/anat3-ventricles/56.webp",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 56
     },
     {
      "src": "files/slides/anat3-ventricles/57.webp",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 57
     }
    ],
    "answer": 3
   },
   {
    "q": "Why does a hole in the third ventricle floor relieve his hydrocephalus without opening the aqueduct?",
    "options": [
     "CSF reaches the subarachnoid cisterns directly and drains from there down the central canal of the cord",
     "CSF drains from the third ventricle straight into the superior sagittal sinus through the new opening",
     "CSF reaches the fourth ventricle directly and leaves it through the median and lateral apertures",
     "CSF reaches the subarachnoid cisterns directly and is absorbed by arachnoid granulations into the venous sinuses"
    ],
    "why": "CSF normally leaves the fourth ventricle into the subarachnoid space and returns to the blood through arachnoid granulations, mainly into the superior sagittal sinus. The ventriculostomy gives CSF a shortcut into the cisterns, bypassing the blocked aqueduct, and absorption works as before.",
    "notes": [
     "The central canal leads down from the fourth ventricle, not from the cisterns. CSF in the subarachnoid space is absorbed through arachnoid granulations.",
     "The opening in the floor leads down into the interpeduncular cistern. The superior sagittal sinus lies far above, and CSF reaches it through arachnoid granulations.",
     "The opening leads into the interpeduncular cistern, outside the ventricles.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ventricles/49.webp",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 49
     },
     {
      "src": "files/slides/anat3-ventricles/48.webp",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 48
     },
     {
      "src": "files/slides/anat3-ventricles/56.webp",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 56
     },
     {
      "src": "files/slides/anat3-ventricles/34.webp",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 34
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "anat3-case-epidural",
  "subject": "anat3",
  "lecs": [
   "anat3-skull-tutorial",
   "anat3-ventricles"
  ],
  "title": "An electric shock and a fall",
  "stem": "A 33-year-old man working with high-voltage power units got an electric shock, collapsed and suffered a head injury. On arrival he was alert, with a GCS of 15, no anisocoria and no motor or sensory deficit. CT showed a single straight fracture running from the right temporal bone to the right parietal bone, with two separate hematomas next to it. The temporoparietal one was about 80 cm³ and caused a midline shift, and the other, in the right middle cranial fossa, was under 5 cm³. Contrast CT showed contrast leaking from an artery in both hematomas, and after the scan his GCS fell to 14.",
  "source": {
   "t": "Multiple Ipsilateral Acute Epidural Hematomas: A Case Report and Literature Review",
   "j": "Dowaki R et al. Cureus, 2025",
   "pub": "Cureus, 2025",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12436205/"
  },
  "dx": "Two separate acute epidural hematomas from bleeding of the middle meningeal artery, evacuated through one craniotomy. He went home without any neurological deficit.",
  "qs": [
   {
    "q": "Which artery is the usual source of bleeding beside a temporoparietal fracture like his?",
    "options": [
     "The middle meningeal artery",
     "The anterior cerebral artery",
     "The middle cerebral artery",
     "The vertebral artery"
    ],
    "why": "The branches of the middle meningeal artery run in grooves on the inside of the calvaria, laterally. A fracture over these grooves can tear the artery and cause an epidural hematoma, a neurosurgical emergency.",
    "notes": [
     "",
     "The ACA runs in the longitudinal fissure on the medial surface of the hemisphere, far from the lateral skull.",
     "The MCA runs in the Sylvian fissure on the brain surface, under the arachnoid, not in grooves against the bone.",
     "The vertebral arteries enter through the foramen magnum and run on the brainstem."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-skull-tutorial/10.webp",
      "lec": "Neuroanatomy tutorial: osteology of the skull",
      "n": 10
     },
     {
      "src": "files/slides/anat3-skull-tutorial/22.webp",
      "lec": "Neuroanatomy tutorial: osteology of the skull",
      "n": 22
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/13.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 13
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/16.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 16
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/21.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 21
     }
    ],
    "answer": 0
   },
   {
    "q": "Through which opening does this artery enter the skull?",
    "options": [
     "The foramen rotundum",
     "The foramen ovale of the sphenoid",
     "The superior orbital fissure",
     "The foramen spinosum"
    ],
    "why": "In the middle cranial fossa, the foramen spinosum transmits the middle meningeal vessels and the meningeal branch of the mandibular nerve. His second hematoma sat in this fossa.",
    "notes": [
     "The foramen rotundum carries V2.",
     "The foramen ovale carries V3 and a small accessory meningeal artery.",
     "The superior orbital fissure carries the ophthalmic veins with III, IV, V1, VI and sympathetic fibres.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-skull-tutorial/12.webp",
      "lec": "Neuroanatomy tutorial: osteology of the skull",
      "n": 12
     }
    ],
    "answer": 3
   },
   {
    "q": "Where does an epidural hematoma collect?",
    "options": [
     "Between the dura mater and the arachnoid mater, under the dura",
     "Inside the lateral ventricles, mixed with the CSF",
     "Between the inner surface of the skull and the dura mater",
     "Between the arachnoid mater and the pia mater, in the CSF"
    ],
    "why": "The epidural space lies between the skull and the dura mater. The middle meningeal artery runs in this plane on the inner table, so its bleeding peels the dura off the bone.",
    "notes": [
     "That is the subdural space.",
     "The ventricles lie inside the brain.",
     "",
     "That is the subarachnoid space, which holds CSF."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ventricles/39.webp",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 39
     },
     {
      "src": "files/slides/anat3-skull-tutorial/22.webp",
      "lec": "Neuroanatomy tutorial: osteology of the skull",
      "n": 22
     }
    ],
    "answer": 2
   },
   {
    "q": "His fracture ran from the temporal bone to the parietal bone. Which bones meet at the pterion, the H shaped junction on the side of the skull?",
    "options": [
     "The parietal bone, the occipital bone and the mastoid part of the temporal bone",
     "The frontal bone and the two parietal bones, where the coronal and sagittal sutures meet",
     "The occipital bone and the two parietal bones, where the lambdoid and sagittal sutures meet",
     "The frontal, the parietal, the greater wing of the sphenoid and the squamous temporal bone"
    ],
    "why": "In the temporal fossa the sutures of the parietal, frontal, greater wing of the sphenoid and squamous temporal bones form an H shape, the pterion. It is a key surgical landmark in neurosurgery.",
    "notes": [
     "That junction, behind the temporal fossa, is the asterion.",
     "That is the bregma, where the sagittal meets the coronal suture.",
     "That is the lambda, where the sagittal meets the lambdoid suture.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/anat3-skull-tutorial/15.webp",
      "lec": "Neuroanatomy tutorial: osteology of the skull",
      "n": 15
     },
     {
      "src": "files/slides/anat3-skull-tutorial/22.webp",
      "lec": "Neuroanatomy tutorial: osteology of the skull",
      "n": 22
     }
    ],
    "answer": 3
   }
  ]
 }
]);
