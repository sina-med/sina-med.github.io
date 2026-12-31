/* Clinical cases, each built on a published case report. */
SINA.cases = (SINA.cases || []).concat([
 {
  "id": "physio-case-monro",
  "subject": "physio",
  "lecs": [
   "physio-intro-neuro"
  ],
  "title": "A headache that eases lying down",
  "stem": "A 54-year-old woman has had a frontal headache for two days. It is worse when she sits upright and better when she lies flat, and she also reports fatigue, overall soreness and a feeling of heaviness. Her cranial nerves, sensation and strength are normal, but her gait is abnormal and unsteady. CT shows that her lateral ventricles are dilated while her third and fourth ventricles are normal in size. MRI shows a cystic mass in the region of the foramen of Monro, obstructing the flow of cerebrospinal fluid.",
  "source": {
   "t": "Colloid cyst of the third ventricle",
   "j": "Roberts A et al. JACEP Open, 2021",
   "pub": "JACEP Open, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8360874/"
  },
  "dx": "Obstructive hydrocephalus from a colloid cyst at the foramen of Monro, drained and then removed surgically, after which she recovered without deficits. The type of cyst and its surgery are beyond the course.",
  "qs": [
   {
    "q": "Why are her lateral ventricles dilated while her third and fourth ventricles stay normal?",
    "options": [
     "The choroid plexus keeps adding CSF to the lateral ventricles, but it cannot pass the foramen of Monro into the third ventricle",
     "Her arachnoid granulations have stopped absorbing CSF, so the fluid backs up from the subarachnoid space into the lateral ventricles alone",
     "The cyst itself secretes CSF into the lateral ventricles, so they fill from inside while the output of the choroid plexus stays normal",
     "The cyst blocks the cerebral aqueduct, so CSF made in the lateral ventricles backs up there and cannot reach the fourth ventricle"
    ],
    "why": "CSF is produced by the choroid plexus and flows from the lateral ventricles through the foramen of Monro into the third ventricle, then through the cerebral aqueduct into the fourth ventricle. A block at the foramen of Monro traps the fluid upstream, so only the lateral ventricles swell, while everything downstream keeps a normal size.",
    "notes": [
     "",
     "Failed absorption would back fluid up through the whole system, including the third and fourth ventricles, which are normal in her.",
     "The CSF comes from the choroid plexus. The mass is an obstacle, not a source.",
     "A block of the aqueduct would also dilate the third ventricle, which sits upstream of it. Her third ventricle is normal."
    ],
    "slides": [
     {
      "src": "files/slides/physio-intro-neuro/26.webp",
      "lec": "Introduction to neurophysiology",
      "n": 26
     },
     {
      "src": "files/slides/physio-intro-neuro/28.webp",
      "lec": "Introduction to neurophysiology",
      "n": 28
     }
    ],
    "answer": 0
   },
   {
    "q": "If her CSF could flow normally, what would happen to it after it leaves the fourth ventricle?",
    "options": [
     "It leaves the fourth ventricle by the foramen of Monro, and the arachnoid granulations then return it to the venous blood",
     "It leaves the fourth ventricle by the foramen of Monro, and the choroid plexus then returns it to the venous blood",
     "It leaves the fourth ventricle by the cerebral aqueduct, and the choroid plexus then returns it to the venous blood",
     "It leaves the fourth ventricle by the foramen of Magendie, and the arachnoid granulations then return it to the venous blood"
    ],
    "why": "The lecture follows one direction of flow: choroid plexus, lateral ventricles, foramen of Monro, third ventricle, cerebral aqueduct, fourth ventricle, foramen of Magendie, subarachnoid space, arachnoid granulations, superior sagittal sinus and the venous circulation.",
    "notes": [
     "The foramen of Monro links the lateral and third ventricles, upstream of the fourth. CSF leaves the fourth ventricle by the foramen of Magendie.",
     "The foramen of Monro links the lateral and third ventricles, upstream of the fourth. The choroid plexus produces CSF, it does not absorb it.",
     "The cerebral aqueduct brings CSF from the third into the fourth ventricle. The choroid plexus produces CSF, it does not absorb it.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-intro-neuro/28.webp",
      "lec": "Introduction to neurophysiology",
      "n": 28
     }
    ],
    "answer": 3
   },
   {
    "q": "Downstream of her block, CSF normally fills the subarachnoid space around the brain. Between which layers does this space lie?",
    "options": [
     "Between the pia mater and the glial surface of the brain",
     "Between the dura mater and the inner surface of the skull",
     "Between the dura mater and the arachnoid mater",
     "Between the arachnoid mater and the pia mater"
    ],
    "why": "The lecture names three meninges: the dura mater outermost, the arachnoid mater in the middle and the pia mater, which closely adheres to the brain. The subarachnoid space, filled with CSF, lies between the arachnoid and the pia, crossed by the arachnoid trabeculae, and it enlarges in places into cisterns that hold significant collections of CSF.",
    "notes": [
     "The pia mater adheres closely to the brain and apposes the basement membrane on its glial surface, so no CSF space lies beneath it.",
     "The dura mater is the outermost meningeal layer. The CSF-filled space lies deeper, beneath the arachnoid.",
     "The dura mater is the outer layer and lies outside the arachnoid. The subarachnoid space lies beneath the arachnoid.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-intro-neuro/27.webp",
      "lec": "Introduction to neurophysiology",
      "n": 27
     },
     {
      "src": "files/slides/physio-intro-neuro/28.webp",
      "lec": "Introduction to neurophysiology",
      "n": 28
     }
    ],
    "answer": 3
   },
   {
    "q": "Which statement about the normal functions of the CSF that is now trapped in her ventricles is correct?",
    "options": [
     "Waste flows one way from the blood into the CSF, so harmful metabolites and drugs are carried toward the brain to be broken down",
     "CSF is kept apart from the brain tissue, so it cannot carry hormones, and hormones reach remote brain areas through the blood instead",
     "The brain floats in CSF, so its net weight falls from about 1,400 g to about 50 g and the pressure at its base is reduced",
     "CSF guards the brain against infection, but it does not cushion a blow to the head, so trauma reaches the brain unbuffered"
    ],
    "why": "The lecture lists four functions of CSF: protection by cushioning a blow, buoyancy that reduces the net weight of the brain from about 1,400 g to about 50 g, excretion of waste through one-way flow from CSF to blood, and transport of hormones to remote brain areas.",
    "notes": [
     "The flow of waste goes the other way, from the CSF to the blood, which takes harmful substances away from the brain.",
     "The slide calls CSF an endocrine medium that carries hormones to remote parts of the brain.",
     "",
     "Cushioning a blow to the head is the first function listed on the slide."
    ],
    "slides": [
     {
      "src": "files/slides/physio-intro-neuro/29.webp",
      "lec": "Introduction to neurophysiology",
      "n": 29
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "physio-case-pufferfish",
  "subject": "physio",
  "lecs": [
   "physio-neurons",
   "physio-myotatic"
  ],
  "title": "A numb tongue after lunch",
  "stem": "A 60-year-old man with type 2 diabetes and hyperlipidaemia eats pufferfish for lunch at home, eating from the liver part of the fish. His tongue goes numb straight away, then he feels numbness around his mouth and in his hands, and two hours later he is weak and unable to walk. About five hours after eating he has difficulty breathing. On arrival, about seven hours after the meal, limb power is 5/5 but he is unable to move his torso at all, his reflexes are absent on both sides, sharp sensation is lost on the fingertips of both hands and his tongue is weak. His ECG, blood count, urea and electrolytes and brain CT and MRI are normal.",
  "source": {
   "t": "Tetrodotoxin Poisoning Due to Pufferfish Ingestion in the United Arab Emirates",
   "j": "Al Dhuhaibat ZK, Zarzour T. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9911934/"
  },
  "dx": "Tetrodotoxin poisoning from pufferfish, treated with supportive care. His reflexes returned after 24 hours and he walked on his own at 72 hours. The toxin itself, which blocks voltage-gated Na+ channels, is beyond the course.",
  "qs": [
   {
    "q": "The pufferfish toxin blocks voltage-gated Na+ channels. Which part of the action potential does it prevent?",
    "options": [
     "The rising phase, because at threshold these channels open and let Na+ rush into the cell",
     "The falling phase, because at the peak these channels open and let K+ rush out of the cell",
     "The rising phase, because at threshold these channels open and let K+ rush into the cell",
     "The falling phase, because at the peak these channels open and let Na+ rush out of the cell"
    ],
    "why": "Voltage-gated Na+ channels are closed at rest, at -70 mV, and open rapidly when threshold is reached. Their opening lets Na+ rush in and produces the depolarizing rising phase. With the channels blocked, the membrane cannot be driven past threshold into an action potential, so nerve conduction fails.",
    "notes": [
     "",
     "K+ does leave in the falling phase, but through separate voltage-gated K+ channels, not the Na+ channels the toxin blocks.",
     "The rising phase is Na+ entering through voltage-gated Na+ channels. K+ moves out of the cell, through K+ channels.",
     "Repolarization comes from K+ leaving through voltage-gated K+ channels, not from Na+ leaving."
    ],
    "slides": [
     {
      "src": "files/slides/physio-neurons/72.webp",
      "lec": "Neurons and electrical communication",
      "n": 72
     },
     {
      "src": "files/slides/physio-neurons/70.webp",
      "lec": "Neurons and electrical communication",
      "n": 70
     }
    ],
    "answer": 0
   },
   {
    "q": "Why would his resting membrane potential stay close to normal even though his axons can no longer fire?",
    "options": [
     "Its voltage-gated Na+ channels stay partly open at rest, and the resting value depends mostly on K+ leaking out of the cell",
     "Its voltage-gated Na+ channels are closed at rest anyway, and the resting value depends mostly on Na+ leaking into the cell",
     "Its voltage-gated Na+ channels stay partly open at rest, and the resting value depends mostly on Na+ leaking into the cell",
     "Its voltage-gated Na+ channels are closed at rest anyway, and the resting value depends mostly on K+ leaking out of the cell"
    ],
    "why": "At rest, leak K+ channels are open and K+ permeability is high, so the membrane sits near the K+ equilibrium potential of -90 mV. Very few Na+ channels are open, and the voltage-gated ones are closed. A drug that blocks voltage-gated Na+ channels therefore removes the ability to fire without moving the resting value much.",
    "notes": [
     "At rest the voltage-gated Na+ channels are closed. They open only when threshold is reached.",
     "At rest very few Na+ channels are open and Na+ permeability is low. The open leak channels are K+ channels, and K+ leaks out.",
     "At rest the voltage-gated Na+ channels are closed and Na+ permeability is low. The leak channels open at rest are K+ channels.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-neurons/51.webp",
      "lec": "Neurons and electrical communication",
      "n": 51
     },
     {
      "src": "files/slides/physio-neurons/71.webp",
      "lec": "Neurons and electrical communication",
      "n": 71
     },
     {
      "src": "files/slides/physio-neurons/48.webp",
      "lec": "Neurons and electrical communication",
      "n": 48
     },
     {
      "src": "files/slides/physio-neurons/70.webp",
      "lec": "Neurons and electrical communication",
      "n": 70
     }
    ],
    "answer": 3
   },
   {
    "q": "Suppose the toxin spares the mechanically gated channels of his skin receptors, so touch still makes a local response at the fingertip. How does that response differ from an action potential?",
    "options": [
     "Its size is all-or-none and it stays local, while the action potential varies with stimulus strength and propagates",
     "Its size varies with stimulus strength and it stays local, while the action potential is all-or-none and propagates",
     "Its size varies with stimulus strength and it propagates, while the action potential is all-or-none and stays local",
     "Its size is all-or-none and it propagates, while the action potential varies with stimulus strength and stays local"
    ],
    "why": "The comparison slide sets graded potentials, produced by ligand or mechanically gated channels, localized and varying with stimulus strength, against action potentials, produced by voltage-gated channels, constant in amplitude and propagated over the axon. With voltage-gated Na+ channels blocked, touch can still make a local graded potential, but no action potential carries it to the CNS, which fits his numb fingertips.",
    "notes": [
     "Graded potentials vary with stimulus strength. It is the action potential whose amplitude is constant, all-or-none.",
     "",
     "Graded potentials are localized and not propagated. The action potential is the one that conducts over the axon.",
     "Both features are reversed. Graded potentials vary in size and stay local, action potentials are all-or-none and propagate."
    ],
    "slides": [
     {
      "src": "files/slides/physio-neurons/89.webp",
      "lec": "Neurons and electrical communication",
      "n": 89
     }
    ],
    "answer": 1
   },
   {
    "q": "Even his fastest myelinated motor axons fail. Which fact about saltatory conduction explains this?",
    "options": [
     "Ions move only under the myelin sheaths, through voltage-gated Na+ and K+ channels concentrated there",
     "Ions move only at the nodes of Ranvier, through Na+/K+ pumps that are concentrated there",
     "Ions move only at the nodes of Ranvier, through voltage-gated Na+ and K+ channels there",
     "Ions move only under the myelin sheaths, through Na+/K+ pumps that are concentrated there"
    ],
    "why": "In myelinated axons there are no channels and no ion flow under the myelin. Voltage-gated Na+ and K+ channels are concentrated at the nodes of Ranvier, and the impulse jumps from node to node, regenerating at each one. If the nodal Na+ channels are blocked, the impulse cannot be regenerated and conduction stops, however large and myelinated the axon.",
    "notes": [
     "The slide states that there are no ion channels and no ion flow under the myelin.",
     "The slide puts voltage-gated Na+ and K+ channels at the nodes, and saltatory conduction needs fewer Na/K pumps. Pumps do not regenerate the impulse.",
     "",
     "There is no ion flow under the myelin, and the impulse is regenerated by voltage-gated channels, not by pumps."
    ],
    "slides": [
     {
      "src": "files/slides/physio-neurons/81.webp",
      "lec": "Neurons and electrical communication",
      "n": 81
     },
     {
      "src": "files/slides/physio-neurons/78.webp",
      "lec": "Neurons and electrical communication",
      "n": 78
     }
    ],
    "answer": 2
   },
   {
    "q": "His reflexes are absent although nothing suggests a lesion of the spinal cord. Why?",
    "options": [
     "Both the spindle afferent and the motor neuron of the arc must fire action potentials, so blocking conduction breaks the arc",
     "Absent reflexes point to a lesion above the spinal cord, so the toxin must be acting on his descending pathways instead",
     "The arc is driven by Golgi tendon organ afferents, and the toxin silences them while the spindle afferents keep conducting",
     "The muscle spindle stops sensing stretch, so the reflex vanishes even though both nerves of the arc keep conducting normally"
    ],
    "why": "Hyporeflexia usually points to disease of one or more parts of the two-neuron reflex arc itself. The arc depends on the afferent neuron carrying spindle signals into the cord and the motor neuron carrying the command out, and both conduct by action potentials. A drug that stops axonal action potentials silences both limbs of the arc. This combines the reflex lecture with the action potential lecture.",
    "notes": [
     "",
     "A lesion above the spinal reflex level gives hyperreflexia, not absent reflexes.",
     "The afferents of the myotatic arc come from the neuromuscular spindles, and these axons would be blocked too.",
     "Even if the spindle still sensed stretch, the afferent and motor axons could not carry action potentials once their voltage-gated Na+ channels are blocked."
    ],
    "slides": [
     {
      "src": "files/slides/physio-myotatic/17.webp",
      "lec": "The myotatic reflexes",
      "n": 17
     },
     {
      "src": "files/slides/physio-myotatic/47.webp",
      "lec": "The myotatic reflexes",
      "n": 47
     },
     {
      "src": "files/slides/physio-myotatic/28.webp",
      "lec": "The myotatic reflexes",
      "n": 28
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "physio-case-nitrous",
  "subject": "physio",
  "lecs": [
   "physio-myotatic"
  ],
  "title": "Brisk arms, quiet legs",
  "stem": "A 22-year-old man has had tingling in his left arm and leg for 3 weeks, followed by weakness and reduced sensation in the left leg. For 3 years he has inhaled nitrous oxide weekly, rising from about 120 to 288 canisters a week over the last 3 months. On repeat examination the reflexes in both arms are brisk with Hoffmann's jerks, while the reflexes in his legs are reduced and can only be obtained with reinforcement. Vibration and proprioception are absent below the ankle on both sides, Romberg's test is positive and his gait is unsteady. Ankle dorsiflexion is 3/5 on the left and 4/5 on the right.",
  "source": {
   "t": "Lessons of the month: Nitrous oxide-induced functional vitamin B12 deficiency causing subacute combined degeneration of the spinal cord",
   "j": "Seed A, Jogia M. Clinical Medicine, 2020",
   "pub": "Clinical Medicine, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7354036/"
  },
  "dx": "Subacute combined degeneration of the spinal cord from nitrous oxide induced functional vitamin B12 deficiency, with high signal in the cervical dorsal columns on MRI. The B12 mechanism, Hoffmann's sign and Romberg's test are beyond the course.",
  "qs": [
   {
    "q": "What do his brisk arm reflexes indicate?",
    "options": [
     "Disease of the arm muscle fibres themselves, which lie below the level of the spinal reflex arc",
     "An interruption of corticospinal and other descending pathways above the level of the spinal reflex arc",
     "A lesion of the Ia afferent fibres that carry spindle signals from his arm muscles into the spinal cord",
     "Damage to the alpha motor neurons in the ventral horn that serve his biceps and triceps muscles"
    ],
    "why": "The lecture defines hyperreflexia as hyperactive or clonic reflexes that usually indicate an interruption of corticospinal and other descending pathways by a suprasegmental lesion, above the level of the spinal reflex pathways. Those pathways normally influence the arc, so losing them releases the reflex.",
    "notes": [
     "The slide links hyperreflexia to a lesion of descending pathways above the arc, not to the muscle.",
     "",
     "A lesion of the afferent limb is a disease of the arc itself, which gives hyporeflexia, not brisk reflexes.",
     "The motor neuron is part of the arc. Losing it removes the response, which gives hyporeflexia."
    ],
    "slides": [
     {
      "src": "files/slides/physio-myotatic/17.webp",
      "lec": "The myotatic reflexes",
      "n": 17
     },
     {
      "src": "files/slides/physio-myotatic/47.webp",
      "lec": "The myotatic reflexes",
      "n": 47
     }
    ],
    "answer": 1
   },
   {
    "q": "His leg reflexes were reduced. One leg reflex in the lecture is the Achilles reflex, tested by tapping the tendon at the back of the ankle. Which muscle does the lecture pair with this reflex, and what is the response?",
    "options": [
     "The quadriceps is stretched, and it contracts to extend the foot",
     "The quadriceps is stretched, and it contracts to extend the leg",
     "The soleus is stretched, and it contracts to extend the leg",
     "The soleus is stretched, and it contracts to extend the foot"
    ],
    "why": "The lecture table pairs each myotatic reflex with its stimulated muscle and response: patellar, quadriceps, leg extension, Achilles, soleus, foot extension, bicipital, biceps, forearm flexion, and tricipital, triceps, forearm extension. Tapping the tendon stretches the muscle and its spindles, and the reflex contracts the same muscle. Responses are graded from 0 to 4+, with 2+ normal. In him they were reduced and needed reinforcement.",
    "notes": [
     "The quadriceps belongs to the patellar reflex, and its response is leg extension.",
     "The quadriceps and leg extension make up the patellar reflex, not the Achilles reflex.",
     "The soleus response in the Achilles reflex is foot extension. Leg extension is the quadriceps response of the patellar reflex.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-myotatic/21.webp",
      "lec": "The myotatic reflexes",
      "n": 21
     },
     {
      "src": "files/slides/physio-myotatic/47.webp",
      "lec": "The myotatic reflexes",
      "n": 47
     }
    ],
    "answer": 3
   },
   {
    "q": "His leg reflexes appear only with reinforcement. Which mechanism from the lecture best explains how descending activity can make a reflex easier to obtain?",
    "options": [
     "Reinforcement adds an excitatory interneuron between afferent and motor neuron, so the reflex becomes disynaptic and stronger",
     "Gamma motor neurons contract the poles of the intrafusal fibres and keep the spindle sensitive, so a tap gives more Ia firing",
     "The Golgi tendon organs are stretched by the tap and excite the alpha motor neuron through one direct synapse in the cord",
     "Alpha motor neurons contract the poles of the intrafusal fibres and keep the spindle sensitive, so a tap gives more Ia firing"
    ],
    "why": "Gamma efferents from small ventral horn motor neurons contract the poles of the intrafusal fibres. Their role, as the lecture states, is to maintain spindle sensitivity, and the brain can raise or lower that sensitivity through them. A more sensitive spindle fires more Ia impulses for the same tap. How reinforcement manoeuvres are performed is beyond the course.",
    "notes": [
     "The myotatic reflex has a single synapse inside the cord, between afferent and motor neuron, with no interneuron.",
     "",
     "Golgi tendon organs sense tension, not the stretch that triggers the myotatic reflex. The receptor of the stretch reflex is the spindle.",
     "The intrafusal fibres are supplied by gamma efferents from small ventral horn motor neurons. Alpha motor neurons drive the extrafusal muscle."
    ],
    "slides": [
     {
      "src": "files/slides/physio-myotatic/49.webp",
      "lec": "The myotatic reflexes",
      "n": 49
     },
     {
      "src": "files/slides/physio-myotatic/51.webp",
      "lec": "The myotatic reflexes",
      "n": 51
     },
     {
      "src": "files/slides/physio-myotatic/28.webp",
      "lec": "The myotatic reflexes",
      "n": 28
     },
     {
      "src": "files/slides/physio-myotatic/47.webp",
      "lec": "The myotatic reflexes",
      "n": 47
     }
    ],
    "answer": 1
   },
   {
    "q": "He has lost proprioception below the ankles. Which receptor signal about muscle length and limb movement normally reaches the brain from these muscles?",
    "options": [
     "Golgi tendon organ signals from the tendons, which report muscle length and the speed of stretch to the spinal cord and brain",
     "Extrafusal fibre signals, which report the length of the contracting fibres directly to the cortex",
     "Gamma motor neuron signals, which carry information on muscle length from the spindle up to the brain",
     "Spindle signals carried by Ia and II afferents, which report muscle length and the speed of stretch"
    ],
    "why": "The neuromuscular spindle is the proprioceptor that reports changes in muscle length. Primary Ia endings carry dynamic and static information, length and speed of stretch, while group II endings carry static length only. Proprioception, the perception of the body in terms of movement and position, depends on such receptors.",
    "notes": [
     "Golgi tendon organs report changes in muscle tension. The spindle is the receptor that reports length.",
     "Extrafusal fibres are the contractile fibres of the muscle. The length signal comes from the spindle, whose intrafusal fibres carry the sensory endings.",
     "Gamma fibres are efferent motor fibres from the ventral horn to the spindle, not sensory fibres.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-myotatic/28.webp",
      "lec": "The myotatic reflexes",
      "n": 28
     },
     {
      "src": "files/slides/physio-myotatic/29.webp",
      "lec": "The myotatic reflexes",
      "n": 29
     },
     {
      "src": "files/slides/physio-myotatic/42.webp",
      "lec": "The myotatic reflexes",
      "n": 42
     }
    ],
    "answer": 3
   },
   {
    "q": "How many synapses does his ankle jerk arc contain, and where is the cell body of its afferent neuron?",
    "options": [
     "One synapse, between the afferent and the motor neuron inside the spinal cord, with the T-shaped afferent cell body in the ventral horn",
     "Two synapses, one in the cord and one at the neuromuscular junction, with the T-shaped afferent cell body in the ventral horn",
     "One synapse, between the afferent and the motor neuron inside the spinal cord, with the T-shaped afferent cell body in the dorsal root ganglion",
     "Two synapses, one in the cord and one at the neuromuscular junction, with the T-shaped afferent cell body in the dorsal root ganglion"
    ],
    "why": "The lecture counts two synapses in the myotatic arc: the neuro-neuronal synapse in the cord and the neuromuscular junction. It is called monosynaptic because only one synapse lies inside the CNS. The afferent is a T-shaped neuron with its body in the spinal ganglion of the dorsal root, and motor neuron bodies lie in the ventral horn.",
    "notes": [
     "The neuromuscular junction is a second synapse, so the arc has two, and the ventral horn holds the motor neuron bodies, not the afferent ones.",
     "The ventral horn holds the efferent motor neuron bodies. The afferent cell body lies in the spinal ganglion of the dorsal root.",
     "The neuromuscular junction is a second synapse, so the arc has two, even though only one lies inside the CNS.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-myotatic/47.webp",
      "lec": "The myotatic reflexes",
      "n": 47
     },
     {
      "src": "files/slides/physio-myotatic/53.webp",
      "lec": "The myotatic reflexes",
      "n": 53
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "physio-case-mh",
  "subject": "physio",
  "lecs": [
   "physio-muscle-1",
   "physio-muscle-2"
  ],
  "title": "Rigid and burning on the operating table",
  "stem": "An 8-year-old boy is given general anaesthesia for closed reduction and pinning of a fractured left humerus. His pre-anaesthetic assessment is normal and there is no family history of problems with anaesthesia. Anaesthesia is maintained with isoflurane. After about 15 minutes his end-tidal CO2 rises from 60 to 100 mmHg, his temperature rises rapidly from 37°C to 43°C, his heart rate climbs and both his arms and legs become rigid. His first blood gas shows pH 6.89, PCO2 109.3 mmHg, lactate 8.5 mmol/l and potassium 5.45 mmol/l. His CK is 1355 U/l, peaking at about 8050 U/l the following day.",
  "source": {
   "t": "Malignant hyperthermia in a paediatric patient; managed successfully without dantrolene: a case report",
   "j": "Ranjit S et al. Annals of Medicine and Surgery, 2024",
   "pub": "the Annals of Medicine and Surgery, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11230752/"
  },
  "dx": "Malignant hyperthermia triggered by isoflurane, managed with cooling and supportive care because dantrolene was unavailable. Its usual genetic basis in the ryanodine receptor gene RYR1 is beyond the course.",
  "qs": [
   {
    "q": "In this disorder, the anaesthetic makes the Ca2+ release channels of the sarcoplasmic reticulum stay open. Which channels are these?",
    "options": [
     "Dihydropyridine receptors of the T tubules, which store Ca2+ inside the tubule and release it into the nearby sarcomeres",
     "Voltage-gated Na+ channels of the sarcolemma, which normally carry Ca2+ into the fibre with each action potential",
     "The sarcoplasmic Ca2+ ATPase of the reticulum, which normally pumps Ca2+ out of the reticulum into the sarcoplasm",
     "Ryanodine receptors of the terminal cisternae, which are normally gated by the dihydropyridine receptors of the T tubules"
    ],
    "why": "In the sarcomere parts list, the ryanodine receptors are the Ca2+ channels of the sarcoplasmic reticulum, gated by the dihydropyridine receptors, the voltage sensors of the T tubule. The terminal cisternae of each triad concentrate Ca2+ and release it into the sarcomeres to start contraction. A channel that will not close floods the sarcoplasm with Ca2+.",
    "notes": [
     "The DHP receptor is a voltage-gated Ca2+ channel and sensor in the T tubule membrane. Ca2+ is stored in the sarcoplasmic reticulum, whose cisternae concentrate it.",
     "Voltage-gated Na+ channels propagate the action potential. They are not a route for Ca2+.",
     "The Ca2+ ATPase removes Ca2+ from the sarcoplasm back into the reticulum. It is the relaxing pump.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-1/27.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 27
     },
     {
      "src": "files/slides/physio-muscle-1/19.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 19
     }
    ],
    "answer": 3
   },
   {
    "q": "How does a sustained rise in sarcoplasmic Ca2+ make his limbs rigid?",
    "options": [
     "Ca2+ binds tropomyosin directly, which then detaches from the thin filament, so myosin heads keep binding actin and cycling",
     "Ca2+ stays on troponin, the troponin-tropomyosin complex stays off the binding sites of actin, and myosin heads keep cycling",
     "Ca2+ makes the thick and thin filaments themselves shorten, so each sarcomere stays locked in a shortened state",
     "Ca2+ binds directly to the myosin heads and gives them the energy to pull, so the heads keep binding actin and cycling"
    ],
    "why": "Rising Ca2+ starts contraction and a fall stops it. Ca2+ binds troponin, which changes shape, and the troponin-tropomyosin complex moves away from the myosin-binding sites on actin, so the myosin heads can bind and the cycle begins. As long as Ca2+ stays high, the binding sites stay exposed and cycling never stops, so the fibres cannot relax.",
    "notes": [
     "Ca2+ binds troponin, which changes shape and moves the troponin-tropomyosin complex away from the myosin-binding sites. Ca2+ does not bind tropomyosin.",
     "",
     "Actin and myosin do not change length. The filaments slide past each other.",
     "Ca2+ acts through troponin on the thin filament. The energy for the myosin heads comes from ATP hydrolysis."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-2/37.webp",
      "lec": "Muscle physiology, part II",
      "n": 84
     },
     {
      "src": "files/slides/physio-muscle-2/11.webp",
      "lec": "Muscle physiology, part II",
      "n": 58
     },
     {
      "src": "files/slides/physio-muscle-1/49.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 49
     },
     {
      "src": "files/slides/physio-muscle-1/32.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 32
     }
    ],
    "answer": 1
   },
   {
    "q": "Why does this runaway contraction produce so much heat and CO2?",
    "options": [
     "ATP is spent to bind each myosin head to actin and pull, and the release channels spend more letting Ca2+ out, so metabolism soars",
     "ATP is spent to detach and re-cock each myosin head, and the Ca2+ ATPase spends more pumping Ca2+ back, so metabolism soars",
     "ATP is spent to detach and re-cock each myosin head, and the release channels spend more letting Ca2+ out, so metabolism soars",
     "ATP is spent to bind each myosin head to actin and pull, and the Ca2+ ATPase spends more pumping Ca2+ back, so metabolism soars"
    ],
    "why": "ATP binding detaches myosin from actin, and its hydrolysis re-cocks the head for the next stroke. The sarcoplasmic Ca2+ ATPase also spends ATP to pump Ca2+ back. Constant cycling and pumping make muscle metabolism race, which produces heat and CO2. Muscle being a major source of body heat is on the functions slide.",
    "notes": [
     "ATP detaches and re-cocks the head, and Ca2+ release goes through channels. The ATP cost of Ca2+ handling is the pump.",
     "",
     "The release channels are Ca2+ channels that open and let Ca2+ flow out. The ATP-spending step is the Ca2+ ATPase pumping it back.",
     "ATP binding detaches the head from actin and its hydrolysis re-cocks it. ATP is not what attaches the head to actin."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-1/45.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 45
     },
     {
      "src": "files/slides/physio-muscle-1/46.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 46
     },
     {
      "src": "files/slides/physio-muscle-1/49.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 49
     },
     {
      "src": "files/slides/physio-muscle-1/27.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 27
     },
     {
      "src": "files/slides/physio-muscle-1/05.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 5
     }
    ],
    "answer": 1
   },
   {
    "q": "In his muscle, Ca2+ floods out of the sarcoplasmic reticulum into the cytosol. How much Ca2+ does a relaxed fibre normally hold?",
    "options": [
     "About 10 micromoles per litre in the cytosol, with up to 10,000 times more stored in the reticulum",
     "About 0.1 micromole per litre in the cytosol, with up to 10,000 times more in the reticulum",
     "About 0.1 micromole per litre in the cytosol, with about 10 times more stored in the reticulum",
     "About 10 micromoles per litre in the cytosol, with about 10 times more stored in the reticulum"
    ],
    "why": "The excitation-contraction coupling slide gives about 0.1 micromole per litre of Ca2+ in resting muscle, with concentrations in the sarcoplasmic reticulum that may be 10,000 times that of the cytosol. When the release channels open, Ca2+ flows into the cytosol and its concentration rises 10 times or more, which starts contraction. In him the channels stay open, so this rise does not end.",
    "notes": [
     "Muscles at rest contain about 0.1 micromole per litre of Ca2+.",
     "",
     "The reticulum may hold 10,000 times the cytosolic level. A tenfold or greater rise is what happens in the cytosol when the release channels open.",
     "Muscles at rest contain about 0.1 micromole per litre, and the reticulum may hold 10,000 times that, not 10 times."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-2/37.webp",
      "lec": "Muscle physiology, part II",
      "n": 84
     }
    ],
    "answer": 1
   },
   {
    "q": "If you could look at a sarcomere in his rigid muscle, which change would you see compared with rest?",
    "options": [
     "The A band and H zone would narrow while the I band keeps its width",
     "Both thick and thin filaments would shorten as the sarcomere narrows",
     "The thick filaments would shorten and pull the Z discs together",
     "The I band and H zone would narrow while the A band keeps its width"
    ],
    "why": "In the sliding filament model, actin slides over myosin and the sarcomere shortens from Z disc to Z disc, while actin and myosin do not change length. The A band matches the length of the thick filaments, so it stays the same. The I band and the H zone at the centre of the sarcomere, the zones without overlap, get narrower, and in a completely contracted sarcomere they almost disappear.",
    "notes": [
     "The A band is the length of the thick filament, which does not change. It is the I band that narrows.",
     "The slide states that actin and myosin do not change length.",
     "Myosin does not shorten. The thin filaments slide toward the middle of the sarcomere.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-1/39.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 39
     },
     {
      "src": "files/slides/physio-muscle-1/32.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 32
     },
     {
      "src": "files/slides/physio-muscle-1/36.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 36
     },
     {
      "src": "files/slides/physio-muscle-1/22.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 22
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "physio-case-takotsubo",
  "subject": "physio",
  "lecs": [
   "physio-stress",
   "physio-intro-neuro"
  ],
  "title": "Chest pain at the scene",
  "stem": "A 60-year-old woman with a history of anxiety and stomach ulcers watches her husband fall flat on his face. Emergency services advise CPR by phone, but she cannot turn him over because of his morbid obesity, and he is pronounced dead at the scene. She develops sudden 10/10 chest pain radiating to her back, with tearfulness and worsening anxiety. Her ECG shows sinus rhythm at 75/min with inverted T waves in V4 and V5, and her high-sensitivity troponin rises from 584 to 4192 before falling to 1650. Echocardiography shows an ejection fraction of 40 to 45% with basal hyperkinesis and apical akinesis, and coronary angiography shows stenoses of about 30% in the left anterior descending, 50 to 60% in the left circumflex and about 40% in the right coronary artery.",
  "source": {
   "t": "A Broken Heart After Witnessing a Dying Heart: A Case of Takotsubo Cardiomyopathy",
   "j": "To M et al. Cureus, 2022",
   "pub": "Cureus, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9529233/"
  },
  "dx": "Takotsubo, or stress-induced, cardiomyopathy. How a surge of catecholamines stuns the apex of the heart is beyond the course.",
  "qs": [
   {
    "q": "Which sequence best describes how her body responds to this acute stressor?",
    "options": [
     "A rapid hormonal phase through cortisol from the HPA axis, then a slower sympathetic phase that follows some hours later",
     "A rapid parasympathetic phase that slows and protects the heart, then a slower hormonal phase through the HPA axis",
     "A rapid sympathetic and adrenal medullary phase, then a slower, protracted hormonal phase through the HPA axis",
     "A single hormonal phase through the HPA axis, because psychological stressors do not engage the sympathetic system"
    ],
    "why": "The lecture describes two phases. The sympathetic and sympathetic adrenomedullary systems give a rapid adaptation, then the HPA axis, considered sluggish by comparison, gives an amplified and protracted secretory response. Psychological stressors activate both, together with limbic structures such as the amygdala and hippocampus, while parasympathetic activity is typically diminished in acute stress.",
    "notes": [
     "The order is reversed. The sympathetic phase is the rapid one and the hormonal HPA phase is the sluggish one.",
     "In acute stress the parasympathetic system is typically diminished.",
     "",
     "Psychological stressors activate the SN, SAM and HPA systems together."
    ],
    "slides": [
     {
      "src": "files/slides/physio-stress/10.webp",
      "lec": "Physiology of stress",
      "n": 10
     },
     {
      "src": "files/slides/physio-stress/11.webp",
      "lec": "Physiology of stress",
      "n": 11
     },
     {
      "src": "files/slides/physio-stress/13.webp",
      "lec": "Physiology of stress",
      "n": 13
     }
    ],
    "answer": 2
   },
   {
    "q": "How does her sympathetic system reach the adrenal medulla, and what does the medulla then release into her blood?",
    "options": [
     "Preganglionic fibres release acetylcholine onto nicotinic receptors of the gland itself, which releases mainly cortisol and aldosterone",
     "Preganglionic fibres release acetylcholine onto nicotinic receptors of the gland itself, which releases epinephrine and norepinephrine 4 to 1",
     "Postganglionic fibres from a paravertebral ganglion release norepinephrine onto the gland, which releases epinephrine and norepinephrine 4 to 1",
     "Postganglionic fibres from a paravertebral ganglion release norepinephrine onto the gland, which releases mainly cortisol and aldosterone"
    ],
    "why": "The adrenal gland is an exception in the sympathetic system: preganglionic neurons skip the paravertebral ganglion, synapse directly on the gland, release acetylcholine and activate nicotinic receptors. The medulla then releases epinephrine and norepinephrine, 4 to 1, into the circulation. This combines the autonomic slides of the introduction lecture with the stress lecture.",
    "notes": [
     "Cortisol and aldosterone come from the adrenal cortex. The medulla makes catecholamines.",
     "",
     "Preganglionic neurons to the adrenal gland do not synapse in the paravertebral ganglion. There is no postganglionic neuron, the medulla takes its place.",
     "There is no postganglionic neuron in this pathway, and cortisol and aldosterone come from the adrenal cortex, not the medulla."
    ],
    "slides": [
     {
      "src": "files/slides/physio-intro-neuro/40.webp",
      "lec": "Introduction to neurophysiology",
      "n": 40
     },
     {
      "src": "files/slides/physio-stress/15.webp",
      "lec": "Physiology of stress",
      "n": 15
     },
     {
      "src": "files/slides/physio-stress/17.webp",
      "lec": "Physiology of stress",
      "n": 17
     }
    ],
    "answer": 1
   },
   {
    "q": "Which of the following is decreased during her acute stress response?",
    "options": [
     "Blood flow to the active skeletal muscles and the heart",
     "Blood flow to the GI tract and kidneys",
     "Release of epinephrine from the adrenal medulla",
     "Volume of blood pumped by the heart per minute"
    ],
    "why": "Fight-or-flight redistributes blood toward the active skeletal muscles and the heart and away from the GI tract, kidneys and other relatively inactive organs. Heart rate, contractility, cardiac output, epinephrine release and blood glucose all rise. This mirrors the quiz at the end of the stress lecture.",
    "notes": [
     "Blood flow to active skeletal muscles and the heart increases in the fight-or-flight response.",
     "",
     "Epinephrine release from the adrenal medulla is one of the major responses.",
     "Cardiac output, the volume pumped per minute, rises with heart rate and strength of contraction."
    ],
    "slides": [
     {
      "src": "files/slides/physio-stress/15.webp",
      "lec": "Physiology of stress",
      "n": 15
     },
     {
      "src": "files/slides/physio-stress/36.webp",
      "lec": "Physiology of stress",
      "n": 36
     }
    ],
    "answer": 1
   },
   {
    "q": "What normally ends the hormonal part of her stress response?",
    "options": [
     "Cortisol feeds back to stimulate CRH and ACTH release, so the HPA response winds down once the stressor itself ends",
     "ACTH feeds back to inhibit the adrenal cortex once cortisol is high, and this alone turns off the HPA response",
     "Cortisol feeds back to inhibit CRH and ACTH release, and acts on the hippocampus, which turns off the HPA response",
     "Aldosterone from the zona glomerulosa feeds back to inhibit CRH and ACTH release, which turns off the HPA response"
    ],
    "why": "In the HPA axis, the hypothalamus releases CRH, the anterior pituitary releases ACTH and the adrenal cortex releases cortisol. Circulating cortisol is the major inhibitor of CRH and ACTH secretion, and its feedback on the hippocampus, through the circuit to the paraventricular nucleus, is critical to terminate the stress response.",
    "notes": [
     "Circulating cortisol is the major inhibitory factor for CRH and ACTH, not a stimulus.",
     "ACTH stimulates the adrenal cortex. The brake is cortisol acting upstream on CRH and ACTH.",
     "",
     "Circulating cortisol, from the zona fasciculata, is the major inhibitor of CRH and ACTH. Aldosterone is a mineralocorticoid."
    ],
    "slides": [
     {
      "src": "files/slides/physio-stress/18.webp",
      "lec": "Physiology of stress",
      "n": 18
     },
     {
      "src": "files/slides/physio-stress/23.webp",
      "lec": "Physiology of stress",
      "n": 23
     },
     {
      "src": "files/slides/physio-stress/17.webp",
      "lec": "Physiology of stress",
      "n": 17
     }
    ],
    "answer": 2
   },
   {
    "q": "She has a history of stomach ulcers. Which statement about stress and the stomach is taught in the lecture?",
    "options": [
     "Selye's alarm reaction enlarged the adrenal cortex but spared the stomach, and chronic stress can cause acid and pepsin hypersecretion",
     "Selye's alarm reaction included bleeding stomach and duodenal ulcers, and chronic stress can cause acid and pepsin hypersecretion",
     "Selye's alarm reaction enlarged the adrenal cortex but spared the stomach, and chronic stress lowers gastric acid and pepsin secretion",
     "Selye's alarm reaction included bleeding stomach and duodenal ulcers, but chronic stress lowers gastric acid and pepsin secretion"
    ],
    "why": "Selye's triad of the general alarm reaction included enlarged adrenal cortex, involution of the thymus and lymphatic tissue and deep bleeding ulcers in the stomach and duodenum. Among the effects of chronic stress, the lecture lists hypersecretion of gastric acid and pepsin causing peptic ulcer disease. Whether stress caused her own ulcers is not stated in the report.",
    "notes": [
     "Selye's triad included deep bleeding ulcers in the stomach and duodenum, alongside the enlarged adrenal cortex.",
     "",
     "Selye's triad included bleeding ulcers in the stomach and duodenum, and chronic stress causes acid and pepsin hypersecretion, not less.",
     "The lecture lists hypersecretion of gastric acid and pepsin causing peptic ulcer disease among the effects of chronic stress."
    ],
    "slides": [
     {
      "src": "files/slides/physio-stress/05.webp",
      "lec": "Physiology of stress",
      "n": 5
     },
     {
      "src": "files/slides/physio-stress/27.webp",
      "lec": "Physiology of stress",
      "n": 27
     }
    ],
    "answer": 1
   }
  ]
 },
 {
  "id": "physio-case-adie",
  "subject": "physio",
  "lecs": [
   "physio-vision"
  ],
  "title": "One big pupil in the mirror",
  "stem": "A 31-year-old woman with no relevant illness, medication or trauma notices in the mirror that her left pupil is larger than her right. Her vision is not lost, but she has difficulty reading. Her left pupil is dilated and irregular and does not react to light, either directly or when light is shone in the other eye. Both pupils constrict when she looks at a near object. Both Achilles reflexes are absent, and her visual fields, macula and cranial CT and MRI are normal.",
  "source": {
   "t": "A Rare Case in the Emergency Department: Holmes-Adie Syndrome",
   "j": "Colak S et al. Turkish Journal of Emergency Medicine, 2015",
   "pub": "the Turkish Journal of Emergency Medicine, 2015",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4909970/"
  },
  "dx": "Holmes-Adie syndrome: a tonic left pupil with absent Achilles reflexes. Dilute 0.5% pilocarpine removed the anisocoria within about 30 minutes. The pilocarpine test and the cause of the syndrome are beyond the course.",
  "qs": [
   {
    "q": "Why is her left pupil dilated?",
    "options": [
     "Excess sympathetic drive through the cervical ganglion overpowers a parasympathetic constrictor that still works",
     "Loss of parasympathetic drive to the constrictor leaves the sympathetic dilator unopposed",
     "Loss of elasticity of her left lens pulls the iris open and leaves that pupil wide",
     "Damage to her left optic nerve stops light signals from reaching the brainstem from that eye"
    ],
    "why": "Pupil size is a balance between the two divisions. Parasympathetic fibres of the oculomotor nerve, via the ciliary ganglion, drive the constrictor, and sympathetic fibres, via the cervical ganglion, drive the dilator. When the parasympathetic supply fails, nothing opposes the dilator and the pupil stays large.",
    "notes": [
     "A working parasympathetic constrictor would still respond to bright light, yet her left pupil does not react to light at all.",
     "",
     "Loss of lens elasticity is presbyopia. It affects accommodation, not pupil size.",
     "An optic nerve lesion would still allow the left pupil to constrict when light is shone into the right eye."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vision/13.webp",
      "lec": "Physiology of vision, 2025-2026 slides",
      "n": 13
     },
     {
      "src": "files/slides/physio-vision/14.webp",
      "lec": "Physiology of vision, 2025-2026 slides",
      "n": 14
     },
     {
      "src": "files/slides/physio-vision/15.webp",
      "lec": "Physiology of vision, 2025-2026 slides",
      "n": 15
     },
     {
      "src": "files/slides/physio-vision/25.webp",
      "lec": "Physiology of vision, 2025-2026 slides",
      "n": 25
     }
    ],
    "answer": 1
   },
   {
    "q": "Her left pupil stays large. According to the lecture, how does pupil diameter affect the sharpness of vision?",
    "options": [
     "A constricted pupil gives sharper vision, because rays pass through a small area and come into focus at once",
     "A constricted pupil gives sharper vision, because it raises the refractive power of the lens for each ray",
     "A dilated pupil gives sharper vision, because it raises the refractive power of the lens for each ray",
     "A dilated pupil gives sharper vision, because rays enter from every point and come into focus at once"
    ],
    "why": "The lecture calls this depth of focus. With a dilated pupil, light rays enter from every point and are scattered, so the image is harder to keep in focus and less detailed. With a constricted pupil, the rays pass through a small area and come into focus at once, giving higher acuity. Her large left pupil therefore loses this benefit on that side.",
    "notes": [
     "",
     "The refractive power of the lens is changed by the ciliary muscle in accommodation, not by the pupil. The pupil acts through depth of focus.",
     "A dilated pupil scatters the rays and lowers acuity, and the refractive power of the lens is changed by the ciliary muscle, not the pupil.",
     "When the pupil is dilated, rays enter from every point and are scattered, so keeping them in focus is harder and vision is less clear."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vision/12.webp",
      "lec": "Physiology of vision, 2025-2026 slides",
      "n": 12
     },
     {
      "src": "files/slides/physio-vision/23.webp",
      "lec": "Physiology of vision, 2025-2026 slides",
      "n": 23
     }
    ],
    "answer": 0
   },
   {
    "q": "Which pathway does the pupillary light reflex normally follow?",
    "options": [
     "Retina, optic nerve, pretectal area, cervical sympathetic ganglion, sympathetic fibres, pupil constrictor",
     "Retina, optic nerve, pretectal area, Edinger-Westphal nucleus, oculomotor nerve, ciliary ganglion, pupil constrictor",
     "Cornea, trigeminal nerve, sensory nucleus of the trigeminal, motor nucleus of the facial nerve, facial nerve, pupil constrictor",
     "Retina, optic nerve, optic chiasm, visual cortex, oculomotor nerve, ciliary ganglion, pupil constrictor"
    ],
    "why": "Light signals travel in the optic nerve and, on the way to the visual cortex, also end in the pretectal area. There they connect with the parasympathetic Edinger-Westphal nucleus of the third cranial nerve, whose fibres reach the constrictor through the ciliary ganglion.",
    "notes": [
     "The cervical sympathetic ganglion drives the dilator, not the constrictor.",
     "",
     "That is the corneal reflex, which closes the eye.",
     "The light signal leaves the visual pathway at the pretectal area. The reflex does not need the visual cortex."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vision/14.webp",
      "lec": "Physiology of vision, 2025-2026 slides",
      "n": 14
     },
     {
      "src": "files/slides/physio-vision/09.webp",
      "lec": "Physiology of vision, 2025-2026 slides",
      "n": 9
     }
    ],
    "answer": 1
   },
   {
    "q": "Why does she have difficulty reading?",
    "options": [
     "Near focus needs parasympathetic contraction of the ciliary muscle, which relaxes the zonules so the lens thickens",
     "Near focus needs sympathetic relaxation of the ciliary muscle, which tightens the zonules so the lens flattens",
     "Near focus needs parasympathetic relaxation of the ciliary muscle, which tightens the zonules so the lens flattens",
     "Near focus needs sympathetic contraction of the ciliary muscle, which relaxes the zonules so the lens thickens"
    ],
    "why": "Accommodation is the capacity of the lens to change its refractive power. When the ciliary muscles contract, the zonular fibres relax and the lens becomes thicker and more spherical, with higher refractive power for near vision. This is a parasympathetic event, so impaired parasympathetic supply makes near focus difficult.",
    "notes": [
     "",
     "Near vision is a PNS event, and a flattened lens has the lower refractive power used for distant vision.",
     "Ciliary relaxation tightens the zonules and flattens the lens, which lowers its refractive power for distant vision.",
     "Near vision is a PNS event. The PNS activates the ciliary muscle."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vision/23.webp",
      "lec": "Physiology of vision, 2025-2026 slides",
      "n": 23
     }
    ],
    "answer": 0
   },
   {
    "q": "Her pupils still constrict at near although the left one ignores light. Which events together make up the near response taught in the course?",
    "options": [
     "Flattening of the lens, pupil constriction and divergence of the eyeballs",
     "Accommodation of the lens, pupil constriction and convergence of the eyeballs",
     "Flattening of the lens, pupil dilation and convergence of the eyeballs",
     "Accommodation of the lens, pupil dilation and divergence of the eyeballs"
    ],
    "why": "The lecture lists three components of near vision: thickening of the lens through ciliary muscle contraction, pupil constriction and convergence of the eyeballs. The first two are parasympathetic. Why near constriction can survive when the light reflex is lost is beyond the course.",
    "notes": [
     "For near vision the lens thickens and the eyeballs converge.",
     "",
     "For near vision the lens thickens and the pupil constricts.",
     "For near vision the pupil constricts and the eyeballs converge."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vision/24.webp",
      "lec": "Physiology of vision, 2025-2026 slides",
      "n": 24
     },
     {
      "src": "files/slides/physio-vision/23.webp",
      "lec": "Physiology of vision, 2025-2026 slides",
      "n": 23
     }
    ],
    "answer": 1
   }
  ]
 },
 {
  "id": "physio-case-ear-zoster",
  "subject": "physio",
  "lecs": [
   "physio-hearing",
   "physio-vision"
  ],
  "title": "A sore ear, then a weak face",
  "stem": "A 25-year-old man with type 1 diabetes treated with insulin has had weakness of the right side of his face for two days. It was preceded by pain in the right ear, reduced hearing and a discharge from that ear. His right auricle is swollen and inflamed, with vesicles in the concha. Otoscopy shows an inflamed ear canal and a congested eardrum, and he has no vestibular syndrome. Eye examination shows no keratitis. Pure-tone audiometry shows a right conductive hearing loss with an absent stapedial reflex.",
  "source": {
   "t": "Zona otitique, aspects cliniques et thérapeutiques: à propos d'un cas",
   "j": "Rouihi A et al. Pan African Medical Journal, 2022 (in French)",
   "pub": "the Pan African Medical Journal, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9074047/"
  },
  "dx": "Herpes zoster oticus, or Ramsay Hunt syndrome, with a right peripheral facial palsy. He received intravenous acyclovir, corticosteroids and eye and ear care, and at 9 months his face had fully recovered and his hearing had clearly improved. The virus and the path of the facial nerve are beyond the course.",
  "qs": [
   {
    "q": "His hearing loss is conductive, with an inflamed ear canal and a congested eardrum. Why can trouble before the cochlea reduce hearing even when the cochlea itself works?",
    "options": [
     "The cochlea is filled with air like the middle ear, so it needs no impedance matching, and fluid in the middle ear blocks the sound",
     "Sound passing from air into cochlear fluid would mostly reflect, and the eardrum and ossicles raise its pressure about 20 times",
     "The ear canal gives the main gain of about 20 times by resonance, so an inflamed canal removes most of the amplification",
     "Sound is converted into nerve impulses in the middle ear, so an inflamed eardrum and ossicles silence the auditory nerve directly"
    ],
    "why": "The lecture states the problem: sound must pass from air into cochlear fluid and most of it would reflect. The ossicular lever and the area ratio of the large eardrum to the small oval window raise the pressure about 20 times, which is impedance matching. When the eardrum and middle ear cannot do this job, less sound energy reaches a cochlea that is still able to transduce it.",
    "notes": [
     "The cochlea is a fluid-filled spiral of perilymph and endolymph, which is why impedance matching is needed.",
     "",
     "The canal resonates and boosts 1 to 4 kHz, but the gain of about 20 times comes from the ossicular lever and the area ratio of the middle ear.",
     "Transduction happens in the hair cells of the cochlea, not in the middle ear."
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
      "src": "files/slides/physio-hearing/08.webp",
      "lec": "Physiology of hearing",
      "n": 8
     },
     {
      "src": "files/slides/physio-hearing/11.webp",
      "lec": "Physiology of hearing",
      "n": 11
     }
    ],
    "answer": 1
   },
   {
    "q": "His stapedial reflex is absent. What does this reflex normally do?",
    "options": [
     "When a sound is loud, the reflex opens the K+ channels of the hair cells so that the sound is transduced faster",
     "When a sound is quiet, the stapedius and tensor tympani tighten the chain so that the sound is amplified 20 times",
     "When a sound is loud, the stapedius and tensor tympani stiffen the ossicular chain so that the sound is damped",
     "When a sound is loud, the reflex moves the wave peak toward the apex so that the sound is heard as a lower tone"
    ],
    "why": "The lecture calls it the attenuation reflex: with loud sound, the tensor tympani and the stapedius stiffen the ossicular chain and the sound is damped. An absent reflex means this protective damping is lost on his right side. That the stapedius is supplied by the facial nerve, which is why it fails together with his face, is beyond the course.",
    "notes": [
     "The K+ channels of the hair cells open when the stereocilia bend, not through a middle ear reflex.",
     "The reflex damps loud sound. The gain of about 20 times comes from the lever and the area ratio, not from the reflex.",
     "",
     "The place of the peak depends on frequency, not on a middle ear reflex."
    ],
    "slides": [
     {
      "src": "files/slides/physio-hearing/07.webp",
      "lec": "Physiology of hearing",
      "n": 7
     },
     {
      "src": "files/slides/physio-hearing/05.webp",
      "lec": "Physiology of hearing",
      "n": 5
     },
     {
      "src": "files/slides/physio-hearing/11.webp",
      "lec": "Physiology of hearing",
      "n": 11
     },
     {
      "src": "files/slides/physio-hearing/12.webp",
      "lec": "Physiology of hearing",
      "n": 12
     }
    ],
    "answer": 2
   },
   {
    "q": "Suppose the infection had damaged the hair cells of his cochlea instead. Which sequence would then fail?",
    "options": [
     "Stereocilia bend, Na+ flows in from the perilymph and depolarizes the cell, Ca2+ channels open and acetylcholine is released",
     "Stereocilia bend, K+ flows in from the endolymph and depolarizes the cell, Ca2+ channels open and glutamate is released",
     "Stereocilia bend, K+ flows in from the endolymph and depolarizes the cell, Ca2+ channels open and acetylcholine is released",
     "Stereocilia bend, Na+ flows in from the perilymph and depolarizes the cell, Ca2+ channels open and glutamate is released"
    ],
    "why": "In transduction, bending of the stereocilia opens K+ channels. The endolymph is rich in K+, so K+ flows in and depolarizes the hair cell. Voltage-gated Ca2+ channels open and glutamate is released onto the auditory nerve. Such a loss would lie in the cochlea itself, unlike his conductive loss.",
    "notes": [
     "Bending opens K+ channels and K+ enters from the K+-rich endolymph, and the hair cell releases glutamate, not acetylcholine.",
     "",
     "The hair cell releases glutamate onto the auditory nerve.",
     "Bending opens K+ channels, and the ion that enters is K+ from the K+-rich endolymph."
    ],
    "slides": [
     {
      "src": "files/slides/physio-hearing/11.webp",
      "lec": "Physiology of hearing",
      "n": 11
     },
     {
      "src": "files/slides/physio-hearing/08.webp",
      "lec": "Physiology of hearing",
      "n": 8
     }
    ],
    "answer": 1
   },
   {
    "q": "Audiometry tests hearing with pure tones of different frequencies. How does a normal cochlea tell a high tone from a low one?",
    "options": [
     "By where the traveling wave peaks, near the stiff base for high tones and the floppy apex for low tones",
     "By where the traveling wave peaks, near the stiff apex for high tones and the floppy base for low tones",
     "By which ossicle carries the sound, because each middle ear bone transmits its own range of frequencies",
     "By how fast the auditory nerve fires, because the whole basilar membrane vibrates equally at every tone"
    ],
    "why": "Sound makes a traveling wave that peaks at one place and then fades. The stiff base responds to high frequencies and the floppy apex to low frequencies, and the place of the peak encodes the pitch. This tonotopy is preserved at every relay up to the auditory cortex.",
    "notes": [
     "",
     "The map is the other way round. The base is stiff and codes high frequencies, and the apex is floppy and codes low ones.",
     "The ossicles act together as one lever. Frequency is sorted by where the wave peaks in the cochlea.",
     "A traveling wave peaks at one place and then fades, and the place of the peak encodes the pitch."
    ],
    "slides": [
     {
      "src": "files/slides/physio-hearing/12.webp",
      "lec": "Physiology of hearing",
      "n": 12
     },
     {
      "src": "files/slides/physio-hearing/13.webp",
      "lec": "Physiology of hearing",
      "n": 13
     },
     {
      "src": "files/slides/physio-hearing/07.webp",
      "lec": "Physiology of hearing",
      "n": 7
     }
    ],
    "answer": 0
   },
   {
    "q": "He was given eye care to prevent exposure keratitis. Using the corneal reflex, why is his right eye at risk?",
    "options": [
     "The cornea loses its trigeminal sensation when the face is weak, so touch on it no longer triggers the reflex",
     "The trigeminal nerve closes the eye and drives the tears of the corneal reflex, so its weakness leaves the cornea exposed and dry",
     "The facial nerve closes the eye and drives the tears of the corneal reflex, so its palsy leaves the cornea exposed and dry",
     "The cornea gives only one third of the refractive power of the eye, so it is thinner and dries out faster than the lens does"
    ],
    "why": "In the corneal reflex, touch on the cornea is sensed by the trigeminal nerve, which connects with the motor nucleus of the facial nerve. The facial nerve closes the eye, and the second component, lacrimation, is also controlled by the seventh cranial nerve. With a facial palsy both protective outputs are weak, so the cornea must be protected.",
    "notes": [
     "Touch on the cornea is sensed by the trigeminal nerve, a different nerve from the facial nerve that closes the eye. His problem is on the motor side.",
     "The trigeminal nerve is the sensory limb. Closing the eye and lacrimation are controlled by the facial nerve.",
     "",
     "The cornea holds about two thirds of the refractive power of the eye."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vision/09.webp",
      "lec": "Physiology of vision, 2025-2026 slides",
      "n": 9
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "physio-case-hay",
  "subject": "physio",
  "lecs": [
   "physio-taste-smell"
  ],
  "title": "The smell of hay, nine years later",
  "stem": "A 54-year-old man was in a severe car accident at the age of 38, with multiple central facial fractures. His right eye was removed and replaced with a prosthesis, and he spent over two weeks in intensive care. Afterwards he could not smell smoke or gas, and he could not taste food or drink. About nine years after the accident, during a walk, he smelled hay. His sense of smell then improved gradually over three years and has since stayed stable, without any specific smell therapy. CT shows open olfactory clefts, and 16 years after the accident he scores 28.5 points on the Sniffin' Sticks test, within the lower normal range.",
  "source": {
   "t": "Recovery of olfactory function after nine years of post-traumatic anosmia: a case report",
   "j": "Mueller CA, Hummel T. Journal of Medical Case Reports, 2009",
   "pub": "the Journal of Medical Case Reports, 2009",
   "u": "https://jmedicalcasereports.biomedcentral.com/articles/10.4076/1752-1947-3-9283"
  },
  "dx": "Post-traumatic anosmia with recovery of smell starting about nine years after the injury. The cause of such late recovery is not known, and the Sniffin' Sticks test is beyond the course.",
  "qs": [
   {
    "q": "How can a head injury like his abolish the sense of smell?",
    "options": [
     "By tearing olfactory nerve fibres at the cribriform plate, injuring the nasal passages, or bruising olfactory brain regions",
     "By damaging the taste buds of the soft palate and pharynx, which detect odours, or bruising the taste regions of the brain",
     "By crushing the olfactory bulbs, or killing the olfactory receptor neurons, which cannot be replaced once lost",
     "By cutting the facial nerve at the cribriform plate, or injuring the nasal passages that it supplies with smell fibres"
    ],
    "why": "The lecture shows three mechanisms of olfactory loss after head injury: injury or tearing of the olfactory nerve fibres at the cribriform plate, mechanical injury to the nasal passages, and contusion or haemorrhage of olfactory brain regions. Which one occurred in him is not known.",
    "notes": [
     "",
     "Taste buds detect dissolved chemicals in the mouth. Odours are detected by olfactory receptor cells.",
     "The olfactory epithelium has basal stem cells that make new receptor cells, and his smell came back.",
     "Smell travels in the olfactory nerve fibres from the receptor neurons, which cross the cribriform plate. The facial nerve does not carry smell."
    ],
    "slides": [
     {
      "src": "files/slides/physio-taste-smell/23.webp",
      "lec": "Taste and olfaction",
      "n": 22
     },
     {
      "src": "files/slides/physio-taste-smell/19.webp",
      "lec": "Taste and olfaction",
      "n": 18
     },
     {
      "src": "files/slides/physio-taste-smell/17.webp",
      "lec": "Taste and olfaction",
      "n": 16
     }
    ],
    "answer": 0
   },
   {
    "q": "Why did his food lose its flavour, although no injury to his tongue is described?",
    "options": [
     "Taste buds lie in the nasal cavity rather than on the tongue, so tasting depends on an intact nose",
     "Loss of smell blocks the Na+ channel of salty taste, as amiloride does, so the taste buds stop responding",
     "The olfactory receptors are the taste receptors of the tongue, so losing them removes both smell and taste together",
     "Taste perception draws on other receptors, especially odour, so flavour depends heavily on smell"
    ],
    "why": "The lecture states that the perception of taste is influenced by information from other receptors, especially odour, as well as by temperature, texture and past experience. Losing smell therefore removes much of what we call flavour, even with normal taste buds. The slide also warns that ageusia is not anosmia.",
    "notes": [
     "Taste buds sit on the tongue, palate, pharynx, larynx, epiglottis and upper oesophagus.",
     "Amiloride blocks the salty taste channel. Loss of smell has nothing to do with it.",
     "Olfactory receptor cells are neurons in the nasal epithelium. Taste receptor cells are in taste buds.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-taste-smell/14.webp",
      "lec": "Taste and olfaction",
      "n": 13
     },
     {
      "src": "files/slides/physio-taste-smell/15.webp",
      "lec": "Taste and olfaction",
      "n": 14
     },
     {
      "src": "files/slides/physio-taste-smell/09.webp",
      "lec": "Taste and olfaction",
      "n": 8
     }
    ],
    "answer": 3
   },
   {
    "q": "Which feature of the olfactory epithelium makes recovery after injury possible at all?",
    "options": [
     "Its receptor neurons can be replaced, because basal stem cells divide and develop into new receptor cells",
     "Its receptor neurons are replaced faster with age, because neurogenesis rises in older adults",
     "Its receptor cells are ordinary epithelial cells rather than neurons, so they regrow like the lining of the nose",
     "Its receptor neurons are replaced by new neurons that migrate from the subventricular zone into the epithelium"
    ],
    "why": "The lecture stresses that olfactory receptor cells are neurons, and the epithelium slide shows basal cells, dividing stem cells and developing receptor cells alongside mature ones. If the basal layer is spared, new cell production is up-regulated after injury. Whether this explains his late recovery is not known and is beyond the course.",
    "notes": [
     "",
     "Neurogenesis in the olfactory epithelium declines with age, by 90% between young and old mice.",
     "The lecture names the olfactory receptor cells as neurons.",
     "New neurons from the subventricular zone migrate to the olfactory bulbs, not the epithelium. New receptor cells arise from the basal stem cells of the epithelium."
    ],
    "slides": [
     {
      "src": "files/slides/physio-taste-smell/19.webp",
      "lec": "Taste and olfaction",
      "n": 18
     },
     {
      "src": "files/slides/physio-taste-smell/17.webp",
      "lec": "Taste and olfaction",
      "n": 16
     },
     {
      "src": "files/slides/physio-taste-smell/25.webp",
      "lec": "Taste and olfaction",
      "n": 24
     }
    ],
    "answer": 0
   },
   {
    "q": "When the smell of hay reached his recovered receptors, which sequence of transduction followed?",
    "options": [
     "Odorant bound a G protein coupled receptor, cAMP opened channels for Na+ and Ca2+, and Ca2+ then opened Cl- channels",
     "Odorant opened a proton channel, as in sour taste, and H+ entry depolarized the cell without any second messenger",
     "Odorant bound a G protein coupled receptor, which closed leak K+ channels directly without making any cAMP",
     "Odorant entered through a selective Na+ channel, as in salty taste, and Na+ entry depolarized the cell with no second messenger"
    ],
    "why": "The olfactory transduction slide shows an odorant binding a receptor protein that activates a G protein. Adenylate cyclase converts ATP to cAMP, cAMP opens a channel for Na+ and Ca2+, and Ca2+ opens Ca2+-gated Cl- channels, while a Na+/Ca2+ exchanger later removes the Ca2+.",
    "notes": [
     "",
     "The proton channel PKD2L1 belongs to sour taste.",
     "The slide shows the G protein activating adenylate cyclase, and cAMP as the second messenger that opens the channels.",
     "Direct Na+ entry through a selective channel is the salty taste mechanism."
    ],
    "slides": [
     {
      "src": "files/slides/physio-taste-smell/21.webp",
      "lec": "Taste and olfaction",
      "n": 20
     },
     {
      "src": "files/slides/physio-taste-smell/12.webp",
      "lec": "Taste and olfaction",
      "n": 11
     }
    ],
    "answer": 0
   },
   {
    "q": "Before recovery he could not smell smoke or gas at all. How is this classified?",
    "options": [
     "Parosmia, a qualitative change in the perception of odours",
     "Hyposmia, a complete loss of the ability to smell",
     "Anosmia, a quantitative olfactory dysfunction",
     "Agnosia, the inability to detect any odour"
    ],
    "why": "The lecture splits dysosmia into qualitative disorders, parosmia, phantosmia and cacosmia, and quantitative ones, normosmia, hyposmia and anosmia. Anosmia is the inability to detect odours and can be acquired, as after his injury.",
    "notes": [
     "Parosmia means a distorted smell. He smelled nothing.",
     "Hyposmia is a reduced, not absent, ability to detect odours.",
     "",
     "Agnosia is the inability to classify odours although they are detected."
    ],
    "slides": [
     {
      "src": "files/slides/physio-taste-smell/22.webp",
      "lec": "Taste and olfaction",
      "n": 21
     }
    ],
    "answer": 2
   }
  ]
 }
]);
