/* Clinical cases, each built on a published case report. */
SINA.cases = (SINA.cases || []).concat([
 {
  "id": "semio-case-vomit-blood",
  "subject": "semio",
  "lecs": [
   "semio-gi-vomiting",
   "semio-gi-bleeding"
  ],
  "title": "Blood after a night of drinking",
  "stem": "A 53-year-old man with alcoholic cirrhosis, heavy alcohol use and chronically poor oral intake comes to the emergency department vomiting blood. The blood appeared after he had vomited again and again following a heavy drinking session. His blood pressure is 87/60 mmHg, pulse 118 bpm, respiratory rate 25 breaths/min and temperature 36.1°C, and his Glasgow score is E4V5M6. His haemoglobin is 6.0 g/dL and his platelet count 33 000/μL.",
  "source": {
   "t": "Simultaneous Mallory-Weiss syndrome and spontaneous esophageal rupture presenting with hematemesis: a case report",
   "j": "Nakajima H et al. International Journal of Surgery Case Reports, 2026",
   "pub": "the International Journal of Surgery Case Reports, 2026",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13747617/"
  },
  "dx": "A bleeding Mallory-Weiss tear just below the oesophagogastric junction together with a separate spontaneous rupture of the lower thoracic oesophagus, Boerhaave syndrome. Endoscopy found no varices and no ulcer. Treatment by clips and a chest drain is beyond the course.",
  "qs": [
   {
    "q": "Before any endoscopy, which point of his story most favours a Mallory-Weiss tear over bleeding oesophageal varices?",
    "options": [
     "He has alcoholic cirrhosis with a platelet count of 33 000/μL",
     "He brought blood up by mouth rather than passing black stools",
     "The blood appeared only after he had vomited again and again",
     "His pressure is 87/60 mmHg with a pulse of 118 bpm on arrival"
    ],
    "why": "The vomiting lecture lists the Mallory-Weiss tear as a mechanical complication of forceful vomiting: a mucosal tear at the junction of the oesophagus and stomach that bleeds. Vomiting first, blood second is the classic sequence. His cirrhosis points the other way, towards varices from portal hypertension, which is why endoscopy is still needed. In this patient it found no varices.",
    "notes": [
     "The course links signs of liver disease and portal hypertension to varices, so his cirrhosis argues against the tear, not for it.",
     "Haematemesis means an upper tract source above the Treitz angle. Varices, ulcers and tears all cause it.",
     "",
     "These signs measure how severe the bleed is. They do not tell you where it comes from."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-vomiting/30.webp",
      "lec": "Nausea and vomiting",
      "n": 30
     },
     {
      "src": "files/slides/semio-gi-bleeding/16.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 16
     },
     {
      "src": "files/slides/semio-gi-bleeding/06.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 6
     },
     {
      "src": "files/slides/semio-gi-bleeding/13.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 13
     },
     {
      "src": "files/slides/semio-gi-bleeding/10.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 10
     }
    ],
    "answer": 2
   },
   {
    "q": "Which of his findings does the course class among the signs of a severe bleed, not only the warning signs?",
    "options": [
     "His Glasgow coma score of E4V5M6",
     "His respiratory rate of 25/min",
     "His blood pressure of 87/60 mmHg",
     "His pulse rate of 118 beats/min"
    ],
    "why": "The bleeding lecture separates warning signs, which are pallor, cold extremities, restlessness and tachycardia, from severe forms: hypotension, polypnea, oliguria, altered consciousness and mottling. His low pressure and fast breathing put him in the severe group. His fast pulse is a warning sign, and his consciousness is intact.",
    "notes": [
     "E4V5M6 is a full score. Altered consciousness would be a severe sign, but he is fully alert.",
     "",
     "",
     "Tachycardia is listed among the warning signs, not the severe forms."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-bleeding/10.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 10
     }
    ],
    "answers": [
     1,
     2
    ],
    "multi": true
   },
   {
    "q": "How does forceful vomiting tear the mucosa at the junction of the oesophagus and stomach?",
    "options": [
     "Alcohol acting on the chemoreceptor trigger zone inflames the mucosa of the junction, so it tears before any vomiting begins",
     "The diaphragm and abdominal muscles contract hard while the lower oesophageal sphincter stays shut, so the stomach tears against it",
     "The diaphragm and abdominal muscles contract hard while the lower oesophageal sphincter relaxes, so pressure rises at the junction",
     "The stomach contracts in reverse peristalsis while the lower oesophageal sphincter relaxes, so acid pours onto the junction and digests it"
    ],
    "why": "The course defines vomiting as an active process: violent cyclic contractions of the abdominal muscles, diaphragm and respiratory muscles, with the lower oesophageal sphincter relaxed, forcefully eject the stomach contents. That sudden pressure at the oesophagogastric junction is what tears the mucosa in Mallory-Weiss syndrome.",
    "notes": [
     "The trigger zone is a stimulus that activates the vomiting centre. The course puts the tear after forceful vomiting.",
     "The course shows the lower oesophageal sphincter relaxing during vomiting. That is what lets the contents pass.",
     "",
     "The course explains vomiting by strong contractions of the diaphragm and abdominal muscles, not by reverse peristalsis of the stomach."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-vomiting/05.webp",
      "lec": "Nausea and vomiting",
      "n": 5
     },
     {
      "src": "files/slides/semio-gi-vomiting/07.webp",
      "lec": "Nausea and vomiting",
      "n": 7
     },
     {
      "src": "files/slides/semio-gi-vomiting/30.webp",
      "lec": "Nausea and vomiting",
      "n": 30
     }
    ],
    "answer": 2
   },
   {
    "q": "CT then shows a left haemothorax and contrast leaking from the lower thoracic oesophagus into the mediastinum. What does this add?",
    "options": [
     "A variceal bleed, in which oesophageal varices from portal hypertension rupture and drain into the left pleura",
     "A second lesion, Boerhaave syndrome, in which the oesophageal wall ruptures and contents leak into the mediastinum",
     "An infectious complication, aspiration pneumonia, in which inhaled stomach contents reach and infect the lungs",
     "The same Mallory-Weiss tear, which has deepened over the hours and now bleeds out into the mediastinum"
    ],
    "why": "The course describes Boerhaave syndrome as a life-threatening rupture caused by the sudden rise in pressure of forceful vomiting, with contents leaking into the mediastinum. A Mallory-Weiss tear stays in the mucosa, so contrast cannot leak out through the wall. Endoscopy in this man found both: a deep laceration of the lower thoracic oesophagus and a separate bleeding tear just below the junction.",
    "notes": [
     "Varices are a cause of upper GI bleeding, which is blood lost through the digestive tract, not into the pleura. Leakage of contrast into the mediastinum is the rupture of Boerhaave syndrome.",
     "",
     "Aspiration pneumonia puts stomach contents in the lungs and gives fever, cough and breathlessness. It does not make contrast leak out of the oesophagus.",
     "The course describes the Mallory-Weiss tear as a mucosal tear that bleeds into the tract. Leakage into the mediastinum is the life-threatening rupture of Boerhaave syndrome."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-vomiting/30.webp",
      "lec": "Nausea and vomiting",
      "n": 30
     },
     {
      "src": "files/slides/semio-gi-vomiting/31.webp",
      "lec": "Nausea and vomiting",
      "n": 31
     },
     {
      "src": "files/slides/semio-gi-bleeding/16.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 16
     },
     {
      "src": "files/slides/semio-gi-bleeding/04.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 4
     }
    ],
    "answer": 1
   },
   {
    "q": "Which first steps fit the course's emergency measures for him?",
    "options": [
     "Admit him to intensive care, place two large-bore IV lines, send a blood count and crossmatch, give fluids and blood, then do an urgent endoscopy",
     "Admit him to intensive care with two large-bore IV lines, but hold fluids and blood until a second haemoglobin confirms the value of 6.0 g/dL",
     "Admit him to a general ward with one peripheral line, give a proton pump inhibitor, send a blood count, then plan a routine endoscopy for a later date",
     "Give a proton pump inhibitor and take him straight to endoscopy to stop the source, since an upper bleed is treated at the scope before any transfusion"
    ],
    "why": "The bleeding lecture says to assess severity and stabilise first: intensive care, two large-bore lines, blood count, typing and crossmatch, vascular filling, transfusion if needed, oxygen and close monitoring. Upper endoscopy is the first-line test but is done urgently after stabilisation, and it can treat as well as diagnose.",
    "notes": [
     "",
     "The course lists vascular filling and transfusion as emergency measures, and his hypotension already marks a severe form. A normal haemoglobin does not even rule out recent bleeding.",
     "The course asks for an emergency or intensive care unit, two large-bore lines and an urgent endoscopy after stabilisation.",
     "The course says endoscopy is done urgently after stabilisation. With 87/60 mmHg he needs volume and blood first."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-bleeding/11.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 11
     },
     {
      "src": "files/slides/semio-gi-bleeding/14.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 14
     },
     {
      "src": "files/slides/semio-gi-bleeding/10.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 10
     },
     {
      "src": "files/slides/semio-gi-bleeding/18.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 18
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "semio-case-young-bleed",
  "subject": "semio",
  "lecs": [
   "semio-gi-bleeding"
  ],
  "title": "Ten red stools in a day",
  "stem": "A 41-year-old man with no medical history has passed reddish-brown blood from the anus about ten times in 24 hours and feels weaker and weaker. He has no abdominal pain, nausea, vomiting, anorexia, fever or weight loss. His temperature is 36°C, pulse 90 beats/min and blood pressure 128/88 mmHg. Rectal examination finds blood in the rectal vault, with no skin tags, external haemorrhoids or palpable mass. His haemoglobin is 9.8 g/dL two hours after admission and 6.2 g/dL 24 hours later, while he grows paler and weaker.",
  "source": {
   "t": "Massive Gastrointestinal Hemorrhage in an Adult Caused by Meckel's Diverticulum: A Case Report",
   "j": "Zheng L et al. International Medical Case Reports Journal, 2025",
   "pub": "the International Medical Case Reports Journal, 2025",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12482944/"
  },
  "dx": "Bleeding from an ulcer next to a Meckel's diverticulum in the ileum, treated by resection of the small bowel segment. The ectopic gastric mucosa that causes the ulcer is beyond the course.",
  "qs": [
   {
    "q": "How should his main symptom be named and read?",
    "options": [
     "Haematochezia, which suggests a lower tract source but can also reveal a massive upper bleed with rapid transit",
     "Haematochezia, which usually places the source in the colon, so an upper endoscopy can wait until later",
     "Melena, which usually points to an upper tract source, since his blood is reddish-brown rather than bright red",
     "Occult bleeding, which is revealed by anaemia, as his haemoglobin keeps falling while he grows paler"
    ],
    "why": "Haematochezia is fresh red blood passed through the anus. The course says it suggests a lower tract lesion but can also reveal a massive upper bleed with rapid transit, so an upper source cannot be dismissed. Melena is black, tarry, digested blood.",
    "notes": [
     "",
     "The course says haematochezia can also reveal a massive upper bleed with rapid transit, so the upper tract must still be explored and cannot be put off.",
     "Melena is black, tarry, digested blood. He passes reddish-brown blood from the anus, which is haematochezia.",
     "Occult bleeding is microscopic and shows only as anaemia or a positive faecal occult blood test. His bleeding is visible."
    ],
    "slides": [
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
     },
     {
      "src": "files/slides/semio-gi-bleeding/04.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 4
     }
    ],
    "answer": 0
   },
   {
    "q": "His haemoglobin falls from 9.8 to 6.2 g/dL in a day although his vital signs were normal on arrival. Which statement is right?",
    "options": [
     "A haemoglobin taken soon after a bleed can underestimate the loss, so counts must be repeated under close surveillance",
     "His normal pulse and pressure on arrival show that the bleed is minor, so the falling haemoglobin can be followed on a ward",
     "His first haemoglobin of 9.8 g/dL already defines a severe form, so the later fall adds nothing new to his assessment",
     "Severity is judged first on haemoglobin, so transfusion and other measures wait until the count stops falling"
    ],
    "why": "The course warns that a normal haemoglobin does not rule out recent bleeding, and asks for continuous monitoring of blood pressure, pulse, urine output and mental status. Beyond the course: just after a bleed, red cells and plasma are lost together, so the concentration falls only as fluid refills the vessels. This man later became hypotensive and tachycardic.",
    "notes": [
     "",
     "Pallor is on the course list of warning signs, and he grows paler and weaker. The course asks for continuous surveillance of pulse, pressure, urine output and mental status.",
     "The course defines severe forms by clinical signs such as hypotension, polypnea, oliguria and altered consciousness. A falling haemoglobin is new biological evidence of the loss.",
     "The course judges severity on clinical signs as well as on blood tests, and gives vascular filling and transfusion as needed during stabilisation."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-bleeding/10.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 10
     },
     {
      "src": "files/slides/semio-gi-bleeding/11.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 11
     }
    ],
    "answer": 0
   },
   {
    "q": "Upper endoscopy is normal, and colonoscopy shows a large blood clot in the bowel but no lesion. Where should the search go next?",
    "options": [
     "To the small intestine, with enteroscopy or capsule endoscopy",
     "To the liver, with an ultrasound looking for portal hypertension",
     "To the anal canal, with an anoscopy for internal haemorrhoids",
     "To the stomach, with a gastric aspiration for an upper source"
    ],
    "why": "Upper endoscopy is the first-line test for the upper tract and colonoscopy is the key test for the lower tract. When neither finds a source, the course sends you to the small intestine with enteroscopy or capsule endoscopy.",
    "notes": [
     "",
     "Portal hypertension bleeds from varices in the upper tract, which his normal upper endoscopy has already explored, and he has no medical history.",
     "Anoscopy looks for anal causes, but his colonoscopy found no lesion, and the course sends you to the small intestine when no source is found.",
     "Gastric aspiration is for a massive bleed that is not visible. His bleeding is visible and his upper endoscopy is already normal."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-bleeding/15.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 15
     },
     {
      "src": "files/slides/semio-gi-bleeding/14.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 14
     },
     {
      "src": "files/slides/semio-gi-bleeding/09.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 9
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
    "answer": 0
   },
   {
    "q": "Angiography later shows contrast leaking from a branch of the ileal artery. Which cause from the course fits a bleeding source in that part of the bowel?",
    "options": [
     "Colorectal cancer",
     "Colonic diverticular disease",
     "Meckel's diverticulum",
     "Internal anal haemorrhoids"
    ],
    "why": "The ileum is part of the small intestine. The course lists vascular malformations, tumours and Meckel's diverticulum as the small intestine causes of lower GI bleeding, and links Meckel's to younger patients and polyps or cancer to the elderly. Colonic and anal causes do not fit a source in the ileum.",
    "notes": [
     "Colorectal cancer is a colonic lesion of the elderly, and colonoscopy found no mass.",
     "Diverticular disease is in the colon, and colonoscopy found no lesion there.",
     "",
     "Haemorrhoids are an anal cause, and the leak seen at angiography is in the ileum."
    ],
    "slides": [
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
    "answer": 2
   },
   {
    "q": "Bleeding continues with hypotension and tachycardia despite initial treatment, and the bleeding point cannot be found again at angiography for embolisation. What does the course propose?",
    "options": [
     "Variceal band ligation, which treats bleeding from dilated veins",
     "A proton pump inhibitor, which treats a suspected peptic source",
     "Surgery, which is indicated when bleeding is refractory",
     "Transfusion alone, which is enough for a small bowel source"
    ],
    "why": "The course's treatment slides list endoscopic haemostasis first and surgery for refractory bleeding or perforation. Proton pump inhibitors are for a suspected peptic cause. This man had emergency surgery that removed the diseased segment of ileum.",
    "notes": [
     "Band ligation treats varices from portal hypertension. His leak is arterial, in a branch of the ileal artery.",
     "The course gives proton pump inhibitors for a suspected peptic cause. His upper endoscopy was normal and the leak is in a branch of the ileal artery.",
     "",
     "Transfusion is a supportive measure. The course gives surgery for refractory bleeding, and his bleeding continues despite treatment."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-bleeding/18.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 18
     },
     {
      "src": "files/slides/semio-gi-bleeding/19.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 19
     },
     {
      "src": "files/slides/semio-gi-bleeding/16.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 16
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "semio-case-painless-jaundice",
  "subject": "semio",
  "lecs": [
   "semio-gi-jaundice"
  ],
  "title": "Yellow, itchy and pain free",
  "stem": "A 66-year-old man has had three weeks of painless jaundice that keeps deepening, with itching all over his body and pale stools. He has no fever, no anorexia and no significant weight loss. He has type 2 diabetes treated with metformin and is a former smoker. His sclerae and skin are markedly yellow, and his abdomen is soft and non-tender, with no palpable mass and no enlarged liver or spleen. His total bilirubin is 8.5 mg/dL with 7.0 mg/dL direct, alkaline phosphatase is 320 U/L and gamma-glutamyl transferase 280 U/L, while the aminotransferases are only mildly raised.",
  "source": {
   "t": "Successful pancreaticoduodenectomy for ampullary carcinoma in a patient with diabetes and stable chronic lymphocytic leukemia: a case report emphasizing multidisciplinary optimization",
   "j": "Khanabadi B et al. BMC Surgery, 2026",
   "pub": "BMC Surgery, 2026",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13471177/"
  },
  "dx": "Obstructive jaundice from a carcinoma of the ampulla of Vater, treated by pancreaticoduodenectomy. The surgery is beyond the course.",
  "qs": [
   {
    "q": "What is the first step of the course's reasoning when applied to him?",
    "options": [
     "His jaundice is cholestatic, since most of his bilirubin is conjugated and his GGT and ALP are high",
     "His jaundice is non cholestatic, since a painless jaundice without fever points first to haemolysis",
     "His jaundice is hepatocellular, since itching and raised aminotransferases point to liver cell damage",
     "His jaundice is cholestatic, so haptoglobin and Coombs tests come first to rule out red cell destruction"
    ],
    "why": "The course says that separating cholestatic from non cholestatic jaundice is the first step of the etiological diagnosis. Pruritus and acholic stools are symptoms of the cholestasis syndrome, and conjugated bilirubin, GGT and alkaline phosphatase are its laboratory markers. In him, 7.0 of the 8.5 mg/dL is direct bilirubin.",
    "notes": [
     "",
     "His bilirubin is mostly direct, and itching and pale stools are symptoms of the cholestasis syndrome. Haemolysis raises unconjugated bilirubin.",
     "Itching is a symptom of the cholestasis syndrome, and the course's first step sorts jaundice into cholestatic or non cholestatic. His aminotransferases are only mildly raised.",
     "Haemolysis tests belong to the non cholestatic branch of the course algorithm. Cholestatic jaundice goes to abdominal ultrasound."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-jaundice/22.webp",
      "lec": "Jaundice",
      "n": 22
     },
     {
      "src": "files/slides/semio-gi-jaundice/14.webp",
      "lec": "Jaundice",
      "n": 14
     },
     {
      "src": "files/slides/semio-gi-jaundice/16.webp",
      "lec": "Jaundice",
      "n": 16
     },
     {
      "src": "files/slides/semio-gi-jaundice/25.webp",
      "lec": "Jaundice",
      "n": 25
     }
    ],
    "answer": 0
   },
   {
    "q": "Why are his stools pale?",
    "options": [
     "Conjugated bilirubin no longer reaches the gut, so no urobilinogen or stercobilinogen forms to colour the stool",
     "Unconjugated bilirubin no longer reaches the liver, so no conjugated bilirubin forms to colour the stool",
     "Urobilinogen still forms in the gut, but the kidneys clear all of it, so none is left to colour the stool",
     "Macrophages break down less haemoglobin, so less bilirubin is made and too little pigment reaches the stool"
    ],
    "why": "In the course's bilirubin pathway, the liver conjugates bilirubin and sends it into the bile, and in the gut it becomes urobilinogen and stercobilinogen. The clinical biochemistry lecture says that cholestasis cuts the supply of bilirubin to the digestive lumen, and that this lack of bilirubin in the gut is what discolours the stool. That is why acholic stools belong to the cholestasis syndrome.",
    "notes": [
     "",
     "Most of his bilirubin is direct, so conjugation in the liver still works. The block is after the liver.",
     "The kidney only receives urobilinogen reabsorbed from the gut. The biochemistry lecture puts pale stools down to the lack of bilirubin in the digestive tract.",
     "His total bilirubin is 8.5 mg/dL, so production is not low. Haemoglobin breakdown carries on as usual."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-jaundice/11.webp",
      "lec": "Jaundice",
      "n": 11
     },
     {
      "src": "files/slides/semio-gi-jaundice/14.webp",
      "lec": "Jaundice",
      "n": 14
     },
     {
      "src": "files/slides/biochem-hepatic/26.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 26
     }
    ],
    "answer": 0
   },
   {
    "q": "Which test does the course's strategy place next, and what does it look for?",
    "options": [
     "An ERCP, looking for a stone or tumour that blocks the common bile duct from inside",
     "A liver biopsy, looking for a chronic liver disease that points to an intrahepatic cause",
     "An abdominal ultrasound, looking for dilated bile ducts that point to an extrahepatic cause",
     "Haemolysis tests such as haptoglobin and Coombs, looking for red cell destruction in the blood"
    ],
    "why": "In the course's algorithm, cholestatic jaundice leads to an abdominal ultrasound. Dilated ducts mean an extrahepatic, obstructive cause such as a stone, and undilated ducts mean an intrahepatic cause. In him, ultrasound and CT showed a common bile duct of 15 mm with dilated intrahepatic ducts and a 1.8 cm lesion at the ampulla of Vater.",
    "notes": [
     "The course marks ERCP as therapeutic, and its algorithm puts ultrasound first.",
     "In the algorithm, cholestatic jaundice goes to ultrasound first. Chronic liver disease is the intrahepatic branch, reached when the ducts are not dilated.",
     "",
     "Haemolysis tests belong to the non cholestatic branch of the course algorithm."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-jaundice/22.webp",
      "lec": "Jaundice",
      "n": 22
     },
     {
      "src": "files/slides/semio-gi-jaundice/21.webp",
      "lec": "Jaundice",
      "n": 21
     }
    ],
    "answer": 2
   },
   {
    "q": "Which further findings would fit his cholestasis syndrome?",
    "options": [
     "A low serum haptoglobin level",
     "A prolonged prothrombin time",
     "Hypercholesterolaemia",
     "Xanthelasma around the eyelids",
     "Mainly unconjugated bilirubin"
    ],
    "why": "The course lists hypercholesterolaemia and a prolonged prothrombin time among the laboratory signs of cholestasis, and xanthomas and xanthelasma among its clinical signs. The same cholestasis slides also list symptoms of the fat-soluble vitamins A, D, E and K. Beyond the course: without bile these vitamins are poorly absorbed, and the liver needs vitamin K to make clotting factors, which is why the prothrombin time lengthens.",
    "notes": [
     "A low haptoglobin is a sign of haemolysis, which is the non cholestatic branch.",
     "",
     "",
     "",
     "Cholestasis raises conjugated bilirubin."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-jaundice/16.webp",
      "lec": "Jaundice",
      "n": 16
     },
     {
      "src": "files/slides/semio-gi-jaundice/14.webp",
      "lec": "Jaundice",
      "n": 14
     },
     {
      "src": "files/slides/semio-gi-jaundice/15.webp",
      "lec": "Jaundice",
      "n": 15
     },
     {
      "src": "files/slides/semio-gi-jaundice/20.webp",
      "lec": "Jaundice",
      "n": 20
     },
     {
      "src": "files/slides/semio-gi-jaundice/22.webp",
      "lec": "Jaundice",
      "n": 22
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
    "q": "Why is acute cholangitis unlikely to explain his picture at this stage?",
    "options": [
     "Cholangitis does not raise alkaline phosphatase, so his value of 320 U/L points elsewhere",
     "Cholangitis gives itching, fever and jaundice together, and he has itching but no fever",
     "Cholangitis gives pain, fever and jaundice together, and he has neither pain nor fever",
     "Cholangitis gives pain and fever without jaundice, so his deep jaundice points elsewhere"
    ],
    "why": "The course gives the triad of acute cholangitis as pain, fever and jaundice. His jaundice is painless and he is afebrile, so the obstruction is not infected for now. A slowly growing, painless obstruction like his fits a tumour.",
    "notes": [
     "The course lists alkaline phosphatase as a marker of the cholestasis syndrome, so a raised value cannot tell an infected obstruction from a tumour.",
     "The course triad is pain, fever and jaundice. Itching is a symptom of the cholestasis syndrome, not part of the triad.",
     "",
     "Jaundice is one of the three signs of acute cholangitis in the course."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-jaundice/18.webp",
      "lec": "Jaundice",
      "n": 18
     },
     {
      "src": "files/slides/semio-gi-jaundice/14.webp",
      "lec": "Jaundice",
      "n": 14
     },
     {
      "src": "files/slides/semio-gi-jaundice/16.webp",
      "lec": "Jaundice",
      "n": 16
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "semio-case-tender-liver",
  "subject": "semio",
  "lecs": [
   "semio-gi-hepatomegaly",
   "semio-gi-exam"
  ],
  "title": "Referred for a stomach tumour",
  "stem": "A previously healthy 21-year-old woman is referred from a district hospital with a suspected gastric tumour. She has had four days of abdominal pain and swelling with diarrhoea, fever, weight loss, loss of appetite and vomiting. She looks acutely ill, pale and icteric, with a pulse of 121 beats/min, respiratory rate 22/min, blood pressure 124/82 mmHg and temperature 37.5°C. Her abdomen is distended, with a smooth, tender enlarged liver. Her white cell count is 24 x 10^9/L with 85% neutrophils, her haemoglobin 6.7 g/dL and her ESR 130 mm/hr, and tests for hepatitis B, hepatitis C and HIV are negative.",
  "source": {
   "t": "The Use of Point-of-Care Ultrasound in the Diagnosis and Percutaneous Aspiration of Liver Abscess in a Resource-Limited Country: A Case Report",
   "j": "Bittaye SO et al. Cureus, 2024",
   "pub": "Cureus, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11298193/"
  },
  "dx": "A large liver abscess of the right lobe, treated as amoebic: 1.3 L of odourless brown paste-like pus was drained under bedside ultrasound. Amoebic abscess and its treatment are beyond the course.",
  "qs": [
   {
    "q": "Which cause of hepatomegaly does her bedside picture point to first?",
    "options": [
     "A congested liver from heart failure",
     "Liver metastases from a gastric cancer",
     "Cirrhosis",
     "A liver abscess"
    ],
    "why": "The course's orientation exercise pairs hepatomegaly with right upper quadrant pain and fever. Its table describes an abscess as a firm liver with a regular border, a smooth surface and intense pain. Her smooth, tender liver with fever, very high neutrophils and ESR fits that row.",
    "notes": [
     "A congested liver is soft, smooth and painful, but it comes with hepatojugular reflux and signs of heart failure, not fever with 24 x 10^9/L white cells.",
     "Metastases give a hard, nodular, irregular liver. Hers is smooth.",
     "Cirrhosis gives a firm or hard liver with an irregular, nodular surface and no pain.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-hepatomegaly/23.webp",
      "lec": "Hepatomegaly",
      "n": 23
     },
     {
      "src": "files/slides/semio-gi-hepatomegaly/27.webp",
      "lec": "Hepatomegaly",
      "n": 27
     },
     {
      "src": "files/slides/semio-gi-hepatomegaly/25.webp",
      "lec": "Hepatomegaly",
      "n": 25
     }
    ],
    "answer": 3
   },
   {
    "q": "Which description of her liver on palpation would have argued for a tumour instead?",
    "options": [
     "A soft liver with a regular border and a smooth surface",
     "A hard liver with an irregular, nodular surface",
     "A liver that is tender to palpation",
     "A firm liver with a regular border and a smooth surface"
    ],
    "why": "The course asks you to describe consistency, border, surface and pain. In its table, a neoplastic liver is hard with an irregular border and a nodular surface. A firm, regular, smooth liver fits an abscess or cholestasis, and a soft one fits congestion or storage disease.",
    "notes": [
     "That is the pattern of a congested liver or storage disease.",
     "",
     "Pain is found in tumours, congestion and abscesses alike, so it does not single out a tumour.",
     "That is the abscess or cholestasis pattern."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-hepatomegaly/18.webp",
      "lec": "Hepatomegaly",
      "n": 18
     },
     {
      "src": "files/slides/semio-gi-hepatomegaly/23.webp",
      "lec": "Hepatomegaly",
      "n": 23
     }
    ],
    "answer": 1
   },
   {
    "q": "She was referred for a stomach mass. How does the course confirm at the bedside that the mass is an enlarged liver?",
    "options": [
     "Palpation alone settles it, since any liver edge felt below the ribs means that the liver is enlarged and needs no measuring",
     "Auscultation over the mass finds bowel sounds, which show that the mass belongs to the liver and not to the stomach",
     "Percussion from the navel upward finds the lower limit of tympany, and a span under 12 cm on that line confirms enlargement",
     "Percussion from the chest downward finds the upper limit of dullness, and the right midclavicular span is over 12 cm"
    ],
    "why": "The course diagnoses hepatomegaly clinically. Percuss from the top of the chest downward to find the upper limit of dullness, palpate the lower border, and measure the span on the right midclavicular line, which is normally under 12 cm. A stomach mass is one of the differentials of an enlarged left liver, and liver ptosis or a Riedel lobe can make a normal liver palpable.",
    "notes": [
     "A palpable liver can be a normal liver pushed down, as in liver ptosis or a Riedel lobe. That is why the span is measured.",
     "Bowel sounds come from the gut. The liver is a dense organ that gives a dull sound on percussion.",
     "The course percusses the upper limit from the chest downward, and a normal span is under 12 cm, so a span under 12 cm is not enlargement.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-hepatomegaly/16.webp",
      "lec": "Hepatomegaly",
      "n": 16
     },
     {
      "src": "files/slides/semio-gi-hepatomegaly/21.webp",
      "lec": "Hepatomegaly",
      "n": 21
     },
     {
      "src": "files/slides/semio-gi-exam/16.webp",
      "lec": "Digestive physical examination",
      "n": 16
     },
     {
      "src": "files/slides/semio-gi-exam/17.webp",
      "lec": "Digestive physical examination",
      "n": 17
     }
    ],
    "answer": 3
   },
   {
    "q": "Why do you ask her to breathe in deeply while you palpate under her right ribs?",
    "options": [
     "Breathing in fills the lungs and lifts the diaphragm, which raises the liver so its upper limit is felt",
     "Breathing in fills the stomach with swallowed air, which pushes it away from the front of the liver",
     "Breathing in relaxes the abdominal muscles and softens the wall, which lets your fingers sink deeper",
     "Breathing in fills the lungs and flattens the diaphragm, which lowers the liver towards your fingers"
    ],
    "why": "The examination lecture explains it directly: a deep breath fills the lungs, flattens the diaphragm and lowers the liver into the abdomen, where its edge meets your flat hand or hooked fingers. The abdominal wall is relaxed by a different step: the patient lies supine with the knees bent.",
    "notes": [
     "Inspiration flattens the diaphragm and pushes the liver down, not up. Its upper limit is found by percussion.",
     "The course explains it by the diaphragm, not by air in the stomach.",
     "The course relaxes the abdominal wall by bending the knees. Inspiration is there to move the liver.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-exam/14.webp",
      "lec": "Digestive physical examination",
      "n": 14
     },
     {
      "src": "files/slides/semio-gi-exam/13.webp",
      "lec": "Digestive physical examination",
      "n": 13
     },
     {
      "src": "files/slides/semio-gi-hepatomegaly/16.webp",
      "lec": "Hepatomegaly",
      "n": 16
     }
    ],
    "answer": 3
   },
   {
    "q": "Which first-line test does the course recommend to work up her hepatomegaly?",
    "options": [
     "An abdominal ultrasound",
     "No test at all, since hepatomegaly is a clinical diagnosis",
     "An abdominal CT before any ultrasound",
     "A liver biopsy"
    ],
    "why": "The course says that hepatomegaly is diagnosed clinically, but its cause needs further tests, with abdominal ultrasound first line. In her, a first ultrasound suggested a tumour. Bedside ultrasound then showed a hypoechoic lesion with brighter areas at its edge that fitted an abscess, and guided the drainage.",
    "notes": [
     "",
     "The diagnosis is clinical, but the cause is not. The etiological work-up needs tests.",
     "CT is listed, but ultrasound comes first line.",
     "Histology is a later step, chosen by clinical orientation."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-hepatomegaly/28.webp",
      "lec": "Hepatomegaly",
      "n": 28
     },
     {
      "src": "files/slides/semio-gi-hepatomegaly/10.webp",
      "lec": "Hepatomegaly",
      "n": 10
     },
     {
      "src": "files/slides/semio-gi-hepatomegaly/24.webp",
      "lec": "Hepatomegaly",
      "n": 24
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "semio-case-stubborn-constipation",
  "subject": "semio",
  "lecs": [
   "semio-gi-constipation",
   "semio-gi-vomiting"
  ],
  "title": "Three months without relief",
  "stem": "A 77-year-old woman with no past illnesses comes to the emergency department with pain in the left iliac fossa and constipation that has grown progressively more severe over the past 3 months. Over the same period she has lost about 15 kg without trying and has had intermittent nausea and vomiting. She is afebrile with a blood pressure of 120/70 mmHg and a heart rate of 90 beats/min, and her abdomen is soft and tender in the left iliac fossa without guarding, with bowel sounds present. Two adequate doses of polyethylene glycol produce no bowel movement, CT shows faecal loading throughout the colon, and the digital rectal examination is normal. Her blood count shows a normochromic normocytic anaemia.",
  "source": {
   "t": "Constipation as an Atypical Presentation of Hyperparathyroidism: A Case Report",
   "j": "Xefteris I et al. The American Journal of Case Reports, 2025",
   "pub": "the American Journal of Case Reports, 2025",
   "u": "https://amjcaserep.com/abstract/full/idArt/949359"
  },
  "dx": "Severe hypercalcaemia from primary hyperparathyroidism due to a parathyroid adenoma, cured by surgery. The parathyroid hormone part is beyond the course.",
  "qs": [
   {
    "q": "How do you classify her constipation from its history?",
    "options": [
     "Secondary constipation, since it is recent and comes with symptoms of an underlying disease",
     "A defecatory disorder, since stool fills her whole colon on CT and laxatives have failed",
     "Primary functional constipation, since it has resisted two doses of polyethylene glycol",
     "Constipation-predominant irritable bowel syndrome, since she has left iliac fossa pain"
    ],
    "why": "The course describes primary constipation as often chronic and isolated, and secondary constipation as more recent in onset, a symptom or complication of an underlying condition. Three months of worsening constipation with weight loss and vomiting is the secondary pattern.",
    "notes": [
     "",
     "A defecatory disorder means trouble evacuating, often with stool found on rectal examination. Her rectal examination is normal and her whole colon is loaded.",
     "Primary constipation is often chronic and isolated. Hers is 3 months old and comes with weight loss and vomiting. Failure of initial treatment is a reason for tests, not a type.",
     "IBS means no organic disease, and her weight loss is an alarm symptom that must be explained."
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
      "src": "files/slides/semio-gi-constipation/28.webp",
      "lec": "Constipation",
      "n": 28
     },
     {
      "src": "files/slides/semio-gi-constipation/29.webp",
      "lec": "Constipation",
      "n": 29
     },
     {
      "src": "files/slides/semio-gi-constipation/20.webp",
      "lec": "Constipation",
      "n": 20
     }
    ],
    "answer": 0
   },
   {
    "q": "Which of her features are alarm symptoms that call for paraclinical tests?",
    "options": [
     "Weight loss of about 15 kg",
     "Faecal loading of the whole colon on CT",
     "Her normochromic normocytic anaemia",
     "Her age of 77 years"
    ],
    "why": "The course's red flags for constipation are rectal bleeding, weight loss, anaemia, severe abdominal pain and a family history of colorectal cancer or inflammatory bowel disease. When red flags are present, the algorithm goes to colonoscopy, imaging and lab tests. In her, colonoscopy could not be done because of immovable stool.",
    "notes": [
     "",
     "Faecal loading describes the constipation itself. It is not a red flag.",
     "",
     "Older age is a risk factor in the course history, not one of its alarm symptoms."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-constipation/20.webp",
      "lec": "Constipation",
      "n": 20
     },
     {
      "src": "files/slides/semio-gi-constipation/25.webp",
      "lec": "Constipation",
      "n": 25
     },
     {
      "src": "files/slides/semio-gi-constipation/11.webp",
      "lec": "Constipation",
      "n": 11
     }
    ],
    "answers": [
     0,
     2
    ],
    "multi": true
   },
   {
    "q": "CT and the attempted colonoscopy find no tumour. Which tests from the course belong to her initial work-up to rule out an organic cause?",
    "options": [
     "Anorectal manometry",
     "Blood glucose",
     "A colonic transit study",
     "Serum electrolytes",
     "Thyroid function tests"
    ],
    "why": "The course's initial lab tests to rule out an organic cause are a blood count, thyroid function for hypothyroidism, serum electrolytes for hypercalcaemia or hypokalaemia, blood glucose for diabetes and a celiac panel if indicated. Transit studies and anorectal manometry are functional tests, kept for suspected primary constipation. In her, the serum calcium was 15.59 mg/dL.",
    "notes": [
     "Anorectal manometry is a functional test for suspected primary constipation, not an initial test for an organic cause.",
     "",
     "A colonic transit study is a functional test for suspected primary constipation, not an initial test for an organic cause.",
     "",
     ""
    ],
    "slides": [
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
    "answers": [
     1,
     3,
     4
    ],
    "multi": true
   },
   {
    "q": "Her serum calcium comes back at 15.59 mg/dL, which is hypercalcaemia. How does a metabolic disorder like this lead to hard stools that will not pass?",
    "options": [
     "Metabolic and hormonal disorders inflame the rectal mucosa, and the inflamed rectum reacts with false urges and mucus instead of stool",
     "Metabolic and hormonal disorders make the pelvic floor contract on straining, and the blocked outlet holds stool back until it hardens",
     "Metabolic and hormonal disorders speed up gut transit, and the fast colon leaves the stool too little time to soften before it dries",
     "Metabolic and hormonal disorders slow gut motility, and slow transit lets the colon absorb too much water, hardening the stool"
    ],
    "why": "The course gives two linked mechanisms. Hormonal and metabolic conditions slow gastrointestinal motility, and slow transit means more water is absorbed, so the stool dries and hardens. Hypercalcaemia is on the course list of endocrine and metabolic causes of constipation. Her CT showed stool packed along the whole colon.",
    "notes": [
     "A rectal reaction with false urges and mucus is the dysentery picture, not hers.",
     "Pelvic floor contraction is the defecatory disorder mechanism, and her rectal examination was normal. The course says metabolic factors slow motility.",
     "Accelerated transit is the motor diarrhoea mechanism. The course says metabolic factors slow motility, and slow transit hardens the stool.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-constipation/10.webp",
      "lec": "Constipation",
      "n": 10
     },
     {
      "src": "files/slides/semio-gi-constipation/07.webp",
      "lec": "Constipation",
      "n": 7
     },
     {
      "src": "files/slides/semio-gi-constipation/08.webp",
      "lec": "Constipation",
      "n": 8
     },
     {
      "src": "files/slides/semio-gi-constipation/26.webp",
      "lec": "Constipation",
      "n": 26
     },
     {
      "src": "files/slides/semio-gi-dysentery/04.webp",
      "lec": "Dysentery",
      "n": 4
     },
     {
      "src": "files/slides/semio-gi-diarrhoea/18.webp",
      "lec": "Diarrhoea",
      "n": 18
     }
    ],
    "answer": 3
   },
   {
    "q": "How does her calcium of 15.59 mg/dL account for her nausea and vomiting?",
    "options": [
     "Polyethylene glycol is a cause of vomiting, so the laxative given here explains her nausea",
     "Hypokalaemia is a metabolic cause of vomiting, so a low potassium explains both complaints",
     "Hypercalcaemia causes constipation but not vomiting, so a gastric lesion must explain her nausea",
     "Hypercalcaemia is a metabolic cause of vomiting, so one disorder explains both complaints"
    ],
    "why": "The vomiting lecture lists hypercalcaemia among the metabolic and endocrine causes of vomiting, and the constipation lecture lists it as a cause of secondary constipation. Finding one cause for several symptoms is the aim of the etiological work-up. Her upper endoscopy showed no ulcer.",
    "notes": [
     "Her nausea and vomiting have come and gone for 3 months, long before she was given the laxative.",
     "The value given is her calcium, and 15.59 mg/dL is a high calcium, not a low potassium.",
     "The vomiting lecture lists hypercalcaemia among the metabolic and endocrine causes of vomiting.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-vomiting/25.webp",
      "lec": "Nausea and vomiting",
      "n": 25
     },
     {
      "src": "files/slides/semio-gi-constipation/26.webp",
      "lec": "Constipation",
      "n": 26
     },
     {
      "src": "files/slides/semio-gi-constipation/23.webp",
      "lec": "Constipation",
      "n": 23
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "semio-case-blood-mucus",
  "subject": "semio",
  "lecs": [
   "semio-gi-dysentery",
   "semio-gi-diarrhoea"
  ],
  "title": "Blood and mucus, but no diarrhoea",
  "stem": "A 66-year-old man with morbid obesity, end-stage renal disease on haemodialysis, ischaemic heart disease, type 2 diabetes and hypertension has recently had a short course of steroids for a new dry cough. For a couple of months he has passed fresh blood and mucus from the rectum, and it has worsened over the past few days. His bowel habit has not changed, and he has no abdominal pain or weight loss. His abdominal examination is unremarkable, rectal examination and proctoscopy show grade 2 haemorrhoids that are not bleeding, and his haemoglobin is stable.",
  "source": {
   "t": "Amoebic colitis-A diagnostic challenge on endoscopy: Case report",
   "j": "Waheed A et al. SAGE Open Medical Case Reports, 2024",
   "pub": "SAGE Open Medical Case Reports, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10943716/"
  },
  "dx": "Amoebic proctitis from Entamoeba histolytica, found on rectal biopsy and cured with metronidazole. The treatment is beyond the course.",
  "qs": [
   {
    "q": "His stools are unchanged, yet he passes blood and mucus. How does the course classify this?",
    "options": [
     "An anal incontinence, which is a differential diagnosis with involuntary liquid stools",
     "A false diarrhoea, which is a differential diagnosis made of small, hard stools under 300 g a day",
     "An acute diarrhoea, which is defined by loose stools lasting less than two weeks",
     "A non-fecal discharge, which is a differential diagnosis of diarrhoea, not a diarrhoea"
    ],
    "why": "The diarrhoea lecture lists three differential diagnoses: false diarrhoea, anal incontinence and non-fecal discharge of blood, pus or mucus without faeces. His bowel habit is unchanged, so he has no diarrhoea. What he passes is a rectal discharge, the same blood and mucus that the dysentery lecture describes.",
    "notes": [
     "Incontinence is the involuntary passage of liquid stools. He passes blood and mucus, not liquid stool.",
     "False diarrhoea is small, hard stools adding up to less than 300 g a day. He passes blood and mucus with unchanged stools.",
     "His bowel habit is unchanged and the symptom has lasted a couple of months, so he has no acute diarrhoea.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-diarrhoea/05.webp",
      "lec": "Diarrhoea",
      "n": 5
     },
     {
      "src": "files/slides/semio-gi-dysentery/08.webp",
      "lec": "Dysentery",
      "n": 8
     },
     {
      "src": "files/slides/semio-gi-diarrhoea/04.webp",
      "lec": "Diarrhoea",
      "n": 4
     }
    ],
    "answer": 3
   },
   {
    "q": "Why should the haemorrhoids found on proctoscopy not close the case?",
    "options": [
     "Grade 2 haemorrhoids are a common anal cause of bleeding, so treating them is the next step before any other test",
     "His stable haemoglobin rules out a serious lesion, so the haemorrhoids can simply be watched for some weeks",
     "Blood with mucus reflects a reaction of the rectum to disease, so the rectum and sigmoid still need an endoscopy",
     "Proctoscopy has already shown the rectum, so a stool examination alone is enough to finish the work-up"
    ],
    "why": "The dysentery lecture says that blood, mucus and pus reflect a reaction of the rectum to inflammatory, infectious or neoplastic disorders. Its conclusion says that a dysenteric picture needs a digital rectal examination, a rectosigmoidoscopy and a stool examination, and endoscopy with targeted biopsies confirms the diagnosis. Haemorrhoids are an anal cause of lower GI bleeding, but these ones were not bleeding and do not explain months of blood and mucus.",
    "notes": [
     "Haemorrhoids are an anal cause of lower GI bleeding, but these were not bleeding and do not explain the mucus. The course asks for a rectosigmoidoscopy and a stool examination.",
     "The course says a normal haemoglobin does not rule out recent bleeding, and blood with mucus reflects inflammatory, infectious or neoplastic disease.",
     "",
     "The course says a dysenteric picture needs a digital rectal examination, a rectosigmoidoscopy and a stool examination, with endoscopy and biopsies to confirm the cause."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-dysentery/04.webp",
      "lec": "Dysentery",
      "n": 4
     },
     {
      "src": "files/slides/semio-gi-dysentery/20.webp",
      "lec": "Dysentery",
      "n": 20
     },
     {
      "src": "files/slides/semio-gi-dysentery/16.webp",
      "lec": "Dysentery",
      "n": 16
     },
     {
      "src": "files/slides/semio-gi-bleeding/17.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 17
     },
     {
      "src": "files/slides/semio-gi-bleeding/10.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 10
     }
    ],
    "answer": 2
   },
   {
    "q": "Which parts of his history does the course ask about because they weaken his defences against infection?",
    "options": [
     "His recent course of steroids, as immunosuppressive treatment",
     "His hypertension, as a long-term cardiovascular disease",
     "His type 2 diabetes, as an immunocompromised state",
     "His morbid obesity, as an immunocompromised state"
    ],
    "why": "The course's history taking for dysentery asks about immunocompromised states such as HIV and diabetes, and about medication use including immunosuppressants, chemotherapy and radiotherapy. Both favour infections. Beyond the course: steroids are known to worsen amoebic colitis.",
    "notes": [
     "",
     "The course asks about immunocompromised states and immunosuppressive treatment. Hypertension is neither.",
     "",
     "The course gives HIV and diabetes as its examples of an immunocompromised state. Obesity is not on its list."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-dysentery/05.webp",
      "lec": "Dysentery",
      "n": 5
     }
    ],
    "answers": [
     0,
     2
    ],
    "multi": true
   },
   {
    "q": "The course says that this kind of picture needs a digital rectal examination, a rectosigmoidoscopy and a stool examination. The stool test was skipped here. What could stool microscopy have shown?",
    "options": [
     "Tumour cells that confirm a rectal cancer",
     "Red cells, white cells, mucus and parasites",
     "Fat droplets that point to malabsorption",
     "Bacteria such as Shigella, named on sight"
    ],
    "why": "The course's stool microscopy looks for red cells, white cells, mucus and parasites. Stool culture is for bacteria such as Shigella, Salmonella, Campylobacter and E. coli. Its conclusion lists rectal examination, rectosigmoidoscopy and stool examination as the work-up of a dysenteric picture.",
    "notes": [
     "Tumours are confirmed by endoscopy with targeted biopsies, not by stool microscopy.",
     "",
     "Fatty stools belong to malabsorption diarrhoea. The course's microscopy looks for cells, mucus and parasites.",
     "The course identifies these bacteria by stool culture. Microscopy looks for cells, mucus and parasites."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-dysentery/15.webp",
      "lec": "Dysentery",
      "n": 15
     },
     {
      "src": "files/slides/semio-gi-dysentery/20.webp",
      "lec": "Dysentery",
      "n": 20
     },
     {
      "src": "files/slides/semio-gi-dysentery/16.webp",
      "lec": "Dysentery",
      "n": 16
     },
     {
      "src": "files/slides/semio-gi-diarrhoea/17.webp",
      "lec": "Diarrhoea",
      "n": 17
     }
    ],
    "answer": 1
   },
   {
    "q": "Sigmoidoscopy shows many small ulcers in the rectum, and targeted biopsies show Entamoeba histolytica. How does the course class this cause of dysentery?",
    "options": [
     "An inflammatory bowel disease, ulcerative colitis",
     "An infectious proctitis, amoebic dysentery",
     "A post-radiation condition, radiation colitis",
     "A neoplastic condition, a colorectal polyp"
    ],
    "why": "The course's etiologies of dysentery are inflammatory, infectious, neoplastic and post-radiation. It names Entamoeba histolytica, the cause of amoebic dysentery, among the agents of infectious proctitis, and says colonoscopy or sigmoidoscopy with targeted biopsies confirms the diagnosis. He recovered on metronidazole.",
    "notes": [
     "Ulcerative colitis is an inflammatory bowel disease, not an infection. A parasite on biopsy means infectious proctitis.",
     "",
     "Radiation colitis follows radiotherapy, and a parasite on biopsy means infectious proctitis.",
     "A polyp is a neoplastic cause, and a parasite on biopsy means infectious proctitis."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-dysentery/18.webp",
      "lec": "Dysentery",
      "n": 18
     },
     {
      "src": "files/slides/semio-gi-dysentery/16.webp",
      "lec": "Dysentery",
      "n": 16
     },
     {
      "src": "files/slides/semio-gi-dysentery/20.webp",
      "lec": "Dysentery",
      "n": 20
     }
    ],
    "answer": 1
   }
  ]
 },
 {
  "id": "semio-case-watery-diarrhoea",
  "subject": "semio",
  "lecs": [
   "semio-gi-diarrhoea",
   "semio-gi-vomiting"
  ],
  "title": "Twelve watery stools a day",
  "stem": "A 74-year-old man has had several months of frequent, large-volume diarrhoea, with 10 to 12 watery stools a day and more than 30 lbs of weight loss, 16% of his baseline weight. A colonoscopy with random colonic biopsies was unremarkable, and courses of rifaximin for possible small bowel bacterial overgrowth and of cholestyramine for possible malabsorption did not help. He is admitted with a potassium of 1.9 mmol/L, a creatinine of 5.8 mg/dL against a baseline of 1.1 mg/dL, and U waves on his ECG. His stool osmolality is 330 mOsm/kg, with a calculated osmotic gap of minus 11 mOsm/kg.",
  "source": {
   "t": "Chronic Diarrhea Secondary to Newly Diagnosed VIPoma",
   "j": "Farina DA et al. Case Reports in Gastroenterology, 2019",
   "pub": "Case Reports in Gastroenterology, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6514521/"
  },
  "dx": "A VIPoma, a pancreatic neuroendocrine tumour secreting vasoactive intestinal peptide at 940 pg/mL, with liver metastases. Octreotide stopped the diarrhoea within 24 hours. The osmotic gap and the treatment are beyond the course.",
  "qs": [
   {
    "q": "Which type and mechanism does his diarrhoea fit best?",
    "options": [
     "Chronic secretory diarrhoea",
     "Acute invasive bacterial diarrhoea",
     "Chronic malabsorptive diarrhoea",
     "Chronic osmotic diarrhoea"
    ],
    "why": "Diarrhoea lasting more than 4 weeks is chronic. The course's comparison table describes secretory diarrhoea as profuse and watery, which matches 10 to 12 watery stools a day. Beyond the course: an osmotic gap close to zero or negative means the water is held by secreted salts, not by an unabsorbed substance.",
    "notes": [
     "",
     "He has been ill for several months, which is chronic, and invasive diarrhoea gives bloody, mucous stools rather than watery ones.",
     "Malabsorptive stools are greasy, pale and foul-smelling, and treatment for malabsorption failed.",
     "Osmotic diarrhoea is moderate in volume and stops with fasting. His is profuse, at 10 to 12 watery stools a day."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-diarrhoea/04.webp",
      "lec": "Diarrhoea",
      "n": 4
     },
     {
      "src": "files/slides/semio-gi-diarrhoea/20.webp",
      "lec": "Diarrhoea",
      "n": 20
     },
     {
      "src": "files/slides/semio-gi-diarrhoea/08.webp",
      "lec": "Diarrhoea",
      "n": 8
     },
     {
      "src": "files/slides/semio-gi-diarrhoea/17.webp",
      "lec": "Diarrhoea",
      "n": 17
     }
    ],
    "answer": 0
   },
   {
    "q": "Which observation would best confirm that mechanism?",
    "options": [
     "The stools turn greasy and pale",
     "The diarrhoea carries on while he fasts",
     "The diarrhoea stops when he fasts",
     "The diarrhoea comes mainly right after meals and is urgent"
    ],
    "why": "The course separates mechanisms by fasting. Secretory diarrhoea persists during fasting because active secretion of water and electrolytes does not depend on food. Osmotic diarrhoea stops with fasting, and motor diarrhoea improves with it.",
    "notes": [
     "Greasy, pale stools are the malabsorption pattern.",
     "",
     "Stopping with fasting is the osmotic or motor pattern.",
     "Post-prandial, urgent diarrhoea that improves with fasting is the motor pattern."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-diarrhoea/19.webp",
      "lec": "Diarrhoea",
      "n": 19
     },
     {
      "src": "files/slides/semio-gi-diarrhoea/18.webp",
      "lec": "Diarrhoea",
      "n": 18
     },
     {
      "src": "files/slides/semio-gi-diarrhoea/20.webp",
      "lec": "Diarrhoea",
      "n": 20
     }
    ],
    "answer": 1
   },
   {
    "q": "How does the course explain his creatinine of 5.8 mg/dL and the U waves on his ECG?",
    "options": [
     "Accelerated transit empties his gut before potassium is absorbed, and his weight loss strains his kidneys",
     "Loss of plasma proteins into the gut lowers his albumin, and the low albumin drags potassium out of his blood",
     "Massive loss of water and electrolytes in the stool dehydrates him and drains his potassium",
     "Poor absorption of nutrients leaves him short of dietary potassium, and the deficiency then injures his kidneys"
    ],
    "why": "Secretory diarrhoea is massive secretion of water and electrolytes, with dehydration. The course judges severity by signs of dehydration such as hypotension and oliguria, and when dehydration is severe it asks for electrolytes and renal function. The vomiting lecture asks for an ECG when hypokalaemia is suspected, because it affects heart rhythm. His potassium was 1.9 mmol/L.",
    "notes": [
     "Motor diarrhoea is post-prandial and improves with fasting. His diarrhoea is secretory, a massive loss of water and electrolytes.",
     "Protein loss is the exudative mechanism, diagnosed by alpha-1 antitrypsin clearance. The course ties dehydration and electrolyte loss to secretory diarrhoea.",
     "",
     "Malabsorption gives greasy, pale stools with deficiencies such as anaemia and bone pain. His stools are watery."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-diarrhoea/08.webp",
      "lec": "Diarrhoea",
      "n": 8
     },
     {
      "src": "files/slides/semio-gi-diarrhoea/09.webp",
      "lec": "Diarrhoea",
      "n": 9
     },
     {
      "src": "files/slides/semio-gi-diarrhoea/11.webp",
      "lec": "Diarrhoea",
      "n": 11
     },
     {
      "src": "files/slides/semio-gi-vomiting/22.webp",
      "lec": "Nausea and vomiting",
      "n": 22
     },
     {
      "src": "files/slides/semio-gi-diarrhoea/19.webp",
      "lec": "Diarrhoea",
      "n": 19
     },
     {
      "src": "files/slides/semio-gi-diarrhoea/17.webp",
      "lec": "Diarrhoea",
      "n": 17
     },
     {
      "src": "files/slides/semio-gi-diarrhoea/18.webp",
      "lec": "Diarrhoea",
      "n": 18
     }
    ],
    "answer": 2
   },
   {
    "q": "Which cause from the course's list fits his picture?",
    "options": [
     "An enzyme deficiency, such as lactase deficiency",
     "A small intestine disease, such as celiac disease",
     "An endocrine tumour, such as a VIPoma",
     "A hormonal excess, such as hyperthyroidism"
    ],
    "why": "The course lists endocrine tumours among the causes of secretory diarrhoea, and its comparison table names VIPoma. Profuse watery stools that resist treatment, with severe potassium loss, fit that cause. The other options belong to other mechanisms.",
    "notes": [
     "Lactase deficiency is the course's example of osmotic diarrhoea, which stops with fasting.",
     "Celiac disease gives malabsorptive, greasy stools.",
     "",
     "Hyperthyroidism causes motor diarrhoea from fast transit."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-diarrhoea/19.webp",
      "lec": "Diarrhoea",
      "n": 19
     },
     {
      "src": "files/slides/semio-gi-diarrhoea/20.webp",
      "lec": "Diarrhoea",
      "n": 20
     },
     {
      "src": "files/slides/semio-gi-diarrhoea/17.webp",
      "lec": "Diarrhoea",
      "n": 17
     },
     {
      "src": "files/slides/semio-gi-diarrhoea/18.webp",
      "lec": "Diarrhoea",
      "n": 18
     }
    ],
    "answer": 2
   },
   {
    "q": "Which of these belong in his evaluation according to the course?",
    "options": [
     "Electrolytes and renal function",
     "A digital rectal examination",
     "Albumin and protein electrophoresis",
     "Alpha-1 antitrypsin clearance as a first-line test"
    ],
    "why": "The course's first-line tests for chronic diarrhoea include the blood count, CRP, electrolytes, liver tests, protein electrophoresis, calcium, vitamin D, ferritin and albumin, and when dehydration is severe the course adds renal function to the electrolytes. Its examination makes the digital rectal examination mandatory. Alpha-1 antitrypsin clearance is used to diagnose exudative diarrhoea, not as a routine first test.",
    "notes": [
     "",
     "",
     "",
     "This test diagnoses exudative protein loss. It is not on the course's first-line list."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-diarrhoea/16.webp",
      "lec": "Diarrhoea",
      "n": 16
     },
     {
      "src": "files/slides/semio-gi-diarrhoea/11.webp",
      "lec": "Diarrhoea",
      "n": 11
     },
     {
      "src": "files/slides/semio-gi-diarrhoea/15.webp",
      "lec": "Diarrhoea",
      "n": 15
     },
     {
      "src": "files/slides/semio-gi-diarrhoea/19.webp",
      "lec": "Diarrhoea",
      "n": 19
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
  "id": "semio-case-dysphagia-liquids",
  "subject": "semio",
  "lecs": [
   "semio-gi-dysphagia"
  ],
  "title": "Food and water both stick",
  "stem": "A 22-year-old woman has had persistent difficulty swallowing both solids and liquids for one month, with nausea and vomiting of undigested food. She has lost five kilograms over the past 3 months. She had similar symptoms on and off over the previous 2 years, and antacid treatment did not help. She has no medical or family history of note and takes no medicines. Her vital signs and abdominal examination are normal, her cranial nerves are intact, and her motor and sensory examination is normal.",
  "source": {
   "t": "Achalasia cardia: A case report in young female",
   "j": "Subedi D et al. Clinical Case Reports, 2024",
   "pub": "Clinical Case Reports, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11298990/"
  },
  "dx": "Type II achalasia of the cardia, treated with pneumatic balloon dilatation. The manometric subtypes and treatment are beyond the course.",
  "qs": [
   {
    "q": "Which diagnosis best fits her dysphagia?",
    "options": [
     "Achalasia",
     "Oropharyngeal dysphagia from a neuromuscular disease",
     "Cancer of the oesophagus",
     "A peptic stricture"
    ],
    "why": "The course describes achalasia as a functional dysphagia for solids and liquids from onset, often paradoxical, intermittent and capricious. A young woman with two years of intermittent dysphagia for both solids and liquids fits that picture. Her weight loss is a reason to rule out cancer, which is why the course always asks for endoscopy.",
    "notes": [
     "",
     "Oropharyngeal dysphagia means difficulty starting the swallow, with cough or nasal regurgitation. Her neurological examination is normal.",
     "Cancer gives recent, progressive dysphagia from solids to liquids, usually in older smokers and drinkers.",
     "A peptic stricture follows long-standing reflux and affects mainly solids, with slow progression. Antacids did not help her, and she has no reflux history."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-dysphagia/16.webp",
      "lec": "Dysphagia",
      "n": 16
     },
     {
      "src": "files/slides/semio-gi-dysphagia/15.webp",
      "lec": "Dysphagia",
      "n": 15
     },
     {
      "src": "files/slides/semio-gi-dysphagia/14.webp",
      "lec": "Dysphagia",
      "n": 14
     },
     {
      "src": "files/slides/semio-gi-dysphagia/06.webp",
      "lec": "Dysphagia",
      "n": 6
     }
    ],
    "answer": 0
   },
   {
    "q": "Which mechanism class does her dysphagia belong to?",
    "options": [
     "Organic dysphagia, from a mass or stricture that narrows the oesophageal lumen",
     "Globus sensation, from a lump felt in the throat without true difficulty swallowing",
     "Functional dysphagia, from impaired peristalsis or failed relaxation of the sphincter",
     "Oropharyngeal dysphagia, from failed reflex closure of the larynx during swallowing"
    ],
    "why": "The course classifies dysphagia as organic, where the oesophageal lumen is obstructed, or functional, where peristalsis or sphincter relaxation fails. Achalasia, diffuse spasm and scleroderma are its functional examples.",
    "notes": [
     "Organic dysphagia goes from solids to liquids and is constant and progressive. Hers affects solids and liquids together and comes and goes.",
     "Globus is a lump in the throat without real swallowing difficulty. She vomits undigested food and has lost weight.",
     "",
     "Laryngeal closure belongs to the pharyngeal phase, and oropharyngeal dysphagia has neurologic, muscular or ENT causes. Her cranial nerves and neurological examination are normal."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-dysphagia/07.webp",
      "lec": "Dysphagia",
      "n": 7
     },
     {
      "src": "files/slides/semio-gi-dysphagia/05.webp",
      "lec": "Dysphagia",
      "n": 5
     },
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
      "src": "files/slides/semio-gi-dysphagia/09.webp",
      "lec": "Dysphagia",
      "n": 9
     },
     {
      "src": "files/slides/semio-gi-dysphagia/12.webp",
      "lec": "Dysphagia",
      "n": 12
     }
    ],
    "answer": 2
   },
   {
    "q": "The course describes the dysphagia of achalasia as often paradoxical. What does that word mean?",
    "options": [
     "Swallowing becomes impossible, for solids and liquids alike, all at once",
     "Liquids are harder to swallow than solids, the reverse of an obstruction",
     "Swallowing is painful, even though endoscopy finds no lesion to explain it",
     "A lump is felt in the throat, even though swallowing itself stays normal"
    ],
    "why": "The course's history taking says that solids first, then liquids, points to an organic obstruction, while liquids more than solids points to a motor disorder, called paradoxical dysphagia, as in achalasia. This woman had trouble with both solids and liquids, which fits the achalasia slide: solids and liquids from onset, often paradoxical.",
    "notes": [
     "Complete inability to swallow is aphagia.",
     "",
     "Pain on swallowing is odynophagia, often due to inflammation or infection.",
     "A lump in the throat without true swallowing difficulty is globus sensation."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-dysphagia/09.webp",
      "lec": "Dysphagia",
      "n": 9
     },
     {
      "src": "files/slides/semio-gi-dysphagia/05.webp",
      "lec": "Dysphagia",
      "n": 5
     },
     {
      "src": "files/slides/semio-gi-dysphagia/16.webp",
      "lec": "Dysphagia",
      "n": 16
     }
    ],
    "answer": 1
   },
   {
    "q": "Why does the course still start with an upper GI endoscopy, and what confirms her diagnosis?",
    "options": [
     "A barium swallow comes first to show the motility disorder, and a CT scan then confirms it by measuring the sphincter pressure",
     "Endoscopy sees the mucosa first to exclude a tumour, then manometry confirms absent peristalsis and a non-relaxing sphincter",
     "Laryngoscopy comes first to exclude an ENT cause, and a barium swallow then confirms that the sphincter fails to relax",
     "Endoscopy first takes biopsies of the sphincter, and their histology then confirms the motor disorder without any further test"
    ],
    "why": "Upper endoscopy is first line in dysphagia because cancer must be excluded. Manometry is the test for motor disorders, and in achalasia it shows no peristalsis and a lower sphincter that does not relax. Her endoscopy showed a dilated lower oesophagus with normal mucosa, and manometry showed incomplete relaxation with failed peristalsis.",
    "notes": [
     "Endoscopy is first line. CT is for staging or extrinsic compression, and manometry measures the sphincter.",
     "",
     "Upper endoscopy is first line in dysphagia because cancer must be excluded, and manometry, not the barium swallow, measures sphincter relaxation.",
     "Biopsies look at the mucosa. Peristalsis and sphincter relaxation are measured by manometry."
    ],
    "slides": [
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
      "src": "files/slides/semio-gi-dysphagia/03.webp",
      "lec": "Dysphagia",
      "n": 3
     }
    ],
    "answer": 1
   },
   {
    "q": "Which complications of dysphagia does the course warn about in a patient like her?",
    "options": [
     "Variceal bleeding from the oesophagus",
     "Severe malnutrition and dehydration",
     "Aspiration pneumonia",
     "Barrett's oesophagus as a direct complication of her disease"
    ],
    "why": "The course lists aspiration pneumonia, severe malnutrition and dehydration, complete obstruction and, in cancer, progression or perforation. Food held in a dilated oesophagus can be inhaled, and she has already lost five kilograms.",
    "notes": [
     "Varices come from portal hypertension, not from dysphagia.",
     "",
     "",
     "Barrett's metaplasia is a complication of reflux disease, not on the dysphagia complications list."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-dysphagia/21.webp",
      "lec": "Dysphagia",
      "n": 21
     },
     {
      "src": "files/slides/semio-gi-gerd/17.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 17
     },
     {
      "src": "files/slides/semio-gi-bleeding/16.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 16
     }
    ],
    "answers": [
     1,
     2
    ],
    "multi": true
   }
  ]
 },
 {
  "id": "semio-case-night-cough",
  "subject": "semio",
  "lecs": [
   "semio-gi-gerd"
  ],
  "title": "A cough that chocolate makes worse",
  "stem": "A 27-year-old male medical student who does not smoke has had a dry cough for one week, worse at night and after meals, and three days after it began his voice became progressively hoarse. He also has a mild runny nose, recently had sinusitis that was fully treated, and has no asthma or allergic rhinitis. He denies heartburn, acid regurgitation, dysphagia, nausea, vomiting and abdominal pain. He has noticed that his cough consistently worsens after he eats chocolate, especially at night. An antitussive syrup and a salbutamol inhaler did not help. His vital signs are normal, his voice is hoarse, his pharynx is mildly red, and his lungs and chest X-ray are clear.",
  "source": {
   "t": "Silent Gastroesophageal Reflux Disease Presenting With Acute Cough and Poor Response to Antitussives: A Case Report",
   "j": "Muafa HM. Clinical Medicine Insights: Case Reports, 2026",
   "pub": "Clinical Medicine Insights: Case Reports, 2026",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13133487/"
  },
  "dx": "Silent gastro-oesophageal reflux disease with only extra-digestive symptoms. It was confirmed clinically: his cough and hoarseness came back when he stopped a proton pump inhibitor and cleared after 4 weeks of treatment.",
  "qs": [
   {
    "q": "Which diagnosis best explains his picture?",
    "options": [
     "Extra-digestive reflux disease",
     "Achalasia with nocturnal regurgitation",
     "Bronchial asthma with a nocturnal cough",
     "Acute viral laryngitis after his sinusitis"
    ],
    "why": "The course lists chronic pharyngitis, laryngitis, hoarseness and nocturnal cough among the extra-digestive forms of GERD, and warns that they can mislead and delay the diagnosis. A cough that is worse at night, after meals and after chocolate, with no response to cough syrup or inhaler, fits reflux even without heartburn.",
    "notes": [
     "",
     "Achalasia is a functional dysphagia for solids and liquids, and he denies dysphagia.",
     "His lungs are clear, and the salbutamol inhaler did not help.",
     "A viral illness does not explain why his cough gets worse after meals and chocolate, which are reflux triggers in the course."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-gerd/10.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 10
     },
     {
      "src": "files/slides/semio-gi-gerd/11.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 11
     },
     {
      "src": "files/slides/semio-gi-gerd/07.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 7
     },
     {
      "src": "files/slides/semio-gi-dysphagia/16.webp",
      "lec": "Dysphagia",
      "n": 16
     }
    ],
    "answer": 0
   },
   {
    "q": "Why would chocolate worsen his symptoms?",
    "options": [
     "It raises intra-abdominal pressure, as obesity does, so the stomach is squeezed upward",
     "It triggers an allergic bronchospasm, so his airways narrow and he coughs at night",
     "It lowers the tone of the lower oesophageal sphincter, so gastric contents rise more easily",
     "It raises gastric acid output without touching the sphincter, so the same reflux burns more"
    ],
    "why": "At rest, the lower oesophageal sphincter and the diaphragmatic crura prevent reflux. The course lists chocolate with fats, caffeine, alcohol, mint and spicy foods among the foods that decrease sphincter tone, and as a food that aggravates heartburn.",
    "notes": [
     "Obesity, pregnancy and tight clothes raise abdominal pressure. The course puts chocolate among the foods acting on the sphincter.",
     "He has no allergies, and the inhaler did not help. The course lists chocolate as a food that weakens the sphincter.",
     "",
     "The course puts chocolate among the foods that decrease the tone of the sphincter."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-gerd/06.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 6
     },
     {
      "src": "files/slides/semio-gi-gerd/05.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 5
     }
    ],
    "answer": 2
   },
   {
    "q": "Why is his cough worse at night?",
    "options": [
     "Physiological reflux happens mainly at night, and this normal nightly reflux reaches the larynx and irritates it",
     "Lying down slows gastric emptying, and the full stomach then presses up on the lungs and sets off a dry cough",
     "Lying down favours bronchospasm, and airways that narrow at night produce the dry cough, as they do in asthma",
     "Lying down favours reflux, and refluxed material reaching the larynx and airways by micro-aspiration irritates them"
    ],
    "why": "The course notes that reflux symptoms are often nocturnal and triggered by lying down, and that respiratory symptoms of GERD come from micro-aspirations. Hoarseness and a red pharynx show acid reaching the larynx and pharynx.",
    "notes": [
     "The course describes physiological reflux as transient, postprandial and asymptomatic, with no mucosal damage.",
     "Delayed emptying favours reflux in the course, but the respiratory symptoms of GERD come from micro-aspirations, not from pressure on the lungs.",
     "His lungs are clear and the inhaler did not help. The course lists nocturnal cough among the extra-digestive signs of GERD.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-gerd/07.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 7
     },
     {
      "src": "files/slides/semio-gi-gerd/11.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 11
     },
     {
      "src": "files/slides/semio-gi-gerd/04.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 4
     },
     {
      "src": "files/slides/semio-gi-gerd/06.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 6
     }
    ],
    "answer": 3
   },
   {
    "q": "What does the course say about tests in a presentation like his?",
    "options": [
     "Tests wait for a failed trial of treatment, and endoscopy is then the reference test that settles the diagnosis of reflux",
     "Manometry is the reference test, since it measures sphincter pressure, and it confirms reflux when pressure stays low at night",
     "His extra-digestive form justifies tests, pH monitoring is the reference, and a normal endoscopy does not rule out reflux",
     "His form is typical, so the diagnosis stays clinical, and tests are kept for patients over 50 or with alarm signs"
    ],
    "why": "Typical forms with heartburn and regurgitation are diagnosed clinically. Atypical and extra-digestive forms are an indication for tests. Many patients have non-erosive reflux disease, so a normal endoscopy does not exclude GERD. 24-hour pH monitoring is the reference test and confirms GERD when the pH is below 4 for more than 5% of the time.",
    "notes": [
     "The course lists extra-digestive presentations as an indication on their own, and makes pH monitoring the reference test. A normal endoscopy does not exclude GERD.",
     "Manometry evaluates sphincter pressure and motility. pH monitoring is the reference test for acid reflux.",
     "",
     "He has neither heartburn nor regurgitation, so his form is not typical, and extra-digestive forms justify tests on their own."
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
     }
    ],
    "answer": 2
   },
   {
    "q": "Which new symptoms would be alarm signs requiring endoscopy?",
    "options": [
     "Dysphagia",
     "Melena",
     "Regurgitation after meals",
     "More hoarseness after chocolate",
     "Weight loss"
    ],
    "why": "The course's red flags in GERD are dysphagia, odynophagia, gastrointestinal bleeding such as haematemesis or melena, iron deficiency anaemia, weight loss or anorexia, and vomiting or signs of obstruction. Any of them requires endoscopy, because they suggest complications or another disease.",
    "notes": [
     "",
     "",
     "Regurgitation is a typical symptom of GERD, not an alarm sign.",
     "This is his usual extra-digestive symptom, not a red flag.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-gerd/12.webp",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 12
     }
    ],
    "answers": [
     0,
     1,
     4
    ],
    "multi": true
   }
  ]
 },
 {
  "id": "semio-case-ascites-young",
  "subject": "semio",
  "lecs": [
   "semio-gi-ascites"
  ],
  "title": "A swollen belly at 32",
  "stem": "A 32-year-old woman with diabetes mellitus has had two weeks of abdominal distension and increasing girth, with shortness of breath. She denies nausea, vomiting, abdominal pain, loss of appetite, weight loss, haematemesis and melena, and she has never travelled outside the USA. Her blood pressure is 131/79 mmHg, pulse 83 bpm, respiratory rate 18 and temperature 98.6°F. Her abdomen is soft and distended with shifting dullness, and her bowel sounds are normal. CT shows a large amount of ascites with a normal liver architecture, and pelvic ultrasound shows normal ovaries and uterus.",
  "source": {
   "t": "Abdominal Ascites of Unknown Origin: Diagnostic Accuracy of Adenosine Deaminase for Tuberculous Peritonitis",
   "j": "Mehershahi S et al. Case Reports in Gastroenterology, 2021",
   "pub": "Case Reports in Gastroenterology, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8077663/"
  },
  "dx": "Tuberculous peritonitis, diagnosed on a peritoneal biopsy showing granulomatous inflammation, although acid-fast stain, PCR and cultures of the fluid were negative. The patient was lost to follow-up.",
  "qs": [
   {
    "q": "What does her shifting dullness tell you?",
    "options": [
     "There is free fluid of at least 100 mL, the least the examination can detect",
     "There is free fluid that moves with position, usually more than 500 mL",
     "There is a large ovarian cyst whose dullness moves as she turns on her side",
     "There is a distended bladder giving central dullness that shifts with position"
    ],
    "why": "To test shifting dullness, mark the level of dullness, turn the patient on one side and look for a change in the level. The course says it usually means more than 500 mL of fluid. Gas-filled bowel floats on top, which gives periumbilical tympany.",
    "notes": [
     "The 100 mL figure is the minimum that ultrasound can confirm, not the bedside examination. Shifting dullness usually means more than 500 mL.",
     "",
     "A large ovarian cyst is a differential diagnosis of ascites, not a cause of it, and her pelvic ultrasound showed normal ovaries.",
     "A distended bladder gives central, fixed dullness with a lower concavity."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-ascites/13.webp",
      "lec": "Ascites",
      "n": 13
     },
     {
      "src": "files/slides/semio-gi-ascites/19.webp",
      "lec": "Ascites",
      "n": 19
     },
     {
      "src": "files/slides/semio-gi-ascites/27.webp",
      "lec": "Ascites",
      "n": 27
     }
    ],
    "answer": 1
   },
   {
    "q": "Why does the course want an ultrasound in her before the first paracentesis?",
    "options": [
     "Ultrasound is systematic in women before the first tap, because it replaces paracentesis as the key test for the cause",
     "Ultrasound is needed in women before the first tap, because the uterus is abnormally mobile and may be punctured by the needle",
     "Ultrasound is needed in women before the first tap, because in women the tap must be placed in the right lower quadrant",
     "Ultrasound is systematic in women before the first tap, to rule out differentials such as ovarian cysts and to guide the needle"
    ],
    "why": "The course says abdominal ultrasound should be systematic in female patients before the first paracentesis. It confirms the ascites, guides the tap, rules out differential diagnoses such as large ovarian cysts and looks for the cause. Paracentesis remains the key test for finding the cause.",
    "notes": [
     "The course calls paracentesis the key test for the cause. Ultrasound comes before it.",
     "An abnormally mobile uterus is a sign of ascites on vaginal examination. The course gives the reasons for ultrasound as ruling out differentials, guiding the tap and finding the cause.",
     "The course places the tap in the left lower quadrant, and gives the reasons for ultrasound as ruling out differentials and guiding the needle.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-ascites/19.webp",
      "lec": "Ascites",
      "n": 19
     },
     {
      "src": "files/slides/semio-gi-ascites/22.webp",
      "lec": "Ascites",
      "n": 22
     },
     {
      "src": "files/slides/semio-gi-ascites/16.webp",
      "lec": "Ascites",
      "n": 16
     },
     {
      "src": "files/slides/semio-gi-ascites/23.webp",
      "lec": "Ascites",
      "n": 23
     },
     {
      "src": "files/slides/semio-gi-ascites/27.webp",
      "lec": "Ascites",
      "n": 27
     }
    ],
    "answer": 3
   },
   {
    "q": "Paracentesis shows a low serum-ascites albumin gradient and a high protein content. What does this mean?",
    "options": [
     "A chylous ascites from lymphatic blockage, which points to a lymphoma rather than to peritoneal tuberculosis",
     "An exudate without portal hypertension, which points to tuberculosis or carcinomatosis rather than cirrhosis",
     "A transudate with portal hypertension, which points to cirrhosis or heart failure rather than peritoneal tuberculosis",
     "A transudate without portal hypertension, which points to nephrotic syndrome rather than peritoneal tuberculosis"
    ],
    "why": "Protein above 25 g/L defines an exudate, and a gradient of 11 g/L or more suggests portal hypertension. Her high protein and low gradient make an exudate without portal hypertension. The course lists peritoneal tuberculosis and carcinomatosis as exudates, and cirrhosis, heart failure and nephrotic syndrome as transudates.",
    "notes": [
     "Chylous ascites is milky and defined by triglycerides above 2 g/L. Protein and gradient are what classify her fluid.",
     "",
     "Portal hypertension gives a gradient of 11 g/L or more, and hers is low. A high protein content defines an exudate.",
     "A high protein content, above 25 g/L, defines an exudate. Nephrotic syndrome is on the course list of transudates."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-ascites/24.webp",
      "lec": "Ascites",
      "n": 24
     },
     {
      "src": "files/slides/semio-gi-ascites/32.webp",
      "lec": "Ascites",
      "n": 32
     },
     {
      "src": "files/slides/semio-gi-ascites/38.webp",
      "lec": "Ascites",
      "n": 38
     }
    ],
    "answer": 1
   },
   {
    "q": "The first sample holds 6760 white cells with 95% neutrophils. A repeat holds 3840 with 64% lymphocytes, cytology finds no malignant cells and adenosine deaminase is 113. Which diagnosis fits best?",
    "options": [
     "Peritoneal carcinomatosis",
     "Ascites of pancreatic origin",
     "Peritoneal tuberculosis",
     "Nephrotic syndrome"
    ],
    "why": "The course describes tuberculous ascites as a yellow, citrine exudate rich in lymphocytes, in a young patient, and says positive adenosine deaminase suggests tuberculosis. Her repeat sample turned lymphocytic, with a high adenosine deaminase and negative cytology.",
    "notes": [
     "Carcinomatosis usually comes with known cancer, and tumour cells in the fluid are the gold standard. Her cytology was negative.",
     "Pancreatic ascites comes with epigastric pain, diarrhoea and steatorrhoea, and she denies abdominal pain. A high adenosine deaminase suggests tuberculosis.",
     "",
     "Nephrotic syndrome gives a transudate, often with lower limb oedema, and her fluid is an exudate."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-ascites/36.webp",
      "lec": "Ascites",
      "n": 36
     },
     {
      "src": "files/slides/semio-gi-ascites/25.webp",
      "lec": "Ascites",
      "n": 25
     },
     {
      "src": "files/slides/semio-gi-ascites/37.webp",
      "lec": "Ascites",
      "n": 37
     },
     {
      "src": "files/slides/semio-gi-ascites/38.webp",
      "lec": "Ascites",
      "n": 38
     },
     {
      "src": "files/slides/semio-gi-ascites/35.webp",
      "lec": "Ascites",
      "n": 35
     }
    ],
    "answer": 2
   },
   {
    "q": "How does the course confirm this diagnosis?",
    "options": [
     "By a neutrophil count above 250 cells/mm3, with a high adenosine deaminase",
     "By CT showing peritoneal nodules, with a raised CRP in the blood",
     "By laparoscopy showing peritoneal granulations, with a peritoneal biopsy",
     "By echocardiography ruling out heart failure as the cause of the fluid"
    ],
    "why": "The course says that laparoscopy shows peritoneal granulations, hyperaemia and adhesions, and a peritoneal biopsy confirms the diagnosis. Her laparoscopy found fibrinous exudate on the peritoneum, and the biopsy showed granulomatous inflammation with no malignancy, while all mycobacterial tests on the fluid were negative.",
    "notes": [
     "More than 250 neutrophils/mm3 means infection of the fluid in general, and adenosine deaminase only suggests tuberculosis. Tuberculous fluid is rich in lymphocytes.",
     "CT helps orient towards carcinomatosis and tumours. The course confirms peritoneal tuberculosis by peritoneal biopsy.",
     "",
     "Echocardiography is the test for heart failure, a transudative cause. It does not confirm tuberculosis."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-ascites/36.webp",
      "lec": "Ascites",
      "n": 36
     },
     {
      "src": "files/slides/semio-gi-ascites/25.webp",
      "lec": "Ascites",
      "n": 25
     },
     {
      "src": "files/slides/semio-gi-ascites/34.webp",
      "lec": "Ascites",
      "n": 34
     },
     {
      "src": "files/slides/semio-gi-ascites/21.webp",
      "lec": "Ascites",
      "n": 21
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "semio-case-neck-lump",
  "subject": "semio",
  "lecs": [
   "semio-gi-exam",
   "semio-gi-bleeding"
  ],
  "title": "A hard lump above the collarbone",
  "stem": "A 95-year-old man comes with a 3-week history of anorexia, nausea and abdominal pain. On examination his epigastric region is tender. You also find an enlarged, hard lump in his left supraclavicular fossa, and a second hard lump in his left axillary region.",
  "source": {
   "t": "Virchow's node together with an Irish node",
   "j": "Yoon EWT et al. Clinical Case Reports, 2017",
   "pub": "Clinical Case Reports, 2017",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5458043/"
  },
  "dx": "An adenocarcinoma of the gastric antrum with metastases in a left supraclavicular node, Virchow's node, and a left axillary node, Irish node. The name Irish node is beyond the course.",
  "qs": [
   {
    "q": "What does the hard lump in his left supraclavicular fossa suggest most?",
    "options": [
     "A lymph node metastasis from a digestive cancer",
     "A thyroid nodule in the lower front of the neck",
     "The oesophagus, which can be felt in the neck",
     "A reactive node from a dental infection"
    ],
    "why": "The cervical part of the digestive examination stresses the left supraclavicular lymph node as a site of metastasis from digestive cancers. A hard, enlarged node there in an old man with anorexia and epigastric pain points to a digestive malignancy. His endoscopy showed a growth in the gastric antrum.",
    "notes": [
     "",
     "The thyroid is examined in the front of the neck and moves with swallowing. His lump is above the left collarbone, where the course stresses digestive metastases.",
     "The course says the oesophagus is not accessible to examination.",
     "A node that is hard, in an elderly man with digestive symptoms, should not be put down to infection."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-exam/08.webp",
      "lec": "Digestive physical examination",
      "n": 8
     }
    ],
    "answer": 0
   },
   {
    "q": "How does the course set up the examination of his tender abdomen?",
    "options": [
     "He lies flat with knees bent, you stand on his right, and you palpate lightly in all quadrants before going deep",
     "He lies flat with legs straight, you stand on his left, and you palpate only the tender quadrant, lightly",
     "He sits propped up with legs straight, you stand at the foot of the bed, and you palpate deeply over the tender area first",
     "He lies on his left side, you stand behind him, and you start with deep palpation of the epigastrium where it hurts"
    ],
    "why": "The course places the patient flat, with the doctor on the patient's right side. Palpation is done supine with the knees bent to relax the abdominal muscles, light first and then deep, in all quadrants, looking for a mass, tenderness and organ enlargement.",
    "notes": [
     "",
     "The knees are bent to relax the abdominal muscles, the doctor stands on his right, and all quadrants are examined.",
     "The patient lies flat, the doctor stands on his right, and light palpation comes before deep.",
     "The side position is for the proctological examination. For the abdomen he lies flat with knees bent, and light palpation comes first."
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
      "src": "files/slides/semio-gi-exam/18.webp",
      "lec": "Digestive physical examination",
      "n": 18
     }
    ],
    "answer": 0
   },
   {
    "q": "In what order does the course examine his abdomen?",
    "options": [
     "Palpation, inspection, percussion, auscultation",
     "Inspection, auscultation, percussion, palpation",
     "Inspection, palpation, percussion, auscultation",
     "Percussion, palpation, inspection, auscultation"
    ],
    "why": "The course teaches a systematic abdominal examination in four steps: inspection, palpation, percussion and auscultation. Each step builds on what the one before has found.",
    "notes": [
     "Inspection always comes first.",
     "That order is used in some teaching, but the course lists palpation second and auscultation last.",
     "",
     "Inspection always comes first."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-exam/10.webp",
      "lec": "Digestive physical examination",
      "n": 10
     }
    ],
    "answer": 2
   },
   {
    "q": "Where does the course say percussion of a normal abdomen is dull?",
    "options": [
     "Over the left hypochondrium, where the spleen lies, and around the umbilicus over the small bowel",
     "Over the epigastrium, where the stomach lies, and over both flanks, where the colon lies",
     "Over both iliac fossae, where the colon lies, and over the epigastrium, where the pancreas is",
     "Over the right hypochondrium, where the liver is, and over the hypogastrium if the bladder is full"
    ],
    "why": "The course says all of the abdomen is tympanic, from air, except the right hypochondrium over the liver and the hypogastrium when the bladder is full. Dullness means a dense organ or fluid, so dullness in his epigastrium would suggest a mass.",
    "notes": [
     "The course lists only the liver area and a full bladder as dull. Gas in the bowel makes the umbilical area tympanic.",
     "The stomach holds air and sounds tympanic, and dull flanks suggest ascites.",
     "Gas in the colon makes the iliac fossae tympanic. The course lists only the liver area and a full bladder as dull.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-exam/16.webp",
      "lec": "Digestive physical examination",
      "n": 16
     },
     {
      "src": "files/slides/semio-gi-ascites/13.webp",
      "lec": "Ascites",
      "n": 13
     }
    ],
    "answer": 3
   },
   {
    "q": "Suppose his tumour had been bleeding slowly for months without any visible blood. Which mouth finding from the course would then fit?",
    "options": [
     "Angular cheilitis, a sign of iron deficiency anaemia",
     "Oral candidiasis, a sign of a fungal infection",
     "Aphthous ulcers, a sign of inflammatory bowel disease",
     "Atrophic glossitis, a sign of vitamin B12 deficiency"
    ],
    "why": "The bleeding lecture describes occult bleeding as a slow, chronic blood loss shown by a positive faecal occult blood test or a microcytic anaemia. The examination lecture links angular cheilitis to iron deficiency anaemia. Combining the two, slow tumour bleeding drains iron and can show at the corners of the mouth.",
    "notes": [
     "",
     "Candidiasis is a fungal infection, not a sign of blood loss.",
     "Aphthous ulcers point to inflammatory bowel disease, not to blood loss.",
     "Chronic blood loss drains iron, not vitamin B12."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-bleeding/09.webp",
      "lec": "Gastrointestinal bleeding",
      "n": 9
     },
     {
      "src": "files/slides/semio-gi-exam/07.webp",
      "lec": "Digestive physical examination",
      "n": 7
     },
     {
      "src": "files/slides/semio-gi-exam/06.webp",
      "lec": "Digestive physical examination",
      "n": 6
     }
    ],
    "answer": 0
   }
  ]
 }
]);
