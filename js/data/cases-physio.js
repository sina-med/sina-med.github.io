/* Physiology clinical cases, each built on a published case report (source and diagnosis shown after the last question). */
SINA.cases = (SINA.cases || []).concat([
 {
  "id": "physio-case-lems",
  "subject": "physio",
  "lecs": [
   "physio-muscle-2",
   "physio-chemical",
   "physio-muscle-workshop"
  ],
  "title": "The man who choked at dinner",
  "stem": "A man in his 70s, a heavy smoker, comes to the emergency department after choking on food. Over the past year his legs have grown steadily weaker, and in recent months he has had trouble swallowing, slurred speech and constipation. On examination he has drooping eyelids, weakness of all four limbs and weak reflexes. After he contracts his biceps, his biceps reflex comes back to normal. Repetitive stimulation of the ulnar nerve at 30 Hz makes the response of a small hand muscle grow by 225% in amplitude.",
  "source": {
   "t": "Paraneoplastic Lambert-Eaton myasthenic syndrome: a diagnostic challenge",
   "j": "Viveiros L et al. BMJ Case Reports, 2023",
   "pub": "BMJ Case Reports, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9884852/"
  },
  "dx": "Lambert-Eaton syndrome, later found together with a small cell lung cancer. The link with the cancer is beyond the course.",
  "qs": [
   {
    "q": "Blood tests find antibodies against voltage-gated Ca2+ channels. Which disease fits, and where do the antibodies act?",
    "options": [
     "Myasthenia gravis, with the antibodies acting on the postsynaptic end plate",
     "Lambert-Eaton syndrome, with the antibodies acting on the motor nerve terminal",
     "Lambert-Eaton syndrome, with the antibodies acting on the postsynaptic end plate",
     "Myasthenia gravis, with the antibodies acting on the motor nerve terminal"
    ],
    "why": "Voltage-gated Ca2+ channels sit in the axon terminal and open when the action potential arrives, letting in the Ca2+ that triggers exocytosis. The receptor of the end plate is the nicotinic receptor, a ligand-gated channel. The lecture defines Lambert-Eaton syndrome as an autoimmune attack on the presynaptic voltage-gated Ca2+ channels, and myasthenia gravis as autoimmune suppression of the postsynaptic nicotinic receptors.",
    "notes": [
     "Myasthenia gravis targets nicotinic receptors, and his antibodies are against voltage-gated Ca2+ channels, which sit in the axon terminal.",
     "",
     "The voltage-gated Ca2+ channels of the synapse are in the axon terminal. The end plate receptor is the nicotinic receptor, a ligand-gated channel.",
     "Myasthenia gravis is autoimmune suppression of the postsynaptic nicotinic receptors, not of presynaptic Ca2+ channels."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-2/68.webp",
      "lec": "Muscle physiology, part II",
      "n": 107
     },
     {
      "src": "files/slides/physio-muscle-workshop/36.webp",
      "lec": "Muscle physiology workshop",
      "n": 36
     },
     {
      "src": "files/slides/physio-chemical/13.webp",
      "lec": "Synapses and chemical communication",
      "n": 13
     },
     {
      "src": "files/slides/physio-muscle-2/09.webp",
      "lec": "Muscle physiology, part II",
      "n": 56
     }
    ],
    "answer": 1
   },
   {
    "q": "Which mechanism best explains why his reflex returns after he contracts the muscle?",
    "options": [
     "More action potentials make each action potential larger, so the terminal depolarizes more and releases more acetylcholine",
     "More action potentials let each vesicle reach more nicotinic receptors, so each vesicle gives a far larger end plate response",
     "More action potentials switch off acetylcholinesterase in the cleft, so the acetylcholine he releases stays bound for longer",
     "More action potentials open his remaining Ca2+ channels more often, so more Ca2+ enters and more acetylcholine is released"
    ],
    "why": "When an action potential reaches the terminal, voltage-gated Ca2+ channels open, Ca2+ enters, and Ca2+ triggers exocytosis of acetylcholine. His channels are partly blocked, so one impulse lets in too little Ca2+. Each extra action potential opens his remaining channels again and lets more Ca2+ in, so more acetylcholine is released and the reflex returns. The workshop names a higher action potential frequency as the physiological way to modulate the neuromuscular signal.",
    "notes": [
     "The amplitude of an action potential is constant, all-or-none. Firing more often does not make each one larger.",
     "One vesicle gives a fixed miniature end plate potential of about 0.5 mV. A larger end plate potential needs more vesicles, not a larger effect per vesicle.",
     "Acetylcholinesterase activity is not regulated. A longer stimulus needs more acetylcholine to be secreted instead.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-chemical/13.webp",
      "lec": "Synapses and chemical communication",
      "n": 13
     },
     {
      "src": "files/slides/physio-chemical/18.webp",
      "lec": "Synapses and chemical communication",
      "n": 18
     },
     {
      "src": "files/slides/physio-muscle-workshop/36.webp",
      "lec": "Muscle physiology workshop",
      "n": 36
     },
     {
      "src": "files/slides/physio-muscle-2/10.webp",
      "lec": "Muscle physiology, part II",
      "n": 57
     },
     {
      "src": "files/slides/physio-muscle-2/08.webp",
      "lec": "Muscle physiology, part II",
      "n": 55
     },
     {
      "src": "files/slides/physio-neurons/89.webp",
      "lec": "Neurons and electrical communication",
      "n": 89
     }
    ],
    "answer": 3
   },
   {
    "q": "Using what happens at his end plate, why does a single nerve impulse often fail to make the muscle fibre fire?",
    "options": [
     "The nicotinic receptors become permeable mainly to K+, so the end plate hyperpolarizes instead of reaching threshold",
     "The end plate potential is all-or-none, so when the antibodies block part of it the whole potential fails to appear",
     "Fewer vesicles are released, so fewer miniature end plate potentials sum and threshold is not reached",
     "Each vesicle holds less acetylcholine, so each miniature end plate potential falls well below 0.5 mV and the sum stays small"
    ],
    "why": "One vesicle gives a miniature end plate potential of about 0.5 mV. The full end plate potential is the sum of many vesicles. His antibodies act on the Ca2+ channels of the terminal, so each vesicle still gives its 0.5 mV, but fewer are released, the sum is small and the membrane next to the end plate does not reach threshold.",
    "notes": [
     "The largest flux through the nicotinic receptor is Ca2+ and Na+, which gives a net depolarization. His antibodies act on Ca2+ channels, not on these receptors.",
     "The end plate potential is a graded potential. It is the muscle action potential that is all-or-none.",
     "",
     "His antibodies act on the presynaptic Ca2+ channels and block vesicle exocytosis. The problem is how many vesicles are released, not what each one holds."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-2/10.webp",
      "lec": "Muscle physiology, part II",
      "n": 57
     },
     {
      "src": "files/slides/physio-muscle-2/09.webp",
      "lec": "Muscle physiology, part II",
      "n": 56
     },
     {
      "src": "files/slides/physio-muscle-2/68.webp",
      "lec": "Muscle physiology, part II",
      "n": 107
     }
    ],
    "answer": 2
   },
   {
    "q": "Why does the same disease also give him constipation?",
    "options": [
     "Acetylcholine also works in the autonomic system, where its release needs Ca2+ entry through voltage-gated channels",
     "Acetylcholine release in his gut nerves is set off by Na+ entry alone, so the constipation comes from weak abdominal muscles",
     "Autonomic nerves release norepinephrine rather than acetylcholine, so the antibodies destroy norepinephrine in his gut wall",
     "Gut smooth muscle contracts when Ca2+ binds troponin, and the antibodies block that troponin in his gut wall"
    ],
    "why": "The lecture lists acetylcholine as a transmitter at neuromuscular synapses and in the autonomic nervous system. At every chemical synapse the action potential opens voltage-gated Ca2+ channels in the terminal, and Ca2+ triggers exocytosis of the transmitter. Antibodies against those channels can therefore weaken autonomic synapses as well as the end plate. Which autonomic synapses are involved is beyond the course.",
    "notes": [
     "",
     "At a chemical synapse it is Ca2+ entering the terminal that causes transmitter release by exocytosis.",
     "The lecture lists acetylcholine as a transmitter of the autonomic nervous system, and his antibodies target Ca2+ channels, not a transmitter.",
     "Smooth muscle passes the Ca2+ signal through calmodulin to myosin light chain kinase, not through troponin."
    ],
    "slides": [
     {
      "src": "files/slides/physio-chemical/28.webp",
      "lec": "Synapses and chemical communication",
      "n": 28
     },
     {
      "src": "files/slides/physio-chemical/18.webp",
      "lec": "Synapses and chemical communication",
      "n": 18
     },
     {
      "src": "files/slides/physio-muscle-2/22.webp",
      "lec": "Muscle physiology, part II",
      "n": 69
     },
     {
      "src": "files/slides/physio-muscle-2/68.webp",
      "lec": "Muscle physiology, part II",
      "n": 107
     }
    ],
    "answer": 0
   },
   {
    "q": "He is treated with pyridostigmine, an acetylcholinesterase inhibitor, among other drugs. How can such a drug help him?",
    "options": [
     "It directly opens the voltage-gated Na+ channels of the muscle fibre, so the fibre fires without acetylcholine",
     "It blocks the nicotinic receptors for longer, so the end plate stays depolarized and the fibre keeps firing",
     "It keeps the little acetylcholine he releases in the cleft for longer, so it acts longer on the receptors",
     "It opens more Ca2+ channels in his nerve terminal, so more vesicles fuse and release acetylcholine"
    ],
    "why": "Acetylcholinesterase splits acetylcholine in the cleft, and a postsynaptic potential lasts only as long as the transmitter stays bound. Blocking the enzyme lets the little acetylcholine he releases act for longer. The lecture names this drug class as the classic treatment of myasthenia gravis. Its use in Lambert-Eaton syndrome is beyond the course. He was also given immunoglobulin and prednisone, with a satisfactory response.",
    "notes": [
     "The muscle Na+ channels open when the end plate potential brings the nearby membrane to threshold, not because of the drug.",
     "A drug that blocks the receptors is an antagonist such as curare, a muscle relaxant. Pyridostigmine inhibits the enzyme instead.",
     "",
     "The drug inhibits an enzyme of the cleft. It does not touch the presynaptic Ca2+ channels."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-2/08.webp",
      "lec": "Muscle physiology, part II",
      "n": 55
     },
     {
      "src": "files/slides/physio-chemical/34.webp",
      "lec": "Synapses and chemical communication",
      "n": 34
     },
     {
      "src": "files/slides/physio-muscle-workshop/36.webp",
      "lec": "Muscle physiology workshop",
      "n": 36
     },
     {
      "src": "files/slides/physio-muscle-2/10.webp",
      "lec": "Muscle physiology, part II",
      "n": 57
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "physio-case-mcardle",
  "subject": "physio",
  "lecs": [
   "physio-muscle-2"
  ],
  "title": "Cola-coloured urine after a goal",
  "stem": "A 23-year-old man has had muscle pain with exercise since his school years. During a 12-minute walk test he shows a second wind. Twice, after tensing his arms while cheering a goal, he developed severe muscle pain and urine the colour of cola. His creatine kinase reached 62,000 and 120,000 IU/L in these episodes, normal being below 250.",
  "source": {
   "t": "Emotionally-intense situations can result in rhabdomyolysis in McArdle disease",
   "j": "Brady S et al. BMJ Case Reports, 2014",
   "pub": "BMJ Case Reports, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4187416/"
  },
  "dx": "McArdle disease, type V glycogen storage disease, confirmed by genetic testing.",
  "qs": [
   {
    "q": "Which defect best explains his story?",
    "options": [
     "Muscle phosphofructokinase is missing, so glucose-6-phosphate builds up and blocks an intact phosphorylase",
     "Muscle glycogen phosphorylase is missing, so his fibres cannot release glucose-1-phosphate from glycogen",
     "Dystrophin is missing, so the fibres lose their integrity and slowly degenerate",
     "Autoantibodies block the presynaptic Ca2+ channels of his motor nerves, so less acetylcholine is released"
    ],
    "why": "Both glycogen storage myopathies give cramps, fatigue, myalgia and myoglobinuria with strenuous exercise. What singles out McArdle disease in the lecture is the second wind: after a brief rest, exercise tolerance improves. He describes exactly that.",
    "notes": [
     "That is Tarui disease. Its symptoms overlap, but the lecture describes the second wind for McArdle disease.",
     "",
     "A dystrophy gives progressive weakness, not pain with effort that eases after a short rest.",
     "That is Lambert-Eaton syndrome, a junction disease without cramps or dark urine."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-2/64.webp",
      "lec": "Muscle physiology, part II, 2025-2026 slides",
      "n": 64
     },
     {
      "src": "files/slides/physio-muscle-2/65.webp",
      "lec": "Muscle physiology, part II, 2025-2026 slides",
      "n": 65
     }
    ],
    "answer": 1
   },
   {
    "q": "What explains the second wind he shows on the walk test?",
    "options": [
     "Creatine phosphate is rebuilt during the rest and then powers the rest of the effort",
     "His muscle switches to blood-borne glucose and fatty acids, burned by oxidative metabolism",
     "Lactate from the cramping muscle is turned back into muscle glycogen",
     "His glycogen phosphorylase is reactivated once glucose-6-phosphate falls during the short rest"
    ],
    "why": "His fibres cannot use their own glycogen. After a short recovery, exercise tolerance improves because the muscle uses alternate substrates brought by the blood, glucose and fatty acids, through oxidative metabolism.",
    "notes": [
     "The lecture explains the second wind by blood-borne glucose and fatty acids, not by creatine phosphate.",
     "",
     "His problem is using glycogen, not making it, and lactate barely rises in him anyway.",
     "The enzyme is absent, not inhibited. Nothing can reactivate it."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-2/64.webp",
      "lec": "Muscle physiology, part II, 2025-2026 slides",
      "n": 64
     }
    ],
    "answer": 1
   },
   {
    "q": "If his forearm muscles were made to work hard, what would happen to his blood lactate, and why?",
    "options": [
     "It would rise normally, because blood glucose replaces glycogen at once in a hard effort",
     "It would rise more than normal, because his muscle depends on anaerobic glycolysis",
     "It would fall, because his muscle oxidizes lactate faster than normal",
     "It would barely rise, because glycogen cannot feed glycolysis on to pyruvate and lactate"
    ],
    "why": "In a hard effort the muscle breaks down its glycogen by glycolysis to lactate. Without phosphorylase the glycogen stays locked, the rate of glycolysis falls and lactate does not rise. The lecture gives the missing lactate rise as a feature of McArdle disease.",
    "notes": [
     "Blood-borne fuels take over only after a period of recovery, the second wind.",
     "His glycolysis is slowed, so he makes less lactate, not more.",
     "Nothing in the lecture suggests faster lactate oxidation.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-2/64.webp",
      "lec": "Muscle physiology, part II, 2025-2026 slides",
      "n": 64
     },
     {
      "src": "files/slides/physio-muscle-2/63.webp",
      "lec": "Muscle physiology, part II, 2025-2026 slides",
      "n": 63
     }
    ],
    "answer": 3
   },
   {
    "q": "Which advice matches the lecture's treatment for his disease?",
    "options": [
     "Eat a high-fat meal before exercise so that his glycogen is spared",
     "Take sucrose before exercise and do gentle aerobic exercise",
     "Do heavy weight training so that his muscles store more glycogen",
     "Rest completely during attacks and avoid aerobic exercise between them"
    ],
    "why": "The lecture's table gives sucrose before exercise and gentle aerobic exercise for McArdle disease. Sugar in the blood offers a fuel that does not need muscle phosphorylase, and gentle aerobic work relies on oxidative metabolism. His attacks came after tensing his arms while cheering.",
    "notes": [
     "The lecture names sucrose, a fuel ready to use, not fat.",
     "",
     "His glycogen is normal or increased. The problem is reaching it, and intense effort is what triggers attacks.",
     "The lecture advises gentle aerobic exercise for McArdle disease, not avoiding it."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-2/66.webp",
      "lec": "Muscle physiology, part II, 2025-2026 slides",
      "n": 66
     }
    ],
    "answer": 1
   }
  ]
 },
 {
  "id": "physio-case-organophosphate",
  "subject": "physio",
  "lecs": [
   "physio-chemical",
   "physio-muscle-workshop",
   "physio-muscle-2"
  ],
  "title": "Found unconscious in the olive grove",
  "stem": "An 84-year-old man is found unconscious in his field after spraying an organophosphate pesticide on his olive plants. In the emergency department his pupils are pinpoint. Tears are running, his airways are full of secretions and narrowed, his skin is wet with sweat and he is incontinent of urine. He has muscle fasciculations, including around his mouth. Over the next day his heart slows to an extreme bradycardia.",
  "source": {
   "t": "Organophosphates pesticide poisoning: a peculiar case report",
   "j": "Faluomi M et al. Journal of Emergency and Critical Care Medicine, 2022",
   "pub": "the Journal of Emergency and Critical Care Medicine, 2022",
   "u": "https://jeccm.amegroups.org/article/view/7712/html"
  },
  "dx": "Organophosphate poisoning, an acetylcholinesterase inhibitor. His treatment with atropine and pralidoxime is beyond the course.",
  "qs": [
   {
    "q": "Which mechanism best explains why acetylcholine keeps acting at his synapses?",
    "options": [
     "The enzyme that splits acetylcholine in the cleft is inhibited, so acetylcholine stays bound and the potentials go on",
     "His presynaptic Ca2+ channels are held open, so more vesicles fuse and more acetylcholine floods the cleft",
     "The reuptake of acetylcholine into the nerve terminal is blocked, so acetylcholine stays bound and the potentials go on",
     "The pesticide binds the nicotinic receptors itself and opens them, so they stay open without acetylcholine"
    ],
    "why": "A graded postsynaptic potential continues as long as the transmitter is bound, so the transmitter must be removed. For acetylcholine the main route is acetylcholinesterase in the cleft, which splits it into acetate and choline. The workshop lists organophosphates and nerve agents such as sarin as acetylcholinesterase inhibitors.",
    "notes": [
     "",
     "The workshop lists organophosphates as acetylcholinesterase inhibitors. They act on the enzyme, not on release.",
     "The lecture names acetylcholinesterase in the cleft as the route that ends the acetylcholine signal, and organophosphates inhibit that enzyme.",
     "That describes a receptor agonist, like succinylcholine. The workshop lists organophosphates as enzyme inhibitors."
    ],
    "slides": [
     {
      "src": "files/slides/physio-chemical/34.webp",
      "lec": "Synapses and chemical communication",
      "n": 34
     },
     {
      "src": "files/slides/physio-chemical/36.webp",
      "lec": "Synapses and chemical communication",
      "n": 36
     },
     {
      "src": "files/slides/physio-muscle-workshop/36.webp",
      "lec": "Muscle physiology workshop",
      "n": 36
     }
    ],
    "answer": 0
   },
   {
    "q": "The same excess of acetylcholine makes his skeletal muscles twitch but slows his heart. Which statement best explains this?",
    "options": [
     "The receptor decides: nicotinic receptors let acetylcholine excite skeletal muscle and muscarinic ones let it inhibit the heart",
     "The receptor decides: muscarinic receptors let acetylcholine excite skeletal muscle and nicotinic ones let it inhibit the heart",
     "The dose decides: acetylcholine excites tissues at low concentration and inhibits them at high concentration, whatever the receptor",
     "The muscle type decides: acetylcholine excites striated skeletal muscle but inhibits cardiac muscle, whatever receptor it carries"
    ],
    "why": "Some transmitters are excitatory in one place and inhibitory in another. The lecture uses acetylcholine as its example: excitatory at the neuromuscular junction through nicotinic receptors, inhibitory in cardiac muscle through muscarinic receptors. What decides the effect is the receptor of the target cell.",
    "notes": [
     "",
     "The lecture puts it the other way round: nicotinic receptors at the neuromuscular junction, muscarinic receptors in cardiac muscle.",
     "The lecture says whether a transmitter excites or inhibits is determined by the receptor type of the target cell, not by its concentration.",
     "The lecture says the effect is determined by the receptor type of the target cell, not by the kind of muscle."
    ],
    "slides": [
     {
      "src": "files/slides/physio-chemical/30.webp",
      "lec": "Synapses and chemical communication",
      "n": 30
     }
    ],
    "answer": 0
   },
   {
    "q": "His nerve terminals keep releasing acetylcholine throughout the poisoning. How does a terminal normally remake acetylcholine after it has been used?",
    "options": [
     "Choline is taken up by the muscle fibre and joined to acetyl-CoA by choline acetyltransferase there",
     "Acetate is pumped back into the terminal and joined to choline by acetylcholinesterase in reverse",
     "Whole acetylcholine is pumped back into the terminal and stored again in new vesicles",
     "Choline is pumped back into the terminal and joined to acetyl-CoA by choline acetyltransferase"
    ],
    "why": "Acetylcholinesterase splits acetylcholine into acetate and choline. Choline is then actively transported back into the presynaptic terminal and used to reform acetylcholine with choline acetyltransferase: choline plus acetyl-CoA gives acetylcholine.",
    "notes": [
     "Choline goes back into the presynaptic terminal, which is where acetylcholine is made.",
     "The lecture says choline, not acetate, is carried back, and the enzyme that remakes acetylcholine is choline acetyltransferase.",
     "Acetylcholine is split in the cleft by acetylcholinesterase. What returns to the terminal is choline.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-chemical/36.webp",
      "lec": "Synapses and chemical communication",
      "n": 36
     }
    ],
    "answer": 3
   },
   {
    "q": "Which statement about acetylcholinesterase at his end plates is correct?",
    "options": [
     "It sits inside the nerve terminal, where it splits acetylcholine before the vesicles release it",
     "Its activity rises when the muscle needs a longer contraction, so less acetylcholine has to be released",
     "It turns acetylcholine into acetate and choline, which still excite the receptor",
     "It is fixed to the end plate membrane facing the cleft, and its activity is not regulated"
    ],
    "why": "Acetylcholinesterase is bound to the end plate membrane facing the cleft and rapidly splits acetylcholine into acetate and choline, which have no activity. Its activity is not regulated, so a muscle that needs longer stimulation must release more acetylcholine.",
    "notes": [
     "It is found in the synaptic cleft, bound to the end plate side, and acts on acetylcholine after release.",
     "The enzyme is not regulated. A longer stimulus needs more acetylcholine to be secreted instead.",
     "Acetate and choline have no physiological activity.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-2/08.webp",
      "lec": "Muscle physiology, part II",
      "n": 55
     },
     {
      "src": "files/slides/physio-chemical/36.webp",
      "lec": "Synapses and chemical communication",
      "n": 36
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "physio-case-tetanus",
  "subject": "physio",
  "lecs": [
   "physio-chemical",
   "physio-muscle-workshop",
   "physio-myotatic"
  ],
  "title": "A disc grinder and a locked jaw",
  "stem": "A 63-year-old man from a rural area cuts his right knee with a disc grinder, and the wound is sutured at a local clinic. His tetanus vaccination is incomplete. One week after the injury he comes to hospital unable to open his mouth, his face is fixed in a forced grin, his neck is rigid and his abdominal muscles are hard. Spasms arch his back. He is fully oriented and his sensation is normal.",
  "source": {
   "t": "Generalized Tetanus in an Adult Patient",
   "j": "Castaneda K et al. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10561902/"
  },
  "dx": "Generalized tetanus from Clostridium tetani, grown from his blood. His intensive care course is beyond the course.",
  "qs": [
   {
    "q": "Which mechanism best explains his rigidity and spasms?",
    "options": [
     "The toxin makes excitatory neurons release more glutamate, so his motor neurons are overdriven",
     "The toxin opens the nicotinic receptors of his end plates directly, so his muscle fibres stay depolarized",
     "The toxin inhibits acetylcholinesterase, so acetylcholine stays in the cleft of his end plates",
     "The toxin stops inhibitory neurons from releasing GABA, so his motor neurons lose their inhibition"
    ],
    "why": "The lecture gives tetanus toxin as a drug-and-disease example: it prevents GABA release from inhibitory neurons, which causes uncontrolled muscle spasms, too much excitation, and lock jaw. GABA is the main inhibitory transmitter. Without it the motor neurons keep firing.",
    "notes": [
     "The lecture says tetanus toxin prevents release of GABA, the inhibitory transmitter, not that it boosts glutamate.",
     "Opening the receptors directly is how a receptor agonist such as succinylcholine acts. The lecture says tetanus toxin prevents GABA release.",
     "That is the mechanism of organophosphates and nerve agents, not of tetanus toxin.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-chemical/38.webp",
      "lec": "Synapses and chemical communication",
      "n": 38
     },
     {
      "src": "files/slides/physio-chemical/30.webp",
      "lec": "Synapses and chemical communication",
      "n": 30
     },
     {
      "src": "files/slides/physio-muscle-workshop/36.webp",
      "lec": "Muscle physiology workshop",
      "n": 36
     }
    ],
    "answer": 3
   },
   {
    "q": "At an inhibitory synapse on one of his motor neurons, what does the missing transmitter normally do?",
    "options": [
     "It triggers an all-or-none action potential in the motor neuron, which then blocks any further firing",
     "It closes the Ca2+ channels of the motor neuron's own terminal, so that cell releases less transmitter",
     "It opens channels that let Cl- in, so the membrane hyperpolarizes and fires fewer action potentials",
     "It opens channels that let Na+ flow in, so the membrane depolarizes and fires many more action potentials"
    ],
    "why": "If the receptor lets negative ions such as Cl- flow in, the postsynaptic potential is an IPSP: the membrane hyperpolarizes and fires fewer action potentials. Without GABA his motor neurons lose these IPSPs.",
    "notes": [
     "A postsynaptic potential is a graded potential, not an all-or-none action potential.",
     "An IPSP is negative ions flowing into the postsynaptic membrane. It acts on that membrane, not on the cell's own release.",
     "",
     "Na+ entry is an EPSP, the excitatory kind, which increases depolarization."
    ],
    "slides": [
     {
      "src": "files/slides/physio-chemical/20.webp",
      "lec": "Synapses and chemical communication",
      "n": 20
     },
     {
      "src": "files/slides/physio-chemical/26.webp",
      "lec": "Synapses and chemical communication",
      "n": 26
     },
     {
      "src": "files/slides/physio-chemical/18.webp",
      "lec": "Synapses and chemical communication",
      "n": 18
     },
     {
      "src": "files/slides/physio-neurons/89.webp",
      "lec": "Neurons and electrical communication",
      "n": 89
     }
    ],
    "answer": 2
   },
   {
    "q": "His jaw is locked and spasms arch his back. What normally lets one muscle relax while its antagonist contracts?",
    "options": [
     "An inhibitory interneuron in the cord damps the antagonist, and his toxin silences this inhibition",
     "The motor cortex sends a separate relaxing command to each antagonist, and his toxin blocks that command",
     "The antagonist relaxes passively because muscle can only pull, so his toxin cannot change that relaxation",
     "The antagonist runs out of ATP while the agonist works, so it relaxes until the agonist stops"
    ],
    "why": "In the myotatic reflex the stretched agonist contracts while its antagonist relaxes at the same time. The relaxation comes through an inhibitory interneuron in the cord, reciprocal inhibition. Without inhibitory transmitter, this relaxation of the antagonist is lost. How this produces his exact pattern of spasms is beyond the course.",
    "notes": [
     "",
     "Reciprocal inhibition is part of the spinal reflex circuit, not a separate cortical command.",
     "Muscle only pulls, but the antagonist relaxes because its motor neurons are actively inhibited, and that inhibition is what his toxin removes.",
     "Without ATP the cross-bridges cannot detach, which gives rigor, not relaxation."
    ],
    "slides": [
     {
      "src": "files/slides/physio-myotatic/48.webp",
      "lec": "The myotatic reflexes",
      "n": 48
     },
     {
      "src": "files/slides/physio-myotatic/09.webp",
      "lec": "The myotatic reflexes",
      "n": 9
     },
     {
      "src": "files/slides/physio-muscle-2/53.webp",
      "lec": "Muscle physiology, part II",
      "n": 98
     }
    ],
    "answer": 0
   },
   {
    "q": "Each of his motor neurons receives excitatory and inhibitory inputs at the same time. How does the neuron normally combine them?",
    "options": [
     "Inhibitory inputs act only after the neuron fires, by cutting each action potential short partway down the axon",
     "The first input to arrive wins, and every later input is ignored until the neuron has fired its action potential",
     "EPSPs and IPSPs are summed and can cancel each other, and the neuron fires when the sum reaches threshold",
     "EPSPs and IPSPs travel separately down the axon, and the muscle fibre adds them up at the end plate"
    ],
    "why": "In spatial summation several presynaptic neurons stimulate the postsynaptic neuron at the same time, and IPSPs and EPSPs are summed and can cancel each other out. An action potential arises at the trigger zone of the axon hillock when the sum reaches threshold. With no GABA, the IPSPs are missing from the sum and excitation wins.",
    "notes": [
     "An action potential is all-or-none with a constant amplitude. Inhibition acts on the graded potentials before firing.",
     "Inputs arriving at the same time are summed together, not handled one at a time.",
     "",
     "Graded potentials are localized, not propagated. Only action potentials travel down the axon."
    ],
    "slides": [
     {
      "src": "files/slides/physio-chemical/26.webp",
      "lec": "Synapses and chemical communication",
      "n": 26
     },
     {
      "src": "files/slides/physio-neurons/89.webp",
      "lec": "Neurons and electrical communication",
      "n": 89
     },
     {
      "src": "files/slides/physio-neurons/77.webp",
      "lec": "Neurons and electrical communication",
      "n": 77
     },
     {
      "src": "files/slides/physio-chemical/38.webp",
      "lec": "Synapses and chemical communication",
      "n": 38
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "physio-case-ino",
  "subject": "physio",
  "lecs": [
   "physio-vestibular",
   "physio-neurons"
  ],
  "title": "A teacher whose eyes move oddly",
  "stem": "A 26-year-old teacher has had a week of blurred vision and poor depth perception, worst when she glances left or right while driving. Her students say her eyes are moving oddly. When she looks to the right, her left eye cannot move inward past the midline and her right eye moves outward slowly. When she looks to the left, her right eye cannot move inward past the midline and her left eye moves outward slowly.",
  "source": {
   "t": "Young woman with blurry vision",
   "j": "DiTullio C et al. JACEP Open, 2021",
   "pub": "JACEP Open, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7819349/"
  },
  "dx": "Bilateral internuclear ophthalmoplegia from a demyelinating lesion, the first sign of multiple sclerosis. Her steroid treatment is beyond the course.",
  "qs": [
   {
    "q": "Which pathway links the nuclei that must work together for both eyes to turn the same way?",
    "options": [
     "The lateral corticospinal tract, which carries a voluntary command to the oculomotor, trochlear and abducens nuclei",
     "The medial longitudinal fasciculus, linking the vestibular nuclei with the oculomotor, trochlear and abducens nuclei",
     "The optic tract, which carries the gaze command from the retina to the oculomotor, trochlear and abducens nuclei",
     "The vestibulospinal tract, which links the vestibular nuclei with the oculomotor, trochlear and abducens nuclei"
    ],
    "why": "Gaze is held steady chiefly through the medial longitudinal fasciculus, which connects the vestibular nuclear complex with the oculomotor, trochlear and abducens nuclei and with upper spinal motor neurons.",
    "notes": [
     "The lecture names the medial longitudinal fasciculus as the link between these nuclei. The corticospinal tract runs to spinal motor neurons.",
     "",
     "The lecture names the medial longitudinal fasciculus as the link between these nuclei. The optic tract carries vision, not commands to eye muscle nuclei.",
     "The vestibulospinal tracts run down to the spinal cord. The link to the eye muscle nuclei is the medial longitudinal fasciculus."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vestibular/23.webp",
      "lec": "The vestibular system",
      "n": 23
     }
    ],
    "answer": 1
   },
   {
    "q": "Each eye fails to move inward on gaze to the other side, while moving outward is still possible. Where is the lesion?",
    "options": [
     "In the optic chiasm where the optic nerves cross",
     "In the right oculomotor nerve near its nucleus",
     "In both medial longitudinal fasciculi",
     "In both abducens nerves near the brainstem"
    ],
    "why": "A lesion of the medial longitudinal fasciculus slows or abolishes adduction of the eye on the same side, usually with nystagmus of the abducting eye. Both of her eyes fail to adduct, each on gaze to the opposite side, so both fasciculi are affected.",
    "notes": [
     "The chiasm carries vision, not eye movement commands. The lecture ties this picture to the medial longitudinal fasciculus.",
     "One nerve on the right could not explain why both eyes fail to adduct. The lecture ties this picture to the medial longitudinal fasciculus.",
     "",
     "Her eyes still move outward. Her picture, failed adduction with a slow abducting eye, is the one the lecture gives for a medial longitudinal fasciculus lesion."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vestibular/24.webp",
      "lec": "The vestibular system",
      "n": 24
     }
    ],
    "answer": 2
   },
   {
    "q": "Why can multiple sclerosis produce this picture?",
    "options": [
     "It destroys the extraocular muscles themselves, so the eyes can no longer turn inward on side gaze",
     "It blocks the nicotinic receptors of her eye muscles, so the end plates no longer respond to acetylcholine",
     "It demyelinates the peripheral cranial nerves, so the nerves to her eye muscles can fail to conduct",
     "It demyelinates central nervous system axons, so the axons of the medial longitudinal fasciculus can fail"
    ],
    "why": "The lecture states that multiple sclerosis demyelinates central nervous system axons and can cause internuclear ophthalmoplegia when the axons of the medial longitudinal fasciculus are demyelinated. Myelin insulates the axon, and without it conduction slows or fails.",
    "notes": [
     "Each eye still moves outward, so the muscles work. The lecture explains her picture by demyelination of the medial longitudinal fasciculus.",
     "Autoimmune suppression of nicotinic receptors is myasthenia gravis, a neuromuscular junction disease.",
     "The lecture says multiple sclerosis demyelinates axons of the central nervous system.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-vestibular/24.webp",
      "lec": "The vestibular system",
      "n": 24
     },
     {
      "src": "files/slides/physio-neurons/26.webp",
      "lec": "Neurons and electrical communication",
      "n": 26
     },
     {
      "src": "files/slides/physio-muscle-2/68.webp",
      "lec": "Muscle physiology, part II",
      "n": 107
     }
    ],
    "answer": 3
   },
   {
    "q": "Which findings does the lecture link to internuclear ophthalmoplegia from multiple sclerosis?",
    "options": [
     "A drooping eyelid",
     "Double vision",
     "Loss of the pupillary light reflex",
     "Nystagmus of the abducting eye"
    ],
    "why": "The lecture describes the syndrome as slowed or absent adduction with nystagmus of the abducting eye, presenting with pathologic nystagmus and diplopia. Her poor depth perception fits eyes that no longer move together.",
    "notes": [
     "A drooping eyelid points to the oculomotor nerve, not the medial longitudinal fasciculus.",
     "",
     "The pupillary light reflex runs through the oculomotor nerve and is not part of this syndrome.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-vestibular/24.webp",
      "lec": "The vestibular system",
      "n": 24
     }
    ],
    "answers": [
     1,
     3
    ],
    "multi": true
   }
  ]
 },
 {
  "id": "physio-case-leptin",
  "subject": "physio",
  "lecs": [
   "physio-bioen-revision"
  ],
  "title": "A girl who is always hungry",
  "stem": "A 9-year-old girl of Pakistani origin weighs 94.4 kg, above the 99.9th percentile for her age. She and her cousin both have severe obesity with an insatiable appetite. Their serum leptin is undetectable, and both carry the same mutation on both copies of the leptin gene. Her fasting plasma insulin is 41 µU/ml, normal being 5 to 20, with a normal fasting glucose.",
  "source": {
   "t": "Effects of recombinant leptin therapy in a child with congenital leptin deficiency",
   "j": "Farooqi IS et al. New England Journal of Medicine, 1999",
   "pub": "the New England Journal of Medicine, 1999",
   "u": "https://pubmed.ncbi.nlm.nih.gov/10486419/"
  },
  "dx": "Congenital leptin deficiency from an ob gene mutation. Daily recombinant leptin cut her appetite and her fat mass.",
  "qs": [
   {
    "q": "Why is she always hungry?",
    "options": [
     "Her fat makes too much leptin, and the excess drives her hunger",
     "Her insulin is too low, so her hypothalamus gets no long-term index of her fat stores",
     "With no leptin from her fat, her hypothalamus gets no long-term satiety signal",
     "With no ghrelin from her stomach, her hypothalamus gets no short-term satiety signal"
    ],
    "why": "In the ob/ob picture, no leptin means no satiety, so the animal is always hungry. Leptin is a long-term regulator from fat that signals satiety to the hypothalamus. Her mutation removes the hormone itself.",
    "notes": [
     "Her leptin is undetectable. Lack of leptin is what leaves the ob/ob animal always hungry.",
     "Her fasting insulin is high, not low, and insulin has a weaker effect on appetite than leptin.",
     "",
     "Ghrelin is a short-term hunger signal, not a satiety signal. Nothing in her case points to ghrelin."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-revision/05.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 5
     },
     {
      "src": "files/slides/physio-bioen-revision/04.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 4
     },
     {
      "src": "files/slides/physio-bioen-revision/14.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 14
     }
    ],
    "answer": 2
   },
   {
    "q": "Which treatment should work for her, and why?",
    "options": [
     "Recombinant leptin, because only the hormone is missing and the rest of her system works",
     "A drug to speed leptin transport into the brain, because her leptin cannot reach the hypothalamus",
     "A leptin receptor blocker, because her hypothalamus would then stop sensing her fat stores",
     "Insulin injections, because insulin also acts in her brain as an index of the body's fat stores"
    ],
    "why": "The lecture shows a child with an ob gene mutation before and after recombinant leptin, with a dramatic fall in weight. Replacement works because the rest of the leptin system is intact. It would not help when the problem is an abnormal transporter for leptin or an abnormal receptor.",
    "notes": [
     "",
     "An abnormal leptin transporter is a different cause of obesity. She has no leptin to transport, as her level is undetectable.",
     "Leptin acting on Ob-R lowers appetite. Blocking the receptors would remove satiety even further.",
     "Her insulin is already high, and insulin has a weaker effect on appetite than leptin."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-revision/06.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 6
     },
     {
      "src": "files/slides/physio-bioen-revision/10.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 10
     },
     {
      "src": "files/slides/physio-bioen-revision/08.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 8
     },
     {
      "src": "files/slides/physio-bioen-revision/14.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 14
     }
    ],
    "answer": 0
   },
   {
    "q": "Her insulin is high. Which statement from the lecture helps explain this?",
    "options": [
     "Insulin normally blocks leptin secretion, which is why her leptin is undetectable",
     "Leptin normally inhibits insulin secretion by the beta cells, and she has no leptin",
     "Insulin is the main long-term satiety signal, so it rises to take over whenever leptin is absent",
     "Leptin normally stimulates insulin secretion, so her insulin rises to replace the missing leptin"
    ],
    "why": "In healthy people leptin inhibits insulin biosynthesis and secretion from pancreatic beta cells, while insulin stimulates leptin secretion from fat. With no leptin, that brake on the beta cells is gone.",
    "notes": [
     "The lecture says insulin stimulates leptin secretion, and her leptin is missing because of her gene.",
     "",
     "Insulin works like leptin as an index of fat stores, but with a weaker effect on appetite.",
     "The lecture gives the opposite: leptin inhibits insulin secretion."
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
     }
    ],
    "answer": 1
   },
   {
    "q": "Which change in her hypothalamus fits the missing satiety signal?",
    "options": [
     "Agouti-related peptide acting as a satiety signal on the paraventricular nucleus, so its loss makes her hungry",
     "Less neuropeptide Y acting in her hypothalamus, so the satiety side loses its main signal",
     "Less alpha-MSH acting on the melanocortin receptors of the paraventricular nucleus, so hunger signals win",
     "More alpha-MSH acting on the melanocortin receptors of the paraventricular nucleus, so hunger signals win"
    ],
    "why": "The lecture's hypothalamic map puts satiety on the alpha-MSH side, from proopiomelanocortin neurons acting on the melanocortin-3 and -4 receptors of the paraventricular nucleus. Hunger comes from neuropeptide Y and agouti-related peptide. Without the satiety signal, the hunger side wins.",
    "notes": [
     "Agouti-related peptide is on the hunger side of the lecture's map, not a satiety signal.",
     "Neuropeptide Y is a hunger signal, not a satiety signal.",
     "",
     "Alpha-MSH is a satiety signal. More of it would reduce hunger."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-revision/12.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 12
     },
     {
      "src": "files/slides/physio-bioen-revision/13.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 13
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "physio-case-aki",
  "subject": "physio",
  "lecs": [
   "physio-renal-gfr-reg",
   "physio-renal-gfr",
   "physio-renal-acidbase"
  ],
  "title": "Kidneys after a hip replacement",
  "stem": "A 46-year-old man with high blood pressure and mild chronic kidney disease takes lisinopril, an ACE inhibitor, and hydrochlorothiazide, a diuretic. Before an elective hip replacement he is given celecoxib, an anti-inflammatory drug. Around the operation his blood pressure falls and he becomes anaemic. Within 36 hours his creatinine rises from 1.21 to 2.58 mg/dL, his urine output falls and he develops a metabolic acidosis.",
  "source": {
   "t": "\"Quadruple whammy\": a preventable newly described syndrome of post-operative AKI in CKD II and CKD III patients on combination \"triple whammy\" medications. A Mayo Clinic Health System, Eau Claire, Wisconsin experience",
   "j": "Onuigbo MA, Agbasi N. Nigerian Journal of Clinical Practice, 2014, case II",
   "pub": "the Nigerian Journal of Clinical Practice, 2014",
   "u": "https://ajol.info/index.php/njcp/article/view/108671"
  },
  "dx": "Acute kidney injury after surgery in a patient taking an ACE inhibitor, a diuretic and an anti-inflammatory drug, a combination known as the triple whammy. How anti-inflammatory drugs limit afferent dilation is beyond the course. His kidney function recovered within a month.",
  "qs": [
   {
    "q": "When his arterial pressure falls, how does the myogenic mechanism try to protect his GFR?",
    "options": [
     "His afferent arterioles dilate, so blood enters the glomerulus more easily and filtration stays stable",
     "His efferent arterioles dilate, so blood leaves the glomerulus more quickly and filtration stays stable",
     "It does nothing, because only nerves and hormones can adjust the filtration of his glomeruli",
     "His afferent arterioles constrict, so pressure is held up inside the glomerulus and filtration stays stable"
    ],
    "why": "The myogenic mechanism, the Bayliss effect, rests on smooth muscle contracting when stretched. When arterial pressure falls, the afferent arteriole is stretched less and dilates, so flow into the glomerulus and filtration stay similar.",
    "notes": [
     "",
     "The myogenic mechanism acts on the afferent arteriole. Efferent constriction is what raises GFR at low pressure, so dilation would lower it.",
     "Autoregulation is the kidney adjusting its own GFR without nervous or hormonal control.",
     "When arterial pressure falls, the lecture says the afferent arteriole dilates. Constriction is the response to a rise in pressure."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-gfr-reg/07.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 7
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/04.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 4
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/03.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 3
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/25.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 25
     }
    ],
    "answer": 0
   },
   {
    "q": "Why does lisinopril leave his GFR at the mercy of his blood pressure?",
    "options": [
     "It stops his macula densa from sensing NaCl, so his afferent arterioles cannot relax when GFR falls",
     "It raises angiotensin II, which dilates his efferent arterioles, so GFR falls further at low pressure",
     "It blocks angiotensin II formation, so his efferent arterioles cannot constrict to hold GFR up at low pressure",
     "It constricts his afferent arterioles directly, so less blood can reach his glomeruli when his pressure is low"
    ],
    "why": "Angiotensin-converting enzyme turns angiotensin I into angiotensin II. Angiotensin II constricts the efferent arteriole, which raises GFR despite low blood pressure. An ACE inhibitor removes that rescue just when his pressure falls.",
    "notes": [
     "An ACE inhibitor blocks the enzyme that turns angiotensin I into angiotensin II. It does not act on the macula densa.",
     "An ACE inhibitor lowers angiotensin II, and angiotensin II constricts the efferent arteriole.",
     "",
     "An ACE inhibitor blocks the enzyme that turns angiotensin I into angiotensin II. It acts on the hormone pathway, not on the afferent arteriole."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-gfr-reg/20.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 20
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/25.webp",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 25
     }
    ],
    "answer": 2
   },
   {
    "q": "Using the forces of filtration, why does a fall in glomerular blood pressure cut his GFR so sharply?",
    "options": [
     "Kf falls when blood pressure falls, so the barrier lets less filtrate through and the GFR falls",
     "Colloid osmotic pressure is the force pushing filtrate out, so a fall in it shrinks the net filtration pressure",
     "Blood hydrostatic pressure is the force pushing filtrate out, so its fall shrinks the net filtration pressure",
     "Capsular hydrostatic pressure rises when blood pressure falls, so it opposes filtration much more strongly"
    ],
    "why": "GFR equals net filtration pressure times the filtration coefficient. The blood hydrostatic pressure in the glomerulus favours filtration, while the colloid osmotic pressure and the capsular hydrostatic pressure oppose it. Because the net pressure is the small difference between them, a modest fall in glomerular blood pressure removes a large part of it.",
    "notes": [
     "Kf depends on the permeability and surface area of the filtration barrier, not on blood pressure.",
     "Colloid osmotic pressure opposes filtration. It is subtracted from the blood hydrostatic pressure.",
     "",
     "Nothing in his story raises capsular pressure. Low blood pressure lowers the blood hydrostatic pressure instead."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-gfr/14.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 14
     },
     {
      "src": "files/slides/physio-renal-gfr/16.webp",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 16
     }
    ],
    "answer": 2
   },
   {
    "q": "Why does his falling kidney function leave him with a metabolic acidosis?",
    "options": [
     "His kidneys secrete less H+ and reabsorb less HCO3-, and only kidneys remove non-carbonic acids",
     "His kidneys secrete more H+ and reabsorb more HCO3-, so his blood ends up more acidic",
     "His bicarbonate buffer turns the H+ it binds into a strong acid, which then builds up in his blood",
     "His lungs remove less CO2, and the lungs are the only route out of the body for acids other than carbonic acid"
    ],
    "why": "Kidneys keep blood pH by secreting H+, and H+ secretion goes together with HCO3- reabsorption. Renal excretion is the slowest mechanism but the only way to remove acids other than carbonic acid. With little filtration and tubular work, these acids build up.",
    "notes": [
     "",
     "More H+ secretion with more HCO3- reabsorption alkalinizes the blood, and his failing kidneys do less, not more.",
     "A buffer binds H+ temporarily until it can be excreted. It does not create strong acid.",
     "Nothing in his story affects breathing, and the lecture says kidney excretion is the only way to eliminate acids other than carbonic acid."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-acidbase/15.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 15
     },
     {
      "src": "files/slides/physio-renal-acidbase/20.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 20
     },
     {
      "src": "files/slides/physio-renal-acidbase/10.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 10
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "physio-case-earache",
  "subject": "physio",
  "lecs": [
   "physio-pain"
  ],
  "title": "Both ears hurt at breakfast",
  "stem": "A 47-year-old man with high blood pressure and coronary artery disease, who had two earlier heart attacks treated with stents, wakes and, as he is about to eat breakfast, develops sudden pain in both ears that lasts 30 to 45 minutes. He has no chest, jaw or arm pain, no breathlessness, no nausea and no sweating. His ear examination is normal. His troponin rises over the next day, and angiography shows narrowed branches of a coronary artery. After stenting, the ear pain goes.",
  "source": {
   "t": "Myocardial Infarction Presenting as Ear Fullness and Pain",
   "j": "Ugalde I et al. Journal of Investigative Medicine High Impact Case Reports, 2018",
   "pub": "the Journal of Investigative Medicine High Impact Case Reports, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5846929/"
  },
  "dx": "A heart attack felt as ear pain. The authors suggest the vagus nerve as the route. The exact pathway to the ear is beyond the course.",
  "qs": [
   {
    "q": "Which mechanism best explains why heart ischaemia was felt in a place far from the heart?",
    "options": [
     "The ischaemic heart releases pain substances that circulate in the blood and excite the pain receptors of his ears",
     "Heart pain fibres leave the heart and run to the ears inside skin nerves, so the pain really starts in the ear itself",
     "Heart ischaemia makes the ear vessels narrow as well, so the ears become ischaemic and hurt on their own",
     "Heart pain fibres synapse on the same cord neurons as skin pain fibres, so the brain reads the pain as surface pain"
    ],
    "why": "Branches of visceral pain fibres synapse in the cord on the same second-order neurons that receive pain from the skin. Signals from the viscera then run through neurons that normally carry skin pain, and the person feels the pain in the surface area. This is the convergence-projection theory.",
    "notes": [
     "The lecture explains referred pain by shared second-order neurons, not by substances carried in the blood.",
     "The fibres do not travel to the referred area. The mixing happens in the spinal cord, on shared second-order neurons.",
     "His ear examination was normal, and the lecture explains pain felt far from the organ by shared second-order neurons.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-pain/40.webp",
      "lec": "Physiology of pain",
      "n": 40
     },
     {
      "src": "files/slides/physio-pain/39.webp",
      "lec": "Physiology of pain",
      "n": 39
     }
    ],
    "answer": 3
   },
   {
    "q": "Which description of visceral pain in the lecture fits his story?",
    "options": [
     "Fast and pricking, carried by the A-delta fibres of fast pain",
     "Sharp and precisely localized, like the pain of a cut in the skin",
     "Rarely caused by ischaemia, which mostly gives pain in the skin",
     "Less sharp and poorly localized, often referred elsewhere"
    ],
    "why": "Visceral pain is less sharp and poorly localized, is often accompanied by nausea, sweating and blood pressure changes, and often radiates or is referred to other areas. Ischaemia is one of its common causes.",
    "notes": [
     "A-delta fibres carry fast pain, which is sharp and pricking and not felt in deeper tissues. Visceral pain is less sharp.",
     "That describes fast pain, felt when the skin is cut. Fast sharp pain is not felt in deeper tissues.",
     "Ischaemia is listed among the common causes of visceral pain.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-pain/42.webp",
      "lec": "Physiology of pain",
      "n": 42
     },
     {
      "src": "files/slides/physio-pain/08.webp",
      "lec": "Physiology of pain",
      "n": 8
     },
     {
      "src": "files/slides/physio-pain/16.webp",
      "lec": "Physiology of pain",
      "n": 16
     }
    ],
    "answer": 3
   },
   {
    "q": "By which nerves do afferent fibres from his heart reach the central nervous system?",
    "options": [
     "The somatic spinal nerves of the chest wall",
     "The motor fibres that drive the heart muscle",
     "Sympathetic and parasympathetic nerves",
     "The skin nerves of the chest, through C fibres"
    ],
    "why": "The lecture states that afferent fibres from visceral structures reach the central nervous system through sympathetic and parasympathetic nerves.",
    "notes": [
     "The lecture says afferent fibres from visceral structures reach the CNS through sympathetic and parasympathetic nerves, not somatic nerves.",
     "Afferent fibres carry signals to the CNS. The lecture names sympathetic and parasympathetic nerves for visceral afferents.",
     "",
     "Skin nerves carry pain from the skin. Afferents from the viscera travel in sympathetic and parasympathetic nerves."
    ],
    "slides": [
     {
      "src": "files/slides/physio-pain/42.webp",
      "lec": "Physiology of pain",
      "n": 42
     }
    ],
    "answer": 2
   },
   {
    "q": "Why does the lecture stress knowing referred pain patterns?",
    "options": [
     "Referred pain usually comes with pain at the organ itself",
     "Referred pain is felt in the skin lying right over the diseased organ",
     "Referred pain tells which organ is damaged, so tests are rarely needed",
     "In many visceral ailments the only clinical sign is referred pain"
    ],
    "why": "The lecture says knowledge of referred pain is important in diagnosis because in many visceral ailments the only clinical sign is referred pain. He had no chest pain at all, only ear pain.",
    "notes": [
     "The lecture says that in many visceral ailments referred pain is the only clinical sign, with no pain at the organ.",
     "The lecture says referred pain is felt in a part of the body fairly remote from the tissue causing it.",
     "Referred pain raises suspicion, but tests such as troponin and angiography confirm the organ.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-pain/39.webp",
      "lec": "Physiology of pain",
      "n": 39
     }
    ],
    "answer": 3
   }
  ]
 }
]);
