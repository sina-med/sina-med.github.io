/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "mix03-pyloric-apnoea",
  "subject": "semio",
  "lecs": [
   "semio-gi-vomiting",
   "physio-renal-acidbase"
  ],
  "title": "Ten days of vomiting at five weeks",
  "stem": "A 5-week-old boy has had 10 days of persistent projectile non-bilious vomiting, then 5 days of constipation and 1 day without urine. He is lethargic, pale and dehydrated, with a 14% weight loss. The epigastrium is full with visible peristalsis. A venous blood gas is drawn.",
  "qs": [
   {
    "q": "Which pH and which PCO2 would you expect on his gas?",
    "options": [
     "A low pH with a high PCO2",
     "A low pH with a low PCO2",
     "A high pH with a high PCO2",
     "A high pH with a low PCO2"
    ],
    "why": "From the vomiting lecture: among the complications of vomiting are hydro electrolytic disorders, with hypokalaemia, hyponatraemia and metabolic alkalosis, as he loses gastric acid. So his pH is high. From the acid base lecture: the curve of alveolar ventilation against arterial pH falls as pH rises, so an alkalotic infant breathes less and retains CO2, and by the Henderson Hasselbalch equation the higher PCO2 brings the pH back down. His gas showed a pH of 7.53, a PCO2 of 9.2 kPa and a bicarbonate of 55, and his hypoventilation went as far as episodes of apnoea.",
    "notes": [
     "Vomiting gives a metabolic alkalosis with a high pH, and the lungs answer it by breathing less, which raises the PCO2.",
     "The vomiting lecture lists metabolic alkalosis, not acidosis, as the acid base complication of vomiting, so his pH is high.",
     "",
     "The ventilation curve falls as pH rises, so an alkalotic infant breathes less and his PCO2 rises. A low PCO2 would need more ventilation."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-vomiting/29.webp",
      "lec": "Nausea and vomiting",
      "n": 29
     },
     {
      "src": "files/slides/physio-renal-acidbase/14.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 14
     },
     {
      "src": "files/slides/physio-renal-acidbase/07.webp",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 7
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Infantile hypertrophic pyloric stenosis (IHPS): it can take away your breath, alertness, wee and poo",
   "j": "Patel RV et al. BMJ Case Reports, 2013",
   "pub": "BMJ Case Reports, 2013",
   "u": "https://casereports.bmj.com/content/2013/bcr-2013-201435.full"
  },
  "dx": "Infantile hypertrophic pyloric stenosis with severe dehydration and metabolic alkalosis, whose respiratory compensation caused apnoea, treated by correction then pyloromyotomy."
 },
 {
  "id": "mix03-swallow-cannot-start",
  "subject": "semio",
  "lecs": [
   "semio-gi-dysphagia",
   "physio-muscle-workshop"
  ],
  "title": "Secretions he cannot clear",
  "stem": "A 78-year-old man has had three weeks of progressive dysphagia, first for solids and then, two days before admission, for liquids as well. He cannot initiate a swallow and he has trouble handling his secretions. He has a hoarse voice, nasal and guttural dysarthria, weakness of the face and tongue, and a bilateral fatigable ptosis. He is found to have myasthenia gravis.",
  "qs": [
   {
    "q": "Which type of dysphagia is this, and what does his disease attack?",
    "options": [
     "Oesophageal dysphagia, with antibodies against the postsynaptic nicotinic ACh receptors",
     "Oropharyngeal dysphagia, with antibodies against presynaptic voltage gated calcium channels",
     "Oropharyngeal dysphagia, with antibodies against the postsynaptic nicotinic ACh receptors",
     "Oesophageal dysphagia, with antibodies against presynaptic voltage gated calcium channels"
    ],
    "why": "From the dysphagia lecture: difficulty initiating swallowing is high, oropharyngeal dysphagia, with neurologic, muscular and ENT causes, and myasthenia gravis is among the neuromuscular causes. Solids before liquids points to an organic oesophageal obstruction only when food sticks behind the sternum. From the muscle workshop: myasthenia gravis is an autoimmune attack on the postsynaptic nicotinic ACh receptors, while Lambert Eaton syndrome targets presynaptic voltage gated calcium channels. His acetylcholine receptor antibodies were high and repetitive nerve stimulation showed a decrement of 14.8 to 28%.",
    "notes": [
     "Oesophageal dysphagia is a sensation of food sticking behind the sternum. Difficulty initiating a swallow is oropharyngeal, even when solids were affected first.",
     "Antibodies against presynaptic calcium channels define Lambert Eaton syndrome. Myasthenia gravis targets the postsynaptic nicotinic ACh receptors.",
     "",
     "His trouble starting a swallow is oropharyngeal, and presynaptic calcium channel antibodies define Lambert Eaton syndrome."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-dysphagia/06.webp",
      "lec": "Dysphagia",
      "n": 6
     },
     {
      "src": "files/slides/semio-gi-dysphagia/19.webp",
      "lec": "Dysphagia",
      "n": 19
     },
     {
      "src": "files/slides/physio-muscle-workshop/36.webp",
      "lec": "Muscle physiology workshop",
      "n": 36
     },
     {
      "src": "files/slides/physio-muscle-2/68.webp",
      "lec": "Muscle physiology, part II",
      "n": 68
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "A Rare Presentation of a Rare Disease: Oropharyngeal Dysphagia as The Main Manifestation of Myasthenia Gravis",
   "j": "Abudalou M et al. Cureus, 2021",
   "pub": "Cureus, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8411993/"
  },
  "dx": "Acetylcholine receptor antibody positive myasthenia gravis presenting mainly as oropharyngeal dysphagia, later with hypercapnic respiratory failure, treated with pyridostigmine, IVIG and prednisone."
 },
 {
  "id": "mix03-hungry-at-dawn",
  "subject": "semio",
  "lecs": [
   "semio-endo-diabetes",
   "physio-stress"
  ],
  "title": "Hungry and shaking at dawn",
  "stem": "A lean 20-year-old man has had three years of increased hunger, tremors, sweating, palpitations, confusion and frequent seizures. The episodes come mostly late at night or early in the morning while fasting, last minutes to hours and settle with meals. During a 48 hour fast his glucose falls to 37 mg/dL with an insulin of 190 pmol/L, and a dextrose injection relieves his symptoms.",
  "qs": [
   {
    "q": "In which group of hypoglycaemic symptoms does the lecture place his hunger, and which adrenal tissue releases the epinephrine of his stress response?",
    "options": [
     "The autonomic group, with epinephrine from the adrenal cortex",
     "The autonomic group, with epinephrine from the adrenal medulla",
     "The neuroglycopenic group, with epinephrine from the adrenal medulla",
     "The neuroglycopenic group, with epinephrine from the adrenal cortex"
    ],
    "why": "From the diabetes lecture: hunger sits with tremor, palpitations, anxiety and sweating in the adrenergic, or autonomic, column, while confusion, convulsions and loss of consciousness are neuroglycopenic. From the stress lecture: the fight or flight response of the sympathetic nervous system and SAM axis releases epinephrine from the adrenal medulla, and raises heart rate and blood glucose. The adrenal cortex makes aldosterone, glucocorticoids and androgens. His insulinoma kept driving his glucose down, so each fast set off this sympathoadrenal alarm. Beyond the course: hunger and sweating are carried mainly by sympathetic nerves, while epinephrine from the medulla adds tremor and palpitations.",
    "notes": [
     "The adrenal cortex makes corticosteroids such as aldosterone and glucocorticoids. Epinephrine comes from the adrenal medulla.",
     "",
     "The lecture lists hunger with the adrenergic, autonomic symptoms. Neuroglycopenic symptoms include confusion, convulsions and loss of consciousness.",
     "Hunger is in the adrenergic, autonomic column, and epinephrine comes from the medulla, not from the cortex, which makes corticosteroids."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-diabetes/37.webp",
      "lec": "Diabetes semiology",
      "n": 37
     },
     {
      "src": "files/slides/physio-stress/15.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 15
     },
     {
      "src": "files/slides/physio-stress/17.webp",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 17
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "A Rare Case of Insulinoma in a Thin, Lean Adult Male: A Case Report",
   "j": "Khan AR et al. Cureus, 2022",
   "pub": "Cureus, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9026231/"
  },
  "dx": "Pancreatic insulinoma causing fasting hypoglycaemia with autonomic and neuroglycopenic symptoms, Whipple triad confirmed during a 48 hour fast."
 },
 {
  "id": "mix03-pickles-and-tan",
  "subject": "semio",
  "lecs": [
   "semio-endo-adrenal",
   "physio-taste-smell"
  ],
  "title": "Pickles and a tan that stayed",
  "stem": "A 15-year-old girl has right pleuritic chest pain and dizziness after several months of anorexia, a 7 kg weight loss, epigastric discomfort and fatigue. Her summer tan has not faded although she has been indoors for a month, she drinks up to 3 L of water a day and she craves salty foods and pickles. Her blood pressure is 90/50 mmHg supine and her tongue is hyperpigmented. Sodium is 133 mmol/L and a random cortisol is below 25 nmol/L.",
  "qs": [
   {
    "q": "Which level of failure fits her, and through which channel does Na+ enter her taste cells to give a salty taste?",
    "options": [
     "Adrenal failure with a high ACTH, and a channel that also admits K+",
     "Adrenal failure with a high ACTH, and a channel that amiloride blocks",
     "Pituitary failure with a low ACTH, and a channel that amiloride blocks",
     "Pituitary failure with a low ACTH, and a channel that also admits K+"
    ],
    "why": "From the adrenal lecture: hyperpigmentation means a high ACTH and therefore a primary adrenal failure, with low cortisol and low aldosterone. A pituitary cause has a low ACTH and no pigmentation. From the taste lecture: Addison disease brings an abnormal appetite for salt, and salty taste comes from Na+ influx through a selective sodium channel that lets in only Li+ and Na+ and is blocked by the diuretic amiloride. Her ACTH stimulation test confirmed a failing adrenal cortex.",
    "notes": [
     "The salt taste channel is selective. It lets in only Li+ and Na+, not K+, and amiloride blocks it.",
     "",
     "Pituitary failure gives a low ACTH and no hyperpigmentation. Her tanned skin and tongue point to a high ACTH from a primary adrenal failure.",
     "Her pigmentation points to a high ACTH from adrenal failure, and the salt taste channel admits only Li+ and Na+."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-adrenal/61.webp",
      "lec": "Adrenal semiology",
      "n": 61
     },
     {
      "src": "files/slides/physio-taste-smell/12.webp",
      "lec": "Taste and olfaction",
      "n": 12
     },
     {
      "src": "files/slides/physio-taste-smell/16.webp",
      "lec": "Taste and olfaction",
      "n": 16
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Her tongue tipped us off",
   "j": "Barnard C, Kanani R, Friedman JN. Canadian Medical Association Journal, 2004",
   "pub": "Canadian Medical Association Journal, 2004",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC514640/"
  },
  "dx": "Primary adrenal insufficiency, Addison's disease, with a flat cortisol response to ACTH stimulation, treated with hydrocortisone and fludrocortisone."
 },
 {
  "id": "mix03-ascites-sodium-105",
  "subject": "semio",
  "lecs": [
   "semio-gi-ascites",
   "physio-renal-onsite"
  ],
  "title": "Bulging flanks after years of beer",
  "stem": "A 47-year-old man with alcoholic cirrhosis, who drinks 8 to 12 beers a day, has three days of shortness of breath, weakness, anorexia and an unsteady gait. He has marked ascites with a fluid wave and bulging flanks, and bilateral pitting oedema above the knees. He is later discharged on spironolactone, an aldosterone antagonist, with furosemide and a low sodium diet.",
  "qs": [
   {
    "q": "Which change in his cirrhosis and which renal cells best explain why his body keeps retaining sodium?",
    "options": [
     "Splanchnic vasoconstriction lowers his effective arterial volume, and his granular cells release renin",
     "Splanchnic vasodilation lowers his effective arterial volume, and his macula densa cells release renin",
     "Splanchnic vasoconstriction lowers his effective arterial volume, and his macula densa cells release renin",
     "Splanchnic vasodilation lowers his effective arterial volume, and his granular cells release renin"
    ],
    "why": "From the ascites lecture: in cirrhosis, portal hypertension brings splanchnic vasodilation and a drop in effective arterial blood volume, with activation of the RAAS and sodium and water retention. From the renal on-site revision: a low blood volume stimulates the renal baroreceptors and the granular cells release renin. The macula densa senses Na+ in the distal tubule and acts on the granular cells, which are the cells that release renin. The angiotensin II and aldosterone that follow retain sodium, which is why spironolactone is part of his treatment.",
    "notes": [
     "The ascites lecture describes splanchnic vasodilation, not vasoconstriction, as the step that drops his effective arterial volume.",
     "The lecture has renin released by the granular cells. The macula densa senses Na+ in the distal tubule and acts on them, it does not release renin itself.",
     "Portal hypertension dilates the splanchnic vessels, and renin comes from the granular cells, not from the macula densa.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-ascites/09.webp",
      "lec": "Ascites",
      "n": 9
     },
     {
      "src": "files/slides/physio-renal-onsite/20.webp",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 20
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Profound hyponatremia in cirrhosis: a case report",
   "j": "Lindsay A. Cases Journal, 2010",
   "pub": "Cases Journal, 2010",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2851673/"
  },
  "dx": "Alcoholic cirrhosis with tense ascites and profound hyponatraemia, precipitated by left lower lobe pneumonia and binge drinking."
 },
 {
  "id": "mix03-bruises-and-loose-stools",
  "subject": "semio",
  "lecs": [
   "semio-gi-diarrhoea",
   "physio-bioen-lipids"
  ],
  "title": "Nosebleeds after years of loose stools",
  "stem": "A 17-year-old girl has had three months of nosebleeds and leg bruising after minor knocks. She has had frequent diarrhoea since childhood and had operations on her upper gut in infancy and childhood. Her BMI is 16.1 kg/m2, her abdomen is slightly distended and she has no signs of chronic liver disease. Her platelet count is 183 x 10^9/L, but her prothrombin time is 65.5 s with an INR of 6.06.",
  "qs": [
   {
    "q": "Which type of chronic diarrhoea best fits her, and by which route does vitamin K normally reach her circulation?",
    "options": [
     "Exudative diarrhoea, with vitamin K carried into the portal blood with sugars",
     "Exudative diarrhoea, with vitamin K carried into the lymph in chylomicrons",
     "Malabsorption diarrhoea, with vitamin K carried into the lymph in chylomicrons",
     "Malabsorption diarrhoea, with vitamin K carried into the portal blood with sugars"
    ],
    "why": "From the diarrhoea lecture: malabsorption diarrhoea is poor absorption of nutrients or vitamins, with weight loss and other deficiencies, and small intestine disease is among its causes. Exudative diarrhoea is a loss of plasma proteins into the gut. Her low BMI and her clotting defect from lack of vitamin K are deficiencies of the malabsorption kind. From the lipids lecture: the fat soluble vitamins A, D, E and K are absorbed with dietary fat, and fat leaves the small intestine as chylomicrons taken up by the lymph, which drains into the bloodstream. That these vitamins ride inside the chylomicrons is beyond the course, but it follows from those two slides. Her stagnant, dilated small bowel let bacteria overgrow, and a single dose of vitamin K corrected her prothrombin time within hours.",
    "notes": [
     "Her deficiencies point to malabsorption, and vitamin K travels with dietary fat, which enters the lymph as chylomicrons.",
     "Exudative diarrhoea is a loss of plasma proteins, diagnosed by alpha 1 antitrypsin clearance. Weight loss and vitamin deficiency are the deficiencies the lecture links to malabsorption.",
     "",
     "The lecture groups vitamin K with A, D and E as fat soluble, absorbed with dietary fat, and fat enters the lymph as chylomicrons, not the portal blood."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-diarrhoea/17.webp",
      "lec": "Diarrhoea",
      "n": 17
     },
     {
      "src": "files/slides/semio-gi-diarrhoea/19.webp",
      "lec": "Diarrhoea",
      "n": 19
     },
     {
      "src": "files/slides/physio-bioen-lipids/03.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 3
     },
     {
      "src": "files/slides/physio-bioen-lipids/14.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 14
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Small intestinal bacterial overgrowth (SIBO) and vitamin K-responsive coagulopathy: a previously unrecorded association",
   "j": "Oliveira RB et al. BMJ Case Reports, 2018",
   "pub": "BMJ Case Reports, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6011438/"
  },
  "dx": "Small intestinal bacterial overgrowth from a grossly dilated duodenum, with vitamin K responsive coagulopathy and low vitamins A, D and E."
 },
 {
  "id": "mix03-vertigo-after-vaccine",
  "subject": "semio",
  "lecs": [
   "semio-gi-vomiting",
   "physio-vestibular"
  ],
  "title": "Vomiting whenever she moves her head",
  "stem": "A woman in her fifties develops sudden, continuous vertigo that progresses over a day, starting less than 72 hours after a vaccine dose. It is better lying down and goes when she closes her eyes. She has nausea and vomiting, set off by movement. She has horizontal nystagmus to the right, and a head impulse test, a quick turn of the head, is abnormal and brings on marked nausea and vomiting. She has no hearing loss.",
  "qs": [
   {
    "q": "Which receptors sense the head turn that sets off her vomiting, and which sodium disorder does the vomiting lecture list among its complications?",
    "options": [
     "The cristae of the semicircular canals, and hyponatraemia",
     "The maculae of the utricle and saccule, and hypernatraemia",
     "The cristae of the semicircular canals, and hypernatraemia",
     "The maculae of the utricle and saccule, and hyponatraemia"
    ],
    "why": "From the vestibular lecture: the semicircular canals, through the cupula of the crista ampullaris, detect angular acceleration from rotation of the head, while the maculae of the utricle and saccule detect linear acceleration and tilt. A head impulse is a rotation, so it stimulates the canals. From the vomiting lecture: vestibular system disturbances are one of the triggers of the vomiting centre, and the hydro electrolytic complications of vomiting are hypokalaemia, hyponatraemia, metabolic alkalosis and dehydration. Her vestibular neuronitis turned every head movement into a vestibular trigger for vomiting.",
    "notes": [
     "",
     "A turn of the head is a rotation sensed by the cristae, and the lecture lists hyponatraemia as the sodium complication of vomiting.",
     "The vomiting lecture lists hyponatraemia, not hypernatraemia, among the electrolyte complications of vomiting.",
     "The maculae of the utricle and saccule sense linear acceleration and tilt. A quick turn of the head is a rotation, sensed by the cristae of the semicircular canals."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-vomiting/07.webp",
      "lec": "Nausea and vomiting",
      "n": 7
     },
     {
      "src": "files/slides/semio-gi-vomiting/29.webp",
      "lec": "Nausea and vomiting",
      "n": 29
     },
     {
      "src": "files/slides/physio-vestibular/09.webp",
      "lec": "The vestibular system",
      "n": 9
     },
     {
      "src": "files/slides/physio-vestibular/11.webp",
      "lec": "The vestibular system",
      "n": 11
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Vestibular neuronitis after COVID-19 vaccination",
   "j": "Bramer S, Jaffe Y, Sivagnanaratnam A. BMJ Case Reports, 2022",
   "pub": "BMJ Case Reports, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9171170/"
  },
  "dx": "Vestibular neuronitis with an impaired vestibulo ocular reflex and normal brain MRI, starting within 72 hours of a Pfizer BioNTech vaccine dose."
 }
]);
