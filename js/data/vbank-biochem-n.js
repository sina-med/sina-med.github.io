/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "biochem-v-n-placental-alp",
  "subject": "biochem",
  "lecs": [
   "biochem-preanalytical",
   "biochem-tutorial-1"
  ],
  "title": "A very high ALP late in pregnancy",
  "stem": "A 23-year-old woman in her third pregnancy, with no previous delivery, comes for a routine prenatal visit at 34 weeks and 5 days. She reports constant right upper quadrant pain, headache and visual disturbance, but her blood pressure readings are normal and her proteinuria is minimal. Her alkaline phosphatase is 2365 U/L (normal 35 to 115), and she has no known bone, liver or kidney disease. Ultrasound shows no biliary stones and no dilated bile ducts, and isoenzyme testing finds that 97.8% of her ALP is placental.",
  "qs": [
   {
    "q": "The course warns that pregnancy shifts other results too, which is why it must appear on the request form. Which change in her other results would be expected and not a sign of disease?",
    "options": [
     "A higher total protein, as her liver works faster for the fetus",
     "A higher ferritin, as her iron stores build up for the fetus",
     "A lower cortisol, as the placenta takes over its production",
     "A lower total protein, diluted by her larger blood volume"
    ],
    "why": "Her huge ALP comes from the placenta. Pregnancy normally raises ALP, which is one reason the course asks the prescriber to write pregnancy on the request, although a rise this extreme is unusual. The same slides list other shifts the biologist must not read as disease: proteins fall by haemodilution of the larger blood volume, which is not a pathological hypoproteinaemia, and iron and ferritin fall to meet the needs of the fetus. Her ALP returned to the reference range 8 weeks after delivery.",
    "notes": [
     "The course says proteins decrease during pregnancy, by haemodilution of the maternal blood as its volume increases.",
     "The course says iron and ferritin decrease during pregnancy, to meet the needs of the developing fetus.",
     "The course says cortisol increases during pregnancy, to meet the metabolism of the mother and the developing fetus.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-preanalytical/22.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 22
     },
     {
      "src": "files/slides/biochem-preanalytical/27.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 27
     },
     {
      "src": "files/slides/biochem-preanalytical/26.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 26
     },
     {
      "src": "files/slides/biochem-tutorial-1/02.webp",
      "lec": "Tutorial 1: preanalytical phase",
      "n": 2
     },
     {
      "src": "files/slides/biochem-steroids/38.webp",
      "lec": "Steroid hormones",
      "n": 38
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Extreme Elevation of Alkaline Phosphatase in a Pregnancy Complicated by Gestational Diabetes and Infant with Neonatal Alloimmune Thrombocytopenia",
   "j": "Lozo S et al. Case Reports in Obstetrics and Gynecology, 2016",
   "pub": "Case Reports in Obstetrics and Gynecology, 2016",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5005538"
  },
  "dx": "Extreme rise of placental alkaline phosphatase in a pregnancy complicated by gestational diabetes, peaking at 4053 U/L on the day of delivery and back in range 8 weeks later. Her baby had neonatal alloimmune thrombocytopenia."
 },
 {
  "id": "biochem-v-n-cortisol-at-night",
  "subject": "biochem",
  "lecs": [
   "biochem-preanalytical",
   "biochem-tutorial-1"
  ],
  "title": "A low cortisol and a missing hour",
  "stem": "A doctor requests a plasma cortisol to check the adrenal function of a 45-year-old woman with fatigue. The request form gives her name, age and sex, but not the time the blood was taken. The result is below the morning reference values, and when the laboratory calls the ward it learns that the blood was drawn at 10 p.m.",
  "qs": [
   {
    "q": "Why does the time of sampling decide how this result is read?",
    "options": [
     "Cortisol is used up by blood cells, so the time shows how long the tube waited",
     "Cortisol follows a daily rhythm, so the time shows where in its cycle she was",
     "Cortisol shifts with posture, so the time shows whether she was lying down",
     "Cortisol rises after each meal, so the time shows whether she was fasting"
    ],
    "why": "The course asks the prescriber to write the time of sampling, because cortisol has a nycthemeral rhythm: its maximum is in the morning, about 5 to 8 a.m., and its minimum at night, about 9 p.m. to 3 a.m., and it roughly doubles between the two. A value drawn at 10 p.m. cannot be judged against morning reference values, so her low result may simply be normal for the evening. ACTH, adrenaline and TSH follow such rhythms too.",
    "notes": [
     "Blood cells consume glucose in a delayed tube. The course gives cortisol a daily rhythm, not a fall in the tube.",
     "",
     "The course gives posture changes, from lying to upright, for proteins and calcium, not for cortisol. It gives cortisol a variation with the time of day.",
     "The course does not give cortisol a link with meals. Its variation in a healthy person follows the time of day."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-preanalytical/23.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 23
     },
     {
      "src": "files/slides/biochem-preanalytical/24.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 24
     },
     {
      "src": "files/slides/biochem-preanalytical/22.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 22
     },
     {
      "src": "files/slides/biochem-preanalytical/30.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 30
     },
     {
      "src": "files/slides/biochem-preanalytical/54.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 54
     },
     {
      "src": "files/slides/biochem-tutorial-1/02.webp",
      "lec": "Tutorial 1: preanalytical phase",
      "n": 2
     }
    ],
    "answer": 1
   }
  ],
  "teach": true
 },
 {
  "id": "biochem-v-n-pink-serum",
  "subject": "biochem",
  "lecs": [
   "biochem-preanalytical",
   "biochem-tutorial-1"
  ],
  "title": "A pink serum after a hard draw",
  "stem": "An 82-year-old woman with small, fragile veins needs blood tests. After several punctures the nurse draws the blood with a syringe through a fine needle, then fills the tubes from it. When the serum is separated it is pink.",
  "qs": [
   {
    "q": "Which of her results can the laboratory still trust on this sample?",
    "options": [
     "Her sodium",
     "Her LDH",
     "Her potassium",
     "Her AST"
    ],
    "why": "A pink serum after a syringe draw through a fine needle from small, much punctured veins is a haemolysed sample: the course lists the syringe, with its flow and turbulence, and the condition of the veins among the causes, and recommends the vacuum system. Haemolysis distorts potassium and the intracellular enzymes, which leave the red cells, so her potassium, AST and LDH cannot be trusted. Sodium is low inside cells and is not among the results the course lists, although very heavy haemolysis can dilute it, which is beyond the course.",
    "notes": [
     "",
     "LDH is a cytoplasmic enzyme also present in red cells, so haemolysis releases it into the serum.",
     "Potassium is mainly intracellular, and the course names it first among the results haemolysis distorts.",
     "AST is an intracellular enzyme, and the course notes that red cells hold about 20 times the plasma concentration of AST."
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
     },
     {
      "src": "files/slides/biochem-hepatic/21.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 21
     },
     {
      "src": "files/slides/biochem-hepatic/23.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 23
     },
     {
      "src": "files/slides/biochem-tutorial-1/05.webp",
      "lec": "Tutorial 1: preanalytical phase",
      "n": 5
     }
    ],
    "answer": 0
   }
  ],
  "teach": true
 },
 {
  "id": "biochem-v-n-hives-heat",
  "subject": "biochem",
  "lecs": [
   "biochem-thyroid",
   "biochem-tutorial-2"
  ],
  "title": "Hives that would not settle",
  "stem": "A previously healthy 48-year-old woman has had generalized itchy hives for 3 days, after months of milder episodes, despite antihistamines. For 4 months she has had palpitations, weight loss, heat intolerance, a large appetite, scant periods and diarrhoea, which she put down to the approaching menopause. She has a staring look, a fine tremor and a stage 3 goitre. Her TSH is undetectable and her free T3 and free T4 are raised.",
  "qs": [
   {
    "q": "How does the tutorial explain her heat intolerance?",
    "options": [
     "Her hormones add adrenergic receptors, so her faster pulse and blood flow warm her body",
     "Her hormones speed up her breathing, and the work of her breathing muscles heats her",
     "Her hormones uncouple oxidative phosphorylation, releasing energy as heat instead of ATP",
     "Her hormones stimulate the hypothalamus to secrete more TRH, which resets her temperature"
    ],
    "why": "An undetectable TSH with raised free hormones is a peripheral hyperthyroidism, with the hypermetabolism the course describes. The tutorial explains thermophobia this way: excess thyroid hormone uncouples oxidative phosphorylation, so the energy formed is not stored as ATP but released as heat, and the excessive sweating is thermoregulation to remove it. The lecture adds heat production with increased oxygen consumption, and the tutorial notes that urticaria can be a rare sign of hyperthyroidism.",
    "notes": [
     "The course links the extra adrenergic receptors to the pulse and the systolic pressure, not to heat. The tutorial puts the heat down to energy released as heat in the cells.",
     "The course does not explain heat intolerance by breathing. The tutorial puts it down to energy released as heat in the cells instead of being stored as ATP, with sweating to remove it.",
     "",
     "High thyroid hormones exert negative feedback on the hypothalamus and pituitary, so TRH and TSH fall, as her undetectable TSH shows."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-tutorial-2/06.webp",
      "lec": "Tutorial 2: thyroid hormones",
      "n": 6
     },
     {
      "src": "files/slides/biochem-tutorial-2/10.webp",
      "lec": "Tutorial 2: thyroid hormones",
      "n": 10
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
     },
     {
      "src": "files/slides/biochem-thyroid/17.webp",
      "lec": "Thyroid hormones",
      "n": 17
     },
     {
      "src": "files/slides/biochem-thyroid/23.webp",
      "lec": "Thyroid hormones",
      "n": 23
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Graves' Disease Presenting as Urticaria",
   "j": "Al Rushud MA et al. Cureus, 2020",
   "pub": "Cureus, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7813521/"
  },
  "dx": "Graves disease with positive TSH receptor antibodies, together with chronic urticaria. She became euthyroid on propylthiouracil after carbimazole caused reactions, and her urticaria was controlled."
 },
 {
  "id": "biochem-v-n-strangled-storm",
  "subject": "biochem",
  "lecs": [
   "biochem-thyroid",
   "biochem-tutorial-2"
  ],
  "title": "Breathless after an assault",
  "stem": "A 32-year-old woman with no medical history comes in breathless after being assaulted and strangled. She had noticed palpitations before the assault. Her heart rate is 160 and she is severely agitated, with proptosis and swelling of the conjunctiva, and the next day her temperature reaches 40.6°C. Her free T4 is 5.66 ng/dL (0.93 to 1.70), her T3 309.9 ng/dL (80 to 200) and her TSH below 0.005 mcIU/mL (0.270 to 4.200).",
  "qs": [
   {
    "q": "Which further test does the tutorial use to confirm the most likely cause of her thyroid disease?",
    "options": [
     "A TRH test, to tell a hypothalamic from a pituitary disorder",
     "A repeat ultrasensitive TSH, to confirm it is truly suppressed",
     "Anti thyroglobulin antibodies, which mark an autoimmune thyroiditis",
     "Anti TSH receptor antibodies, which stimulate the receptor like TSH"
    ],
    "why": "High free hormones with a suppressed TSH are a peripheral hyperthyroidism, and with proptosis the most likely cause is Graves disease. The course explains Graves disease by anti TSH receptor antibodies, which bind the TSH receptor and stimulate it continuously, and the tutorial confirms the diagnosis by measuring them. In this report her TSH receptor antibody was 53.5% inhibition, against a normal below 16%.",
    "notes": [
     "The TRH test locates a central hypothyroidism. Her TSH is suppressed by the negative feedback of her high hormones, so her disorder is peripheral and the test would not name its cause.",
     "Her TSH already places the disorder. The course uses TSH to locate a dysfunction centrally or peripherally, and other tests, such as antibodies, to find its cause.",
     "The course uses anti thyroglobulin antibodies for Hashimoto thyroiditis, an autoimmune cause of hypothyroidism, not of a hyperthyroidism like hers.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-tutorial-2/09.webp",
      "lec": "Tutorial 2: thyroid hormones",
      "n": 9
     },
     {
      "src": "files/slides/biochem-tutorial-2/10.webp",
      "lec": "Tutorial 2: thyroid hormones",
      "n": 10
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
      "src": "files/slides/biochem-thyroid/36.webp",
      "lec": "Thyroid hormones",
      "n": 36
     },
     {
      "src": "files/slides/biochem-tutorial-2/03.webp",
      "lec": "Tutorial 2: thyroid hormones",
      "n": 3
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Thyroid Storm Triggered by Strangulation in a Patient with Undiagnosed Graves' Disease",
   "j": "Conte JI et al. Case Reports in Endocrinology, 2018",
   "pub": "Case Reports in Endocrinology, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5816884"
  },
  "dx": "Thyroid storm triggered by strangulation, unmasking previously undiagnosed Graves disease."
 },
 {
  "id": "biochem-v-n-storm-pulse",
  "subject": "biochem",
  "lecs": [
   "biochem-thyroid",
   "biochem-tutorial-2"
  ],
  "title": "Palpitations after stopping her tablets",
  "stem": "A 40-year-old woman with Graves disease, who has stopped her methimazole and propranolol several times, comes in with palpitations, chest pain, sweating and severe breathlessness. She has lost about 10 kg over the last month. Her blood pressure is 160/100 mmHg, her heart rate 130/min and her temperature 38.2°C. Her total T4 is above 24 µg/dL (5.0 to 12.0), her total T3 560 ng/dL (80 to 180) and her TSH below 0.01 µIU/mL (0.4 to 4.0).",
  "qs": [
   {
    "q": "Through which action of her thyroid hormones does the course explain her fast pulse and high systolic pressure?",
    "options": [
     "They increase the number of adrenergic receptors acting on her heart",
     "They stimulate her adrenal cortex to secrete more aldosterone",
     "They stimulate her adrenal medulla to secrete more adrenaline",
     "They uncouple oxidative phosphorylation in her heart muscle"
    ],
    "why": "A suppressed TSH with very high hormones is a peripheral hyperthyroidism, here from Graves disease. The course ties the tachycardia of hyperthyroidism to adrenergic receptors, whose number thyroid hormones increase, raising the pulse rate and the systolic pressure, and the tutorial gives the tachycardia as increased pulse, systolic pressure and oxygen consumption. The lecture slide places these extra receptors in the blood vessels, but their main effect is on the heart, which is beyond the course. Stopping propranolol, a drug that blocks beta receptors, removed her protection against this effect, which is also beyond the course.",
    "notes": [
     "",
     "Aldosterone retains sodium and water, and the course does not tie it to thyroid hormones. Her fast pulse points to an adrenergic effect.",
     "The course does not link thyroid hormones to adrenaline secretion. It explains the pulse and systolic pressure by the extra adrenergic receptors.",
     "The tutorial uses uncoupling to explain heat intolerance, energy released as heat instead of ATP, not the pulse."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-thyroid/23.webp",
      "lec": "Thyroid hormones",
      "n": 23
     },
     {
      "src": "files/slides/biochem-tutorial-2/06.webp",
      "lec": "Tutorial 2: thyroid hormones",
      "n": 6
     },
     {
      "src": "files/slides/biochem-thyroid/26.webp",
      "lec": "Thyroid hormones",
      "n": 26
     },
     {
      "src": "files/slides/biochem-thyroid/17.webp",
      "lec": "Thyroid hormones",
      "n": 17
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Plasma exchange as a rescue therapy for treatment-resistant thyroid storm with concurrent heart failure: a literature review based on a case report",
   "j": "Ebrahimi P et al. International Journal of Emergency Medicine, 2024",
   "pub": "the International Journal of Emergency Medicine, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11664921/"
  },
  "dx": "Thyroid storm from Graves disease with heart failure, ejection fraction 25%, and transient atrial fibrillation. She needed plasma exchange and then a total thyroidectomy, which also found small papillary thyroid cancers."
 },
 {
  "id": "biochem-v-n-girl-100-cm",
  "subject": "biochem",
  "lecs": [
   "biochem-thyroid",
   "biochem-tutorial-2"
  ],
  "title": "One metre tall at ten",
  "stem": "A 10.5-year-old girl has had constipation since infancy, with two abdominal operations for a suspected bowel disease that did not help. She has been deaf for over 5 years and has developmental delay and intellectual disability. She is 100 cm tall, a height z-score of -5.8, and a wrist X-ray shows a delayed bone age. Her T4 is 0.5 µg/dL (4.7 to 12) and her TSH 100 mIU/mL (0.3 to 5), and a thyroid scan shows no uptake.",
  "qs": [
   {
    "q": "Which mechanism best explains her short stature?",
    "options": [
     "Her low basal metabolism leaves too little energy for her growth plates to work",
     "Without thyroid hormones, growth hormone falls and her cartilage is not matured into bone",
     "Without thyroid hormones, her cartilage cannot form, while growth hormone still matures it",
     "Her very high TSH competes with growth hormone for its receptors on the growth plates"
    ],
    "why": "A very low T4 with a very high TSH and no uptake on the scan is a congenital peripheral hypothyroidism, from agenesis of the thyroid. The course explains the dwarfism this way: thyroid hormones promote the secretion of GH and act in synergy with it, GH making cartilage grow while thyroid hormones mature and ossify it by mineralisation. Her intellectual disability fits the cretinism the tutorial links to the same disease, since thyroid hormones drive brain maturation from fetal life.",
    "notes": [
     "The course explains her stature by the bone actions of thyroid hormones, which promote GH secretion and mineralise cartilage, not by a general shortage of energy.",
     "",
     "The roles are reversed. The course gives chondrogenesis and cartilage growth to GH, and maturation and ossification of the cartilage by mineralisation to the thyroid hormones.",
     "The course gives TSH no action on bone. TSH acts on the thyroid, and here it is high because her gland makes almost no hormone."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-thyroid/23.webp",
      "lec": "Thyroid hormones",
      "n": 23
     },
     {
      "src": "files/slides/biochem-tutorial-2/08.webp",
      "lec": "Tutorial 2: thyroid hormones",
      "n": 8
     },
     {
      "src": "files/slides/biochem-tutorial-2/07.webp",
      "lec": "Tutorial 2: thyroid hormones",
      "n": 7
     },
     {
      "src": "files/slides/biochem-thyroid/35.webp",
      "lec": "Thyroid hormones",
      "n": 35
     },
     {
      "src": "files/slides/biochem-thyroid/17.webp",
      "lec": "Thyroid hormones",
      "n": 17
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Delayed Diagnosis of Hypothyroidism in Children: Report of 3 Cases",
   "j": "Ghaemi N et al. Iranian Red Crescent Medical Journal, 2015",
   "pub": "the Iranian Red Crescent Medical Journal, 2015",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4698140"
  },
  "dx": "Hypothyroidism with thyroid agenesis, probably congenital, diagnosed late at 10.5 years. After a year of levothyroxine she had grown to 120 cm and her bowels opened daily. She is the third of three girls in the report."
 },
 {
  "id": "biochem-v-n-trh-late-rise",
  "subject": "biochem",
  "lecs": [
   "biochem-thyroid",
   "biochem-tutorial-2"
  ],
  "title": "Cold, constipated and a low TSH",
  "stem": "A 50-year-old woman going through the menopause has gained weight and complains of feeling cold and of constipation. Her blood tests show a high total cholesterol. Her free T4 and free T3 are low, and her ultrasensitive TSH is also low. A TRH test is performed: after the TRH injection her TSH rises slowly and is still climbing at 60 minutes.",
  "qs": [
   {
    "q": "Where does the course place her disorder?",
    "options": [
     "In the hypothalamus, which secretes too little TRH",
     "In the TSH receptor, made insensitive by mutation",
     "In the pituitary, which secretes too little TSH",
     "In the thyroid, which no longer answers to TSH"
    ],
    "why": "Low FT4 and FT3 with a low TSH is a central hypothyroidism, pituitary or hypothalamic, and the tutorial says this excludes a primary cause. The TRH test tells the two apart: if TSH increases after TRH, the hypothalamus is at fault, a tertiary hypothyroidism, and if it does not increase, the pituitary is. Her slow, still rising curve is the hypothalamic pattern on the tutorial graph, while a pituitary TSH deficiency gives a flat line.",
    "notes": [
     "",
     "A receptor made insensitive to TSH is a peripheral cause, and the TSH would then be high, not low.",
     "A pituitary TSH deficiency gives a flat curve, with no TSH rise after TRH. Her TSH rose, so her pituitary can still make it.",
     "A failing thyroid would raise TSH through the loss of negative feedback. Her TSH is low."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-tutorial-2/02.webp",
      "lec": "Tutorial 2: thyroid hormones",
      "n": 2
     },
     {
      "src": "files/slides/biochem-tutorial-2/03.webp",
      "lec": "Tutorial 2: thyroid hormones",
      "n": 3
     },
     {
      "src": "files/slides/biochem-tutorial-2/04.webp",
      "lec": "Tutorial 2: thyroid hormones",
      "n": 4
     },
     {
      "src": "files/slides/biochem-thyroid/17.webp",
      "lec": "Thyroid hormones",
      "n": 17
     },
     {
      "src": "files/slides/biochem-thyroid/35.webp",
      "lec": "Thyroid hormones",
      "n": 35
     }
    ],
    "answer": 0
   }
  ],
  "teach": true
 },
 {
  "id": "biochem-v-n-cramps-tsh-74",
  "subject": "biochem",
  "lecs": [
   "biochem-thyroid"
  ],
  "title": "Leg pain and falls after a month off treatment",
  "stem": "A 52-year-old woman has had 3 days of severe pain in both legs, after a few weeks of fatigue and generalized weakness, with several recent falls. Her CK is 5814 IU/L (22 to 198). Her TSH is 74.0 mIU/L (0.36 to 3.74), her free T4 0.20 ng/dL (0.76 to 1.46) and her total T3 37 ng/dL (76 to 181).",
  "qs": [
   {
    "q": "What does her thyroid profile show, and how does the course explain the muscle symptoms of this state?",
    "options": [
     "A central hypothyroidism, with cramps from a lack of energy",
     "A primary hypothyroidism, with cramps from a lack of energy",
     "A primary hypothyroidism, with wasting from excess protein breakdown",
     "A central hypothyroidism, with wasting from excess protein breakdown"
    ],
    "why": "A very high TSH with low free T4 and T3 places the failure in the thyroid itself, a peripheral or primary hypothyroidism, since the pituitary answers the lack of hormone by secreting more TSH. The course lists muscle cramps in the hypothyroidism profile and links them to the lack of energy, the opposite of the proteolysis of hyperthyroidism. In her the muscle injury went as far as rhabdomyolysis, which is beyond the course.",
    "notes": [
     "In a central hypothyroidism the TSH is low or normal. Her TSH of 74.0 is the loss of negative feedback from a failing thyroid gland.",
     "",
     "Proteolysis with a negative nitrogen balance is an effect of excess thyroid hormones. The course links the muscle cramps of hypothyroidism to a lack of energy.",
     "Her TSH of 74.0 is high, so the failure is in the thyroid, not central. Proteolysis belongs to excess thyroid hormone, not to its lack."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-thyroid/27.webp",
      "lec": "Thyroid hormones",
      "n": 27
     },
     {
      "src": "files/slides/biochem-thyroid/17.webp",
      "lec": "Thyroid hormones",
      "n": 17
     },
     {
      "src": "files/slides/biochem-thyroid/36.webp",
      "lec": "Thyroid hormones",
      "n": 36
     },
     {
      "src": "files/slides/biochem-thyroid/24.webp",
      "lec": "Thyroid hormones",
      "n": 24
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
   "t": "Rhabdomyolysis in a Patient with Severe Hypothyroidism",
   "j": "Salehi N et al. American Journal of Case Reports, 2017",
   "pub": "the American Journal of Case Reports, 2017",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5574522"
  },
  "dx": "Rhabdomyolysis caused by severe hypothyroidism, with a TSH of 74.0 mIU/L, in a woman who had been without her medications for about a month."
 },
 {
  "id": "biochem-v-n-weak-thighs-acth",
  "subject": "biochem",
  "lecs": [
   "biochem-steroids",
   "biochem-tutorial-3"
  ],
  "title": "Unable to rise from a squat",
  "stem": "A 36-year-old man has had weakness of his shoulders, arms and thighs for about 5 months, with difficulty climbing stairs, standing up and walking. He cannot rise from a squat, his blood pressure is 145/90, and he has no moon face, buffalo hump, striae or bruising. His ACTH is 222 pg/mL (up to 46). Pituitary MRI shows a 30 × 12 mm sellar mass, and a lumbosacral MRI shows wasting of his paraspinal muscles.",
  "qs": [
   {
    "q": "Which effect best explains his weak, wasted muscles?",
    "options": [
     "The anti-inflammatory effect of cortisol, slowing muscle repair",
     "The hyperglycaemic effect of cortisol, raising his blood glucose",
     "The excitatory effect of cortisol, overworking his motor nerves",
     "The proteolytic effect of cortisol, raising nitrogen catabolism"
    ],
    "why": "A high ACTH with a sellar mass points to an ACTH secreting pituitary adenoma, the central hypercorticism of Cushing disease, so his adrenals make excess cortisol. The tutorial explains amyotrophy by the proteolytic effect of cortisol: glucocorticoids increase nitrogen catabolism and cause muscle wasting with fatigability. In him the weakness came without the usual Cushingoid look, and it improved markedly after pituitary surgery.",
    "notes": [
     "The course lists cortisol as anti-inflammatory, but it does not link this to muscle. The tutorial explains amyotrophy by the proteolytic effect, which increases nitrogen catabolism.",
     "The hyperglycaemic effect of cortisol explains the diabetes of the tutorial patient, not the amyotrophy, which the tutorial puts down to the proteolytic effect.",
     "The course lists increased nerve excitability among the roles of cortisol, but the tutorial explains muscle wasting by proteolysis, not by the nerves.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-tutorial-3/02.webp",
      "lec": "Tutorial 3: steroid hormones",
      "n": 2
     },
     {
      "src": "files/slides/biochem-tutorial-3/03.webp",
      "lec": "Tutorial 3: steroid hormones",
      "n": 3
     },
     {
      "src": "files/slides/biochem-steroids/42.webp",
      "lec": "Steroid hormones",
      "n": 42
     },
     {
      "src": "files/slides/biochem-steroids/62.webp",
      "lec": "Steroid hormones",
      "n": 62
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
   "t": "Proximal muscle weakness as the sole manifestation of Cushing's disease, misdiagnosed as dermatomyositis: a case report",
   "j": "Jeddi M, Shams M. Journal of Medical Case Reports, 2022",
   "pub": "the Journal of Medical Case Reports, 2022",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9773494/"
  },
  "dx": "Cushing disease from an ACTH producing pituitary adenoma, presenting only with proximal muscle weakness and first misdiagnosed as dermatomyositis. After a second pituitary operation he walked unaided."
 },
 {
  "id": "biochem-v-n-dark-palms",
  "subject": "biochem",
  "lecs": [
   "biochem-steroids",
   "biochem-tutorial-3"
  ],
  "title": "A tan that stopped at the sleeves",
  "stem": "A 40-year-old man who works indoors has had slowly spreading dark patches on his face, the backs of his hands and his palms for 3 years, with fatigue and weight loss. On his hands there is a sharp line between the skin exposed to the sun and the covered skin. His early morning cortisol is 1.00 µg/dl (5.0 to 19.4) and his ACTH 2000 pg/mL (7.2 to 63.3).",
  "qs": [
   {
    "q": "Which mechanism best explains his dark skin?",
    "options": [
     "Low cortisol lifts feedback on the hypothalamus, and CRF stimulates the melanocytes",
     "Low cortisol lifts feedback on the pituitary, and POMC yields both ACTH and MSH",
     "High ACTH drives his adrenal cortex to make androgens that darken the skin",
     "Low aldosterone raises renin, and angiotensin II then stimulates the melanocytes"
    ],
    "why": "A very low cortisol with a very high ACTH is a primary hypocorticism, Addison disease: the adrenal itself fails, and the pituitary, freed from cortisol feedback, pours out ACTH. The tutorial explains the hyperpigmentation by this rise in ACTH, because ACTH comes from the same precursor as MSH, proopiomelanocortin, so MSH rises with it. Hydrocortisone and fludrocortisone faded his pigmentation within weeks.",
    "notes": [
     "CRF acts on the corticotroph cells of the pituitary, not on the skin. The pigment comes from MSH, which shares its precursor with ACTH.",
     "",
     "ACTH stimulates adrenal androgens in a working cortex, but his cortex is failing, and the tutorial links the pigmentation to MSH, not to androgens.",
     "The course gives angiotensin II roles in blood pressure, aldosterone and ADH release, not in skin pigmentation."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-tutorial-3/08.webp",
      "lec": "Tutorial 3: steroid hormones",
      "n": 8
     },
     {
      "src": "files/slides/biochem-tutorial-3/09.webp",
      "lec": "Tutorial 3: steroid hormones",
      "n": 9
     },
     {
      "src": "files/slides/biochem-steroids/53.webp",
      "lec": "Steroid hormones",
      "n": 53
     },
     {
      "src": "files/slides/biochem-steroids/51.webp",
      "lec": "Steroid hormones",
      "n": 51
     },
     {
      "src": "files/slides/biochem-steroids/52.webp",
      "lec": "Steroid hormones",
      "n": 52
     },
     {
      "src": "files/slides/biochem-steroids/45.webp",
      "lec": "Steroid hormones",
      "n": 45
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Primary Adrenal Insufficiency (Addison's Disease) Presenting as Sun Tan-Like Skin Pigmentation: A Case Report",
   "j": "Bondagji MF et al. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10758258"
  },
  "dx": "Primary adrenal insufficiency, Addison disease, presenting as sun tan like pigmentation. His pigmentation and fatigue improved markedly within two weeks of hydrocortisone and fludrocortisone."
 },
 {
  "id": "biochem-v-n-fludro-oedema",
  "subject": "biochem",
  "lecs": [
   "biochem-steroids",
   "biochem-tutorial-3"
  ],
  "title": "Swollen limbs on replacement",
  "stem": "A 40-year-old man with 3 years of spreading skin pigmentation, fatigue and weight loss has an early morning cortisol of 1.00 µg/dl (5.0 to 19.4) and an ACTH of 2000 pg/mL (7.2 to 63.3). CT shows no sizable adrenal mass. He is started on hydrocortisone 20 mg a day and fludrocortisone 0.1 mg a day. He then develops swelling of his limbs, and the fludrocortisone is reduced to 0.05 mg a day.",
  "qs": [
   {
    "q": "Fludrocortisone replaces a second adrenal hormone that his disease removes. Which action of that hormone best explains the swelling?",
    "options": [
     "Stimulating his thirst centre, so he drinks more water",
     "Retaining sodium and water in the proximal tubule",
     "Reabsorbing water alone in the collecting tubes",
     "Retaining sodium, which water follows, in the distal tubule"
    ],
    "why": "Addison disease destroys the adrenal cortex, so aldosterone falls along with cortisol, and fludrocortisone is given to replace it. Aldosterone acts on the distal tubule to retain sodium, which water follows, increasing the blood volume, and to eliminate potassium. Too much of this effect expands the extracellular fluid, an extracellular hyperhydration seen as oedema, so his dose was halved. That fludrocortisone is a synthetic mineralocorticoid is beyond the course.",
    "notes": [
     "The thirst centre is an extra renal regulation that adjusts water intake. Aldosterone acts on the kidney, at the distal tubule.",
     "The course places the main action of aldosterone at the distal tubule of the kidney, not the proximal tubule.",
     "Reabsorbing water alone is the action of ADH, secreted by the hypothalamus and released by the pituitary, not an adrenal hormone.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-steroids/44.webp",
      "lec": "Steroid hormones",
      "n": 44
     },
     {
      "src": "files/slides/biochem-tutorial-3/08.webp",
      "lec": "Tutorial 3: steroid hormones",
      "n": 8
     },
     {
      "src": "files/slides/biochem-water/17.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 17
     },
     {
      "src": "files/slides/biochem-water/30.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 30
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Primary Adrenal Insufficiency (Addison's Disease) Presenting as Sun Tan-Like Skin Pigmentation: A Case Report",
   "j": "Bondagji MF et al. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10758258"
  },
  "dx": "Primary adrenal insufficiency, Addison disease, presenting as sun tan like pigmentation. His pigmentation and fatigue improved markedly within two weeks of hydrocortisone and fludrocortisone."
 },
 {
  "id": "biochem-v-n-aromatase-after-menopause",
  "subject": "biochem",
  "lecs": [
   "biochem-steroids",
   "biochem-tutorial-3"
  ],
  "title": "A receptor positive tumour after the menopause",
  "stem": "A 64-year-old woman who reached the menopause 12 years ago has a breast cancer whose biopsy shows estrogen receptors. The tumour is judged hormone dependent, and she is started on an anti-aromatase drug.",
  "qs": [
   {
    "q": "According to the course, where and by which conversion are most of her estrogens now made, the main target of the drug?",
    "options": [
     "The liver, converting androstenedione into estrone",
     "The liver, converting testosterone into estradiol",
     "Fat tissue, converting testosterone into estradiol",
     "Fat tissue, converting androstenedione into estrone"
    ],
    "why": "Estrogens can only be made from androgens, by aromatase: estradiol from testosterone and estrone from androstenedione. After the menopause the ovaries stop producing estrogen, fat cells take over, and estrone becomes the predominant estrogen, which is why the course calls obesity a risk factor for hormone dependent cancers. An anti-aromatase blocks this conversion and deprives the receptor positive tumour of estrogen. The tutorial slide places this aromatase in the adrenal gland, but it lies mainly in peripheral tissues such as fat, which is beyond the course.",
    "notes": [
     "The course lists the liver among the tissues that make small quantities of estrogen, but it says fat cells take over from the ovaries at the menopause.",
     "The liver makes only small quantities of estrogen in the course, and after the menopause the predominant estrogen is estrone, from androstenedione, made by fat cells.",
     "Fat tissue also converts testosterone into estradiol, and the drug blocks that too, but after the menopause the course makes estrone, from androstenedione, the predominant estrogen.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-steroids/36.webp",
      "lec": "Steroid hormones",
      "n": 36
     },
     {
      "src": "files/slides/biochem-steroids/37.webp",
      "lec": "Steroid hormones",
      "n": 37
     },
     {
      "src": "files/slides/biochem-tutorial-3/17.webp",
      "lec": "Tutorial 3: steroid hormones",
      "n": 17
     },
     {
      "src": "files/slides/biochem-tutorial-3/18.webp",
      "lec": "Tutorial 3: steroid hormones",
      "n": 18
     }
    ],
    "answer": 3
   }
  ],
  "teach": true
 },
 {
  "id": "biochem-v-n-igm-blurred-vision",
  "subject": "biochem",
  "lecs": [
   "biochem-spe",
   "biochem-tutorial-4"
  ],
  "title": "Blurred vision and easy bruising",
  "stem": "A 59-year-old man has had 7 months of progressively blurred vision, and both retinas show extensive haemorrhages. He also bruises easily. His serum protein electrophoresis shows a monoclonal spike of 2.97 g/dL, and immunofixation identifies it as an IgM. His IgM is 6700 mg/dL.",
  "qs": [
   {
    "q": "Which disease does the tutorial suspect from this isotype?",
    "options": [
     "A benign monoclonal gammopathy, to be watched over time",
     "Waldenström disease or a non Hodgkin lymphoma",
     "Multiple myeloma, with plasma cells destroying bone",
     "An IgM myeloma, with bone lesions to be sought"
    ],
    "why": "Electrophoresis only shows that a monoclonal protein is present. The course then asks for immunofixation to identify the immunoglobulin, because the disease and its treatment depend on its type. The tutorial gives the rule: IgG, IgA or light chains alone point to myeloma, while a monoclonal IgM points to Waldenström disease or a non Hodgkin lymphoma. His bone marrow showed a lymphoplasmacytic lymphoma.",
    "notes": [
     "The course says a monoclonal gammopathy can be benign in the elderly, but the tutorial reads a monoclonal IgM as pointing to Waldenström disease or a non Hodgkin lymphoma.",
     "",
     "The tutorial links myeloma to a monoclonal IgG, IgA or light chains alone. A monoclonal IgM points elsewhere.",
     "The tutorial ties myeloma to a monoclonal IgG, IgA or light chains alone, and a monoclonal IgM to Waldenström disease or a non Hodgkin lymphoma."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-tutorial-4/13.webp",
      "lec": "Tutorial 4: serum proteins",
      "n": 13
     },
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
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Blurry Vision as a Presentation of Waldenström's Macroglobulinemia: A Case Report With Review of Current Management",
   "j": "Adams TN et al. Journal of Investigative Medicine High Impact Case Reports, 2022",
   "pub": "the Journal of Investigative Medicine High Impact Case Reports, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8908389"
  },
  "dx": "Waldenström macroglobulinaemia, a lymphoplasmacytic lymphoma in the bone marrow with the MYD88 L265P mutation, presenting with hyperviscosity and retinal haemorrhages."
 },
 {
  "id": "biochem-v-n-polyclonal-albumin-19",
  "subject": "biochem",
  "lecs": [
   "biochem-spe",
   "biochem-tutorial-4"
  ],
  "title": "A normal total protein in a wasted man",
  "stem": "A 76-year-old man with alcohol dependence has lost about 5 kg over six months and is severely emaciated. His total protein is 7.9 g/dL (6.5 to 8.3), but his albumin is only 1.9 g/dL (3.8 to 5.3). His IgG is 3830 mg/dL (870 to 1700), his IgA 430 mg/dL (110 to 410) and his IgM 45 mg/dL (35 to 220).",
  "qs": [
   {
    "q": "His globulins make up for most of the missing albumin. What do his immunoglobulins show about this rise?",
    "options": [
     "A polyclonal rise from many plasma cell clones, as in chronic inflammation",
     "A monoclonal rise from a single plasma cell clone, as in myeloma",
     "A rise made by his liver to replace the albumin it has lost",
     "A monoclonal IgM from a lymphoma, as in Waldenström disease"
    ],
    "why": "Gamma globulins are made by lymphoid tissue, while the liver makes the other serum proteins, including albumin. His albumin is very low and his IgG and IgA are raised together, a polyclonal hypergammaglobulinaemia, the diffuse, dome shaped increase of several immunoglobulins the course describes. In this report no monoclonal protein was found, and the rise was put down to chronic inflammation with decompensated cirrhosis and malnutrition.",
    "notes": [
     "",
     "A monoclonal rise is one immunoglobulin of a single type made by one clone, seen as a narrow peak. Here IgG and IgA rise together.",
     "The course says the liver makes all serum proteins except the gamma globulins, which come from lymphoid tissue.",
     "His IgM is 45 mg/dL, within its range. His rise is in IgG and IgA."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-spe/03.webp",
      "lec": "Serum protein electrophoresis",
      "n": 3
     },
     {
      "src": "files/slides/biochem-spe/27.webp",
      "lec": "Serum protein electrophoresis",
      "n": 27
     },
     {
      "src": "files/slides/biochem-spe/22.webp",
      "lec": "Serum protein electrophoresis",
      "n": 22
     },
     {
      "src": "files/slides/biochem-tutorial-4/13.webp",
      "lec": "Tutorial 4: serum proteins",
      "n": 13
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Polyclonal Hypergammaglobulinemia Associated With Multimorbidity and Malnutrition in an Elderly Man: A Comprehensive Diagnostic Approach",
   "j": "Hirasa K et al. Cureus, 2025",
   "pub": "Cureus, 2025",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12578607/"
  },
  "dx": "Polyclonal hypergammaglobulinaemia from chronic inflammation with multimorbidity, including decompensated cirrhosis with hypersplenism, COPD, secondary adrenal insufficiency and malnutrition. Myeloma was excluded."
 },
 {
  "id": "biochem-v-n-low-alpha2-spleen",
  "subject": "biochem",
  "lecs": [
   "biochem-spe",
   "biochem-tutorial-4"
  ],
  "title": "A big spleen and a thin alpha 2 band",
  "stem": "A 49-year-old man consults for fatigue and abdominal pain. Examination finds an enlarged spleen. His serum protein electrophoresis shows a decreased alpha 2 globulin fraction.",
  "qs": [
   {
    "q": "What should be measured first?",
    "options": [
     "Complement C3 and C4",
     "Alpha 2 macroglobulin",
     "Orosomucoid",
     "Haptoglobin"
    ],
    "why": "Haptoglobin and alpha 2 macroglobulin migrate in the alpha 2 zone, and a fall in this fraction points to intravascular haemolysis, which lowers haptoglobin. The tutorial therefore starts with a haptoglobin assay. In its case the haptoglobin was below 0.1 g/L, against 0.3 to 2.0, confirming intravascular haemolysis.",
    "notes": [
     "The complement fractions C3 and C4 migrate in the beta 2 zone, and the tutorial measures them when the beta 2 fraction falls. His change is in alpha 2.",
     "Alpha 2 macroglobulin does migrate in alpha 2, but it rises in nephrotic syndrome and raises the fraction. The tutorial starts with haptoglobin, which falls in intravascular haemolysis.",
     "Orosomucoid is an alpha 1 glycoprotein, and his change is in the alpha 2 fraction.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-tutorial-4/06.webp",
      "lec": "Tutorial 4: serum proteins",
      "n": 6
     },
     {
      "src": "files/slides/biochem-tutorial-4/07.webp",
      "lec": "Tutorial 4: serum proteins",
      "n": 7
     },
     {
      "src": "files/slides/biochem-spe/24.webp",
      "lec": "Serum protein electrophoresis",
      "n": 24
     },
     {
      "src": "files/slides/biochem-tutorial-4/03.webp",
      "lec": "Tutorial 4: serum proteins",
      "n": 3
     },
     {
      "src": "files/slides/biochem-tutorial-4/05.webp",
      "lec": "Tutorial 4: serum proteins",
      "n": 5
     }
    ],
    "answer": 3
   }
  ],
  "teach": true
 },
 {
  "id": "biochem-v-n-free-bilirubin-calc",
  "subject": "biochem",
  "lecs": [
   "biochem-hepatic",
   "biochem-tutorial-6"
  ],
  "title": "Dark urine and a bilirubin of 7.8",
  "stem": "A 36-year-old man with heavy daily alcohol use has had 2 to 3 weeks of right upper quadrant pain, yellow eyes, dark urine and nausea. His total bilirubin is 7.8 mg/dL (0.2 to 1.3) and his direct bilirubin 6.1 mg/dL (0 to 0.4).",
  "qs": [
   {
    "q": "What is his free, unconjugated bilirubin, and what type of jaundice does he have?",
    "options": [
     "1.7 mg/dL, a jaundice with mainly conjugated bilirubin",
     "1.7 mg/dL, a jaundice with mainly free bilirubin",
     "13.9 mg/dL, a jaundice with mainly free bilirubin",
     "13.9 mg/dL, a jaundice with mainly conjugated bilirubin"
    ],
    "why": "Total bilirubin is the sum of the free and the conjugated, or direct, bilirubin, so his free bilirubin is 7.8 minus 6.1, 1.7 mg/dL. With about four fifths of his bilirubin conjugated, his jaundice is a jaundice with conjugated bilirubin, which the tutorial confirms with a GGT assay. His GGT was 677 IU/L.",
    "notes": [
     "",
     "Most of his bilirubin, 6.1 of 7.8 mg/dL, is direct, that is conjugated, so the jaundice is mainly conjugated.",
     "Free bilirubin is the total minus the conjugated, 7.8 minus 6.1, not their sum. And most of his bilirubin is conjugated.",
     "Free bilirubin is the total minus the conjugated, 7.8 minus 6.1, which gives 1.7 mg/dL, not their sum."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-hepatic/35.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 35
     },
     {
      "src": "files/slides/biochem-hepatic/36.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 36
     },
     {
      "src": "files/slides/biochem-tutorial-6/12.webp",
      "lec": "Tutorial 6: liver and kidney exploration",
      "n": 12
     },
     {
      "src": "files/slides/biochem-tutorial-6/13.webp",
      "lec": "Tutorial 6: liver and kidney exploration",
      "n": 13
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Direct/Conjugated Hyperbilirubinemia as an Uncommon Presentation of Acute Alcoholic Hepatitis: A Case Report",
   "j": "Abu-Abaa M et al. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10183064"
  },
  "dx": "Acute alcoholic hepatitis with cholestasis, Maddrey discriminant function 32, treated with prednisone. Viral and autoimmune causes were excluded, and imaging showed an enlarged fatty liver with normal bile ducts."
 },
 {
  "id": "biochem-v-n-clearance-and-gap",
  "subject": "biochem",
  "lecs": [
   "biochem-renal",
   "biochem-tutorial-6",
   "biochem-acid-base"
  ],
  "title": "Very little urine and a glucose of 3 g/L",
  "stem": "A 50-year-old man has a fasting blood glucose of 3.0 g/L (0.7 to 1.1) and a urea of 1.0 g/L (0.15 to 0.50). His Na+ is 145 mEq/L, K+ 6 mEq/L, Cl- 100 mEq/L and HCO3- 10 mEq/L. His serum creatinine is 30 mg/L (6 to 12), his urine creatinine 900 mg/L and his diuresis 180 mL in 24 hours.",
  "qs": [
   {
    "q": "What are his creatinine clearance and his anion gap?",
    "options": [
     "3.75 mL/min and 35 mmol/L",
     "3.75 mL/min and 41 mmol/L",
     "37.5 mL/min and 41 mmol/L",
     "37.5 mL/min and 35 mmol/L"
    ],
    "why": "Clearance is U × V / P with V in mL per minute: 180 mL in 24 hours is 0.125 mL/min, so the clearance is 900 / 30 × 0.125 = 3.75 mL/min, below 5 mL/min, where the course says the kidney can no longer ensure blood homeostasis and haemodialysis or transplantation is needed. The anion gap is (Na+ + K+) minus (Cl- + HCO3-), 151 minus 110, which is 41 mmol/L, far above normal. The course reads a raised gap as unmeasured anions that have built up. With a glucose of 3.0 g/L, ketone bodies, which the course lists beside the ionogram, are the likely ones.",
    "notes": [
     "35 leaves out potassium. The course formula is (Na+ + K+) minus (Cl- + HCO3-), 151 minus 110, which is 41 mmol/L.",
     "",
     "The urine flow must be in mL per minute: 180 mL over 1440 minutes is 0.125 mL/min, and 900 / 30 × 0.125 gives 3.75 mL/min, not 37.5.",
     "Both are off: the urine flow must be in mL per minute, giving 3.75 mL/min, and the gap must include potassium, giving 41 mmol/L."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-tutorial-6/20.webp",
      "lec": "Tutorial 6: liver and kidney exploration",
      "n": 20
     },
     {
      "src": "files/slides/biochem-tutorial-6/21.webp",
      "lec": "Tutorial 6: liver and kidney exploration",
      "n": 21
     },
     {
      "src": "files/slides/biochem-renal/19.webp",
      "lec": "Renal biochemical exploration",
      "n": 19
     },
     {
      "src": "files/slides/biochem-renal/17.webp",
      "lec": "Renal biochemical exploration",
      "n": 17
     },
     {
      "src": "files/slides/biochem-renal/21.webp",
      "lec": "Renal biochemical exploration",
      "n": 21
     },
     {
      "src": "files/slides/biochem-acid-base/24.webp",
      "lec": "Acid-base balance",
      "n": 24
     }
    ],
    "answer": 1
   }
  ],
  "teach": true
 },
 {
  "id": "biochem-v-n-thin-slow-potassium",
  "subject": "biochem",
  "lecs": [
   "biochem-water"
  ],
  "title": "A potassium of 3.0 in a very thin woman",
  "stem": "A 26-year-old woman with anorexia nervosa, weighing 30.5 kg for a height of 1.5 m, a BMI of 13.5 kg/m², has a history of vomiting and of laxative and diuretic abuse. She has had no periods for 9 months. On admission her potassium is 3.0 mmol/L, and her ECG shows a slow heart rate with T wave inversion in at least two chest leads.",
  "qs": [
   {
    "q": "According to the course, which kind of sign decides how severe her hypokalaemia is?",
    "options": [
     "Cardiac signs, like the changes on her ECG",
     "Digestive signs, like constipation",
     "Neuromuscular signs, like cramps and hypotonia",
     "The level of her potassium, here 3.0 mmol/L"
    ],
    "why": "The course lists digestive, neuromuscular and cardiac signs of hypokalaemia, and singles out the cardiac signs as those that determine its severity, so her ECG changes matter most. Her vomiting and laxatives are digestive losses of potassium on the course list, and her restricted eating adds a deficient intake. Her diuretics add a renal loss, which is beyond the course.",
    "notes": [
     "",
     "Constipation is a digestive sign of hypokalaemia in the course, not the measure of its severity.",
     "The course lists cramps and hypotonia among the signs of hypokalaemia, but it names the cardiac signs as the ones that determine its severity.",
     "The course defines hypokalaemia by a potassium below 3.5 mmol/L, but it ties its severity to the cardiac signs."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-water/23.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 23
     },
     {
      "src": "files/slides/biochem-water/22.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 22
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Diagnostic and treatment dilemmas of persistent chronic hypokalaemia in a patient with anorexia nervosa: a case report",
   "j": "Mohee K et al. Journal of Medical Case Reports, 2014",
   "pub": "the Journal of Medical Case Reports, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4159968"
  },
  "dx": "Chronic hypokalaemia with metabolic alkalosis from purging in anorexia nervosa of the binge eating and purging type. She left hospital with a normal potassium after supplements, refeeding and psychotherapy."
 },
 {
  "id": "biochem-v-n-fifteen-litres",
  "subject": "biochem",
  "lecs": [
   "biochem-water",
   "biochem-renal"
  ],
  "title": "A seizure at sixteen",
  "stem": "A 16-year-old boy with no known chronic illness is brought in after a two minute tonic-clonic seizure. His sodium is 112 mmol/l, his serum osmolality 232.2 mOsm/kg, his urine osmolality 40 mOsm/kg and his urine sodium 12.29 mmol/l.",
  "qs": [
   {
    "q": "What does his urine osmolality show, and which kind of cause does the course give for his low sodium?",
    "options": [
     "A maximally dilute urine, so the cause is a high intake of pure water",
     "A maximally dilute urine, so the cause is a reduced renal excretion of water",
     "An inappropriately concentrated urine, so the cause is a high intake of water",
     "An inappropriately concentrated urine, so the cause is a reduced excretion of water"
    ],
    "why": "In the dilution test of the course, a normal kidney given a water load produces urine close to 100 mOsm/kg, so his 40 mOsm/kg shows kidneys diluting as far as they can. His low sodium therefore comes from an intake of pure water that outruns even this excretion, a cause of hyponatraemia the course lists as high intakes of pure or hypotonic water. The fall in plasma osmolality is an intracellular hyperhydration: water moves into the cells, toward the more concentrated medium.",
    "notes": [
     "",
     "A kidney that could not excrete pure water would not make urine this dilute. A urine of 40 mOsm/kg shows his kidney excreting free water as fast as it can.",
     "A urine of 40 mOsm/kg is far below his plasma, not concentrated. The course expects a normal dilution test to reach about 100 mOsm/kg.",
     "His urine is very dilute, not concentrated, which shows his kidney is excreting water, not retaining it."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-renal/23.webp",
      "lec": "Renal biochemical exploration",
      "n": 23
     },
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
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Hyponatremia-Induced Seizure in a Patient With Psychogenic Polydipsia: A Case Report",
   "j": "Bafarat AY et al. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10191386/"
  },
  "dx": "Severe hyponatraemia from psychogenic polydipsia, with a seizure. His sodium was corrected cautiously with 3% saline and fluid restriction, reaching 139 mmol/l before discharge."
 },
 {
  "id": "biochem-v-n-sodium-179",
  "subject": "biochem",
  "lecs": [
   "biochem-water",
   "biochem-tutorial-6"
  ],
  "title": "In a coma after two months of poor intake",
  "stem": "An 87-year-old woman with Alzheimer type dementia and depression has been in a psychiatric hospital for about a year. Her intake fell about two months ago and she was given infusions of glucose, electrolytes and water, and she has been bedridden for a month. She falls into a coma and is admitted, with infiltrates in both lower lung fields. Her sodium is 179 mmol/L and her glucose 1000 mg/dL, about 55.6 mmol/L.",
  "qs": [
   {
    "q": "Using the course formula, about how much do her sodium and her glucose each add to her calculated serum osmolality?",
    "options": [
     "Sodium about 358 mOsm, and glucose about 111 mOsm",
     "Sodium about 358 mOsm, and glucose about 56 mOsm",
     "Sodium about 179 mOsm, and glucose about 111 mOsm",
     "Sodium about 179 mOsm, and glucose about 56 mOsm"
    ],
    "why": "Calculated osmolality is (Na+ + K+) × 2 + urea + glucose, all in mmol/L. Her sodium alone, counted twice, gives about 358, and her glucose of 1000 mg/dL, that is 10 g/L or about 55.6 mmol/L, adds roughly 56 more. The tutorial reads such a result as a hyperosmolarity explained by hyperglycaemia and hypernatraemia. The conversion from mg/dL uses glucose's molar mass of 180 g/mol, beyond the course.",
    "notes": [
     "Her sodium does count twice, about 358, but glucose is added once. Only sodium and potassium are doubled, to count the anions that go with them.",
     "",
     "Both are off. Sodium counts twice, about 358, and glucose counts once, about 56.",
     "Her glucose is right, about 56, but the formula multiplies sodium plus potassium by 2, to count the anions that go with them, so her sodium gives about 358."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-water/27.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 27
     },
     {
      "src": "files/slides/biochem-tutorial-6/19.webp",
      "lec": "Tutorial 6: liver and kidney exploration",
      "n": 19
     },
     {
      "src": "files/slides/biochem-renal/10.webp",
      "lec": "Renal biochemical exploration",
      "n": 10
     },
     {
      "src": "files/slides/biochem-water/28.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 28
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Central pontine myelinolysis during treatment of hyperglycemic hyperosmolar syndrome: a case report",
   "j": "Kusumoto K et al. Clinical Diabetes and Endocrinology, 2020",
   "pub": "Clinical Diabetes and Endocrinology, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7667752"
  },
  "dx": "Hyperglycaemic hyperosmolar syndrome with ketoacidosis, probably triggered by pneumonia, followed by central pontine myelinolysis during treatment. She survived and could speak spontaneously about a year later."
 },
 {
  "id": "biochem-v-n-ck-5814-legs",
  "subject": "biochem",
  "lecs": [
   "biochem-cardiac",
   "biochem-hepatic"
  ],
  "title": "Leg pain, falls and a CK of 5814",
  "stem": "A 52-year-old woman has had 3 days of severe pain in both legs, after a few weeks of fatigue and generalized weakness, with several recent falls. She ran out of her medications about a month ago. Her ECG is unremarkable. Her CK is 5814 IU/L (22 to 198) and her AST 71 U/L (15 to 37).",
  "qs": [
   {
    "q": "The team wants to know whether her heart muscle is injured too. Which test answers this, and why?",
    "options": [
     "Myoglobin, since it is the earliest marker of heart injury",
     "Troponin I, as its cardiac isoform is specific to the heart",
     "LDH, since its total rise is specific to the heart muscle",
     "CK MB, since this fraction of CK is the cardiac one"
    ],
    "why": "Her huge CK and raised AST come from injured skeletal muscle. The course lists myoglobin, CK, CK MB, AST and LDH as the old markers, which are not specific for myocardial infarction, and troponin, with its cardiac isoforms of troponin T and I, as the marker now required because its specificity is higher. Her troponin I was below 0.05, and her muscle injury was a rhabdomyolysis caused by severe hypothyroidism.",
    "notes": [
     "Myoglobin is one of the old markers the course calls not specific for infarction, and skeletal muscle also releases it.",
     "",
     "LDH is present in many tissues, heart, red cells, kidneys, skeletal muscle and liver, so the course calls it non specific.",
     "The course lists CK MB among the old markers of infarction, which are not specific for it. Troponin replaced them because its specificity is higher."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-cardiac/05.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 5
     },
     {
      "src": "files/slides/biochem-cardiac/04.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 4
     },
     {
      "src": "files/slides/biochem-cardiac/07.webp",
      "lec": "Cardiac biochemical exploration",
      "n": 7
     },
     {
      "src": "files/slides/biochem-hepatic/23.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 23
     },
     {
      "src": "files/slides/biochem-hepatic/22.webp",
      "lec": "Hepatic biochemical exploration",
      "n": 22
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Rhabdomyolysis in a Patient with Severe Hypothyroidism",
   "j": "Salehi N et al. American Journal of Case Reports, 2017",
   "pub": "the American Journal of Case Reports, 2017",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5574522"
  },
  "dx": "Rhabdomyolysis caused by severe hypothyroidism, with a TSH of 74.0 mIU/L, in a woman who had been without her medications for about a month."
 },
 {
  "id": "biochem-v-n-two-labs-troponin",
  "subject": "biochem",
  "lecs": [
   "biochem-cardiac"
  ],
  "title": "A lower troponin after the transfer",
  "stem": "A 58-year-old man with chest pain and an ECG in favour of an acute coronary syndrome has a troponin I measured at a small clinic. He is transferred to a hospital, where troponin I is measured again a few hours later with the hospital's own assay. The second value is lower than the first, and the junior doctor concludes that the injury is already settling.",
  "qs": [
   {
    "q": "What should the team conclude from the two values?",
    "options": [
     "Troponin assays are not standardised, so the two cannot be compared",
     "The clinic test was hypersensitive, and these tests give higher results",
     "Troponin peaks within the first hours, so a fall means the infarct is over",
     "Troponin I is cleared within hours, so troponin T is used to follow an infarct"
    ],
    "why": "The course stresses that troponin assays are not standardised, so a patient must be monitored by this parameter in the same laboratory. Two values from two laboratories cannot be read as a trend, so his follow up measurements must all come from the hospital assay. Troponin peaks around the 14th hour and stays high for days, which is why it can follow the evolution of an infarction.",
    "notes": [
     "",
     "A hypersensitive test detects the rise earlier, from 2 hours instead of 4, because it measures lower concentrations. The course does not say it gives higher results, and the real problem is that assays differ.",
     "The course puts the plasma peak around the 14th hour, and cTnI stays high for 75 to 140 hours. A lower value a few hours after the pain does not mean the infarct is over.",
     "cTnI stays high for 75 to 140 hours, and cTnT for more than ten days, so both allow the evolution of an infarction to be followed."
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
    "answer": 0
   }
  ],
  "teach": true
 },
 {
  "id": "biochem-v-n-colon-80-mm",
  "subject": "biochem",
  "lecs": [
   "biochem-adrenal-medulla"
  ],
  "title": "Three days without stool or gas",
  "stem": "A 33-year-old woman with 2 years of treated hypertension is admitted with an intestinal obstruction after a year of chronic constipation: no stool or gas for 3 days, abdominal pain, vomiting and a markedly distended abdomen. For two months she has had worsening headaches, sweating and palpitations. Her blood pressure is 200/120 mmHg and her heart rate 112. CT shows a colon dilated to 80 mm at the caecum with no transition zone, and a left retroperitoneal mass, which MRI shows as a 62 mm left adrenal mass. Her 24 hour urine normetanephrines are 1200 µg (110 to 320).",
  "qs": [
   {
    "q": "Which actions of her tumour's hormones on the gut does the course describe?",
    "options": [
     "Reduced motility, with relaxed sphincters and less gland secretion",
     "Reduced motility, with relaxed sphincters and more gland secretion",
     "Reduced motility, with contracted sphincters and less gland secretion",
     "Reduced motility, with contracted sphincters and more gland secretion"
    ],
    "why": "Hypertension with headaches, sweating and palpitations, an adrenal mass and very high normetanephrines point to a pheochromocytoma, with excess catecholamines. The course lists their action on the intestine as decreased motility with contraction of the sphincters, and on the glands as inhibition of all secretions except sweat, which persists. A colon that stops moving can dilate without any obstacle, an acute colonic pseudo obstruction, which the authors explain by adrenergic suppression of peristalsis and smooth muscle tone.",
    "notes": [
     "The course says catecholamines contract the sphincters of the intestine while they decrease its motility.",
     "Both are reversed: catecholamines contract the intestinal sphincters and inhibit gland secretion, except for sweat.",
     "",
     "The course says catecholamines inhibit the secretions of all glands, gastric, salivary and pancreatic among them. Only sweat secretion persists."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-adrenal-medulla/11.webp",
      "lec": "Adrenal medulla hormones",
      "n": 11
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/12.webp",
      "lec": "Adrenal medulla hormones",
      "n": 12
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
    "answer": 2
   }
  ],
  "source": {
   "t": "Ogilvie Syndrome Revealing a Pheochromocytoma: A Rare Intersection of Two Entities",
   "j": "Boukhal Z et al. Cureus, 2026",
   "pub": "Cureus, 2026",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12925637/"
  },
  "dx": "Pheochromocytoma of the left adrenal revealed by Ogilvie syndrome, an acute colonic pseudo obstruction. She died of an uncontrolled hypertensive crisis while awaiting surgery."
 },
 {
  "id": "biochem-v-n-micturition-normetanephrine",
  "subject": "biochem",
  "lecs": [
   "biochem-adrenal-medulla"
  ],
  "title": "Headaches every time she passes urine",
  "stem": "A 46-year-old woman has had headaches, nausea, an oppressive feeling in the chest and breathlessness during urination for 10 years, sometimes with sweating. At home her systolic pressure is about 119 to 147 mmHg before urinating and 171 to 215 mmHg after. Her spot urine normetanephrine is 509 ng/mg Cr (under 291), while her metanephrine is 87 ng/mg Cr (under 200). Imaging shows a 15 × 11 mm mass in the wall of her bladder.",
  "qs": [
   {
    "q": "Which enzyme, acting on which hormone, forms the metabolite that is raised in her urine?",
    "options": [
     "COMT, methylating adrenaline",
     "MAO, deaminating noradrenaline",
     "MAO, deaminating adrenaline",
     "COMT, methylating noradrenaline"
    ],
    "why": "COMT, which acts in 70% of cases, degrades circulating catecholamines into methoxylated derivatives: adrenaline into metanephrine and noradrenaline into normetanephrine. Her raised normetanephrine with a normal metanephrine shows a tumour secreting noradrenaline. The course notes that 10% of pheochromocytomas lie outside the adrenal medulla, and hers was a paraganglioma in the bladder wall, which released its catecholamines as she urinated, beyond the course.",
    "notes": [
     "COMT turns adrenaline into metanephrine, which is normal in her urine. Her raised metabolite is normetanephrine.",
     "MAO deaminates noradrenaline, mainly in the nerve endings, and its products end up as VMA and MHPG, not normetanephrine.",
     "MAO mainly degrades noradrenaline in the nerve endings, and its products end up as VMA and MHPG. Her raised normetanephrine is a methoxylated derivative made by COMT from noradrenaline.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-adrenal-medulla/14.webp",
      "lec": "Adrenal medulla hormones",
      "n": 14
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/15.webp",
      "lec": "Adrenal medulla hormones",
      "n": 15
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/17.webp",
      "lec": "Adrenal medulla hormones",
      "n": 17
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Miction-induced Hypertension Disclosed by Home Blood Pressure Measurement in a Patient with Small Paraganglioma",
   "j": "Teragaki M et al. Internal Medicine, 2020",
   "pub": "Internal Medicine, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7118378"
  },
  "dx": "Paraganglioma in the wall of the urinary bladder, causing hypertension on urination. After a laparoscopic partial cystectomy her hypertension disappeared without medication."
 },
 {
  "id": "biochem-v-n-bladder-first-test",
  "subject": "biochem",
  "lecs": [
   "biochem-adrenal-medulla"
  ],
  "title": "Blood pressure that jumps after urinating",
  "stem": "A 46-year-old woman has had headaches, nausea, an oppressive feeling in the chest and breathlessness during urination for 10 years, sometimes with transient sweating. Other clinics have not reached a diagnosis. Her clinic blood pressure is 156/112 mmHg. At home her systolic pressure is about 119 to 147 mmHg before urinating and 171 to 215 mmHg after, with her symptoms.",
  "qs": [
   {
    "q": "Which first-line biochemical test does the course recommend for the tumour her story suggests?",
    "options": [
     "Plasma metanephrine and normetanephrine",
     "Plasma adrenaline and noradrenaline",
     "Dopamine and VMA in a 24 hour urine",
     "Plasma neuron specific enolase"
    ],
    "why": "Hypertension that surges in attacks with headache and sweating suggests a pheochromocytoma, and the course places 10% of them outside the adrenal medulla. Its first-line test is plasma metanephrine and normetanephrine, with very good diagnostic sensitivity and specificity, because the tumour overproduces these methoxylated metabolites. Hers was a small paraganglioma in the bladder wall.",
    "notes": [
     "",
     "The course measures the methoxylated metabolites, not the catecholamines themselves. In her the plasma catecholamines were normal.",
     "Dopamine and VMA in a 24 hour urine are the first-line tests for neuroblastoma, a tumour of early childhood.",
     "Neuron specific enolase is a tumour marker the course lists among the other tests for neuroblastoma."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-adrenal-medulla/19.webp",
      "lec": "Adrenal medulla hormones",
      "n": 19
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/17.webp",
      "lec": "Adrenal medulla hormones",
      "n": 17
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/14.webp",
      "lec": "Adrenal medulla hormones",
      "n": 14
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Miction-induced Hypertension Disclosed by Home Blood Pressure Measurement in a Patient with Small Paraganglioma",
   "j": "Teragaki M et al. Internal Medicine, 2020",
   "pub": "Internal Medicine, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7118378"
  },
  "dx": "Paraganglioma in the wall of the urinary bladder, causing hypertension on urination. After a laparoscopic partial cystectomy her hypertension disappeared without medication."
 },
 {
  "id": "biochem-v-n-skipped-lunch-sweats",
  "subject": "biochem",
  "lecs": [
   "biochem-adrenal-medulla"
  ],
  "title": "Shaking and sweating before lunch",
  "stem": "A 24-year-old man with type 1 diabetes injects his insulin but skips lunch. An hour later he becomes pale and shaky and is drenched in sweat, his heart pounds and his mouth feels dry. His capillary glucose is low, and he recovers after drinking a sugary juice.",
  "qs": [
   {
    "q": "How does the course classify the stimulus that released his catecholamines?",
    "options": [
     "A reflex stimulus, like low blood pressure",
     "A central stimulus, like a low body temperature",
     "An intercentral stimulus, like pain or emotion",
     "A hormonal stimulus, like a rise in ACTH"
    ],
    "why": "The course lists hypoglycaemia, with hypothermia, as a central stimulus of the sympathetic pathway to the adrenal medulla. The catecholamines then speed the heart and inhibit the secretion of the glands, which dries the mouth, while sweat secretion persists, as in fear. The course also gives them a small effect on glycaemia, through muscle glycogenolysis and inhibition of insulin secretion, but inhibiting insulin secretion cannot help in type 1 diabetes, where the insulin is injected.",
    "notes": [
     "Reflex stimulation comes from the baroreceptors of the aortic arch and carotid sinuses when blood pressure falls, or from the carotid chemoreceptors in hypoxia or hypercapnia.",
     "",
     "Intercentral stimuli are pain, emotion, stress and muscular exercise. His trigger is a low glucose.",
     "ACTH acts on the enzymes of catecholamine synthesis, stimulating the synthesis of dopa and noradrenaline. The course does not give it as the trigger in hypoglycaemia."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-adrenal-medulla/06.webp",
      "lec": "Adrenal medulla hormones",
      "n": 6
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/12.webp",
      "lec": "Adrenal medulla hormones",
      "n": 12
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/10.webp",
      "lec": "Adrenal medulla hormones",
      "n": 10
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/13.webp",
      "lec": "Adrenal medulla hormones",
      "n": 13
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/07.webp",
      "lec": "Adrenal medulla hormones",
      "n": 7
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
  "teach": true
 },
 {
  "id": "biochem-v-n-thyrotoxic-calcium",
  "subject": "biochem",
  "lecs": [
   "biochem-calcium"
  ],
  "title": "Vomiting, palpitations and a calcium of 3.64",
  "stem": "A 58-year-old woman has had a month of anorexia, nausea, vomiting, palpitations, insomnia, diarrhoea and a 15 kg weight loss. When she is admitted again a week after a first hospital stay, her total calcium is 3.64 mmol/L (2.08 to 2.80) with an albumin of 35.0 g/L, and her phosphate is 1.53 mmol/L (0.90 to 1.34). Her PTH is 7.15 pg/mL (15 to 65) and her 25-hydroxyvitamin D 12.91 ng/mL (20 to 100). Her FT4 is 32.51 pmol/L (10.3 to 22.6), FT3 10.62 pmol/L (3.1 to 6.8) and TSH 0.014 µIU/mL (0.27 to 4.20).",
  "qs": [
   {
    "q": "Which mechanism best explains her high calcium?",
    "options": [
     "Thyroid hormones speed her bone turnover, releasing calcium from bone",
     "Calcitriol increases the intestinal absorption of her dietary calcium",
     "PTH decalcifies her bone and increases her renal tubular calcium reabsorption",
     "Cortisol increases her calcium absorption and her bone mineralisation"
    ],
    "why": "Her low TSH with high FT4 and FT3 is a hyperthyroidism, and her PTH is suppressed, so the calcium is not coming from the parathyroids. The calcium lecture notes that thyroid hormones increase bone turnover, and the authors put her hypercalcaemia down to thyroid hormone stimulating bone turnover and osteoclasts. Her bone density showed osteoporosis at the femoral neck, and her calcium normalised within a day on saline rehydration, calcitonin and furosemide, while methimazole treated the hyperthyroidism.",
    "notes": [
     "",
     "Her 25-hydroxyvitamin D is low, so an excess of calcitriol is not the driver.",
     "Her PTH is low, 7.15 pg/mL. It has been suppressed by the high calcium, so PTH is not driving it.",
     "The course says cortisol does the opposite: it decreases bone mineralisation and calcium absorption."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-calcium/19.webp",
      "lec": "Calcium-phosphate balance",
      "n": 19
     },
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
      "src": "files/slides/biochem-thyroid/36.webp",
      "lec": "Thyroid hormones",
      "n": 36
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Hyperthyroidism-associated hypercalcemic crisis",
   "j": "Chen K et al. Medicine, 2017",
   "pub": "Medicine, 2017",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5287984"
  },
  "dx": "Graves disease with a hyperthyroidism associated hypercalcaemic crisis and osteoporosis, with TSH receptor antibodies of 37.01 IU/L. Parathyroid adenoma, cancer and myeloma were excluded."
 },
 {
  "id": "biochem-v-n-infant-humerus",
  "subject": "biochem",
  "lecs": [
   "biochem-calcium"
  ],
  "title": "A baby who would not move his arm",
  "stem": "An 11-week-old boy, born at 36.3 weeks and exclusively breastfed without vitamin D supplements, is brought in because he does not move his right arm when crying. X-ray shows a spiral fracture of the right distal humerus. His calcium is 10 mg/dL (8.3 to 10.3), phosphate 5.1 mg/dL (4.5 to 6.7), alkaline phosphatase 595 U/L (70 to 350) and PTH 120 pg/mL (15 to 75). His 25-hydroxyvitamin D is below 13 ng/mL (above 20.0) and his 1,25-dihydroxyvitamin D 13 pg/mL (15 to 75).",
  "qs": [
   {
    "q": "Why is his blood calcium still normal despite his vitamin D deficiency?",
    "options": [
     "His raised PTH draws calcium out of bone and holds it back in the kidney",
     "His low calcitriol lets the kidney retain calcium it would otherwise lose",
     "His gut has switched to passive absorption, which needs no vitamin D",
     "Calcitonin from his thyroid fixes calcium in bone and keeps blood levels steady"
    ],
    "why": "Without vitamin D his calcitriol is low, so the active intestinal absorption of calcium falls. The parathyroids answer with more PTH, which is hypercalcaemic: it decalcifies bone and increases renal tubular reabsorption, holding blood calcium in range at the expense of the skeleton. His weakened humerus broke, and he was diagnosed with nutritional rickets. His results normalised on vitamin D.",
    "notes": [
     "",
     "Calcitriol increases renal tubular reabsorption of calcium, so a low calcitriol makes the kidney keep less calcium, not more.",
     "The course says passive transport takes over only when intake reaches about 600 mg a day. In deficiency it is the active, vitamin D dependent route that is lacking.",
     "Calcitonin fixes calcium on bone, a hypocalcaemic action, so it would lower blood calcium, not hold it up."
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
      "src": "files/slides/biochem-calcium/07.webp",
      "lec": "Calcium-phosphate balance",
      "n": 7
     },
     {
      "src": "files/slides/biochem-calcium/18.webp",
      "lec": "Calcium-phosphate balance",
      "n": 18
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Spiral Fracture in Young Infant Causing a Diagnostic Dilemma: Nutritional Rickets versus Child Abuse",
   "j": "Kaushal S et al. Case Reports in Pediatrics, 2017",
   "pub": "Case Reports in Pediatrics, 2017",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5625808"
  },
  "dx": "Nutritional rickets from maternal and infant vitamin D deficiency, revealed by a spiral fracture of the humerus. Child abuse was ruled out, the fracture healed and his results normalised 15 weeks after presentation on vitamin D."
 },
 {
  "id": "biochem-v-n-cushing-vertebrae",
  "subject": "biochem",
  "lecs": [
   "biochem-calcium",
   "biochem-steroids"
  ],
  "title": "Broken vertebrae at thirty-six",
  "stem": "A 36-year-old man has had 5 months of progressive weakness of his shoulders and thighs, and his blood pressure is 145/90. His ACTH is 222 pg/mL (reference up to 46), and brain MRI shows a 30 × 12 mm sellar mass. A lumbosacral MRI shows loss of height of several lumbar vertebral bodies, most marked at L3, suggesting fractures at several levels, with wasting of the paraspinal muscles.",
  "qs": [
   {
    "q": "Which effect of his hormone excess best explains these vertebral fractures?",
    "options": [
     "Calcitriol increases the resorption of old bone",
     "Cortisol lowers bone mineralisation and calcium absorption",
     "Parathyroid hormone decalcifies bone to raise blood calcium",
     "Thyroid hormones speed bone turnover and calcium release"
    ],
    "why": "A high ACTH with a sellar mass is Cushing disease, an ACTH secreting pituitary adenoma driving the adrenal cortex to make excess cortisol. The calcium lecture notes that cortisol, although not one of the hormones regulating the calcium phosphate balance, decreases bone mineralisation and calcium absorption, and the steroid lecture lists bone degradation among its roles. Weakened vertebrae then fracture.",
    "notes": [
     "Calcitriol does increase the resorption of old bone, but it also increases new bone mineralisation, and his disorder is a cortisol excess driven by ACTH.",
     "",
     "PTH does release calcium from bone, but nothing points to a parathyroid disorder. His pituitary mass and high ACTH point to cortisol excess.",
     "The course does give thyroid hormones this action on bone, but his excess hormone is ACTH from a pituitary mass, which drives cortisol."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-calcium/19.webp",
      "lec": "Calcium-phosphate balance",
      "n": 19
     },
     {
      "src": "files/slides/biochem-steroids/42.webp",
      "lec": "Steroid hormones",
      "n": 42
     },
     {
      "src": "files/slides/biochem-steroids/62.webp",
      "lec": "Steroid hormones",
      "n": 62
     },
     {
      "src": "files/slides/biochem-calcium/16.webp",
      "lec": "Calcium-phosphate balance",
      "n": 16
     },
     {
      "src": "files/slides/biochem-calcium/18.webp",
      "lec": "Calcium-phosphate balance",
      "n": 18
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Proximal muscle weakness as the sole manifestation of Cushing's disease, misdiagnosed as dermatomyositis: a case report",
   "j": "Jeddi M, Shams M. Journal of Medical Case Reports, 2022",
   "pub": "the Journal of Medical Case Reports, 2022",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9773494/"
  },
  "dx": "Cushing disease from an ACTH producing pituitary adenoma, presenting only with proximal muscle weakness and first misdiagnosed as dermatomyositis. After a second pituitary operation he walked unaided."
 },
 {
  "id": "biochem-v-n-mauriac-growth",
  "subject": "biochem",
  "lecs": [
   "biochem-insulin"
  ],
  "title": "Short, with a large liver, at fourteen",
  "stem": "A 14-year-old girl has had type 1 diabetes since the age of 4, with erratic insulin doses and 14 admissions for ketoacidosis over 4.5 years. She is short, with a height z-score of -2.16, and her liver is palpable 5 cm below the costal margin. Her HbA1c is 14.2% and her glucose 345 mg/dL (60 to 100), with an AST of 145 U/L (5 to 34) and an ALT of 152 U/L (0 to 55).",
  "qs": [
   {
    "q": "Which lack of insulin action best explains her poor growth?",
    "options": [
     "Less lipolysis in fat tissue, leaving fatty acids locked in store",
     "Less glycogenesis in the liver, starving the growth plates of fuel",
     "Less uptake of amino acids by muscle, and less protein anabolism",
     "Less gluconeogenesis in the liver, leaving amino acids unused"
    ],
    "why": "The course says insulin has longer term effects on growth, and that it stimulates the muscle uptake of amino acids and protein anabolism while inhibiting protein catabolism and the conversion of amino acids into glucose. Years of insulin deficiency, shown by her HbA1c of 14.2%, leave too little protein building for growth. Her growth failure with a large liver is Mauriac syndrome, whose liver enlargement is beyond the course, as is the low IGF-1 that also slows growth in this syndrome.",
    "notes": [
     "Insulin inhibits lipolysis, so its lack increases lipolysis. That fuels ketoacidosis, not a failure of growth.",
     "Insulin activates glycogenesis, so its lack does reduce it, but glycogen is not what builds tissue. Of the insulin actions in the course, the protein ones, amino acid uptake and protein anabolism, are the ones that build tissue.",
     "",
     "Insulin inhibits gluconeogenesis from amino acids, so its lack increases it, using up the amino acids that growth needs."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-insulin/03.webp",
      "lec": "Insulin",
      "n": 3
     },
     {
      "src": "files/slides/biochem-insulin/12.webp",
      "lec": "Insulin",
      "n": 12
     },
     {
      "src": "files/slides/biochem-insulin/11.webp",
      "lec": "Insulin",
      "n": 11
     },
     {
      "src": "files/slides/biochem-insulin/10.webp",
      "lec": "Insulin",
      "n": 10
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "A Case of Mauriac Syndrome: A Teenage Girl With Poorly Controlled Diabetes",
   "j": "Kleint A et al. Cureus, 2024",
   "pub": "Cureus, 2024",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11329190/"
  },
  "dx": "Mauriac syndrome, growth failure and hepatomegaly from chronically poorly controlled type 1 diabetes. On a hybrid closed loop system her HbA1c fell to 8.7%, her liver enzymes normalised and her height percentile rose."
 },
 {
  "id": "biochem-v-n-proinsulin-tumour",
  "subject": "biochem",
  "lecs": [
   "biochem-insulin"
  ],
  "title": "Confused two hours after meals",
  "stem": "A 69-year-old man has had 2 years of blurred vision, confusion and sweating 2 to 3 hours after meals, with home glucose readings of 30 to 55 mg/dL that improve with juice. During a 21 hour fast his glucose falls to 47 mg/dL, with an insulin of 6 µIU/mL (2 to 21), a C-peptide of 2.0 ng/mL (1.1 to 4.4) and a proinsulin of 20.8 pmol/L, above its reference range. Sulfonylureas are not detected, and CT shows a 1.6 cm lesion in the body of his pancreas.",
  "qs": [
   {
    "q": "What is proinsulin, the molecule his tumour releases in excess?",
    "options": [
     "A precursor whose A chain is cut away, leaving insulin joined to C peptide",
     "A precursor secreted intact, then cleaved into insulin and C peptide in blood",
     "The first product of translation, which is later cut down to the stored form",
     "The stored precursor that beta cells cleave into insulin and C peptide"
    ],
    "why": "The course describes pro-insulin as the molecule with three linked chains, A, B and C, folded with disulphide bridges and stored in the secretory granules of the beta cell. When the cell is stimulated, a proteinase cleaves it to release the C peptide, and insulin and C peptide are secreted together. That his tumour released much of its hormone before this cleavage is beyond the course.",
    "notes": [
     "Pro-insulin has three linked chains, A, B and C. The proteinase releases the C part, the C peptide, and the A and B chains remain as insulin.",
     "The course says a proteinase cleaves pro-insulin inside the stimulated beta cell, and insulin and C peptide are then secreted together. The cleavage happens before secretion, not in the blood.",
     "The first product of translation is pre-pro-insulin, which is then transformed into pro-insulin, the folded molecule with chains A, B and C.",
     ""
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
      "src": "files/slides/biochem-insulin/05.webp",
      "lec": "Insulin",
      "n": 5
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Metastatic Insulinoma Presenting With Postprandial Hypoglycemia",
   "j": "Maher MD et al. AACE Clinical Case Reports, 2022",
   "pub": "AACE Clinical Case Reports, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9363506"
  },
  "dx": "A proinsulin secreting, low grade neuroendocrine tumour of the pancreas with lymph node metastases, presenting with hypoglycaemia after meals. A distal pancreatectomy ended his hypoglycaemia."
 },
 {
  "id": "biochem-v-n-vodka-triglycerides",
  "subject": "biochem",
  "lecs": [
   "biochem-lipids"
  ],
  "title": "Pain and vomiting after a heavy meal",
  "stem": "A 37-year-old man with heavy alcohol use has had about six hours of diffuse abdominal pain and persistent vomiting, beginning a few hours after a heavy meal. His serum is extremely lipaemic, with triglycerides of 4800 mg/dl and cholesterol of 1009 mg/dl. His serum amylase is 380 mg/dl, and CT confirms acute pancreatitis.",
  "qs": [
   {
    "q": "Alcohol is one source of his triglycerides. According to the course, where are triglycerides made from alcohol, and in which particles do they leave?",
    "options": [
     "In the intestine, leaving in VLDL",
     "In the liver, leaving in chylomicrons",
     "In the intestine, leaving in chylomicrons",
     "In the liver, leaving in VLDL"
    ],
    "why": "The course gives triglycerides two origins: exogenous, from food, carried from the intestine in chylomicrons, and endogenous, synthesised from sugars or alcohol via acetyl CoA, mainly by the liver, which exports them in VLDL. His heavy meal and heavy drinking loaded both routes, and his very high triglycerides gave the extremely lipaemic serum. The authors call alcohol the secondary releasing factor, acting on a pre-existing lipid abnormality.",
    "notes": [
     "VLDL are mainly synthesised by the liver with triglycerides of endogenous origin, not by the intestine.",
     "Chylomicrons are assembled by the enterocyte from dietary lipids after a meal. The liver exports its triglycerides in VLDL.",
     "Chylomicrons carry the triglycerides of his heavy meal, which are exogenous. Triglycerides made from alcohol are endogenous and built by the liver.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-lipids/06.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 6
     },
     {
      "src": "files/slides/biochem-lipids/14.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 14
     },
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
      "src": "files/slides/biochem-lipids/25.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 25
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Lipemic serum in hyperlipidemic pancreatitis",
   "j": "Michalakis K et al. Cases Journal, 2009",
   "pub": "Cases Journal, 2009",
   "u": "https://casesjournal.biomedcentral.com/articles/10.1186/1757-1626-2-198"
  },
  "dx": "Acute pancreatitis from severe hypertriglyceridaemia, with alcohol as the releasing factor on a pre-existing lipid abnormality. He was treated with plasmapheresis, insulin, fenofibrate and atorvastatin, and left after five days with triglycerides of 420 mg/dl."
 },
 {
  "id": "biochem-v-n-girl-tsh-110-lipids",
  "subject": "biochem",
  "lecs": [
   "biochem-lipids"
  ],
  "title": "Weight that diet would not shift",
  "stem": "A 9.5-year-old girl has progressive obesity that has not responded to supervised dieting. She is 119 cm tall, a height z-score of -2, and weighs 42 kg. Her cholesterol is 225 mg/dL and her triglycerides 160 mg/dL. Her T4 is 2.7 µg/dL (4.7 to 12) and her TSH 110 mIU/mL (0.3 to 5), with anti-TPO antibodies of 998 (under 34).",
  "qs": [
   {
    "q": "How should her lipid disorder be classified, and what should be done first?",
    "options": [
     "A type IIa familial hypercholesterolaemia, so start an LDL lowering drug",
     "A secondary hyperlipoproteinaemia, so treat her thyroid and recheck",
     "A doubtful result, so repeat the lipid profile after a 12 hour fast first",
     "A primary hyperlipoproteinaemia, so screen her family for the same disorder"
    ],
    "why": "Her very high TSH with a low T4 and high anti-TPO antibodies is a primary hypothyroidism, here an autoimmune thyroiditis, and the tutorial shows hypothyroidism with high cholesterol. The course classifies hyperlipoproteinaemias as primary, of genetic origin, or secondary, induced by a disease or a drug, so hers is secondary and its cause must be treated first.",
    "notes": [
     "Type IIa is a primary, genetic hypercholesterolaemia. Her moderate rise comes with a profound hypothyroidism, which must be treated first.",
     "",
     "Fasting mainly affects triglycerides, and repeating the profile would not change the classification of a rise that comes with a hypothyroidism this marked.",
     "A primary hyperlipoproteinaemia is genetic. Hers comes with a disease that changes lipids, a profound hypothyroidism, which makes it secondary."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-lipids/29.webp",
      "lec": "Exploration of a lipid anomaly",
      "n": 29
     },
     {
      "src": "files/slides/biochem-tutorial-2/02.webp",
      "lec": "Tutorial 2: thyroid hormones",
      "n": 2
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
     },
     {
      "src": "files/slides/biochem-preanalytical/35.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 35
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Delayed Diagnosis of Hypothyroidism in Children: Report of 3 Cases",
   "j": "Ghaemi N et al. Iranian Red Crescent Medical Journal, 2015",
   "pub": "the Iranian Red Crescent Medical Journal, 2015",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4698140"
  },
  "dx": "Autoimmune hypothyroidism with high anti-TPO antibodies, diagnosed late at 9.5 years with obesity and short stature, and treated with levothyroxine. She is the second of three girls in the report."
 },
 {
  "id": "biochem-v-n-thalassaemia-amenorrhoea",
  "subject": "biochem",
  "lecs": [
   "biochem-iron"
  ],
  "title": "No periods for three years",
  "stem": "A 26-year-old woman with beta thalassaemia major, treated with regular transfusions and a splenectomy at age 8, has had no periods for 3 years. Her skin is hyperpigmented. Her LH is 0.75 µIU/mL and FSH 1.39 µIU/mL, both low, with an estradiol below 10 pg/mL, and her LH and FSH rise only slightly after LHRH stimulation. Her serum iron is 239 µg/dL, transferrin saturation 66.4% and ferritin 887 ng/mL.",
  "qs": [
   {
    "q": "Where has her reproductive axis failed, and why?",
    "options": [
     "In her ovaries, loaded with iron, which no longer answer LH and FSH",
     "In her pituitary, loaded with iron, which makes little LH and FSH",
     "In her hypothalamus, loaded with iron, which makes too little GnRH",
     "In her adrenal cortex, whose androgens suppress her LH and FSH"
    ],
    "why": "Low LH and FSH with a low estradiol place the failure centrally, and beyond the course, the subnormal response to LHRH places it in the pituitary itself. The course lists gonadal insufficiency of pituitary origin among the effects of iron overload, and her transfusions bring iron her body cannot excrete, raising her transferrin saturation to 66.4%, above the 45% threshold. Her pituitary MRI showed a low signal consistent with iron deposition.",
    "notes": [
     "Ovarian failure would remove the negative feedback of estrogens, and LH and FSH would be high. Hers are low.",
     "",
     "The course names gonadal insufficiency of pituitary origin among the effects of iron overload. Beyond the course, a pituitary that still worked would usually answer an injection of LHRH, and hers rose only slightly. Her MRI showed iron in the pituitary.",
     "The course says androstenedione exerts no feedback on the pituitary, and nothing points to an excess of adrenal androgens."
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
      "src": "files/slides/biochem-steroids/55.webp",
      "lec": "Steroid hormones",
      "n": 55
     },
     {
      "src": "files/slides/biochem-steroids/57.webp",
      "lec": "Steroid hormones",
      "n": 57
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "A Rare Presentation of Transfusional Hemochromatosis: Hypogonadotropic Hypogonadism",
   "j": "Ucler R et al. Case Reports in Endocrinology, 2015",
   "pub": "Case Reports in Endocrinology, 2015",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4523672"
  },
  "dx": "Isolated gonadotropin deficiency from iron deposition in the pituitary, due to transfusional haemochromatosis in beta thalassaemia major. She was given estrogen and progesterone replacement, on top of the iron chelation she was already taking."
 },
 {
  "id": "biochem-v-n-leukaemia-pao2",
  "subject": "biochem",
  "lecs": [
   "biochem-acid-base",
   "biochem-preanalytical"
  ],
  "title": "A ruptured spleen and a low PaO2",
  "stem": "A 40-year-old man with chronic myeloid leukaemia, who has not been taking his imatinib, has an emergency operation for a spontaneous rupture of his spleen. His white cell count is 485,000/mm³. In intensive care, while he is intubated, his pulse oximeter reads 95 to 100%, but an arterial blood gas shows a PaO2 of 51 mmHg with an SaO2 of 84%.",
  "qs": [
   {
    "q": "How does the course require an arterial blood gas sample like his to be taken and transported?",
    "options": [
     "A capped EDTA tube, kept at 37°C to avoid temperature changes",
     "A sealed heparinised syringe, kept at 37°C to avoid temperature changes",
     "A capped EDTA tube, carried on ice to the laboratory",
     "A sealed heparinised syringe, carried on ice to the laboratory"
    ],
    "why": "His oximeter shows a normal saturation while the gas shows a low PaO2, and with 485,000 white cells per mm³ the gas is suspect. The course demands strict anaerobic conditions for a blood gas: a single-use heparinised syringe, hermetically sealed, rapid transport with the sample kept on ice, and analysis within 1 hour. Beyond the course, a huge number of white cells keeps consuming oxygen in the syringe before analysis, the leukocyte larceny the authors suspected, and cold slows this consumption, much as blood cells consume glucose in a delayed tube.",
    "notes": [
     "Both are off: the course uses a sealed heparinised syringe, not an EDTA tube, and carries it on ice, not at 37°C.",
     "The course asks for the patient's temperature to be taken into account, but the sample itself is carried rapidly on ice, not kept warm.",
     "The course takes a blood gas in a single-use heparinised syringe, sealed airtight, not in an EDTA tube.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-acid-base/21.webp",
      "lec": "Acid-base balance",
      "n": 21
     },
     {
      "src": "files/slides/biochem-acid-base/23.webp",
      "lec": "Acid-base balance",
      "n": 23
     },
     {
      "src": "files/slides/biochem-preanalytical/54.webp",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 54
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Pseudohypoxemia From Leukocyte Larceny in a Patient With Chronic Myelogenous Leukemia",
   "j": "Mirzai S et al. Cureus, 2022",
   "pub": "Cureus, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8856637/"
  },
  "dx": "Pseudohypoxaemia, a falsely low PaO2 on arterial blood gases, attributed to leukocyte larceny from extreme leukocytosis in chronic myeloid leukaemia, with a normal saturation on pulse oximetry. He was extubated uneventfully, and imatinib was restarted with hydroxyurea."
 },
 {
  "id": "biochem-v-n-purging-gas",
  "subject": "biochem",
  "lecs": [
   "biochem-acid-base"
  ],
  "title": "A pH of 7.5 in a very thin woman",
  "stem": "A 26-year-old woman with anorexia nervosa and a BMI of 13.5 kg/m² has a history of laxative and diuretic abuse and of vomiting. During her admission a venous blood gas shows a pH of 7.5, a bicarbonate of 35.1 and a base excess of 11. Her urine chloride is very low.",
  "qs": [
   {
    "q": "How does the course classify her gas, and how should her breathing respond?",
    "options": [
     "A metabolic acidosis, with hyperventilation lowering pCO2",
     "A metabolic alkalosis, with hypoventilation raising pCO2",
     "A metabolic alkalosis, with hyperventilation lowering pCO2",
     "A respiratory alkalosis, with the kidney excreting bicarbonate"
    ],
    "why": "A pH above 7.42 with a bicarbonate above 26 mmol/L is a metabolic alkalosis on the course table, here from purging with losses of acid and chloride. The course explains that the rise in HCO3- and pH depresses the respiratory centres, causing alveolar hypoventilation with a rise in CO2, which brings the pH back toward normal. The kidney also excretes HCO3- once it exceeds 28 mmol/L.",
    "notes": [
     "Her pH of 7.5 is above 7.42, an alkalosis, not an acidosis.",
     "",
     "Hyperventilation lowers pCO2 and would push the pH higher still. The course says a metabolic alkalosis depresses the respiratory centres, giving hypoventilation.",
     "A respiratory alkalosis starts with a low pCO2 and a falling bicarbonate. Hers starts with a high bicarbonate, above 26 mmol/L, which is metabolic."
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
      "src": "files/slides/biochem-acid-base/15.webp",
      "lec": "Acid-base balance",
      "n": 15
     },
     {
      "src": "files/slides/biochem-water/26.webp",
      "lec": "Hydro-electrolytic balance",
      "n": 26
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Diagnostic and treatment dilemmas of persistent chronic hypokalaemia in a patient with anorexia nervosa: a case report",
   "j": "Mohee K et al. Journal of Medical Case Reports, 2014",
   "pub": "the Journal of Medical Case Reports, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4159968"
  },
  "dx": "Chronic hypokalaemia with metabolic alkalosis from purging in anorexia nervosa of the binge eating and purging type. She left hospital with a normal potassium after supplements, refeeding and psychotherapy."
 }
]);
