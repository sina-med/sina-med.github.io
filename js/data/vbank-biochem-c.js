/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "biochem-v-equal-tc-tg",
  "subject": "biochem",
  "lecs": [
   "biochem-lipids"
  ],
  "title": "Cholesterol and triglycerides side by side",
  "stem": "A 49-year-old woman is referred because both her total cholesterol and her triglycerides are raised. She has no cardiovascular symptoms, her mother had peripheral artery disease at 40, her BMI is 28 kg/m2 and her examination is normal. Her total cholesterol is 325 mg/dL, her triglycerides 321 mg/dL and her HDL cholesterol 47 mg/dL. Genetic testing shows that both her copies of the apolipoprotein E gene code for the E2 form.",
  "qs": [
   {
    "q": "Which particles most likely build up in her blood, and why?",
    "options": [
     "Chylomicrons, which carry dietary triglycerides from the gut through the lymph",
     "LDL and VLDL, particles the liver releases into the blood from endogenous lipids",
     "VLDL, which carries the endogenous triglycerides the liver makes from glucose",
     "IDL and chylomicron remnants, remnant particles that the liver normally clears"
    ],
    "why": "Cholesterol and triglycerides raised together point to particles that carry both. The Fredrickson table lists type III, dysbetalipoproteinaemia, with IDL and chylomicron remnants raising both triglycerides and cholesterol. The lecture explains that chylomicron remnants are recognised in the liver by the receptor for their B/E apoproteins, and that IDL is processed in the liver by hepatic triglyceride lipase. When the liver fails to clear these remnant particles, they stay in the blood. That the E2 form binds the receptor poorly is beyond the course.",
    "notes": [
     "A chylomicron excess alone is type I, which raises triglycerides only and gives a milky serum. Her cholesterol is raised as much as her triglycerides.",
     "LDL and VLDL together are type IIb, which also raises both fractions. But her variant concerns apoprotein E, and the lecture ties the B/E apoproteins to the liver's recognition of chylomicron remnants, not to LDL and VLDL output.",
     "A VLDL excess alone is type IV, which raises triglycerides only. Her cholesterol is raised as much as her triglycerides.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-lipids/30.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 30
     },
     {
      "src": "files/slides/biochem-lipids/17.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 17
     },
     {
      "src": "files/slides/biochem-lipids/19.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 19
     },
     {
      "src": "files/slides/biochem-lipids/21.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 21
     },
     {
      "src": "files/slides/biochem-lipids/09.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 9
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Dysbetalipoproteinemia: Two cases report and a diagnostic algorithm",
   "j": "Kei A et al. World Journal of Clinical Cases, 2015",
   "pub": "the World Journal of Clinical Cases, 2015",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4391008"
  },
  "dx": "Dysbetalipoproteinaemia, Fredrickson type III, with apoE2/E2 homozygosity. Her lipids improved on diet, rosuvastatin, ezetimibe and fenofibrate, which are beyond the course."
 },
 {
  "id": "biochem-v-fever-low-cholesterol",
  "subject": "biochem",
  "lecs": [
   "biochem-lipids"
  ],
  "title": "Breathless, swollen and a very low cholesterol",
  "stem": "A 53-year-old previously healthy woman has had progressive shortness of breath and generalised body swelling for 4 months, with increased sweating, and fever for the last 3 days. Her heart rate is 101 per minute, she has ankle and abdominal wall oedema, and a pansystolic murmur is heard at the left sternal border. Her total cholesterol is 61 mg/dl, reference 140 to 239, her LDL cholesterol 26 mg/dl and her HDL cholesterol 20 mg/dl. Her TSH is 0.004 µIU/ml, reference 0.4 to 4.0, and her free T4 5.48 ng/dl, reference 0.89 to 1.76.",
  "qs": [
   {
    "q": "How does the course classify her lipid result, and which cause best fits it?",
    "options": [
     "Primary hypocholesterolaemia, of hereditary origin in a healthy adult",
     "Secondary hypocholesterolaemia, caused by severe liver damage",
     "Secondary hypocholesterolaemia, caused by her overactive thyroid",
     "Low cholesterol from a poor diet, as most cholesterol comes from food"
    ],
    "why": "Her total cholesterol of 61 mg/dl is 0.61 g/l, well under the 1.30 g/l that defines hypocholesterolaemia. The lecture names two secondary causes, hyperthyroidism and severe liver damage. A suppressed TSH with a high free T4 shows an overactive thyroid, so hyperthyroidism is the cause that fits. Six months after treatment her total cholesterol was 185 mg/dl.",
    "notes": [
     "Primary forms are hereditary, but she has a clear secondary cause on the lecture's list, a suppressed TSH with a high free T4.",
     "Severe liver damage is on the lecture's list, but nothing here points to it, while her TSH and free T4 show hyperthyroidism.",
     "",
     "The lecture says only one third of cholesterol comes from food and two thirds from hepatic synthesis."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-lipids/29.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 29
     },
     {
      "src": "files/slides/biochem-lipids/26.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 26
     },
     {
      "src": "files/slides/biochem-lipids/07.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 7
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Pulmonary Hypertension and Hypocholesterolemia Secondary to Thyrotoxicosis",
   "j": "Shyamali NLA, Ponnamperuma C. Case Reports in Endocrinology, 2020",
   "pub": "Case Reports in Endocrinology, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7683135/"
  },
  "dx": "Graves thyrotoxicosis with pulmonary hypertension and acquired hypocholesterolaemia. Her lipids returned to normal six months after treatment. The pulmonary hypertension is beyond the course."
 },
 {
  "id": "biochem-v-cloudy-corneas-hdl",
  "subject": "biochem",
  "lecs": [
   "biochem-lipids"
  ],
  "title": "Cloudy corneas in a young woman",
  "stem": "An asymptomatic 34-year-old woman is referred because both corneas have become cloudy, with fine greyish white deposits throughout the corneal stroma that did not clear after a break from her contact lenses. Her urine protein is 30 mg/dl and her haemoglobin 10.8 g/dl. Her fasting total cholesterol is 98 mg/dl, triglycerides 164 mg/dl, HDL cholesterol below 10 mg/dl and LDL cholesterol 68 mg/dl, with apo A1 48 mg/dl, reference 116 to 209. Genetic testing then confirms an inherited defect that explains her lipid profile.",
  "qs": [
   {
    "q": "Which step of lipoprotein handling most likely fails in her?",
    "options": [
     "Breakdown of HDL triglycerides by lipoprotein lipase",
     "Conversion of IDL into LDL by hepatic triglyceride lipase",
     "Uptake of HDL by the liver, where it unloads its cholesterol",
     "Esterification of the free cholesterol that HDL collects"
    ],
    "why": "The lecture explains that HDL captures excess free cholesterol in the blood and LCAT, activated by apo A1, turns it into esterified cholesterol, and that HDL grows as it takes on cholesterol. Without esterification HDL cannot fill up, so her HDL cholesterol is almost absent. Her apo A1 is low too, as a consequence: poorly filled HDL is cleared fast, which is beyond the course. Her corneal deposits and protein in the urine come from unesterified cholesterol building up in tissues, also beyond the course.",
    "notes": [
     "The lecture has lipoprotein lipase degrade the triglycerides of chylomicrons and VLDL, not HDL, and HDL is rich in phospholipids, not triglycerides.",
     "Hepatic lipase turns IDL into LDL, so its failure would leave IDL behind. It does not explain an HDL below 10 mg/dl.",
     "The liver takes up HDL to receive its cholesterol, then HDL returns to the blood. If this step failed, HDL would stay in the blood rather than disappear.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-lipids/21.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 21
     },
     {
      "src": "files/slides/biochem-lipids/09.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 9
     },
     {
      "src": "files/slides/biochem-lipids/11.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 11
     },
     {
      "src": "files/slides/biochem-lipids/16.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 16
     },
     {
      "src": "files/slides/biochem-lipids/17.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 17
     },
     {
      "src": "files/slides/biochem-lipids/26.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 26
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Corneal Clouding in a Young Woman With Low HDL Cholesterol",
   "j": "Koenig LR et al. JACC: Case Reports, 2019",
   "pub": "JACC: Case Reports, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8288582"
  },
  "dx": "Lecithin cholesterol acyl transferase deficiency, confirmed by an LCAT gene variant, c.490C>T. The corneal and kidney involvement is beyond the course."
 },
 {
  "id": "biochem-v-ldl-after-five-years",
  "subject": "biochem",
  "lecs": [
   "biochem-lipids"
  ],
  "title": "An LDL five years into treatment",
  "stem": "A centrally obese 46-year-old man was found to have type 2 diabetes, with a blood pressure of 160/98 mmHg. Five years later, on treatment, his lipid profile shows total cholesterol 5.4 mmol/L, HDL cholesterol 0.9 mmol/L and triglycerides 4.4 mmol/L. His doctor wants to know whether his LDL cholesterol is at target.",
  "qs": [
   {
    "q": "According to the course, how should his LDL cholesterol be obtained, and against which threshold should it be judged?",
    "options": [
     "Measured on an analyser, then judged against a threshold of 2.6 mmol/L",
     "Calculated with Friedewald, then judged against a threshold of 2.6 mmol/L",
     "Calculated with Friedewald, then judged against a threshold of 4 mmol/L",
     "Measured on an analyser, then judged against a threshold of 4 mmol/L"
    ],
    "why": "The Friedewald formula, LDL = TC minus HDL minus TG/2.2 in mmol/l, can be used only when triglycerides are below 4 mmol/l. His are 4.4 mmol/L, so his LDL must be measured on an analyser or estimated with Planella's formula. He has several of the lecture's cardiovascular risk factors: type II diabetes, high blood pressure and an HDL below 1 mmol/l, so his LDL threshold is below 2.6 mmol/l, not 4. The original Friedewald limit, 400 mg/dL or about 4.5 mmol/L, is higher than the course's, which is beyond the course. The report gives an LDL of 2.5 mmol/L, which is exactly what Friedewald gives from his values, so by the course rule it should be confirmed by a direct measurement.",
    "notes": [
     "",
     "The target is right, but his triglycerides of 4.4 mmol/L are above the 4 mmol/l limit the course sets for the Friedewald formula. The original Friedewald limit, 400 mg/dL or about 4.5 mmol/L, is higher, which is beyond the course.",
     "His triglycerides are above the Friedewald limit of 4 mmol/l, and his risk factors set his threshold at 2.6 mmol/l, not 4.",
     "Measuring is right, but he has risk factors, diabetes, high blood pressure and an HDL below 1 mmol/l, so his threshold is 2.6 mmol/l."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-lipids/27.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 27
     },
     {
      "src": "files/slides/biochem-lipids/26.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 26
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Extreme hypercholesterolaemia and hypertriglyceridaemia in a man newly diagnosed with type 2 diabetes mellitus",
   "j": "Saleh A. Australian Journal of General Practice, 2019",
   "pub": "the Australian Journal of General Practice, 2019",
   "u": "https://www1.racgp.org.au/ajgp/2019/january%E2%80%93february/extreme-hypercholesterolaemia"
  },
  "dx": "Extreme hypercholesterolaemia and hypertriglyceridaemia at the diagnosis of type 2 diabetes, with triglycerides of 53.4 mmol/L, which improved on insulin, metformin, fenofibrate and rosuvastatin. At five years the report gives an LDL of 2.5 mmol/L. The drugs are beyond the course."
 },
 {
  "id": "biochem-v-milky-chest-drains",
  "subject": "biochem",
  "lecs": [
   "biochem-lipids"
  ],
  "title": "Milky fluid from both sides of the chest",
  "stem": "An 18-month-old girl develops low blood oxygen and shock after a revision of her tracheostomy with a cartilage graft. Fluid drained from both sides of her chest is milky, and the pleural fluid triglyceride level is 261 mg/dL.",
  "qs": [
   {
    "q": "Which lipoprotein most likely makes this fluid milky, and which route does it normally take?",
    "options": [
     "VLDL, released by the gut into the lymph",
     "VLDL, released by the liver into the blood",
     "Chylomicrons, released by the liver into the blood",
     "Chylomicrons, released by the gut into the lymph"
    ],
    "why": "A lactescent, milky look corresponds to an excess of chylomicrons, while VLDL gives a cloudy, opalescent look. Chylomicrons are made by the intestine after a meal, then released into the lymph and only then into the blood. Lymph rich in chylomicrons leaking into the chest gives this milky pleural fluid. Its link to her airway surgery is beyond the course.",
    "notes": [
     "VLDL gives a cloudy, opalescent look, not a milky one, and it is made mainly by the liver.",
     "This is the right route for VLDL, but VLDL gives a cloudy, opalescent look rather than a milky one.",
     "Chylomicrons are of intestinal origin. The intestine releases them into the lymph first, then into the blood.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-lipids/25.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 25
     },
     {
      "src": "files/slides/biochem-lipids/16.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 16
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "High-volume bilateral chylothorax presenting with hypoxemia and shock in a pediatric patient following tracheostomy revision: a case report",
   "j": "Thatcher AL et al. Journal of Medical Case Reports, 2015",
   "pub": "the Journal of Medical Case Reports, 2015",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4618843"
  },
  "dx": "Massive bilateral chylothorax after cartilage graft tracheoplasty, treated by thoracic duct ligation on postoperative day 12, followed by a medium-chain fatty acid diet, which is beyond the course."
 },
 {
  "id": "biochem-v-lipids-day-two",
  "subject": "biochem",
  "lecs": [
   "biochem-lipids"
  ],
  "title": "A lipid profile on the ward",
  "stem": "A 56-year-old man is admitted with an acute myocardial infarction. On the second day, after a 12 hour fast and 15 minutes of rest, blood is drawn into a dry tube without haemolysis for a lipid profile.",
  "qs": [
   {
    "q": "What should the laboratory advise about this lipid profile?",
    "options": [
     "Accept it, as he had fasted 12 hours and rested before the sample",
     "Repeat it after a 24 hour fast, as 12 hours is too short for lipids",
     "Repeat it on a heparinized tube, as a dry tube distorts the lipid values",
     "Repeat it 3 to 4 months after the infarction, as acute illness alters it"
    ],
    "why": "The lecture asks for the sample to be taken far from an acute condition likely to modify it, such as an infarction, and says to wait 3 to 4 months after a heart attack. His fast, his rest, his tube and the absence of haemolysis all meet the sampling rules, so the timing is the only fault. A profile drawn this early can mislead.",
    "notes": [
     "Fasting and rest are met, but the lecture also asks for sampling far from an acute condition such as an infarction.",
     "The lecture asks for a fast of at least 12 hours, which he had.",
     "The lecture accepts either a dry or a heparinized tube for the lipid profile.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-lipids/24.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 24
     }
    ],
    "answer": 3
   }
  ],
  "teach": true
 },
 {
  "id": "biochem-v-ice-cups-periods",
  "subject": "biochem",
  "lecs": [
   "biochem-iron"
  ],
  "title": "Two super-sized cups of ice a day",
  "stem": "A 36-year-old woman has had unusually heavy periods for 12 months. Every day she drinks and sucks the ice cubes from at least two super-sized cups. Her haemoglobin is 10.2 g/dl, her MCV 68 fl and her ferritin 8 ng/ml.",
  "qs": [
   {
    "q": "What does the course conclude from these results, and is another iron test needed?",
    "options": [
     "Latent iron deficiency, and no further iron marker is needed",
     "Iron deficiency anaemia, but a transferrin saturation is needed to confirm it",
     "Iron deficiency anaemia, and no further iron marker is needed",
     "Latent iron deficiency, but a transferrin saturation is needed to confirm it"
    ],
    "why": "Ferritin is the first-line test, and when it is reduced the course says no other marker of iron metabolism needs to be measured. A ferritin below 30 µg/L with anaemia is enough to diagnose iron deficiency anaemia, and 8 ng/ml is 8 µg/L. Her haemoglobin of 102 g/L is below 120 g/L and her MCV below 80 fl, so she has reached the anaemia phase, not the latent one. Her craving for ice is beyond the course.",
    "notes": [
     "Her haemoglobin of 10.2 g/dl is below the 120 g/L threshold for women, so this is anaemia, not latent deficiency.",
     "The course calls transferrin saturation a poor parameter for diagnosing iron deficiency, and a low ferritin needs no other marker.",
     "",
     "Her haemoglobin is below 120 g/L, so she has anaemia, and the course calls transferrin saturation a poor parameter for diagnosis."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-iron/27.webp",
      "lec": "Iron balance",
      "n": 27
     },
     {
      "src": "files/slides/biochem-iron/26.webp",
      "lec": "Iron balance",
      "n": 26
     },
     {
      "src": "files/slides/biochem-iron/22.webp",
      "lec": "Iron balance",
      "n": 22
     },
     {
      "src": "files/slides/biochem-iron/25.webp",
      "lec": "Iron balance",
      "n": 25
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Pica in iron deficiency: a case series",
   "j": "Khan Y, Tisman G. Journal of Medical Case Reports, 2010",
   "pub": "the Journal of Medical Case Reports, 2010",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2850349"
  },
  "dx": "Iron deficiency anaemia from dysfunctional uterine bleeding, with a craving for ice, called pagophagia, which is beyond the course."
 },
 {
  "id": "biochem-v-bypass-hb-3",
  "subject": "biochem",
  "lecs": [
   "biochem-iron"
  ],
  "title": "A haemoglobin of 3.7 eleven years after surgery",
  "stem": "A 49-year-old woman had a Roux-en-Y gastric bypass 11 years ago and went from 265 lb to 120 lb. For several weeks she has had extreme fatigue, palpitations and lightheadedness. Her haemoglobin is 3.7 g/dl and her ferritin 3 ng/ml, with serum iron 14 mcg/dl, normal 65 to 175, transferrin 404 mg/dl, normal 204 to 360, and transferrin saturation 3%, normal 26 to 42. Upper endoscopy and colonoscopy find no cause for her anaemia.",
  "qs": [
   {
    "q": "Which pair of mechanisms best explains her iron deficiency and her high transferrin?",
    "options": [
     "Food now bypasses her ileum, where iron is absorbed, and rising hepcidin loads more iron onto transferrin",
     "Food now bypasses her duodenum, where iron is absorbed, and rising hepcidin loads more iron onto transferrin",
     "Food now bypasses her duodenum, where iron is absorbed, and her liver makes more transferrin as stores fall",
     "Food now bypasses her ileum, where iron is absorbed, and her liver makes more transferrin as stores fall"
    ],
    "why": "Iron is absorbed in the duodenum, and absorption is favoured by vitamin C in an acid medium. The course lists gastrectomy and small bowel resection among the absorption defects. Transferrin is made by hepatocytes according to stored iron: a fall in reserves increases its synthesis, which explains her transferrin of 404 mg/dl with a ferritin of 3. That a Roux-en-Y bypass carries food past the duodenum is beyond the course.",
    "notes": [
     "The lecture places iron absorption in the duodenum, and low circulating iron reduces hepcidin rather than raising it.",
     "Duodenal absorption is right, but low circulating iron reduces hepcidin. Hepcidin blocks the exit of iron into plasma, and it does not make transferrin.",
     "",
     "Her liver response is right, but the lecture places iron absorption in the duodenum, not the ileum."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-iron/09.webp",
      "lec": "Iron balance",
      "n": 9
     },
     {
      "src": "files/slides/biochem-iron/11.webp",
      "lec": "Iron balance",
      "n": 11
     },
     {
      "src": "files/slides/biochem-iron/23.webp",
      "lec": "Iron balance",
      "n": 23
     },
     {
      "src": "files/slides/biochem-iron/25.webp",
      "lec": "Iron balance",
      "n": 25
     },
     {
      "src": "files/slides/biochem-iron/27.webp",
      "lec": "Iron balance",
      "n": 27
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Living with Hemoglobin of 3.7 After Bariatric Surgery! Follow-up is Key to Preventing Adverse Outcomes",
   "j": "Sagar D, Dharmarajan TS. Cureus, 2014",
   "pub": "Cureus, 2014",
   "u": "https://www.cureus.com/articles/2683-living-with-hemoglobin-of-37-after-bariatric-surgery-follow-up-is-key-to-preventing-adverse-outcomes"
  },
  "dx": "Severe iron deficiency anaemia, presumably from malabsorption of iron after Roux-en-Y gastric bypass. She was transfused and given weekly iron infusions, and her haemoglobin later returned to 13.8 g/dl."
 },
 {
  "id": "biochem-v-flare-ferritin",
  "subject": "biochem",
  "lecs": [
   "biochem-iron"
  ],
  "title": "Anaemia during an arthritis flare",
  "stem": "A 62-year-old woman with rheumatoid arthritis is in an active flare, and her inflammatory markers are raised. Her haemoglobin is 105 g/L with an MCV of 78 fl. Her serum ferritin is 150 µg/L, inside the women's reference of 20 to 200 µg/L. Her doctor wonders whether iron deficiency is adding to her anaemia.",
  "qs": [
   {
    "q": "Why can her ferritin not settle the question, and which test does the course offer instead?",
    "options": [
     "Ferritin swings through the day, so a repeat ferritin drawn early in the morning is used",
     "Inflammation drives ferritin down, so an isolated serum iron is measured to settle it",
     "Ferritin reflects liver iron rather than marrow iron, so a transferrin saturation is used",
     "Her inflammation blurs her iron markers, so a soluble transferrin receptor is measured"
    ],
    "why": "The course asks for the iron profile to be read in its clinical context, including an inflammatory syndrome. It concludes that the soluble transferrin receptor allows the diagnosis of the iron deficiency component of anaemia in inflammatory syndromes, because its level follows marrow activity and rises in iron deficiency. That inflammation raises ferritin is beyond the course.",
    "notes": [
     "The course states that there is no daily, nycthemeric cycle of ferritin, so timing will not change the answer.",
     "The course says an isolated serum iron is of no interest and should be abandoned. Inflammation also raises ferritin rather than lowering it, which is beyond the course.",
     "Ferritin reflects the iron reserves of the liver, spleen and marrow, and the course calls transferrin saturation a poor parameter for diagnosing iron deficiency.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-iron/32.webp",
      "lec": "Iron balance",
      "n": 32
     },
     {
      "src": "files/slides/biochem-iron/21.webp",
      "lec": "Iron balance",
      "n": 21
     },
     {
      "src": "files/slides/biochem-iron/24.webp",
      "lec": "Iron balance",
      "n": 24
     },
     {
      "src": "files/slides/biochem-iron/22.webp",
      "lec": "Iron balance",
      "n": 22
     },
     {
      "src": "files/slides/biochem-iron/27.webp",
      "lec": "Iron balance",
      "n": 27
     },
     {
      "src": "files/slides/biochem-iron/18.webp",
      "lec": "Iron balance",
      "n": 18
     }
    ],
    "answer": 3
   }
  ],
  "teach": true
 },
 {
  "id": "biochem-v-sickle-ferritin-8000",
  "subject": "biochem",
  "lecs": [
   "biochem-iron"
  ],
  "title": "A ferritin of 8000 on routine tests",
  "stem": "A 52-year-old woman with chronic anaemia from sickle cell disease, who has received multiple transfusions, has abnormal results on routine outpatient blood work, with no symptoms. Her serum ferritin is 8000 ng/mL and her bilirubin 16.8 mg/dL. MRCP shows no obstruction but a diffusely decreased liver signal, and a liver biopsy shows marked fibrosis with 4+ iron deposits on Prussian blue staining.",
  "qs": [
   {
    "q": "Repeated transfusions are a source of her iron overload. Why does the iron they bring build up in her body?",
    "options": [
     "Each transfusion raises her hepcidin, which makes her duodenum absorb more of her dietary iron",
     "Macrophages destroy the transfused cells and store their iron, while little of it leaves the body",
     "Her destroyed red cells release their iron into the urine, and her kidneys then reabsorb it",
     "Her hepatocytes make more transferrin with each transfusion, which holds the extra iron in her plasma"
    ],
    "why": "The course lists repeated transfusions that attempt to correct anaemia among the causes of secondary iron overload. When red cells age, macrophages destroy them, and the iron of their haemoglobin is stored as ferritin and haemosiderin or carried by transferrin back to the marrow. Iron leaves the body only in small amounts, through urine, gut and skin desquamation and bleeding, so iron given in transfused blood accumulates. Her Prussian blue stain shows it stored in her liver.",
    "notes": [
     "Hepcidin induced by excess iron blocks its exit from intestinal cells, so absorption falls, and the excess is lost in the stools.",
     "",
     "The urine is one of the routes by which a little iron is eliminated. The course describes no renal reabsorption of iron.",
     "Transferrin synthesis by the hepatocyte falls when iron stores are overloaded."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-iron/31.webp",
      "lec": "Iron balance",
      "n": 31
     },
     {
      "src": "files/slides/biochem-iron/06.webp",
      "lec": "Iron balance",
      "n": 6
     },
     {
      "src": "files/slides/biochem-iron/11.webp",
      "lec": "Iron balance",
      "n": 11
     },
     {
      "src": "files/slides/biochem-iron/23.webp",
      "lec": "Iron balance",
      "n": 23
     },
     {
      "src": "files/slides/biochem-iron/14.webp",
      "lec": "Iron balance",
      "n": 14
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "An unfortunate case of acquired hemochromatosis: a case report review of the clinical presentation, diagnosis, management, and prognosis",
   "j": "Tariq A et al. International Medical Case Reports Journal, 2016",
   "pub": "the International Medical Case Reports Journal, 2016",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5153297/"
  },
  "dx": "Secondary haemochromatosis with liver fibrosis, from sickle cell disease and multiple transfusions. Despite deferasirox and phlebotomies she later developed cirrhosis with renal, pulmonary and cardiac failure and died. Chelation is beyond the course."
 },
 {
  "id": "biochem-v-heart-ef-ten",
  "subject": "biochem",
  "lecs": [
   "biochem-iron"
  ],
  "title": "Heart failure and diabetes at thirty-one",
  "stem": "A 31-year-old man was found to have iron overload about four months ago, with a ferritin of 2541 μg/L, reference 30 to 500, and a transferrin saturation of 90%, reference 10 to 45. While awaiting treatment he developed diabetes, with an HbA1c of 15% and a C-peptide of 0.07 nmol/L, reference 0.30 to 2.30. He now has shortness of breath, extreme lethargy and abdominal pain, and is hypotensive and tachycardic with a tanned complexion. Echocardiography shows a left ventricular ejection fraction of 5 to 10%.",
  "qs": [
   {
    "q": "Why have his heart and pancreas taken up so much iron?",
    "options": [
     "Excess hepcidin traps iron inside their resident macrophages instead of releasing it to plasma",
     "Their cells carry the most transferrin receptors, so transferrin delivers its iron there first",
     "With transferrin almost saturated, iron circulates unbound and these organs take it up avidly",
     "Haemosiderin made in his liver is released into the plasma and then settles in these organs"
    ],
    "why": "His transferrin saturation of 90% is very high. The course explains that low hepcidin raises transferrin saturation and lets iron appear that is not bound to transferrin. Iron not bound to transferrin is avidly absorbed by the liver, heart and pancreas, the target organs of systemic iron overload. This fits his heart failure and his diabetes, both listed among the signs of haemochromatosis.",
    "notes": [
     "The course links haemochromatosis to low hepcidin, which lets iron leave enterocytes and macrophages into the plasma.",
     "All cells carry transferrin receptors, but erythroblasts are the richest in them, not heart or pancreas cells.",
     "",
     "Haemosiderin is a stable reserve that releases its iron only very slowly. It stays in macrophages and hepatocytes."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-iron/30.webp",
      "lec": "Iron balance",
      "n": 30
     },
     {
      "src": "files/slides/biochem-iron/29.webp",
      "lec": "Iron balance",
      "n": 29
     },
     {
      "src": "files/slides/biochem-iron/12.webp",
      "lec": "Iron balance",
      "n": 12
     },
     {
      "src": "files/slides/biochem-iron/14.webp",
      "lec": "Iron balance",
      "n": 14
     },
     {
      "src": "files/slides/biochem-iron/23.webp",
      "lec": "Iron balance",
      "n": 23
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Reversal of end-stage heart failure in juvenile hemochromatosis with iron chelation therapy: a case report",
   "j": "Cooray SD et al. Journal of Medical Case Reports, 2018",
   "pub": "the Journal of Medical Case Reports, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5787235"
  },
  "dx": "Juvenile haemochromatosis from a homozygous HJV mutation, with end-stage iron cardiomyopathy that reversed after chelation with desferrioxamine. The HJV gene and chelation are beyond the course."
 },
 {
  "id": "biochem-v-ferritin-phlebotomy",
  "subject": "biochem",
  "lecs": [
   "biochem-iron"
  ],
  "title": "Phlebotomy for a high ferritin",
  "stem": "A 61-year-old man is investigated for raised transaminases. His ferritin is 1,372 ug/L, and genetic testing shows he is heterozygous for the H63D variant of the HFE gene. He is referred with a presumed diagnosis of haemochromatosis, and phlebotomies are started, first monthly and then weekly.",
  "qs": [
   {
    "q": "According to the course, which result was needed before haemochromatosis could be confirmed?",
    "options": [
     "A serum iron above its reference value, measured on an empty stomach",
     "A transferrin saturation above 45% alongside the raised ferritin",
     "A raised soluble transferrin receptor, showing iron entering the marrow",
     "A repeat ferritin drawn in the morning, to remove its daily variation"
    ],
    "why": "The course states that an isolated high ferritin cannot be used to diagnose iron overload, though it is useful for monitoring treatment. Haemochromatosis is confirmed by a transferrin saturation above 45% together with a ferritin above 300 µg/L in men. His HFE result does not settle it either: primary haemochromatosis is autosomal recessive, so a single H63D copy does not confirm it, and the biological confirmation the course gives is the saturation with the ferritin. Liver disease is one of the contexts the course asks you to consider. At a second opinion his saturation was 9% and liver MRI showed no iron overload.",
    "notes": [
     "The course says an isolated serum iron is of no interest and should be abandoned for transferrin saturation.",
     "",
     "The soluble transferrin receptor rises in iron deficiency and helps in inflammation. It does not confirm overload.",
     "The course states that there is no daily, nycthemeric cycle of ferritin."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-iron/31.webp",
      "lec": "Iron balance",
      "n": 31
     },
     {
      "src": "files/slides/biochem-iron/29.webp",
      "lec": "Iron balance",
      "n": 29
     },
     {
      "src": "files/slides/biochem-iron/30.webp",
      "lec": "Iron balance",
      "n": 30
     },
     {
      "src": "files/slides/biochem-iron/32.webp",
      "lec": "Iron balance",
      "n": 32
     },
     {
      "src": "files/slides/biochem-iron/24.webp",
      "lec": "Iron balance",
      "n": 24
     },
     {
      "src": "files/slides/biochem-iron/18.webp",
      "lec": "Iron balance",
      "n": 18
     },
     {
      "src": "files/slides/biochem-iron/22.webp",
      "lec": "Iron balance",
      "n": 22
     },
     {
      "src": "files/slides/biochem-iron/21.webp",
      "lec": "Iron balance",
      "n": 21
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Hereditary Hyperferritinemia-Cataract Syndrome in 3 Generations of a Family in East Tennessee",
   "j": "Worth HA et al. Case Reports in Hematology, 2020",
   "pub": "Case Reports in Hematology, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7271056"
  },
  "dx": "Hereditary hyperferritinaemia cataract syndrome, with early cataracts in three generations and a high ferritin without iron overload. The phlebotomies left him with a microcytic anaemia and were stopped. The syndrome is beyond the course."
 },
 {
  "id": "biochem-v-turbid-sodium-118",
  "subject": "biochem",
  "lecs": [
   "biochem-water"
  ],
  "title": "A low sodium at a diabetes check-up",
  "stem": "A 15-year-old girl with poorly controlled type 2 diabetes, fatty liver and metabolic syndrome attends her diabetes clinic for a routine check-up and reports right-sided abdominal pain and constipation. Her capillary sample looks clogged with severely turbid content. That day her sodium is 116 mmol/L, her glucose 22.1 mmol/L and her measured osmolality 303 mmol/kg.",
  "qs": [
   {
    "q": "Which explanation best fits her sodium result?",
    "options": [
     "A false low sodium, caused by the large amount of fat in her sample",
     "A false low sodium, caused by haemolysis during a difficult sample",
     "A true low sodium, from sodium lost through her gut or her kidneys",
     "A true low sodium, from water held back by an excess of ADH"
    ],
    "why": "Natraemia normally reflects osmolality, yet her measured osmolality is not low, so a sodium of 116 does not fit a real fall. The authors put the slight rise in her osmolality down to her high glucose and mild ketonaemia. The lecture lists hypertriglyceridaemia, with a lactescent serum, among the interferences that can give a false hyponatraemia, and her triglycerides were 100.1 mmol/L. On admission a direct electrode on the blood gas analyser read 134 mmol/L. How the fat causes the error is beyond the course.",
    "notes": [
     "",
     "The lecture links haemolysis to the release of potassium from cells, not to a false low sodium.",
     "Real sodium losses lower plasma osmolality, and hers is not low.",
     "ADH excess dilutes the plasma, which would lower her osmolality. Hers is 303 mmol/kg."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-water/19.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 19
     },
     {
      "src": "files/slides/biochem-water/27.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 27
     },
     {
      "src": "files/slides/biochem-water/21.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 21
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Case report: An index of suspicion in hyponatraemia",
   "j": "Barkhuizen M et al. Biochemia Medica, 2019",
   "pub": "Biochemia Medica, 2019",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6294159/"
  },
  "dx": "Pseudohyponatraemia from severe hypertriglyceridaemia, triglycerides 100.1 mmol/L, in uncontrolled type 2 diabetes with mild diabetic ketoacidosis."
 },
 {
  "id": "biochem-v-sodium-100-lung",
  "subject": "biochem",
  "lecs": [
   "biochem-water"
  ],
  "title": "Headaches and a sodium of 100",
  "stem": "A 54-year-old woman has had 3 weeks of dizziness, vertigo and headaches, with nausea and vomiting. Her blood pressure is 153/86 mmHg. Her serum sodium is 100 meq/L, reference 135 to 145, and her plasma osmolarity is low. She is found to have a small cell lung carcinoma that secretes ADH inappropriately.",
  "qs": [
   {
    "q": "Which hydration disorder does this cause, and how?",
    "options": [
     "Extracellular hyperhydration, as retained sodium holds water outside the cells",
     "Intracellular hyperhydration, as water moves into cells from the diluted plasma",
     "Intracellular dehydration, as the diluted plasma draws water out of the cells",
     "Extracellular dehydration, as vomiting removes isotonic fluid from her plasma"
    ],
    "why": "ADH acts by reabsorbing water alone, and its hypersecretion lowers the kidney's capacity to excrete pure water, which the lecture lists as a water cause of hyponatraemia. The retained water dilutes the sodium and lowers plasma osmolarity, and water moves by osmosis toward the more concentrated medium, here the cells. This is intracellular hyperhydration by dilution of sodium.",
    "notes": [
     "Extracellular hyperhydration comes from increased sodium in extracellular fluid, as in heart failure. ADH retains water alone, and her sodium is diluted.",
     "",
     "Water moves from the less concentrated to the more concentrated medium, so diluted plasma sends water into cells, not out of them.",
     "Loss of isotonic fluid would not drop her sodium to 100 meq/L. Her low sodium and low osmolarity point to retained water."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-water/21.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 21
     },
     {
      "src": "files/slides/biochem-water/30.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 30
     },
     {
      "src": "files/slides/biochem-water/14.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 14
     },
     {
      "src": "files/slides/biochem-water/17.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 17
     },
     {
      "src": "files/slides/biochem-water/29.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 29
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "SIADH and Lung Small Cell Carcinoma: A Clinical Case",
   "j": "Oliveira N et al. Cureus, 2025",
   "pub": "Cureus, 2025",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12718518/"
  },
  "dx": "Paraneoplastic syndrome of inappropriate ADH secretion due to small cell lung carcinoma."
 },
 {
  "id": "biochem-v-soy-sauce",
  "subject": "biochem",
  "lecs": [
   "biochem-water"
  ],
  "title": "Convulsions after a bottle of seasoning",
  "stem": "A 40-year-old woman with schizophrenia was found with reduced consciousness, began having tonic-clonic convulsions before arrival and is still convulsing in the emergency department. Her family says she might have drunk 500 mL of triple-strength seasoning soy sauce. Her serum sodium is 183 mEq/L and her serum osmolality 363 mOsm.",
  "qs": [
   {
    "q": "How does the course classify her sodium disorder, and which way does her body water move?",
    "options": [
     "Water lost in excess of sodium, pushing water into her cells",
     "Sodium gained in excess of water, drawing water out of her cells",
     "Sodium gained in excess of water, pushing water into her cells",
     "Water lost in excess of sodium, drawing water out of her cells"
    ],
    "why": "The lecture lists a high sodium intake, more than water, as the electrolyte cause of hypernatraemia, with hypertonic serum as its example. Soy sauce is a concentrated salt solution. Her plasma becomes hypertonic, and water moves from the less concentrated to the more concentrated medium, so it leaves her cells. Her brain CT on day 1 showed brain shrinkage.",
    "notes": [
     "Her story is one of salt intake, and hypertonic plasma draws water out of cells rather than into them.",
     "",
     "The cause is right, but water moves toward the more concentrated medium, here her plasma, so it leaves her cells.",
     "Water loss does cause hypernatraemia, but her story is one of salt intake. The direction of water flow is right."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-water/21.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 21
     },
     {
      "src": "files/slides/biochem-water/14.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 14
     },
     {
      "src": "files/slides/biochem-water/27.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 27
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Fatal acute hypernatremia resulting from a massive intake of seasoning soy sauce",
   "j": "Sakamoto A et al. Acute Medicine & Surgery, 2020",
   "pub": "Acute Medicine & Surgery, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7438811"
  },
  "dx": "Fatal acute hypernatraemia from a massive intake of seasoning soy sauce. Brain CT showed brain shrinkage on day 1 and diffuse oedema on day 3, brain death was diagnosed on day 4 and she died on day 8."
 },
 {
  "id": "biochem-v-glucose-1070",
  "subject": "biochem",
  "lecs": [
   "biochem-water"
  ],
  "title": "A very high glucose at ten",
  "stem": "A 10-year-old girl with no past history and no family history of diabetes has fatigue, with a fruity breath odour and lethargy. Her sodium is 159 mmol/L, potassium 4.5 mmol/L, chloride 115 mmol/L and glucose 1070 mg/dL, with an osmolality of 418 mOsm/kg.",
  "qs": [
   {
    "q": "Which mechanism does the course offer for her high sodium?",
    "options": [
     "Water drawn into her cells by her high glucose, concentrating the sodium in her plasma",
     "Water lost through her kidneys, as her very high glucose drives a large urine output",
     "Sodium gained beyond water, as her high glucose makes her kidneys hold back sodium",
     "Sodium and water held back by aldosterone, as her glucose lowers her blood volume"
    ],
    "why": "Among the water causes of hypernatraemia, the lecture lists water loss of renal origin, with hyperglycaemia as one example. Her glucose of 1070 mg/dL is very high, and her kidneys are losing water. How glucose in the urine drags water out with it is beyond the course. Glucose itself also counts in the calculated osmolality, alongside sodium and urea, which helps explain her osmolality of 418.",
    "notes": [
     "Water moves from the less concentrated medium to the more concentrated one. Glucose counts in plasma osmolality, so her high glucose pulls water out of her cells, not into them.",
     "",
     "The electrolyte cause of hypernatraemia in the lecture is a high sodium intake beyond water, as with hypertonic serum. The lecture lists hyperglycaemia among the renal losses of water, not as a cause of sodium retention.",
     "Aldosterone reabsorbs water and sodium together to restore blood volume. That does not concentrate the plasma like this."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-water/21.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 21
     },
     {
      "src": "files/slides/biochem-water/27.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 27
     },
     {
      "src": "files/slides/biochem-water/17.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 17
     },
     {
      "src": "files/slides/biochem-water/14.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 14
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Severe Hypernatremia in Combined Diabetic Ketoacidosis and Hyperglycemic Hyperosmolar State: A Case Report of Two Japanese Children",
   "j": "Shima S et al. Cureus, 2020",
   "pub": "Cureus, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7485990"
  },
  "dx": "New type 1 diabetes presenting with combined diabetic ketoacidosis and hyperglycaemic hyperosmolar state, with severe hypernatraemia. The ketoacidosis is beyond this question."
 },
 {
  "id": "biochem-v-swollen-ankles-cirrhosis",
  "subject": "biochem",
  "lecs": [
   "biochem-water"
  ],
  "title": "Swollen ankles and a heavier man",
  "stem": "A 58-year-old man with hepatic cirrhosis has swollen ankles and a distended abdomen, and his weight has risen quickly over two weeks. His natraemia is 138 mmol/L, and his plasma proteins are low.",
  "qs": [
   {
    "q": "Which hydration disorder does he have, and which Starling force best explains the fluid in his tissues?",
    "options": [
     "Extracellular hyperhydration, with less water drawn back by a low oncotic pressure",
     "Intracellular hyperhydration, with less water pushed out by a low hydrostatic pressure",
     "Extracellular hyperhydration, with less water pushed out by a low hydrostatic pressure",
     "Intracellular hyperhydration, with less water drawn back by a low oncotic pressure"
    ],
    "why": "The lecture lists hepatic cirrhosis among the causes of extracellular hyperhydration, which shows as oedema, and a rapid weight change suggests water retention. By Starling's law, plasma proteins create the oncotic pressure that draws water back from the interstitium at the venous end of the capillary. With low plasma proteins, less water returns, and it stays in his tissues.",
    "notes": [
     "",
     "His sodium is normal, so his cells are not overloaded, and a low hydrostatic pressure would push less water into the tissues.",
     "Hydrostatic pressure pushes water out at the arterial end, so a lower value would reduce, not cause, his oedema.",
     "Intracellular hyperhydration comes with a drop in plasma osmolarity and a low sodium. His sodium of 138 mmol/L is normal."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-water/30.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 30
     },
     {
      "src": "files/slides/biochem-water/15.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 15
     },
     {
      "src": "files/slides/biochem-water/16.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 16
     },
     {
      "src": "files/slides/biochem-water/05.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 5
     },
     {
      "src": "files/slides/biochem-water/20.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 20
     }
    ],
    "answer": 0
   }
  ],
  "teach": true
 },
 {
  "id": "biochem-v-sunken-eyes-diarrhoea",
  "subject": "biochem",
  "lecs": [
   "biochem-water"
  ],
  "title": "Three weeks of watery stools in a toddler",
  "stem": "A 14-month-old girl has had three weeks of watery, non-bloody diarrhoea, and she is lethargic, with sunken eyes and dry mucous membranes. At the regional hospital her plasma sodium is 138 mmol/L, reference 136 to 145, and her urea of 11.8 mmol/L and creatinine of 50.4 µmol/L are both raised.",
  "qs": [
   {
    "q": "How does the course classify her hydration disorder, and what has she lost?",
    "options": [
     "Intracellular dehydration, from a loss of water and sodium together",
     "Extracellular dehydration, from a loss of water in excess of sodium",
     "Intracellular dehydration, from a loss of water in excess of sodium",
     "Extracellular dehydration, from a loss of water and sodium together"
    ],
    "why": "Diarrhoea is the lecture's example of extracellular dehydration of digestive origin, a loss of isotonic fluid, water and sodium together. Because water and sodium leave together, her sodium stays within its range of 136 to 145, while her sunken eyes, dry mucosa and raised urea show the lost volume. The lecture also lists intestinal water loss among the causes of hypernatraemia, but a loss of water in excess of sodium would have raised her sodium.",
    "notes": [
     "A loss of water and sodium together is a loss of isotonic fluid, which the lecture classes as extracellular dehydration. Intracellular dehydration comes from a water deficit in the plasma.",
     "The lecture links extracellular dehydration to a loss of isotonic fluid. A loss of water in excess of sodium causes hypernatraemia, and her sodium of 138 mmol/L is normal.",
     "A water deficit in the plasma does give intracellular dehydration, but it raises sodium, and her sodium of 138 mmol/L is normal. Her loss is of isotonic fluid.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-water/29.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 29
     },
     {
      "src": "files/slides/biochem-water/30.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 30
     },
     {
      "src": "files/slides/biochem-water/21.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 21
     },
     {
      "src": "files/slides/biochem-water/20.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 20
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "An unusual case of neuroblastoma presenting with prolonged watery diarrhea in a pediatric patient",
   "j": "Claeyssens C et al. Biochemia Medica, 2025",
   "pub": "Biochemia Medica, 2025",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12161515"
  },
  "dx": "A VIP-secreting ganglioneuroblastoma of the right adrenal gland causing watery diarrhoea with hypokalaemia and metabolic acidosis. The diarrhoea and hypokalaemia resolved after surgical resection. The tumour and its hormone are beyond the course."
 },
 {
  "id": "biochem-v-metformin-gap",
  "subject": "biochem",
  "lecs": [
   "biochem-acid-base"
  ],
  "title": "Confused nine days after a stomach upset",
  "stem": "A 71-year-old woman with type 2 diabetes treated with metformin, hypertension and coronary artery disease is brought in with altered mental status. Nine days earlier she had nausea, vomiting, diarrhoea and abdominal pain. Her pH is 6.85 with a pCO2 of 35 mm Hg. Her sodium is 142 mEq/L, potassium 3.6 mEq/L, chloride 87 mEq/L and total CO2, taken as her bicarbonate, 8 mEq/L, and her creatinine 3.0 mg/dL.",
  "qs": [
   {
    "q": "Using the course formula, what is her anion gap, and what does it point to?",
    "options": [
     "About 51 meq/L, pointing to bicarbonate lost and replaced by chloride",
     "About 13 meq/L, pointing to bicarbonate lost and replaced by chloride",
     "About 51 meq/L, pointing to unmeasured acid anions such as lactate",
     "About 13 meq/L, pointing to unmeasured acid anions such as lactate"
    ],
    "why": "The course formula is anion gap = (Na+ + K+) minus (Cl- + HCO3-). The slide gives 12 plus or minus 2 meq/L, and about 16 is the usual normal when potassium is included. Hers is 142 + 3.6 = 145.6, minus 87 + 8 = 95, which gives 50.6 meq/L, far above either value and a sign of unmeasured anions. The course lists lactate, normally 1 to 2 mmol/L, and ketone bodies to look for them. Her lactate was 30.5 mmol/L. The report, which leaves potassium out of the formula, gives 47.",
    "notes": [
     "The value is right, but a raised gap means unmeasured anions. Her chloride is low at 87 mEq/L, not raised to replace bicarbonate.",
     "The formula gives about 51 meq/L, and her chloride is low, so this is not a chloride-for-bicarbonate exchange.",
     "",
     "Adding her sodium and potassium and subtracting her chloride and bicarbonate gives about 51, not 13."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-acid-base/24.webp",
      "lec": "Acid-base balance",
      "n": 24
     },
     {
      "src": "files/slides/biochem-acid-base/25.webp",
      "lec": "Acid-base balance",
      "n": 25
     },
     {
      "src": "files/slides/biochem-acid-base/23.webp",
      "lec": "Acid-base balance",
      "n": 23
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Metformin-induced lactic acidosis with emphasis on the anion gap",
   "j": "Blough B et al. Proceedings (Baylor University Medical Center), 2015",
   "pub": "Proceedings (Baylor University Medical Center), 2015",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4264704"
  },
  "dx": "Severe metformin-associated lactic acidosis with a high anion gap, from metformin accumulating in acute kidney injury, with shock. Life-sustaining therapy was withdrawn on day 6. Metformin toxicity is beyond the course."
 },
 {
  "id": "biochem-v-toddler-chloride-119",
  "subject": "biochem",
  "lecs": [
   "biochem-acid-base"
  ],
  "title": "Three weeks of diarrhoea at fourteen months",
  "stem": "A 14-month-old girl with three weeks of watery diarrhoea is admitted to a referral hospital. Her venous blood gas shows a pH of 7.29, reference 7.35 to 7.43, a pCO2 of 3.53 kPa and a bicarbonate of 12.6 mmol/L, reference 22.0 to 29.0. Her sodium is 142 mmol/L, potassium 3.4 mmol/L, chloride 119 mmol/L, reference 98 to 106, and lactate 1.0 mmol/L.",
  "qs": [
   {
    "q": "Which disorder is this, and what does her anion gap show?",
    "options": [
     "Metabolic acidosis with a normal anion gap, chloride having replaced the lost bicarbonate",
     "Respiratory alkalosis with a normal anion gap, her low pCO2 being the primary change",
     "Mixed acidosis with a raised anion gap, her pCO2 and her bicarbonate both being abnormal",
     "Metabolic acidosis with a raised anion gap, acid anions having replaced the lost bicarbonate"
    ],
    "why": "Her pH is low with a primary fall in bicarbonate, so this is a metabolic acidosis, and her low pCO2 is the expected respiratory response. With the course formula her anion gap is 142 + 3.4 = 145.4, minus 119 + 12.6 = 131.6, which gives 13.8 meq/L, not raised whether you take the slide's 12 plus or minus 2 or the usual 16 for a formula that includes potassium. Chloride varies in the opposite direction to bicarbonate, and her high chloride has taken the place of the bicarbonate lost in her stools.",
    "notes": [
     "",
     "Her pH of 7.29 is acid, so the low pCO2 is a response to a metabolic acidosis, not the primary change.",
     "Mixed acidosis needs a raised pCO2 with a low bicarbonate. Her pCO2 of 3.53 kPa is low, and her gap is normal.",
     "Her anion gap is 13.8 meq/L, which is normal, and her lactate of 1.0 mmol/L is normal too."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-acid-base/25.webp",
      "lec": "Acid-base balance",
      "n": 25
     },
     {
      "src": "files/slides/biochem-acid-base/24.webp",
      "lec": "Acid-base balance",
      "n": 24
     },
     {
      "src": "files/slides/biochem-acid-base/13.webp",
      "lec": "Acid-base balance",
      "n": 13
     },
     {
      "src": "files/slides/biochem-water/25.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 25
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "An unusual case of neuroblastoma presenting with prolonged watery diarrhea in a pediatric patient",
   "j": "Claeyssens C et al. Biochemia Medica, 2025",
   "pub": "Biochemia Medica, 2025",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12161515"
  },
  "dx": "A VIP-secreting ganglioneuroblastoma of the right adrenal gland causing watery diarrhoea with hypokalaemia and a normal anion gap metabolic acidosis. Symptoms resolved after surgical resection. The tumour and its hormone are beyond the course."
 },
 {
  "id": "biochem-v-hand-spasm-recovery",
  "subject": "biochem",
  "lecs": [
   "biochem-acid-base"
  ],
  "title": "Painful hands after a hernia repair",
  "stem": "A 30-year-old man with asthma for 10 years, treated with salbutamol and beclomethasone, becomes anxious and breathless under spinal anaesthesia for a hernia repair, with tingling of his hands and face. In recovery he develops painful spasm of both hands, with restlessness, tachycardia and tachypnoea. A venous blood gas shows pH 7.57, pCO2 16 mmHg and HCO3- 14.7 mEq/L.",
  "qs": [
   {
    "q": "How does the course read this blood gas?",
    "options": [
     "Respiratory alkalosis, with the low HCO3- as a second disorder in a mixed alkalosis",
     "Respiratory alkalosis, with the low HCO3- as a compensating response",
     "Metabolic acidosis, with the low pCO2 as a second disorder in a mixed acidosis",
     "Metabolic acidosis, with the low pCO2 as a compensating response"
    ],
    "why": "His pH of 7.57 is above 7.42 and his pCO2 of 16 mmHg is far below 36, so the primary disorder is a respiratory alkalosis. The course table gives a fall in HCO3- as the compensating response, which fits his 14.7 mEq/L. A renal fall this large takes time, and the authors read his gas as anxiety on top of chronic hyperventilation, so his kidneys had already been compensating before this episode. Mixed alkalosis needs a low pCO2 with a high HCO3-. The course also asks for an arterial sample, so a venous gas is only an approximation.",
    "notes": [
     "Mixed alkalosis combines a low pCO2 with a high HCO3-. His HCO3- is low, as expected when the kidneys compensate for a lasting hyperventilation.",
     "",
     "His pH is alkaline, and mixed acidosis combines a high pCO2 with a low HCO3-.",
     "His pH of 7.57 is alkaline, and a metabolic acidosis lowers pH below 7.38."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-acid-base/25.webp",
      "lec": "Acid-base balance",
      "n": 25
     },
     {
      "src": "files/slides/biochem-acid-base/15.webp",
      "lec": "Acid-base balance",
      "n": 15
     },
     {
      "src": "files/slides/biochem-acid-base/23.webp",
      "lec": "Acid-base balance",
      "n": 23
     },
     {
      "src": "files/slides/biochem-acid-base/21.webp",
      "lec": "Acid-base balance",
      "n": 21
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Cramps and tingling: A diagnostic conundrum",
   "j": "Parasa M et al. Anesthesia, Essays and Researches, 2014",
   "pub": "Anesthesia, Essays and Researches, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4173627"
  },
  "dx": "Hyperventilation-induced tetany with respiratory alkalosis, hypocalcaemia and hypokalaemia, attributed to anxiety on top of chronic hyperventilation and beta-2 agonist effects. His symptoms resolved with intravenous calcium, potassium and midazolam."
 },
 {
  "id": "biochem-v-bmi-81-gas",
  "subject": "biochem",
  "lecs": [
   "biochem-acid-base"
  ],
  "title": "Drowsy and breathless at a BMI of 81",
  "stem": "A 39-year-old man with a BMI of 81.1 kg/m2 comes to the emergency department with respiratory distress, altered consciousness and an inability to move by himself. On 15 L/min of oxygen his arterial blood gas shows pH 7.103, PaCO2 125 mmHg, PaO2 80.0 mmHg and HCO3- 37.3 mmol/L. His sodium is 141 mEq/L, potassium 5.6 mEq/L and chloride 98 mEq/L.",
  "qs": [
   {
    "q": "Which disorder does this gas show, and what is his raised HCO3-?",
    "options": [
     "Metabolic acidosis, with PaCO2 raised as his breathing muscles tire",
     "Mixed acidosis, with PaCO2 and HCO3- both pulling his pH down",
     "Metabolic alkalosis, with PaCO2 raised by hypoventilation in compensation",
     "Respiratory acidosis, with HCO3- raised by the kidneys in compensation"
    ],
    "why": "His pH of 7.103 is below 7.38 and his PaCO2 of 125 mmHg is far above 42, so the primary disorder is a respiratory acidosis. The compensating response is a rise in HCO3-, which comes from the kidneys, whose action is delayed but more effective and long-lasting. Even so, his HCO3- has not kept pace with his CO2: by the course equation, 6.1 + log of 37.3 over 0.03 x 125 gives a pH near 7.10.",
    "notes": [
     "A metabolic acidosis lowers HCO3- below 22 mmol/l. His is 37.3 mmol/L.",
     "Mixed acidosis combines a high PaCO2 with a low HCO3-. His HCO3- is high.",
     "A metabolic alkalosis raises pH above 7.42. His pH of 7.103 is acid.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-acid-base/25.webp",
      "lec": "Acid-base balance",
      "n": 25
     },
     {
      "src": "files/slides/biochem-acid-base/15.webp",
      "lec": "Acid-base balance",
      "n": 15
     },
     {
      "src": "files/slides/biochem-acid-base/10.webp",
      "lec": "Acid-base balance",
      "n": 10
     },
     {
      "src": "files/slides/biochem-acid-base/23.webp",
      "lec": "Acid-base balance",
      "n": 23
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Management of Obesity Hypoventilation Syndrome in Extreme Obesity: A Case Study",
   "j": "Miyoshi Y et al. American Journal of Case Reports, 2024",
   "pub": "the American Journal of Case Reports, 2024",
   "u": "https://amjcaserep.com/abstract/full/idArt/945112"
  },
  "dx": "Decompensated obesity hypoventilation syndrome, with pneumonia and congestive heart failure contributing, managed with intubation and mechanical ventilation in intensive care."
 },
 {
  "id": "biochem-v-urosepsis-gas",
  "subject": "biochem",
  "lecs": [
   "biochem-acid-base"
  ],
  "title": "Anuric with urosepsis",
  "stem": "A 68-year-old patient with rheumatoid arthritis and diabetes is admitted to intensive care with urosepsis and acute renal failure, hypotensive and anuric, with bradycardia and high T waves. The blood gas shows pH 6.792, pCO2 6.02 kPa and HCO3- 6.5 mmol/L, with a lactate of 10.4 mmol/L and a potassium of 7.7 mmol/L.",
  "qs": [
   {
    "q": "How does the course classify this acid-base disorder?",
    "options": [
     "Metabolic acidosis with full respiratory compensation, as the pCO2 is normal",
     "Mixed acidosis, as the pCO2 is raised while the HCO3- is low",
     "Respiratory acidosis with renal compensation, as the HCO3- has fallen",
     "Metabolic acidosis with respiratory compensation, as the pCO2 has risen"
    ],
    "why": "A pH of 6.792 is profoundly acid with a HCO3- of 6.5 mmol/L, a metabolic acidosis. Compensation for a metabolic acidosis lowers the pCO2, but this pCO2 of 6.02 kPa is above the 5.46 kPa limit. The course table defines mixed acidosis as a raised pCO2 with a low HCO3-, so both components are pushing the pH down.",
    "notes": [
     "The course limit is 5.46 kPa, or 42 mmHg, so 6.02 kPa is raised, not normal.",
     "",
     "Renal compensation for a respiratory acidosis raises HCO3-. Here it has fallen.",
     "Respiratory compensation for a metabolic acidosis is hyperventilation, which lowers the pCO2."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-acid-base/25.webp",
      "lec": "Acid-base balance",
      "n": 25
     },
     {
      "src": "files/slides/biochem-acid-base/13.webp",
      "lec": "Acid-base balance",
      "n": 13
     },
     {
      "src": "files/slides/biochem-acid-base/23.webp",
      "lec": "Acid-base balance",
      "n": 23
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Successful Outcomes of Critically Ill Patients with Extreme Metabolic Acidosis Treated with Structured Approach: Case Series",
   "j": "Dragic S et al. Clinical Medicine Insights: Case Reports, 2021",
   "pub": "Clinical Medicine Insights: Case Reports, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8239986"
  },
  "dx": "Urosepsis with acute renal failure, extreme acidosis and hyperkalaemia, the second patient of a series of three. The patient survived. The treatment is beyond the course."
 },
 {
  "id": "biochem-v-cold-water-ph",
  "subject": "biochem",
  "lecs": [
   "biochem-acid-base"
  ],
  "title": "A blood gas after cold water",
  "stem": "A 45-year-old man is pulled from cold water with a core temperature of 32°C. An arterial sample is drawn into a heparinized syringe, sealed, sent on ice and analysed at 37°C, which gives a pH of 7.26.",
  "qs": [
   {
    "q": "What is his pH at his own temperature, and how should it be read?",
    "options": [
     "7.26, as the analyser value needs no correction",
     "7.40, in the middle of the normal range",
     "7.19, lower than the analyser value",
     "7.33, still below the course's normal range"
    ],
    "why": "The course asks for blood gas results to be corrected for the patient's temperature: pH at patient temperature = pH minus 0.014 x (T minus 37). Here T minus 37 is minus 5, so the pH is 7.26 + 0.07 = 7.33, still below the course's normal range of 7.37 to 7.43. That normal pH also rises as the body cools is beyond the course. His sample was handled as the course asks, sealed and on ice, so the correction is the only step left.",
    "notes": [
     "The course states that results must be corrected for the patient's temperature.",
     "That adds 0.14, twice the correction: 0.014 x 5 degrees is 0.07, so the pH rises to 7.33.",
     "Subtracting 0.07 goes the wrong way. With T below 37 the term is negative, so the pH rises.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-acid-base/23.webp",
      "lec": "Acid-base balance",
      "n": 23
     },
     {
      "src": "files/slides/biochem-acid-base/21.webp",
      "lec": "Acid-base balance",
      "n": 21
     }
    ],
    "answer": 3
   }
  ],
  "teach": true
 }
]);
