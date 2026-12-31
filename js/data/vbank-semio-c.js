/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "semio-v-face-and-fields",
  "subject": "semio",
  "lecs": [
   "semio-endo-pituitary"
  ],
  "title": "Blurry vision at twenty-four",
  "stem": "A 24-year-old man has had blurry vision and bitemporal hemianopia for the past month, with recent fatigue, depression and decreased libido. He denies any change in glove or shoe size, galactorrhoea or gynaecomastia. On examination he has mildly increased frontal bossing and jaw protrusion, and prominent thenar hypertrophy of both hands. Pituitary MRI shows a 2.6 cm partially cystic lesion arising from the pituitary fossa.",
  "qs": [
   {
    "q": "Which tumour, growing in which direction, best explains his face and his vision together?",
    "options": [
     "A growth hormone secreting adenoma growing into the cavernous sinus",
     "A growth hormone secreting adenoma growing upward onto the optic chiasm",
     "A prolactin secreting adenoma growing into the cavernous sinus",
     "A prolactin secreting adenoma growing upward onto the optic chiasm"
    ],
    "why": "Frontal bossing, a forward jaw and thick hands are the acrofacial dysmorphism of growth hormone excess in an adult, so this is acromegaly. Bitemporal hemianopia is the optic chiasmatic syndrome: the chiasm lies just above the sella, and suprasellar extension of the adenoma compresses it. Lateral spread into the cavernous sinuses would instead hit cranial nerves III, IV and VI.",
    "notes": [
     "Growth hormone excess fits his face, but the cavernous sinuses lie beside the sella and hold cranial nerves III, IV and VI. Pressure there gives diplopia and ptosis, not bitemporal field loss.",
     "",
     "Prolactin excess does not explain his acromegalic features, and lateral growth into the cavernous sinus gives diplopia and ptosis rather than bitemporal hemianopia.",
     "Upward growth fits his vision, but prolactin excess gives hypogonadism with galactorrhoea or gynaecomastia. It does not cause frontal bossing, a protruding jaw or thick hands, which are signs of growth hormone excess."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-pituitary/04.webp",
      "lec": "Pituitary semiology",
      "n": 4
     },
     {
      "src": "files/slides/semio-endo-pituitary/15.webp",
      "lec": "Pituitary semiology",
      "n": 15
     },
     {
      "src": "files/slides/semio-endo-pituitary/08.webp",
      "lec": "Pituitary semiology",
      "n": 8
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
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Blurry Vision and Bitemporal Hemianopia in a 24-Year-Old Man",
   "j": "De La Torre SC et al. AACE Clinical Case Reports, 2022",
   "pub": "AACE Clinical Case Reports, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9701905/"
  },
  "dx": "Acromegaly from a cystic growth hormone secreting pituitary macroadenoma, with an IGF-1 of 633 ng/mL. Histology after endonasal transsphenoidal resection confirmed a growth hormone secreting tumour, and his vision and libido returned to normal."
 },
 {
  "id": "semio-v-breast-on-risperidone",
  "subject": "semio",
  "lecs": [
   "semio-endo-pituitary"
  ],
  "title": "A painful breast at 87",
  "stem": "An 87-year-old man with Alzheimer-type dementia comes in with pain in his right breast. Examination shows nipple discharge and gynaecomastia of the right breast. For the past 8 months he has been taking risperidone 1 mg for night delirium. His thyroid function tests are normal and pituitary MRI shows no abnormality.",
  "qs": [
   {
    "q": "Which mechanism most likely explains his breast findings?",
    "options": [
     "Risperidone blocks dopamine, and dopamine normally stimulates prolactin release",
     "Risperidone mimics dopamine, and dopamine normally inhibits prolactin release",
     "Risperidone mimics dopamine, and dopamine normally stimulates prolactin release",
     "Risperidone blocks dopamine, and dopamine normally inhibits prolactin release"
    ],
    "why": "Nipple discharge and gynaecomastia in a man point to prolactin excess. The lecture lists risperidone among the dopamine antagonists that cause hyperprolactinaemia, which means dopamine normally inhibits prolactin release. Blocking it lifts that brake, and with a normal pituitary MRI and normal thyroid tests, the drug is the cause.",
    "notes": [
     "Risperidone does block dopamine, but dopamine does not stimulate prolactin. If it did, blocking it would lower prolactin, while his breast findings point to prolactin excess.",
     "Dopamine does inhibit prolactin release, but a drug that mimicked it would lower prolactin. The lecture lists risperidone among the dopamine antagonists that cause hyperprolactinaemia.",
     "Neither part fits. The lecture lists risperidone among the dopamine antagonists that cause hyperprolactinaemia, so it blocks dopamine rather than mimicking it, and dopamine normally inhibits prolactin release.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-pituitary/08.webp",
      "lec": "Pituitary semiology",
      "n": 8
     },
     {
      "src": "files/slides/semio-endo-pituitary/09.webp",
      "lec": "Pituitary semiology",
      "n": 9
     },
     {
      "src": "files/slides/semio-endo-pituitary/11.webp",
      "lec": "Pituitary semiology",
      "n": 11
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Galactorrhea Induced by Risperidone",
   "j": "Sakaguchi S, Aizawa K. Internal Medicine, 2019",
   "pub": "Internal Medicine, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6949440/"
  },
  "dx": "Gynaecomastia from risperidone-induced hyperprolactinaemia, with a prolactin of 68.5 ng/mL against 3.6 to 12.8. His breast pain and gynaecomastia disappeared within a few days of stopping risperidone."
 },
 {
  "id": "semio-v-moon-face-acth",
  "subject": "semio",
  "lecs": [
   "semio-endo-pituitary"
  ],
  "title": "Thirty pounds in six months",
  "stem": "A 37-year-old man has gained 30 pounds over 6 months, with increasing abdominal girth, a rounder face and a wider neck. He has a plethoric moon face, supraclavicular fat pads, central obesity and violaceous abdominal striae. His 24-hour urinary cortisol and late-night salivary cortisol are high, and his serum cortisol is still 17 μg/dL after 1 mg of dexamethasone overnight. His ACTH is 134.2 pg/mL against a reference range of 7.2 to 63.3.",
  "qs": [
   {
    "q": "What is the most likely cause of his hypercortisolism?",
    "options": [
     "Long-term glucocorticoid medication",
     "Chronic stress driving CRH and ACTH release",
     "An adrenal tumour secreting cortisol",
     "A pituitary adenoma secreting ACTH"
    ],
    "why": "High urinary and late-night cortisol with no suppression after 1 mg of dexamethasone confirm hypercortisolism. Cortisol normally switches off ACTH by negative feedback, so a high ACTH alongside high cortisol is inappropriate: the excess is ACTH dependent, which the lecture calls Cushing disease. It is usually an ACTH secreting pituitary microadenoma, looked for on pituitary MRI.",
    "notes": [
     "Glucocorticoid medication would switch ACTH off by negative feedback, so ACTH would be low. His ACTH is high.",
     "Stress does stimulate CRH and ACTH, but it does not cause months of weight gain with purple striae, and normal cortisol still falls after 1 mg of dexamethasone. His does not, which defines hypercortisolism.",
     "An adrenal tumour makes cortisol on its own, and the high cortisol would then switch ACTH off by negative feedback. His ACTH is high.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-pituitary/12.webp",
      "lec": "Pituitary semiology",
      "n": 12
     },
     {
      "src": "files/slides/semio-endo-pituitary/13.webp",
      "lec": "Pituitary semiology",
      "n": 13
     },
     {
      "src": "files/slides/semio-endo-pituitary/14.webp",
      "lec": "Pituitary semiology",
      "n": 14
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Cushing Disease Masquerading as Glaucoma",
   "j": "Tsushima Y et al. AACE Clinical Case Reports, 2019",
   "pub": "AACE Clinical Case Reports, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6876949/"
  },
  "dx": "Cushing disease from an ACTH-positive pituitary adenoma, a 2 to 3 mm lesion on MRI, confirmed by inferior petrosal sinus sampling and removed by transsphenoidal surgery. His first sign had been glaucoma, which improved after surgery."
 },
 {
  "id": "semio-v-drooping-lid-low-cortisol",
  "subject": "semio",
  "lecs": [
   "semio-endo-pituitary"
  ],
  "title": "Found drowsy with a drooping eyelid",
  "stem": "A 78-year-old man with hypertension and emphysema is found unresponsive at home with a Glasgow Coma Score of 7/15, the day after his family noticed his right eyelid drooping. On arrival he is lethargic but oriented and denies headache. He has complete ptosis of the right eye, which is deviated to the right with severe limitation of elevation, depression and adduction, and both pupils react normally to light. His sodium is 130 mEq/L, his 8 am cortisol 1.1 mcg/dL against a reference range of 4.0 to 22.0, and his ACTH below 5 pg/mL.",
  "qs": [
   {
    "q": "Which event best explains his eye findings and his hormone results together?",
    "options": [
     "Slow growth of a pituitary tumour, pressing on nerves in the cavernous sinus",
     "Sudden bleeding into a pituitary tumour, pressing on nerves in the cavernous sinus",
     "Sudden bleeding into a pituitary tumour, pressing on the optic chiasm just above it",
     "Slow growth of a pituitary tumour, pressing on the optic chiasm just above it"
    ],
    "why": "Ptosis with an eye that cannot elevate, depress or adduct is a palsy of the nerves to the eye muscles, which run in the cavernous sinus on each side of the pituitary. An abrupt onset with an altered level of consciousness and a collapsed ACTH and cortisol fits pituitary apoplexy, a haemorrhagic infarction of a pituitary tumour that gives ophthalmoplegia and pituitary insufficiency. Severe sudden headache is the usual first feature of apoplexy, but it can be absent, as in this patient, and the sudden onset with altered consciousness and collapsed ACTH and cortisol still mark it.",
    "notes": [
     "The cavernous sinus fits his eye signs, but his ptosis appeared over a day together with loss of consciousness and collapsed cortisol. That sudden picture is apoplexy, not slow growth.",
     "",
     "Apoplexy fits the abrupt picture, but the optic chiasm carries vision. Pressure on it gives bitemporal field loss, not ptosis and a palsy of the eye muscles.",
     "Slow suprasellar growth gives a gradual bitemporal field loss. It does not explain a sudden ptosis with an eye that cannot elevate, depress or adduct."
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
      "src": "files/slides/semio-endo-pituitary/25.webp",
      "lec": "Pituitary semiology",
      "n": 25
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Pituitary Apoplexy Presenting as Ophthalmoplegia and Altered Level of Consciousness without Headache",
   "j": "Salehi N et al. Case Reports in Endocrinology, 2018",
   "pub": "Case Reports in Endocrinology, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5966706/"
  },
  "dx": "Pituitary apoplexy, a bleed into a large pituitary adenoma extending into the right cavernous sinus, with right third and fourth nerve palsies and ACTH deficiency. He was treated with intravenous hydrocortisone and transsphenoidal resection."
 },
 {
  "id": "semio-v-never-lactated",
  "subject": "semio",
  "lecs": [
   "semio-endo-pituitary",
   "semio-endo-thyroid"
  ],
  "title": "Pale, hairless and always cold",
  "stem": "A 66-year-old woman admitted for COVID-19 pneumonia is noticed to have generally pale skin without pale mucosa, dry skin, marked wrinkling around the mouth and eyes, reduced pubic hair and no axillary hair. She often feels cold, even in summer. Her last delivery, at 34, was complicated by vaginal bleeding and a month in hospital, and since then she has never been able to lactate and has had no periods. Blood tests taken two years before this admission showed a free T4 of 0.30 ng/dL against 0.89 to 1.76, with a TSH of 3.37 against 0.55 to 4.78.",
  "qs": [
   {
    "q": "How should her thyroid results be read?",
    "options": [
     "Normal thyroid function, since a normal TSH excludes thyroid disease",
     "Central hypothyroidism, since a failing pituitary cannot raise TSH",
     "Subclinical hypothyroidism, since her TSH is still within its range",
     "Primary hypothyroidism, since the gland itself has stopped making T4"
    ],
    "why": "Bleeding at delivery, then failure of lactation and amenorrhoea, with pallor and loss of body hair from the lecture's triad of pallor, depilation and depigmentation, point to hypopituitarism after a postpartum pituitary infarct. In primary hypothyroidism a low T4 drives TSH up through lost negative feedback. Her T4 is low while TSH stays normal, so the pituitary is not answering: TSH deficiency gives central hypothyroidism.",
    "notes": [
     "A normal TSH is reassuring only if the pituitary works. Her free T4 is clearly low, so her thyroid function is not normal.",
     "",
     "Subclinical hypothyroidism is a high TSH with a normal T4. She has the opposite pattern, with a low free T4.",
     "In primary hypothyroidism the failing gland lets TSH rise far above normal. Her TSH is not raised despite a low free T4."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-pituitary/28.webp",
      "lec": "Pituitary semiology",
      "n": 28
     },
     {
      "src": "files/slides/semio-endo-pituitary/29.webp",
      "lec": "Pituitary semiology",
      "n": 29
     },
     {
      "src": "files/slides/semio-endo-pituitary/31.webp",
      "lec": "Pituitary semiology",
      "n": 31
     },
     {
      "src": "files/slides/semio-endo-thyroid/11.webp",
      "lec": "Thyroid semiology",
      "n": 11
     },
     {
      "src": "files/slides/semio-endo-thyroid/40.webp",
      "lec": "Thyroid semiology",
      "n": 40
     },
     {
      "src": "files/slides/semio-endo-thyroid/50.webp",
      "lec": "Thyroid semiology",
      "n": 50
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "A Case Report of Sheehan Syndrome: A Rare Cause of Hypopituitarism",
   "j": "Vasconcelos AL et al. Cureus, 2024",
   "pub": "Cureus, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10913020/"
  },
  "dx": "Sheehan syndrome, hypopituitarism from pituitary ischaemia after postpartum haemorrhage 32 years earlier, with an empty sella on MRI, central hypothyroidism, central hypogonadism and secondary adrenal insufficiency."
 },
 {
  "id": "semio-v-graves-then-high-tsh",
  "subject": "semio",
  "lecs": [
   "semio-endo-thyroid"
  ],
  "title": "A racing heart, then a quiet neck",
  "stem": "A 21-year-old woman was diagnosed with Graves disease after presenting with palpitations, weight loss, heat intolerance and a painless enlarged thyroid, with a suppressed TSH, high free T4 and T3 and raised thyroid stimulating immunoglobulin. Radioactive iodine was planned but never given, and she stopped methimazole on her own after about 3 months and was lost to follow-up. About a year after diagnosis she reports that her thyroid has shrunk, and her TSH is 47.29 against 0.450 to 4.50, with a free T4 of 0.21 ng/dL against 0.82 to 1.77.",
  "qs": [
   {
    "q": "What most likely explains her new state?",
    "options": [
     "Lasting hypothyroidism from the antithyroid drug she took",
     "Autoimmune failure of the gland as her Graves disease evolved",
     "Iodine deficiency, limiting the hormone her gland can make",
     "Pituitary failure, with loss of the TSH drive to the gland"
    ],
    "why": "A high TSH with a low free T4 is primary hypothyroidism: the gland fails and the pituitary answers with more TSH. She has had no surgery and no radioiodine, and stopped her drug months ago, so the autoimmune process itself has turned against the gland's function. The lecture lists autoimmune disease following Graves among the primary causes of hypothyroidism, and in her case the authors blamed TSH receptor blocking antibodies taking over, a mechanism the lecture mentions only for neonatal hypothyroidism.",
    "notes": [
     "Antithyroid drugs are a listed cause of hypothyroidism, but she stopped methimazole after about 3 months, several months before these results.",
     "",
     "Iodine deficiency is the main cause of endemic goitre in the lecture, so it would tend to enlarge the gland, but hers has shrunk. The lecture lists thyroid atrophy at the end of autoimmune disease following Graves among the primary causes.",
     "Pituitary failure gives a low or normal TSH. Her TSH is about ten times the upper limit, so the pituitary is working."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-thyroid/43.webp",
      "lec": "Thyroid semiology",
      "n": 43
     },
     {
      "src": "files/slides/semio-endo-thyroid/45.webp",
      "lec": "Thyroid semiology",
      "n": 45
     },
     {
      "src": "files/slides/semio-endo-thyroid/46.webp",
      "lec": "Thyroid semiology",
      "n": 46
     },
     {
      "src": "files/slides/semio-endo-thyroid/47.webp",
      "lec": "Thyroid semiology",
      "n": 47
     },
     {
      "src": "files/slides/semio-endo-thyroid/50.webp",
      "lec": "Thyroid semiology",
      "n": 50
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Autoimmune switch from hyperthyroidism to hypothyroidism in Graves' disease",
   "j": "Padmanaban P, Jain R. BMJ Case Reports, 2020",
   "pub": "BMJ Case Reports, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7640471/"
  },
  "dx": "Graves' disease that spontaneously switched to hypothyroidism within a year. The authors attribute it to blocking antibodies against the TSH receptor taking over from stimulating ones, a mechanism beyond the course."
 },
 {
  "id": "semio-v-double-vision-euthyroid",
  "subject": "semio",
  "lecs": [
   "semio-endo-thyroid"
  ],
  "title": "Four months of double vision",
  "stem": "A 66-year-old woman has had 4 months of double vision, excessive tearing, a sticky feeling in her eyes and orbital pain in all directions of gaze. Her right eyelids are full with redness below the right lower orbital rim, and she has right proptosis and diplopia on vertical gaze. Orbital CT shows enlargement of the inferior rectus on both sides, more on the right.",
  "qs": [
   {
    "q": "Which process best explains her eye findings?",
    "options": [
     "Fluid infiltration of the lids, as in untreated hypothyroidism",
     "Compression of the nerves to the eye muscles by a pituitary tumour",
     "Inflammation of the orbital muscles and fat, as in Graves disease",
     "Thyroid hormone excess acting on the eyelids, as in thyrotoxicosis"
    ],
    "why": "Proptosis, diplopia and swollen red lids with an enlarged extraocular muscle are the picture of Graves ophthalmopathy. The lecture describes it as an inflammatory involvement of the orbital muscles, the periocular tissues and the retro-orbital fat, which pushes the eye forward and stops the muscles moving it freely. Her thyroid tests were normal, and the eye disease can come before any thyroid dysfunction.",
    "notes": [
     "Hypothyroidism gives a puffy face and eyelids, but not proptosis or diplopia.",
     "Pressure on cranial nerves III, IV and VI in the cavernous sinus gives diplopia and ptosis, but not proptosis, and her CT shows enlarged muscles rather than a sellar mass.",
     "",
     "The ocular signs of thyrotoxicosis itself are lid retraction, lid lag, rare blinking and lid tremor. Proptosis, diplopia and an enlarged eye muscle on CT belong to the ophthalmopathy of Graves disease."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-thyroid/22.webp",
      "lec": "Thyroid semiology",
      "n": 22
     },
     {
      "src": "files/slides/semio-endo-thyroid/29.webp",
      "lec": "Thyroid semiology",
      "n": 29
     },
     {
      "src": "files/slides/semio-endo-thyroid/30.webp",
      "lec": "Thyroid semiology",
      "n": 30
     },
     {
      "src": "files/slides/semio-endo-thyroid/49.webp",
      "lec": "Thyroid semiology",
      "n": 49
     },
     {
      "src": "files/slides/semio-endo-pituitary/22.webp",
      "lec": "Pituitary semiology",
      "n": 22
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Thyroid antibody-negative euthyroid Graves' ophthalmopathy",
   "j": "Tabasum A et al. Endocrinology, Diabetes & Metabolism Case Reports, 2016",
   "pub": "Endocrinology, Diabetes & Metabolism Case Reports, 2016",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4898069/"
  },
  "dx": "Euthyroid Graves' ophthalmopathy with negative thyroid antibodies at onset. About 24 months later she developed hyperthyroidism with positive TSH receptor antibodies. Her diplopia resolved after surgery on the right inferior rectus."
 },
 {
  "id": "semio-v-single-painless-nodule",
  "subject": "semio",
  "lecs": [
   "semio-endo-thyroid"
  ],
  "title": "Hungry, hot and losing weight",
  "stem": "A 46-year-old woman has lost weight despite a good appetite and reports palpitations, heat intolerance and a fine tremor of her hands. Her pulse is fast at rest and she has no eye signs. Palpation finds a single, isolated, painless nodule in the right lobe of her thyroid. Her TSH is suppressed and her free T4 and free T3 are raised.",
  "qs": [
   {
    "q": "Which scintigraphy picture would best fit the cause of her thyrotoxicosis?",
    "options": [
     "One hot nodule, with the rest of the gland suppressed",
     "Diffuse, homogeneous uptake throughout both of the lobes",
     "One cold nodule, with normal uptake in the rest",
     "Several hot nodules in a patchy, irregular gland"
    ],
    "why": "Thyrotoxicosis with no ocular signs and a single, isolated, painless nodule is the lecture's picture of a toxic adenoma, a functioning adenoma hypersecreting T3 and T4. Its hormones suppress TSH, so the rest of the gland stops working: on scintigraphy the adenoma is a hot nodule with reduced or absent function of the contralateral tissue.",
    "notes": [
     "",
     "Diffuse homogeneous hyperfixation is the scintigraphy of Graves disease, which gives a diffuse goitre, often with exophthalmia. She has a single nodule and no eye signs.",
     "A cold nodule is non-functional and cannot be the source of her excess thyroid hormone.",
     "Multiple functioning nodules or a patchy distribution is the picture of a toxic multinodular goitre, which emerges from a long-standing multinodular goitre. She has a single nodule."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-thyroid/16.webp",
      "lec": "Thyroid semiology",
      "n": 16
     },
     {
      "src": "files/slides/semio-endo-thyroid/24.webp",
      "lec": "Thyroid semiology",
      "n": 24
     },
     {
      "src": "files/slides/semio-endo-thyroid/25.webp",
      "lec": "Thyroid semiology",
      "n": 25
     },
     {
      "src": "files/slides/semio-endo-thyroid/31.webp",
      "lec": "Thyroid semiology",
      "n": 31
     },
     {
      "src": "files/slides/semio-endo-thyroid/34.webp",
      "lec": "Thyroid semiology",
      "n": 34
     },
     {
      "src": "files/slides/semio-endo-thyroid/35.webp",
      "lec": "Thyroid semiology",
      "n": 35
     },
     {
      "src": "files/slides/semio-endo-thyroid/36.webp",
      "lec": "Thyroid semiology",
      "n": 36
     }
    ],
    "answer": 0
   }
  ],
  "teach": true
 },
 {
  "id": "semio-v-old-goitre-new-failure",
  "subject": "semio",
  "lecs": [
   "semio-endo-thyroid"
  ],
  "title": "Breathless at 87 with a neck mass",
  "stem": "An 87-year-old woman with a known multinodular goitre, heart failure with preserved ejection fraction and atrial fibrillation has a week of increasing breathlessness on exertion with marked pitting oedema of both legs. She has a visible neck mass and reports neck fullness and occasional difficulty swallowing. Six months ago she had no hyperthyroid symptoms, with a free T4 of 1.37 ng/dL and a TSH of 0.8 μIU/mL. Now her free T4 is 3.77 ng/dL and her TSH is below 0.01 μIU/mL, and a technetium scan shows heterogeneous uptake with hot nodules.",
  "qs": [
   {
    "q": "Which mechanism most likely explains her new thyroid results?",
    "options": [
     "Autonomous areas of her gland have slowly grown in extent",
     "Antibodies now stimulate the TSH receptor of her thyroid",
     "Inflammation has broken follicles and released stored hormone",
     "A pituitary adenoma has started to oversecrete TSH"
    ],
    "why": "A toxic multinodular goitre arises in older patients from a long-standing euthyroid multinodular goitre: as the extent of autonomous function grows, the disease moves from the nontoxic to the toxic phase. Her suppressed TSH shows that the pituitary is not driving the gland. The lecture also asks you to look for compression signs, here neck fullness and difficulty swallowing.",
    "notes": [
     "",
     "Stimulating TSH receptor antibodies define Graves disease, which mostly affects people aged 20 to 40 and gives a diffuse goitre, often with ophthalmopathy, not an old nodular goitre.",
     "Thyroiditis, painful or painless, releases stored hormone from a damaged gland. Such a gland takes up little tracer, a point beyond the course, while her scan shows hot nodules, and an 87-year-old with a known multinodular goitre fits autonomy.",
     "A TSH secreting adenoma gives high T4 with a normal or high TSH. Her TSH is suppressed."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-thyroid/16.webp",
      "lec": "Thyroid semiology",
      "n": 16
     },
     {
      "src": "files/slides/semio-endo-thyroid/17.webp",
      "lec": "Thyroid semiology",
      "n": 17
     },
     {
      "src": "files/slides/semio-endo-thyroid/27.webp",
      "lec": "Thyroid semiology",
      "n": 27
     },
     {
      "src": "files/slides/semio-endo-thyroid/31.webp",
      "lec": "Thyroid semiology",
      "n": 31
     },
     {
      "src": "files/slides/semio-endo-thyroid/36.webp",
      "lec": "Thyroid semiology",
      "n": 36
     },
     {
      "src": "files/slides/semio-endo-thyroid/37.webp",
      "lec": "Thyroid semiology",
      "n": 37
     },
     {
      "src": "files/slides/semio-endo-pituitary/19.webp",
      "lec": "Pituitary semiology",
      "n": 19
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Acute Decompensated Heart Failure in an Elderly Patient: A Rare Presentation of Toxic Nodular Goiter",
   "j": "Lin TC, Kornelius E. American Journal of Case Reports, 2025",
   "pub": "the American Journal of Case Reports, 2025",
   "u": "https://amjcaserep.com/abstract/full/idArt/947896"
  },
  "dx": "Toxic multinodular goitre, with heterogeneous uptake and hot nodules on technetium scan, contributing to acute decompensated heart failure. She improved on carbimazole and adjusted heart failure treatment."
 },
 {
  "id": "semio-v-pain-that-moved",
  "subject": "semio",
  "lecs": [
   "semio-endo-thyroid"
  ],
  "title": "Neck pain that changed sides",
  "stem": "A 55-year-old woman has had anterior neck pain for weeks, radiating to the ear and moving from the right side of the neck to the left over several weeks, with occasional tremor, night sweats, weight loss and fatigue. Her TSH is 0.148 uIU/mL against 0.5 to 5 with a free T4 of 1.24 ng/dL against 0.8 to 1.9, her ESR rises from 34 to 49 mm/hour, and radioactive iodine uptake is diffusely decreased, below 1%. She takes only acetaminophen for the pain. Three months after she was first seen in endocrinology, her TSH is 5.940 with a free T4 of 1.09.",
  "qs": [
   {
    "q": "What best explains her later results?",
    "options": [
     "Autoimmune Hashimoto disease has destroyed her gland",
     "Inflammation has emptied the hormone stored in her gland",
     "Her pituitary now makes too little TSH after weeks of suppression",
     "Iodine deficiency now limits how much hormone her gland can make"
    ],
    "why": "A painful neck with thyrotoxic symptoms such as tremor is subacute de Quervain thyroiditis, a self-limited inflammation of the gland whose key feature in the lecture is neck pain. Her raised ESR and pain radiating to the ear, both beyond the course, support it. Inflammation and cytolysis release stored T4 and T3, which explains her early low TSH, and once the stores are depleted a hypothyroid phase follows. Her very low iodine uptake, beyond the course, shows a damaged gland that is not making new hormone. The disease is self-limited, and her tests did return to normal by five months.",
    "notes": [
     "Hashimoto thyroiditis is a listed cause of hypothyroidism, but it does not explain a painful gland that first released too much hormone, and the lecture describes thyroiditis after hormone release as auto-limited. Beyond the course, Hashimoto thyroiditis is painless and does not raise the ESR.",
     "",
     "Pituitary failure would give a low or normal TSH. Her TSH has risen above the reference range, so the pituitary is answering a low thyroid output.",
     "Iodine deficiency causes endemic goitre, but it does not explain a painful, inflamed gland that first released too much hormone."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-thyroid/17.webp",
      "lec": "Thyroid semiology",
      "n": 17
     },
     {
      "src": "files/slides/semio-endo-thyroid/37.webp",
      "lec": "Thyroid semiology",
      "n": 37
     },
     {
      "src": "files/slides/semio-endo-thyroid/38.webp",
      "lec": "Thyroid semiology",
      "n": 38
     },
     {
      "src": "files/slides/semio-endo-thyroid/43.webp",
      "lec": "Thyroid semiology",
      "n": 43
     },
     {
      "src": "files/slides/semio-endo-thyroid/46.webp",
      "lec": "Thyroid semiology",
      "n": 46
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Subacute Thyroiditis Presenting as a Painful Thyroid Nodule and Subclinical Hyperthyroidism: A Case Report",
   "j": "Perez Navarro M, Krieger D. Cureus, 2024",
   "pub": "Cureus, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11457949/"
  },
  "dx": "Subacute de Quervain thyroiditis with a triphasic course, from subclinical hyperthyroidism to a hypothyroid phase and back to normal by five months. A painful right lobe nodule that had looked suspicious on ultrasound was no longer palpable."
 },
 {
  "id": "semio-v-galactorrhoea-big-pituitary",
  "subject": "semio",
  "lecs": [
   "semio-endo-thyroid",
   "semio-endo-pituitary"
  ],
  "title": "Sent for pituitary surgery",
  "stem": "A 32-year-old mother of two has had no periods for 3 months, and her pregnancy test is negative. Her prolactin is 101.8 ng/ml against 3.1 to 25, and MRI shows an enlarged pituitary of 19 × 12.5 × 12 mm with a convex upper surface, and she is referred to endocrinology with a view to pituitary surgery. On questioning she reports hoarseness, constipation and weight gain. Her pulse is 62/min, she has galactorrhoea on both sides, delayed deep tendon reflexes, normal visual fields and no palpable thyroid.",
  "qs": [
   {
    "q": "Which test should come first, before any surgery is planned?",
    "options": [
     "TSH and free T4 levels in the blood",
     "IGF-1 and GH after a glucose load",
     "Cortisol after 1 mg of dexamethasone",
     "Prolactin after PEG precipitation"
    ],
    "why": "Hoarseness, constipation, weight gain, a slow pulse and delayed tendon reflexes are features of hypothyroidism. The lecture lists hypothyroidism among the pathological causes of hyperprolactinaemia and lists hyperprolactinaemia among its biological findings, so thyroid function must be checked before blaming a pituitary tumour. Her TSH was 660.18, and levothyroxine alone normalised her prolactin and her pituitary.",
    "notes": [
     "",
     "IGF-1 and GH suppression in a glucose load test screen for acromegaly. She has no acromegalic features, and her picture is hypothyroid.",
     "The dexamethasone test screens for hypercortisolism. Nothing in her story suggests Cushing disease.",
     "The PEG prolactin assay checks whether a high prolactin is real, but it would not explain her slow pulse, delayed reflexes and constipation."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-thyroid/41.webp",
      "lec": "Thyroid semiology",
      "n": 41
     },
     {
      "src": "files/slides/semio-endo-thyroid/45.webp",
      "lec": "Thyroid semiology",
      "n": 45
     },
     {
      "src": "files/slides/semio-endo-thyroid/49.webp",
      "lec": "Thyroid semiology",
      "n": 49
     },
     {
      "src": "files/slides/semio-endo-pituitary/10.webp",
      "lec": "Pituitary semiology",
      "n": 10
     },
     {
      "src": "files/slides/semio-endo-pituitary/11.webp",
      "lec": "Pituitary semiology",
      "n": 11
     },
     {
      "src": "files/slides/semio-endo-pituitary/14.webp",
      "lec": "Pituitary semiology",
      "n": 14
     },
     {
      "src": "files/slides/semio-endo-pituitary/18.webp",
      "lec": "Pituitary semiology",
      "n": 18
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Reversible thyrotroph hyperplasia with hyperprolactinemia: A rare presenting manifestation of primary hypothyroidism",
   "j": "Rajput R et al. Indian Journal of Endocrinology and Metabolism, 2012",
   "pub": "the Indian Journal of Endocrinology and Metabolism, 2012",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3510936/"
  },
  "dx": "Severe primary hypothyroidism from Hashimoto thyroiditis, with a TSH of 660.18 mIU/ml, causing hyperprolactinaemia and reversible enlargement of the pituitary. On levothyroxine her galactorrhoea resolved, her periods returned and her pituitary became normal, so surgery was avoided."
 },
 {
  "id": "semio-v-cold-and-slow",
  "subject": "semio",
  "lecs": [
   "semio-endo-thyroid"
  ],
  "title": "Cold, slow and swollen",
  "stem": "A 47-year-old woman is brought in with a month of progressive breathlessness and weakness, with chills, weight gain and hair loss. She is lethargic and responds poorly, with a temperature of 31.6 °C, a pulse of 62/min falling to 58, a respiratory rate of 26/min and a blood pressure of 111/66 mmHg falling to 82/44. She has general oedema and a thyroidectomy scar on her neck, and she takes no regular medication. Her sodium is 129 mEq/L, the ECG shows sinus bradycardia, and echocardiography shows a pericardial effusion without tamponade.",
  "qs": [
   {
    "q": "What is the most likely cause of her state?",
    "options": [
     "Myxoedema coma from hypothyroidism left untreated after surgery",
     "Thyrotoxic crisis from thyroid tissue left behind at surgery",
     "Hypocalcaemic crisis from parathyroid glands lost at surgery",
     "Adrenal crisis from a failure of the anterior pituitary"
    ],
    "why": "Thyroidectomy is the leading iatrogenic cause of hypothyroidism, and she takes no replacement. Stupor, hypothermia, hyponatraemia and shock are myxoedema coma, the end stage of untreated hypothyroidism, and a pericardial effusion fits myxoedema pericarditis.",
    "notes": [
     "",
     "Thyroid hormone excess gives a fast heart, heat intolerance and weight loss. She is cold, bradycardic and has gained weight.",
     "Hypoparathyroidism after surgery gives tetany, carpopedal spasm and seizures from low calcium, not hypothermia, weight gain and general oedema.",
     "An adrenal crisis can cause shock and a low sodium, but the lecture lists fever in a crisis, while she is at 31.6 °C. Her thyroidectomy scar with no replacement points to a primary loss of thyroid hormone, and a failing pituitary is not needed to explain her state."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-thyroid/46.webp",
      "lec": "Thyroid semiology",
      "n": 46
     },
     {
      "src": "files/slides/semio-endo-thyroid/48.webp",
      "lec": "Thyroid semiology",
      "n": 48
     },
     {
      "src": "files/slides/semio-endo-thyroid/49.webp",
      "lec": "Thyroid semiology",
      "n": 49
     },
     {
      "src": "files/slides/semio-endo-thyroid/20.webp",
      "lec": "Thyroid semiology",
      "n": 20
     },
     {
      "src": "files/slides/semio-endo-parathyroid/27.webp",
      "lec": "Parathyroid semiology",
      "n": 27
     },
     {
      "src": "files/slides/semio-endo-parathyroid/30.webp",
      "lec": "Parathyroid semiology",
      "n": 30
     },
     {
      "src": "files/slides/semio-endo-adrenal/61.webp",
      "lec": "Adrenal semiology",
      "n": 61
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Comatose patient with hypothermia, dyspnea, and general edema in the emergency department: a case report",
   "j": "Tsai SL et al. Journal of International Medical Research, 2018",
   "pub": "the Journal of International Medical Research, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6166344/"
  },
  "dx": "Myxoedema coma from untreated hypothyroidism after thyroidectomy, with a TSH of 90.540 µIU/mL and a free T4 of 0.22 ng/dL. She needed intubation, vasopressors, thyroxine, hydrocortisone and rewarming, and was later discharged."
 },
 {
  "id": "semio-v-lump-and-hoarse-voice",
  "subject": "semio",
  "lecs": [
   "semio-endo-thyroid"
  ],
  "title": "A growing lump and a hoarse voice",
  "stem": "A 52-year-old woman has noticed a lump in the front of her neck that has grown over several months, and her voice has become hoarse. Examination finds a firm nodule in the right lobe of the thyroid and an enlarged lymph node on the right side of the neck. Her TSH and free T4 are normal. Ultrasound grades the nodule U4, suspicious, and describes the enlarged node.",
  "qs": [
   {
    "q": "What is the next step, and why?",
    "options": [
     "Fine needle aspiration cytology, to read the cells of the nodule",
     "Thyroid scintigraphy, to see whether the nodule is hot or cold",
     "Repeat ultrasound in a year, since most thyroid lumps are benign",
     "Neck CT, to stage the node before sampling it"
    ],
    "why": "Hoarseness and cervical lymphadenopathy beside a thyroid nodule are among the clinical features of thyroid cancer. The lecture scores nodules U1 to U5 on ultrasound and states that fine needle aspiration cytology should be done on all U3 to U5 lesions, so a U4 nodule is sampled next.",
    "notes": [
     "",
     "Scintigraphy tells a hot nodule from a cold one, but the lecture's diagnostic algorithm for a suspicious lump goes from palpation and ultrasound to hormone tests and fine needle aspiration, without a scan.",
     "It is true that 90 to 95% of thyroid lumps are benign, but a U4 nodule with hoarseness and a node needs cytology, not waiting.",
     "The lecture's algorithm has no CT step before sampling. After ultrasound comes cytology, then histology, and the cancer is managed according to its stage once diagnosed."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-thyroid/16.webp",
      "lec": "Thyroid semiology",
      "n": 16
     },
     {
      "src": "files/slides/semio-endo-thyroid/53.webp",
      "lec": "Thyroid semiology",
      "n": 53
     },
     {
      "src": "files/slides/semio-endo-thyroid/54.webp",
      "lec": "Thyroid semiology",
      "n": 54
     },
     {
      "src": "files/slides/semio-endo-thyroid/57.webp",
      "lec": "Thyroid semiology",
      "n": 57
     },
     {
      "src": "files/slides/semio-endo-thyroid/58.webp",
      "lec": "Thyroid semiology",
      "n": 58
     }
    ],
    "answer": 0
   }
  ],
  "teach": true
 },
 {
  "id": "semio-v-cheek-giant-cells",
  "subject": "semio",
  "lecs": [
   "semio-endo-parathyroid"
  ],
  "title": "A painful cheek that changed shape",
  "stem": "A 42-year-old woman is referred for facial pain and deformity. Imaging shows a round, radiolucent, osteolytic, bone-expanding lesion in the anterior right maxillary sinus, invading the floor of the orbit, the anterior ethmoids and the nasal cavity. She has no history of increased thirst, urinary frequency, constipation, weight loss, kidney stones or fractures, and takes no vitamin or calcium supplements. The excised mass shows bone resorption with osteoclast activity, newly formed bone, haemosiderin deposits and multinucleated giant cells. Her blood urea nitrogen and creatinine are normal.",
  "qs": [
   {
    "q": "Which pair of blood results would you expect?",
    "options": [
     "Low calcium and low phosphorus",
     "High calcium and high phosphorus",
     "Low calcium and high phosphorus",
     "High calcium and low phosphorus"
    ],
    "why": "A bone swelling of the jaw full of osteoclasts is a brown tumour, the bone disease of hyperparathyroidism. In primary hyperparathyroidism excess PTH increases bone resorption, renal calcium reabsorption and vitamin D activation, giving hypercalcaemia, while it lowers renal phosphate reabsorption, giving hypophosphataemia. Most patients have no other symptoms, as here.",
    "notes": [
     "Phosphorus is low in primary hyperparathyroidism, but calcium is high, not low, because PTH releases calcium from bone and keeps it in the kidney.",
     "Calcium is high in primary hyperparathyroidism, but PTH makes the kidney lose phosphate, so phosphorus is low, not high.",
     "Low calcium with high phosphorus is the pattern of hypoparathyroidism, which gives tetany rather than bone resorption. Kidney failure can also give it, through secondary hyperparathyroidism, but her urea and creatinine are normal.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-parathyroid/07.webp",
      "lec": "Parathyroid semiology",
      "n": 7
     },
     {
      "src": "files/slides/semio-endo-parathyroid/08.webp",
      "lec": "Parathyroid semiology",
      "n": 8
     },
     {
      "src": "files/slides/semio-endo-parathyroid/11.webp",
      "lec": "Parathyroid semiology",
      "n": 11
     },
     {
      "src": "files/slides/semio-endo-parathyroid/16.webp",
      "lec": "Parathyroid semiology",
      "n": 16
     },
     {
      "src": "files/slides/semio-endo-parathyroid/21.webp",
      "lec": "Parathyroid semiology",
      "n": 21
     },
     {
      "src": "files/slides/semio-endo-parathyroid/22.webp",
      "lec": "Parathyroid semiology",
      "n": 22
     },
     {
      "src": "files/slides/semio-endo-parathyroid/32.webp",
      "lec": "Parathyroid semiology",
      "n": 32
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Brown tumor of the maxillary sinus in a patient with primary hyperparathyroidism: a case report",
   "j": "Proimos E et al. Journal of Medical Case Reports, 2009",
   "pub": "the Journal of Medical Case Reports, 2009",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2737776/"
  },
  "dx": "Brown tumour of the maxilla as the first sign of primary hyperparathyroidism, with calcium 13.3 mg/dL, phosphorus 1.9 mg/dL and PTH 920 pg/mL. MRI after surgery found an adenoma of the upper left parathyroid gland."
 },
 {
  "id": "semio-v-calcium-chest-focus",
  "subject": "semio",
  "lecs": [
   "semio-endo-parathyroid"
  ],
  "title": "Four years of high calcium",
  "stem": "A 75-year-old man with diabetes, hypertension and dyslipidaemia has had a high calcium on routine tests for 4 years, with mild intermittent abdominal pain and no history of kidney stones. His corrected calcium is 3.0 mmol/L against 2.2 to 2.55, phosphate 0.8 mmol/L against 0.81 to 1.45, PTH 10.9 pmol/L against 1.96 to 9.33 and 24-hour urine calcium 10.91 mmol against 2.5 to 7.5, and his vitamin D is below its reference range. A sestamibi scan shows a distinct focus in the left anterior mediastinum that persists on delayed images.",
  "qs": [
   {
    "q": "What is the most likely cause of his high calcium?",
    "options": [
     "Secondary hyperparathyroidism from vitamin D deficiency",
     "A mediastinal tumour releasing a calcium raising factor",
     "A parathyroid adenoma lying in the mediastinum",
     "Familial hypocalciuric hypercalcaemia"
    ],
    "why": "High calcium with a high PTH, low phosphate and high urine calcium is primary hyperparathyroidism, mostly caused by a single adenoma. About 10% of adenomas are ectopic, and sestamibi scintigraphy, with CT, is the study that shows an ectopic mediastinal adenoma.",
    "notes": [
     "Vitamin D deficiency raises PTH, but calcium is then low or normal. His calcium is clearly high, so his low vitamin D does not explain it.",
     "Humoral hypercalcaemia of malignancy raises calcium while PTH is low. His PTH is high.",
     "",
     "Familial hypocalciuric hypercalcaemia keeps urine calcium low, as its name says. His 24-hour urine calcium is high."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-parathyroid/07.webp",
      "lec": "Parathyroid semiology",
      "n": 7
     },
     {
      "src": "files/slides/semio-endo-parathyroid/15.webp",
      "lec": "Parathyroid semiology",
      "n": 15
     },
     {
      "src": "files/slides/semio-endo-parathyroid/16.webp",
      "lec": "Parathyroid semiology",
      "n": 16
     },
     {
      "src": "files/slides/semio-endo-parathyroid/17.webp",
      "lec": "Parathyroid semiology",
      "n": 17
     },
     {
      "src": "files/slides/semio-endo-parathyroid/18.webp",
      "lec": "Parathyroid semiology",
      "n": 18
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Primary hyperparathyroidism caused by an ectopic parathyroid adenoma in an uncommon location: a case report",
   "j": "Khalaf SH et al. Journal of Taibah University Medical Sciences, 2021",
   "pub": "the Journal of Taibah University Medical Sciences, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8498736/"
  },
  "dx": "Primary hyperparathyroidism from an ectopic parathyroid adenoma in the left anterior mediastinum, removed by thoracoscopic surgery, after which his calcium and PTH returned to normal."
 },
 {
  "id": "semio-v-dialysis-leg-ulcers",
  "subject": "semio",
  "lecs": [
   "semio-endo-parathyroid"
  ],
  "title": "Painful ulcers on dialysis",
  "stem": "A 52-year-old woman with diabetes has been on haemodialysis for chronic renal failure for about 10 years. She develops intense pain and purpura in both lower thighs that rapidly become ulcers, with clearly demarcated ulcers of yellow gangrenous tissue on her right ankle and left leg. Her intact PTH is 1,250 pg/mL, calcium 10.4 mg/dL and phosphate 6.4 mg/dL. CT shows extensive calcification of the arteries from the external iliac arteries down to the limbs.",
  "qs": [
   {
    "q": "Which mechanism best explains her very high PTH?",
    "options": [
     "A single autonomous adenoma secretes PTH whatever the blood calcium is",
     "Kidney failure keeps phosphate and lowers active vitamin D, driving the glands",
     "Kidney failure lets calcium build up, and the high calcium drives the glands",
     "A cancer outside the neck releases a calcium raising factor into the blood stream"
    ],
    "why": "In end-stage kidney disease phosphate rises and active vitamin D falls, and both stimulate PTH secretion. This continuous demand makes the parathyroid glands grow, from diffuse hyperplasia to nodules, and PTH climbs very high. Painful necrotic skin ulcers in a dialysis patient are calciphylaxis, the lesion the lecture shows for this secondary hyperparathyroidism.",
    "notes": [
     "An adenoma causes primary hyperparathyroidism, which lowers phosphate. Her phosphate is high, and she has years of kidney failure that explain the PTH.",
     "",
     "Kidney failure does drive the glands, but through phosphate retention and low active vitamin D. Calcium inhibits PTH secretion, so a high calcium would switch the glands off, not drive them.",
     "Humoral hypercalcaemia of malignancy raises calcium with a low PTH. Her PTH is extremely high."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-parathyroid/15.webp",
      "lec": "Parathyroid semiology",
      "n": 15
     },
     {
      "src": "files/slides/semio-endo-parathyroid/21.webp",
      "lec": "Parathyroid semiology",
      "n": 21
     },
     {
      "src": "files/slides/semio-endo-parathyroid/22.webp",
      "lec": "Parathyroid semiology",
      "n": 22
     },
     {
      "src": "files/slides/semio-endo-parathyroid/23.webp",
      "lec": "Parathyroid semiology",
      "n": 23
     },
     {
      "src": "files/slides/semio-endo-parathyroid/24.webp",
      "lec": "Parathyroid semiology",
      "n": 24
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Calciphylaxis Presenting with Various Symptoms: A Case Report",
   "j": "Miura S et al. Case Reports in Dermatology, 2017",
   "pub": "Case Reports in Dermatology, 2017",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5346948/"
  },
  "dx": "Calciphylaxis from hyperparathyroidism after long-term dialysis, confirmed by calcification of small dermal arteries on skin biopsy. A month later she had a pathological fracture of the left femoral neck."
 },
 {
  "id": "semio-v-spasms-after-thyroidectomy",
  "subject": "semio",
  "lecs": [
   "semio-endo-parathyroid"
  ],
  "title": "Spasms twenty years after surgery",
  "stem": "A 56-year-old woman had a near-total thyroidectomy for papillary thyroid carcinoma 20 years ago and took calcium and vitamin D until she stopped them 5 months ago. For the last 4 months she has had calf spasms, and she now has spasms of her hands and calves followed by a generalised tonic-clonic seizure lasting 30 to 35 seconds. A tourniquet on her arm brings on carpopedal spasm. Her corrected calcium is 1.25 mmol/L against 2.1 to 2.6 and her phosphorus 2.19 mmol/L against 0.8 to 1.54.",
  "qs": [
   {
    "q": "Why is her phosphorus high?",
    "options": [
     "Too much PTH, so the kidney keeps back phosphate",
     "Too little PTH, so bone releases more phosphate",
     "Too little PTH, so the kidney keeps back phosphate",
     "Too much PTH, so bone releases more phosphate"
    ],
    "why": "Tetany with a positive Trousseau sign years after thyroid surgery points to postsurgical hypoparathyroidism, the leading acquired cause. PTH normally makes the kidney excrete phosphate, so when PTH is lacking that phosphaturic effect is lost: phosphate is kept back, urinary phosphate falls and blood phosphate rises, while calcium falls.",
    "notes": [
     "Too much PTH would raise calcium, but her calcium is very low. Excess PTH also makes the kidney lose phosphate, not keep it.",
     "PTH is indeed lacking, but PTH drives bone resorption, so too little PTH means less, not more, release from bone. The high phosphate comes from the kidney.",
     "",
     "Excess PTH gives high calcium and low phosphate, the opposite of her results."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-parathyroid/08.webp",
      "lec": "Parathyroid semiology",
      "n": 8
     },
     {
      "src": "files/slides/semio-endo-parathyroid/27.webp",
      "lec": "Parathyroid semiology",
      "n": 27
     },
     {
      "src": "files/slides/semio-endo-parathyroid/29.webp",
      "lec": "Parathyroid semiology",
      "n": 29
     },
     {
      "src": "files/slides/semio-endo-parathyroid/30.webp",
      "lec": "Parathyroid semiology",
      "n": 30
     },
     {
      "src": "files/slides/semio-endo-parathyroid/31.webp",
      "lec": "Parathyroid semiology",
      "n": 31
     },
     {
      "src": "files/slides/semio-endo-parathyroid/32.webp",
      "lec": "Parathyroid semiology",
      "n": 32
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Extensive bilateral intracranial calcifications and seizure in iatrogenic hypoparathyroidism: A case report",
   "j": "Chapagain P et al. Clinical Case Reports, 2021",
   "pub": "Clinical Case Reports, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8587699/"
  },
  "dx": "Permanent postoperative hypoparathyroidism with severe hypocalcaemia, a PTH of 5.2 ng/L, tetany and a seizure, and extensive calcifications in the brain on CT. She improved with intravenous calcium, calcitriol and magnesium."
 },
 {
  "id": "semio-v-driver-loses-voice",
  "subject": "semio",
  "lecs": [
   "semio-endo-parathyroid"
  ],
  "title": "A driver who loses his voice",
  "stem": "A 29-year-old man with no relevant medical history has had 3 months of episodes of sudden speechlessness and hoarseness lasting 30 to 40 seconds, up to eight times a day, with breathlessness during the episodes. He also vomits after swallowing cold water, and his hands cramp around the steering wheel while he drives so that he cannot loosen them. He has had no paraesthesias, and examination is normal apart from positive Chvostek and Trousseau signs.",
  "qs": [
   {
    "q": "What most likely causes his episodes of speechlessness and breathlessness?",
    "options": [
     "Spasm of the laryngeal muscles from neuromuscular excitability",
     "Compression of the trachea by an enlarged thyroid gland",
     "Brief generalised seizures from a fall in blood calcium",
     "Paralysis of a vocal cord from a recurrent laryngeal nerve lesion"
    ],
    "why": "Chvostek and Trousseau signs are signs of latent tetany, the neuromuscular excitability of hypocalcaemia. The tetany crisis can also spread to the larynx, giving stridor from laryngospasm, with bronchospasm and digestive disorders, which fits his brief loss of voice with breathlessness and his vomiting. His calcium was 1.03 mmol/L with a low PTH.",
    "notes": [
     "",
     "A large goitre can compress the trachea, but it would not come and go within seconds, and his examination is otherwise normal.",
     "The lecture lists seizures among the dangers of hypocalcaemia, but a generalised seizure involves the whole body, while his episodes affect only his voice and breathing. The lecture lists stridor from laryngospasm among the features of the tetany crisis.",
     "A vocal cord palsy gives a lasting hoarse voice, not repeated episodes of 30 to 40 seconds with a normal voice in between, and nothing here damaged the nerve."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-parathyroid/26.webp",
      "lec": "Parathyroid semiology",
      "n": 26
     },
     {
      "src": "files/slides/semio-endo-parathyroid/27.webp",
      "lec": "Parathyroid semiology",
      "n": 27
     },
     {
      "src": "files/slides/semio-endo-parathyroid/28.webp",
      "lec": "Parathyroid semiology",
      "n": 28
     },
     {
      "src": "files/slides/semio-endo-parathyroid/29.webp",
      "lec": "Parathyroid semiology",
      "n": 29
     },
     {
      "src": "files/slides/semio-endo-parathyroid/33.webp",
      "lec": "Parathyroid semiology",
      "n": 33
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "A Patient with speechlessness and rhabdomyolysis: a rare presentation of severe hypocalcaemia",
   "j": "Jiwa FH et al. BMJ Case Reports, 2020",
   "pub": "BMJ Case Reports, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7737021/"
  },
  "dx": "Severe hypocalcaemia from idiopathic primary hypoparathyroidism with vitamin D deficiency, causing laryngospasm or spasm of the vocal muscles, oesophageal spasm and tetany. The rhabdomyolysis he also had is beyond the course."
 }
]);
