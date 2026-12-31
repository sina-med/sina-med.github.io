/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "physio-v-phantom-arm-mi",
  "subject": "physio",
  "lecs": [
   "physio-pain"
  ],
  "title": "A missing arm that hurts again",
  "stem": "A 56-year-old man lost his left arm up to the shoulder in a car accident years ago and has had chronic, unchanging paresthesias in the missing limb ever since. Today he develops sudden pain and pressure in the centre of his chest, radiating to his right arm and left shoulder, and the paresthesias in his missing left arm become much worse, as if someone were trying to pull the arm off. His ECG shows ST elevation in the inferior leads and his troponin T is 608 ng/L. Once a blocked right coronary artery is stented, his symptoms resolve and the phantom limb sensations return to baseline.",
  "qs": [
   {
    "q": "Which mechanism best explains why a problem in his heart was felt in an arm he no longer has?",
    "options": [
     "Heart pain fibres synapse on the same second-order neurons as skin pain fibres from the arm, so the brain reads the signal as arising from the arm",
     "His cortex reorganised after the amputation, so ordinary touch input from the skin of his chest wall is read as coming from the missing arm",
     "Heart tissue is poorly supplied with pain endings, so the damage is signalled mainly through skin receptors of the shoulder and the arm",
     "Ischaemic heart muscle excites fast Aδ fibres, and the neospinothalamic pathway they use localises the pain precisely to the arm"
    ],
    "why": "Referred pain is pain felt in a body area remote from the tissue causing it, and the lecture shows the heart referring pain to the arm. Its mechanism is convergence: branches of visceral pain fibres synapse on the same second-order neurons that receive pain signals from the skin, so the person feels the sensation as coming from the skin itself. Because the brain projects the signal to the arm area rather than to a real arm, the pain can be felt even where the arm is missing, and it settled once the heart was reperfused.",
    "notes": [
     "",
     "Cortical reorganisation is the lecture's theory for phantom sensations in general, where touch near the stump is read as coming from the missing limb. It does not explain why his phantom pain flared with a heart attack and settled once the artery was opened.",
     "The heart is not among the insensitive viscera, which the lecture lists as the liver parenchyma, the lung alveoli and the brain. Ischaemia of visceral tissue is a classic cause of visceral pain.",
     "The lecture says essentially all visceral pain from the thoracic and abdominal cavities travels in small C fibres, and slow pain is poorly localised. Fast Aδ fibres carry sharp skin pain."
    ],
    "slides": [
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
      "src": "files/slides/physio-pain/41.webp",
      "lec": "Physiology of pain",
      "n": 41
     },
     {
      "src": "files/slides/physio-pain/44.webp",
      "lec": "Physiology of pain",
      "n": 44
     },
     {
      "src": "files/slides/physio-pain/49.webp",
      "lec": "Physiology of pain",
      "n": 49
     },
     {
      "src": "files/slides/physio-pain/34.webp",
      "lec": "Physiology of pain",
      "n": 34
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Phantom Arm Pain and Tinnitus in a Patient with ST-Segment Elevation Myocardial Infarction: A Case Report",
   "j": "Porter J et al. Clinical Practice and Cases in Emergency Medicine, 2025",
   "pub": "Clinical Practice and Cases in Emergency Medicine, 2025",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12890351/"
  },
  "dx": "Inferior ST elevation myocardial infarction from a 100% occlusion of the distal right coronary artery, treated with two drug-eluting stents. The authors attribute arm pain in heart attack to convergence of cardiac and somatic inputs. Phantom limb mechanisms are beyond the course."
 },
 {
  "id": "physio-v-cipa-chewed-fingers",
  "subject": "physio",
  "lecs": [
   "physio-pain"
  ],
  "title": "A girl who chews her own fingers",
  "stem": "A 7-year-old girl is admitted for closed reduction of a recurrent hip dislocation. Her fingertips are ulcerated from repeated episodes of finger chewing, and she has ulcers of the lower lip, tongue and oral mucosa. There are thermal injuries on her lower limbs, and some fingertips and toes have auto-amputated. Her response to pinprick is severely limited and she shows no response to temperature.",
  "qs": [
   {
    "q": "Loss of which nerve fibres best explains why both pinprick and temperature sensation are affected?",
    "options": [
     "Small Aδ and C fibres, whose free endings carry pain and also cold and warmth",
     "Dorsal column fibres, which carry pinprick and temperature to the brain stem",
     "Large Aβ fibres, whose skin mechanoreceptors carry touch and gate pain signals",
     "Large Aα fibres, which carry fast sharp pain and cold from the skin"
    ],
    "why": "Nociceptors are sensory neurons with unmyelinated C fibres or finely myelinated Aδ fibres, and their free nerve endings carry mechanical, thermal and chemical pain. The lecture adds that innocuous cold receptors sit on the endings of Aδ and C fibres and warmth receptors on C fibres. Loss of both small fibre types therefore removes pinprick pain and all temperature sense together, and with no pain she keeps injuring herself, which shows why the lecture calls pain a protective mechanism.",
    "notes": [
     "",
     "Pain and temperature fibres end in the dorsal horn, and the second-order axons cross the midline and ascend in the ventrolateral tract. The dorsal columns carry the touch signals of Aβ fibres.",
     "Aβ fibres carry touch from tactile receptors and can depress pain transmission through inhibitory interneurons. Their loss would not remove pain and temperature.",
     "The lecture gives fast pain to Aδ fibres, and its question on fast pain rejects Aα. Her pinprick response is severely limited and she has lost all temperature sense, which points to the small Aδ and C fibres."
    ],
    "slides": [
     {
      "src": "files/slides/physio-pain/06.webp",
      "lec": "Physiology of pain",
      "n": 6
     },
     {
      "src": "files/slides/physio-pain/16.webp",
      "lec": "Physiology of pain",
      "n": 16
     },
     {
      "src": "files/slides/physio-pain/17.webp",
      "lec": "Physiology of pain",
      "n": 17
     },
     {
      "src": "files/slides/physio-pain/23.webp",
      "lec": "Physiology of pain",
      "n": 23
     },
     {
      "src": "files/slides/physio-pain/26.webp",
      "lec": "Physiology of pain",
      "n": 26
     },
     {
      "src": "files/slides/physio-pain/51.webp",
      "lec": "Physiology of pain",
      "n": 51
     },
     {
      "src": "files/slides/physio-pain/57.webp",
      "lec": "Physiology of pain",
      "n": 57
     },
     {
      "src": "files/slides/anat3-ascending-tracts/09.webp",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 9
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Congenital insensitivity to pain with anhidrosis",
   "j": "Dias E, Charki S. Journal of Pediatric Neurosciences, 2012",
   "pub": "the Journal of Pediatric Neurosciences, 2012",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3519084/"
  },
  "dx": "Congenital insensitivity to pain with anhidrosis. The authors note it results from a mutation in the NTRK1 gene and that touch and pressure are usually preserved. The genetics, and the loss of sweating that gives the disease its name, are beyond the course."
 },
 {
  "id": "physio-v-chili-hands",
  "subject": "physio",
  "lecs": [
   "physio-pain"
  ],
  "title": "Burning hands after cooking",
  "stem": "A 34-year-old woman chops home-grown chili peppers, the first time she has had hand contact with them. A couple of hours after preparing the meal she develops a strong burning sensation spreading from her fingers over both hands, stronger in her dominant right hand and worst in the thumbs and index fingers, which she rates 7 out of 10. Her hands show no redness, abrasions or other skin injury. She repeatedly washes her hands with water and mild soap, and the burning stops after several hours.",
  "qs": [
   {
    "q": "The ion channel that capsaicin opens in her skin also responds to which other stimulus?",
    "options": [
     "Moderate heat of about 45°C",
     "Light touch of the skin",
     "Gentle cooling of the skin",
     "Intense pressure on the skin"
    ],
    "why": "Capsaicin, the ingredient in chili peppers responsible for their burning sensation, activates the vanilloid receptor TRPV1. The lecture states that TRPV1 is found in C and Aδ fibres and is activated by moderate heat of about 45°C as well as by capsaicin, and the lecture's question on which receptor senses hot water gives TRPV1 as the answer. So the same receptor that signals hot water is being opened chemically in her skin, with no actual injury.",
    "notes": [
     "",
     "Light touch is carried by large Aβ fibres from tactile receptors, not by a capsaicin receptor. Aβ input tends to reduce pain transmission.",
     "The lecture places innocuous cold or cool receptors on the endings of Aδ and C fibres. TRPV1, the capsaicin receptor, is activated by heat, not by cooling.",
     "Strong pressure excites mechanical and polymodal nociceptors through other channels. TRPV1, the channel capsaicin opens, is opened by heat, not by pressure."
    ],
    "slides": [
     {
      "src": "files/slides/physio-pain/11.webp",
      "lec": "Physiology of pain",
      "n": 11
     },
     {
      "src": "files/slides/physio-pain/17.webp",
      "lec": "Physiology of pain",
      "n": 17
     },
     {
      "src": "files/slides/physio-pain/55.webp",
      "lec": "Physiology of pain",
      "n": 55
     },
     {
      "src": "files/slides/physio-pain/16.webp",
      "lec": "Physiology of pain",
      "n": 16
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "\"Chili Burn\": A Case Report of Contact Dermatitis Caused by Capsicum Peppers",
   "j": "Hitl M et al. Life, 2025",
   "pub": "Life, 2025",
   "u": "https://www.mdpi.com/2075-1729/15/4/539"
  },
  "dx": "Chili burn, a contact dermatitis from Capsicum peppers, which resolved on its own after several hours with cold water rinses. The authors link capsaicin to TRPV1, while an allergic mechanism was not tested. Why cold water helps is beyond the course."
 },
 {
  "id": "physio-v-calf-walking",
  "subject": "physio",
  "lecs": [
   "physio-pain"
  ],
  "title": "A calf that aches on walks",
  "stem": "A previously fit and well 19-year-old man has had right calf pain for 3 weeks. The pain is a dull ache brought on by walking and relieved by rest. His right popliteal and posterior tibial pulses are weak and his right dorsalis pedis pulse is absent. MRI shows narrowing of the right popliteal artery.",
  "qs": [
   {
    "q": "Why does his calf hurt while he walks but not while he rests?",
    "options": [
     "His pain receptors adapt quickly at rest, but walking keeps restarting their response to the injury",
     "Working muscle has a higher metabolic rate, so lactic acid and other pain chemicals build up faster",
     "Walking stretches the narrowed artery, whose wall is rich in free pain endings that fire on stretch",
     "Walking excites large Aβ fibres in his calf, and these open the dorsal horn gate to his pain signals"
    ],
    "why": "When blood flow to a tissue is reduced, the greater the rate of metabolism of the tissue, the more rapidly the pain appears: with an arm cuff, exercising forearm muscles can hurt within 15 to 20 seconds, but resting muscle may take 3 to 4 minutes. The suggested cause is lactic acid from anaerobic metabolism, with bradykinin and proteolytic enzymes from damaged cells, all stimulating pain endings. Walking raises his calf metabolism beyond what the narrowed artery can supply, and rest lets the chemicals clear.",
    "notes": [
     "The lecture says pain receptors adapt very little and sometimes not at all. Pain eases at rest because the ischaemic chemicals stop building up.",
     "",
     "Arterial walls do carry pain endings, but his pain is a muscle ache that tracks exercise. The lecture explains such pain by ischaemia and chemicals, not by stretch of the artery.",
     "Aβ touch fibres close the gate: they activate inhibitory interneurons that block C fibre transmission. They do not open it."
    ],
    "slides": [
     {
      "src": "files/slides/physio-pain/19.webp",
      "lec": "Physiology of pain",
      "n": 19
     },
     {
      "src": "files/slides/physio-pain/18.webp",
      "lec": "Physiology of pain",
      "n": 18
     },
     {
      "src": "files/slides/physio-pain/10.webp",
      "lec": "Physiology of pain",
      "n": 10
     },
     {
      "src": "files/slides/physio-pain/51.webp",
      "lec": "Physiology of pain",
      "n": 51
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Two otherwise healthy young brothers present with intermittent claudication, just a coincidence?",
   "j": "Clifford T, Moore J. BMJ Case Reports, 2017",
   "pub": "BMJ Case Reports, 2017",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5747613"
  },
  "dx": "Popliteal artery entrapment syndrome: an aberrant origin of the medial head of gastrocnemius compressed the right popliteal artery, treated by release, excision and a vein graft. His older brother had the same anomaly. The anatomy of the entrapment is beyond the course."
 },
 {
  "id": "physio-v-twisted-colon",
  "subject": "physio",
  "lecs": [
   "physio-pain"
  ],
  "title": "Three days without a stool",
  "stem": "A man in his thirties comes to the emergency department with severe abdominal pain, nausea, abdominal distension and absolute constipation for 3 days. His abdomen is distended and tympanic, with diffuse pain on palpation, and rectal examination shows nothing important. A plain abdominal X-ray shows a highly dilated sigmoid colon.",
  "qs": [
   {
    "q": "What is exciting his pain endings, and why is the pain so hard to place?",
    "options": [
     "Stretch of the dilated colon excites C fibres, whose slow pathway localises poorly",
     "Twisting tears the colon lining, and tearing excites visceral endings as cutting does skin",
     "The colon wall lacks pain endings, so the pain arises in the skin of the abdomen",
     "Stretch of the dilated colon excites Aδ fibres, whose fast pathway localises poorly"
    ],
    "why": "Excess distension of a hollow viscus is one of the stimuli the lecture lists for visceral pain, and essentially all visceral pain from the abdomen travels in small C fibres, giving only the aching type of pain. Slow pain runs in the paleospinothalamic pathway, which terminates widely in the brain stem and localises poorly, often only to a major part of the body. Visceral pain is also less sharp, poorly localised and often accompanied by nausea, as in this man.",
    "notes": [
     "",
     "The lecture says nociceptor activation is location dependent: skin responds to cutting but the viscera do not. Its stimuli for visceral pain are ischaemia, chemical damage, spasm, distension and stretching.",
     "The insensitive viscera are the liver parenchyma, the lung alveoli and the brain. A distended hollow viscus is a classic source of visceral pain.",
     "The lecture states that essentially all visceral pain from the abdomen travels in small C fibres. Aδ fibres carry fast pain, mainly mechanical and acute thermal pain."
    ],
    "slides": [
     {
      "src": "files/slides/physio-pain/41.webp",
      "lec": "Physiology of pain",
      "n": 41
     },
     {
      "src": "files/slides/physio-pain/42.webp",
      "lec": "Physiology of pain",
      "n": 42
     },
     {
      "src": "files/slides/physio-pain/17.webp",
      "lec": "Physiology of pain",
      "n": 17
     },
     {
      "src": "files/slides/physio-pain/34.webp",
      "lec": "Physiology of pain",
      "n": 34
     },
     {
      "src": "files/slides/physio-pain/44.webp",
      "lec": "Physiology of pain",
      "n": 44
     },
     {
      "src": "files/slides/physio-pain/27.webp",
      "lec": "Physiology of pain",
      "n": 27
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Absolute constipation caused by sigmoid volvulus in a young man",
   "j": "Pozo Nuevo S et al. BMJ Case Reports, 2013",
   "pub": "BMJ Case Reports, 2013",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3702783"
  },
  "dx": "Sigmoid volvulus, suggested on CT and seen as a closed loop at the rectosigmoid junction on colonoscopy. He later needed a sigmoid resection. The twisting of the colon and its treatment are beyond the course."
 },
 {
  "id": "physio-v-rubbed-shin",
  "subject": "physio",
  "lecs": [
   "physio-pain"
  ],
  "title": "Rubbing a knock on the shin",
  "stem": "A 22-year-old footballer knocks his shin hard against a goalpost. He immediately rubs the skin around the painful spot, and the pain eases. For the ache that lingers over the next days, a physiotherapist applies transcutaneous electrical nerve stimulation to the same area, which also relieves it.",
  "qs": [
   {
    "q": "How do the rubbing and the electrical stimulation ease his pain?",
    "options": [
     "They excite C fibres, whose substance P blocks pain transmission in the dorsal horn",
     "They excite Aβ touch fibres, which drive inhibitory interneurons in the dorsal horn",
     "They excite Aδ fibres, whose glutamate inhibits the second-order pain neurons",
     "They make his free nerve endings adapt, so the pain receptors soon stop firing"
    ],
    "why": "The gate theory says that large Aβ fibres from tactile receptors inhibit transmission from C fibres to the second-order neuron by activating inhibitory interneurons in the dorsal horn. The lecture uses this to explain why rubbing the skin near a painful area relieves pain, and why transcutaneous electrical nerve stimulation of Aβ fibres is used for pain relief.",
    "notes": [
     "Substance P is released by C fibre terminals and carries slow pain, building up over seconds to minutes. It transmits pain rather than blocking it.",
     "",
     "Glutamate from Aδ fibres excites the second-order neurons and carries fast pain. It is not an inhibitory signal.",
     "The lecture says pain receptors adapt very little and sometimes not at all, which keeps the person aware of the damage."
    ],
    "slides": [
     {
      "src": "files/slides/physio-pain/38.webp",
      "lec": "Physiology of pain",
      "n": 38
     },
     {
      "src": "files/slides/physio-pain/51.webp",
      "lec": "Physiology of pain",
      "n": 51
     },
     {
      "src": "files/slides/physio-pain/18.webp",
      "lec": "Physiology of pain",
      "n": 18
     },
     {
      "src": "files/slides/physio-pain/32.webp",
      "lec": "Physiology of pain",
      "n": 32
     }
    ],
    "answer": 1
   }
  ],
  "teach": true
 },
 {
  "id": "physio-v-takotsubo-witness",
  "subject": "physio",
  "lecs": [
   "physio-stress"
  ],
  "title": "Watching her husband collapse",
  "stem": "A 60-year-old woman with a history of anxiety watches her husband fall flat on his face. Emergency services advise her to start CPR, but she cannot turn him over because of his morbid obesity. While paramedics try to revive him, she develops sudden 10/10 chest pain radiating to her back, with tearfulness and worsening anxiety, and he is pronounced dead at the scene. Echocardiography shows an ejection fraction of 40 to 45% with apical akinesis.",
  "qs": [
   {
    "q": "How is the stressor she faced best classified, and how does her autonomic balance shift?",
    "options": [
     "A physical stressor, with parasympathetic activity raised and sympathetic activity reduced",
     "A psychological stressor, with sympathetic activity raised and parasympathetic activity reduced",
     "A psychological stressor, with parasympathetic activity raised and sympathetic activity reduced",
     "A physical stressor, with sympathetic activity raised and parasympathetic activity reduced"
    ],
    "why": "Physical stressors produce actual disturbances of the physiological status, such as haemorrhage or infection, while psychological stressors are perceived threats, and witnessing an accident, disaster or violence is an example of acute stress in the lecture. In acute stress the fight-or-flight response is elicited: the sympathetic and sympathetic adrenomedullary systems and the HPA axis are activated while the parasympathetic system is typically diminished.",
    "notes": [
     "A physical stressor is an actual disturbance of physiology, and acute stress lowers parasympathetic activity rather than raising it.",
     "",
     "The classification is right, but in acute stress the parasympathetic system is typically diminished, not raised.",
     "A physical stressor is an actual disturbance of physiology, such as haemorrhage or infection. What struck her was watching her husband collapse and die, a psychological threat."
    ],
    "slides": [
     {
      "src": "files/slides/physio-stress/09.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 9
     },
     {
      "src": "files/slides/physio-stress/13.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 13
     },
     {
      "src": "files/slides/physio-stress/15.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 15
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "A Broken Heart After Witnessing a Dying Heart: A Case of Takotsubo Cardiomyopathy",
   "j": "To M et al. Cureus, 2022",
   "pub": "Cureus, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9529233/"
  },
  "dx": "Takotsubo, or stress-induced, cardiomyopathy, with only moderate coronary stenoses on angiography. How a surge of catecholamines stuns the apex of the heart is beyond the course."
 },
 {
  "id": "physio-v-pheo-diabetes",
  "subject": "physio",
  "lecs": [
   "physio-stress"
  ],
  "title": "Diabetes that left with a tumour",
  "stem": "A 41-year-old woman with a 6-year history of hypertension has long-standing palpitations and intermittent panic attacks with sweating and pallor. She has recently been diagnosed with diabetes, with an HbA1c of 9.4%, and needs 152 units of insulin a day. Her 24-hour urine catecholamines are 2347 mcg, against a reference range of 26 to 121, and CT shows an 8 cm left adrenal mass. After the mass is removed she goes home without any diabetes treatment, and her fasting glucose is 90 mg/dL two weeks later.",
  "qs": [
   {
    "q": "Which hormone, made by which adrenal tissue, best explains her diabetes?",
    "options": [
     "Cortisol made by tissue of the adrenal medulla",
     "Cortisol made by tissue of the zona fasciculata",
     "Catecholamines made by tissue of the adrenal medulla",
     "Catecholamines made by tissue of the zona fasciculata"
    ],
    "why": "Her urine catecholamines are about 20 times the upper limit, and the adrenal medulla is the source of catecholamines, while the cortex makes steroid hormones. In the fight-or-flight response, epinephrine from the medulla raises blood glucose concentration and increases liver and muscle glycolysis and metabolic rate. A tumour releasing catecholamines continuously holds her glucose high, so removing it cured the diabetes.",
    "notes": [
     "The adrenal medulla makes catecholamines. Cortisol comes from the zona fasciculata and reticularis of the cortex.",
     "Cortisol does have anti-insulin effects, but her urine shows a large excess of catecholamines, the product of the adrenal medulla.",
     "",
     "Catecholamines are the right hormones, but the lecture places their production in the adrenal medulla. The zona fasciculata makes glucocorticoids and androgens."
    ],
    "slides": [
     {
      "src": "files/slides/physio-stress/16.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 16
     },
     {
      "src": "files/slides/physio-stress/17.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 17
     },
     {
      "src": "files/slides/physio-stress/15.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 15
     },
     {
      "src": "files/slides/physio-stress/20.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 20
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Case of reversible diabetes mellitus in the setting of benign Pheochromocytoma",
   "j": "Cha J et al. Journal of Clinical and Translational Endocrinology: Case Reports, 2018",
   "pub": "the Journal of Clinical and Translational Endocrinology: Case Reports, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6338797"
  },
  "dx": "A benign phaeochromocytoma of the left adrenal gland, 12 cm and 420 g, removed by open adrenalectomy, after which her diabetes and hypertension resolved without treatment. Phaeochromocytoma as a disease is beyond the course."
 },
 {
  "id": "physio-v-budesonide-stop",
  "subject": "physio",
  "lecs": [
   "physio-stress"
  ],
  "title": "Collapsing after stopping a steroid",
  "stem": "A 63-year-old man with Crohn's disease took the oral glucocorticoid budesonide at 6 mg a day for nearly 3 years, raised to 9 mg for a flare two months ago. Once the flare settled, the drug was stopped without tapering. He now has extreme fatigue, anorexia, rapidly progressive weakness, watery diarrhoea and near-collapse on standing. His blood pressure is 114/70 mmHg lying and 94/70 mmHg standing, and his serum cortisol is 86 nmol/L, below the reference range of 150 to 700 nmol/L.",
  "qs": [
   {
    "q": "Why is his own cortisol so low after the drug was stopped?",
    "options": [
     "Years of glucocorticoid damaged his zona glomerulosa, the zone of the cortex that makes cortisol",
     "Years of glucocorticoid fed back on his adrenal medulla, so the medulla stopped releasing cortisol",
     "Years of glucocorticoid drove his CRH and ACTH so hard that his adrenal cortex became exhausted",
     "Years of glucocorticoid suppressed his CRH and ACTH, so his adrenal cortex was left undriven"
    ],
    "why": "Circulating cortisol, and any glucocorticoid acting like it, is the major inhibitory factor for CRH and ACTH secretion, and the lecture lists decreased CRH and ACTH release among glucocorticoid effects. Years of drug therapy kept his CRH and ACTH suppressed, so when the drug stopped suddenly his adrenal cortex could not produce enough cortisol of its own. His ACTH was indeed below 5 ng/L.",
    "notes": [
     "The zona glomerulosa makes mineralocorticoids such as aldosterone. Glucocorticoids come from the zona fasciculata and reticularis.",
     "The adrenal medulla makes catecholamines. Cortisol is a glucocorticoid made by the adrenal cortex.",
     "Glucocorticoid feedback inhibits CRH and ACTH. It does not stimulate them.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-stress/18.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 18
     },
     {
      "src": "files/slides/physio-stress/20.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 20
     },
     {
      "src": "files/slides/physio-stress/17.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 17
     },
     {
      "src": "files/slides/physio-stress/23.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 23
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Budesonide-related adrenal insufficiency",
   "j": "Arntzenius A, van Galen L. BMJ Case Reports, 2015",
   "pub": "BMJ Case Reports, 2015",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4600789"
  },
  "dx": "Secondary adrenal insufficiency after budesonide was stopped without tapering, with ACTH below 5 ng/L. He was given intravenous hydrocortisone and then prednisolone maintenance, on which he quickly felt better. Budesonide and the recent events that may have precipitated the crisis are beyond the course."
 },
 {
  "id": "physio-v-cushing-memory",
  "subject": "physio",
  "lecs": [
   "physio-stress"
  ],
  "title": "Ten years of fading memory",
  "stem": "A 59-year-old woman, previously independent and working in the family business, has had about 10 years of social withdrawal, inattentiveness and progressive memory impairment, with emotional lability, depressive symptoms and insomnia. Her 08:00 serum cortisol is 768 nmol/L, above the reference range of 155 to 599, and the source is traced to a 2 mm ACTH-secreting pituitary microadenoma. After the adenoma is removed, her language and verbal fluency are fully restored within 17 months, and at a later test, more than two years after surgery, her MMSE score is 30 out of 30, up from 24.",
  "qs": [
   {
    "q": "Which effect taught in the lecture best links her excess cortisol to her memory loss?",
    "options": [
     "Excess glucocorticoid raises proinflammatory cytokines, activating microglia in the hippocampus",
     "Excess glucocorticoid harms the hippocampus and suppresses its synaptic function",
     "Excess glucocorticoid enhances synaptic function and plasticity, overloading memory circuits",
     "Excess glucocorticoid stimulates CRH release, and CRH overdrive exhausts the hippocampus"
    ],
    "why": "The effects of glucocorticoids on the brain are biphasic: optimal HPA activity enhances synaptic function, plasticity and learning, but levels that are too high suppress synaptic function, reduce neuroplasticity and may cause neural damage. The lecture also states that excessive glucocorticoids can damage the hippocampus, a structure that helps turn off the HPA response, and the role of the hippocampus in memory is beyond this lecture. Lowering her cortisol was followed by substantial cognitive recovery.",
    "notes": [
     "Glucocorticoids are anti-inflammatory and decrease proinflammatory cytokine production. The lecture links microglial activation to social and physical stressors, not to glucocorticoid excess.",
     "",
     "Enhanced synaptic function and plasticity belong to optimal HPA activity. The lecture shows that levels too high suppress synaptic function and reduce neuroplasticity.",
     "Cortisol is the major inhibitory factor for CRH and ACTH secretion, so excess glucocorticoid lowers CRH release rather than stimulating it."
    ],
    "slides": [
     {
      "src": "files/slides/physio-stress/26.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 26
     },
     {
      "src": "files/slides/physio-stress/23.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 23
     },
     {
      "src": "files/slides/physio-stress/20.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 20
     },
     {
      "src": "files/slides/physio-stress/18.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 18
     },
     {
      "src": "files/slides/physio-stress/21.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 21
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Improvement in cognitive impairment following the successful treatment of endogenous Cushing's syndrome: a case report and literature review",
   "j": "Brzozowska MM et al. BMC Endocrine Disorders, 2019",
   "pub": "BMC Endocrine Disorders, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6599300"
  },
  "dx": "Cushing's disease from a 2 mm ACTH-secreting pituitary microadenoma, removed by transsphenoidal surgery, with substantial cognitive recovery. Her MRI showed white matter disease, and exactly how cortisol excess caused her cognitive decline is beyond the course."
 },
 {
  "id": "physio-v-horner-dim-light",
  "subject": "physio",
  "lecs": [
   "physio-vision"
  ],
  "title": "A smaller right eye after a fall",
  "stem": "A 61-year-old man has had 3 to 4 days of constant dull pain behind his right eye radiating to the jaw, beginning a few days after he slipped off a chair and landed hard. His wife says his right eye looks smaller. In bright light his pupils measure 2.5 mm on the right and 3.5 mm on the left, and in dim light 4 mm on the right and 6 mm on the left. When the lights go off, his right pupil dilates more slowly than the left, with a mild lag between 5 and 15 seconds. He has right upper eyelid ptosis.",
  "qs": [
   {
    "q": "Which defect best explains why the difference between his pupils grows in dim light?",
    "options": [
     "Loss of sympathetic drive to his right constrictor muscle",
     "Loss of sympathetic drive to his right dilator muscle",
     "Loss of parasympathetic drive to his right constrictor muscle",
     "Loss of parasympathetic drive to his right dilator muscle"
    ],
    "why": "The lecture describes the pupil as a sympathetic and parasympathetic balance: in bright light parasympathetic fibres constrict the pupil, while in the dark the sympathetic system, through the cervical ganglion, drives the dilator. His right pupil is the small one and enlarges slowly when the lights go off, so it is the sympathetic dilation that fails. In bright light both pupils are constricted parasympathetically and the difference is small, while in dim light only the left dilates fully.",
    "notes": [
     "The constrictor of the pupil is driven by parasympathetic fibres through the oculomotor nerve and ciliary ganglion, not by sympathetic fibres.",
     "",
     "Loss of parasympathetic drive to the constrictor would leave the right pupil large, but his right pupil is the smaller one.",
     "The dilator is driven by the sympathetic system, not the parasympathetic."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vision/13.webp",
      "lec": "Physiology of vision",
      "n": 13
     },
     {
      "src": "files/slides/physio-vision/14.webp",
      "lec": "Physiology of vision",
      "n": 14
     },
     {
      "src": "files/slides/physio-vision/11.webp",
      "lec": "Physiology of vision",
      "n": 11
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Horner syndrome due to ipsilateral internal carotid artery dissection",
   "j": "Wole B et al. EyeRounds.org, University of Iowa, 2020",
   "pub": "EyeRounds.org, 2020",
   "u": "https://webeye.ophth.uiowa.edu/eyeforum/cases/305-Horner_Syndrome.htm"
  },
  "dx": "Right Horner syndrome from a dissection of the right cervical internal carotid artery, confirmed on angiography and treated with aspirin. The apraclonidine test and the path of the sympathetic fibres along the carotid artery are beyond the course."
 },
 {
  "id": "physio-v-hyoscine-patch",
  "subject": "physio",
  "lecs": [
   "physio-vision"
  ],
  "title": "One eye that cannot read",
  "stem": "A teenage girl having chemotherapy for Ewing's sarcoma wears a hyoscine patch, a drug that blocks muscarinic acetylcholine receptors, behind her ear for nausea, replaced every 72 hours. About two months later she reports two days of being unable to focus on near objects with her right eye. Her distance vision is unaffected, and she has no pain, photophobia or double vision. Her right pupil is dilated and reacts to light, but sluggishly compared with the left.",
  "qs": [
   {
    "q": "Why can her right eye no longer focus on near objects?",
    "options": [
     "Her ciliary muscle cannot contract, so the zonular fibres stay tense and the lens stays flat",
     "Her lens proteins have denatured, so the lens has lost the elasticity to become more rounded",
     "Her ciliary muscle stays contracted, so the zonular fibres stay slack and the lens stays thick",
     "Her cornea has lost its smooth surface, so it bends light rays unevenly in different planes"
    ],
    "why": "Near vision is a parasympathetic event: the ciliary muscle contracts, the zonular fibres relax and the lens becomes thicker and more spherical, raising its refractive power. With the parasympathetic transmitter blocked, her ciliary muscle relaxes, the zonules pull the lens flat and its refractive power stays low, which suits distance vision only. Blocking the same parasympathetic supply to the pupil explains its dilation.",
    "notes": [
     "",
     "Lens proteins denature with ageing in presbyopia. She is a teenager whose symptom began on a drug and affects one eye.",
     "A ciliary muscle held contracted would keep the lens thick and set for near vision, blurring the distance. Her near vision fails and her distance vision is spared.",
     "An irregular corneal surface causes astigmatism, which blurs vision at all distances and is corrected with cylindrical lenses."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vision/23.webp",
      "lec": "Physiology of vision",
      "n": 23
     },
     {
      "src": "files/slides/physio-vision/24.webp",
      "lec": "Physiology of vision",
      "n": 24
     },
     {
      "src": "files/slides/physio-vision/25.webp",
      "lec": "Physiology of vision",
      "n": 25
     },
     {
      "src": "files/slides/physio-vision/27.webp",
      "lec": "Physiology of vision",
      "n": 27
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Transdermal hyoscine induced unilateral mydriasis",
   "j": "Hannon B et al. BMJ Case Reports, 2012",
   "pub": "BMJ Case Reports, 2012",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3316802"
  },
  "dx": "Unilateral mydriasis and loss of near focus caused by transdermal hyoscine. Her symptoms resolved within several days of removing the patch. Hyoscine and how it reached one eye are beyond the course."
 },
 {
  "id": "physio-v-iris-bowed-forward",
  "subject": "physio",
  "lecs": [
   "physio-vision"
  ],
  "title": "A hard eye with a fixed pupil",
  "stem": "A 29-year-old woman has a headache, blurred vision and light sensitivity in her right eye, and the night before she noticed that her right pupil was dilated. Her visual acuity is 20/30 on the right and 20/20 on the left. The pressure inside her right eye is 44 mmHg, against 11 mmHg on the left, and her right pupil is mid-dilated and fixed at 6 mm. An ophthalmologist finds a shallow anterior chamber with the iris bowed forward. After a laser opening is made in her right iris, the pressure falls to 13 mmHg within the hour.",
  "qs": [
   {
    "q": "Why did the pressure inside her right eye rise?",
    "options": [
     "Vitreous humour swells behind the lens and pushes the iris forward",
     "Aqueous humour is formed in the vitreous and cannot pass forward",
     "Outflow of aqueous humour into Schlemm's canal is blocked",
     "Secretion of aqueous humour by the ciliary body is excessive"
    ],
    "why": "Aqueous humour is formed from plasma by the ciliary body epithelium, released into the anterior chamber and reabsorbed through Schlemm's canal at the junction of the iris and cornea. Obstruction of this absorption pathway, the most frequent cause of raised intraocular pressure, lets the fluid accumulate and is called glaucoma. Her iris bowed forward into a shallow chamber blocks the drainage route, and once a laser opening let fluid pass, the pressure fell at once.",
    "notes": [
     "The vitreous is a gel between the lens and the retina. The fluid that builds up the pressure is aqueous humour, which drains through Schlemm's canal in front of the iris, and an opening in her iris relieved the pressure at once.",
     "Aqueous humour is formed from plasma by the epithelial cells of the ciliary body and released into the anterior chamber. It is not formed in the vitreous.",
     "",
     "The ciliary body does make aqueous humour, but her iris is pushed forward into a shallow chamber and the pressure fell as soon as fluid could pass. That points to blocked outflow, the most frequent cause in the lecture."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vision/18.webp",
      "lec": "Physiology of vision",
      "n": 18
     },
     {
      "src": "files/slides/physio-vision/20.webp",
      "lec": "Physiology of vision",
      "n": 20
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Acute Angle-Closure Glaucoma Secondary to a Phakic Intraocular Lens, an Ophthalmic Emergency",
   "j": "Frost A et al. Clinical Practice and Cases in Emergency Medicine, 2019",
   "pub": "Clinical Practice and Cases in Emergency Medicine, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6497209"
  },
  "dx": "Acute angle-closure glaucoma caused by a phakic intraocular lens, an implanted lens for correcting refraction. Eye drops and acetazolamide lowered the pressure only to about 35 mmHg, and a YAG laser peripheral iridotomy brought it down. Phakic lenses and the iridotomy are beyond the course."
 },
 {
  "id": "physio-v-cricket-ball-macula",
  "subject": "physio",
  "lecs": [
   "physio-vision"
  ],
  "title": "Hit in the eye by a cricket ball",
  "stem": "A 25-year-old man is hit in the right eye by a cricket ball and presents 7 days later with blurred vision in that eye. Three weeks after that, a thick membrane over the retina, with a taut posterior vitreous face, is pulling the retina at the macula away from the layer beneath it. After surgery to release the traction his vision improves only to 20/120, against 20/20 in the left eye, because the outer retina at the macula remains damaged and scarred from a bleed beneath it.",
  "qs": [
   {
    "q": "Why does damage to such a small central area cost him so much sharp vision?",
    "options": [
     "It is packed with cones and holds a third of all ganglion cells",
     "It is where the optic nerve leaves, so all retinal signals cross it",
     "It is packed with rods, the most light sensitive photoreceptors",
     "It is where blood vessels enter the eye, so its blood supply is richest"
    ],
    "why": "The macula, at the centre of the retina, and its central fovea have the highest visual acuity. Although they make up only 2% of the retinal surface, they hold a third of all ganglion cells, and cones dominate there. Damage here removes the detailed vision that the rest of the retina cannot replace.",
    "notes": [
     "",
     "The optic nerve leaves at the optic disc, which lacks photoreceptors and is a different place from the macula.",
     "Rods are scotopic receptors for black and white vision in dim light, and they increase towards the periphery. Cones dominate the macula.",
     "Blood vessels go in and out of the eye at the optic disc, not at the macula, and blood supply is not what the lecture links to acuity."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vision/30.webp",
      "lec": "Physiology of vision",
      "n": 30
     },
     {
      "src": "files/slides/physio-vision/34.webp",
      "lec": "Physiology of vision",
      "n": 34
     },
     {
      "src": "files/slides/physio-vision/31.webp",
      "lec": "Physiology of vision",
      "n": 31
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Macular tractional retinal detachment: A rare complication of blunt trauma",
   "j": "Gadde SGK et al. Indian Journal of Ophthalmology, 2020",
   "pub": "the Indian Journal of Ophthalmology, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7774172"
  },
  "dx": "Macular tractional retinal detachment after blunt trauma, without a retinal break, treated by vitrectomy with membrane peeling and silicone oil. Outer retinal damage and scarring persisted. The surgery is beyond the course."
 },
 {
  "id": "physio-v-pcom-third-nerve",
  "subject": "physio",
  "lecs": [
   "physio-vision"
  ],
  "title": "A droopy eyelid and a headache",
  "stem": "A 55-year-old woman has had an aching right-sided headache and a droopy right eyelid for two weeks, with double vision for the last three days. Her right eye is deviated down and out, and her right pupil is dilated with a sluggish light response. The rest of her neurological examination is normal, and angiography shows a 3 mm by 7 mm aneurysm of the posterior communicating artery.",
  "qs": [
   {
    "q": "If a light is shone into her normal left eye, what would you expect?",
    "options": [
     "The left pupil constricts briskly and the right pupil constricts poorly",
     "The left pupil constricts briskly and the right pupil just as briskly",
     "The right pupil constricts briskly and the left pupil constricts poorly",
     "Neither pupil constricts, because the damaged nerve blocks the shared reflex centre"
    ],
    "why": "Light entering one eye reaches the pretectal area and the Edinger-Westphal nucleus, and because of the decussation of the optic pathways both pupils normally constrict: the direct and the consensual responses. The output to each pupil runs in its own oculomotor nerve via the ciliary ganglion, so her left pupil constricts directly while her damaged right oculomotor nerve gives only a weak consensual response. The lecture notes that a light reflex seen in one eye only points to a problem with the third cranial nerve.",
    "notes": [
     "",
     "The consensual response of the right pupil still has to travel in the right oculomotor nerve, which is damaged, so it cannot be brisk.",
     "The left eye and its oculomotor nerve are normal, so its direct response is brisk. The weak response belongs to the right pupil.",
     "The reflex centre in the pretectal area and the Edinger-Westphal nucleus is not in the oculomotor nerve. Her left optic nerve and left oculomotor nerve are intact, so the left pupil constricts."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vision/14.webp",
      "lec": "Physiology of vision",
      "n": 14
     },
     {
      "src": "files/slides/physio-vision/15.webp",
      "lec": "Physiology of vision",
      "n": 15
     },
     {
      "src": "files/slides/physio-vision/13.webp",
      "lec": "Physiology of vision",
      "n": 13
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Image Diagnosis: Headache and an Isolated Oculomotor Nerve Palsy",
   "j": "Mebust D. The Permanente Journal, 2013",
   "pub": "The Permanente Journal, 2013",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3783085"
  },
  "dx": "An isolated right oculomotor nerve palsy caused by a posterior communicating artery aneurysm, treated by endovascular coiling, with the palsy still present at discharge. How the aneurysm compresses the nerve is beyond the course."
 },
 {
  "id": "physio-v-menu-at-arms-length",
  "subject": "physio",
  "lecs": [
   "physio-vision"
  ],
  "title": "Holding the menu further away",
  "stem": "A 52-year-old accountant has started holding restaurant menus and documents at arm's length to read them, while his distance vision remains clear. His pupils constrict normally to light and when he looks at a near object, and the rest of his eye examination is normal.",
  "qs": [
   {
    "q": "Which change best explains his difficulty?",
    "options": [
     "His eyeball focuses images in front of the retina, which blurs near objects more than distant ones",
     "His cornea has lost its smooth surface, so it bends light rays unevenly in different planes",
     "His lens has grown less elastic, so it cannot round up enough to raise its refractive power",
     "His ciliary muscle has lost its parasympathetic supply, so it cannot contract for near vision"
    ],
    "why": "Presbyopia is a physiological ageing event: lens proteins denature, the lens becomes less elastic and its capacity to change refractive power falls, impairing near vision. The range of accommodation is high in youth and can reach near zero above 70. His pupils still constrict for near objects, which shows that the parasympathetic near response is intact, so the limit lies in the lens itself.",
    "notes": [
     "Focus in front of the retina is myopia, in which distant objects are the ones that blur. He sees far objects clearly.",
     "An irregular corneal surface is astigmatism, which blurs both near and distant vision. His distance vision is clear.",
     "",
     "His pupils constrict normally when he looks at a near object, a parasympathetic part of the near response, so his parasympathetic supply is working."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vision/25.webp",
      "lec": "Physiology of vision",
      "n": 25
     },
     {
      "src": "files/slides/physio-vision/26.webp",
      "lec": "Physiology of vision",
      "n": 26
     },
     {
      "src": "files/slides/physio-vision/23.webp",
      "lec": "Physiology of vision",
      "n": 23
     },
     {
      "src": "files/slides/physio-vision/24.webp",
      "lec": "Physiology of vision",
      "n": 24
     },
     {
      "src": "files/slides/physio-vision/27.webp",
      "lec": "Physiology of vision",
      "n": 27
     }
    ],
    "answer": 2
   }
  ],
  "teach": true
 },
 {
  "id": "physio-v-room-spins-left",
  "subject": "physio",
  "lecs": [
   "physio-vestibular"
  ],
  "title": "Waking to a spinning room",
  "stem": "A 54-year-old doctor wakes with nausea and feels the room spinning to the left. Severe vertigo and vomiting leave him unable to stand or walk, but he has no headache, tinnitus, ear fullness or hearing loss. He has spontaneous nystagmus beating to the left, and the head impulse test shows a deficient response from his right horizontal semicircular canal.",
  "qs": [
   {
    "q": "Why does the room seem to spin to the left although his head is still?",
    "options": [
     "His right afferents have lost their resting discharge, so the normal left discharge is read as a turn to the left",
     "His right afferents fire far above their resting rate, so the excess right discharge is read as a turn to the left",
     "His left utricle signals a constant tilt, so the pull of gravity on its otoconia is read as a turn to the left",
     "Endolymph in his right canal keeps flowing as it does after a spin, bending the cupula as in a turn to the left"
    ],
    "why": "At rest the afferents from the left and right lateral canals fire at equivalent rates, and a head turn excites the canal on the side of the turn while inhibiting the opposite one. Vestibular neurons compare the right and left discharge rates, so when his right side falls silent, the left side's unopposed resting discharge looks like the pattern of a turn to the left.",
    "notes": [
     "",
     "Excitation of the right lateral canal is the pattern of a turn to the right. His head impulse test shows a deficient right canal, not an overactive one.",
     "The otolith organs detect linear acceleration and head tilt relative to gravity. Rotational vertigo with a deficient canal points to the semicircular canal input.",
     "Endolymph flows on stopping after a real rotation and then settles. He has not been spinning, and his test shows a lost right canal response."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vestibular/15.webp",
      "lec": "The vestibular system",
      "n": 15
     },
     {
      "src": "files/slides/physio-vestibular/16.webp",
      "lec": "The vestibular system",
      "n": 16
     },
     {
      "src": "files/slides/physio-vestibular/13.webp",
      "lec": "The vestibular system",
      "n": 13
     },
     {
      "src": "files/slides/physio-vestibular/09.webp",
      "lec": "The vestibular system",
      "n": 9
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "When the Room Is Spinning: Experience of Vestibular Neuritis by a Neurotologist",
   "j": "Kim JS. Frontiers in Neurology, 2020",
   "pub": "Frontiers in Neurology, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7062794"
  },
  "dx": "Right vestibular neuritis, diagnosed at the bedside by the patient, a neurotologist, himself. His symptoms resolved about 3 weeks after onset and his head impulse test was normal at two months. The cause of vestibular neuritis is beyond the course."
 },
 {
  "id": "physio-v-cannon-vertigo",
  "subject": "physio",
  "lecs": [
   "physio-vestibular"
  ],
  "title": "Vertigo after a cannon blast",
  "stem": "A 37-year-old woman with recurrent migraine is standing about 30 feet from a cannon at a Civil War re-enactment when it fires, and she has sudden dizziness and some headache. Over the next 4 days she has brief episodes of vertigo whenever she moves her head or rolls over. The Dix-Hallpike positioning test is positive to the left, and her doctor diagnoses benign paroxysmal positional vertigo of her left posterior semicircular canal, a condition in which otoconia have come loose into the canal.",
  "qs": [
   {
    "q": "How can otoconia lodged in a semicircular canal make it respond to changes in head position?",
    "options": [
     "Canals normally sense gravity through the cupula, and the otoconia simply make that signal stronger",
     "Their weight presses on the canal wall and opens mechano-transduction channels at the base of the hair cells",
     "They stick to the cupula, so it now detects sound vibrations instead of the head's angular movement",
     "Their weight, normally pulling on a macula, now moves the endolymph in the canal and bends the cupula"
    ],
    "why": "In the maculae of the utricle and saccule, the weight of the otoconial crystals pulls on the otolithic membrane, which is why the maculae detect the orientation of the head relative to gravity. The semicircular canals instead detect angular acceleration, because rotation makes the endolymph flow and deflect the cupula. Crystals loose in a canal sink with gravity whenever the head changes position, dragging endolymph and bending the cupula, so the canal signals rotation that is not happening.",
    "notes": [
     "The lecture gives gravity sensing to the maculae, whose otoconia provide the weight. The canals detect angular acceleration through endolymph flow.",
     "The lecture places the mechano-transduction channels at the tips of the stereocilia, opened when the cupula that holds the hair bundle is displaced by endolymph flow. Pressure on the canal wall does not open them.",
     "Macular receptors can respond to loud low-frequency sound, but that is a property of the otolithic membrane. It would not cause vertigo on lying down or rolling over.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-vestibular/09.webp",
      "lec": "The vestibular system",
      "n": 9
     },
     {
      "src": "files/slides/physio-vestibular/17.webp",
      "lec": "The vestibular system",
      "n": 17
     },
     {
      "src": "files/slides/physio-vestibular/15.webp",
      "lec": "The vestibular system",
      "n": 15
     },
     {
      "src": "files/slides/physio-vestibular/11.webp",
      "lec": "The vestibular system",
      "n": 11
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Traumatic benign paroxysmal positional vertigo caused by cannon fire",
   "j": "Kauffman RD. BMJ Case Reports, 2020",
   "pub": "BMJ Case Reports, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6954792"
  },
  "dx": "Traumatic benign paroxysmal positional vertigo of the left posterior canal after the blast of a cannon. An Epley canalith repositioning manoeuvre greatly reduced her symptoms, with no recurrence over a year. Where the loose crystals come from and the manoeuvre are beyond the course."
 },
 {
  "id": "physio-v-gentamicin-oscillopsia",
  "subject": "physio",
  "lecs": [
   "physio-vestibular"
  ],
  "title": "Unsteady after spine surgery",
  "stem": "A 16-year-old girl received gentamicin after several spine operations for kyphoscoliosis. About 6 months later she has continuous dizziness, unsteadiness, imbalance and oscillopsia, an illusion that the surroundings are moving. Caloric testing with warm and cold water produces less than 3 degrees of nystagmus in either ear, and her hearing tests are normal.",
  "qs": [
   {
    "q": "Why do her surroundings seem to move?",
    "options": [
     "Her medial longitudinal fasciculus is damaged, so her eyes no longer move together on sideways gaze",
     "Without canal input, her eyes are no longer turned opposite to each head movement, so images slip on the retina",
     "Her flocculus has lost its control of eye movement, since it drives the eyes directly during each head turn",
     "Without canal input, her otolith organs signal a constant tilt, so the visual scene seems to drift away"
    ],
    "why": "The vestibulo-ocular reflex stabilises the position of the retina in space during head movements by rotating the eyeball in the opposite direction, driven by the semicircular canals through the vestibular nuclei. Her caloric responses show that both labyrinths are failing, so each head movement now drags the image across the retina and the world seems to move. The flocculus only adapts this reflex over the long term.",
    "notes": [
     "A lesion of the medial longitudinal fasciculus gives internuclear ophthalmoplegia with slowed adduction of one eye. Her caloric tests point to the labyrinths on both sides.",
     "",
     "The lecture says the flocculus drives long-term adaptation of the reflex. The reflex itself runs from the canals through the vestibular nuclei to the eye muscles.",
     "The otolith organs signal head tilt and linear acceleration, and losing canal input does not make them signal tilt. Stabilising the eyes during head movements is the work of the canals through the vestibulo-ocular reflex."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vestibular/25.webp",
      "lec": "The vestibular system",
      "n": 25
     },
     {
      "src": "files/slides/physio-vestibular/23.webp",
      "lec": "The vestibular system",
      "n": 23
     },
     {
      "src": "files/slides/physio-vestibular/24.webp",
      "lec": "The vestibular system",
      "n": 24
     },
     {
      "src": "files/slides/physio-vestibular/09.webp",
      "lec": "The vestibular system",
      "n": 9
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "The Challenge of Vestibular Rehabilitation in a Patient with Bilateral Vestibular Dysfunction Following Surgery: A Case Report",
   "j": "Jafarzadeh S, Golrokhian-Sani MR. Iranian Journal of Otorhinolaryngology, 2018",
   "pub": "the Iranian Journal of Otorhinolaryngology, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5985619"
  },
  "dx": "Bilateral vestibular dysfunction after gentamicin, with normal hearing. After about 8 to 9 months of vestibular rehabilitation her balance and dynamic visual acuity tests became normal and she returned to school. Gentamicin toxicity and rehabilitation methods are beyond the course."
 },
 {
  "id": "physio-v-roundabout-stops",
  "subject": "physio",
  "lecs": [
   "physio-vestibular"
  ],
  "title": "Dizzy when the ride stops",
  "stem": "A 9-year-old girl spins round and round on a playground roundabout for about a minute. While it turns at a steady speed she feels little motion, but when it stops abruptly she staggers and feels as if she were spinning again.",
  "qs": [
   {
    "q": "What is happening in her semicircular canals at the moment the roundabout stops?",
    "options": [
     "Endolymph moves at the same speed as the canal walls, so the cupula is at rest",
     "Endolymph keeps flowing in the direction of the rotation, tilting the cupula",
     "Endolymph flows opposite to the direction of the rotation, tilting the cupula",
     "Otoconia slide across the utricle, tilting the otolithic membrane of the macula"
    ],
    "why": "When rotation starts, the endolymph lags and tilts the crista opposite to the direction of rotation. Once a steady velocity is reached, friction with the canal walls brings the endolymph to the same velocity, so the cupula returns to rest, which is why she felt little motion. When the rotation stops, the endolymph keeps moving and tilts the crista in the same direction as the rotation, signalling a new turn.",
    "notes": [
     "This describes steady rotation, when she felt little. On stopping, the endolymph keeps moving.",
     "",
     "Flow opposite to the rotation happens when the rotation begins, not when it stops.",
     "The utricle detects linear acceleration and tilt relative to gravity. Rotation and its stopping act on the semicircular canals."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vestibular/11.webp",
      "lec": "The vestibular system",
      "n": 11
     },
     {
      "src": "files/slides/physio-vestibular/14.webp",
      "lec": "The vestibular system",
      "n": 14
     },
     {
      "src": "files/slides/physio-vestibular/15.webp",
      "lec": "The vestibular system",
      "n": 15
     }
    ],
    "answer": 1
   }
  ],
  "teach": true
 },
 {
  "id": "physio-v-fixed-malleus",
  "subject": "physio",
  "lecs": [
   "physio-hearing"
  ],
  "title": "Hearing that faded again",
  "stem": "A 49-year-old woman had stapes surgery in both ears 8 and 6 years ago, and her hearing improved, but about 2 years later it began to deteriorate again. In her left ear, audiometry shows a 35 dB gap between bone conduction and the poorer air conduction at 500 and 1000 Hz. At surgery her stapes prosthesis is correctly placed on a normal incus, but her malleus barely moves, fixed by a bony bridge to the wall of the middle ear. Once the bone is removed and the malleus moves freely, her hearing in that ear returns to normal within a month.",
  "qs": [
   {
    "q": "Why did a fixed malleus reduce her hearing?",
    "options": [
     "The fixed malleus stops the ear canal from resonating, so speech frequencies of 1 to 4 kHz are lost",
     "The fixed malleus triggers the attenuation reflex continuously, so incoming sounds are damped",
     "The fixed malleus stops the traveling wave from peaking in one place, so pitch cannot be coded",
     "The fixed malleus breaks the ossicular lever, so most sound bounces off the inner ear fluid"
    ],
    "why": "Sound must pass from air into cochlear fluid, and most of it would be reflected at that boundary. The middle ear solves this by impedance matching: the malleus, incus and stapes act as a lever, and the large eardrum feeding the small oval window raises pressure about 20 times. A fixed malleus breaks the lever, so less sound energy reaches the cochlea, and freeing it restored her hearing.",
    "notes": [
     "Resonance of the ear canal is an outer ear property that boosts 1 to 4 kHz, and it does not depend on the malleus.",
     "The attenuation reflex is a contraction of the stapedius and tensor tympani in response to loud sound. Her chain was held by a bony bridge, not by these muscles.",
     "The traveling wave forms on the basilar membrane inside the cochlea. The malleus only passes vibration towards it, and freeing the malleus restored her hearing.",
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
      "src": "files/slides/physio-hearing/10.webp",
      "lec": "Physiology of hearing",
      "n": 10
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Recurrent Conductive Hearing Loss and Malleus Fixation After Stapes Surgery",
   "j": "Bettini P et al. Journal of Otorhinolaryngology, Hearing and Balance Medicine, 2025",
   "pub": "the Journal of Otorhinolaryngology, Hearing and Balance Medicine, 2025",
   "u": "https://www.mdpi.com/2504-463X/6/2/16"
  },
  "dx": "Recurrent conductive hearing loss after bilateral stapes surgery: erosion of the right incus, and on the left a bony bridge fixing the malleus. Removing the bridge restored normal hearing, stable at one year. Stapes surgery and its prostheses are beyond the course."
 },
 {
  "id": "physio-v-low-tone-loss",
  "subject": "physio",
  "lecs": [
   "physio-hearing"
  ],
  "title": "Fullness and ringing in one ear",
  "stem": "A 55-year-old man has a two-year history of attacks of vertigo, with fullness, hearing loss and tinnitus in his right ear. Tuning fork tests point to a sensorineural hearing loss in the right ear and his head MRI is negative. His audiogram shows a low frequency hearing loss in the right ear, with normal hearing in the left.",
  "qs": [
   {
    "q": "Which part of his right cochlea is most likely affected?",
    "options": [
     "The base, where the basilar membrane is floppy",
     "The apex, where the basilar membrane is stiff",
     "The base, where the basilar membrane is stiff",
     "The apex, where the basilar membrane is floppy"
    ],
    "why": "The cochlea codes pitch by place: a traveling wave peaks at one place on the basilar membrane, and where it peaks encodes the frequency. The base is stiff and responds to high frequencies, while the apex is floppy and responds to low frequencies. A loss confined to low tones therefore points to the apical part of the cochlea.",
    "notes": [
     "The lecture describes the base as stiff, not floppy, and it codes high frequencies.",
     "The apex is the right place for low tones, but the lecture describes it as floppy, not stiff.",
     "The stiff base codes high frequencies. His hearing loss is for low frequencies.",
     ""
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
      "src": "files/slides/physio-hearing/14.webp",
      "lec": "Physiology of hearing",
      "n": 14
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Meniere's Disease: A Common Disorder In Outpatient Clinic",
   "j": "Morris BS. Proceedings of UCLA Healthcare, 2014",
   "pub": "the Proceedings of UCLA Healthcare, 2014",
   "u": "https://proceedings.med.ucla.edu/wp-content/uploads/2016/11/Meniere%E2%80%99s-Disease-A-Common-Disorder-In-Outpatient-Clinic2-CB_edited.pdf"
  },
  "dx": "Ménière's disease, confirmed by an ENT specialist. Oral steroids improved his symptoms, and after reducing salt, caffeine, alcohol and stress his symptoms stabilised. The inner ear fluid disorder thought to underlie Ménière's disease is beyond the course."
 },
 {
  "id": "physio-v-door-slam-loud",
  "subject": "physio",
  "lecs": [
   "physio-hearing"
  ],
  "title": "Every door slam hurts his ear",
  "stem": "A 35-year-old man has a right facial palsy. He complains that loud everyday sounds, such as a door slamming, are uncomfortably loud in his right ear, although his hearing is otherwise normal.",
  "qs": [
   {
    "q": "Loss of which normal response to loud sound best explains his discomfort?",
    "options": [
     "His outer hair cells relax and let the basilar membrane go slack, damping the sound",
     "His stapedius contracts and stiffens the ossicular chain, damping the sound",
     "His stapedius relaxes and lets the ossicular chain go slack, damping the sound",
     "His outer hair cells contract and stiffen the basilar membrane, damping the sound"
    ],
    "why": "The lecture describes an attenuation reflex: with loud sound the tensor tympani and stapedius contract, the ossicular chain stiffens and the sound is damped. Without it, loud sounds reach the cochlea undamped and feel uncomfortably loud. Beyond this lecture, the facial nerve supplies only the stapedius, while the tensor tympani is supplied by the trigeminal nerve, so his palsy takes away the stapedius part of the reflex.",
    "notes": [
     "The lecture gives the outer hair cells the job of amplifying and sharpening, not damping. In the attenuation reflex it is the middle ear muscles that act, and they stiffen the ossicular chain rather than let anything go slack.",
     "",
     "The muscle is the right one, but the lecture says that with loud sound the chain stiffens, not goes slack, and that stiffening is what damps the sound.",
     "The lecture gives the outer hair cells the job of amplifying and sharpening the response of the cochlea, not damping it. Damping of loud sound is the attenuation reflex of the two middle ear muscles."
    ],
    "slides": [
     {
      "src": "files/slides/physio-hearing/07.webp",
      "lec": "Physiology of hearing",
      "n": 7
     },
     {
      "src": "files/slides/physio-hearing/10.webp",
      "lec": "Physiology of hearing",
      "n": 10
     }
    ],
    "answer": 1
   }
  ],
  "teach": true
 },
 {
  "id": "physio-v-addison-salt",
  "subject": "physio",
  "lecs": [
   "physio-taste-smell"
  ],
  "title": "Craving salt and dark gums",
  "stem": "A 30-year-old woman has had weakness, presyncope, constipation, nausea, vomiting and a craving for salt for 9 months, beginning after a miscarriage at 10 weeks of pregnancy. Her lips, tongue, buccal mucosa, gums and palmar creases are hyperpigmented. Her serum cortisol is 0.8 μg/dL, below the reference range of 3.10 to 22.40, and her ACTH is above 1,250 pg/mL.",
  "qs": [
   {
    "q": "When she eats the salty food she craves, how do her taste cells detect the salt?",
    "options": [
     "Na+ binds a G protein coupled receptor, and cAMP then opens channels for Na+ and Ca2+",
     "Na+ enters through a selective Na+ channel, and the depolarisation leads to Ca2+ influx",
     "Dry salt crystals touch the gustatory hairs directly, before the salt dissolves in saliva",
     "H+ enters through a proton channel of the TRP family, and depolarisation leads to Ca2+ influx"
    ],
    "why": "Salty taste is due to influx of Na+ through a selective Na+ channel that lets in only Li+ and Na+ and is blocked by amiloride. The generator potential opens voltage-gated channels, and taste receptor responses end in Ca2+ influx and release of neurotransmitter. The lecture lists Addison's disease among causes of taste change, with an abnormal appetite for salt.",
    "notes": [
     "A G protein that raises cAMP is the transduction pathway of olfactory receptors, shown in the olfactory transduction slide.",
     "",
     "To be tasted, a chemical must be dissolved in saliva and then contact the gustatory hairs.",
     "Influx of H+ through the proton channel PKD2L1, a TRP channel, is the mechanism of sour taste."
    ],
    "slides": [
     {
      "src": "files/slides/physio-taste-smell/12.webp",
      "lec": "Taste and olfaction",
      "n": 12
     },
     {
      "src": "files/slides/physio-taste-smell/10.webp",
      "lec": "Taste and olfaction",
      "n": 10
     },
     {
      "src": "files/slides/physio-taste-smell/11.webp",
      "lec": "Taste and olfaction",
      "n": 11
     },
     {
      "src": "files/slides/physio-taste-smell/16.webp",
      "lec": "Taste and olfaction",
      "n": 16
     },
     {
      "src": "files/slides/physio-taste-smell/21.webp",
      "lec": "Taste and olfaction",
      "n": 21
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Oral hyperpigmentation with weakness and salt-craving",
   "j": "Zhou J, Reddy SSK. Cleveland Clinic Journal of Medicine, 2022",
   "pub": "the Cleveland Clinic Journal of Medicine, 2022",
   "u": "https://www.ccjm.org/content/89/4/180"
  },
  "dx": "Primary adrenal insufficiency, or Addison disease, confirmed by the very low cortisol with very high ACTH. She was treated with saline and hydrocortisone, then oral hydrocortisone and fludrocortisone, and was well at 6 months. Why adrenal failure causes salt craving is beyond the course."
 },
 {
  "id": "physio-v-constant-salty-taste",
  "subject": "physio",
  "lecs": [
   "physio-taste-smell"
  ],
  "title": "A salty taste that never goes",
  "stem": "A 50-year-old man has had a constant salty taste in his mouth for about six months, which omeprazole has not helped. For about three years he has had tinnitus and fullness in the left ear, and he has had episodes of numbness of the left lower lip and chin. His dental X-ray and routine blood tests are normal, and an audiogram shows a left sensorineural hearing loss of 45 to 50 dB.",
  "qs": [
   {
    "q": "How is his taste complaint best classified?",
    "options": [
     "Phantogeusia, a taste quality deficit",
     "Parageusia, a taste quality deficit",
     "Parageusia, a taste intensity deficit",
     "Phantogeusia, a taste intensity deficit"
    ],
    "why": "The lecture divides gustatory disorders into intensity deficits, which are quantitative, such as ageusia and hypogeusia, and quality deficits, which are qualitative. Among the quality deficits, phantogeusia is a typically persistent and unpleasant taste in the absence of any stimulus, which fits a constant salty taste with nothing in the mouth, while parageusia is a distorted or wrong perception of a real taste. The lecture also lists vestibular schwannomas among causes of taste impairment.",
    "notes": [
     "",
     "Parageusia is a distorted perception of a real tastant. His salty taste is present with nothing in his mouth.",
     "Parageusia distorts a real taste, and it is a quality deficit, not an intensity deficit.",
     "Phantogeusia is the right term, but the lecture places it among the taste quality deficits, which are qualitative."
    ],
    "slides": [
     {
      "src": "files/slides/physio-taste-smell/15.webp",
      "lec": "Taste and olfaction",
      "n": 15
     },
     {
      "src": "files/slides/physio-taste-smell/16.webp",
      "lec": "Taste and olfaction",
      "n": 16
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Vestibular Schwannoma Presenting as Oral Dysgeusia: An Easily Missed Diagnosis",
   "j": "Brown E, Staines K. Case Reports in Dentistry, 2016",
   "pub": "Case Reports in Dentistry, 2016",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4775791"
  },
  "dx": "A large benign left vestibular schwannoma, about 2.7 by 2.4 by 2.3 cm, pressing on the brainstem. After surgical removal the salty taste improved but occasionally persists. How the tumour disturbs taste is beyond the course."
 },
 {
  "id": "physio-v-everything-smells-onion",
  "subject": "physio",
  "lecs": [
   "physio-taste-smell"
  ],
  "title": "Everything smells of onion",
  "stem": "A 32-year-old woman with COVID-19 confirmed by RT-PCR loses her sense of smell and her taste. About 72 days later both return, but now everything she smells resembles onion. MRI of the brain and CT of the brain and sinuses show no other cause.",
  "qs": [
   {
    "q": "How is her smell disorder classified, and what makes the return of smell possible?",
    "options": [
     "Phantosmia, and new receptor neurons develop from basal stem cells",
     "Parosmia, and surviving mature receptor neurons divide to replace lost ones",
     "Phantosmia, and surviving mature receptor neurons divide to replace lost ones",
     "Parosmia, and new receptor neurons develop from basal stem cells"
    ],
    "why": "Parosmia is a change in the normal perception of odours, such as a familiar smell being distorted, while phantosmia is a smell sensation with no odour present. Both are qualitative disorders. Olfactory receptor cells are neurons, and the olfactory epithelium contains dividing stem cells and basal cells that develop into new receptor cells, with new cell production up-regulated after injury if the basal layer is spared.",
    "notes": [
     "Renewal from basal cells is right, but phantosmia is a smell with no odour present. She smells real odours in a distorted way.",
     "Parosmia is right, but the lecture shows new receptor cells developing from dividing stem cells and basal cells of the epithelium, not from mature receptor neurons dividing.",
     "Phantosmia is a smell without any odour, and new receptor cells come from basal and stem cells, not from mature receptor neurons.",
     ""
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
      "src": "files/slides/physio-taste-smell/25.webp",
      "lec": "Taste and olfaction",
      "n": 25
     },
     {
      "src": "files/slides/physio-taste-smell/17.webp",
      "lec": "Taste and olfaction",
      "n": 17
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Delayed Parosmia Following SARS-CoV-2 Infection: a Rare Late Complication of COVID-19",
   "j": "Duyan M et al. SN Comprehensive Clinical Medicine, 2021",
   "pub": "SN Comprehensive Clinical Medicine, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7998087"
  },
  "dx": "Delayed parosmia after COVID-19, still present at follow-up, for which she was referred for smell training. How the virus damages smell, and smell training, are beyond the course."
 },
 {
  "id": "physio-v-care-home-appetite",
  "subject": "physio",
  "lecs": [
   "physio-taste-smell"
  ],
  "title": "Meals that no longer appeal",
  "stem": "A 78-year-old woman living in a care home has lost interest in her meals and has lost weight. She says food has little flavour and she can barely smell her morning coffee.",
  "qs": [
   {
    "q": "Which change described in the lecture best explains her complaints?",
    "options": [
     "Ageing thickens nasal mucus, so odorants cannot reach intact receptors",
     "Ageing lowers olfactory sensitivity, with fewer new olfactory cells made",
     "Ageing shrinks the glomeruli of the olfactory bulb to a fraction of their size",
     "Ageing reduces taste receptor cells, and taste is what gives food its aroma"
    ],
    "why": "With ageing, olfactory sensitivity and discrimination decline, quality of life and appetite fall and nutritional status drops, and smell disorders are far more common in institutionalised older adults. The lecture suggests, from studies in mice, a decline in new cell production, both in the olfactory epithelium and in the subventricular zone that supplies the olfactory bulbs. Because taste perception depends heavily on odour, her food also loses flavour.",
    "notes": [
     "The lecture does not describe thicker mucus with age. It describes a decline in olfactory sensitivity and discrimination, and suggests a decline in new cell production.",
     "",
     "The lecture states that glomerular diameter stays stable with ageing. The failing component is the production of new cells.",
     "The lecture says taste perception is influenced by odour, so it is smell that gives food its aroma. Her complaint is that she can barely smell."
    ],
    "slides": [
     {
      "src": "files/slides/physio-taste-smell/24.webp",
      "lec": "Taste and olfaction",
      "n": 24
     },
     {
      "src": "files/slides/physio-taste-smell/25.webp",
      "lec": "Taste and olfaction",
      "n": 25
     },
     {
      "src": "files/slides/physio-taste-smell/14.webp",
      "lec": "Taste and olfaction",
      "n": 14
     },
     {
      "src": "files/slides/physio-taste-smell/06.webp",
      "lec": "Taste and olfaction",
      "n": 6
     }
    ],
    "answer": 1
   }
  ],
  "teach": true
 }
]);
