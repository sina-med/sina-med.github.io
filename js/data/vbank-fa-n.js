/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "fa-v-spurting-clips",
  "subject": "firstaid",
  "lecs": [
   "fa-case-gi-bleeding"
  ],
  "title": "Melena and a falling haemoglobin",
  "stem": "A 67-year-old man with hypertension, benign prostatic hyperplasia and untreated hepatitis C presents with melena. His haemoglobin falls from a baseline of 9.4 to 5.8 g/dL. Upper endoscopy shows a spurting duodenal ulcer, Forrest Ia.",
  "qs": [
   {
    "q": "What does the case study call for at this endoscopy, and after it?",
    "options": [
     "Clips or heat, often with an adrenaline injection, and no PPI once the vessel is closed",
     "An adrenaline injection alone, and no PPI once the vessel is closed",
     "Clips or heat, often with an adrenaline injection, then a high-dose PPI for 72 hours",
     "An adrenaline injection alone, then a high-dose PPI for 72 hours"
    ],
    "why": "Slide 28 classes a visible or spurting vessel, Forrest Ia to IIa, as high risk of rebleeding. It treats it with clips or thermal coagulation, often combined with an adrenaline injection, and never adrenaline alone. A high-dose PPI for 72 hours then keeps the clot stable. In the report an ulcer was oozing again at 10 days and was injected again, a reminder of that risk.",
    "notes": [
     "Slide 28 follows haemostasis with a high-dose PPI for 72 hours, whatever the method, to keep the clot stable.",
     "Slide 28 never uses adrenaline alone for a visible or spurting vessel, and it follows haemostasis with a high-dose PPI for 72 hours.",
     "",
     "Slide 28 never uses adrenaline alone for a visible or spurting vessel. It is combined with clips or thermal coagulation."
    ],
    "slides": [
     {
      "src": "files/slides/fa-case-gi-bleeding/28.webp",
      "lec": "Case study: massive upper GI bleeding",
      "n": 28
     },
     {
      "src": "files/slides/fa-case-gi-bleeding/27.webp",
      "lec": "Case study: massive upper GI bleeding",
      "n": 27
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Role of Transcatheter Arterial Embolization in Acute Refractory Non-variceal Upper Gastrointestinal Bleeding Not Controlled by Endoscopy: A Single-Center Experience and a Literature Review",
   "j": "Ishak C et al. Cureus, 2022",
   "pub": "Cureus, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9635933"
  },
  "dx": "A spurting duodenal ulcer, Forrest Ia, treated with clips and epinephrine, case 2 of a 10-patient series on transcatheter embolization after failed endoscopic control. An ulcer was oozing again 10 days later and was injected, and after coil embolization in the gastroduodenal artery territory he had no further bleeding."
 },
 {
  "id": "fa-v-visible-vessel",
  "subject": "firstaid",
  "lecs": [
   "fa-case-gi-bleeding"
  ],
  "title": "A vessel in the ulcer base",
  "stem": "An 84-year-old man with mild dementia, atrial fibrillation without anticoagulation and metastatic prostate cancer presents with haematemesis. His haemoglobin falls from a baseline of 13.7 to 7.7 g/dL. Endoscopy shows cratered gastric ulcers that are not bleeding but carry a visible artery, Forrest IIa.",
  "qs": [
   {
    "q": "What does the case study say about this finding, and how is the clot protected once haemostasis is achieved?",
    "options": [
     "A high risk of rebleeding, and tranexamic acid keeps the clot stable by slowing its breakdown",
     "A low risk of rebleeding, and a high-dose PPI for 72 hours keeps the clot stable",
     "A low risk of rebleeding, and tranexamic acid keeps the clot stable by slowing its breakdown",
     "A high risk of rebleeding, and a high-dose PPI for 72 hours keeps the clot stable"
    ],
    "why": "Slide 28 places an ulcer with a visible or spurting vessel, Forrest Ia to IIa, at high risk of rebleeding, even when it is not bleeding at the time, so it is treated at endoscopy. After haemostasis a high-dose PPI is given for 72 hours, because the clot stays stable at a higher gastric pH. Slide 27 does not recommend tranexamic acid, which gave no benefit and more thrombosis in the HALT-IT trial. In the report his haemoglobin kept falling despite several transfusions.",
    "notes": [
     "The risk is right, but slide 27 does not recommend tranexamic acid: in the HALT-IT trial it brought no benefit on bleeding or death and more thrombosis.",
     "The PPI is right, but slide 28 classes Forrest Ia to IIa, which includes a visible vessel, as high risk of rebleeding.",
     "Slide 28 classes a visible vessel as high risk, and slide 27 does not recommend tranexamic acid.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-case-gi-bleeding/28.webp",
      "lec": "Case study: massive upper GI bleeding",
      "n": 28
     },
     {
      "src": "files/slides/fa-case-gi-bleeding/27.webp",
      "lec": "Case study: massive upper GI bleeding",
      "n": 27
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Role of Transcatheter Arterial Embolization in Acute Refractory Non-variceal Upper Gastrointestinal Bleeding Not Controlled by Endoscopy: A Single-Center Experience and a Literature Review",
   "j": "Ishak C et al. Cureus, 2022",
   "pub": "Cureus, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9635933"
  },
  "dx": "Non-bleeding cratered gastric ulcers with a visible artery, Forrest IIa, treated with bipolar cautery, case 5 of a 10-patient series on embolization after failed endoscopic control. His haemoglobin kept falling despite multiple transfusions, and coils were placed in the inferior pancreaticoduodenal artery. He later died of septic shock from pneumonia."
 },
 {
  "id": "fa-v-trance-hematemesis",
  "subject": "firstaid",
  "lecs": [
   "fa-case-gi-bleeding"
  ],
  "title": "Repeated haematemesis on the ward",
  "stem": "A 44-year-old man is on aspirin and ticagrelor and has received heparin during a stent procedure for an anterior myocardial infarction. Within 12 hours of the procedure he has repeated haematemesis, about 2000 mL in all. His blood pressure is 65/53 mmHg and his heart rate 125/min, and he is in a trance-like state and irritable, with cold, moist limbs.",
  "qs": [
   {
    "q": "By the case study's first ten minutes, which step fits him now?",
    "options": [
     "Call for help, activate the massive haemorrhage protocol and protect his airway by intubation",
     "Hold red cells until a new haemoglobin comes back below 7 g/dL, then transfuse to target",
     "Run in 2 L of crystalloid quickly, then reassess him before asking for any blood products",
     "Give tranexamic acid at once, so that his clot holds while the blood is being prepared"
    ],
    "why": "Slide 27 orders the first 10 minutes: call for help and activate the massive haemorrhage protocol, intubate if haematemesis continues or the GCS falls, give oxygen if SpO2 is under 94%, and place two large-bore lines. He has ongoing haematemesis and an altered mental state, and his pressure shows that compensation has failed, so he needs blood early and control of the source (slides 12 and 20).",
    "notes": [
     "",
     "Slide 27 applies the 7 g/dL threshold only once the patient is stable. While he is bleeding massively, blood is given early.",
     "Slide 27 allows crystalloid only in small boluses while blood arrives, and slide 12 says a patient like him needs blood and source control, not more crystalloid.",
     "Slide 27 does not recommend tranexamic acid: in the HALT-IT trial it brought no benefit on bleeding or death and more thrombosis."
    ],
    "slides": [
     {
      "src": "files/slides/fa-case-gi-bleeding/27.webp",
      "lec": "Case study: massive upper GI bleeding",
      "n": 27
     },
     {
      "src": "files/slides/fa-case-gi-bleeding/12.webp",
      "lec": "Case study: massive upper GI bleeding",
      "n": 12
     },
     {
      "src": "files/slides/fa-case-gi-bleeding/20.webp",
      "lec": "Case study: massive upper GI bleeding",
      "n": 20
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Salvage treatment for severe upper gastrointestinal bleeding caused by Mallory-Weiss syndrome and myocardial depression after acute myocardial infarction",
   "j": "Zhang Y et al. Heliyon, 2022",
   "pub": "Heliyon, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9668565"
  },
  "dx": "Massive upper GI bleeding from a Mallory-Weiss tear at the cardia after PCI on antithrombotic drugs. A titanium clip stopped the bleeding and 4 units of red cells restored his pressure. He then had hyperkalaemia and a transiently low ejection fraction, which recovered with treatment. Mallory-Weiss tears are beyond the course."
 },
 {
  "id": "fa-v-bp-65-53",
  "subject": "firstaid",
  "lecs": [
   "fa-case-gi-bleeding"
  ],
  "title": "Hematemesis after a coronary stent",
  "stem": "A 44-year-old man receives aspirin, ticagrelor and heparin, and a stent is placed in his left anterior descending artery for an anterior myocardial infarction. Within 12 hours of the procedure he vomits about 2000 mL of blood. His blood pressure is 65/53 mmHg and his heart rate 125/min, and he is in a trance-like state and irritable, with cold, moist limbs.",
  "qs": [
   {
    "q": "What does his blood pressure of 65/53 mmHg say about his circulation, by the case study?",
    "options": [
     "A pulse pressure of 12 mmHg shows a high output with wide vessels, as in distributive shock",
     "His heart rate is under 140, so his loss is still small, below 15% of his blood volume",
     "Both pressures have fallen and the pulse pressure is very narrow, so compensation has failed",
     "His diastolic pressure is still held up, so his vasoconstriction is compensating well for now"
    ],
    "why": "In the compensated phase a high SVR holds the diastolic pressure while the systolic falls a little, so the pulse pressure narrows. Once compensation fails, both pressures fall and the pulse pressure becomes very narrow (slides 20 and 21). His MAP is about 53 + 12/3, near 57 mmHg, below the 65 mmHg at which the brain and kidneys lose autoregulation, and his altered mental state shows the brain is under-perfused (slides 10 and 17).",
    "notes": [
     "Slide 17 explains a narrow pulse pressure by a falling stroke volume. His cold, moist limbs also fit high SVR and low flow, not wide vessels.",
     "In slide 11 a heart rate of 120 to 140 sits in class III, a 30 to 40% loss, and a falling systolic pressure is not seen in class I.",
     "",
     "A diastolic of 53 mmHg is not held up. When compensation fails, slide 20 says both the systolic and the diastolic pressure fall."
    ],
    "slides": [
     {
      "src": "files/slides/fa-case-gi-bleeding/20.webp",
      "lec": "Case study: massive upper GI bleeding",
      "n": 20
     },
     {
      "src": "files/slides/fa-case-gi-bleeding/21.webp",
      "lec": "Case study: massive upper GI bleeding",
      "n": 21
     },
     {
      "src": "files/slides/fa-case-gi-bleeding/17.webp",
      "lec": "Case study: massive upper GI bleeding",
      "n": 17
     },
     {
      "src": "files/slides/fa-case-gi-bleeding/10.webp",
      "lec": "Case study: massive upper GI bleeding",
      "n": 10
     },
     {
      "src": "files/slides/fa-case-gi-bleeding/11.webp",
      "lec": "Case study: massive upper GI bleeding",
      "n": 11
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Salvage treatment for severe upper gastrointestinal bleeding caused by Mallory-Weiss syndrome and myocardial depression after acute myocardial infarction",
   "j": "Zhang Y et al. Heliyon, 2022",
   "pub": "Heliyon, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9668565"
  },
  "dx": "Massive upper GI bleeding from a Mallory-Weiss tear at the cardia after PCI on antithrombotic drugs. A titanium clip stopped the bleeding and 4 units of red cells restored his pressure. He then had hyperkalaemia and a transiently low ejection fraction, which recovered with treatment. Mallory-Weiss tears are beyond the course."
 },
 {
  "id": "fa-v-urea-ratio",
  "subject": "firstaid",
  "lecs": [
   "fa-case-gi-bleeding"
  ],
  "title": "Light-headed with a high urea",
  "stem": "A 58-year-old man who takes an NSAID for back pain has felt weak and light-headed for two days, and his haemoglobin has fallen. His heart rate is 112/min. His urea is raised while his creatinine is normal, so his urea to creatinine ratio is high.",
  "qs": [
   {
    "q": "What does this ratio suggest, by the case study?",
    "options": [
     "Intrinsic kidney damage from the NSAID, which raises urea well before creatinine rises",
     "An upper GI source, as digested blood adds urea, with some pre-renal injury",
     "A lower GI source, as blood broken down in the colon is absorbed and turned into urea",
     "A high-protein diet, as more dietary amino acids are turned into urea by the liver"
    ],
    "why": "Slide 25 lists urea and creatinine in the first workup and explains that the urea to creatinine ratio rises in upper GI bleeding, from digested blood, together with pre-renal injury. His NSAID points to a peptic ulcer as the likely source (slide 5), and the liver turns the ammonia from the digested protein into urea (digestive lecture, slide 19).",
    "notes": [
     "NSAIDs are nephrotoxic in the renal lecture, but the case study explains a raised ratio with a normal creatinine by digested blood and pre-renal injury.",
     "",
     "The case study links the raised ratio to upper GI bleeding, where blood is digested on its way down. Beyond the course, blood lost from the colon raises urea far less.",
     "A diet does not explain a rise with a falling haemoglobin. The case study links a raised ratio to digested blood from an upper GI source, itself a protein load."
    ],
    "slides": [
     {
      "src": "files/slides/fa-case-gi-bleeding/25.webp",
      "lec": "Case study: massive upper GI bleeding",
      "n": 25
     },
     {
      "src": "files/slides/fa-case-gi-bleeding/05.webp",
      "lec": "Case study: massive upper GI bleeding",
      "n": 5
     },
     {
      "src": "files/slides/fa-digestive/19.webp",
      "lec": "Digestive and nutrition function",
      "n": 19
     },
     {
      "src": "files/slides/fa-renal/34.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 34
     }
    ],
    "answer": 1
   }
  ],
  "teach": true
 },
 {
  "id": "fa-v-pressure-205",
  "subject": "firstaid",
  "lecs": [
   "fa-case-dyspnea"
  ],
  "title": "Breathless with a pressure of 205",
  "stem": "A 63-year-old man with hypertension, diabetes, a coronary stent and heart failure with an ejection fraction of 35% has probably stopped his antihypertensives. He arrives in severe respiratory distress, sweating and unable to speak clearly. His blood pressure is 205/110 mmHg and his SpO2 82% on room air, with jugular venous distension, profuse crackles in both lungs and a gallop. His chest X-ray shows Kerley B lines and interstitial oedema.",
  "qs": [
   {
    "q": "By the Starling forces, why has fluid left his pulmonary capillaries?",
    "options": [
     "His plasma oncotic pressure has fallen, so albumin can no longer hold water inside the capillaries",
     "His lymphatics are blocked, so the small leak that always occurs can no longer be drained away",
     "A raised capillary hydrostatic pressure pushes water out through an intact membrane",
     "The alveolar membrane has become leaky, so protein-rich fluid floods out into the air spaces"
    ],
    "why": "The case study traces a failing left ventricle to a higher left atrial and pulmonary capillary pressure. Above 18 to 25 mmHg water fills the interstitium, with Kerley lines, and above 25 mmHg the alveoli (slide 35). This is hydrostatic oedema: the Starling balance is broken by a high Pc while the membrane stays intact and the fluid is poor in protein, so lowering the pressure removes it (slides 34 and 44).",
    "notes": [
     "Oncotic pressure, about 25 mmHg from albumin, holds water in, but nothing here lowers it. His gallop, distended neck veins and heart history point to a high capillary pressure.",
     "Slide 34 shows the lymphatics draining more as the leak grows, until they are overwhelmed. They are outpaced by the high pressure, not blocked.",
     "",
     "A leaky membrane with protein-rich fluid is not the mechanism the case study gives for cardiogenic oedema. Here the membrane is intact and pressure pushed the fluid out."
    ],
    "slides": [
     {
      "src": "files/slides/fa-case-dyspnea/34.webp",
      "lec": "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)",
      "n": 34
     },
     {
      "src": "files/slides/fa-case-dyspnea/35.webp",
      "lec": "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)",
      "n": 35
     },
     {
      "src": "files/slides/fa-case-dyspnea/44.webp",
      "lec": "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)",
      "n": 44
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Treatment of Hypertensive Cardiogenic Edema with Intravenous High-Dose Nitroglycerin in a Patient Presenting with Signs of Respiratory Failure: A Case Report and Review of the Literature",
   "j": "López-Rivera F et al. American Journal of Case Reports, 2019",
   "pub": "the American Journal of Case Reports, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6350673"
  },
  "dx": "Hypertensive cardiogenic pulmonary oedema in heart failure with reduced ejection fraction, probably from poor adherence to his antihypertensives. High-dose IV nitroglycerin lowered his pressure to 148/82 mmHg within 18 minutes, enalapril and furosemide followed, and he went home after 48 hours."
 },
 {
  "id": "fa-v-mask-to-90",
  "subject": "firstaid",
  "lecs": [
   "fa-case-dyspnea"
  ],
  "title": "Oxygen that barely helps",
  "stem": "A 63-year-old man in hypertensive heart failure has profuse crackles in both lungs and Kerley B lines. His room-air blood gas shows a PaO2 of 57 mmHg, a PaCO2 of 44.8 mmHg and an SaO2 of 84%. Sitting upright on 100% oxygen by non-rebreather mask, his SpO2 rises only to 90%.",
  "qs": [
   {
    "q": "Why does even 100% oxygen raise his saturation so little?",
    "options": [
     "Narrowed bronchi underventilate his alveoli, a low V/Q mismatch that oxygen corrects poorly",
     "His haemoglobin is blocked by a gas, as in CO poisoning, so more oxygen cannot bind to it",
     "His breathing drive is depressed, so his alveoli are underventilated and his PaCO2 is rising",
     "Flooded alveoli are perfused but not ventilated, a shunt that oxygen alone corrects poorly"
    ],
    "why": "Slide 39 explains the hypoxaemia of pulmonary oedema: flooded alveoli are perfused but not ventilated, a shunt. Oxygen alone corrects it poorly, because the extra oxygen never reaches the blood that passes those alveoli, so they must be re-opened with positive pressure. Slide 41 therefore adds early non-invasive ventilation, and slide 38 of the respiratory lecture contrasts the shunt with low V/Q, which improves with oxygen.",
    "notes": [
     "Low V/Q is the asthma mechanism, and the respiratory lecture says it improves with oxygen. His crackles and Kerley lines point to flooded alveoli.",
     "Nothing points to carbon monoxide here. Slide 42 of the respiratory lecture shows CO poisoning with a falsely normal SpO2, not a low one, and his crackles and Kerley lines point to flooded alveoli.",
     "A depressed drive gives hypercapnia with a normal A-a gradient, and oxygen corrects it easily. His PaCO2 of 44.8 mmHg is not high.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-case-dyspnea/39.webp",
      "lec": "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)",
      "n": 39
     },
     {
      "src": "files/slides/fa-case-dyspnea/41.webp",
      "lec": "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)",
      "n": 41
     },
     {
      "src": "files/slides/fa-respiratory/38.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 38
     },
     {
      "src": "files/slides/fa-respiratory/42.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 42
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Treatment of Hypertensive Cardiogenic Edema with Intravenous High-Dose Nitroglycerin in a Patient Presenting with Signs of Respiratory Failure: A Case Report and Review of the Literature",
   "j": "López-Rivera F et al. American Journal of Case Reports, 2019",
   "pub": "the American Journal of Case Reports, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6350673"
  },
  "dx": "Hypertensive cardiogenic pulmonary oedema in heart failure with reduced ejection fraction, probably from poor adherence to his antihypertensives. High-dose IV nitroglycerin lowered his pressure to 148/82 mmHg within 18 minutes, enalapril and furosemide followed, and he went home after 48 hours."
 },
 {
  "id": "fa-v-wheeze-years",
  "subject": "firstaid",
  "lecs": [
   "fa-case-dyspnea"
  ],
  "title": "Wheezing for two years",
  "stem": "A 52-year-old farmer who smokes reports that he has asthma, but for two years he has had easy fatigue, a dry cough at night, orthopnoea and occasional mild wheezing. He now has severe dyspnoea with audible wheezes and uses his accessory muscles. His jugular venous pressure is raised, both legs are oedematous, and he has crackles at both bases with diffuse wheezes. His SpO2 is 85 to 88% on room air.",
  "qs": [
   {
    "q": "How does the case study explain his wheezing?",
    "options": [
     "Fluid in the alveoli makes the wheeze, as air bubbles through the flooded air spaces",
     "Mast cell mediators contract the bronchial muscle, so this is an attack of bronchial asthma",
     "Thick mucus plugs from a chest infection block his airways and make them whistle",
     "Heart failure swells the bronchial wall, which narrows his airways, a cardiac asthma"
    ],
    "why": "Slide 29 warns that wheezing is not always asthma: oedema of the bronchial wall also narrows the airways, cardiac asthma. His orthopnoea, raised jugular venous pressure, leg oedema and basal crackles point to the heart, and slide 39 assigns the wheezes to oedema around the bronchi and the crackles to fluid in small airways and alveoli. Narrowing matters because resistance rises with 1 over the radius to the fourth power (slide 11).",
    "notes": [
     "Slide 39 links fluid in the alveoli to crackles, as small airways and alveoli snap open through fluid. The wheezes come from oedema around the bronchi.",
     "Mast cell bronchospasm is the mechanism of an asthma attack (slide 12), but his orthopnoea, raised neck veins, leg oedema and crackles point to heart failure.",
     "Mucus plugs are one of the asthma mechanisms on slide 11, but nothing here suggests infection, and his signs point to a failing heart.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-case-dyspnea/29.webp",
      "lec": "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)",
      "n": 29
     },
     {
      "src": "files/slides/fa-case-dyspnea/39.webp",
      "lec": "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)",
      "n": 39
     },
     {
      "src": "files/slides/fa-case-dyspnea/11.webp",
      "lec": "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)",
      "n": 11
     },
     {
      "src": "files/slides/fa-case-dyspnea/12.webp",
      "lec": "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)",
      "n": 12
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Unveiling the diagnostic conundrum: cardiac asthma masquerading as bronchial asthma (a case report)",
   "j": "Habarugira L et al. PAMJ Clinical Medicine, 2024",
   "pub": "PAMJ Clinical Medicine, 2024",
   "u": "https://www.clinical-medicine.panafrican-med-journal.com/content/article/14/47/full"
  },
  "dx": "Cardiac asthma from pulmonary oedema in acute decompensated heart failure, with an ejection fraction of 30 to 40%, long misdiagnosed as bronchial asthma. He improved with oxygen, IV furosemide, hydralazine, losartan and spironolactone."
 },
 {
  "id": "fa-v-headache-after-bolus",
  "subject": "firstaid",
  "lecs": [
   "fa-case-dyspnea"
  ],
  "title": "No better after two hours",
  "stem": "An 8-year-old girl with new type 1 diabetes has had two weeks of abdominal pain, vomiting, polyuria and polydipsia, then a day of lethargy and headache. She breathes deeply at 30/min with an SpO2 of 99%. Her venous pH is 6.89, pCO2 20 mmHg, bicarbonate 4 mmol/L and glucose 494 mg/dL, and her GCS is 14. She receives a saline bolus, maintenance fluids and insulin, but two hours later her lethargy and headache are no better.",
  "qs": [
   {
    "q": "Her team treats suspected cerebral oedema. In the case study's model, how can the DKA treatment itself add to the swelling?",
    "options": [
     "Fluids bring reperfusion and insulin raises barrier permeability, both feeding vasogenic oedema",
     "Fluids raise her venous pressure and insulin dilates her cerebral arteries, both raising her cerebral blood volume",
     "Fluids dilute her albumin and insulin raises capillary pressure, both feeding hydrostatic oedema",
     "Fluids raise the CSF volume and insulin slows its absorption, both feeding interstitial oedema"
    ],
    "why": "Slide 59 maps cerebral oedema in DKA. Acidosis, dehydration and hypocapnia reduce cerebral blood flow and feed cytotoxic oedema, but treatment adds its share: fluid treatment brings reperfusion, and insulin raises the permeability of the blood-brain barrier, both feeding vasogenic oedema. Insulin also has an arrow to cytotoxic oedema on the same slide. This is why the endocrine lecture lists avoiding severe cerebral oedema among the goals of DKA treatment. In the report her headache and lethargy settled within 2 hours of 3% hypertonic saline.",
    "notes": [
     "",
     "Slide 59 does not explain the swelling by venous pressure or blood volume. Its treatment arrows run through reperfusion and barrier permeability to vasogenic oedema.",
     "Albumin and capillary pressure are the Starling forces of lung oedema (slide 34). On slide 59 fluids bring reperfusion and insulin raises barrier permeability, both feeding vasogenic oedema.",
     "Slide 59 links neither fluids nor insulin to CSF. Interstitial oedema comes from hydrocephalus, with CSF crossing the ventricular lining (neural lecture, slide 31)."
    ],
    "slides": [
     {
      "src": "files/slides/fa-case-dyspnea/59.webp",
      "lec": "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)",
      "n": 59
     },
     {
      "src": "files/slides/fa-endocrine/35.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 35
     },
     {
      "src": "files/slides/fa-case-dyspnea/34.webp",
      "lec": "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)",
      "n": 34
     },
     {
      "src": "files/slides/fa-neural-26/31.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 31
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Subclinical cerebral edema in diabetic ketoacidosis in children",
   "j": "Agarwal HS. Clinical Case Reports, 2019",
   "pub": "Clinical Case Reports, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6389473"
  },
  "dx": "Subclinical cerebral oedema in DKA, case 1 of the report. Her lethargy and headache resolved within 2 hours of 5 mL/kg of 3% hypertonic saline, and she went home on day 4 with full neurological recovery. No imaging was done, so the oedema was a clinical diagnosis."
 },
 {
  "id": "fa-v-quiet-after-nebs",
  "subject": "firstaid",
  "lecs": [
   "fa-case-dyspnea"
  ],
  "title": "Quieter after an hour",
  "stem": "A 22-year-old woman with asthma arrives speaking in single words, with a respiratory rate of 32/min, a heart rate of 125/min and an SpO2 of 89% on room air, and diffuse expiratory wheezing. After an hour of oxygen and repeated nebulised salbutamol she has stopped talking. Her respiratory rate is now 14/min and shallow, and the wheezing has almost disappeared.",
  "qs": [
   {
    "q": "Is she getting better, and what does the case study advise now?",
    "options": [
     "Yes, her wheeze has cleared and her rate is normal, so the nebulisers can be spaced out",
     "No, a quiet chest with slow, shallow breaths signals exhaustion, so call intensive care",
     "Yes, her slower breathing shows her work has eased, so the oxygen can be weaned",
     "No, a quiet chest points to a pneumothorax, so get a chest X-ray before more treatment"
    ],
    "why": "Slide 22 explains that a wheeze needs airflow: when too little air moves, the chest goes silent. With slow, shallow breathing this means exhaustion, and a rising PaCO2 would confirm acute respiratory failure. The case study then calls the intensive care team, continues nebulised bronchodilators and oxygen, gives IV magnesium and prepares ventilatory support. Slide 9 lists a silent chest and exhaustion with weak respiratory effort among the life-threatening signs.",
    "notes": [
     "The quiet chest is not relief: slide 22 says a wheeze needs airflow, and slow, shallow breaths with a silent chest signal exhaustion.",
     "",
     "Her slow, shallow breaths are not rest but exhaustion, a life-threatening sign on slide 9, and slide 22 continues oxygen and calls intensive care.",
     "The case study explains the silent chest by too little airflow, not by a pneumothorax. It escalates to intensive care and ventilatory support without delay."
    ],
    "slides": [
     {
      "src": "files/slides/fa-case-dyspnea/22.webp",
      "lec": "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)",
      "n": 22
     },
     {
      "src": "files/slides/fa-case-dyspnea/09.webp",
      "lec": "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)",
      "n": 9
     }
    ],
    "answer": 1
   }
  ],
  "teach": true
 },
 {
  "id": "fa-v-oedema-near-ventricle",
  "subject": "firstaid",
  "lecs": [
   "fa-neural"
  ],
  "title": "Vomiting after lung cancer surgery",
  "stem": "A 75-year-old woman had a lung adenocarcinoma resected in October 2014, followed by chemotherapy. In February 2016 she develops severe nausea and vomiting, dizziness, fatigue and headaches. MRI shows a 2.0 cm tumour near the fourth ventricle with a large surrounding area of oedema.",
  "qs": [
   {
    "q": "Which type of brain oedema surrounds her tumour, and how does it form?",
    "options": [
     "Vasogenic, as a leaky blood-brain barrier lets plasma ultrafiltrate into the interstitium",
     "Cytotoxic, as loss of energy stops the sodium pump and water follows sodium into the cells",
     "Interstitial, as CSF is pushed across the ventricular lining by a blocked outflow path",
     "Osmotic, as her blood becomes hypo-osmotic compared with the brain and water moves in"
    ],
    "why": "Slide 29 describes vasogenic oedema: an abnormally permeable blood-brain barrier, with disrupted tight junctions, lets fluid and solutes leak out as a plasma ultrafiltrate into the interstitial spaces. It names neoplastic processes first among its causes, and slide 43 adds that steroids help the vasogenic oedema around brain tumours. A large rim of oedema around a metastasis is the typical picture.",
    "notes": [
     "",
     "Cytotoxic oedema follows ischaemia, trauma or haemorrhage, when energy failure stops the sodium pump (slide 30). Her MRI shows oedema spreading around a tumour.",
     "Interstitial oedema comes from hydrocephalus, with CSF crossing the ependyma of the ventricular lining (slide 31). Her MRI shows a large area of oedema surrounding the tumour itself, the vasogenic pattern of slide 29.",
     "Osmotic oedema needs a fall in blood osmolality, as in dialysis or hyponatraemia (slide 33). Nothing here lowers her blood osmolality."
    ],
    "slides": [
     {
      "src": "files/slides/fa-neural-26/29.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 29
     },
     {
      "src": "files/slides/fa-neural-26/30.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 30
     },
     {
      "src": "files/slides/fa-neural-26/31.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 31
     },
     {
      "src": "files/slides/fa-neural-26/33.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 33
     },
     {
      "src": "files/slides/fa-neural-26/43.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 43
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Low-dose bevacizumab as an effective pre-treatment for peri-tumoral brain edema prior to CyberKnife radiosurgery: A case report",
   "j": "Meng X et al. Cancer Biology & Therapy, 2018",
   "pub": "Cancer Biology & Therapy, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5927660"
  },
  "dx": "A brain metastasis from lung adenocarcinoma with a large area of peritumoral oedema that mannitol and dexamethasone did not relieve. One low dose of bevacizumab stopped the vomiting and shrank the oedema, and after CyberKnife radiosurgery and gefitinib the tumour was controlled at 15 months. Bevacizumab and radiosurgery are beyond the course."
 },
 {
  "id": "fa-v-mannitol-four-times",
  "subject": "firstaid",
  "lecs": [
   "fa-neural"
  ],
  "title": "Four doses a day",
  "stem": "A 75-year-old woman has a brain metastasis with a large area of surrounding oedema, and she has nausea, vomiting, dizziness and headaches. She is given mannitol 125 mL four times daily.",
  "qs": [
   {
    "q": "How does mannitol lower her intracranial pressure, by the lecture?",
    "options": [
     "It sets up an osmotic gradient that draws fluid out of the brain tissue into the vessels",
     "It lowers the brain's metabolic demand, so the brain needs less blood flow and less blood volume",
     "It cuts the production of CSF by the choroid plexus, so the volume of CSF in the skull falls",
     "It restores normal barrier permeability, so less plasma leaks out of the vessels into the tissue"
    ],
    "why": "By the Monro-Kellie doctrine, ICP falls only if the volume of brain, blood or CSF falls (slide 17). Slide 40 explains mannitol: it creates an osmotic gradient, fluid moves from the extracellular space into the vessels, and brain oedema is reduced. Hypertonic saline works the same way by raising the tonicity of the blood.",
    "notes": [
     "",
     "Lowering metabolic demand is the aim of an induced coma with propofol (slide 42), not of mannitol.",
     "Cutting CSF production is how acetazolamide works (slide 42). Mannitol acts on the water in the brain tissue.",
     "Restoring membrane permeability is how slide 43 explains steroids in vasogenic oedema. Mannitol acts by osmosis."
    ],
    "slides": [
     {
      "src": "files/slides/fa-neural-26/40.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 40
     },
     {
      "src": "files/slides/fa-neural-26/17.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 17
     },
     {
      "src": "files/slides/fa-neural-26/42.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 42
     },
     {
      "src": "files/slides/fa-neural-26/43.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 43
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Low-dose bevacizumab as an effective pre-treatment for peri-tumoral brain edema prior to CyberKnife radiosurgery: A case report",
   "j": "Meng X et al. Cancer Biology & Therapy, 2018",
   "pub": "Cancer Biology & Therapy, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5927660"
  },
  "dx": "A brain metastasis from lung adenocarcinoma with a large area of peritumoral oedema that mannitol and dexamethasone did not relieve. One low dose of bevacizumab stopped the vomiting and shrank the oedema, and after CyberKnife radiosurgery and gefitinib the tumour was controlled at 15 months. Bevacizumab and radiosurgery are beyond the course."
 },
 {
  "id": "fa-v-two-clots",
  "subject": "firstaid",
  "lecs": [
   "fa-neural"
  ],
  "title": "Worse an hour after arrival",
  "stem": "A 27-year-old man arrives 3 hours after a car accident with a GCS of 13/15, a left temporal bruise and discharge from the ear, and no motor deficit. About an hour later his GCS falls to 6/15 with right anisocoria, and he is intubated. CT shows bilateral epidural haematomas, 27 mm thick on the right and 22 mm on the left, with temporal herniation.",
  "qs": [
   {
    "q": "Which treatment does the lecture call definitive for his raised intracranial pressure?",
    "options": [
     "Induced coma with propofol, which cuts the brain's sympathetic activity and metabolic demand",
     "Craniotomy with drainage of the blood, which removes the mass from inside the skull",
     "Mannitol, which draws water out of the brain and lowers the pressure inside the skull",
     "Acetazolamide, which cuts the production of CSF and lowers the volume inside the skull"
    ],
    "why": "Each haematoma is an extra mass inside a fixed skull, so ICP rises (slide 18), and his falling GCS with anisocoria shows herniation. Slide 46 states that operative management, by craniotomy or ventriculostomy with drainage of blood and CSF, is the definitive treatment of raised ICP from a space-occupying lesion. Slide 44 adds that skull trephination improves outcome in an epidural haematoma with deteriorating neurology. In the report both clots were evacuated in one operation.",
    "notes": [
     "Slide 42 uses an induced coma to lower metabolic demand while ICP is controlled, but slide 46 calls operative management the definitive treatment.",
     "",
     "Slide 40 uses mannitol to lower ICP for a while, but slide 46 calls operative management the definitive treatment of raised ICP from a space-occupying lesion.",
     "Slide 42 uses acetazolamide to cut CSF production, which buys little room and leaves the clots in place. Slide 46 calls operative management definitive."
    ],
    "slides": [
     {
      "src": "files/slides/fa-neural-26/46.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 46
     },
     {
      "src": "files/slides/fa-neural-26/44.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 44
     },
     {
      "src": "files/slides/fa-neural-26/18.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 18
     },
     {
      "src": "files/slides/fa-neural-26/40.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 40
     },
     {
      "src": "files/slides/fa-neural-26/42.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 42
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Asymmetric Bilateral Traumatic Epidural Hematoma: A Report of a Rare Traumatic Lesion",
   "j": "Gader G et al. Korean Journal of Neurotrauma, 2022",
   "pub": "the Korean Journal of Neurotrauma, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9634312"
  },
  "dx": "Acute bilateral asymmetric traumatic epidural haematomas, both evacuated in one emergency operation. He was extubated after 2 weeks and discharged fully conscious, without motor deficit, but with a right third nerve palsy and near-total loss of vision in the right eye."
 },
 {
  "id": "fa-v-hypotonic-bag",
  "subject": "firstaid",
  "lecs": [
   "fa-neural"
  ],
  "title": "Choosing the overnight drip",
  "stem": "A 30-year-old man with a severe head injury and raised intracranial pressure is admitted to intensive care. Overnight a nurse prepares a bag of hypotonic saline as his maintenance fluid.",
  "qs": [
   {
    "q": "What does the lecture say about this choice?",
    "options": [
     "Prefer it, as diluted blood draws water out of the swollen brain into the vessels",
     "Avoid it, as diluted blood lets water move from the vessels into the brain tissue",
     "Prefer it, as free water corrects the dehydration that thickens the blood and raises ICP",
     "Avoid it, as extra free water swells the blood volume inside the rigid skull"
    ],
    "why": "Slide 39 lists avoiding hypotonic fluids among the first steps, to prevent worsening brain oedema. Slide 33 shows why: when the blood becomes hypo-osmotic compared with the brain, water moves into the brain tissue, osmotic oedema. The useful direction is the reverse, which is why mannitol and hypertonic saline raise blood tonicity (slide 40).",
    "notes": [
     "Water moves toward the higher osmolality. Diluted blood is the hypo-osmotic side, so water moves into the brain, not out of it (slide 33).",
     "",
     "Slide 39 lists avoiding hypotonic fluids among the first steps, to prevent worsening brain oedema. Free water lowers blood osmolality and moves into the brain (slide 33).",
     "Slide 39 names hypotonic fluids, not fluid volume, because of osmosis: hypo-osmotic plasma lets free water flow into the brain tissue (slide 33)."
    ],
    "slides": [
     {
      "src": "files/slides/fa-neural-26/39.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 39
     },
     {
      "src": "files/slides/fa-neural-26/33.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 33
     },
     {
      "src": "files/slides/fa-neural-26/40.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 40
     },
     {
      "src": "files/slides/fa-neural-26/19.webp",
      "lec": "Neural function: intracranial pressure",
      "n": 19
     }
    ],
    "answer": 1
   }
  ],
  "teach": true
 },
 {
  "id": "fa-v-rice-water",
  "subject": "firstaid",
  "lecs": [
   "fa-cardiovascular"
  ],
  "title": "Ten hours of watery stools",
  "stem": "A 30-year-old woman has had about 10 hours of sudden, voluminous diarrhoea and vomiting, despite drinking about 2 L of oral rehydration solution at home. She has not passed urine since it began. She is lethargic and thirsty, with sunken eyes, dry mucosa, reduced skin turgor and a feeble pulse.",
  "qs": [
   {
    "q": "Which haemodynamic fingerprint does the lecture predict for her?",
    "options": [
     "Cardiac output high, CVP high, SVR low, warm skin",
     "Cardiac output low, CVP high, SVR high, cold skin",
     "Cardiac output low, CVP low, SVR high, cold skin",
     "Cardiac output high or normal, CVP low, SVR low, warm skin"
    ],
    "why": "Severe diarrhoea and vomiting empty the tank: volume loss lowers the mean systemic filling pressure, venous return and preload, so stroke volume and cardiac output fall (slide 33 lists GI losses among the causes). The preload, the CVP, is low because the tank is empty, and the SVR rises as the body tries to compensate, with cold skin (slide 32).",
    "notes": [
     "This matches no type on slide 32. Her empty tank lowers both her cardiac output and her CVP, and her SVR rises to compensate.",
     "A high CVP means blood is backing up behind a failing pump or an obstruction, the cardiogenic and obstructive patterns. Her tank is empty, so her CVP is low.",
     "",
     "This is the distributive pattern, the only one with a low SVR. Fluid loss gives the hypovolaemic pattern, with a high SVR."
    ],
    "slides": [
     {
      "src": "files/slides/fa-cardiovascular-26/32.webp",
      "lec": "Cardiovascular function: shock",
      "n": 32
     },
     {
      "src": "files/slides/fa-cardiovascular-26/33.webp",
      "lec": "Cardiovascular function: shock",
      "n": 33
     },
     {
      "src": "files/slides/fa-cardiovascular-26/31.webp",
      "lec": "Cardiovascular function: shock",
      "n": 31
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Severe, Acute Watery Diarrhea in an Adult",
   "j": "Chowdhury F et al. PLoS Neglected Tropical Diseases, 2010",
   "pub": "PLoS Neglected Tropical Diseases, 2010",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2994913"
  },
  "dx": "Cholera with severe dehydration and hypovolaemic shock. About 4 L of IV cholera saline over 3 hours, then oral rehydration solution and one dose of azithromycin, restored her within 8 hours, and she went home the next day."
 },
 {
  "id": "fa-v-knee-two-weeks",
  "subject": "firstaid",
  "lecs": [
   "fa-cardiovascular"
  ],
  "title": "Two weeks after a new knee",
  "stem": "A 56-year-old woman had a right total knee replacement two weeks ago. She now has two hours of severe breathlessness and pleuritic chest pain, with a pulse of 140/min, a respiratory rate of 30/min and an SpO2 of 70% on room air. Soon after intubation she has a pulseless electrical activity arrest, and bedside echo shows a severely dilated right ventricle with a normal left ventricle.",
  "qs": [
   {
    "q": "Which of these treatments fixes the cause of her shock rather than supporting the circulation?",
    "options": [
     "Alteplase",
     "Dobutamine",
     "IV fluids",
     "Noradrenaline"
    ],
    "why": "A massive pulmonary embolism is an obstructive shock: the clot raises right ventricular afterload so the right heart cannot eject, and cardiac output falls (slide 38). Slide 40 splits treatment into supporting the circulation, which buys time, and fixing the cause, which alone stops the shock. For obstructive shock slide 41 gives thrombolysis as the fix. In the report two boluses of alteplase during CPR restored her circulation.",
    "notes": [
     "",
     "Dobutamine raises contractility (slide 40), which supports the pump. It does not remove the obstruction.",
     "Slide 41 gives fluids to maintain filling as a temporary support in obstructive shock. They do not remove the clot.",
     "Noradrenaline raises SVR (slide 40). It supports the pressure while the clot stays in place."
    ],
    "slides": [
     {
      "src": "files/slides/fa-cardiovascular-26/38.webp",
      "lec": "Cardiovascular function: shock",
      "n": 38
     },
     {
      "src": "files/slides/fa-cardiovascular-26/40.webp",
      "lec": "Cardiovascular function: shock",
      "n": 40
     },
     {
      "src": "files/slides/fa-cardiovascular-26/41.webp",
      "lec": "Cardiovascular function: shock",
      "n": 41
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Double Bolus Alteplase Therapy during Cardiopulmonary Resuscitation for Cardiac Arrest due to Massive Pulmonary Embolism Guided by Focused Bedside Echocardiography",
   "j": "Mahboob HB, Denney BW. Case Reports in Critical Care, 2018",
   "pub": "Case Reports in Critical Care, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5884296"
  },
  "dx": "Massive pulmonary embolism two weeks after knee replacement, with three PEA arrests. Two 50 mg boluses of alteplase during CPR restored her circulation, and she went home on day 5 without neurological damage. Her right ventricle had returned to normal at three months."
 },
 {
  "id": "fa-v-sildenafil-vt",
  "subject": "firstaid",
  "lecs": [
   "fa-cardiovascular"
  ],
  "title": "Lightheaded with blurred vision",
  "stem": "A 75-year-old man with a past myocardial infarction and deep vein thrombosis takes warfarin and simvastatin, and he took sildenafil earlier in the day. He reports lightheadedness and blurred vision. His pulse is 141/min and his blood pressure 84/48 mmHg, and the cardiac monitor shows a wide-complex tachycardia consistent with ventricular tachycardia.",
  "qs": [
   {
    "q": "Which type of shock is this, and what fixes its cause?",
    "options": [
     "Cardiogenic, from his old infarct scar, so dobutamine fixes the cause of the shock",
     "Obstructive, from a clot after his old thrombosis, so thrombolysis fixes the cause",
     "Distributive, from sildenafil widening his vessels, so noradrenaline fixes the cause",
     "Cardiogenic, from a rhythm disorder, so stopping the arrhythmia fixes the cause"
    ],
    "why": "Slide 34 lists rhythm disorders, high-grade AV block and very fast tachycardias, among the causes of cardiogenic shock: the pump fails, stroke volume and cardiac output fall. Slide 41 fixes the cause of cardiogenic shock by reopening the coronary artery or treating the arrhythmia or valve, while dobutamine and cautious fluids only support. His monitor shows the arrhythmia.",
    "notes": [
     "Cardiogenic is right, but slide 41 lists dobutamine as support. The cause here is the arrhythmia, which must be treated.",
     "Nothing here shows an obstruction, and his rhythm explains the shock. An old DVT is not evidence of a new embolism.",
     "Distributive shock comes from sepsis, anaphylaxis, spinal injury or severe inflammation (slide 36). His monitor shows a ventricular tachycardia, a cause of cardiogenic shock.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-cardiovascular-26/34.webp",
      "lec": "Cardiovascular function: shock",
      "n": 34
     },
     {
      "src": "files/slides/fa-cardiovascular-26/41.webp",
      "lec": "Cardiovascular function: shock",
      "n": 41
     },
     {
      "src": "files/slides/fa-cardiovascular-26/31.webp",
      "lec": "Cardiovascular function: shock",
      "n": 31
     },
     {
      "src": "files/slides/fa-cardiovascular-26/36.webp",
      "lec": "Cardiovascular function: shock",
      "n": 36
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Ventricular Tachycardia Storm Presenting as Vague Complaints to the Emergency Department",
   "j": "Kamboj R et al. Clinical Practice and Cases in Emergency Medicine, 2019",
   "pub": "Clinical Practice and Cases in Emergency Medicine, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6682223"
  },
  "dx": "Ventricular tachycardia storm refractory to amiodarone, lidocaine and repeated cardioversion, with severe biventricular failure. He was not a candidate for further support, and he died after his family chose comfort care."
 },
 {
  "id": "fa-v-1500-bloody",
  "subject": "firstaid",
  "lecs": [
   "fa-cardiovascular"
  ],
  "title": "Chest pain on dialysis",
  "stem": "A 49-year-old woman on haemodialysis for 6 years has left chest pain, dyspnoea and abdominal pain. Her blood pressure is 96/59 mmHg and her pulse 85/min, with decreased breath sounds at both bases. Chest X-ray shows severe cardiomegaly and echo a large pericardial effusion. Pericardiocentesis drains 1500 mL of bloody fluid, and her blood pressure and pulse improve.",
  "qs": [
   {
    "q": "Why did draining the fluid improve her blood pressure?",
    "options": [
     "The fluid raised her afterload, and removing it let her left ventricle eject more easily",
     "The fluid irritated the pericardium into dilating her vessels, and removing it restored her SVR",
     "The fluid squeezed her heart so it could not fill, and removing it restored her stroke volume",
     "The fluid weakened her heart muscle, and removing it restored her ventricular contractility"
    ],
    "why": "A large effusion is an obstructive cause of shock: the fluid squeezes the heart, filling is blocked, venous return or stroke volume falls, and cardiac output falls (slide 38). Tamponade shifts the cardiac output curve, so the heart needs a higher right atrial pressure to fill, and treatment means removing the obstacle. Slide 41 gives pericardiocentesis as the fix.",
    "notes": [
     "The lecture places tamponade as a block to filling, not to ejection. Raised afterload is how a massive pulmonary embolism loads the right ventricle.",
     "Vasodilation with a low SVR is the distributive mechanism (slide 36). A pericardial effusion is an obstruction.",
     "",
     "A failing muscle is the cardiogenic mechanism (slide 34). Here the muscle was squeezed from outside and recovered once the fluid was out."
    ],
    "slides": [
     {
      "src": "files/slides/fa-cardiovascular-26/38.webp",
      "lec": "Cardiovascular function: shock",
      "n": 38
     },
     {
      "src": "files/slides/fa-cardiovascular-26/41.webp",
      "lec": "Cardiovascular function: shock",
      "n": 41
     },
     {
      "src": "files/slides/fa-cardiovascular-26/31.webp",
      "lec": "Cardiovascular function: shock",
      "n": 31
     },
     {
      "src": "files/slides/fa-cardiovascular-26/34.webp",
      "lec": "Cardiovascular function: shock",
      "n": 34
     },
     {
      "src": "files/slides/fa-cardiovascular-26/36.webp",
      "lec": "Cardiovascular function: shock",
      "n": 36
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Uremic Pericarditis: A Report of 30 Cases and Review of the Literature",
   "j": "Sadjadi SA, Mashhadian A. American Journal of Case Reports, 2015",
   "pub": "the American Journal of Case Reports, 2015",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4376232"
  },
  "dx": "A large haemorrhagic pericardial effusion in a long-term haemodialysis patient, case 3 of a series on uremic pericarditis, with sterile cultures. Her blood pressure and pulse improved after drainage."
 },
 {
  "id": "fa-v-glass-cut-gloves",
  "subject": "firstaid",
  "lecs": [
   "fa-bleeding"
  ],
  "title": "Broken glass at the market",
  "stem": "At a market, a man cuts his forearm on broken glass, and blood flows steadily from the wound. A trained bystander has called the emergency number. She has disposable gloves in her bag and a clean dressing, and the man is conscious and frightened.",
  "qs": [
   {
    "q": "What does the lecture's care step have her do first?",
    "options": [
     "Raise the arm above his heart and wait to see if the bleeding slows before touching it",
     "Put on the gloves, then apply the dressing and press firmly on the wound",
     "Put on the gloves and apply a tourniquet above the cut, then dress the wound",
     "Press on the wound with her bare hand at once, as every second of bleeding counts"
    ],
    "why": "After the scene is safe the lecture follows the three Cs: check, call, care (slide 2). Slide 6 opens the care step with protect yourself, shown by a crossed-out bare hand in blood, then apply a dressing and press. A tourniquet is kept for bleeding that direct pressure cannot control or that is life-threatening (slide 8).",
    "notes": [
     "Slide 6 has her protect herself and then press on a dressing at once. Waiting while the wound keeps bleeding wastes the time that pressure would save.",
     "",
     "The bleeding is steady and he is conscious, so pressure on a dressing comes first (slide 6). Slide 8 keeps the tourniquet for massive, life-threatening bleeding from a limb, and beyond the course current guidance puts it first only then.",
     "Slide 6 crosses out a bare hand in blood: the rescuer protects herself first. The protection lecture also asks rescuers to protect themselves from blood (slide 8)."
    ],
    "slides": [
     {
      "src": "files/slides/fa-bleeding/06.webp",
      "lec": "Bleeding",
      "n": 6
     },
     {
      "src": "files/slides/fa-bleeding/02.webp",
      "lec": "Bleeding",
      "n": 2
     },
     {
      "src": "files/slides/fa-bleeding/08.webp",
      "lec": "Bleeding",
      "n": 8
     },
     {
      "src": "files/slides/fa-protection/08.webp",
      "lec": "Protection and alert",
      "n": 8
     }
    ],
    "answer": 1
   }
  ],
  "teach": true
 },
 {
  "id": "fa-v-aluminium-brightener",
  "subject": "firstaid",
  "lecs": [
   "fa-trauma-burns"
  ],
  "title": "Pain under the nails",
  "stem": "A 37-year-old man has used an aluminium brightener at work for several months without gloves. It contains 10% hydrofluoric acid. He now has burning pain in both hands, mainly under the nail beds and at the fingertips, with no redness, necrosis or ulceration.",
  "qs": [
   {
    "q": "After copious irrigation with water, what does the lecture apply to this burn?",
    "options": [
     "Ice packs, kept on until the pain settles completely",
     "Topical calcium gluconate gel, several times a day",
     "A sodium bicarbonate paste, to neutralise the acid",
     "A dressing kept wet with water, so nothing can ignite"
    ],
    "why": "Slide 26 treats a hydrofluoric acid burn by copious irrigation with water first, then topical calcium gluconate gel, 4 to 6 times a day for 3 to 4 days. In the report three applications of calcium gluconate gel relieved his pain completely.",
    "notes": [
     "Ice is not the treatment of a hydrofluoric acid burn: slide 26 irrigates with water and then applies calcium gluconate gel. Beyond the course, current guidance never puts ice on a burn.",
     "",
     "Slide 25 forbids a neutralising agent such as an alkali on an acid, as the reaction may generate heat and worsen the injury.",
     "Keeping particles covered with water is the rule for phosphorus, which ignites in air (slide 26), not for hydrofluoric acid."
    ],
    "slides": [
     {
      "src": "files/slides/fa-trauma-burns/26.webp",
      "lec": "Trauma injuries and burns",
      "n": 26
     },
     {
      "src": "files/slides/fa-trauma-burns/25.webp",
      "lec": "Trauma injuries and burns",
      "n": 25
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Management of Hydrofluoric Acid Burns in the Emergency Department",
   "j": "Lippert J et al. Cureus, 2020",
   "pub": "Cureus, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7108671"
  },
  "dx": "Hydrofluoric acid burns of both hands from an aluminium brightener. Calcium, magnesium and the ECG were normal, three applications of calcium gluconate gel relieved the pain, and he went home without complications."
 },
 {
  "id": "fa-v-stream-hour",
  "subject": "firstaid",
  "lecs": [
   "fa-trauma-burns"
  ],
  "title": "An hour in the stream",
  "stem": "At a campsite, a 30-year-old man is burned over a large part of his back and both legs when a stove flares. His friends put out the flames, and they plan to keep him lying in a stream nearby for an hour to cool the burns.",
  "qs": [
   {
    "q": "What does the lecture say about this plan?",
    "options": [
     "Cooling helps with the pain, but a burn this large is too deep for cooling to limit it",
     "Cooling helps, but it should wait until blisters form, so the depth of the burn can be judged first",
     "Cooling helps, and an hour is right, since longer cooling of a large burn limits its depth further",
     "Cooling helps, but cooling so large a burn for so long may cause hypothermia and macerate skin"
    ],
    "why": "Slide 27 treats burns by rapidly applying cool water, but it warns that prolonged cooling of a larger area of body surface may cause hypothermia and macerate the skin. Only a small burn, under 10% of the body surface, is cooled longer, for pain. Beyond the course, current guidance cools with cool, not ice cold, running water for about 20 minutes, and cooling still helps up to 3 hours after the burn.",
    "notes": [
     "Slide 27 cools every burn to treat it, not only for pain. For a large burn it limits the time because of hypothermia and maceration, not because cooling fails.",
     "Slide 27 cools burns rapidly, and slide 25 starts by stopping the burning process. Waiting for blisters delays both.",
     "Slide 27 warns that prolonged cooling of a large burn may cause hypothermia and macerate skin. Only a burn under 10% of the body surface is cooled longer, for pain.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-trauma-burns/27.webp",
      "lec": "Trauma injuries and burns",
      "n": 27
     },
     {
      "src": "files/slides/fa-trauma-burns/25.webp",
      "lec": "Trauma injuries and burns",
      "n": 25
     }
    ],
    "answer": 3
   }
  ],
  "teach": true
 },
 {
  "id": "fa-v-gag-gone",
  "subject": "firstaid",
  "lecs": [
   "fa-protection"
  ],
  "title": "Double vision, then secretions",
  "stem": "A 35-year-old man had a mild respiratory infection 3 weeks ago and diarrhoea a week ago. Over several days he develops double vision, an unsteady gait, difficulty swallowing and speaking, hoarseness and limb weakness. In the emergency department he has copious secretions, absent gag and corneal reflexes, bilateral ptosis and absent tendon reflexes. He needs 15 L/min of oxygen to keep his SpO2 at 96%, and he has crackles at both bases.",
  "qs": [
   {
    "q": "What does the lecture say about his airway?",
    "options": [
     "It is blocked by his tongue, as his weak throat muscles let it fall back",
     "It is open and safe, and his crackles and need for oxygen come from heart failure",
     "It is open but unprotected, as his lost reflexes let secretions reach his lungs",
     "It is open and protected, as he still keeps his SpO2 at 96% on oxygen"
    ],
    "why": "Slide 26 sets two conditions for a safe airway: it must be open, and the patient must be able to protect against aspiration. With absent gag reflex, difficulty swallowing and copious secretions he cannot, and his basal crackles fit aspiration. The respiratory lecture intubates a patient who cannot protect the airway (slide 65).",
    "notes": [
     "Slide 24 describes the tongue falling back in an unresponsive supine victim, and a chin lift or jaw thrust would open that airway. His danger is the loss of the reflexes that keep secretions out (slide 26).",
     "His absent gag reflex and difficulty swallowing mean he cannot protect against aspiration (slide 26), and his basal crackles fit aspiration rather than a failing heart.",
     "",
     "Slide 26 asks for two things, an open airway and protection against aspiration. With an absent gag reflex and difficulty swallowing he cannot protect it, whatever his SpO2."
    ],
    "slides": [
     {
      "src": "files/slides/fa-protection/26.webp",
      "lec": "Protection and alert",
      "n": 26
     },
     {
      "src": "files/slides/fa-protection/24.webp",
      "lec": "Protection and alert",
      "n": 24
     },
     {
      "src": "files/slides/fa-respiratory/65.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 65
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Antibody Positive Miller-Fisher Syndrome and Acute Motor Sensory Axonal Neuropathy With Respiratory Failure: A Rare Overlap",
   "j": "Krishnamurthy RA et al. Cureus, 2025",
   "pub": "Cureus, 2025",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12687756"
  },
  "dx": "An overlap of Miller Fisher syndrome and acute motor sensory axonal neuropathy, with anti-GQ1b and anti-GD1a antibodies, respiratory failure and probable aspiration pneumonia. He was ventilated for 13 days, received IVIG and recovered almost completely. Guillain-Barré variants are beyond the course."
 },
 {
  "id": "fa-v-loud-rub",
  "subject": "firstaid",
  "lecs": [
   "fa-renal"
  ],
  "title": "A rub after colon surgery",
  "stem": "A 76-year-old man with diabetes, hypertension, stage 4 chronic kidney disease, heart failure, coronary disease and gout has a hemicolectomy for perforated diverticulosis. Afterwards he develops acute on chronic renal failure and becomes uremic and acidotic, and a loud three-component pericardial friction rub appears.",
  "qs": [
   {
    "q": "What does the new rub mean for his management?",
    "options": [
     "Uremic pericarditis, which is itself an indication for starting renal replacement therapy",
     "A viral pericarditis, which settles with rest and anti-inflammatory drugs, without dialysis",
     "Uremic pericarditis, which is a reason to hold dialysis until the rub has settled",
     "Uremic pericarditis, which settles once his volume is restored with fluids, without dialysis"
    ],
    "why": "The lecture lists the indications for renal replacement therapy: refractory fluid overload, uremic pericarditis, and severe electrolyte or acid-base disturbances. A friction rub in a newly uremic, acidotic patient points to uremic pericarditis, which the lecture also lists among the cardiovascular complications of AKI. In the report the rub disappeared after five daily haemodialysis sessions.",
    "notes": [
     "",
     "He has just become uremic and acidotic, the setting the lecture links to pericarditis, and uremic pericarditis is itself an indication for renal replacement therapy.",
     "The lecture lists uremic pericarditis among the indications for renal replacement therapy, so it calls for dialysis, not a delay.",
     "Fluids treat prerenal AKI, but the lecture lists uremic pericarditis itself among the indications for renal replacement therapy."
    ],
    "slides": [
     {
      "src": "files/slides/fa-renal/53.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 53
     },
     {
      "src": "files/slides/fa-renal/55.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 55
     },
     {
      "src": "files/slides/fa-renal/54.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 54
     },
     {
      "src": "files/slides/fa-renal/51.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 51
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Uremic Pericarditis: A Report of 30 Cases and Review of the Literature",
   "j": "Sadjadi SA, Mashhadian A. American Journal of Case Reports, 2015",
   "pub": "the American Journal of Case Reports, 2015",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4376232"
  },
  "dx": "Uremic pericarditis in acute on chronic renal failure after a hemicolectomy, case 1 of a series of 30. The rub disappeared after five daily haemodialysis sessions, and echo showed no effusion."
 },
 {
  "id": "fa-v-26-km-run",
  "subject": "firstaid",
  "lecs": [
   "fa-renal"
  ],
  "title": "Dark urine after a long run",
  "stem": "A previously healthy 19-year-old man jogs about 26 km to get fit for military recruitment, having barely exercised before. A day later he has fatigue, painful swollen legs and dark urine. His creatine kinase is 587,600 U/L and his creatinine 167 µmol/L, and his urine dipstick shows blood 3+.",
  "qs": [
   {
    "q": "Which category of AKI is this, and how does his muscle injury damage the kidney?",
    "options": [
     "Prerenal, with intact tubules, which will reverse as soon as he drinks enough water",
     "Postrenal, as pigment from his muscles collects in the bladder and blocks the outlet",
     "Intrinsic, as free myoglobin from his muscles is an endogenous toxin to the tubules",
     "Intrinsic, as an allergic interstitial nephritis follows the release of muscle proteins"
    ],
    "why": "Slide 36 lists endogenous toxins among the tubulointerstitial causes of intrinsic AKI, naming free circulating haemoglobin, myoglobin and bilirubin. A creatine kinase of 587,600 U/L shows massive muscle breakdown, and the dark urine with a strongly positive blood test fits pigment in the urine. In the report he needed six sessions of haemodialysis.",
    "notes": [
     "Prerenal AKI reverses once perfusion returns because the parenchyma is intact (slide 32). Myoglobin injures the tubules themselves, and he needed dialysis.",
     "Postrenal AKI comes from obstruction of the ureters, bladder outlet or urethra (slide 38). The pigment harms the tubules, it does not block the outlet.",
     "",
     "Acute allergic interstitial nephritis follows drugs, with a rash on examination (slide 34 and the examination slides). His injury comes from a toxin released by muscle."
    ],
    "slides": [
     {
      "src": "files/slides/fa-renal/36.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 36
     },
     {
      "src": "files/slides/fa-renal/32.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 32
     },
     {
      "src": "files/slides/fa-renal/38.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 38
     },
     {
      "src": "files/slides/fa-renal/34.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 34
     },
     {
      "src": "files/slides/fa-renal/48.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 48
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Exercise-Induced Rhabdomyolysis: A Case Report and Literature Review",
   "j": "Al Badi A et al. Cureus, 2020",
   "pub": "Cureus, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7515789"
  },
  "dx": "Exercise-induced rhabdomyolysis with AKI, metabolic acidosis, DIC and compartment syndrome of both legs, treated with fasciotomy and six sessions of haemodialysis. His kidney function returned to normal, and his foot drop improved with physiotherapy. Compartment syndrome is beyond the course."
 },
 {
  "id": "fa-v-combivent-diluent",
  "subject": "firstaid",
  "lecs": [
   "fa-renal"
  ],
  "title": "The wrong vial as diluent",
  "stem": "A 25-year-old woman treated at home for a chest infection receives IV ceftriaxone, but her mother dilutes it with a vial of ipratropium and salbutamol instead of sterile water. She develops tremor, dry eyes and mouth, and urinary retention. She comes back with complete retention, and ultrasound shows a distended bladder that hardly empties when she voids.",
  "qs": [
   {
    "q": "What puts her at risk of a kidney injury, and what relieves it?",
    "options": [
     "A neurogenic bladder after her chest infection, relieved by a Foley urinary catheter",
     "A neurogenic bladder after her chest infection, relieved by ureteric stents on both sides",
     "An anticholinergic block of her bladder outlet, relieved by ureteric stents on both sides",
     "An anticholinergic block of her bladder outlet, relieved by a Foley urinary catheter"
    ],
    "why": "Slide 40 makes obstruction of the bladder neck the commonest cause of postrenal azotemia and names therapy with anticholinergic agents among its causes. Ipratropium is an anticholinergic, and her dry mouth and eyes fit that effect. The management slides relieve postrenal obstruction with a Foley catheter, nephrostomy tubes or a stent. In the report a Foley catheter drained 1,300 mL.",
    "notes": [
     "Slide 40 does list a neurogenic bladder, but her dry eyes and mouth point to the drug in the vial. Ipratropium is an anticholinergic (dyspnoea case study, slide 19), and slide 40 names anticholinergic therapy as a cause of postrenal AKI.",
     "Her dry eyes and mouth point to the anticholinergic in the vial, not to a neurogenic bladder, and a ureteric stent cannot relieve a block at the bladder neck, below the ureters.",
     "The management slides list stents among the ways to relieve an obstruction, but a ureteric stent bypasses a blocked ureter. Her block is at the bladder neck, below the ureters, so a Foley catheter relieves it.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-renal/40.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 40
     },
     {
      "src": "files/slides/fa-renal/52.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 52
     },
     {
      "src": "files/slides/fa-case-dyspnea/19.webp",
      "lec": "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)",
      "n": 19
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Ipratropium Bromide/Salbutamol-Induced Acute Urinary Retention as a Result of Medication Error: A Case Report and Review of Cases in the Literature",
   "j": "Kubas MA et al. Clinical Pharmacology: Advances and Applications, 2023",
   "pub": "Clinical Pharmacology: Advances and Applications, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10676111"
  },
  "dx": "Acute urinary retention from IV ipratropium and salbutamol given by mistake as a diluent. A Foley catheter drained 1,300 mL, a first trial without the catheter failed, and on day 4 she voided with a residual of 65 mL. No creatinine values were reported, so the kidney injury was a risk, not a documented event."
 },
 {
  "id": "fa-v-furosemide-dry",
  "subject": "firstaid",
  "lecs": [
   "fa-renal"
  ],
  "title": "A diuretic to get things going",
  "stem": "A 70-year-old man has AKI after several days of vomiting and diarrhoea. He has dry mucous membranes, sunken eyes, cool extremities and orthostatic hypotension, with no oedema, and his urine output is low. A colleague suggests IV furosemide to get his kidneys going.",
  "qs": [
   {
    "q": "What does the lecture say about this suggestion?",
    "options": [
     "Give it with fluids, as the lecture's goal in AKI is a urine output of 0.5 to 1 mL/kg/hour",
     "Avoid it, as furosemide is among the commonest nephrotoxic drugs, and give fluids",
     "Give it, as a higher urine output protects his tubules and shortens the course of his AKI",
     "Avoid it, as diuretics are for fluid overload and may worsen outcomes, and give fluids"
    ],
    "why": "His signs are the lecture's signs of hypovolaemia, from GI losses, a cause of prerenal AKI (slide 31). The lecture keeps diuretics for short-term management of hypervolaemia and warns not to use them in AKI without fluid overload, as they may worsen outcomes. Its management slides treat prerenal AKI by restoring effective arterial volume with fluids.",
    "notes": [
     "The lecture sets that urine-output goal only for diuretic therapy of hypervolaemia. Without fluid overload it says not to use diuretics in AKI.",
     "Slide 34 names aminoglycosides, amphotericin B, cyclosporine, tacrolimus, ACE inhibitors and NSAIDs as the common nephrotoxic drugs, not furosemide. The lecture avoids diuretics here because he has no fluid overload.",
     "The lecture warns that diuretics given without fluid overload may contribute to worse outcomes. Raising the urine output does not treat his low volume.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-renal/51.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 51
     },
     {
      "src": "files/slides/fa-renal/50.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 50
     },
     {
      "src": "files/slides/fa-renal/52.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 52
     },
     {
      "src": "files/slides/fa-renal/47.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 47
     },
     {
      "src": "files/slides/fa-renal/31.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 31
     },
     {
      "src": "files/slides/fa-renal/34.webp",
      "lec": "Renal function: acute kidney injury",
      "n": 34
     }
    ],
    "answer": 3
   }
  ],
  "teach": true
 },
 {
  "id": "fa-v-contrast-appendix",
  "subject": "firstaid",
  "lecs": [
   "fa-endocrine"
  ],
  "title": "Fever after an appendectomy",
  "stem": "A previously healthy 17-year-old boy has a CT with iodinated contrast for suspected appendicitis, then an appendectomy. Over the next days he develops flushing, fever, fatigue, tremor and a heart rate of 100 to 110/min. His free T4 is 4.1 ng/dL with a suppressed TSH. His team adds hydrocortisone and propranolol to methimazole.",
  "qs": [
   {
    "q": "In the lecture's critical management of thyroid storm, which step does the glucocorticoid serve?",
    "options": [
     "Inhibiting the release of thyroid hormone from the gland",
     "Blocking the toxic peripheral effects of the hormone",
     "Inhibiting the further synthesis of thyroid hormone",
     "Preventing the peripheral conversion of T4 into T3"
    ],
    "why": "Slide 40 lists iodine contrast among the precipitants of thyroid storm. Slide 42 builds the critical management in steps: beta-blockade against the peripheral effects, propylthiouracil or methimazole against further synthesis, dexamethasone against the peripheral conversion of T4 into T3, and iodine against release. His hydrocortisone, like dexamethasone a glucocorticoid, serves the conversion step. Using hydrocortisone for this step is beyond the course.",
    "notes": [
     "Slide 42 gives iodine to inhibit hormone release. A glucocorticoid does not serve that step.",
     "Slide 42 blocks the toxic peripheral effects with a beta-blocker, his propranolol.",
     "Inhibiting synthesis is the job of propylthiouracil or methimazole on slide 42. He was already on methimazole.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/fa-endocrine/42.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 42
     },
     {
      "src": "files/slides/fa-endocrine/40.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 40
     },
     {
      "src": "files/slides/fa-endocrine/41.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 41
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Possible Iodine-Induced Thyrotoxicosis in a Previously Healthy Adolescent following Administration of Iodinated Contrast Media",
   "j": "Apsan J, Antal Z. Case Reports in Endocrinology, 2021",
   "pub": "Case Reports in Endocrinology, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8632428"
  },
  "dx": "Possible iodine-induced thyrotoxicosis after iodinated contrast, with negative thyroid antibodies and a normal thyroid ultrasound. The authors scored a low risk of storm. Methimazole was stopped for transaminitis and a rash, and he recovered with hydrocortisone and propranolol, with normal thyroid function by day 21."
 },
 {
  "id": "fa-v-glucose-kept-high",
  "subject": "firstaid",
  "lecs": [
   "fa-endocrine"
  ],
  "title": "Keeping the glucose high",
  "stem": "A 16-year-old girl with type 1 diabetes, depression and bulimia has two days of vomiting and back pain. Her mother says she has been deliberately trying to keep her glucose above 300 mg/dL to lose weight. She breathes deeply at 39/min. Her venous pH is 6.97, pCO2 21 mmHg, bicarbonate 5 mmol/L and glucose 596 mg/dL, with an anion gap of 27.",
  "qs": [
   {
    "q": "DKA is a state of insulin lack. Where do her ketones come from?",
    "options": [
     "Her glucagon falls without insulin, so her liver no longer clears the ketones that her fat cells release",
     "Glucose cannot enter her liver cells without insulin, so the liver breaks down its glycogen into ketones",
     "Insulin no longer restrains hormone-sensitive lipase, and her liver oxidises the freed fatty acids into ketones",
     "Her muscles break down protein without insulin, and her kidneys turn the amino acids into ketones"
    ],
    "why": "Insulin normally inhibits hormone-sensitive lipase, limiting lipolysis, and inhibits fatty acid oxidation in the liver, limiting ketone formation (slide 29). Without it, fatty acids pour out of adipose tissue and the liver turns them into ketones, causing ketoacidosis, while the cells starve despite the high glucose (slide 31 and the DKA diagram). Her deep breathing lowers her pCO2 to offset the acidosis.",
    "notes": [
     "Glucagon rises in DKA with the other counter-regulatory hormones and increases the beta-oxidation of fatty acids (slide 30). Fat cells release fatty acids, and the liver turns them into ketones.",
     "In the DKA diagram the liver breaks its glycogen down into glucose, which raises the blood glucose. The ketones come from fatty acids (slide 31).",
     "",
     "In the DKA diagram the amino acids from proteolysis feed gluconeogenesis and raise the glucose. The ketones come from fatty acids, in the liver."
    ],
    "slides": [
     {
      "src": "files/slides/fa-endocrine/29.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 29
     },
     {
      "src": "files/slides/fa-endocrine/31.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 31
     },
     {
      "src": "files/slides/fa-case-dyspnea/55.webp",
      "lec": "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)",
      "n": 55
     },
     {
      "src": "files/slides/fa-endocrine/30.webp",
      "lec": "Endocrine function: endocrine crises",
      "n": 30
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Subclinical cerebral edema in diabetic ketoacidosis in children",
   "j": "Agarwal HS. Clinical Case Reports, 2019",
   "pub": "Clinical Case Reports, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6389473"
  },
  "dx": "DKA from deliberate hyperglycaemia for weight loss, case 2 of the report. She also had headache and agitation, treated as subclinical cerebral oedema with 3% hypertonic saline, and went home after 3 days with full neurological recovery."
 },
 {
  "id": "fa-v-infliximab-fever",
  "subject": "firstaid",
  "lecs": [
   "fa-immune"
  ],
  "title": "Fever on a biologic",
  "stem": "A 48-year-old man with steroid-dependent ulcerative colitis, who moved from Morocco in 2007, has received four infusions of infliximab, an anti-TNF biologic, over five months, after a negative QuantiFERON test. He now has high intermittent fever, abdominal pain and diarrhoea, with ascites and a right pleural effusion, and a peritoneal biopsy shows tuberculous granulomas.",
  "qs": [
   {
    "q": "How does the lecture classify his loss of defence against tuberculosis?",
    "options": [
     "A primary immunodeficiency of T cells, genetic, that stayed silent until his adult life",
     "A secondary immunodeficiency caused by his treatment, as immunosuppressive drugs are a listed cause",
     "A secondary immunodeficiency caused by his colitis, as chronic inflammatory disease is a listed cause",
     "A primary IgA deficiency, the most common one, showing itself first in adult life"
    ],
    "why": "Slide 31 defines secondary immunodeficiencies as acquired and non-hereditary, and names iatrogenic causes: chemotherapy, prolonged corticosteroids and immunosuppressive drugs used in autoimmune diseases. Slide 32 lists frequent, unusual or severe infections and the reactivation of latent tuberculosis among their consequences. His infliximab and steroids fit that picture.",
    "notes": [
     "Primary immunodeficiencies are genetic, present from birth and usually detected in early childhood (slide 29). His defence was lost under treatment in adult life, which slide 31 calls a secondary immunodeficiency.",
     "",
     "Slide 31 lists diabetes, chronic renal or hepatic failure and haematologic cancers among the other causes, not colitis. His drugs, infliximab and steroids, are the iatrogenic cause.",
     "IgA deficiency gives recurrent ENT and gut infections, often without symptoms (slide 30), and primary deficiencies are present from birth (slide 29). His defence was lost under treatment in adult life."
    ],
    "slides": [
     {
      "src": "files/slides/fa-immune/31.webp",
      "lec": "Immune function",
      "n": 31
     },
     {
      "src": "files/slides/fa-immune/32.webp",
      "lec": "Immune function",
      "n": 32
     },
     {
      "src": "files/slides/fa-immune/29.webp",
      "lec": "Immune function",
      "n": 29
     },
     {
      "src": "files/slides/fa-immune/30.webp",
      "lec": "Immune function",
      "n": 30
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Peritoneal Tuberculosis during Infliximab Treatment in a Patient with Ulcerative Colitis Despite a Negative Quantiferon Test",
   "j": "Colombo A et al. Pathogens, 2021",
   "pub": "Pathogens, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8145928"
  },
  "dx": "Peritoneal tuberculosis with a pleural effusion during infliximab for ulcerative colitis, despite a negative QuantiFERON before treatment. Culture grew fully susceptible M. tuberculosis, and he was judged healed after about ten months of treatment and percutaneous drainage of abdominal abscesses."
 },
 {
  "id": "fa-v-melanoma-remission",
  "subject": "firstaid",
  "lecs": [
   "fa-immune"
  ],
  "title": "A remission with side effects",
  "stem": "A 66-year-old man with unresectable metastatic melanoma receives pembrolizumab, a monoclonal antibody against an inhibitory molecule on T cells, and his tumour disappears on CT. Meanwhile he develops a rash and vitiligo, then hypothyroidism with a TSH of 38 mIU/L, and later a limbic encephalitis with anti-CASPR2 antibodies in his CSF.",
  "qs": [
   {
    "q": "How does the lecture's account of immunity explain his new problems?",
    "options": [
     "Freed from their brake, T cells also attack his own tissues, a loss of tolerance",
     "The drug has suppressed his immunity, so latent viruses have reactivated in his thyroid and brain",
     "IgE made against the drug sits on his mast cells, which degranulate in his skin, thyroid and brain",
     "His tumour cells lost MHC class I, so his cytotoxic T cells have turned on healthy cells instead"
    ],
    "why": "Slide 39 lists the expression of inhibitory molecules that suppress T-cell activation among the ways tumours escape, and monoclonal antibodies against these molecules as a therapy. Lifting that brake lets T cells attack the tumour, but also self tissues. Slide 36 defines autoimmunity as an attack on the body's own cells by loss of tolerance, with autoantibodies and self-reactive T lymphocytes, and his anti-CASPR2 antibodies fit that picture.",
    "notes": [
     "",
     "The drug activates immunity rather than suppressing it, and his thyroid and brain problems came with autoantibodies, not with an infection.",
     "Type I hypersensitivity acts within minutes through histamine and leukotrienes (slide 34). It does not explain hypothyroidism or encephalitis with autoantibodies.",
     "Loss of MHC class I lets tumour cells escape CD8 T cells (slide 39). It would not redirect T cells against healthy tissue."
    ],
    "slides": [
     {
      "src": "files/slides/fa-immune/39.webp",
      "lec": "Immune function",
      "n": 39
     },
     {
      "src": "files/slides/fa-immune/36.webp",
      "lec": "Immune function",
      "n": 36
     },
     {
      "src": "files/slides/fa-immune/38.webp",
      "lec": "Immune function",
      "n": 38
     },
     {
      "src": "files/slides/fa-immune/34.webp",
      "lec": "Immune function",
      "n": 34
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Risk of cumulative toxicity after complete melanoma response with pembrolizumab",
   "j": "Hsieh AH et al. BMJ Case Reports, 2017",
   "pub": "BMJ Case Reports, 2017",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5294005"
  },
  "dx": "Complete response of metastatic melanoma to pembrolizumab, with immune-related rash, vitiligo, hypothyroidism, hypopituitarism and anti-CASPR2 limbic encephalitis. He stayed in remission after stopping the drug, with residual short-term memory problems. Immune-related adverse events are beyond the course."
 },
 {
  "id": "fa-v-graft-one-year",
  "subject": "firstaid",
  "lecs": [
   "fa-immune"
  ],
  "title": "A kidney one year on",
  "stem": "A 45-year-old woman received a deceased-donor kidney in December 2019, with basiliximab and methylprednisolone for induction, then prednisolone, mycophenolate and tacrolimus. Over the next year her prednisolone is stopped and her tacrolimus and mycophenolate doses are reduced. About a year after the transplant she is admitted with acute kidney injury, and biopsy shows rejection with T lymphocytes and plasma cells in the graft.",
  "qs": [
   {
    "q": "Two of her drugs were reduced before this rejection. How does the lecture describe what they do?",
    "options": [
     "Tacrolimus blocks T-cell activation, while mycophenolate inhibits lymphocyte proliferation",
     "Tacrolimus is an antibody against the IL-2 receptor, while mycophenolate is an antibody against CD3",
     "Tacrolimus inhibits lymphocyte proliferation, while mycophenolate acts as an anti-inflammatory agent",
     "Tacrolimus acts as an anti-inflammatory agent, while mycophenolate blocks T-cell activation"
    ],
    "why": "Slide 42 explains rejection as the immune system treating the graft as non-self, with T lymphocytes activated against donor MHC. Slide 43 gives the drugs that prevent it: calcineurin inhibitors such as tacrolimus block T-cell activation, antiproliferative agents such as mycophenolate inhibit lymphocyte proliferation, and corticosteroids act as anti-inflammatory agents. Reducing all three left her T cells freer to attack the graft.",
    "notes": [
     "",
     "Slide 43 names monoclonal antibodies against IL-2R and CD3 as targeted biotherapies. Tacrolimus is a calcineurin inhibitor and mycophenolate an antiproliferative agent.",
     "Slide 43 makes inhibiting lymphocyte proliferation the job of the antiproliferative agents, such as mycophenolate, and the anti-inflammatory action that of the corticosteroids.",
     "Slide 43 gives the anti-inflammatory action to the corticosteroids and blocking T-cell activation to the calcineurin inhibitors, such as tacrolimus."
    ],
    "slides": [
     {
      "src": "files/slides/fa-immune/43.webp",
      "lec": "Immune function",
      "n": 43
     },
     {
      "src": "files/slides/fa-immune/42.webp",
      "lec": "Immune function",
      "n": 42
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Plasma cell-rich related acute rejection in kidney transplant: A case report and review of the literature",
   "j": "Tsai YY et al. Medicine (Baltimore), 2022",
   "pub": "Medicine (Baltimore), 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10980421"
  },
  "dx": "Plasma cell-rich rejection one year after a deceased-donor kidney transplant, classified as chronic active T-cell-mediated rejection, Banff grade IA, after tapering of immunosuppression. Her graft function kept declining, and access for haemodialysis was planned. The Banff classification is beyond the course."
 },
 {
  "id": "fa-v-ears-and-gut",
  "subject": "firstaid",
  "lecs": [
   "fa-immune"
  ],
  "title": "Ears, sinuses and gut again",
  "stem": "A 14-year-old boy has had repeated ear and sinus infections and several bouts of infectious diarrhoea since early childhood. He grows normally and has never had a severe or opportunistic infection. Immunoglobulin dosage shows that his IgA is absent, while the other classes are present.",
  "qs": [
   {
    "q": "Why do his infections cluster in the ears, sinuses and gut?",
    "options": [
     "IgA arms his mast cells, which normally flush microbes from these surfaces",
     "These are mucosal surfaces, where secretory IgA normally defends the epithelium",
     "These sites rely on IgA to recruit T cells, which are missing from his tissues",
     "IgA is the main opsonin in blood, so microbes spread from the blood to these sites"
    ],
    "why": "Slide 30 names IgA deficiency as the most common primary immunodeficiency: secretory IgA is absent from mucosal surfaces, giving recurrent ENT and gastrointestinal infections, and it is often asymptomatic. Slide 11 explains that most infections enter through the epithelial barriers of the respiratory and gastrointestinal tracts, which IgA helps defend.",
    "notes": [
     "IgE, not IgA, sits on mast cells (slide 34), and mast cell degranulation is the mechanism of allergy.",
     "",
     "IgA does not recruit T cells, and his T cells are not missing. Absent T and B cells are the picture of SCID, with severe infections in the first months (slide 30).",
     "Opsonisation in the blood is a job of complement, C3b (slide 28). IgA works on mucosal surfaces."
    ],
    "slides": [
     {
      "src": "files/slides/fa-immune/30.webp",
      "lec": "Immune function",
      "n": 30
     },
     {
      "src": "files/slides/fa-immune/11.webp",
      "lec": "Immune function",
      "n": 11
     },
     {
      "src": "files/slides/fa-immune/28.webp",
      "lec": "Immune function",
      "n": 28
     },
     {
      "src": "files/slides/fa-immune/34.webp",
      "lec": "Immune function",
      "n": 34
     }
    ],
    "answer": 1
   }
  ],
  "teach": true
 },
 {
  "id": "fa-v-after-chinese-meal",
  "subject": "firstaid",
  "lecs": [
   "fa-digestive"
  ],
  "title": "A stomach bug that got worse",
  "stem": "A 46-year-old man who smokes has had abdominal pain for 5 days, much worse over the last 6 hours: 9/10, epigastric, with mild vomiting and no flatus for 12 hours. He mentions palpitations in recent weeks. His venous lactate is 1.7 mmol/L. CT angiography shows segmental thrombosis of the superior mesenteric artery and an abnormal segment of small bowel, and at laparotomy a segment of jejunum is ischaemic, of questionable viability.",
  "qs": [
   {
    "q": "Which plan follows the lecture's goals for acute mesenteric ischaemia?",
    "options": [
     "Remove the clot to restore flow, then resect only the bowel that stays non-viable, to keep bowel length",
     "Resect the ischaemic jejunum with a wide margin of healthy bowel, so that no ischaemic loop is left",
     "Treat by endovascular means and close the abdomen, since flow can be restored without opening an artery",
     "Resect the ischaemic segment first, and restore flow only if the remaining bowel also turns dusky"
    ],
    "why": "Slide 46 sets the goals: restore flow to the ischaemic bowel as fast as possible, remove infarcted intestine, preserve bowel length and minimise reperfusion injury. Endovascular treatment is for ischaemia with no evidence of bowel necrosis, and surgical resection is for necrosis. In the report the surgeons removed the clot, allowed time for reperfusion, and only then resected about 20 cm of small bowel.",
    "notes": [
     "",
     "Slide 46 aims to preserve bowel length. Removing healthy bowel, or bowel that could recover once flow returns, goes against that goal.",
     "Slide 46 keeps endovascular treatment for ischaemia with no evidence of bowel necrosis. His jejunum is of questionable viability and must be checked once flow returns, with resection of any bowel that stays non-viable.",
     "Slide 46 puts restoring flow first, as fast as possible, and removes only infarcted intestine to preserve bowel length. Bowel of questionable viability may recover once flow returns."
    ],
    "slides": [
     {
      "src": "files/slides/fa-digestive/46.webp",
      "lec": "Digestive and nutrition function",
      "n": 46
     },
     {
      "src": "files/slides/fa-digestive/39.webp",
      "lec": "Digestive and nutrition function",
      "n": 39
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Embolic superior mesenteric artery (SMA) occlusion secondary to a cardiac sarcoma",
   "j": "Robinson A et al. BMJ Case Reports, 2016",
   "pub": "BMJ Case Reports, 2016",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4823552"
  },
  "dx": "Embolic SMA occlusion from an undifferentiated cardiac sarcoma in the left atrium. He had an SMA embolectomy with a vein patch and resection of about 20 cm of small bowel, then removal of the atrial tumour, and went home on lifelong warfarin. Cardiac sarcoma is beyond the course."
 },
 {
  "id": "fa-v-pain-on-moving",
  "subject": "firstaid",
  "lecs": [
   "fa-digestive"
  ],
  "title": "Pain that grew worse with movement",
  "stem": "A man in his forties with a large mobile mass in his left ventricle on echo develops sudden diffuse crampy abdominal pain, vomiting and watery diarrhoea. The pain later becomes periumbilical and worse with movement. He is tachycardic, with hypoactive bowel sounds and lower abdominal tenderness with rebound, and his lactate peaks at 19.5 mmol/L.",
  "qs": [
   {
    "q": "By the lecture's sequence after SMA occlusion, what do his rebound and pain on movement tell you?",
    "options": [
     "The pain is referred from his heart, as the mass in his ventricle strains the heart muscle",
     "The ischaemia has become transmural, and the damaged bowel now irritates the peritoneum",
     "The ischaemia is still confined to the mucosa, and the pain is visceral, out of proportion to the examination",
     "Gas trapped in the ischaemic bowel stretches its wall, so the pain worsens with movement"
    ],
    "why": "Slide 37 traces SMA occlusion: at first crampy visceral pain with minimal tenderness, then transmural ischaemia with focal peritoneal signs, then full-thickness necrosis with diffuse peritonitis, a rigid abdomen and sepsis. Rebound and pain on movement are peritoneal signs, so the ischaemia has reached the full wall. In the report CT angiography later showed infarcted small bowel, the full-thickness stage.",
    "notes": [
     "Referred pain does not cause rebound. Rebound and pain on movement are peritoneal signs, which slide 37 places at transmural ischaemia.",
     "",
     "Minimal tenderness and pain out of proportion to the examination belong to the early stage on slides 35 and 37. Rebound and pain on movement are peritoneal signs, which appear once ischaemia is transmural.",
     "Stretching of the bowel wall gives crampy visceral pain, the early stage on slide 37. Rebound and pain on movement are peritoneal signs of transmural ischaemia."
    ],
    "slides": [
     {
      "src": "files/slides/fa-digestive/37.webp",
      "lec": "Digestive and nutrition function",
      "n": 37
     },
     {
      "src": "files/slides/fa-digestive/35.webp",
      "lec": "Digestive and nutrition function",
      "n": 35
     },
     {
      "src": "files/slides/fa-digestive/46.webp",
      "lec": "Digestive and nutrition function",
      "n": 46
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Acute Mesenteric Ischemia Caused by Rare Cardiac Tumor Embolus",
   "j": "Clores MJ et al. ACG Case Reports Journal, 2014",
   "pub": "the ACG Case Reports Journal, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4435340"
  },
  "dx": "Acute mesenteric ischaemia from a cardiac sarcoma embolus to the distal SMA, with infarcted small bowel. He had embolectomy and bowel resection, then removal of the ventricular mass, but the sarcoma spread to the brain and he died 35 days after presentation."
 },
 {
  "id": "fa-v-weak-again",
  "subject": "firstaid",
  "lecs": [
   "fa-respiratory"
  ],
  "title": "Weak again after four years",
  "stem": "A 67-year-old man with hypertension, who had Guillain-Barré syndrome four years earlier, develops a day of ascending weakness from the legs, mild dysarthria and shortness of breath. He has power of 4/5 in the arms and 2/5 in the legs, with absent reflexes. At first his respiratory rate is 18/min and his SpO2 97% on room air, but within 24 hours his rate is 38/min and his SpO2 88% on 3 L/min of oxygen.",
  "qs": [
   {
    "q": "Which component of respiratory function is failing, and which blood gas change marks that kind of failure in the lecture?",
    "options": [
     "The alveoli, whose failure the lecture marks by a rising PaCO2 from hypoventilation",
     "The pump, whose failure the lecture marks by a rising PaCO2 from hypoventilation",
     "The alveoli, whose failure the lecture marks by a falling PaO2 while the PaCO2 is spared",
     "The pump, whose failure the lecture marks by a falling PaO2 while the PaCO2 is spared"
    ],
    "why": "Slide 3 names control and pump, the brainstem, nerves, muscles and chest wall, as the first component, and its failure is hypoventilation with a rising PaCO2, with Guillain-Barré as an example (slides 3 and 11). Slide 59 lists a weak pump from neuromuscular disease among the causes of hypercapnia, and fast, shallow breaths close to the dead space lower alveolar ventilation even when minute ventilation looks normal (slide 30). Early on, a fast rate can keep the PaCO2 normal, so a normal value does not exclude pump failure. Beyond the course, a rising PaCO2 is often a late sign in neuromuscular weakness.",
    "notes": [
     "Slide 3 marks alveolar failure by a falling PaO2, gas-exchange failure. His problem is a neuropathy, which slides 3 and 11 place in the pump.",
     "",
     "That is the mark of alveolar failure on slide 3, but his problem is a neuropathy, which slides 3 and 11 place in the respiratory pump.",
     "Slide 3 marks pump failure by hypoventilation with a rising PaCO2. A falling PaO2 with the PaCO2 spared is the mark of gas-exchange failure in the alveoli."
    ],
    "slides": [
     {
      "src": "files/slides/fa-respiratory/03.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 3
     },
     {
      "src": "files/slides/fa-respiratory/11.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 11
     },
     {
      "src": "files/slides/fa-respiratory/30.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 30
     },
     {
      "src": "files/slides/fa-respiratory/59.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 59
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Recurrent Guillain-Barré Syndrome Following Ischemic Stroke: A Rare Case With a Four-Year Inter-Episode Interval",
   "j": "Habte BM et al. Cureus, 2025",
   "pub": "Cureus, 2025",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12683075"
  },
  "dx": "Recurrent Guillain-Barré syndrome, the AIDP form, four years after a first episode. He was intubated, had five plasmapheresis sessions, and walked at discharge with mild leg weakness. No blood gas was reported."
 },
 {
  "id": "fa-v-grill-at-term",
  "subject": "firstaid",
  "lecs": [
   "fa-respiratory"
  ],
  "title": "A grill to heat the apartment",
  "stem": "A 41-year-old woman at 38 weeks of pregnancy has used an indoor charcoal grill to heat her apartment for about 12 hours. She has dizziness, a mild headache and reduced fetal movement, and her husband has fainted. Her carboxyhaemoglobin is 7.4% about 12 hours after leaving the apartment, a level the authors estimate was over 30% when her symptoms began.",
  "qs": [
   {
    "q": "Which treatment does the lecture give, and why can a normal pulse oximeter reading not reassure the team?",
    "options": [
     "100% oxygen, as CO binds haemoglobin 240 times more than O2 and SpO2 reads normal",
     "Naloxone, as CO depresses the breathing centre and SpO2 does not show the rise in PaCO2",
     "Oxygen to an SpO2 of 88 to 92%, as more oxygen raises her PaCO2 and the SpO2 then overreads",
     "Blood transfusion, as CO destroys red cells and SpO2 shows saturation but not cell number"
    ],
    "why": "Slide 42 explains that carbon monoxide binds haemoglobin about 240 times more than oxygen, blocking it, while the pulse oximeter shows a falsely normal SpO2. Its treatment is 100% oxygen. Slide 52 lists carbon monoxide among the causes of a falsely normal pulse oximetry reading. In the report the newborn received 100% oxygen and then hyperbaric oxygen.",
    "notes": [
     "",
     "Naloxone treats an opioid-depressed breathing centre (slide 44). CO blocks haemoglobin, it does not depress the drive.",
     "The 88 to 92% target is for patients who retain CO2, such as in COPD (slide 44). In CO poisoning the lecture gives 100% oxygen.",
     "Slide 42 says CO blocks haemoglobin, not that it destroys red cells. The treatment is 100% oxygen, not transfusion."
    ],
    "slides": [
     {
      "src": "files/slides/fa-respiratory/42.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 42
     },
     {
      "src": "files/slides/fa-respiratory/52.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 52
     },
     {
      "src": "files/slides/fa-respiratory/44.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 44
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Perinatal Carbon Monoxide Poisoning: Treatment of a 2-Hour-Old Neonate with Hyperbaric Oxygen",
   "j": "Kreshak AA et al. AJP Reports, 2022",
   "pub": "AJP Reports, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8906995"
  },
  "dx": "Carbon monoxide poisoning of a mother at term and her fetus from an indoor charcoal grill. After caesarean delivery the newborn received 100% oxygen, then hyperbaric oxygen, and went home on day 3 in good condition. The mother received hyperbaric oxygen with the infant and again the next day. Hyperbaric oxygen is beyond the course."
 },
 {
  "id": "fa-v-stairs-desat",
  "subject": "firstaid",
  "lecs": [
   "fa-respiratory"
  ],
  "title": "Breathless on the stairs",
  "stem": "A 64-year-old man with interstitial pulmonary fibrosis has a normal saturation at rest, but it falls clearly when he climbs two flights of stairs. His PaCO2 stays normal throughout.",
  "qs": [
   {
    "q": "Why does his oxygenation fail on exertion while his CO2 is spared?",
    "options": [
     "His breathing centre cannot raise his ventilation, while CO2 is carried away safely as bicarbonate",
     "His airways narrow on effort and trap air, while CO2 still leaves through the alveoli that stay open",
     "A thick membrane slows O2 transfer, and effort shortens capillary time, while CO2 diffuses 20 times faster",
     "His haemoglobin cannot load O2 on effort, while CO2 rides on plasma proteins and is not affected"
    ],
    "why": "By Fick's law gas transfer falls as the membrane thickens (slide 32). Interstitial fibrosis thickens the alveolar-capillary membrane, so oxygen transfer slows and PaO2 falls mainly on exercise, when blood spends less time in the capillary (slides 33 and 34). CO2 diffuses about 20 times faster than O2, so a diffusion problem causes hypoxaemia first while PaCO2 stays normal or low.",
    "notes": [
     "A depressed drive would raise his PaCO2, the mirror of alveolar ventilation (slide 30), but his PaCO2 stays normal.",
     "Air trapping is the obstructive pattern of asthma and COPD. Fibrosis is a restrictive disease of the membrane.",
     "",
     "Nothing blocks his haemoglobin. His problem is the thickened membrane, and slide 41 carries most CO2 as bicarbonate, not on plasma proteins."
    ],
    "slides": [
     {
      "src": "files/slides/fa-respiratory/32.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 32
     },
     {
      "src": "files/slides/fa-respiratory/33.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 33
     },
     {
      "src": "files/slides/fa-respiratory/34.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 34
     },
     {
      "src": "files/slides/fa-respiratory/41.webp",
      "lec": "Respiratory function: hypoxaemia and hypercapnia",
      "n": 41
     }
    ],
    "answer": 2
   }
  ],
  "teach": true
 }
]);
