/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "biochem-v-insulin-cpeptide-own",
  "subject": "biochem",
  "lecs": [
   "biochem-insulin"
  ],
  "title": "Found unresponsive after a skipped meal",
  "stem": "An 86-year-old woman has had several fainting episodes, one of which broke her right femur three months earlier. Paramedics find her unresponsive with a glucose of 38 mg/dL (fasting 70 to 99), and she wakes after 50 mL of 50% dextrose. During a supervised fast she develops symptomatic hypoglycaemia with a glucose of 32 mg/dL. Drawn during a hypoglycaemic episode in hospital, insulin is 22.05 uIU/mL (1.90 to 23.00) and C-peptide 3.61 ng/mL (0.78 to 5.19). A sulfonylurea screen is negative.",
  "qs": [
   {
    "q": "What does her C-peptide result show about the insulin in her blood?",
    "options": [
     "It was given by injection, since injected insulin carries its C-peptide still attached to it",
     "It is mostly proinsulin, since uncleaved proinsulin is measured as C-peptide in this assay",
     "It is a normal response, since both values stay inside their reference ranges during the test",
     "It was made by her own beta cells, since C-peptide is cut from proinsulin and released with it"
    ],
    "why": "The beta cell stores proinsulin, and on stimulation a proteinase cleaves off the C part, so insulin and C-peptide are secreted into the blood together. A C-peptide that is not suppressed while glucose is 32 mg/dL therefore means her own beta cells are still secreting insulin. In hypoglycaemia insulin should be switched off, so \"normal\" values are in fact inappropriate. The tumour found was an insulinoma.",
    "notes": [
     "Injected insulin brings no C-peptide with it, so an injection would raise insulin while her own C-peptide stays low. Her C-peptide is not suppressed, 3.61 inside its range at a glucose of 32.",
     "The course describes proinsulin being cleaved inside the beta cell, with insulin and C-peptide secreted together. Nothing here points to uncleaved proinsulin.",
     "Insulin is the only hypoglycaemic hormone and should be switched off at a glucose of 32 mg/dL. Values inside the usual range are inappropriate at that glucose.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-insulin/03.webp",
      "lec": "Insulin",
      "n": 3
     },
     {
      "src": "files/slides/biochem-insulin/06.webp",
      "lec": "Insulin",
      "n": 6
     },
     {
      "src": "files/slides/biochem-insulin/07.webp",
      "lec": "Insulin",
      "n": 7
     },
     {
      "src": "files/slides/biochem-insulin/10.webp",
      "lec": "Insulin",
      "n": 10
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Case Report and Literature Review of Insulinoma in the Geriatric Population: An 86-Year-Old Female with Syncope of Unknown Origin",
   "j": "Eichelberger GS et al. Case Reports in Endocrinology, 2020",
   "pub": "Case Reports in Endocrinology, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7383333"
  },
  "dx": "Insulinoma, a 1.5 cm low-grade neuroendocrine tumour of the pancreatic tail, removed by enucleation. The 72-hour fast criteria are beyond the course."
 },
 {
  "id": "biochem-v-insulin-katp-infant",
  "subject": "biochem",
  "lecs": [
   "biochem-insulin"
  ],
  "title": "A seven-week-old in ketoacidosis",
  "stem": "A boy born at 37+6 weeks, small for his gestational age, is admitted at 51 days of life in diabetic ketoacidosis. His glucose is above 900 mg/dl, blood pH 6.9 and bicarbonate 2.9 mmol/L. Fructosamine is 427 umol/L (0 to 285) and C-peptide 0.07 ng/ml (0.80 to 4.20). Genetic testing finds a de novo mutation in KCNJ11, a gene for the beta cell's ATP-sensitive potassium channel, of a type that keeps the channel from closing.",
  "qs": [
   {
    "q": "Why does this mutation leave him with so little insulin secretion?",
    "options": [
     "Calcium enters, but the granules hold no proinsulin to release",
     "Potassium is trapped inside, so the cell depolarises before meals",
     "The membrane cannot depolarise, so the calcium channels stay shut",
     "The membrane depolarises, but ATP keeps the calcium channels shut"
    ],
    "why": "In the normal beta cell, glucose metabolism raises ATP, ATP closes the KATP channel, the potassium kept inside depolarises the membrane, and depolarisation opens voltage-gated calcium channels. The calcium entry moves the insulin granules to the membrane for exocytosis. A channel that cannot close lets potassium keep leaving, so the membrane does not depolarise, the calcium channels stay closed and insulin is not released, hence his very low C-peptide. Treatment with sulfonylureas, which close the channel, is beyond the course.",
    "notes": [
     "The course has proinsulin stored in the granules awaiting stimulation. The defect is upstream: without depolarisation, calcium does not enter.",
     "Potassium is kept inside only when the channel closes. A channel that cannot close lets potassium leave the cell, so it is not trapped.",
     "",
     "In the course, ATP acts on the potassium channel, not on the calcium channels. With the potassium channel stuck open, the membrane never depolarises in the first place."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-insulin/06.webp",
      "lec": "Insulin",
      "n": 6
     },
     {
      "src": "files/slides/biochem-insulin/07.webp",
      "lec": "Insulin",
      "n": 7
     },
     {
      "src": "files/slides/biochem-insulin/08.webp",
      "lec": "Insulin",
      "n": 8
     },
     {
      "src": "files/slides/biochem-insulin/09.webp",
      "lec": "Insulin",
      "n": 9
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Case report: Better late than never, but sooner is better: switch from CSII to sulfonylureas in two patients with neonatal diabetes due to KCNJ11 variants",
   "j": "Mancioppi V et al. Frontiers in Endocrinology, 2023",
   "pub": "Frontiers in Endocrinology, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10211331"
  },
  "dx": "Permanent neonatal diabetes from a de novo activating KCNJ11 mutation, p.Arg201His, presenting in diabetic ketoacidosis. Insulin was stopped on day 16 after a switch to glibenclamide. Neonatal diabetes genetics and sulfonylurea treatment are beyond the course."
 },
 {
  "id": "biochem-v-insulin-hba1c-variant",
  "subject": "biochem",
  "lecs": [
   "biochem-insulin"
  ],
  "title": "An HbA1c that is too good",
  "stem": "A 76-year-old woman has had type 2 diabetes for more than 15 years and takes metformin. Her fasting plasma glucose ranges from 130 to 250 mg/dL over four years and is 190 mg/dL at this visit, yet her HbA1c measured by HPLC is 4.1%. Haemoglobin is 15.0 g/dL (12.0 to 16.0). On the HPLC trace, an abnormal peak of 32.8% elutes earlier than HbA0, and gene testing identifies a haemoglobin variant.",
  "qs": [
   {
    "q": "How should her glycaemic control be followed from now on?",
    "options": [
     "By an oral glucose tolerance test, repeated at each visit to check control",
     "By glycosuria on reactive strips, which tracks the mean glucose of months",
     "By fructosamine, which reflects glycated serum proteins over about 15 days",
     "By HbA1c every 2 to 3 months, since HPLC corrects for the variant it detects"
    ],
    "why": "Her glucose values and her HbA1c disagree, and the HPLC technique has revealed a haemoglobinopathy, so HbA1c no longer reflects her glycaemia. The course gives fructosamine as the alternative test in case of haemoglobinopathy: it measures glycated serum proteins, not haemoglobin, and is followed every 15 days. The authors also proposed glycated serum albumin, which is beyond the course.",
    "notes": [
     "The course uses induced hyperglycaemia to reveal pre-diabetic states at diagnosis. It is not the monitoring test of a known diabetic.",
     "Strips are for self-monitoring and show glucose only above the renal threshold at that moment. They do not give an average over months.",
     "",
     "HPLC is what demonstrated the haemoglobinopathy, it does not correct for it. Her 4.1% clashes with glucose values up to 250 mg/dL."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-insulin/14.webp",
      "lec": "Insulin",
      "n": 14
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Hemoglobin Himeji and inconsistent hemoglobin A1c values: a case report",
   "j": "Guedes V et al. Journal of Medical Case Reports, 2017",
   "pub": "the Journal of Medical Case Reports, 2017",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5527397"
  },
  "dx": "Haemoglobin Himeji, a beta-globin variant found by HPLC and confirmed by gene testing, giving falsely low HbA1c values in a woman with type 2 diabetes. The red cell lifespan explanation is beyond the course."
 },
 {
  "id": "biochem-v-insulin-ketones-weightloss",
  "subject": "biochem",
  "lecs": [
   "biochem-insulin"
  ],
  "title": "Thirsty and 25 kg lighter",
  "stem": "A 28-year-old man has had six months of fatigue, thirst, polyuria and a 25 kg weight loss. His glucose is 26.2 mmol/L (4.0 to 7.0), venous pH 7.34 (7.35 to 7.45) and bicarbonate 21.7 mmol/L (23 to 30). Capillary blood ketones are 4.5 mmol/L (below 0.4), urine ketones 18 mmol/L (below 0.5) and urine glucose 110 mmol/L (below 5.0). HbA1c is 119 mmol/mol (below 42) and C-peptide 0.4 nmol/L (0.37 to 1.47).",
  "qs": [
   {
    "q": "Which missing action of insulin best explains his raised ketones?",
    "options": [
     "Activation of glycogenesis in muscle and liver",
     "Inhibition of lipolysis in the adipocytes",
     "Stimulation of glucose and sodium co-transport",
     "Inhibition of protein catabolism in muscle"
    ],
    "why": "Insulin regulates the energy substrates glucose, fatty acids and ketone bodies, and in adipose tissue it inhibits lipolysis. With little insulin, lipolysis runs unchecked and the fatty acids released feed ketone body production, so ketones appear in blood and urine. His glycosuria and very high HbA1c come from the loss of insulin's hypoglycaemic actions. The final diagnosis was type 1 diabetes with mild ketoacidosis.",
    "notes": [
     "Losing glycogenesis keeps glucose high, but glycogen storage concerns glucose, not ketone bodies.",
     "",
     "Glucose and sodium co-transport is an action of insulin on sodium metabolism. It has nothing to do with ketone body formation.",
     "Unchecked protein catabolism wastes muscle and feeds gluconeogenesis with amino acids. That mainly adds to glucose, while ketone bodies come mainly from the fatty acids released by lipolysis."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-insulin/03.webp",
      "lec": "Insulin",
      "n": 3
     },
     {
      "src": "files/slides/biochem-insulin/10.webp",
      "lec": "Insulin",
      "n": 10
     },
     {
      "src": "files/slides/biochem-insulin/11.webp",
      "lec": "Insulin",
      "n": 11
     },
     {
      "src": "files/slides/biochem-insulin/12.webp",
      "lec": "Insulin",
      "n": 12
     },
     {
      "src": "files/slides/biochem-insulin/14.webp",
      "lec": "Insulin",
      "n": 14
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Partial Remission of Diabetes in a Young Adult While Testing Positive for Several Islet Cell Autoantibodies: A Case Report, Literature Review, and Patient Perspective",
   "j": "Oyibo SO. Cureus, 2022",
   "pub": "Cureus, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9177224/"
  },
  "dx": "Type 1 diabetes with mild diabetic ketoacidosis at presentation and several islet cell autoantibodies, followed by a partial remission off insulin. The remission and the possibility of latent autoimmune diabetes are beyond the course."
 },
 {
  "id": "biochem-v-insulin-prediabetes",
  "subject": "biochem",
  "lecs": [
   "biochem-insulin"
  ],
  "title": "A fasting glucose just above normal",
  "stem": "A 47-year-old overweight man has a routine check-up. He has no thirst, polyuria or weight loss. His fasting blood glucose, measured on two occasions, is 1.18 g/L both times. His doctor wants to look further for a pre-diabetic state.",
  "qs": [
   {
    "q": "Which test does the course recommend next, and why?",
    "options": [
     "A urine glucose strip, since glycosuria reveals pre-diabetic states early",
     "A fructosamine assay, since it shows his mean glucose of the last 15 days",
     "An oral glucose load test, since it reveals the pre-diabetic states",
     "Repeat fasting glucoses, since a third fasting value would settle the matter"
    ],
    "why": "A fasting glucose of 1.18 g/L lies above the 0.7 to 1.1 g/L normal range given in the lecture, in the 1.1 to 1.25 g/L zone annotated beside pre-diabetic states. The course lists hyperglycaemia induced per os, the oral glucose load test, as the test that reveals pre-diabetic states. This is a teaching case built on slide 14.",
    "notes": [
     "Glycosuria appears only once blood glucose passes the renal threshold of about 1.7 g/L noted on the slide, far above his values. It is a late sign, not an early one.",
     "Fructosamine is the monitoring alternative to HbA1c when there is a haemoglobinopathy. It is not a test of glucose tolerance.",
     "",
     "Two fasting values already agree. Repeating the same test will not reveal how he handles a glucose load."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-insulin/14.webp",
      "lec": "Insulin",
      "n": 14
     }
    ],
    "answer": 2
   }
  ],
  "teach": true
 },
 {
  "id": "biochem-v-am-noradrenergic-tumour",
  "subject": "biochem",
  "lecs": [
   "biochem-adrenal-medulla"
  ],
  "title": "Normetanephrine off the scale",
  "stem": "A 14-year-old boy has had six months of throbbing frontal headaches in attacks, with vomiting, and his blood pressure is 195/130 mmHg. Serum metanephrine is below 50 ng/dl (below 95) while serum normetanephrine is above 5000 ng/dl (below 129). Serum noradrenaline is 6120 ng/l (499 or less) and dopamine 316 ng/l (100 or less). CT shows a mass in each adrenal gland and a third mass below the left diaphragm.",
  "qs": [
   {
    "q": "Which step of catecholamine synthesis do his tumours appear to perform poorly?",
    "options": [
     "Hydroxylation of tyrosine into dopa",
     "Methylation of noradrenaline into adrenaline",
     "Beta hydroxylation of dopamine into noradrenaline",
     "Decarboxylation of dopa into dopamine"
    ],
    "why": "COMT turns adrenaline into metanephrine and noradrenaline into normetanephrine, so the two metabolites mirror the two hormones. A huge normetanephrine with a normal metanephrine means the tumours make plenty of noradrenaline but little adrenaline. Every step up to noradrenaline must therefore work, and the step that is lacking is the last one, the methylation of noradrenaline into adrenaline.",
    "notes": [
     "Without dopa there would be no dopamine or noradrenaline. His dopamine and noradrenaline are both high, so this step works.",
     "",
     "This step makes noradrenaline, and his noradrenaline and its metabolite normetanephrine are both very high.",
     "Blocking this step would stop dopamine and everything after it. His dopamine is raised, so decarboxylation is working."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-adrenal-medulla/05.webp",
      "lec": "Adrenal medulla hormones",
      "n": 5
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/14.webp",
      "lec": "Adrenal medulla hormones",
      "n": 14
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/17.webp",
      "lec": "Adrenal medulla hormones",
      "n": 17
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Bilateral Pheochromocytoma and Paraganglioma Tumors Due to Von Hippel-Lindau Syndrome in a 15-Year-Old Boy: A Case Report",
   "j": "Khalaf S et al. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10676564"
  },
  "dx": "Bilateral phaeochromocytoma with a paraganglioma, due to von Hippel-Lindau syndrome confirmed by genetic testing. The genetic syndrome is beyond the course."
 },
 {
  "id": "biochem-v-am-child-adrenal-mass",
  "subject": "biochem",
  "lecs": [
   "biochem-adrenal-medulla"
  ],
  "title": "Constipation and an adrenal mass at five",
  "stem": "A 5-year-old boy has had about three months of intermittent constipation and attacks of abdominal pain, and is admitted with severe abdominal pain and a bloated, hard, painful abdomen. Ultrasound shows a mass in the left adrenal region, and CT shows an irregular left adrenal lesion of about 49 by 63 by 47 mm with numerous calcifications and enlarged lymph nodes beside the aorta.",
  "qs": [
   {
    "q": "Which first-line biochemical test does the course recommend for the tumour most likely here?",
    "options": [
     "Urine dopamine and vanyl mandelic acid over 24 hours",
     "Plasma metaepinephrine and normetanephrine",
     "Plasma dopamine and vanyl mandelic acid",
     "Urine metaepinephrine and normetanephrine over 24 hours"
    ],
    "why": "An adrenal medulla tumour in early childhood points to neuroblastoma, since the course gives phaeochromocytoma a usual onset in adults between 20 and 50 years. For neuroblastoma the course recommends, in first intention, a 24-hour urine sample to measure dopamine and vanyl mandelic acid, with neuron-specific enolase in plasma as a further tumour marker. His urine VMA was 53.96 mg/24 h (0 to 3.6) and dopamine 526.78 ug/24 h (65 to 400), with NSE at 116.50 ng/mL (0 to 16.3).",
    "notes": [
     "",
     "The course gives phaeochromocytoma a usual onset in adults aged 20 to 50 and neuroblastoma an onset in early childhood, and plasma metanephrines are the first-line test for phaeochromocytoma.",
     "Dopamine and VMA are the right analytes, but the course measures them in a 24-hour urine sample. Plasma is kept for NSE.",
     "These metabolites belong to the phaeochromocytoma work-up, where the course measures them in plasma, not in urine."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-adrenal-medulla/15.webp",
      "lec": "Adrenal medulla hormones",
      "n": 15
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/17.webp",
      "lec": "Adrenal medulla hormones",
      "n": 17
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/19.webp",
      "lec": "Adrenal medulla hormones",
      "n": 19
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Nonspecific Gastrointestinal Symptoms as the First Sign of Ganglioneuroblastoma Intermixed: Case Report and Literature Review",
   "j": "Lipinski L et al. Journal of Clinical Medicine, 2023",
   "pub": "the Journal of Clinical Medicine, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10531539"
  },
  "dx": "Ganglioneuroblastoma, intermixed, a tumour of the neuroblastoma family, with bone marrow, bone and lymph node spread. It was staged and treated as high-risk neuroblastoma. The difference between ganglioneuroblastoma and neuroblastoma is beyond the course."
 },
 {
  "id": "biochem-v-am-pheo-diabetes",
  "subject": "biochem",
  "lecs": [
   "biochem-adrenal-medulla",
   "biochem-insulin"
  ],
  "title": "Diabetes that left with an adrenal mass",
  "stem": "A 49-year-old non-obese woman, with a BMI of 19.0 kg/m2, has had 15 months of thirst and polyuria and was diagnosed with type 2 diabetes. For three months she has had episodes of dizziness, sometimes with palpitations and sweating, and during one episode of dizziness her blood pressure is 198/88 mmHg. Her fasting plasma glucose is 9.37 mmol/L and HbA1c 6.9%. Plasma noradrenaline is 5945.5 pg/ml (70 to 750) and normetanephrine 1051.5 pg/ml. CT shows a 44 by 30 mm left adrenal mass, and after its removal all her glucose-lowering drugs are stopped.",
  "qs": [
   {
    "q": "Which effect of her hormone excess best explains her diabetes?",
    "options": [
     "Inhibition of insulin secretion by the pancreatic beta cells",
     "Breakdown of muscle glycogen, releasing glucose into the blood",
     "Lipolysis in fat, whose fatty acids are turned into new glucose",
     "Cortisol made by the same tumour, raising glucose production"
    ],
    "why": "A catecholamine-secreting adrenal tumour with attacks of high blood pressure is a phaeochromocytoma. Among the metabolic actions of catecholamines, the course lists inhibition of insulin secretion, which favours hyperglycaemia, and the authors attribute her diabetes mainly to this suppression. Her C-peptide began to rise within three days of surgery and her diabetes remitted, which fits insulin secretion released from inhibition.",
    "notes": [
     "",
     "Muscle glycogen is used by the muscle itself. The course gives the exit of free glucose to the blood as a liver function.",
     "Fatty acids cannot be turned into new glucose, and catecholamine lipolysis is not what the course links to her hyperglycaemia.",
     "The adrenal medulla makes catecholamines, while cortisol comes from the fascicular zone of the cortex. Her tumour secreted noradrenaline."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-adrenal-medulla/13.webp",
      "lec": "Adrenal medulla hormones",
      "n": 13
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/16.webp",
      "lec": "Adrenal medulla hormones",
      "n": 16
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/17.webp",
      "lec": "Adrenal medulla hormones",
      "n": 17
     },
     {
      "src": "files/slides/biochem-insulin/10.webp",
      "lec": "Insulin",
      "n": 10
     },
     {
      "src": "files/slides/biochem-insulin/11.webp",
      "lec": "Insulin",
      "n": 11
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Case report: From metabolic instability to remission: a case of pheochromocytoma presenting as atypical diabetes",
   "j": "Cao C et al. Frontiers in Endocrinology, 2026",
   "pub": "Frontiers in Endocrinology, 2026",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12827098/"
  },
  "dx": "Phaeochromocytoma of the left adrenal gland presenting as atypical diabetes, with remission of diabetes and hypertension after adrenalectomy. She also had episodes of severe hypoglycaemia, which the authors suggest may come from tumour IGF-2, never measured. This is beyond the course."
 },
 {
  "id": "biochem-v-am-steroid-crisis",
  "subject": "biochem",
  "lecs": [
   "biochem-adrenal-medulla"
  ],
  "title": "Chest pain after treatment for a sore throat",
  "stem": "A 39-year-old woman with no significant medical history is treated in the emergency department for streptococcal pharyngitis with oral antibiotics and 10 mg of dexamethasone, then sent home. Less than 24 hours later she returns with sudden stabbing chest pain, sweating and near syncope, a fast heart rate and a blood pressure of 211/120 mmHg. Her coronary angiogram is normal, but she develops pulmonary oedema and cardiogenic shock. Weeks later, with palpitations, sweating and poorly controlled blood pressure, her plasma free normetanephrine is 538 pg/mL (up to 148), her 24-hour urine metanephrine 358 ug (19 to 140) and normetanephrine 1461 ug (52 to 310), and CT shows a 2.2 cm right adrenal mass.",
  "qs": [
   {
    "q": "Through which course mechanism could the steroid she was given have set off this crisis?",
    "options": [
     "By raising ACTH, which drives the synthesis of dopa and noradrenaline",
     "By blocking alpha 2 receptors that brake noradrenaline release",
     "By blocking COMT, so the catecholamines escape their breakdown",
     "By stimulating the enzymes that make adrenaline and noradrenaline"
    ],
    "why": "High metanephrine and normetanephrine with an adrenal mass mean a phaeochromocytoma. Dexamethasone is a glucocorticoid, and the course states that cortisol stimulates the synthesis of adrenaline and noradrenaline by acting on the synthesis enzymes. More catecholamine output from a tumour already secreting them fits her crisis, and the authors likewise suggest that the high steroid dose raised catecholamine synthesis.",
    "notes": [
     "ACTH does stimulate dopa and noradrenaline synthesis, but a glucocorticoid exerts negative feedback on ACTH and CRF, so it lowers ACTH.",
     "Alpha 2 receptors on axon terminals do inhibit noradrenaline release, but the course does not give glucocorticoids any action on them.",
     "COMT is the enzyme that forms metanephrine and normetanephrine. Both are high here, so COMT is clearly working.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-adrenal-medulla/07.webp",
      "lec": "Adrenal medulla hormones",
      "n": 7
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/09.webp",
      "lec": "Adrenal medulla hormones",
      "n": 9
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/14.webp",
      "lec": "Adrenal medulla hormones",
      "n": 14
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/19.webp",
      "lec": "Adrenal medulla hormones",
      "n": 19
     },
     {
      "src": "files/slides/biochem-steroids/53.webp",
      "lec": "Steroid hormones",
      "n": 53
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Transient cardiogenic shock during a crisis of pheochromocytoma triggered by high-dose exogenous corticosteroids",
   "j": "Ibrahim M et al. BMJ Case Reports, 2015",
   "pub": "BMJ Case Reports, 2015",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4336878/"
  },
  "dx": "Phaeochromocytoma crisis with stress cardiomyopathy and cardiogenic shock after high dose dexamethasone, from a 2.2 cm right adrenal phaeochromocytoma removed after alpha blockade. The cardiomyopathy and the beta blocker she was given for a presumed heart attack are beyond the course."
 },
 {
  "id": "biochem-v-st-17ohp-loop",
  "subject": "biochem",
  "lecs": [
   "biochem-steroids",
   "biochem-tutorial-3"
  ],
  "title": "Salt loss and a huge precursor",
  "stem": "A 35-day-old boy has had three days of projectile non-bilious vomiting, diarrhoea and less urine. He is lethargic with sunken eyes and a depressed fontanelle, and his genitalia are normal in form but darker than his skin. Serum Na+ is 116 mEq/L and K+ 6.1 mEq/L. 17-hydroxyprogesterone is 405 ng/mL (below 22.0).",
  "qs": [
   {
    "q": "Which chain best explains why his 17-hydroxyprogesterone is so high?",
    "options": [
     "Too little aldosterone, so renin rises and pushes more cholesterol into steroids",
     "Too much androgen, so FSH and LH rise and drive desmolase in his testes",
     "Too much aldosterone, so renin falls and steroid output is diverted upstream",
     "Too little cortisol, so ACTH rises and drives desmolase, and precursors pile up"
    ],
    "why": "With 21-hydroxylase deficiency, cortisol cannot be made, so there is no negative feedback on the anterior pituitary and ACTH is hypersecreted. ACTH stimulates cholesterol 20-22 desmolase, the key enzyme of the common phase, so more steroid enters the pathway and accumulates upstream of the block as 17-hydroxyprogesterone. The tutorial uses this upstream accumulation to diagnose the disease. His salt loss reflects the missing aldosterone.",
    "notes": [
     "Aldosterone is indeed low, but the course regulates the cortisol pathway, where 17-hydroxyprogesterone builds up, through ACTH. Beyond the course: renin, through angiotensin, drives aldosterone output in the glomerular zone, which does not make 17-hydroxyprogesterone.",
     "Androgens exert their negative feedback on FSH and LH, which would lower them, and the excess androgens of this disease come from the adrenal under ACTH drive.",
     "His sodium of 116 and potassium of 6.1 show too little aldosterone, not too much.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-steroids/19.webp",
      "lec": "Steroid hormones",
      "n": 19
     },
     {
      "src": "files/slides/biochem-steroids/27.webp",
      "lec": "Steroid hormones",
      "n": 27
     },
     {
      "src": "files/slides/biochem-steroids/28.webp",
      "lec": "Steroid hormones",
      "n": 28
     },
     {
      "src": "files/slides/biochem-steroids/57.webp",
      "lec": "Steroid hormones",
      "n": 57
     },
     {
      "src": "files/slides/biochem-steroids/63.webp",
      "lec": "Steroid hormones",
      "n": 63
     },
     {
      "src": "files/slides/biochem-tutorial-3/12.webp",
      "lec": "Tutorial 3: steroid hormones",
      "n": 12
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Congenital Adrenal Hyperplasia with Salt Wasting Crisis: A Case Report",
   "j": "Khanal D et al. JNMA: Journal of the Nepal Medical Association, 2020",
   "pub": "the Journal of the Nepal Medical Association, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7580480"
  },
  "dx": "Salt-wasting crisis of congenital adrenal hyperplasia, most likely 21-hydroxylase deficiency. Replacement with hydrocortisone and fludrocortisone is beyond the course."
 },
 {
  "id": "biochem-v-st-11b-pressure",
  "subject": "biochem",
  "lecs": [
   "biochem-steroids"
  ],
  "title": "High blood pressure since age 12",
  "stem": "A 35-year-old woman with consanguineous parents had genital reconstruction surgery at ages 3 and 15, and has had high blood pressure since age 12. She has clitoromegaly, a deep voice and mild hirsutism. Untreated, her potassium is 2.7 mmol/L (3.5 to 5.1), cortisol 4.8 ug/dL (6.2 to 18), ACTH 279 pg/mL (0 to 46), 11-deoxycortisol 140 ng/mL (0 to 0.4) and total testosterone 236 ng/dL (6 to 82).",
  "qs": [
   {
    "q": "Which steroid best accounts for her hypertension and low potassium?",
    "options": [
     "Corticosterone, which has gluco and mineralocorticoid action",
     "Progesterone, recognised as an agonist by the aldosterone receptor",
     "Deoxycorticosterone, piling up before the blocked enzyme",
     "Aldosterone, overproduced under her very high ACTH drive"
    ],
    "why": "Low cortisol with a high ACTH, virilisation and a huge 11-deoxycortisol point to 11-hydroxylase deficiency, where the last step to cortisol is blocked. The course lists high blood pressure due to raised D.O.C in this deficiency, with absent or low corticosterone, cortisol and aldosterone. DOC is weaker than aldosterone, but in this disease it piles up in large amounts, so its mineralocorticoid action is enough to raise blood pressure and lower potassium, as slide 63 states. DOC is the 21-hydroxylated product of progesterone that has a mineralocorticoid activity, and it accumulates ahead of the 11-beta hydroxylase step.",
    "notes": [
     "Corticosterone does have both actions, but the course gives it as absent or low in this deficiency.",
     "Progesterone acting on the aldosterone receptor is the course's example of a rare receptor mutation in pregnancy, not of this enzyme block.",
     "",
     "The course gives absent or low aldosterone in 11-hydroxylase deficiency. Beyond the course: aldosterone synthase in the glomerular zone is spared, but the large DOC excess retains salt and suppresses renin, so aldosterone output falls."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-steroids/29.webp",
      "lec": "Steroid hormones",
      "n": 29
     },
     {
      "src": "files/slides/biochem-steroids/30.webp",
      "lec": "Steroid hormones",
      "n": 30
     },
     {
      "src": "files/slides/biochem-steroids/31.webp",
      "lec": "Steroid hormones",
      "n": 31
     },
     {
      "src": "files/slides/biochem-steroids/63.webp",
      "lec": "Steroid hormones",
      "n": 63
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Case Report: A Novel Mutation Leading to 11-beta Hydroxylase Deficiency in a Female Patient",
   "j": "Ozbas B et al. Endocrine, Metabolic and Immune Disorders Drug Targets, 2023",
   "pub": "Endocrine, Metabolic and Immune Disorders Drug Targets, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10249131"
  },
  "dx": "Classic 11-beta hydroxylase deficiency from a homozygous CYP11B1 variant, found with a 74 by 55 mm adrenal myelolipoma that was removed. The myelolipoma and the genetics are beyond the course."
 },
 {
  "id": "biochem-v-st-xy-amenorrhoea",
  "subject": "biochem",
  "lecs": [
   "biochem-steroids"
  ],
  "title": "Never a period, and an XY karyotype",
  "stem": "A woman seen at 16 for primary amenorrhoea was found to have no uterus and a very short vagina, and she had inguinal hernia surgery in childhood. She has female external genitalia and her karyotype is 46,XY. At 30 her breasts are small and her secondary sexual characteristics poorly developed. Her FSH is 42.6 U/l (male 0.9 to 11.9), LH 44.1 U/l (male 1.1 to 8.7), testosterone 17.2 nmol/L (male 5.8 to 30.4, female 0.3 to 4.5) and estradiol 118 pmol/L (male 40.4 to 161.5).",
  "qs": [
   {
    "q": "Which reading of her hormone results fits best?",
    "options": [
     "A pituitary that secretes too little LH and FSH, so the testes are poorly stimulated",
     "Testes that make testosterone normally, but tissues that cannot respond to androgens",
     "Testes that make little testosterone, with LH and FSH raised by the lack of feedback",
     "An adrenal block at 21-hydroxylase, with androgens raised far into the male range"
    ],
    "why": "With an XY karyotype, testosterone in the male range and high LH and FSH, the testes are working, yet the body developed female external genitalia. The course calls this male pseudohermaphrodism, with raised estrogen, FSH, LH and testosterone, and explains it by a missing receptor for DHT, the more potent metabolite of testosterone. Strictly, the defect is in the androgen receptor, which binds both testosterone and DHT, and genetic testing found a pathogenic variant of its gene.",
    "notes": [
     "Secondary hypogonadism gives low FSH, LH and testosterone. Her LH and FSH are both raised.",
     "",
     "Primary testicular failure gives high FSH and LH with low testosterone. Her testosterone of 17.2 nmol/L lies in the male range.",
     "An XY child with 21-hydroxylase deficiency is virilised early, and the course describes no female genitalia in that disease. Her genitalia show no virilisation."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-steroids/16.webp",
      "lec": "Steroid hormones",
      "n": 16
     },
     {
      "src": "files/slides/biochem-steroids/63.webp",
      "lec": "Steroid hormones",
      "n": 63
     },
     {
      "src": "files/slides/biochem-steroids/66.webp",
      "lec": "Steroid hormones",
      "n": 66
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Challenges in the Diagnosis of XY Differences of Sexual Development",
   "j": "Bumbuliene Z et al. Medicina, 2022",
   "pub": "Medicina, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9787768"
  },
  "dx": "Complete androgen insensitivity syndrome, diagnosed at 41 after an earlier label of gonadal dysgenesis, with a pathogenic androgen receptor variant and hypoplastic testes at gonadectomy. The androgen receptor gene and gonadectomy are beyond the course."
 },
 {
  "id": "biochem-v-st-dheas-source",
  "subject": "biochem",
  "lecs": [
   "biochem-steroids"
  ],
  "title": "Chin hair at fifty-eight",
  "stem": "A 58-year-old woman, who had a hysterectomy in the past, is referred for hirsutism and a weight gain of 15 pounds over a year, with easy bruising, scalp hair thinning and abdominal striae. Her blood pressure is 152/98 mm Hg. Total testosterone is 7.7 nmol/L (0.1 to 1.4), DHEA-S 16 umol/L (0.5 to 5.6) and androstenedione above 34.9 nmol/L (1.0 to 11.5). Urinary free cortisol is 3655 nmol/day (28 to 276) and ACTH is 0.7 pmol/L (2.2 to 13.3).",
  "qs": [
   {
    "q": "Which result best places the source of her androgens, and where?",
    "options": [
     "Her androstenedione, a hormone made mainly by the ovary",
     "Her DHEA-S, an androgen secreted by the adrenal cortex",
     "Her urinary cortisol, from the zone that makes most adrenal androgens",
     "Her testosterone, an androgen that comes mainly from the ovary"
    ],
    "why": "DHEA is secreted by the cortex of the adrenal gland, mainly its reticular zone, and circulates mainly as DHEA sulphate, so a high DHEA-S points to the adrenal. The course lists a raised DHA as the biological sign of a virilising tumour of the adrenal gland. Her cortisol excess with a suppressed ACTH fits the same tumour making cortisol on its own. MRI found a 10.4 cm right adrenal mass.",
    "notes": [
     "The course says androstenedione is made by both the adrenal cortex and the gonads, so it cannot place the source.",
     "",
     "Cortisol comes mainly from the fascicular zone, while the reticular zone makes most adrenal androgens. Cortisol is not an androgen marker.",
     "Testosterone comes from the gonads but also from the adrenal and other tissues, so a high value does not say which organ is at fault."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-steroids/06.webp",
      "lec": "Steroid hormones",
      "n": 6
     },
     {
      "src": "files/slides/biochem-steroids/16.webp",
      "lec": "Steroid hormones",
      "n": 16
     },
     {
      "src": "files/slides/biochem-steroids/32.webp",
      "lec": "Steroid hormones",
      "n": 32
     },
     {
      "src": "files/slides/biochem-steroids/52.webp",
      "lec": "Steroid hormones",
      "n": 52
     },
     {
      "src": "files/slides/biochem-steroids/61.webp",
      "lec": "Steroid hormones",
      "n": 61
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Adrenocortical carcinoma: an ominous cause of hirsutism",
   "j": "Radi S, Tamilia M. BMJ Case Reports, 2019",
   "pub": "BMJ Case Reports, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6954802"
  },
  "dx": "High-grade adrenocortical carcinoma of the right adrenal, co-secreting cortisol and androgens independently of ACTH, with invasion of the inferior vena cava. Mitotane and the staging are beyond the course."
 },
 {
  "id": "biochem-v-st-low-estriol",
  "subject": "biochem",
  "lecs": [
   "biochem-steroids"
  ],
  "title": "A very low result on pregnancy screening",
  "stem": "A 37-year-old woman has routine Down syndrome screening in her second pregnancy, and her serum estriol is 0.05 nmol/L. Amniocentesis shows a male fetus with a normal 46,XY karyotype and a deletion of the steroid sulphatase gene. She is found to be a carrier of X-linked ichthyosis.",
  "qs": [
   {
    "q": "Failure of which pathway best explains her very low estriol?",
    "options": [
     "Her ovarian corpus luteum, stimulated by hCG, turning androgens into estrogens",
     "Fetal testes making testosterone, which the placenta aromatises into estriol",
     "Placental pregnenolone turned into progesterone, then into estrogen in the mother",
     "Fetal adrenal DHEA, metabolised by the fetal liver and converted by the placenta"
    ],
    "why": "Estriol is secreted only during pregnancy, because of the feto-placental unit. The fetal adrenal makes DHEA, which is metabolised by the fetal liver and then converted by the placenta into estriol, so maternal estriol reflects this fetal pathway. When the placenta cannot use the fetal precursor, as with steroid sulphatase deficiency, estriol stays low. The sulphatase step itself is beyond the course.",
    "notes": [
     "The corpus luteum under hCG is the main source of estrogen in the first trimester, but the course ties estriol to the feto-placental unit.",
     "The course makes estradiol, not estriol, from testosterone, and starts the estriol pathway in the fetal adrenal.",
     "Placental pregnenolone leads to progesterone, which goes to the mother as progesterone. The course's path to estriol starts in the fetal adrenal.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-steroids/15.webp",
      "lec": "Steroid hormones",
      "n": 15
     },
     {
      "src": "files/slides/biochem-steroids/36.webp",
      "lec": "Steroid hormones",
      "n": 36
     },
     {
      "src": "files/slides/biochem-steroids/40.webp",
      "lec": "Steroid hormones",
      "n": 40
     },
     {
      "src": "files/slides/biochem-steroids/39.webp",
      "lec": "Steroid hormones",
      "n": 39
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Placental steroid sulphatase deficiency: an approach to antenatal care and delivery",
   "j": "Dreyer FE et al. Annals of Saudi Medicine, 2018",
   "pub": "Annals of Saudi Medicine, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6302985"
  },
  "dx": "Placental steroid sulphatase deficiency in a male fetus with a steroid sulphatase gene deletion, with a mother who carries X-linked ichthyosis. Labour was induced at 37 weeks. The genetics and obstetric management are beyond the course."
 },
 {
  "id": "biochem-v-st-conn-potassium",
  "subject": "biochem",
  "lecs": [
   "biochem-steroids"
  ],
  "title": "A seizure and a potassium of 2.6",
  "stem": "A 48-year-old man is found comatose after a generalised seizure, with a blood pressure of 178/121 mmHg. His potassium is 2.6 mmol/L (3.6 to 5.1) and a blood gas shows a metabolic alkalosis. Aldosterone is 36.2 ng/dL (2.8 to 15.8) and renin below 0.081 ng/dL (0.4 to 2.3). Brain imaging shows no lesion that explains the coma.",
  "qs": [
   {
    "q": "Which reading of his results explains his potassium?",
    "options": [
     "Aldosterone made without renin drive, making the distal tubule excrete potassium",
     "Aldosterone driven by a high renin, moving potassium into the body's cells",
     "Aldosterone made without renin drive, moving potassium into the body's cells",
     "Aldosterone driven by a high renin, making the distal tubule excrete potassium"
    ],
    "why": "A high aldosterone with a suppressed renin means the adrenal is making aldosterone on its own, as in Conn syndrome, the zona glomerulosa adenoma of the course. Aldosterone acts at the distal tubule of the kidney to retain sodium and eliminate potassium, and the course lists low K+ and H+ in the blood of Conn syndrome, which fits his alkalosis. CT found a left adrenal adenoma.",
    "notes": [
     "",
     "His renin is suppressed, and the course places the potassium loss at the distal tubule, not in a shift into cells.",
     "Autonomous secretion is right, but the course places the action of aldosterone on the distal tubule, which eliminates potassium in the urine.",
     "The kidney mechanism is right, but his renin is suppressed, not high. A renin-driven excess would raise both."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-steroids/44.webp",
      "lec": "Steroid hormones",
      "n": 44
     },
     {
      "src": "files/slides/biochem-steroids/45.webp",
      "lec": "Steroid hormones",
      "n": 45
     },
     {
      "src": "files/slides/biochem-steroids/54.webp",
      "lec": "Steroid hormones",
      "n": 54
     },
     {
      "src": "files/slides/biochem-steroids/61.webp",
      "lec": "Steroid hormones",
      "n": 61
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Seizure and coma secondary to Conn's syndrome: a case report",
   "j": "Alseddeeqi E et al. Journal of Medical Case Reports, 2020",
   "pub": "the Journal of Medical Case Reports, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7362425"
  },
  "dx": "Primary aldosteronism from a left adrenal adenoma, Conn's syndrome, with the seizure and coma attributed to hypertensive encephalopathy. Adrenal venous sampling and the encephalopathy are beyond the course."
 },
 {
  "id": "biochem-v-st-pregnancy-receptor",
  "subject": "biochem",
  "lecs": [
   "biochem-steroids"
  ],
  "title": "Hypertension that came with pregnancy",
  "stem": "A 24-year-old woman's blood pressure rises sharply early in her pregnancy and worsens as the pregnancy advances. Her potassium is low, yet her aldosterone is found to be very low.",
  "qs": [
   {
    "q": "Which mechanism does the course give for this kind of hypertension?",
    "options": [
     "Angiotensin II constricting her arterioles directly",
     "Cortisol from the fetal adrenal acting on her receptor",
     "Progesterone acting as an antagonist of the aldosterone receptor",
     "Progesterone acting on a mutated aldosterone receptor"
    ],
    "why": "Progesterone rises considerably in pregnancy and normally acts as an anti-mineralocorticoid, a natural antagonist of the aldosterone receptor. In the course's clinical case, a rare genetic mutation makes the receptor recognise progesterone, its structural relative, as a potent agonist, so the more progesterone the pregnancy makes, the more the receptor is driven. This is a teaching case. The low potassium and low aldosterone are not on the slide but follow from the course's aldosterone actions and its regulation by blood volume.",
    "notes": [
     "Angiotensin II also stimulates aldosterone release, so a raised angiotensin II would come with a high aldosterone, and hers is very low. The course names progesterone acting on a mutated receptor.",
     "The course gives fetal cortisol a role in fetal development, not in maternal hypertension, and its gravidic hypertension case involves progesterone.",
     "Acting as an antagonist of the receptor is progesterone's normal anti-mineralocorticoid role, which would lower blood pressure, not raise it.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-steroids/31.webp",
      "lec": "Steroid hormones",
      "n": 31
     },
     {
      "src": "files/slides/biochem-steroids/43.webp",
      "lec": "Steroid hormones",
      "n": 43
     },
     {
      "src": "files/slides/biochem-steroids/44.webp",
      "lec": "Steroid hormones",
      "n": 44
     },
     {
      "src": "files/slides/biochem-steroids/54.webp",
      "lec": "Steroid hormones",
      "n": 54
     },
     {
      "src": "files/slides/biochem-steroids/45.webp",
      "lec": "Steroid hormones",
      "n": 45
     }
    ],
    "answer": 3
   }
  ],
  "teach": true
 },
 {
  "id": "biochem-v-th-tsh-and-ft4-high",
  "subject": "biochem",
  "lecs": [
   "biochem-thyroid"
  ],
  "title": "A racing heart with a high TSH",
  "stem": "A 65-year-old man consults for palpitations. He has a diffuse, symmetrically enlarged thyroid, normal eyes and warm moist skin, and the ECG shows sinus tachycardia at 146 bpm. An initial TSH of 9 mU/l was read as hypothyroidism. Later tests show TSH 10.15 mU/l (0.27 to 4.2), FT3 7.86 pmol/l (2.58 to 5.44) and FT4 28.63 pmol/l (12 to 22). Anti-thyroid peroxidase antibodies are 4.0 IU/ml (below 9.0).",
  "qs": [
   {
    "q": "How should his thyroid profile be read?",
    "options": [
     "Normal function, with raised hormones held by excess TBG",
     "Hyperthyroidism of central origin, with TSH driving the gland",
     "Hypothyroidism of peripheral origin, with TSH rising to compensate",
     "Hyperthyroidism of peripheral origin, from antibodies acting like TSH"
    ],
    "why": "Free T4 and free T3 make the positive diagnosis, and here both are high, so he is hyperthyroid. TSH then locates the fault: in peripheral hyperthyroidism it falls, but his is high. A high TSH with high free hormones is central hyperthyroidism, where TSH permanently stimulates the thyroid, which also explains the goitre. MRI found a TSH-secreting pituitary macroadenoma.",
    "notes": [
     "An excess of binding protein raises total hormone, not free hormone. His FT4 and FT3 themselves are high.",
     "",
     "Peripheral hypothyroidism has a low FT4. His free T4 and free T3 are both above their ranges.",
     "Antibodies acting like TSH would suppress pituitary TSH through feedback. His TSH is high, which points to a central cause."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-thyroid/13.webp",
      "lec": "Thyroid hormones",
      "n": 13
     },
     {
      "src": "files/slides/biochem-thyroid/14.webp",
      "lec": "Thyroid hormones",
      "n": 14
     },
     {
      "src": "files/slides/biochem-thyroid/17.webp",
      "lec": "Thyroid hormones",
      "n": 17
     },
     {
      "src": "files/slides/biochem-thyroid/29.webp",
      "lec": "Thyroid hormones",
      "n": 29
     },
     {
      "src": "files/slides/biochem-thyroid/30.webp",
      "lec": "Thyroid hormones",
      "n": 30
     },
     {
      "src": "files/slides/biochem-thyroid/36.webp",
      "lec": "Thyroid hormones",
      "n": 36
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "A Case Report of a Thyrotropin-Secreting Pituitary Macroadenoma",
   "j": "Atwi B et al. Cureus, 2022",
   "pub": "Cureus, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9400375/"
  },
  "dx": "Central hyperthyroidism from a TSH-secreting pituitary macroadenoma, operated by the transsphenoidal route with a residual adenoma. Treatment with somatostatin analogues is beyond the course."
 },
 {
  "id": "biochem-v-th-binding-protein",
  "subject": "biochem",
  "lecs": [
   "biochem-thyroid"
  ],
  "title": "A high T4 on newborn screening",
  "stem": "A 27-day-old baby, born at 39+2 weeks, is referred because neonatal screening found a high thyroxine, and the mother has no thyroid disease. At the referring hospital, T4 is 18.83 ug/dL (5.9 to 16.0), TSH is inside its 0.5 to 6.5 mIU/L range and free T4 is 1.99 ng/dL (0.8 to 2.1).",
  "qs": [
   {
    "q": "How should these thyroid results be interpreted?",
    "options": [
     "Central hyperthyroidism, since TSH fails to fall as T4 rises",
     "Peripheral hyperthyroidism needing early antithyroid treatment",
     "A normal thyroid, with extra T4 held by a binding protein",
     "Pituitary resistance to T4, so TSH stays normal as T4 rises"
    ],
    "why": "Most circulating T4 is bound to transport proteins, chiefly TBG, and bound hormone is inactive. Only the small free fraction acts, which is why the course stresses free T4. Here total T4 is high while free T4 and TSH are normal, so the baby is euthyroid and the extra T4 is held by binding protein. TBG later measured 68.27 mg/L (16.0 to 36.0), two to three times normal, and no treatment was given.",
    "notes": [
     "Central hyperthyroidism needs high free hormones with a high TSH. Free T4 is normal, so nothing needs explaining by TSH.",
     "Peripheral hyperthyroidism would raise free T4 and suppress TSH. Both are normal here.",
     "",
     "Resistance of the pituitary would let the active free T4 climb above its range with a normal TSH. The baby's free T4 is normal, and only the free fraction is active."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-thyroid/13.webp",
      "lec": "Thyroid hormones",
      "n": 13
     },
     {
      "src": "files/slides/biochem-thyroid/14.webp",
      "lec": "Thyroid hormones",
      "n": 14
     },
     {
      "src": "files/slides/biochem-thyroid/36.webp",
      "lec": "Thyroid hormones",
      "n": 36
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Thyroxine binding globulin excess detected by neonatal screening",
   "j": "Jin HY. Annals of Pediatric Endocrinology and Metabolism, 2016",
   "pub": "Annals of Pediatric Endocrinology and Metabolism, 2016",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4960012"
  },
  "dx": "Inherited thyroxine binding globulin excess, with TBG two to three times normal and a euthyroid infant who needed no treatment. The X-linked inheritance is beyond the course."
 },
 {
  "id": "biochem-v-th-weekly-dose",
  "subject": "biochem",
  "lecs": [
   "biochem-thyroid"
  ],
  "title": "One large tablet a week",
  "stem": "A 55-year-old woman treated with radioiodine for Graves disease at 48 stays severely hypothyroid despite a prescribed 350 ug of levothyroxine a day, with TSH 94.31 mIU/L and free T4 6.4 pmol/L. Her doctors suspect she is not taking her tablets. She is switched to 1000 ug of levothyroxine once a week, taken under supervision, and her TSH falls to 5 mIU/L with a free T4 of 15.9 pmol/L.",
  "qs": [
   {
    "q": "Which property of T4 best explains why one weekly dose works?",
    "options": [
     "Its storage for weeks bound to thyroglobulin in the colloid",
     "Its half-life of about seven days, then conversion to T3",
     "Its tenfold higher potency than T3 at the nuclear receptors",
     "Its half-life of about one day, with excretion in the urine"
    ],
    "why": "The course gives a half-life of one day for T3 and one week for T4, which is why T4 is the preferred replacement and is given once daily for good compliance. Such a long half-life also lets a large supervised weekly dose keep levels up between doses. Once in the tissues, T4 is converted into T3 by deiodinase and exerts its action.",
    "notes": [
     "Hormone stored in colloid belongs to the gland, and hers was treated with radioiodine. Tablet T4 is absorbed and circulates in the blood.",
     "",
     "T3 is the more active hormone, about 10 times more than T4, and binds peripheral receptors more easily.",
     "One day is the half-life of T3. T4 lasts about a week, which is what allows a weekly dose."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-thyroid/16.webp",
      "lec": "Thyroid hormones",
      "n": 16
     },
     {
      "src": "files/slides/biochem-thyroid/37.webp",
      "lec": "Thyroid hormones",
      "n": 37
     },
     {
      "src": "files/slides/biochem-thyroid/35.webp",
      "lec": "Thyroid hormones",
      "n": 35
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Pseudomalabsorption of Levothyroxine: A Challenge for the Endocrinologist in the Treatment of Hypothyroidism",
   "j": "Van Wilder N et al. European Thyroid Journal, 2017",
   "pub": "the European Thyroid Journal, 2017",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5465681"
  },
  "dx": "Pseudomalabsorption of levothyroxine, meaning non-adherence rather than true malabsorption, in a woman hypothyroid after radioiodine for Graves disease, controlled by a supervised weekly dose. The psychiatric side is beyond the course."
 },
 {
  "id": "biochem-v-th-heart-drug",
  "subject": "biochem",
  "lecs": [
   "biochem-thyroid"
  ],
  "title": "Weight loss on a heart rhythm drug",
  "stem": "A 55-year-old man with left ventricular impairment and atrial fibrillation has been taking amiodarone, begun after a failed cardioversion. Routine tests by his GP show TSH below 0.008 mIU/L, free T4 52 pmol/L and free T3 12.4 pmol/L. He presents with three weeks of worsening breathlessness and leg oedema and an 8 kg weight loss over a month, with no neck pain or swelling. Antibodies to the TSH receptor and to thyroid peroxidase are negative.",
  "qs": [
   {
    "q": "What thyroid follow-up does the course require when this drug is prescribed?",
    "options": [
     "No check before starting, then a thyroid check every 6 months",
     "A thyroid check before starting, then one every 6 months",
     "No check before starting, then a check only if symptoms appear",
     "A thyroid check before starting, then only if symptoms appear"
    ],
    "why": "Free T4 and T3 are high with a suppressed TSH and negative antibodies, so he has a peripheral hyperthyroidism without Graves disease, caused by his drug. The course lists amiodarone as a cause of iatrogenic hyperthyroidism, says a thyroid exploration must be done before prescribing it, and that a euthyroid patient on it must have a thyroid check-up every 6 months. The course explains this by the iodine in the drug. His form, type 2, is a destructive thyroiditis from the drug itself, which is beyond the course.",
    "notes": [
     "Six-monthly checks are right, but the course also requires a thyroid exploration before prescribing, since the drug is contraindicated in dysthyroidism.",
     "",
     "The course requires a check before prescribing and every 6 months after. Waiting for symptoms is not its rule.",
     "The check before prescribing is right, but the course adds a thyroid check-up every 6 months, which would have caught his disorder without waiting for symptoms."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-thyroid/30.webp",
      "lec": "Thyroid hormones",
      "n": 30
     },
     {
      "src": "files/slides/biochem-thyroid/32.webp",
      "lec": "Thyroid hormones",
      "n": 32
     },
     {
      "src": "files/slides/biochem-thyroid/36.webp",
      "lec": "Thyroid hormones",
      "n": 36
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Amiodarone-induced type 2 thyrotoxicosis",
   "j": "Portelli D et al. BMJ Case Reports, 2021",
   "pub": "BMJ Case Reports, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7798414"
  },
  "dx": "Amiodarone-induced thyrotoxicosis, type 2, a destructive thyroiditis with a small heterogeneous gland on ultrasound, treated with prednisolone and stopping amiodarone. The split into type 1 and type 2 is beyond the course."
 },
 {
  "id": "biochem-v-th-tongue-gland",
  "subject": "biochem",
  "lecs": [
   "biochem-thyroid"
  ],
  "title": "A thyroid that was not in the neck",
  "stem": "A boy is found at birth to have a very high cord blood TSH, and he is started on levothyroxine, a T4 tablet, on day 5 of life. At age 3, technetium scintigraphy shows a focal area of uptake under the tongue and no uptake in either thyroid lobe. At 9 he is referred for throat discomfort, and ultrasound shows a 0.8 by 1.3 cm sublingual structure and only minimal tissue in both thyroid beds.",
  "qs": [
   {
    "q": "Read together with his treatment, what does his newborn TSH show about the tissue under his tongue?",
    "options": [
     "Peripheral hyperthyroidism, the tissue secreting on its own",
     "Central hypothyroidism, the tissue getting too little TSH drive",
     "Peripheral hypothyroidism, the tissue making too little hormone",
     "Central hyperthyroidism, TSH driving the tissue too hard"
    ],
    "why": "The course uses T4 as the replacement treatment of hypothyroidism, so he was treated for too little thyroid hormone, and TSH then locates the fault. A very high TSH means the pituitary is pushing thyroid tissue that cannot make enough hormone, which is peripheral hypothyroidism. The scans find that tissue under the tongue instead of in the neck, the congenital ectopia of the course, which untreated causes cretinism and dwarfism.",
    "notes": [
     "Tissue secreting on its own would raise T4, which suppresses TSH by negative feedback. His TSH is very high, and he needed T4 replacement.",
     "In central hypothyroidism the pituitary or hypothalamus fails, so TSH is not raised. His TSH is very high, which places the fault in the thyroid tissue itself.",
     "",
     "Central hyperthyroidism also raises TSH, but the thyroid then over-secretes its hormones. He was given T4, the course replacement for hypothyroidism."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-thyroid/17.webp",
      "lec": "Thyroid hormones",
      "n": 17
     },
     {
      "src": "files/slides/biochem-thyroid/29.webp",
      "lec": "Thyroid hormones",
      "n": 29
     },
     {
      "src": "files/slides/biochem-thyroid/35.webp",
      "lec": "Thyroid hormones",
      "n": 35
     },
     {
      "src": "files/slides/biochem-thyroid/36.webp",
      "lec": "Thyroid hormones",
      "n": 36
     },
     {
      "src": "files/slides/biochem-thyroid/37.webp",
      "lec": "Thyroid hormones",
      "n": 37
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Sublingual Ectopic Thyroid Presenting with Congenital Hypothyroidism",
   "j": "Kashaf NAAFA et al. Indian Journal of Otolaryngology and Head and Neck Surgery, 2024",
   "pub": "the Indian Journal of Otolaryngology and Head and Neck Surgery, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11569052"
  },
  "dx": "Congenital hypothyroidism from a sublingual ectopic thyroid, treated with levothyroxine from day 5 of life and managed conservatively. The ENT management is beyond the course."
 },
 {
  "id": "biochem-v-th-autoimmune-cause",
  "subject": "biochem",
  "lecs": [
   "biochem-thyroid"
  ],
  "title": "Cold, slow and a firm goitre",
  "stem": "A 38-year-old woman has gained weight, feels cold, is constipated and has dry, pale skin with puffy eyes. Her thyroid is diffusely enlarged and firm. Her free T4 is low and her ultrasensitive TSH is high. She eats a normal diet with iodised salt and has had no thyroid surgery or radiotherapy.",
  "qs": [
   {
    "q": "Which test does the course use next to find the cause?",
    "options": [
     "Anti-TSH receptor antibodies, to show a stimulation of the gland",
     "A TSH receptor gene study, to show a receptor insensitive to TSH",
     "A TBG assay, to show an excess of thyroxine binding protein",
     "Anti-thyroglobulin antibodies, to show an autoimmune thyroiditis"
    ],
    "why": "Low free T4 makes the positive diagnosis of hypothyroidism, and the high TSH locates it in the gland itself, peripheral hypothyroidism with a goitre from constant TSH stimulation. Among goitrous causes, the course lists Hashimoto thyroiditis, common in women, and iodine deficiency, which her diet makes unlikely. For the etiological diagnosis the course names the assay of anti-thyroglobulin antibodies in Hashimoto thyroiditis. This is a teaching case.",
    "notes": [
     "Antibodies that stimulate the TSH receptor cause Graves disease, a hyperthyroidism. She is hypothyroid.",
     "A receptor insensitive to TSH cannot be driven by TSH, so it would not explain a gland enlarged by TSH stimulation. The course also calls such mutations rare.",
     "A TBG excess raises total T4 but leaves free T4 and TSH normal. Her free T4 is low and her TSH high, so her hypothyroidism is real.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-thyroid/27.webp",
      "lec": "Thyroid hormones",
      "n": 27
     },
     {
      "src": "files/slides/biochem-thyroid/29.webp",
      "lec": "Thyroid hormones",
      "n": 29
     },
     {
      "src": "files/slides/biochem-thyroid/30.webp",
      "lec": "Thyroid hormones",
      "n": 30
     },
     {
      "src": "files/slides/biochem-thyroid/34.webp",
      "lec": "Thyroid hormones",
      "n": 34
     },
     {
      "src": "files/slides/biochem-thyroid/35.webp",
      "lec": "Thyroid hormones",
      "n": 35
     },
     {
      "src": "files/slides/biochem-thyroid/36.webp",
      "lec": "Thyroid hormones",
      "n": 36
     },
     {
      "src": "files/slides/biochem-thyroid/13.webp",
      "lec": "Thyroid hormones",
      "n": 13
     },
     {
      "src": "files/slides/biochem-thyroid/14.webp",
      "lec": "Thyroid hormones",
      "n": 14
     }
    ],
    "answer": 3
   }
  ],
  "teach": true
 },
 {
  "id": "biochem-v-ca-paraprotein",
  "subject": "biochem",
  "lecs": [
   "biochem-calcium"
  ],
  "title": "A high calcium with a normal ionised value",
  "stem": "A 47-year-old woman is referred for headache, a 5 kg weight loss over four months and recurrent mild anaemia. Total plasma protein is 87 g/L (57 to 82) and albumin 34 g/L (34 to 50). Total calcium is 2.90 mmol/L (2.18 to 2.60). At follow-up, with her total calcium still raised, ionised calcium is 1.18 mmol/L (1.10 to 1.30) and PTH 4.8 pmol/L (2.0 to 9.3). Protein electrophoresis shows a monoclonal IgG kappa paraprotein at 32 g/L.",
  "qs": [
   {
    "q": "Which calcium fraction explains her raised total calcium?",
    "options": [
     "The ionised fraction, set free from her plasma proteins",
     "The fraction bound to proteins, which the kidney cannot filter",
     "The fraction complexed with salts such as citrate and phosphate",
     "The ionised fraction, shifted off albumin by a change in pH"
    ],
    "why": "About half of serum calcium is bound to proteins and cannot be filtered by the kidney, while 45% is ionised and 5% is complexed with salts. Her ionised calcium and PTH are normal, so her active calcium is normal, and the excess lies in the protein-bound fraction. The authors showed that the IgG kappa paraprotein binds calcium, which made the total calcium rise without true hypercalcaemia.",
    "notes": [
     "Her ionised calcium is 1.18 mmol/L, inside its range, so this fraction is not raised.",
     "",
     "The complexed fraction is only about 5% of serum calcium, and the paraprotein is a protein, not a salt.",
     "pH changes move calcium between the ionised and bound forms, but her ionised calcium is normal, so the excess is not ionised."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-calcium/06.webp",
      "lec": "Calcium-phosphate balance",
      "n": 6
     },
     {
      "src": "files/slides/biochem-calcium/16.webp",
      "lec": "Calcium-phosphate balance",
      "n": 16
     },
     {
      "src": "files/slides/biochem-calcium/21.webp",
      "lec": "Calcium-phosphate balance",
      "n": 21
     },
     {
      "src": "files/slides/biochem-calcium/22.webp",
      "lec": "Calcium-phosphate balance",
      "n": 22
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Hematologists/Physicians Need to Be Aware of Pseudohypercalcemia in Monoclonal Gammopathy: Lessons from a Case Report",
   "j": "Mennens SFBJ et al. Case Reports in Hematology, 2024",
   "pub": "Case Reports in Hematology, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11347025"
  },
  "dx": "Smouldering myeloma with 50% monoclonal plasma cells in the marrow, and pseudohypercalcaemia caused by calcium binding to the IgG kappa paraprotein. Myeloma staging and treatment are beyond the course."
 },
 {
  "id": "biochem-v-ca-phosphate-low",
  "subject": "biochem",
  "lecs": [
   "biochem-calcium"
  ],
  "title": "Stones and a low phosphorus",
  "stem": "A 38-year-old man with occasional alcohol use and recurrent kidney stones is admitted with his second episode of pancreatitis in four months. Calcium is 12.9 mg/dL (9 to 11), albumin 4.5 g/dL (3.7 to 5.3) and phosphorus 2.2 mg/dL (2.5 to 5.0). Intact PTH is 105.9 pg/mL (18.5 to 88.0), 25-OH vitamin D 11.22 ng/mL (deficiency below 20) and creatinine 0.68 mg/dL (0.4 to 1.4).",
  "qs": [
   {
    "q": "Which hormone excess best explains his phosphorus together with his calcium?",
    "options": [
     "Cortisol, acting on bone and the gut",
     "PTH, acting on bone, gut and kidney",
     "Calcitonin, acting mainly on the bone",
     "Calcitriol, acting on bone, gut and kidney"
    ],
    "why": "His albumin is normal, so his high calcium is real, and his PTH is high in the face of it. PTH activates bone decalcification, intestinal absorption and renal reabsorption of calcium, and the course sums up its action as hypercalcaemic and hypophosphataemic, the pattern he shows. Slide 16 calls its action on phosphorus inverse at all three tissues, which oversimplifies. Beyond the course, bone resorption releases phosphate too, and the fall comes from the kidney, where PTH lowers phosphate reabsorption so phosphate is lost in the urine. A right parathyroid adenoma was removed.",
    "notes": [
     "Cortisol decreases calcium absorption and bone mineralisation, so it would not raise calcium, and the course does not make it a regulator of calcaemia.",
     "",
     "Calcitonin is hypocalcaemic and hypophosphataemic. It would lower his calcium, not raise it.",
     "Calcitriol acts on the same three organs but is hypercalcaemic and hyperphosphataemic, so an excess would raise his phosphorus, not lower it."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-calcium/16.webp",
      "lec": "Calcium-phosphate balance",
      "n": 16
     },
     {
      "src": "files/slides/biochem-calcium/17.webp",
      "lec": "Calcium-phosphate balance",
      "n": 17
     },
     {
      "src": "files/slides/biochem-calcium/18.webp",
      "lec": "Calcium-phosphate balance",
      "n": 18
     },
     {
      "src": "files/slides/biochem-calcium/19.webp",
      "lec": "Calcium-phosphate balance",
      "n": 19
     },
     {
      "src": "files/slides/biochem-calcium/22.webp",
      "lec": "Calcium-phosphate balance",
      "n": 22
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Unveiling the hidden culprit: Parathyroid adenoma induced recurrent renal calculus and pancreatitis, a case report",
   "j": "Pandit AK et al. Clinical Case Reports, 2024",
   "pub": "Clinical Case Reports, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11300816"
  },
  "dx": "Primary hyperparathyroidism from a right parathyroid adenoma, removed surgically, with hypercalcaemia, recurrent kidney stones and pancreatitis. The link between hypercalcaemia and pancreatitis is beyond the course."
 },
 {
  "id": "biochem-v-ca-milkshake-urine",
  "subject": "biochem",
  "lecs": [
   "biochem-calcium"
  ],
  "title": "A grandmother's protein shakes",
  "stem": "A 17-year-old boy has drunk homemade protein shakes, into which his grandmother mixed vitamin D3 powder, every day for about a year. He has abdominal pain, knee pain, anorexia, nausea and vomiting. Corrected calcium is 13.2 mg/dL (8.4 to 10.2), phosphorus 2.9 mg/dL (2.5 to 4.5) and PTH 6.9 pg/mL (7.5 to 53.5). 25(OH)D is 594 ng/mL (30 to 100) and 1,25(OH)2D 101 pg/mL (19 to 83). His 24-hour urine calcium is 614.2 mg/24h (100 to 300).",
  "qs": [
   {
    "q": "Calcitriol increases renal tubular reabsorption of calcium. Why is his urine calcium still so high?",
    "options": [
     "Protein-bound calcium starts to be filtered once calcaemia becomes high",
     "Fluid lost by vomiting concentrates the calcium in his 24 hour urine",
     "Calciuria follows calcaemia, which outweighs calcitriol's tubular effect",
     "Calcitriol lowers tubular reabsorption once its blood level becomes high"
    ],
    "why": "Only ultrafiltrable calcium, about half of blood calcium, is filtered, and most of it is normally reabsorbed. The course states that calciuria depends on calcaemia: when calcaemia is low all the filtered calcium is reabsorbed, and when it is high more of it reaches the urine. His calcaemia of 13.2 mg/dL from vitamin D excess therefore raises his calciuria despite calcitriol's tubular action. Calciuria is not a measure of reabsorption alone, and his acute kidney injury is beyond the course.",
    "notes": [
     "Calcium bound to proteins is the non-diffusible half and is not filtered by the glomerulus. Only ultrafiltrable calcium reaches the urine.",
     "A 24-hour urine calcium is the amount lost in a day, not a concentration, so concentrating the urine does not raise it.",
     "",
     "The course gives calcitriol one renal action, an increase in tubular reabsorption that decreases calciuria, whatever its level."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-calcium/06.webp",
      "lec": "Calcium-phosphate balance",
      "n": 6
     },
     {
      "src": "files/slides/biochem-calcium/08.webp",
      "lec": "Calcium-phosphate balance",
      "n": 8
     },
     {
      "src": "files/slides/biochem-calcium/18.webp",
      "lec": "Calcium-phosphate balance",
      "n": 18
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Vitamin D Intoxication in an Adolescent due to Over-Supplementation: A Case Report and Review of Literature",
   "j": "Gordon L et al. AACE Endocrinology and Diabetes, 2025",
   "pub": "AACE Endocrinology and Diabetes, 2025",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12866089"
  },
  "dx": "Iatrogenic vitamin D intoxication with symptomatic hypercalcaemia and acute kidney injury, treated with fluids, furosemide and a low-calcium diet. The treatment choices are beyond the course."
 },
 {
  "id": "biochem-v-ca-syringe-after-edta",
  "subject": "biochem",
  "lecs": [
   "biochem-calcium"
  ],
  "title": "Critical values in a well patient",
  "stem": "A 45-year-old man with no complaints has blood drawn at home: first a serum tube, then a K3EDTA tube, then a lithium heparin syringe on the same holder. The serum tube gives potassium 4.8 mmol/L (3.5 to 5.1) and total calcium 2.36 mmol/L (2.15 to 2.55). The syringe gives potassium 8.5 mmol/L, total calcium 1.48 mmol/L and free calcium 0.15 mmol/L (1.15 to 1.33).",
  "qs": [
   {
    "q": "Which explanation fits the syringe results best?",
    "options": [
     "Haemolysis in the syringe, releasing potassium and diluting calcium",
     "Lithium heparin in the syringe, binding the calcium of the sample",
     "Clot activator carried over from the serum tube, taking up calcium",
     "K3EDTA carried over into the syringe, complexing calcium in it"
    ],
    "why": "Only the syringe filled after the K3EDTA tube is abnormal, with potassium high and calcium very low. The course forbids EDTA, citrate and oxalate for calcium because they complex calcium, and K3EDTA also brings potassium. A second draw without the EDTA tube gave normal results, potassium 4.5 mmol/L and calcium 2.38 mmol/L in the syringe.",
    "notes": [
     "Haemolysis raises potassium, but red cells cannot dilute calcium down to a free calcium of 0.15 mmol/L. Only a calcium chelator does that.",
     "The course forbids EDTA, citrate and oxalate for calcium, not heparin, and heparin would not raise potassium to 8.5 mmol/L.",
     "The additives the course names as complexing calcium are EDTA, citrate and oxalate. A clot activator is not among them and brings no potassium.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-calcium/20.webp",
      "lec": "Calcium-phosphate balance",
      "n": 20
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Incorrect order of draw could be mitigate the patient safety: a phlebotomy management case report",
   "j": "Lima-Oliveira G et al. Biochemia Medica, 2013",
   "pub": "Biochemia Medica, 2013",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3900060"
  },
  "dx": "Spurious hypocalcaemia and hyperkalaemia from K3EDTA carry-over into a blood gas syringe filled after the EDTA tube. The order of draw recommendations are beyond the course."
 },
 {
  "id": "biochem-v-ca-low-albumin",
  "subject": "biochem",
  "lecs": [
   "biochem-calcium"
  ],
  "title": "A low calcium with a low albumin",
  "stem": "A 62-year-old woman with cirrhosis has leg oedema and ascites. Her fasting total calcium is 2.05 mmol/L and her serum albumin 28 g/L.",
  "qs": [
   {
    "q": "Using the course formula, what is her corrected calcium and what does it show?",
    "options": [
     "2.65 mmol/L, a mild hypercalcaemia after correction",
     "2.35 mmol/L, a normal calcium after correction",
     "2.05 mmol/L, a true hypocalcaemia that needs treatment",
     "1.75 mmol/L, a marked hypocalcaemia after correction"
    ],
    "why": "Half of serum calcium is bound to proteins, mainly albumin, so a fall in albumin lowers total calcium without changing the active ionised fraction. The course corrects it with corrected calcium = measured calcium in mmol/L + (40 minus albumin in g/L)/40, here 2.05 + 12/40 = 2.05 + 0.30 = 2.35 mmol/L. That lies inside the slide's reference values of 85 to 105 mg/L, about 2.12 to 2.62 mmol/L, so her low total calcium is explained by her low albumin. This is a teaching case.",
    "notes": [
     "This adds the correction twice, 0.60 instead of 0.30. One correction gives 2.35 mmol/L.",
     "",
     "This is the measured value. With an albumin of 28 g/L, the course requires correction before calling it low.",
     "This subtracts the correction. Low albumin hides calcium, so the correction is added, giving 2.35 mmol/L."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-calcium/06.webp",
      "lec": "Calcium-phosphate balance",
      "n": 6
     },
     {
      "src": "files/slides/biochem-calcium/20.webp",
      "lec": "Calcium-phosphate balance",
      "n": 20
     },
     {
      "src": "files/slides/biochem-calcium/21.webp",
      "lec": "Calcium-phosphate balance",
      "n": 21
     }
    ],
    "answer": 1
   }
  ],
  "teach": true
 }
]);
