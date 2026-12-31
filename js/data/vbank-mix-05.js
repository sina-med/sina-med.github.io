/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "mix05-hoarse-irregular-pulse",
  "subject": "anat3",
  "lecs": [
   "anat3-thyroid",
   "semio-cv-onsite"
  ],
  "title": "Six months of a hoarse voice",
  "stem": "A 60-year-old woman with no known illness has had progressive hoarseness for 6 months. Her pulse is irregular at 82 bpm and her blood pressure is 103/82 mmHg, and a loud mid diastolic murmur is heard. Nasendoscopy shows a paralysed left vocal cord. Echocardiography shows severe mitral stenosis.",
  "qs": [
   {
    "q": "Which pair best explains how her heart disease reached her voice?",
    "options": [
     "An enlarged left ventricle pressing on a nerve that loops under the aortic arch",
     "An enlarged left atrium pressing on a nerve that loops under the aortic arch",
     "An enlarged left atrium pressing on a nerve that loops under the left subclavian artery",
     "An enlarged left ventricle pressing on a nerve that loops under the left subclavian artery"
    ],
    "why": "From the cardiovascular onsite semiology slides: in mitral stenosis the narrow valve holds blood back in the left atrium, which enlarges, while the left ventricle behind it is not the chamber that dilates. From the thyroid anatomy lecture: the left inferior laryngeal nerve arises from the vagus below the aortic arch and has a mediastinal course between the arch and the trachea before it climbs in the oesotracheal angle. A large left atrium can stretch this nerve in the mediastinum, which paralyses the left cord. The name Ortner syndrome is beyond the course.",
    "notes": [
     "The nerve half is right, but the mitral stenosis slide shows the enlarged chamber above the narrow valve, the left atrium.",
     "",
     "The atrium half is right, but the thyroid lecture has the right nerve, not the left, arising at the subclavian artery. The left nerve loops under the aortic arch.",
     "The narrow mitral valve enlarges the left atrium, and the left nerve loops under the aortic arch. The subclavian loop belongs to the right nerve."
    ],
    "slides": [
     {
      "src": "files/slides/semio-cv-onsite/21.webp",
      "lec": "Cardiovascular on site revision",
      "n": 21
     },
     {
      "src": "files/slides/semio-cv-onsite/22.webp",
      "lec": "Cardiovascular on site revision",
      "n": 22
     },
     {
      "src": "files/slides/anat3-thyroid/32.webp",
      "lec": "Anatomy of the thyroid gland",
      "n": 32
     },
     {
      "src": "files/slides/anat3-thyroid/31.webp",
      "lec": "Anatomy of the thyroid gland",
      "n": 31
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Lessons of the month: A forgotten classic: Delayed diagnosis of mitral stenosis presenting initially as Ortner's syndrome",
   "j": "Shariff REFR et al. Clinical Medicine, 2020",
   "pub": "Clinical Medicine, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7687342"
  },
  "dx": "Ortner syndrome: left vocal cord palsy from severe rheumatic mitral stenosis with an enlarged left atrium and atrial fibrillation. She had a mitral valve replacement."
 },
 {
  "id": "mix05-marker-hard-nodes",
  "subject": "anat3",
  "lecs": [
   "anat3-thyroid",
   "semio-endo-thyroid"
  ],
  "title": "A neck lump and a changed voice",
  "stem": "A 65-year-old woman has had hoarseness and a painless, progressively enlarging neck swelling for four months, and has lost 20 kg over six months. She has a painless, solid 2 by 2 cm mass on the left side of the neck that moves with swallowing, and hard, painless left cervical lymph nodes. Her thyroid function tests are normal. A fine needle biopsy of the thyroid mass suggests a cancer.",
  "qs": [
   {
    "q": "The thyroid semiology lecture adds one tumour marker to the hormone tests in this work-up. Which cells make that marker, and what does it do to blood calcium?",
    "options": [
     "Follicular cells, and it lowers blood calcium by blocking bone demineralisation",
     "Follicular cells, and it raises blood calcium by speeding bone resorption",
     "C cells, and it raises blood calcium by speeding bone resorption",
     "C cells, and it lowers blood calcium by blocking bone demineralisation"
    ],
    "why": "From the thyroid semiology lecture: the diagnostic algorithm for thyroid cancer adds tumour markers, calcitonin, to the thyroid hormone tests, before the fine needle biopsy and histology. From the thyroid anatomy lecture: calcitonin is secreted by the C cells, is a hypocalcaemic hormone and inhibits bone demineralisation, while the follicular cells make the thyroid hormones, which act by accelerating bone resorption. Her very high calcitonin pointed to a medullary carcinoma, a name beyond the course.",
    "notes": [
     "The follicular cells make the thyroid hormones, not the marker. Calcitonin comes from the C cells.",
     "This describes the follicular cells and their thyroid hormones. The marker the semiology lecture names is calcitonin, from the C cells, which lowers calcium.",
     "The anatomy lecture calls calcitonin a hypocalcaemic hormone. Raising calcium through bone resorption is the action it gives the thyroid hormones.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-thyroid/57.webp",
      "lec": "Thyroid semiology",
      "n": 57
     },
     {
      "src": "files/slides/anat3-thyroid/45.webp",
      "lec": "Anatomy of the thyroid gland",
      "n": 45
     },
     {
      "src": "files/slides/anat3-thyroid/44.webp",
      "lec": "Anatomy of the thyroid gland",
      "n": 44
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "When Diarrhea Tells a Deeper Story: A Curious Case of Metastatic Medullary Thyroid Carcinoma",
   "j": "Shrestha M et al. Cureus, 2025",
   "pub": "Cureus, 2025",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12282676"
  },
  "dx": "Sporadic metastatic medullary thyroid carcinoma with serum calcitonin above 2000 pg/ml and chronic secretory diarrhoea."
 },
 {
  "id": "mix05-cords-fixed-together",
  "subject": "anat3",
  "lecs": [
   "anat3-larynx",
   "semio-resp-symptoms"
  ],
  "title": "Noisy breathing and drowsiness at 85",
  "stem": "An 85-year-old woman with rheumatoid arthritis treated with methotrexate arrives with tachypnoea, stridor and drowsiness. A blood gas shows hypercapnic respiratory failure. Nasendoscopy shows both vocal cords fixed in adduction with a glottic gap of about 3 mm, and paradoxical breathing. The cords do not move because joints between the laryngeal cartilages are fixed by her arthritis.",
  "qs": [
   {
    "q": "Which pair fits: the breathing pattern the respiratory semiology lecture links to an obstruction at this level, and the joints that are fixed?",
    "options": [
     "Inspiratory dyspnoea, and the joints between the thyroid lower horns and the cricoid",
     "Expiratory dyspnoea, and the joints between the thyroid lower horns and the cricoid",
     "Expiratory dyspnoea, and the joints between each arytenoid base and the cricoid lamina",
     "Inspiratory dyspnoea, and the joints between each arytenoid base and the cricoid lamina"
    ],
    "why": "From the respiratory symptoms lecture: inspiratory dyspnoea marks a high, laryngotracheal obstruction, while expiratory dyspnoea marks a low obstruction such as asthma. From the larynx lecture: the crico-arytenoid joints unite the base of each arytenoid with the upper edge of the cricoid lamina, and their rotatory movement abducts or adducts the vocal cords. Fixed crico-arytenoid joints hold the cords together, so air cannot get in. The crico-thyroid joint only tilts the cricoid to tense the cords.",
    "notes": [
     "The breathing half is right, but the larynx lecture gives the crico-thyroid joint the job of tensing the cords. Opening and closing them is done at the crico-arytenoid joints.",
     "The lecture links a laryngeal block to inspiratory dyspnoea, and the crico-thyroid joint tenses the cords rather than opening them.",
     "The joints are right, but the respiratory lecture links expiratory dyspnoea to a low obstruction such as asthma. A laryngeal block gives inspiratory dyspnoea.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-resp-symptoms/75.webp",
      "lec": "Respiratory clinical symptoms",
      "n": 75
     },
     {
      "src": "files/slides/anat3-larynx/25.webp",
      "lec": "Anatomy of the larynx",
      "n": 25
     },
     {
      "src": "files/slides/anat3-larynx/26.webp",
      "lec": "Anatomy of the larynx",
      "n": 26
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Bilateral Vocal Cord Palsy Secondary to Rheumatoid Arthritis",
   "j": "Hyland LD et al. Cureus, 2024",
   "pub": "Cureus, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10851048"
  },
  "dx": "Bilateral vocal cord immobility from rheumatoid crico-arytenoid joint fixation, with hypercapnic respiratory failure. She declined tracheostomy and died under palliative care."
 },
 {
  "id": "mix05-granulation-on-cord",
  "subject": "anat3",
  "lecs": [
   "anat3-larynx",
   "semio-gi-gerd"
  ],
  "title": "A sore throat that kept coming back",
  "stem": "A 34-year-old man who does not smoke has had hoarseness, a sore throat and acid reflux for two months. He regularly eats spicy food, cream cakes and carbonated drinks. Laryngoscopy shows a mass on the vocal process of the left arytenoid cartilage. Biopsy shows a mucosal ulcer with inflammatory granulation tissue.",
  "qs": [
   {
    "q": "Which symptoms does the GERD lecture list his hoarseness with, and from which part of the arytenoid does the process bearing the mass project?",
    "options": [
     "Listed with globus and dental erosions, from the lateral angle of the base",
     "Listed with dysphagia and odynophagia, from the lateral angle of the base",
     "Listed with globus and dental erosions, from the anterior angle of the base",
     "Listed with dysphagia and odynophagia, from the anterior angle of the base"
    ],
    "why": "From the GERD lecture: hoarseness or chronic dysphonia is listed with dental erosions, laryngitis and the globus sensation among the extra-digestive ENT and oral manifestations, while dysphagia, odynophagia, bleeding, iron deficiency anaemia, weight loss and vomiting are the alarm signs that require endoscopy. From the larynx lecture: the anterior angle of the arytenoid base is extended by the vocal process, which gives insertion to the vocal ligament, while the lateral angle carries the muscular process for the crico-arytenoid muscles. Reflux acid reaching the back of the glottis is thought to keep such a granuloma going, which is beyond the course.",
    "notes": [
     "The GERD list is right, but the lateral angle carries the muscular process, where the posterior and lateral crico-arytenoid muscles insert. The vocal process extends the anterior angle.",
     "Hoarseness sits with globus and dental erosions among the extra-digestive manifestations, not with the alarm signs, and the lateral angle bears the muscular process.",
     "",
     "The anatomy is right, but dysphagia and odynophagia are alarm signs. The GERD lecture lists hoarseness with globus and dental erosions among the extra-digestive ENT manifestations."
    ],
    "slides": [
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
      "src": "files/slides/anat3-larynx/22.webp",
      "lec": "Anatomy of the larynx",
      "n": 22
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Laryngopharyngeal reflux disease management for recurrent laryngeal contact granuloma: A case report",
   "j": "Li K et al. World Journal of Clinical Cases, 2021",
   "pub": "World Journal of Clinical Cases, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7953387"
  },
  "dx": "Recurrent contact granuloma of the left vocal process driven by laryngopharyngeal reflux, which healed only after long acid suppression with prokinetic and lifestyle treatment."
 },
 {
  "id": "mix05-fields-lost-outside",
  "subject": "anat3",
  "lecs": [
   "anat3-eye-innervation",
   "semio-endo-pituitary"
  ],
  "title": "Tired, sleepy and missing the edges",
  "stem": "A 22-year-old man has fatigue, daytime somnolence and joint pain. His lower jaw has protruded more over 4 years, and his shoe and hand size have increased over recent months. Visual field testing shows a large loss of the temporal half of the field in each eye. Light from the temporal half of a visual field falls on the nasal half of that eye's retina. MRI shows an extensive tumour of 4.7 by 2.9 by 2.2 cm arising from the sella turcica.",
  "qs": [
   {
    "q": "Which pair is right: the direction in which the adenoma has spread to cause this loss, and the optic tract that the lost fibres of the right eye were heading for?",
    "options": [
     "Upward above the sella, and the lost right eye fibres were heading for the right optic tract",
     "Sideways into the cavernous sinuses, and the lost right eye fibres were heading for the left optic tract",
     "Sideways into the cavernous sinuses, and the lost right eye fibres were heading for the right optic tract",
     "Upward above the sella, and the lost right eye fibres were heading for the left optic tract"
    ],
    "why": "From the pituitary semiology lecture: the optic chiasm lies above the pituitary and the cavernous sinuses lie on both sides of it, and suprasellar extension of the adenoma compresses the optic chiasm and gives bitemporal visual loss. From the eye innervation lecture: in the optic chiasm the nasal retinal fibres cross to the contralateral optic tract, while the temporal retinal fibres stay in the ipsilateral tract. As the stem says, the lost temporal fields are seen by the nasal retinas, so the lost fibres are the crossing nasal fibres, and those of the right eye were heading for the left optic tract.",
    "notes": [
     "The spread is right, but the eye innervation lecture has the nasal retinal fibres cross in the chiasm to the contralateral optic tract. The right eye's nasal fibres go to the left tract.",
     "The tract is right, but the pituitary lecture puts the optic chiasm above the gland and the cavernous sinuses at its sides. Suprasellar extension is what compresses the chiasm.",
     "The chiasm lies above the gland, so the spread was upward, and the crossing nasal fibres of the right eye join the left optic tract, not the right one.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-pituitary/04.webp",
      "lec": "Pituitary semiology",
      "n": 4
     },
     {
      "src": "files/slides/semio-endo-pituitary/24.webp",
      "lec": "Pituitary semiology",
      "n": 24
     },
     {
      "src": "files/slides/anat3-eye-innervation/33.webp",
      "lec": "Motor and sensory innervation of the eye and its appendages",
      "n": 33
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Mandibular prognathism caused by acromegaly – a surgical orthodontic case",
   "j": "Gosau M et al. Head & Face Medicine, 2009",
   "pub": "Head & Face Medicine, 2009",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2741435"
  },
  "dx": "Acromegaly from a growth hormone producing pituitary macroadenoma with suprasellar growth, hyperprolactinaemia and gonadotropin deficiency, removed by trans-sphenoidal surgery."
 },
 {
  "id": "mix05-crowded-apex",
  "subject": "anat3",
  "lecs": [
   "anat3-orbit",
   "semio-endo-thyroid"
  ],
  "title": "Twenty years of bulging eyes",
  "stem": "A 74-year-old man had hyperthyroidism treated with thyroid surgery and later radioiodine. His eyes have bulged for about 20 years. He now has severe conjunctival swelling, pain behind the eyes and on looking up and down, and eye movements severely restricted in all directions. Proptosis is 32 mm on the right and 30 mm on the left, and best corrected acuity is hand movements on the right and 0.3 on the left. CT shows enlarged extraocular muscles, most of all the medial and inferior recti, crowding the orbital apex. TSH receptor antibodies are above 40 IU/L, anti-TPO antibodies 511.5 IU/mL and anti-thyroglobulin antibodies 433.1 IU/mL.",
  "qs": [
   {
    "q": "Which antibody does the thyroid semiology lecture call highly specific for his disease, and which bones form the orbital wall along which his enlarged medial rectus lies?",
    "options": [
     "The TSH receptor antibodies, and the ethmoid, the lacrimal and the body of the sphenoid",
     "The anti-thyroperoxidase antibodies, and the ethmoid, the lacrimal and the nasal bones",
     "The anti-thyroperoxidase antibodies, and the ethmoid, the lacrimal and the body of the sphenoid",
     "The TSH receptor antibodies, and the ethmoid, the lacrimal and the nasal bones"
    ],
    "why": "From the thyroid semiology lecture: positive TSH receptor antibodies are highly specific to Graves disease, whose ophthalmopathy inflames the orbital muscles and retro-orbital fat and can lower visual acuity through optic neuropathy. Anti-TPO antibodies are listed among the tests for autoimmune hypothyroidism. From the orbit lecture: seven bones form the orbit, the sphenoid, frontal, ethmoid, zygomatic, lacrimal, maxilla and palatine, and the medial wall is made of the body of the sphenoid, the orbital plate of the ethmoid and the lacrimal bone. The nasal bone lies in front of the orbit and is not one of its seven bones. His swollen medial rectus runs back along this medial wall to the crowded apex.",
    "notes": [
     "",
     "The lecture names TSH receptor antibodies as specific to Graves disease, and the medial wall is formed by the ethmoid, the lacrimal and the body of the sphenoid.",
     "The bones are right, but the lecture names the TSH receptor antibodies as highly specific to Graves disease. Anti-TPO antibodies appear among the tests for autoimmune hypothyroidism.",
     "The antibody is right, but the nasal bone is not one of the seven orbital bones in the orbit lecture. The medial wall is the ethmoid, the lacrimal and the body of the sphenoid."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-thyroid/32.webp",
      "lec": "Thyroid semiology",
      "n": 32
     },
     {
      "src": "files/slides/semio-endo-thyroid/29.webp",
      "lec": "Thyroid semiology",
      "n": 29
     },
     {
      "src": "files/slides/semio-endo-thyroid/45.webp",
      "lec": "Thyroid semiology",
      "n": 45
     },
     {
      "src": "files/slides/anat3-orbit/07.webp",
      "lec": "The orbit: osteology and myology",
      "n": 7
     },
     {
      "src": "files/slides/anat3-orbit/05.webp",
      "lec": "The orbit: osteology and myology",
      "n": 5
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Orbital radiotherapy plus three-wall orbital decompression in a patient with rare ocular manifestations of thyroid eye disease: case report",
   "j": "Zhang S et al. BMC Endocrine Disorders, 2018",
   "pub": "BMC Endocrine Disorders, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5802057"
  },
  "dx": "Severe active thyroid eye disease with apical crowding and optic nerve compression, treated with orbital radiotherapy and three-wall orbital decompression."
 },
 {
  "id": "mix05-lid-drops-before-chemo",
  "subject": "anat3",
  "lecs": [
   "anat3-pns",
   "semio-resp-syndromes"
  ],
  "title": "A drooping lid before chemotherapy",
  "stem": "A 56-year-old woman who smoked until a year ago has a central small cell lung cancer. Before her first chemotherapy she notices that her right upper eyelid droops, without fluctuation during the day or worsening on effort. Her right pupil is small with a weak light reaction, and she has no double vision. Chest CT shows the central mass compressing the superior vena cava.",
  "qs": [
   {
    "q": "Which pair is right: whether the respiratory semiology lecture would call her picture Pancoast and Tobias syndrome, and where the preganglionic neurons of the damaged eye supply lie?",
    "options": [
     "Yes, ptosis and miosis with lung cancer complete it, and the lateral horn from T1 to L2",
     "No, that also needs an apical tumour with bone lysis, and the lateral horn from T1 to L2",
     "Yes, ptosis and miosis with lung cancer complete it, and the lateral horn from S2 to S4",
     "No, that also needs an apical tumour with bone lysis, and the lateral horn from S2 to S4"
    ],
    "why": "From the respiratory syndromes lecture: cervical sympathetic damage gives Horner syndrome, a neurological sign of the mediastinal syndromes, and only Horner syndrome plus an apical tumour plus bone lysis makes Pancoast and Tobias syndrome. Her tumour is central. From the peripheral nervous system lecture: Horner syndrome is a lesion of the sympathetic pathway, whose preganglionic neurons lie in the lateral horn of spinal segments T1 to L2. The sacral S2 to S4 segments are parasympathetic. How the compressed vena cava damaged her sympathetic supply is beyond the course.",
    "notes": [
     "The level is right, but the lecture defines Pancoast and Tobias syndrome as Horner syndrome with an apical tumour and bone lysis. Her tumour is central.",
     "",
     "The lecture also requires an apical tumour with bone lysis, and S2 to S4 is the parasympathetic sacral outflow, not the sympathetic one.",
     "The answer on the syndrome is right, but S2 to S4 is the sacral parasympathetic outflow. The sympathetic preganglionic neurons sit in the lateral horn from T1 to L2."
    ],
    "slides": [
     {
      "src": "files/slides/semio-resp-syndromes/71.webp",
      "lec": "Thoracic syndromes",
      "n": 71
     },
     {
      "src": "files/slides/semio-resp-syndromes/72.webp",
      "lec": "Thoracic syndromes",
      "n": 72
     },
     {
      "src": "files/slides/anat3-pns/42.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 42
     },
     {
      "src": "files/slides/anat3-pns/44.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 44
     },
     {
      "src": "files/slides/anat3-pns/48.webp",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 48
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Incomplete Unilateral Horner's Syndrome Due to Superior Vena Cava Compression Syndrome Caused by Small Cell Lung Carcinoma",
   "j": "Finsterer J. Cureus, 2024",
   "pub": "Cureus, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11452020"
  },
  "dx": "Incomplete right Horner syndrome attributed to superior vena cava compression syndrome from a central small cell lung carcinoma."
 },
 {
  "id": "mix05-eye-then-arm",
  "subject": "anat3",
  "lecs": [
   "anat3-cerebrum",
   "semio-cv-intro"
  ],
  "title": "A blind eye, then a weak arm",
  "stem": "A 69-year-old woman with hypertension and hyperlipidaemia has two days of blurring and thick yellow discharge from the left eye, which now has no light perception. She has malaise, fever and one day of vomiting, and her pulse is 105. Fundoscopy shows punctate intraretinal haemorrhages with central whitening. While she waits for an echocardiogram she develops new weakness of the right arm, and CT shows a haemorrhage in the left frontal lobe.",
  "qs": [
   {
    "q": "Which pair is right: what the cardiovascular semiology lecture calls her retinal lesions, and which other function the cerebrum lecture places in the damaged lobe?",
    "options": [
     "Janeway lesions, a classic sign of infective endocarditis, and speaking and writing",
     "Roth spots, a classic sign of infective endocarditis, and understanding language",
     "Roth spots, a classic sign of infective endocarditis, and speaking and writing",
     "Janeway lesions, a classic sign of infective endocarditis, and understanding language"
    ],
    "why": "From the cardiovascular introduction: Roth spots are seen on the retina with an ophthalmoscope as a red ring around a white centre, a classic sign of infective endocarditis, while Janeway lesions are small, red, painless lesions of the hands and feet. From the cerebrum lecture: the frontal lobe holds the motor strip and speech, speaking and writing in Broca area, while understanding language belongs to Wernicke area in the temporal lobe. The left hemisphere is dominant for language in about 92 percent of people. A left frontal lesion that weakens the right arm also threatens her speech output.",
    "notes": [
     "The brain half is right, but the lecture places Janeway lesions on the hands and feet. Lesions seen on the retina are Roth spots.",
     "The eye half is right, but the cerebrum lecture puts understanding language in Wernicke area of the temporal lobe. The frontal lobe holds speaking and writing.",
     "",
     "Janeway lesions are on the hands and feet, and understanding language belongs to the temporal lobe, not the frontal lobe."
    ],
    "slides": [
     {
      "src": "files/slides/semio-cv-intro/10.webp",
      "lec": "Cardiovascular semiology: introduction",
      "n": 10
     },
     {
      "src": "files/slides/semio-cv-intro/15.webp",
      "lec": "Cardiovascular semiology: introduction",
      "n": 15
     },
     {
      "src": "files/slides/anat3-cerebrum/54.webp",
      "lec": "Anatomy of the cerebrum",
      "n": 54
     },
     {
      "src": "files/slides/anat3-cerebrum/52.webp",
      "lec": "Anatomy of the cerebrum",
      "n": 52
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Endophthalmitis and Mycotic Aneurysm: The Only Clues to Underlying Endocarditis",
   "j": "Carmelli G et al. Clinical Practice Cases in Emergency Medicine, 2018",
   "pub": "Clinical Practice Cases in Emergency Medicine, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5965132"
  },
  "dx": "Infective endocarditis revealed by endogenous endophthalmitis and a ruptured mycotic aneurysm of the left middle cerebral artery with left frontal haemorrhage."
 },
 {
  "id": "mix05-letters-not-sentences",
  "subject": "anat3",
  "lecs": [
   "anat3-blood-supply-cns",
   "semio-cv-arrhythmia"
  ],
  "title": "Letters but no sentences",
  "stem": "A 66-year-old right-handed woman suddenly cannot read. She recognises single letters and can write sentences, but she cannot read printed text or even what she has just written, and she has no other focal symptoms. An ECG shows new atrial fibrillation, and CT shows a hypoattenuating area in the medial part of the left temporal lobe.",
  "qs": [
   {
    "q": "Which pair best explains the infarct: the arm of Virchow triad that the arrhythmia lecture links to this rhythm, and the artery that carried the clot to its target?",
    "options": [
     "Abnormal blood flow, with stagnation in the left atrial appendage, and the posterior cerebral artery",
     "Hypercoagulability, an increased tendency of the blood itself to clot, and the posterior cerebral artery",
     "Abnormal blood flow, with stagnation in the left atrial appendage, and the middle cerebral artery",
     "Hypercoagulability, an increased tendency of the blood itself to clot, and the middle cerebral artery"
    ],
    "why": "From the arrhythmia lecture: Virchow triad lists endothelial injury, abnormal blood flow with stasis or turbulence, and hypercoagulability, and in atrial fibrillation blood stagnates in the left atrial appendage, where clots form that may lead to embolic stroke. From the blood supply lecture: the posterior cerebral artery supplies the occipital lobe, the visual cortex, and the inferior temporal lobe, while the middle cerebral artery supplies the lateral surface with the face, arm and speech areas. Her infarct lies in the medial temporal lobe, away from the lateral surface that the middle cerebral artery supplies, so of the arteries on the slide only the posterior cerebral artery, with its inferior temporal and occipital territory, fits. That its territory includes the medial temporal lobe, and why this site abolishes reading but spares writing, are beyond the course.",
    "notes": [
     "",
     "The artery is right, but the arrhythmia lecture links atrial fibrillation to stagnant blood in the left atrial appendage, the abnormal flow arm of the triad.",
     "The source is right, but the blood supply lecture gives the middle cerebral artery the lateral surface of the hemisphere. The medial temporal lobe lies in the posterior cerebral artery territory.",
     "The lecture links the clot to stasis in the left atrial appendage, and the middle cerebral artery supplies the lateral surface, not the medial temporal lobe."
    ],
    "slides": [
     {
      "src": "files/slides/semio-cv-arrhythmia/20.webp",
      "lec": "Arrhythmias",
      "n": 20
     },
     {
      "src": "files/slides/semio-cv-arrhythmia/23.webp",
      "lec": "Arrhythmias",
      "n": 23
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/40.webp",
      "lec": "Blood supply of the central nervous system",
      "n": 40
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "I Can See Letters but Cannot Read Sentences: A Case of Pure Alexia Without Agraphia Due to Left Posterior Cerebral Artery Infarction",
   "j": "Gnieber KO et al. Cureus, 2025",
   "pub": "Cureus, 2025",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12427140"
  },
  "dx": "Pure alexia without agraphia from a probably cardioembolic left posterior cerebral artery infarct in the medial posterior temporal lobe, with new atrial fibrillation."
 },
 {
  "id": "mix05-sixteen-litres",
  "subject": "anat3",
  "lecs": [
   "anat3-diencephalon",
   "semio-endo-pituitary"
  ],
  "title": "Sixteen litres a day",
  "stem": "A 22-year-old man has two months of thirst and urinary frequency, voiding 10 to 15 times a day, four of them at night. His glucose is 75 mg/dL, HbA1c 4.9% and sodium 142 mmol/L, his urine specific gravity is below 1.005, and his 24 hour urine volume is 16 litres. MRI shows a thickened pituitary stalk of 4.2 mm and no posterior pituitary bright spot.",
  "qs": [
   {
    "q": "Which pair fits: the disorder on the pituitary semiology differential diagnosis slide, and the part of the diencephalon from which the thickened stalk runs down?",
    "options": [
     "Arginine vasopressin resistance, from a hypothalamus forming the floor of the third ventricle",
     "Arginine vasopressin deficiency, from a hypothalamus forming the floor of the third ventricle",
     "Arginine vasopressin deficiency, from a hypothalamus forming the floor of the fourth ventricle",
     "Arginine vasopressin resistance, from a hypothalamus forming the floor of the fourth ventricle"
    ],
    "why": "From the pituitary semiology lecture: the differential diagnosis slide draws arginine vasopressin deficiency as a hypothalamic pituitary disruption that lowers vasopressin release, with polyuria and then thirst, while in arginine vasopressin resistance the hormone is released but acts poorly in the kidneys. His lesion sits on the pituitary stalk, which fits deficiency. From the diencephalon lecture: the hypothalamus lies below the thalamus, makes up the floor of the third ventricle, controls thirst and ends in the infundibulum, the tubular connection to the pituitary. The thickened stalk is that infundibulum.",
    "notes": [
     "The anatomy is right, but the differential diagnosis slide places the fault of vasopressin resistance in the kidneys. A lesion of the hypothalamus and stalk fits deficiency.",
     "",
     "The disorder is right, but the diencephalon lecture has the hypothalamus making up the floor of the third ventricle, not of the fourth.",
     "A stalk lesion fits vasopressin deficiency, a hypothalamic pituitary disruption, and the hypothalamus forms the floor of the third ventricle, not the fourth."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-pituitary/35.webp",
      "lec": "Pituitary semiology",
      "n": 35
     },
     {
      "src": "files/slides/semio-endo-pituitary/34.webp",
      "lec": "Pituitary semiology",
      "n": 34
     },
     {
      "src": "files/slides/anat3-diencephalon/16.webp",
      "lec": "Anatomy of the diencephalon",
      "n": 16
     },
     {
      "src": "files/slides/anat3-diencephalon/18.webp",
      "lec": "Anatomy of the diencephalon",
      "n": 18
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "A Case of Central Diabetes Insipidus in a Patient With a Pineal Mass Suspected to Be a Germinoma: A Case Report",
   "j": "Hussain A et al. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10611980"
  },
  "dx": "Central diabetes insipidus with a thickened pituitary stalk, later explained by a pineal region mass thought to be a germinoma."
 },
 {
  "id": "mix05-swollen-cheeks-years",
  "subject": "anat3",
  "lecs": [
   "anat3-oral-cavity",
   "semio-gi-vomiting"
  ],
  "title": "Six years of swollen cheeks",
  "stem": "A 32-year-old woman has had bulimia nervosa for 14 years. For about 6 years she has had soft, painless swelling of both sides of the face in front of the ears, with saliva still draining normally. Her teeth show several caries and multiple restorations. CT shows two large glands, 8.6 by 6.1 by 6.9 cm on the left and 8.1 by 6.6 by 7.1 cm on the right, with no mass or stone.",
  "qs": [
   {
    "q": "Which pair fits: the secretion and duct of the enlarged glands, and the disturbance the vomiting lecture lists as a complication of her purging?",
    "options": [
     "Mixed glands whose duct runs in the mouth floor, and hyperkalaemia with metabolic acidosis",
     "Mixed glands whose duct runs in the mouth floor, and hypokalaemia with metabolic alkalosis",
     "Serous glands with a duct crossing the masseter, and hypokalaemia with metabolic alkalosis",
     "Serous glands with a duct crossing the masseter, and hyperkalaemia with metabolic acidosis"
    ],
    "why": "From the oral cavity lecture: the parotid lies in front of the external ear, is a serous gland, and its duct crosses the masseter to open on the buccal mucosa. The submandibular gland is mixed and its duct runs forward in the floor of the mouth. From the vomiting lecture: bulimia is listed among the eating disorder causes, and the complications of vomiting are dehydration and electrolyte disorders, hypokalaemia, hyponatraemia and metabolic alkalosis. Why repeated vomiting enlarges the parotids is beyond the course.",
    "notes": [
     "The swelling in front of the ears is parotid, a serous gland, and vomiting causes hypokalaemia with metabolic alkalosis.",
     "The complication is right, but glands in front of the ears are the parotids, which the lecture calls serous, with a duct crossing the masseter.",
     "",
     "The gland is right, but the vomiting lecture lists hypokalaemia and metabolic alkalosis as complications, not a high potassium with acidosis."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-oral-cavity/25.webp",
      "lec": "Oral cavity proper, tongue and palate",
      "n": 25
     },
     {
      "src": "files/slides/anat3-oral-cavity/26.webp",
      "lec": "Oral cavity proper, tongue and palate",
      "n": 26
     },
     {
      "src": "files/slides/anat3-oral-cavity/31.webp",
      "lec": "Oral cavity proper, tongue and palate",
      "n": 31
     },
     {
      "src": "files/slides/semio-gi-vomiting/29.webp",
      "lec": "Nausea and vomiting",
      "n": 29
     },
     {
      "src": "files/slides/semio-gi-vomiting/26.webp",
      "lec": "Nausea and vomiting",
      "n": 26
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Bilateral Parotid Sialadenosis Associated with Long-Standing Bulimia: A Case Report and Literature Review",
   "j": "Garcia Garcia B et al. Journal of Maxillofacial and Oral Surgery, 2018",
   "pub": "Journal of Maxillofacial and Oral Surgery, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5878158"
  },
  "dx": "Bilateral parotid sialadenosis from long-standing bulimia, treated by bilateral superficial parotidectomy after pilocarpine failed."
 },
 {
  "id": "mix05-ten-years-of-pills",
  "subject": "anat3",
  "lecs": [
   "anat3-pharynx",
   "semio-gi-dysphagia"
  ],
  "title": "Ten years of trouble with pills",
  "stem": "A 36-year-old woman has had progressive difficulty swallowing solid food and pills for 10 years, with frequent choking. She has cheilitis and a beefy red tongue that burns. She has iron deficiency anaemia, with an MCV of 51.6 fL and a ferritin of 1 ng/mL. Endoscopy finds a stenosis at the junction of the pharynx and the oesophagus, needing serial dilations.",
  "qs": [
   {
    "q": "Which pair fits: what the dysphagia lecture says about the urgency of her referral, and the level of the junction where the narrowing lies?",
    "options": [
     "Urgent, because iron deficiency anaemia is a red flag, at the lower border of the cricoid and C6",
     "Not urgent, because her dysphagia is slowly progressive and she is under 50, at the lower border of the cricoid and C6",
     "Urgent, because iron deficiency anaemia is a red flag, at the level of the hyoid bone and C3",
     "Not urgent, because her dysphagia is slowly progressive and she is under 50, at the level of the hyoid bone and C3"
    ],
    "why": "From the dysphagia lecture: the red flags for urgent referral include age over 50, rapid progression, weight loss over 5 kg, iron deficiency anaemia and a history of caustic ingestion, reflux or radiation. One red flag is enough, even with slow progression. From the pharynx lecture: the pharynx is continuous with the oesophagus at the lower border of the cricoid cartilage in front and the lower border of the C6 vertebra behind. Her severe iron deficiency is the red flag, and the narrowing sits at the pharyngo-oesophageal junction.",
    "notes": [
     "",
     "The level is right, but the red flag list also includes iron deficiency anaemia, so her slow course and young age do not make it safe to wait.",
     "The referral half is right, but the pharynx lecture puts the junction at the lower border of the cricoid and C6, lower than the hyoid bone.",
     "Iron deficiency anaemia is a red flag that calls for urgent referral, and the junction lies at the cricoid and C6."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-dysphagia/20.webp",
      "lec": "Dysphagia",
      "n": 20
     },
     {
      "src": "files/slides/anat3-pharynx/10.webp",
      "lec": "Anatomy of the pharynx",
      "n": 10
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Plummer-Vinson Syndrome in a Pakistani Woman: A Case Report",
   "j": "Pueringer J et al. Cureus, 2025",
   "pub": "Cureus, 2025",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12136503"
  },
  "dx": "Plummer-Vinson syndrome: a proximal oesophageal web with severe iron deficiency anaemia, glossitis and cheilitis. Dysphagia resolved with dilation and iron."
 }
]);
