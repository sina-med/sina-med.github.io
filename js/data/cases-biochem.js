/* Clinical cases, each built on a published case report. */
SINA.cases = (SINA.cases || []).concat([
 {
  "id": "biochem-case-struggling-draw",
  "subject": "biochem",
  "lecs": [
   "biochem-preanalytical",
   "biochem-tutorial-1"
  ],
  "title": "A potassium that did not fit the baby",
  "stem": "A 10-month-old boy comes to the emergency department with fever and cough for one week and is treated for pneumonia. The first venous blood draw is difficult because he moves his arms and legs, so two nurses restrain him and a tourniquet is used, and blood is taken partly from a forearm and partly from a foot into a lithium heparin tube and a K3-EDTA tube. Plasma potassium is 6.9 mmol/L (reference 3.5 to 4.5), and reanalysis of the same plasma gives 7.1 mmol/L. His ECG is normal. Estimated free haemoglobin is 0.1 g/L, with no sign of haemolysis. A second sample taken 67 minutes later by an easy and quick collection from the other forearm shows a whole-blood potassium of 3.7 mmol/L.",
  "source": {
   "t": "A case of severe pseudohyperkalaemia due to muscle contraction",
   "j": "Van Elslande J et al. Biochemia Medica, 2020",
   "pub": "Biochemia Medica, 2020",
   "u": "https://biochemia-medica.com/en/journal/30/2/10.11613/BM.2020.021004"
  },
  "dx": "Pseudohyperkalaemia, most likely from potassium released by contracting muscle under venous stasis during a difficult draw. The authors reached it by excluding haemolysis, EDTA contamination, high cell counts and familial pseudohyperkalaemia.",
  "qs": [
   {
    "q": "Which feature of the first result should make the biologist suspect a preanalytical error and ask for an urgent repeat sample?",
    "options": [
     "A potassium above 6.5 mmol/L with a free haemoglobin of 0.1 g/L, which shows that the sample was haemolysed",
     "A potassium above the 6.5 mmol/L vital threshold with a normal ECG, after a restrained draw with a tourniquet",
     "A potassium above 6.5 mmol/L that reanalysis of the same plasma confirmed at 7.1, after a draw from two sites",
     "A potassium above 6.5 mmol/L in an infant with pneumonia, an infection the course lists as raising potassium"
    ],
    "why": "The course gives 6.5 mmol/L as the level where the vital prognosis is engaged, with cardiac conduction disturbances. A difficult draw with restraint and a tourniquet is full of known error sources, so a falsely high result is plausible. A normal ECG does not rule out dangerous hyperkalaemia, though. The right response is an urgent, well-taken repeat sample with cardiac monitoring, and treatment while waiting if true hyperkalaemia is clinically likely.",
    "notes": [
     "The stem says there was no sign of haemolysis, so the free haemoglobin does not show a haemolysed sample.",
     "",
     "Rerunning the same plasma only checks the analysis. A matching second reading does not point to an error made at the draw.",
     "The causes of hyperkalaemia on the slide are potassium overload, renal failure and cell lysis, not infection."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-water/24.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 24
     },
     {
      "src": "files/slides/biochem-preanalytical/58.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 58
     },
     {
      "src": "files/slides/biochem-preanalytical/42.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 42
     },
     {
      "src": "files/slides/biochem-preanalytical/59.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 59
     }
    ],
    "answer": 1
   },
   {
    "q": "What does the course recommend about the tourniquet to avoid this kind of error?",
    "options": [
     "Place it 7 to 10 cm above the site, not too tight, release it within 1 minute, and skip it when the vein is visible or palpable",
     "Place it close to the puncture point, firmly tightened, release it within 1 minute, and use it even when the vein is visible or palpable",
     "Place it close to the puncture point, not too tight, keep it on for the whole draw, and use it even when the vein is visible or palpable",
     "Place it 7 to 10 cm above the site, firmly tightened, keep it on for the whole draw, and skip it when the vein is visible or palpable"
    ],
    "why": "The slide sets the rules: 7 to 10 cm above the site, not too tight, released at the latest after 1 minute, and not used at all if the vein can be seen or felt. Prolonged stasis raises measured constituents, potassium by 6% in the slide table and some results by up to 10%.",
    "notes": [
     "",
     "It goes 7 to 10 cm above the site, a tight tourniquet close to the puncture point causes haemolysis, and it is not needed when the vein is visible.",
     "It goes 7 to 10 cm above the site, it is released after 1 minute at the latest, and it is not needed when the vein is visible or palpable.",
     "The tourniquet must not be too tight and must be released at the latest after 1 minute, because prolonged stasis raises the results."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-preanalytical/41.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 41
     },
     {
      "src": "files/slides/biochem-preanalytical/42.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 42
     },
     {
      "src": "files/slides/biochem-preanalytical/58.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 58
     }
    ],
    "answer": 0
   },
   {
    "q": "The authors excluded haemolysis. Which findings in this child are listed in the course as patient factors that favour haemolysis of a sample?",
    "options": [
     "His young age and the low blood volume of an infant of only 10 months",
     "A raised white cell count from the infection in his lower respiratory tract",
     "A high fever and the dehydration that can come with a pneumonia in infants",
     "Agitation and a difficult draw taken from two sites, one of them a foot"
    ],
    "why": "The course lists the patient condition among causes of haemolysis: agitation, anaemia, stress and the state of the veins, when they are small, distal, difficult or punctured several times. A struggling infant drawn with difficulty from a forearm and a foot ticks several of these boxes, which is why the free haemoglobin had to be checked.",
    "notes": [
     "Age and blood volume are not in the course list of patient factors for haemolysis.",
     "Infection and a high white count are not in the course list of haemolysis causes.",
     "Fever and dehydration are not in the course list, which names agitation, anaemia, stress and the state of the veins.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-preanalytical/58.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 58
     },
     {
      "src": "files/slides/biochem-preanalytical/59.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 59
     }
    ],
    "answer": 3
   },
   {
    "q": "A K3-EDTA tube was also filled. Suppose some K3-EDTA had been carried over into the heparin tube. Which pair of changes would you expect in that heparin plasma?",
    "options": [
     "A falsely high potassium together with a falsely high calcium, because EDTA releases bound calcium",
     "A falsely high potassium together with a falsely low calcium, because EDTA complexes calcium",
     "No change in either result, because additives only move between tubes when blood is poured across",
     "A falsely high potassium with an unchanged calcium, because EDTA acts on the potassium assay alone"
    ],
    "why": "The tube order exists to avoid transfer of additives between tubes. The calcium lecture forbids EDTA, citrate and oxalate for calcium because they complex it, and the electrolyte lecture forbids EDTA tubes for potassium because they give a false result. Combining these slide facts, a carry-over would add potassium and pull the measured calcium down, which is why the authors checked for EDTA contamination.",
    "notes": [
     "EDTA complexes calcium, it does not release it.",
     "",
     "The order of the tubes is respected precisely to avoid additive transfer during the draw itself.",
     "EDTA complexes calcium, which is why it is forbidden for the calcium assay."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-preanalytical/43.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 43
     },
     {
      "src": "files/slides/biochem-calcium/20.webp",
      "lec": "Calcium-phosphate balance",
      "n": 20
     },
     {
      "src": "files/slides/biochem-water/19.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 19
     }
    ],
    "answer": 1
   },
   {
    "q": "If the first tube had simply waited several hours at room temperature before analysis, how would its potassium and glucose have changed?",
    "options": [
     "Potassium would fall and glucose would rise, because cells take up potassium and release stored glucose",
     "Potassium would fall and glucose would fall, because cells take up potassium and keep consuming glucose",
     "Potassium would rise and glucose would rise, because cells release potassium and also release glucose",
     "Potassium would rise and glucose would fall, because cells release potassium and keep consuming glucose"
    ],
    "why": "The course says the delay between sampling and analysis should not exceed 2 hours. Beyond that glucose falls as blood cells consume it, while potassium and transaminases rise as they leave the cells, and the change is faster at 30 degrees than at 4 degrees.",
    "notes": [
     "Both directions are reversed: potassium leaves the cells and glucose is consumed.",
     "Potassium moves out of the cells into the serum, not into them.",
     "Blood cells consume glucose, so it falls.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-preanalytical/54.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 54
     },
     {
      "src": "files/slides/biochem-preanalytical/55.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 55
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "biochem-case-high-tsh-racing-heart",
  "subject": "biochem",
  "lecs": [
   "biochem-thyroid",
   "biochem-tutorial-2"
  ],
  "title": "A racing heart and a high TSH",
  "stem": "A 65-year-old man with no past medical history consults for palpitations. He has a diffuse, symmetrically enlarged thyroid, normal eyes and warm moist skin, and the ECG shows sinus tachycardia at 146 bpm. An initial TSH of 9 mU/l led to a diagnosis of hypothyroidism and he was started on levothyroxine. Later tests show TSH 10.15 mU/l (0.27 to 4.2), FT3 7.86 pmol/l (2.58 to 5.44) and FT4 28.63 pmol/l (12 to 22). Anti-thyroid peroxidase antibodies are 4.0 IU/ml (below 9.0).",
  "source": {
   "t": "A Case Report of a Thyrotropin-Secreting Pituitary Macroadenoma",
   "j": "Atwi B et al. Cureus, 2022",
   "pub": "Cureus, 2022",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9400375/"
  },
  "dx": "Central hyperthyroidism from a TSH-secreting pituitary macroadenoma, removed by transsphenoidal surgery. Treatment with somatostatin analogues is beyond the course.",
  "qs": [
   {
    "q": "How do you interpret his thyroid profile?",
    "options": [
     "Hyperthyroidism of peripheral origin, because FT4 and FT3 are high and the gland secretes on its own",
     "A normal profile, because a high TSH is the expected feedback answer to a high FT4 and FT3",
     "Hyperthyroidism of central origin, because FT4 and FT3 are high while TSH is high instead of suppressed",
     "Hypothyroidism of peripheral origin, because TSH is high and the thyroid fails to respond to it"
    ],
    "why": "FT4 makes the positive diagnosis of hyper or hypothyroidism, and TSH locates the fault centrally or peripherally. In peripheral hyperthyroidism the excess T4 exerts negative feedback and TSH falls. Here TSH is high despite high hormones, which is the central hyperthyroidism of the slides: a pituitary source of TSH permanently stimulates the thyroid.",
    "notes": [
     "A peripheral cause would suppress TSH by negative feedback, while his TSH is high.",
     "A rise in T4 exerts negative feedback on the axis, so TSH should fall, not rise.",
     "",
     "In hypothyroidism FT4 would be low, and his is high."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-thyroid/36.webp",
      "lec": "Thyroid hormones",
      "n": 36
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
     }
    ],
    "answer": 2
   },
   {
    "q": "Why was starting levothyroxine on the basis of the first TSH a mistake?",
    "options": [
     "TSH alone cannot make the diagnosis, FT4 is needed to tell hyperthyroidism from hypothyroidism",
     "TSH is secreted by the hypothalamus, so it reflects TRH output more than the thyroid itself",
     "Levothyroxine is T3, whose one day half-life is too short for the once daily dosing he was given",
     "Ultrasensitive TSH is designed for detecting very low values, so a high TSH result carries no real meaning"
    ],
    "why": "The lecture separates the roles of the two tests: FT4 gives the positive diagnosis and TSH the level of the fault. A high TSH reads as peripheral hypothyroidism only if FT4 is low. Treatment with T4 in a patient whose FT4 was already high adds to the excess.",
    "notes": [
     "",
     "TSH is an anterior pituitary hormone. TRH is the hypothalamic one.",
     "Levothyroxine is T4, chosen precisely because its one week half-life allows once daily dosing.",
     "TSHus detects abnormal values close to normal and locates the fault, so a high TSH is meaningful."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-thyroid/36.webp",
      "lec": "Thyroid hormones",
      "n": 36
     },
     {
      "src": "files/slides/biochem-thyroid/37.webp",
      "lec": "Thyroid hormones",
      "n": 37
     },
     {
      "src": "files/slides/biochem-thyroid/18.webp",
      "lec": "Thyroid hormones",
      "n": 18
     }
    ],
    "answer": 0
   },
   {
    "q": "Which mechanism explains his goiter?",
    "options": [
     "Anti-peroxidase antibodies, which inflame the follicles and enlarge the gland as in Hashimoto disease",
     "Permanent TSH stimulation, which activates every step of hormone synthesis and enlarges the gland",
     "Iodine deficiency, which raises TSH and builds up colloid in the gland without hormone synthesis",
     "Anti-TSH receptor antibodies, which mimic TSH and stimulate the gland and its synthesis continuously"
    ],
    "why": "The slides list central hyperthyroidism, for example a pituitary adenoma, as a cause of goiter: TSH stimulates the thyroid permanently, which then over-secretes its hormones. TSH activates all stages of synthesis, from iodine uptake to secretion, via TPO and thyroglobulin synthesis.",
    "notes": [
     "Anti-peroxidase antibodies belong to Hashimoto thyroiditis, a hypothyroidism, while his hormones are high and his anti-TPO is negative.",
     "",
     "Iodine deficiency gives goiter with peripheral hypothyroidism, while his FT4 is high.",
     "That is Graves disease, a peripheral hyperthyroidism, where the high hormones would suppress TSH by negative feedback."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-thyroid/29.webp",
      "lec": "Thyroid hormones",
      "n": 29
     },
     {
      "src": "files/slides/biochem-thyroid/18.webp",
      "lec": "Thyroid hormones",
      "n": 18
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
      "src": "files/slides/biochem-thyroid/17.webp",
      "lec": "Thyroid hormones",
      "n": 17
     }
    ],
    "answer": 1
   },
   {
    "q": "Which actions of thyroid hormones explain his tachycardia and warm moist skin?",
    "options": [
     "Stronger proteolysis, which releases amino acids that drive both the heart rate and the sweat glands",
     "A slower basal metabolism, so less oxygen is used and the heat produced stays trapped in the skin",
     "Fewer adrenergic receptors in the vessels, so pressure falls and the heart races to make up for the fall",
     "More adrenergic receptors raising pulse rate, and higher heat production with more oxygen consumption"
    ],
    "why": "Thyroid hormones increase the number of adrenergic receptors, raising pulse rate and systolic pressure, and they increase heat production with oxygen consumption. The hyperthyroid profile on the slides lists tachycardia, heat intolerance and excessive sweating.",
    "notes": [
     "Proteolysis is part of the faster metabolism, but the slides link tachycardia to adrenergic receptors and sweating to heat production.",
     "Thyroid hormones accelerate the basic metabolism and raise heat production and oxygen consumption.",
     "Thyroid hormones increase the number of adrenergic receptors.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-thyroid/23.webp",
      "lec": "Thyroid hormones",
      "n": 23
     },
     {
      "src": "files/slides/biochem-thyroid/24.webp",
      "lec": "Thyroid hormones",
      "n": 24
     },
     {
      "src": "files/slides/biochem-thyroid/26.webp",
      "lec": "Thyroid hormones",
      "n": 26
     }
    ],
    "answer": 3
   },
   {
    "q": "Modern TSH assays target the beta chain of TSH. Why?",
    "options": [
     "The alpha chain is common to TSH, LH, FSH and HCG, so an assay against it could give false positives",
     "The alpha chain is not secreted into the blood, so an assay against it would give false negatives",
     "The beta chain carries the iodine atoms of TSH, so an assay against it reflects thyroid output",
     "The alpha chain is specific to TSH, so an assay against it would miss TSH bound to its receptor"
    ],
    "why": "TSH has two subunits. The alpha chain is shared by the glycoprotein hormones TSH, LH, FSH and HCG, while the beta chain is specific. The slide states that new assays measure the specific beta part to avoid false positives.",
    "notes": [
     "",
     "Both subunits together make up the active hormone.",
     "TSH is a pituitary glycoprotein. The iodine atoms belong to T3 and T4.",
     "The alpha chain is the common one. The specific chain is beta."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-thyroid/18.webp",
      "lec": "Thyroid hormones",
      "n": 18
     },
     {
      "src": "files/slides/biochem-thyroid/10.webp",
      "lec": "Thyroid hormones",
      "n": 10
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "biochem-case-salt-wasting-infant",
  "subject": "biochem",
  "lecs": [
   "biochem-steroids",
   "biochem-tutorial-3"
  ],
  "title": "Vomiting and dark genitals at five weeks",
  "stem": "A 35-day-old boy, born at 41 weeks and 4 days by elective caesarean section with a birth weight of 3.1 kg, is brought in with three days of projectile non-bilious vomiting, diarrhoea and less urine. He is lethargic with sunken eyes, a dry mouth and a depressed fontanelle, and weighs 3.0 kg. His genitalia are normal in form but hyperpigmented, darker than his skin. Serum Na+ is 116 meq/l and K+ 6.1 meq/l, and random blood sugar is 75 mg/dl. Ultrasound is normal. 17-hydroxyprogesterone is 405 ng/ml (below 22.0 ng/ml).",
  "source": {
   "t": "Congenital Adrenal Hyperplasia with Salt Wasting Crisis: A Case Report",
   "j": "Khanal D et al. JNMA: Journal of the Nepal Medical Association, 2020",
   "pub": "the Journal of the Nepal Medical Association, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7580480"
  },
  "dx": "Salt-wasting crisis of congenital adrenal hyperplasia, most likely 21-hydroxylase deficiency. Replacement with hydrocortisone and fludrocortisone is beyond the course.",
  "qs": [
   {
    "q": "Which enzyme deficiency best explains the very high 17-hydroxyprogesterone?",
    "options": [
     "Aromatase",
     "11-beta-hydroxylase",
     "17,20-desmolase",
     "21-hydroxylase"
    ],
    "why": "21-hydroxylase acts on 17-OH progesterone on the way to cortisol. When it is missing, the precursor upstream of the block accumulates, which is why 17-OHP is the diagnostic assay in the tutorial.",
    "notes": [
     "Aromatase converts androgens to oestrogens and does not make cortisol or aldosterone.",
     "11-beta-hydroxylase deficiency raises DOC and gives high blood pressure, not salt wasting.",
     "A 17,20-desmolase block would reduce androgens, not cause a cortisol and aldosterone failure.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-steroids/27.webp",
      "lec": "Steroid hormones",
      "n": 27
     },
     {
      "src": "files/slides/biochem-tutorial-3/12.webp",
      "lec": "Tutorial 3: steroid hormones",
      "n": 12
     },
     {
      "src": "files/slides/biochem-steroids/63.webp",
      "lec": "Steroid hormones",
      "n": 63
     }
    ],
    "answer": 3
   },
   {
    "q": "Which mechanism explains his sodium of 116 and potassium of 6.1?",
    "options": [
     "Excess cortisol, so water is retained and dilutes sodium while potassium stays in the cells",
     "Lack of aldosterone, so the distal tubule no longer retains sodium or eliminates potassium",
     "Excess DOC acting as a mineralocorticoid, so the distal tubule retains sodium and loses potassium",
     "Excess adrenal androgens, so the aldosterone receptor of the distal tubule is blocked"
    ],
    "why": "The deficiency decreases or abolishes both aldosterone and cortisol. Aldosterone normally retains sodium and eliminates potassium in the distal tubule. Without it he loses salt and keeps potassium, giving dehydration attacks that resist rehydration alone.",
    "notes": [
     "Cortisol is decreased or absent in this disease.",
     "",
     "DOC rises in 11-hydroxylase deficiency with high blood pressure, and sodium retention would not give a sodium of 116.",
     "The course explains the salt loss by low aldosterone, and does not present androgens as aldosterone antagonists."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-steroids/28.webp",
      "lec": "Steroid hormones",
      "n": 28
     },
     {
      "src": "files/slides/biochem-steroids/44.webp",
      "lec": "Steroid hormones",
      "n": 44
     },
     {
      "src": "files/slides/biochem-steroids/63.webp",
      "lec": "Steroid hormones",
      "n": 63
     }
    ],
    "answer": 1
   },
   {
    "q": "Why are his genitalia hyperpigmented?",
    "options": [
     "The excess adrenal androgens are converted into melanin in the skin of the genitalia",
     "Excess DOC acts on the melanocytes of the skin in the same way it acts on the distal tubule",
     "Low cortisol lifts negative feedback, ACTH rises, and MSH shares its precursor with ACTH",
     "Low aldosterone raises renin, and renin then stimulates the melanocytes of the genital skin"
    ],
    "why": "Without cortisol there is no negative feedback on the anterior pituitary, so ACTH is hypersecreted. ACTH and MSH come from the same precursor, which is the same reason Addison disease causes skin pigmentation.",
    "notes": [
     "The course links pigmentation to MSH, and androgens are not melanin precursors in the course.",
     "DOC rises in 11-hydroxylase deficiency, and the course links pigmentation to MSH.",
     "",
     "The course explains pigmentation by MSH, which shares its precursor with ACTH, not by renin."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-steroids/27.webp",
      "lec": "Steroid hormones",
      "n": 27
     },
     {
      "src": "files/slides/biochem-steroids/58.webp",
      "lec": "Steroid hormones",
      "n": 58
     },
     {
      "src": "files/slides/biochem-tutorial-3/08.webp",
      "lec": "Tutorial 3: steroid hormones",
      "n": 8
     },
     {
      "src": "files/slides/biochem-steroids/63.webp",
      "lec": "Steroid hormones",
      "n": 63
     }
    ],
    "answer": 2
   },
   {
    "q": "His genitalia are normal in form. What would the same deficiency have caused at birth in a girl?",
    "options": [
     "Small underdeveloped genitalia, from the lack of cortisol before birth",
     "Normal genitalia, since adrenal androgens rise only from puberty",
     "Ambiguous external genitalia, from excess adrenal androgens",
     "Ambiguous genitalia, from oestrogens made by aromatase in excess"
    ],
    "why": "The block diverts precursors towards adrenal androgens such as DHEA, while ACTH keeps the cortex hyperactive. The slide states that at birth this causes ambiguity of the external genitalia in the girl. In a boy the effect is early virilization rather than ambiguity.",
    "notes": [
     "The slide gives ambiguity of the external genitalia, caused by the androgen excess.",
     "The slide places the genital ambiguity at birth, so the androgen excess is present before birth.",
     "",
     "The hormones in excess are adrenal androgens, not oestrogens."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-steroids/28.webp",
      "lec": "Steroid hormones",
      "n": 28
     },
     {
      "src": "files/slides/biochem-steroids/63.webp",
      "lec": "Steroid hormones",
      "n": 63
     }
    ],
    "answer": 2
   },
   {
    "q": "For families at risk of this disease, what does the course say can be done during a future pregnancy?",
    "options": [
     "Nothing can be done before birth, because the androgen excess begins after the delivery",
     "Corticosteroids started before the 6th week of amenorrhoea prevent very high androgen levels",
     "Aldosterone given from the 20th week of pregnancy prevents the salt-wasting crisis after birth",
     "Oestrogen therapy in the last trimester protects an affected girl fetus from virilization at birth"
    ],
    "why": "The slide states that families at risk should be identified, because corticosteroid therapy started before the 6th week of amenorrhoea prevents very high blood androgen levels in the fetus. The treatment details are beyond the course.",
    "notes": [
     "The slide places genital ambiguity at birth and gives a treatment before the 6th week of amenorrhoea.",
     "",
     "The slide names corticosteroid therapy before the 6th week, not aldosterone.",
     "The slide names corticosteroid therapy before the 6th week, not oestrogens."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-steroids/28.webp",
      "lec": "Steroid hormones",
      "n": 28
     }
    ],
    "answer": 1
   }
  ]
 },
 {
  "id": "biochem-case-teen-headaches-bp",
  "subject": "biochem",
  "lecs": [
   "biochem-adrenal-medulla"
  ],
  "title": "A teenager with pounding headaches",
  "stem": "A 14-year-old boy has had six months of severe headaches and vomiting. The headaches are frontal, throbbing, come in attacks and have worsened over the last two weeks. His blood pressure is 195/130 mmHg, and his ECG and the rest of the examination are normal. Serum metanephrine is below 50 ng/dl (below 95) while serum normetanephrine is above 5000 ng/dl (below 129). In urine, noradrenaline is 7970 μg/g creatinine (5.0 to 53.0), dopamine 772 μg/g creatinine (59.0 to 552) and VMA 46.7 mg/g creatinine (1.0 to 5.6). Potassium is 5.0 mmol/L.",
  "source": {
   "t": "Bilateral Pheochromocytoma and Paraganglioma Tumors Due to Von Hippel-Lindau Syndrome in a 15-Year-Old Boy: A Case Report",
   "j": "Khalaf S et al. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10676564"
  },
  "dx": "Bilateral phaeochromocytoma with a paraganglioma, due to von Hippel-Lindau syndrome confirmed by genetic testing. The genetic syndrome is beyond the course.",
  "qs": [
   {
    "q": "Which first-line test is recommended when a phaeochromocytoma is suspected?",
    "options": [
     "Plasma adrenaline at a random time",
     "24 hour urine dopamine and VMA",
     "Plasma metanephrine and normetanephrine",
     "Plasma neuron-specific enolase"
    ],
    "why": "The slide gives plasma metanephrine and normetanephrine as first intention for phaeochromocytoma, with very good sensitivity and specificity. Urine dopamine and VMA are the first-line tests for neuroblastoma, and NSE is its tumour marker.",
    "notes": [
     "The slide recommends the methoxylated derivatives in plasma, not adrenaline itself.",
     "These are the first-line tests for neuroblastoma.",
     "",
     "NSE is the plasma tumour marker for neuroblastoma."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-adrenal-medulla/19.webp",
      "lec": "Adrenal medulla hormones",
      "n": 19
     }
    ],
    "answer": 2
   },
   {
    "q": "Normetanephrine is huge while metanephrine is normal. What does this tell you?",
    "options": [
     "The secretion is mainly dopamine, which beta-hydroxylase turns into normetanephrine",
     "The secretion is mainly noradrenaline, which COMT methylates into normetanephrine",
     "The secretion is mainly adrenaline, which MAO deaminates before it can be methylated",
     "COMT is missing, so the catecholamines are cleared only by uptake into vesicles"
    ],
    "why": "COMT methylates circulating catecholamines: adrenaline becomes metanephrine and noradrenaline becomes normetanephrine. A rise confined to normetanephrine, with very high urine noradrenaline, points to a source that stops at noradrenaline rather than methylating it further into adrenaline.",
    "notes": [
     "Dopamine beta-hydroxylase turns dopamine into noradrenaline, not normetanephrine.",
     "",
     "Adrenaline is methylated by COMT into metanephrine, which is normal here.",
     "Normetanephrine is the COMT product of noradrenaline, so COMT is clearly working."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-adrenal-medulla/14.webp",
      "lec": "Adrenal medulla hormones",
      "n": 14
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/05.webp",
      "lec": "Adrenal medulla hormones",
      "n": 5
     }
    ],
    "answer": 1
   },
   {
    "q": "His urine dopamine is also raised. Where does dopamine sit in the synthesis of catecholamines?",
    "options": [
     "The first catecholamine, made by decarboxylating dopa, then beta-hydroxylated into noradrenaline",
     "The last catecholamine, made from adrenaline by N-methyl transferase and broken down to VMA by MAO alone",
     "The precursor of the whole chain, an essential amino acid that tyrosine hydroxylase turns into dopa",
     "A breakdown product of noradrenaline, made by COMT in the liver and excreted as a methoxylated derivative"
    ],
    "why": "The precursor is phenylalanine, an essential amino acid, which gives tyrosine, then dopa. Decarboxylation of dopa gives dopamine, the first catecholamine, beta-hydroxylation of dopamine gives noradrenaline, and methylation of noradrenaline gives adrenaline, the last step.",
    "notes": [
     "",
     "Adrenaline is the last catecholamine, made from noradrenaline, and dopamine comes before both.",
     "The precursor is phenylalanine, and tyrosine hydroxylase acts on tyrosine to give dopa.",
     "COMT turns noradrenaline into normetanephrine. Dopamine is made earlier in the synthesis chain."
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
     }
    ],
    "answer": 0
   },
   {
    "q": "Which receptor effects best explain a blood pressure of 195/130 mmHg?",
    "options": [
     "Beta 2 constriction of the vessels and bronchi with alpha 1 relaxation of the sphincters",
     "Alpha 2 vasoconstriction at the axon terminals with beta 2 stimulation of renin secretion by the kidney",
     "Alpha 1 vasoconstriction in skin, kidney and gut with beta 1 stimulation of heart rate and force",
     "Beta 2 relaxation of vascular smooth muscle with alpha 2 stimulation of noradrenaline release"
    ],
    "why": "Alpha 1 receptors on vessels cause vasoconstriction in skin, kidneys and viscera, and beta 1 receptors raise cardiac rate and force. Catecholamines raise peripheral resistance by constricting inactive territories, so cardiac output and blood pressure rise.",
    "notes": [
     "Beta 2 receptors relax smooth muscle, and alpha 1 receptors contract the sphincters.",
     "Alpha 2 receptors at the axon terminals inhibit noradrenaline release, they do not constrict vessels.",
     "",
     "Beta 2 relaxation of vessels would lower resistance, and alpha 2 stimulation inhibits noradrenaline release."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-adrenal-medulla/09.webp",
      "lec": "Adrenal medulla hormones",
      "n": 9
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/10.webp",
      "lec": "Adrenal medulla hormones",
      "n": 10
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/08.webp",
      "lec": "Adrenal medulla hormones",
      "n": 8
     }
    ],
    "answer": 2
   },
   {
    "q": "His urine VMA is high. Why is VMA the main urinary product of catecholamines?",
    "options": [
     "It is formed by MAO alone in nerve endings, the enzyme that handles about 70% of catecholamine breakdown",
     "It is the methoxylated derivative made by COMT, which the kidney excretes without any hepatic step",
     "It is adrenaline and noradrenaline filtered unchanged, which make up most of the urinary catecholamines",
     "It is the end product of COMT and MAO after hepatic conjugation, about 80% of urinary metabolites"
    ],
    "why": "The metabolites of COMT and MAO are conjugated in the liver and excreted, and VMA makes up about 80% of urinary elimination, compared with 10 to 15% for methoxylated derivatives and 5% for free catecholamines.",
    "notes": [
     "COMT acts in about 70% of cases and MAO in about 20%, and VMA comes from both after hepatic conjugation.",
     "The methoxylated derivatives are metanephrine and normetanephrine, about 10 to 15%, and the metabolites are conjugated in the liver.",
     "Free catecholamines are only about 5% of urinary elimination.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-adrenal-medulla/15.webp",
      "lec": "Adrenal medulla hormones",
      "n": 15
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/14.webp",
      "lec": "Adrenal medulla hormones",
      "n": 14
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "biochem-case-skipped-lunch-syncope",
  "subject": "biochem",
  "lecs": [
   "biochem-insulin"
  ],
  "title": "Fainting after skipping lunch",
  "stem": "An 86-year-old woman has had several fainting episodes, one of which broke her right femur three months earlier. This time paramedics find her unresponsive with a glucose of 38 mg/dL (70 to 99 mg/dL fasting), and she wakes after 50 mL of 50% dextrose. She admits she skipped lunch. During a 72-hour fast her glucose falls to 32 mg/dL with symptoms within 48 hours. Drawn during hypoglycaemia, insulin is 22.05 ulU/mL (1.90 to 23.00 ulU/mL) and C-peptide 3.61 ng/mL (0.78 to 5.19 ng/mL). HbA1c is 4.7% (4 to 5.6%) and a sulfonylurea screen is negative.",
  "source": {
   "t": "Case Report and Literature Review of Insulinoma in the Geriatric Population: An 86-Year-Old Female with Syncope of Unknown Origin",
   "j": "Eichelberger GS et al. Case Reports in Endocrinology, 2020",
   "pub": "Case Reports in Endocrinology, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7383333"
  },
  "dx": "Insulinoma, a 1.5 cm low-grade neuroendocrine tumour of the pancreatic tail, removed by enucleation. The 72-hour fast criteria are beyond the course.",
  "qs": [
   {
    "q": "Her insulin is within the reference range. Why is it still abnormal?",
    "options": [
     "Insulin secretion depends on physical activity, not on food, so a missed meal should not lower it",
     "Insulin secretion follows blood glucose, so at 32 to 38 mg/dL it should be above the range to correct it",
     "Insulin secretion follows blood glucose, so at 32 to 38 mg/dL it should be almost switched off",
     "Insulin is a hyperglycaemic hormone, so at 32 to 38 mg/dL it should be at the top of its range"
    ],
    "why": "Insulin is the only hypoglycaemic hormone and is secreted according to nutritional status and glycaemia. A reference range is built on people with normal glucose. In severe hypoglycaemia the right answer is no insulin, so any measurable level is inappropriate.",
    "notes": [
     "Insulin is secreted according to nutritional status, including blood sugar and food in the gut, as well as physical activity.",
     "Insulin lowers glucose, so more insulin would worsen the hypoglycaemia.",
     "",
     "Insulin is the only hypoglycaemic hormone."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-insulin/03.webp",
      "lec": "Insulin",
      "n": 3
     },
     {
      "src": "files/slides/biochem-insulin/08.webp",
      "lec": "Insulin",
      "n": 8
     },
     {
      "src": "files/slides/biochem-insulin/10.webp",
      "lec": "Insulin",
      "n": 10
     }
    ],
    "answer": 2
   },
   {
    "q": "Why does a C-peptide of 3.61 ng/mL during hypoglycaemia point to insulin made by her own beta cells?",
    "options": [
     "C-peptide is the chain of insulin that lowers glucose, so a measurable level is what caused her repeated fainting episodes",
     "C-peptide is cut from proinsulin in the beta cell and released with insulin, so an unsuppressed level shows her beta cells are secreting",
     "C-peptide is released by alpha cells alongside glucagon, so its presence shows that her counter-regulation is working well",
     "C-peptide is made by the liver when glucose falls, so a measurable level shows a healthy hepatic response to her very low blood glucose"
    ],
    "why": "In the beta cell a proteinase cleaves proinsulin and releases the C part, so the cell secretes insulin plus C-peptide. Her 3.61 ng/mL lies inside the reference range, but during hypoglycaemia beta cell secretion should be almost switched off, so a C-peptide that is not suppressed shows her own beta cells are still secreting. That injected insulin carries no C-peptide, which is how this test separates a tumour from insulin injections, is beyond the course.",
    "notes": [
     "C-peptide is the C part removed from proinsulin and released alongside insulin, not the hormone itself.",
     "",
     "C-peptide comes from proinsulin and is released by the beta cell with insulin.",
     "C-peptide is cleaved from proinsulin in the beta cell, not made by the liver."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-insulin/07.webp",
      "lec": "Insulin",
      "n": 7
     },
     {
      "src": "files/slides/biochem-insulin/06.webp",
      "lec": "Insulin",
      "n": 6
     },
     {
      "src": "files/slides/biochem-insulin/03.webp",
      "lec": "Insulin",
      "n": 3
     }
    ],
    "answer": 1
   },
   {
    "q": "In a normal beta cell, which chain of events stops insulin release when glucose falls?",
    "options": [
     "Less glucose metabolism gives less ATP, K+ channels stay open, the membrane does not depolarize and Ca2+ channels stay closed",
     "Low glucose opens the voltage-gated Ca2+ channels directly, and the Ca2+ that enters holds the granules back from the membrane",
     "Released insulin binds its own receptor and switches off its own gene, so her insulin granule stores run out between her meals",
     "Less ATP closes the K+ channels, the membrane depolarizes, and the falling Ca2+ stops the granules from moving"
    ],
    "why": "Glucose metabolism raises ATP, which inhibits K+ release and depolarizes the beta cell. Depolarization opens voltage-gated Ca2+ channels, and Ca2+ moves the granules to the membrane. When glucose is low this chain does not start, which her tumour ignores.",
    "notes": [
     "",
     "The Ca2+ channels open only after depolarization, and Ca2+ entry moves the granules to the membrane for secretion.",
     "By its autocrine effect insulin activates the transcription of its own gene and restores the reserves.",
     "It is ATP from glucose metabolism that blocks K+ release, and depolarization opens Ca2+ channels rather than lowering Ca2+."
    ],
    "slides": [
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
    "answer": 0
   },
   {
    "q": "Why did skipping a meal make her collapse?",
    "options": [
     "Her insulin stimulates lipolysis and ketone production in adipose tissue, so the ketones cause the fainting",
     "Her insulin drives free glucose out of the liver into the blood, so liver glycogen is empty before the next meal",
     "Her insulin speeds up glycogenolysis in muscle, so muscle glycogen runs out and cannot support the fast",
     "Her insulin keeps blocking glycogenolysis, gluconeogenesis and glucose exit from the liver, so fasting is not covered"
    ],
    "why": "Insulin inhibits gluconeogenesis, glycogenolysis and the release of free glucose from the liver. Between meals these pathways keep glucose up. With unregulated insulin they stay blocked, so a missed meal leads to hypoglycaemia.",
    "notes": [
     "Insulin inhibits lipolysis in adipocytes.",
     "Insulin inhibits the exit of free glucose from the liver to the blood.",
     "Insulin inhibits glycogenolysis in liver and muscle.",
     ""
    ],
    "slides": [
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
    "answer": 3
   },
   {
    "q": "Her HbA1c is 4.7%. What does the course let you say about it?",
    "options": [
     "It is above the 4% lower limit, so it supports a diagnosis of early diabetes",
     "It should be replaced by fructosamines, the test the course uses in elderly patients",
     "It should be checked again in 15 days, the interval the course gives for HbA1c",
     "It is below the 6.5% threshold, so it does not support a diagnosis of diabetes"
    ],
    "why": "The diabetes semiology lecture lists an A1c of 6.5% or more among the criteria for diagnosing diabetes, and her 4.7% is well below it. The biochemistry slide places HbA1c, measured by HPLC, in diagnosis and in follow-up every 2 to 3 months, with fructosamines every 15 days as the alternative when a haemoglobinopathy distorts it. That HbA1c reflects the average glucose of the previous 2 to 3 months is beyond the course.",
    "notes": [
     "The diagnostic threshold for diabetes is an A1c of 6.5% or more.",
     "Fructosamines are the alternative in case of haemoglobinopathy, not a test for elderly patients.",
     "HbA1c is checked every 2 to 3 months. The 15 day interval is for fructosamines.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-insulin/14.webp",
      "lec": "Insulin",
      "n": 14
     },
     {
      "src": "files/slides/semio-endo-diabetes/12.webp",
      "lec": "Diabetes semiology",
      "n": 12
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "biochem-case-pink-milky-blood",
  "subject": "biochem",
  "lecs": [
   "biochem-lipids",
   "biochem-water"
  ],
  "title": "Pink milky blood in a breastfed baby",
  "stem": "A 24-day-old exclusively breastfed infant is brought in with pink urine. The eldest sibling had seizures and pink blood and died within 3 months of birth without a diagnosis. The infant has mild hepatomegaly and no xanthomas, and the blood drawn is pink, milky and viscous. Triglycerides are above 4000 mg/dL by manual testing, and the analyser cannot read total cholesterol, HDL, LDL or the transaminases. Breastfeeding is stopped, the infant is switched to a triglyceride-free diet with added medium-chain triglycerides, and fenofibrate is started. Six weeks later triglycerides are 1338 mg/dL, total cholesterol 170 mg/dL, HDL 12 mg/dL and LDL 38 mg/dL.",
  "source": {
   "t": "Familial chylomicronemia syndrome: a case report",
   "j": "Susheela AT et al. Journal of Medical Case Reports, 2021",
   "pub": "the Journal of Medical Case Reports, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7791813/"
  },
  "dx": "Familial chylomicronaemia syndrome, diagnosed clinically without genetic confirmation. Treatment with medium-chain triglyceride oil and fenofibrate is beyond the course.",
  "qs": [
   {
    "q": "What does a milky serum with a creamy look tell the biologist?",
    "options": [
     "An excess of HDL cholesterol",
     "An excess of LDL cholesterol",
     "An excess of chylomicrons",
     "An excess of VLDL or IDL"
    ],
    "why": "The appearance of the serum must be written in the report. A lactescent serum with a creamy layer corresponds to excess chylomicrons, a cloudy one to excess VLDL or IDL, while a clear serum is normal but does not exclude hypercholesterolaemia.",
    "notes": [
     "The slide links a milky, creamy look only to chylomicrons, not to HDL.",
     "A clear serum does not exclude hypercholesterolaemia, so excess LDL does not make it milky.",
     "",
     "Excess VLDL or IDL gives a cloudy or opalescent serum, not a creamy one."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-lipids/25.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 25
     }
    ],
    "answer": 2
   },
   {
    "q": "The milky serum shows chylomicrons that are not being cleared. Which step normally removes the triglycerides of circulating chylomicrons?",
    "options": [
     "Lipoprotein lipase of the endothelium splits them into glycerol and fatty acids",
     "Bile acids in the plasma solubilize them into monoglycerides and free fatty acids",
     "The enterocyte takes them back up and splits them into glycerol and fatty acids",
     "Adipocytes take up the whole chylomicrons and store them unchanged as reserve triglycerides"
    ],
    "why": "Chylomicrons and VLDL undergo the action of lipoprotein lipase on the capillary endothelium, which degrades their triglycerides into glycerol and fatty acids for energy or storage. When this step fails, chylomicrons accumulate and the serum turns milky. The Fredrickson table lists familial lipoprotein lipase deficiency among the inherited dyslipidaemias.",
    "notes": [
     "",
     "Bile acids solubilize lipids in the intestine before absorption, not chylomicrons in the blood.",
     "The enterocyte builds chylomicrons and releases them, it does not clear them.",
     "Adipocytes store the fatty acids released by the lipase, not whole chylomicrons."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-lipids/16.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 16
     },
     {
      "src": "files/slides/biochem-lipids/15.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 15
     },
     {
      "src": "files/slides/biochem-lipids/30.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 30
     }
    ],
    "answer": 0
   },
   {
    "q": "Why does replacing breast milk with a triglyceride-free diet help lower the triglycerides?",
    "options": [
     "Breast milk carries ready-made chylomicrons into the blood, so stopping it removes them right at the source",
     "Dietary triglycerides pass whole into the blood, so removing them lowers the blood level straight away",
     "The liver turns dietary fat into VLDL, so a fat-free diet is what clears the milky look of the serum",
     "The enterocyte builds chylomicrons from dietary triglycerides, so without them fewer chylomicrons reach the blood"
    ],
    "why": "Dietary triglycerides, over 95% of dietary lipids, are digested and absorbed, then reassembled into chylomicrons by the enterocyte. Chylomicrons are the exogenous, intestinal lipoproteins, so removing dietary triglycerides cuts their supply. That medium-chain triglycerides are absorbed without forming chylomicrons, and the role of fenofibrate, are beyond the course.",
    "notes": [
     "Dietary lipids are digested and reassembled into chylomicrons in the enterocyte, not absorbed as chylomicrons.",
     "Dietary triglycerides are digested into monoglycerides and fatty acids, then reassembled by the enterocyte.",
     "VLDL is mainly made by the liver from endogenous triglycerides, and a milky serum reflects chylomicrons.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-lipids/15.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 15
     },
     {
      "src": "files/slides/biochem-lipids/16.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 16
     },
     {
      "src": "files/slides/biochem-lipids/25.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 25
     }
    ],
    "answer": 3
   },
   {
    "q": "At six weeks, can the LDL be calculated with the Friedewald formula?",
    "options": [
     "No, because a total cholesterol of 170 mg/dL, that is 1.7 g/l, is under the 2 g/l limit",
     "No, because triglycerides of 1338 mg/dL, that is 13.38 g/l, exceed the 3.5 g/l limit",
     "Yes, because an HDL of 12 mg/dL, that is 0.12 g/l, is under the 0.35 g/l limit",
     "Yes, because triglycerides of 1338 mg/dL, that is 1.338 g/l, stay under the 3.5 g/l limit"
    ],
    "why": "Friedewald needs triglycerides below 4 mmol/l or 3.5 g/l. Above that, LDL is measured on an analyser or estimated with the Planella formula, which uses apo B. Converting 1338 mg/dL gives 13.38 g/l, far above the limit.",
    "notes": [
     "The condition for the formula concerns triglycerides, not total cholesterol.",
     "",
     "The condition for the formula concerns triglycerides, not HDL.",
     "1338 mg/dL is 13.38 g/l, since 1 g/l is 100 mg/dL, so the limit is exceeded."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-lipids/26.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 26
     }
    ],
    "answer": 1
   },
   {
    "q": "At diagnosis the analyser could not read several tests. Which interference does the water and electrolyte lecture warn about in such lactescent serum?",
    "options": [
     "A falsely high potassium, a pseudohyperkalaemia",
     "A falsely low chloride, a pseudohypochloraemia",
     "A falsely low sodium, a pseudohyponatraemia",
     "A falsely high sodium, a pseudohypernatraemia"
    ],
    "why": "The electrolyte lecture lists hyperlipidaemia with lactescent serum among interferences that can lead to false hyponatraemia. Combined with the lipid lecture, this is one more reason the serum appearance must be reported with the results.",
    "notes": [
     "The slide links false potassium to haemolysis and delay, not to lipaemia.",
     "The slide names only a false hyponatraemia for lactescent serum.",
     "",
     "The slide links lactescent serum to a false low sodium, not a high one."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-water/19.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 19
     },
     {
      "src": "files/slides/biochem-lipids/25.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 25
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "biochem-case-itching-yellow-eyes",
  "subject": "biochem",
  "lecs": [
   "biochem-hepatic",
   "biochem-tutorial-6"
  ],
  "title": "Itching, yellow eyes and dark urine",
  "stem": "A 49-year-old woman on levothyroxine for Hashimoto hypothyroidism has had intermittent abdominal pain for two months, worse with eating. She reports progressive yellowing of her skin and eyes, itching, dark urine and weight loss. She has icteric sclerae and scratch marks all over her body. Total bilirubin is 4.2 mg/dl (0.2 to 1.2), direct bilirubin 2.8 mg/dl (below 0.2) and alkaline phosphatase 320 IU/L (40 to 150). ALT is 45 IU/L (7 to 56) and AST 38 IU/L (below 40).",
  "source": {
   "t": "Type 1 Autoimmune Pancreatitis Masquerading as Pancreatic Head Carcinoma",
   "j": "Agboola AA et al. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10662655"
  },
  "dx": "Type 1 autoimmune pancreatitis forming a pancreatic head mass that obstructed the bile duct, first suspected to be cancer. IgG4 disease and its steroid treatment are beyond the course.",
  "qs": [
   {
    "q": "Which syndrome do her liver tests show?",
    "options": [
     "Cytolysis, since bilirubin is high while ALT and AST stay within their ranges",
     "Cytolysis with cholestasis, since ALP is high and ALT is near its upper limit",
     "Cholestasis, since ALP is high while ALT and AST stay within their ranges",
     "Hepatocellular insufficiency, since ALP is high and bilirubin is raised"
    ],
    "why": "ALP rises in intra and extrahepatic cholestasis, and bile constituents such as bilirubin flow back into the blood when bile cannot drain. With normal ALT and AST there is no cytolysis, which is the reasoning used in tutorial 6.",
    "notes": [
     "Cytolysis is explored by the transaminases, and hers are normal.",
     "Her ALT of 45 is within its range, so the transaminases show no cytolysis.",
     "",
     "Hepatocellular insufficiency is explored by ammonium, albumin and coagulation factors, not ALP."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-hepatic/30.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 30
     },
     {
      "src": "files/slides/biochem-hepatic/27.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 27
     },
     {
      "src": "files/slides/biochem-tutorial-6/13.webp",
      "lec": "Tutorial 6: liver and kidney exploration",
      "n": 13
     },
     {
      "src": "files/slides/biochem-hepatic/18.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 18
     },
     {
      "src": "files/slides/biochem-hepatic/20.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 20
     }
    ],
    "answer": 2
   },
   {
    "q": "What is her unconjugated bilirubin, and what does it tell you?",
    "options": [
     "1.4 mg/dl, so conjugated bilirubin makes up most of the rise, as when bile flows back",
     "2.8 mg/dl, so free bilirubin makes up most of the rise, as when more haem is broken down",
     "7.0 mg/dl, so free bilirubin makes up most of the rise, as when more haem is broken down",
     "0.7 mg/dl, so conjugated bilirubin makes up nearly all of the rise, as when bile flows back"
    ],
    "why": "Unconjugated bilirubin is calculated as total minus conjugated: 4.2 minus 2.8 gives 1.4 mg/dl. Conjugated bilirubin is the form that flows back into the blood in cholestasis and gives jaundice of skin and mucous membranes.",
    "notes": [
     "",
     "2.8 mg/dl is the conjugated value given in the stem. Total minus conjugated gives 1.4.",
     "The formula is total minus conjugated, so the values must be subtracted, not added.",
     "Total minus conjugated gives 1.4, not 0.7."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-hepatic/36.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 36
     },
     {
      "src": "files/slides/biochem-hepatic/27.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 27
     },
     {
      "src": "files/slides/biochem-hepatic/35.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 35
     }
    ],
    "answer": 0
   },
   {
    "q": "Which mechanism explains her itching?",
    "options": [
     "Conjugated bilirubin that cannot reach the gut flows back into the blood",
     "Bile acids that cannot reach the gut flow back and build up in the blood",
     "Transaminases released from damaged liver cells flow into the blood",
     "Cholesterol that cannot reach the gut flows back and doubles in the blood"
    ],
    "why": "In cholestasis the constituents of bile flow back into the blood. The slide links the serum rise of bile acids to pruritus, conjugated bilirubin to jaundice and cholesterol to its plasma rise.",
    "notes": [
     "The slide links conjugated bilirubin to jaundice, and pruritus to bile acids.",
     "",
     "Her transaminases are normal.",
     "The slide lists the cholesterol rise without linking it to pruritus."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-hepatic/27.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 27
     }
    ],
    "answer": 1
   },
   {
    "q": "ALP is also present in bone. Which test best confirms that her ALP comes from the biliary tree?",
    "options": [
     "Lactate dehydrogenase",
     "Alpha-fetoprotein",
     "Aspartate aminotransferase",
     "Gamma-glutamyl transferase"
    ],
    "why": "GGT is a membrane enzyme like ALP, its circulating form is hepatic, and it is the most sensitive indicator of liver and bile duct disease. In cholestasis both ALP and GGT rise together, which tutorial 6 uses to confirm the jaundice type.",
    "notes": [
     "LDH is found in many tissues and explores cytolysis, with limited interest for the liver.",
     "Alpha-fetoprotein is a marker used to screen for hepatocellular carcinoma.",
     "AST explores cytolysis and is also found in heart and muscle.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-hepatic/34.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 34
     },
     {
      "src": "files/slides/biochem-tutorial-6/13.webp",
      "lec": "Tutorial 6: liver and kidney exploration",
      "n": 13
     },
     {
      "src": "files/slides/biochem-hepatic/18.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 18
     },
     {
      "src": "files/slides/biochem-hepatic/45.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 45
     }
    ],
    "answer": 3
   },
   {
    "q": "Which precaution must be taken with her bilirubin sample, and why?",
    "options": [
     "Lay the tube flat, because bilirubin settles with the cells and could fall falsely toward normal",
     "Leave it in daylight, because light stabilizes bilirubin and stops it falling falsely toward normal",
     "Keep it at 37 degrees, because bilirubin degrades in the cold and could fall falsely toward normal",
     "Protect it from light, because bilirubin is photo-oxidized and could fall falsely toward normal"
    ],
    "why": "Bilirubin is light sensitive. The longer a tube from a jaundiced patient is left in daylight, the more bilirubin degrades, and the result can wrongly return toward normal. The tube is wrapped, for example in aluminium foil, as soon as it is collected.",
    "notes": [
     "Tubes are transported upright, and the course gives light as the risk for bilirubin.",
     "Daylight degrades bilirubin, which is the basis of phototherapy.",
     "The course gives light, not cold, as the risk for bilirubin.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-hepatic/36.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 36
     },
     {
      "src": "files/slides/biochem-preanalytical/56.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 56
     },
     {
      "src": "files/slides/biochem-preanalytical/54.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 54
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "biochem-case-oozing-lip-cut",
  "subject": "biochem",
  "lecs": [
   "biochem-renal",
   "biochem-tutorial-6"
  ],
  "title": "A lip cut that would not stop oozing",
  "stem": "A 27-year-old man with obesity and long-standing uncontrolled hypertension diagnosed at age 13 stopped his blood pressure medicine a year ago. He comes in with fatigue, generalized weakness, a lip cut oozing blood for a week and 25 to 30 lb of weight loss over two months. His blood pressure is 175/99 mm Hg and he looks pale and lethargic. Creatinine is above 37 mg/dL and BUN 228 mg/dL, with sodium 137 mmol/L, potassium 5.0 mmol/L, chloride 98 mmol/L and bicarbonate 9 mmol/L. Phosphorus is 11.7 mg/dL, corrected calcium 7 mg/dL, parathyroid hormone 1,008 pg/mL, uric acid 16.5 mg/dL and haemoglobin 4.7 g/dL. The estimated GFR is below 1.5 mL/min/1.73 m2, and ultrasound shows increased echogenicity and cortical thinning in both kidneys.",
  "source": {
   "t": "Extraordinary Creatinine Level: A Case Report",
   "j": "Asif AA et al. Cureus, 2020",
   "pub": "Cureus, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7357312"
  },
  "dx": "Acute on chronic kidney failure from hypertensive nephrosclerosis, with severe metabolic acidosis, secondary hyperparathyroidism and anaemia, treated by emergency haemodialysis. Uraemic platelet dysfunction as the cause of bleeding is beyond the course.",
  "qs": [
   {
    "q": "Why does the course prefer creatinine to urea to follow glomerular filtration?",
    "options": [
     "Creatinine reflects muscle mass but not diet or hydration, while urea also varies with diuresis and protein intake",
     "Creatinine is made by the liver from ammonia, so it is cleared faster than urea and tracks filtration more closely",
     "Urea is fully reabsorbed by the tubule, so its blood level no longer depends on glomerular filtration at all",
     "Creatinine is drawn after a protein-rich meal, which keeps its level steadier than that of fasting urea"
    ],
    "why": "Creatinine is a muscle creatine catabolite whose level does not depend on diet, protein intake or hydration, so it reflects GFR. Urea also depends on fluid intake, dietary nitrogen and endogenous protein catabolism, and must be taken fasting.",
    "notes": [
     "",
     "Creatinine is a muscle creatine catabolite. Urea is the one made by the liver from ammonia.",
     "Urea depends on glomerular filtration, and also on diuresis and protein intake.",
     "Creatinine is independent of protein intake, its fasting should be moderate, and urea is the one that rises after meals."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-renal/05.webp",
      "lec": "Renal biochemical exploration",
      "n": 5
     },
     {
      "src": "files/slides/biochem-renal/06.webp",
      "lec": "Renal biochemical exploration",
      "n": 6
     }
    ],
    "answer": 0
   },
   {
    "q": "His estimated GFR is below 1.5 mL/min/1.73 m2. How does the course classify this?",
    "options": [
     "Below 5 ml/min, where the kidney no longer ensures homeostasis and dialysis or a transplant is needed",
     "Moderate CKD, between 50 and 70 ml/min, the stage that is most often without clinical impact",
     "Severe CKD, between 5 and 20 ml/min, the stage where most of the biological disorders are already present",
     "Significant CKD, between 20 and 50 ml/min, with no clinical signs unless anaemia or other complications"
    ],
    "why": "The course grades chronic kidney failure by creatinine clearance: 50 to 70 moderate, 20 to 50 significant, 5 to 20 severe, and below 5 ml/min the kidney cannot maintain blood homeostasis, so dialysis or transplantation is required. He was dialysed urgently.",
    "notes": [
     "",
     "Moderate is 50 to 70 ml/min, far above his value.",
     "Severe is 5 to 20 ml/min, and his value is below even this band.",
     "Significant is 20 to 50 ml/min, far above his value."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-renal/21.webp",
      "lec": "Renal biochemical exploration",
      "n": 21
     },
     {
      "src": "files/slides/biochem-tutorial-6/22.webp",
      "lec": "Tutorial 6: liver and kidney exploration",
      "n": 22
     }
    ],
    "answer": 0
   },
   {
    "q": "Using the course formula, what is his anion gap and what does it mean?",
    "options": [
     "35 mmol/L, a raised gap pointing to retained unmeasured anions",
     "30 mmol/L, the raised gap given by the course formula",
     "25 mmol/L, a gap that is normal for a patient in renal failure",
     "12 mmol/L, a normal gap with no retained unmeasured anions"
    ],
    "why": "The course formula is (Na+ + K+) minus (Cl- + HCO3-), normal 12 plus or minus 2: (137 + 5.0) minus (98 + 9) gives 35 mmol/L. The report gives 30 because it leaves out K+.",
    "notes": [
     "",
     "30 leaves out K+, which the course formula includes. With K+ the gap is 35.",
     "The course normal is 12 plus or minus 2 with no exception for renal failure, and the formula gives 35.",
     "The formula gives 35, far above the normal of 12 plus or minus 2."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-acid-base/24.webp",
      "lec": "Acid-base balance",
      "n": 24
     }
    ],
    "answer": 0
   },
   {
    "q": "Why is his bicarbonate only 9 mmol/L?",
    "options": [
     "The failing kidney loses HCO3- and can no longer secrete NH4+, so fixed acids accumulate",
     "The failing kidney excretes HCO3- above 28 mmol/L, so fixed acids accumulate",
     "His lungs hyperventilate and destroy HCO3-, so fixed acids accumulate in the blood",
     "The failing kidney loses HCO3- and secretes too much NH4+, so fixed acids accumulate"
    ],
    "why": "Bicarbonate falls in chronic renal failure because of HCO3- loss and the reduced ability of the tubules to secrete NH4+. Ammonium normally carries two thirds of the acid load, and each mmol of H+ excreted regenerates a mmol of HCO3-.",
    "notes": [
     "",
     "HCO3- is excreted only above 28 mmol/L, a threshold far from his 9.",
     "Hyperventilation is the lung response to metabolic acidosis, not its cause.",
     "In renal failure NH4+ secretion falls, and NH4+ excretion eliminates acid and regenerates HCO3-."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-renal/10.webp",
      "lec": "Renal biochemical exploration",
      "n": 10
     },
     {
      "src": "files/slides/biochem-acid-base/18.webp",
      "lec": "Acid-base balance",
      "n": 18
     },
     {
      "src": "files/slides/biochem-acid-base/13.webp",
      "lec": "Acid-base balance",
      "n": 13
     },
     {
      "src": "files/slides/biochem-acid-base/15.webp",
      "lec": "Acid-base balance",
      "n": 15
     }
    ],
    "answer": 0
   },
   {
    "q": "Which mechanism links his low calcium, high phosphorus and very high PTH?",
    "options": [
     "The failing kidney activates less vitamin D and excretes less phosphorus, so calcium falls, phosphorus rises, PTH rises",
     "Excess calcitonin from the thyroid lowers calcium and raises phosphorus, and the parathyroids respond with PTH",
     "A parathyroid adenoma secretes PTH first, which lowers calcium and raises phosphorus before the kidney is even involved",
     "The diseased kidney makes excess calcitriol, which lowers calcium and holds back phosphorus, and PTH is stimulated"
    ],
    "why": "The kidney activates vitamin D and eliminates phosphorus. In chronic renal failure serum calcium usually falls, phosphate rises and PTH rises, giving renal osteodystrophy with secondary hyperparathyroidism. Calcitriol is hypercalcaemic and hyperphosphataemic, so losing it lowers calcium. Phosphate still rises because the failing kidney eliminates less of it.",
    "notes": [
     "",
     "Calcitonin is hypocalcaemic and hypophosphataemic, so it would lower phosphorus, not raise it.",
     "PTH is hypercalcaemic and hypophosphataemic, so it cannot lower calcium and raise phosphorus.",
     "Calcitriol is hypercalcaemic, and the diseased kidney activates less vitamin D, not more."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-renal/11.webp",
      "lec": "Renal biochemical exploration",
      "n": 11
     },
     {
      "src": "files/slides/biochem-calcium/18.webp",
      "lec": "Calcium-phosphate balance",
      "n": 18
     },
     {
      "src": "files/slides/biochem-calcium/16.webp",
      "lec": "Calcium-phosphate balance",
      "n": 16
     },
     {
      "src": "files/slides/biochem-calcium/12.webp",
      "lec": "Calcium-phosphate balance",
      "n": 12
     },
     {
      "src": "files/slides/biochem-calcium/17.webp",
      "lec": "Calcium-phosphate balance",
      "n": 17
     }
    ],
    "answer": 0
   },
   {
    "q": "Which renal function explains his haemoglobin of 4.7 g/dL, at least in part?",
    "options": [
     "Synthesis of erythropoietin",
     "Synthesis of active vitamin D",
     "Synthesis of renin",
     "Excretion of uric acid"
    ],
    "why": "Among the endocrine functions of the nephron the slide lists renin, erythropoietin for red cell production and active vitamin D. Loss of erythropoietin production contributes to the anaemia of chronic kidney failure. His report also mentions acute blood loss.",
    "notes": [
     "",
     "Active vitamin D regulates the phosphocalcic balance.",
     "Renin regulates blood pressure.",
     "The slide lists elimination of waste among nephron roles, with no link to red cell production."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-renal/04.webp",
      "lec": "Renal biochemical exploration",
      "n": 4
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "biochem-case-calcium-that-lied",
  "subject": "biochem",
  "lecs": [
   "biochem-spe",
   "biochem-calcium",
   "biochem-tutorial-4"
  ],
  "title": "A high calcium that was not real",
  "stem": "A 47-year-old woman is referred for headache, a 5 kg weight loss over four months and recurrent mild anaemia, with haemoglobin 6.7 mmol/L (7.4 to 9.9). Her sedimentation rate is 43 mm/h (1 to 20). Total plasma protein is 87 g/L (57 to 82) and albumin 34 g/L (34 to 50). Total calcium is 2.90 mmol/L (2.18 to 2.60), but ionized calcium is 1.18 mmol/L (1.10 to 1.30), and PTH is 4.8 pmol/L (2.0 to 9.3). Protein electrophoresis reveals a monoclonal IgG kappa paraprotein at 32 g/L.",
  "source": {
   "t": "Hematologists/Physicians Need to Be Aware of Pseudohypercalcemia in Monoclonal Gammopathy: Lessons from a Case Report",
   "j": "Mennens SFBJ et al. Case Reports in Hematology, 2024",
   "pub": "Case Reports in Hematology, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11347025"
  },
  "dx": "Smouldering myeloma with 50% monoclonal plasma cells in the marrow, and pseudohypercalcaemia caused by calcium binding to the IgG kappa paraprotein. Myeloma staging and treatment are beyond the course.",
  "qs": [
   {
    "q": "Which findings justified asking for a serum protein electrophoresis?",
    "options": [
     "A normal PTH together with a weight loss of 5 kg over four months",
     "A high total protein with an unexplained raised sedimentation rate",
     "A borderline low albumin together with her recurrent mild anaemia",
     "A low haemoglobin and the headache she has had over the last four months"
    ],
    "why": "The lecture lists the indications for a PEP: high blood protein, unexplained raised sedimentation rate, recurrent infections, bone pain or hypercalcaemia, suspected inflammation and suspected cirrhosis. She had the first two, plus an apparent hypercalcaemia.",
    "notes": [
     "A normal PTH and weight loss are not in the course list of PEP indications.",
     "",
     "Low albumin and anaemia are not in the course list of PEP indications.",
     "Anaemia and headache are not in the course list of PEP indications."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-spe/30.webp",
      "lec": "Serum protein electrophoresis",
      "n": 30
     }
    ],
    "answer": 1
   },
   {
    "q": "What does a narrow-based peak in the gamma zone mean, and which test then identifies it?",
    "options": [
     "A polyclonal rise from infection, typed by reading each immunoglobulin class on the same electrophoresis",
     "An immune deficiency, confirmed by a history of recurrent bacterial infections in the patient",
     "A monoclonal gammopathy, typed by immunofixation with anti-G, A, M, kappa and lambda antibodies",
     "An inflammatory syndrome, confirmed by a parallel rise of the alpha 1 and alpha 2 globulin fractions"
    ],
    "why": "A narrow-based peak in the gamma fraction is monoclonal, while a polyclonal rise has a dome shape. PEP cannot tell the immunoglobulin type, so immunofixation deposits the serum on six tracks with anti-IgG, IgA, IgM, kappa and lambda antibodies. Her IgG kappa type fits myeloma.",
    "notes": [
     "A polyclonal rise is diffuse and dome shaped, and PEP cannot identify the immunoglobulin type.",
     "An immune deficiency shows as a hypogammaglobulinaemia on PEP, not as a peak.",
     "",
     "Inflammation raises the alpha 1 and alpha 2 fractions, not a narrow peak in the gamma zone."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-spe/27.webp",
      "lec": "Serum protein electrophoresis",
      "n": 27
     },
     {
      "src": "files/slides/biochem-spe/28.webp",
      "lec": "Serum protein electrophoresis",
      "n": 28
     },
     {
      "src": "files/slides/biochem-spe/29.webp",
      "lec": "Serum protein electrophoresis",
      "n": 29
     },
     {
      "src": "files/slides/biochem-spe/23.webp",
      "lec": "Serum protein electrophoresis",
      "n": 23
     },
     {
      "src": "files/slides/biochem-spe/30.webp",
      "lec": "Serum protein electrophoresis",
      "n": 30
     },
     {
      "src": "files/slides/biochem-tutorial-4/13.webp",
      "lec": "Tutorial 4: serum proteins",
      "n": 13
     }
    ],
    "answer": 2
   },
   {
    "q": "Her albumin is 34 g/L, at the lower limit. In a normal serum, how is calcium shared out?",
    "options": [
     "About 10% ionized, 25% complexed with salts and 65% bound to proteins, mostly albumin",
     "About 10% ionized, 5% complexed with salts and 85% bound to proteins, mostly globulins",
     "About 45% ionized, 25% complexed with salts and 30% bound to proteins, mostly globulins",
     "About 45% ionized, 5% complexed with salts and 50% bound to proteins, mostly albumin"
    ],
    "why": "Half of serum calcium is diffusible, 45% as ionized calcium and 5% complexed with salts. The other half is bound to proteins, about 80% to albumin and 20% to globulins. Any change in protein level therefore changes total calcium, which is why a protein carrying extra calcium can raise the total while the ionized fraction stays normal.",
    "notes": [
     "Ionized calcium is about 45%, complexed calcium about 5%, and protein-bound calcium 50%.",
     "Ionized calcium is about 45%, and about 80% of the protein-bound calcium is on albumin.",
     "Complexed calcium is only about 5%, the protein-bound half is 50%, and about 80% of it is on albumin.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-calcium/06.webp",
      "lec": "Calcium-phosphate balance",
      "n": 6
     },
     {
      "src": "files/slides/biochem-calcium/21.webp",
      "lec": "Calcium-phosphate balance",
      "n": 21
     }
    ],
    "answer": 3
   },
   {
    "q": "Applying the albumin formula of the course to her result gives 2.90 + (40 minus 34)/40 = 3.05 mmol/L. Why is this misleading here?",
    "options": [
     "It is right here: her albumin is at the lower limit, so 3.05 mmol/L is her true raised calcium",
     "It is meant for children, so in an adult of 47 the measured total is read without correction",
     "It must be redone with her total protein of 87 g/L, which the course prefers in adults",
     "It assumes albumin is the varying protein, while her extra calcium sits on an immunoglobulin"
    ],
    "why": "The albumin version of the Parfitt formula adjusts measured calcium to an albumin of 40 g/l. It assumes albumin is the binding protein that varies. In her the abnormal binder is the paraprotein, so the correction raises an already falsely high value while the ionized calcium is normal.",
    "notes": [
     "Her ionized calcium is normal, so the extra calcium on the paraprotein is not real hypercalcaemia.",
     "The course gives the formula with no age limit.",
     "The slide gives the albumin and the total protein versions as alternatives, with no preference for adults.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-calcium/21.webp",
      "lec": "Calcium-phosphate balance",
      "n": 21
     },
     {
      "src": "files/slides/biochem-calcium/06.webp",
      "lec": "Calcium-phosphate balance",
      "n": 6
     }
    ],
    "answer": 3
   },
   {
    "q": "Before analysis, which sample precaution matters for a serum protein electrophoresis?",
    "options": [
     "Use a heparin tube, because plasma gives a cleaner gamma zone than serum that has been left to clot",
     "Use a dry tube or one with clot activator, because plasma fibrinogen would show as an extra band near gamma",
     "Keep a deferred sample at room temperature, because cold storage makes the serum immunoglobulins precipitate",
     "Accept a slightly haemolysed serum, because haemoglobin does not migrate along with the serum proteins"
    ],
    "why": "PEP is done on serum. Anticoagulated plasma contains fibrinogen, which forms a supernumerary band that can mimic a monoclonal peak in the gamma zone. Haemolysis adds haemoglobin, which splits the alpha 2 fraction.",
    "notes": [
     "Blood on anticoagulant gives plasma, which keeps fibrinogen in the sample.",
     "",
     "A deferred sample is stored at 4 degrees for up to one week.",
     "Haemoglobin migrates with the serum proteins and creates an abnormal peak."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-spe/07.webp",
      "lec": "Serum protein electrophoresis",
      "n": 7
     },
     {
      "src": "files/slides/biochem-spe/20.webp",
      "lec": "Serum protein electrophoresis",
      "n": 20
     },
     {
      "src": "files/slides/biochem-spe/19.webp",
      "lec": "Serum protein electrophoresis",
      "n": 19
     }
    ],
    "answer": 1
   }
  ]
 },
 {
  "id": "biochem-case-chest-pain-after-flu",
  "subject": "biochem",
  "lecs": [
   "biochem-cardiac"
  ],
  "title": "Chest pain ten days after a cold",
  "stem": "A 24-year-old man with no cardiac history had flu-like upper respiratory symptoms 10 days earlier. He presents with a six-hour history of severe stabbing retrosternal pain that began in his sleep and radiates to both arms, worse lying down and eased by sitting up or leaning forward. He has a pulse of 100/min and a mild apical rub, and the ECG shows widespread mild ST elevation, concave in the anterolateral leads, with some PR segment depression. Troponin I is 13,564 ng/L at 0 h, 15,129 ng/L at 3 h and 12,840 ng/L after more than 24 h (below 19.8 ng/L). NT-proBNP is 454 pg/mL (below 400), CRP 78 mg/L (0 to 8) and creatinine 64 µmol/L (60 to 105).",
  "source": {
   "t": "A Young Male Presenting With Chest Pain, Elevated Troponin Levels, and a Clinical Dilemma: A Case Report",
   "j": "Omodara AB et al. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10783203"
  },
  "dx": "Myopericarditis, with acute coronary syndrome excluded by cardiac MRI. Treatment with naproxen and colchicine is beyond the course.",
  "qs": [
   {
    "q": "Why do clinicians measure troponin rather than CK, AST or LDH in a chest pain like his?",
    "options": [
     "Cardiac troponins T and I have heart-specific isoforms, unlike the non-specific old markers",
     "Troponin C has a single isoform specific to the myocardium, unlike CK, AST and LDH in other tissues",
     "Troponins clear from the blood in less than a day, so they date the pain more precisely",
     "Troponin rises within minutes of the pain, before myoglobin or CK can start to rise"
    ],
    "why": "The old markers, CPK, CK-MB, AST and LDH, are not specific for infarction. Troponin T and I each have a cardiac isoform, cTnT and cTnI, which gives higher specificity. Troponin C has a single isoform common to all striated muscle.",
    "notes": [
     "",
     "Troponin C has a single isoform common to all striated muscles and has no interest in cardiology.",
     "cTnI stays high for 75 to 140 hours and cTnT more than ten days.",
     "Even the hypersensitive test rises only about 2 hours after the pain, and myoglobin rises earlier."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-cardiac/05.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 5
     },
     {
      "src": "files/slides/biochem-cardiac/07.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 7
     },
     {
      "src": "files/slides/biochem-cardiac/06.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 6
     }
    ],
    "answer": 0
   },
   {
    "q": "Cardiac MRI later excluded ischaemic heart disease. How can his troponin be so high?",
    "options": [
     "Troponin also rises in non-ischaemic myocardial injury such as myocarditis",
     "Skeletal muscle damage from his illness releases troponin into the blood",
     "A viral infection raises troponin, even when the heart itself is not involved",
     "Kidney failure slows troponin clearance and so raises its blood level"
    ],
    "why": "The slide lists rises outside acute coronary syndrome: non-ischaemic myocardial attacks like myocarditis and drug toxicity, and other heart diseases such as pericarditis. Troponin is specific to the heart, not to infarction, so it must be read with the pain and ECG. The report concluded on myopericarditis.",
    "notes": [
     "",
     "Troponin I has a cardiac isoform, cTnI, and that is what is measured. Only troponin C is shared with skeletal muscle.",
     "The course ties troponin rises to conditions of the heart, not to any infection.",
     "His creatinine is normal."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-cardiac/07.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 7
     },
     {
      "src": "files/slides/biochem-cardiac/04.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 4
     }
    ],
    "answer": 0
   },
   {
    "q": "His troponin is still 12,840 ng/L after more than 24 hours. Is that expected?",
    "options": [
     "Yes, cTnI stays high for more than ten days, which allows the course of the injury to be followed",
     "Yes, cTnI stays high for 75 to 140 hours, which allows the course of the injury to be followed",
     "No, cTnI peaks within 2 hours and is cleared by 24 hours, so this value must be an analytical error",
     "No, cTnI returns to normal within 12 hours, so a value this high after a day means a new injury"
    ],
    "why": "After myocardial injury troponins peak around the 14th hour and stay high for 75 to 140 hours for cTnI and more than ten days for cTnT. This lets clinicians monitor the evolution.",
    "notes": [
     "More than ten days is the figure for cTnT. cTnI stays high for 75 to 140 hours.",
     "",
     "The peak is around the 14th hour, and the 2 hour figure is when the hypersensitive test turns positive.",
     "The plasma peak is only around the 14th hour, and cTnI stays high for 75 to 140 hours."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-cardiac/06.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 6
     }
    ],
    "answer": 1
   },
   {
    "q": "If his troponin is followed over the next days, what does the course advise?",
    "options": [
     "Follow CRP instead, because troponin cannot show how the myocardial injury evolves",
     "Alternate laboratories to cross-check, because each assay is standardized against the others",
     "Keep measuring in the same laboratory, because troponin assays are not standardized",
     "Switch to myoglobin, because it stays high longer than troponin"
    ],
    "why": "Troponin assays are not standardized, so patients should be monitored with this parameter in the same laboratory. Troponins stay high for days, which allows the evolution of the injury to be followed.",
    "notes": [
     "The slide says the persistence of troponins allows the evolution of the injury to be monitored.",
     "Troponin assays are not standardized, so values from different laboratories are not comparable.",
     "",
     "The kinetics curve shows myoglobin rising and falling early, long before troponin."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-cardiac/08.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 8
     },
     {
      "src": "files/slides/biochem-cardiac/06.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 6
     }
    ],
    "answer": 2
   },
   {
    "q": "Can his CRP of 78 mg/L be used to grade his long-term cardiovascular risk?",
    "options": [
     "Yes, a CRP above 10 mg/l is the threshold the course uses to define a high cardiovascular risk",
     "No, CRP can be read for risk only at its peak, between 48 and 72 hours after the inflammation began",
     "No, CRP grades risk only as a low value below 10 mg/l that persists once inflammation has settled",
     "Yes, provided it is measured with the ultrasensitive assay, which reads any concentration accurately"
    ],
    "why": "CRP is an acute phase protein from the liver, rising 6 to 7 hours after inflammation starts, peaking at 48 to 72 hours and normalizing within a week. Only a persisting low concentration, below 10 mg/l and measured by the ultrasensitive test, is read as cardiovascular risk.",
    "notes": [
     "The risk reading applies to a persisting low value below 10 mg/l, and his value reflects acute inflammation.",
     "The risk reading is made on a low value that persists after the inflammation has settled, not at the peak.",
     "",
     "The ultrasensitive assay is designed for low concentrations, and the risk reading needs a value below 10 mg/l."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-cardiac/11.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 11
     },
     {
      "src": "files/slides/biochem-cardiac/12.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 12
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "biochem-case-stones-and-pancreatitis",
  "subject": "biochem",
  "lecs": [
   "biochem-calcium"
  ],
  "title": "Kidney stones and a second pancreatitis",
  "stem": "A man with occasional alcohol use and recurrent kidney stones is admitted with his second episode of pancreatitis in four months, with epigastric pain, nausea and vomiting. CT shows pancreatitis and stones in both kidneys. Total calcium is 12.9 mg/dL (9 to 11), albumin 4.5 g/dL (3.7 to 5.3) and phosphorus 2.2 mg/dL (2.5 to 5.0). Intact PTH is 105.9 pg/mL (18.5 to 88.0), 25-OH vitamin D 11.22 ng/mL and alkaline phosphatase 204.0 U/L (50.0 to 136.0). Creatinine is 0.68 mg/dL and the urine calcium to creatinine ratio is 0.32 (below 0.14).",
  "source": {
   "t": "Unveiling the hidden culprit: Parathyroid adenoma induced recurrent renal calculus and pancreatitis, a case report",
   "j": "Pandit AK et al. Clinical Case Reports, 2024",
   "pub": "Clinical Case Reports, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11300816"
  },
  "dx": "Primary hyperparathyroidism from a right parathyroid adenoma, removed surgically, with hypercalcaemia, recurrent kidney stones and pancreatitis. The link between hypercalcaemia and pancreatitis is beyond the course.",
  "qs": [
   {
    "q": "Which pattern do his calcium, phosphorus and PTH show?",
    "options": [
     "Excess calcitriol, because calcitriol is hypercalcaemic and his phosphorus is low as a result",
     "A normal parathyroid response, because PTH rises when calcium is high to push it back down",
     "Primary hyperparathyroidism, because PTH is high with high calcium and low phosphorus",
     "Secondary hyperparathyroidism of renal failure, because PTH is high together with a high calcium"
    ],
    "why": "PTH is hypercalcaemic and hypophosphataemic. The parathyroid workup slide defines primary hyperparathyroidism as high PTH, high calcium, low phosphorus and high calciuria, which is his pattern. PTH is normally released when blood calcium is low, so a high PTH with high calcium is inappropriate. In renal failure calcium falls and phosphorus rises, and his creatinine is normal.",
    "notes": [
     "Calcitriol is hypercalcaemic and hyperphosphataemic, so phosphorus would be high, not low.",
     "PTH is released in response to a low blood calcium, so a high calcium should not raise it.",
     "",
     "Chronic renal failure gives low calcium and high phosphorus, and his creatinine is normal."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-calcium/16.webp",
      "lec": "Calcium-phosphate balance",
      "n": 16
     },
     {
      "src": "files/slides/biochem-renal/11.webp",
      "lec": "Renal biochemical exploration",
      "n": 11
     },
     {
      "src": "files/slides/biochem-calcium/18.webp",
      "lec": "Calcium-phosphate balance",
      "n": 18
     },
     {
      "src": "files/slides/semio-endo-parathyroid/05.webp",
      "lec": "Parathyroid semiology",
      "n": 5
     },
     {
      "src": "files/slides/semio-endo-parathyroid/16.webp",
      "lec": "Parathyroid semiology",
      "n": 16
     }
    ],
    "answer": 2
   },
   {
    "q": "How does PTH produce his low phosphorus?",
    "options": [
     "It releases calcitonin from the thyroid, which then lowers phosphorus",
     "It acts on phosphorus inversely to calcium, so more phosphorus is lost in the urine",
     "It raises calcitriol, a hormone that lowers phosphorus in the blood",
     "It acts on phosphorus as it does on calcium, raising its reabsorption by the kidney"
    ],
    "why": "On calcium PTH activates bone decalcification, intestinal absorption and renal reabsorption. The slide states that its action on phosphorus at these three tissues is inverse, with increased urinary output, so the net effect is hypophosphataemia.",
    "notes": [
     "Calcitonin is a separate hormone of the thyroid parafollicular cells, and the slide describes a direct PTH action.",
     "",
     "Calcitriol is hypercalcaemic and hyperphosphataemic, so it would raise phosphorus.",
     "The slide states that the action of PTH on phosphorus is inverse to its action on calcium."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-calcium/16.webp",
      "lec": "Calcium-phosphate balance",
      "n": 16
     },
     {
      "src": "files/slides/biochem-calcium/18.webp",
      "lec": "Calcium-phosphate balance",
      "n": 18
     },
     {
      "src": "files/slides/biochem-calcium/17.webp",
      "lec": "Calcium-phosphate balance",
      "n": 17
     }
    ],
    "answer": 1
   },
   {
    "q": "His albumin is 4.5 g/dL. Does it explain the high calcium?",
    "options": [
     "Yes, albumin is high, so it binds more calcium and the hypercalcaemia is only an artefact of binding",
     "Yes, albumin is below 40 g/l, so the Parfitt correction raises the value and the hypercalcaemia is worse",
     "No, albumin plays no part, because serum calcium is mostly ionized and not bound to protein at all",
     "No, albumin is normal, so the Parfitt correction barely changes the value and the hypercalcaemia is real"
    ],
    "why": "Half of serum calcium is protein bound, so total calcium must be read against albumin. His albumin of 4.5 g/dL, that is 45 g/l, is normal. The Parfitt correction, adding (40 minus albumin)/40 in mmol/l, even lowers his value slightly, by 0.125 mmol/l. His 12.9 mg/dL, that is 129 mg/l, stays far above the 85 to 105 mg/l reference.",
    "notes": [
     "His albumin of 45 g/l is within the normal range.",
     "His albumin of 45 g/l is above 40, so the correction lowers the value slightly.",
     "Half of serum calcium is bound to protein, mainly albumin.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-calcium/21.webp",
      "lec": "Calcium-phosphate balance",
      "n": 21
     },
     {
      "src": "files/slides/biochem-calcium/20.webp",
      "lec": "Calcium-phosphate balance",
      "n": 20
     },
     {
      "src": "files/slides/biochem-calcium/06.webp",
      "lec": "Calcium-phosphate balance",
      "n": 6
     }
    ],
    "answer": 3
   },
   {
    "q": "Why does a high blood calcium lead to more calcium in his urine and to stones?",
    "options": [
     "When calcaemia is high, only about half of filtered calcium is reabsorbed, so calciuria rises",
     "When calcaemia is high, protein-bound calcium is filtered as well, so calciuria rises",
     "When calcaemia is high, all of the filtered calcium is reabsorbed, so calciuria stays low",
     "When calcaemia is high, 95% of filtered calcium is still reabsorbed, so calciuria is normal"
    ],
    "why": "Only ultrafiltrable calcium is filtered, and normally 95% of it is reabsorbed. Calciuria depends on calcaemia: when it is low all filtered calcium is reabsorbed, when it is high only half. Urinary calcium is measured to explore the risk of kidney stones.",
    "notes": [
     "",
     "Only ultrafiltrable calcium is filtered, not the protein-bound part.",
     "All filtered calcium is reabsorbed when calcaemia is low, not high.",
     "When calcaemia is high, reabsorption falls to only half of the filtered calcium."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-calcium/08.webp",
      "lec": "Calcium-phosphate balance",
      "n": 8
     },
     {
      "src": "files/slides/biochem-renal/16.webp",
      "lec": "Renal biochemical exploration",
      "n": 16
     }
    ],
    "answer": 0
   },
   {
    "q": "Which sampling rule applies to his calcium measurement?",
    "options": [
     "Fasting morning sample, tourniquet tight and held long, an EDTA tube to prevent clotting",
     "Fasting morning sample, tourniquet not too tight or long, no EDTA, citrate or oxalate tube",
     "Sample after a meal, tourniquet not too tight or long, and an EDTA tube to prevent clotting",
     "Sample after a meal, tourniquet tight and held long, no EDTA, citrate or oxalate tube"
    ],
    "why": "The slide asks for a morning fasting sample. Prolonged venous stasis raises proteins and therefore calcium at the sampling site. EDTA, citrate and oxalate complex calcium and are forbidden.",
    "notes": [
     "Prolonged stasis falsely raises calcium, and EDTA complexes calcium.",
     "",
     "The sample is taken fasting in the morning, and EDTA complexes calcium.",
     "The sample is taken fasting in the morning, and prolonged stasis falsely raises calcium."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-calcium/20.webp",
      "lec": "Calcium-phosphate balance",
      "n": 20
     }
    ],
    "answer": 1
   }
  ]
 },
 {
  "id": "biochem-case-bronze-skin",
  "subject": "biochem",
  "lecs": [
   "biochem-iron"
  ],
  "title": "Bronze skin and a raised bilirubin",
  "stem": "A 68-year-old man is admitted for a raised bilirubin lasting more than 3 months. He has smoked 10 cigarettes a day for 40 years, drinks 100 g of alcohol a day, and denies taking oral iron or receiving transfusions. His skin is bronzed all over, with hyperpigmentation in the skin folds of the limbs and slight scleral jaundice. Serum iron is 40 μmol/L, ferritin 1550 μg/L, transferrin 136 mg/dL and transferrin saturation 97.5%. ALT is 41 U/L and AST 46 U/L. A liver biopsy stained with Prussian blue shows grade 4+ iron in hepatocytes.",
  "source": {
   "t": "Hereditary hemochromatosis caused by a C282Y/H63D mutation in the HFE gene: A case report",
   "j": "Li D et al. Heliyon, 2024",
   "pub": "Heliyon, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10979142"
  },
  "dx": "Hereditary haemochromatosis with liver iron overload, in a C282Y/H63D compound heterozygote of the HFE gene, treated by repeated phlebotomy. The genotype details are beyond the course.",
  "qs": [
   {
    "q": "How do you read his iron profile?",
    "options": [
     "Iron deficiency: low transferrin, because the liver cuts transferrin when iron stores fall",
     "Inflammatory anaemia: high ferritin, with the serum iron trapped in cells and therefore low",
     "A normal profile: a saturation near 100% is usual in a man who drinks heavily",
     "Iron overload: high serum iron, low transferrin, very high saturation and high ferritin"
    ],
    "why": "The slide lists the biology of primary haemochromatosis: serum iron significantly increased, transferrin reduced and transferrin saturation very high, with ferritin rising in advanced stages. Against the course references, his iron of 40 μmol/L is above 10 to 30, his transferrin of 136 mg/dL, that is 1.36 g/l, is below 2.4 to 3.8, and his ferritin is far above 30 to 300. The course formula applied to his iron and transferrin gives even more than the 97.5% the report gives, so either way it is far above the 20 to 40% reference for men.",
    "notes": [
     "Falling iron stores increase transferrin synthesis, so deficiency gives a high transferrin.",
     "His serum iron of 40 μmol/L is high, not low.",
     "The saturation reference for men is 20 to 40%, and liver disease is a context for interpretation, not a reason to call 97.5% normal.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-iron/29.webp",
      "lec": "Iron balance",
      "n": 29
     },
     {
      "src": "files/slides/biochem-iron/31.webp",
      "lec": "Iron balance",
      "n": 31
     },
     {
      "src": "files/slides/biochem-iron/19.webp",
      "lec": "Iron balance",
      "n": 19
     },
     {
      "src": "files/slides/biochem-iron/22.webp",
      "lec": "Iron balance",
      "n": 22
     },
     {
      "src": "files/slides/biochem-iron/20.webp",
      "lec": "Iron balance",
      "n": 20
     },
     {
      "src": "files/slides/biochem-iron/11.webp",
      "lec": "Iron balance",
      "n": 11
     }
    ],
    "answer": 3
   },
   {
    "q": "Why is his transferrin low rather than high?",
    "options": [
     "Hepatocytes make less transferrin when their iron stores are overloaded",
     "Falling iron stores in the hepatocyte cut its transferrin output",
     "Red cell precursors, its main source, make less of it in overload",
     "Excess hepcidin made by the liver breaks down the transferrin in plasma"
    ],
    "why": "Transferrin synthesis by the hepatocyte depends on stored iron: falling stores increase it, and overload reduces it. This is why a high transferrin points to deficiency and a low one, with high saturation, to overload.",
    "notes": [
     "",
     "Falling iron stores increase transferrin synthesis, they do not cut it.",
     "Transferrin is made mainly by hepatocytes, and in part by macrophages.",
     "Hepcidin controls the exit of iron from cells, and HFE mutations decrease it."
    ],
    "slides": [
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
      "src": "files/slides/biochem-iron/30.webp",
      "lec": "Iron balance",
      "n": 30
     }
    ],
    "answer": 0
   },
   {
    "q": "Which mechanism links an HFE mutation to iron overload?",
    "options": [
     "Excess hepcidin, which traps iron in macrophages and sends the surplus to the liver",
     "Loss of transferrin, so iron travels unbound and is taken up by the liver and pancreas",
     "Blocked iron loss in the stools, because the mutant protein holds iron in the gut wall",
     "Low hepatic hepcidin, so enterocytes and macrophages keep releasing iron into plasma"
    ],
    "why": "Hepcidin normally blocks the exit of iron from enterocytes and macrophages. HFE mutations lower hepatic hepcidin, so more iron enters the plasma, transferrin saturation rises and non-transferrin-bound iron loads the liver, heart and pancreas.",
    "notes": [
     "The mutation lowers hepcidin, and excess hepcidin sends retained iron to the stools.",
     "Unbound iron appears because hepcidin falls and saturation rises, not because transferrin is lost.",
     "The slide links the HFE mutation to a fall in hepatic hepcidin, which increases iron release into plasma.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-iron/30.webp",
      "lec": "Iron balance",
      "n": 30
     },
     {
      "src": "files/slides/biochem-iron/23.webp",
      "lec": "Iron balance",
      "n": 23
     }
    ],
    "answer": 3
   },
   {
    "q": "He drinks 100 g of alcohol a day, and liver disease can raise ferritin. Which test result separates true overload from an isolated ferritin rise?",
    "options": [
     "A transferrin level above 3.8 g/l",
     "A ferritin above 300 μg/L alone",
     "A transferrin saturation below 20%",
     "A transferrin saturation above 45%"
    ],
    "why": "The course says an isolated high ferritin cannot be used to diagnose iron overload, though it is useful to monitor treatment. The HAS screening threshold is a transferrin saturation of 45%. Liver disease is listed among the contexts to consider when interpreting the iron profile.",
    "notes": [
     "Transferrin is reduced in haemochromatosis, so a high value points away from overload.",
     "The course warns that an isolated high ferritin cannot diagnose iron overload.",
     "Transferrin saturation is increased in iron overloads, whatever their cause.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-iron/31.webp",
      "lec": "Iron balance",
      "n": 31
     },
     {
      "src": "files/slides/biochem-iron/24.webp",
      "lec": "Iron balance",
      "n": 24
     },
     {
      "src": "files/slides/biochem-iron/29.webp",
      "lec": "Iron balance",
      "n": 29
     }
    ],
    "answer": 3
   },
   {
    "q": "Prussian blue staining showed iron in his hepatocytes. Which storage form does this stain demonstrate?",
    "options": [
     "Ferritin, the readily available storage form that releases its iron quickly on demand",
     "Transferrin, the plasma glycoprotein that carries two ferric iron atoms to the tissues",
     "Lactoferrin, the protein that carries iron once transferrin is fully saturated in plasma",
     "Haemosiderin, the slowly mobilized iron-protein complex from digested ferritin aggregates"
    ],
    "why": "Haemosiderin is a stable reserve form, coming from lysosomal digestion of ferritin aggregates, found in macrophages and hepatocytes. The slide states it can be shown by Perls staining with Prussian blue. In haemochromatosis iron accumulates first in the liver.",
    "notes": [
     "The slide names haemosiderin, not ferritin, as the form shown by Perls staining.",
     "Transferrin is the plasma carrier of iron, not a storage form.",
     "Lactoferrin is a plasma carrier of iron, not a storage form.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-iron/14.webp",
      "lec": "Iron balance",
      "n": 14
     },
     {
      "src": "files/slides/biochem-iron/29.webp",
      "lec": "Iron balance",
      "n": 29
     },
     {
      "src": "files/slides/biochem-iron/11.webp",
      "lec": "Iron balance",
      "n": 11
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "biochem-case-eight-litres",
  "subject": "biochem",
  "lecs": [
   "biochem-water",
   "biochem-renal"
  ],
  "title": "Eight litres of urine a day",
  "stem": "A 41-year-old man with hypertension is admitted with a 3-month history of dry mouth, heavy drinking of water and passing large volumes of urine, with a maximum urine output of 8000 ml per day. Serum sodium is 147.79 mmol/L (137 to 147) and serum potassium 3 mmol/L (3.5 to 4.5). Urine specific gravity is low at 1.005. ADH is below 1.4 pmol/L. Urine output does not fall with fluid restriction but falls clearly after desmopressin, with a rise in urine osmolality.",
  "source": {
   "t": "Rapid-onset hypernatremia induced by central diabetes insipidus leading to osmotic demyelination syndrome: a case report",
   "j": "Zhang Y et al. Frontiers in Medicine, 2025",
   "pub": "Frontiers in Medicine, 2025",
   "u": "https://www.frontiersin.org/journals/medicine/articles/10.3389/fmed.2025.1498731/full"
  },
  "dx": "Central diabetes insipidus with a thickened pituitary stalk. His sodium later rose to 195 mmol/L and he developed osmotic demyelination, which is beyond the course.",
  "qs": [
   {
    "q": "How does the course classify a urine output of 8000 ml per day?",
    "options": [
     "Polyuria only above 10 litres per 24 hours, so 8 litres is a high normal diuresis",
     "Polyuria, above 2.5 litres per 24 hours, with diabetes insipidus among its main causes",
     "Polyuria, above 2.5 litres per 24 hours, with hyperaldosteronism among its main causes",
     "Normal diuresis, since the adult range runs from 0.75 up to 8 litres per 24 hours"
    ],
    "why": "Normal adult diuresis is 0.75 to 2 litres. Polyuria is above 2.5 litres per 24 hours, and its main causes include acute and chronic renal failure and diabetes insipidus from ADH dysfunction.",
    "notes": [
     "Polyuria starts above 2.5 litres per 24 hours.",
     "",
     "The main causes listed are acute and chronic renal failure and diabetes insipidus.",
     "Normal adult diuresis is 0.75 to 2 litres."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-renal/12.webp",
      "lec": "Renal biochemical exploration",
      "n": 12
     }
    ],
    "answer": 1
   },
   {
    "q": "Which hydration disorder does diabetes insipidus cause?",
    "options": [
     "Intracellular dehydration from renal loss of free water",
     "Extracellular dehydration from loss of isotonic fluid",
     "Extracellular hyperhydration from renal retention of water",
     "Intracellular hyperhydration from sodium dilution"
    ],
    "why": "The slide lists kidney loss of free water in diabetes insipidus, an inability to retain free water from ADH deficiency, as a cause of intracellular dehydration, alongside respiratory losses and inability to satisfy thirst.",
    "notes": [
     "",
     "Loss of isotonic fluid comes from vomiting, diarrhoea, heat stroke or renal insufficiency.",
     "Diabetes insipidus is an inability to retain free water, so there is no retention.",
     "His sodium is high, not diluted."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-water/29.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 29
     }
    ],
    "answer": 0
   },
   {
    "q": "Why does losing free water make his sodium rise and his cells shrink?",
    "options": [
     "ADH deficiency makes the kidney hold on to sodium, and that sodium draws water out of the cells",
     "Sodium moves out of the cells into the plasma, and water then follows it out of the cells by osmosis",
     "Plasma becomes hypotonic as water is lost, so water moves out of the plasma and into the cells",
     "Plasma loses more water than sodium, so it becomes hypertonic and water leaves the cells for the plasma"
    ],
    "why": "Hypernatraemia can come from water loss of renal origin. Natraemia reflects osmolality, and water moves by osmosis from the less concentrated medium to the more concentrated one, so hypertonic plasma draws water out of cells.",
    "notes": [
     "ADH acts by reabsorbing water alone, not sodium.",
     "The slide explains this hypernatraemia by renal water loss, not by sodium leaving the cells.",
     "Losing water concentrates the plasma, and water moves toward the more concentrated side.",
     ""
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
     },
     {
      "src": "files/slides/biochem-water/17.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 17
     }
    ],
    "answer": 3
   },
   {
    "q": "His ADH is below 1.4 pmol/L. Where is ADH made and released?",
    "options": [
     "Made by the hypothalamus, released by the pituitary gland",
     "Made by the atrium of the heart, like the natriuretic factor",
     "Made by the adrenal cortex under the control of the renin system",
     "Made by the kidney when the blood pressure falls"
    ],
    "why": "The slide gives ADH as secreted by the hypothalamus and released by the pituitary gland. Aldosterone comes from the adrenal cortex under the renin system, renin from the kidney when blood pressure falls, and atrial natriuretic factor from the atrium.",
    "notes": [
     "",
     "The atrium secretes atrial natriuretic factor, not ADH.",
     "That describes aldosterone, made by the adrenal cortex.",
     "The kidney makes renin when blood pressure falls, not ADH."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-water/17.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 17
     }
    ],
    "answer": 0
   },
   {
    "q": "During water restriction a normal kidney reaches a high urine osmolality. What value does the course give, and why did his test fail?",
    "options": [
     "About 290 mOsm/kg, the same as plasma, the most a normal kidney can reach",
     "Above 800 mOsm/kg by the next morning, which he cannot reach without ADH",
     "Close to 100 mOsm/kg, the value a normal kidney reaches overnight",
     "Above 2000 mOsm/kg, which he misses because aldosterone is low"
    ],
    "why": "In the concentration test the subject fasts from water from 8 p.m. to 8 a.m., and urine osmolality at 8 a.m. should be above 800 mOsm/kg. Without ADH his collecting tubes cannot reabsorb water, so the urine stays dilute until desmopressin replaces the hormone.",
    "notes": [
     "A normal kidney concentrates urine above 800 mOsm/kg, well above plasma.",
     "",
     "About 100 mOsm/kg is the target of the dilution test after a water load.",
     "The course threshold is 800 mOsm/kg, and the stem gives a low ADH, not a low aldosterone."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-renal/23.webp",
      "lec": "Renal biochemical exploration",
      "n": 23
     },
     {
      "src": "files/slides/biochem-water/17.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 17
     }
    ],
    "answer": 1
   }
  ]
 },
 {
  "id": "biochem-case-months-of-vomiting",
  "subject": "biochem",
  "lecs": [
   "biochem-acid-base",
   "biochem-water"
  ],
  "title": "Four months of vomiting after meals",
  "stem": "A 58-year-old woman, a smoker, has had four months of nausea and intermittent vomiting after meals, with fatigue, poor intake and about 20 kg of weight loss. She is cachectic, with a tender abdomen and a mass in the epigastrium. Her ionogram shows Na 131 mmol/L, K 3.4 mmol/L, Cl 65.8 mmol/L (normal 96 to 106 mEq/L) and HCO3 39 mmol/L. Blood gas shows pH 7.51, HCO3 33.8 mmol/L and pCO2 42 mmHg. BUN is 31 mg/dL and creatinine 1.01 mg/dL.",
  "source": {
   "t": "Severe Symptomatic Hypochloremia Associated with Rare Signet Ring Cell Carcinoma of the Ampulla of Vater: A Case Report",
   "j": "Akoum A et al. Cureus, 2021",
   "pub": "Cureus, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8664403"
  },
  "dx": "Signet ring cell carcinoma of the ampulla of Vater causing gastric outlet obstruction, with severe chloride loss from recurrent vomiting. The tumour is beyond the course.",
  "qs": [
   {
    "q": "Which acid-base disorder does her blood gas show?",
    "options": [
     "Metabolic alkalosis, with pH above 7.42 and bicarbonate above 26 mmol/l",
     "Mixed alkalosis, with pH above 7.42, a low pCO2 and a high bicarbonate",
     "Metabolic acidosis, with a low chloride and bicarbonate above 26 mmol/l",
     "Respiratory alkalosis, with pH above 7.42 and pCO2 below 36 mmHg"
    ],
    "why": "The post-analytical table defines metabolic alkalosis as pH above 7.42 with a primary rise in HCO3- above 26 mmol/l, and the expected compensation is a rise in paCO2. Her pH is 7.51 and HCO3 33.8 mmol/L.",
    "notes": [
     "",
     "Mixed alkalosis needs a low pCO2, and hers is 42 mmHg.",
     "Her pH of 7.51 is alkaline.",
     "Her pCO2 of 42 mmHg is not below 36."
    ],
    "slides": [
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
    "answer": 0
   },
   {
    "q": "What explains her very low chloride?",
    "options": [
     "Concentration of sodium and chloride by her dehydration",
     "Loss of anions with chloride retained to keep the balance",
     "Excess chloride reabsorption by a tubulopathy in the kidney",
     "Loss of chloride through the digestive tract by vomiting"
    ],
    "why": "Hypochloraemia is linked to loss of chloride through the digestive tract by vomiting, or through urine with some diuretics. Chloride varies in the opposite direction to bicarbonate, which fits her high HCO3.",
    "notes": [
     "Dehydration concentrating sodium and chloride gives hyperchloraemia.",
     "Loss of anions with chloride retention gives hyperchloraemia.",
     "Excess reabsorption by a tubulopathy gives hyperchloraemia.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-water/26.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 26
     },
     {
      "src": "files/slides/biochem-water/25.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 25
     }
    ],
    "answer": 3
   },
   {
    "q": "Why is her potassium low?",
    "options": [
     "Acidosis moving potassium out of cells",
     "Absent renal elimination of potassium",
     "Digestive potassium losses from vomiting",
     "Potassium release by cell lysis"
    ],
    "why": "Among the causes of hypokalaemia the slide lists digestive losses by vomiting or diarrhoea, renal losses and low intake as in anorexia. She has both vomiting and poor intake.",
    "notes": [
     "She is alkalotic, not acidotic, and acidosis leads to hyperkalaemia.",
     "Absent renal elimination, as in renal failure, causes hyperkalaemia.",
     "",
     "Cell lysis releases potassium and causes hyperkalaemia."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-water/23.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 23
     },
     {
      "src": "files/slides/biochem-acid-base/17.webp",
      "lec": "Acid-base balance",
      "n": 17
     },
     {
      "src": "files/slides/biochem-water/24.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 24
     }
    ],
    "answer": 2
   },
   {
    "q": "What respiratory response would the course expect, and what does her pCO2 of 42 mmHg suggest?",
    "options": [
     "No respiratory response, because the respiratory centres react to acidosis but not to alkalosis",
     "Hypoventilation raising pCO2, here only to the top of normal, so the compensation is limited",
     "Hypoventilation raising pCO2, here well above the normal range, so the compensation is complete",
     "Hyperventilation lowering pCO2, here only to the bottom of normal, so the compensation is limited"
    ],
    "why": "In metabolic alkalosis the high pH depresses the respiratory centres, causing alveolar hypoventilation with a rise in CO2. The slide adds that this regulation remains limited. Her pCO2 sits at the top of the 37 to 43 mmHg range while pH stays at 7.51.",
    "notes": [
     "The slide describes a response to both metabolic acidosis and alkalosis.",
     "",
     "Her pCO2 of 42 is within 37 to 43 mmHg, and her pH stays alkaline.",
     "Hyperventilation is the response to metabolic acidosis."
    ],
    "slides": [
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
   },
   {
    "q": "Which renal mechanism normally protects against a rising bicarbonate?",
    "options": [
     "Excretion of HCO3- once its blood concentration exceeds 28 mmol/L",
     "Increased excretion of H+ as ammonium ions in the final urine",
     "Increased excretion of H+ as titratable acid in the final urine",
     "Increased H+ secretion in exchange for Na+ in the distal convoluted tubule"
    ],
    "why": "Bicarbonate is reabsorbed in the proximal tubule, but as soon as blood HCO3- exceeds 28 mmol/L the kidney excretes it to protect against an alkaline overload. Why her kidney fails to do so, linked to her chloride and volume loss, is beyond the course.",
    "notes": [
     "",
     "For every mmol of H+ eliminated as NH4+, one mmol of HCO3- is produced, which would worsen alkalosis.",
     "For every mmol of H+ eliminated as titratable acid, one mmol of HCO3- is produced.",
     "H+ excretion in exchange for Na+ goes with HCO3- regeneration, which would add bicarbonate."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-acid-base/15.webp",
      "lec": "Acid-base balance",
      "n": 15
     },
     {
      "src": "files/slides/biochem-acid-base/17.webp",
      "lec": "Acid-base balance",
      "n": 17
     },
     {
      "src": "files/slides/biochem-acid-base/18.webp",
      "lec": "Acid-base balance",
      "n": 18
     }
    ],
    "answer": 0
   }
  ]
 }
]);
