window.SINA = window.SINA || { subjects: [], lectures: {} };
SINA.lectures = SINA.lectures || {};

SINA.subjects = [
  { id: "anat3", name: "Anatomy 3", semester: "S3", status: "live",
    blurb: "Faciomaxillary, ENT and neuroanatomy.",
    groups: [
      { name: "Faciomaxillary", items: [
        { id: "anat3-face-osteology", title: "Osteology of the face" },
        { id: "anat3-facial-muscles", title: "Muscles of the facio-maxillary region" },
        { id: "anat3-blood-supply", title: "Blood supply of the region" },
        { id: "anat3-oral-cavity", title: "Oral cavity proper" },
        { id: "anat3-orbit", title: "The orbit: osteology and myology" },
        { id: "anat3-orbital-appendages", title: "Anatomy of the orbital appendages" },
        { id: "anat3-eyeball-1", title: "Anatomy of the eyeball I" },
        { id: "anat3-ocular-muscles", title: "Anatomy of the eyeball II" },
        { id: "anat3-eye-innervation", title: "Motor and sensory innervation of the eye and its appendages" },
        { id: "anat3-ocular-clinical", title: "Clinical and applied anatomy of ocular muscles and eyeball" },
        { id: "anat3-face-orbit-practice", title: "Practice MCQs: face, eyeball, orbit and eye muscles" }
      ]},
      { name: "ENT", items: [
        { id: "anat3-nasal-cavity", title: "Anatomy of the nasal cavity" },
        { id: "anat3-sinuses", title: "Paranasal sinuses" },
        { id: "anat3-pharynx", title: "Anatomy of the pharynx" },
        { id: "anat3-larynx", title: "Anatomy of the larynx" },
        { id: "anat3-ear-1", title: "Ear anatomy, part 1" },
        { id: "anat3-ear-2", title: "Ear anatomy, part 2" },
        { id: "anat3-thyroid", title: "Anatomy of the thyroid gland" },
        { id: "anat3-neck-triangles", title: "The forgotten triangles of the neck" }
      ]},
      /* Order given by the department (Saad, 15 Dec); the files on Canvas are not numbered to match.
         Their list places "Blood supply of the CNS" between the ventricles and the descending tracts. */
      { name: "Neuroanatomy", items: [
        { id: "anat3-neuro-intro", title: "Introduction and embryological development of the CNS" },
        { id: "anat3-cerebrum", title: "Anatomy of the cerebrum" },
        { id: "anat3-diencephalon", title: "Anatomy of the diencephalon" },
        { id: "anat3-brainstem", title: "Anatomy of the brainstem" },
        { id: "anat3-cerebellum", title: "Anatomy of the cerebellum" },
        { id: "anat3-spinal-cord", title: "Anatomy of the spinal cord" },
        { id: "anat3-skull-tutorial", title: "Neuroanatomy tutorial: osteology of the skull" },
        { id: "anat3-ventricles", title: "Anatomy of the ventricles and CSF" },
        { id: "anat3-blood-supply-cns", title: "Blood supply of the central nervous system" },
        { id: "anat3-descending-tracts", title: "Anatomy of the descending tracts" },
        { id: "anat3-ascending-tracts", title: "Functional anatomy: the ascending tracts" },
        { id: "anat3-pns", title: "The peripheral nervous system" }
      ]}
    ]},
  { id: "physio", name: "Physiology", semester: "S3", status: "live",
    blurb: "Neurophysiology, muscle, senses, renal physiology, bioenergetics.",
    groups: [
      { name: "Neurophysiology", items: [
        { id: "physio-intro-neuro", title: "Introduction to neurophysiology" },
        { id: "physio-neurons", title: "Neurons and electrical communication" },
        { id: "physio-chemical", title: "Synapses and chemical communication" },
        { id: "physio-myotatic", title: "The myotatic reflexes" },
        { id: "physio-pain", title: "Physiology of pain" },
        { id: "physio-stress", title: "Physiology of stress" }
      ]},
      { name: "Muscle", items: [
        { id: "physio-muscle-1", title: "Muscle physiology, part I: skeletal muscle structure" },
        { id: "physio-muscle-2", title: "Muscle physiology, part II" },
        { id: "physio-muscle-workshop", title: "Muscle physiology workshop" }
      ]},
      { name: "Special senses", items: [
        { id: "physio-vision", title: "Physiology of vision" },
        { id: "physio-vestibular", title: "The vestibular system" },
        { id: "physio-hearing", title: "Physiology of hearing" },
        { id: "physio-taste-smell", title: "Taste and olfaction" }
      ]},
      { name: "Renal physiology", items: [
        { id: "physio-renal-intro", title: "Renal physiology 1: introduction" },
        { id: "physio-renal-nephron", title: "Renal physiology 2: physiology of the nephron" },
        { id: "physio-renal-gfr", title: "Renal physiology 3: glomerular filtration" },
        { id: "physio-renal-gfr-reg", title: "Renal physiology 4: regulation of GFR" },
        { id: "physio-renal-reabs", title: "Renal physiology 5: tubular reabsorption" },
        { id: "physio-renal-acidbase", title: "Renal physiology 6: acid-base balance" },
        { id: "physio-renal-onsite", title: "Renal physiology 7: on-site revision (GFR control and RAAS)" }
      ]},
      { name: "Bioenergetics", items: [
        { id: "physio-bioen-intro", title: "Bioenergetics 1: introduction" },
        { id: "physio-bioen-regulation", title: "Bioenergetics 2: regulation of energy metabolism" },
        { id: "physio-bioen-lipids", title: "Bioenergetics 3: lipid metabolism" },
        { id: "physio-bioen-atp", title: "Bioenergetics 4: ATP as energy source" },
        { id: "physio-bioen-balance", title: "Bioenergetics 5: energy balance" },
        { id: "physio-bioen-revision", title: "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)" },
        { id: "physio-bioen-onsite", title: "Bioenergetics 7: on-site revision (appetite and nutrients)" }
      ]}
    ] },
  { id: "semio", name: "Semiology", semester: "S3", status: "live",
    blurb: "Respiratory, cardiovascular, digestive and endocrine examination.",
    groups: [
      { name: "Respiratory", items: [
        { id: "semio-resp-symptoms", title: "Respiratory clinical symptoms" },
        { id: "semio-resp-exam", title: "Respiratory clinical examination" },
        { id: "semio-resp-syndromes", title: "Thoracic syndromes" }
      ]},
      { name: "Cardiovascular", items: [
        { id: "semio-cv-intro", title: "Cardiovascular semiology: introduction" },
        { id: "semio-cv-lhf", title: "Left heart failure" },
        { id: "semio-cv-rhf", title: "Right heart failure" },
        { id: "semio-cv-angina", title: "Angina pectoris" },
        { id: "semio-cv-arrhythmia", title: "Arrhythmias" },
        { id: "semio-cv-revision", title: "Cardiovascular revision" },
        { id: "semio-cv-onsite", title: "Cardiovascular on site revision" }
      ]},
      { name: "Digestive", items: [
        { id: "semio-gi-exam", title: "Digestive physical examination" },
        { id: "semio-gi-jaundice", title: "Jaundice" },
        { id: "semio-gi-hepatomegaly", title: "Hepatomegaly" },
        { id: "semio-gi-constipation", title: "Constipation" },
        { id: "semio-gi-vomiting", title: "Nausea and vomiting" },
        { id: "semio-gi-dysentery", title: "Dysentery" },
        { id: "semio-gi-diarrhoea", title: "Diarrhoea" },
        { id: "semio-gi-dysphagia", title: "Dysphagia" },
        { id: "semio-gi-gerd", title: "Gastro-oesophageal reflux disease" },
        { id: "semio-gi-bleeding", title: "Gastrointestinal bleeding" },
        { id: "semio-gi-ascites", title: "Ascites" }
      ]},
      { name: "Endocrine", items: [
        { id: "semio-endo-pituitary", title: "Pituitary semiology" },
        { id: "semio-endo-thyroid", title: "Thyroid semiology" },
        { id: "semio-endo-parathyroid", title: "Parathyroid semiology" },
        { id: "semio-endo-adrenal", title: "Adrenal semiology" },
        { id: "semio-endo-gonads", title: "Gonadal dysfunction semiology" },
        { id: "semio-endo-diabetes", title: "Diabetes semiology" },
        { id: "semio-endo-lipids", title: "Dyslipidaemia and hyperuricaemia semiology" }
      ]}
    ] },
  { id: "biochem", name: "Clinical Biochemistry", semester: "S3", status: "live",
    blurb: "Biochemical exploration of organs, hormones and balances.",
    groups: [
      { name: "Basics and hormones", items: [
        { id: "biochem-preanalytical", title: "Preanalytical phase of biochemical analyses" },
        { id: "biochem-thyroid", title: "Thyroid hormones" },
        { id: "biochem-adrenal-medulla", title: "Adrenal medulla hormones" },
        { id: "biochem-insulin", title: "Insulin" },
        { id: "biochem-steroids", title: "Steroid hormones" }
      ]},
      { name: "Organ exploration", items: [
        { id: "biochem-hepatic", title: "Hepatic biochemical exploration" },
        { id: "biochem-cardiac", title: "Cardiac biochemical exploration" },
        { id: "biochem-renal", title: "Renal biochemical exploration" },
        { id: "biochem-spe", title: "Serum protein electrophoresis" },
        { id: "biochem-lipids", title: "Exploration of a lipid anomaly" }
      ]},
      { name: "Balances", items: [
        { id: "biochem-calcium", title: "Calcium-phosphate balance" },
        { id: "biochem-iron", title: "Iron balance" },
        { id: "biochem-water", title: "Hydro-electrolytic balance" },
        { id: "biochem-acid-base", title: "Acid-base balance" }
      ]},
      { name: "Tutorials", items: [
        { id: "biochem-tutorial-1", title: "Tutorial 1: preanalytical phase" },
        { id: "biochem-tutorial-2", title: "Tutorial 2: thyroid hormones" },
        { id: "biochem-tutorial-3", title: "Tutorial 3: steroid hormones" },
        { id: "biochem-tutorial-4", title: "Tutorial 4: serum proteins" },
        { id: "biochem-tutorial-5", title: "Tutorial 5: lipid profile and dyslipidaemias" },
        { id: "biochem-tutorial-6", title: "Tutorial 6: liver and kidney exploration" }
      ]}
    ] },
  { id: "firstaid", name: "Vital Functions & First Aid", aliases: ["First Aid", "First Aid and Vital Functions", "Vital Functions and First Aid"], semester: "S3", status: "live",
    blurb: "Emergency care and vital functions.",
    groups: [
      { name: "Emergency care", items: [
        { id: "fa-protection", title: "Protection and alert" },
        { id: "fa-cardiac-arrest", title: "Cardiac arrest" },
        { id: "fa-bleeding", title: "Bleeding" },
        { id: "fa-trauma-burns", title: "Trauma injuries and burns" }
      ]},
      { name: "Vital functions", items: [
        { id: "fa-neural", title: "Neural function: intracranial pressure" },
        { id: "fa-cardiovascular", title: "Cardiovascular function: shock" },
        { id: "fa-respiratory", title: "Respiratory function: hypoxaemia and hypercapnia" },
        { id: "fa-renal", title: "Renal function: acute kidney injury" },
        { id: "fa-endocrine", title: "Endocrine function: endocrine crises" },
        { id: "fa-immune", title: "Immune function" },
        { id: "fa-digestive", title: "Digestive and nutrition function" }
      ]},
      { name: "Case studies", items: [
        { id: "fa-case-gi-bleeding", title: "Case study: massive upper GI bleeding" },
        { id: "fa-case-dyspnea", title: "Case studies: acute dyspnoea (asthma, pulmonary oedema, DKA)" },
        { id: "fa-case-brain-abscess", title: "Interactive case: brain abscess and raised intracranial pressure" }
      ]}
    ] },
  { id: "pathanat", name: "Pathological Anatomy", semester: "S4", status: "later",
    blurb: "Cell injury, inflammation, vasculopathy, oncology.",
    groups: [
      { name: "General pathology", items: [
        { id: "pathanat-intro", title: "Introduction to pathology" },
        { id: "pathanat-techniques", title: "Techniques in pathology" }
      ]},
      { name: "Cell injury and death", items: [
        { id: "pathanat-adaptation", title: "Cellular adaptation" },
        { id: "pathanat-cell-injury", title: "Cell injury: causes and pathogenesis" },
        { id: "pathanat-cell-death", title: "Cell death: necrosis and apoptosis" }
      ]},
      { name: "Inflammation", items: [
        { id: "pathanat-inflammation-acute", title: "Acute inflammation and repair" }
      ]},
      { name: "Vascular pathology", items: [
        { id: "pathanat-vascular", title: "Vascular pathology: haemodynamics and oedema" }
      ]},
      { name: "Oncology", items: [
        { id: "pathanat-onco-intro", title: "Neoplasia: introduction to tumours" },
        { id: "pathanat-carcinogenesis", title: "Carcinogenesis and the hallmarks of cancer" }
      ]}
    ]},
  { id: "history", name: "History and Art of Medicine", semester: "S3", status: "live",
    blurb: "How medicine became what it is, and the human side of care.",
    groups: [
      { name: "Booklet 2026-2027", items: [
        { id: "history-booklet", title: "History of medicine booklet: why study it, anatomy and physiology" }
      ]},
      { name: "History of medicine", items: [
        { id: "history-physiology", title: "History of physiology" },
        { id: "history-pathology", title: "History of pathology" },
        { id: "history-pharmacology", title: "History of pharmacology" },
        { id: "history-epidemics", title: "Epidemics in history" },
        { id: "history-technology", title: "History of medical technology" },
        { id: "history-surgery", title: "History of surgery" }
      ]},
      { name: "Medical art", items: [
        { id: "history-medical-art", title: "The art of medicine: emotions, self-care and understanding others" },
        { id: "history-art-medicine", title: "Art and medicine: observation, storytelling and emotional intelligence" }
      ]}
    ]},
  { id: "parasito", name: "Parasitology and Mycology", semester: "S4", status: "later",
    blurb: "Protozoa, helminths and medical mycology.",
    groups: [
      { name: "General parasitology", items: [
        { id: "parasito-intro", title: "Introduction to parasitology" },
        { id: "parasito-diagnosis", title: "Diagnosis in parasitology" }
      ]},
      { name: "Protozoa", items: [
        { id: "parasito-amoebiasis", title: "Amoebiasis" },
        { id: "parasito-flagellates", title: "Intestinal and urogenital flagellates" },
        { id: "parasito-coccidiosis", title: "Intestinal coccidioses and blastocystosis" },
        { id: "parasito-malaria", title: "Malaria" },
        { id: "parasito-toxoplasmosis", title: "Toxoplasmosis" },
        { id: "parasito-leishmaniasis", title: "Leishmaniasis" }
      ]},
      { name: "Helminths", items: [
        { id: "parasito-nematodes", title: "Intestinal nematodes: pinworm, Ascaris, whipworm" },
        { id: "parasito-hookworm-strongyloides", title: "Hookworms and strongyloidiasis" },
        { id: "parasito-distomatosis", title: "Distomatoses (flukes)" },
        { id: "parasito-bilharzia", title: "Schistosomiasis (bilharzia)" },
        { id: "parasito-hydatidosis", title: "Hydatidosis (hydatid cyst)" }
      ]},
      { name: "Mycology", items: [
        { id: "parasito-candidiasis", title: "Candidiasis" },
        { id: "parasito-malassezioses", title: "Malassezioses (pityriasis versicolor)" },
        { id: "parasito-cryptococcosis", title: "Cryptococcosis" },
        { id: "parasito-aspergillosis", title: "Aspergillosis" },
        { id: "parasito-pneumocystosis", title: "Pneumocystosis" }
      ]}
    ]},
  { id: "infectious", name: "Infectious Diseases", semester: "S4", status: "later",
    blurb: "Anti-infectives, HIV, meningitis, zoonoses, prolonged fever.",
    groups: [
      { name: "Anti-infective therapy", items: [
        { id: "infect-atb-principles", title: "Principles of antibiotic therapy" },
        { id: "infect-antivirals", title: "Antiviral drugs for systemic use" },
        { id: "infect-antifungals", title: "Antifungal drugs for invasive fungal infections" }
      ]},
      { name: "HIV infection", items: [
        { id: "infect-hiv", title: "HIV/AIDS infection" },
        { id: "infect-hiv-manifestations", title: "Other clinical manifestations of AIDS" }
      ]},
      { name: "Bacterial and viral infections", items: [
        { id: "infect-meningitis", title: "Community-acquired bacterial meningitis" },
        { id: "infect-cholera", title: "Cholera" },
        { id: "infect-tiac", title: "Collective foodborne toxi-infections (TIAC)" },
        { id: "infect-leptospirosis", title: "Leptospirosis" },
        { id: "infect-rickettsiosis", title: "Rickettsioses: Mediterranean spotted fever" },
        { id: "infect-rabies", title: "Rabies" }
      ]},
      { name: "Syndromes", items: [
        { id: "infect-prolonged-fever", title: "Prolonged fever (fever of unknown origin)" }
      ]}
    ]},
  { id: "pharma", name: "Pharmacology", semester: "S4", status: "later",
    blurb: "Pharmacodynamics, metabolism, interactions, trials, safety, asthma drugs.",
    groups: [
      { name: "General pharmacology", items: [
        { id: "pharma-dynamics", title: "Pharmacodynamics" },
        { id: "pharma-biotransformation", title: "Biotransformation (drug metabolism)" },
        { id: "pharma-trials", title: "Clinical trials and new drug development" },
        { id: "pharma-vigilance", title: "Pharmacovigilance" },
        { id: "pharma-interactions", title: "Drug interactions" }
      ]},
      { name: "Systemic pharmacology", items: [
        { id: "pharma-asthma", title: "Drugs for asthma and COPD" }
      ]}
    ]},
  { id: "toxico", name: "Toxicology", semester: "S4", status: "later",
    blurb: "Toxicants, toxicokinetics, preclinical testing, systemic toxicity.",
    groups: [
      { name: "Toxicology", items: [
        { id: "toxico-intro", title: "Introduction to toxicology" },
        { id: "toxico-kinetics", title: "Toxicokinetics" },
        { id: "toxico-experimental", title: "Experimental (preclinical) toxicology" },
        { id: "toxico-systemic", title: "Systemic toxicology" }
      ]}
    ]}
  /* Radiology removed: no lectures yet and not taught this year. Its past papers stay in papers.js (subject "radio") and reappear if the subject is added back. */
];

/* ---------- 1st Year Anglo (Semester 1) ---------- */
SINA.subjects.push(
  { id: "term1", name: "Medical Terminology", semester: "S1", program: "y1-anglo", status: "live",
    blurb: "Word parts, then the vocabulary of each body system.",
    groups: [
      { name: "Medical terminology", items: [
        { id: "term1-intro", title: "Introduction to medical terminology" },
        { id: "term1-cardio", title: "Cardiovascular system" },
        { id: "term1-resp", title: "Respiratory system" },
        { id: "term1-gi", title: "Digestive system" },
        { id: "term1-endocrine", title: "Endocrine system" },
        { id: "term1-nervous", title: "Nervous system" },
        { id: "term1-immune", title: "Immune system" },
        { id: "term1-repro", title: "Reproductive system" },
        { id: "term1-msk", title: "Musculoskeletal system" },
        { id: "term1-skin", title: "Integumentary system" }
      ]}
    ]},
  { id: "learn1", name: "Learning Methods", semester: "S1", program: "y1-anglo", status: "live",
    blurb: "How memory works and how to study efficiently.",
    groups: [
      { name: "Learning methods", items: [
        { id: "learn1-neuroscience", title: "Learning methodologies: the neuroscience of effective learning" }
      ]}
    ]},
  { id: "pubhealth1", name: "Public Health", semester: "S1", program: "y1-anglo", status: "live",
    blurb: "Health, determinants, prevention and promotion, indicators, epidemiology, biostatistics.",
    groups: [
      { name: "Public health", items: [
        { id: "pubhealth1-intro", title: "Introduction to public health" },
        { id: "pubhealth1-determinants", title: "Determinants of health" },
        { id: "pubhealth1-approaches", title: "Public health approaches: prevention and health promotion" },
        { id: "pubhealth1-health-system", title: "The Moroccan health system and the WHO building blocks" },
        { id: "pubhealth1-health-system-performance", title: "Health system performance and typologies" }
      ]},
      { name: "Epidemiology and biostatistics", items: [
        { id: "pubhealth1-indicators", title: "Health indicators and measures of disease frequency" },
        { id: "pubhealth1-epidemiology", title: "Introduction to epidemiology" },
        { id: "pubhealth1-biostat", title: "Introduction to biostatistics" }
      ]}
    ]},
  { id: "genetics1", name: "Genetics", semester: "S1", program: "y1-anglo", status: "live",
    blurb: "From DNA structure to mutations and hereditary transmission.",
    groups: [
      { name: "Molecular genetics", items: [
        { id: "genetics1-intro", title: "Introduction to molecular genetics: nucleic acids" },
        { id: "genetics1-genome", title: "The human genome: DNA structure and organisation" },
        { id: "genetics1-replication", title: "DNA replication" },
        { id: "genetics1-transcription", title: "DNA transcription" },
        { id: "genetics1-rna-processing", title: "Post-transcriptional RNA processing" },
        { id: "genetics1-translation", title: "Gene expression: translation" },
        { id: "genetics1-mutation", title: "Gene mutation" },
        { id: "genetics1-chromosomal", title: "Chromosomal anomalies: detection and characterisation" },
        { id: "genetics1-heredity", title: "Hereditary disease transmission" },
        { id: "genetics1-diagnostic-techniques", title: "Genetic diagnostic techniques: cytogenetic and molecular approaches" }
      ]}
    ]},
  { id: "cellbio1", name: "Cell Biology", semester: "S1", program: "y1-anglo", status: "live",
    blurb: "Study methods, plasma membrane, cytoskeleton, cell cycle and nucleus.",
    groups: [
      { name: "Cell biology", items: [
        { id: "cellbio1-methods", title: "Cell study methods: microscopy, histology and cell culture" },
        { id: "cellbio1-membrane", title: "The plasma membrane: structure, exchanges and signalling" },
        { id: "cellbio1-cytoskeleton", title: "The cytosol and the cytoskeleton" },
        { id: "cellbio1-organelles", title: "Cell organelles: endomembrane system, peroxisomes and mitochondria" },
        { id: "cellbio1-cycle-nucleus", title: "The cell cycle and the nucleus" },
        { id: "cellbio1-apoptosis-aging", title: "Apoptosis and cell aging" }
      ]},
      { name: "Tutorials", items: [
        { id: "cellbio1-tutorial-1", title: "Tutorial 1: study methods and plasma membrane" },
        { id: "cellbio1-practical-1", title: "Practical work 1: oral smear and onion epidermis" },
        { id: "cellbio1-tutorial-2", title: "Tutorial 2: cytoskeleton, organelles, cell cycle and nucleus" },
        { id: "cellbio1-practice-mcqs", title: "Cell biology practice MCQs: chapters 1 to 4" }
      ]}
    ]},
  { id: "physics1", name: "Physics", semester: "S1", program: "y1-anglo", status: "live",
    blurb: "Biophysics of the internal environment and major functions.",
    groups: [
      { name: "General", items: [
        { id: "physics1-units", title: "Quantities, units and measurement uncertainties" }
      ]},
      { name: "States of matter and energetics", items: [
        { id: "physics1-states", title: "Physical states of matter" },
        { id: "physics1-water", title: "Biophysics of water and solutions" },
        { id: "physics1-gases", title: "Biophysics of the gaseous state" },
        { id: "physics1-energetics", title: "Energetics: work, potentials and chemical potential" },
        { id: "physics1-exercises", title: "Physics exercises: gases, solutions and diving" }
      ]},
      { name: "Free displacements of matter", items: [
        { id: "physics1-viscosity", title: "Viscosity applied to biological fluids" },
        { id: "physics1-migration", title: "Migration movements" },
        { id: "physics1-diffusion", title: "Membranes and simple elementary phenomena" },
        { id: "physics1-convection", title: "Convection: movement of fluids, Bernoulli and Poiseuille" }
      ]},
      { name: "Membranes and major functions", items: [
        { id: "physics1-osmosis", title: "Osmotic phenomena" },
        { id: "physics1-fluid-transfers", title: "Fluid transfers in the organism" },
        { id: "physics1-bioelectric", title: "Bioelectric potentials: resting and action potentials" },
        { id: "physics1-circulation", title: "Biophysics of the blood circulation" },
        { id: "physics1-respiration", title: "Biophysics of respiration" },
        { id: "physics1-acid-base", title: "Acid-base balance" },
        { id: "physics1-acid-base-exercises", title: "Acid-base balance exercises" }
      ]}
    ]},
  { id: "biophys1", name: "Biophysics", semester: "S1", program: "y1-anglo", status: "live",
    blurb: "Radioactivity, radiation and protection, optics of vision, hearing.",
    groups: [
      { name: "Ionising radiation", items: [
        { id: "biophys1-radioactivity", title: "Radioactivity: general concepts" },
        { id: "biophys1-interactions", title: "Radiation-matter interactions, detection and dosimetry" },
        { id: "biophys1-radiobiology", title: "Radiobiology: biological effects of ionising radiation" },
        { id: "biophys1-radioprotection", title: "Radiation protection and safety in the medical sector" },
        { id: "biophys1-ir-applications", title: "Medical applications of ionising radiation" },
        { id: "biophys1-practice-qcm", title: "Biophysics practice QCM: radiation, nuclear medicine and vision" },
        { id: "biophys1-exercises-radioactivity", title: "Biophysics exercises 1: radioactivity, decay and attenuation" },
        { id: "biophys1-exercises-radiobiology", title: "Biophysics exercises 2: X-rays, radiobiology and radiation protection" }
      ]},
      { name: "Senses", items: [
        { id: "biophys1-optics", title: "Geometrical optics applied to vision" },
        { id: "biophys1-hearing", title: "Biophysics of hearing" },
        { id: "biophys1-hearing-exercises", title: "Hearing exercises: biophysics of sound and the ear" },
        { id: "biophys1-exercises-optics", title: "Biophysics exercises 3: optics of the eye" }
      ]}
    ]},
  { id: "chem1", name: "Chemistry", semester: "S1", program: "y1-anglo", status: "live",
    blurb: "General chemistry: atoms, periodic table, bonds, solutions. Organic chemistry: nomenclature, isomerism and stereochemistry, electronic effects and reactions.",
    groups: [
      { name: "General chemistry", items: [
        { id: "chem1-matter", title: "Structure of matter: the atom and its nucleus" },
        { id: "chem1-bohr", title: "Models of the atom: Rutherford, quantum theory and Bohr" },
        { id: "chem1-quantum", title: "Quantum mechanics, quantum numbers and atomic orbitals" },
        { id: "chem1-configuration", title: "Atomic orbitals and electron configuration" },
        { id: "chem1-periodic", title: "The periodic table" },
        { id: "chem1-bonds", title: "Chemical bonds" },
        { id: "chem1-solutions", title: "Chemistry in solutions" }
      ]},
      { name: "Organic chemistry", items: [
        { id: "chem1-org-intro", title: "Introduction: carbon, hybridization and formulas" },
        { id: "chem1-org-nomenclature", title: "IUPAC nomenclature" },
        { id: "chem1-org-isomerism", title: "Isomerism, projections and conformations" },
        { id: "chem1-org-stereochemistry", title: "Stereochemistry: E/Z, chirality and R/S" },
        { id: "chem1-org-effects-reactions", title: "Electronic effects and reaction mechanisms" }
      ]},
      { name: "Tutorials", items: [
        { id: "chem1-org-tutorial-1", title: "Tutorial 1: hybridization, functional groups, names and isomers" },
        { id: "chem1-org-tutorial-2", title: "Tutorial 2: stereochemistry" },
        { id: "chem1-org-tutorial-3", title: "Tutorial 3: electronic effects, acidity and basicity" },
        { id: "chem1-org-tutorial-4", title: "Tutorial 4: reactions of alkenes and alkynes" },
        { id: "chem1-org-tutorial-5", title: "Tutorial 5: aromatic compounds and electrophilic substitution" },
        { id: "chem1-gen-tutorial-1", title: "General chemistry tutorial 1: atom, isotopes and binding energy" },
        { id: "chem1-gen-tutorial-2", title: "General chemistry tutorial 2: hydrogen spectrum and electron configurations" },
        { id: "chem1-gen-tutorial-3", title: "General chemistry tutorial 3: configurations, quantum numbers and hybridisation" }
      ]}
    ]},
  { id: "anat1", name: "Anatomy 1", semester: "S1", program: "y1-anglo", status: "live",
    blurb: "Introduction to anatomy, the upper limb and the thorax.",
    groups: [
      { name: "Introduction", items: [
        { id: "anat1-intro", title: "Introduction to anatomy" }
      ]},
      { name: "Upper limb", items: [
        { id: "anat1-upper-skeleton", title: "The skeleton of the upper limb" },
        { id: "anat1-shoulder", title: "The shoulder: pectoral region and axilla" },
        { id: "anat1-scapular", title: "The scapular region and deltoid" },
        { id: "anat1-arm", title: "The arm: compartments and brachial canal" },
        { id: "anat1-cubital-fold", title: "The cubital fold (antecubital fossa)" },
        { id: "anat1-forearm", title: "Topographic anatomy of the forearm" },
        { id: "anat1-hand-muscles", title: "Muscular compartments of the hand" },
        { id: "anat1-hand-vessels-nerves", title: "Vascularisation and innervation of the hand" },
        { id: "anat1-surface-joints", title: "Surface anatomy and joints of the upper limb" }
      ]},
      { name: "Thorax", items: [
        { id: "anat1-thorax-overview", title: "Thorax part 1: overview" },
        { id: "anat1-thorax-osteology", title: "Thorax part 2: osteology" },
        { id: "anat1-thorax-myology", title: "Thorax part 3: myology" },
        { id: "anat1-thorax-walls", title: "Thorax part 4: thoracic walls and breast" },
        { id: "anat1-heart", title: "Thorax part 5: the heart" },
        { id: "anat1-aorta", title: "Thorax parts 6-7: great vessels and superior mediastinum" },
        { id: "anat1-respiratory", title: "Thorax part 8: lungs and respiratory system" }
      ]}
    ]},
  { id: "biochem1", name: "Biochemistry", semester: "S1", program: "y1-anglo", status: "live",
    blurb: "Structural and metabolic biochemistry.",
    groups: [
      { name: "Structural biochemistry", items: [
        { id: "biochem1-amino-acids", title: "Introduction to biochemistry and amino acids" },
        { id: "biochem1-proteins", title: "Peptides and proteins" },
        { id: "biochem1-enzymes", title: "Enzymes and coenzymes" },
        { id: "biochem1-carbohydrates", title: "Carbohydrates: structure and classification" },
        { id: "biochem1-lipids", title: "Lipids: structure, classes and lipoproteins" },
        { id: "biochem1-nucleotides", title: "Nucleotides and nucleic acids" }
      ]},
      { name: "Metabolic biochemistry", items: [
        { id: "biochem1-carb-metabolism", title: "Carbohydrate metabolism" },
        { id: "biochem1-lipid-metabolism", title: "Lipid metabolism" },
        { id: "biochem1-aa-metabolism", title: "Amino acid metabolism and the urea cycle" },
        { id: "biochem1-mcq-tutorials", title: "Biochemistry MCQ tutorials: practice set" }
      ]}
    ]},
);

SINA.subjects.push(
  { id: "immuno1", name: "Immunology", semester: "S2", program: "y1-anglo", status: "live",
    blurb: "Lymphoid organs, immune cells, antigens, antibodies, complement, innate and adaptive responses.",
    groups: [
      { name: "Lectures", items: [
        { id: "immuno1-lymphoid", title: "Lymphoid organs and lymphocyte selection" },
        { id: "immuno1-cells", title: "Hematopoiesis and cells of the immune system" },
        { id: "immuno1-antigens", title: "Antigens" },
        { id: "immuno1-immunoglobulins", title: "Immunoglobulins and antibody functions" },
        { id: "immuno1-complement", title: "The complement system" },
        { id: "immuno1-dynamics", title: "Dynamics of the immune response" },
        { id: "immuno1-anti-infectious", title: "Anti-infectious immunity" }
      ]},
      { name: "Tutorials", items: [
        { id: "immuno1-innate", title: "Innate immunity" },
        { id: "immuno1-inflammation", title: "The inflammatory response" },
        { id: "immuno1-phagocytosis", title: "Phagocytosis and microbicidal processes" },
        { id: "immuno1-mhc", title: "MHC and antigen-presenting cells" },
        { id: "immuno1-testing", title: "Immunological testing" }
      ]}
    ]},
  { id: "anat2", name: "Anatomy 2", semester: "S2", program: "y1-anglo", status: "live",
    blurb: "Abdomen and pelvis: wall, digestive organs, vessels, nerves, perineum.",
    groups: [
      { name: "Abdominal wall and digestive tract", items: [
        { id: "anat2-abdominal-wall", title: "Abdominal wall and inguinal canal" },
        { id: "anat2-peritoneum", title: "Peritoneum and compartments of the peritoneal cavity" },
        { id: "anat2-stomach-oesophagus", title: "Oesophagus and stomach" },
        { id: "anat2-small-intestine", title: "The small intestine" },
        { id: "anat2-colon", title: "The colon and appendix" }
      ]},
      { name: "Liver, pancreas and spleen", items: [
        { id: "anat2-liver", title: "The liver" },
        { id: "anat2-biliary", title: "The biliary system" },
        { id: "anat2-pancreas", title: "The pancreas" },
        { id: "anat2-spleen", title: "The spleen" }
      ]},
      { name: "Vessels, nerves and pelvis", items: [
        { id: "anat2-vessels", title: "Blood vessels of the abdomen" },
        { id: "anat2-lymph-nerves", title: "Lymphatics and innervation of the abdomen" },
        { id: "anat2-pelvic-vessels", title: "Pelvic vessels, lymphatics and autonomic nerves" },
        { id: "anat2-perineum", title: "Perineum and pelvic floor" }
      ]},
      { name: "Lower limb", items: [
        { id: "anat2-lower-limb-skeleton", title: "Skeleton of the lower limb" }
      ]}
    ]},
  { id: "hemato1", name: "Hematology", semester: "S2", program: "y1-anglo", status: "live",
    blurb: "Blood cells, haematopoiesis, anaemias, haemostasis and transfusion.",
    groups: [
      { name: "Blood cells and haematopoiesis", items: [
        { id: "hemato1-intro", title: "Introduction to haematology" },
        { id: "hemato1-haematopoiesis", title: "Haematopoiesis" },
        { id: "hemato1-rbc", title: "Red blood cells and erythropoiesis" },
        { id: "hemato1-iron", title: "Iron metabolism" },
        { id: "hemato1-b9-b12", title: "Vitamin B9 and B12 metabolism" },
        { id: "hemato1-cbc", title: "The complete blood count" },
        { id: "hemato1-anaemias", title: "Anaemias" },
        { id: "hemato1-wbc-1", title: "White blood cells, part I" },
        { id: "hemato1-wbc-2", title: "White blood cells, part II" }
      ]},
      { name: "Haemostasis", items: [
        { id: "hemato1-haemostasis", title: "Introduction to haemostasis" },
        { id: "hemato1-primary", title: "Primary haemostasis" },
        { id: "hemato1-coagulation", title: "Coagulation (secondary haemostasis)" },
        { id: "hemato1-fibrinolysis", title: "Fibrinolysis" },
        { id: "hemato1-platelets", title: "Thrombocytopenia and thrombocytosis" },
        { id: "hemato1-bleeding", title: "Approach to the bleeding patient" }
      ]},
      { name: "Clinical haematology", items: [
        { id: "hemato1-transfusion", title: "Blood groups and transfusion" },
        { id: "hemato1-splenomegaly", title: "Splenomegaly" },
        { id: "hemato1-lymphadenopathy", title: "Lymphadenopathy" }
      ]}
    ]},
  { id: "embryo1", name: "Embryology", semester: "S2", program: "y1-anglo", status: "live",
    blurb: "From gametes to the fetus: early development, placenta and membranes, and the digestive system.",
    groups: [
      { name: "Early development", items: [
        { id: "embryo1-gametogenesis", title: "Gametogenesis" },
        { id: "embryo1-implantation", title: "Fertilisation to implantation" },
        { id: "embryo1-gastrulation", title: "Gastrulation and neurulation" },
        { id: "embryo1-folding", title: "Folding, somites and organogenesis" }
      ]},
      { name: "Placenta, membranes and fetal period", items: [
        { id: "embryo1-placenta", title: "The placenta" },
        { id: "embryo1-membranes", title: "Fetal membranes and fetal assessment" },
        { id: "embryo1-fetal-period", title: "The fetal period" }
      ]},
      { name: "Systems development", items: [
        { id: "embryo1-git", title: "Development of the digestive system" },
        { id: "embryo1-heart", title: "Development of the heart and fetal circulation" }
      ]}
    ]},
  { id: "histo1", name: "Histology", semester: "S2", program: "y1-anglo", status: "live",
    blurb: "The four basic tissues, blood, and the histology of the digestive and urinary systems.",
    groups: [
      { name: "Basic tissues", items: [
        { id: "histo1-intro", title: "Introduction to histology" },
        { id: "histo1-epithelium", title: "Epithelial tissue" },
        { id: "histo1-connective", title: "Connective tissue" },
        { id: "histo1-cartilage", title: "Cartilage" },
        { id: "histo1-bone", title: "Bone" },
        { id: "histo1-blood", title: "Blood" },
        { id: "histo1-muscle", title: "Muscle tissue" },
        { id: "histo1-nervous", title: "Nervous tissue" }
      ]},
      { name: "Organ histology", items: [
        { id: "histo1-git", title: "Histology of the digestive system" },
        { id: "histo1-urinary", title: "Histology of the urinary system" },
        { id: "histo1-circulatory", title: "Histology of the circulatory and lymphatic system" }
      ]}
    ]},
  { id: "bacterio1", name: "Bacteriology", semester: "S2", program: "y1-anglo", status: "live",
    blurb: "Bacterial structure, genetics, pathogenesis and antibiotics, then the main respiratory and enteric pathogens.",
    groups: [
      { name: "Fundamental bacteriology", items: [
        { id: "bacterio1-structure", title: "Bacterial structure, nutrition and metabolism" },
        { id: "bacterio1-genetics", title: "Bacterial genetics" },
        { id: "bacterio1-host", title: "Host-pathogen interactions" },
        { id: "bacterio1-antibiotics", title: "Antibiotics" }
      ]},
      { name: "Systematic bacteriology", items: [
        { id: "bacterio1-pyogenes", title: "Streptococcus pyogenes" },
        { id: "bacterio1-pneumoniae", title: "Streptococcus pneumoniae" },
        { id: "bacterio1-haemophilus", title: "Haemophilus influenzae type b" },
        { id: "bacterio1-mycobacteria", title: "Mycobacteria and tuberculosis" },
        { id: "bacterio1-chlamydia", title: "Chlamydia pneumoniae" },
        { id: "bacterio1-bordetella", title: "Bordetella pertussis" },
        { id: "bacterio1-mycoplasma", title: "Mycoplasma" },
        { id: "bacterio1-enterobacteria-1", title: "Enterobacteriaceae I: E. coli and Klebsiella" },
        { id: "bacterio1-enterobacteria-2", title: "Enterobacteriaceae II: Salmonella, Enterobacter and Proteus" }
      ]}
    ]},
  { id: "physio1", name: "Physiology", semester: "S2", program: "y1-anglo", status: "live",
    blurb: "Heart, circulation and lungs, the digestive system from mouth to microbiota, and the basics of endocrinology.",
    groups: [
      { name: "Cardiovascular and respiratory physiology", items: [
        { id: "physio1-cardiovascular", title: "The cardiovascular system" },
        { id: "physio1-heart", title: "Physiology of the heart" },
        { id: "physio1-cardiac-cycle", title: "The cardiac cycle and cardiac output" },
        { id: "physio1-ecg", title: "Electrocardiography (ECG)" },
        { id: "physio1-coronary", title: "Physiology of the coronary circulation" },
        { id: "physio1-vascular", title: "The vascular system" },
        { id: "physio1-cv-overview", title: "Overview of the cardiovascular system (revision)" },
        { id: "physio1-respiratory", title: "Introduction to the respiratory system" },
        { id: "physio1-lung-volumes", title: "Lung volumes and capacities" },
        { id: "physio1-lung-compliance", title: "Lung compliance and surfactant" },
        { id: "physio1-gas-transport", title: "Transport of O₂ and CO₂ in the blood" },
        { id: "physio1-chronic-resp-failure", title: "Physiology of chronic respiratory failure (COPD)" },
        { id: "physio1-pulmonary-vascular", title: "Pulmonary vascular physiology" }
      ]},
      { name: "Digestive physiology", items: [
        { id: "physio1-gi-intro", title: "Introduction to digestive physiology" },
        { id: "physio1-oral", title: "Saliva, mastication and deglutition" },
        { id: "physio1-oesophagus", title: "Oesophageal motility" },
        { id: "physio1-gastric-motility", title: "Gastric motility" },
        { id: "physio1-gastric-secretion", title: "Gastric secretion" },
        { id: "physio1-pancreas", title: "Exocrine pancreas" },
        { id: "physio1-bile", title: "Biliary secretion and excretion" },
        { id: "physio1-small-intestine-motility", title: "Small intestine motility" },
        { id: "physio1-absorption", title: "Intestinal absorption" },
        { id: "physio1-colon-motility", title: "Colon motility" },
        { id: "physio1-anorectal", title: "Anorectal motility" },
        { id: "physio1-microbiota", title: "Intestinal microbiota" }
      ]},
      { name: "Endocrine physiology", items: [
        { id: "physio1-endocrine-intro", title: "Introduction to endocrine physiology" },
        { id: "physio1-hypothalamus-pituitary", title: "Hypothalamus and pituitary" },
        { id: "physio1-thyroid", title: "Thyroid physiology" },
        { id: "physio1-adrenal", title: "Adrenal gland physiology" },
        { id: "physio1-endocrine-pancreas", title: "Endocrine pancreas: insulin and glucagon" },
        { id: "physio1-gonads", title: "Physiology of the gonads: female and male" },
        { id: "physio1-calcium", title: "Parathyroid hormone, vitamin D and calcium homeostasis" }
      ]},
      { name: "Tutorials", items: [
        { id: "physio1-spirometry-tutorial", title: "Tutorial: spirometry and functional respiratory exploration" },
        { id: "physio1-tuto-malabsorption", title: "Tutorial: chronic diarrhoea and malabsorption after ileal resection" },
        { id: "physio1-tuto-jaundice", title: "Tutorial: jaundice and bilirubin" },
        { id: "physio1-tuto-achalasia", title: "Tutorial: dysphagia and achalasia" }
      ]}
    ]
  },
  { id: "viro1", name: "Virology", semester: "S2", program: "y1-anglo", status: "live",
    blurb: "How viruses work and how we diagnose, prevent and treat them, then the main human viruses: influenza, measles, hepatitis, HIV, herpes, HPV, rabies and gastroenteritis.",
    groups: [
      { name: "General virology", items: [
        { id: "viro1-intro", title: "Introduction to medical virology" },
        { id: "viro1-diagnosis", title: "Laboratory diagnosis of viral infections" },
        { id: "viro1-vaccines-antivirals", title: "Vaccines and antiviral therapy" }
      ]},
      { name: "Respiratory viruses", items: [
        { id: "viro1-orthomyxo-paramyxo", title: "Influenza, measles, RSV and parainfluenza" },
        { id: "viro1-coronaviridae", title: "Coronaviridae: human coronaviruses, SARS, MERS and COVID-19" }
      ]},
      { name: "Systemic and organ viruses", items: [
        { id: "viro1-hepatitis", title: "Viral hepatitis" },
        { id: "viro1-retroviruses", title: "Retroviruses: HIV and HTLV" },
        { id: "viro1-herpesviruses", title: "Herpesviruses" },
        { id: "viro1-hpv", title: "Human papillomavirus (HPV)" },
        { id: "viro1-rabies", title: "Rabies" },
        { id: "viro1-gastroenteritis", title: "Viral gastroenteritis" }
      ]}
    ]
  }
);

/* Years and programs shown in the selector (top left). Subjects without a "program"
   field belong to DEFAULT_PROGRAM. To add 1st-year subjects, give them program: "y1-anglo" etc. */
SINA.programs = [
  { id: "y1-anglo" },
  { id: "y2-anglo" }
];
/* 1st and 2nd Year Franco and 3rd Year Anglo were removed until there is content for them.
   To bring one back, add it to the list above (its name is already in js/i18n.js). */
SINA.DEFAULT_PROGRAM = "y2-anglo";
SINA.subjects.forEach(function (s) { if (!s.program) s.program = SINA.DEFAULT_PROGRAM; });

/* Upcoming midterms (fallback copy of the Midterms tab of the Sina Sheet, used when the Sheet cannot be read): the lectures listed here get the blue "On the midterm" label
   and appear on the "Upcoming midterm lectures" page for their year. */
/* A line of text shown under an exam's name, looked up by the exam name used in the Sheet. */
SINA.examNotes = {
 "Anatomy tutorial": "Lectures linked aren't the official ones, these are based on the ones from last year."
};
SINA.midterms = [
 {"id": "anat1-midterm", "program": "y1-anglo", "subject": "anat1", "subjects": ["anat1"], "title": "Anatomy tutorial", "date": "2026-12-11", "groups": [{"name": "Upper limb", "items": ["anat1-upper-skeleton", "anat1-shoulder", "anat1-scapular", "anat1-arm", "anat1-cubital-fold", "anat1-forearm", "anat1-hand-muscles", "anat1-hand-vessels-nerves", "anat1-surface-joints"], "tbc": false}], "notes": {}, "tbc": false, "part": false, "auto": false},
 {"id": "anat1-midterm", "program": "y1-anglo", "subject": "anat1", "subjects": ["anat1"], "title": "Anatomy midterm", "date": "2026-12-01", "groups": [{"name": "Introduction", "items": ["anat1-intro"], "tbc": false}, {"name": "Upper limb", "items": ["anat1-upper-skeleton", "anat1-shoulder", "anat1-scapular", "anat1-arm", "anat1-cubital-fold", "anat1-forearm", "anat1-hand-muscles", "anat1-hand-vessels-nerves", "anat1-surface-joints"], "tbc": false}, {"name": "Thorax", "items": ["anat1-thorax-overview", "anat1-thorax-osteology", "anat1-thorax-myology", "anat1-thorax-walls", "anat1-heart", "anat1-aorta", "anat1-respiratory"], "tbc": false}], "notes": {}, "tbc": false, "part": false, "auto": false},
 {"id":"physio-midterm","program":"y2-anglo","subject":"physio","subjects":["physio"],"title":"Nephro/Bioenergetics","date":"2026-12-01","groups":[{"name":"Renal physiology","items":["physio-renal-intro","physio-renal-nephron","physio-renal-gfr"],"tbc":false},{"name":"Bioenergetics","items":["physio-bioen-intro","physio-bioen-regulation","physio-bioen-lipids"],"tbc":false}],"notes":{},"tbc":false,"part":false,"auto":false},
 {
  "id": "semio-midterm",
  "program": "y2-anglo",
  "subject": "semio",
  "subjects": [
   "semio"
  ],
  "title": "Semio Gastro/Endocrino",
  "date": "2026-11-10",
  "groups": [
   {
    "name": "Digestive",
    "items": [
     "semio-gi-exam",
     "semio-gi-jaundice",
     "semio-gi-constipation",
     "semio-gi-vomiting",
     "semio-gi-gerd",
     "semio-gi-bleeding"
    ],
    "tbc": false
   },
   {
    "name": "Endocrine",
    "items": [
     "semio-endo-pituitary",
     "semio-endo-thyroid",
     "semio-endo-adrenal",
     "semio-endo-diabetes"
    ],
    "tbc": false
   }
  ],
  "tbc": false,
  "auto": false,
  "notes": {
   "semio-endo-pituitary": "acromegaly, prolactinoma, pituitary tumour (mass effect)",
   "semio-endo-adrenal": "Cushing syndrome, adrenal insufficiency, phaeochromocytoma",
   "semio-endo-diabetes": "the symptoms that reveal the disease"
  },
  "part": false
 },
 {
  "id": "physics1-biophys1-midterm",
  "program": "y1-anglo",
  "subject": "physics1",
  "subjects": [
   "physics1",
   "biophys1"
  ],
  "title": "Physics/Biophysics midterm",
  "date": "2026-11-10",
  "groups": [
   {
    "name": "Physics: General",
    "items": [
     "physics1-units"
    ]
   },
   {
    "name": "Physics: States of matter and energetics",
    "items": [
     "physics1-states",
     "physics1-water",
     "physics1-gases",
     "physics1-energetics"
    ]
   },
   {
    "name": "Physics: Free displacements of matter",
    "items": [
     "physics1-viscosity",
     "physics1-migration",
     "physics1-diffusion"
    ]
   },
   {
    "name": "Physics: Membranes and major functions",
    "items": [
     "physics1-osmosis",
     "physics1-fluid-transfers",
     "physics1-circulation",
     "physics1-respiration",
     "physics1-acid-base"
    ]
   },
   {
    "name": "Biophysics: Ionising radiation",
    "items": [
     "biophys1-radioactivity",
     "biophys1-interactions",
     "biophys1-radiobiology",
     "biophys1-radioprotection"
    ]
   },
   {
    "name": "Biophysics: Senses",
    "items": [
     "biophys1-optics",
     "biophys1-hearing"
    ]
   }
  ],
  "tbc": true,
  "auto": true
 },
 {
  "id": "anat3-midterm",
  "program": "y2-anglo",
  "subject": "anat3",
  "subjects": [
   "anat3"
  ],
  "title": "ENT/Neuroanat",
  "date": "2026-11-17",
  "groups": [
   {
    "name": "ENT",
    "items": [
     "anat3-ear-1",
     "anat3-ear-2",
     "anat3-thyroid",
     "anat3-larynx"
    ],
    "tbc": false
   },
   {
    "name": "Neuroanatomy",
    "items": [
     "anat3-neuro-intro",
     "anat3-cerebrum",
     "anat3-diencephalon",
     "anat3-brainstem",
     "anat3-cerebellum",
     "anat3-spinal-cord",
     "anat3-ventricles"
    ],
    "tbc": false
   }
  ],
  "notes": {},
  "tbc": false,
  "part": true,
  "auto": false
 },
 {
  "id": "pubhealth1-midterm",
  "program": "y1-anglo",
  "subject": "pubhealth1",
  "subjects": [
   "pubhealth1"
  ],
  "title": "Public Health midterm",
  "date": "2026-11-17",
  "groups": [
   {
    "name": "Public health",
    "items": [
     "pubhealth1-intro",
     "pubhealth1-determinants",
     "pubhealth1-approaches"
    ],
    "tbc": false
   },
   {
    "name": "Epidemiology and biostatistics",
    "items": [
     "pubhealth1-indicators",
     "pubhealth1-epidemiology",
     "pubhealth1-biostat"
    ],
    "tbc": false
   }
  ],
  "notes": {},
  "tbc": false,
  "part": false,
  "auto": false
 },
 {
  "id": "firstaid-midterm",
  "program": "y2-anglo",
  "subject": "firstaid",
  "subjects": ["firstaid"],
  "title": "Vital Functions",
  "date": "2026-11-24",
  "groups": [{ "name": "Vital functions", "items": ["fa-cardiovascular", "fa-neural", "fa-respiratory"], "tbc": false }],
  "notes": {},
  "tbc": false,
  "part": false,
  "auto": false
 },
 {"id":"anat3-midterm","program":"y2-anglo","subject":"anat3","subjects":["anat3"],"title":"Neuroanatomy tutorial","date":"2026-12-11","groups":[{"name":"Neuroanatomy","items":["anat3-skull-tutorial"],"tbc":false}],"notes":{},"tbc":false,"part":false,"auto":false},
 {"id":"firstaid-midterm","program":"y2-anglo","subject":"firstaid","subjects":["firstaid"],"title":"First Aid: protection, alert and bleeding","date":"2026-12-09","groups":[{"name":"First aid","items":["fa-protection","fa-bleeding"],"tbc":false}],"notes":{},"tbc":false,"part":false,"auto":false},
 {
  "id": "biochem1-midterm",
  "program": "y1-anglo",
  "subject": "biochem1",
  "subjects": ["biochem1"],
  "title": "Biochemistry midterm",
  "date": "",
  "groups": [
   { "name": "Structural biochemistry", "items": ["biochem1-amino-acids", "biochem1-proteins", "biochem1-enzymes", "biochem1-carbohydrates", "biochem1-lipids", "biochem1-nucleotides"], "tbc": true },
   { "name": "Metabolic biochemistry", "items": ["biochem1-carb-metabolism", "biochem1-lipid-metabolism", "biochem1-aa-metabolism"], "tbc": true }
  ],
  "notes": {},
  "tbc": true,
  "auto": true
 }
];
