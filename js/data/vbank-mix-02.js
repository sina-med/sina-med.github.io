/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "mix02-rhythm-drug-weight",
  "subject": "semio",
  "lecs": [
   "semio-endo-thyroid",
   "biochem-thyroid"
  ],
  "title": "Losing weight on a heart rhythm drug",
  "stem": "A 66-year-old man takes amiodarone for atrial fibrillation. He presents with a fast heart rate, breathlessness on ordinary effort and unexplained weight loss. His TSH is below 0.05 mIU/L, free T3 13.9 pmol/L and free T4 72 pmol/L.",
  "qs": [
   {
    "q": "Which heart finding also belongs to his thyrotoxicosis syndrome, and which property of his drug does the course link to hyperthyroidism?",
    "options": [
     "A diastolic murmur, mostly at the base, and the iodine in its molecule",
     "A diastolic murmur, mostly at the base, and its triggering of antibodies to the TSH receptor",
     "A systolic murmur, mostly at the apex, and its triggering of antibodies to the TSH receptor",
     "A systolic murmur, mostly at the apex, and the iodine in its molecule"
    ],
    "why": "From the thyroid semiology lecture: weight loss, a persistent fast heart rate and exertional breathlessness belong to the thyrotoxicosis syndrome common to all causes of hyperthyroidism, whose cardiovascular signs also include loud, ringing heart sounds and a systolic murmur heard mostly at the apex. From the thyroid hormones lecture: amiodarone is an antiarrhythmic whose structure includes iodine, listed as a cause of iatrogenic hyperthyroidism, which is why thyroid function is checked before it is prescribed and every 6 months afterwards. The authors could not settle the mechanism in this man and thought a destructive thyroiditis from the drug possible, which is why prednisone was added to carbimazole (beyond the course).",
    "notes": [
     "The thyrotoxicosis syndrome brings a systolic murmur heard mostly at the apex, not a diastolic one at the base. The iodine link to the drug is right.",
     "The murmur of thyrotoxicosis is systolic and mostly apical, and the lecture blames the iodine in the drug molecule, not antibodies.",
     "The murmur is right, but the lecture links amiodarone to hyperthyroidism through the iodine its structure contains. Antibodies stimulating the TSH receptor define Graves disease.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-thyroid/20.webp",
      "lec": "Thyroid semiology",
      "n": 20
     },
     {
      "src": "files/slides/semio-endo-thyroid/25.webp",
      "lec": "Thyroid semiology",
      "n": 25
     },
     {
      "src": "files/slides/biochem-thyroid/30.webp",
      "lec": "Thyroid hormones",
      "n": 30
     },
     {
      "src": "files/slides/biochem-thyroid/32.webp",
      "lec": "Thyroid hormones",
      "n": 32
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Cardiac evaluation in amiodarone-induced thyroid dysfunction with suspected cardiac ischemia?: a case report and review of the literature",
   "j": "Aubry Y et al. Journal of Medical Case Reports, 2024",
   "pub": "Journal of Medical Case Reports, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11064290/"
  },
  "dx": "Amiodarone-induced thyrotoxicosis in a man treated for atrial fibrillation, managed with carbimazole and then prednisone."
 },
 {
  "id": "mix02-thirsty-after-surgery",
  "subject": "semio",
  "lecs": [
   "semio-endo-pituitary",
   "biochem-water"
  ],
  "title": "Thirsty the day after surgery",
  "stem": "A 42-year-old man has a large non-functioning pituitary macroadenoma that extends upward out of the sella. Part of it is removed through a subfrontal approach. On the first day after surgery he passes 200 mL of urine an hour and complains of thirst. His sodium is 149 mEq/L, plasma osmolality 301 mOsm/kg and urine osmolality 293 mOsm/kg.",
  "qs": [
   {
    "q": "Which visual problem had the upward extension of his tumour most likely caused, and which dehydration does he now have?",
    "options": [
     "Double vision with a drooping eyelid, and an intracellular dehydration",
     "Loss of the outer visual field of both eyes, and an extracellular dehydration",
     "Loss of the outer visual field of both eyes, and an intracellular dehydration",
     "Double vision with a drooping eyelid, and an extracellular dehydration"
    ],
    "why": "From the pituitary semiology lecture: the optic chiasm lies above the pituitary and the cavernous sinuses on both sides. A suprasellar extension compresses the chiasm and gives a bitemporal visual loss, while compression of nerves III, IV and VI gives double vision and a drooping eyelid. The same lecture shows arginine vasopressin deficiency after a hypothalamic pituitary disruption, with too little AVP, polyuria and thirst. From the hydro-electrolytic lecture: ADH reabsorbs water alone in the collecting ducts, so without it free water is lost, a water cause of hypernatraemia, and diabetes insipidus causes an intracellular dehydration. His high sodium and osmolality, with a urine no more concentrated than his plasma, fit this. He had a bitemporal hemianopsia before surgery, and his tumour also invaded both cavernous sinuses.",
    "notes": [
     "His pure water loss is an intracellular dehydration, but double vision and a drooping eyelid come from the nerves in the cavernous sinuses beside the sella. Above the sella lies the optic chiasm, whose compression takes the outer half of both visual fields.",
     "The visual loss is right, but losing water alone concentrates the plasma and draws water out of the cells, an intracellular dehydration with thirst. Extracellular dehydration follows the loss of isotonic fluid, as in vomiting or diarrhoea.",
     "",
     "Upward extension reaches the optic chiasm, not the nerves of eye movement in the cavernous sinuses, and losing water alone dehydrates the cells."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-pituitary/04.webp",
      "lec": "Pituitary semiology",
      "n": 4
     },
     {
      "src": "files/slides/semio-endo-pituitary/22.webp",
      "lec": "Pituitary semiology",
      "n": 22
     },
     {
      "src": "files/slides/semio-endo-pituitary/24.webp",
      "lec": "Pituitary semiology",
      "n": 24
     },
     {
      "src": "files/slides/semio-endo-pituitary/35.webp",
      "lec": "Pituitary semiology",
      "n": 35
     },
     {
      "src": "files/slides/biochem-water/17.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 17
     },
     {
      "src": "files/slides/biochem-water/21.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 21
     },
     {
      "src": "files/slides/biochem-water/29.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 29
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "A challenging coexistence of central diabetes insipidus and cerebral salt wasting syndrome: a case report",
   "j": "Costa MM et al. Journal of Medical Case Reports, 2018",
   "pub": "Journal of Medical Case Reports, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6048751/"
  },
  "dx": "Central diabetes insipidus after partial resection of a non-functioning pituitary macroadenoma, later combined with cerebral salt wasting."
 },
 {
  "id": "mix02-pancreas-watery",
  "subject": "semio",
  "lecs": [
   "semio-gi-diarrhoea",
   "biochem-water"
  ],
  "title": "Three months of watery stools",
  "stem": "A 33-year-old woman has had multiple watery, non-bloody stools a day for 3 months, lately nearly 8 a day, and has lost 50 pounds. She now has severe generalized weakness and muscle pain and finds it hard to walk. Stool cultures are negative, and imaging shows a 4.0 cm mass in the tail of the pancreas.",
  "qs": [
   {
    "q": "Which mechanism of chronic diarrhoea fits her, and which potassium disorder best explains her weakness?",
    "options": [
     "Secretory, persisting during fasting, with a high potassium",
     "Osmotic, stopping with fasting, with a high potassium",
     "Osmotic, stopping with fasting, with a low potassium",
     "Secretory, persisting during fasting, with a low potassium"
    ],
    "why": "From the diarrhoea lecture: diarrhoea lasting more than 4 weeks is chronic. Secretory diarrhoea is an active hypersecretion of water and electrolytes, profuse and watery, that persists during fasting, and endocrine tumours such as a VIPoma cause it, while osmotic diarrhoea is moderate and stops with fasting. From the hydro-electrolytic lecture: digestive losses through diarrhoea cause hypokalaemia, below 3.5 mmol/L, whose neuromuscular signs are cramps and hypotonia, while cell lysis, as in burns, raises potassium instead. Her potassium was 1.7 mEq/L. A very low potassium can itself damage muscle, as it did in her (beyond the course).",
    "notes": [
     "Her diarrhoea is secretory, but months of profuse diarrhoea are a digestive loss of potassium, a listed cause of hypokalaemia with cramps and hypotonia. The lecture ties a high potassium to cell lysis, as in burns, and to renal failure.",
     "Profuse watery diarrhoea from an endocrine tumour is secretory and persists during fasting, and digestive losses lower potassium rather than raise it.",
     "A low potassium is right, but osmotic diarrhoea comes from osmotically active substances such as lactulose and is moderate. Profuse watery diarrhoea from an endocrine tumour such as a VIPoma is secretory.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-diarrhoea/04.webp",
      "lec": "Diarrhoea",
      "n": 4
     },
     {
      "src": "files/slides/semio-gi-diarrhoea/18.webp",
      "lec": "Diarrhoea",
      "n": 18
     },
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
      "src": "files/slides/biochem-water/23.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 23
     },
     {
      "src": "files/slides/biochem-water/24.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 24
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Successful Treatment of Hypokalemic Rhabdomyolysis Caused by a Pancreatic VIPoma: A Case Report",
   "j": "Ramirez S et al. American Journal of Case Reports, 2019",
   "pub": "American Journal of Case Reports, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6883984/"
  },
  "dx": "Pancreatic VIPoma, a well differentiated neuroendocrine carcinoma, causing secretory diarrhoea and hypokalaemic rhabdomyolysis."
 },
 {
  "id": "mix02-slow-wide-beats",
  "subject": "semio",
  "lecs": [
   "semio-cv-arrhythmia",
   "biochem-water"
  ],
  "title": "Fainting at the doctor's office",
  "stem": "A 51-year-old man with known renal insufficiency faints at his doctor's office after several days of progressive weakness and fatigue. His ECG shows a heart rate of 39 beats per minute and a QRS duration of 173 ms, and he is hypotensive. His creatinine is 3.3 mg/dL, against a baseline of 1.7 mg/dL.",
  "qs": [
   {
    "q": "How should his QRS be read, and which electrolyte disorder best explains his ECG?",
    "options": [
     "Wide, from slowed ventricular depolarization, due to a low serum potassium",
     "Within normal limits, with the slow rate starting in the atria, due to a high potassium",
     "Wide, from slowed ventricular depolarization, due to a high serum potassium",
     "Within normal limits, with the slow rate starting in the atria, due to a low potassium"
    ],
    "why": "From the arrhythmia lecture: the QRS complex is ventricular depolarization and lasts 0.08 to 0.12 s in adults, so 0.173 s is a wide QRS. From the hydro-electrolytic lecture: absent renal elimination of potassium in renal failure causes hyperkalaemia, and above 6.5 mmol/L cardiac conduction disturbances occur and the prognosis is vital. His potassium was 8.6 mmol/L.",
    "notes": [
     "The QRS is wide, but renal failure stops potassium elimination and raises it. Above 6.5 mmol/L the lecture warns of cardiac conduction disturbances.",
     "A QRS of 173 ms, 0.173 s, is above the 0.08 to 0.12 s range, so it is wide, which reflects slowed depolarization of the ventricles.",
     "",
     "His QRS is wide, not normal, and failing kidneys raise potassium rather than lower it."
    ],
    "slides": [
     {
      "src": "files/slides/semio-cv-arrhythmia/11.webp",
      "lec": "Arrhythmias",
      "n": 11
     },
     {
      "src": "files/slides/semio-cv-arrhythmia/12.webp",
      "lec": "Arrhythmias",
      "n": 12
     },
     {
      "src": "files/slides/biochem-water/22.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 22
     },
     {
      "src": "files/slides/biochem-water/24.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 24
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Trimethoprim/Sulfamethoxazole-Induced Bradycardia, Renal Failure, AV-Node Blockers, Shock and Hyperkalemia Syndrome",
   "j": "Diribe N et al. Clinical Practice and Cases in Emergency Medicine, 2019",
   "pub": "Clinical Practice and Cases in Emergency Medicine, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6682249/"
  },
  "dx": "BRASH syndrome with complete heart block and a potassium of 8.6 mmol/L, set off by trimethoprim sulfamethoxazole in a man taking carvedilol and eplerenone."
 },
 {
  "id": "mix02-breathless-flat",
  "subject": "semio",
  "lecs": [
   "semio-cv-lhf",
   "biochem-cardiac"
  ],
  "title": "Three weeks of breathlessness at night",
  "stem": "A previously healthy 45-year-old woman has had three weeks of progressive breathlessness, worse when she lies flat, and she wakes at night short of breath. She also has nausea and has lost 15 pounds. On examination there are crackles at both lung bases.",
  "qs": [
   {
    "q": "Which failing side of the heart and which blood marker best fit her picture?",
    "options": [
     "The right side, with a raised NT-proBNP from overloaded heart muscle cells",
     "The left side, with a raised troponin from necrotic heart muscle cells",
     "The right side, with a raised troponin from necrotic heart muscle cells",
     "The left side, with a raised NT-proBNP from overloaded heart muscle cells"
    ],
    "why": "From the left heart failure lecture: when the left ventricle fails, blood backs up into the pulmonary veins, and pulmonary oedema gives breathlessness, orthopnoea, paroxysmal nocturnal dyspnoea and crackles. From the cardiac exploration lecture: BNP and NT-proBNP, secreted mainly by cardiomyocytes, rise in heart failure with fluid overload and allow its diagnosis, whereas troponin is the marker of acute coronary syndrome. Her NT-proBNP was 6305 against a reference below 900, and her troponin was normal. She also had a raised jugular venous pressure and leg oedema, signs of right-sided failure, as her cardiomyopathy affected both ventricles.",
    "notes": [
     "NT-proBNP is the right marker, but orthopnoea, nocturnal breathlessness and basal crackles are the signs of pulmonary oedema that the lecture ties to left heart failure.",
     "Her picture is left sided, but troponin is the marker of acute coronary syndrome and myocyte damage. The lecture gives BNP and NT-proBNP as the markers that diagnose heart failure.",
     "Her signs come from congested lungs, so the left side, and troponin marks myocyte damage and diagnoses coronary syndromes, while BNP and NT-proBNP diagnose heart failure.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-cv-lhf/02.webp",
      "lec": "Left heart failure",
      "n": 2
     },
     {
      "src": "files/slides/semio-cv-lhf/22.webp",
      "lec": "Left heart failure",
      "n": 22
     },
     {
      "src": "files/slides/semio-cv-lhf/23.webp",
      "lec": "Left heart failure",
      "n": 23
     },
     {
      "src": "files/slides/biochem-cardiac/04.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 4
     },
     {
      "src": "files/slides/biochem-cardiac/09.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 9
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Heart in Disguise: Unmasking a Novel Gene Deletion in Dilated Cardiomyopathy",
   "j": "Sun M et al. Cureus, 2024",
   "pub": "Cureus, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10984555/"
  },
  "dx": "Dilated cardiomyopathy with an ejection fraction of 15% from a deletion of DMD exons 49 to 51 (dystrophinopathy)."
 },
 {
  "id": "mix02-two-normal-troponins",
  "subject": "semio",
  "lecs": [
   "semio-cv-angina",
   "biochem-cardiac"
  ],
  "title": "Pressure in the chest on exertion",
  "stem": "A 61-year-old man had about 30 minutes of pressure-like chest discomfort during exertion, spreading to his neck and left arm, with sweating, palpitations and breathlessness. His ECG on arrival shows no ST segment changes. His high-sensitivity troponin is 12 ng/L on admission and 11 ng/L four hours later.",
  "qs": [
   {
    "q": "Which ECG change would an attack of his kind of angina typically show, and what do his two troponins show?",
    "options": [
     "ST segment depression, and necrosis not yet excluded, as troponin first rises near the 14th hour",
     "ST segment elevation, and necrosis not yet excluded, as troponin first rises near the 14th hour",
     "ST segment depression, and no necrosis, as a high-sensitivity troponin rises within about 2 hours",
     "ST segment elevation, and no necrosis, as a high-sensitivity troponin rises within about 2 hours"
    ],
    "why": "From the angina lecture: angina is transient ischaemia with no infarction. Pain brought on by exertion comes from a narrowed, obstructed artery, and during attacks this obstructive angina gives ST segment depression from subendocardial ischaemia, while vasospastic, Prinzmetal angina comes at rest, often at night, with ST segment elevation from transmural ischaemia. From the cardiac exploration lecture: the high-sensitivity test detects the rise of troponin about 2 hours after chest pain, against 4 hours for the classic test, with a peak around the 14th hour. Two normal high-sensitivity values, the second taken 4 hours after admission, therefore fit ischaemia without necrosis. Angiography later showed a 99% ostial LAD stenosis, and the authors discussed his picture as a possible unstable angina.",
    "notes": [
     "ST depression is right for exertional, obstructive angina, but the 14th hour is the troponin peak, not its first rise. A high-sensitivity test turns positive about 2 hours after the pain.",
     "ST elevation belongs to vasospastic angina at rest, and troponin peaks, rather than first rises, near the 14th hour. A high-sensitivity test detects the rise after about 2 hours.",
     "",
     "His troponins do exclude necrosis, but ST elevation during attacks marks vasospastic, Prinzmetal angina, which comes at rest, often at night. Pain on exertion from a narrowed artery gives ST depression."
    ],
    "slides": [
     {
      "src": "files/slides/semio-cv-angina/05.webp",
      "lec": "Angina pectoris",
      "n": 5
     },
     {
      "src": "files/slides/semio-cv-angina/13.webp",
      "lec": "Angina pectoris",
      "n": 13
     },
     {
      "src": "files/slides/semio-cv-angina/15.webp",
      "lec": "Angina pectoris",
      "n": 15
     },
     {
      "src": "files/slides/semio-cv-angina/20.webp",
      "lec": "Angina pectoris",
      "n": 20
     },
     {
      "src": "files/slides/semio-cv-angina/23.webp",
      "lec": "Angina pectoris",
      "n": 23
     },
     {
      "src": "files/slides/biochem-cardiac/06.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 6
     },
     {
      "src": "files/slides/biochem-cardiac/08.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 8
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Polymorphic Ventricular Tachycardia (PMVT) in a Patient With Troponin-Negative Chest Pain: A Case Report and Literature Review",
   "j": "Baruah AB et al. Cureus, 2025",
   "pub": "Cureus, 2025",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12208511/"
  },
  "dx": "Critical 99% ostial LAD stenosis causing exertional ischaemia without infarction, with polymorphic ventricular tachycardia, treated by PCI."
 },
 {
  "id": "mix02-mass-above-kidney",
  "subject": "semio",
  "lecs": [
   "semio-endo-adrenal",
   "biochem-adrenal-medulla"
  ],
  "title": "Palpitations and a pressure of 199/93",
  "stem": "A 57-year-old woman has been treated with insulin for diabetes for years. She reports intermittent palpitations, and nausea and vomiting when she cycles. Her blood pressure is 199/93 mmHg, and ultrasound shows a 120 mm mass above the left kidney. Her plasma normetanephrine is 17,856 pmol/L.",
  "qs": [
   {
    "q": "Which two symptoms complete the classic triad of her tumour with palpitations, and which receptors help explain her diabetes?",
    "options": [
     "Headache and sweating, with beta 1 receptors in her liver breaking down glycogen",
     "Headache and sweating, with beta 2 receptors in her liver breaking down glycogen",
     "Fever and losing weight, with beta 2 receptors in her liver breaking down glycogen",
     "Fever and losing weight, with beta 1 receptors in her liver breaking down glycogen"
    ],
    "why": "From the adrenal semiology lecture: a pheochromocytoma is a tumour of the chromaffin cells of the adrenal medulla that secretes catecholamines. Its paroxysmal symptoms form the triad of headache, sweating and palpitations, while weight loss, fever, heat intolerance and glucose intolerance or diabetes are listed apart as signs of hypermetabolism. From the adrenal medulla lecture: beta 2 receptors in the liver stimulate glycogenolysis, while beta 1 receptors act on the heart and on adipose tissue. Alpha 2 receptors on the insulin-secreting cells of the pancreas also reduce insulin secretion, which adds to her diabetes (beyond the course). Her diabetes remitted after the tumour was removed.",
    "notes": [
     "Headache and sweating complete the triad, but the lecture places liver glycogenolysis on beta 2 receptors. Beta 1 receptors act on the heart, raising its strength and rate, and on adipose tissue, stimulating lipolysis.",
     "",
     "Beta 2 receptors in the liver are right, but weight loss and fever are listed as signs of hypermetabolism. The triad of the paroxysms is headache, sweating and palpitations.",
     "The triad is headache, sweating and palpitations, with weight loss and fever listed apart as hypermetabolism, and liver glycogenolysis runs through beta 2 receptors, while beta 1 receptors act on the heart and fat."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-adrenal/71.webp",
      "lec": "Adrenal semiology",
      "n": 71
     },
     {
      "src": "files/slides/semio-endo-adrenal/73.webp",
      "lec": "Adrenal semiology",
      "n": 73
     },
     {
      "src": "files/slides/semio-endo-adrenal/75.webp",
      "lec": "Adrenal semiology",
      "n": 75
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/08.webp",
      "lec": "Adrenal medulla hormones",
      "n": 8
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Remission of longstanding insulin-treated diabetes mellitus following surgical resection of pheochromocytoma",
   "j": "Leng OM et al. AACE Clinical Case Reports, 2019",
   "pub": "AACE Clinical Case Reports, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6876972/"
  },
  "dx": "Left adrenal pheochromocytoma causing diabetes that had been labelled type 1, which remitted after adrenalectomy."
 },
 {
  "id": "mix02-rings-and-ascites",
  "subject": "semio",
  "lecs": [
   "semio-gi-ascites",
   "biochem-hepatic"
  ],
  "title": "A slit-lamp finding in a jaundiced man",
  "stem": "A 32-year-old man with known alcoholic liver disease has had two weeks of worsening abdominal distension and yellowing of his skin. His sclerae are markedly icteric and his abdomen is protuberant with a fluid wave, and imaging shows cirrhosis with large-volume ascites. Slit-lamp examination shows Kayser-Fleischer rings, and his serum ceruloplasmin is low at 17.6 mg/dL.",
  "qs": [
   {
    "q": "Which ascitic fluid protein level would you expect, and why can his low ceruloplasmin not, on its own, prove a disorder of copper metabolism?",
    "options": [
     "Above 25 g/L, an exudate, and as an acute phase protein ceruloplasmin falls with inflammation",
     "Below 25 g/L, a transudate, and as an acute phase protein ceruloplasmin falls with inflammation",
     "Below 25 g/L, a transudate, and his failing liver may simply make less ceruloplasmin",
     "Above 25 g/L, an exudate, and his failing liver may simply make less ceruloplasmin"
    ],
    "why": "From the ascites lecture: ascitic fluid with a protein level below 25 g/L is a transudate and above 25 g/L an exudate, and decompensated cirrhosis is the first cause of transudative ascites, combining ascites with signs of portal hypertension and of liver failure such as jaundice. From the hepatic exploration lecture: ceruloplasmin is made by the liver to transport copper, it is an acute phase protein of inflammation, and it collapses both in Wilson disease and in liver failure, from absent synthesis. His ascitic protein was 0.4 g/dL, 4 g/L. In his decompensated cirrhosis a low ceruloplasmin is therefore not specific, and the diagnosis also rested on the Kayser-Fleischer rings and a high 24 hour urine copper (beyond the course).",
    "notes": [
     "Cirrhosis gives a transudate, below 25 g/L, and as an acute phase protein ceruloplasmin tends to rise, not fall, with inflammation.",
     "A transudate is right, but the lecture calls ceruloplasmin an acute phase protein of inflammation, which means inflammation tends to raise it, not lower it.",
     "",
     "The liver reason is right, but cirrhosis is the first cause of transudative ascites, with a protein level below 25 g/L. An exudate above 25 g/L points to tuberculosis or carcinomatosis."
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
      "src": "files/slides/semio-gi-ascites/33.webp",
      "lec": "Ascites",
      "n": 33
     },
     {
      "src": "files/slides/biochem-hepatic/46.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 46
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Wilson disease: a diagnostic challenge in a patient with alcoholic liver disease",
   "j": "Patel R. BMJ Case Reports, 2019",
   "pub": "BMJ Case Reports, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6827920/"
  },
  "dx": "Wilson disease with concomitant alcoholic liver disease, decompensated cirrhosis and large-volume ascites."
 }
]);
