/* Clinical cases, each built on a published case report. */
SINA.cases = (SINA.cases || []).concat([
 {
  "id": "semio-case-graves-switch",
  "subject": "semio",
  "lecs": [
   "semio-endo-thyroid"
  ],
  "title": "A racing heart, then a quiet neck",
  "stem": "A 21-year-old woman with no medical history, a non-smoker, reports losing about seven pounds over 6 months, with palpitations, an enlarged neck, irregular periods, increased sweating and heat intolerance. On examination she is tachycardic and has a painless, enlarged thyroid gland, with no bruit and no orbitopathy. TSH is below 0.006, against a reference range of 0.450 to 4.50, free T4 is 4.02 ng/dL, against 0.82 to 1.77, and free T3 is 19.7 pg/mL, against 2.0 to 4.4. Ultrasound shows an enlarged, heterogeneous, hypervascular gland with no focal nodule, and an iodine 123 scan shows homogeneous increased uptake in both lobes, 73% at 24 hours. She is started on methimazole, stops it by herself after about 3 months and is lost to follow-up. About a year later she reports that her thyroid has shrunk, and her TSH is 47.29, against the same reference range of 0.450 to 4.50, with a free T4 of 0.21 ng/dL, against 0.82 to 1.77.",
  "source": {
   "t": "Autoimmune switch from hyperthyroidism to hypothyroidism in Graves' disease",
   "j": "Padmanaban P et al. BMJ Case Reports, 2020",
   "pub": "BMJ Case Reports, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7640471/"
  },
  "dx": "Graves' disease with thyroid stimulating antibodies, which a year later switched to hypothyroidism. The authors attribute the switch to blocking antibodies taking over from stimulating ones, a mechanism beyond the course.",
  "qs": [
   {
    "q": "What is the most likely cause of her first presentation?",
    "options": [
     "Graves' disease",
     "Toxic multinodular goitre",
     "Subacute de Quervain thyroiditis",
     "Toxic adenoma",
     "Hashimoto's thyroiditis"
    ],
    "why": "She has the thyrotoxicosis syndrome with a diffuse goitre, and she is a young woman, the typical patient of Graves' disease, its most common cause. The scan clinches it: the lecture describes Graves' disease as diffuse homogeneous hyperfixation in an enlarged gland, with a hypervascular gland on ultrasound. A toxic adenoma would be a single hot nodule with a silent contralateral lobe.",
    "notes": [
     "",
     "A toxic multinodular goitre arises in older patients with a long-standing multinodular goitre and shows multiple functioning nodules or patchy uptake. She is 21 with no nodules.",
     "De Quervain thyroiditis gives a painful, tender gland after a viral illness, and the gland releases stored hormone rather than taking up more iodine. Her gland is painless with very high uptake.",
     "A toxic adenoma is a palpable isolated nodule that shows as a hot nodule with reduced uptake in the rest of the gland. Her ultrasound shows no nodule and her uptake is homogeneous.",
     "Hashimoto's thyroiditis is listed among the causes of hypothyroidism. Her first picture is thyrotoxic with a suppressed TSH."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-thyroid/25.webp",
      "lec": "Thyroid semiology",
      "n": 25
     },
     {
      "src": "files/slides/semio-endo-thyroid/32.webp",
      "lec": "Thyroid semiology",
      "n": 32
     },
     {
      "src": "files/slides/semio-endo-thyroid/34.webp",
      "lec": "Thyroid semiology",
      "n": 34
     },
     {
      "src": "files/slides/semio-endo-thyroid/38.webp",
      "lec": "Thyroid semiology",
      "n": 38
     },
     {
      "src": "files/slides/semio-endo-thyroid/p36.webp",
      "lec": "Thyroid semiology",
      "n": 36
     },
     {
      "src": "files/slides/semio-endo-thyroid/p47.webp",
      "lec": "Thyroid semiology",
      "n": 47
     }
    ],
    "answer": 0
   },
   {
    "q": "She has no orbitopathy. Which eye sign does the lecture list among the ocular signs of thyrotoxicosis itself, whatever its cause, rather than among the signs of Graves ophthalmopathy?",
    "options": [
     "Lid lag, the upper lid trailing the globe on slow downward gaze",
     "Exophthalmos, the forward protrusion of the eyes from the orbits",
     "Chemosis, a swelling of the conjunctiva with palpebral oedema",
     "Diplopia, double vision from dysfunction of the extraocular muscles"
    ],
    "why": "The lecture separates two groups of eye signs. The ocular signs of thyrotoxicosis are retraction of the eyelids, lid lag on slow downward gaze, rarity of the blink and a fine tremor of the closed lids, and they can appear whatever the cause of the hyperthyroidism. Graves ophthalmopathy is an inflammation of the orbital muscles, periocular tissues and retroorbital fat, and gives exophthalmos, chemosis, scleral injection, diplopia and sometimes optic neuropathy. So a patient without orbitopathy, like her, can still show lid lag.",
    "notes": [
     "",
     "The lecture lists exophthalmos under Graves ophthalmopathy, the inflammation of the orbital tissues, not among the ocular signs of thyrotoxicosis in general.",
     "The lecture lists chemosis with palpebral oedema under Graves ophthalmopathy, not among the ocular signs of thyrotoxicosis.",
     "The lecture lists diplopia and extraocular muscle dysfunction under Graves ophthalmopathy, from myositis of the orbital muscles."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-thyroid/22.webp",
      "lec": "Thyroid semiology",
      "n": 22
     },
     {
      "src": "files/slides/semio-endo-thyroid/p29.webp",
      "lec": "Thyroid semiology",
      "n": 29
     }
    ],
    "answer": 0
   },
   {
    "q": "Which blood test is the most specific to confirm the cause of her hyperthyroidism?",
    "options": [
     "Anti TPO and anti Tg antibodies",
     "Serum calcitonin level",
     "Serum thyroglobulin level",
     "Anti TSH receptor antibodies",
     "A second TSH a month later"
    ],
    "why": "The lecture states that positive TSH receptor antibodies are highly specific to Graves' disease, and that the biological diagnosis of Graves' disease rests on these stimulating autoantibodies.",
    "notes": [
     "Anti TPO and anti Tg antibodies are listed in the etiological work up of hypothyroidism. They point to autoimmunity but not specifically to Graves' disease.",
     "Calcitonin is the tumour marker in the thyroid cancer algorithm, not a test of hyperthyroidism.",
     "Thyroglobulin is not part of the lecture work up for hyperthyroidism.",
     "",
     "Repeating the TSH confirms thyrotoxicosis again but says nothing about its cause."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-thyroid/25.webp",
      "lec": "Thyroid semiology",
      "n": 25
     },
     {
      "src": "files/slides/semio-endo-thyroid/32.webp",
      "lec": "Thyroid semiology",
      "n": 32
     },
     {
      "src": "files/slides/semio-endo-thyroid/45.webp",
      "lec": "Thyroid semiology",
      "n": 45
     },
     {
      "src": "files/slides/semio-endo-thyroid/57.webp",
      "lec": "Thyroid semiology",
      "n": 57
     }
    ],
    "answer": 3
   },
   {
    "q": "Why is her TSH suppressed while her gland is overactive?",
    "options": [
     "The enlarged gland binds and consumes so much TSH that the plasma level falls despite normal secretion",
     "TSH falls in hypothyroidism as well as in hyperthyroidism, so a low TSH does not tell the two apart",
     "The antibodies destroy the TSH producing pituitary cells, so TSH falls while the gland keeps working",
     "High T4 and T3 inhibit TSH by negative feedback, while antibodies, not TSH, stimulate the gland"
    ],
    "why": "TRH and TSH drive T4 and T3 secretion, and T4 and T3 inhibit TSH secretion by negative feedback. In Graves disease the stimulating antibodies act on the TSH receptor in place of TSH, so hormone output escapes control and the high T4 and T3 suppress TSH. This is why a suppressed TSH with high FT4 and FT3 is the lecture pattern of hyperthyroidism.",
    "notes": [
     "TSH falls because the pituitary stops secreting it under the feedback of T4 and T3, not because the gland uses it up.",
     "The lecture shows a very high TSH in primary hypothyroidism, and her own TSH a year later was high. TSH moves opposite to the hormones.",
     "The antibodies target the TSH receptor on the thyroid, not the pituitary.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-thyroid/10.webp",
      "lec": "Thyroid semiology",
      "n": 10
     },
     {
      "src": "files/slides/semio-endo-thyroid/11.webp",
      "lec": "Thyroid semiology",
      "n": 11
     },
     {
      "src": "files/slides/semio-endo-thyroid/24.webp",
      "lec": "Thyroid semiology",
      "n": 24
     },
     {
      "src": "files/slides/semio-endo-thyroid/26.webp",
      "lec": "Thyroid semiology",
      "n": 26
     },
     {
      "src": "files/slides/semio-endo-thyroid/45.webp",
      "lec": "Thyroid semiology",
      "n": 45
     }
    ],
    "answer": 3
   },
   {
    "q": "How do you read her tests one year later?",
    "options": [
     "Subclinical hyperthyroidism, since the free T4 has not yet risen above its reference range",
     "A laboratory error, since Graves disease evolves toward remission rather than hypothyroidism",
     "Central hypothyroidism, since a pituitary lesion now fails to drive the gland with enough TSH",
     "Primary hypothyroidism, since the gland fails and the pituitary answers with a high TSH"
    ],
    "why": "A high TSH with a low FT4 is the lecture's confirmation of primary hypothyroidism: the gland has failed and the pituitary drives TSH up. The lecture also lists thyroid atrophy as the end stage of autoimmune disease following either Hashimoto's thyroiditis or Graves' disease, which fits her shrinking gland.",
    "notes": [
     "Subclinical hyperthyroidism is a low TSH with a normal T4. Her TSH is high and her T4 low.",
     "The lecture lists thyroid atrophy as end stage autoimmune disease following Graves disease among causes of primary hypothyroidism, so this result is expected, not an error.",
     "Central hypothyroidism comes from the pituitary, which then cannot answer with a high TSH as hers does.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-thyroid/p40.webp",
      "lec": "Thyroid semiology",
      "n": 40
     },
     {
      "src": "files/slides/semio-endo-thyroid/45.webp",
      "lec": "Thyroid semiology",
      "n": 45
     },
     {
      "src": "files/slides/semio-endo-thyroid/10.webp",
      "lec": "Thyroid semiology",
      "n": 10
     },
     {
      "src": "files/slides/semio-endo-thyroid/p47.webp",
      "lec": "Thyroid semiology",
      "n": 47
     },
     {
      "src": "files/slides/semio-endo-thyroid/p50.webp",
      "lec": "Thyroid semiology",
      "n": 50
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "semio-case-addison-crisis",
  "subject": "semio",
  "lecs": [
   "semio-endo-adrenal"
  ],
  "title": "Shock that fluids could not fix",
  "stem": "A 27-year-old woman is referred to the emergency ward in shock after 7 days of fever and a productive cough, preceded by nausea, vomiting and diarrhoea. Over the past 2 months she has had a poor appetite and has lost about 10 kg, and her periods, irregular since age 17, stopped 18 months ago. She has already been treated for 3 days at another hospital with crystalloid fluid, antibiotics and norepinephrine. On arrival, still on norepinephrine, her blood pressure is 90/70 mmHg and her heart rate 108 bpm, she is somnolent and her extremities are cold and moist. She has gingival hyperpigmentation and hyperpigmented skin over the interphalangeal joints of the fingers and toes and over the knees. Sodium is 132 mmol/L and potassium 4.87 mmol/L. Her symptoms do not improve with fluids, antibiotics and norepinephrine, and a morning cortisol measured later in her stay is 0.84 μg/dL, against a reference range of 4.3 to 22.4 μg/dL.",
  "source": {
   "t": "Challenging Diagnosis of Addison's Disease Presenting with Adrenal Crisis",
   "j": "Wina Dharmesti NW et al. Case Reports in Endocrinology, 2021",
   "pub": "Case Reports in Endocrinology, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8523265/"
  },
  "dx": "Addison's disease, primary adrenal insufficiency, revealed by an adrenal crisis. Her shock resolved within 2 days of intravenous hydrocortisone.",
  "qs": [
   {
    "q": "What is the most likely diagnosis?",
    "options": [
     "Cushing syndrome with cortisol excess from an adrenal source",
     "Septic shock alone, with a cortisol level appropriate to the stress",
     "Secondary adrenal insufficiency from a pituitary cause",
     "Pheochromocytoma crisis from a catecholamine secreting tumour",
     "Adrenal crisis revealing a primary adrenal insufficiency"
    ],
    "why": "She has the slow picture of adrenal insufficiency, with weight loss, anorexia, digestive signs and amenorrhoea, then a collapse with cold extremities and drowsiness during an infection, which is how the lecture describes an acute crisis revealing a latent insufficiency. Her hyperpigmentation places the lesion in the adrenals themselves: the lecture links primary insufficiency to a high ACTH with hyperpigmentation, and pituitary causes to a low ACTH without it.",
    "notes": [
     "Cushing syndrome is cortisol excess with hypertension. She has hypotension and a very low cortisol.",
     "Infection is a stressor that raises cortisol. A cortisol of 0.84 μg/dL in shock is inappropriately low, and sepsis does not darken the gums.",
     "Secondary insufficiency has low ACTH, so the skin is pale with no hyperpigmentation.",
     "A pheochromocytoma secretes catecholamines and gives paroxysmal hypertension, not refractory hypotension.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-adrenal/40.webp",
      "lec": "Adrenal semiology",
      "n": 40
     },
     {
      "src": "files/slides/semio-endo-adrenal/42.webp",
      "lec": "Adrenal semiology",
      "n": 42
     },
     {
      "src": "files/slides/semio-endo-adrenal/58.webp",
      "lec": "Adrenal semiology",
      "n": 58
     },
     {
      "src": "files/slides/semio-endo-adrenal/59.webp",
      "lec": "Adrenal semiology",
      "n": 59
     },
     {
      "src": "files/slides/semio-endo-adrenal/61.webp",
      "lec": "Adrenal semiology",
      "n": 61
     },
     {
      "src": "files/slides/semio-endo-adrenal/08.webp",
      "lec": "Adrenal semiology",
      "n": 8
     },
     {
      "src": "files/slides/semio-endo-adrenal/26.webp",
      "lec": "Adrenal semiology",
      "n": 26
     },
     {
      "src": "files/slides/semio-endo-adrenal/p71.webp",
      "lec": "Adrenal semiology",
      "n": 71
     }
    ],
    "answer": 4
   },
   {
    "q": "In primary adrenal insufficiency, which other hormone change adds to the low cortisol and worsens her hypotension and low sodium?",
    "options": [
     "Renin falls, because the kidney stops releasing it when the adrenal fails",
     "Aldosterone falls, because the damaged adrenal cortex also fails to make it",
     "ACTH falls, because the pituitary stops making it once cortisol has dropped",
     "None, since aldosterone stays normal when the adrenal gland itself fails"
    ],
    "why": "The lecture summary gives primary adrenal insufficiency a low cortisol with a low aldosterone, while secondary insufficiency keeps a normal aldosterone, with less severe hypotension and electrolyte disorders. Its diagram shows that when the adrenal fails, ACTH and renin both rise. Losing aldosterone as well as cortisol adds salt loss to the shock, which fits her low sodium.",
    "notes": [
     "The lecture diagram of primary adrenal insufficiency shows renin rising, not falling, as aldosterone is lost.",
     "",
     "Cortisol exerts negative feedback on ACTH, so when the adrenal fails ACTH rises, and the lecture links primary insufficiency to a high ACTH.",
     "The lecture keeps a normal aldosterone only in secondary, pituitary insufficiency. In primary insufficiency it shows low cortisol and low aldosterone."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-adrenal/61.webp",
      "lec": "Adrenal semiology",
      "n": 61
     },
     {
      "src": "files/slides/semio-endo-adrenal/08.webp",
      "lec": "Adrenal semiology",
      "n": 8
     },
     {
      "src": "files/slides/semio-endo-adrenal/50.webp",
      "lec": "Adrenal semiology",
      "n": 50
     }
    ],
    "answer": 1
   },
   {
    "q": "What does her morning cortisol of 0.84 μg/dL establish?",
    "options": [
     "Nothing yet, since a synacthen test is needed before any 8 am value can be read",
     "It confirms adrenal insufficiency, since an 8 am cortisol below 5 μg/dL is diagnostic",
     "It excludes adrenal insufficiency, since cortisol was measured during treatment with norepinephrine",
     "It is the expected response to severe infection, since stress lowers cortisol secretion"
    ],
    "why": "The lecture gives the thresholds of the 8 am cortisol: below 5 μg/dL confirms adrenal insufficiency, above 18 μg/dL excludes it, and only intermediate values need a dynamic synacthen test. Her value is far below 5 μg/dL, and in shock it should have been high, since stressors such as fever and hypotension stimulate cortisol secretion.",
    "notes": [
     "The lecture reserves dynamic tests such as synacthen for intermediate values. A value below 5 μg/dL is diagnostic by itself.",
     "",
     "A very low value cannot exclude the disease. The lecture excludes it only above 18 μg/dL.",
     "Stressors such as fever, hypotension and trauma increase cortisol secretion, so a stressed patient should have a high cortisol."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-adrenal/48.webp",
      "lec": "Adrenal semiology",
      "n": 48
     },
     {
      "src": "files/slides/semio-endo-adrenal/49.webp",
      "lec": "Adrenal semiology",
      "n": 49
     },
     {
      "src": "files/slides/semio-endo-adrenal/08.webp",
      "lec": "Adrenal semiology",
      "n": 8
     }
    ],
    "answer": 1
   },
   {
    "q": "Her potassium is 4.87 mmol/L. Does a normal potassium argue against primary adrenal insufficiency?",
    "options": [
     "Yes, because a normal potassium shows aldosterone is preserved, as in pituitary causes",
     "No, because hyperkalaemia belongs to the secondary form, not to primary insufficiency",
     "No, because hyperkalaemia, like hyponatraemia, is a variable finding in this disease",
     "Yes, because hyperkalaemia is constant once the adrenal stops making aldosterone"
    ],
    "why": "The lecture lists the electrolyte disorders as suspicion elements that are variable: hyponatraemia, hyperkalaemia, rarely hypercalcaemia. She shows the mild hyponatraemia but not the hyperkalaemia, so the potassium cannot overrule the hyperpigmentation and the very low cortisol.",
    "notes": [
     "A single normal potassium does not prove a normal aldosterone, and her hyperpigmentation already marks a primary cause with a high ACTH.",
     "The lecture keeps aldosterone normal in secondary insufficiency, and its pituitary table describes ACTH deficiency as Addison disease without hyperpigmentation or hyperkalaemia. Hyperkalaemia belongs to the primary form.",
     "",
     "The lecture calls these electrolyte changes variable suspicion elements, not constant ones."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-adrenal/50.webp",
      "lec": "Adrenal semiology",
      "n": 50
     },
     {
      "src": "files/slides/semio-endo-adrenal/60.webp",
      "lec": "Adrenal semiology",
      "n": 60
     },
     {
      "src": "files/slides/semio-endo-adrenal/61.webp",
      "lec": "Adrenal semiology",
      "n": 61
     },
     {
      "src": "files/slides/semio-endo-pituitary/29.webp",
      "lec": "Pituitary semiology",
      "n": 29
     }
    ],
    "answer": 2
   },
   {
    "q": "What is the first step of the etiological work up?",
    "options": [
     "A 1 mg overnight dexamethasone suppression test, to check how her cortisol axis is controlled",
     "An 8 am ACTH, expected high, then anti 21 hydroxylase antibodies and adrenal imaging",
     "A pituitary MRI first, to look for a pituitary tumour as the cause of her deficit",
     "Urinary methoxylated catecholamines, to look for an adrenal medulla cause of her shock"
    ],
    "why": "The lecture makes the 8 am ACTH the first etiological step: high ACTH means a peripheral origin, normal or low means a central one. Then anti 21 hydroxylase antibodies point to autoimmune Addison disease, and adrenal CT or a urinary tree X ray looks for the calcifications of adrenal tuberculosis.",
    "notes": [
     "The dexamethasone test screens for cortisol excess, the opposite problem.",
     "",
     "The lecture makes the 8 am ACTH the first step, and imaging of the pituitary belongs to a central origin with a normal or low ACTH.",
     "Methoxylated catecholamines screen for pheochromocytoma."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-adrenal/51.webp",
      "lec": "Adrenal semiology",
      "n": 51
     },
     {
      "src": "files/slides/semio-endo-adrenal/52.webp",
      "lec": "Adrenal semiology",
      "n": 52
     },
     {
      "src": "files/slides/semio-endo-adrenal/30.webp",
      "lec": "Adrenal semiology",
      "n": 30
     },
     {
      "src": "files/slides/semio-endo-adrenal/76.webp",
      "lec": "Adrenal semiology",
      "n": 76
     }
    ],
    "answer": 1
   }
  ]
 },
 {
  "id": "semio-case-acromegaly-chiasm",
  "subject": "semio",
  "lecs": [
   "semio-endo-pituitary"
  ],
  "title": "Blurry vision at twenty-four",
  "stem": "A 24-year-old man has had blurry vision and bitemporal hemianopia for about a month, with recent fatigue, depression and decreased libido. He denies any change in glove or shoe size, excessive sweating, galactorrhoea or gynaecomastia. On examination he has mildly increased frontal bossing, jaw protrusion and prominent hypertrophy of both thenar eminences. Pituitary MRI shows a 2.6 cm partially cystic lesion arising from the pituitary fossa. IGF-1 is 633 ng/mL, against a reference range of 109 to 353, and growth hormone is 6.2 ng/mL, within its reference range of 0.0 to 10.0. Prolactin is 30.6 ng/mL, against a reference range of 4.04 to 15.2.",
  "source": {
   "t": "Blurry Vision and Bitemporal Hemianopia in a 24-Year-Old Man",
   "j": "De La Torre SC et al. AACE Clinical Case Reports, 2022",
   "pub": "AACE Clinical Case Reports, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9701905/"
  },
  "dx": "Acromegaly from a cystic growth hormone secreting pituitary macroadenoma, confirmed on histology after endonasal transsphenoidal resection.",
  "qs": [
   {
    "q": "What is the most likely diagnosis?",
    "options": [
     "Non secreting pituitary adenoma with mass effect only",
     "Acromegaly from a growth hormone secreting adenoma",
     "Cushing disease from an ACTH secreting adenoma",
     "Gigantism from a growth hormone secreting adenoma",
     "Prolactinoma with a mass effect on the optic chiasm"
    ],
    "why": "He has the acrofacial dysmorphism of acromegaly, frontal bossing, a forward jaw and bulky hands, together with a high IGF-1 and a large pituitary lesion. The lecture lists IGF-1, growth hormone, prolactin and pituitary MRI as the investigations of acromegaly. His visual loss is the mass effect of the macroadenoma.",
    "notes": [
     "His raised IGF-1 and acromegalic features show the adenoma secretes growth hormone.",
     "",
     "Cushing disease gives moon face, purple striae and central obesity, not frontal bossing and prognathism.",
     "The lecture presents acromegaly as growth hormone hypersecretion in adults, and he is an adult, so his disease is acromegaly rather than gigantism.",
     "A prolactinoma gives galactorrhoea, hypogonadism and a high prolactin but not acral and facial overgrowth or a high IGF-1."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-pituitary/15.webp",
      "lec": "Pituitary semiology",
      "n": 15
     },
     {
      "src": "files/slides/semio-endo-pituitary/18.webp",
      "lec": "Pituitary semiology",
      "n": 18
     },
     {
      "src": "files/slides/semio-endo-pituitary/36.webp",
      "lec": "Pituitary semiology",
      "n": 36
     }
    ],
    "answer": 1
   },
   {
    "q": "His growth hormone is within the reference range. How do you interpret that?",
    "options": [
     "It shows the adenoma secretes prolactin alone, since its growth hormone output is normal",
     "It does not exclude acromegaly, which is judged by IGF-1 and by GH failing to fall in a 75 g OGTT",
     "It shows the raised IGF-1 comes from the liver alone, without any growth hormone excess",
     "It excludes acromegaly, since a growth hormone within its range rules out any growth hormone excess"
    ],
    "why": "The lecture lists IGF-1 and growth hormone inhibition during a 75 g glucose tolerance test as the blood tests of acromegaly, not a single random growth hormone. His IGF-1 is almost twice the upper limit. Beyond the course: growth hormone is released in pulses, so one random value can fall in range while IGF-1, which reflects secretion over time, stays high.",
    "notes": [
     "His acral and facial features and high IGF-1 show growth hormone excess.",
     "",
     "The lecture lists IGF-1 as the first blood test of acromegaly, so a raised IGF-1 points to growth hormone excess.",
     "The lecture assesses acromegaly by IGF-1 and by growth hormone inhibition during a glucose tolerance test, not by one random value, and his IGF-1 is almost twice the upper limit."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-pituitary/18.webp",
      "lec": "Pituitary semiology",
      "n": 18
     }
    ],
    "answer": 1
   },
   {
    "q": "Which mechanism explains his visual field loss?",
    "options": [
     "Forward extension of the tumour compresses one optic nerve in front of the chiasm",
     "Suprasellar extension of the adenoma compresses the optic chiasm above it",
     "Growth hormone excess damages both retinas directly, without any compression",
     "Lateral extension compresses the oculomotor nerve in the cavernous sinus"
    ],
    "why": "The pituitary sits in the sella turcica with the optic chiasm above and the cavernous sinuses on each side. The lecture explains that suprasellar extension compresses the optic chiasm and gives the optic chiasmatic syndrome with bitemporal visual loss, starting in the superior fields and going on to bitemporal hemianopia.",
    "notes": [
     "One optic nerve would give loss in one eye, not the temporal field of both eyes.",
     "",
     "The lecture lists the field defect among the mass effects of the adenoma, not among hormonal effects.",
     "Lateral extension toward the cavernous sinus affects the nerves of eye movement and gives diplopia, not bitemporal field loss."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-pituitary/04.webp",
      "lec": "Pituitary semiology",
      "n": 4
     },
     {
      "src": "files/slides/semio-endo-pituitary/21.webp",
      "lec": "Pituitary semiology",
      "n": 21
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
   },
   {
    "q": "How should you interpret his raised prolactin?",
    "options": [
     "Co-secretion of prolactin by his growth hormone secreting adenoma",
     "A physiological rise from stress, a common cause of a mild elevation",
     "A second, separate prolactinoma that also explains his visual field loss",
     "Release of stored prolactin from the compressed posterior pituitary"
    ],
    "why": "The lecture lists prolactin among the investigations of acromegaly because co-secretion is usual, and lists acromegaly that co-secretes growth hormone and prolactin, and stalk lesions, among pathological causes of hyperprolactinaemia. A mildly raised prolactin with a growth hormone secreting macroadenoma is therefore expected.",
    "notes": [
     "",
     "Stress is one physiological cause, but with a 2.6 cm growth hormone secreting mass, the lecture points to co-secretion, which it calls usual, and to the stalk effect.",
     "The lecture calls prolactin co-secretion usual in acromegaly, so one adenoma explains both the growth hormone excess and the prolactin. Nothing points to a second tumour.",
     "The lecture lists vasopressin and oxytocin as the posterior pituitary hormones. Prolactin is anterior, and the lecture names the stalk effect, not the posterior lobe, among its causes."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-pituitary/11.webp",
      "lec": "Pituitary semiology",
      "n": 11
     },
     {
      "src": "files/slides/semio-endo-pituitary/18.webp",
      "lec": "Pituitary semiology",
      "n": 18
     },
     {
      "src": "files/slides/semio-endo-pituitary/09.webp",
      "lec": "Pituitary semiology",
      "n": 9
     },
     {
      "src": "files/slides/semio-endo-pituitary/34.webp",
      "lec": "Pituitary semiology",
      "n": 34
     }
    ],
    "answer": 0
   },
   {
    "q": "Why might he have decreased libido?",
    "options": [
     "Depression alone lowers his libido, since acromegaly has no effect on the gonadal axis",
     "Gynaecomastia must come first, since low libido is a late sign of hypogonadism in men",
     "Primary testicular failure lowers his testosterone, so LH and FSH rise and his libido falls",
     "Prolactin excess and pressure on gonadotroph cells lower LH and FSH, causing hypogonadism"
    ],
    "why": "The lecture states that in men with prolactin excess the manifestations are those of hypogonadism, with low libido as the initial symptom, because prolactin inhibits GnRH and so LH and FSH. A macroadenoma can also cause LH and FSH deficiency, which in men gives erectile dysfunction and low libido.",
    "notes": [
     "Depression is present, but the lecture makes low libido the first sign of prolactin excess in men, and LH and FSH deficiency from the mass also lowers libido.",
     "The lecture names low libido as the initial symptom in men, not a late one.",
     "His lesion is a pituitary macroadenoma, and the lecture explains his low libido by prolactin excess and gonadotroph deficiency, which lower LH and FSH rather than raise them.",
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
      "src": "files/slides/semio-endo-pituitary/29.webp",
      "lec": "Pituitary semiology",
      "n": 29
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "semio-case-dka-keto-diet",
  "subject": "semio",
  "lecs": [
   "semio-endo-diabetes"
  ],
  "title": "Breathless after starting a diet",
  "stem": "A 22-year-old woman with an unremarkable past medical history has had acute shortness of breath for 2 days, since when she has not been able to eat or drink. A week before, she had started a weight-loss regimen including a ketogenic diet, and she had restricted her carbohydrate intake to less than 15 g a day for 4 days. Her temperature is 38°C, pulse 110 bpm, blood pressure 110/80 mmHg and respiratory rate 32/min with Kussmaul breathing, she is severely dehydrated and her BMI is 22.3 kg/m². Capillary blood glucose is 356 mg/dL, arterial pH 7.15, serum bicarbonate 4.8 mEq/L, beta-hydroxybutyrate 6.65 mmol/L, lactate 1.2 mmol/L and HbA1c 14%. Her urine shows glucose 4+ and ketones 2+.",
  "source": {
   "t": "Ketogenic Diet-Induced Diabetic Ketoacidosis in a Young Adult with Unrecognized Type 1 Diabetes",
   "j": "Charoensri S et al. Case Reports in Endocrinology, 2021",
   "pub": "Case Reports in Endocrinology, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7884107/"
  },
  "dx": "Diabetic ketoacidosis as the first presentation of previously unrecognised type 1 diabetes, with the ketogenic diet as a likely trigger. A week after discharge her C-peptide was 0.2 ng/mL and her anti-GAD and anti-IA2 antibodies were raised, at 8.79 U/mL against a normal below 5 and 130.95 U/mL against a normal below 7.5, which confirmed type 1 diabetes.",
  "qs": [
   {
    "q": "Which acute complication of diabetes does she have?",
    "options": [
     "Hyperosmolar hyperglycaemic state",
     "Lactic acidosis",
     "Diabetic ketosis without acidosis",
     "Diabetic ketoacidosis",
     "Severe hypoglycaemia"
    ],
    "why": "She meets the lecture criteria of diabetic ketoacidosis: high ketonaemia with ketonuria, blood glucose above 250 mg/dL, and acidosis with a very low bicarbonate. The clinical picture fits the moderate to severe form, with dehydration and Kussmaul respiration.",
    "notes": [
     "The lecture lists the hyperosmolar state as a separate acute complication. She meets the ketoacidosis criteria, with a beta-hydroxybutyrate of 6.65 mmol/L and ketonuria.",
     "Her lactate is normal at 1.2 mmol/L, so ketones explain the acidosis.",
     "Ketosis without acidosis would leave pH and bicarbonate near normal. Hers are 7.15 and 4.8.",
     "",
     "Her glucose is 356 mg/dL, far above the 70 mg/dL threshold of hypoglycaemia."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-diabetes/24.webp",
      "lec": "Diabetes semiology",
      "n": 24
     },
     {
      "src": "files/slides/semio-endo-diabetes/26.webp",
      "lec": "Diabetes semiology",
      "n": 26
     },
     {
      "src": "files/slides/semio-endo-diabetes/33.webp",
      "lec": "Diabetes semiology",
      "n": 33
     },
     {
      "src": "files/slides/semio-endo-diabetes/35.webp",
      "lec": "Diabetes semiology",
      "n": 35
     }
    ],
    "answer": 3
   },
   {
    "q": "Which features in the stem favour type 1 rather than type 2 diabetes? Check all that apply.",
    "options": [
     "Her HbA1c of 14%",
     "Her low carbohydrate diet",
     "Her age, under 40",
     "Her normal body habitus",
     "Ketoacidosis at onset"
    ],
    "why": "The lecture profile of type 1 diabetes is a young subject under 40, normal to thin body habitus, acute onset and ketosis or ketoacidosis at onset. Type 2 diabetes is typically an older, overweight patient without inaugural ketoacidosis unless an extra factor such as infection is present. Her later antibody results confirmed type 1 diabetes.",
    "notes": [
     "HbA1c shows how high glucose has been, not which type of diabetes it is.",
     "The diet was a trigger for ketosis, not a feature that separates the two types.",
     "",
     "",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-diabetes/17.webp",
      "lec": "Diabetes semiology",
      "n": 17
     },
     {
      "src": "files/slides/semio-endo-diabetes/22.webp",
      "lec": "Diabetes semiology",
      "n": 22
     },
     {
      "src": "files/slides/semio-endo-diabetes/23.webp",
      "lec": "Diabetes semiology",
      "n": 23
     }
    ],
    "answers": [
     2,
     3,
     4
    ],
    "multi": true
   },
   {
    "q": "Which mechanism explains her Kussmaul breathing?",
    "options": [
     "Hyperglycaemia itself stimulates the respiratory centre, which makes her breathe deep and fast",
     "Insulin deficiency drives ketogenesis, and the ketoacidosis makes her hyperventilate to blow off CO2",
     "Pulmonary oedema from fluid overload makes her breathe deep and fast to keep up oxygen",
     "A pneumonia, suggested by her fever, makes her breathe fast, unrelated to her diabetes"
    ],
    "why": "The lecture pathway runs from absolute insulin deficiency to increased lipolysis, free fatty acids, ketogenesis, ketonaemia and acidosis. Kussmaul respiration, tachypnoea with deep inspirations, is listed among the signs of acidosis. The biochemistry lecture on acid base balance explains why: in metabolic acidosis the fall in bicarbonate and the rise in H+ stimulate the respiratory chemoreceptors, and alveolar hyperventilation eliminates CO2 to bring the pH back toward normal.",
    "notes": [
     "The biochemistry lecture shows the respiratory centres responding to pH and bicarbonate, and the diabetes lecture lists Kussmaul breathing as a sign of acidosis, not of the glucose level.",
     "",
     "She is severely dehydrated, not fluid overloaded, and the lecture lists dehydration and Kussmaul breathing together as signs of acidosis.",
     "The lecture names infection as a common trigger, but deep Kussmaul breathing with a pH of 7.15 is the respiratory sign of ketoacidosis."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-diabetes/29.webp",
      "lec": "Diabetes semiology",
      "n": 29
     },
     {
      "src": "files/slides/semio-endo-diabetes/32.webp",
      "lec": "Diabetes semiology",
      "n": 32
     },
     {
      "src": "files/slides/semio-endo-diabetes/07.webp",
      "lec": "Diabetes semiology",
      "n": 7
     },
     {
      "src": "files/slides/biochem-acid-base/13.webp",
      "lec": "Acid-base balance",
      "n": 13
     }
    ],
    "answer": 1
   },
   {
    "q": "Why does she have glucose in her urine and severe dehydration?",
    "options": [
     "Her blood glucose exceeds 1.26 g/L, the level at which glucose first spills into the urine",
     "Ketones in the urine cause the water loss, while glucose itself stays in her blood",
     "Her glucose of 3.56 g/L exceeds the renal threshold of 1.8 g/L, so glucose drags water into urine",
     "Her dehydration comes from two days without drinking, while her urine output stays normal"
    ],
    "why": "The lecture states that glucose passes into the urine once blood glucose exceeds 1.8 g/L, the tubular reabsorption threshold, and that polyuria is due to glycosuria by osmotic diuresis. The DKA pathway shows hyperglycaemia leading to osmotic diuresis and dehydration. Her 356 mg/dL is 3.56 g/L.",
    "notes": [
     "1.26 g/L is the fasting diagnostic threshold of diabetes. The lecture puts the renal threshold at 1.8 g/L.",
     "Her urine strip shows glucose 4+, so glucose itself is lost in the urine, and the lecture attributes polyuria to glycosuria.",
     "",
     "Not drinking adds to it, but the lecture shows hyperglycaemia causing osmotic diuresis and polyuria, which is the main cause of her dehydration."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-diabetes/09.webp",
      "lec": "Diabetes semiology",
      "n": 9
     },
     {
      "src": "files/slides/semio-endo-diabetes/10.webp",
      "lec": "Diabetes semiology",
      "n": 10
     },
     {
      "src": "files/slides/semio-endo-diabetes/29.webp",
      "lec": "Diabetes semiology",
      "n": 29
     }
    ],
    "answer": 2
   },
   {
    "q": "Can diabetes be diagnosed in her without further tests?",
    "options": [
     "No, as a hyperglycaemic crisis must be followed by an oral glucose tolerance test to confirm it",
     "Yes, as a random glucose above 140 mg/dL with symptoms is enough to define diabetes",
     "Yes, as an HbA1c of 6.5% or more and a random glucose of 200 mg/dL in a crisis are criteria",
     "No, as diabetes needs two fasting glucose values of 1.26 g/L or more, which she lacks"
    ],
    "why": "The lecture lists four alternative criteria: fasting glucose of 126 mg/dL or more on two samples, a 2 hour OGTT glucose of 200 mg/dL or more, an A1c of 6.5% or more, or a random glucose of 200 mg/dL or more with classic symptoms or a hyperglycaemic crisis. She meets the last two.",
    "notes": [
     "The OGTT is one option among four, and a random glucose of 200 mg/dL or more in a hyperglycaemic crisis is enough by itself.",
     "The random glucose criterion is 200 mg/dL. The lecture uses 1.40 g/L as the normal limit 2 hours after an OGTT.",
     "",
     "Fasting glucose on two samples is only one of four alternative criteria."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-diabetes/12.webp",
      "lec": "Diabetes semiology",
      "n": 12
     },
     {
      "src": "files/slides/semio-endo-diabetes/05.webp",
      "lec": "Diabetes semiology",
      "n": 5
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "semio-case-brown-tumour-maxilla",
  "subject": "semio",
  "lecs": [
   "semio-endo-parathyroid"
  ],
  "title": "A painful cheek that changed shape",
  "stem": "A 42-year-old woman is referred to an otolaryngology department for facial pain and facial deformity. CT shows a round, osteolytic, bone expanding lesion in the anterior right maxillary sinus, and MRI shows it extending into the floor of the orbit, the anterior ethmoids and the nasal cavity. She reports no thirst, urinary frequency, constipation, weight loss, kidney stones or fractures, and takes no calcium or vitamin supplements. Histology of the excised mass shows bone resorption with osteoclasts, new bone formation, haemosiderin deposits and multinucleated giant cells. Calcium is 13.3 mg/dL, phosphorus 1.9 mg/dL, parathyroid hormone 920 pg/mL and alkaline phosphatase 227 U/L, against a reference range of 30 to 100 U/L, and her renal function is normal.",
  "source": {
   "t": "Brown tumor of the maxillary sinus in a patient with primary hyperparathyroidism: a case report",
   "j": "Proimos E et al. Journal of Medical Case Reports, 2009",
   "pub": "the Journal of Medical Case Reports, 2009",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2737776/"
  },
  "dx": "Brown tumour of the maxilla caused by primary hyperparathyroidism from an adenoma of the upper left parathyroid gland, found on MRI after surgery.",
  "qs": [
   {
    "q": "What is the most likely diagnosis?",
    "options": [
     "Humoral hypercalcaemia of malignancy from a maxillary cancer",
     "Primary hyperparathyroidism with a brown tumour",
     "Familial hypocalciuric hypercalcaemia",
     "Secondary hyperparathyroidism from vitamin D deficiency",
     "Milk alkali syndrome from calcium supplements"
    ],
    "why": "High calcium with a high PTH and a low phosphorus is the lecture pattern of primary hyperparathyroidism. Her jaw lesion fits a brown tumour, which the lecture places among the bone manifestations of the disease.",
    "notes": [
     "In humoral hypercalcaemia of malignancy PTH is low, while hers is 920 pg/mL.",
     "",
     "In familial hypocalciuric hypercalcaemia PTH is normal or only mildly high, far from her 920 pg/mL.",
     "In vitamin D deficiency calcium is low or normal, not 13.3 mg/dL.",
     "Milk alkali syndrome has a low PTH, and she takes no calcium supplements."
    ],
    "slides": [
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
      "src": "files/slides/semio-endo-parathyroid/11.webp",
      "lec": "Parathyroid semiology",
      "n": 11
     }
    ],
    "answer": 1
   },
   {
    "q": "What is a brown tumour?",
    "options": [
     "A metastasis of parathyroid carcinoma, which forms new bone where it settles in the jaw",
     "A primary bone tumour of multinucleated giant cells, which grows independently of PTH",
     "A haemosiderin rich bone cyst left by old bleeding, which slowly expands the bone",
     "A bone swelling of proliferating osteoclasts, which excess PTH drives to resorb bone"
    ],
    "why": "The lecture describes bone swellings in the jaw and long bones, called brown tumours, as actually a proliferation of osteoclasts. PTH draws calcium out of bone by osteoclast activity, and her histology shows exactly that: osteoclasts, bone resorption and giant cells.",
    "notes": [
     "The lecture calls parathyroid carcinoma exceptional, and her lesion is the osteoclast proliferation the lecture calls a brown tumour.",
     "The lecture places brown tumours among the bone signs of hyperparathyroidism and describes them as a proliferation of osteoclasts, so with a PTH of 920 pg/mL the lesion depends on PTH.",
     "The lecture describes the brown tumour as a proliferation of osteoclasts driven by PTH excess, not as a cyst left by bleeding. Her PTH of 920 pg/mL explains the lesion.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-parathyroid/11.webp",
      "lec": "Parathyroid semiology",
      "n": 11
     },
     {
      "src": "files/slides/semio-endo-parathyroid/05.webp",
      "lec": "Parathyroid semiology",
      "n": 5
     },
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
      "src": "files/slides/semio-endo-parathyroid/21.webp",
      "lec": "Parathyroid semiology",
      "n": 21
     }
    ],
    "answer": 3
   },
   {
    "q": "Why is her phosphorus low?",
    "options": [
     "Vitamin D excess lowers phosphate, so the hypercalcaemia comes from vitamin D",
     "PTH increases phosphate excretion through the gut, so less phosphate is absorbed",
     "PTH reduces renal tubular reabsorption of phosphate, so phosphate is lost in urine",
     "The brown tumour takes up phosphate as it grows, so less remains in the blood"
    ],
    "why": "The lecture lists hypophosphataemia with hypercalciuria as part of the biological picture of primary hyperparathyroidism, and shows the PTH effect of decreasing phosphate reabsorption in the kidney. The same phosphaturic effect explains why phosphate rises when PTH is lost in hypoparathyroidism.",
    "notes": [
     "In the lecture table vitamin D is normal in primary hyperparathyroidism. Her PTH of 920 pg/mL explains everything.",
     "The lecture shows the phosphate lowering effect of PTH acting in the kidney, not the gut.",
     "",
     "The tumour is an osteoclast lesion, not a phosphate sink."
    ],
    "slides": [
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
      "src": "files/slides/semio-endo-parathyroid/31.webp",
      "lec": "Parathyroid semiology",
      "n": 31
     }
    ],
    "answer": 2
   },
   {
    "q": "She has no kidney stones, thirst or constipation. What does this tell you?",
    "options": [
     "Bone signs usually follow renal signs, so her jaw lesion probably has another cause",
     "Primary hyperparathyroidism is mostly asymptomatic, so their absence is expected",
     "Kidney stones usually come first in this disease, so their absence makes it less likely",
     "Hypercalcaemia this high usually causes thirst, so her calcium result should be repeated"
    ],
    "why": "The lecture says primary hyperparathyroidism is mostly asymptomatic and lists its presentations in descending order: incidental hypercalcaemia, renal signs, bone signs, then symptoms of hypercalcaemia. Bones, stones, groans and moans are possible consequences, not a checklist every patient shows.",
    "notes": [
     "The lecture lists bone signs as a presentation in their own right and places brown tumours among them, with no need for renal signs first.",
     "",
     "The lecture puts an incidental hypercalcaemia first and renal signs second, so kidney stones are not the usual first presentation.",
     "The lecture calls the disease mostly asymptomatic and lists symptoms of hypercalcaemia last among its presentations, so their absence does not cast doubt on her calcium."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-parathyroid/07.webp",
      "lec": "Parathyroid semiology",
      "n": 7
     },
     {
      "src": "files/slides/semio-endo-parathyroid/09.webp",
      "lec": "Parathyroid semiology",
      "n": 9
     },
     {
      "src": "files/slides/semio-endo-parathyroid/11.webp",
      "lec": "Parathyroid semiology",
      "n": 11
     },
     {
      "src": "files/slides/semio-endo-parathyroid/12.webp",
      "lec": "Parathyroid semiology",
      "n": 12
     }
    ],
    "answer": 1
   },
   {
    "q": "What is the most likely cause of the PTH excess, and how is it located?",
    "options": [
     "An ectopic PTH secreting lung tumour, the usual cause, located by a chest CT scan",
     "Parathyroid carcinoma, a frequent cause at her age, located by cervical ultrasound",
     "A single parathyroid adenoma, located by cervical ultrasound and sestamibi scintigraphy",
     "Hyperplasia of all four glands, the commonest cause, located by thyroid iodine scintigraphy"
    ],
    "why": "The lecture gives adenoma as the cause in 90% of cases, hyperplasia in 10% and carcinoma exceptionally. Localization uses cervical ultrasound, CT or MRI for ectopic or difficult cases, and 99mTc sestamibi scintigraphy. Her adenoma was found in the upper left gland on MRI.",
    "notes": [
     "Ectopic PTH secretion is not among the lecture causes. In the lecture table malignancy causes hypercalcaemia with a low PTH.",
     "The lecture calls carcinoma exceptional, against 90% for adenoma.",
     "",
     "Hyperplasia accounts for about 10%, and iodine scintigraphy images thyroid, not parathyroid, tissue."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-parathyroid/07.webp",
      "lec": "Parathyroid semiology",
      "n": 7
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
  ]
 },
 {
  "id": "semio-case-fh-xanthomas",
  "subject": "semio",
  "lecs": [
   "semio-endo-lipids"
  ],
  "title": "Yellow lumps on young knuckles",
  "stem": "A 26-year-old woman has had multiple skin coloured to yellow swellings on her hands, feet and around her eyes, with plaques on her chest and arms, developing over four years. Her mother has similar asymptomatic skin lesions, and a maternal uncle who had similar lesions died suddenly at the age of 40. She has soft, non-tender xanthelasma on the medial canthi and upper eyelids, yellow plaques in both antecubital fossae, and firm nodular swellings over the interphalangeal joints of the hands, some tender, with a flexion deformity of both little fingers. Ocular examination shows bilateral corneal arcus, and the fundus shows no lipemia retinalis. Rheumatoid factor and anti-CCP antibodies are negative, HbA1c is 5.2%, and renal and liver tests are normal. Total cholesterol is 654 mg/dL, LDL cholesterol 607 mg/dL, triglycerides 95 mg/dL and HDL 28.1 mg/dL.",
  "source": {
   "t": "Familial Hypercholesterolemia Mimicking Rheumatoid Arthritis: A Rare Case From Pakistan",
   "j": "Golani S et al. Cureus, 2025",
   "pub": "Cureus, 2025",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12270350/"
  },
  "dx": "Definite familial hypercholesterolaemia, made clinically with the Simon Broome and Dutch Lipid Clinic Network criteria, without genetic testing. Those scoring systems are beyond the course.",
  "qs": [
   {
    "q": "What is the most likely diagnosis?",
    "options": [
     "Familial hypercholesterolaemia",
     "Rheumatoid arthritis with rheumatoid nodules",
     "Severe hypertriglyceridaemia with eruptive xanthomas",
     "Chronic tophaceous gout",
     "Secondary dyslipidaemia from liver disease"
    ],
    "why": "Nodules over her finger joints, which the report reads as tendon xanthomas, with xanthelasma and corneal arcus in a young woman, an affected mother and a sudden death in a young relative, with an isolated huge LDL, are the lecture picture of familial hypercholesterolaemia.",
    "notes": [
     "",
     "Her rheumatoid factor and anti-CCP are negative, and her nodules sit with xanthelasma and a huge LDL.",
     "Eruptive xanthomas come with severe hypertriglyceridaemia. Her triglycerides are normal at 95 mg/dL.",
     "Tophi are urate deposits of hyperuricaemia. Her lesions come with an LDL of 607 mg/dL and corneal arcus.",
     "Liver disease is one of the secondary causes on the lecture list, but her liver tests are normal, and her family history points to a primary, genetic form."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-lipids/10.webp",
      "lec": "Dyslipidaemia and hyperuricaemia semiology",
      "n": 10
     },
     {
      "src": "files/slides/semio-endo-lipids/12.webp",
      "lec": "Dyslipidaemia and hyperuricaemia semiology",
      "n": 12
     },
     {
      "src": "files/slides/semio-endo-lipids/07.webp",
      "lec": "Dyslipidaemia and hyperuricaemia semiology",
      "n": 7
     },
     {
      "src": "files/slides/semio-endo-lipids/21.webp",
      "lec": "Dyslipidaemia and hyperuricaemia semiology",
      "n": 21
     },
     {
      "src": "files/slides/semio-endo-lipids/28.webp",
      "lec": "Dyslipidaemia and hyperuricaemia semiology",
      "n": 28
     }
    ],
    "answer": 0
   },
   {
    "q": "Where does the lecture place the xanthomas of familial hypercholesterolaemia?",
    "options": [
     "Over the extensor tendons of the hands, the Achilles tendons and the patellar tendon insertions",
     "As small yellow papules over the buttocks and the back, away from the tendons and joints",
     "On the upper eyelids and inner canthi, as the flat yellow plaques called xanthelasma",
     "Over the flexor surfaces of the wrists and elbows, where the skin folds most often"
    ],
    "why": "The lecture says that in familial hypercholesterolaemia xanthomas may appear on the skin covering the extensor tendons of the hands, the Achilles tendons and the insertions of the patellar tendons. Her firm nodules over the finger joints of both hands fit that pattern. Small papules on the buttocks and back are eruptive xanthomas of severe hypertriglyceridaemia, and xanthelasma is listed with the eye signs.",
    "notes": [
     "",
     "The lecture describes small papules on the buttocks and back as eruptive xanthomas of severe hypertriglyceridaemia, not the xanthomas of familial hypercholesterolaemia.",
     "The lecture lists xanthelasma among the ophthalmologic signs. It is not the tendon xanthoma the lecture describes in familial hypercholesterolaemia.",
     "The lecture places the xanthomas of familial hypercholesterolaemia over extensor tendons, not flexor surfaces."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-lipids/12.webp",
      "lec": "Dyslipidaemia and hyperuricaemia semiology",
      "n": 12
     },
     {
      "src": "files/slides/semio-endo-lipids/10.webp",
      "lec": "Dyslipidaemia and hyperuricaemia semiology",
      "n": 10
     }
    ],
    "answer": 0
   },
   {
    "q": "In the Fredrickson classification, which type fits her lipid profile?",
    "options": [
     "Type V",
     "Type IIb",
     "Type I",
     "Type IIa",
     "Type IV"
    ],
    "why": "Type IIa is a rise of LDL with very high cholesterol and normal triglycerides, with a high risk of atherosclerosis. Her LDL is 607 mg/dL and her triglycerides are 95 mg/dL, within the normal limit of 1.50 g/L.",
    "notes": [
     "Type V raises chylomicrons and VLDL, with high triglycerides.",
     "Type IIb raises both LDL and VLDL, so triglycerides rise too.",
     "Type I is a chylomicron excess with very high triglycerides.",
     "",
     "Type IV is a VLDL excess with high triglycerides."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-lipids/07.webp",
      "lec": "Dyslipidaemia and hyperuricaemia semiology",
      "n": 7
     },
     {
      "src": "files/slides/semio-endo-lipids/17.webp",
      "lec": "Dyslipidaemia and hyperuricaemia semiology",
      "n": 17
     }
    ],
    "answer": 3
   },
   {
    "q": "Her fasting serum is left in the refrigerator overnight. What should it look like?",
    "options": [
     "Topped by a creamy layer, because of chylomicron excess",
     "Milky throughout, as in any severe dyslipidaemia",
     "Turbid, because of VLDL excess",
     "Clear, because the excess lipid is in LDL"
    ],
    "why": "The lecture test of serum aspect after a 12 hour fast and 6 to 10 hours at 4°C reads a creamy layer as a chylomicron defect, a turbid serum as a VLDL disorder and a clear serum as a disorder of LDL. Her excess is LDL with normal triglycerides, so the serum stays clear.",
    "notes": [
     "A creamy layer means chylomicrons, which carry triglyceride. Her triglycerides are normal.",
     "Serum aspect depends on the triglyceride rich particles. A pure LDL excess leaves it clear.",
     "Turbid serum means VLDL excess, which also raises triglycerides.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-lipids/16.webp",
      "lec": "Dyslipidaemia and hyperuricaemia semiology",
      "n": 16
     },
     {
      "src": "files/slides/semio-endo-lipids/05.webp",
      "lec": "Dyslipidaemia and hyperuricaemia semiology",
      "n": 5
     }
    ],
    "answer": 3
   },
   {
    "q": "What is the main danger of her condition?",
    "options": [
     "Premature atherosclerosis such as coronary disease, which fits her uncle's death at 40",
     "Little danger, since her normal triglycerides and HbA1c protect her arteries",
     "Gout attacks from urate deposits, which fit the nodules over her finger joints",
     "Acute pancreatitis from her lipid excess, which fits her uncle's sudden death at 40"
    ],
    "why": "The lecture gives type IIa a high risk of atherosclerosis and shows plaque growing in coronary, carotid and femoral arteries. In the European risk categories, familial hypercholesterolaemia is at least high risk, and very high with atherosclerotic disease or another major risk factor.",
    "notes": [
     "",
     "Her risk comes from LDL. Normal triglycerides and glucose do not protect her.",
     "Gout belongs to hyperuricaemia, not to hypercholesterolaemia, and her finger nodules are xanthomas with a huge LDL.",
     "Pancreatitis is the danger of severe hypertriglyceridaemia, not of a pure LDL excess like hers."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-lipids/07.webp",
      "lec": "Dyslipidaemia and hyperuricaemia semiology",
      "n": 7
     },
     {
      "src": "files/slides/semio-endo-lipids/15.webp",
      "lec": "Dyslipidaemia and hyperuricaemia semiology",
      "n": 15
     },
     {
      "src": "files/slides/semio-endo-lipids/22.webp",
      "lec": "Dyslipidaemia and hyperuricaemia semiology",
      "n": 22
     },
     {
      "src": "files/slides/semio-endo-lipids/20.webp",
      "lec": "Dyslipidaemia and hyperuricaemia semiology",
      "n": 20
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "semio-case-klinefelter-azoospermia",
  "subject": "semio",
  "lecs": [
   "semio-endo-gonads"
  ],
  "title": "An empty semen sample",
  "stem": "A 33-year-old man is referred to a male infertility clinic because two centrifuged semen analyses show complete azoospermia. He is 160 cm tall, weighs 53 kg, and has a normal male body hair pattern, no gynaecomastia and no intellectual disability. Both testes are small, 5 mL each, normally positioned and soft, and the epididymides and vasa deferentia are normal with no varicocele. FSH is 69.04 mIU/mL, against a reference range of 1.27 to 19.26, and LH is 22.17 mIU/mL, against 1.24 to 8.62. Testosterone is 2.31, below its reference range of 2.80 to 8.00, and prolactin is 26.48, above its reference range of 2.64 to 13.13. His younger brother has normal fertility tests.",
  "source": {
   "t": "A case of the rare variant of Klinefelter syndrome 47,XY,i(X)(q10)",
   "j": "Song SH et al. Clinical and Experimental Reproductive Medicine, 2013",
   "pub": "Clinical and Experimental Reproductive Medicine, 2013",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3913897/"
  },
  "dx": "A rare variant of Klinefelter syndrome, karyotype 47,XY,i(X)(q10), in which the extra X material is an isochromosome of the long arm. Testis biopsy showed severe tubular atrophy with only Sertoli cells, and no sperm was found at microdissection.",
  "qs": [
   {
    "q": "What type of hypogonadism does he have?",
    "options": [
     "No hypogonadism: the sperm ducts are blocked and hormones are normal",
     "Primary hypogonadism: the testes fail and LH and FSH rise",
     "Secondary hypogonadism: the pituitary fails and LH and FSH fall",
     "Hypothalamic hypogonadism: GnRH is lacking, as in Kallmann syndrome"
    ],
    "why": "The lecture table separates the two: primary hypogonadism has high LH and FSH with low testosterone, secondary has low or normal LH and FSH with low testosterone. His LH and FSH are well above range with a low testosterone, so the defect is in the testis.",
    "notes": [
     "An obstruction leaves the testes and hormones normal. His testes are small and his FSH is very high, and his ducts are normal.",
     "",
     "A pituitary cause would give low or normal LH and FSH.",
     "Kallmann syndrome lacks GnRH, so LH and FSH would be low."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-gonads/19.webp",
      "lec": "Gonadal dysfunction semiology",
      "n": 19
     },
     {
      "src": "files/slides/semio-endo-gonads/11.webp",
      "lec": "Gonadal dysfunction semiology",
      "n": 11
     }
    ],
    "answer": 1
   },
   {
    "q": "Which cause is most likely?",
    "options": [
     "Kallmann syndrome",
     "Prolactinoma",
     "Varicocele",
     "Klinefelter syndrome",
     "Pituitary adenoma compressing the gonadotroph cells"
    ],
    "why": "Klinefelter syndrome is the lecture example of a testicular cause, with small testes, testicular fibrosis and azoospermia. With primary hypogonadism and azoospermia it is the first diagnosis to confirm.",
    "notes": [
     "Kallmann syndrome is a hypothalamic cause with low gonadotrophins.",
     "His prolactin is mildly raised, but a prolactinoma lowers GnRH and so LH and FSH. His are high.",
     "He has no varicocele.",
     "",
     "A pituitary cause gives secondary hypogonadism with low or normal LH and FSH."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-gonads/14.webp",
      "lec": "Gonadal dysfunction semiology",
      "n": 14
     },
     {
      "src": "files/slides/semio-endo-gonads/17.webp",
      "lec": "Gonadal dysfunction semiology",
      "n": 17
     },
     {
      "src": "files/slides/semio-endo-gonads/21.webp",
      "lec": "Gonadal dysfunction semiology",
      "n": 21
     }
    ],
    "answer": 3
   },
   {
    "q": "He is 160 cm tall, with normal body hair and no gynaecomastia. Does this argue against Klinefelter syndrome?",
    "options": [
     "Yes, since his normal body hair shows that his testosterone production is normal",
     "No, since breast development is found in only 30% of men with the syndrome",
     "Yes, since a height of 160 cm excludes the tall stature that defines the syndrome",
     "No, since gynaecomastia belongs to secondary hypogonadism, not to the testicular form"
    ],
    "why": "The lecture lists tall stature, larger breasts, less facial and body hair, small penis and testes and azoospermia among the signs of Klinefelter syndrome, and its figure notes breast development in only 30% of cases. A man does not need all of them, and the decisive findings here are the small testes, absent sperm and high gonadotrophins.",
    "notes": [
     "His testosterone is measured below range, whatever his hair pattern.",
     "",
     "The lecture lists tall stature among the signs of the syndrome, not as a requirement, and his small testes, azoospermia and high gonadotrophins already point to it.",
     "The lecture figure of Klinefelter syndrome, a testicular cause, shows breast development in 30% of cases, so gynaecomastia does occur in the testicular form."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-gonads/17.webp",
      "lec": "Gonadal dysfunction semiology",
      "n": 17
     },
     {
      "src": "files/slides/semio-endo-gonads/14.webp",
      "lec": "Gonadal dysfunction semiology",
      "n": 14
     },
     {
      "src": "files/slides/semio-endo-gonads/10.webp",
      "lec": "Gonadal dysfunction semiology",
      "n": 10
     }
    ],
    "answer": 1
   },
   {
    "q": "How do you interpret his testicular volume of 5 mL?",
    "options": [
     "Normal, since consistency rather than volume shows testicular failure",
     "Not reliable, since volume is judged on ultrasound rather than palpation",
     "Normal, since the average adult testis measures 4 to 6 mL",
     "Small, since the average adult testis measures 15 to 25 mL"
    ],
    "why": "Testicular examination checks that both testes are palpable, their volume, pain and consistency. The lecture gives an average adult volume of 15 to 25 mL, and mild asymmetry is normal. Both of his are 5 mL, so both are small, as in Klinefelter syndrome.",
    "notes": [
     "Consistency is one objective of the examination, but volume is another, and his 5 mL is far below the average of 15 to 25 mL.",
     "The lecture lists volume among the four objectives of the clinical testicular examination.",
     "The lecture gives an average adult volume of 15 to 25 mL, so 5 mL is small.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-gonads/15.webp",
      "lec": "Gonadal dysfunction semiology",
      "n": 15
     },
     {
      "src": "files/slides/semio-endo-gonads/16.webp",
      "lec": "Gonadal dysfunction semiology",
      "n": 16
     },
     {
      "src": "files/slides/semio-endo-gonads/17.webp",
      "lec": "Gonadal dysfunction semiology",
      "n": 17
     }
    ],
    "answer": 3
   },
   {
    "q": "Which investigation confirms the suspected cause?",
    "options": [
     "Scrotal ultrasound looking for a tumour",
     "Pituitary MRI",
     "Karyotype",
     "A repeat semen analysis"
    ],
    "why": "Klinefelter syndrome is a chromosomal diagnosis, which the lecture writes as karyotype 47XXY, so a karyotype is the confirming test. His karyotype showed the rare isochromosome X variant.",
    "notes": [
     "Nothing in his examination suggests a tumour, and imaging cannot show the chromosomes.",
     "A pituitary MRI is for secondary hypogonadism or hyperprolactinaemia with low gonadotrophins.",
     "",
     "He already has two analyses showing azoospermia. A third would not show the cause."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-gonads/17.webp",
      "lec": "Gonadal dysfunction semiology",
      "n": 17
     }
    ],
    "answer": 2
   }
  ]
 }
]);
