/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "physio-v-rigid-under-isoflurane",
  "subject": "physio",
  "lecs": [
   "physio-muscle-1",
   "physio-muscle-2"
  ],
  "title": "Rigid and hot under anaesthesia",
  "stem": "An 8-year-old boy is under general anaesthesia, maintained with isoflurane, for pinning of a fractured left humerus. About 15 minutes into the anaesthetic his end-tidal CO2 rises from 60 to 100 mmHg, his temperature climbs rapidly from 37°C to 43°C, his heart rate reaches 180 per minute and both his arms and legs become rigid. His blood gas shows pH 6.89, PaCO2 109.3 mmHg, lactate 8.5 mmol/L and potassium 5.45 mmol/L, and his CK is 1355 U/L.",
  "qs": [
   {
    "q": "Which process in his muscles best explains the rigidity together with the surge in heat and CO2?",
    "options": [
     "Acetylcholinesterase is blocked, so ACh keeps depolarizing the end plate and the fibres keep firing",
     "ATP has run out, so the myosin heads stay locked onto actin as they do in rigor mortis",
     "Low extracellular Ca2+ opens more Na+ channels, so the sarcolemma fires action potentials on its own",
     "Ryanodine receptors keep releasing SR Ca2+, so cross-bridges cycle without pause and burn ATP"
    ],
    "why": "Rigidity with a huge rise in CO2, heat and lactate means the fibres are contracting and consuming ATP at a furious rate. The lecture places the switch for contraction at the ryanodine receptor, the SR Ca2+ channel opened by the DHP receptor: while Ca2+ stays high in the sarcoplasm, troponin keeps the binding sites on actin exposed and cross-bridges keep cycling, and SR pumps work flat out to take the Ca2+ back. Beyond the course, this is malignant hyperthermia, triggered here by isoflurane, and its genetic basis in the ryanodine receptor and its treatment are not taught.",
    "notes": [
     "Blocked acetylcholinesterase gives fasciculations and twitching from the end plate, as in organophosphate poisoning. Nothing in his story acts at the end plate, and his problem began with the inhaled anaesthetic.",
     "Rigor mortis follows complete ATP depletion with no metabolism at all. His soaring CO2, heat and lactate show metabolism running at full speed, so ATP is being made and spent, not absent.",
     "Hypocalcaemic tetany works this way, but nothing points to low blood Ca2+, and it would not explain the burst of heat and CO2 from fibres that are cycling without stopping.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-1/27.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 27
     },
     {
      "src": "files/slides/physio-muscle-2/11.webp",
      "lec": "Muscle physiology, part II",
      "n": 11
     },
     {
      "src": "files/slides/physio-muscle-2/13.webp",
      "lec": "Muscle physiology, part II",
      "n": 13
     },
     {
      "src": "files/slides/physio-muscle-2/53.webp",
      "lec": "Muscle physiology, part II",
      "n": 53
     },
     {
      "src": "files/slides/physio-muscle-2/15.webp",
      "lec": "Muscle physiology, part II",
      "n": 15
     },
     {
      "src": "files/slides/physio-muscle-workshop/36.webp",
      "lec": "Muscle physiology workshop",
      "n": 36
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Malignant hyperthermia in a paediatric patient, managed successfully without dantrolene: a case report",
   "j": "Ranjit S et al. Annals of Medicine and Surgery, 2024",
   "pub": "the Annals of Medicine and Surgery, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11230752/"
  },
  "dx": "Malignant hyperthermia triggered by isoflurane, managed with cooling and supportive care because dantrolene was unavailable. Its usual genetic basis in the ryanodine receptor gene RYR1 is beyond the course."
 },
 {
  "id": "physio-v-slow-to-open-fist",
  "subject": "physio",
  "lecs": [
   "physio-muscle-1",
   "physio-muscle-2"
  ],
  "title": "A fist that is slow to open",
  "stem": "An 18-year-old man has had difficulty climbing stairs and running since childhood, with frequent falls. During exercise his muscles feel stiff, without pain, which forces him to stop and rest, and this is worse in the cold. After he repeatedly opens and closes his fists, his muscles are clearly slow to relax. His CK is normal. EMG, which records the action potentials of his muscle fibres, shows no repeated discharges, and nerve conduction studies and exercise tests are normal, although his relaxation is clinically delayed.",
  "qs": [
   {
    "q": "Which defect best explains why his muscles are slow to relax?",
    "options": [
     "Missing dystrophin, so the fibre membrane tears and the fibre cannot relax",
     "Sarcolemmal Na+ channels that stay open too long, so the fibre keeps depolarizing",
     "Slow pumping of Ca2+ back into the SR, so Ca2+ stays on troponin for longer",
     "Slow breakdown of ACh at the end plate, so the fibre keeps being depolarized"
    ],
    "why": "His EMG, which records the action potentials of his fibres, shows no repeated discharges, so the delay does not come from the fibre being fired again and again, at the end plate or along the sarcolemma. It must lie inside the fibre, after excitation. The lecture ends each contraction by pumping Ca2+ back into the SR with the sarcoplasmic Ca2+ ATPase, SERCA: until that is done, Ca2+ stays on troponin and cross-bridges keep forming. A slow pump therefore delays relaxation, worst after repeated contractions. This is Brody myopathy, from variants in the SERCA1 gene ATP2A1, and the gene name is beyond the course.",
    "notes": [
     "In the lecture, missing dystrophin means a fibre that loses its integrity and degenerates, with a very high CK. His CK is normal, and torn fibres would not explain slow relaxation.",
     "Na+ channels that stay open too long would keep firing action potentials along the sarcolemma, which his EMG would record as repeated discharges. It shows none.",
     "",
     "Excess ACh at the end plate would keep firing action potentials in the fibre, and his EMG, which records those action potentials, would show repeated discharges. It shows none."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-1/27.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 27
     },
     {
      "src": "files/slides/physio-muscle-2/11.webp",
      "lec": "Muscle physiology, part II",
      "n": 11
     },
     {
      "src": "files/slides/physio-muscle-workshop/49.webp",
      "lec": "Muscle physiology workshop",
      "n": 49
     },
     {
      "src": "files/slides/physio-muscle-2/22.webp",
      "lec": "Muscle physiology, part II",
      "n": 22
     },
     {
      "src": "files/slides/physio-muscle-2/74.webp",
      "lec": "Muscle physiology, part II",
      "n": 74
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Case report: Clinical and molecular characterization of two siblings affected by Brody myopathy",
   "j": "Velardo D et al. Frontiers in Neurology, 2023",
   "pub": "Frontiers in Neurology, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10272758/"
  },
  "dx": "Brody myopathy, confirmed by two variants in ATP2A1, the gene for the SERCA1 calcium pump of fast muscle fibres. His sister had the same disease. The gene and its variants are beyond the course."
 },
 {
  "id": "physio-v-wrist-drop-sledgehammer",
  "subject": "physio",
  "lecs": [
   "physio-muscle-1",
   "physio-muscle-2"
  ],
  "title": "A wrist that will not come up",
  "stem": "A man in his mid-60s has had weakness of his right wrist and fingers for 3 months. It came on suddenly, improved, then returned after strenuous work with a sledgehammer. His wrist and fingers hang down and he cannot raise them. Wrist extensors and finger extensors are 2 of 5, brachioradialis is 3 of 5 and triceps is 5 of 5. He has sensory loss in the territory of the superficial radial nerve, and median and ulnar nerve function is spared. Studies show a conduction block of the radial nerve at the spiral groove of the humerus.",
  "qs": [
   {
    "q": "His forearm flexors work normally. Why can they not raise his dropped wrist?",
    "options": [
     "Flexor motor units are recruited only together with extensor units, so the flexors cannot act on their own",
     "A muscle can only pull on its tendon, never push, so the flexors can pull the wrist down but cannot lift it",
     "The flexors could raise it only by an eccentric contraction, which needs working extensors to start it off",
     "With the extensors paralysed the flexor sarcomeres are overstretched, so too few cross-bridges can form"
    ],
    "why": "Wrist drop with a radial nerve block means the wrist and finger extensors are paralysed. The lecture describes muscle moving a body part by pulling: tension from the sliding filaments is passed through elastic components and tendons, which pull on the part they are attached to. A muscle cannot push. The flexors pull the wrist into flexion, so raising it needs its own working extensors.",
    "notes": [
     "The lecture describes a muscle as made of many different, independent motor units, each one motor neuron with its own fibres. His median and ulnar nerves, which drive the flexors, are spared.",
     "",
     "In the workshop, an eccentric contraction is the same muscle resisting while the load lowers it, as when the dumbbell comes down. The flexors still pull toward flexion, so they can slow a movement but never raise the wrist.",
     "A dropped wrist hangs in flexion, where the flexors are short, not overstretched. And whatever force they produce only pulls the wrist further down."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-1/33.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 33
     },
     {
      "src": "files/slides/physio-muscle-1/11.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 11
     },
     {
      "src": "files/slides/physio-muscle-1/32.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 32
     },
     {
      "src": "files/slides/physio-muscle-workshop/12.webp",
      "lec": "Muscle physiology workshop",
      "n": 12
     },
     {
      "src": "files/slides/physio-muscle-2/25.webp",
      "lec": "Muscle physiology, part II",
      "n": 25
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Spontaneous radial nerve palsy with hourglass-like constriction",
   "j": "Bretas F et al. BMJ Case Reports, 2023",
   "pub": "BMJ Case Reports, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10414098/"
  },
  "dx": "Radial nerve palsy from an hourglass-like constriction of the nerve in the arm. After resection and repair, wrist extension recovered fully by 18 months. The cause of the constriction is beyond the course."
 },
 {
  "id": "physio-v-pop-at-the-ankle",
  "subject": "physio",
  "lecs": [
   "physio-muscle-1"
  ],
  "title": "A pop at the back of the ankle",
  "stem": "A 26-year-old man is playing basketball when he jumps and feels a pop at the back of his left ankle, with sudden pain and difficulty walking. Squeezing his right calf makes the right foot plantar flex, but squeezing his left calf produces no plantar flexion.",
  "qs": [
   {
    "q": "Squeezing his right calf plantar flexes his right foot although he makes no effort. How does the squeeze move the foot?",
    "options": [
     "The squeezed calf pulls on its tendon, which becomes taut and transmits the tension to the heel bone",
     "The squeeze makes the calf push on the heel bone, with the tendon acting as a rigid rod",
     "The squeeze opens the ryanodine receptors, so SR Ca2+ release makes the calf pull the tendon",
     "The squeeze stretches titin, which recoils and shortens the sarcomeres so the calf pulls the tendon"
    ],
    "why": "Squeezing the relaxed calf is a passive test. He makes no effort, so no action potential reaches the T tubules, no SR Ca2+ is released and no cross-bridges cycle. The lecture states that forces developed by muscle reach the skeleton through tendons, and that elastic components, tendons among them, become taut and then pass on the tension, which pulls the body part. On his right side that link is intact, so the squeeze pulls the heel bone up. On his left side the Achilles tendon is torn, so the same squeeze cannot reach the foot.",
    "notes": [
     "",
     "The lecture states that skeletal muscle moves the body by pulling on bones and does not produce force by pushing. It lists tendons among the elastic components that become taut and pass on tension, not as rigid rods.",
     "In the lecture, the ryanodine receptors open when the DHP receptors of the T tubules sense an action potential. With no effort there is no action potential, so no SR Ca2+ is released.",
     "The lecture lists titin as an elastic protein that stretches and passes on tension. Shortening of sarcomeres needs actin to slide over myosin, which needs an action potential and SR Ca2+ to unmask the binding sites, and he makes no effort."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-1/11.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 11
     },
     {
      "src": "files/slides/physio-muscle-1/32.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 32
     },
     {
      "src": "files/slides/physio-muscle-1/33.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 33
     },
     {
      "src": "files/slides/physio-muscle-1/04.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 4
     },
     {
      "src": "files/slides/physio-muscle-1/06.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 6
     },
     {
      "src": "files/slides/physio-muscle-1/27.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 27
     },
     {
      "src": "files/slides/physio-muscle-2/11.webp",
      "lec": "Muscle physiology, part II",
      "n": 11
     },
     {
      "src": "files/slides/physio-muscle-2/22.webp",
      "lec": "Muscle physiology, part II",
      "n": 22
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Thompson Test in Achilles Tendon Rupture",
   "j": "Albertson S, Boysen Osborn M. Journal of Education and Teaching in Emergency Medicine, 2016",
   "pub": "the Journal of Education and Teaching in Emergency Medicine, 2016",
   "u": "https://jetem.org/thompson-test-achilles-tendon-rupture"
  },
  "dx": "Complete rupture of the left Achilles tendon with a positive Thompson test, confirmed at surgery one week later."
 },
 {
  "id": "physio-v-stiff-in-bed",
  "subject": "physio",
  "lecs": [
   "physio-muscle-1",
   "physio-muscle-2"
  ],
  "title": "Stiff limbs in the morning",
  "stem": "A 70-year-old man who lived alone is found dead in his bed. The doctor called to the house finds his jaw, neck, arms and legs stiff and fixed in position. From the stiffness and other signs she judges that he died a few hours earlier.",
  "qs": [
   {
    "q": "At the level of the cross-bridge, why are his muscles stiff rather than limp?",
    "options": [
     "With about 70% of ATP left, the ADP to ATP ratio is too high for the cross-bridges to move",
     "With no ATP left, the myosin heads stay bound to actin, because ATP must bind them to detach",
     "With no ATP left, the myosin heads cannot be recocked, so the power stroke repeats without stopping",
     "With no ATP left, tropomyosin covers the binding sites on actin and locks the thin filaments"
    ],
    "why": "Death stops metabolism, so ATP runs out completely. In the cross-bridge cycle, ATP binding to the myosin head is what detaches it from actin, and hydrolysis then recocks it. Without ATP, heads that are attached cannot let go, so the filaments are locked together. The lecture calls this rigor mortis, appearing about 3 hours after death and lasting up to 72 hours.",
    "notes": [
     "This describes peripheral fatigue, at about 30% ATP depletion, when the muscle stops working but is not locked. Rigor mortis follows complete ATP depletion.",
     "",
     "Recocking needs ATP hydrolysis, but a head that cannot recock cannot make a new power stroke either. Repeated power strokes would need ATP, which he no longer has.",
     "Tropomyosin covering the binding sites prevents cross-bridges from forming, which is the relaxed state. It would leave the muscle limp, not stiff."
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
      "src": "files/slides/physio-muscle-1/47.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 47
     },
     {
      "src": "files/slides/physio-muscle-2/53.webp",
      "lec": "Muscle physiology, part II",
      "n": 53
     },
     {
      "src": "files/slides/physio-muscle-2/59.webp",
      "lec": "Muscle physiology, part II",
      "n": 59
     }
    ],
    "answer": 1
   }
  ],
  "teach": true
 },
 {
  "id": "physio-v-quad-sets-after-surgery",
  "subject": "physio",
  "lecs": [
   "physio-muscle-1",
   "physio-muscle-2"
  ],
  "title": "Tightening the thigh in bed",
  "stem": "A 45-year-old woman is in bed the day after knee surgery. Her physiotherapist asks her to tighten her thigh muscles as hard as she can while keeping her knee pressed straight against the mattress, so that her leg does not move. Her quadriceps becomes firm under the therapist's hand.",
  "qs": [
   {
    "q": "What is happening in her quadriceps sarcomeres during this exercise?",
    "options": [
     "Myosin heads rotate and generate tension, but the thin filaments cannot slide toward the M line",
     "Myosin heads bind actin and stay locked in a rigor state, holding the filaments without cycling",
     "The thick filaments slide past each other toward the Z discs, so tension builds at a fixed length",
     "The actin and myosin filaments themselves shorten, so tension rises while the muscle keeps its length"
    ],
    "why": "She is contracting with full effort, but her leg does not move, so the muscle develops tension without changing length. The lecture defines this as an isometric contraction. At the sarcomere level, the myosin heads rotate and generate tension, but the thin filaments are unable to slide toward the M line because the opposing tension is too great.",
    "notes": [
     "",
     "In the lecture's cycle the head passes briefly through a tightly bound rigor state, but in living muscle ATP then binds, detaches and recocks it, so the heads keep cycling. Heads stay locked only when ATP is completely gone, as in rigor mortis.",
     "In the lecture it is the actin filaments that slide over myosin toward the M line, and the thick filaments do not move toward the Z discs.",
     "The lecture is explicit that actin and myosin do not change length. Sarcomeres shorten only when the filaments slide past each other."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-1/33.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 33
     },
     {
      "src": "files/slides/physio-muscle-1/32.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 32
     },
     {
      "src": "files/slides/physio-muscle-1/45.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 45
     },
     {
      "src": "files/slides/physio-muscle-1/47.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 47
     },
     {
      "src": "files/slides/physio-muscle-2/53.webp",
      "lec": "Muscle physiology, part II",
      "n": 53
     }
    ],
    "answer": 0
   }
  ],
  "teach": true
 },
 {
  "id": "physio-v-neostigmine-eyelids",
  "subject": "physio",
  "lecs": [
   "physio-muscle-2"
  ],
  "title": "Eyelids that lift with an injection",
  "stem": "A 62-year-old woman developed a drooping left eyelid with double vision. A month later both eyelids droop, her double vision is worse and her eye movements are limited. Nerve conduction studies are normal. Antibodies against the acetylcholine receptor are 5.96 nmol/L, normal being below 0.25 nmol/L in this laboratory. An intramuscular injection of 0.5 mg neostigmine, a drug used to treat her disease, reduces her ptosis and double vision.",
  "qs": [
   {
    "q": "How does neostigmine improve her eyelids and eye movements?",
    "options": [
     "Vesicles are filled with more ACh, so miniature end plate potentials are larger than usual",
     "ACh is broken down more slowly, so it stays longer in the cleft and acts on the receptors that remain",
     "Presynaptic Ca2+ channels stay open longer, so more vesicles release ACh per nerve impulse",
     "It binds the free nicotinic receptors itself and opens them, as a depolarizing agonist does"
    ],
    "why": "Antibodies against the acetylcholine receptor point to myasthenia gravis, which the lecture describes as autoimmune suppression of the postsynaptic nicotinic receptors. Fewer working receptors give smaller end plate potentials that may fail to bring the membrane to threshold. The lecture gives inhibition of acetylcholinesterase as the classic treatment, and neostigmine is such an inhibitor: with the enzyme blocked, ACh stays longer in the cleft and acts on the remaining receptors.",
    "notes": [
     "The lecture states that each vesicle contains a fixed amount of ACh. The classic treatment acts on the enzyme in the cleft, not on vesicle filling.",
     "",
     "Presynaptic Ca2+ channels are the target in Lambert-Eaton syndrome, not in her disease, and the classic treatment of her disease acts on acetylcholinesterase.",
     "The workshop lists agonists such as succinylcholine as depolarizing muscle relaxants, which relax muscle rather than strengthen it. The classic treatment of her disease is acetylcholinesterase inhibition."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-2/68.webp",
      "lec": "Muscle physiology, part II",
      "n": 68
     },
     {
      "src": "files/slides/physio-muscle-2/08.webp",
      "lec": "Muscle physiology, part II",
      "n": 8
     },
     {
      "src": "files/slides/physio-muscle-2/06.webp",
      "lec": "Muscle physiology, part II",
      "n": 6
     },
     {
      "src": "files/slides/physio-muscle-2/10.webp",
      "lec": "Muscle physiology, part II",
      "n": 10
     },
     {
      "src": "files/slides/physio-muscle-workshop/36.webp",
      "lec": "Muscle physiology workshop",
      "n": 36
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Low Fluctuation of Symptoms May Delay Diagnosis of Myasthenia Gravis: A Case Series",
   "j": "Dragusin A et al. Neurology and Therapy, 2022",
   "pub": "Neurology and Therapy, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8857355/"
  },
  "dx": "Myasthenia gravis with acetylcholine receptor antibodies and a thymoma, first mistaken for a cavernous sinus thrombosis. The thymoma was removed and she improved gradually on pyridostigmine and methylprednisolone. The thymoma is beyond the course."
 },
 {
  "id": "physio-v-second-wind-cheering",
  "subject": "physio",
  "lecs": [
   "physio-muscle-2"
  ],
  "title": "Better after the first few minutes",
  "stem": "A 23-year-old man has had muscle pain with exercise since his school years. During a 12-minute walk test he covers 720 m and shows a second wind. Twice, after tensing his arms while cheering a goal, he had severe muscle pain and urine the colour of cola, with a CK of 62,000 and then 120,000 IU/L, normal being below 250.",
  "qs": [
   {
    "q": "What explains why his exercise tolerance improves after the first minutes of walking?",
    "options": [
     "The lactate from his early anaerobic glycolysis is cleared, so his sarcoplasmic pH recovers",
     "His creatine phosphate stores refill during the first minutes, giving a fresh supply of ATP",
     "His muscles switch to blood glucose and fatty acids, burned by oxidative metabolism",
     "His glycogen phosphorylase recovers its activity once the muscle has warmed up and rested"
    ],
    "why": "Exercise intolerance from childhood, myoglobinuria with a huge CK, and improvement after a short struggle point to McArdle disease, a deficiency of muscle glycogen phosphorylase. Early in exercise the muscle relies on its glycogen, which he cannot break down. The lecture explains the second wind, which it calls characteristic of McArdle disease, by the use of alternative substrates, blood-borne glucose and fatty acids, and oxidative metabolism.",
    "notes": [
     "In McArdle disease lactate does not rise with exercise, because glycogen cannot feed glycolysis. There is no lactate excess to clear.",
     "Creatine phosphate powers only about the first 10 seconds of activity and does not explain lasting improvement after several minutes.",
     "",
     "McArdle disease is an inherited lack of the enzyme, so it does not recover with warming or rest. The lecture attributes the second wind to other fuels, not to the enzyme."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-2/64.webp",
      "lec": "Muscle physiology, part II",
      "n": 64
     },
     {
      "src": "files/slides/physio-muscle-2/66.webp",
      "lec": "Muscle physiology, part II",
      "n": 66
     },
     {
      "src": "files/slides/physio-muscle-2/63.webp",
      "lec": "Muscle physiology, part II",
      "n": 63
     },
     {
      "src": "files/slides/physio-muscle-workshop/68.webp",
      "lec": "Muscle physiology workshop",
      "n": 68
     },
     {
      "src": "files/slides/physio-muscle-workshop/69.webp",
      "lec": "Muscle physiology workshop",
      "n": 69
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Emotionally-intense situations can result in rhabdomyolysis in McArdle disease",
   "j": "Brady S et al. BMJ Case Reports, 2014",
   "pub": "BMJ Case Reports, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4187416/"
  },
  "dx": "McArdle disease, type V glycogen storage disease, confirmed by genetic testing."
 },
 {
  "id": "physio-v-vomiting-after-sprints",
  "subject": "physio",
  "lecs": [
   "physio-muscle-2"
  ],
  "title": "Cramps and vomiting with hard exercise",
  "stem": "A man has had attacks of strong muscle pain, weakness, cramping and vomiting with strenuous exercise since the age of 12, with muscle pain lasting several days afterwards. His sister has a similar illness. His blood lactate does not rise during an exercise test. Staining of his muscle for glycogen phosphorylase is normal, but his muscle phosphofructokinase activity is only about 3 to 4% of normal.",
  "qs": [
   {
    "q": "According to the lecture, why can his muscle not draw on its glycogen during exercise?",
    "options": [
     "Glucose 1-phosphate from glycogen cannot be converted to glucose 6-phosphate in his muscle",
     "Fructose 1,6-bisphosphate builds up below the block and allosterically inhibits glycogen phosphorylase",
     "Glucose 6-phosphate builds up above the block and allosterically inhibits glycogen phosphorylase",
     "Debranching enzyme is inhibited, so glycogen breakdown halts once it reaches the branch points"
    ],
    "why": "Exercise intolerance with no lactate rise and very low phosphofructokinase activity is Tarui disease, type VII glycogen storage disease. Phosphofructokinase converts fructose 6-phosphate to fructose 1,6-bisphosphate, so intermediates pile up above the block. The lecture explains that the accumulating glucose 6-phosphate allosterically inhibits glycogen phosphorylase, so glycogen stores cannot be used even though the phosphorylase itself is intact.",
    "notes": [
     "The lecture shows glucose 1-phosphate becoming glucose 6-phosphate normally in this disease. The block is further down, at phosphofructokinase.",
     "Fructose 1,6-bisphosphate is the product of phosphofructokinase, so with the enzyme blocked it is not made. What builds up lies above the block.",
     "",
     "The lecture names glycogen phosphorylase, not the debranching enzyme, as the step that glucose 6-phosphate shuts down."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-2/65.webp",
      "lec": "Muscle physiology, part II",
      "n": 65
     },
     {
      "src": "files/slides/physio-muscle-2/63.webp",
      "lec": "Muscle physiology, part II",
      "n": 63
     },
     {
      "src": "files/slides/physio-muscle-2/66.webp",
      "lec": "Muscle physiology, part II",
      "n": 66
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "PFKM gene defect and glycogen storage disease GSDVII with misleading enzyme histochemistry",
   "j": "Auranen M et al. Neurology: Genetics, 2015",
   "pub": "Neurology: Genetics, 2015",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4821086/"
  },
  "dx": "Tarui disease, glycogen storage disease type VII, from a homozygous PFKM variant in two siblings, with phosphofructokinase activity about 3 to 4% of normal. The misleading enzyme staining and the gene are beyond the course."
 },
 {
  "id": "physio-v-big-calves-low-dystrophin",
  "subject": "physio",
  "lecs": [
   "physio-muscle-2"
  ],
  "title": "Big calves and a swaying gait",
  "stem": "A 4-year-old boy, the first child of healthy parents, has muscle weakness and fatigue, a swaying gait, delayed motor development and difficulty climbing stairs. He pushes on his legs with his hands to rise from the floor, and his calves look enlarged. His CK is 11,614.7 U/L, about 68 times normal, and a gastrocnemius biopsy shows severely reduced dystrophin.",
  "qs": [
   {
    "q": "Besides weakening the fibre itself, how does the loss of this protein add further damage to his muscles, according to the lecture?",
    "options": [
     "Acetylcholinesterase is not anchored, so ACh lingers in the cleft and overexcites the muscle fibres",
     "Myoglobin leaks out through the damaged membrane, so the fibres can no longer store their oxygen",
     "Ryanodine receptors are not anchored, so Ca2+ leaks out of the SR and the fibres stay contracted",
     "nNOS is dislodged from its scaffold, so too little NO relaxes vessels and the muscle turns ischaemic"
    ],
    "why": "A young boy with proximal weakness, enlarged calves, a very high CK and severely reduced dystrophin has Duchenne muscular dystrophy, the X-linked recessive dystrophy of the lecture. Without dystrophin the fibre loses its integrity. The lecture adds a vascular mechanism: the enzyme that makes NO, nNOS, dislodges from the dystrophin-less sarcoglycan scaffold, and the lack of NO to relax vasoconstriction leads to ischaemia and further degeneration.",
    "notes": [
     "The lecture states that acetylcholinesterase is bound to the end plate membrane and never links it to dystrophin. Excess ACh would cause twitching, not a progressive dystrophy.",
     "Damaged fibres do leak proteins such as CK, and some myoglobin, into the blood, but that is a sign of the damage, not a further cause of it. The lecture's added mechanism is displaced nNOS, too little NO and ischaemia.",
     "The lecture does not link dystrophin to the ryanodine receptor. Its explanation for the extra damage is loss of NO and ischaemia.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-2/74.webp",
      "lec": "Muscle physiology, part II",
      "n": 74
     },
     {
      "src": "files/slides/physio-muscle-2/71.webp",
      "lec": "Muscle physiology, part II",
      "n": 71
     },
     {
      "src": "files/slides/physio-muscle-2/72.webp",
      "lec": "Muscle physiology, part II",
      "n": 72
     },
     {
      "src": "files/slides/physio-muscle-2/08.webp",
      "lec": "Muscle physiology, part II",
      "n": 8
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "A novel splicing mutation identified in a DMD patient: a case report",
   "j": "Wen Y et al. Frontiers in Pediatrics, 2023",
   "pub": "Frontiers in Pediatrics, 2023",
   "u": "https://www.frontiersin.org/articles/10.3389/fped.2023.1261318"
  },
  "dx": "Duchenne muscular dystrophy from a new splicing variant of the DMD gene inherited from his mother, with severely reduced dystrophin on biopsy. The variant itself is beyond the course."
 },
 {
  "id": "physio-v-cuff-hand-spasm",
  "subject": "physio",
  "lecs": [
   "physio-muscle-2"
  ],
  "title": "A hand that cramps under the cuff",
  "stem": "A 65-year-old woman had a thyroidectomy 8 months ago for a multinodular goitre. She now has severe weakness, muscle cramps and contractures of her legs. While her blood pressure is being taken, her hand goes into spasm, a Trousseau sign. Her total calcium is 5.8 mg/dL, reference 8.4 to 10.2, her ionised calcium is 2.96 mg/dL and her parathyroid hormone is below 1.0 pg/mL.",
  "qs": [
   {
    "q": "According to the lecture, how does her low blood calcium cause the muscle spasms?",
    "options": [
     "Low extracellular Ca2+ inhibits acetylcholinesterase, so each end plate potential lasts longer",
     "Low extracellular Ca2+ lets more Na+ channels open, so membranes depolarize and fire on their own",
     "Low extracellular Ca2+ boosts ACh release at the motor nerve endings, so each impulse is stronger",
     "Low extracellular Ca2+ makes the SR leak Ca2+, so the fibres contract with no action potential"
    ],
    "why": "An undetectable parathyroid hormone after thyroid surgery explains her very low calcium. The lecture stresses that hypocalcaemic tetany is surprising, because the Ca2+ needed for excitation-contraction coupling comes from the SR, not from the extracellular fluid. Low extracellular Ca2+ acts on the plasma membrane instead: it increases the opening of Na+ channels in excitable membranes, causing depolarization and spontaneous action potentials.",
    "notes": [
     "The lecture gives no link between extracellular Ca2+ and acetylcholinesterase, whose activity it says is not regulated.",
     "",
     "Ca2+ entry through presynaptic voltage-gated channels triggers ACh release, so less extracellular Ca2+ would, if anything, reduce release. The lecture places the effect on the membrane Na+ channels.",
     "The lecture states that the effect of extracellular Ca2+ is exerted directly on the plasma membrane, not on the SR Ca2+, and that it causes spontaneous firing of action potentials."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-2/15.webp",
      "lec": "Muscle physiology, part II",
      "n": 15
     },
     {
      "src": "files/slides/physio-muscle-2/07.webp",
      "lec": "Muscle physiology, part II",
      "n": 7
     },
     {
      "src": "files/slides/physio-muscle-2/08.webp",
      "lec": "Muscle physiology, part II",
      "n": 8
     },
     {
      "src": "files/slides/physio-muscle-2/11.webp",
      "lec": "Muscle physiology, part II",
      "n": 11
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Trousseau's sign and QT prolongation in hypocalcaemia",
   "j": "Schnur J et al. BMJ Case Reports, 2021",
   "pub": "BMJ Case Reports, 2021",
   "u": "https://casereports.bmj.com/content/14/3/e240260"
  },
  "dx": "Symptomatic hypocalcaemia from hypoparathyroidism after thyroidectomy, with QT prolongation. Her symptoms resolved within 24 hours of intravenous calcium, and she was kept on oral calcium and calcitriol. The QT prolongation is beyond the course."
 },
 {
  "id": "physio-v-thin-calf-after-cast",
  "subject": "physio",
  "lecs": [
   "physio-muscle-2"
  ],
  "title": "A thin calf after the cast",
  "stem": "A previously healthy 24-year-old man had his lower leg in a cast for 6 weeks after a fracture of the tibia. When the cast is removed, his calf is clearly thinner and weaker than the other side, although its nerve supply is intact.",
  "qs": [
   {
    "q": "According to the lecture, what has happened inside his calf muscle, and what is the outlook?",
    "options": [
     "Each fibre has lost myofibrils while fibre number is unchanged, and the change is completely reversible",
     "Whole fibres have died and are not replaced, so fibre number falls, but the change is completely reversible",
     "Each fibre has lost myofibrils while fibre number is unchanged, but the change is permanent",
     "Whole fibres have died and are not replaced, so fibre number falls, and the change is permanent"
    ],
    "why": "Limb casting is one of the lecture's examples of decreased muscle use, and disuse causes atrophy. The lecture describes it as atrophy of individual fibres, with loss of myofibrils and no loss in fibres, and calls it completely reversible in young healthy individuals, which he is.",
    "notes": [
     "",
     "The lecture does call disuse atrophy reversible in the young, but it states that the fibres atrophy with no loss in fibres.",
     "He has lost myofibrils without losing fibres, but the lecture states that disuse atrophy is completely reversible in young healthy people.",
     "The lecture states that disuse atrophy involves no loss in fibres and is completely reversible in young healthy people, so both parts are wrong."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-2/32.webp",
      "lec": "Muscle physiology, part II",
      "n": 32
     },
     {
      "src": "files/slides/physio-muscle-2/30.webp",
      "lec": "Muscle physiology, part II",
      "n": 30
     },
     {
      "src": "files/slides/physio-muscle-2/67.webp",
      "lec": "Muscle physiology, part II",
      "n": 67
     }
    ],
    "answer": 0
   }
  ],
  "teach": true
 },
 {
  "id": "physio-v-wasted-hands-twitching",
  "subject": "physio",
  "lecs": [
   "physio-muscle-2"
  ],
  "title": "Wasted hands and twitching muscles",
  "stem": "A 73-year-old woman has had 4 months of slurred speech, difficulty swallowing and drooling. Her tongue shows fasciculations, and her thenar and hypothenar eminences and hand interossei show atrophy, with more signs of it on her left side. Fasciculations are seen in her biceps and quadriceps, and her reflexes are increased. EMG shows fasciculations in several muscles, and antibodies against the acetylcholine receptor are negative.",
  "qs": [
   {
    "q": "Her disease destroys motor neurons. When one of them dies, what happens in the muscle it supplied?",
    "options": [
     "Every fibre it supplied loses its only motor input, so no nerve signal can make it contract",
     "Each fibre it supplied loses part of its input but is still driven by other motor neurons",
     "Its fibres are driven instead by neighbouring fibres through gap junctions, as in visceral smooth muscle",
     "A single fibre loses its input, because each motor neuron supplies just one muscle fibre"
    ],
    "why": "Bulbar symptoms, wasting and fasciculations with brisk reflexes and negative receptor antibodies fit amyotrophic lateral sclerosis, a degenerative motor neuron disease that the lecture links to muscle atrophy. The lecture defines the motor unit as one motor neuron and all the fibres it innervates, and states that one neuron can supply many fibres but each fibre is innervated by a single neuron. So each neuron that dies silences its whole motor unit, and those fibres, no longer used, waste. Surviving neighbouring neurons can sprout and take over some orphaned fibres, which is beyond the course.",
    "notes": [
     "",
     "The lecture states that each muscle fibre is innervated by only a single motor neuron, not several.",
     "The lecture gives gap junctions to visceral smooth muscle and to cardiac muscle at the intercalated discs. Skeletal fibres are not coupled this way, and each depends on its own motor neuron.",
     "The lecture states that one motor neuron supplies from a few to a thousand fibres, about 50 to 500 in a typical motor unit, not a single fibre."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-2/04.webp",
      "lec": "Muscle physiology, part II",
      "n": 4
     },
     {
      "src": "files/slides/physio-muscle-2/25.webp",
      "lec": "Muscle physiology, part II",
      "n": 25
     },
     {
      "src": "files/slides/physio-muscle-2/26.webp",
      "lec": "Muscle physiology, part II",
      "n": 26
     },
     {
      "src": "files/slides/physio-muscle-2/69.webp",
      "lec": "Muscle physiology, part II",
      "n": 69
     },
     {
      "src": "files/slides/physio-muscle-1/04.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 4
     },
     {
      "src": "files/slides/physio-muscle-1/09.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 9
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Bulbar onset amyotrophic lateral sclerosis with more evident symptoms in the left hemibody: a case report",
   "j": "Chavan M et al. Oxford Medical Case Reports, 2023",
   "pub": "Oxford Medical Case Reports, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10228100/"
  },
  "dx": "Bulbar onset amyotrophic lateral sclerosis, more marked on the left. Her treatment with riluzole and her course are beyond the course."
 },
 {
  "id": "physio-v-choking-smoker-vgcc",
  "subject": "physio",
  "lecs": [
   "physio-muscle-workshop",
   "physio-muscle-2"
  ],
  "title": "Choking on dinner after a year of weakness",
  "stem": "A man in his 70s, a heavy smoker, chokes while eating. Over the past year his legs have grown steadily weaker, and in recent months he has had trouble swallowing, slurred speech and constipation. He has drooping eyelids, weakness of all four limbs and weak reflexes, and his biceps reflex returns to normal after he contracts the muscle. Blood tests find antibodies against P/Q-type voltage-gated calcium channels.",
  "qs": [
   {
    "q": "What is the direct consequence of these antibodies at his neuromuscular junctions?",
    "options": [
     "Less Ca2+ enters through the DHP receptors of the T tubules, so the SR releases too little Ca2+",
     "ACh is released normally, but acetylcholinesterase breaks it down before it reaches the receptors",
     "Less Ca2+ enters the motor nerve terminal, so fewer vesicles release ACh and end plate potentials shrink",
     "ACh is released normally, but it cannot open the nicotinic receptors because they are blocked"
    ],
    "why": "In the lecture, Lambert-Eaton syndrome is an autoimmune attack on presynaptic voltage-gated Ca2+ channels. An action potential reaching the terminal normally opens these channels, and the Ca2+ entry triggers fusion of ACh vesicles. Blocking them means fewer vesicles released, a smaller end plate potential, and fibres that may not reach threshold. Why a brief contraction restores his reflex is beyond the course.",
    "notes": [
     "The DHP receptor is the L-type Ca2+ channel of the T tubule, inside the muscle fibre. His antibodies target P/Q-type channels, and the lecture places the target of Lambert-Eaton antibodies on the presynaptic terminal.",
     "The lecture states that acetylcholinesterase activity is not regulated, and his antibodies act on the nerve terminal, not on the enzyme.",
     "",
     "Antibodies blocking the nicotinic receptors define myasthenia gravis, the postsynaptic disease. His antibodies target presynaptic Ca2+ channels."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-workshop/36.webp",
      "lec": "Muscle physiology workshop",
      "n": 36
     },
     {
      "src": "files/slides/physio-muscle-workshop/34.webp",
      "lec": "Muscle physiology workshop",
      "n": 34
     },
     {
      "src": "files/slides/physio-muscle-2/07.webp",
      "lec": "Muscle physiology, part II",
      "n": 7
     },
     {
      "src": "files/slides/physio-muscle-2/68.webp",
      "lec": "Muscle physiology, part II",
      "n": 68
     },
     {
      "src": "files/slides/physio-muscle-2/11.webp",
      "lec": "Muscle physiology, part II",
      "n": 11
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Paraneoplastic Lambert-Eaton myasthenic syndrome: a diagnostic challenge",
   "j": "Viveiros L et al. BMJ Case Reports, 2023",
   "pub": "BMJ Case Reports, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9884852/"
  },
  "dx": "Lambert-Eaton syndrome, later found together with a small cell lung cancer. The link with the cancer is beyond the course."
 },
 {
  "id": "physio-v-olive-grove-twitching",
  "subject": "physio",
  "lecs": [
   "physio-muscle-workshop",
   "physio-muscle-2"
  ],
  "title": "Twitching in the olive grove",
  "stem": "An 84-year-old man is found unconscious in his field, where he had gone to spray an organophosphate pesticide on his olive plants. His pupils are constricted, his tears are running, his airways are full of secretions and his skin is wet with sweat. Fine twitching, fasciculations, is seen in his muscles, including around his mouth.",
  "qs": [
   {
    "q": "Which mechanism best explains the fasciculations in his skeletal muscles?",
    "options": [
     "The organophosphate binds nicotinic receptors itself and opens them, as a depolarizing agonist does",
     "Ryanodine receptors stay open, so Ca2+ release from the SR goes on after each action potential",
     "ACh is not broken down in the cleft, so it keeps depolarizing the end plate and firing fibres",
     "The organophosphate blocks the Na+/K+ ATPase, so the sarcolemma depolarizes and fires on its own"
    ],
    "why": "The lecture lists organophosphate insecticides among the acetylcholinesterase inhibitors. Normally the end plate potential ends when acetylcholinesterase degrades ACh into acetate and choline. With the enzyme inhibited, ACh persists in the cleft and keeps opening nicotinic receptors, so end plate potentials keep triggering action potentials and the fibres twitch.",
    "notes": [
     "The workshop lists succinylcholine, not organophosphates, as the depolarizing agonist. It classes organophosphates as acetylcholinesterase inhibitors.",
     "Uncontrolled Ca2+ release from the SR would give sustained contraction, not brief twitches driven from the end plate. Malignant hyperthermia, its classic example, is beyond the course.",
     "",
     "The Na+/K+ ATPase maintains the ionic gradients of the sarcolemma, but the workshop classes organophosphates as acetylcholinesterase inhibitors, acting in the cleft."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-workshop/36.webp",
      "lec": "Muscle physiology workshop",
      "n": 36
     },
     {
      "src": "files/slides/physio-muscle-2/08.webp",
      "lec": "Muscle physiology, part II",
      "n": 8
     },
     {
      "src": "files/slides/physio-muscle-2/07.webp",
      "lec": "Muscle physiology, part II",
      "n": 7
     },
     {
      "src": "files/slides/physio-muscle-1/27.webp",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 27
     },
     {
      "src": "files/slides/physio-muscle-2/11.webp",
      "lec": "Muscle physiology, part II",
      "n": 11
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Organophosphates pesticide poisoning: a peculiar case report",
   "j": "Faluomi M et al. Journal of Emergency and Critical Care Medicine, 2022",
   "pub": "the Journal of Emergency and Critical Care Medicine, 2022",
   "u": "https://jeccm.amegroups.org/article/view/7712/html"
  },
  "dx": "Organophosphate poisoning. Organophosphates inhibit acetylcholinesterase. His treatment with atropine and pralidoxime is beyond the course."
 },
 {
  "id": "physio-v-home-canned-beans",
  "subject": "physio",
  "lecs": [
   "physio-muscle-workshop",
   "physio-muscle-2"
  ],
  "title": "Double vision after home-canned beans",
  "stem": "A 51-year-old man ate home-canned green beans. About 48 hours later he developed nausea, dizziness, slurred speech and double vision, and his wife, who had also eaten them, had been admitted with similar symptoms a day before him. He has drooping of both eyelids, weak eye movements with double vision in all directions, difficulty speaking and swallowing and weakness of both sides of his face, with full limb strength at first. Over 3 days his pupils dilate, his tongue becomes paralysed and all four limbs become weak, and a trial of neostigmine, an acetylcholinesterase inhibitor, does not help. Botulinum toxin type A is found in his wife's serum and in the leftover beans.",
  "qs": [
   {
    "q": "Which step of neuromuscular transmission is blocked in him?",
    "options": [
     "Binding of ACh to nicotinic receptors on the motor end plate",
     "Breakdown of ACh by acetylcholinesterase in the synaptic cleft",
     "Fusion of ACh vesicles with the motor nerve terminal membrane",
     "Opening of the dihydropyridine receptors along the T tubules"
    ],
    "why": "A descending paralysis after eating beans that contained botulinum toxin is botulism. The workshop gives botulinum toxin as an inhibitor of presynaptic synaptic vesicle fusion, so ACh is not released and no end plate potential arises. An acetylcholinesterase inhibitor cannot help when there is almost no ACh in the cleft to protect.",
    "notes": [
     "Blocked nicotinic receptors are the problem in myasthenia gravis, which the lecture treats with acetylcholinesterase inhibitors, and curare blocks them too. The workshop places botulinum toxin earlier, at vesicle fusion.",
     "Blocking acetylcholinesterase leaves extra ACh in the cleft and causes twitching, as in organophosphate poisoning. Neostigmine itself blocks this enzyme and did not help him.",
     "",
     "The DHP receptor couples the action potential to SR Ca2+ release inside the fibre. The workshop places botulinum toxin at the nerve terminal, where it stops vesicle fusion."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-workshop/36.webp",
      "lec": "Muscle physiology workshop",
      "n": 36
     },
     {
      "src": "files/slides/physio-muscle-workshop/34.webp",
      "lec": "Muscle physiology workshop",
      "n": 34
     },
     {
      "src": "files/slides/physio-muscle-2/07.webp",
      "lec": "Muscle physiology, part II",
      "n": 7
     },
     {
      "src": "files/slides/physio-muscle-2/08.webp",
      "lec": "Muscle physiology, part II",
      "n": 8
     },
     {
      "src": "files/slides/physio-muscle-2/68.webp",
      "lec": "Muscle physiology, part II",
      "n": 68
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Foodborne botulism due to ingestion of home-canned green beans: two case reports",
   "j": "Hellmich D et al. Journal of Medical Case Reports, 2018",
   "pub": "the Journal of Medical Case Reports, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5755244/"
  },
  "dx": "Foodborne botulism from home-canned green beans in a married couple, with botulinum toxin type A found in the wife's serum and in the leftover beans. He needed months of ventilation and went home after 8 months with no neurological deficit. Antitoxin, which came too late to be given, is beyond the course."
 },
 {
  "id": "physio-v-pop-lifting-dumbbells",
  "subject": "physio",
  "lecs": [
   "physio-muscle-workshop"
  ],
  "title": "A pop while lifting dumbbells",
  "stem": "A 26-year-old soldier who does bodybuilding feels a pop in his left elbow while lifting dumbbells. Bruising appears at once in the front of the elbow, and he loses strength in supination and in elbow flexion. MRI a week later shows a complete rupture of the distal biceps tendon, and six weeks after the injury the tendon cannot be felt in the front of the elbow.",
  "qs": [
   {
    "q": "Which muscle is still a primary elbow flexor for him in all three forearm positions, supinated, pronated and neutral?",
    "options": [
     "Pronator teres",
     "Brachioradialis",
     "Brachialis",
     "Coracobrachialis"
    ],
    "why": "With the distal biceps tendon torn, the biceps can no longer act on the forearm, which explains the weak supination and flexion. The workshop names the brachialis as a primary mover in all three curls, the supinated biceps curl, the pronated reverse curl and the neutral hammer curl, so it still flexes his elbow whatever the forearm position.",
    "notes": [
     "The pronator teres turns the forearm into pronation. The workshop does not list it among the primary movers of any of the three curls.",
     "The workshop names the brachioradialis as a primary mover only in the neutral hammer curl. In the supinated biceps curl and the pronated reverse curl it gives only minor activity.",
     "",
     "The coracobrachialis acts at the shoulder and does not cross the elbow, which is beyond the course. The workshop does not list it among the movers of any curl."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-workshop/06.webp",
      "lec": "Muscle physiology workshop",
      "n": 6
     },
     {
      "src": "files/slides/physio-muscle-workshop/08.webp",
      "lec": "Muscle physiology workshop",
      "n": 8
     },
     {
      "src": "files/slides/physio-muscle-workshop/10.webp",
      "lec": "Muscle physiology workshop",
      "n": 10
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Chronic Distal Biceps Tendon Rupture With Allograft Reconstruction",
   "j": "Alamir MA, Alotaibi KM. Cureus, 2022",
   "pub": "Cureus, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9701534/"
  },
  "dx": "Complete rupture of the left distal biceps tendon with 8.5 cm of retraction, reconstructed with a tendon allograft two months after the injury, with full strength at three months. The reconstruction is beyond the course."
 },
 {
  "id": "physio-v-wall-at-30-km",
  "subject": "physio",
  "lecs": [
   "physio-muscle-workshop",
   "physio-muscle-2"
  ],
  "title": "Hitting the wall in a marathon",
  "stem": "A 30-year-old amateur runner feels well for the first 30 km of a marathon at a steady medium pace. Then, quite suddenly, his legs feel heavy and he can barely keep running, although his blood glucose is normal.",
  "qs": [
   {
    "q": "According to the lecture, which preparation would most likely have delayed this?",
    "options": [
     "Carbohydrate loading in the days before, to enlarge his muscle glycogen stores",
     "Heavy strength training in the months before, to enlarge his type II fibres",
     "A fat-rich diet in the days before, to raise the fatty acids his muscles can burn",
     "Creatine supplements in the days before, to enlarge his creatine phosphate stores"
    ],
    "why": "Suddenly hitting the wall late in an endurance run is, in the lecture, the result of depleted muscle glycogen stores, even though blood-borne fatty acids and glucose are still being used. The lecture states that carbohydrate loading before endurance exercise increases muscle glycogen stores and increases stamina.",
    "notes": [
     "",
     "A medium pace marathon runs mostly on type I fibres, and the lecture says strength training enlarges fibres with minimal biochemical change, so it does not delay the wall.",
     "The lecture states that fatty acids are already the predominant source of ATP as endurance exercise continues, and it places the wall at the depletion of muscle glycogen, not of fat.",
     "Creatine phosphate powers only about 10 seconds of activity at the start of exercise. It does not explain fatigue after 30 km."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-workshop/73.webp",
      "lec": "Muscle physiology workshop",
      "n": 73
     },
     {
      "src": "files/slides/physio-muscle-workshop/74.webp",
      "lec": "Muscle physiology workshop",
      "n": 74
     },
     {
      "src": "files/slides/physio-muscle-workshop/70.webp",
      "lec": "Muscle physiology workshop",
      "n": 70
     },
     {
      "src": "files/slides/physio-muscle-workshop/68.webp",
      "lec": "Muscle physiology workshop",
      "n": 68
     },
     {
      "src": "files/slides/physio-muscle-workshop/69.webp",
      "lec": "Muscle physiology workshop",
      "n": 69
     },
     {
      "src": "files/slides/physio-muscle-workshop/76.webp",
      "lec": "Muscle physiology workshop",
      "n": 76
     }
    ],
    "answer": 0
   }
  ],
  "teach": true
 }
]);
