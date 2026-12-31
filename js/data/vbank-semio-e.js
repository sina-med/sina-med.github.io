/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "semio-v-hard-neck-lump-elderly",
  "subject": "semio",
  "lecs": [
   "semio-gi-exam"
  ],
  "title": "A hard lump above the left collarbone",
  "stem": "A 95-year-old man has a 3-week history of anorexia. During the cervical examination you find an enlarged, hard lump in his left supraclavicular fossa, which imaging confirms is a metastatic lymph node.",
  "qs": [
   {
    "q": "Which primary cancer does this node most suggest?",
    "options": [
     "A cancer of the thyroid gland",
     "A cancer of the nasal cavity",
     "A cancer of the larynx",
     "A cancer of the stomach"
    ],
    "why": "The slides single out the left supraclavicular node in the cervical examination as the site of metastasis of digestive cancers, and the stomach is part of the digestive tract. A hard, enlarged node there therefore points first to a digestive cancer such as a gastric cancer. In this patient endoscopy found an adenocarcinoma of the gastric antrum.",
    "notes": [
     "The thyroid is examined in the neck and moves with swallowing, but the node the slides mark for metastasis is the left supraclavicular node, and they tie it to digestive cancers. Beyond the course, thyroid cancers spread first to the nodes of the central and lateral neck.",
     "The nasal cavity is not part of the digestive tract on the slides, and they tie the left supraclavicular node to digestive cancers. Beyond the course, cancers of the nasal cavity spread first to the upper neck nodes.",
     "The slides mark the left supraclavicular node for metastasis of digestive cancers. Beyond the course, cancers of the larynx spread first to the upper and middle nodes along the jugular vein.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-exam/08.webp",
      "lec": "Digestive physical examination",
      "n": 8
     },
     {
      "src": "files/slides/semio-gi-exam/03.webp",
      "lec": "Digestive physical examination",
      "n": 3
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Virchow's node together with an Irish node",
   "j": "Yoon EWT et al. Clinical Case Reports, 2017",
   "pub": "Clinical Case Reports, 2017",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5458043/"
  },
  "dx": "An adenocarcinoma of the gastric antrum with metastases in a left supraclavicular node, Virchow's node, and a left axillary node. Stenting and the name Irish node are beyond the course."
 },
 {
  "id": "semio-v-liver-edge-breath",
  "subject": "semio",
  "lecs": [
   "semio-gi-exam"
  ],
  "title": "An edge that appears on breathing in",
  "stem": "A 50-year-old man is examined lying flat with his knees bent, the doctor standing at his right side. With a flat hand under the right ribs, the doctor feels nothing while he breathes quietly. When he is asked to take a deep breath, the lower edge of the liver comes down to touch the fingertips of the doctor.",
  "qs": [
   {
    "q": "Why does the deep breath make the liver edge reach the hand?",
    "options": [
     "The lungs fill and flatten the diaphragm, which pushes the liver downward",
     "The deep breath relaxes the abdominal wall, so the hand sinks in more deeply",
     "The lungs fill and lift the lower ribs, which uncovers the liver beneath them",
     "The abdominal muscles contract on breathing in, which pushes the liver forward"
    ],
    "why": "On a deep breath the lungs fill with air, the diaphragm flattens and the liver, which lies under it, is lowered toward the abdomen. This brings its lower edge down to the fingertips placed under the right ribs. Bending the knees helps palpation in general by relaxing the abdominal muscles, but it does not change with each breath.",
    "notes": [
     "",
     "The slides explain the effect through the diaphragm flattening and lowering the liver. The abdominal wall is relaxed by bending the knees, not by breathing in.",
     "The slides explain the effect through the diaphragm flattening and lowering the liver, not through the ribs lifting away from it.",
     "The slides explain the effect through the diaphragm flattening and lowering the liver. Tense abdominal muscles make palpation harder, which is why the knees are bent."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-exam/04.webp",
      "lec": "Digestive physical examination",
      "n": 4
     },
     {
      "src": "files/slides/semio-gi-exam/13.webp",
      "lec": "Digestive physical examination",
      "n": 13
     },
     {
      "src": "files/slides/semio-gi-exam/14.webp",
      "lec": "Digestive physical examination",
      "n": 14
     }
    ],
    "answer": 0
   }
  ],
  "teach": true
 },
 {
  "id": "semio-v-mouth-corners-occult",
  "subject": "semio",
  "lecs": [
   "semio-gi-exam",
   "semio-gi-bleeding"
  ],
  "title": "Tired, pale and a positive stool test",
  "stem": "A 62-year-old man is tired and pale. His fecal occult blood test is positive and his blood count shows a microcytic anaemia. He has never vomited blood and his stools look normal to him.",
  "qs": [
   {
    "q": "Which finding on examination of his oral cavity best fits this picture?",
    "options": [
     "White plaques covering the surface of the tongue",
     "A dry tongue with dry mucous membranes of the mouth",
     "Erosions of the dental enamel on several teeth",
     "Cracks and inflammation at the corners of the mouth"
    ],
    "why": "Chronic, minimal blood loss that is not seen in the stool is occult bleeding, revealed by a positive fecal occult blood test or a microcytic anaemia. Slow, chronic blood loss causes iron deficiency anaemia, which the dysphagia and reflux lectures list as an alarm sign of digestive disease, and the oral sign the slides link to iron deficiency anaemia is angular cheilitis, cracks and inflammation at the corners of the mouth.",
    "notes": [
     "White plaques on the tongue are oral candidiasis, a fungal infection, not a sign of blood loss.",
     "Dry mucous membranes are given as a sign of dehydration, not of slow, chronic blood loss.",
     "Dental erosions are given as an extra-digestive sign of gastro-oesophageal reflux, from acid reaching the mouth, not as a sign of iron deficiency.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-exam/07.webp",
      "lec": "Digestive physical examination",
      "n": 7
     },
     {
      "src": "files/slides/semio-gi-bleeding/04.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 4
     },
     {
      "src": "files/slides/semio-gi-bleeding/09.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 9
     },
     {
      "src": "files/slides/semio-gi-dysphagia/20.webp",
      "lec": "Dysphagia",
      "n": 20
     },
     {
      "src": "files/slides/semio-gi-gerd/10.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 10
     },
     {
      "src": "files/slides/semio-gi-gerd/12.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 12
     },
     {
      "src": "files/slides/semio-gi-vomiting/13.webp",
      "lec": "Nausea and vomiting",
      "n": 13
     }
    ],
    "answer": 3
   }
  ],
  "teach": true
 },
 {
  "id": "semio-v-solids-liquids-young",
  "subject": "semio",
  "lecs": [
   "semio-gi-dysphagia"
  ],
  "title": "Water sticks as much as bread",
  "stem": "A 22-year-old woman has had difficulty swallowing both solids and liquids for one month, with nausea and vomiting of undigested food, and she has lost 5 kg over 3 months. She has had similar symptoms on and off for about 2 years, and antacids did not help. Her vital signs, abdomen, cranial nerves and motor and sensory examination are normal. Upper GI endoscopy shows a dilated lower oesophagus with normal mucosa.",
  "qs": [
   {
    "q": "Which mechanism best explains her dysphagia, and which test would show it?",
    "options": [
     "A fibrotic peptic stricture, shown by oesophageal manometry",
     "A sphincter that fails to relax, shown by 24 hour pH monitoring",
     "A sphincter that fails to relax, shown by oesophageal manometry",
     "A fibrotic peptic stricture, shown by 24 hour pH monitoring"
    ],
    "why": "Dysphagia for solids and liquids alike, coming and going over 2 years, points to a functional or motor disorder rather than an obstruction, which would affect solids first. With a dilated oesophagus and normal mucosa this is achalasia, a failure of the lower oesophageal sphincter to relax with absent peristalsis. Manometry measures peristalsis and sphincter relaxation, and it was abnormal in this patient.",
    "notes": [
     "A peptic stricture is an organic narrowing that follows long-standing reflux and affects mainly solids. Her endoscopy shows normal mucosa, and manometry is the test for motor disorders, not strictures.",
     "pH monitoring is the reference test for acid reflux. Failure of the sphincter to relax is measured by manometry.",
     "",
     "A peptic stricture affects mainly solids after long-standing reflux, and pH monitoring measures acid reflux. Neither fits dysphagia for liquids and solids with a dilated oesophagus."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-dysphagia/07.webp",
      "lec": "Dysphagia",
      "n": 7
     },
     {
      "src": "files/slides/semio-gi-dysphagia/09.webp",
      "lec": "Dysphagia",
      "n": 9
     },
     {
      "src": "files/slides/semio-gi-dysphagia/12.webp",
      "lec": "Dysphagia",
      "n": 12
     },
     {
      "src": "files/slides/semio-gi-dysphagia/13.webp",
      "lec": "Dysphagia",
      "n": 13
     },
     {
      "src": "files/slides/semio-gi-dysphagia/15.webp",
      "lec": "Dysphagia",
      "n": 15
     },
     {
      "src": "files/slides/semio-gi-dysphagia/16.webp",
      "lec": "Dysphagia",
      "n": 16
     },
     {
      "src": "files/slides/semio-gi-gerd/15.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 15
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Achalasia cardia: A case report in young female",
   "j": "Subedi D et al. Clinical Case Reports, 2024",
   "pub": "Clinical Case Reports, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11298990/"
  },
  "dx": "Type II achalasia of the cardia, with a narrowing at the gastro-oesophageal junction and a dilated oesophagus on barium swallow, and failed peristalsis with incomplete sphincter relaxation on manometry. The subtypes and the balloon dilatation are beyond the course."
 },
 {
  "id": "semio-v-centenarian-dysphagia",
  "subject": "semio",
  "lecs": [
   "semio-gi-dysphagia"
  ],
  "title": "First bread, then soup",
  "stem": "A 101-year-old man with gastro-oesophageal reflux disease, hypertension and atrial fibrillation has had 3 months of worsening difficulty swallowing, first with solids and then with liquids. He eats poorly, has lost weight without trying, and has had an aspiration pneumonia.",
  "qs": [
   {
    "q": "What kind of lesion does this pattern point to, and which first-line test confirms it?",
    "options": [
     "A mass pressing from outside, confirmed by CT of the chest",
     "A pharyngeal pouch, confirmed by a barium swallow study",
     "A lesion blocking the lumen, confirmed by endoscopy with biopsy",
     "A sphincter that fails to relax, confirmed by manometry"
    ],
    "why": "Dysphagia for solids first and then liquids, getting worse over weeks, is the pattern of an organic obstruction of the lumen, and weight loss with old age makes cancer the first concern. Upper GI endoscopy is the first-line test, because it shows the mucosa and allows biopsies. In this patient it found a tumour that biopsy confirmed as an adenocarcinoma.",
    "notes": [
     "CT is used for staging or when extrinsic compression is suspected. It is not the first-line test, and it cannot take a biopsy.",
     "A Zenker diverticulum is an ENT cause studied by barium swallow, but progressive dysphagia with weight loss in an elderly man must first be investigated for cancer by endoscopy.",
     "",
     "A motor disorder such as achalasia gives dysphagia for liquids as much as solids, often from the onset, with a preserved general condition. Manometry is not the first-line test."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-dysphagia/03.webp",
      "lec": "Dysphagia",
      "n": 3
     },
     {
      "src": "files/slides/semio-gi-dysphagia/08.webp",
      "lec": "Dysphagia",
      "n": 8
     },
     {
      "src": "files/slides/semio-gi-dysphagia/09.webp",
      "lec": "Dysphagia",
      "n": 9
     },
     {
      "src": "files/slides/semio-gi-dysphagia/13.webp",
      "lec": "Dysphagia",
      "n": 13
     },
     {
      "src": "files/slides/semio-gi-dysphagia/14.webp",
      "lec": "Dysphagia",
      "n": 14
     },
     {
      "src": "files/slides/semio-gi-dysphagia/16.webp",
      "lec": "Dysphagia",
      "n": 16
     },
     {
      "src": "files/slides/semio-gi-dysphagia/18.webp",
      "lec": "Dysphagia",
      "n": 18
     },
     {
      "src": "files/slides/semio-gi-dysphagia/20.webp",
      "lec": "Dysphagia",
      "n": 20
     },
     {
      "src": "files/slides/semio-gi-dysphagia/21.webp",
      "lec": "Dysphagia",
      "n": 21
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Palliative External Beam Radiation Therapy for Dysphagia in a 101-Year-Old Man With Esophageal Adenocarcinoma",
   "j": "Ioannides PJ et al. Cureus, 2026",
   "pub": "Cureus, 2026",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12871446/"
  },
  "dx": "A stage III adenocarcinoma of the distal oesophagus reaching the gastro-oesophageal junction, confirmed by biopsy. The stent, ablations and radiotherapy are beyond the course."
 },
 {
  "id": "semio-v-nasal-speech-liquids",
  "subject": "semio",
  "lecs": [
   "semio-gi-dysphagia"
  ],
  "title": "Water through the nose",
  "stem": "A 64-year-old woman with a known multinodular goitre has had 4 days of slurred, nasal speech and difficulty swallowing liquids, with liquids coming back through her nose. A head CT shows only mild chronic ischaemic changes, and flexible laryngoscopy shows no disease of the vocal folds.",
  "qs": [
   {
    "q": "At which level is her swallowing problem, and which group of causes fits best?",
    "options": [
     "Oesophageal, from compression of the oesophagus by her goitre",
     "Oropharyngeal, from a neurological or neuromuscular disease",
     "Oesophageal, from a motor disorder like achalasia",
     "Oropharyngeal, from a tumour growing in the larynx"
    ],
    "why": "Difficulty starting the swallow with nasal regurgitation is oropharyngeal dysphagia, and the slides give neurological, muscular and ENT causes for it. Laryngoscopy has excluded a laryngeal lesion, and her slurred, nasal speech fits a neuromuscular disease such as myasthenia gravis, which the slides list among neurological causes. Her antibodies later confirmed myasthenia gravis.",
    "notes": [
     "Extrinsic compression causes oesophageal dysphagia, felt as food sticking behind the sternum. Nasal regurgitation places her problem higher, in the oropharynx.",
     "",
     "Achalasia gives oesophageal dysphagia, with food sticking behind the sternum. Nasal regurgitation and nasal speech point to the oropharynx instead.",
     "Laryngeal cancer is an ENT cause of oropharyngeal dysphagia, but her laryngoscopy shows no disease of the vocal folds."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-dysphagia/04.webp",
      "lec": "Dysphagia",
      "n": 4
     },
     {
      "src": "files/slides/semio-gi-dysphagia/06.webp",
      "lec": "Dysphagia",
      "n": 6
     },
     {
      "src": "files/slides/semio-gi-dysphagia/10.webp",
      "lec": "Dysphagia",
      "n": 10
     },
     {
      "src": "files/slides/semio-gi-dysphagia/16.webp",
      "lec": "Dysphagia",
      "n": 16
     },
     {
      "src": "files/slides/semio-gi-dysphagia/18.webp",
      "lec": "Dysphagia",
      "n": 18
     },
     {
      "src": "files/slides/semio-gi-dysphagia/19.webp",
      "lec": "Dysphagia",
      "n": 19
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Bulbar Manifestation of Myasthenia Gravis Initially Attributed to Goiter: A Case Report",
   "j": "El Zoert Z et al. OTO Open, 2025",
   "pub": "OTO Open, 2025",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12745178/"
  },
  "dx": "Bulbar myasthenia gravis, with acetylcholine receptor antibodies at 15 nmol/L. Her goitre was removed before the diagnosis was made, and the treatment is beyond the course."
 },
 {
  "id": "semio-v-swallow-heart-failure",
  "subject": "semio",
  "lecs": [
   "semio-gi-dysphagia"
  ],
  "title": "Dysphagia that diuretics relieve",
  "stem": "A 76-year-old man with dilated cardiomyopathy and a reduced ejection fraction is admitted for repeated episodes of difficulty swallowing solid food, which over 11 months has spread to liquids. Each episode is almost always followed by breathlessness lasting 1 or 2 days, and both settle with diuretics. His chest X-ray shows cardiomegaly, and his upper GI endoscopy is normal.",
  "qs": [
   {
    "q": "Which mechanism best explains his dysphagia, and which test would show it?",
    "options": [
     "Pressure on the oesophagus from outside, shown by CT",
     "A tumour narrowing the lumen, shown by endoscopy with biopsy",
     "Loss of peristalsis with a tight sphincter, shown by manometry",
     "Weak swallowing muscles in the throat, shown by laryngoscopy"
    ],
    "why": "His dysphagia comes and goes with his heart failure and his endoscopy shows no lesion of the mucosa, so the oesophagus is most likely pressed from outside. An enlarged left atrium is one of the extrinsic causes in the slides, and CT is the test for extrinsic compression. In this patient CT showed a giant left atrium pushing the middle oesophagus backward.",
    "notes": [
     "",
     "A tumour is the first concern in progressive dysphagia, but his endoscopy is normal, and his episodes settle with diuretics.",
     "Manometry looks for motor disorders such as achalasia, but nothing in his story suggests one, and his episodes follow his heart failure and settle with diuretics.",
     "Laryngoscopy looks for pharyngeal and laryngeal disease. His problem is with food passing down, not starting the swallow, and it follows his heart failure."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-dysphagia/06.webp",
      "lec": "Dysphagia",
      "n": 6
     },
     {
      "src": "files/slides/semio-gi-dysphagia/07.webp",
      "lec": "Dysphagia",
      "n": 7
     },
     {
      "src": "files/slides/semio-gi-dysphagia/13.webp",
      "lec": "Dysphagia",
      "n": 13
     },
     {
      "src": "files/slides/semio-gi-dysphagia/16.webp",
      "lec": "Dysphagia",
      "n": 16
     },
     {
      "src": "files/slides/semio-gi-dysphagia/18.webp",
      "lec": "Dysphagia",
      "n": 18
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Dysphagia as an early sign of cardiac decompensation in elderly: case report",
   "j": "Matta A et al. European Heart Journal: Case Reports, 2020",
   "pub": "the European Heart Journal: Case Reports, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7501929/"
  },
  "dx": "Dysphagia from extrinsic compression of the middle oesophagus by a giant left atrium during episodes of volume overload, in dilated cardiomyopathy with mitral regurgitation. The diuretic management is beyond the course."
 },
 {
  "id": "semio-v-chocolate-cough",
  "subject": "semio",
  "lecs": [
   "semio-gi-gerd"
  ],
  "title": "A cough that chocolate makes worse",
  "stem": "A 27-year-old man has had a dry cough for one week, worse at night and after meals, and 3 days after it began his voice became hoarse. He has a mild runny nose and denies heartburn, regurgitation, dysphagia, nausea, vomiting and abdominal pain. His cough consistently gets worse after he eats chocolate, especially at night. An antitussive syrup did not help, his vital signs are normal, his pharynx is mildly red and his lungs and chest X-ray are clear.",
  "qs": [
   {
    "q": "Which mechanism best explains why chocolate makes his cough worse?",
    "options": [
     "It relaxes the diaphragmatic crura, so the opening around the oesophagus widens",
     "It acts as an allergen in the bronchi, so the small airways narrow as in asthma",
     "It raises the pressure inside the abdomen, so the stomach is pushed upward",
     "It lowers the tone of the lower oesophageal sphincter, so gastric contents rise"
    ],
    "why": "A night and after-meal cough with hoarseness and a red pharynx, without heartburn, fits an extra-digestive form of reflux. Chocolate is one of the foods that decrease the tone of the lower oesophageal sphincter, the barrier that normally stops reflux, so more gastric contents rise toward the larynx and airways. He recovered on acid suppression and by avoiding trigger foods.",
    "notes": [
     "The crura are part of the barrier, but the slides list chocolate among the foods that lower the tone of the lower oesophageal sphincter, not as acting on the diaphragm.",
     "His lungs and chest X-ray are clear. The slides list chocolate among foods that lower sphincter tone, and the asthma-like symptoms of reflux come from micro-aspiration.",
     "Raised intra-abdominal pressure is a predisposing factor, but the slides give obesity, pregnancy and tight clothing as its causes, not foods.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-gerd/05.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 5
     },
     {
      "src": "files/slides/semio-gi-gerd/06.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 6
     },
     {
      "src": "files/slides/semio-gi-gerd/10.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 10
     },
     {
      "src": "files/slides/semio-gi-gerd/11.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 11
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Silent Gastroesophageal Reflux Disease Presenting With Acute Cough and Poor Response to Antitussives: A Case Report",
   "j": "Muafa HM. Clinical Medicine Insights: Case Reports, 2026",
   "pub": "Clinical Medicine Insights: Case Reports, 2026",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13133487/"
  },
  "dx": "Silent gastro-oesophageal reflux disease with only extra-digestive symptoms, cough and hoarseness, which cleared within 4 weeks of a proton pump inhibitor and avoiding trigger foods."
 },
 {
  "id": "semio-v-hoarse-no-heartburn",
  "subject": "semio",
  "lecs": [
   "semio-gi-gerd"
  ],
  "title": "Hoarse, coughing and no heartburn",
  "stem": "A 27-year-old man has had a dry cough for a week, worse at night and after meals, and his voice has become hoarse. Eating chocolate makes the cough worse. He has no heartburn, no regurgitation and no dysphagia. An antitussive syrup did not help, and his lungs and chest X-ray are clear.",
  "qs": [
   {
    "q": "If his doctors had to prove that reflux causes his symptoms, which statement would be correct?",
    "options": [
     "Impedancemetry is the reference test, because it also detects non-acid reflux",
     "A 24 hour pH study is the reference test, because it measures acid exposure over a whole day",
     "Manometry is the reference test, because it measures sphincter pressure",
     "Endoscopy is the reference test, because a normal result excludes reflux"
    ],
    "why": "The diagnosis of reflux is clinical only in typical forms with heartburn and regurgitation. He has neither, only extra-digestive symptoms, which is one of the situations where tests are justified. 24 hour oesophageal pH monitoring is the reference test for pathological acid reflux and is particularly useful in atypical forms. In this patient the diagnosis was in fact made clinically, by his response to a proton pump inhibitor.",
    "notes": [
     "Impedancemetry does detect non-acid reflux episodes, but the slides give 24 hour pH monitoring as the reference test for pathological acid reflux.",
     "",
     "Manometry evaluates sphincter pressure and motility, but the reference test for pathological acid reflux is pH monitoring.",
     "A normal endoscopy does not exclude reflux, because many patients have non-erosive reflux disease."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-gerd/13.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 13
     },
     {
      "src": "files/slides/semio-gi-gerd/14.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 14
     },
     {
      "src": "files/slides/semio-gi-gerd/15.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 15
     },
     {
      "src": "files/slides/semio-gi-gerd/18.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 18
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Silent Gastroesophageal Reflux Disease Presenting With Acute Cough and Poor Response to Antitussives: A Case Report",
   "j": "Muafa HM. Clinical Medicine Insights: Case Reports, 2026",
   "pub": "Clinical Medicine Insights: Case Reports, 2026",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13133487/"
  },
  "dx": "Silent gastro-oesophageal reflux disease with only extra-digestive symptoms, which cleared within 4 weeks of a proton pump inhibitor and avoiding trigger foods."
 },
 {
  "id": "semio-v-stomach-in-chest",
  "subject": "semio",
  "lecs": [
   "semio-gi-gerd"
  ],
  "title": "Part of the stomach above the diaphragm",
  "stem": "A 37-year-old woman with past gastritis and anaemia that needed transfusions has had 2 years of burning epigastric pain, worse with eating and fasting, with nausea and non-bloody vomiting. For 2 weeks she has been dizzy, lightheaded and short of breath, and she is pale. Her haemoglobin is 5.6 g/dL, her MCV 56.7 fL and her ferritin 2 ng/mL. A chest X-ray shows part of her stomach inside the thorax.",
  "qs": [
   {
    "q": "Which finding makes endoscopy necessary, and how does her X-ray finding favour reflux?",
    "options": [
     "Her epigastric burning, and a hernia that raises the pressure in the abdomen",
     "Her iron deficiency anaemia, and a hernia that weakens the sphincter and crura barrier",
     "Her epigastric burning, and a hernia that weakens the sphincter and crura barrier",
     "Her iron deficiency anaemia, and a hernia that raises the pressure in the abdomen"
    ],
    "why": "Iron deficiency anaemia is one of the alarm signs of reflux, and any alarm sign requires endoscopy. Part of the stomach above the diaphragm is a hiatal hernia, the most frequent anatomical cause of reflux, because it weakens the barrier formed by the lower oesophageal sphincter and the diaphragmatic crura. Endoscopy found an 8 cm hiatal hernia with ulcers inside it and mild reflux oesophagitis.",
    "notes": [
     "Epigastric burning is an ordinary digestive sign of reflux, not an alarm sign. Raised intra-abdominal pressure comes from obesity, pregnancy or tight clothing, while a hiatal hernia weakens the barrier of the sphincter and the crura.",
     "",
     "The mechanism is right, but epigastric burning is one of the ordinary digestive signs of reflux, not an alarm sign.",
     "The anaemia is the right alarm sign, but the slides give obesity, pregnancy and tight clothing as the causes of raised intra-abdominal pressure. A hiatal hernia favours reflux by weakening the barrier of the sphincter and the crura."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-gerd/05.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 5
     },
     {
      "src": "files/slides/semio-gi-gerd/06.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 6
     },
     {
      "src": "files/slides/semio-gi-gerd/09.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 9
     },
     {
      "src": "files/slides/semio-gi-gerd/12.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 12
     },
     {
      "src": "files/slides/semio-gi-gerd/14.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 14
     },
     {
      "src": "files/slides/semio-gi-gerd/16.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 16
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "A Case of Cameron Lesions: An Overlooked Cause of Anemia in Patients With Gastrointestinal Bleeding and Hiatal Hernia",
   "j": "Le PTV et al. Cureus, 2024",
   "pub": "Cureus, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11346328/"
  },
  "dx": "Cameron lesions inside a large para-oesophageal hiatal hernia causing severe iron deficiency anaemia, with mild reflux oesophagitis and Helicobacter pylori gastritis. Cameron lesions, the hernia repair and the eradication treatment are beyond the course."
 },
 {
  "id": "semio-v-years-of-heartburn-stricture",
  "subject": "semio",
  "lecs": [
   "semio-gi-gerd",
   "semio-gi-dysphagia"
  ],
  "title": "Fifteen years of heartburn, then meat sticks",
  "stem": "A 45-year-old man has had heartburn and regurgitation of acid into his mouth for 15 years, which antacids partly relieve. For the last year, solid food such as meat has slowly started to stick behind his sternum, while liquids pass normally. He has not lost weight and feels well otherwise.",
  "qs": [
   {
    "q": "Which lesion best explains the new symptom, and through which process?",
    "options": [
     "Peptic oesophagitis, from erosions that bleed into the lumen",
     "Achalasia, from a sphincter that fails to relax",
     "Barrett oesophagus, from metaplasia of the mucosa",
     "A peptic stricture, from fibrosis narrowing the lumen"
    ],
    "why": "Slowly progressive dysphagia mainly for solids, after long-standing heartburn and regurgitation, with no general deterioration, is the picture of a peptic stricture. Repeated acid exposure inflames the oesophagus, and healing by fibrosis narrows the lumen, which obstructs solids first. The dysphagia is an alarm sign, so he still needs endoscopy.",
    "notes": [
     "Peptic oesophagitis is inflammation, and its erosions can bleed. The slides tie dysphagia to the fibrotic narrowing that can follow it.",
     "Achalasia is a motor disorder with dysphagia for liquids as well as solids from the onset. He swallows liquids normally.",
     "Barrett oesophagus is a metaplasia of the mucosa with a cancer risk. The slides give fibrotic narrowing, not metaplasia, as the complication that causes dysphagia.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-gerd/07.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 7
     },
     {
      "src": "files/slides/semio-gi-gerd/08.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 8
     },
     {
      "src": "files/slides/semio-gi-gerd/12.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 12
     },
     {
      "src": "files/slides/semio-gi-gerd/17.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 17
     },
     {
      "src": "files/slides/semio-gi-dysphagia/09.webp",
      "lec": "Dysphagia",
      "n": 9
     },
     {
      "src": "files/slides/semio-gi-dysphagia/15.webp",
      "lec": "Dysphagia",
      "n": 15
     },
     {
      "src": "files/slides/semio-gi-dysphagia/16.webp",
      "lec": "Dysphagia",
      "n": 16
     }
    ],
    "answer": 3
   }
  ],
  "teach": true
 },
 {
  "id": "semio-v-retching-pregnancy-blood",
  "subject": "semio",
  "lecs": [
   "semio-gi-vomiting",
   "semio-gi-bleeding"
  ],
  "title": "Blood after retching",
  "stem": "A 24-year-old woman with scleroderma is admitted in the third trimester of pregnancy with premature rupture of membranes, generalised pitting oedema and albuminuria, and ultrasound shows that her fetus has died. The next day she has intractable vomiting and retching, followed by about 300 mL of vomited blood. She is pale and moderately dehydrated, with a blood pressure of 130/90 mmHg and a heart rate of 106/min, and her haemoglobin falls from 9.7 to 7.6 g/dL within 12 hours.",
  "qs": [
   {
    "q": "Which lesion most likely explains the blood, and how did it form?",
    "options": [
     "A full rupture of the oesophageal wall from forceful vomiting, leaking into the mediastinum",
     "Oesophageal varices that burst, from high pressure in the portal vein",
     "A peptic ulcer of the stomach, from long-term use of anti-inflammatories",
     "A mucosal tear at the oesophagogastric junction, from forceful vomiting"
    ],
    "why": "The blood appeared only after repeated forceful vomiting and retching, which is the setting of a Mallory-Weiss tear. Forceful vomiting tears the mucosa at the junction of the stomach and oesophagus, and the tear bleeds. Endoscopy found an actively bleeding tear near the oesophagogastric junction.",
    "notes": [
     "Boerhaave syndrome also follows forceful vomiting, but the slides describe it as a leak of contents into the mediastinum. The complication they tie to bleeding is the Mallory-Weiss tear.",
     "Varices come from portal hypertension and are suspected when there are signs of liver disease. Nothing in her story suggests liver disease.",
     "A peptic ulcer is a cause of upper GI bleeding, but she is not described as taking anti-inflammatory drugs, and her bleeding began right after a bout of forceful vomiting.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-vomiting/30.webp",
      "lec": "Nausea and vomiting",
      "n": 30
     },
     {
      "src": "files/slides/semio-gi-vomiting/11.webp",
      "lec": "Nausea and vomiting",
      "n": 11
     },
     {
      "src": "files/slides/semio-gi-bleeding/13.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 13
     },
     {
      "src": "files/slides/semio-gi-bleeding/16.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 16
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "A Case of Mallory-Weiss Syndrome Complicating Pregnancy in a Patient with Scleroderma",
   "j": "Cho KH et al. The Korean Journal of Internal Medicine, 2003",
   "pub": "the Korean Journal of Internal Medicine, 2003",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4531641/"
  },
  "dx": "A Mallory-Weiss tear near the oesophagogastric junction with active bleeding, treated by endoscopic ligation and injection. She then developed eclampsia, which is beyond the course."
 },
 {
  "id": "semio-v-undigested-after-meals",
  "subject": "semio",
  "lecs": [
   "semio-gi-vomiting"
  ],
  "title": "Undigested food after meals",
  "stem": "A 54-year-old man has had burning epigastric pain for 3 years, often before a delayed meal and at midnight, and later bloating. For 3 weeks he has been vomiting again and again, mostly after meals, and the vomit contains undigested food. He has lost 5 kg in a month and feels very weak. He has no fever or diarrhoea.",
  "qs": [
   {
    "q": "What is the most likely problem, and which test should look for it?",
    "options": [
     "A narrowed stomach outlet, looked for by upper GI endoscopy",
     "Raised intracranial pressure, looked for by cerebral CT",
     "A low bowel obstruction, looked for by abdominal CT",
     "Gallbladder disease, looked for by abdominal ultrasound"
    ],
    "why": "Vomiting of undigested food points to a gastric emptying disorder such as a gastric outlet obstruction. With years of epigastric pain, a peptic lesion of the pylorus is likely, and upper GI endoscopy is indicated for suspected obstruction or mucosal lesions. Endoscopy found a narrowed pylorus with giant gastric ulcers.",
    "notes": [
     "",
     "Raised intracranial pressure is suggested by headache, papilledema or altered consciousness, none of which he has, and it does not explain undigested food.",
     "A low bowel obstruction gives bilious or feculent vomiting, not undigested food, and his years of epigastric pain point higher up.",
     "Ultrasound evaluates the gallbladder, liver and pancreas, but undigested food in the vomit points to a gastric emptying problem, and ultrasound cannot see the pyloric mucosa or take biopsies."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-vomiting/10.webp",
      "lec": "Nausea and vomiting",
      "n": 10
     },
     {
      "src": "files/slides/semio-gi-vomiting/11.webp",
      "lec": "Nausea and vomiting",
      "n": 11
     },
     {
      "src": "files/slides/semio-gi-vomiting/15.webp",
      "lec": "Nausea and vomiting",
      "n": 15
     },
     {
      "src": "files/slides/semio-gi-vomiting/16.webp",
      "lec": "Nausea and vomiting",
      "n": 16
     },
     {
      "src": "files/slides/semio-gi-vomiting/19.webp",
      "lec": "Nausea and vomiting",
      "n": 19
     },
     {
      "src": "files/slides/semio-gi-vomiting/20.webp",
      "lec": "Nausea and vomiting",
      "n": 20
     },
     {
      "src": "files/slides/semio-gi-vomiting/21.webp",
      "lec": "Nausea and vomiting",
      "n": 21
     },
     {
      "src": "files/slides/semio-gi-vomiting/22.webp",
      "lec": "Nausea and vomiting",
      "n": 22
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Gastric Outlet Obstruction due to Peptic Ulcer Disease",
   "j": "Sejati A, Fauzi A. The Indonesian Journal of Gastroenterology, Hepatology, and Digestive Endoscopy, 2011",
   "pub": "the Indonesian Journal of Gastroenterology, Hepatology, and Digestive Endoscopy, 2011",
   "u": "https://www.ina-jghe.com/index.php/jghe/article/view/329/0"
  },
  "dx": "Gastric outlet obstruction from pyloric stenosis due to peptic ulcer disease, with giant gastric ulcers and pangastritis. Balloon dilatation of the pylorus is beyond the course."
 },
 {
  "id": "semio-v-weak-after-weeks-vomiting",
  "subject": "semio",
  "lecs": [
   "semio-gi-vomiting"
  ],
  "title": "Weak after three weeks of vomiting",
  "stem": "A 54-year-old man has been vomiting after meals for 3 weeks, and he has lost 5 kg in a month and feels very weak. His blood tests show a serum potassium of 2.72 mEq/L.",
  "qs": [
   {
    "q": "Which test does his potassium result call for, and why?",
    "options": [
     "A cerebral CT, because low potassium can trigger seizures",
     "A cerebral CT, because low potassium can cause brain swelling",
     "A blood glucose, because low potassium can lead to ketoacidosis",
     "An ECG, because low potassium can disturb the heart rhythm"
    ],
    "why": "Hypokalaemia is one of the hydro-electrolytic complications of vomiting, together with hyponatraemia, metabolic alkalosis and dehydration. The slides ask for an ECG when an electrolyte imbalance is suspected, particularly hypokalaemia, because it can affect the heart rhythm. His potassium was corrected by mouth, and his vomiting came from a gastric outlet obstruction.",
    "notes": [
     "Seizures are not the danger the slides tie to low potassium. A cerebral CT looks for a central cause of vomiting, while hypokalaemia calls for an ECG because it can affect the heart rhythm.",
     "Brain swelling is not the danger the slides tie to low potassium. A cerebral CT looks for a central cause of vomiting, while hypokalaemia calls for an ECG because it can affect the heart rhythm.",
     "Blood glucose is checked to rule out diabetic ketoacidosis as a cause of vomiting. Low potassium does not lead to ketoacidosis, and the slides tie it to the heart rhythm.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-vomiting/18.webp",
      "lec": "Nausea and vomiting",
      "n": 18
     },
     {
      "src": "files/slides/semio-gi-vomiting/22.webp",
      "lec": "Nausea and vomiting",
      "n": 22
     },
     {
      "src": "files/slides/semio-gi-vomiting/25.webp",
      "lec": "Nausea and vomiting",
      "n": 25
     },
     {
      "src": "files/slides/semio-gi-vomiting/29.webp",
      "lec": "Nausea and vomiting",
      "n": 29
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Gastric Outlet Obstruction due to Peptic Ulcer Disease",
   "j": "Sejati A, Fauzi A. The Indonesian Journal of Gastroenterology, Hepatology, and Digestive Endoscopy, 2011",
   "pub": "the Indonesian Journal of Gastroenterology, Hepatology, and Digestive Endoscopy, 2011",
   "u": "https://www.ina-jghe.com/index.php/jghe/article/view/329/0"
  },
  "dx": "Gastric outlet obstruction from pyloric stenosis due to peptic ulcer disease, with giant gastric ulcers and pangastritis. Balloon dilatation of the pylorus is beyond the course. His potassium was corrected by mouth."
 },
 {
  "id": "semio-v-vomiting-swollen-discs",
  "subject": "semio",
  "lecs": [
   "semio-gi-vomiting"
  ],
  "title": "Reflux, vomiting and swollen optic discs",
  "stem": "An 18-year-old man has had acid reflux with vomiting for about 2 years, and for a few months he has had difficulty swallowing, eating only soft foods, with weight loss. At an eye examination his visual acuity is 20/20 in both eyes, but both optic discs are swollen, a bilateral papilledema. He has a mildly ataxic finger to nose test, an ataxic gait and a positive Romberg sign.",
  "qs": [
   {
    "q": "What does the eye finding mean for his vomiting, and which test should come next?",
    "options": [
     "A gastric emptying disorder, looked for by upper GI endoscopy",
     "Raised intracranial pressure, looked for by a cerebral CT",
     "Complicated reflux disease, looked for by 24 hour pH monitoring",
     "A metabolic cause such as uraemia, looked for by renal tests"
    ],
    "why": "Papilledema is a sign of raised intracranial pressure, and with his gait and coordination signs it points to a central nervous system cause of his vomiting. A cerebral CT is among the paraclinical tests for such causes. In this patient MRI, which is often preferred for the back of the skull, a point beyond the course, showed a tumour in the floor of the fourth ventricle with obstructive hydrocephalus.",
    "notes": [
     "A gastric emptying disorder causes vomiting of undigested food, but it does not swell the optic discs. Papilledema signals raised intracranial pressure.",
     "",
     "He does have reflux with vomiting, but reflux does not swell the optic discs or make the gait ataxic. Papilledema signals raised intracranial pressure.",
     "Uraemia is a metabolic cause of chronic vomiting, but papilledema with an ataxic gait points to the brain, not the kidneys."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-vomiting/11.webp",
      "lec": "Nausea and vomiting",
      "n": 11
     },
     {
      "src": "files/slides/semio-gi-vomiting/16.webp",
      "lec": "Nausea and vomiting",
      "n": 16
     },
     {
      "src": "files/slides/semio-gi-vomiting/18.webp",
      "lec": "Nausea and vomiting",
      "n": 18
     },
     {
      "src": "files/slides/semio-gi-vomiting/22.webp",
      "lec": "Nausea and vomiting",
      "n": 22
     },
     {
      "src": "files/slides/semio-gi-vomiting/25.webp",
      "lec": "Nausea and vomiting",
      "n": 25
     },
     {
      "src": "files/slides/semio-gi-vomiting/27.webp",
      "lec": "Nausea and vomiting",
      "n": 27
     },
     {
      "src": "files/slides/semio-gi-vomiting/28.webp",
      "lec": "Nausea and vomiting",
      "n": 28
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "A Case Report of Papilledema Secondary to Hemangioblastoma",
   "j": "Jeschke KB et al. Clinical Insights in Eyecare, 2023",
   "pub": "Clinical Insights in Eyecare, 2023",
   "u": "https://clinicalinsightsineyecare.scholasticahq.com/article/68165-a-case-report-of-papilledema-secondary-to-hemangioblastoma"
  },
  "dx": "A haemangioblastoma in the floor of the fourth ventricle with obstructive hydrocephalus and bilateral papilledema, removed by suboccipital craniotomy. The tumour type is beyond the course."
 },
 {
  "id": "semio-v-calcium-vomiting-constipation",
  "subject": "semio",
  "lecs": [
   "semio-gi-vomiting",
   "semio-gi-constipation"
  ],
  "title": "Vomiting, constipation and a high calcium",
  "stem": "A 77-year-old woman has 3 months of progressively worse constipation, intermittent nausea and vomiting, and about 15 kg of weight loss without trying. Two doses of polyethylene glycol produce no bowel movement, CT shows faecal loading throughout the colon, and upper endoscopy shows no gastric or duodenal ulcer. Her serum calcium is 15.59 mg/dL.",
  "qs": [
   {
    "q": "How does this calcium result best fit her symptoms?",
    "options": [
     "It is a result of the laxatives she was given for her constipation",
     "It is a result of vomiting, through the loss of gastric juice",
     "It explains her vomiting, but the constipation needs another cause",
     "It is a metabolic cause of vomiting that also slows the colon"
    ],
    "why": "Hypercalcaemia appears in the slides both among the metabolic causes of vomiting, on the acute vomiting slide, and among the metabolic causes of secondary constipation, where hormonal and metabolic disorders slow gut motility. One finding therefore explains both complaints. The slides place hypercalcaemia on the acute vomiting list, while hers has been intermittent for 3 months, a small mismatch that does not change the link. Her hypercalcaemia came from a parathyroid adenoma, and her calcium returned to normal after it was removed.",
    "notes": [
     "Beyond the course, polyethylene glycol does not raise calcium. The slides list hypercalcaemia among the metabolic causes of both vomiting and secondary constipation.",
     "The complications of vomiting in the slides are hypokalaemia, hyponatraemia, metabolic alkalosis and dehydration, not a high calcium.",
     "The slides also list hypercalcaemia among the metabolic causes of secondary constipation, so the one finding explains both complaints.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-vomiting/15.webp",
      "lec": "Nausea and vomiting",
      "n": 15
     },
     {
      "src": "files/slides/semio-gi-vomiting/25.webp",
      "lec": "Nausea and vomiting",
      "n": 25
     },
     {
      "src": "files/slides/semio-gi-vomiting/29.webp",
      "lec": "Nausea and vomiting",
      "n": 29
     },
     {
      "src": "files/slides/semio-gi-constipation/10.webp",
      "lec": "Constipation",
      "n": 10
     },
     {
      "src": "files/slides/semio-gi-constipation/26.webp",
      "lec": "Constipation",
      "n": 26
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Constipation as an Atypical Presentation of Hyperparathyroidism: A Case Report",
   "j": "Xefteris I et al. The American Journal of Case Reports, 2025",
   "pub": "the American Journal of Case Reports, 2025",
   "u": "https://amjcaserep.com/abstract/full/idArt/949359"
  },
  "dx": "Severe hypercalcaemia from primary hyperparathyroidism due to a parathyroid adenoma, cured by surgery. The parathyroid hormone part and the treatment are beyond the course."
 },
 {
  "id": "semio-v-blood-then-black",
  "subject": "semio",
  "lecs": [
   "semio-gi-bleeding"
  ],
  "title": "Food, then blood, then black stools",
  "stem": "A 57-year-old man who had surgery for peptic ulcer disease five years ago has vomited food for two days, and then blood that began shortly after eating. In the last 24 hours he has vomited blood 25 to 30 times and passed 5 black stools. His vital signs are normal, his abdomen is benign and rectal examination finds melena.",
  "qs": [
   {
    "q": "Where does this bleeding most likely come from?",
    "options": [
     "Above the angle of Treitz, with a second source lower down for the melena",
     "Below the angle of Treitz, in the small intestine, where melena often starts",
     "Below the angle of Treitz, in the right colon, where melena can start",
     "Above the angle of Treitz, one upper source explaining both signs"
    ],
    "why": "Haematemesis means a lesion proximal to the angle of Treitz, and melena, black and tarry digested blood, usually comes from the upper GI tract as well. Together they place the source in the upper GI tract, so upper endoscopy is the first-line test. In this patient it found a bleeding tear in the descending duodenum, above the angle of Treitz.",
    "notes": [
     "Melena usually comes from the upper GI tract, so a single lesion above the angle of Treitz explains both the vomited blood and the black stools. Nothing points to a second source.",
     "Melena may come from the small intestine, but it usually comes from the upper GI tract, and haematemesis places the lesion above the angle of Treitz.",
     "The right colon can cause melena, but haematemesis places the lesion above the angle of Treitz, and melena usually comes from the upper GI tract too.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-bleeding/06.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 6
     },
     {
      "src": "files/slides/semio-gi-bleeding/07.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 7
     },
     {
      "src": "files/slides/semio-gi-bleeding/14.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 14
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Mallory-Weiss Tear in the Duodenum",
   "j": "Chouhan JS et al. ACG Case Reports Journal, 2014",
   "pub": "the ACG Case Reports Journal, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4435332/"
  },
  "dx": "A 1.5 cm linear Mallory-Weiss type tear in the descending duodenum with a visible bleeding vessel, treated at endoscopy with adrenaline, cautery and clips. A tear in the duodenum rather than at the oesophagogastric junction is very rare and beyond the course."
 },
 {
  "id": "semio-v-normal-hb-heavy-bleed",
  "subject": "semio",
  "lecs": [
   "semio-gi-bleeding"
  ],
  "title": "A normal haemoglobin after thirty bouts",
  "stem": "A 57-year-old man has vomited blood 25 to 30 times and passed 5 black stools in the last 24 hours. His vital signs are normal and his abdomen is benign. His first haemoglobin is 14.3 g/dL, and 12 hours later it is 10.7 g/dL.",
  "qs": [
   {
    "q": "How should the severity of his bleeding be judged at admission?",
    "options": [
     "As severe, because he has passed black stools five times",
     "As abundant, because haematemesis with melena defines abundant bleeding",
     "As minor, because his vital signs are still within normal limits",
     "As not yet assessable, until the haemoglobin has fallen"
    ],
    "why": "The slides state that haematemesis with melena means abundant bleeding, and that a normal haemoglobin does not rule out recent bleeding, because it takes time to fall. His haemoglobin did fall from 14.3 to 10.7 g/dL within 12 hours, and endoscopy found a vessel bleeding during the procedure.",
    "notes": [
     "Severe forms are defined by hypotension, polypnea, oliguria, altered consciousness or mottling, none of which he has. Melena alone does not make the bleeding severe.",
     "",
     "Warning and severe signs must be looked for, but normal vital signs do not make bleeding minor when there is haematemesis with melena.",
     "A normal haemoglobin does not rule out recent bleeding, so the grade is not put off until it falls. The combination of haematemesis and melena already defines it."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-bleeding/04.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 4
     },
     {
      "src": "files/slides/semio-gi-bleeding/09.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 9
     },
     {
      "src": "files/slides/semio-gi-bleeding/10.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 10
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Mallory-Weiss Tear in the Duodenum",
   "j": "Chouhan JS et al. ACG Case Reports Journal, 2014",
   "pub": "the ACG Case Reports Journal, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4435332/"
  },
  "dx": "A 1.5 cm linear Mallory-Weiss type tear in the descending duodenum with a visible bleeding vessel, treated at endoscopy with adrenaline, cautery and clips. A tear in the duodenum rather than at the oesophagogastric junction is very rare and beyond the course."
 },
 {
  "id": "semio-v-young-red-stools",
  "subject": "semio",
  "lecs": [
   "semio-gi-bleeding"
  ],
  "title": "Ten bloody stools at 41",
  "stem": "A 41-year-old man with no medical history has passed reddish-brown blood from the anus about ten times in 24 hours and feels weaker and weaker. He has no abdominal pain, nausea, vomiting, fever or weight loss. Rectal examination finds blood in the rectal vault with no external haemorrhoids or mass. His haemoglobin is 9.8 g/dL on admission and 6.2 g/dL 24 hours later. Upper endoscopy is normal, colonoscopy shows a blood clot in the bowel, and CT angiography shows contrast leaking from a terminal branch of the ileal artery.",
  "qs": [
   {
    "q": "Which lesion is the most likely source of the bleeding?",
    "options": [
     "Bleeding internal haemorrhoids",
     "A bleeding Meckel diverticulum",
     "A bleeding polyp",
     "Bleeding diverticular disease"
    ],
    "why": "Blood from the anus suggests a lower source, but upper endoscopy is normal and the contrast leaks from a branch of the ileal artery, so the source is in the small intestine. Of the options, only Meckel diverticulum is a small intestine lesion on the slides, which also list vascular malformations and tumours there. Surgery found a bleeding ulcer beside a Meckel diverticulum in the ileum.",
    "notes": [
     "Haemorrhoids are an anal cause on the slides, but CT angiography places the leak in a branch of the ileal artery, which supplies the small intestine, not the anus.",
     "",
     "The slides list polyps with cancer among the colorectal causes, but CT angiography places the leak in a branch of the ileal artery, which supplies the small intestine.",
     "Diverticular disease is a colorectal cause on the slides, but CT angiography places the leak in a branch of the ileal artery, which supplies the small intestine."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-bleeding/08.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 8
     },
     {
      "src": "files/slides/semio-gi-bleeding/14.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 14
     },
     {
      "src": "files/slides/semio-gi-bleeding/15.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 15
     },
     {
      "src": "files/slides/semio-gi-bleeding/17.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 17
     },
     {
      "src": "files/slides/semio-gi-bleeding/21.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 21
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Massive Gastrointestinal Hemorrhage in an Adult Caused by Meckel's Diverticulum: A Case Report",
   "j": "Zheng L et al. International Medical Case Reports Journal, 2025",
   "pub": "the International Medical Case Reports Journal, 2025",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12482944/"
  },
  "dx": "Bleeding from an ulcer beside a Meckel diverticulum in the ileum, treated by resection of the small bowel segment. The ectopic gastric mucosa that causes the ulcer is beyond the course."
 },
 {
  "id": "semio-v-pale-no-visible-blood",
  "subject": "semio",
  "lecs": [
   "semio-gi-bleeding"
  ],
  "title": "Pale and breathless at 37",
  "stem": "A 37-year-old woman with 2 years of burning epigastric pain, nausea and non-bloody vomiting has been dizzy, lightheaded and short of breath for 2 weeks, and she is pale. Her haemoglobin is 5.6 g/dL, her MCV 56.7 fL, her ferritin 2 ng/mL, and her blood film shows a microcytic anaemia consistent with iron deficiency.",
  "qs": [
   {
    "q": "No visible bleeding is reported. Which kind of blood loss best explains her anaemia?",
    "options": [
     "Melena she has missed, from an upper digestive lesion",
     "Occult bleeding, a minimal and chronic loss of blood",
     "Massive non-externalised bleeding over the last two weeks",
     "Haematochezia she has missed, from a lower digestive lesion"
    ],
    "why": "Her vomiting is non-bloody, and her anaemia is severe, microcytic and iron deficient, with a ferritin of 2 ng/mL, the mark of a slow loss over a long time. Minimal, chronic blood loss detected by microcytic anaemia or a fecal occult blood test is occult bleeding, and it may come from any part of the digestive tract. The report describes no black or bloody stools, and endoscopy found ulcers inside a large hiatal hernia.",
    "notes": [
     "Melena is a visible bleed of black, tarry, foul smelling stools. Her microcytic, iron deficient anaemia is how the slides say a minimal, chronic loss is detected, and that is occult bleeding.",
     "",
     "Massive non-externalised bleeding presents as shock and is diagnosed by gastric aspiration or rectal examination. Her microcytic, iron deficient anaemia is how the slides say a minimal, chronic loss is detected.",
     "Haematochezia is a visible bleed of fresh red blood from the anus. Her microcytic, iron deficient anaemia is how the slides say a minimal, chronic loss is detected, and that is occult bleeding."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-bleeding/04.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 4
     },
     {
      "src": "files/slides/semio-gi-bleeding/06.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 6
     },
     {
      "src": "files/slides/semio-gi-bleeding/07.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 7
     },
     {
      "src": "files/slides/semio-gi-bleeding/08.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 8
     },
     {
      "src": "files/slides/semio-gi-bleeding/09.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 9
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "A Case of Cameron Lesions: An Overlooked Cause of Anemia in Patients With Gastrointestinal Bleeding and Hiatal Hernia",
   "j": "Le PTV et al. Cureus, 2024",
   "pub": "Cureus, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11346328/"
  },
  "dx": "Cameron lesions inside a large para-oesophageal hiatal hernia causing severe iron deficiency anaemia, with mild reflux oesophagitis and Helicobacter pylori gastritis. Cameron lesions, the hernia repair and the eradication treatment are beyond the course."
 },
 {
  "id": "semio-v-constipation-weight-loss",
  "subject": "semio",
  "lecs": [
   "semio-gi-constipation"
  ],
  "title": "Three months without relief",
  "stem": "A 77-year-old woman with no past illnesses has pain in the left iliac fossa and constipation that has grown progressively worse over 3 months. Over the same period she has lost about 15 kg without trying and has had intermittent nausea and vomiting. Her abdomen is soft and tender in the left iliac fossa, with bowel sounds present, and her digital rectal examination is normal. Her blood count shows a normochromic normocytic anaemia, and two doses of polyethylene glycol produce no bowel movement.",
  "qs": [
   {
    "q": "Which approach should come first, and why?",
    "options": [
     "Colonoscopy, imaging and lab tests, as she has alarm symptoms",
     "Colonoscopy, imaging and lab tests, once functional tests are normal",
     "A colonic transit study and anorectal manometry, as she resists laxatives",
     "Defecography and anorectal manometry, as her rectal examination is normal"
    ],
    "why": "Weight loss and anaemia are alarm symptoms, and a recent, progressive constipation suggests a secondary cause. With alarm symptoms the algorithm leads to colonoscopy, imaging and lab tests to rule out organic disease, while functional tests are kept for primary constipation without alarm symptoms. Her blood tests found severe hypercalcaemia.",
    "notes": [
     "",
     "In the slides' algorithm, alarm symptoms lead straight to colonoscopy, imaging and lab tests. Functional tests are kept for primary constipation without alarm symptoms, so they do not come first.",
     "Failure of initial treatment is an indication for tests, but transit studies and manometry are functional tests for suspected primary constipation. Her weight loss and anaemia are alarm symptoms, which call for colonoscopy, imaging and lab tests first.",
     "Defecography and manometry are functional tests for suspected primary constipation. With weight loss and anaemia, organic disease must be ruled out first by colonoscopy, imaging and lab tests."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-constipation/09.webp",
      "lec": "Constipation",
      "n": 9
     },
     {
      "src": "files/slides/semio-gi-constipation/20.webp",
      "lec": "Constipation",
      "n": 20
     },
     {
      "src": "files/slides/semio-gi-constipation/23.webp",
      "lec": "Constipation",
      "n": 23
     },
     {
      "src": "files/slides/semio-gi-constipation/24.webp",
      "lec": "Constipation",
      "n": 24
     },
     {
      "src": "files/slides/semio-gi-constipation/25.webp",
      "lec": "Constipation",
      "n": 25
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Constipation as an Atypical Presentation of Hyperparathyroidism: A Case Report",
   "j": "Xefteris I et al. The American Journal of Case Reports, 2025",
   "pub": "the American Journal of Case Reports, 2025",
   "u": "https://amjcaserep.com/abstract/full/idArt/949359"
  },
  "dx": "Severe hypercalcaemia from primary hyperparathyroidism due to a parathyroid adenoma, cured by surgery. The parathyroid hormone part and the treatment are beyond the course."
 },
 {
  "id": "semio-v-vaginal-pressure-stool",
  "subject": "semio",
  "lecs": [
   "semio-gi-constipation"
  ],
  "title": "Twice a day, but never empty",
  "stem": "A 60-year-old woman has 3 years of progressively worse difficulty passing stool. She strains for about 15 minutes each time, feels she has not emptied completely and presses on her vagina to get the stool out. She opens her bowels twice a day, and her stools are soft and formed. Anal inspection is normal, and digital rectal examination finds normal sphincter tone and a bulge toward the vagina. Colonoscopy finds no lesion.",
  "qs": [
   {
    "q": "Which type of constipation is this, and which test would best show its cause?",
    "options": [
     "Slow transit constipation, shown by a colonic transit study",
     "Slow transit constipation, shown by defecography",
     "A defecatory disorder, shown by a colonic transit study",
     "A defecatory disorder, shown by defecography"
    ],
    "why": "Straining, a feeling of incomplete evacuation and manual help to evacuate, with frequent soft stools, point to a defecatory disorder, an outlet dysfunction, not slow transit. A bulge toward the vagina suggests a rectocele, one of its causes, and defecography identifies structural defects such as this. Defecography in this patient showed a large rectocele that held back barium.",
    "notes": [
     "She has soft stools twice a day, so her colon moves stool normally. Slow transit gives fewer than 3 hard stools a week.",
     "Slow transit constipation gives fewer than 3 stools a week with hard stools. She has soft stools twice a day.",
     "The type is right, but a colonic transit study measures how fast stool moves through the colon. Her problem is at the outlet, which defecography shows.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-constipation/08.webp",
      "lec": "Constipation",
      "n": 8
     },
     {
      "src": "files/slides/semio-gi-constipation/12.webp",
      "lec": "Constipation",
      "n": 12
     },
     {
      "src": "files/slides/semio-gi-constipation/16.webp",
      "lec": "Constipation",
      "n": 16
     },
     {
      "src": "files/slides/semio-gi-constipation/24.webp",
      "lec": "Constipation",
      "n": 24
     },
     {
      "src": "files/slides/semio-gi-constipation/27.webp",
      "lec": "Constipation",
      "n": 27
     },
     {
      "src": "files/slides/semio-gi-constipation/28.webp",
      "lec": "Constipation",
      "n": 28
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Transvaginal repair of rectocele for obstructed defecation syndrome: a case report",
   "j": "Zhang L et al. Journal of Surgical Case Reports, 2025",
   "pub": "the Journal of Surgical Case Reports, 2025",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11967856/"
  },
  "dx": "Obstructed defecation from a grade III rectocele, cured by transvaginal repair. The grading and the surgery are beyond the course."
 },
 {
  "id": "semio-v-cramps-before-exams",
  "subject": "semio",
  "lecs": [
   "semio-gi-constipation"
  ],
  "title": "Bloated before every exam",
  "stem": "A 24-year-old student has had infrequent bowel movements for 2 years, with abdominal discomfort, bloating and cramping. Her symptoms get clearly worse during exam periods and when she is anxious. She has no weight loss, rectal bleeding or anaemia and no family history of colorectal cancer, and her examination, including the digital rectal examination, is normal.",
  "qs": [
   {
    "q": "Which mechanism best explains her symptoms?",
    "options": [
     "Increased visceral sensitivity with a disturbed gut and brain interaction",
     "Pelvic floor muscles that tighten under stress and fail to relax at defecation",
     "A slowly growing colonic tumour that narrows the lumen of the bowel",
     "A metabolic disorder such as hypercalcaemia that slows colonic motility"
    ],
    "why": "Infrequent stools with discomfort, bloating and cramping, worse with stress and without alarm symptoms, fit constipation-predominant irritable bowel syndrome. The slides explain it by increased visceral hypersensitivity and a disruption of the normal gut and brain interaction, with stress and anxiety making it worse, and no organic disease.",
    "notes": [
     "",
     "Pelvic floor muscles that fail to relax cause a defecatory disorder, with difficult evacuation and a sensation of incomplete emptying. She describes neither, whatever the role of stress.",
     "A tumour would be suspected with alarm symptoms such as weight loss, rectal bleeding or anaemia, and she has none.",
     "Metabolic causes give secondary constipation, usually more recent in onset. Hers is linked to stress, and nothing suggests a metabolic disorder."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-constipation/08.webp",
      "lec": "Constipation",
      "n": 8
     },
     {
      "src": "files/slides/semio-gi-constipation/09.webp",
      "lec": "Constipation",
      "n": 9
     },
     {
      "src": "files/slides/semio-gi-constipation/20.webp",
      "lec": "Constipation",
      "n": 20
     },
     {
      "src": "files/slides/semio-gi-constipation/26.webp",
      "lec": "Constipation",
      "n": 26
     },
     {
      "src": "files/slides/semio-gi-constipation/29.webp",
      "lec": "Constipation",
      "n": 29
     }
    ],
    "answer": 0
   }
  ],
  "teach": true
 },
 {
  "id": "semio-v-new-pills-hard-stools",
  "subject": "semio",
  "lecs": [
   "semio-gi-constipation"
  ],
  "title": "Hard stools since the new pills",
  "stem": "A 70-year-old man had always opened his bowels every day. Two weeks ago he was started on an opioid for back pain and on iron supplements. Since then he passes hard, pellet-like stools only twice a week, with straining. He has no weight loss or rectal bleeding, and his colonoscopy last year was normal.",
  "qs": [
   {
    "q": "How should his constipation be classified, and what is its most likely cause?",
    "options": [
     "Primary, caused by a defecatory disorder",
     "Primary, a slow transit constipation revealed by his new drugs",
     "Secondary, caused by his new medications",
     "Secondary, caused by an obstructing tumour"
    ],
    "why": "Constipation of recent onset that appears as a consequence of something else is secondary constipation. Opioids and iron supplements are both on the list of medications that cause it, and his change started when they were begun. Medication use is one of the first things the history must cover.",
    "notes": [
     "A defecatory disorder is a primary, often chronic constipation with difficult evacuation. His began suddenly with the new drugs.",
     "Constipation of recent onset that appears as a consequence of a drug is secondary, not a primary slow transit constipation, which is often chronic and isolated.",
     "",
     "A tumour is a cause of secondary constipation, but his change began with the new drugs, and he has no alarm symptoms."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-constipation/06.webp",
      "lec": "Constipation",
      "n": 6
     },
     {
      "src": "files/slides/semio-gi-constipation/09.webp",
      "lec": "Constipation",
      "n": 9
     },
     {
      "src": "files/slides/semio-gi-constipation/11.webp",
      "lec": "Constipation",
      "n": 11
     },
     {
      "src": "files/slides/semio-gi-constipation/26.webp",
      "lec": "Constipation",
      "n": 26
     },
     {
      "src": "files/slides/semio-gi-constipation/31.webp",
      "lec": "Constipation",
      "n": 31
     }
    ],
    "answer": 2
   }
  ],
  "teach": true
 }
]);
