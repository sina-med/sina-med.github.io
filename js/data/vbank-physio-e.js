/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "physio-v-iodine-goitre",
  "subject": "physio",
  "lecs": [
   "physio-bioen-intro"
  ],
  "title": "A swollen neck on a narrow diet",
  "stem": "A 13-year-old boy with mild autism spectrum disorder eats a very restrictive diet: no fish, seafood, dairy, processed or canned foods, and no iodized table salt. For two months he has had neck swelling and fatigue, sleeping more than 12 hours a day. His goitre is firm and symmetric, with lobes of 8 and 8.5 cm, his TSH is 416 μIU/mL and his free T4 is under 0.1 ng/dL. His 24-hour urine iodine is under 5.0 µg/L.",
  "qs": [
   {
    "q": "The lecture sorts nutrients by the quantity needed and by whether the body can synthesize them. Which of these falls in the same group as the nutrient he is missing on both counts?",
    "options": [
     "Water",
     "Vitamin C",
     "Lipids",
     "Carbohydrates"
    ],
    "why": "Iodine is a mineral, and the lecture lists minerals, with vitamins, as micronutrients that are needed only in small quantities. It also names iodine among the essential nutrients, which cannot be synthesized in the body and must be consumed in the diet. Vitamin C is a vitamin, so a micronutrient, and the lecture names it among the essential vitamins, so it matches iodine on both counts. Cutting out iodized salt, dairy and seafood removed his sources, so the deficiency followed from his diet alone. How a lack of iodine causes goitre and hypothyroidism is beyond the course.",
    "notes": [
     "The lecture lists water among the essential nutrients, but also as a macronutrient, needed in relatively large quantities. The nutrient he lacks is a micronutrient.",
     "",
     "Lipids are macronutrients in the lecture, needed in relatively large quantities, while the nutrient he lacks is a micronutrient.",
     "Carbohydrates are macronutrients in the lecture, needed in relatively large quantities, and the lecture names none of them among the essential nutrients."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-intro/14.webp",
      "lec": "Bioenergetics 1: introduction",
      "n": 14
     },
     {
      "src": "files/slides/physio-bioen-intro/15.webp",
      "lec": "Bioenergetics 1: introduction",
      "n": 15
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Severe Hypothyroidism and Large Goiter due to Iodine Deficiency in an Adolescent Male in the United States: A Case Report and Review of the Literature",
   "j": "Moore CE et al. Case Reports in Endocrinology, 2022",
   "pub": "Case Reports in Endocrinology, 2022",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9646315/"
  },
  "dx": "Severe hypothyroidism with a large goitre from dietary iodine deficiency. On levothyroxine and iodine supplements his thyroid tests were normal at one month, and levothyroxine was then stopped. How iodine deficiency causes goitre is beyond the course."
 },
 {
  "id": "physio-v-cassava-alcohol",
  "subject": "physio",
  "lecs": [
   "physio-bioen-intro"
  ],
  "title": "Cassava and alcohol for months",
  "stem": "A 69-year-old woman with alcohol use disorder drinks about 50 to 60 g of alcohol a day, and for the last 3 to 4 months her diet has been almost entirely cassava root meal. She has had two months of progressive disorientation and disorganized speech, and 14 days of watery diarrhoea. A symmetrical scaly, hyperpigmented rash covers her sun-exposed skin. Her BMI is 16.26 kg/m2 and her albumin 1.7 g/dL.",
  "qs": [
   {
    "q": "According to the lecture, why did this diet leave her deficient?",
    "options": [
     "Alcohol gives nutrients but little usable energy, and her starch was digested to fructose her cells cannot use",
     "Alcohol gives nutrients but little usable energy, and a single starchy food lacks essential nutrients",
     "Alcohol gives energy but few nutrients, and a single starchy food lacks essential nutrients",
     "Alcohol gives energy but few nutrients, and her starch was digested to fructose her cells cannot use"
    ],
    "why": "The lecture calls alcohol empty calories: it provides energy, 7 kcal per gram, but few nutrients. Good nutrition requires a variety of foods that meet the body's needs for essential protein, lipids, vitamins and minerals, which a diet of cassava root meal alone cannot do. Her rash on sun-exposed skin, diarrhoea and confusion are the picture of pellagra, a lack of the vitamin niacin, which is beyond the course.",
    "notes": [
     "The lecture gives alcohol 7 kcal per gram but few nutrients, not the reverse. And starch is a polymer of glucose, and all carbohydrate digestion ultimately generates glucose, not unusable fructose.",
     "The lecture gives alcohol 7 kcal per gram, so it does supply energy, but few nutrients. The second half is right: one food cannot meet the needs for essential protein, lipids, vitamins and minerals.",
     "",
     "The first half is right, but starch is a polymer of glucose, and the lecture says all carbohydrate digestion ultimately generates glucose. Any fructose is converted to glucose by the small intestine and liver."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-intro/19.webp",
      "lec": "Bioenergetics 1: introduction",
      "n": 19
     },
     {
      "src": "files/slides/physio-bioen-intro/20.webp",
      "lec": "Bioenergetics 1: introduction",
      "n": 20
     },
     {
      "src": "files/slides/physio-bioen-intro/07.webp",
      "lec": "Bioenergetics 1: introduction",
      "n": 7
     },
     {
      "src": "files/slides/physio-bioen-regulation/06.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 6
     },
     {
      "src": "files/slides/physio-bioen-regulation/08.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 8
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Hidden Hunger: A Pellagra Case Report",
   "j": "Pinheiro H et al. Cureus, 2021",
   "pub": "Cureus, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8152714"
  },
  "dx": "Pellagra, a deficiency of niacin, in a woman with alcohol use disorder whose diet was almost only cassava root meal. She recovered fully on nicotinamide and a high-protein diet. The skin, gut and brain signs of pellagra are beyond the course."
 },
 {
  "id": "physio-v-graves-heat",
  "subject": "physio",
  "lecs": [
   "physio-bioen-intro"
  ],
  "title": "Losing weight and always too warm",
  "stem": "A 21-year-old woman with no medical history has lost about seven pounds over 6 months. She reports palpitations, heat intolerance and increased sweating, and her neck is enlarged. She is tachycardic. Her TSH is below 0.006 IU/mL, her free T4 4.02 ng/dL and her free T3 19.7 pg/mL.",
  "qs": [
   {
    "q": "Her excess thyroid hormone speeds up her metabolism. Which balance of reactions best explains both her weight loss and her heat intolerance?",
    "options": [
     "Catabolism outpaces anabolism, and catabolic reactions are endergonic",
     "Catabolism outpaces anabolism, and catabolic reactions are exergonic",
     "Anabolism outpaces catabolism, and anabolic reactions are endergonic",
     "Anabolism outpaces catabolism, and anabolic reactions are exergonic"
    ],
    "why": "Catabolism breaks larger molecules into smaller ones and is exergonic: it releases energy and liberates heat. Anabolism builds larger molecules and is endergonic, consuming energy. When catabolism outpaces anabolism, body stores are broken down, so she loses weight, and the extra energy released as heat fits her heat intolerance and sweating. How thyroid hormones raise the metabolic rate is beyond the course.",
    "notes": [
     "Catabolism is the right side of the balance, but catabolic reactions are exergonic and exothermic: they release energy and liberate heat.",
     "",
     "Anabolic reactions are indeed endergonic, but anabolism builds larger molecules, which would not make her lose weight.",
     "Anabolic reactions are endergonic, not exergonic, and if anabolism outpaced catabolism she would be building molecules and gaining weight."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-intro/03.webp",
      "lec": "Bioenergetics 1: introduction",
      "n": 3
     },
     {
      "src": "files/slides/physio-bioen-intro/04.webp",
      "lec": "Bioenergetics 1: introduction",
      "n": 4
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Autoimmune switch from hyperthyroidism to hypothyroidism in Graves' disease",
   "j": "Padmanaban P, Jain R. BMJ Case Reports, 2020",
   "pub": "BMJ Case Reports, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7640471"
  },
  "dx": "Graves' disease with hyperthyroidism. She stopped methimazole on her own after about 3 months and was hypothyroid about a year after diagnosis. The switch from hyper to hypothyroidism is beyond the course."
 },
 {
  "id": "physio-v-gierke-liver",
  "subject": "physio",
  "lecs": [
   "physio-bioen-regulation"
  ],
  "title": "A baby with a swollen belly",
  "stem": "A seven-month-old girl, born of a consanguineous marriage, has had four months of progressive abdominal distention, vomiting and lethargy. Her liver is massive and firm, with a span of 14 cm, and her spleen and kidneys are not palpable. Her blood glucose is low, with high lactate, hyperlipidemia and hyperuricemia. A liver biopsy shows enlarged hepatocytes with clear cytoplasm containing glycogen and lipid vacuoles.",
  "qs": [
   {
    "q": "Her liver is full of glycogen, yet her blood glucose is low. Which enzyme is most likely missing, and why does its loss cause both findings?",
    "options": [
     "Hexokinase, so glucose cannot be phosphorylated and built into glycogen in her liver cells after meals",
     "Glucose 6-phosphatase, so glucose made from glycogen cannot be released from the liver into the blood",
     "A gluconeogenesis enzyme acting on lactic acid, so no new glucose is made from lactate between meals",
     "Lipoprotein lipase, so triglycerides stay in her blood and her liver burns fat in place of glucose"
    ],
    "why": "On the slide of glucose storage and use, glycogenolysis turns glycogen back into glucose 6-phosphate, and only glucose 6-phosphatase, found in liver, kidney and intestinal cells, removes the phosphate so free glucose can leave the cell. Phosphorylated compounds cannot pass through the membrane, so without the enzyme glucose 6-phosphate stays inside. Glycogen therefore piles up in the liver while blood glucose falls between meals. Why lactate, lipids and uric acid also rise is beyond the course.",
    "notes": [
     "Hexokinase, present in all cells, traps glucose as glucose 6-phosphate. Losing it would stop glycogen forming, not make it pile up.",
     "",
     "That could lower her glucose and raise her lactate, but it would not trap glycogen in her liver. Her glycogen is made but cannot leave as glucose.",
     "Lipoprotein lipase removes lipids from chylomicrons. It plays no part in releasing glucose from liver glycogen."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-regulation/40.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 40
     },
     {
      "src": "files/slides/physio-bioen-regulation/32.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 32
     },
     {
      "src": "files/slides/physio-bioen-regulation/37.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 37
     },
     {
      "src": "files/slides/physio-bioen-regulation/39.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 39
     },
     {
      "src": "files/slides/physio-bioen-lipids/14.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 14
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Dietary Therapy for Von Gierke's Disease: A Case Report",
   "j": "Raza M et al. Cureus, 2017",
   "pub": "Cureus, 2017",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5630462/"
  },
  "dx": "Von Gierke disease, glycogen storage disease type I, diagnosed on liver biopsy. The disease is a lack of glucose-6-phosphatase. She improved on frequent high-carbohydrate meals with night feeds and later uncooked cornstarch. Why it also raises lactate, lipids and uric acid is beyond the course."
 },
 {
  "id": "physio-v-lactase-newborn",
  "subject": "physio",
  "lecs": [
   "physio-bioen-regulation"
  ],
  "title": "Watery stools from the first feeds",
  "stem": "A term boy born to consanguineous parents has 12 to 15 watery stools a day once breastfeeding begins. On day 17 he has lost 14% of his birth weight, with dehydration and metabolic acidosis. A formula free of glucose, galactose and lactose stops the diarrhoea. Maltodextrin later causes no diarrhoea, but feeding lactose immediately brings the watery stools back.",
  "qs": [
   {
    "q": "Which digestive step is failing in his gut, and what becomes of the lactose he is fed?",
    "options": [
     "Lactose is not split into glucose and galactose, so it reaches the colon and is fermented by bacteria",
     "Lactose is not split into glucose and galactose, so it is absorbed whole and broken down in his liver",
     "Lactose is not split into glucose and fructose, so it reaches the colon and is fermented by bacteria",
     "Lactose is not split into glucose and fructose, so it is absorbed whole and broken down in his liver"
    ],
    "why": "Lactose, the sugar of milk, must be split by lactase into galactose and glucose before it can be absorbed. Maltodextrin does not depend on lactase, which is why it was tolerated. Without lactase, lactose passes on to the large intestine, where bacterial fermentation produces gas and acids, giving diarrhoea, bloating and cramps. The gene defect behind his lactase deficiency is beyond the course.",
    "notes": [
     "",
     "The split products are right, but lactose must be split by lactase into galactose and glucose before it can be absorbed. Unsplit lactose is not absorbed but passes to the large intestine.",
     "Unsplit lactose is indeed fermented in the large intestine, but lactose is made of galactose and glucose. Glucose and fructose make up sucrose.",
     "Lactose is made of galactose and glucose, not fructose, and it must be split before it can be absorbed. Unsplit lactose passes to the large intestine."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-regulation/10.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 10
     },
     {
      "src": "files/slides/physio-bioen-regulation/12.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 12
     },
     {
      "src": "files/slides/physio-bioen-regulation/11.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 11
     },
     {
      "src": "files/slides/physio-bioen-regulation/06.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 6
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "A novel mutation within the lactase gene (LCT): the first report of congenital lactase deficiency diagnosed in Central Europe",
   "j": "Fazeli W et al. BMC Gastroenterology, 2015",
   "pub": "BMC Gastroenterology, 2015",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4515929"
  },
  "dx": "Congenital lactase deficiency from a homozygous deletion in the lactase gene, with both parents carriers. On a lactose-free diet he gained weight and developed normally. His high calcium and kidney stones are beyond the course."
 },
 {
  "id": "physio-v-niacin-coenzyme",
  "subject": "physio",
  "lecs": [
   "physio-bioen-regulation"
  ],
  "title": "A vitamin that cleared her mind",
  "stem": "A 69-year-old woman who drinks heavily and has eaten almost only cassava root meal for months is admitted with disorientation, watery diarrhoea and a scaly rash on sun-exposed skin. She is given nicotinamide, a form of the vitamin niacin, 300 mg a day with folate and a high-protein diet. Her diarrhoea resolves and her mental state gradually improves, and a year later she has fully recovered.",
  "qs": [
   {
    "q": "Niacin is the precursor of a coenzyme. Which coenzyme, and what is its role in glucose catabolism?",
    "options": [
     "NAD+, which takes electrons removed from glucose metabolites and carries them to the electron transport chain",
     "FAD, which carries phosphate groups from glucose to ADP so that ATP forms during glycolysis",
     "NAD+, which carries phosphate groups from glucose to ADP so that ATP forms during glycolysis",
     "FAD, which accepts electrons removed from glucose metabolites and carries them to the electron transport chain"
    ],
    "why": "The lecture states that NAD+ is derived from niacin, and FAD from riboflavin. In glycolysis and the Krebs cycle, enzymes remove two hydrogens at a time and pass them to these coenzymes, which become temporary carriers of the energy taken from glucose. NADH then gives up its electrons to the electron transport chain, where most ATP is made, so a lack of niacin starves cells of the carrier they need.",
    "notes": [
     "",
     "FAD comes from riboflavin, not niacin, and coenzymes carry hydrogens and electrons rather than phosphate groups.",
     "NAD+ is the right coenzyme, but it carries hydrogens and electrons, not phosphate. ATP forms from ADP and phosphate by enzymes, not by NAD+.",
     "FAD carries electrons the same way, but the lecture derives FAD from riboflavin. NAD+ is the coenzyme made from niacin."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-regulation/23.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 23
     },
     {
      "src": "files/slides/physio-bioen-regulation/22.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 22
     },
     {
      "src": "files/slides/physio-bioen-regulation/29.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 29
     },
     {
      "src": "files/slides/physio-bioen-regulation/18.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 18
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Hidden Hunger: A Pellagra Case Report",
   "j": "Pinheiro H et al. Cureus, 2021",
   "pub": "Cureus, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8152714"
  },
  "dx": "Pellagra, a deficiency of niacin, in a woman with alcohol use disorder whose diet was almost only cassava root meal. She recovered fully on nicotinamide and a high-protein diet. The skin, gut and brain signs of pellagra are beyond the course."
 },
 {
  "id": "physio-v-fdg-lymphoma",
  "subject": "physio",
  "lecs": [
   "physio-bioen-regulation"
  ],
  "title": "Lesions that light up",
  "stem": "A 23-year-old man treated for Hodgkin lymphoma of the neck nodes in 2003, and in remission until 2011, develops epigastric pain, fever and lethargy. CT shows thickening of the terminal ileum with mesenteric and retroperitoneal lymph nodes, and biopsy shows diffuse large B-cell lymphoma. On PET-CT with FDG, a radioactive glucose analogue, the ileal lesion has an SUVmax of 24.5, and lesions in both kidneys, both atria and the left testis also take it up.",
  "qs": [
   {
    "q": "FDG enters cells like glucose. Why does it then stay inside the lymphoma cells long enough to be imaged?",
    "options": [
     "Glucose 6-phosphatase keeps the free tracer level in the cell low, so more tracer diffuses in than leaves",
     "Hexokinase phosphorylates it, and the phosphorylated form cannot pass back out through the cell membrane",
     "Its phosphate lets it enter the Krebs cycle directly, which keeps it inside the mitochondrial matrix",
     "Hexokinase links the tracer into glycogen, which the lymphoma cells have no means of breaking down"
    ],
    "why": "Hexokinase, present in all cells, transfers a phosphate group from ATP to glucose to make glucose 6-phosphate. This keeps the intracellular glucose concentration low, favouring further entry, and prevents the sugar from leaving, since phosphorylated compounds cannot pass through the membrane. Cells that take up a lot of glucose therefore pile up the tracer. That FDG goes no further down glycolysis, and why lymphoma uses so much glucose, are beyond the course.",
    "notes": [
     "Glucose 6-phosphatase removes the phosphate from glucose 6-phosphate so that glucose can leave the cell, and it is found in liver, kidney and intestinal cells. It raises free sugar in the cell rather than lowering it. Hexokinase is the enzyme that keeps the free level low.",
     "",
     "Glucose 6-phosphate enters glycolysis in the cytoplasm. The Krebs cycle takes acetyl CoA, not phosphorylated sugars.",
     "Hexokinase makes glucose 6-phosphate. Linking glucose into glycogen is the work of glycogen synthase, and the lecture gives no such block."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-regulation/32.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 32
     },
     {
      "src": "files/slides/physio-bioen-regulation/40.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 40
     },
     {
      "src": "files/slides/physio-bioen-regulation/35.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 35
     },
     {
      "src": "files/slides/physio-bioen-regulation/19.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 19
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Extensive Extranodal Involvement of Rare Sites in Non Hodgkin's Lymphoma Detected on 18F-FDG PET-CT: A Case Report",
   "j": "Dhull VS et al. Nuclear Medicine and Molecular Imaging, 2013",
   "pub": "Nuclear Medicine and Molecular Imaging, 2013",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4041978"
  },
  "dx": "Relapse as diffuse large B-cell lymphoma with extensive extranodal disease, including both atria, both kidneys and the left testis, which progressed despite four cycles of R-CHOP. PET imaging is beyond the course."
 },
 {
  "id": "physio-v-thiamine-lactate",
  "subject": "physio",
  "lecs": [
   "physio-bioen-regulation"
  ],
  "title": "Lactate that fell with a vitamin",
  "stem": "A 50-year-old woman who had a distal gastrectomy for gastric cancer has been on total parenteral nutrition since ascites and ileus stopped her eating. She is in intensive care, ventilated, for septic shock from pneumonia. Her lactate rises from 7.10 mmol/L on day 1 to 11.43 mmol/L on day 7, and her Glasgow Coma Scale falls to 8 despite stopping sedatives. After high-dose intravenous thiamine her lactate rapidly normalizes and her consciousness improves.",
  "qs": [
   {
    "q": "The authors explain that thiamine is needed to turn pyruvate into acetyl CoA. According to the lecture, why does a block at this step leave her cells short of energy?",
    "options": [
     "Without acetyl CoA, the electron transport chain has no electron carrier, as acetyl CoA brings it electrons",
     "Pyruvate builds up in the mitochondrial matrix and blocks the electron transport chain on the inner membrane",
     "Pyruvate cannot enter the Krebs cycle in the mitochondria, yet most of the energy of glucose remains in pyruvate",
     "Without acetyl CoA, glycolysis in the cytoplasm stops too, so glucose no longer yields even its net 2 ATP"
    ],
    "why": "Cellular respiration runs in 4 steps: glycolysis, formation of acetyl coenzyme A, the Krebs cycle and the electron transport chain. Glycolysis in the cytoplasm gives a net 2 ATP, but most of the original energy of glucose remains in pyruvate, which must become acetyl CoA to enter the Krebs cycle in the mitochondrial matrix. If that step fails, her cells are left with the 2 ATP of glycolysis, as the authors note. The role of thiamine, and why lactate accumulates, are beyond the course.",
    "notes": [
     "The electron carriers of the chain are NADH and FADH2. Acetyl CoA feeds the Krebs cycle, which loads those coenzymes.",
     "The block stops pyruvate from becoming acetyl CoA. It does not act on the electron transport chain itself.",
     "",
     "Glycolysis does not need acetyl CoA. It still runs in the cytoplasm and gives its net 2 ATP, as the authors note."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-regulation/16.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 16
     },
     {
      "src": "files/slides/physio-bioen-regulation/18.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 18
     },
     {
      "src": "files/slides/physio-bioen-regulation/35.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 35
     },
     {
      "src": "files/slides/physio-bioen-regulation/19.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 19
     },
     {
      "src": "files/slides/physio-bioen-regulation/22.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 22
     },
     {
      "src": "files/slides/physio-bioen-regulation/23.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 23
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Reversible Severe Acute Lactic Acidosis Caused by Thiamine Deficiency in Intensive Care Unit",
   "j": "Hong J et al. Case Reports in Critical Care, 2025",
   "pub": "Case Reports in Critical Care, 2025",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12081139/"
  },
  "dx": "Severe lactic acidosis from thiamine deficiency in a patient on parenteral nutrition with septic shock, reversed by high-dose intravenous thiamine. Thiamine as a cofactor of pyruvate dehydrogenase is beyond the course."
 },
 {
  "id": "physio-v-abetalipo-vitamins",
  "subject": "physio",
  "lecs": [
   "physio-bioen-lipids"
  ],
  "title": "A child who did not thrive",
  "stem": "A young girl has episodes of diarrhoea, abdominal pain and failure to thrive, and her diagnosis is confirmed at the age of 4. Her plasma triglyceride is below 0.1 mmol/L, and after a fat load her triglyceride does not rise and chylomicrons are never seen. She is put on a low-fat diet with supplements of vitamins A, D, E and K, with high doses of vitamins A, E and K.",
  "qs": [
   {
    "q": "Why does she need supplements of these particular vitamins?",
    "options": [
     "They are macronutrients like the lipids she lacks, so she needs them in large daily amounts",
     "They are water-soluble and are lost in her diarrhoea before her small intestine absorbs them",
     "They are fat-soluble and absorbed with dietary fat, which she cannot carry out of her gut",
     "They are made in her body from cholesterol, which her low blood lipids leave her short of"
    ],
    "why": "Vitamins A, D, E and K are fat-soluble and are absorbed with dietary fat, and the lecture warns that eating less than 20 g of fat a day risks vitamin deficiency. Dietary fat leaves the intestine in chylomicrons, which the lymph absorbs from the small intestine. With no chylomicrons, her fat and the vitamins dissolved in it are not absorbed, so they must be given as supplements, most of them in high doses. Why her red cells become acanthocytes is beyond the course.",
    "notes": [
     "Vitamins are micronutrients, needed only in small quantities. She needs supplements, most of them in high doses, because she absorbs them so poorly.",
     "Vitamins A, D, E and K are the fat-soluble vitamins. Their absorption fails with fat absorption, not through loss in water.",
     "",
     "Cholesterol is the precursor of vitamin D only. Vitamins A, E and K are not made from it."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-lipids/03.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 3
     },
     {
      "src": "files/slides/physio-bioen-lipids/14.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 14
     },
     {
      "src": "files/slides/physio-bioen-lipids/13.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 13
     },
     {
      "src": "files/slides/physio-bioen-intro/14.webp",
      "lec": "Bioenergetics 1: introduction",
      "n": 14
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "A successful spontaneous pregnancy in abetalipoproteinemia: Amsterdam or the art of vitamin replacement?",
   "j": "Ferreira F et al. BMJ Case Reports, 2014",
   "pub": "BMJ Case Reports, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4265040"
  },
  "dx": "Abetalipoproteinemia, a rare inherited disorder of lipid absorption, treated with a low-fat diet and high doses of fat-soluble vitamins. As an adult she had a healthy son. Why her red cells become acanthocytes is beyond the course."
 },
 {
  "id": "physio-v-fh-xanthomas",
  "subject": "physio",
  "lecs": [
   "physio-bioen-lipids"
  ],
  "title": "Yellow lumps since birth",
  "stem": "A 9-year-old boy has had xanthomas on his ankles, knees, elbows and buttocks since birth, and new ones keep forming after laser ablation. His parents are consanguineous, and several relatives have abnormal lipid levels. His total cholesterol is 11.08 mmol/L, LDL cholesterol 8.88 mmol/L, HDL cholesterol 1.24 mmol/L and triglycerides 1.51 mmol/L. Ultrasound shows uneven thickening of the intima of his right carotid artery.",
  "qs": [
   {
    "q": "Both copies of one of his genes are abnormal. Given this lipid profile, which step of lipoprotein processing most likely fails?",
    "options": [
     "Cells cannot take up LDL by receptor-mediated endocytosis, so LDL stays in the blood",
     "Lipoprotein lipase cannot remove lipids from chylomicrons, so chylomicrons stay in blood",
     "The liver cannot produce empty HDL shells, so cholesterol is not removed from tissues",
     "The liver cannot produce VLDL, so the cholesterol it makes is not exported"
    ],
    "why": "His cholesterol rise is almost all LDL, with normal triglycerides. On the lipoprotein processing slide, VLDLs become LDLs containing mainly cholesterol, and cells absorb LDLs by receptor-mediated endocytosis. If that uptake fails, LDL accumulates in the blood, and high LDL correlates with cholesterol deposition in arteries, as in his thickened carotid wall. The gene involved, LDLR, encodes the LDL receptor, which is beyond the course.",
    "notes": [
     "",
     "That would raise triglycerides, which make up 90% of a chylomicron. His triglycerides are normal at 1.51 mmol/L.",
     "His HDL cholesterol of 1.24 mmol/L is present. The striking rise is in LDL cholesterol.",
     "VLDLs become LDLs, so without VLDL his LDL would fall, not rise to 8.88 mmol/L."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-lipids/14.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 14
     },
     {
      "src": "files/slides/physio-bioen-lipids/12.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 12
     },
     {
      "src": "files/slides/physio-bioen-lipids/10.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 10
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Difficult Journey to Find the Best Treatment for Homozygous Familial Hypercholesterolemia: Case Report",
   "j": "Xu MJ et al. International Medical Case Reports Journal, 2022",
   "pub": "the International Medical Case Reports Journal, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8956246"
  },
  "dx": "Homozygous familial hypercholesterolemia from a biallelic LDLR variant, with each parent a carrier. A statin with double-filtration plasmapheresis lowered his LDL by 57% and his xanthomas shrank. The treatments are beyond the course."
 },
 {
  "id": "physio-v-lpl-retina",
  "subject": "physio",
  "lecs": [
   "physio-bioen-lipids"
  ],
  "title": "Milky vessels in a baby's eye",
  "stem": "A 1-month-old girl, born to second-degree consanguineous parents, is referred for an eye examination after a metabolic diagnosis. Her total cholesterol is 7000 mg/dl and her triglycerides 8530 mg/dl. Her retina is salmon pink, and her retinal vessels are dilated, tortuous and milky white. She is switched to low-fat skimmed milk.",
  "qs": [
   {
    "q": "She lacks lipoprotein lipase. Which particles fill her blood, and why does a low-fat milk help?",
    "options": [
     "Free dietary triglyceride, which dissolves in plasma once the enzyme is missing",
     "LDL particles, which carry dietary cholesterol and need the enzyme to enter cells",
     "Chylomicrons, which carry dietary triglycerides and need the enzyme to unload them",
     "HDL particles, which carry dietary fat to the liver and need the enzyme to empty"
    ],
    "why": "Triglycerides make up 90% of a chylomicron, and on the lipoprotein processing slide lipoprotein lipase removes lipids from chylomicrons so they can be stored in adipocytes or used by other cells. Chylomicrons carry dietary fat absorbed from the small intestine into the lymph. Without the enzyme they stay in the blood and turn it milky, and less dietary fat means fewer chylomicrons are formed. The eye findings, called lipemia retinalis, are beyond the course.",
    "notes": [
     "Triglycerides are nonpolar and hydrophobic, so they cannot dissolve in plasma. They travel inside lipoproteins.",
     "LDLs come from VLDLs made by the liver and carry mainly cholesterol. Cells take them up by receptor-mediated endocytosis, not through lipoprotein lipase.",
     "",
     "HDL shells pick up cholesterol and phospholipids from tissues and return to the liver, without lipoprotein lipase. HDL is only 5% triglyceride."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-lipids/14.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 14
     },
     {
      "src": "files/slides/physio-bioen-lipids/10.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 10
     },
     {
      "src": "files/slides/physio-bioen-lipids/07.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 7
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Lipemia retinalis in 1-month-old infant",
   "j": "Jain NC et al. Oman Journal of Ophthalmology, 2017",
   "pub": "the Oman Journal of Ophthalmology, 2017",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5338056"
  },
  "dx": "Lipemia retinalis from familial lipoprotein lipase deficiency. She was switched to low-fat skimmed milk but later died of systemic complications. The eye findings are beyond the course."
 },
 {
  "id": "physio-v-foxglove-tea",
  "subject": "physio",
  "lecs": [
   "physio-bioen-atp"
  ],
  "title": "A tea made from purple flowers",
  "stem": "A 34-year-old woman with recurrent depression drinks a tea she has made from all the leaves of a purple foxglove plant bought online. About 17 hours later she has abdominal and chest pain. Her pulse is 58 bpm, falling to 48 bpm at its lowest, and her potassium is 4.3 mmol/l. Her plasma digoxin 21 hours after ingestion is 3.53 nmol/l, against a reference of 0.77 to 1.50.",
  "qs": [
   {
    "q": "The toxin acts on heart muscle cells. Which transporter does it block, and what happens to calcium inside these cells?",
    "options": [
     "It blocks the Ca2+ ATPase, so Ca2+ is no longer pumped out of the cell and cell Ca2+ rises",
     "It blocks the Na+/K+ ATPase, so less Ca2+ exits by the Na+/Ca2+ exchanger and cell Ca2+ rises",
     "It blocks the Ca2+ ATPase, so less Ca2+ is pumped into the cell and cell Ca2+ falls",
     "It blocks the Na+/K+ ATPase, so more Ca2+ leaves by the Na+/Ca2+ exchanger and cell Ca2+ falls"
    ],
    "why": "The lecture shows digoxin, from Digitalis, blocking the Na+/K+ ATPase, which normally pumps 3 Na+ out for 2 K+ in. Sodium then builds up inside the cell, the gradient that drives the Na+/Ca2+ exchanger shrinks, and less calcium is removed in exchange for sodium. Intracellular Ca2+ rises, more binds troponin C, and contraction strengthens, the increased inotropy on the slide. Her slow pulse is beyond the course.",
    "notes": [
     "Cell Ca2+ does rise, but the slide shows digoxin acting on the Na+/K+ ATPase, not on the Ca2+ ATPase.",
     "",
     "Digoxin targets the Na+/K+ ATPase, and the Ca2+ ATPase pumps Ca2+ out of the cell, not in.",
     "The pump is right, but blocking it raises cell Na+ and weakens the exchanger, so less Ca2+ leaves, not more."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-atp/20.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 20
     },
     {
      "src": "files/slides/physio-bioen-atp/19.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 19
     },
     {
      "src": "files/slides/physio-bioen-atp/15.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 15
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "A case of intoxication with tea made from Digitalis purpurea",
   "j": "Lehmann A et al. Global Cardiology Science and Practice, 2021",
   "pub": "Global Cardiology Science and Practice, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8133789"
  },
  "dx": "Cardiac glycoside poisoning from a tea of Digitalis purpurea leaves, with a raised plasma digoxin and a slow heart rate. She needed no digoxin antibodies and was moved to psychiatric care after 48 hours. The effect on heart rate is beyond the course."
 },
 {
  "id": "physio-v-refeeding-phosphate",
  "subject": "physio",
  "lecs": [
   "physio-bioen-atp"
  ],
  "title": "Pizza and pasta after a diet",
  "stem": "A borderline obese man in his mid-20s, 88 kg with a BMI of 29.4 kg/m2, has followed a 500 kcal a day, very low carbohydrate diet for 3 weeks, with daily hCG injections and 1 to 1.5 hours of endurance sport a day, losing about 6 kg. Two days before his symptoms began he ended the diet by eating large amounts of pizza and pasta. He now has progressive generalised weakness and cannot sit up or move by himself. His phosphate is 0.22 mmol/L, reference 0.8 to 1.5, his potassium 1.4 mmol/L and his magnesium 0.52 mmol/L.",
  "qs": [
   {
    "q": "Why does a sudden load of carbohydrate after weeks of near fasting pull phosphate out of his blood?",
    "options": [
     "His liver breaks down glycogen after the meal, and the phosphate it frees is excreted by the kidney",
     "Insulin blocks his Na+/K+ ATPase, so phosphate leaks out of his cells and is lost in the urine",
     "His cells phosphorylate the incoming glucose and build ATP from ADP, both of which use up phosphate",
     "His cells store the glucose as triglyceride, and each triglyceride takes up phosphate as it forms"
    ],
    "why": "ATP is adenosine with three phosphate groups, and it is rebuilt from ADP and inorganic phosphate by ATP synthase. When glucose enters a cell, hexokinase transfers a phosphate to it to form glucose 6-phosphate, and glycolysis and oxidative phosphorylation then make ATP from ADP and phosphate. A sudden carbohydrate load after weeks of near fasting therefore draws phosphate into cells, and the authors add that insulin promotes the production of phosphorylated compounds such as ATP. His low potassium and his muscle breakdown are beyond the course.",
    "notes": [
     "After a meal glucose is stored as glycogen rather than released, and glycogen phosphorylase uses phosphate instead of freeing it.",
     "The lecture links blocking the Na+/K+ ATPase to digoxin, not insulin, and phosphate moves into his cells, not out of them.",
     "",
     "A triglyceride is a glycerol backbone with 3 fatty acids. It contains no phosphate, so storing fat does not use it up."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-atp/03.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 3
     },
     {
      "src": "files/slides/physio-bioen-regulation/32.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 32
     },
     {
      "src": "files/slides/physio-bioen-regulation/29.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 29
     },
     {
      "src": "files/slides/physio-bioen-regulation/40.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 40
     },
     {
      "src": "files/slides/physio-bioen-lipids/05.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 5
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Severe refeeding syndrome after human chorionic gonadotropin diet: a potentially lethal complication",
   "j": "Schunemann MJ et al. BMJ Case Reports, 2021",
   "pub": "BMJ Case Reports, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8601063"
  },
  "dx": "Severe refeeding syndrome after an hCG diet, with hypophosphataemia, hypokalaemia, hypomagnesaemia, paralysis and rhabdomyolysis. Intravenous potassium, phosphate, magnesium and thiamine reversed the paralysis, and he recovered completely."
 },
 {
  "id": "physio-v-digoxin-potassium",
  "subject": "physio",
  "lecs": [
   "physio-bioen-atp"
  ],
  "title": "Potassium that stays high",
  "stem": "A 78-year-old woman with permanent atrial fibrillation takes digoxin at home. She is admitted after several days of vomiting and poor oral intake, with a potassium of 6.1 mmol/L and a creatinine of 1.77 mg/dL. On day 2 her creatinine is back to about 1.0 mg/dL, but her potassium has risen again to 5.9 mmol/L, and her spironolactone is stopped. Later that day her heart rate falls to 47 bpm, and her digoxin level is 1.9 ng/mL against a reference of 0.6 to 1.2.",
  "qs": [
   {
    "q": "Apart from her kidneys and her other medicines, how does digoxin itself push her potassium up?",
    "options": [
     "It blocks the Na+/K+ ATPase, so less K+ is pumped into cells and more stays in the plasma",
     "It opens K+ channels in the membrane, so K+ leaks out of cells faster than it is pumped back",
     "It speeds up the Na+/K+ ATPase, which pumps K+ out of cells and into the plasma",
     "It blocks the Ca2+ ATPase, so Ca2+ builds up in cells and drives K+ out through an exchanger"
    ],
    "why": "The Na+/K+ ATPase uses ATP to pump 3 Na+ out of the cell for 2 K+ in, keeping intracellular K+ near 140 mM against about 5 mM outside. Digoxin blocks this pump, so less K+ is moved into cells and more remains in the plasma. The authors give the same mechanism: inhibition of the pump traps potassium outside the cells. Her slow heart rate and the cardiac effects of potassium are beyond the course.",
    "notes": [
     "",
     "The slide shows digoxin blocking the Na+/K+ ATPase pump. It does not act by opening K+ channels.",
     "Digoxin blocks the pump, and the pump moves 2 K+ into the cell for every 3 Na+ it moves out.",
     "The lecture shows digoxin acting on the Na+/K+ ATPase, not the Ca2+ ATPase, and no exchanger on the slides moves K+ in exchange for Ca2+."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-atp/15.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 15
     },
     {
      "src": "files/slides/physio-bioen-atp/14.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 14
     },
     {
      "src": "files/slides/physio-bioen-atp/19.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 19
     },
     {
      "src": "files/slides/physio-bioen-atp/20.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 20
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Stone heart syndrome: A curious case of digoxin toxicity and calcium infusion",
   "j": "Hussein G et al. Clinical Case Reports, 2024",
   "pub": "Clinical Case Reports, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11362021/"
  },
  "dx": "Digoxin toxicity with hyperkalaemia, slow atrial fibrillation and a fall in ejection fraction, treated with digoxin antibodies. She left hospital on day 6 and her heart function recovered within a month. The calcium infusion debate in the title is beyond the course."
 },
 {
  "id": "physio-v-insulin-coma",
  "subject": "physio",
  "lecs": [
   "physio-bioen-atp"
  ],
  "title": "An empty insulin vial",
  "stem": "A 27-year-old woman who works as an operating theatre assistant is drowsy and drenched in sweat, and a colleague finds one empty insulin vial. Her heart rate is 34 beats/min and her blood pressure 80/50 mm Hg. Her capillary glucose is 35 mg/dL, then 32 mg/dL, her serum insulin is 402 μIU/mL, and her C-peptide is below 0.3 ng/mL. About 90 minutes after arrival she lapses into coma, and later she has a generalized tonic-clonic seizure. Her CSF glucose is 10 mg/dL.",
  "qs": [
   {
    "q": "Her fat stores are intact, yet her brain fails as soon as her glucose falls. Why?",
    "options": [
     "Her neurons hold most of the body's glycogen, and insulin has locked it away from them",
     "Her neurons cannot use fat, so without glucose they lack ATP for their ion pumps and synapses",
     "Her neurons now burn fat instead of glucose, and the fatty acids released by insulin poison them",
     "Insulin blocks the Na+/K+ ATPase of her neurons directly, as digoxin does in heart cells"
    ],
    "why": "Fat spares glucose for cells that cannot use fat, like neurons, so neurons depend on glucose for their ATP. At the synapse, ATP from glycolysis and oxidative phosphorylation drives the Na+/K+ ATPase, the Ca2+ ATPase and the cycle of exocytosis, endocytosis and refilling of synaptic vesicles. When glucose collapses, the ATP supply for nerve transmission fails, giving coma and a seizure. She regained full consciousness after 90 hours of dextrose.",
    "notes": [
     "About 75% of the body's glycogen is in skeletal muscle and the rest in liver cells, not in neurons.",
     "",
     "Neurons cannot use fat, and insulin promotes fat synthesis while inhibiting fat breakdown.",
     "The lecture shows digoxin, not insulin, blocking the Na+/K+ ATPase. Her neurons fail for lack of fuel."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-lipids/03.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 3
     },
     {
      "src": "files/slides/physio-bioen-atp/17.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 17
     },
     {
      "src": "files/slides/physio-bioen-atp/16.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 16
     },
     {
      "src": "files/slides/physio-bioen-regulation/36.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 36
     },
     {
      "src": "files/slides/physio-bioen-revision/17.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 17
     },
     {
      "src": "files/slides/physio-bioen-atp/20.webp",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 20
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Insulin poisoning with suicidal intent",
   "j": "Gundgurthi A et al. Indian Journal of Endocrinology and Metabolism, 2012",
   "pub": "the Indian Journal of Endocrinology and Metabolism, 2012",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3354941"
  },
  "dx": "Hypoglycaemic coma from a suicidal insulin overdose, with high insulin and suppressed C-peptide. She received 470 g of dextrose over 90 hours and recovered without neurological deficit. The bradycardia and seizure mechanism are beyond the course."
 },
 {
  "id": "physio-v-dnp-heat",
  "subject": "physio",
  "lecs": [
   "physio-bioen-balance"
  ],
  "title": "A bodybuilder burning up",
  "stem": "A 21-year-old bodybuilder who also uses anabolic steroids has taken 2,4-dinitrophenol, a weight-loss compound, repeatedly for about six months, with sweating, a racing heart and rapid breathing. He calls emergency services saying he took 2 g about 4 hours earlier. Around 9 hours after the dose he becomes confused and agitated, and his temperature rises from 37°C to 38°C and then to 41°C despite external cooling.",
  "qs": [
   {
    "q": "How does this compound turn the energy of his fuel into heat?",
    "options": [
     "It lets protons return to the matrix without passing through ATP synthase",
     "It blocks ATP synthase directly, so the proton gradient becomes steeper",
     "It blocks cytochrome c oxidase, so electrons can no longer reach oxygen",
     "It acts on the hypothalamus to raise the temperature set point of the body"
    ],
    "why": "DNP is a protonophore: it creates a proton leak so H+ returns to the matrix without passing through ATP synthase. Electron transport and fuel oxidation speed up and oxygen consumption rises, but the energy of the proton gradient is not captured as ATP and is released as heat. Respiration is uncoupled from ATP synthesis, which is why his temperature climbed despite cooling.",
    "notes": [
     "",
     "DNP does not block ATP synthase. It lets the gradient leak away, so the gradient falls rather than steepens.",
     "That is the action of cyanide on complex IV. It stops electron transport and is not defined by heat production.",
     "The lecture places the action of DNP in the mitochondria, on the proton gradient of the inner membrane, not in the brain."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-balance/03.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 3
     },
     {
      "src": "files/slides/physio-bioen-balance/05.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 5
     },
     {
      "src": "files/slides/physio-bioen-balance/02.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 2
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Case report: Fatal long-term intoxication by 2,4-dinitrophenol and anabolic steroids in a young bodybuilder with muscle dysmorphia",
   "j": "Hermetet C et al. Frontiers in Public Health, 2024",
   "pub": "Frontiers in Public Health, 2024",
   "u": "https://www.frontiersin.org/articles/10.3389/fpubh.2024.1452196/full"
  },
  "dx": "Fatal 2,4-dinitrophenol intoxication after long-term use, with hyperthermia, multi-organ failure and severe rigidity. Hair analysis also found anabolic steroids and clenbuterol. Muscle dysmorphia is beyond the course."
 },
 {
  "id": "physio-v-cyanide-oxygen",
  "subject": "physio",
  "lecs": [
   "physio-bioen-balance"
  ],
  "title": "Powder from the laboratory",
  "stem": "A man in his mid-thirties who works in a chemical laboratory swallows about 1 g of a powder from his workplace in a suicide attempt. When paramedics reach him he is gasping for breath, with a Glasgow Coma Scale of 3. At the emergency department he has no spontaneous breathing or palpable pulse, light pink foam at the mouth, cherry-red skin and pupils unresponsive to light. His arterial pH is 6.94 and his lactate 17 mmol/L.",
  "qs": [
   {
    "q": "The powder turns out to be potassium cyanide. What does it do in his mitochondria, and how does his oxygen consumption change?",
    "options": [
     "It opens a proton leak across the inner membrane, so oxygen consumption falls sharply",
     "It blocks the last step of electron transport, so oxygen consumption rises sharply",
     "It opens a proton leak across the inner membrane, so oxygen consumption rises sharply",
     "It blocks the last step of electron transport, so oxygen consumption falls sharply"
    ],
    "why": "Cyanide inhibits complex IV, cytochrome c oxidase, the step that hands electrons to oxygen. Electron transport stops, so oxygen consumption falls, the proton gradient falls and ATP synthesis drops sharply. A proton leak is the action of DNP, which instead speeds electron transport and raises oxygen use. The authors explain that in cyanide poisoning oxygen is still delivered to the tissues, but the cells cannot use it. His red skin and lactic acidosis are beyond the course.",
    "notes": [
     "A proton leak is how DNP works, and DNP raises oxygen consumption. Cyanide blocks complex IV instead.",
     "The target is right, but with electron transport stopped, oxygen is no longer consumed as the final electron acceptor.",
     "This describes DNP, an uncoupler. Cyanide is an electron transport chain inhibitor at complex IV.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-balance/04.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 4
     },
     {
      "src": "files/slides/physio-bioen-balance/05.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 5
     },
     {
      "src": "files/slides/physio-bioen-regulation/34.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 34
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Surviving cyanide poisoning: A case report highlighting the role of early antidote use",
   "j": "Hospes BC et al. Toxicology Reports, 2025",
   "pub": "Toxicology Reports, 2025",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12745958/"
  },
  "dx": "Potassium cyanide poisoning with loss of circulation, treated with hydroxocobalamin and sodium thiosulfate. He made a complete recovery after rehabilitation. The antidotes are beyond the course."
 },
 {
  "id": "physio-v-pomc-msh",
  "subject": "physio",
  "lecs": [
   "physio-bioen-balance"
  ],
  "title": "Fed every two hours",
  "stem": "A boy born to consanguineous parents had a bilateral pneumothorax and asymptomatic hypoglycemia after birth. A deficiency of ACTH was diagnosed on day 5, and he has taken hydrocortisone since day 6. From 6 months of age his parents had to feed him every 2 hours. At 5 years he weighs 82 kg for a height of 142 cm, a BMI of 40.7 kg/m2, with severe hyperphagia. Both his parents carry his genetic variant in one copy.",
  "qs": [
   {
    "q": "His ACTH deficiency and his hyperphagia come from the loss of one precursor protein. Which satiety signal does he lack, and where does it act?",
    "options": [
     "α-MSH, which acts on melanocortin-3 and -4 receptors in the paraventricular nucleus",
     "Agouti-related peptide, which acts on melanocortin-4 receptors of the paraventricular nucleus",
     "Leptin, which acts on Ob-R receptors of NPY and AgRP neurons in the arcuate nucleus",
     "Neuropeptide Y, released with AgRP to signal fullness to the paraventricular nucleus"
    ],
    "why": "ACTH and α-MSH are both cut from the same precursor, proopiomelanocortin, made by POMC neurons in the arcuate nucleus. α-MSH is a melanocortin that acts on melanocortin-3 and -4 receptors in the paraventricular nucleus to signal satiety, reducing food intake and increasing energy expenditure. Without it the melanocortin satiety pathway is silent, so he stays hyperphagic despite large fat stores. Setmelanotide, the drug that helped him, is beyond the course.",
    "notes": [
     "",
     "AgRP is a hunger signal that inhibits melanocortin secretion. It comes from the NPY neurons, not from the ACTH precursor.",
     "Leptin is made by adipocytes, not from the precursor that also gives ACTH, and his large fat stores should make plenty of it.",
     "NPY is a potent appetite stimulant, a hunger signal. It is not a satiety signal and does not come from the ACTH precursor."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-balance/24.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 24
     },
     {
      "src": "files/slides/physio-bioen-balance/25.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 25
     },
     {
      "src": "files/slides/physio-bioen-balance/31.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 31
     },
     {
      "src": "files/slides/physio-bioen-balance/32.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 32
     },
     {
      "src": "files/slides/physio-bioen-balance/14.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 14
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Beneficial Effects of Setmelanotide in a 5-Year-Old Boy With POMC Deficiency and on His Caregivers",
   "j": "Dubern B et al. JCEM Case Reports, 2023",
   "pub": "JCEM Case Reports, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10580505"
  },
  "dx": "Proopiomelanocortin deficiency from a homozygous POMC variant, c.251G>A, treated with setmelanotide, a melanocortin-4 receptor agonist. The drug is beyond the course."
 },
 {
  "id": "physio-v-insulinoma-weight",
  "subject": "physio",
  "lecs": [
   "physio-bioen-balance"
  ],
  "title": "Eating to stop the attacks",
  "stem": "A 49-year-old man has had attacks of sweating, palpitations and weakness for nearly 5 years, and each attack eases when he eats. Over the last year the attacks have become more frequent and severe, and he eats to relieve every one. He has gained 25 kg and now weighs 115 kg for a height of 172 cm. During an attack his glucose is 0.95 mmol/L with an insulin of 230.30 mU/L, and CT shows a 2 by 3 cm lesion in his pancreas.",
  "qs": [
   {
    "q": "Insulin is itself a satiety hormone. Why has his tumour made him gain weight rather than lose it?",
    "options": [
     "Insulin is a stronger satiety signal than leptin, so his body stopped burning fat to keep him full",
     "Insulin inhibits leptin secretion from adipocytes, so his brain could no longer sense his fat stores",
     "Eating to end each attack raised his intake above his output, and insulin promotes fat synthesis",
     "Eating to end each attack raised his leptin, which stimulates NPY and AgRP neurons and kept him hungry"
    ],
    "why": "Weight is set by energy balance: when intake exceeds output, weight rises. He ate to relieve every attack, so his intake rose. Insulin also stimulates glucose and amino acid uptake by cells and promotes glycogen and fat synthesis, building energy stores. Its effect on appetite is weaker than that of leptin, so it did not stop him eating. How the tumour causes the attacks is beyond the course.",
    "notes": [
     "The lecture says the effect of insulin on appetite is weaker than that of leptin, and insulin promotes fat synthesis rather than sparing fat.",
     "Insulin stimulates leptin secretion from adipose tissue. It is leptin that inhibits insulin secretion.",
     "",
     "Leptin inhibits the NPY and AgRP neurons and stimulates melanocortin secretion, so a rise in leptin would curb his hunger. Ghrelin is the hormone that stimulates NPY and AgRP."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-balance/07.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 7
     },
     {
      "src": "files/slides/physio-bioen-balance/16.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 16
     },
     {
      "src": "files/slides/physio-bioen-balance/32.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 32
     },
     {
      "src": "files/slides/physio-bioen-revision/16.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 16
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "A rare case report of reversible glucose counterregulation in an insulinoma patient with type 2 diabetes",
   "j": "Teng JH et al. Endocrine, 2024",
   "pub": "Endocrine, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11208232"
  },
  "dx": "Insulinoma of the pancreas, removed laparoscopically. After surgery he was found to have type 2 diabetes, and he lost 25 kg over 9 months. Why the tumour causes hypoglycaemia is beyond the course."
 },
 {
  "id": "physio-v-ghrelin-teach",
  "subject": "physio",
  "lecs": [
   "physio-bioen-balance"
  ],
  "title": "Hungry on an exam day",
  "stem": "A 25-year-old student skips breakfast and lunch on an exam day. By mid-afternoon her stomach is empty and she feels intensely hungry. She eats a large meal at 4 pm, and within an hour her hunger has faded.",
  "qs": [
   {
    "q": "Which hormone drove her hunger, and why did it fade so soon after the meal?",
    "options": [
     "Leptin from adipocytes, whose level falls soon after eating as fat is stored",
     "PYY from the ileum and colon, which is secreted once chyme has reached the ileum",
     "Neuropeptide Y from the stomach wall, whose release stops soon after eating",
     "Ghrelin from the gastric fundus, whose secretion stops soon after eating"
    ],
    "why": "Ghrelin is secreted in the fundus of the empty stomach and produces the sensation of hunger, a short-term orexigenic signal that stimulates NPY and AgRP secretion in the arcuate nucleus. Its secretion ceases within an hour of eating, which is why her hunger faded. Leptin is a long-term satiety signal proportional to fat stores, and PYY is a satiety hormone released long before chyme reaches the ileum.",
    "notes": [
     "Leptin is a long-term satiety hormone, proportional to fat stores. It does not cause hunger, and it does not fall after a meal.",
     "PYY is a satiety signal, not a hunger signal, and it is secreted long before chyme reaches the ileum.",
     "NPY is secreted by neurons of the arcuate nucleus, not by the stomach. Ghrelin stimulates its secretion.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-balance/18.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 18
     },
     {
      "src": "files/slides/physio-bioen-balance/27.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 27
     },
     {
      "src": "files/slides/physio-bioen-balance/28.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 28
     },
     {
      "src": "files/slides/physio-bioen-balance/32.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 32
     }
    ],
    "answer": 3
   }
  ],
  "teach": true
 },
 {
  "id": "physio-v-leptin-insulin",
  "subject": "physio",
  "lecs": [
   "physio-bioen-revision"
  ],
  "title": "Insulin high, leptin absent",
  "stem": "A 9-year-old girl of Pakistani origin, whose parents are first cousins, weighs 94.4 kg for a height of 140 cm and is constantly hungry. Her serum leptin is undetectable, and she and her cousin carry the same mutation on both copies of the leptin gene. Her fasting insulin is 41 µU/ml, normal being 5 to 20, with a normal fasting glucose of 78 mg/dl.",
  "qs": [
   {
    "q": "Besides her obesity, what reason does the revision lecture give for her insulin to be high?",
    "options": [
     "Leptin normally inhibits insulin biosynthesis and secretion, so that brake is lost",
     "Insulin is as strong a satiety signal as leptin, so her body raises it to stop hunger",
     "Insulin normally inhibits leptin secretion, so her insulin rises to replace leptin",
     "Leptin normally speeds the uptake of insulin by fat cells, so without it insulin stays in her blood"
    ],
    "why": "The revision lecture states that in healthy people leptin inhibits insulin biosynthesis and secretion from pancreatic beta cells, while insulin stimulates leptin secretion from adipose tissue. With no leptin at all, this brake on her beta cells is absent, besides the effect of her obesity. Her fasting insulin was 41 µU/ml before treatment, 53 at 6 months and 34 at 12 months of leptin therapy. Insulin also acts in the brain as an index of fat stores, but its effect on appetite is weaker than that of leptin, so it cannot replace the missing leptin.",
    "notes": [
     "",
     "Insulin is a satiety hormone, but the lecture says its effect on appetite is weaker than that of leptin.",
     "The lecture gives the opposite: insulin stimulates leptin secretion from adipose tissue.",
     "The lecture gives leptin no such role. It says leptin inhibits insulin biosynthesis and secretion from beta cells."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-revision/16.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 16
     },
     {
      "src": "files/slides/physio-bioen-revision/18.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 18
     },
     {
      "src": "files/slides/physio-bioen-revision/17.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 17
     },
     {
      "src": "files/slides/physio-bioen-revision/05.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 5
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Effects of recombinant leptin therapy in a child with congenital leptin deficiency",
   "j": "Farooqi IS et al. New England Journal of Medicine, 1999",
   "pub": "the New England Journal of Medicine, 1999",
   "u": "https://www.nejm.org/doi/full/10.1056/NEJM199909163411204"
  },
  "dx": "Congenital leptin deficiency from a frame-shift mutation of the leptin gene. Daily recombinant leptin for 12 months cut her food intake and her fat mass, and she lost 16.4 kg."
 },
 {
  "id": "physio-v-leptin-receptor",
  "subject": "physio",
  "lecs": [
   "physio-bioen-revision"
  ],
  "title": "Inconsolable until fed",
  "stem": "A girl born at 34 weeks became inconsolable a few weeks after birth and needed extra bottle feeding, and by 11 weeks she weighed over 6 kg. At 1 year 9 months she is 88 cm tall and weighs 30 kg, a BMI of 38.7 kg/m2. Hypothyroidism and cortisol disorders are excluded. Her serum leptin is appropriately raised for her fat mass, and each of her parents carries one variant in the same gene.",
  "qs": [
   {
    "q": "Which defect best fits her high leptin and constant hunger?",
    "options": [
     "Excess insulin from her beta cells, which stimulates leptin and makes her eat more",
     "A faulty leptin receptor, so leptin rises with her fat but cannot signal satiety",
     "A lack of ghrelin receptors, so her hunger signals overwhelm the leptin from her fat",
     "A mutation of the ob gene, so her adipocytes cannot make leptin to signal satiety"
    ],
    "why": "Leptin is secreted by adipocytes in proportion to fat stores, so her high level is what her fat mass predicts. With an ob gene mutation, leptin blood levels are low, as in ob/ob mice, so her high leptin rules that out. The revision lecture shows that an abnormal leptin receptor, Ob-R, on the arcuate NPY and AgRP neurons leaves the brain blind to a high leptin, so she stays hungry. Recombinant leptin, which helps ob gene children, would add to a signal she cannot receive.",
    "notes": [
     "Insulin does stimulate leptin secretion, but insulin is itself a satiety hormone and does not drive eating.",
     "",
     "Ghrelin acts through its receptor, GHS-R, to cause hunger. Losing those receptors would reduce hunger, not increase it.",
     "An ob gene mutation gives low blood leptin. Her leptin is high, in proportion to her fat mass."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-revision/08.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 8
     },
     {
      "src": "files/slides/physio-bioen-revision/05.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 5
     },
     {
      "src": "files/slides/physio-bioen-onsite/10.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 10
     },
     {
      "src": "files/slides/physio-bioen-revision/04.webp",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 4
     },
     {
      "src": "files/slides/physio-bioen-balance/14.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 14
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Young girl with severe early-onset obesity and hyperphagia",
   "j": "Kleinendorst L et al. BMJ Case Reports, 2017",
   "pub": "BMJ Case Reports, 2017",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5747791"
  },
  "dx": "Congenital leptin receptor deficiency from two LEPR variants, one from each parent. No drug treatment existed, and she was managed with a low-calorie diet and support for her parents."
 },
 {
  "id": "physio-v-vitd-shake",
  "subject": "physio",
  "lecs": [
   "physio-bioen-onsite"
  ],
  "title": "Too much from a protein shake",
  "stem": "A 17-year-old boy has drunk homemade protein shakes containing vitamin D3 powder for about a year, around 14,045 units a day, and has doubled the amount for the last 10 days. He has abdominal pain, knee pain and anorexia. His corrected calcium is 13.2 mg/dL, his 25-OH vitamin D 594 ng/mL against a reference of 30 to 100, and his creatinine 2.6 mg/dL.",
  "qs": [
   {
    "q": "Which statement about the class of nutrient he overdosed on fits his illness?",
    "options": [
     "A micronutrient, needed only in small amounts, that can be harmful in large quantities",
     "A macronutrient, needed in large amounts, that harms only when total calories exceed needs",
     "A micronutrient, needed in small amounts, that harms because it is water-soluble and builds up",
     "A vitamin the body makes from dietary protein, so the protein in his shakes added to the harm"
    ],
    "why": "Vitamins and minerals are micronutrients: they must be present in the daily diet but only in small amounts, and the onsite revision adds that they can be harmful if ingested in large quantities. Vitamin D is also fat-soluble, absorbed with dietary fat, not water-soluble. His year of high-dose shakes raised his vitamin D far above its reference range. How the excess raised his calcium and injured his kidneys is beyond the course.",
    "notes": [
     "",
     "Vitamins are micronutrients, not macronutrients. The macronutrients are water, carbohydrates, lipids and proteins.",
     "Vitamin D is one of the fat-soluble vitamins, A, D, E and K, absorbed with dietary fat.",
     "The lecture gives cholesterol, not protein, as the precursor of vitamin D."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-onsite/44.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 44
     },
     {
      "src": "files/slides/physio-bioen-onsite/42.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 42
     },
     {
      "src": "files/slides/physio-bioen-onsite/38.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 38
     },
     {
      "src": "files/slides/physio-bioen-lipids/03.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 3
     },
     {
      "src": "files/slides/physio-bioen-lipids/13.webp",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 13
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Vitamin D Intoxication in an Adolescent due to Over-Supplementation: A Case Report and Review of Literature",
   "j": "Gordon L et al. AACE Endocrinology and Diabetes, 2025",
   "pub": "AACE Endocrinology and Diabetes, 2025",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12866089"
  },
  "dx": "Vitamin D intoxication from over-supplementation, with severe hypercalcaemia, suppressed PTH and acute kidney injury. Calcium normalized by 1 month with fluids, furosemide and a low-calcium diet. The calcium effects are beyond the course."
 },
 {
  "id": "physio-v-glp1-satiety",
  "subject": "physio",
  "lecs": [
   "physio-bioen-onsite"
  ],
  "title": "Earlier satiety on a weekly injection",
  "stem": "A 21-year-old man weighing 125 kg has a sellar and suprasellar craniopharyngioma removed. Afterwards he develops hyperphagia and gains 15 kg in 3 months despite diet and exercise. He is started on weekly injections of tirzepatide, a dual agonist of the receptors for GIP and for glucagon-like peptide 1, GLP-1. Over 4 months he loses 9 kg, with reduced appetite and earlier satiety.",
  "qs": [
   {
    "q": "Where is natural GLP-1 made, and where does the lecture place the receptors through which it signals satiety?",
    "options": [
     "Made by adipocytes of fat tissue, it acts on receptors at the arcuate nucleus",
     "Made by L cells of the gut, it acts on receptors at the arcuate nucleus",
     "Made by adipocytes of fat tissue, it acts on receptors in the gastric fundus",
     "Made by L cells of the gut, it acts on receptors in the gastric fundus"
    ],
    "why": "The onsite slides show GLP-1 and PYY as satiety hormones released by L cells of the intestinal tract in response to nutrients. GLP-1 acts on GLP-1 receptors at the arcuate nucleus, which signals on to the paraventricular nucleus to reduce food intake. A GLP-1 receptor agonist such as semaglutide mimics this, reducing hunger signals and promoting satiety, which fits his earlier satiety. In this patient, though, the authors credit the drug to GLP-1 receptors in the hindbrain, because damage to his hypothalamus can leave the arcuate nucleus unable to respond. That, and the GIP action of tirzepatide, are beyond the course.",
    "notes": [
     "The arcuate nucleus is right, but adipocytes secrete leptin. GLP-1 comes from L cells of the intestine.",
     "",
     "Adipocytes make leptin, not GLP-1, and the satiety receptors on the slide are at the arcuate nucleus.",
     "L cells are right, but the slide shows GLP-1 receptors at the arcuate nucleus. The fundus is where ghrelin comes from."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-onsite/24.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 24
     },
     {
      "src": "files/slides/physio-bioen-onsite/25.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 25
     },
     {
      "src": "files/slides/physio-bioen-balance/30.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 30
     },
     {
      "src": "files/slides/physio-bioen-balance/18.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 18
     },
     {
      "src": "files/slides/physio-bioen-onsite/08.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 8
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Successful Treatment of Hypothalamic Obesity with Tirzepatide",
   "j": "Brijmohan S, Mullally JA. AACE Endocrinology and Diabetes, 2025",
   "pub": "AACE Endocrinology and Diabetes, 2025",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12268545/"
  },
  "dx": "Hypothalamic obesity after resection of an adamantinomatous craniopharyngioma, with panhypopituitarism. He lost 9 kg on tirzepatide, then regained 34 kg over 9 months after stopping it."
 },
 {
  "id": "physio-v-mito-exercise",
  "subject": "physio",
  "lecs": [
   "physio-bioen-onsite"
  ],
  "title": "Breathless after a short effort",
  "stem": "A 39-year-old man has had exercise intolerance since childhood, with breathlessness, muscle pain, fatigue and nausea during exertion, and drooping eyelids for over 15 years. His maximal oxygen uptake is about half of normal. A muscle biopsy shows ragged-red fibres, and the activities of complexes I, III and IV of the respiratory chain are reduced to about 17%, 43% and 32% of control values.",
  "qs": [
   {
    "q": "Which step of cellular respiration is directly impaired in his muscle, and where does it take place?",
    "options": [
     "Electron transport, on the inner mitochondrial membrane, with cytoplasmic glycolysis spared",
     "Glycolysis, in the mitochondrial matrix, while electron transport in the cytoplasm is spared",
     "Electron transport, in the cytoplasm, while the Krebs cycle in the inner membrane is spared",
     "The Krebs cycle, in the outer mitochondrial membrane, while glycolysis in the matrix is spared"
    ],
    "why": "Complexes I, III and IV are enzyme complexes of the electron transport chain, which ends at complex IV, cytochrome c oxidase. The chemiosmotic figure draws three of them, numbered 1 to 3, which correspond to I, III and IV. Their cytochrome proteins are embedded in the inner mitochondrial membrane, where oxygen is the final electron acceptor. The Krebs cycle runs in the mitochondrial matrix, and glycolysis in the cytoplasm, outside the mitochondria. Most ATP is made in the mitochondria, so a failing chain limits the ATP his muscles can make during exercise, while glycolysis still yields its net 2 ATP per glucose. The mitochondrial DNA mutation is beyond the course.",
    "notes": [
     "",
     "Glycolysis occurs in the cytoplasm, not the mitochondria, and the complexes that fail belong to the electron transport chain.",
     "The electron transport chain is embedded in the inner mitochondrial membrane, and the Krebs cycle runs in the matrix.",
     "The failing complexes belong to the electron transport chain. The Krebs cycle runs in the matrix and glycolysis in the cytoplasm."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-onsite/59.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 59
     },
     {
      "src": "files/slides/physio-bioen-onsite/58.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 58
     },
     {
      "src": "files/slides/physio-bioen-onsite/63.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 63
     },
     {
      "src": "files/slides/physio-bioen-balance/04.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 4
     },
     {
      "src": "files/slides/physio-bioen-regulation/18.webp",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 18
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Pure exercise intolerance and ophthalmoplegia associated with the m.12,294G > A mutation in the MT-TL2 gene: a case report",
   "j": "Soldath P et al. BMC Musculoskeletal Disorders, 2017",
   "pub": "BMC Musculoskeletal Disorders, 2017",
   "u": "https://bmcmusculoskeletdisord.biomedcentral.com/articles/10.1186/s12891-017-1781-0"
  },
  "dx": "Mitochondrial myopathy with chronic progressive external ophthalmoplegia from a heteroplasmic mitochondrial tRNA mutation, m.12,294G>A in MT-TL2, found only in muscle. Mitochondrial genetics is beyond the course."
 },
 {
  "id": "physio-v-leptin-resist-teach",
  "subject": "physio",
  "lecs": [
   "physio-bioen-onsite"
  ],
  "title": "Hungry despite plenty of leptin",
  "stem": "A 45-year-old man with a BMI of 38 kg/m2 says he is hungry most of the day despite large meals. His blood leptin is very high, and no gene mutation is found to explain his obesity.",
  "qs": [
   {
    "q": "What does the onsite revision call this state, and why does his high leptin fail to curb his appetite?",
    "options": [
     "Leptin acting as a hunger signal, as at high levels it stimulates his NPY and AgRP neurons",
     "Leptin resistance, as his brain responds poorly to the leptin his fat secretes",
     "Ghrelin excess, so his hunger signal overrides a satiety signal that still works normally",
     "Ghrelin deficiency, as without ghrelin his NPY and AgRP neurons are released from inhibition"
    ],
    "why": "Leptin is secreted by adipocytes in proportion to fat stores, so obesity normally means high leptin. In leptin resistance, shown on the onsite slide with hyperleptinemia, the brain no longer responds normally to leptin, so the satiety message fails despite high levels and food intake stays high. The onsite slides also describe leptin as an inflammatory adipokine, linking this state to the diseases around it on the slide.",
    "notes": [
     "Leptin inhibits NPY and AgRP secretion and stimulates melanocortin secretion. The slides never make it a hunger signal.",
     "",
     "Ghrelin secretion ceases within an hour of eating, and he is hungry despite large meals. With his leptin so high, a working satiety signal would curb him.",
     "Ghrelin stimulates NPY and AgRP secretion. Less ghrelin would reduce his hunger, not increase it."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-onsite/14.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 14
     },
     {
      "src": "files/slides/physio-bioen-onsite/35.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 35
     },
     {
      "src": "files/slides/physio-bioen-onsite/15.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 15
     },
     {
      "src": "files/slides/physio-bioen-onsite/08.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 8
     },
     {
      "src": "files/slides/physio-bioen-onsite/18.webp",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 18
     },
     {
      "src": "files/slides/physio-bioen-balance/32.webp",
      "lec": "Bioenergetics 5: energy balance",
      "n": 32
     }
    ],
    "answer": 1
   }
  ],
  "teach": true
 }
]);
